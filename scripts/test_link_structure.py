#!/usr/bin/env python3
"""
C2 Candidate 3: Additional internal link & site structure auditor.
Checks:
  1. Parent hub -> child page coverage (strict URL hierarchy + logical clusters)
  2. Orphan / weakly-linked pages, contextual inbound links, BFS click depth from /
  3. Missing trailing slash links (HTML <a>/<area>, canonical/og:url, JS string check)
  4. Broken internal links (paths) & sitemap/noindex coverage (read-only)
Does NOT modify any page, sitemap.xml, llms.txt, or existing scripts.
"""
from collections import Counter, defaultdict, deque
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://mylexsophia.com"
HOST = "mylexsophia.com"


class LinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.noindex = False
        self.redirect = False
        self.canonical = None
        self.og_url = None
        self.base = None
        self.links = []  # (line, href, in_main, in_chrome, in_cluster)
        self.tag_stack = []  # (tag, is_chrome, is_cluster)

    def _flags(self):
        in_main = any(t == "main" for t, _, _ in self.tag_stack)
        in_chrome = any(c for _, c, _ in self.tag_stack)
        in_cluster = any(cl for _, _, cl in self.tag_stack)
        return in_main, in_chrome, in_cluster

    def handle_starttag(self, tag, attrs):
        values = {k.lower(): (v or "") for k, v in attrs}
        cls = values.get("class", "")
        is_chrome = tag in ("header", "footer", "nav")
        is_cluster = "seo-cluster" in cls.split()
        if tag not in ("meta", "link", "area", "base", "br", "hr", "img", "input", "source"):
            self.tag_stack.append((tag, is_chrome, is_cluster))
        if tag == "base" and self.base is None:
            self.base = values.get("href")
        if tag in ("a", "area") and "href" in values:
            href = values["href"].strip()
            if href:
                in_main, in_chrome, in_cluster = self._flags()
                self.links.append((self.getpos()[0], href, in_main, in_chrome, in_cluster))
        if tag == "link" and "canonical" in values.get("rel", "").lower().split():
            self.canonical = values.get("href", "").strip()
        if tag == "meta":
            name = values.get("name", "").strip().lower()
            prop = values.get("property", "").strip().lower()
            content = values.get("content", "")
            if name == "robots" and "noindex" in re.split(r"[,\s]+", content.lower()):
                self.noindex = True
            if values.get("http-equiv", "").strip().lower() == "refresh":
                self.redirect |= bool(re.search(r";\s*url\s*=", content.lower()))
            if prop == "og:url":
                self.og_url = content.strip()

    def handle_endtag(self, tag):
        for i in range(len(self.tag_stack) - 1, -1, -1):
            if self.tag_stack[i][0] == tag:
                del self.tag_stack[i:]
                break


def resolve_internal(source_path: str, base_href: str, href: str):
    if not href or href.startswith(("#", "?", "mailto:", "tel:", "javascript:", "data:")):
        return None
    base = urljoin(SITE + source_path, base_href or "")
    parsed = urlsplit(urljoin(base, href))
    if parsed.scheme not in ("http", "https") or parsed.hostname != HOST:
        return None
    return parsed.path or "/"


