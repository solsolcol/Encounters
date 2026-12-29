#!/usr/bin/env python3
"""mac.py "<command>" [--commit <id>] [--mins 45]   THE MAC, ASKED FROM HERE (29 Dec 2026; mac.sh says what it is): the ask is laid in ask.json and pushed alone, its run is waited for, its words told, what it left brought to /tmp/enc-mac/<run>/. mac.py --last: the newest run's words again. One ask at a time"""
import sys, json, subprocess, time, pathlib, io, zipfile
R = pathlib.Path(__file__).resolve().parents[3]; A = sys.argv[1:]; B = 'claude/vigilant-maxwell-frsy11'; REPO = 'repos/solsolcol/encounters/'
def sh(*a): return subprocess.run(a, capture_output=True, text=True, cwd=R)
def api(p, raw=False):
    for i in range(5):
        r = subprocess.run(['gh', 'api', REPO + p], capture_output=True, cwd=R)
        if r.returncode == 0: return r.stdout if raw else json.loads(r.stdout)
        time.sleep(6)
    return None
def val(k, d): return A[A.index(k) + 1] if k in A else d
def home(run):
    d = pathlib.Path('/tmp/enc-mac') / str(run); d.mkdir(parents=True, exist_ok=True)
    for x in (api(f'actions/runs/{run}/artifacts') or {}).get('artifacts', []):
        z = api(f'actions/artifacts/{x["id"]}/zip', raw=True)
        if z: zipfile.ZipFile(io.BytesIO(z)).extractall(d)
    w = d / 'words.txt'; print(w.read_text() if w.exists() else 'no words came home'); print('in', d)
if '--last' in A: home(api(f'actions/workflows/mac.yml/runs?per_page=1')['workflow_runs'][0]['id']); sys.exit(0)
commit = val('--commit', '') or sh('git', 'rev-parse', 'origin/' + B).stdout.strip(); f = R / 'tools/farm/mac/ask.json'; f.write_text(json.dumps({'commit': commit, 'run': A[0], 'at': time.strftime('%d %b %H:%M:%S', time.gmtime())}, indent=1) + '\n')
p = sh('sh', 'tools/gitsave.sh', 'farm: the Mac asked: ' + A[0][:90], 'tools/farm/mac/ask.json'); print((p.stdout + p.stderr).strip().splitlines()[-1][:160]); me = sh('git', 'rev-parse', 'HEAD').stdout.strip(); t0 = time.time(); run = None; was = ''
while time.time() - t0 < int(val('--mins', '45')) * 60:
    if not run: run = next((r['id'] for r in (api(f'actions/workflows/mac.yml/runs?per_page=5') or {}).get('workflow_runs', []) if r['head_sha'] == me or r['head_commit']['message'].startswith('farm: the Mac asked: ' + A[0][:40]) and time.time() - t0 > 60), None); print('run', run, flush=True) if run else None
    else:
        r = api(f'actions/runs/{run}'); s = r and r['status']
        if s != was: print(round(time.time() - t0), 's', s, flush=True); was = s
        if s == 'completed': home(run); sys.exit(0)
    time.sleep(12)
print('not ended in time; later: mac.py --last')
