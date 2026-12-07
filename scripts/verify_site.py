#!/usr/bin/env python3
"""Lightweight regression & integrity verifier for LexSophia static site."""
from pathlib import Path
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
    check("function pickWeakestSkill(" in idx, "TOEIC missing pickWeakestSkill()")
    check("sa-skill-verdicts" in idx, "TOEIC missing #sa-skill-verdicts in self-analysis")
    check("function selectQuickReviewMeta(" in idx, "TOEIC missing selectQuickReviewMeta()")
    check("残っている苦手から" in idx, "TOEIC missing past-fallback quick review label")
    check("hero-mode-summary" in idx, "TOEIC hero missing #hero-mode-summary")
    check("mode === 'quick-review'" in idx, "TOEIC missing ?mode=quick-review deep link")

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


def main() -> int:
    verify_sitemap()
    verify_invariants()
    if ERRORS:
        print("FAIL:")
        for e in ERRORS:
            print(" -", e)
        return 1
    print("OK: sitemap & all UX/logic invariants verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
