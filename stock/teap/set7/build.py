#!/usr/bin/env python3
"""Build TEAP Listening Set 7 stock files from batch content. Mirrors set5 exactly."""
import json, os, sys
from collections import Counter

BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BASE, 'batches'))
import content_p1a, content_p1b, content_p1c, content_p2a, content_p2b

PREFIX = 's7'
AUD = '/teap/audio/'
jobs = []

def sp_label(sp):
    return '男' if sp == 'M' else '女'

def add_job(fname, voice, text):
    jobs.append({'file': fname, 'voice': voice, 'text': text})

# ---------- Part 1 ----------
p1 = []

for i, it in enumerate(content_p1a.ITEMS, start=1):
    qid = f'L-1A-{i:02d}'
    turns = []
    for t, (sp, en, ja) in enumerate(it['turns'], start=1):
        fn = f'{PREFIX}-l-1a-{i:02d}-t{t}.mp3'
        turns.append({'speaker': sp, 'text': en, 'audio': AUD + fn})
        add_job(fn, sp, en)
    qfn = f'{PREFIX}-l-1a-{i:02d}-q.mp3'
    add_job(qfn, 'M', 'Question. ' + it['question'])
    ja = '\n'.join(f"{sp_label(sp)}：{ja}" for sp, en, ja in it['turns'])
    p1.append({
        'id': qid, 'num': i, 'part': '1A', 'situation': it['situation'],
        'turns': turns, 'question': it['question'], 'options': it['options'],
        'answer': it['answer'], 'audioQuestion': AUD + qfn, 'jaScript': ja,
        'evidence': it['evidence'], 'explanation': it['explanation'], 'trapType': it['trapType'],
    })

for j, it in enumerate(content_p1b.ITEMS, start=11):
    idx = j - 10
    qid = f'L-1B-{j}'
    fn = f'{PREFIX}-l-1b-{j}-t1.mp3'
    add_job(fn, it['speaker'], it['text'])
    qfn = f'{PREFIX}-l-1b-{j}-q.mp3'
    add_job(qfn, 'M', 'Question. ' + it['question'])
    p1.append({
        'id': qid, 'num': j, 'part': '1B', 'situation': it['situation'],
        'turns': [{'speaker': it['speaker'], 'text': it['text'], 'audio': AUD + fn}],
        'question': it['question'], 'options': it['options'],
        'answer': it['answer'], 'audioQuestion': AUD + qfn,
        'jaScript': f"{sp_label(it['speaker'])}：{it['ja']}",
        'evidence': it['evidence'], 'explanation': it['explanation'], 'trapType': it['trapType'],
    })

for j, it in enumerate(content_p1c.ITEMS, start=21):
    qid = f'L-1C-{j}'
    fn = f'{PREFIX}-l-1c-{j}-t1.mp3'
    add_job(fn, it['speaker'], it['text'])
    p1.append({
        'id': qid, 'num': j, 'part': '1C', 'situation': it['situation'],
        'turns': [{'speaker': it['speaker'], 'text': it['text'], 'audio': AUD + fn}],
        'question': it['question'], 'options': it['options'], 'chartOptions': it['charts'],
        'answer': it['answer'],
        'jaScript': f"{sp_label(it['speaker'])}：{it['ja']}",
        'evidence': it['evidence'], 'explanation': it['explanation'], 'trapType': it['trapType'],
    })

# ---------- Part 2 ----------
p2 = []
num = 26

for si, st in enumerate(content_p2a.SETS, start=1):
    turns = []
    for t, (sp, en, ja) in enumerate(st['turns'], start=1):
        fn = f'{PREFIX}-l-2a-set{si}-t{t}.mp3'
        turns.append({'speaker': sp, 'text': en, 'audio': AUD + fn})
        add_job(fn, sp, en)
    ja = '\n'.join(f"{sp_label(sp)}：{ja}" for sp, en, ja in st['turns'])
    qs = []
    for qi, q in enumerate(st['questions'], start=1):
        qs.append({
            'id': f'L-2A-{si}-{qi}', 'num': num, 'question': q['question'],
            'options': q['options'], 'answer': q['answer'], 'evidence': q['evidence'],
            'explanation': q['explanation'], 'trapType': q['trapType'],
        })
        num += 1
    p2.append({
        'setId': f'L-2A-SET{si}', 'part': '2A', 'title': st['title'],
        'situation': st['situation'], 'turns': turns, 'jaScript': ja, 'questions': qs,
    })

