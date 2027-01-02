#!/usr/bin/env python3
"""gates.py ask [chapter ...] [--commit=<sha>] | gather <ask> <a parcel's folder> · A BUILD THAT CHANGES EVERY CHAPTER, ITS GATES ON TWENTY MACHINES AT ONCE (v35.0, 29 Dec 2026): tools/filmcheck/gate.sh makes, for every older chapter a build changes, the motion check on both frames, the inventory and his cameras, one after another:
two hours for twenty-four chapters on the one machine that makes the build. Here each chapter's is a job of its own on the last pushed commit (every machine makes the same build, to the byte), a commit line `Gates: on the farm` tells the build's own machine to leave them, and `gather` lays their answers into the
parcel (res/), where tools/ship.py and tools/netlifydeploy.py read them as ever: one that is missing or did not pass stops the build."""
import glob, hashlib, json, os, re, shutil, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); ALL = 'ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 e3c1 e3c2 e3c3 e3c4 e3c5 e4c1 e4c2 e4c3 e4c4 e4c5 e5c1 e5c2 e5c3 e5c4'.split()
AT = [a.split('=', 1)[1] for a in sys.argv if a.startswith('--commit=')]; sys.argv = [a for a in sys.argv if not a.startswith('--commit=')]      # (2 Jan 2027: a build's gates run again on that very build, after the tree has gone on)
if AT and not re.fullmatch(r'[0-9a-f]{40}', AT[0]): sys.exit('--commit= wants the whole forty letters: ' + AT[0])
if sys.argv[1] == 'ask':
    odd = [c for c in sys.argv[2:] if c not in ALL]
    if odd: sys.exit('NO SUCH CHAPTER: ' + ' '.join(odd) + ' (only chapters are named here; it is always the last pushed commit)')      # (1 Jan 2027: a commit's number was taken for a chapter, and its gate said that it had passed)
    A = []
    for c in sys.argv[2:] or ALL: A += ['gate ' + c, "bash -c 'ONLY=%s AT=2 PAGES=2 LIMIT=900 ENC_DIST=dist bash tools/filmcheck/gate.sh x $FARM_OUT; echo GATE_EXIT $?'" % c]
    # (R385: the video call of episode 5 chapter 2, the phone's own picture read through all its films: he is in it at every moment)
    if 'e5c2' in (sys.argv[2:] or ALL): A += [x for i, w in enumerate(('call teach', 'B C D')) for x in (f'gate call {i}', f"bash -c 'STEP=0.5 ENC_DIST=dist node tools/place/callcheck.mjs $FARM_OUT/call {w} > $FARM_OUT/call-e5c2_{i}.txt 2>&1; echo CALL_EXIT $? >> $FARM_OUT/call-e5c2_{i}.txt; tail -n 2 $FARM_OUT/call-e5c2_{i}.txt'")]
    sys.exit(subprocess.call([sys.executable, '-I', 'tools/farm/farm.py', 'ask', *A, '--by', 'MAIN', '--mins', '40', '--most', '18', *(['--commit', AT[0]] if AT else [])], cwd=R))
if sys.argv[1] == 'gather':
    n = 0; to = sys.argv[3]
    for d in glob.glob('/tmp/enc-farm/' + sys.argv[2] + '/files/*/'):
        for f in glob.glob(d + '**/*', recursive=True):
            k = os.path.relpath(f, d)
            if os.path.isfile(f) and (k.startswith('passes/') or os.path.basename(k).split('-')[0] in ('filmcheck', 'inventory', 'his', 'call')) and not k.startswith('call/'): os.makedirs(os.path.dirname(os.path.join(to, k)), exist_ok=True); shutil.copy(f, os.path.join(to, k)); n += 1
    bad = [os.path.basename(f) for f in glob.glob(to + '/filmcheck-*.txt') if 'PASSED:' not in open(f).read() or 'NOT PASSED' in open(f).read()] + [os.path.basename(f) for f in glob.glob(to + '/inventory-*.txt') if 'INVENTORY_EXIT 0' not in open(f).read()] + [os.path.basename(f) for f in glob.glob(to + '/his-*.txt') if 'HIS_EXIT 0' not in open(f).read()] + [os.path.basename(f) for f in glob.glob(to + '/call-*.txt') if 'CALL_EXIT 0' not in open(f).read()]
    w = subprocess.run([sys.executable, '-I', 'tools/farm/farm.py', 'words', sys.argv[2]], cwd=R, capture_output=True, text=True).stdout      # (a machine that fell over leaves nothing, and nothing was taken for no fault: 1 Jan 2027)
    for c in ALL:
        if re.search(r'^== gate %s: ' % c, w, re.M): bad += ['%s-%s.txt (never came)' % (k, c) for k in ('filmcheck', 'inventory', 'his') if not os.path.exists('%s/%s-%s.txt' % (to, k, c))]
    # (2 Jan 2027: a pass is for one build and no other: sixteen of build 310's were of the build before its last change, this said "every gate passed", and the deploy was refused an hour later. The parcel's own list of files says which build it is)
    if os.path.exists(to + '/sha1.txt'):
        names = hashlib.sha1('\n'.join(sorted({l.split(None, 1)[1][7:].split('/')[0] for l in open(to + '/sha1.txt').read().strip().split('\n') if l.split(None, 1)[1].startswith('assets/')})).encode()).hexdigest()      # (the folder's own list, as filmcheck.mjs and gate.py make it)
        bad += [os.path.relpath(f, to) + ' (a pass of another build)' for f in glob.glob(to + '/passes/**/*.json', recursive=True) if json.load(open(f)).get('build') != names]
    print(n, 'files laid;', 'every gate passed' if not bad else 'NOT PASSED: ' + ' '.join(sorted(bad)))
