#!/usr/bin/env python3
"""Submit updated URLs to IndexNow (Bing, Yandex, Naver, Seznam) after deploy.

Runs safely as a no-op unless INDEXNOW_KEY is set in the environment and the
matching verification file docs/<INDEXNOW_KEY>.txt exists in the built site.

  INDEXNOW_KEY=<your-key> python scripts/submit_indexnow.py
"""

import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

HOST = "computecentral.in"
SITE_URL = f"https://{HOST}/"
SITE = Path("site")
ENDPOINT = "https://api.indexnow.org/indexnow"


def changed_urls_from_git() -> list[str]:
    """Map Markdown files changed in the latest commit to live canonical URLs."""
    try:
        out = subprocess.run(
            ["git", "diff-tree", "--no-commit-id", "--name-only", "-r", "HEAD", "--", "docs/"],
            capture_output=True, text=True, check=True,
        ).stdout.splitlines()
    except subprocess.CalledProcessError:
        return []

    urls: list[str] = []
    for path_str in out:
        if not path_str.endswith(".md"):
            continue
        p = Path(path_str)
        if not p.exists():
            continue
        rel = p.relative_to("docs").with_suffix("")
        parts = list(rel.parts)
        if parts[-1] == "index":
            parts = parts[:-1]
        url_path = "/".join(parts) + ("/" if parts else "")
        urls.append(SITE_URL + url_path)
    return sorted(set(urls))


def all_sitemap_urls() -> list[str]:
    sm = SITE / "sitemap.xml"
    if not sm.is_file():
        return []
    root = ET.fromstring(sm.read_text(encoding="utf-8"))
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    return [u.findtext("s:loc", default="", namespaces=ns) for u in root.findall("s:url", ns)]


def main() -> None:
    key = os.environ.get("INDEXNOW_KEY", "").strip()
    if not key:
        print("indexnow: INDEXNOW_KEY not set; skipping submission")
        return

    key_file = SITE / f"{key}.txt"
    if not key_file.is_file():
        print(f"indexnow: verification file docs/{key}.txt missing in built site; skipping")
        return

    urls = changed_urls_from_git() or all_sitemap_urls()
    if not urls:
        print("indexnow: no URLs to submit")
        return

    payload = json.dumps({
        "host": HOST,
        "key": key,
        "keyLocation": f"{SITE_URL}{key}.txt",
        "urlList": urls[:10000],
    }).encode("utf-8")

    req = urllib.request.Request(
        ENDPOINT,
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            print(f"indexnow: submitted {len(urls[:10000])} URLs (HTTP {resp.status})")
    except urllib.error.HTTPError as exc:
        print(f"::warning::indexnow returned HTTP {exc.code}: {exc.reason}", file=sys.stderr)
    except urllib.error.URLError as exc:
        print(f"::warning::indexnow request failed: {exc.reason}", file=sys.stderr)


if __name__ == "__main__":
    main()
