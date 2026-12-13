#!/usr/bin/env python3
"""
Verify all URLs in data/showcases.json:
- Checks HTTP status for liveUrl, sourceUrl, videoUrl, coverImage
- Checks YouTube oEmbed for youtubeId entries
- Inspects X-Frame-Options & CSP frame-ancestors to verify `embeddable` accuracy
- Exits non-zero if any required URL fails (useful in GitHub Actions CI)
"""

from __future__ import annotations

import argparse
import concurrent.futures
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "showcases.json"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
)


def probe_url(url: str, timeout: int = 15) -> dict:
    headers = {"User-Agent": USER_AGENT}
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                hdrs = {k.lower(): v for k, v in resp.headers.items()}
                xfo = hdrs.get("x-frame-options", "")
                csp = hdrs.get("content-security-policy", "")
                fa = next(
                    (p.strip() for p in csp.split(";") if "frame-ancestors" in p.lower()),
                    "",
                )
                blocked = bool(
                    xfo.upper() in ("DENY", "SAMEORIGIN")
                    or "'none'" in fa.lower()
                    or "'self'" in fa.lower()
                )
                return {
                    "url": url,
                    "ok": 200 <= resp.status < 400,
                    "status": resp.status,
                    "embed_blocked": blocked,
                    "xfo": xfo,
                    "frame_ancestors": fa,
                }
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405, 501):
                continue
            return {
                "url": url,
                "ok": False,
                "status": e.code,
                "error": str(e),
                "embed_blocked": None,
            }
        except Exception as e:
            if method == "HEAD":
                continue
            return {
                "url": url,
                "ok": False,
                "status": None,
                "error": str(e),
                "embed_blocked": None,
            }
    return {"url": url, "ok": False, "status": None, "error": "Unknown error"}


def check_youtube(video_id: str, timeout: int = 15) -> dict:
    oembed = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={urllib.parse.quote(video_id)}&format=json"
    req = urllib.request.Request(oembed, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            return {
                "url": f"https://www.youtube.com/watch?v={video_id}",
                "ok": True,
                "status": resp.status,
                "title": payload.get("title", ""),
                "author": payload.get("author_name", ""),
                "embed_blocked": False,
            }
    except Exception as e:
        return {
            "url": f"https://www.youtube.com/watch?v={video_id}",
            "ok": False,
            "status": None,
            "error": str(e),
            "embed_blocked": True,
        }


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify GPT-6.3 showcase links.")
    parser.add_argument("--json-out", type=Path, help="Optional JSON report path")
    parser.add_argument("--workers", type=int, default=12, help="Concurrent workers")
    args = parser.parse_args()

    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    showcases = data.get("showcases", [])

    tasks: list[tuple[str, str, str]] = []
    for item in showcases:
        sid = item["id"]
        if item.get("playMode") == "youtube" and item.get("youtubeId"):
            tasks.append((sid, "youtube", item["youtubeId"]))
        else:
            for field in ("liveUrl", "sourceUrl", "videoUrl", "coverImage"):
                val = item.get(field)
                if val:
                    tasks.append((sid, field, val))

    # Deduplicate exact (field_type, target) probes
    unique_probes: dict[tuple[str, str], dict] = {}
    probe_keys = sorted({("youtube" if f == "youtube" else "http", target) for _, f, target in tasks})

    def run_probe(key: tuple[str, str]) -> tuple[tuple[str, str], dict]:
        kind, target = key
        if kind == "youtube":
            return key, check_youtube(target)
        return key, probe_url(target)

    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as ex:
        for key, result in ex.map(run_probe, probe_keys):
            unique_probes[key] = result

    failures = []
    embed_warnings = []
    report = []

    for item in showcases:
        sid = item["id"]
        entry_report = {"id": sid, "title": item["title"], "checks": {}}
        if item.get("playMode") == "youtube" and item.get("youtubeId"):
            res = unique_probes[("youtube", item["youtubeId"])]
            entry_report["checks"]["youtube"] = res
            if not res["ok"]:
                failures.append((sid, "youtube", res))
        else:
            for field in ("liveUrl", "sourceUrl", "videoUrl", "coverImage"):
                val = item.get(field)
                if not val:
                    continue
                res = unique_probes[("http", val)]
                entry_report["checks"][field] = res
                if not res["ok"]:
                    failures.append((sid, field, res))
                if field == "liveUrl" and item.get("playMode") == "interactive" and item.get("embeddable"):
                    if res.get("embed_blocked"):
                        embed_warnings.append((sid, val, res.get("xfo"), res.get("frame_ancestors")))
        report.append(entry_report)

    total_probes = len(probe_keys)
    ok_probes = sum(1 for r in unique_probes.values() if r["ok"])
    print(f"Checked {len(showcases)} showcases ({total_probes} unique URLs): {ok_probes}/{total_probes} OK")

    if embed_warnings:
        print("\nEmbed header warnings (marked embeddable=true but blocked by headers):")
        for sid, url, xfo, fa in embed_warnings:
            print(f"  - {sid}: {url} (xfo={xfo!r}, csp={fa!r})")

    if failures:
        print("\nFailed URLs:")
        for sid, field, res in failures:
            print(f"  - [{sid}] {field}: {res.get('url')} -> status={res.get('status')} err={res.get('error')}")

    if args.json_out:
        args.json_out.parent.mkdir(parents=True, exist_ok=True)
        args.json_out.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(f"\nWrote report to {args.json_out}")

    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
