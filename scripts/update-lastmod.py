"""Update only explicitly reviewed public pages. Example: python scripts/update-lastmod.py /admissions/"""
import argparse
import datetime
import re
from pathlib import Path
from page_dates import sync_dates

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://mylexsophia.com"
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("paths", nargs="+", help="Canonical directory paths with leading and trailing /")
parser.add_argument("--date", type=datetime.date.fromisoformat, default=datetime.date.today())
parser.add_argument("--add", action="store_true", help="Allow adding new indexable pages")
args = parser.parse_args()
sitemap = ROOT / "sitemap.xml"
xml = sitemap.read_text()
updates = {}
for path in dict.fromkeys(args.paths):
    if not re.fullmatch(r"/(?:[a-z0-9-]+/)*", path):
        parser.error(f"Invalid path: {path}")
    url = SITE + path
    page = ROOT / path[1:] / "index.html"
    content = page.read_text()
    updated = sync_dates(content, args.date)
    if content != updated:
        updates[page] = updated
    if f'rel="canonical" href="{url}"' not in content or re.search(r'<meta[^>]+noindex', content, re.I):
        parser.error(f"Check indexing and canonical: {path}")
    loc = f"<loc>{url}</loc>"
    stamp = f"<lastmod>{args.date}</lastmod>"
    if loc in xml:
        xml, count = re.subn(re.escape(loc) + r"(\s*)<lastmod>[^<]*</lastmod>",
                             lambda m: loc + m[1] + stamp, xml)
        if count != 1:
            parser.error(f"Missing or duplicate lastmod: {path}")
    elif args.add:
        xml = xml.replace("</urlset>", f"  <url>\n    {loc}\n    {stamp}\n  </url>\n</urlset>")
    else:
        parser.error(f"Not in sitemap: {path}")
for page, updated in updates.items():
    page.write_text(updated)
sitemap.write_text(xml)
