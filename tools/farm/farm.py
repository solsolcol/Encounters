#!/usr/bin/env python3
"""farm.py · THE FARM, ASKED FROM HERE (R232, R233, 24 Dec 2026: faster, by dividing the work, and nothing checked less). Every job on a machine of its own, up to twenty at once, 4 cores and 16 GB each, lent by GitHub to a public repository for nothing;
NO GRAPHICS CARD there: pictures are drawn in software, as here. What needs the card, or real speed, stays on the rented machine (docs/WORKFLOW.md, "The farm").

  python3 -I tools/farm/farm.py ask "<name>" "<command>" [ "<name>" "<command>" ... ] [options]     each command on a machine of its own, in the project's folder, the build in dist/ (ENC_DIST), the browser ready
  python3 -I tools/farm/farm.py check --patch <file.diff>     a piece that is not in the tree yet: the finale's motion check, the faces on their lines, every chapter's data and names, four machines, about two minutes (a patch of parts is put together there)
  python3 -I tools/farm/farm.py harness [all | @release | <names>] [options]                          the harnesses of runtests.mjs, one a machine
  python3 -I tools/farm/farm.py film <chapter> [<film>[=<from>-<to>] ...] [--patch <diff>] [--build N] [--vs <build>] [--pages phone,desk]      STILLS OF ITS FILMS WITHOUT A CARD: full size, every three seconds, phone and desktop; with a patch before and after, and the pairs for a blind judge (tools/farm/film.py); its answer is opened by: ... judged <folder> 1X 2Y 3=
  python3 -I tools/farm/farm.py builds [--watch]      every new build number runs its harnesses there by itself: what is red now and was green for the build before it, a line each, and the table in docs/FARM.md. --watch: goes on looking for 28 minutes (under Monitor)
  python3 -I tools/farm/farm.py busy                  how many machines are at work now, whose, and how many jobs wait
  python3 -I tools/farm/farm.py drop <ask> [...]      AN ASK NO LONGER WANTED, TAKEN BACK CLEANLY: its jobs still waiting on GitHub end by themselves, well, seconds after their turn comes (never cancel a run: that can send Chad a mail)
  python3 -I tools/farm/farm.py wait <ask>            the words of an ask already pushed, a line a job as it ends
  python3 -I tools/farm/farm.py words <ask> [<name>]  the whole words of its jobs (kept in $FARMDIR/<ask>/)
  python3 -I tools/farm/farm.py files <ask> [<name>]  what they left in FARM_OUT and the pictures they took

  options:  --build 194 | --commit <id>   what is tried (default: the branch's last pushed commit; --build: the commit that made that build)
            --patch <file.diff>           laid on that commit there: a piece not yet in the tree is tried without touching it
            --with <a.mjs,b.json,...>     files of one's own, laid there in farm-with/ (text): node farm-with/a.mjs
            --mins 40                     the hard limit of each command          --light   no build, no assets, no browser (a check that reads the source alone)
            --want "assets browser"       what is laid out before the command (build: the assets and the build; the default is "build browser")
            --drawn                       (harness) every page drawn. Unsaid: a harness that looks at no picture runs with nothing drawn (UNDRAWN below), its answers the same line by line, in a third of the time; a build's own suite is always drawn
            --suite                       (harness) told as a build's own suite, so that `builds` reads it into the table
            --on card2 | github           where: the second rented machine (with the card, ten lanes: tools/farm/card.py), or GitHub's. Unsaid: GitHub's, and by itself the rented one when more than 25 jobs wait there. ITS WORDS ARE READ THERE, the ask says how; exit 3: asked, not answered here
            --by H-X  --no-wait
NEVER STOP A RUN on GitHub, one's own or another's (no .../cancel): a stopped run may send Chad a mail as a red one does. An ask no longer wanted is taken back with `drop`; stopping this program here is harmless.
TWENTY MACHINES ARE LENT TO ALL OF US TOGETHER: a piece is checked by `check` and the harnesses it can break; every harness runs by itself on every build. With --patch, `harness all` leaves out what the patch cannot reach, and says so.
Run it in the background: it pushes the ask at once and says one line a job as it ends:   ok 132 s walk · <its last line>.  Exit 1 if any was not ok.
All of it is public, as the repository is: nothing private in a command, a patch or what a check prints. Only a push of this branch starts it, and no run ever ends red (a red run would send Chad a mail): the verdict is in the words."""
import sys, os, json, re, subprocess, time, pathlib, io, zipfile
R = pathlib.Path(__file__).resolve().parents[2]; ASK = R / 'tools/farm/ask'; REPO = 'repos/solsolcol/encounters'
HOME = pathlib.Path(os.environ.get('FARMDIR') or '/tmp/enc-farm'); T0 = time.time(); CARD2 = pathlib.Path('/tmp/enc-farm/card2.json')      # ({"session": "<its id>"}, laid there while the second machine is on and taken away before it is stopped, never in the repository; "held": "<why, until when>" beside it: nothing is sent there meanwhile)
def sh(*a, **k): return subprocess.run(a, capture_output=True, text=True, cwd=R, **k)
def git(*a):
    r = sh('git', *a)
    if r.returncode: sys.exit('git ' + ' '.join(a) + ': ' + r.stderr.strip()[:300])
    return r.stdout.strip()
