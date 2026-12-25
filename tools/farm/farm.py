#!/usr/bin/env python3
"""farm.py · THE FARM, ASKED FROM HERE (R232, R233, 24 Dec 2026: faster, by dividing the work, and nothing checked less). Every job on a machine of its own, up to twenty at once, 4 cores and 16 GB each, lent by GitHub to a public repository for nothing;
NO GRAPHICS CARD there: pictures are drawn in software, as here. What needs the card, or real speed, stays on the rented machine (docs/WORKFLOW.md, "The farm").

  python3 -I tools/farm/farm.py ask "<name>" "<command>" [ "<name>" "<command>" ... ] [options]     each command on a machine of its own, in the project's folder, the build in dist/ (ENC_DIST), the browser ready
  python3 -I tools/farm/farm.py check --patch <file.diff>     a piece that is not in the tree yet: the finale's motion check, the faces on their lines, every chapter's data and names, four machines, about two minutes (a patch of parts is put together there); of an older chapter's piece its own motion check, and that nothing in the chapter is gone
  python3 -I tools/farm/farm.py harness [all | @release | <names>] [options]                          the harnesses of runtests.mjs, one a machine
  python3 -I tools/farm/farm.py film <chapter> [<film>[=<from>-<to>] ...] [--patch <diff>] [--build N] [--vs <build>] [--pages phone,desk]      STILLS OF ITS FILMS WITHOUT A CARD: full size, every three seconds, phone and desktop; with a patch before and after, and the pairs for a blind judge (tools/farm/film.py); its answer is opened by: ... judged <folder> 1X 2Y 3=
  python3 -I tools/farm/farm.py now                   ONE GLANCE: what waits and runs, where, the oldest wait, whose
  python3 -I tools/farm/farm.py card2 on [<session>] | held "<why>" | off      the second machine takes asks and every build's own suite, or none      (card1 ...: the films' lane on the first)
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
            --on github | card2 | card1   NOT NEEDED, it is known from the command: a moving film or pictures held to the last digit (tools/gpu/rec.mjs, recany.mjs, hsame.mjs) go to the films' lane on the first rented machine (a script of your own that films: --on card1), everything else to GitHub, and to the second rented machine while GitHub's twenty are all at work and it would answer sooner. A RENTED ONE'S WORDS ARE READ THERE, the ask says how; exit 3: asked, not answered here
            --twice                       done again though the same change, tree and command was asked before (unsaid: that answer is given)
            --keep                        your older ask of the same names with another patch stays (unsaid: what of it has not begun is taken back)
            --by H-X  --no-wait
            --rank 0..4                   its place in the line, said by hand: 0 the finale's judge folders, 1 the finale's checks, 2 the net, 3 older chapters' stills, 4 older chapters' checks (unsaid: by who asks, and for what). What is not the finale's waits at home until GitHub's own queue is short
NEVER STOP A RUN on GitHub, one's own or another's (no .../cancel): a stopped run may send Chad a mail as a red one does. An ask no longer wanted is taken back with `drop`; stopping this program here is harmless.
TWENTY MACHINES ARE LENT TO ALL OF US TOGETHER: a piece is checked by `check` and the harnesses it can break; every harness runs by itself on every build. With --patch, `harness all` leaves out what the patch cannot reach, and says so.
Run it in the background: it pushes the ask at once and says one line a job as it ends:   ok 132 s walk · <its last line>.  Exit 1 if any was not ok.
All of it is public, as the repository is: nothing private in a command, a patch or what a check prints. Only a push of this branch starts it, and no run ever ends red (a red run would send Chad a mail): the verdict is in the words."""
import sys, os, json, re, subprocess, time, pathlib, io, zipfile
R = pathlib.Path(__file__).resolve().parents[2]; ASK = R / 'tools/farm/ask'; REPO = 'repos/solsolcol/encounters'
HOME = pathlib.Path(os.environ.get('FARMDIR') or '/tmp/enc-farm'); T0 = time.time(); CARD2 = pathlib.Path('/tmp/enc-farm/card2.json')      # ({"session": "<its id>"}, laid there while the second machine is on and taken away before it is stopped, never in the repository; "held": "<why, until when>" beside it: nothing is sent there meanwhile)
CARDS = {'card2': CARD2, 'card1': CARD2.with_name('card1.json')}; ROOMS = {'github': 'ask', 'card2': 'card', 'card1': 'card1'}      # (card1: the lane for films and exact pictures on the first machine, behind every build; the folders their asks are laid in)
def session(at): return json.loads(CARDS[at].read_text())['session'] if CARDS[at].exists() else '(the machine is off)'
FILM = re.compile(r'(?<!--check )(?:(?<=^)|(?<=[\s=;&|(]))(?:tools/gpu|farm-with)/(?:rec|recany|hsame)\.mjs\b')      # (what makes a moving film, or holds pictures against one another to the last digit: it needs the card. Stills are drawn on GitHub, whose files come home by themselves)
PLAIN = ('faces on the lines', 'every chapter', 'chapter', 'inventory ', 'net ')      # (no browser: held by the cores alone, on the second machine they pass its lanes)
def sh(*a, **k): return subprocess.run(a, capture_output=True, text=True, cwd=R, **k)
def git(*a):
    r = sh('git', *a)
    if r.returncode: sys.exit('git ' + ' '.join(a) + ': ' + r.stderr.strip()[:300])
    return r.stdout.strip()
def api(path, *a, raw=False, fresh=0):
    """one question to GitHub. ALL OF US TOGETHER MAY ASK 5,000 AN HOUR (24 Dec 2026, 23:35: thirty programs, each asking after its own run every eight seconds, had used them up, and every one of them stopped). So with `fresh` an answer younger than so many seconds, whoever asked, is taken; a finished run's is kept for good; and a refusal for the limit is waited out, never raised"""
    import hashlib, fcntl
    f = pathlib.Path('/tmp/enc-farm/api') / hashlib.sha1(path.encode()).hexdigest()[:24]
    def kept(): return f.exists() and (time.time() - f.stat().st_mtime < fresh or f.read_bytes()[:1] == b'!')
    l = None
    if fresh:
        f.parent.mkdir(parents=True, exist_ok=True)
        if kept(): return json.loads(f.read_bytes().lstrip(b'!'))
        l = open(str(f) + '.lock', 'w'); fcntl.flock(l, fcntl.LOCK_EX)      # (one asks, the others wait for his answer)
        if kept(): return json.loads(f.read_bytes().lstrip(b'!'))
    i = t = 0
    while i < 4:
        r = subprocess.run(['gh', 'api', path if path.startswith('repos') else REPO + '/' + path, *a], capture_output=True, cwd=R)
        if r.returncode == 0:
            if raw: return r.stdout
            x = json.loads(r.stdout or b'null')
            if fresh: g = pathlib.Path(str(f) + f'.{os.getpid()}'); g.write_bytes((b'!' if isinstance(x, dict) and x.get('jobs') and len(x['jobs']) == x.get('total_count') and all(j['status'] == 'completed' for j in x['jobs']) else b'') + r.stdout); g.replace(f)
            return x
        if b'rate limit' in r.stderr:
            if not t: t = time.time(); print('GitHub takes no more questions from us this hour: waiting (nothing is lost, the machines go on)', file=sys.stderr, flush=True)
            if time.time() - t > 4000: break
            time.sleep(60); continue
        if b'HTTP 40' in r.stderr or b'HTTP 41' in r.stderr: break
        i += 1; time.sleep(4 * i)
    raise RuntimeError(r.stderr.decode(errors='replace').strip()[:200])
def say(*a): print(*a, flush=True)

def opts(A):
    o, rest, i = {'mins': 40, 'by': ''}, [], 0
    while i < len(A):
        if A[i] in ('--light', '--no-wait', '--watch', '--suite', '--drawn', '--moving', '--twice', '--keep'): o[A[i][2:]] = True
        elif A[i].startswith('--'): o[A[i][2:]] = A[i + 1]; i += 1
        else: rest.append(A[i])
        i += 1
    return o, rest

def waiting(fresh=60):
    """every job on GitHub that has not ended: (its run, its name, begun or not, when it was asked, the run's own words)"""
    import concurrent.futures as fu
    L = [r for r in api('actions/workflows/farm.yml/runs?per_page=100', fresh=fresh).get('workflow_runs', []) if r['status'] != 'completed']
    with fu.ThreadPoolExecutor(4) as P: Q = list(P.map(lambda r: jobs_of(r['id'], 2 * fresh, plans=True), L))
    dead = set((R / 'tools/farm/dropped.txt').read_text().split('\n')) if (R / 'tools/farm/dropped.txt').exists() else set(); of = {f.read_text().strip(): f.parent.name for f in HOME.glob('*/run')}
    def gone(r, j): m = re.match(r'(\d+) · ', j['name']); return (j['ask'] or of.get(str(r['id']))) in dead or bool(m and 'build ' + m[1] in dead)      # (taken back: 15 seconds each when its turn comes)
    # (a job GitHub is looking a machine for has the runner number 0; one that its own list still holds back, max-parallel, has none: it stands in nobody's way)
    return [dict(gone=gone(r, j), held=j['status'] != 'in_progress' and j.get('runner_id', 0) is None, run=str(r['id']), name=j['name'], on=j['status'] == 'in_progress', t=r['created_at'], since=j.get('started_at'), what=r['head_commit']['message'].splitlines()[0]) for r, J in zip(L, Q) for j in J if j['status'] != 'completed']

