#!/usr/bin/env python3
"""lift.py · THE LIFT DESK (25 Dec 2026, v35.0; Chad's R238 to R242: the older chapters go in one after another, each made of pieces by several hands on the same files, and nothing of theirs may be lost on the way). ONE COMMAND lays the pieces in their order on the branch's last pushed commit, in a copy
of its own, puts the chapter together, builds it, asks everything at once, and says ONE PAGE: green, or what stopped it and which piece brought it. Nothing is merged.

    sh tools/lift.sh <chapter> <piece> [<piece> ...] [--said <words for the commit>] [--only a,b] [--skip a,b] [--tip <commit>] [--on card2 | github] [--fast]
    sh tools/lift.sh <chapter>,<chapter>,... <piece> ...     several chapters in one parcel: laid and built once, each chapter asked for itself, one page
    sh tools/lift.sh --lay <chapter> <the same pieces> [--sha1 <the page's>]        the reader's own hand: the same pieces laid by the same code in THIS tree, nothing committed; the chapter that comes out must be the one the desk asked

  WHERE          never on the working machine: from there the whole desk is sent away as one job, to the second rented machine while it takes asks (3 to 7 minutes; the line it ends with says how its page is read), else to GitHub (15 to 30, and the page comes home by itself). Two built desks left standing on the working machine
                 came to 1.4 GB and filled its disk, twice in one hour (25 Dec 2026)
  A PIECE is     <file.diff>        laid with git apply: by what stands round a change, never by a line's number. An assembled chapter in it is left out where its parts are in it too: the assembler makes that file
                 'run:<command>'    a recipe, run after the pieces before it ('run:bash masters/v32.0/people/stand.sh': bodies made again, no file to carry about)
                 beside a piece: <the same name>.said   the lines its commit must carry (`Gone, meant: a, b (why)`), read by themselves; --said gives more
  ASKED          the build with its nine checks (every chapter the very file its parts make, namescan, clashscan, inventory of the source ...), the merge gate, chaptertest, askscan, the table of seams, the motion check on both frames (plain Node), the net with the chapter's allow files, the inventory with its stage as it
                 runs, the faces on their lines, the words on the page, the ways into the chapter: side by side, as many as the machine has memory and cores for
  WHO BROUGHT IT what is red is asked again of the tip as it is; what was not there before, of the pieces one more each time: every finding is told with the first piece it was seen with, and what stood there before any piece is told as today's own. (--fast: not done)
  WHAT IS LEFT   on that machine, $FARM_OUT/lift/<chapter>/: page.md, <chapter>.lift.diff (all pieces as one, words only), assets/ (bodies made or changed), words/ (each check's whole words)
The copy: git's objects are shared with the job's tree and never written to, assets by hard links, eighty megabytes while it works, laid in two seconds, taken away at the end."""
import sys, os, re, json, time, shlex, shutil, subprocess, threading, pathlib, hashlib, filecmp
R = pathlib.Path(os.environ.get('LIFT_REPO') or pathlib.Path(__file__).resolve().parents[1]); A = sys.argv[1:]; T0 = time.time(); LOCK = threading.Lock()
def opt(n, d=None):
    if n not in A: return d
    i = A.index(n); v = A[i + 1]; del A[i:i + 2]; return v
def flag(n): return n in A and (A.remove(n) or True)
THERE = os.environ.get('FARM_OUT')      # (a farm's machine says where a job may leave things; the working machine has no such word)
TIP, SAID, ONLY, SKIP, ON, SHA = opt('--tip'), opt('--said', ''), opt('--only'), opt('--skip', ''), opt('--on'), opt('--sha1'); FAST, LAY = flag('--fast'), flag('--lay')
if len(A) < 2 or A[0].startswith('-'): print(__doc__); sys.exit(2)
KEYS, PIECES = [k for k in A[0].split(',') if k], A[1:]; KEY = KEYS[0] if len(KEYS) == 1 else f'{KEYS[0]} and {len(KEYS) - 1} more'; L = pathlib.Path(THERE or '/tmp/enc-lift').resolve() / 'lift' / re.sub(r'\W+', '-', KEY); WORDS = L / 'words'; YARD = R.parent if os.environ.get('GITHUB_ACTIONS') else L; DESK = R if LAY else YARD / 'lift.desk'; SAID = SAID.replace('\\n', '\n'); MINE = threading.local(); MANY = (os.cpu_count() or 4) >= 16      # (MANY: a machine with cores to spare: the steps stand side by side, each on a desk of its own)
def desk(): return getattr(MINE, 'desk', DESK)
def say(*a): print(f'{time.time() - T0:5.0f}s', *a, flush=True)
def sh(*c, cwd=None, env=None, inp=None, ok=True, secs=600):
    r = subprocess.run([str(x) for x in c], cwd=cwd or desk(), env={**os.environ, **(env or {})}, input=inp, capture_output=True, text=True, timeout=secs)
    if ok and r.returncode: stop(' '.join(str(x) for x in c)[:120] + ' did not go', (r.stdout + r.stderr).strip())
    return r
