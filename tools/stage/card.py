#!/usr/bin/env python3
"""card.py "<set.py> [KEY=value ...]" ... · A MODELLED PLACE'S LIGHT, ON THE RENTED CARD, IN ONE COMMAND (1 Jan 2027: what the place is built from is asked of it and sent; the card bakes it, LAYS IT DOWN ITSELF, and it comes home as the game's own files:
the two ends of this used to run on two machines, which cut and packed tiny pieces differently, and a street's mouldings wore each other's light). Each place: N (light samples, 1500), Q (93), NIGHTS=1 (it has a night of its own: lit twice), any setting of its own (BIG=1). --keep: bring the files to
/tmp/card only, and lay nothing into assets/. The card must be on (tools/gpu/pod.py up ...; podup.sh)."""
import os, subprocess, sys, json, shutil, glob, time
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(R); BP = '/home/user/bpyenv/bin/python'; A = [a for a in sys.argv[1:] if not a.startswith('--')]; KEEP = '--keep' in sys.argv; T0 = time.time(); say = lambda *a: print('%4.0fs' % (time.time() - T0), *a, flush=True)
pod = lambda *a, **k: subprocess.run([sys.executable, '-I', 'tools/gpu/pod.py', *a], capture_output=True, text=True, **k).stdout
code = ['tools/stage/kit.py', 'tools/stage/far.py', 'masters/up/e2c1/tekong/set.py']; need = set(); jobs = []
for i, a in enumerate(A):
    f, *e = a.split(); E = dict(x.split('=', 1) for x in e); n = E.pop('N', '1500'); q = E.pop('Q', '93'); two = E.pop('NIGHTS', ''); r = subprocess.run([BP, 'tools/stage/needs.py', f, *['%s=%s' % k for k in E.items()]], capture_output=True, text=True); L = [x[5:] for x in r.stdout.split('\n') if x.startswith('NEED ')]
    if not L: sys.exit('NOT BUILT HERE: ' + f + '\n' + (r.stdout + r.stderr)[-900:])
    need |= set(L); code += [os.path.relpath(p, R) for d in {os.path.dirname(os.path.join(R, f))} for p in glob.glob(d + '/*') if os.path.isfile(p) and os.path.getsize(p) < 4e6]; jobs.append((i, f, ' '.join('%s=%s' % k for k in E.items()), n, q, two)); say(f, *e, len(L), 'files')
need |= {os.path.join(R, c) for c in code if os.path.exists(c)}; open('/tmp/card.txt', 'w').write('\n'.join(p[1:] for p in sorted(need)) + '\n'); subprocess.run(['tar', 'cf', '/tmp/card.tar', '-C', '/', '-T', '/tmp/card.txt'], check=True); say('sends', os.path.getsize('/tmp/card.tar') >> 20, 'MB')
sh = ['cd / && tar xf /root/card.tar; mkdir -p /home/user/gm/bake /home/user/gm/out /home/user/gm/look; cd /home/user/Encounters; PY=/root/bpyenv/bin/python; rm -rf /root/cardout; mkdir -p /root/cardout']
for i, f, e, n, q, two in jobs: sh.append('rm -rf assets; mkdir -p assets; rm -f /home/user/gm/out/*; t=$(date +%%s); %s N=%s NS=%s $PY %s bake > /root/c%d.log 2>&1; %s %s Q=%s $PY %s out >> /root/c%d.log 2>&1; %s KIT=1 $PY %s env >> /root/c%d.log 2>&1; mkdir -p /root/cardout/%d; cp -r assets /home/user/gm/out /root/cardout/%d/; echo "CARD %d $(( $(date +%%s) - t )) s $(grep -h "^on \\|THE LIGHT\\|plan that\\|PLAN\\|^light \\[\\|^[A-Za-z]*Error" /root/c%d.log | cut -c1-150 | tr "\\n" ";")"' % (e, n, '64' if e.find('SUN=1') >= 0 else os.environ.get('NS', '32'), f, i, ('NIGHT=1 %s N=%s NS=1 $PY %s bake >> /root/c%d.log 2>&1;' % (e, n, f, i)) if two else '', e, q, f, i, e, f, i, i, i, i, i))
sh.append('tar cf /root/cardout.tar -C /root cardout; echo CARD_DONE'); open('/tmp/card.sh', 'w').write('\n'.join(sh) + '\n'); pod('put', '/tmp/card.tar', '/root/card.tar'); pod('put', '/tmp/card.sh', '/root/card.sh'); tag = 'card%d' % int(T0 % 100000); pod('run', tag, 'bash /root/card.sh'); say('begun', tag); seen = 0
for k in range(180):
    o = pod('wait', tag, '20', env={**os.environ, 'TAIL': '60'}); L = [x for x in o.split('\n') if x.startswith('CARD')]; [say(x[:300]) for x in L[seen:]]; seen = max(seen, len(L))
    if 'CARD_DONE' in o or '\nEND' in o: break
def finer(p):
    """a surface's picture is shared by every place that wears it, under one name: what comes home may not lie over one that is larger (1 Jan 2027, Chad's R397: asphalt, oak and plaster, worn at 1,024 by other chapters, had been laid over at 512 by a place that asked for less)"""
    q = 'assets/' + os.path.basename(p)
    if not os.path.basename(p).startswith('ph_tx') or not os.path.exists(q): return True
    r = subprocess.run(['/home/user/mpenv/bin/python', '-c', 'import sys; from PIL import Image; a, b = [Image.open(x).size for x in sys.argv[1:]]; print(a[0] * a[1], b[0] * b[1])', p, q], capture_output=True, text=True).stdout.split(); keep = len(r) == 2 and int(r[0]) <= int(r[1]); keep and say('kept the one that is here:', os.path.basename(p)); return not keep
shutil.rmtree('/tmp/card', ignore_errors=True); os.makedirs('/tmp/card'); pod('get', '/root/cardout.tar', '/tmp/card/o.tar'); subprocess.run(['tar', 'xf', '/tmp/card/o.tar', '-C', '/tmp/card'], check=True); bad = 0
for i, f, e, n, q, two in jobs:
    d = '/tmp/card/cardout/%d' % i
    for g in glob.glob(d + '/out/*.glb'):
        k = os.path.basename(g)[:-4]; key = next((os.path.basename(p)[:-len('s.webp')] for p in glob.glob(d + '/assets/ph_*s.webp') if not os.path.basename(p).startswith('ph_tx')), None)
        if not key: say('NO LIGHT CAME', f); bad = 1; continue
        r = subprocess.run(['node', 'tools/stage/pack.mjs', g, g[:-4] + '.json', d + '/assets/' + key + '.glb'], capture_output=True, text=True); say(r.stdout.strip()[-120:] or r.stderr[-300:])
        if not KEEP: [shutil.copy(p, 'assets/') for p in glob.glob(d + '/assets/*') if finer(p)]; [shutil.copy(p, '/home/user/gm/out/') for p in glob.glob(d + '/out/*')]
    if not glob.glob(d + '/out/*.glb'): say('NOTHING CAME of', f); bad = 1
say('CARD HOME' if not bad else 'CARD FAILED'); sys.exit(bad)
