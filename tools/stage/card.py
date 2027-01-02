#!/usr/bin/env python3
"""card.py "<set.py> [KEY=value ...]" ... · A MODELLED PLACE'S LIGHT, ON THE RENTED CARD, IN ONE COMMAND (1 Jan 2027: what the place is built from is asked of it and sent; the card bakes it, LAYS IT DOWN ITSELF, and it comes home as the game's own files:
the two ends of this used to run on two machines, which cut and packed tiny pieces differently, and a street's mouldings wore each other's light). Each place: N (light samples, 1500), Q (93), NIGHTS=1 (it has a night of its own: lit twice), any setting of its own (BIG=1). --keep: bring the files to
/tmp/card-<its number> only, and lay nothing into assets/. BAKED=1: its light is followed already and lies on the card; only laid down again. EVERY RUN HAS FOLDERS OF ITS OWN AND WAITS FOR THE ONE BEFORE IT (1 Jan 2027: a second run begun beside the first emptied the folder the first was filling). The card must be on (tools/gpu/pod.py up ...; podup.sh)."""
import os, subprocess, sys, json, shutil, glob, time
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(R); BP = '/home/user/bpyenv/bin/python'; A = [a for a in sys.argv[1:] if not a.startswith('--')]; KEEP = '--keep' in sys.argv; T0 = time.time(); TAG = 'card%d%03d' % (int(T0 % 100000), os.getpid() % 1000); HOME = '/tmp/' + TAG; RO = '/root/out-' + TAG; say = lambda *a: print('%4.0fs' % (time.time() - T0), *a, flush=True)      # (and by its own number: two sent in the same second wore one name, and one was sent with the other's papers: 2 Jan 2027)
pod = lambda *a, **k: subprocess.run([sys.executable, '-I', 'tools/gpu/pod.py', *a], capture_output=True, text=True, **k).stdout
code = ['tools/stage/kit.py', 'tools/stage/far.py', 'masters/up/e2c1/tekong/set.py']; need = set(); jobs = []
for i, a in enumerate(A):
    f, *e = a.split(); E = dict(x.split('=', 1) for x in e); n = E.pop('N', '1500'); q = E.pop('Q', '93'); two = E.pop('NIGHTS', ''); done_ = E.pop('BAKED', ''); r = subprocess.run([BP, 'tools/stage/needs.py', f, *['%s=%s' % k for k in E.items()]], capture_output=True, text=True); L = [x[5:] for x in r.stdout.split('\n') if x.startswith('NEED ')]
    if not L: sys.exit('NOT BUILT HERE: ' + f + '\n' + (r.stdout + r.stderr)[-900:])
    need |= set(L); code += [os.path.relpath(p, R) for d in {os.path.dirname(os.path.join(R, f))} for p in glob.glob(d + '/*') if os.path.isfile(p) and os.path.getsize(p) < 4e6]; code += [c for c in __import__('re').findall(r'masters/[\w/.-]+\.py', open(f, encoding='utf-8').read()) if os.path.exists(c)]; jobs.append((i, f, ' '.join('%s=%s' % k for k in E.items()), n, q, two, done_)); say(f, *e, len(L), 'files')