# ---- THE LEDGER (MAIN, 24 Dec 2026: "what is ASKED TWICE is done once ... an older ask of the same agent for the same thing, overtaken by a newer patch, is dropped before it begins"): every job asked by anybody on this machine of ours, by what it would try
LEDGER = pathlib.Path('/tmp/enc-farm/ledger.json')
class Ledger:
    def __enter__(s): import fcntl; LEDGER.parent.mkdir(parents=True, exist_ok=True); s.l = open(str(LEDGER) + '.lock', 'w'); fcntl.flock(s.l, fcntl.LOCK_EX); s.L = [x for x in (json.loads(LEDGER.read_text()) if LEDGER.exists() else []) if time.time() - x['t'] < 6 * 3600]; return s.L
    def __exit__(s, *a): LEDGER.write_text(json.dumps(s.L)); s.l.close()
TREE = {}
def tree_of(c, patch):
    """what a commit would give a check: the game, its build, the tools; not the records, the asks, the farm's own files"""
    import hashlib
    k = (c, 'masters/' in patch)
    if k not in TREE:
        T = [l for l in git('ls-tree', c).split('\n') if not re.search(r'\t(docs|tools|masters|\.github|\.claude|[^\t]*\.md|[^\t]*\.csv)$', l)] + [l for l in git('ls-tree', c + ':tools').split('\n') if not re.search(r'\t(farm|rec\.py|conveyor\.py|gitsave\.sh)$', l)]
        if k[1]: T += [f'{v} ' + git('rev-parse', f'{c}:{v}') for v in sorted(set(re.findall(r'^\+\+\+ b/(masters/[^/]+(?:/[^/]+)?)/parts/', patch, re.M)))]
        TREE[k] = hashlib.sha1('\n'.join(T).encode()).hexdigest()
    return TREE[k]
def keys_of(jobs, o, c, patch):
    import hashlib
    t = tree_of(c, patch); I = sh('git', 'rev-parse', '-q', '--verify', f'{c}:docs/inventory').stdout.strip() if any('tools/inventory' in str(r) for _, r, _ in jobs) else ''
    return [hashlib.sha1('\0'.join([t + (I if 'tools/inventory' in str(r) else ''), patch, str(r), '' if o.get('light') else o.get('want') or 'build browser']).encode()).hexdigest()[:20] for _, r, _ in jobs]
def secs_of(name, at):
    """about how long a job takes there, by its name (seconds): on GitHub, on a sandbox that a crowd wears out (the second machine until 25 Dec 2026, 06:05; the next one like it is told by its walks: 330 s where these take 20 to 40), on the two rented machines we have"""
    n = re.sub(r'^\d+ · ', '', name); k = n.count(' '); T = {'fixture': (4700, 1140, 860), 'hud': (1000, 500, 400), 'hud motion': (1500, 720, 500), 'hud phone': (2400, 3200, 900), 'hud realpage': (1000, 1080, 600), 'hud rewrite': (900, 830, 400), 'hud windows': (900, 540, 400), 'hud bars': (600, 500, 300), 'hud planted': (600, 550, 300), 'hud states': (1500, 900, 600), 'leak': (900, 540, 300), 'step': (400, 170, 100), 'cine': (500, 600, 150), 'resume': (320, 300, 105), 'inv': (230, 280, 50), 'restart': (200, 260, 80), 'menu': (190, 250, 40), 'final': (170, 250, 50), 'pile': (170, 250, 70), 'title': (150, 220, 30), 'tick': (200, 260, 90), 'ghost': (50, 510, 60), 'hosted': (70, 300, 60), 'perf': (130, 300, 60), 'sound': (190, 510, 100), 'state': (105, 300, 50), 'sanity': (105, 300, 60), 'census': (105, 200, 20), 'motion': (105, 200, 15), 'motion check': (110, 145, 80), 'every chapter': (30, 38, 25), 'faces on the lines': (15, 20, 15), 'text': (26, 180, 40)}      # (measured: two hours of the night of 24 Dec 2026, the second machine in its crowd; the first, 25 Dec, 05:45, seventeen jobs at once)
    return T.get(n, (105, 330, 42) if n.startswith('walk') else (45 * k, 45 * k, 35 * k) if n.startswith('inventory') else (75 * k, 75 * k, 80 * k) if n.startswith('net ') else (110, 145, 60) if n.startswith('motion') else (260, 300, 240) if re.match(r'lists|proof|chapter e', n) else (260, 300, 120))[2 if at in CARDS else 0]