def api(path, *a, raw=False):
    for i in range(4):
        r = subprocess.run(['gh', 'api', path if path.startswith('repos') else REPO + '/' + path, *a], capture_output=True, cwd=R)
        if r.returncode == 0: return r.stdout if raw else json.loads(r.stdout or b'null')
        if b'HTTP 40' in r.stderr or b'HTTP 41' in r.stderr: break
        time.sleep(4 * (i + 1))
    raise RuntimeError(r.stderr.decode(errors='replace').strip()[:200])
def say(*a): print(*a, flush=True)

def opts(A):
    o, rest, i = {'mins': 40, 'by': ''}, [], 0
    while i < len(A):
        if A[i] in ('--light', '--no-wait', '--watch', '--suite', '--drawn', '--moving'): o[A[i][2:]] = True
        elif A[i].startswith('--'): o[A[i][2:]] = A[i + 1]; i += 1
        else: rest.append(A[i])
        i += 1
    return o, rest

def queued():
    """how many jobs wait on GitHub now"""
    import concurrent.futures as fu
    ids = [r['id'] for r in api('actions/workflows/farm.yml/runs?per_page=60').get('workflow_runs', []) if r['status'] != 'completed']
    with fu.ThreadPoolExecutor(8) as P: return sum(P.map(lambda i: sum(j['status'] not in ('in_progress', 'completed') for j in api(f'actions/runs/{i}/jobs?per_page=100')['jobs']), ids))

def place(o):
    """where an ask goes: where it was told to, or the rented machine when it stands ready and GitHub's queue is long"""
    held = json.loads(CARD2.read_text()).get('held') if CARD2.exists() else ''
    if held: o.get('on') == 'card2' and say(f'the second rented machine takes no check now ({held}): this goes to GitHub'); return 'github'
    if o.get('on') in ('github', 'card2') or o.get('suite') or not CARD2.exists():
        if o.get('on') == 'card2' and not CARD2.exists(): sys.exit('the second rented machine is not on (no /tmp/enc-farm/card2.json): ask without --on')
        return o.get('on') or 'github'
    try: n = queued()
    except RuntimeError: return 'github'
    if n > 25: say(f'{n} jobs wait on GitHub: this goes to the second rented machine (--on github to have it there all the same)'); return 'card2'
    return 'github'

def commit_of(o):
    if o.get('build'):
        w = f'BUILD = "{o["build"]}"'; c = next((c for c in git('log', '--format=%H', '-S', w, '--', 'build.py').split('\n') if c and w in git('show', c + ':build.py')), None)      # (the words' coming and their going are both found: the commit that has them)
        if not c: sys.exit(f'no commit made build {o["build"]}')
    else: c = git('rev-parse', o.get('commit') or '@{u}')
    if sh('git', 'merge-base', '--is-ancestor', c, '@{u}').returncode: sys.exit(f'{c[:8]} is not pushed yet: push it, or give its change as --patch')
    return c

