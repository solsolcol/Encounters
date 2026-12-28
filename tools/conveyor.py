#!/usr/bin/env python3
"""conveyor.py · FROM A PUSH TO THE LIVE SITE WITH NO STEP OF MINE BETWEEN (R228, 24 Dec 2026: "how else can it be improved further for even better efficiency and speed?").
    SHIPDIR=<a scratch folder> python3 -I tools/conveyor.py <a fresh Netlify proxy address> <the file of links> (tools/gpu/slots.py --links <file> adds to it, also while this runs; a link taken is written into <file>.done)
GITHUB'S MACHINES BUILD EVERY SUCH PUSH TOO (tools/farm/build.sh, 24 Dec 2026): the same parcel, kept there as a file named conveyor-<build>-<commit>. Whichever is here first goes live, the other is let be; so a build goes live with the rented card switched off as well (then without
films: they need the card), and an empty file of links is enough.
The rented machine's watch.sh builds and checks every push that brings a new BUILD number and sends it to the next of those addresses, the films to the one after. Whatever arrives here is taken at once: a build goes to tools/ship.py (which refuses one that did not
pass, runs the merge gate, sends it, compares every served file and writes the records), films are laid in SHIPDIR/films-<build>. It says one line a thing that happened, so it is run under Monitor: LIVE, REFUSED, FILMS. The proxy address is good for thirty minutes and
is only ever an argument; at twenty-seven it stops by itself and says so: start it again with a fresh one and the same file."""
import io, json, os, re, shutil, subprocess, sys, tarfile, threading, time, urllib.request, zipfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PROXY, LINKS = sys.argv[1], sys.argv[2]; rd = lambda p: [l.strip() for l in open(p)] if os.path.exists(p) else []; left = lambda: [u for u in rd(LINKS) if u and u not in rd(LINKS + '.done')]; D = os.environ.get('SHIPDIR', '/tmp'); T0 = time.time(); tell = lambda *a: print(time.strftime('%H:%M:%S', time.gmtime()), *a, flush=True); lock = threading.Lock()
def there(u):
    try: return urllib.request.urlopen(urllib.request.Request(u, method='HEAD'), timeout=8).status == 200
    except Exception: return False
live_now = lambda: int(json.load(open(R + '/tools/live.json')).get('build') or 0)
commit = lambda f: (lambda t: t.extractfile(next(n for n in t.getnames() if n.endswith('commit.txt'))).read().decode().strip())(tarfile.open(f))
def number(f):      # (the build a parcel says it is: its commit's own number)
    t = tarfile.open(f); c = t.extractfile(next(n for n in t.getnames() if n.endswith('commit.txt'))).read().decode().strip(); return int(re.search(r'BUILD = "(\d+)"', subprocess.run(['git', '-C', R, 'show', c + ':build.py'], capture_output=True, text=True).stdout)[1])
def give_back(n, c, why):
    """A BUILD THAT WILL NEVER GO OUT GIVES ITS FILMS AND ITS SUITE BACK AT ONCE (MAIN, 25 Dec 2026): written down here, "<number> <commit> <why>", and pushed; the rented machines read the list with every push (tools/farm/card.py feed) and end what they were making of it (tools/gpu/older.sh, rec.mjs). By its commit, for a build refused is often made again under the same number"""
    p, w = R + '/tools/gpu/refused.txt', f'{n} {c[:8]}'
    if any(l.startswith(w) for l in rd(p)): return
    open(p, 'a', encoding='utf-8').write(f'{w} {time.strftime("%d %b %H:%M", time.gmtime())} UTC {why}\n'); r = subprocess.run(['flock', '-w', '120', '/tmp/enc-git.lock', 'timeout', '280', 'sh', R + '/tools/gitsave.sh', f'build {n} ({c[:8]}) will not go out ({why}): its films and its suite are given back', p], cwd=R, capture_output=True, text=True); tell('GIVEN BACK: the films and the suite of build', n, '(' + c[:8] + '):', why, '' if r.returncode == 0 else '· NOT PUSHED: ' + (r.stderr or r.stdout).strip()[-120:])
