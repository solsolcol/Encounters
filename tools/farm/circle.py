#!/usr/bin/env python3
"""circle.py · THE FARM'S SECOND YARD: CIRCLECI'S THIRTY MACHINES (R310, R312, R313, 28 Dec 2026), asked from here as farm.py asks GitHub's.
  python3 -I tools/farm/circle.py ask "<name>" "<command>" [ "<name>" "<command>" ... ] [--by X] [--mins N] [--want "assets browser"] [--commit <id>] [--no-wait]      each command on a machine of its own (4 cores, 15 GB), the build in dist/, the browser ready
  python3 -I tools/farm/circle.py files <ask>      what they left, in $FARMDIR/<ask>/files/<name>/ (as farm.py files)
  python3 -I tools/farm/circle.py wait <ask>
The key is the session's own (the proxy lays it on: no key is ever here). Free: 30,000 credits a month (20 a machine-minute); an open project's 400,000 once its setting is on. All of it is public: nothing private in a command."""
import sys, os, json, time, subprocess, pathlib, re, urllib.request, concurrent.futures as cf
R = pathlib.Path(__file__).resolve().parents[2]; HOME = pathlib.Path(os.environ.get('FARMDIR') or '/tmp/enc-farm'); API = 'https://circleci.com/api/v2'; SLUG = 'circleci/V518kQYu458HhDYDjneP6v/JH6yYod9aqbGysmAp4fNyU'; DEF = '91606f79-56a4-4bc9-aad9-a563dc697f7f'; BR = 'claude/vigilant-maxwell-frsy11'
def call(m, u, body=None, raw=False):
    a = ['curl', '-sS', '-L', '-m', '120', '-X', m, u if u.startswith('http') else API + u] + (['-H', 'Content-Type: application/json', '-d', json.dumps(body)] if body is not None else [])
    for i in range(4):
        r = subprocess.run(a, capture_output=True)
        if r.returncode == 0:
            if raw: return r.stdout
            try: return json.loads(r.stdout or b'{}')
            except ValueError: pass
        time.sleep(2 + 3 * i)
    raise SystemExit('circle: no answer: ' + (r.stderr or r.stdout).decode()[:300])
def git(*a): return subprocess.run(['git', *a], cwd=R, capture_output=True, text=True)
def lay(id_, A):      # the ask, put on the branch by a commit of its own, through a tree of its own (nobody's half-done work goes with it)
    f = f'tools/farm/circle/{id_}.json'; blob = subprocess.run(['git', 'hash-object', '-w', '--stdin'], cwd=R, input=json.dumps(A, ensure_ascii=False, indent=0), capture_output=True, text=True).stdout.strip()
    for i in range(6):
        with_lock = ['flock', '-w', '90', '/tmp/enc-git.lock']; subprocess.run(with_lock + ['git', 'fetch', '-q', 'origin', BR], cwd=R); tip = git('rev-parse', 'FETCH_HEAD').stdout.strip(); ix = f'/tmp/circle-{id_}.ix'; e = dict(os.environ, GIT_INDEX_FILE=ix)
        g = lambda *a: subprocess.run(['git', *a], cwd=R, env=e, capture_output=True, text=True); g('read-tree', tip); g('update-index', '--add', '--cacheinfo', f'100644,{blob},{f}'); t = g('write-tree').stdout.strip(); os.path.exists(ix) and os.remove(ix)
        c = subprocess.run(['git', 'commit-tree', t, '-p', tip, '-m', f'circle: {len(A["jobs"])} jobs on {A["commit"][:8]} by {A["by"]}\n\nCo-Authored-By: {os.environ.get("ENC_COAUTHOR", "Claude Opus 5.6")} <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01V2f71yehXpZ7zrZXHAXSz4'], cwd=R, capture_output=True, text=True).stdout.strip()
        if git('push', '-q', 'origin', f'{c}:refs/heads/{BR}').returncode == 0: return c
        time.sleep(2 + 2 * i)
    raise SystemExit('circle: the ask could not be pushed')
def jobof(pid):
    for w in call('GET', f'/pipeline/{pid}/workflow').get('items', []):
        for j in call('GET', f'/workflow/{w["id"]}/job').get('items', []): return w['status'], j.get('job_number'), j['status']
    return None, None, None