need |= {os.path.join(R, c) for c in code if os.path.exists(c)}; need |= {p for p in glob.glob('/home/user/gm/fonts/*') if os.path.isfile(p)};      # (the letters: what draws a street's signs opens them out of sight of needs.py)
open(HOME + '.txt', 'w').write('\n'.join(p[1:] for p in sorted(need)) + '\n'); subprocess.run(['tar', 'cf', HOME + '.tar', '-C', '/', '-T', HOME + '.txt'], check=True); say('sends', os.path.getsize(HOME + '.tar') >> 20, 'MB')
sh = ['exec 9> /root/card.lock; flock 9; cd / && tar xf /root/' + TAG + '.tar; rm -f /root/' + TAG + '.tar; mkdir -p /home/user/gm/bake /home/user/gm/out /home/user/gm/look; cd /home/user/Encounters; PY=/root/bpyenv/bin/python; mkdir -p ' + RO + ' ' + ' '.join(sorted(os.path.relpath(p, R) for p in glob.glob(R + '/masters/up/*/parts')))]      # (the chapters' own folders: a recipe writes there where its things stand; without them the Golden Mile's street was worked out whole on 1 Jan 2027 and then lost at its last line)
for i, f, e, n, q, two, done_ in jobs: sh.append('rm -rf assets; mkdir -p assets; rm -f /home/user/gm/out/*; rm -f masters/up/*/parts/*_things.js; t=$(date +%%s); %s N=%s NS=%s $PY %s %s > /root/c%d.log 2>&1; %s %s Q=%s $PY %s out >> /root/c%d.log 2>&1; %s KIT=1 $PY %s env >> /root/c%d.log 2>&1; mkdir -p @RO@/%d/lists; cp -r assets /home/user/gm/out @RO@/%d/; cp --parents masters/up/*/parts/*_things.js @RO@/%d/lists/ 2>/dev/null; echo "CARD %d $(( $(date +%%s) - t )) s $(grep -h "^on \\|THE LIGHT\\|plan that\\|PLAN\\|^light \\[\\|^[A-Za-z]*Error" /root/c%d.log | cut -c1-150 | tr "\\n" ";")"'.replace('@RO@', RO) % (e, n, '64' if e.find('SUN=1') >= 0 else os.environ.get('NS', '32'), f, 'none' if done_ else 'bake', i, ('NIGHT=1 %s N=%s NS=1 $PY %s bake >> /root/c%d.log 2>&1;' % (e, n, f, i)) if two and not done_ else '', e, q, f, i, e, f, i, i, i, i, i, i))
sh.append('tar cf ' + RO + '.tar -C ' + RO + ' .; rm -rf ' + RO + '; echo CARD_DONE'); open(HOME + '.sh', 'w').write('\n'.join(sh) + '\n'); pod('put', HOME + '.tar', '/root/' + TAG + '.tar'); pod('put', HOME + '.sh', '/root/' + TAG + '.sh'); tag = TAG; pod('run', tag, 'bash /root/' + TAG + '.sh'); say('begun', tag); seen = 0; os.remove(HOME + '.tar')
for k in range(180):
    o = pod('wait', tag, '20', env={**os.environ, 'TAIL': '60'}); L = [x for x in o.split('\n') if x.startswith('CARD')]; [say(x[:300]) for x in L[seen:]]; seen = max(seen, len(L))
    if 'CARD_DONE' in o or '\nEND' in o: break
def finer(p):
    """a surface's picture is shared by every place that wears it, under one name: what comes home may not lie over one that is larger (1 Jan 2027, Chad's R397: asphalt, oak and plaster, worn at 1,024 by other chapters, had been laid over at 512 by a place that asked for less)"""
    q = 'assets/' + os.path.basename(p)
    if not os.path.basename(p).startswith('ph_tx') or not os.path.exists(q): return True
    r = subprocess.run(['/home/user/mpenv/bin/python', '-c', 'import sys; from PIL import Image; a, b = [Image.open(x).size for x in sys.argv[1:]]; print(a[0] * a[1], b[0] * b[1])', p, q], capture_output=True, text=True).stdout.split(); keep = len(r) == 2 and int(r[0]) <= int(r[1]); keep and say('kept the one that is here:', os.path.basename(p)); return not keep
os.makedirs(HOME); pod('get', RO + '.tar', HOME + '/o.tar'); subprocess.run(['tar', 'xf', HOME + '/o.tar', '-C', HOME], check=True); os.remove(HOME + '/o.tar'); bad = 0
for i, f, e, n, q, two, done_ in jobs:
    d = HOME + '/%d' % i
    for g in glob.glob(d + '/out/*.glb'):
        k = os.path.basename(g)[:-4]; key = next((os.path.basename(p)[:-len('s.webp')] for p in glob.glob(d + '/assets/ph_*s.webp') if not os.path.basename(p).startswith('ph_tx')), None)
        if not key: say('NO LIGHT CAME', f); bad = 1; continue
        r = subprocess.run(['node', 'tools/stage/pack.mjs', g, g[:-4] + '.json' if os.path.exists(g[:-4] + '.json') else d + '/out/paints.json', d + '/assets/' + key + '.glb'], capture_output=True, text=True); say(r.stdout.strip()[-120:] or r.stderr[-300:])
        if not KEEP: [shutil.copy(p, 'assets/') for p in glob.glob(d + '/assets/*') if finer(p)]; [shutil.copy(p, '/home/user/gm/out/') for p in glob.glob(d + '/out/*')]
    for g in glob.glob(d + '/lists/masters/up/*/parts/*_things.js'): k = os.path.relpath(g, d + '/lists'); shutil.copy(g, k); say('where its things stand:', k)
    if not glob.glob(d + '/out/*.glb'): say('NOTHING CAME of', f); bad = 1
say('CARD HOME ' + HOME if not bad else 'CARD FAILED'); sys.exit(bad)