def stop(what, words=''):
    p = [f'# The lift desk · {KEY}: STOPPED', '', f'**{what}**', '', *['    ' + l[:220] for l in words.split('\n')[-14:]]]; print('\n'.join(p)); LAY or (L.mkdir(parents=True, exist_ok=True), (L / 'page.md').write_text('\n'.join(p) + '\n', encoding='utf-8'), away(DESK)); sys.exit(1)
def away(*P):
    """only what a desk laid itself: its copies, by their name, and its own folder"""
    for p in P:
        if p.name.startswith('lift.desk') or L in p.parents: shutil.rmtree(p, ignore_errors=True)
def git(*c, **k): return sh('git', *c, **k).stdout
def short(p): return p if str(p).startswith('run:') else os.path.basename(str(p).rstrip('/'))
def sha1(p): return hashlib.sha1(pathlib.Path(p).read_bytes()).hexdigest()[:12]

# ---- the copy
def lay_desk():
    away(DESK, WORDS, L / 'assets')
    free = shutil.disk_usage(R).free
    if free < 1.5 * 2 ** 30: stop(f'{free / 2 ** 30:.1f} GB are free on this disk, and a desk does not begin under 1.5')
    DESK.mkdir(parents=True); WORDS.mkdir(parents=True); g = pathlib.Path(git('rev-parse', '--path-format=absolute', '--git-common-dir', cwd=R).strip()); tip = git('rev-parse', 'HEAD', cwd=R).strip()
    git('init', '-q', '.'); (DESK / '.git/lift').write_text(tip); (DESK / '.git/objects/info/alternates').write_text(str(g / 'objects') + '\n')
    if (g / 'shallow').exists(): shutil.copy(g / 'shallow', DESK / '.git/shallow')
    git('update-ref', '--no-deref', 'HEAD', tip)
    for c in (('gc.auto', '0'), ('user.name', 'the lift desk'), ('user.email', 'lift@desk'), ('advice.updateSparsePath', 'false'), ('core.logAllRefUpdates', 'false'), ('sparse.expectFilesOutsideOfPatterns', 'true')): git('config', *c)      # (the last: assets/ lies here by our hand; unsaid, a checkout sweeps it away)
    for l in filter(None, git('config', '--local', '--get-regexp', r'^(remote\.origin\.(url|promisor|partialclonefilter)|extensions\.partialclone)$', cwd=R, ok=False).split('\n')): git('config', *l.split(' ', 1)); l.startswith('extensions') and git('config', 'core.repositoryformatversion', '1')      # (where the project was cloned without its older files, git fetches one when it is asked for: here too)
    (DESK / '.git/info/exclude').write_text('node_modules\ndist\ndist.refused\nassets\nbundle.js\nhellnote.html\nwrapped.html\n__pycache__\n'); git('sparse-checkout', 'set', '--no-cone', '/*', '!/*/', '/src/', '/tools/', '!/tools/farm/ask/', '!/tools/farm/card/', '!/tools/farm/card1/', '/docs/inventory/', '/masters/v34.0/faces/cast/run/', '/masters/**/voices/phone.json', '/masters/**/sound/breath/MADE.json'); git('read-tree', '-m', '-u', 'HEAD')
    sh('cp', '-al', R / 'assets', DESK / 'assets')      # (hard links, nothing copied)
    for f in filter(None, git('diff', '--name-only', tip, '--', 'assets', cwd=R).split('\n')): from_git(f, tip, R)      # (the tip's own bytes, where the working copy has gone on)
    modules(); sh('python3', '-I', 'tools/assemble.py', '--same', '--brief')      # (this brings the chapters' parts in, too)
    return tip
