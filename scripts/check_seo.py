#!/usr/bin/env python3
"""Validate technical SEO, structured data, robots.txt, sitemap.xml, and llms.txt.

Run after `zensical build` (and after `freshness.py sitemap` in CI):

  python scripts/check_seo.py                 # full check (requires <lastmod>)
  python scripts/check_seo.py --skip-lastmod  # local check without freshness.py
"""

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

SITE = Path("site")
SITE_URL = "https://computecentral.in/"


class PageSEOParser(HTMLParser):
    """Extract SEO-critical tags from a built HTML page."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.in_title = False
        self.title_parts: list[str] = []
        self.in_h1 = False
        self.h1_count = 0
        self.in_jsonld = False
        self.jsonld_parts: list[str] = []
        self.jsonld_blocks: list[str] = []
        self.in_article = False
        self.article_depth = 0
        self.description: str | None = None
        self.canonical: str | None = None
        self.robots: str | None = None
        self.is_redirect = False
        self.og: dict[str, str] = {}
        self.missing_alt_imgs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self.in_title = True
        elif tag == "h1":
            self.h1_count += 1
            self.in_h1 = True
        elif tag == "article":
            self.in_article = True
            self.article_depth = 1
        elif self.in_article and tag in {"article"}:
            self.article_depth += 1
        elif tag == "meta":
            name = attr_map.get("name", "").lower()
            prop = attr_map.get("property", "").lower()
            http_equiv = attr_map.get("http-equiv", "").lower()
            content = attr_map.get("content", "")
            if http_equiv == "refresh":
                self.is_redirect = True
            elif name == "description" and self.description is None:
                self.description = content
            elif name == "robots":
                self.robots = content
            elif prop.startswith("og:"):
                self.og[prop] = content
        elif tag == "link":
            rel = attr_map.get("rel", "").lower().split()
            if "canonical" in rel and self.canonical is None:
                self.canonical = attr_map.get("href", "")
        elif tag == "script" and attr_map.get("type", "").lower() == "application/ld+json":
            self.in_jsonld = True
            self.jsonld_parts = []
        elif tag == "img" and self.in_article:
            if "alt" not in attr_map and attr_map.get("aria-hidden") != "true":
                self.missing_alt_imgs.append(attr_map.get("src", "<unknown>"))

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        elif tag == "h1":
            self.in_h1 = False
        elif tag == "article" and self.in_article:
            self.article_depth -= 1
            if self.article_depth <= 0:
                self.in_article = False
        elif tag == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonld_blocks.append("".join(self.jsonld_parts))

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)
        if self.in_jsonld:
            self.jsonld_parts.append(data)


def check_robots(errors: list[str]) -> None:
    robots = SITE / "robots.txt"
    if not robots.is_file():
        errors.append("site/robots.txt is missing")
        return
    txt = robots.read_text(encoding="utf-8")
    if f"Sitemap: {SITE_URL}sitemap.xml" not in txt:
        errors.append("site/robots.txt missing Sitemap directive")


def check_llms(errors: list[str]) -> None:
    llms = SITE / "llms.txt"
    if not llms.is_file():
        errors.append("site/llms.txt is missing")
        return
    if llms.stat().st_size < 1000:
        errors.append(f"site/llms.txt unexpectedly small ({llms.stat().st_size} bytes)")


def check_sitemap(errors: list[str], require_lastmod: bool) -> int:
    sm = SITE / "sitemap.xml"
    if not sm.is_file():
        errors.append("site/sitemap.xml is missing")
        return 0
    if sm.stat().st_size > 50 * 1024 * 1024:
        errors.append("site/sitemap.xml exceeds 50 MB limit")
    root = ET.fromstring(sm.read_text(encoding="utf-8"))
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = root.findall("s:url", ns)
    if not urls or len(urls) > 50000:
        errors.append(f"site/sitemap.xml URL count out of bounds: {len(urls)}")
    missing_lastmod = 0
    for u in urls:
        loc = u.findtext("s:loc", default="", namespaces=ns)
        if not loc.startswith(SITE_URL):
            errors.append(f"sitemap URL does not use canonical host: {loc}")
        if require_lastmod and not u.findtext("s:lastmod", default="", namespaces=ns):
            missing_lastmod += 1
    if missing_lastmod:
        errors.append(f"{missing_lastmod} sitemap URLs missing <lastmod>")
    return len(urls)


def check_diagrams_svgs(errors: list[str]) -> int:
    """Validate standalone SVG diagrams for XML syntax, accessibility, and zero external dependencies."""
    diagram_root = Path("docs/assets/diagrams")
    if not diagram_root.is_dir():
        return 0
    svg_files = sorted(diagram_root.rglob("*.svg"))
    svg_ns = {"svg": "http://www.w3.org/2000/svg"}
    for svg_path in svg_files:
        rel = str(svg_path)
        raw = svg_path.read_text(encoding="utf-8")
        if re.search(r"https?://(?!www\.w3\.org/(?:2000/svg|1999/xlink)\b)", raw):
            errors.append(f"{rel}: external HTTP/HTTPS dependency found inside SVG")
        try:
            root = ET.fromstring(raw)
        except ET.ParseError as exc:
            errors.append(f"{rel}: invalid XML: {exc}")
            continue
        if not root.get("viewBox"):
            errors.append(f"{rel}: missing responsive viewBox attribute")
        title_el = root.find("svg:title", svg_ns)
        if title_el is None or not (title_el.text or "").strip():
            errors.append(f"{rel}: missing non-empty <title>")
        desc_el = root.find("svg:desc", svg_ns)
        if desc_el is None or not (desc_el.text or "").strip():
            errors.append(f"{rel}: missing non-empty <desc>")
        built_svg = SITE / svg_path.relative_to("docs")
        if not built_svg.is_file():
            errors.append(f"{rel}: missing built asset at {built_svg}")
    return len(svg_files)


def main() -> None:
    require_lastmod = "--skip-lastmod" not in sys.argv
    errors: list[str] = []

    check_robots(errors)
    check_llms(errors)
    sitemap_count = check_sitemap(errors, require_lastmod)
    svg_count = check_diagrams_svgs(errors)

    seen_titles: dict[str, str] = {}
    seen_descs: dict[str, str] = {}
    checked_pages = 0
    jsonld_total = 0

    for html_path in sorted(SITE.rglob("*.html")):
        rel = str(html_path.relative_to(SITE))
        if rel == "404.html":
            continue
        parser = PageSEOParser()
        parser.feed(html_path.read_text(encoding="utf-8"))
        if parser.is_redirect:
            continue

        checked_pages += 1
        title = re.sub(r"\s+", " ", "".join(parser.title_parts)).strip()
        if not title:
            errors.append(f"{rel}: empty <title>")
        elif len(title) > 70:
            errors.append(f"{rel}: <title> exceeds 70 chars ({len(title)}): {title}")
        if title in seen_titles:
            errors.append(f"{rel}: duplicate <title> with {seen_titles[title]}: {title}")
        else:
            seen_titles[title] = rel

        desc = (parser.description or "").strip()
        if not desc:
            errors.append(f"{rel}: missing meta description")
        elif len(desc) > 160:
            errors.append(f"{rel}: meta description exceeds 160 chars ({len(desc)})")
        if desc in seen_descs:
            errors.append(f"{rel}: duplicate meta description with {seen_descs[desc]}")
        else:
            seen_descs[desc] = rel

        if not parser.canonical or not parser.canonical.startswith(SITE_URL):
            errors.append(f"{rel}: invalid canonical URL: {parser.canonical}")

        if parser.robots and "noindex" in parser.robots.lower():
            errors.append(f"{rel}: unintended noindex directive: {parser.robots}")

        if parser.h1_count != 1:
            errors.append(f"{rel}: expected 1 <h1>, found {parser.h1_count}")

        for req_og in ("og:title", "og:description", "og:image", "og:url"):
            if not parser.og.get(req_og):
                errors.append(f"{rel}: missing {req_og}")

        if not parser.jsonld_blocks:
            errors.append(f"{rel}: missing JSON-LD structured data")
        for idx, raw_ld in enumerate(parser.jsonld_blocks, start=1):
            jsonld_total += 1
            try:
                json.loads(raw_ld)
            except json.JSONDecodeError as exc:
                errors.append(f"{rel}: JSON-LD block {idx} invalid: {exc}")

        if parser.missing_alt_imgs:
            errors.append(f"{rel}: <img> missing alt attribute: {parser.missing_alt_imgs}")

    if errors:
        for err in errors[:50]:
            print(f"::error::{err}")
        if len(errors) > 50:
            print(f"::error::...and {len(errors) - 50} more SEO errors")
        sys.exit(f"SEO check failed with {len(errors)} error(s)")

    print(
        f"seo: {checked_pages} pages, {sitemap_count} sitemap URLs, "
        f"{jsonld_total} JSON-LD blocks, {svg_count} standalone SVGs, robots.txt, and llms.txt passed"
    )


if __name__ == "__main__":
    main()
