import json,os,re,sys
from collections import Counter
ROOT='/home/hatch/workspace/eiken-stock/2026-12-17'
errors=[]; all_ids=set()
# prior stock ids
prior=set()
for d,f in [('2026-12-01','eiken-listening-bank-set3.js'),('2026-12-02','eiken-listening-bank-set4.js'),('2026-12-03','eiken-listening-bank-set5.js')]:
 t=open(f'/home/hatch/workspace/eiken-stock/{d}/{f}').read(); prior|=set(re.findall(r'"id": "(EL-[A-Z0-9-]+)"',t))
prior|={f'EL-G2-{n:02d}' for n in range(1,21)}|{f'EL-P1-{n:02d}' for n in range(1,21)}
for s,lo in [(6,51),(7,61)]:
 BASE=f'{ROOT}/set{s}'
 src=open(os.path.join(BASE,f'eiken-listening-bank-set{s}.js')).read()
 m=re.search(rf'window\.EIKEN_LISTENING_SET{s} = (\{{.*\}});\s*$',src,re.S); bank=json.loads(m.group(1))
 qs=bank['2']['questions']+bank['pre1']['questions']; ids=[q['id'] for q in qs]
 expected={f'EL-G2-{n}' for n in range(lo,lo+10)}|{f'EL-P1-{n}' for n in range(lo,lo+10)}
 if set(ids)!=expected: errors.append(f'set{s} ID mismatch {set(ids)^expected}')
 if set(ids)&prior: errors.append(f'set{s} collision prior {set(ids)&prior}')
 if set(ids)&all_ids: errors.append(f'set{s} collision other set')
 all_ids|=set(ids)
 for q in qs:
  if q['set']!=s: errors.append(q['id']+' set')
  if len(q['options'])!=4 or q['answer'] not in range(4): errors.append(q['id']+' options/answer')
  if not q.get('jaScript') or not q.get('explanation'): errors.append(q['id']+' ja/expl')
  if q['part']=='Part 1':
   spk=[t['speaker'] for t in q['turns']]
   if len(spk)!=4 or any(spk[i]==spk[i+1] for i in range(3)): errors.append(q['id']+' turns')
   lines=q['jaScript'].split('\n')
   if len(lines)!=4: errors.append(q['id']+' ja lines')
   for line,t in zip(lines,q['turns']):
    if not line.startswith('男：' if t['speaker']=='M' else '女：'): errors.append(q['id']+' ja prefix')
  else:
   wc=len(re.findall(r"[A-Za-z0-9’'’\-]+",q['turns'][0]['text']))
   if not 90<=wc<=120: errors.append(f"{q['id']} words {wc}")
 print(f'set{s} answers',dict(sorted(Counter(q["answer"] for q in qs).items())))
 ref=set()
 for q in qs:
  for t in q['turns']: ref.add(t['audio'].split('/')[-1])
  ref.add(q['questionAudio'].split('/')[-1])
 adir=os.path.join(BASE,'audio'); ondisk={f for f in os.listdir(adir) if f.endswith('.mp3')} if os.path.isdir(adir) else set()
 small=[f for f in ref&ondisk if os.path.getsize(os.path.join(adir,f))<=1000]
 print(f'set{s} audio referenced {len(ref)} ondisk {len(ondisk)} missing {sorted(ref-ondisk)} extra {sorted(ondisk-ref)} small {small}')
 if ref!=ondisk or small: errors.append(f'set{s} audio mismatch')
 if ondisk:
  sizes=[os.path.getsize(os.path.join(adir,f)) for f in ondisk]; print(f'set{s} size {min(sizes)//1024}KB-{max(sizes)//1024}KB')
print('ERRORS:',errors if errors else 'none'); sys.exit(1 if errors else 0)