for si, st in enumerate(content_p2b.SETS, start=1):
    turns = []
    for t, (en, ja) in enumerate(st['turns'], start=1):
        fn = f'{PREFIX}-l-2b-set{si}-t{t}.mp3'
        turns.append({'speaker': st['speaker'], 'text': en, 'audio': AUD + fn})
        add_job(fn, st['speaker'], en)
    ja = f"{sp_label(st['speaker'])}：" + '\n'.join(ja for en, ja in st['turns'])
    qs = []
    for qi, q in enumerate(st['questions'], start=1):
        qs.append({
            'id': f'L-2B-{si}-{qi}', 'num': num, 'question': q['question'],
            'options': q['options'], 'answer': q['answer'], 'evidence': q['evidence'],
            'explanation': q['explanation'], 'trapType': q['trapType'],
        })
        num += 1
    s = {
        'setId': f'L-2B-SET{si}', 'part': '2B', 'title': st['title'],
        'situation': st['situation'], 'turns': turns,
    }
    if st.get('chart'):
        s['stimulusChart'] = st['chart']
    s['jaScript'] = ja
    s['questions'] = qs
    p2.append(s)

# ---------- Emit Part 1 JS (header + CONFIG copied verbatim from set5) ----------
set5_p1 = open(os.path.expanduser('~/workspace/teap-stock/set5/out/teap-listening-part1.js')).read()
marker = 'window.TEAP_LISTENING_P1 = '
header = set5_p1[:set5_p1.index(marker)]
out1 = header + marker + json.dumps(p1, ensure_ascii=False, indent=2) + ';\n'
open(os.path.join(BASE, 'out', 'teap-listening-part1.js'), 'w').write(out1)

out2 = '/* TEAP Listening STOCK Set 7 — Part 2. NOT pushed. */\n'
out2 += 'window.TEAP_LISTENING_P2 = ' + json.dumps(p2, ensure_ascii=False, indent=2) + ';\n'
open(os.path.join(BASE, 'out', 'teap-listening-part2.js'), 'w').write(out2)

with open(os.path.join(BASE, 'audio-jobs.json'), 'w') as f:
    json.dump(jobs, f, ensure_ascii=False, indent=1)

# ---------- Validation ----------
errors = []
allq = list(p1)
for s in p2:
    allq.extend(s['questions'])
print('total questions:', len(allq))
print('answer distribution:', dict(sorted(Counter(q['answer'] for q in allq).items())))
print('P1 answers:', dict(sorted(Counter(q['answer'] for q in p1).items())))
p2q = [q for s in p2 for q in s['questions']]
print('P2 answers:', dict(sorted(Counter(q['answer'] for q in p2q).items())))
for part in ['1A', '1B', '1C']:
    print(part, dict(sorted(Counter(q['answer'] for q in p1 if q['part'] == part).items())))
ids = [q['id'] for q in allq]
if len(ids) != len(set(ids)):
    errors.append('duplicate question ids within set7')
if [q['num'] for q in allq] != list(range(1, 51)):
    errors.append('num sequence broken')
# evidence must appear in the item's own script text
def script_text(item):
    return ' '.join(t['text'] for t in item['turns'])
for q in p1:
    if q['evidence'] not in script_text(q):
        errors.append(f"evidence not in script: {q['id']}")
for s in p2:
    st = script_text(s)
    for q in s['questions']:
        if q['evidence'] not in st:
            errors.append(f"evidence not in script: {q['id']}")
# audio jobs vs data references
job_files = {j['file'] for j in jobs}
referenced = set()
for q in p1:
    for t in q['turns']:
        referenced.add(t['audio'].split('/')[-1])
    if 'audioQuestion' in q:
        referenced.add(q['audioQuestion'].split('/')[-1])
for s in p2:
    for t in s['turns']:
        referenced.add(t['audio'].split('/')[-1])
if job_files != referenced:
    errors.append(f'job/reference mismatch: only-jobs={sorted(job_files - referenced)} only-ref={sorted(referenced - job_files)}')
print('audio jobs:', len(jobs))
print('ERRORS:', errors if errors else 'none')