ever = lambda: set(re.findall(r'^\+.*"build": *"?(\d+)', subprocess.run(['git', '-C', R, 'log', '-n', '40', '-p', '--format=', '--', 'tools/live.json'], capture_output=True, text=True).stdout, re.M))      # (every number that was live)
def farm():      # (GitHub's own copy of the build)
    seen, api = set(), 'repos/solsolcol/encounters/actions/artifacts'
    while time.time() - T0 < 27 * 60:
        try: A = json.loads(subprocess.run(['gh', 'api', api + '?per_page=15'], capture_output=True, timeout=30).stdout)['artifacts']
        except Exception: A = []
        for a in A:
            m = re.match(r'conveyor-(\d+)-[0-9a-f]{8}$', a['name'])
            if not m or a['id'] in seen or a.get('expired') or int(m[1]) <= live_now(): continue
            seen.add(a['id'])
            try:
                z = zipfile.ZipFile(io.BytesIO(subprocess.run(['gh', 'api', f'{api}/{a["id"]}/zip'], capture_output=True, timeout=300).stdout)); f = os.path.join(D, f'conv-github-{a["id"]}.tar')
                if 'res.tar' not in z.namelist(): tell('GITHUB: build', m[1], 'made no parcel:', z.read('machine.txt').decode(errors='replace').strip().split('\n')[-1][:160] if 'machine.txt' in z.namelist() else ''); continue
                open(f, 'wb').write(z.read('res.tar')); w = threading.Thread(target=take, args=(None, f)); w.start(); W.append(w)
            except Exception as e: tell('GITHUB: build', m[1], 'could not be fetched:', str(e)[:120])
        time.sleep(6)
def only_lists(l, c):      # (the farm writes its lists of asks into the branch at any moment: a build made from such a commit straight after the one that was read is that one, if not one other file differs)
    g = lambda *a: subprocess.run(['git', '-C', R, *a], capture_output=True, text=True); subprocess.run(['git', '-C', R, 'cat-file', '-e', c], capture_output=True).returncode and g('fetch', '-q', 'origin', 'claude/vigilant-maxwell-frsy11'); a = g('merge-base', '--is-ancestor', l[:8], c); d = g('diff', '--name-only', l[:8], c)
    return a.returncode == 0 and d.returncode == 0 and all(re.match(r'tools/farm/(ask/|card[12]?/|dropped\.txt$|status)|masters/v35\.0/wip/', f) for f in d.stdout.split())      # (and the saver's own folder, 28 Dec 2026: the helpers' notes, pushed every ten minutes, never a part of a build)