def ask(jobs, o):
    ASK = R / ('tools/farm/card' if place(o) == 'card2' else 'tools/farm/ask'); on2 = ASK.name == 'card'
    c = commit_of(o); id_ = time.strftime('%d%H%M%S', time.gmtime()) + ('-' + re.sub(r'\W', '', o['by'])[:12] if o['by'] else ''); ASK.mkdir(parents=True, exist_ok=True)
    # what has been asked before is taken away with this push (an ask is read once, by the run its own push started)
    old = [f for f in ASK.iterdir() if f.name != 'README.md' and time.time() - f.stat().st_mtime > 900]; [f.unlink() for f in old]
    A = {'id': id_, 'by': o['by'], 'commit': c, **({'most': int(o['most'])} if o.get('most') else {}), 'jobs': [dict(name=n, run=r, mins=int(m or o['mins']), want='' if o.get('light') else o.get('want') or 'build browser') for n, r, m in jobs]}; paths = [ASK / (id_ + '.json')]
    if o.get('patch') or o.get('with'):
        t = pathlib.Path(o['patch']).read_text(encoding='utf-8') if o.get('patch') else ''
        if t and not t.endswith('\n'): t += '\n'
        for f in filter(None, str(o.get('with') or '').split(',')):      # (a new file, written as the diff that makes it)
            L = pathlib.Path(f).read_text(encoding='utf-8').split('\n'); end = L[-1] == ''; L = L[:-1] if end else L; q = 'farm-with/' + pathlib.Path(f).name
            t += f'diff --git a/{q} b/{q}\nnew file mode 100644\n--- /dev/null\n+++ b/{q}\n@@ -0,0 +1,{len(L)} @@\n' + ''.join('+' + l + '\n' for l in L) + ('' if end else '\\ No newline at end of file\n')
        if len(t) > 2_000_000: sys.exit('a patch over 2 MB is not sent')
        A['patch'] = id_ + '.patch'; (ASK / A['patch']).write_text(t, encoding='utf-8'); paths.append(ASK / A['patch'])
    paths[0].write_text(json.dumps(A, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', f'farm: {len(jobs)} jobs on {c[:8]}{" with a patch" if o.get("patch") or o.get("with") else ""}{" by " + o["by"] if o["by"] else ""} ({", ".join(n for n, _, _ in jobs)[:120]})', *[str(p.relative_to(R)) for p in paths + old])
    if r.returncode: sys.exit('the ask was not pushed: ' + (r.stderr or r.stdout).strip()[:300])
    d = HOME / id_; d.mkdir(parents=True, exist_ok=True)
    (d / 'ask.json').write_text(json.dumps(dict(A, tip=git('rev-parse', 'HEAD'), t=time.time()))); say(f'ASKED {id_}: {len(jobs)} jobs on {c[:8]}{" · ON THE SECOND RENTED MACHINE" if on2 else ""}')
    if on2: say(f'its words, a line a job, waiting up to 40 s for news: mcp__Higgsfield__gpu_rental_exec, session_id {json.loads(CARD2.read_text())["session"]}, timeout_s 55, command: python3 -I /root/farm/card.py show {id_}\n(a job\'s whole words: ... show {id_} "<its name>"; what it left: /root/farm/out/{id_}/<nn>/)'); sys.exit(3)
    return id_

def run_of(id_):
    """the run this ask's own push started: the push may have carried other commits after it, so every run since is looked at for its jobs' names"""
    a = json.loads((HOME / id_ / 'ask.json').read_text()); f = HOME / id_ / 'run'
    if f.exists() and f.read_text().strip(): return a, f.read_text().strip()
    want = {j['name'] for j in a['jobs']}; t = time.time()
    while time.time() - t < 420:
        for r in api('actions/workflows/farm.yml/runs?per_page=30&event=push').get('workflow_runs', []):
            if r['head_sha'] == a['tip'] and r['status'] != 'completed': t = time.time()      # (it is there, and its plan waits for a machine like everything else)
            if r['head_sha'] == a['tip'] or sh('git', 'merge-base', '--is-ancestor', a['tip'], r['head_sha']).returncode == 0:
                J = api(f'actions/runs/{r["id"]}/jobs?per_page=100')['jobs']
                if want & {j['name'] for j in J}: f.write_text(str(r['id'])); return a, str(r['id'])
                if r['head_sha'] == a['tip'] and r['status'] == 'completed': sys.exit(f'the run of {id_} ended with no machine: its plan read no ask (https://github.com/solsolcol/Encounters/actions/runs/{r["id"]})')
        time.sleep(4)
    sys.exit(f'no run of the farm has begun for {id_} in seven minutes: gh api {REPO}/actions/runs')

def jobs_of(run):
    J, p = [], 1
    while True:
        x = api(f'actions/runs/{run}/jobs?per_page=100&page={p}')['jobs']; J += x
        if len(x) < 100: return [j for j in J if j['name'] != 'plan']
        p += 1

def why(id_, j, V):
    """the one line of a red that says what is wrong: the test's own words for it, else its last line"""
    try: t = (HOME / id_ / (re.sub(r'[^\w.-]', '_', j['name']) + '.txt')).read_text()
    except OSError: t = ''
    for q in (r'ERR .*', r'.*(?:promise broken|MISSED:|NOT PASSED| FAILED).*', r'.*(?:Error|Timeout \d+ms).*', r'.*\b(?:false|FAIL)\b.*'):
        m = [x.strip().lstrip('! ') for x in re.findall(q, t) if not x.strip().startswith(('at ', '! at '))]
        if m: return re.sub(r'\s+', ' ', m[0])[:220]
    L = [l for l in V.get('last', '').split('\n') if l.strip()]; return (L[-1] if L else '').strip()[:220]

def words_of(id_, j):
    d = HOME / id_; d.mkdir(parents=True, exist_ok=True); k = re.sub(r'[^\w.-]', '_', j['name']); f = d / (k + '.txt'); v = d / (k + '.json')
    if v.exists(): return json.loads(v.read_text())
    N = {n['title']: n['message'] for n in api(f'check-runs/{j["id"]}/annotations?per_page=50') if n.get('title')}
    V = json.loads(N['verdict']) if N.get('verdict') else {'verdict': 'NOT RUN: ' + str(j.get('conclusion')), 'secs': 0, 'all': 0, 'last': '', 'machine': N.get('machine', '')}
    f.write_text(''.join(N[t] for t in sorted((t for t in N if t.startswith('words ')), key=lambda t: int(t[6:]))) or V.get('last', '')); (d / (k + '.machine.txt')).write_text(N.get('machine', '')); v.write_text(json.dumps(V)); return V

def wait(id_):
    a, run = run_of(id_); say(f'RUN https://github.com/solsolcol/Encounters/actions/runs/{run}'); seen, bad, t = set(), 0, time.time(); n = len(a['jobs']); names = {j['name'] for j in a['jobs']}; most = max(j['mins'] for j in a['jobs']) * 60 * (1 + (n - 1) // 20) + 2400
    while len(seen) < n and time.time() - t < most:
        for j in jobs_of(run):
            if j['name'] not in names or j['id'] in seen or j['status'] != 'completed': continue
            try: V = words_of(id_, j)
            except RuntimeError: continue
            seen.add(j['id']); ok = V['verdict'] == 'ok'; bad += not ok; last = [l for l in V.get('last', '').split('\n') if l.strip()]
            say(f'{"ok " if ok else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {j["name"]} · {((last[-1] if last else "") if ok else why(id_, j, V))[:200]}')
        if len(seen) < n: time.sleep(8)
    say(f'{len(seen) - bad} ok, {bad} not, {n - len(seen)} not ended; {round(time.time() - a["t"])} s since it was asked; words in {HOME / id_}'); return 1 if bad or len(seen) < n else 0

def files(id_, name=None):
    a, run = run_of(id_); d = HOME / id_ / 'files'; ids = {f'{id_}-{i + 1:02d}': j['name'] for i, j in enumerate(a['jobs'])}
    for x in api(f'actions/runs/{run}/artifacts?per_page=100')['artifacts']:
        if x['name'] not in ids or (name and ids[x['name']] != name): continue
        z = zipfile.ZipFile(io.BytesIO(api(f'actions/artifacts/{x["id"]}/zip', raw=True))); q = d / re.sub(r'[^\w.-]', '_', ids[x['name']]); q.mkdir(parents=True, exist_ok=True)
        for m in z.infolist():
            p = (q / m.filename).resolve()
            if str(p).startswith(str(q.resolve())): z.extract(m, q)
        say(f'{ids[x["name"]]}: {len(z.infolist())} files, {x["size_in_bytes"] // 1024} KB, in {q}')

def builds(watch=False):
    """the suites that begin by themselves (plan.mjs: jobs named "<build> · <harness>"), read into docs/FARM.md; said aloud is only what changed: a harness red that was green the last time it ran, and one green again"""
    f = HOME / 'builds.json'; HOME.mkdir(parents=True, exist_ok=True); D = json.loads(f.read_text()) if f.exists() else {}; t = saved = time.time(); order = lambda: sorted(D, key=int)
    def table():
        B = order()[-10:]; H = sorted({h for b in B for h in D[b] if h not in CARD}, key=lambda h: (LONG.index(h.split()[0]) if h.split()[0] in LONG else 99, h)); last = {}
        for h in H:
            for b in order(): last[h] = (b, D[b][h]) if h in D[b] else last.get(h)
        red = [f'`{h}` (build {last[h][0]}): {last[h][1]["last"]}' for h in H if not last[h][1]['ok']]; cell = lambda x: '' if not x else (f'{x["secs"]} s' if x['ok'] else '**RED**')
        s = '## The harnesses, build by build\n\nWritten by `python3 -I tools/farm/farm.py builds`; all above this line is written by hand. Every push with a new BUILD number runs them on GitHub\'s machines by itself. A gap: nothing that test reads had changed since the build before, or its run for that one was still at work. A number: green, in so many seconds, drawn in software. `fixture`, `step`, `cine`, `leak` and the HUD test\'s stillness are not here: they run on the second rented machine.\n\n**Red as they stand:** ' + ('none' if not red else '\n- ' + '\n- '.join(red)) + '\n\n| | ' + ' | '.join(B) + ' |\n|---|' + '---|' * len(B) + '\n' + ''.join(f'| {h} | ' + ' | '.join(cell(D[b].get(h)) for b in B) + ' |\n' for h in H)
        p = R / 'docs/FARM.md'; was = p.read_text(encoding='utf-8') if p.exists() else ''; MARK = '## The harnesses, build by build'; s = (was.split(MARK)[0] if MARK in was else '# The farm\n\n') + s; p.write_text(s, encoding='utf-8'); return s != was
    while True:
        import concurrent.futures as fu
        L = [r for r in api('actions/workflows/farm.yml/runs?per_page=100&event=push').get('workflow_runs', []) if f'{r["id"]}' not in D.get('0', {})]
        with fu.ThreadPoolExecutor(8) as P: Q = list(P.map(lambda r: jobs_of(r['id']), L))
        for r, J in zip(L, Q):
            S = [(m, j) for j in J for m in [re.match(r'(\d+) · (.+)$', j['name'])] if m]      # (whatever the run is called: "queued" is said of one while any of its jobs waits)
            for m, j in S:
                b, h = m[1], m[2]
                if j['status'] != 'completed' or h in D.get(b, {}): continue
                try: V = words_of('build-' + b, j)
                except RuntimeError: continue
                ok = V['verdict'] == 'ok'; L = [l for l in V.get('last', '').split('\n') if l.strip()]; before = [D[q][h]['ok'] for q in order() if h in D[q] and int(q) < int(b)]
                D.setdefault(b, {})[h] = {'ok': ok, 'secs': V['secs'], 'last': (L[-1] if L else '')[:160] if ok else V['verdict'] + ' · ' + why('build-' + b, j, V), 'job': j['id']}
                if not ok and (not before or before[-1]): say(f'RED build {b} {h}: {D[b][h]["last"]} · words: {HOME}/build-{b}/{re.sub(r"[^A-Za-z0-9_.-]", "_", j["name"])}.txt')
                elif ok and before and not before[-1]: say(f'green again: {h}, build {b}')
            if r['status'] == 'completed' or (not S and len(J) > 1): D.setdefault('0', {})[str(r['id'])] = {'ok': True, 'secs': 0, 'last': '', 'job': 0}
        done = D.pop('0', {}); f.write_text(json.dumps(dict(D, **({'0': done} if done else {})))); new = bool(D) and table(); D.update({'0': done} if done else {})
        if new and (not watch or time.time() - saved > 420): saved = time.time(); sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', 'farm: the harnesses, build by build', 'docs/FARM.md')
        if not watch or time.time() - t > 28 * 60: return
        time.sleep(25)

def whose(files):
    """of each changed file, the one chapter it is the own of: its source, its parts, or an asset whose key stands in that chapter's source and in no other's, nor in the engine's; '' for anything else (plan.mjs asks this too, on GitHub's machine)"""
    ch = lambda p: (re.match(r'src/chapters/(?:[^/]+/)?([^/]+)\.js$', p) or ['', ''])[1]; bp = (R / 'build.py').read_text(encoding='utf-8'); S = [(str(p.relative_to(R)), p.read_text(encoding='utf-8')) for p in [*(R / 'src').rglob('*.js'), *(R / 'src').rglob('*.mjs'), R / 'shell.html']]
    def one(f):
        m = re.match(r'(masters/(?:v[\d.]+|up/\w+))/(?:parts|pinned)/', f)
        if m and (R / m[1] / 'chapter.json').exists(): return ch(str(json.loads((R / m[1] / 'chapter.json').read_text(encoding='utf-8')).get('out') or ''))
        if m: m = re.search(r"OUT = os\.path\.join\(ROOT, '([^']+)'\)", (R / m[1] / 'assemble.py').read_text(encoding='utf-8')); return ch(m[1]) if m else ''
        if ch(f) or not re.match(r'assets/[^/]+$', f): return ch(f)
        K = re.findall(r"'(\w+)':\s*\('" + re.escape(f) + "'", bp); at = [ch(p) for p, t in S if any(re.search('[\'"`]' + k + '[\'"`]', t) for k in K)]; return at[0] if len(at) == 1 else ''
    return [one(f) for f in files]

def reach(J, patch):
    """of a list of harnesses, those a patch can reach: one that changes nothing but chapters' own files is walked in those chapters alone, and the two longest, which load no chapter but the fixture, are left to the build's own suite"""
    t = pathlib.Path(patch).read_text(encoding='utf-8'); F = sorted({f for f in re.findall(r'^(?:\+\+\+ b|--- a)/([^\t\n]+)', t, re.M) + re.findall(r'^diff --git a/(\S+) b/', t, re.M)}); F = [f for f in F if not re.match(r'(?:docs|masters(?!/(?:v[\d.]+|up/\w+)/(?:parts|pinned)/)|tools(?!/hud/)|\.github|\.claude)/|[^/]+\.(?:md|csv)$', f)]; own = whose(F)
    if not F or not all(own): return J
    keep = [j for j in J if not (j[0].startswith('walk ') and j[0][5:] not in own) and j[0].split()[0] not in ('fixture', 'hud')]
    if len(keep) < len(J): say(f'this patch changes nothing but {", ".join(sorted(set(own)))}: {len(keep)} of {len(J)} harnesses can be reached by it (the other chapters\' walks, the engine\'s test and the HUD\'s are left to the build\'s own suite; ask one by its name to have it all the same)')
    return keep

def busy():
    n = w = 0; L = []
    for r in api('actions/workflows/farm.yml/runs?per_page=60').get('workflow_runs', []):
        if r['status'] == 'completed': continue
        J = api(f'actions/runs/{r["id"]}/jobs?per_page=100')['jobs']; a = [j for j in J if j['status'] == 'in_progress']; q = [j for j in J if j['status'] not in ('in_progress', 'completed')]; n += len(a); w += len(q)
        L.append(f'  {len(a)} at work, {len(q)} wait · {r["created_at"][11:19]} · {r["head_commit"]["message"].splitlines()[0][:80]}' + (f' · longest: {min(a, key=lambda j: j["started_at"])["name"][:30]} since {min(j["started_at"] for j in a)[11:19]}' if a else ''))
    say(f'{n} machines at work, {w} jobs wait'); [say(l) for l in L]

HARD = {'hud': 120, 'final': 60, 'walk': 60, 'fixture': 120, 'leak': 60}
# the longest begin first (their seconds there, 24 Dec 2026), so that all end about together
LONG = ['fixture', 'hud', 'walk', 'leak', 'resume', 'final', 'restart', 'inv', 'menu', 'sound', 'tick', 'perf', 'sanity', 'pile', 'state']
# RED THERE, GREEN ON THE CARD, the same day: they read a moment after a fixed wait, and a machine that draws in software is not there yet. They stay on the rented machine (REAL_GPU=1); asked by name they run here all the same
CARD = {'fixture': 'an hour and more there, 14 minutes on the card; its shove and its hidden tab are read by the clock', 'step': 'the decision has not opened again 4 s after the key', 'cine': "a scene's fade and the prologue's black are read a drawn frame too soon", 'leak': 'pieces are counted after a fixed wait: green there on 195, red on 197, green on the card', 'hud motion': 'three cases of 192 had not come to rest in time; its other seven checks are green there'}
# WHAT LOOKS AT NO PICTURE (nodraw.mjs): each run both ways on one build, its answers compared line by line. What it cannot hear is a shader that does not compile: a build's own suite draws every chapter, and hears that
UNDRAWN = {'census', 'final', 'inv', 'menu', 'motion', 'pile', 'restart', 'resume', 'sanity', 'state', 'step', 'tick', 'title', 'walk'}      # (compared 24 Dec 2026 on build 200. NOT the same undrawn, so drawn always: ghost, hosted, perf, sound, cine, leak)
def harness(names, o):
    t = (R / 'runtests.mjs').read_text(encoding='utf-8'); L = re.findall(r"name: '(\w+)',\s*file: '([\w.]+)'.*?group: '(\w+)'", t)
    if len(L) < 20: sys.exit('runtests.mjs is not written as it was: its list cannot be read')
    HUDS = 'HUD_ONLY' in (R / 'hudtest.mjs').read_text(encoding='utf-8')
    # (@card: a build's tests that stay on a card, drawn: card.py begins them by itself on the second rented machine)
    if '@card' in names: return [(n, f'node runtests.mjs {n}', HARD.get(n, o['mins'])) for n, f, g in L if n in CARD] + [('walk e5c5', 'WALK_ONLY=e5c5 node runtests.mjs walk', HARD['walk'])] + ([('hud motion', 'HUD_ONLY=motion node runtests.mjs hud', HARD['hud'])] if HUDS else [])
    bare = not (o.get('drawn') or o.get('suite') or o.get('quiet')); go = lambda n, pre='', un=False: pre + ('NODE_OPTIONS=$NODRAW ' if (bare or un) and n in UNDRAWN else '') + 'node runtests.mjs ' + n
    if 'fixture' in names and o.get('on') != 'github' and not o.get('quiet') and place(o) == 'github':      # (24 Dec 2026: five of them at once held a quarter of GitHub's machines for an hour and a half)
        say('fixture is not asked of GitHub: 79 minutes there, 14 on a card. On the first rented machine: a job of its queue, `cd /root/enc && node runtests.mjs fixture` (a patch: tools/gpu/try.sh); on the second: --on card2 when it takes checks'); names = [n for n in names if n != 'fixture']
        if not names: sys.exit(2)
    pick = [n for n, f, g in L if n in names or ((not names or 'all' in names or '@' + g in names) and (n not in CARD or (bare and n in UNDRAWN)))]; pick.sort(key=lambda n: LONG.index(n) if n in LONG else 99)
    if (not names or 'all' in names) and not o.get('quiet'): say('these stay on the rented card: ' + '; '.join(f'{k} ({v})' for k, v in CARD.items() if not (bare and k in UNDRAWN)))
    if not pick: sys.exit('no such harness: ' + ' '.join(n for n, _, _ in L))
    out = [(n, go(n), HARD.get(n, o['mins'])) for n in pick if n != 'walk']
    if 'walk' in pick:      # (one chapter a machine, by the test's own list, so a chapter added to it is walked here too; three heavy ones in one browser took all of a machine's memory)
        K = re.findall(r"'(\w+)'", re.search(r'const KEYS = \[([^\]]*)\]', (R / 'walktest.mjs').read_text(encoding='utf-8'))[1]); at = min(len(out), sum(LONG.index(n) < 2 for n in pick if n in LONG and n != 'walk'))
        # (the finale drawn takes more than a machine's 16 GB there: undrawn, always; the cards draw it on every build)
        out[at:at] = [('walk ' + k, go('walk', f'WALK_ONLY={k} ', k == 'e5c5'), HARD['walk']) for k in K]
    if 'hud' in pick and HUDS:      # (its eight checks, a machine each)
        P = re.findall(r"'(\w+)'", re.search(r'const PARTS = \[([^\]]*)\]', (R / 'hudtest.mjs').read_text(encoding='utf-8'))[1]); at = next(i for i, j in enumerate(out) if j[0] == 'hud'); out[at:at + 1] = [('hud ' + k, f'HUD_ONLY={k} node runtests.mjs hud', HARD['hud']) for k in P if 'hud ' + k not in CARD]
    return out      # (through runtests.mjs: a harness that prints a fault and still ends well is red there)

if __name__ == '__main__':
    if len(sys.argv) < 3 and sys.argv[1:2] not in (['harness'], ['check'], ['builds'], ['busy']): print(__doc__); sys.exit(2)
    o, rest = opts(sys.argv[2:]); do = sys.argv[1]
    if do == 'ask':
        if not rest or len(rest) % 2: sys.exit('a name and a command, in pairs')
        id_ = ask([(rest[i], rest[i + 1], None) for i in range(0, len(rest), 2)], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do == 'builds': builds(o.get('watch'))
    elif do == 'busy': busy()
    elif do == 'drop':
        p = R / 'tools/farm/dropped.txt'; L = [l for l in (p.read_text().split('\n') if p.exists() else []) if l][-60:]; p.write_text('\n'.join(L + [x for x in rest if x not in L]) + '\n')
        r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', 'farm: taken back: ' + ', '.join(rest)[:100], 'tools/farm/dropped.txt'); say((r.stdout or r.stderr).strip().split('\n')[-1][:160])
    elif do == 'whose': print(json.dumps(whose(rest)))
    elif do == 'list': print(json.dumps([dict(name=n, run=r, mins=int(m)) for n, r, m in harness(rest, dict(o, quiet=1))], ensure_ascii=False))      # (plan.mjs reads it on GitHub's machine: one list, here)
    elif do == 'check': id_ = ask([('motion check', 'QUICK=1 PAGES=4 node tools/filmcheck/filmcheck.mjs', None), ('faces on the lines', 'node tools/face/lates.mjs', None), ('every chapter', 'node runtests.mjs chapter && node tools/namescan.mjs | tail -n 3 && node tools/askscan.mjs | tail -n 3', None), ('text', 'node runtests.mjs text', None)], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do == 'harness':
        J = harness(rest, o); J = reach(J, o['patch']) if o.get('patch') and (not rest or 'all' in rest or any(x.startswith('@') for x in rest)) else J; n = re.search(r'BUILD = "(\d+)"', git('show', commit_of(o) + ':build.py'))[1] if o.get('suite') else ''; id_ = ask([(f'{n} · {a}' if n else a, r, m) for a, r, m in J], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do in ('film', 'judged'):
        import importlib.util as iu
        sp = iu.spec_from_file_location('film', R / 'tools/farm/film.py'); F = iu.module_from_spec(sp); sp.loader.exec_module(F); sys.exit(F.main(rest, o, dict(ask=ask, wait=wait, files=files, say=say, commit_of=commit_of, HOME=HOME, R=R)) if do == 'film' else F.judged(rest))
    elif do == 'wait': sys.exit(wait(rest[0]))
    elif do == 'words':
        a, run = run_of(rest[0]); [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\n' + (HOME / rest[0] / (re.sub(r"[^\w.-]", "_", j["name"]) + ".txt")).read_text()) for j in jobs_of(run) if j['status'] == 'completed' and (len(rest) < 2 or j['name'] == rest[1])]
    elif do == 'files': files(*rest[:2])
    else: print(__doc__); sys.exit(2)
