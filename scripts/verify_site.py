#!/usr/bin/env python3
"""Lightweight regression & integrity verifier for LexSophia static site."""
from html.parser import HTMLParser
from pathlib import Path
from page_dates import modification_dates
from sync_tool_counts import sync as check_tool_counts
from collections import Counter
from urllib.parse import urljoin, urlsplit
import html
import unicodedata
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://mylexsophia.com"
ERRORS = []


def check(cond: bool, msg: str) -> None:
    if not cond:
        ERRORS.append(msg)


def read(rel: str) -> str:
    p = ROOT / rel
    if not p.exists():
        ERRORS.append(f"Missing file: {rel}")
        return ""
    return p.read_text(encoding="utf-8")


def normalized_text(value: str) -> str:
    text = html.unescape(re.sub(r"<[^>]+>", "", value))
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", text))


def check_markup(page: str, rel: str, breadcrumbs: list) -> None:
    body = re.sub(r'<(script|style)\b[^>]*>.*?</\1>', '', page, flags=re.I | re.S)
    headings = re.findall(r'<h([1-6])\b[^>]*>(.*?)</h([1-6])>', body, re.I | re.S)
    check(sum(level == '1' for level, _, _ in headings) == 1, f"Expected one H1 in {rel}")
    for level, label, closing in headings:
        check(level == closing and normalized_text(label), f"Empty or mismatched h{level} in {rel}")

    crumb = re.search(r'<(nav|p|div)\b[^>]*class="(?:crumb|breadcrumb)"[^>]*>(.*?)</\1>', body, re.S)
    if crumb:
        links = re.findall(r'<a [^>]*href="([^"]+)"[^>]*>(.*?)</a>', crumb[2], re.S)
        visible = [(urlsplit(href).path, normalized_text(label)) for href, label in links]
        check(len(breadcrumbs) == 1, f"Expected one BreadcrumbList in {rel}")
        for items in breadcrumbs:
            parents = [(urlsplit(b.get('item', '')).path, normalized_text(b.get('name', '')))
                       for b in items[:-1]]
            check(visible == parents, f"Breadcrumb parents differ from JSON-LD in {rel}")

    og = dict(re.findall(r'<meta property="og:(image[^"]*)" content="([^"]+)"', page))
    image = urlsplit(og.get('image', ''))
    if image.hostname == 'mylexsophia.com':
        path = ROOT / image.path.lstrip('/')
        check(path.is_file(), f"Missing OG image in {rel}")
        if path.is_file() and 'image:type' in og:
            with path.open('rb') as stream:
                header = stream.read(12)
            signatures = {'image/jpeg': b'\xff\xd8\xff', 'image/png': b'\x89PNG',
                          'image/webp': b'RIFF'}
            mime = og['image:type']
            check(mime in signatures and header.startswith(signatures[mime])
                  and (mime != 'image/webp' or header[8:] == b'WEBP'), f"Wrong OG image type in {rel}")



def check_faq(page: str, schema: dict, rel: str) -> None:
    # Compare each question together with its answer, excluding embedded data.
    body = re.sub(r"<(script|style|head)\b[^>]*>.*?</\1>", "", page, flags=re.S | re.I)
    visible = normalized_text(body)
    questions = schema.get("mainEntity", [])
    check(bool(questions), f"Empty FAQPage in {rel}")
    for question in questions:
        name = normalized_text(question["name"])
        answer = normalized_text(question["acceptedAnswer"]["text"])
        check(bool(name and answer) and name + answer in visible,
              f"FAQ differs from page copy in {rel}: {name}")


def verify_sitemap() -> None:
    sm = ROOT / "sitemap.xml"
    check(sm.exists(), "sitemap.xml missing")
    if not sm.exists():
        return
    tree = ET.parse(sm)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = [el.text.strip() for el in tree.findall(".//s:loc", ns) if el.text]
    check(len(locs) >= 140, f"Unexpectedly few sitemap URLs: {len(locs)}")
    seen = set()
    for url in locs:
        check(url not in seen, f"Duplicate sitemap URL: {url}")
        seen.add(url)
        path = re.sub(r"^https://mylexsophia\.com", "", url)
        if path in ("", "/"):
            target = ROOT / "index.html"
        elif path.endswith("/"):
            target = ROOT / path.lstrip("/") / "index.html"
        else:
            target = ROOT / path.lstrip("/")
        check(target.exists(), f"Sitemap URL missing target file: {url} -> {target}")