def modules():
    """node_modules is the repository's, a link to each package; its .cache is the desk's own: what one build keeps there is renamed into place, and of two builds side by side in one folder the second found its file gone (25 Dec 2026: two steps of a desk gave no answer)"""
    m = desk() / 'node_modules'; m.mkdir(exist_ok=True)
    for f in (R / 'node_modules').iterdir():
        if f.name == '.cache': shutil.copytree(f, m / '.cache', copy_function=shutil.copy2, dirs_exist_ok=True)
        elif not (m / f.name).is_symlink(): (m / f.name).symlink_to(f.resolve())
def from_git(f, at, where=None):
    (desk() / f).unlink(missing_ok=True); b = subprocess.run(['git', 'show', f'{at}:{f}'], cwd=where or desk(), capture_output=True)
    if b.returncode: return
    (desk() / f).parent.mkdir(parents=True, exist_ok=True); q = R / f
    if q.exists() and q.read_bytes() == b.stdout: os.link(q, desk() / f)
    else: (desk() / f).write_bytes(b.stdout)
def new_assets():
    """what the desk's assets have that the repository's have not: another file under a name, or a new name"""
    out = []
    for d, _, fs in os.walk(desk() / 'assets'):
        for f in fs:
            p = os.path.join(d, f); r = os.path.relpath(p, desk()); q = R / r
            if not q.exists() or (q.stat().st_ino != os.stat(p).st_ino and not filecmp.cmp(p, q, shallow=False)): out.append(r)
    made = set(sh('git', 'check-ignore', '--stdin', cwd=R, inp='\n'.join(out) + '\n', ok=False).stdout.split('\n')) if out else (); return sorted(r for r in out if r not in made)      # (the packs of sound a build lays there are nobody's piece)

# ---- the pieces
def outs(): return {J['out']: (J.get('key'), str(f.parent.relative_to(desk())) + '/') for f in [*(desk() / 'masters').glob('*/chapter.json'), *(desk() / 'masters/up').glob('*/chapter.json')] for J in [json.loads(f.read_text(encoding='utf-8'))]}
def out_of(key=None):
    key = key or KEYS[0]; q = next(((o, h) for o, (k, h) in outs().items() if k == key), None); return q or stop(f'no chapter.json tells of {key}')
def whole(base):
    """one mark for what the desk made: the chapter's own, or of several one of them all"""
    S = [sha1(base / out_of(k)[0]) for k in KEYS]; return S[0] if len(S) == 1 else hashlib.sha1(' '.join(S).encode()).hexdigest()[:12]
def apply(d, k):
    t = pathlib.Path(d).read_text(encoding='utf-8', errors='replace'); F = set(re.findall(r'^\+\+\+ b/([^\t\n]+)', t, re.M)) | set(re.findall(r'^--- a/([^\t\n]+)', t, re.M))
    if not F: stop(f'piece {k}, {short(d)}: no diff is in it')
    x = ['--exclude=' + o for o, (_, h) in outs().items() if o in F and any(f.startswith(h) and re.match(r'(parts|pinned|script)/|chapter\.json$|assemble\.py$', f[len(h):]) for f in F)]; r = sh('git', 'apply', '--check', '--whitespace=nowarn', *x, d, ok=False)
    if r.returncode: stop(f'piece {k}, {short(d)}, DOES NOT LIE on the tip' + (f' with the {k - 1} before it' if k > 1 else '') + ': it is to be cut again', r.stderr)
    git('apply', '--whitespace=nowarn', *x, d)
