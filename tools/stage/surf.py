#!/usr/bin/env python3
"""surf.py [--send] [name ..] · EVERY MODELLED PLACE'S PHYSICAL NOTES AND STRONG SURROUNDINGS, ON THE RENTED CARD, THREE AT A TIME (2 Jan 2027, Chad's R454: "There is no proper physical based rendering in our game"). Each place is built there as it stands, nothing is baked again: `surf` writes what its paints are
(kit.py surf_of) and all that is seen from its middle, its lamps as strong as they are, sharp to soft (kit.py surround); they come home, and tools/stage/pbr.py lays the notes into the game's own files. --send: what the places are built from goes over first (once a machine)."""
import glob, os, subprocess, sys, time
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); os.chdir(R); T0 = time.time(); say = lambda *a: print('%4.0fs' % (time.time() - T0), *a, flush=True)
pod = lambda *a, **k: subprocess.run([sys.executable, '-I', 'tools/gpu/pod.py', *a], capture_output=True, text=True, **k).stdout
# name: (recipe, its settings, [the game's files], has it a night of its own)
SETS = dict(
    own=('e4c2/shop/shop.py', 'X=1', ['ph_own'], 0), own1=('e4c2/shop/shop.py', 'FIRST=1', ['ph_own1'], 0), court=('e3c2/court/court.py', 'X=1', ['ph_court'], 0), b236=('e4c4/b236/b236.py', 'X=1', ['ph_b236'], 0), road=('e3c1/road/road.py', 'X=1', ['ph_wroad'], 0),
    biza=('e3c1/biz/biz.py', 'X=1', ['ph_biza'], 0), bizb=('e3c1/biz/biz.py', 'BIG=1', ['ph_bizb'], 0), office=('e3c1/office/office.py', 'X=1', ['ph_off'], 0), flat4=('ch4/flat/flat4.py', 'X=1', ['ph_flat4'], 0), cht=('e3c4/street/street.py', 'X=1', ['ph_cht'], 0), room3=('e4c5/room3/room3.py', 'X=1', ['ph_room3'], 0),
    condo=('e4c5/condo/condo.py', 'X=1', ['ph_condo'], 0), yard=('e4c1/yard/yard.py', 'PART=yard', ['ph_yard'], 0), yroom=('e4c1/yard/yard.py', 'PART=room', ['ph_yroom'], 0), sam=('e4c1/samnak/samnak.py', 'X=1', ['ph_sam'], 0), hisrm=('e3c5/room/room.py', 'X=1', ['ph_hisrm'], 0), hisr4=('e3c5/room/room.py', 'FOUR=1', ['ph_hisr4'], 0),
    hiscor=('e3c5/room/room.py', 'COR=1', ['ph_hiscor'], 0), e5flat=('e5c1/flat/flat.py', 'X=1', ['ph_e5flat'], 1), row=('e5c1/row/row.py', 'X=1', ['ph_row'], 0), dep=('e2c5/depot/depot.py', 'X=1', ['ph_dep'], 0), stair=('ch1/first/stair.py', 'X=1', ['ph_1st'], 0), play=('ch1/first/play.py', 'X=1', ['ph_1pl'], 0), park=('ch1/first/park.py', 'X=1', ['ph_1pk'], 0),
    deck=('ch1/deck/deck.py', 'X=1', ['ph_deck'], 0), burner=('ch1/deck/deck.py', 'BURNER=1', ['ph_burner'], 0), burnday=('ch1/deck/deck.py', 'DAY=1', ['ph_burnday'], 0), mem1=('ch1/deck/deck.py', 'NEAR=1', ['ph_mem1'], 0), blk=('ch1/block/block.py', 'X=1', ['ph_blk'], 0), blkgd=('ch1/block/garden.py', 'X=1', ['ph_blkgd'], 0),
    cafe=('e5c2/cafe/cafe.py', 'X=1', ['ph_cafe'], 0), room2=('ch2/room/room2.py', 'X=1', ['ph_room2'], 0),cook=('e2c2/cook/cook.py', 'X=1', ['ph_cook'], 0), camp=('e2c1/tekong/camp.py', 'X=1', ['ph_tkcamp'], 0), gate=('e2c1/tekong/gate.py', 'X=1', ['ph_tkgate'], 0), ferry=('e2c1/tekong/ferry.py', 'X=1', ['ph_tkferry'], 0), square=('e2c1/tekong/square.py', 'X=1', ['ph_tksq'], 0), gmc=('e3c3/street/set.py', 'X=1', ['ph_gmc'], 0), gmhall=('e3c3/street/inside.py', 'HALL=1', ['ph_gmhall'], 0), gmin=('e3c3/street/inside.py', 'X=1', ['ph_gmin'], 0), gmev=('e3c3/street/inside.py', 'EVE=1', ['ph_gmev'], 0))