def verify_invariants() -> None:
    # 1. TEAP Reading & Listening unanswered pending logic
    teap_r = read("teap/assets/teap-engine.js")
    check("未回答' + p.total + '問・判定保留" in teap_r, "TEAP Reading missing pending-part label")
    check("btn-teap-retry-unanswered" in teap_r, "TEAP Reading missing unanswered retry button")

    teap_l = read("teap/assets/teap-listening-engine.js")
    check("未回答' + s.total + '問・判定保留" in teap_l, "TEAP Listening missing pending-part label")
    check("btn-tl-retry-unanswered" in teap_l, "TEAP Listening missing unanswered retry button")
    check("btn-tl-expand-unit" in teap_l, "TEAP Listening missing expand-full-unit button")
    check("unit.questions.filter" in teap_l and "function weakUnitsFor" in teap_l,
          "TEAP Listening weakUnitsFor missing question-level filtering")

    # 2. TOEIC self-analysis skill tie-breaking & quick review fallback & mobile hint
    idx = read("index.html")
    home_js = read("assets/lexsophia-home.js")
    check("function pickWeakestSkill(" in home_js, "TOEIC missing pickWeakestSkill()")
    check("sa-skill-verdicts" in idx and "sa-skill-verdicts" in home_js, "TOEIC missing #sa-skill-verdicts in self-analysis")
    check("function selectQuickReviewMeta(" in home_js, "TOEIC missing selectQuickReviewMeta()")
    check("残っている苦手から" in home_js, "TOEIC missing past-fallback quick review label")
    check("hero-mode-summary" in idx, "TOEIC hero missing #hero-mode-summary")
    check("mode === 'quick-review'" in home_js, "TOEIC missing ?mode=quick-review deep link")
    check("lexsophia-home.css" in idx and "lexsophia-home.js" in idx, "index.html missing extracted home assets")

    # 3. TEAP & Eiken hub 1-line mode summary
    shell_js = read("assets/lexsophia-shell.js")
    check("data-lx-cmd-summary" in shell_js, "shell.js missing data-lx-cmd-summary handler")
    check("data-lx-cmd-summary" in read("teap/index.html"), "teap/index.html missing 1-line mode summary")
    check("data-lx-cmd-summary" in read("eiken/index.html"), "eiken/index.html missing 1-line mode summary")

    # 4. Dashboard unified shortest review + IELTS listening practice
    dash = read("dashboard/index.html")
    dashboard_js = read("dashboard/dashboard.js")
    check('/dashboard/dashboard.js' in dash and 'StudyDashboard.bind(' in dash
          and 'quickReviewItems' in dash and 'nextActions(context)' in dashboard_js
          and 'id="next-study"' in dashboard_js, "dashboard missing unified resume and review section")
    check("/?mode=quick-review" in dash, "dashboard/index.html missing TOEIC quick-review link")

    ielts_l = read("ielts/listening-practice/index.html")
    check("speechSynthesis" in ielts_l, "IELTS listening practice missing Web Speech playback")
    check("LexSophiaProgress.recordSession" in ielts_l, "IELTS listening practice missing progress recording")


class PageMarkup(HTMLParser):
    """Read actual tags, ignoring commented markup and strings in scripts."""

    def __init__(self):
        super().__init__()
        self.noindex = False
        self.redirect = False
        self.meta = {}
        self.links = []
        self.base = None

    def handle_starttag(self, tag, attrs):
        if tag not in ("meta", "a", "area", "base"):
            return
        values = {k: v or "" for k, v in attrs}
        if tag == "base" and self.base is None:
            self.base = values.get("href")
        if tag in ("a", "area") and values.get("href"):
            self.links.append((self.getpos()[0], values["href"].strip()))
        if tag != "meta":
            return
        key = (values.get("property") or values.get("name", "")).lower()
        self.meta[key] = values.get("content", "")
        content = values.get("content", "").lower()
        if values.get("name", "").strip().lower() == "robots":
            self.noindex |= "noindex" in re.split(r"[,\s]+", content)
        if values.get("http-equiv", "").strip().lower() == "refresh":
            self.redirect |= bool(re.search(r";\s*url\s*=", content))

    def missing_slashes(self, source, pages):
        """Report only links to known directory pages, never files or external URLs."""
        base = urljoin(SITE + source, self.base or "")
        for line, href in self.links:
            if not href or href.startswith(("#", "?")):
                continue
            target = urlsplit(urljoin(base, href))
            if target.scheme not in ("http", "https") or target.hostname != "mylexsophia.com":
                continue
            if target.path and not target.path.endswith("/") and target.path + "/" in pages:
                yield source, line, target.path


