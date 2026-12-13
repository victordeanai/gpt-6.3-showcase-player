#!/usr/bin/env python3
"""
Add one or more X (Twitter) GPT-6.3 Astra showcase posts into data/showcases.json.

Usage:
  python3 scripts/add_from_x.py https://x.com/dotey/status/2131909617349480880
  python3 scripts/add_from_x.py --category Games --title "Taohuayuan" https://x.com/dotey/status/2131909617349480880
"""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "showcases.json"
USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
)


def parse_x_url(url: str) -> tuple[str, str]:
    m = re.search(r"https?://(?:x|twitter)\.com/([^/]+)/status/(\d+)", url)
    if not m:
        raise ValueError(f"Unsupported X status URL: {url}")
    return m.group(1), m.group(2)


def fetch_fxtwitter(user: str, status_id: str) -> dict:
    api_url = f"https://api.fxtwitter.com/{user}/status/{status_id}"
    req = urllib.request.Request(api_url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=15) as resp:
        payload = json.loads(resp.read().decode("utf-8"))
    if payload.get("code") != 200 or "tweet" not in payload:
        raise RuntimeError(f"fxtwitter returned unexpected response: {payload.get('message')}")
    return payload["tweet"]


def probe_embeddable(url: str) -> tuple[bool, bool]:
    """Returns (reachable, embeddable)."""
    headers = {"User-Agent": USER_AGENT}
    for method in ("HEAD", "GET"):
        req = urllib.request.Request(url, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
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
                return (200 <= resp.status < 400), (not blocked)
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405, 501):
                continue
            return False, False
        except Exception:
            if method == "HEAD":
                continue
            return False, False
    return False, False


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:48] or "x-showcase"


def build_entry(url: str, category_override: str | None, title_override: str | None) -> dict:
    user, status_id = parse_x_url(url)
    tweet = fetch_fxtwitter(user, status_id)

    canonical_x = f"https://x.com/{user}/status/{status_id}"
    author_obj = tweet.get("author") or {}
    author_name = author_obj.get("name") or user
    screen_name = author_obj.get("screen_name") or user
    author = f"{author_name} (@{screen_name})"

    text = (tweet.get("text") or "").strip()
    facets = (tweet.get("raw_text") or {}).get("facets") or []
    expanded_urls = [
        f["replacement"]
        for f in facets
        if f.get("type") == "url" and f.get("replacement", "").startswith("http")
    ]

    live_url = ""
    github_url = ""
    for u in expanded_urls:
        if "github.com/" in u and not github_url:
            github_url = u
        elif not any(d in u for d in ("x.com/", "twitter.com/", "t.co/")) and not live_url:
            live_url = u

    # Extract best MP4 video & thumbnail
    video_url = ""
    cover_image = ""
    media_all = (tweet.get("media") or {}).get("all") or []
    for m in media_all:
        if m.get("type") == "video":
            video_url = m.get("url") or ""
            cover_image = m.get("thumbnail_url") or ""
            break
        if m.get("type") == "photo" and not cover_image:
            cover_image = m.get("url") or ""

    # Determine playMode & embeddable
    play_mode = "external"
    embeddable = False
    if live_url:
        ok, can_embed = probe_embeddable(live_url)
        if ok:
            play_mode = "interactive" if can_embed else ("video" if video_url else "external")
            embeddable = can_embed or bool(video_url)
        elif video_url:
            play_mode = "video"
            embeddable = True
    elif video_url:
        play_mode = "video"
        embeddable = True

    first_line = next((ln.strip() for ln in text.splitlines() if ln.strip()), f"Showcase by @{screen_name}")
    summary = re.sub(r"https?://\S+", "", text).strip()
    summary = re.sub(r"\s+", " ", summary)[:220]
    title = title_override or first_line[:80]
    category = category_override or ("Games" if play_mode == "interactive" else "X Viral")

    entry: dict = {
        "id": slugify(f"{screen_name}-{status_id[-6:]}"),
        "title": title,
        "author": author,
        "category": category,
        "playMode": play_mode,
        "embeddable": embeddable,
        "featured": False,
        "summary": summary or title,
        "liveUrl": live_url or canonical_x,
        "sourceUrl": github_url or canonical_x,
        "postUrl": canonical_x,
        "tags": ["X/Twitter", "Community", "GPT-6.3 Astra"],
    }
    if video_url:
        entry["videoUrl"] = video_url
    if cover_image:
        entry["coverImage"] = cover_image
    return entry


def main() -> int:
    parser = argparse.ArgumentParser(description="Add X/Twitter GPT-6.3 showcase URLs to data/showcases.json.")
    parser.add_argument("urls", nargs="+", help="One or more https://x.com/<user>/status/<id> URLs")
    parser.add_argument("--category", help="Override category (Games, Apps, Websites, Short Films, X Viral, Community)")
    parser.add_argument("--title", help="Override title (when adding a single URL)")
    parser.add_argument("--no-rebuild", action="store_true", help="Skip running build_readme.py")
    args = parser.parse_args()

    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    showcases = data.setdefault("showcases", [])
    existing_posts = {s.get("postUrl") or s.get("sourceUrl") for s in showcases}
    existing_live = {s.get("liveUrl") for s in showcases}

    added = 0
    for url in args.urls:
        entry = build_entry(url, args.category, args.title if len(args.urls) == 1 else None)
        if entry["postUrl"] in existing_posts or (entry["liveUrl"] in existing_live and entry["liveUrl"] != entry["postUrl"]):
            print(f"Skipping duplicate: {entry['title']} ({entry['postUrl']})")
            continue
        showcases.append(entry)
        existing_posts.add(entry["postUrl"])
        existing_live.add(entry["liveUrl"])
        added += 1
        print(f"Added: {entry['title']} | mode={entry['playMode']} | embeddable={entry['embeddable']} | live={entry['liveUrl']}")

    if added:
        DATA_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        if not args.no_rebuild:
            subprocess.run([sys.executable, str(ROOT / "scripts" / "build_readme.py")], check=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