if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if not a.startswith('--')] or list(SETS); odd = [a for a in A if a not in SETS]
    if odd: sys.exit('NO SUCH PLACE: ' + ' '.join(odd) + '\n' + ' '.join(SETS))
    if '--send' in sys.argv:
        L = [p for d in ('gm', 'tx', 'obja') for p in glob.glob('/home/user/' + d + '/**/*', recursive=True) if os.path.isfile(p) and not any(x in p for x in ('/gm/bake/', '/gm/out/', '/gm/look/', '/obja/jpg', '/shots/')) and os.path.getsize(p) < 120e6]; i = 0; part = []
        for p in L + [None]:
            if p is None or sum(os.path.getsize(q) for q in part) > 330e6:
                open('/tmp/surf.txt', 'w').write('\n'.join(q[1:] for q in part) + '\n'); subprocess.run(['tar', 'cf', '/tmp/surf.tar', '-C', '/', '-T', '/tmp/surf.txt'], check=True); pod('put', '/tmp/surf.tar', '/root/surf%d.tar' % i); pod('run', 'sfx%d%d' % (i, T0), 'tar xf /root/surf%d.tar -C / && rm -f /root/surf*.tar; echo SENT' % i); pod('wait', 'sfx%d%d' % (i, T0), '60'); say('sent', len(part), 'files', os.path.getsize('/tmp/surf.tar') >> 20, 'MB'); os.remove('/tmp/surf.tar'); i += 1; part = []
            if p: part.append(p)
    code = ['tools/stage/kit.py', 'tools/stage/far.py', 'tools/stage/surfaces.json'] + [os.path.relpath(p, R) for p in glob.glob(R + '/masters/up/**/*', recursive=True) if os.path.isfile(p) and os.path.getsize(p) < 4e6 and p.endswith(('.py', '.json', '.png', '.jpg', '.npz'))]; TAG = 'surf%d' % (T0 % 100000)
    open('/tmp/surf.txt', 'w').write('\n'.join(('home/user/Encounters/' + c) for c in code) + '\n'); subprocess.run(['tar', 'cf', '/tmp/surf.tar', '-C', '/', '-T', '/tmp/surf.txt'], check=True); pod('put', '/tmp/surf.tar', '/root/%s.tar' % TAG); os.remove('/tmp/surf.tar')
    sh = ['cd / && tar xf /root/%s.tar; O=/root/%s; mkdir -p $O /home/user/gm/out /home/user/gm/bake /home/user/gm/look' % (TAG, TAG), 'one() { n=$1; f=$2; e=$3; w=$4; H=$O/$n; mkdir -p $H/w; cp -rs /home/user/Encounters $H/w/ 2>/dev/null; t=$(date +%s); cd /home/user/Encounters; env $e SURFOUT=$H N=${N:-128} /root/bpyenv/bin/python masters/up/$f surf > $H/log.txt 2>&1; [ "$w" = 1 ] && env $e NIGHT=1 SURFOUT=$H N=${N:-128} /root/bpyenv/bin/python masters/up/$f surf >> $H/log.txt 2>&1; echo "SURF $n $(( $(date +%s) - t )) s $(grep -h "^ROUND\\|^[A-Za-z]*Error\\|^SURROUND\\|^THE \\|^A " $H/log.txt | cut -c1-120 | tr "\\n" ";")"; rm -rf $O/$n/w; }; export -f one; export O']
    J = []
    for a in A: f, e, k, w = SETS[a]; J.append('%s %s %s %d' % (a, f, e, w))
    sh += ["printf '%s\\n' " + ' '.join("'%s'" % j for j in J) + " | xargs -P 3 -I{} bash -c 'set -- {}; one $1 $2 $3 $4'", 'tar cf /root/%s.out.tar -C $O --exclude=log.txt .; echo SURF_DONE' % TAG]
    open('/tmp/surf.sh', 'w').write('\n'.join(sh) + '\n'); pod('put', '/tmp/surf.sh', '/root/%s.sh' % TAG); pod('run', TAG, 'bash /root/%s.sh' % TAG); say('begun', TAG, len(A), 'places'); seen = 0
    for k in range(240):
        o = pod('wait', TAG, '20', env={**os.environ, 'TAIL': '90'}); L = [x for x in o.split('\n') if x.startswith('SURF')]; [say(x[:260]) for x in L[seen:]]; seen = max(seen, len(L))
        if 'SURF_DONE' in o or '\nEND' in o: break
    H = '/home/user/pbr/' + TAG; os.makedirs(H, exist_ok=True); pod('get', '/root/%s.out.tar' % TAG, H + '/o.tar'); subprocess.run(['tar', 'xf', H + '/o.tar', '-C', H], check=True); os.remove(H + '/o.tar'); say('HOME', H, len(glob.glob(H + '/*/*envx*.webp')), 'surroundings,', len(glob.glob(H + '/*/*.json')), 'notes')