def main() -> int:
    index_files = sorted(p for p in ROOT.rglob("index.html") if ".git" not in p.parts)
    standalone_files = sorted(
        p for p in ROOT.rglob("*.html") if ".git" not in p.parts and p.name != "index.html"
    )

    pages = {}
    parsed = {}
    for p in index_files:
        rel = p.relative_to(ROOT).as_posix()
        url_path = "/" if rel == "index.html" else "/" + rel[:-len("index.html")]
        pages[url_path] = p
        ext = LinkExtractor()
        ext.feed(p.read_text(encoding="utf-8", errors="ignore"))
        ext.close()
        parsed[url_path] = ext

    standalone_parsed = {}
    for p in standalone_files:
        url_path = "/" + p.relative_to(ROOT).as_posix()
        ext = LinkExtractor()
        ext.feed(p.read_text(encoding="utf-8", errors="ignore"))
        ext.close()
        standalone_parsed[url_path] = ext

    indexable = sorted(u for u, e in parsed.items() if not e.noindex)
    noindex_pages = sorted(u for u, e in parsed.items() if e.noindex)
    redirect_pages = sorted(u for u, e in parsed.items() if e.redirect)

    # Sitemap read-only
    sm_path = ROOT / "sitemap.xml"
    sm_locs = set()
    if sm_path.exists():
        tree = ET.parse(sm_path)
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        sm_locs = {urlsplit(el.text.strip()).path for el in tree.findall(".//s:loc", ns) if el.text}

    # Build link graph & diagnostics
    all_out = defaultdict(set)          # src -> set(dst normalized page)
    contextual_out = defaultdict(set)   # src -> dst inside <main> and outside <header>/<nav>/<footer>
    body_noncluster_out = defaultdict(set)  # src -> dst inside <main>, outside <header>/<nav>/<footer>/.seo-cluster
    in_all = Counter()
    in_ctx = Counter()
    in_body = Counter()
    broken = []
    missing_slash = []
    canon_issues = []

    all_docs = list(parsed.items()) + list(standalone_parsed.items())
    for src, ext in all_docs:
        src_is_page = src in parsed
        if src_is_page and not ext.noindex:
            if ext.canonical and urlsplit(ext.canonical).path != src:
                canon_issues.append((src, "canonical", ext.canonical))
            if ext.og_url and urlsplit(ext.og_url).path != src:
                canon_issues.append((src, "og:url", ext.og_url))

        for line, href, in_main, in_chrome, in_cluster in ext.links:
            dst = resolve_internal(src, ext.base, href)
            if not dst:
                continue
            if not dst.endswith("/") and dst + "/" in pages:
                missing_slash.append((src, line, href, dst))
                norm = dst + "/"
            elif dst in pages:
                norm = dst
            else:
                # Check if file exists on disk (asset / pdf / html)
                target = ROOT / dst.lstrip("/")
                if not target.exists():
                    broken.append((src, line, href, dst))
                continue

            if src_is_page and norm != src:
                all_out[src].add(norm)
                if in_main and not in_chrome:
                    contextual_out[src].add(norm)
                if in_main and not in_chrome and not in_cluster:
                    body_noncluster_out[src].add(norm)

    # Count inbound links from indexable + noindex pages separately (and combined like verify_site.py)
    for src, targets in all_out.items():
        for dst in targets:
            in_all[dst] += 1
    for src, targets in contextual_out.items():
        if not parsed[src].noindex:
            for dst in targets:
                in_ctx[dst] += 1
    for src, targets in body_noncluster_out.items():
        if not parsed[src].noindex:
            for dst in targets:
                in_body[dst] += 1

    # Check JS-embedded route strings without trailing slash (informational only)
    js_slash_hints = []
    for js in sorted(ROOT.rglob("*.js")):
        if any(part in js.parts for part in (".git", "scripts", "tests", "node_modules")):
            continue
        txt = js.read_text(encoding="utf-8", errors="ignore")
        rel = js.relative_to(ROOT).as_posix()
        for m in re.finditer(r"""(?:href|url)\s*[:=]\s*["'](/(?!/)[^"'#?]+)["']""", txt):
            p = m.group(1)
            if not p.endswith("/") and p + "/" in pages:
                line = txt.count("\n", 0, m.start()) + 1
                js_slash_hints.append((rel, line, p))

    # BFS click depth from "/"
    depth = {"/": 0}
    q = deque(["/"])
    while q:
        cur = q.popleft()
        for nxt in all_out[cur]:
            if nxt not in depth:
                depth[nxt] = depth[cur] + 1
                q.append(nxt)
    unreachable = sorted(u for u in indexable if u not in depth)
    max_depth = max(depth.values()) if depth else 0
    depth_hist = Counter(depth[u] for u in indexable if u in depth)

    # Parent hub -> child page coverage
    hubs = {}
    for u in sorted(pages):
        if u == "/":
            continue
        # Direct children (one segment deeper)
        direct_children = [
            c for c in indexable
            if c != u and c.startswith(u) and c[len(u):].strip("/").count("/") == 0
        ]
        all_desc = [c for c in indexable if c != u and c.startswith(u)]
        if all_desc:
            hubs[u] = (direct_children, all_desc)

    hub_missing_direct = {}
    hub_missing_desc = {}
    for hub, (direct, desc) in hubs.items():
        if parsed[hub].noindex:
            continue
        linked = all_out[hub]
        md = sorted(c for c in direct if c not in linked)
        ma = sorted(c for c in desc if c not in linked)
        if md:
            hub_missing_direct[hub] = md
        if ma:
            hub_missing_desc[hub] = ma

    # Also check logical flat clusters (e.g. /toeic-part6-* from /practice/, /toeic-part7-* from /toeic-part7/)
    cluster_checks = [
        ("/practice/", [u for u in indexable if re.match(r"^/toeic-part[1-7]", u)]),
        ("/toeic-part7/", [u for u in indexable if re.match(r"^/toeic-part7-\d+/$", u)]),
        ("/toeic-part5/", [u for u in indexable if re.match(r"^/toeic-part5-", u)]),
        ("/toeic-listening/", [u for u in indexable if re.match(r"^/toeic-part[1-4]-", u)]),
    ]
    cluster_missing = {}
    for hub, members in cluster_checks:
        if hub not in pages:
            continue
        miss = sorted(m for m in members if m != hub and m not in all_out[hub])
        if miss:
            cluster_missing[hub] = miss

    # Orphans & weak pages
    orphans = sorted(u for u in indexable if u != "/" and in_all[u] == 0)
    weak = sorted((u, in_all[u]) for u in indexable if u != "/" and 0 < in_all[u] < 3)
    no_ctx = sorted(u for u in indexable if u != "/" and in_ctx[u] == 0)
    only_cluster = sorted(u for u in indexable if u != "/" and in_ctx[u] > 0 and in_body[u] == 0)
    sm_missing = sorted(set(indexable) - sm_locs)
    sm_extra = sorted(sm_locs - set(indexable))

    # Print Report
    print("=== Link & Structure Audit Summary ===")
    print(f"Total index.html pages: {len(pages)} (indexable: {len(indexable)}, noindex: {len(noindex_pages)}, redirect: {len(redirect_pages)})")
    print(f"Standalone HTML files scanned: {len(standalone_files)}")
    print(f"Sitemap URLs: {len(sm_locs)} (missing from sitemap: {len(sm_missing)}, extra in sitemap: {len(sm_extra)})")
    print(f"Click depth from /: max={max_depth}, unreachable={len(unreachable)}, histogram={dict(sorted(depth_hist.items()))}")
    print(f"Broken internal links (HTML): {len(broken)}")
    print(f"Missing trailing slash links (HTML): {len(missing_slash)}")
    print(f"Missing trailing slash hints (JS literals): {len(js_slash_hints)}")
    print(f"Canonical / og:url path mismatches: {len(canon_issues)}")
    print(f"Orphan pages (0 inbound links): {len(orphans)}")
    print(f"Weak pages (1-2 inbound links): {len(weak)}")
    print(f"No contextual inbound link (<main> outside header/nav/footer): {len(no_ctx)}")
    print(f"Only .seo-cluster inbound link (0 main-body non-cluster links): {len(only_cluster)}")
    print(f"Hubs inspected (URL hierarchy): {len(hubs)}")
    print(f"Hubs missing direct child links: {len(hub_missing_direct)} ({sum(len(v) for v in hub_missing_direct.values())} missing links)")
    print(f"Hubs missing deeper descendant links: {len(hub_missing_desc)} ({sum(len(v) for v in hub_missing_desc.values())} missing links)")

    if noindex_pages:
        print("\n--- Noindex pages ---")
        for u in noindex_pages:
            print(f"  {u}")
    if redirect_pages:
        print("\n--- Redirect pages ---")
        for u in redirect_pages:
            print(f"  {u}")
    if broken:
        print("\n--- Broken internal links ---")
        for s, ln, h, d in broken:
            print(f"  {s}:{ln} -> {h} (resolved {d})")
    if missing_slash:
        print("\n--- Missing trailing slash links (HTML) ---")
        for s, ln, h, d in missing_slash:
            print(f"  {s}:{ln} -> {h} (target {d}/)")
    if js_slash_hints:
        print("\n--- Missing trailing slash hints (JS literals) ---")
        for s, ln, p in js_slash_hints:
            print(f"  {s}:{ln} -> {p} (target {p}/)")
    if canon_issues:
        print("\n--- Canonical / og:url path mismatches ---")
        for s, kind, val in canon_issues:
            print(f"  {s} [{kind}] -> {val}")
    if unreachable:
        print("\n--- Unreachable from / ---")
        for u in unreachable:
            print(f"  {u}")
    if orphans:
        print("\n--- Orphan pages (0 inbound) ---")
        for u in orphans:
            print(f"  {u}")
    if weak:
        print("\n--- Weakly linked pages (1-2 inbound) ---")
        for u, cnt in weak:
            print(f"  {u} ({cnt})")
    if no_ctx:
        print("\n--- No contextual inbound link ---")
        for u in no_ctx:
            print(f"  {u}")
    if only_cluster:
        print("\n--- Only .seo-cluster inbound link (0 main-body non-cluster links) ---")
        for u in only_cluster:
            print(f"  {u} (all={in_all[u]}, ctx={in_ctx[u]})")
    if hub_missing_direct:
        print("\n--- Parent Hub -> Missing Direct Children ---")
        for hub, miss in sorted(hub_missing_direct.items()):
            print(f"  {hub} (missing {len(miss)}):")
            for m in miss:
                print(f"    - {m}")
    if hub_missing_desc:
        print("\n--- Parent Hub -> Missing Descendants (including nested) ---")
        for hub, miss in sorted(hub_missing_desc.items()):
            print(f"  {hub} (missing {len(miss)}):")
            for m in miss:
                print(f"    - {m}")
    if cluster_missing:
        print("\n--- Logical Cluster Hub -> Missing Members (informational) ---")
        for hub, miss in sorted(cluster_missing.items()):
            print(f"  {hub} (missing {len(miss)}):")
            for m in miss:
                print(f"    - {m}")
    if sm_missing or sm_extra:
        print("\n--- Sitemap mismatches ---")
        for u in sm_missing:
            print(f"  MISSING IN SITEMAP: {u}")
        for u in sm_extra:
            print(f"  EXTRA IN SITEMAP: {u}")

    if "--ctx" in sys.argv:
        print("\n--- Inbound source pages (URL, total, contextual) ---")
        for url in indexable:
            print(f"{url}\t{in_all[url]}\t{in_ctx[url]}")

    # Hard failure conditions: broken links, missing trailing slash in HTML, orphans, unreachable, missing direct hub->child
    hard_issues = len(broken) + len(missing_slash) + len(orphans) + len(unreachable) + len(weak) + len(no_ctx) + sum(len(v) for v in hub_missing_direct.values())
    return 1 if hard_issues > 0 else 0


if __name__ == "__main__":
    sys.exit(main())
