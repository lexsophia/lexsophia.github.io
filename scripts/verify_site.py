#!/usr/bin/env python3
"""Lightweight regression & integrity verifier for LexSophia static site."""
from pathlib import Path
from collections import Counter
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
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
    check("TODAY\\'S SHORTEST REVIEW" in dash, "dashboard/index.html missing shortest review section")
    check("/?mode=quick-review" in dash, "dashboard/index.html missing TOEIC quick-review link")

    ielts_l = read("ielts/listening-practice/index.html")
    check("speechSynthesis" in ielts_l, "IELTS listening practice missing Web Speech playback")
    check("LexSophiaProgress.recordSession" in ielts_l, "IELTS listening practice missing progress recording")


def verify_seo() -> None:
    htmls = sorted(p for p in ROOT.rglob("index.html") if ".git" not in p.parts)
    sm_tree = ET.parse(ROOT / "sitemap.xml")
    sm_ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    sm_locs = {el.text.strip() for el in sm_tree.findall(".//s:loc", sm_ns) if el.text}
    inlinks = Counter()
    pages = {}
    for p in htmls:
        rel = p.relative_to(ROOT).as_posix()
        url_path = "/" if rel == "index.html" else "/" + rel[:-len("index.html")]
        pages[url_path] = p
        inlinks[url_path] = 0

    titles = {}
    descs = {}
    for url_path, p in pages.items():
        rel = p.relative_to(ROOT).as_posix()
        s = p.read_text(encoding="utf-8", errors="ignore")
        is_noindex = bool(re.search(r'<meta[^>]+name=["\']robots["\'][^>]+content=["\'][^"\']*noindex', s, re.I))
        if not is_noindex:
            full_url = "https://mylexsophia.com" + url_path
            check(full_url in sm_locs, f"Indexable page missing from sitemap.xml: {url_path}")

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

        for ld in re.findall(r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', s, re.S | re.I):
            try:
                json.loads(ld)
            except Exception as e:
                ERRORS.append(f"Invalid JSON-LD in {rel}: {e}")

        if is_noindex:
            continue

        mt = re.search(r"<title>(.*?)</title>", s, re.S | re.I)
        check(bool(mt), f"Missing <title> in {rel}")
        if mt:
            t = re.sub(r"\s+", " ", mt.group(1)).strip()
            check(t not in titles, f"Duplicate <title> in {rel} and {titles.get(t)}")
            titles[t] = rel
            if rel.startswith(("toeic-part6-", "toeic-part7-")) and rel != "toeic-part7-timer/index.html":
                check(len(t) <= 60, f"Part 6/7 title too long ({len(t)}): {rel}")

        md = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', s, re.S | re.I)
        check(bool(md), f"Missing meta description in {rel}")
        if md:
            d = re.sub(r"\s+", " ", md.group(1)).strip()
            check(d not in descs, f"Duplicate meta description in {rel} and {descs.get(d)}")
            descs[d] = rel

    for url_path, cnt in inlinks.items():
        if url_path != "/":
            check(cnt >= 1, f"Orphan page (0 inbound internal links): {url_path}")


def main() -> int:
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