def check_index_coverage(indexable, sm_locs):
    missing = indexable - sm_locs
    extra = sm_locs - indexable
    print(f"Index coverage: {len(indexable)} indexable, {len(sm_locs)} sitemap, "
          f"{len(missing)} missing, {len(extra)} extra")
    for url in sorted(missing):
        ERRORS.append(f"Indexable page missing from sitemap.xml: {url}")
    for url in sorted(extra):
        ERRORS.append(f"Sitemap URL without indexable index.html: {url}")


# Scan literal URLs in HTML and embedded JS (including the home book catalog).
AMAZON_URL = re.compile(
    r"""https?://(?:(?:www\.)?amazon\.co\.jp|amzn\.to|link\.amazon)/[^\s"'<>\x60]+""", re.I
)


def affiliate_urls(ledger):
    allowed = set()
    for book in ledger["books"]:
        # A stale direct URL must not bypass the confirmed ASIN requirement.
        if book.get("url_current") and not re.search(r"/(?:dp|gp/product)/", book["url_current"], re.I):
            allowed.add(book["url_current"])
        if book.get("asin_status") == "confirmed" and book.get("asin"):
            allowed.add(ledger["amazon"]["link_format"].format(asin=book["asin"]))
    return allowed


def check_affiliates(source, rel, allowed):
    for url in sorted(set(AMAZON_URL.findall(source))):
        check(html.unescape(url) in allowed, f"Amazon URL missing from affiliates.json in {rel}: {url}")


def has_article_image(value):
    if isinstance(value, list):
        return any(has_article_image(item) for item in value)
    if isinstance(value, dict):
        return any(has_article_image(value.get(key)) for key in ("url", "contentUrl", "@id"))
    return isinstance(value, str) and bool(value.strip())