def recipe(c, k):
    """a recipe runs in the copy. A file made again in the old one's place would be the repository's own (they are one file until then): those it names are copied first, and that nothing of the repository's has changed is looked at after it"""
    t = c + '\n' + '\n'.join((DESK / w).read_text(encoding='utf-8', errors='replace') for w in re.findall(r'[\w./-]+\.(?:sh|py|mjs|js)\b', c) if (DESK / w).is_file())
    for n in set(re.findall(r'\w+', t)):
        for f in (DESK / 'assets').glob(n + '.*'):
            if f.is_file() and os.stat(f).st_nlink > 1: b = f.read_bytes(); f.unlink(); f.write_bytes(b)
    was = git('status', '--porcelain', '--', 'assets', cwd=R); r = sh('bash', '-c', c, ok=False, secs=1800)
    if not LAY and git('status', '--porcelain', '--', 'assets', cwd=R) != was: stop(f'piece {k}, run:{c}, WROTE INTO THE REPOSITORY\'S OWN assets/: put them back with git, and mend the recipe (a new file beside the old one, then mv)')
    if r.returncode: stop(f'piece {k}, run:{c}, did not run', r.stdout + r.stderr)
def lay(k, p):
    said = ''; was = set(git('status', '--porcelain', '-uall').split('\n'))
    if p.startswith('run:'): recipe(p[4:], k)
    else:
        q = pathlib.Path(p).resolve(); q.is_file() or stop(f'piece {k}: {p} is not there'); s = q.with_suffix('.said'); said = s.read_text(encoding='utf-8').strip() if s.exists() else ''; apply(q, k)
    N = [] if LAY else new_assets(); F = [l[3:] for l in git('status', '--porcelain', '-uall').split('\n') if l and l not in was] if LAY else [l[3:] for l in git('status', '--porcelain', '-uall').split('\n') if l] + N; r = sh('python3', '-I', 'tools/assemble.py', '--touched', inp='\n'.join(F) + '\n', ok=False)
    if r.returncode: stop(f'piece {k}, {short(p)}: the chapter could not be put together', r.stdout + r.stderr)
    if LAY: return {'piece': short(p), 'files': len(F), 'said': said}
    git('add', '-A', '--sparse', '--', *[f for f in ('src', 'tools', 'docs', 'masters', 'build.py', 'wrap.py', 'shell.html') if (DESK / f).exists()]); git('add', '-u'); N and (git('update-index', '--no-skip-worktree', '--', *[f for f in N if git('ls-files', '--', f)]), git('add', '--sparse', '-f', '--', *N))
    git('commit', '-q', '--allow-empty', '-m', '\n'.join((f'piece {k}: {short(p)}', '', f'Chapters: {", ".join(KEYS)} (the lift)', said, SAID if k == len(PIECES) else ''))); return {'piece': short(p), 'files': len(git('show', '--name-only', '--format=', 'HEAD').split()), 'commit': git('rev-parse', 'HEAD').strip(), 'said': said}
def stand_at(at):
    """the copy as it was with the first pieces: git's files, and the bodies"""
    tip = (desk() / '.git/lift').read_text(); was = set(new_assets()); git('checkout', '-q', '-f', at)
    for f in was | set(new_assets()) | set(filter(None, git('diff', '--name-only', tip, at, '--', 'assets').split('\n'))): from_git(f, at)

# ---- the build, and what is asked of it
def build(tag=''):
    t = time.time(); r = sh('node', 'tools/build.mjs', env={'ENC_DISTLINK': '1', 'ENC_NOZIP': '1'}, ok=False, secs=900); w = r.stdout + r.stderr; (WORDS / f'build{tag}.txt').write_text(w, encoding='utf-8')
    for f in ('hellnote.html', 'wrapped.html', 'bundle.js'): (desk() / f).unlink(missing_ok=True)      # (the single file twice over: two hundred megabytes nobody asks for here)
    return r.returncode, time.time() - t, [l.strip()[:200] for l in w.split('\n') if re.search(r'REFUSED|FAILED|[Ee]rror', l)][:20] if r.returncode else []
