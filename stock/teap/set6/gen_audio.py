import json, subprocess, os
from concurrent.futures import ThreadPoolExecutor
VOICES = {'M': 'avocado_v2:MAI_01', 'W': 'avocado_v2:MAI_03'}
base = os.path.expanduser('~/workspace/teap-stock/set6')
jobs = json.load(open(os.path.join(base, 'audio-jobs.json')))
os.makedirs(os.path.join(base, 'audio-out'), exist_ok=True)
items = [(os.path.join(base, 'audio-out', j['file']), j) for j in jobs]
def render(item):
    out, job = item
    if os.path.exists(out) and os.path.getsize(out) > 1000:
        return (out, 'skip')
    r = subprocess.run(['/opt/hatch/bin/tts', 'speak', '--output', out, '--voice', VOICES[job['voice']], '--text-stdin'],
                       input=job['text'].encode(), capture_output=True, timeout=180)
    ok = r.returncode == 0 and os.path.exists(out) and os.path.getsize(out) > 1000
    return (out, 'ok' if ok else 'FAIL: ' + r.stdout.decode()[-200:] + r.stderr.decode()[-200:])
done, fails = 0, []
with ThreadPoolExecutor(max_workers=4) as ex:
    for fname, status in ex.map(render, items):
        done += 1
        if status.startswith('FAIL'): fails.append((fname, status))
        if done % 40 == 0: print(f'{done}/{len(items)}', flush=True)
print('DONE total', done, 'fails', len(fails))
for f, s in fails: print('FAILED:', f, s)