def verify_seo() -> None:
    allowed = affiliate_urls(json.loads(read("affiliates.json")))
    htmls = sorted(p for p in ROOT.rglob("index.html") if ".git" not in p.parts)
    sm_tree = ET.parse(ROOT / "sitemap.xml")
    sm_ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sm_locs = {el.text.strip() for el in sm_tree.findall(".//s:loc", sm_ns) if el.text}
    stamps = {item.findtext("s:loc", namespaces=sm_ns): item.findtext("s:lastmod", namespaces=sm_ns)
              for item in sm_tree.findall("s:url", sm_ns)}
    inlinks = Counter()
    body_targets = set()
    pages = {}
    for p in htmls:
        rel = p.relative_to(ROOT).as_posix()
        url_path = "/" if rel == "index.html" else "/" + rel[:-len("index.html")]
        pages[url_path] = p
        inlinks[url_path] = 0

    differences = Counter()
    slash_issues = []
    indexable = set()
    titles = {}
    descs = {}
    for url_path, p in pages.items():
        rel = p.relative_to(ROOT).as_posix()
        s = p.read_text(encoding="utf-8", errors="ignore")
        markup = PageMarkup()
        check_affiliates(s, rel, allowed)
        markup.feed(s)
        markup.close()
        slash_issues.extend(markup.missing_slashes(url_path, pages))
        full_url = SITE + url_path
        # Existing policy excludes only explicit noindex. Exercises remain public.
        if not markup.noindex:
            indexable.add(full_url)
            if markup.redirect:
                print(f"Review redirect (still counted): {url_path}")

            for date in modification_dates(s):
                check(date.isoformat() == stamps.get(full_url), f"Date mismatch in {rel}: run scripts/update-lastmod.py {url_path}")

            # Shared menus and footers can hide pages with no contextual links.
            body = re.sub(r"<!--.*?-->|<(script|nav|header|footer)\b[^>]*>.*?</\1>", "", s, flags=re.I | re.S)
            main = re.search(r"<main\b[^>]*>(.*?)</main>", body, re.I | re.S)
            for href in re.findall(r"""<a\s[^>]*?\bhref=["']([^"']+)["']""", main[1] if main else body, re.I):
                target = urlsplit(urljoin(full_url, href))
                if target.hostname == "mylexsophia.com" and target.path != url_path:
                    body_targets.add(target.path)

        seen_out = set()
        for href in re.findall(r'href=["\'](/[^"\'#?]*)[#?"\']', s):
            if href in ("", "/"):
                continue
            t1 = ROOT / href.lstrip("/") / "index.html"
            t2 = ROOT / href.lstrip("/")
            check(t1.exists() or t2.exists(), f"Broken internal link in {rel}: {href}")
            norm = href if href.endswith("/") else href + "/"
            if norm in inlinks and norm != url_path and norm not in seen_out:
                inlinks[norm] += 1
                seen_out.add(norm)

        for src in re.findall(r'src=["\'](/[^"\'#?]+)[#?"\']', s):
            t_src = ROOT / src.lstrip("/")
            check(t_src.exists(), f"Broken local asset src in {rel}: {src}")

        breadcrumbs = []
        ld_types = set()
        headlines = set()
        graph_ids = set()
        for ld in re.findall(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', s, re.S | re.I):
            try:
                # Include nested Article nodes in lists, not just top-level @graph entries.
                def check_article(node):
                    types = node.get("@type")
                    if types == "Article" or (isinstance(types, list) and "Article" in types):
                        target = node.get("url") or node.get("@id") or ""
                        check(has_article_image(node.get("image")), f"Missing Article.image in {rel} {target}")
                    return node

                obj = json.loads(ld, object_hook=check_article)
                def _walk_types(o):
                    if isinstance(o, dict):
                        t = o.get("@type")
                        if isinstance(o.get("headline"), str):
                            headlines.add(o["headline"])
                        if isinstance(t, str):
                            if t in ("Organization", "WebSite") and o.get("@id"):
                                check(o["@id"] not in graph_ids, f"Duplicate {t} in {rel}")
                                graph_ids.add(o["@id"])
                            ld_types.add(t)
                            if t == "BreadcrumbList":
                                breadcrumbs.append(o.get("itemListElement", []))
                            if t == "FAQPage":
                                check_faq(s, o, rel)
                        elif isinstance(t, list):
                            ld_types.update(t)
                        if isinstance(o.get("@graph"), list):
                            for it in o["@graph"]:
                                _walk_types(it)
                    elif isinstance(o, list):
                        for it in o:
                            _walk_types(it)
                _walk_types(obj)
            except Exception as e:
                ERRORS.append(f"Invalid JSON-LD in {rel}: {e}")

        if markup.noindex:
            continue

        # Canonical & essential OG / Twitter tags
        check_markup(s, rel, breadcrumbs)
        expected_canon = "https://mylexsophia.com" + url_path
        mc = re.search(r'<link[^>]+rel=["\']canonical["\'][^>]+href=["\'](.*?)["\']', s, re.I)
        check(bool(mc) and mc.group(1).strip() == expected_canon, f"Canonical missing or mismatch in {rel}")
        for prop in ("og:title", "og:description", "og:image", "og:url"):
            check(bool(re.search(rf'<meta[^>]+property=["\']{prop}["\'][^>]+content=["\'][^"\']+["\']', s, re.I)),
                  f"Missing {prop} in {rel}")
        check(bool(re.search(r'<meta[^>]+name=["\']twitter:card["\']', s, re.I)), f"Missing twitter:card in {rel}")

        # Core JSON-LD entities
        check("Organization" in ld_types, f"Missing Organization JSON-LD in {rel}")
        check("WebSite" in ld_types, f"Missing WebSite JSON-LD in {rel}")
        if url_path != "/":
            check("BreadcrumbList" in ld_types, f"Missing BreadcrumbList JSON-LD in {rel}")

        # Affiliate disclosure & rel=sponsored hygiene (AFFILIATE.md)
        if re.search(r'amazon\.co\.jp|amzn\.to|lexsophia-22', s, re.I):
            check("アフィリエイトリンク" in s or "Amazonアソシエイト" in s,
                  f"Affiliate link without disclosure in {rel}")
            for am in re.finditer(r'<a\b[^>]*href=["\'][^"\']*(?:amazon\.co\.jp|amzn\.to)[^"\']*["\'][^>]*>', s, re.I):
                check("sponsored" in am.group(0).lower(), f"Affiliate link missing rel=sponsored in {rel}")

        mt = re.search(r"<title>(.*?)</title>", s, re.S | re.I)
        check(bool(mt), f"Missing <title> in {rel}")
        if mt:
            t = re.sub(r"\s+", " ", mt.group(1)).strip()
            check(t not in titles, f"Duplicate <title> in {rel} and {titles.get(t)}")
            titles[t] = rel
            def title_key(value):
                return re.sub(r"[|–—-]LexSophia$", "", normalized_text(value), flags=re.I)

            fields = []
            for key in ("og:title", "twitter:title", "title"):
                if markup.meta.get(key) and title_key(markup.meta[key]) != title_key(t):
                    fields.append("meta:" + key)
            if any(title_key(h) != title_key(t) for h in headlines):
                fields.append("JSON-LD headline")
            # Descriptions are summaries. Compare them with other descriptions only.
            description = markup.meta.get("description")
            for key in ("og:description", "twitter:description"):
                if description and markup.meta.get(key) and normalized_text(markup.meta[key]) != normalized_text(description):
                    fields.append(key)
            if fields:
                differences.update(fields)
                differences["pages"] += 1
                print(f"WARN {url_path} metadata mismatch: {', '.join(fields)}")
            if rel.startswith(("toeic-part6-", "toeic-part7-")) and rel != "toeic-part7-timer/index.html":
                check(len(t) <= 60, f"Part 6/7 title too long ({len(t)}): {rel}")

        md = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', s, re.S | re.I)
        check(bool(md), f"Missing meta description in {rel}")
        if md:
            d = re.sub(r"\s+", " ", md.group(1)).strip()
            check(d not in descs, f"Duplicate meta description in {rel} and {descs.get(d)}")
            descs[d] = rel

    # Also check standalone documents such as 404.html without indexing them.
    for p in sorted(ROOT.rglob("*.html")):
        if p.name == "index.html" or ".git" in p.parts:
            continue
        markup = PageMarkup()
        source = p.read_text(encoding="utf-8", errors="ignore")
        check_affiliates(source, p.relative_to(ROOT).as_posix(), allowed)
        markup.feed(source)
        markup.close()
        slash_issues.extend(markup.missing_slashes("/" + p.relative_to(ROOT).as_posix(), pages))
    print(f"Missing trailing slash (report only): {len(slash_issues)} links, "
          f"{len({path for _, _, path in slash_issues})} distinct paths")
    for source, line, path in slash_issues:
        print(f"  {source}:{line} -> {path}")
    print("Metadata warnings:", dict(differences))
    check_index_coverage(indexable, sm_locs)
    for loc in sorted(sm_locs):
        check(urlsplit(loc).path in body_targets, f"No contextual inbound link: {loc}")

    # llms.txt sync with sitemap.xml
    llms_path = ROOT / "llms.txt"
    check(llms_path.exists(), "llms.txt missing")
    if llms_path.exists():
        llms_urls = set(re.findall(r'https://mylexsophia\.com/[^\s\)]*', llms_path.read_text(encoding="utf-8")))
        for loc in sorted(sm_locs - llms_urls):
            ERRORS.append(f"sitemap.xml URL missing from llms.txt: {loc}")

    for url_path, cnt in inlinks.items():
        if url_path != "/":
            check(cnt >= 3, f"Weak internal linking (<3 inbound links, has {cnt}): {url_path}")


def main() -> int:
    check_tool_counts(check=True)
    verify_sitemap()
    verify_invariants()
    verify_seo()
    if ERRORS:
        print("FAIL:")
        for e in ERRORS:
            print(" -", e)
        return 1
    print("OK: sitemap, SEO, and all UX/logic invariants verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