MOVE = 'node tools/filmcheck/filmcheck.mjs'
def asks():
    """name: (the command, gigabytes, seconds at the most)"""
    has = lambda p: (desk() / p).exists(); n = 4 if MANY and len(KEYS) < 4 else 2; tip = (desk() / '.git/lift').read_text()
    Q = {'merge gate': (f'python3 -I tools/mergegate.py {tip} --to HEAD', 0.2, 300), 'chaptertest': ('node chaptertest.mjs', 0.4, 300), 'faces on their lines': ('node tools/face/lates.mjs', 0.6, 300), 'words on the page': ('node runtests.mjs text', 1.4, 900)}
    for k in KEYS:      # (each chapter for itself; of several, its name stands behind the check's)
        of = f' · {k}' if len(KEYS) > 1 else ''; Q[f'asked for and not there{of}'] = (f'node tools/askscan.mjs --ch {k}', 0.6, 300)
        if has(out_of(k)[1] + 'parts/a_twins.js'): Q[f'table of seams{of}'] = (f'node tools/twins.mjs {k}', 1.0, 300)
        if k == 'e5c5' or has(f'tools/filmcheck/films/{k}.js'): Q[f'motion, desktop{of}'] = (f'PLAIN=1 CH={k} PAGES={n} {MOVE}', 2.4, 1500); Q[f'motion, phone{of}'] = (f'PLAIN=1 FRAME=phone CH={k} PAGES={n} {MOVE}', 2.4, 1500)
        Q[f'net{of}'] = (f'node tools/net/net.mjs check {k} --moments --all --words 400', 2.6, 1500); Q[f'inventory{of}'] = (f'node tools/inventory.mjs {k} --run --brief', 1.6, 900)
        if k != 'ch1': Q[f'ways in{of}'] = (f'NODE_OPTIONS=--import=$PWD/tools/farm/nodraw.mjs node waystest.mjs {k} --nopic', 1.6, 1500)      # (chapter 1 is the title's own world: there is one way into it)
    return {k: v for k, v in Q.items() if (not ONLY or any(o.strip() in k for o in ONLY.split(','))) and not any(s.strip() and s.strip() in k for s in SKIP.split(','))}
flat = lambda l: re.sub(r'\s+', ' ', l.strip())
def finds(n, w):
    """what a check found, a line each"""
    W = w.split('\n')
    if n.startswith('motion'): F = [flat(re.sub(r'\bNEW\b\s+', '', l, count=1)) for l in W if re.match(r'\s{6,}(?:\w+ +)?NEW +\S', l)] + [flat(l) for l in W if 'DID NOT FINISH' in l]
    elif n.startswith('net'): F = [flat(l) for l in W if re.match(r'\s{4}\S', l) and not l.strip().startswith('and ')]
    elif n.startswith('ways in'):      # (NOT <chapter> <where> by <the way in>: what differs; and what else differs there, a line each under it)
        F, at = [], ''
        for l in W:
            m = re.match(r'\s*\d+s NOT (?:the same )?(.+? by [^:]+): (.*)', l)
            if m: at = m[1]; F.append(f'{at}: {flat(m[2])}')
            elif at and re.match(r'\s{8}\S', l): F.append(f'{at}: {flat(l)}')
            else: at = ''
    elif n.startswith(('merge gate', 'inventory')): F = [flat(re.sub(r'^\s*(GONE|SHORTENED)\s+', '', l)) for l in W if re.match(r'\s+(GONE|SHORTENED)\b', l)] or [flat(l) for l in W if l.startswith('STOP')]
    else: F = [flat(l) for l in W if re.search(r'\b(FAIL\w*|STOP|RED|NEW|GONE|REFUSED|Error|ERROR|false)\b', l)][:40]
    return [f[:220] for f in F] or ['it stopped: ' + (flat([l for l in W if l.strip()][-1])[:180] if w.strip() else 'not a word')]
def same(n, a, b):
    """is it the same finding? A fault of a film may come a little sooner or later, or be a little larger"""
    if a == b: return True
    q = [re.match(r'(.*?) (\d+\.\d+) to (\d+\.\d+) x\d+ worst \S+ (.*)', x) for x in (a, b)]
    if n.startswith('motion') and all(q): return q[0][1] == q[1][1] and abs(float(q[0][2]) - float(q[1][2])) < 1.5
    return re.sub(r'\d+(\.\d+)?', '#', a) == re.sub(r'\d+(\.\d+)?', '#', b)