def turn():
    """how long an ask pushed now waits on GitHub before its first job begins (seconds): what the last asks really waited, or the age of one that still waits. An ask stands in GitHub's line twice, its plan and then its jobs, and no sum over what waits there told that (25 Dec 2026: the sum said one minute, the last three asks had waited six)"""
    import calendar; T = lambda s: calendar.timegm(time.strptime(s, '%Y-%m-%dT%H:%M:%SZ')); now = time.time(); seen = []; still = [0]
    for r in [r for r in api('actions/workflows/farm.yml/runs?per_page=100', fresh=60).get('workflow_runs', []) if re.match(r'farm: \d+ jobs? on ', r['display_title'])][:12]:
        a = T(r['created_at'])
        if now - a > 2400: break
        b = [T(j['started_at']) for j in jobs_of(r['id'], 120) if j.get('started_at') and j['status'] != 'queued' and not re.match(r'\d+ · |build$', j['name'])]
        if b and now - min(b) < 900: seen.append(min(b) - a)
        elif not b and r['status'] != 'completed': still.append(now - a)
    return max(sorted(seen)[len(seen) // 2] if seen else 25, max(still))
LANE = {'card2': 14, 'card1': 14}      # (how many of the farm's own jobs hold a place there at once: each has eighteen places at its door, shared with whoever works on it by hand)
def lanes_of(name):
    """how many of a machine's lanes a job really holds: a motion check is four pages of plain Node at work beside each other (card.py weight). Until 25 Dec 2026, 07:15, they were counted as holding none, for they open no browser: so the second machine was said to be empty with 72 jobs waiting there, and every ask went to it while the first stood idle"""
    return 3. if re.match(r'(\d+ · )?(motion|lists|proof|five|plant|final (e\d|ch)|chapter (e\d|ch)|cam nets|ways|lift)', name) else 1.
def release():
    """(when the last build was pushed, how many older chapters its films are of: the line `Films: e3c2, e5c4` of its commit, tools/gpu/named.sh)"""
    t, _, m = sh('git', 'log', '-1', '--format=%ct%n%B', '-G', '^BUILD = ', '@{u}', '--', 'build.py').stdout.partition('\n'); L = re.findall(r'^Films:(.*)$', m, re.M)
    return int(t.strip() or 0), len({k for l in L for k in re.findall(r'\b(?:ch\d|e\dc\d)\b', l)} - {'e5c5'})
def on_card(at, k=1):
    """how long an ask of now and of this rank waits there before it begins, in seconds, by that machine's own lanes: each job asked of it that goes before this one holds one for as long as such a one takes there (the machine cannot answer us: `card.py now`). And the first machine makes the builds: for three minutes after a push with a new number it begins little else"""
    import heapq
    with Ledger() as L: J = sorted((x['t'], x['secs'] * lanes_of(x['name'])) for x in L if x['at'] == at and not x.get('gone') and x.get('rank', 1) <= k and time.time() - x['t'] < 4000)
    b, older = release() if at == 'card1' else (0, 0); H = [0.] * (6 if time.time() - b < 200 + 240 * older else LANE[at])      # (the older chapters a release brought are filmed there behind it, twelve recorders at once, about four minutes a chapter: meanwhile the farm's own jobs go to the other machine. MAIN, 25 Dec 2026)
    for t, s in J: heapq.heappush(H, max(heapq.heappop(H), t) + s)
    w = max(0, H[0] - time.time())
    if at == 'card1': w = max(w, 200 - (time.time() - b))
    return w
def when(k=1):
    """(at GitHub, at the second machine): seconds until an ask of now and of this rank begins"""
    try: g = turn()
    except RuntimeError: g = 0
    return g, on_card('card2', k)

WORDS = PLAIN + ('motion check', 'text', 'walk ', 'hud ')      # (known tests, whose answer is their words: they may be done anywhere. What an agent writes himself may leave pictures, and those come home by themselves from GitHub alone)
def place(o, jobs=()):
    """where an ask goes, and NOBODY CHOOSES (MAIN, 25 Dec 2026): what makes a moving film or holds pictures to the last digit to the first machine, three at once; the tests that need a card to the second; stills to GitHub, whose files come home by themselves; EVERYTHING ELSE TO WHICHEVER OF THE THREE ANSWERS FIRST (MAIN, 25 Dec 2026, 05:38: "Are you making full use of all the machines, cores and gpu", and the first machine stood empty while 212 of our jobs waited on GitHub)"""
    is_on = {k: json.loads(p.read_text()) for k, p in CARDS.items() if p.exists()}; takes = {k for k, d in is_on.items() if not d.get('held')}; w = o.get('on')
    if w in CARDS:
        if w not in is_on: sys.exit(f'{w} is not on (no {CARDS[w]}): ask without --on')
        if w not in takes: say(f'{w} takes nothing now ({is_on[w]["held"]}): this goes to GitHub'); return 'github'
    if w: return w
    if 'at' not in o:
        if any(FILM.search(str(r)) for _, r, _ in jobs):
            o['at'] = next((k for k in ('card1', 'card2') if k in takes), 'github'); o['at'] != 'github' and say(f'a moving film, or pictures held to the last digit: it needs the card, and goes to the {"first" if o["at"] == "card1" else "second"} rented machine'); return o['at']
        o['at'] = 'github'
        if takes and not any('filmjob.sh' in str(r) for _, r, _ in jobs):
            if jobs and 'card2' in takes and all(j[0] in CARD for j in jobs): o['at'] = 'card2'; say('it needs the card: the second rented machine'); return o['at']
            here, best, full = weigh(jobs, rank(jobs, o)); known = all(j[0] in KNOWN_ or j[0].startswith(WORDS) for j in jobs); at = min((k for k in best if k in takes), key=best.get, default=None)
            if at and best[at] < here - (0 if known else 60): o['at'] = at
            say(f'about {here / 60:.0f} minutes on GitHub{" (its machines are all at work)" if full else ""}' + ''.join(f', {best[k] / 60:.0f} on the {NAME[k]}' for k in best if k in takes) + f': it goes to {"GitHub" if o["at"] == "github" else "the " + NAME[o["at"]]} (--on github | card1 | card2 to have it otherwise)')
    return o['at']
NAME = {'card1': 'first rented machine', 'card2': 'second rented machine', 'github': 'GitHub'}
KNOWN_ = {'fixture', 'leak', 'step', 'cine', 'resume', 'inv', 'restart', 'menu', 'final', 'pile', 'title', 'tick', 'ghost', 'hosted', 'perf', 'sound', 'state', 'sanity', 'census', 'motion', 'csp', 'bodies', 'blink'}

def weigh(jobs, k, before=0):
    """(until it is answered on GitHub, until it is answered on each rented machine: seconds; whether GitHub's twenty are all at work). An ask is answered when its longest job is, or when a machine's share of all of it is done, whichever is later. `before`: machine-seconds of asks that stand before it in the line at home"""
    try: g = turn()
    except RuntimeError: g = 0
    a = [secs_of(j[0], 'github') + 35 for j in jobs]; best = {}
    for at in LANE: b = [secs_of(j[0], at) for j in jobs]; best[at] = on_card(at, k) + 25 + max(max(b, default=0), sum(x * lanes_of(j[0]) for x, j in zip(b, jobs)) / LANE[at])
    try: W = [j for j in waiting(20) if not j['gone'] and not j['held']]; full = len(W) + min(len(jobs), 4) > 20
    except RuntimeError: full = True
    if not full: g = min(g, 25)      # (there are machines free this moment, whatever the last asks had waited)
    return g + before / 20 + max(max(a, default=0), sum(a) / 20), best, full

def commit_of(o):
    if o.get('build'):
        w = f'BUILD = "{o["build"]}"'; c = next((c for c in git('log', '--format=%H', '-S', w, '--', 'build.py').split('\n') if c and w in git('show', c + ':build.py')), None)      # (the words' coming and their going are both found: the commit that has them)
        if not c: sys.exit(f'no commit made build {o["build"]}')
    else: c = git('rev-parse', o.get('commit') or '@{u}')
    if sh('git', 'merge-base', '--is-ancestor', c, '@{u}').returncode: sys.exit(f'{c[:8]} is not pushed yet: push it, or give its change as --patch')
    return c

def already(KEYS, on2, o):
    """the same patch on the same tree with the same command, asked in the last three hours by whoever, and not taken back: its answer is this one's too"""
    DEAD = set((R / 'tools/farm/dropped.txt').read_text().split('\n')) if (R / 'tools/farm/dropped.txt').exists() else set()
    with Ledger() as L: F = {}; [F.setdefault(x['ask'], {}).setdefault(x['key'], x) for x in L if time.time() - x['t'] < 3 * 3600 and not x.get('gone') and x['ask'] not in DEAD]
    a = next((a for a, D in F.items() if all(k in D for k in KEYS)), None)
    if not a: return None
    D = F[a]; x = D[KEYS[0]]; old = pathlib.Path(x['home']) / a; A = json.loads((old / 'ask.json').read_text()); say(f'ASKED ALREADY: {a} ({x["by"] or "somebody"}, {round((time.time() - x["t"]) / 60)} minutes ago), the same change, tree and command: its answer is yours too (--twice to have it done again)')
    if x['at'] in CARDS: say(f'its words: mcp__Higgsfield__gpu_rental_exec, session_id {session(x["at"])}, timeout_s 55, command: python3 -I /root/farm/card.py show {a}'); sys.exit(3)
    id_ = a + '-for-' + (re.sub(r'\W', '', o['by'])[:12] or 'me'); d = HOME / id_; d.mkdir(parents=True, exist_ok=True); J = A['jobs'] if A.get('parts') else [dict(A['jobs'][D[k]['n'] - 1], art=A['jobs'][D[k]['n'] - 1].get('art') or f'{a}-{D[k]["n"]:02d}') for k in KEYS]; (d / 'ask.json').write_text(json.dumps(dict(A, jobs=J, t=time.time())))
    if (old / 'run').exists(): (d / 'run').write_text((old / 'run').read_text())
    return id_

def overtaken(jobs, o, KEYS):
    """the same agent's older asks for jobs of the same names with another patch, of which not all have begun: taken back with this push"""
    if not o['by'] or not o.get('patch'): return []
    names = {j[0] for j in jobs}; out = []
    with Ledger() as L:
        F = {}; [F.setdefault(x['ask'], []).append(x) for x in L if x['by'] == o['by'] and x.get('patched') and not x.get('gone')]
        for a, X in F.items():
            if {x['name'] for x in X} <= names and not all(x['key'] in KEYS for x in X) and time.time() - X[0]['t'] < 2 * 3600 and not all((pathlib.Path(x['home']) / a / (re.sub(r'[^\w.-]', '_', x['name']) + '.json')).exists() for x in X): out.append(a); [x.update(gone=1) for x in X]
    if out: p = R / 'tools/farm/dropped.txt'; Q = [l for l in (p.read_text().split('\n') if p.exists() else []) if l][-80:]; p.write_text('\n'.join(Q + [x for x in out if x not in Q]) + '\n'); say(f'your older ask{"s" if len(out) > 1 else ""} of the same, overtaken by this patch, {"are" if len(out) > 1 else "is"} taken back: {", ".join(out)} (--keep to keep both)')
    return out

# ---- THE ORDER OF THE LINE (MAIN, 24 Dec 2026, 23:50: "a finale's piece before an older chapter's, always; a judge's folder before a check; the net before a film. And the release's own check never waits")
OLDER = {'PLAN-A', 'PLAN-B', 'PLAN-C', 'E5-MOVE', 'E5C4-MOVE', 'L-CAM', 'L-NET', 'L-TOOLS', 'F-CAST', 'HUNT-GONE'}; RANKS = ["the finale's judge folders", "the finale's checks", 'the net', "older chapters' stills", "older chapters' checks"]
def rank(jobs, o):
    """0 to 4, by who asks and for what (--rank 0 to 4: said by hand). What a merging desk asks is 0.5 whatever it is (MAIN, 25 Dec 2026: "a merging desk's asks belong at the very front"), only the finale's judge folders go before it"""
    if o.get('rank') is not None: return float(o['rank'])
    film = all('filmjob.sh' in r for _, r, _ in jobs); net = all('tools/net/' in r for _, r, _ in jobs); C = set(re.findall(r'\b(ch[1-5]|e[2-5]c[1-5])\b', ' '.join(f'{n} {r}' for n, r, _ in jobs)))
    old = o['by'] in OLDER or bool(C) and 'e5c5' not in C and 'motion check' not in [n for n, _, _ in jobs]      # (who works for the older chapters, and whatever is about older chapters alone, whoever asks it; the finale's own motion check in the list: it is not about them alone)
    if re.sub(r'\W', '', o['by']).upper().startswith(('DESKA', 'DESKB', 'HBODY', 'HLENS')): return 0 if film and not old else .5
    return 2 if net else (3 if film else 4) if old else 0 if film else 1
def line_up(k, jobs, o):
    """GitHub gives its machines in the order things were pushed, whoever's they are: so an ask waits HERE, in the order of the ranks, until few enough jobs wait there (the finale's checks: under fourteen, whatever is older: under six); only a judge's folder of the finale's is pushed at once, and never stands behind more than those few. When a rented machine would answer it sooner, it goes there (its name is the answer). (A place in the line is a file with the number of this program: it is gone with it)"""
    n = len(jobs); free = not o.get('on') and any(p.exists() for p in CARDS.values()) and not any('filmjob.sh' in str(r) for _, r, _ in jobs); looked = time.time()
    D = pathlib.Path('/tmp/enc-farm/line'); D.mkdir(parents=True, exist_ok=True); me = D / f'{k}-{time.time():.2f}-{os.getpid()}-{n}'; mine = json.dumps([o['by'], sorted(j[0] for j in jobs)]); me.write_text(mine); told = 0
    try:
        while k >= 1:
            L = []
            for p in sorted(D.iterdir()):
                if pathlib.Path('/proc/' + p.name.split('-')[2]).exists(): L.append(p.name)
                else: p.unlink(missing_ok=True)
            try: w = sum(not j['on'] and not j['gone'] and not j['held'] for j in waiting(20))
            except RuntimeError: w = 99
            if o['by'] and not o.get('keep') and any(float(q.split('-')[1]) > float(me.name.split('-')[1]) and (D / q).exists() and (D / q).read_text() == mine for q in L): say('a newer ask of yours for the same jobs stands in the line: this one leaves it, and nothing of it is pushed'); sys.exit(4)
            if L and L[0] == me.name and w < (14 if k <= 1 else 6): return
            if free and time.time() - looked > 30:
                looked = time.time(); A = sum(int(q.split('-')[3]) for q in L[:L.index(me.name)]) if me.name in L else 0; here, best, full = weigh(jobs, k, A * 185)
                at = min((c for c in best if CARDS[c].exists() and not json.loads(CARDS[c].read_text()).get('held')), key=best.get, default=None)
                if at and best[at] < here: say(f'the {NAME[at]} would answer it sooner now (about {best[at] / 60:.0f} minutes, {here / 60:.0f} on GitHub): it goes there'); return at
            if not told: told = 1; say(f'in the line at home: {RANKS[int(k)]}, {L.index(me.name) if me.name in L else 0} asks before it, {w} jobs wait on GitHub; it is pushed by itself when its turn comes')
            time.sleep(15)
    finally: me.unlink(missing_ok=True)

def sent(o):
    """the patch as it goes there: the change, and the files of one's own written as the diffs that make them"""
    t = pathlib.Path(o['patch']).read_text(encoding='utf-8') if o.get('patch') else ''
    if t and not t.endswith('\n'): t += '\n'
    for f in filter(None, str(o.get('with') or '').split(',')):
        L = pathlib.Path(f).read_text(encoding='utf-8').split('\n'); end = L[-1] == ''; L = L[:-1] if end else L; q = 'farm-with/' + pathlib.Path(f).name
        t += f'diff --git a/{q} b/{q}\nnew file mode 100644\n--- /dev/null\n+++ b/{q}\n@@ -0,0 +1,{len(L)} @@\n' + ''.join('+' + l + '\n' for l in L) + ('' if end else '\\ No newline at end of file\n')
    return t

def send(msg, new, more=()):
    """COMMITTED AND PUSHED, and looked up to be so (MAIN, 25 Dec 2026: two asks of DESK A lay staged and in no commit; the save had been cut off after a hundred seconds behind a long push of somebody else's, and the program had ended with half a sentence). Three times; what could not be sent is taken out of the index and off the disk again, by the one who laid it. '' when it is out, else why not"""
    P = [str(p.relative_to(R)) for p in new]; out = lambda: all(sh('git', 'cat-file', '-e', f'@{{u}}:{p}').returncode == 0 for p in P); e = ''
    for go in range(3):
        gone_ = [p for p in sh('git', 'ls-files', '-d', '--', *(f'tools/farm/{x}' for x in ROOMS.values())).stdout.split('\n') if p.endswith(('.json', '.patch'))]      # (old asks swept away by a program that was cut off before it could say so)
        t = time.time(); r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '280', 'sh', 'tools/gitsave.sh', msg, *P, *dict.fromkeys([*more, *gone_]))
        if out(): return ''
        if all(sh('git', 'cat-file', '-e', f'HEAD:{p}').returncode == 0 for p in P):      # (committed, and the push did not come through: the next push of anybody carries it too)
            for _ in range(4):
                sh('flock', '/tmp/enc-git.lock', 'timeout', '120', 'git', 'push', '-q', 'origin', 'HEAD')
                if out(): return ''
                time.sleep(10)
        e = ((r.stderr or r.stdout).strip().split('\n')[-1] or f'cut off after {time.time() - t:.0f} s')[:200]; say(f'it did not go out ({e}); once more'); sh('flock', '/tmp/encounters-git.lock', 'git', 'reset', '-q', '--', *P); time.sleep(3 + 5 * go)
    [p.unlink(missing_ok=True) for p in new]; return e

TOGETHER = PLAIN + ('motion check', 'text')
def together(jobs, o):
    """A FEW SHORT CHECKS OF ONE ASK ARE DONE ON ONE MACHINE, side by side: laid out and built once, one place in GitHub's line where each had stood in it by itself (a check's four: 40 s of work each and six minutes of waiting, 25 Dec 2026). Each part keeps its own words and its own verdict (parts_of)"""
    import shlex
    if o.get('suite') or o.get('light') or not 2 <= len(jobs) <= 6 or not all(n.startswith(TOGETHER) for n, _, _ in jobs) or sum(secs_of(n, 0) for n, _, _ in jobs) > 480: return None
    run = 'd=$FARM_OUT/parts; mkdir -p $d; part() { local t=$(date +%s); bash -c "$2" > $d/$1.txt 2>&1; echo "$? $(( $(date +%s) - t ))" > $d/$1.end; }; ' + ' '.join(f'part {i} {shlex.quote(str(r))} &' for i, (_, r, _) in enumerate(jobs, 1)) + f' wait; x=0; for i in $(seq {len(jobs)}); do read e s < $d/$i.end; [ "$e" = 0 ] || x=1; echo "=== part $i $e $s"; cat $d/$i.txt; echo; done; exit $x'
    return [(' + '.join(n for n, _, _ in jobs), run, max(int(m or o['mins']) for _, _, m in jobs))]
def parts_of(id_, a, j, V, run):
    """the parts of such a job, each as if it had been one: its whole words and its verdict, out of the job's own files (a note on GitHub is cut at 4,096 letters), and its line. A PART THAT CANNOT BE READ IS NEVER OK"""
    d = HOME / id_; out = []; z = None
    x = next((x for x in api(f'actions/runs/{run}/artifacts?per_page=100')['artifacts'] if x['name'] == f'{a["id"]}-01'), None)
    if x: z = zipfile.ZipFile(io.BytesIO(api(f'actions/artifacts/{x["id"]}/zip', raw=True)))
    N = set(z.namelist()) if z else set()
    for i, n in enumerate(a['parts'], 1):
        f = re.sub(r'[^\w.-]', '_', n)
        if f'parts/{i}.end' in N:
            e, t = z.read(f'parts/{i}.end').decode().split(); w = z.read(f'parts/{i}.txt').decode(errors='replace') if f'parts/{i}.txt' in N else ''
            v = dict(verdict='ok' if e == '0' else f'RED: exit {e}', secs=int(t), all=V['all'], last='\n'.join(w.rstrip().split('\n')[-12:])[-2400:])
        else: w = V.get('last', ''); v = dict(V, verdict=V['verdict'] if V['verdict'] != 'ok' and not V['verdict'].startswith('RED') else 'NOT READ: its words did not come home')      # (not built, late, taken back: the same for every part)
        (d / (f + '.txt')).write_text(w); (d / (f + '.json')).write_text(json.dumps(v)); out.append((n, v))
    return out

def ask(jobs, o):
    at = place(o, jobs); ASK = R / 'tools/farm' / ROOMS[at]; on2 = at != 'github'
    c = commit_of(o); t = sent(o); KEYS = keys_of(jobs, o, c, t)
    twin = None if o.get('twice') else already(KEYS, on2, o)
    if twin: return twin
    k = o['rk'] = rank(jobs, o)
    if not on2 and not o.get('no-wait') and not o.get('suite'):
        c1 = line_up(k, jobs, o)
        if c1: o['at'] = c1; return ask(jobs, o)
        twin = None if o.get('twice') else already(KEYS, on2, o)      # (somebody may have asked the same while this one stood in the line)
        if twin: return twin
    id_ = time.strftime('%d%H%M%S', time.gmtime()) + ('-' + re.sub(r'\W', '', o['by'])[:12] if o['by'] else ''); ASK.mkdir(parents=True, exist_ok=True)
    # what has been asked before is taken away with this push (an ask is read once, by the run its own push started)
    old = [f for f in ASK.iterdir() if f.suffix in ('.json', '.patch') and time.time() - f.stat().st_mtime > 900]; [f.unlink() for f in old]
    over = [] if o.get('keep') else overtaken(jobs, o, KEYS)
    T = None if on2 else together(jobs, o)
    A = {'id': id_, 'by': o['by'], 'commit': c, 'rank': k, **({'most': int(o['most'])} if o.get('most') else {}), **({'stay': 1} if o.get('on') == 'github' else {}), **({'parts': [n for n, _, _ in jobs]} if T else {}), **({'solo': 1} if not on2 and len(T or jobs) == 1 else {}), 'jobs': [dict(name=n, run=r, mins=int(m or o['mins']), want='' if o.get('light') else o.get('want') or 'build browser') for n, r, m in T or jobs]}; paths = [ASK / (id_ + '.json')]
    if t:
        if len(t) > 2_000_000: sys.exit('a patch over 2 MB is not sent')
        A['patch'] = id_ + '.patch'; (ASK / A['patch']).write_text(t, encoding='utf-8'); paths.append(ASK / A['patch'])
    paths[0].write_text(json.dumps(A, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    e = send(f'farm: {len(jobs)} jobs on {c[:8]}{" with a patch" if o.get("patch") or o.get("with") else ""}{" by " + o["by"] if o["by"] else ""} ({", ".join(n for n, _, _ in jobs)[:120]})', paths, (['tools/farm/dropped.txt'] if over else []) + [str(p.relative_to(R)) for p in old])
    if e: sys.exit(f'THIS ASK DID NOT GO OUT, and nothing of it is left behind: ask it again. Three times it could not be sent: {e}')
    d = HOME / id_; d.mkdir(parents=True, exist_ok=True)
    with Ledger() as L: L += [dict(key=k, ask=id_, n=i + 1, name=jb[0], by=o['by'], at=at, rank=o['rk'], t=time.time(), secs=secs_of(jb[0], at), home=str(HOME), patched=bool(o.get('patch'))) for i, (k, jb) in enumerate(zip(KEYS, jobs))]
    (d / 'ask.json').write_text(json.dumps(dict(A, tip=git('log', '-1', '--format=%H', '--', str(paths[0].relative_to(R))), t=time.time()))); say(f'ASKED {id_}: {len(jobs)} jobs on {c[:8]}{" · ON THE SECOND RENTED MACHINE" if at == "card2" else " · ON THE FIRST RENTED MACHINE" if on2 else ""}')
    if on2: say(f'its words, a line a job, waiting up to 40 s for news: mcp__Higgsfield__gpu_rental_exec, session_id {session(at)}, timeout_s 55, command: python3 -I /root/farm/card.py show {id_}\n(a job\'s whole words: ... show {id_} "<its name>"; what it left: /root/farm/out/{id_}/<nn>/)'); sys.exit(3)
    return id_

MOVED = pathlib.Path('/tmp/enc-farm/moved')
def in_line():
    """what of our asks has not begun on GitHub, the oldest first: (the ask as it was laid, the numbers of its jobs that wait, when it was pushed, the push)"""
    import calendar, concurrent.futures as fu
    dead = set((R / 'tools/farm/dropped.txt').read_text().split('\n')) if (R / 'tools/farm/dropped.txt').exists() else set(); O = []
    L = [r for r in api('actions/workflows/farm.yml/runs?per_page=100', fresh=20).get('workflow_runs', []) if r['status'] != 'completed' and re.match(r'farm: \d+ jobs? on ', r['display_title'])]
    with fu.ThreadPoolExecutor(4) as P: Q = list(P.map(lambda r: api(f'actions/runs/{r["id"]}/jobs?per_page=100', fresh=20)['jobs'], L))
    for r, J in zip(L, Q):
        plan = next((j for j in J if j['name'] == 'plan'), {}); t = calendar.timegm(time.strptime(r['created_at'], '%Y-%m-%dT%H:%M:%SZ'))
        for f in sh('git', 'show', '--no-renames', '--diff-filter=AM', '--name-only', '--format=', r['head_sha'], '--', 'tools/farm/ask').stdout.split():
            if not f.endswith('.json') or pathlib.Path(f).stem in dead: continue
            try: a = json.loads(sh('git', 'show', f'{r["head_sha"]}:{f}').stdout)
            except ValueError: continue
            mine = [j for j in J if j['name'].endswith(' · ' + a['id'])]
            if mine: on = {j['name'] for j in mine if j['status'] in ('in_progress', 'completed')}; todo = [i for i, j in enumerate(a['jobs'], 1) if j['name'][:80] + ' · ' + a['id'] not in on]
            else: todo = list(range(1, len(a['jobs']) + 1)) if plan.get('status', 'queued') not in ('in_progress', 'completed') else []      # (its plan has not begun either; one that is being planned this moment is left)
            if todo: O.append((a, todo, t, r['head_sha']))
    return sorted(O, key=lambda x: x[2])
def balance():
    """NOTHING WAITS ON GITHUB WHILE A RENTED MACHINE HAS ROOM (MAIN, 25 Dec 2026: "what waits for GitHub goes to whichever machine has free cores, by itself"). Whoever stands here waiting for an ask looks to it for all of us, one at a time, twice a minute: an ask that has stood on GitHub for three quarters of a minute, and that a rented machine would begin within a minute and a half by its
    own lanes, is taken back there and laid in that machine's folder, in one push: what of it has not begun (`<id>m`). WHAT MAKES FILES STAYS (stills, a list made anew: they come home by themselves from GitHub alone). What was asked with --on github and makes none does not: that word was said out of habit, and 26 such jobs had stood there up to 44 minutes beside two machines with room (25 Dec 2026, 07:54)"""
    import fcntl
    MOVED.mkdir(parents=True, exist_ok=True); l = open(MOVED / 'lock', 'w')
    try: fcntl.flock(l, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError: return
    f = MOVED / 'last'
    if f.exists() and time.time() - f.stat().st_mtime < 30: return
    f.touch(); takes = [k for k in LANE if CARDS[k].exists() and not json.loads(CARDS[k].read_text()).get('held')]
    if not takes: return
    new, told, gone_ = [], [], []; room = {k: on_card(k, 4) for k in takes}
    for a, todo, t, sha in in_line():
        J = [a['jobs'][i - 1] for i in todo]
        if time.time() - t < 45 or any('filmjob.sh' in j['run'] for j in J) or a.get('stay') and (any('FARM_OUT' in j['run'] for j in J) or a.get('patch') and 'FARM_OUT' in sh('git', 'show', f'{sha}:tools/farm/ask/{a["patch"]}').stdout): continue
        at = min(takes, key=lambda k: room[k] + sum(secs_of(j['name'], k) * lanes_of(j['name']) for j in J) / LANE[k])
        if room[at] > 90: continue
        b = dict(a, id=a['id'] + 'm', jobs=J); b.pop('solo', None); D = R / 'tools/farm' / ROOMS[at]; D.mkdir(parents=True, exist_ok=True); g = D / (b['id'] + '.json')
        if a.get('patch'):
            x = sh('git', 'show', f'{sha}:tools/farm/ask/{a["patch"]}')
            if x.returncode: continue
            b['patch'] = b['id'] + '.patch'; (D / b['patch']).write_text(x.stdout, encoding='utf-8'); new.append(D / b['patch'])
        g.write_text(json.dumps(b, indent=1, ensure_ascii=False) + '\n', encoding='utf-8'); new.append(g); gone_.append(a['id']); told.append((a, todo, at, b)); room[at] += sum(secs_of(j['name'], at) for j in J) / LANE[at]
        if len(told) >= 6: break
    if not told: return
    p = R / 'tools/farm/dropped.txt'; Q = [x for x in (p.read_text().split('\n') if p.exists() else []) if x][-80:]; p.write_text('\n'.join(Q + [x for x in gone_ if x not in Q]) + '\n')
    if send("farm: from GitHub's line to a rented machine with room: " + ', '.join(f'{a["id"]} ({len(todo)}, {at})' for a, todo, at, _ in told)[:140], new, ['tools/farm/dropped.txt']): return
    with Ledger() as L:
        for a, todo, at, b in told:
            for x in L:
                if x['ask'] == a['id'] and (x['n'] in todo or a.get('parts')): x.update(ask=b['id'], n=1 if a.get('parts') else todo.index(x['n']) + 1, at=at, t=time.time(), secs=secs_of(x['name'], at))
    for a, todo, at, b in told: (MOVED / (a['id'] + '.json')).write_text(json.dumps({'at': at, 'id': b['id'], 'jobs': a.get('parts') or [j['name'] for j in b['jobs']]}))

def run_of(id_):
    """the run this ask's own push started: the push may have carried other commits after it, so every run since is looked at for its jobs' names"""
    a = json.loads((HOME / id_ / 'ask.json').read_text()); f = HOME / id_ / 'run'
    if f.exists() and f.read_text().strip(): return a, f.read_text().strip()
    want = {j['name'] for j in a['jobs']}; t = time.time()
    while time.time() - t < 420:
        # THE ASK'S OWN ID TELLS IT, never the names (25 Dec 2026, H-LOAD's find: every check's four jobs have the same names, and of two asks pushed within a minute the older was answered from the newer one's run: seven of a night's 112). The plan writes the id behind each name;
        # a run from before that is told by its age: the oldest whose push carried this ask
        first = True
        for r in reversed(api('actions/workflows/farm.yml/runs?per_page=60&event=push', fresh=15).get('workflow_runs', [])):
            if r['head_sha'] == a['tip'] and r['status'] != 'completed': t = time.time()      # (it is there, and its plan waits for a machine like everything else)
            if r['head_sha'] == a['tip'] or sh('git', 'merge-base', '--is-ancestor', a['tip'], r['head_sha']).returncode == 0:
                J = jobs_of(r['id'], 20, a); ids = {j['ask'] for j in J}
                if J and J[0].get('solo'): mine = r['head_sha'] == a['tip'] or (first and r['status'] == 'completed')      # (one job, done there by the plan's own machine: this ask's when the push was, or when that is the oldest push that carries it)
                else: mine = a['id'] in ids or (ids == {None} and want & {j['name'] for j in J})
                if mine: f.write_text(str(r['id'])); return a, str(r['id'])
                first = False
                if r['head_sha'] == a['tip'] and r['status'] == 'completed': sys.exit(f'the run of {id_} ended with no machine: its plan read no ask (https://github.com/solsolcol/Encounters/actions/runs/{r["id"]})')
        if (MOVED / (id_ + '.json')).exists(): m = json.loads((MOVED / (id_ + '.json')).read_text()); say(f'MOVED before it began, as there was room: ON THE {NAME[m["at"]].upper()} now. Its words: mcp__Higgsfield__gpu_rental_exec, session_id {session(m["at"])}, timeout_s 55, command: python3 -I /root/farm/card.py show {m["id"]}'); sys.exit(3)
        try: balance()
        except Exception as e: print('balance:', str(e)[:160], file=sys.stderr)
        time.sleep(4)
    sys.exit(f'no run of the farm has begun for {id_} in seven minutes: gh api {REPO}/actions/runs')

def jobs_of(run, fresh=20, a=None, plans=False):
    """the jobs of a run, each with the id of its ask. The one job of an ask that was done by the machine that planned it (`solo`) has the plan's own number; `a`, the ask, gives it its name"""
    J, p = [], 1
    while True:
        x = api(f'actions/runs/{run}/jobs?per_page=100&page={p}', fresh=fresh)['jobs']; J += x
        if len(x) < 100:
            q = next((j for j in J if j['name'] == 'plan'), None); did = q and any(s['name'] == 'the job' and s['status'] in ('in_progress', 'completed') and s['conclusion'] != 'skipped' for s in q.get('steps') or [])
            if did: return [dict(q, name=a['jobs'][0]['name'] if a else 'one job', ask=a['id'] if a else None, solo=1)]
            return ([dict(q, ask=None)] if plans and q and q['status'] != 'completed' else []) + [dict(j, name=m[1], ask=m[2]) for j in J if j['name'] != 'plan' and j['conclusion'] != 'skipped' for m in [re.match(r'(.*?)(?: · (\d{8}(?:-\w*)?))?$', j['name'], re.S)]]      # (the plan writes the ask's id behind the name of each of its jobs)
        p += 1

def why(id_, j, V):
    """the one line of a red that says what is wrong: the test's own words for it, else its last line"""
    try: t = (HOME / id_ / (re.sub(r'[^\w.-]', '_', j['name']) + '.txt')).read_text()
    except OSError: t = ''
    for q in (r'GONE  .*', r'ERR .*', r'.*(?:promise broken|MISSED:|NOT PASSED| FAILED).*', r'.*(?:Error|Timeout \d+ms).*', r'.*\b(?:false|FAIL)\b.*'):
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
    a, run = run_of(id_); say(f'RUN https://github.com/solsolcol/Encounters/actions/runs/{run}'); seen, bad, t, told = set(), 0, time.time(), None; n = len(a['jobs']); names = {j['name'] for j in a['jobs']}; whole = len(a.get('parts') or a['jobs']); done = 0; most = max(j['mins'] for j in a['jobs']) * 60 * (1 + (n - 1) // 20) + 2400
    while len(seen) < n and time.time() - t < most:
        try: balance()
        except Exception as e: print('balance:', str(e)[:160], file=sys.stderr)
        m = MOVED / (id_ + '.json')
        if m.exists() and not told: told = json.loads(m.read_text()); n -= len(told['jobs']) if not a.get('parts') else n; say(f'MOVED, since it still waited and there was room: {", ".join(told["jobs"])} · ON THE {NAME[told["at"]].upper()} now. Its words: mcp__Higgsfield__gpu_rental_exec, session_id {session(told["at"])}, timeout_s 55, command: python3 -I /root/farm/card.py show {told["id"]}')
        for j in jobs_of(run, a=a):
            if j['name'] not in names or j['ask'] not in (None, a['id']) or j['id'] in seen or j['status'] != 'completed': continue
            try: V = words_of(id_, j)
            except RuntimeError: continue
            if told and V['verdict'].startswith('DROPPED'): continue
            seen.add(j['id'])
            for m, V in parts_of(id_, a, j, V, run) if a.get('parts') else [(j['name'], V)]:
                done += 1; ok = V['verdict'] == 'ok'; bad += not ok; last = [l for l in V.get('last', '').split('\n') if l.strip()]
                say(f'{"ok " if ok else V["verdict"] + " ·"} {V["secs"]} s ({V["all"]} in all) {m} · {((last[-1] if last else "") if ok else why(id_, dict(name=m), V))[:200]}')
        if len(seen) < n: time.sleep(10 if any(j['status'] == 'in_progress' for j in jobs_of(run, a=a)) else 40)      # (while all of it only waits for a machine it is looked at less often)
    say(f'{done - bad} ok, {bad} not, {whole - done} not ended{" here" if told else ""}; {round(time.time() - a["t"])} s since it was asked; words in {HOME / id_}'); return 1 if bad or len(seen) < n else 0

def whole(id_, a, run):
    """every word of an ask's jobs, out of their own files (what a wait reads are the notes: the last 32,000 letters)"""
    d = HOME / id_
    for i, j in enumerate(a['jobs'], 1):
        x = next((x for x in api(f'actions/runs/{run}/artifacts?per_page=100')['artifacts'] if x['name'] == (j.get('art') or f'{a["id"]}-{i:02d}')), None)
        if x: z = zipfile.ZipFile(io.BytesIO(api(f'actions/artifacts/{x["id"]}/zip', raw=True))); 'words.txt' in z.namelist() and (d / (re.sub(r'[^\w.-]', '_', j['name']) + '.txt')).write_bytes(z.read('words.txt'))

def files(id_, name=None):
    a, run = run_of(id_); d = HOME / id_ / 'files'; ids = {j.get('art') or f'{a["id"]}-{i + 1:02d}': j['name'] for i, j in enumerate(a['jobs'])}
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
                if V['verdict'].startswith(('LEFT', 'DROPPED')): continue      # (its turn came after a newer build, or it was taken back)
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

def moves(o):
    """the motion checks a patch can break: the finale's (and its faces) unless it changes nothing but older chapters' own files, and each touched chapter's that has a table (tools/filmcheck/films/), on a desktop's frame and a phone's (24 Dec 2026: every check of an older chapter's own patch had run the finale's). And of every older chapter whose own files it changes, that nothing in it is gone (tools/inventory.mjs with its phases, its films and its rooms as they run: R241, R242)"""
    F = sorted(set(re.findall(r'^(?:\+\+\+ b|--- a)/([^\t\n]+)', sent(o), re.M))); F = [f for f in F if not re.match(r'(docs|tools|farm-with|\.github)/', f) and not re.match(r'[^/]*\.md$', f)]; own = whose(F) if F else ['']; both = lambda c: f'{c}QUICK=1 PAGES=4 node tools/filmcheck/filmcheck.mjs; a=$?; {c}FRAME=phone QUICK=1 PAGES=4 node tools/filmcheck/filmcheck.mjs; b=$?; exit $((a | b))'
    J = [('motion check', both(''), None), ('faces on the lines', 'node tools/face/lates.mjs', None)] if not all(own) or 'e5c5' in own else []
    K = sorted(set(own) - {'', 'e5c5'}); k = 1 if len(K) <= 6 else 4
    return J + [(f'motion check {c}', both(f'CH={c} '), None) for c in K if (R / f'tools/filmcheck/films/{c}.js').exists()] + [gone(K[i:i + k]) for i in range(0, len(K), k)]

def gone(K):
    """NOTHING OF AN OLDER CHAPTER IS GONE (R241, R242; PLAN-A's guard, 25 Dec 2026): what docs/inventory keeps of it against the build made from this tree. Plain Node, 10 to 75 seconds a chapter. (A commit from before its rooms were read whole says so and is not held)"""
    return ('inventory ' + ' '.join(K), 'grep -q "const fold" tools/inventory.mjs 2> /dev/null || { echo "NOT HELD: this commit is older than the inventory of whole rooms"; exit 0; }; node tools/inventory.mjs ' + ' '.join(K) + ' --run --brief', 20)

def reach(J, patch):
    """of a list of harnesses, those a patch can reach: one that changes nothing but chapters' own files is walked in those chapters alone, and the two longest, which load no chapter but the fixture, are left to the build's own suite"""
    t = pathlib.Path(patch).read_text(encoding='utf-8'); F = sorted({f for f in re.findall(r'^(?:\+\+\+ b|--- a)/([^\t\n]+)', t, re.M) + re.findall(r'^diff --git a/(\S+) b/', t, re.M)}); F = [f for f in F if not re.match(r'(?:docs|masters(?!/(?:v[\d.]+|up/\w+)/(?:parts|pinned)/)|tools(?!/hud/)|\.github|\.claude)/|[^/]+\.(?:md|csv)$', f)]; own = whose(F)
    if not F or not all(own): return J
    keep = [j for j in J if not (j[0].startswith('walk ') and j[0][5:] not in own) and not (j[0].startswith('net ') and not set(j[0].split()[1:]) & set(own)) and j[0].split()[0] not in ('fixture', 'hud') and not j[0].startswith('inventory ')] + [gone([k]) for k in sorted(set(own) & {k for n, _, _ in J if n.startswith('inventory ') for k in n.split()[1:]})]
    if len(keep) < len(J): say(f'this patch changes nothing but {", ".join(sorted(set(own)))}: {len(keep)} of {len(J)} harnesses can be reached by it (the other chapters\' walks and their nets, the engine\'s test and the HUD\'s are left to the build\'s own suite; ask one by its name to have it all the same)')
    return keep

def now():
    """one glance: what waits, what runs, where, since when, for whom"""
    W = waiting(); age = lambda j: (time.time() - __import__('calendar').timegm(time.strptime(j['t'], '%Y-%m-%dT%H:%M:%SZ'))) / 60; Q = [j for j in W if not j['on']]; who = {}
    back = sum(j['gone'] for j in Q); Q = [j for j in Q if not j['gone']]; held = sum(j['held'] for j in Q); Q = [j for j in Q if not j['held']]
    for j in Q: m = re.search(r' by ([\w-]+)', j['what']) or re.search(r'(build \d+)', j['what']); k = m[1] if m else '?'; who[k] = who.get(k, 0) + 1
    o = max(Q, key=age) if Q else None; g = turn() if len(Q) + sum(j['on'] for j in W) >= 19 else 25; film = sum(bool(re.search(r'(phone|desk) \d+$', j['name'])) for j in Q)
    say(f'GITHUB: {sum(j["on"] for j in W)} of 20 machines at work, {len(Q)} jobs wait ({film} of them films' + (f'; {held} more held back by their own long lists' if held else '') + (f'; {back} taken back already' if back else '') + ')' + (f', the oldest {age(o):.0f} min ({o["name"][:40]}); whose: ' + ', '.join(f'{k} {n}' for k, n in sorted(who.items(), key=lambda x: -x[1])[:8]) if o else '') + f'; about {g / 60:.0f} min for a new one')
    for at in ('card1', 'card2'):
        if CARDS[at].exists(): d = json.loads(CARDS[at].read_text()); say(f'THE {NAME[at].upper()}: about {on_card(at) / 60:.0f} min for a new one by what was asked of it' + (f'; HELD: {d["held"]}' if d.get('held') else '') + f'. Its cores, its card and its free places, measured there: mcp__Higgsfield__gpu_rental_exec, session_id {d["session"]}, command: python3 -I /root/farm/card.py now')
        else: say(f'THE {NAME[at].upper()}: off')
    D = pathlib.Path('/tmp/enc-farm/line'); Q = [p.name.split('-') for p in sorted(D.iterdir()) if pathlib.Path('/proc/' + p.name.split('-')[2]).exists()] if D.exists() else []
    if Q: say(f'IN THE LINE AT HOME (pushed when few enough wait on GitHub): {sum(int(q[3]) for q in Q)} jobs of {len(Q)} asks: ' + ', '.join(f'{RANKS[int(float(k))]} {sum(int(q[3]) for q in Q if q[0] == k)}' for k in sorted({q[0] for q in Q})))
    with Ledger() as L: h = [x for x in L if time.time() - x['t'] < 3600]; say(f'asked in the last hour: {len(h)} jobs by {len({x["by"] for x in h})} agents, {sum(x["at"] == "card1" for x in h)} of them to the first machine, {sum(x["at"] == "card2" for x in h)} to the second')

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
CARD = {'blink': 'seven full pictures drawn twice over: half a minute on the card, long without', 'fixture': 'an hour and more there, 14 minutes on the card; its shove and its hidden tab are read by the clock', 'step': 'the decision has not opened again 4 s after the key', 'cine': "a scene's fade and the prologue's black are read a drawn frame too soon", 'leak': 'pieces are counted after a fixed wait: green there on 195, red on 197, green on the card', 'hud motion': 'three cases of 192 had not come to rest in time; its other seven checks are green there'}
# WHAT LOOKS AT NO PICTURE (nodraw.mjs): each run both ways on one build, its answers compared line by line. What it cannot hear is a shader that does not compile: a build's own suite draws every chapter, and hears that
UNDRAWN = {'census', 'final', 'inv', 'menu', 'motion', 'pile', 'restart', 'resume', 'sanity', 'state', 'step', 'tick', 'title', 'walk'}      # (compared 24 Dec 2026 on build 200. NOT the same undrawn, so drawn always: ghost, hosted, perf, sound, cine, leak)
def harness(names, o):
    t = (R / 'runtests.mjs').read_text(encoding='utf-8'); L = re.findall(r"name: '(\w+)',\s*file: '([\w.]+)'.*?group: '(\w+)'", t)
    if len(L) < 20: sys.exit('runtests.mjs is not written as it was: its list cannot be read')
    HUDS = 'HUD_ONLY' in (R / 'hudtest.mjs').read_text(encoding='utf-8')
    # (@card: a build's tests that stay on a card, drawn: card.py begins them by itself on the second rented machine)
    if '@card' in names: return [(n, f'node runtests.mjs {n}', HARD.get(n, o['mins'])) for n, f, g in L if n in CARD] + [('walk e5c5', 'WALK_ONLY=e5c5 node runtests.mjs walk', HARD['walk'])] + ([('hud motion', 'HUD_ONLY=motion node runtests.mjs hud', HARD['hud'])] if HUDS else [])
    # (free: of a build's own suite what looks at no picture, a machine of GitHub's each and nothing drawn, while the second rented machine draws the rest: tools/farm/card/on, "half")
    if 'free' in names:
        A = harness(['all'], dict(o, quiet=1)); C = {n for n, _, _ in harness(['@card'], dict(o, quiet=1))}
        return [(n, r if '$NODRAW' in r or n.startswith('net ') else r.replace('node runtests.mjs', 'NODE_OPTIONS=$NODRAW node runtests.mjs', 1), m) for n, r, m in A if n not in C and (n.split()[0] in UNDRAWN or n.startswith(('net ', 'inventory ')))]
    bare = not (o.get('drawn') or o.get('suite') or o.get('quiet')); go = lambda n, pre='', un=False: pre + ('NODE_OPTIONS=$NODRAW ' if (bare or un) and n in UNDRAWN else '') + 'node runtests.mjs ' + n
    if 'fixture' in names and o.get('on') != 'github' and not o.get('quiet') and not (CARD2.exists() and not json.loads(CARD2.read_text()).get('held')):      # (24 Dec 2026: five of them at once held a quarter of GitHub's machines for an hour and a half)
        say('fixture is not asked of GitHub: 79 minutes there, 14 on a card. On the first rented machine: a job of its queue, `cd /root/enc && node runtests.mjs fixture` (a patch: tools/gpu/try.sh); on the second: --on card2 when it takes checks'); names = [n for n in names if n != 'fixture']
        if not names: sys.exit(2)
    pick = [n for n, f, g in L if n in names or ((not names or 'all' in names or '@' + g in names) and (n not in CARD or (bare and n in UNDRAWN)))]; pick.sort(key=lambda n: LONG.index(n) if n in LONG else 99)
    if (not names or 'all' in names) and not o.get('quiet'): say('these stay on the rented card: ' + '; '.join(f'{k} ({v})' for k, v in CARD.items() if not (bare and k in UNDRAWN)))
    net = not names or 'all' in names or 'net' in names
    if not pick and not net: sys.exit('no such harness: ' + ' '.join(n for n, _, _ in L))
    out = [(n, go(n), HARD.get(n, o['mins'])) for n in pick if n != 'walk']
    if 'walk' in pick:      # (one chapter a machine, by the test's own list, so a chapter added to it is walked here too; three heavy ones in one browser took all of a machine's memory)
        K = re.findall(r"'(\w+)'", re.search(r'const KEYS = \[([^\]]*)\]', (R / 'walktest.mjs').read_text(encoding='utf-8'))[1]); at = min(len(out), sum(LONG.index(n) < 2 for n in pick if n in LONG and n != 'walk'))
        # (the finale drawn takes more than a machine's 16 GB there: undrawn, always; the cards draw it on every build)
        out[at:at] = [('walk ' + k, go('walk', f'WALK_ONLY={k} ', k == 'e5c5'), HARD['walk']) for k in K]
    if 'hud' in pick and HUDS:      # (its eight checks, a machine each)
        P = re.findall(r"'(\w+)'", re.search(r'const PARTS = \[([^\]]*)\]', (R / 'hudtest.mjs').read_text(encoding='utf-8'))[1]); at = next(i for i, j in enumerate(out) if j[0] == 'hud'); out[at:at + 1] = [('hud ' + k, f'HUD_ONLY={k} node runtests.mjs hud', HARD['hud']) for k in P if 'hud ' + k not in CARD]
    if any(j[0] == 'ways' for j in out):      # (every chapter by every way in: forty minutes one after another, and a build's suite stopped it there with no answer, 242 to 244; in six it is eight)
        K = re.findall(r"'(\w+)'", re.search(r'export const KEYS = \[([^\]]*)\]', (R / 'tools/net/ways.mjs').read_text(encoding='utf-8'))[1]); at = next(i for i, j in enumerate(out) if j[0] == 'ways'); out[at:at + 1] = [(f'ways {i + 1}', 'node waystest.mjs ' + ' '.join(K[i::6]) + ' --out $FARM_OUT/ways', 40) for i in range(6)]
    if net:      # (how every chapter moves, sounds and reads, held against what is kept of it: tools/net; the chapters in lots of about a machine's few minutes, read off its own list; one still being made is left out)
        S = R / 'tools/net/stamps.json'; S = json.loads(S.read_text(encoding='utf-8')) if S.exists() else {}; m = re.search(r'const LOT = (\[\[.*?\]\])', (R / 'tools/net/net.mjs').read_text(encoding='utf-8')) if (R / 'tools/net/net.mjs').exists() else None
        if not m: print('tools/net/net.mjs names no lots: no chapter is held against what is kept of it', file=sys.stderr)      # (never among the answer: the plan on GitHub reads it as one)
        out += [('net ' + ' '.join(g), 'node tools/net/net.mjs check ' + ' '.join(g) + ' --moments', 30) for g in ([k for k in L_ if not (S.get(k) or {}).get('open')] for L_ in (json.loads(m[1].replace("'", '"')) if m else [])) if g]
    if not names or 'all' in names:      # (and that nothing of the older chapters is gone, an episode a machine: every chapter docs/inventory keeps)
        E = {}; [E.setdefault(m[1], []).append(m[0]) for m in re.finditer(r'(?<=inventory/)(e\d+(?=c)|ch)\w+(?=\.cells)', git('ls-tree', '--name-only', 'HEAD', 'docs/inventory/'))]; out += [gone(K) for K in E.values()]
    return out      # (through runtests.mjs: a harness that prints a fault and still ends well is red there)

if __name__ == '__main__':
    if len(sys.argv) < 3 and sys.argv[1:2] not in (['harness'], ['check'], ['builds'], ['busy'], ['now'], ['balance']): print(__doc__); sys.exit(2)
    o, rest = opts(sys.argv[2:]); do = sys.argv[1]
    if do == 'ask':
        if not rest or len(rest) % 2: sys.exit('a name and a command, in pairs')
        id_ = ask([(rest[i], rest[i + 1], None) for i in range(0, len(rest), 2)], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do == 'builds': builds(o.get('watch'))
    elif do == 'busy': busy()
    elif do == 'now': now()
    elif do == 'balance': balance(); say('\n'.join(f'{f.stem}: {f.read_text()[:160]}' for f in sorted(MOVED.glob('*.json'), key=lambda f: f.stat().st_mtime)[-6:]))      # (by hand; whoever waits for an ask does it by itself)
    elif do == 'card1':      # (card1 on <session id> | held "<why>" | off: the films' lane on the first machine)
        p = CARDS['card1']; d = json.loads(p.read_text()) if p.exists() else {}
        if rest[0] == 'on': p.write_text(json.dumps({'session': rest[1] if len(rest) > 1 else d['session']}))
        elif rest[0] == 'held': p.write_text(json.dumps(dict(d, held=rest[1])))
        else: p.unlink(missing_ok=True)
        say(p.read_text() if p.exists() else 'off')
    elif do == 'card2':
        if rest[0] in ('on', 'off') and (len(rest) > 1 or rest[0] == 'off'):      # (another machine, or none: what was asked of the one before is nobody's work any more, or the new one would be held for full)
            with Ledger() as L: [x.update(gone=1) for x in L if x['at'] == 'card2' and not x.get('gone')]
        # (card2 on <session id> | held "<why>" | off | parted: a build's tests that look at no picture run on the first machine, the drawn ones there | half: the former on GitHub | whole: all of them there)
        M = R / 'tools/farm/card/on'; d = json.loads(CARD2.read_text()) if CARD2.exists() else {}
        if rest[0] in ('half', 'whole', 'parted'):
            M.write_text('while this file is here a build\'s own suite runs on the rented machines (tools/farm/card.py), not on GitHub (tools/farm/plan.mjs)\n' + {'half': 'half: what of it looks at no picture runs on GitHub all the same, eight machines at a time (farm.py list free)\n', 'parted': 'parted: what looks at no picture on the first, behind the release; what is drawn on the second\n'}.get(rest[0], ''))
            r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', 'farm: a build\'s own suite: ' + {'half': 'what looks at no picture on GitHub, the rest on the second machine', 'parted': 'what looks at no picture on the first machine, the rest on the second'}.get(rest[0], 'all of it on the second machine'), 'tools/farm/card/on'); say((r.stdout or r.stderr).strip().split('\n')[-1][:160]); sys.exit(0)
        if rest[0] == 'on': d = {'session': rest[1] if len(rest) > 1 else d['session']}; CARD2.write_text(json.dumps(d))
        elif rest[0] == 'held': d['held'] = rest[1]; CARD2.write_text(json.dumps(d))
        else: CARD2.unlink(missing_ok=True)
        was = M.exists(); M.write_text(M.read_text() if was else 'while this file is here every build\'s own suite runs on the second rented machine (tools/farm/card.py), not on GitHub (tools/farm/plan.mjs)\n') if rest[0] == 'on' else M.unlink(missing_ok=True)
        if was != M.exists(): r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', 'farm: the second machine ' + ('takes every build\'s own suite' if M.exists() else 'takes no suite now'), 'tools/farm/card/on'); say((r.stdout or r.stderr).strip().split('\n')[-1][:160])
        say(CARD2.read_text() if CARD2.exists() else 'off')
    elif do == 'drop':
        p = R / 'tools/farm/dropped.txt'; L = [l for l in (p.read_text().split('\n') if p.exists() else []) if l][-60:]; p.write_text('\n'.join(L + [x for x in rest if x not in L]) + '\n')
        r = sh('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=Claude Opus 5.6', 'timeout', '100', 'sh', 'tools/gitsave.sh', 'farm: taken back: ' + ', '.join(rest)[:100], 'tools/farm/dropped.txt'); say((r.stdout or r.stderr).strip().split('\n')[-1][:160])
    elif do == 'whose': print(json.dumps(whose(rest)))
    elif do == 'list': print(json.dumps([dict(name=n, run=r, mins=int(m)) for n, r, m in harness(rest, dict(o, quiet=1))], ensure_ascii=False))      # (plan.mjs reads it on GitHub's machine: one list, here)
    elif do == 'check': id_ = ask([*moves(o), ('every chapter', 'node runtests.mjs chapter && node tools/namescan.mjs | tail -n 3 && node tools/askscan.mjs | tail -n 3', None), ('text', 'node runtests.mjs text', None)], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do == 'harness':
        J = harness(rest, o); J = reach(J, o['patch']) if o.get('patch') and (not rest or 'all' in rest or any(x.startswith('@') for x in rest)) else J; n = re.search(r'BUILD = "(\d+)"', git('show', commit_of(o) + ':build.py'))[1] if o.get('suite') else ''; id_ = ask([(f'{n} · {a}' if n else a, r, m) for a, r, m in J], o); sys.exit(0 if o.get('no-wait') else wait(id_))
    elif do in ('film', 'judged'):
        import importlib.util as iu
        sp = iu.spec_from_file_location('film', R / 'tools/farm/film.py'); F = iu.module_from_spec(sp); sp.loader.exec_module(F); sys.exit(F.main(rest, o, dict(ask=ask, wait=wait, files=files, say=say, commit_of=commit_of, HOME=HOME, R=R)) if do == 'film' else F.judged(rest))
    elif do == 'wait': sys.exit(wait(rest[0]))
    elif do == 'words':
        a, run = run_of(rest[0]); f = HOME / rest[0] / (re.sub(r'[^\w.-]', '_', rest[1]) + '.txt') if len(rest) > 1 and rest[1] in (a.get('parts') or []) else None
        if f and f.exists(): say(f.read_text()); sys.exit(0)
        J = [(j, words_of(rest[0], j)) for j in jobs_of(run, a=a) if j['status'] == 'completed' and j['ask'] in (None, a['id'])]; whole(rest[0], a, run)
        [say(f'== {j["name"]}: {words_of(rest[0], j)["verdict"]}\n' + (HOME / rest[0] / (re.sub(r"[^\w.-]", "_", j["name"]) + ".txt")).read_text()) for j in jobs_of(run, a=a) if j['status'] == 'completed' and j['ask'] in (None, a['id']) and (len(rest) < 2 or j['name'] == rest[1])]
    elif do == 'files': files(*rest[:2])
    else: print(__doc__); sys.exit(2)