def take(u, f=None):
    whose = 'GitHub' if f else 'the card'
    if not f: f = os.path.join(D, 'conv-' + re.search(r'([0-9a-f-]{36})', u)[1] + '.tar'); urllib.request.urlretrieve(u, f)
    try: names = tarfile.open(f).getnames()
    except tarfile.ReadError: os.remove(f); return      # (a picture somebody sent home by one of these addresses)
    if any(n.endswith('over.tgz') for n in names) or any(n.endswith('build.txt') for n in names):
        c = commit(f); said = False      # (R160, "Dont u need to review each agent's code and work too": a build waits here until the one who answers for it has read all of it and written its commit into SHIPDIR/read.txt. An agent's push with a new number goes nowhere by itself)
        def read_():      # (a parcel may carry the commit's short name. The very one is looked for first, in all of them; what differs by lists alone only among the last four: each of those questions takes eight seconds on a full machine, and with twenty-five entries a read build stood here for three minutes, 28 Dec 2026)
            L = [l for l in rd(os.path.join(D, 'read.txt')) if len(l) >= 8]; return any(c[:8] == l[:8] for l in L) or any(only_lists(l, c) for l in L[:-5:-1])
        while not read_():
            if not said: said = True; tell('HELD: a build of', c[:8], 'by', whose, 'is ready and nobody has marked it as read (its commit into', os.path.join(D, 'read.txt') + ')')
            if time.time() - T0 > 26 * 60: return
            time.sleep(1)
        with lock:
            try: n = number(f)
            except Exception: n = 0
            if n and n <= live_now():      # (the other one was here first; or a newer one went out before it)
                if whose == 'the card' and n < live_now() and str(n) not in ever(): give_back(n, c, f'build {live_now()} went out before it')
                os.remove(f); return
            r = subprocess.run([sys.executable, '-I', R + '/tools/ship.py', 'file://' + f, PROXY], capture_output=True, text=True, env=dict(os.environ, SHIPDIR=D)); o = (r.stdout + r.stderr).strip().split('\n')
            live = [l.strip() for l in o if ' LIVE:' in l]; tell(live[0][:200] + ' · made by ' + whose if live else f'REFUSED ({r.returncode}), build {n} by {whose}: ' + ' | '.join(l.strip()[:200] for l in o if re.search(r'NEW|NOT SENT|STOP|FAILED|Error|GATE', l))[:900] + ' · ITS LAST WORDS: ' + ' | '.join(l.strip().replace(PROXY, '(the address)')[:220] for l in o[-6:]))
            if not live and n and whose == 'the card': give_back(n, c, 'refused at home')
    elif any(n.endswith('commit.txt') for n in names):      # (anything else is a job's own tar, sent home by one of these addresses: neither a build nor its films)
        c = tarfile.open(f).extractfile(next(n for n in names if n.endswith('commit.txt'))).read().decode().strip(); n = re.search(r'BUILD = "(\d+)"', subprocess.run(['git', '-C', R, 'show', c + ':build.py'], capture_output=True, text=True).stdout)[1]; o = os.path.join(D, 'films-' + n); os.makedirs(o, exist_ok=True)
        for x in sorted((d for d in os.listdir(D) if re.match(r'films-\d+$', d) and int(d[6:]) < int(n)), key=lambda d: int(d[6:])):      # (THE DISK, 25 Dec 2026: a full one stopped a deploy halfway. What is home only to be looked at makes room for a build: the oldest films first, while under 1.2 GB is left)
            if shutil.disk_usage(D).free > 1.2e9: break
            shutil.rmtree(os.path.join(D, x)); tell('the disk is short:', x, 'let go')
        if shutil.disk_usage(D).free < 0.6e9: tell('THE DISK IS FULL (' + str(int(shutil.disk_usage(D).free / 1e6)) + ' MB): the films of build', n, 'are not unpacked; clear something'); os.remove(f); return
        with tarfile.open(f) as t:
            for m in t.getmembers():
                if m.isfile() and '/films/' in m.name: m.name = os.path.basename(m.name); t.extract(m, o, filter='data')
                elif m.isfile() and '/pairs/' in m.name: m.name = os.path.basename(m.name); os.makedirs(os.path.join(D, 'pairs-' + n), exist_ok=True); t.extract(m, os.path.join(D, 'pairs-' + n), filter='data')
                elif m.isfile() and m.name.endswith('pairs.key.json'): m.name = 'pairs-' + n + '.key.json'; t.extract(m, D, filter='data')
        tell('FILMS of build', n, 'in', o, '(%d)' % len([x for x in os.listdir(o) if x.endswith('.mp4')]), '· pairs for a judge:', len(os.listdir(os.path.join(D, 'pairs-' + n))) if os.path.isdir(os.path.join(D, 'pairs-' + n)) else 0)
    os.remove(f)
W = []; TOLD = BAL = 0; free = lambda: (lambda s: s.f_bavail * s.f_frsize // 1048576)(os.statvfs(R)); threading.Thread(target=farm, daemon=True).start(); busy = lambda: any(w.is_alive() for w in W)
while time.time() - T0 < 27 * 60:
    for u in left()[:8]:      # (they are filled nearly in their order: a build's films are made beside the next builds, so up to three addresses may stand empty before the one that is filled next)
        if there(u): open(LINKS + '.done', 'a').write(u + '\n'); w = threading.Thread(target=take, args=(u,)); w.start(); W.append(w)
    if free() < 700 and time.time() - TOLD > 300: TOLD = time.time(); threading.Thread(target=lambda: tell('THE DISK IS NEARLY FULL:', subprocess.run(['nice', '-n', '10', sys.executable, '-I', R + '/tools/disk.py', os.path.dirname(D.rstrip('/')) or D], capture_output=True, text=True, timeout=200).stdout.strip()), daemon=True).start()      # (said again every five minutes while it lasts; nothing is ever deleted by itself: whoever holds it is asked)
    if time.time() - BAL > 60: BAL = time.time(); subprocess.Popen([sys.executable, '-I', R + '/tools/farm/farm.py', 'balance'], cwd=R, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)      # (nothing waits on GitHub while a rented machine has room: looked at every minute whether somebody waits for an ask or not)
    time.sleep(2)
for w in W: w.join()
tell('THE CONVEYOR STOPS: start it again with a fresh proxy address;', len(left()), 'addresses still unused')