def told(out, n, x, secs, w, tag):
    (WORDS / (re.sub(r'\W+', '-', n) + tag + '.txt')).write_text(w, encoding='utf-8'); F = finds(n, w) if x else []; V = [flat(l) for l in w.split('\n') if l.strip()]
    with LOCK: out[n] = {'x': x, 'secs': secs, 'finds': F, 'last': (V[-1] if V else '').split('; still on the list')[0][:170], 'still': [re.sub(r'^\d+s ', '', flat(l)) for l in w.split('\n') if re.match(r'\s*\d+s still on the list and seen|\s+still   ', l)]}
    say(('ok ' if not x else 'RED ') + n + (f' · with {tag[1:]} pieces' if tag else '') + f' · {secs:.0f} s · ' + (out[n]['last'] if not x else f'{len(F)} found'))
def ask(Q, tag=''):
    """side by side, as many as there is memory and there are cores for"""
    out, on, left, K = {}, {}, dict(Q), desk(); room = lambda: next(int(l.split()[1]) / 1e6 for l in open('/proc/meminfo') if l.startswith('MemAvailable'))
    def one(n, c, gb, secs):
        MINE.desk = K; t = time.time()
        try: r = sh('bash', '-c', c, env={'ENC_DIST': str(K / 'dist'), 'NODRAW': '1'}, ok=False, secs=secs); x, w = r.returncode, r.stdout + r.stderr
        except subprocess.TimeoutExpired: x, w = 124, f'it was not done in {secs} s'
        told(out, n, x, time.time() - t, w, tag); on.pop(n)
    while left or on:
        for n, v in list(left.items()):
            with LOCK: busy = len(on)
            if busy and (busy >= max(2, os.cpu_count() or 4) or v[1] > room() - 0.8): continue
            left.pop(n); on[n] = v[1]; threading.Thread(target=one, args=(n, *v), daemon=True).start(); time.sleep(1.5 if v[1] > 1 else 0.1)      # (one that is starting has not taken its memory yet)
        time.sleep(0.4)
    return out