def files(id_, only=None):
    I = json.loads((HOME / id_ / 'circle.json').read_text()); w, n, _ = jobof(I['pipeline']); L, t = [], ''
    while True:
        d = call('GET', f'/project/{SLUG}/{n}/artifacts' + (f'?page-token={t}' if t else '')); L += d.get('items', []); t = d.get('next_page_token')
        if not t: break
    def get(a):
        k = a['node_index']; nm = re.sub(r'[^\w.-]', '_', I['jobs'][k]) if k < len(I['jobs']) else str(k); p = HOME / id_ / 'files' / nm / re.sub(r'^out/', '', a['path'])
        if only and nm not in only: return 0
        if p.exists(): return 1
        p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(call('GET', a['url'], raw=True)); return 1
    with cf.ThreadPoolExecutor(16) as ex: print(sum(ex.map(get, L)), 'files in', HOME / id_ / 'files')
def wait(id_):
    I = json.loads((HOME / id_ / 'circle.json').read_text()); t0 = time.time(); last = ''
    while time.time() - t0 < 5400:
        w, n, s = jobof(I['pipeline'])
        if s != last: print(f'{int(time.time() - t0):>4}s {w} · job {n} · {s}', flush=True); last = s
        if w in ('success', 'failed', 'canceled', 'error', 'not_run', 'unauthorized') or (w is None and time.time() - t0 > 120): break
        time.sleep(6)
    if n: files(id_)
    for i, nm in enumerate(I['jobs']):
        p = HOME / id_ / 'files' / re.sub(r'[^\w.-]', '_', nm); m = p / 'machine.txt'; w = p / 'words.txt'; tail = lambda q: (q.read_text(errors='replace').strip().split('\n') or [''])[-1][:170] if q.exists() else 'nothing came'; e = re.search(r'ended (\d+) after (\d+)s', m.read_text()) if m.exists() else None
        print(('ok ' if e and e[1] == '0' else 'RED') + f' {e[2] if e else "?"} s {nm} · {tail(w) if e else tail(m)}', flush=True)
def main(a):
    raise SystemExit('circle: NOT TO BE USED. CircleCI suspended Chad\'s account on 28 Dec 2026, 21:10 UTC, minutes after our first two asks (2 machines, then 24 at once on a brand-new free account). No reason was given. Only he can settle it, with their support; nobody asks this yard again, nor looks for a way round it, unless he says so. Use tools/farm/farm.py')
    if a[0] in ('files', 'wait'): return globals()[a[0]](a[1])
    o = {'by': 'MAIN', 'mins': '40', 'want': 'build browser', 'commit': ''}; J = []; i = 1; nowait = False
    while i < len(a):
        if a[i] == '--no-wait': nowait = True; i += 1
        elif a[i].startswith('--'): o[a[i][2:]] = a[i + 1]; i += 2
        else: J.append({'name': a[i], 'run': a[i + 1], 'mins': int(o['mins']), 'want': o['want']}); i += 2
    for j in J: j['mins'], j['want'] = int(o['mins']), o['want']
    if not o['commit']: subprocess.run(['flock', '-w', '90', '/tmp/enc-git.lock', 'git', 'fetch', '-q', 'origin', BR], cwd=R); o['commit'] = git('rev-parse', 'FETCH_HEAD').stdout.strip()
    c = git('rev-parse', o['commit']).stdout.strip(); id_ = time.strftime('%d%H%M%S') + '-' + o['by'].upper(); at = lay(id_, {'id': id_, 'by': o['by'], 'commit': c, 'jobs': J})
    p = call('POST', f'/project/{SLUG}/pipeline/run', {'definition_id': DEF, 'config': {'branch': BR}, 'checkout': {'branch': BR}, 'parameters': {'id': id_, 'at': at, 'n': len(J)}})
    if not p.get('id'): raise SystemExit('circle: not begun: ' + json.dumps(p)[:400])
    (HOME / id_).mkdir(parents=True, exist_ok=True); (HOME / id_ / 'circle.json').write_text(json.dumps({'pipeline': p['id'], 'number': p.get('number'), 'jobs': [j['name'] for j in J]})); print(f'ASKED {id_}: {len(J)} jobs on {c[:8]}, CircleCI pipeline {p.get("number")}', flush=True)
    if not nowait: wait(id_)
if __name__ == '__main__': main(sys.argv[1:] or ['-h']) if len(sys.argv) > 1 else print(__doc__)
