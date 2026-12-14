"""Keep existing publication dates intact; align only modification dates."""
import datetime
import re

MODIFIED = re.compile(r'("dateModified"\s*:\s*")(\d{4}-\d{2}-\d{2})(")')
VISIBLE = re.compile(r'更新日：(\d{4})年(\d{1,2})月(\d{1,2})日')


def modification_dates(content):
    for match in MODIFIED.finditer(content):
        yield datetime.date.fromisoformat(match[2])
    for match in VISIBLE.finditer(content):
        yield datetime.date(*map(int, match.groups()))


def sync_dates(content, date):
    content = MODIFIED.sub(lambda m: m[1] + date.isoformat() + m[3], content)
    return VISIBLE.sub(f"更新日：{date.year}年{date.month}月{date.day}日", content)