# ---- the desk's work
def main():
    say(f'{KEY}: {len(PIECES)} pieces'); tip = lay_desk(); say(f'the copy is laid on {tip[:8]}'); P = []; n = len(PIECES)
    for k, p in enumerate(PIECES, 1): P.append(lay(k, p)); say(f'piece {k} lies: {P[-1]["piece"]} ({P[-1]["files"]} files)')
    x, secs, F = build(); say(f'built in {secs:.0f} s' if not x else 'THE BUILD IS REFUSED: ' + '; '.join(F[:3])); D = L / f'{KEY}.lift.diff'; D.write_text(git('diff', tip, 'HEAD', '--', '.', ':(exclude)assets'), encoding='utf-8'); N = new_assets(); made = DESK / out_of()[0]
    for f in N: (L / f).parent.mkdir(parents=True, exist_ok=True); shutil.copy(DESK / f, L / f)
    got = {'the build': {'x': x, 'secs': secs, 'finds': F, 'last': ''}, **({} if x else ask(asks()))}; red = {m: v for m, v in got.items() if v['x']}; at, more = {}, []
    if red and not FAST:
        all_ = asks()
        def step(k, M):
            """the checks M asked again with the first k pieces, where the machine has the cores on a desk of its own beside the others"""
            if MANY:      # (a copy of its own, not links: what is written INTO a file that two share is written into both. Only assets/, which nothing writes into, is shared; dist/ it builds)
                Y = YARD / f'lift.desk.{k}'; away(Y); Y.mkdir(parents=True); sh('bash', '-c', f'tar cf - --exclude=./assets --exclude=./dist . | tar xf - -C {shlex.quote(str(Y))} && cp -al assets {shlex.quote(str(Y))}/', cwd=DESK); MINE.desk = Y
            stand_at(P[k - 1]['commit'] if k else tip); q = at.setdefault(k, {}); bx, bs, bf = build(f'.{k}') if x or any(not m.startswith(('merge gate', 'chaptertest', 'asked for', 'table of seams')) for m in M) else (0, 0, []); q['the build'] = {'x': bx, 'finds': bf}; bx or q.update(ask({m: all_[m] for m in M if m in all_}, f'.{k}')); MANY and away(MINE.desk)
        say('who brought it: first the tip as it is, for ' + ', '.join(red)); step(0, red); MINE.__dict__.pop('desk', None); more = [m for m, v in red.items() if any(not any(same(m, f, g) for g in at[0].get(m, {}).get('finds', [])) for f in v['finds'])]
        if more and n > 1:
            say('not there before: some of ' + ', '.join(more) + ': the pieces one more each time'); U = [threading.Thread(target=step, args=(k, more)) for k in range(1, n)]; [(u.start(), MANY or u.join()) for u in U]; [u.join() for u in U]
        if not MANY: stand_at(P[-1]['commit'])
    dumb = lambda k, m: not at.get(k, {}).get(m) or (at[k][m]['finds'] or [''])[0].startswith(('it stopped', 'it was not done')) and not red[m]['finds'][0].startswith(('it stopped', 'it was not done'))
    def who(m, f):
        """with how many pieces a finding was first seen: 0 today's own, -1 not known (a step gave no answer)"""
        for k in range(n):
            if k and m not in more: return n
            if dumb(k, m): return -1
            if any(same(m, f, g) for g in at[k][m]['finds']): return k
        return n
    fresh = {m: [f for f in v['finds'] if FAST or who(m, f)] for m, v in red.items()}; green = not any(fresh.values()); ok = [m for m in got if not got[m]['x'] and m != 'the build']
    b = lambda c, at, f: sum(1 for _ in json.loads(sh('git', 'show', f'{at}:tools/filmcheck/{c}/{f}.json', ok=False).stdout or '{"faults":[]}').get('faults', [])); known = [f'{c + ", " if len(KEYS) > 1 else ""}{w} {b(c, tip, f)} -> {b(c, "HEAD", f)}' for c in KEYS if (DESK / f'tools/filmcheck/{c}').exists() for w, f in (('a desktop', 'baseline'), ('a phone', 'baseline-phone'))]
    p = [f'# The lift desk · {KEY}: {"GREEN" if green else "RED"}', '', f'{n} pieces on {tip[:8]}, {time.time() - T0:.0f} s. ' + ('The chapter: ' if len(KEYS) == 1 else 'The chapters: ') + ', '.join(f'`{out_of(c)[0]}` sha1 {sha1(DESK / out_of(c)[0])}' for c in KEYS) + '.' + (f' Known faults of its films: {", ".join(known)}.' if known else ''), '']
    p += [f'{k}. {q["piece"]}: lies, {q["files"]} files' for k, q in enumerate(P, 1)] + ['', '**Green:** ' + '; '.join((['the build and its nine checks'] if not x else []) + [m + (f' ({got[m]["last"]})' if m.startswith(('net', 'inventory', 'motion')) and len(KEYS) == 1 else '') for m in ok]) + '.']
    if red:
        p += ['', '**Red' + (', and all of it stood before any piece' if green else '') + ':**']
        for m, v in red.items():
            S, most = fresh[m] or v['finds'], 10 if fresh[m] else 2; p += [f'- {m}: ' + (f'{len(fresh[m])} brought by the pieces' + (f' (and {len(v["finds"]) - len(fresh[m])} that stood before any)' if len(v['finds']) > len(fresh[m]) else '') if fresh[m] and not FAST else f'{len(v["finds"])}' + ('' if FAST else ', every one of them there before any piece (today\'s own)'))] + [f'    - {f}' + ('' if FAST or not who(m, f) else ' · who brought it is not known: a step gave no answer' if who(m, f) < 0 else f' · **piece {who(m, f)}, {P[who(m, f) - 1]["piece"]}**') for f in S[:most]] + ([f'    - and {len(S) - most} more: words/'] if len(S) > most else [])
    S = {m: got[m]['still'] for m in got if got[m].get('still')}
    if S: p += ['', '**On the known lists, with the pieces on, and seen** (every line: words/, or `node tools/filmcheck/known.mjs`):'] + [x for m, w in S.items() for x in [f'- {m}: {w[0]}'] + [f'    - {re.sub("^still ", "", l)}' for l in w[1:]]]
    p += ['', f'**To lay:** `sh tools/lift.sh --lay {A[0]} <the pieces> --sha1 {whole(DESK)}`; as one diff there: `{D}` ({D.stat().st_size} bytes)' + (f'; {len(N)} files of assets/ made or changed: ' + ', '.join(f'{os.path.basename(f)} {sha1(DESK / f)}' for f in N[:12]) if N else '') + '.', '', 'Its commit carries:', '', f'    Chapters: {", ".join(KEYS)} (the lift)', *['    ' + l for q in P for l in q['said'].split('\n') if l], *['    ' + l for l in SAID.split('\n') if l]]
    (L / 'page.md').write_text('\n'.join(p) + '\n', encoding='utf-8'); print('\n' + '\n'.join(p)); print(f'\n(every word: {WORDS}/)'); away(DESK); sys.exit(0 if green else 1)
