"""Run after editing /tools/ cards. Use --check for a read-only consistency check."""
import argparse
from collections import Counter
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def sync(check=False):
    index = ROOT / 'tools/index.html'
    html = index.read_text()
    cards = re.findall(r'<a class="tl-card(?: [^"]*)?"[^>]*>', html)
    if not cards:
        raise ValueError('Missing tool cards')
    counts = Counter(re.search(r'data-cat="([^"]+)"', card)[1] for card in cards)
    counts['all'] = len(cards)
    counts['featured'] = sum('data-featured="1"' in card for card in cards)
    html = re.sub(r'(<button [^>]*data-cat="([^"]+)"[^>]*>[^<]*（)\d+）',
                  lambda m: f'{m[1]}{counts[m[2]]}）', html)
    html = re.sub(r'"numberOfItems":\d+', f'"numberOfItems":{len(cards)}', html)
    html = re.sub(r"全\d+種", f"全{len(cards)}種", html)

    def section_count(m):
        size = m[0].count('<a class="tl-card')
        return re.sub(r'(<span class="tl-sec-count">[^<]*?)\d+種', lambda label: f'{label[1]}{size}種', m[0])

    html = re.sub(r'<section [^>]*data-group[^>]*>.*?</section>', section_count, html, flags=re.S)
    llms = ROOT / 'llms.txt'
    links = re.sub(r'無料英語ツール一覧（全\d+種）', f'無料英語ツール一覧（全{len(cards)}種）', llms.read_text())
    home = ROOT / 'index.html'
    shell = ROOT / 'assets/lexsophia-shell.js'
    def tool_labels(path):
        return re.sub(r'全\d+種(?=のツール一覧|）)', f'全{len(cards)}種', path.read_text())
    for path, updated in [(index, html), (llms, links), (home, tool_labels(home)), (shell, tool_labels(shell))]:
        if updated != path.read_text():
            if check:
                raise SystemExit('Outdated counts. Run python scripts/sync_tool_counts.py')
            path.write_text(updated)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    sync(parser.parse_args().check)
