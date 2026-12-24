#!/usr/bin/env python3
"""conveyor.py · FROM A PUSH TO THE LIVE SITE WITH NO STEP OF MINE BETWEEN (R228, 24 Dec 2026: "how else can it be improved further for even better efficiency and speed?").
    SHIPDIR=<a scratch folder> python3 -I tools/conveyor.py <a fresh Netlify proxy address> <the file of links> (tools/gpu/slots.py --links <file> adds to it, also while this runs; a link taken is written into <file>.done)
The rented machine's watch.sh builds and checks every push that brings a new BUILD number and sends it to the next of those addresses, the films to the one after. Whatever arrives here is taken at once: a build goes to tools/ship.py (which refuses one that did not
pass, runs the merge gate, sends it, compares every served file and writes the records), films are laid in SHIPDIR/films-<build>. It says one line a thing that happened, so it is run under Monitor: LIVE, REFUSED, FILMS. The proxy address is good for thirty minutes and
is only ever an argument; at twenty-seven it stops by itself and says so: start it again with a fresh one and the same file."""
import os, re, subprocess, sys, tarfile, threading, time, urllib.request
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PROXY, LINKS = sys.argv[1], sys.argv[2]; rd = lambda p: [l.strip() for l in open(p)] if os.path.exists(p) else []; left = lambda: [u for u in rd(LINKS) if u and u not in rd(LINKS + '.done')]; D = os.environ.get('SHIPDIR', '/tmp'); T0 = time.time(); tell = lambda *a: print(time.strftime('%H:%M:%S', time.gmtime()), *a, flush=True); lock = threading.Lock()
def there(u):
    try: return urllib.request.urlopen(urllib.request.Request(u, method='HEAD'), timeout=8).status == 200
    except Exception: return False
def take(u):
    f = os.path.join(D, 'conv-' + re.search(r'([0-9a-f-]{36})', u)[1] + '.tar'); urllib.request.urlretrieve(u, f)
    try: names = tarfile.open(f).getnames()
    except tarfile.ReadError: os.remove(f); return      # (a picture somebody sent home by one of these addresses)
    if any(n.endswith('over.tgz') for n in names) or any(n.endswith('build.txt') for n in names):
        with lock:
            r = subprocess.run([sys.executable, '-I', R + '/tools/ship.py', 'file://' + f, PROXY], capture_output=True, text=True, env=dict(os.environ, SHIPDIR=D)); o = (r.stdout + r.stderr).strip().split('\n')
            live = [l.strip() for l in o if ' LIVE:' in l]; tell(live[0][:200] if live else 'REFUSED (%d): ' % r.returncode + ' | '.join(l.strip()[:200] for l in o if re.search(r'NEW|NOT SENT|STOP|FAILED|Error|GATE', l))[:900])
    elif any(n.endswith('commit.txt') for n in names):      # (anything else is a job's own tar, sent home by one of these addresses: neither a build nor its films)
        c = tarfile.open(f).extractfile(next(n for n in names if n.endswith('commit.txt'))).read().decode().strip(); n = re.search(r'BUILD = "(\d+)"', subprocess.run(['git', '-C', R, 'show', c + ':build.py'], capture_output=True, text=True).stdout)[1]; o = os.path.join(D, 'films-' + n); os.makedirs(o, exist_ok=True)
        with tarfile.open(f) as t:
            for m in t.getmembers():
                if m.isfile() and '/films/' in m.name: m.name = os.path.basename(m.name); t.extract(m, o, filter='data')
                elif m.isfile() and '/pairs/' in m.name: m.name = os.path.basename(m.name); os.makedirs(os.path.join(D, 'pairs-' + n), exist_ok=True); t.extract(m, os.path.join(D, 'pairs-' + n), filter='data')
                elif m.isfile() and m.name.endswith('pairs.key.json'): m.name = 'pairs-' + n + '.key.json'; t.extract(m, D, filter='data')
        tell('FILMS of build', n, 'in', o, '(%d)' % len([x for x in os.listdir(o) if x.endswith('.mp4')]), '· pairs for a judge:', len(os.listdir(os.path.join(D, 'pairs-' + n))) if os.path.isdir(os.path.join(D, 'pairs-' + n)) else 0)
    os.remove(f)
W = []; busy = lambda: any(w.is_alive() for w in W)
while time.time() - T0 < 27 * 60:
    for u in left()[:3]:      # (they are filled in their order; a build and its films may land together)
        if there(u): open(LINKS + '.done', 'a').write(u + '\n'); w = threading.Thread(target=take, args=(u,)); w.start(); W.append(w)
    time.sleep(2)
for w in W: w.join()
tell('THE CONVEYOR STOPS: start it again with a fresh proxy address;', len(left()), 'addresses still unused')
