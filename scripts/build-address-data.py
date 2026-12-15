"""Run with the ZIP from https://www.post.japanpost.jp/service/search/zipcode/download/roman-zip.html
Update the attribution date on the address page when refreshing the data.
"""
import csv
import gzip
import io
from pathlib import Path
import sys
import zipfile

target = Path(__file__).resolve().parents[1] / "tools/address/places.gz"
with zipfile.ZipFile(sys.argv[1]) as source, source.open(source.namelist()[0]) as raw:
    rows = csv.reader(io.TextIOWrapper(raw, encoding="cp932"))
    places = []
    for code, prefecture, city, town, pr, cr, tr in rows:
        assert len(code) == 7 and code.isdigit()
        places.append('\t'.join([code, prefecture, city.replace('　',''), town, pr, cr, tr]))
assert len(places) > 100000
target.write_bytes(gzip.compress('\n'.join(places).encode(), mtime=0))
