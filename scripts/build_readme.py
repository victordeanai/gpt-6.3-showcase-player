#!/usr/bin/env python3
"""
Generate README.md and sync docs/showcases.json from data/showcases.json.
"""

from __future__ import annotations

import json
import shutil
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "showcases.json"
DOCS_DATA_PATH = ROOT / "docs" / "showcases.json"
README_PATH = ROOT / "README.md"

CATEGORY_ORDER = ["Games", "Apps", "Websites", "Short Films", "X Viral", "YouTube", "Community"]
CATEGORY_EMOJI = {
    "Games": "🎮",
    "Apps": "✨",
    "Websites": "🌐",
    "Short Films": "🎬",
    "X Viral": "🔥",
    "YouTube": "📺",
    "Community": "🧩",
}
MODE_BADGE = {
    "interactive": "Playable Live",
    "video": "Direct Video",
    "youtube": "YouTube Embed",
    "external": "External Link",
}


def build_readme(data: dict) -> str:
    meta = data["meta"]
    showcases = data["showcases"]

    by_cat: dict[str, list[dict]] = defaultdict(list)
    for item in showcases:
        by_cat[item["category"]].append(item)

    playable_count = sum(1 for x in showcases if x.get("embeddable"))
    lines = [
        "# GPT-6.3 Astra Showcase Player",
        "",
        "A curated, link-verified collection and interactive web player for **GPT-6.3 Astra** showcases—covering playable 3D games, virtual instruments, interactive websites, code-generated short films, YouTube breakdowns, and community galleries.",
        "",
        f"▶️ **Live Interactive Player (GitHub Pages):** https://victordeanai.github.io/gpt-6.3-showcase-player/",
        "",
        f"> **Stats:** `{len(showcases)}` curated showcases · `{playable_count}` directly playable in the web player · Last verified `{meta['updatedAt']}`",
        "",
        "## Why a Showcase Player?",
        "",
        "GitHub/GitLab Markdown strips `<iframe>` and `<script>` tags for security, so external web apps and YouTube demos can't run directly inside a `README.md`. This repo keeps one structured source of truth ([`data/showcases.json`](data/showcases.json)) and automatically powers:",
        "",
        "1. **This curated directory (`README.md`)** generated via [`scripts/build_readme.py`](scripts/build_readme.py).",
        "2. **A Playlist-Driven Showcase Player (`docs/`)** deployed to GitHub Pages / GitLab Pages—featuring a live Now Playing stage, right-hand searchable Playlist queue, **Sequential / Shuffle / Repeat One** playback modes, **Auto-Next** (on video end or 20s/45s slideshow timer), **Live App ↔ Cinema Video** switching, and keyboard controls.",
        "3. **Automated link & embed verification** via [`scripts/check_links.py`](scripts/check_links.py) (with optional GitHub Actions templates in [`ci-templates/github-workflows/`](ci-templates/github-workflows/)).",
        "",
        "## Table of Contents",
        "",
    ]

    for cat in CATEGORY_ORDER:
        items = by_cat.get(cat, [])
        if not items:
            continue
        anchor = cat.lower().replace(" ", "-")
        lines.append(f"- [{CATEGORY_EMOJI.get(cat, '•')} {cat} ({len(items)})](#{anchor})")

    lines.extend(["", "---", ""])

    for cat in CATEGORY_ORDER:
        items = by_cat.get(cat, [])
        if not items:
            continue
        lines.append(f"## {cat}")
        lines.append("")
        lines.append("| Showcase | Creator | Mode | Description | Links |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for item in items:
            title = item["title"]
            author = item["author"]
            mode = MODE_BADGE.get(item["playMode"], item["playMode"])
            summary = item["summary"].replace("|", "\\|")
            links = []
            if item.get("liveUrl"):
                label = "Play Live" if item["playMode"] == "interactive" else ("Watch" if item["playMode"] in ("video", "youtube") else "Open")
                links.append(f"[{label}]({item['liveUrl']})")
            if item.get("sourceUrl") and item["sourceUrl"] != item.get("liveUrl"):
                links.append(f"[Details]({item['sourceUrl']})")
            if item.get("videoUrl"):
                links.append(f"[Video]({item['videoUrl']})")
            lines.append(f"| **{title}** | {author} | `{mode}` | {summary} | {' · '.join(links)} |")
        lines.append("")

    lines.extend([
        "---",
        "",
        "## How to Maintain & Contribute",
        "",
        "### 1. Add a Showcase (Manual or One-Command from X)",
        "Add any public X/Twitter GPT-6.3 Astra showcase automatically (extracts demo links, GitHub repo, cover image, MP4 video, and iframe embeddability):",
        "```bash",
        "python3 scripts/add_from_x.py https://x.com/dotey/status/2131909617349480880",
        "```",
        "Or edit [`data/showcases.json`](data/showcases.json) directly.",
        "",
        "### 2. Verify Links & Embed Headers",
        "```bash",
        "python3 scripts/check_links.py",
        "```",
        "The checker validates HTTP reachability, verifies YouTube videos via oEmbed, and inspects `X-Frame-Options` / `Content-Security-Policy` headers so broken iframes are caught early.",
        "",
        "### 3. Rebuild README & Sync Player Data",
        "```bash",
        "python3 scripts/build_readme.py",
        "```",
        "",
        "### 4. Preview the Player Locally",
        "```bash",
        "python3 -m http.server 8080 --directory docs",
        "# Open http://localhost:8080",
        "```",
        "",
        "## Attribution",
        "",
        "All linked demos, videos, and repositories belong to their respective creators (OpenAI and community builders). This repository curates links, metadata, and embeds with direct attribution back to each original showcase.",
        "",
    ])

    return "\n".join(lines)


def main() -> None:
    data = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    DOCS_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(DATA_PATH, DOCS_DATA_PATH)
    README_PATH.write_text(build_readme(data), encoding="utf-8")
    print(f"Synced {DOCS_DATA_PATH.relative_to(ROOT)} and updated {README_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
