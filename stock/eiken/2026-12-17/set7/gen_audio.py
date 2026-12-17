import json, subprocess, os
from concurrent.futures import ThreadPoolExecutor
BASE = '/home/hatch/workspace/eiken-stock/2026-12-17/set7'
jobs = json.load(open(os.path.join(BASE, 'audio-jobs.json')))
VOICES = {'M': 'avocado_v2:MAI_01', 'W': 'avocado_v2:MAI_03'}
OUT = os.path.join(BASE, 'audio')
os.makedirs(OUT, exist_ok=True)
def render(job):
    out = os.path.join(OUT, job['file'])
    if os.path.exists(out) and os.path.getsize(out) > 1000:
        return (job['file'], 'skip')
    r = subprocess.run(['/opt/hatch/bin/tts', 'speak', '--output', out, '--voice', VOICES[job['voice']], '--text-stdin'],
                       input=job['text'].encode(), capture_output=True, timeout=180)
    ok = r.returncode == 0 and os.path.exists(out) and os.path.getsize(out) > 1000
    return (job['file'], 'ok' if ok else 'FAIL: ' + r.stdout.decode()[-200:] + r.stderr.decode()[-200:])
done, fails = 0, []
with ThreadPoolExecutor(max_workers=4) as ex:
    for fname, status in ex.map(render, jobs):
        done += 1
        if status.startswith('FAIL'): fails.append((fname, status))
        if done % 20 == 0: print(f'{done}/{len(jobs)}', flush=True)
print('DONE total', done, 'fails', len(fails))
for f, s in fails: print('FAILED:', f, s)