def lay_it():
    """the reader's own hand, in this tree: the pieces must meet nothing that is not committed, and the chapter must be the desk's"""
    T = {f for p in PIECES if not p.startswith('run:') for f in re.findall(r'^(?:\+\+\+ b|--- a)/([^\t\n]+)', pathlib.Path(p).read_text(encoding='utf-8', errors='replace'), re.M)}; dirty = [f for f in (l[3:] for l in git('status', '--porcelain', '-uall').split('\n') if l) if f in T or f in {out_of(k)[0] for k in KEYS}]
    if dirty: stop('these the pieces touch, and they are changed here already: ' + ', '.join(dirty[:8]))
    P = [lay(k, p) for k, p in enumerate(PIECES, 1)]; [say(f'piece {k} lies: {q["piece"]} ({q["files"]} files)') for k, q in enumerate(P, 1)]; made = whole(R); say(f'{", ".join(out_of(k)[0] for k in KEYS)}: {made}' + ('' if not SHA else ', the one the desk asked' if made == SHA else f', AND NOT THE DESK\'S {SHA}: another tip, other pieces or another order'))
    print('\nIts commit carries:\n\n' + '\n'.join([f'    Chapters: {", ".join(KEYS)} (the lift)', *['    ' + l for q in P for l in q['said'].split('\n') if l]])); sys.exit(1 if SHA and made != SHA else 0)
def send():
    """the whole desk away as one job, this file and the pieces with it"""
    W, c = [pathlib.Path(__file__).resolve()], []
    for p in PIECES:
        if p.startswith('run:'): c.append(p); continue
        q = pathlib.Path(p).resolve(); q.is_file() or sys.exit(f'{p} is not there (a piece is a .diff, or a recipe: run:...)'); W += [f for f in (q, q.with_suffix('.said')) if f.exists()]; c.append('farm-with/' + q.name)
    if len({f.name for f in W}) < len(W): sys.exit('two pieces have one name: ' + ', '.join(f.name for f in W))
    card = pathlib.Path('/tmp/enc-farm/card2.json'); on = ON or ('card2' if card.exists() and not json.loads(card.read_text()).get('held') else 'github'); key = hashlib.sha1(b''.join(f.read_bytes() for f in W)).hexdigest()[:12]; o = [*(['--fast'] if FAST else []), *[x for n, v in (('--said', SAID), ('--only', ONLY), ('--skip', SKIP)) if v for x in (n, v)]]
    r = subprocess.Popen([str(x) for x in (sys.executable, '-I', R / 'tools/farm/farm.py', 'ask', f'lift {KEY}', f'PIECES_ARE={key} python3 -I farm-with/{W[0].name} ' + ' '.join(shlex.quote(x) for x in (A[0], *c, *o)), '--with', ','.join(map(str, W)), '--on', on, '--want', 'assets browser', '--mins', '60', '--by', 'LIFT', '--rank', '0.5', *(['--commit', TIP] if TIP else []))], cwd=R, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); w = ''
    for l in r.stdout: w += l; print(l, end='', flush=True)
    m = re.search(r'words in (\S+)', w); f = pathlib.Path(m[1]) / (re.sub(r'[^\w.-]', '_', f'lift {KEY}') + '.txt') if m else None; x = r.wait()
    if f and f.exists(): t = f.read_text(encoding='utf-8'); print('\n' + (t[t.index('# The lift desk'):] if '# The lift desk' in t else t[-3000:]))
    sys.exit(x)
lay_it() if LAY else main() if THERE else send()
