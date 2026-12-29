#!/usr/bin/env python3
"""ship.py · FROM A BUILD MADE AND CHECKED ON THE RENTED MACHINE TO THE LIVE SITE, WITH NOBODY IN BETWEEN (R225, 24 Dec 2026: "Find even more ways to fully optimize this entire workflow to its maximum potential and speed").
    python3 -I tools/ship.py <the results' address (tools/gpu/all.sh sends res.tar there)> <a fresh Netlify proxy address> [--say "<what this build brings, one line for the records>"] [--gone=a,b]
Waits for the results, stops with the faults named if the motion check did not pass; lays the build over the live one's files (hard links) and proves every file against the machine's own list; tools/netlifydeploy.py does the rest (the motion check's pass, the
merge gate, the sending, every served file compared); then the records (docs/V33.0-E5C5-BUILD.md's log, CLAUDE.md's LIVE NOW line, tools/live.json, tools/gpu/list.txt), the snapshot before the last cleared, committed and pushed. The proxy address is a credential: an argument, never written."""
import json, os, re, subprocess, sys, tarfile, time, urllib.request, glob, shutil, hashlib
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = [a for a in sys.argv[1:] if not a.startswith('--')]; RES, PROXY = A[0], A[1]; opt = lambda k: next((sys.argv[i + 1] if a == '--' + k else a.split('=', 1)[1] for i, a in enumerate(sys.argv) if a == '--' + k or a.startswith('--' + k + '=')), '')
SITE = '4133ded1-c901-49ac-8a93-0cfd34128e06'; HOME = '/home/user'; T0 = time.time(); say = lambda *a: print(f'{time.time() - T0:5.0f}s', *a, flush=True); run = lambda *a, **k: subprocess.run(a, capture_output=True, text=True, **k)
W = os.path.join(os.environ.get('SHIPDIR', '/tmp'), 'ship-' + str(os.getpid())); os.makedirs(W); f = W + '/res.tar'
if opt('say') in A: A.remove(opt('say'))
for i in range(900):
    try:
        urllib.request.urlretrieve(RES, f); break
    except Exception: time.sleep(2)
else: say('NO RESULTS CAME'); sys.exit(1)
say('the results are here', os.path.getsize(f) >> 20, 'MB'); tarfile.open(f).extractall(W, filter='data'); os.remove(f); Q = W + '/res'; bt = open(Q + '/build.txt').read() if os.path.exists(Q + '/build.txt') else ''
if bt and 'BUILD_EXIT 0' not in bt: say('NOT SENT: the build itself was refused on the machine'); print('\n'.join('NEW ' + l.strip()[:220] for l in bt.strip().split('\n')[-9:] if l.strip())); sys.exit(2)
fc = open(Q + '/filmcheck.txt').read()
if 'PASSED:' not in fc.split('\n')[-2] + fc.split('\n')[-3] or not os.path.exists(Q + '/pass.json') or 'NOT PASSED' in fc: w = [l if ' NEW ' in l else 'NEW ' + l.strip() for l in fc.split('\n') if re.search(r' NEW |PASSED|PAGEERROR|NO SUCH TAKE|DID NOT FINISH', l)]; lost = [l for l in w if re.search(r'NEW +words ', l)]; say('NOT SENT: ' + ('a mend looks for words that are not there (tools/filmcheck/words.mjs)' if lost and len(lost) == len(w) - 1 else 'the motion check did not pass')); print('\n'.join(w)); sys.exit(2)
L = open(Q + '/lates.txt').read() if os.path.exists(Q + '/lates.txt') else ''
if L and 'LATES_EXIT 0' not in L: say('NOT SENT: a face goes against its own line (tools/face/lates.mjs)'); print('\n'.join('NEW ' + l for l in L.split('\n') if l and not l.startswith('ok'))); sys.exit(2)      # (every feeling, blink, look and lip of every spoken line, held to the line's own clock)
K = open(Q + '/askscan.txt').read() if os.path.exists(Q + '/askscan.txt') else ''
if K and 'ASKSCAN_EXIT 0' not in K: say('NOT SENT: something is asked for that is not there (tools/askscan.mjs; what is understood goes into its KNOWN list with its reason)'); print('\n'.join('NEW ' + l for l in K.split('\n') if l.startswith('  '))); sys.exit(2)      # (28 sounds of the finale played nothing on the live site for a day with every check green)
REF = open(Q + '/commit.txt').read().strip() if os.path.exists(Q + '/commit.txt') else 'HEAD'; WORDS = opt('say') or re.sub(r'^v[\d.]+: *(build \d+: *)?', '', run('git', '-C', R, 'log', '-1', '--format=%s', REF).stdout.strip())      # (no --say: the commit's own first line)
GONE = opt('gone') or ','.join(x.strip() for l in re.findall(r'(?mi)^gone, meant: *(.+)$', run('git', '-C', R, 'log', '--format=%B', (json.load(open(R + '/tools/live.json')).get('ref') or REF + '~1') + '..' + REF).stdout) for x in re.sub(r'\(.*?\)', '', l).split(',') if x.strip())      # (what a build takes away on purpose is named in a commit since the live build's: a line "Gone, meant: a, b (why)")
sys.dont_write_bytecode = True; sys.path.insert(0, R + '/tools/filmcheck'); import gate; FREE = gate.unstepped(REF)      # (chapters its commit lets through with no motion check: `Unstepped: e3c4 (why)`)
for g in sorted(glob.glob(Q + '/filmcheck-*.txt')):      # (the finale on a phone's frame, and every older chapter this build changes on both: tools/filmcheck/gate.sh)
    k, t = os.path.basename(g)[10:-4], open(g).read()
    if ('PASSED:' in t and 'NOT PASSED' not in t) or k.split('-')[0] in FREE: continue
    w = [l if ' NEW ' in l else 'NEW ' + l.strip() for l in t.split('\n') if re.search(r' NEW |PASSED|PAGEERROR|NO SUCH TAKE|DID NOT FINISH|no table|rror', l)]; say('NOT SENT: the motion check did not pass on ' + k); print('\n'.join(w[:60])); sys.exit(2)
for g in sorted(glob.glob(Q + '/inventory-*.txt')):      # (what a player met in an older chapter is all still there: tools/inventory.mjs with its stage running, for every chapter this build changes: gate.sh)
    k, t = os.path.basename(g)[10:-4], open(g).read()
    if 'INVENTORY_EXIT 0' in t: continue
    say('NOT SENT: something of ' + k + ' is gone (tools/inventory.mjs --run; what is meant goes into docs/inventory/allow.json with his own words)'); print('\n'.join('NEW ' + l.strip()[:220] for l in t.split('\n') if re.search(r'GONE|SHORT|STOP|rror', l))[:4000]); sys.exit(2)
for g in sorted(glob.glob(Q + '/his-*.txt')):      # (every camera of an older chapter is still his: tools/lens/his.mjs, R307)
    k, t = os.path.basename(g)[4:-4], open(g).read()
    if 'HIS_EXIT 0' in t: continue
    say('NOT SENT: a camera of ' + k + ' is not where he put it (tools/lens/his.mjs)'); print('\n'.join('NEW ' + l.strip()[:220] for l in t.split('\n') if re.search(r'NOT HIS|GONE| s long, now|could not', l))[:4000]); sys.exit(2)
N = re.search(r'BUILD = "(\d+)"', run('git', '-C', R, 'show', (open(Q + '/commit.txt').read().strip() if os.path.exists(Q + '/commit.txt') else 'HEAD') + ':build.py').stdout)[1];      # (the number the build itself carries: the tree here may have gone on)
J = json.load(open(R + '/tools/live.json')); live = J.get('snap') or max(glob.glob(HOME + '/e55-s*'), key=os.path.getmtime); snap = next(p for p in (f'{HOME}/e55-s{N}{c}' for c in 'abcdefghij') if not os.path.exists(p))
subprocess.run(['cp', '-al', live, snap], check=True); subprocess.run(['tar', 'xzf', Q + '/over.tgz', '-C', snap, '--unlink-first'], check=True); want = dict(reversed(l.split(None, 1)) for l in open(Q + '/sha1.txt').read().strip().split('\n')); bad = 0
for r, _, fs in os.walk(snap):
    for n in fs:
        p = os.path.join(r, n); k = os.path.relpath(p, snap)
        if k not in want: os.remove(p); continue
        bad += hashlib.sha1(open(p, 'rb').read()).hexdigest() != want.pop(k)
if bad or want: say('NOT SENT: the build laid here is not the one the machine made:', bad, 'differ,', len(want), 'missing', list(want)[:5]); sys.exit(3)
say('laid and proved:', snap); shutil.copy(Q + '/pass.json', R + '/tools/filmcheck/pass.json'); [(os.makedirs(os.path.dirname(d), exist_ok=True), shutil.copy(g, d)) for g in glob.glob(Q + '/passes/**/*.json', recursive=True) for d in [R + '/tools/filmcheck/' + os.path.relpath(g, Q + '/passes')]]; ref = open(Q + '/commit.txt').read().strip() if os.path.exists(Q + '/commit.txt') else ''
d = run(sys.executable, '-I', R + '/tools/netlifydeploy.py', snap, PROXY, SITE, *(['--ref=' + ref] if ref else []), *(['--gone=' + GONE] if GONE else [])); print('\n'.join(l for l in (d.stdout + d.stderr).split('\n') if re.search(r'NOT SENT|STOP|GATE|VERIFY|FAILED|error|DONE|Traceback|Error', l)), flush=True)
if d.returncode: say('DEPLOY FAILED', d.returncode); print(d.stdout[-1500:], d.stderr[-1500:]); sys.exit(4)
J = json.load(open(R + '/tools/live.json')); J['snap'] = snap; J['build'] = N; json.dump(J, open(R + '/tools/live.json', 'w'), indent=1); ch = json.load(open(Q + '/pass.json'))['sha1'][:12]; day = time.strftime('%d %b %Y, %H:%M UTC', time.gmtime())
line = f"build {N}, deploy `{J['deploy']}`, {J['files']} files identical; snapshot {snap}; chapter sha1 {ch}; from {ref or J['ref']}"; p = R + '/docs/V33.0-E5C5-BUILD.md'; s = open(p, encoding='utf-8').read().rstrip('\n'); open(p, 'w', encoding='utf-8').write(s + f"\n- **Build {N}, LIVE {day}** ({line}) · {WORDS}\n")
p = R + '/CLAUDE.md'; s = open(p, encoding='utf-8').read(); s2 = re.sub(r'(?m)^(\s*)LIVE NOW: .*$', lambda m: f"{m[1]}LIVE NOW: {line} ({day}).", s, count=1); open(p, 'w', encoding='utf-8').write(s2); say('records written' + ('' if s2 != s else ' (no LIVE NOW line in CLAUDE.md)'))
for o in sorted(glob.glob(HOME + '/e55-s*'), key=os.path.getmtime)[:-2]:
    if o not in (snap, live): shutil.rmtree(o); say('cleared', o)
shutil.move(Q + '/films', os.path.join(os.environ.get('SHIPDIR', '/tmp'), 'films-' + N)) if os.path.isdir(Q + '/films') and not os.path.exists(os.path.join(os.environ.get('SHIPDIR', '/tmp'), 'films-' + N)) else None; shutil.rmtree(W)
g = run('flock', '/tmp/enc-git.lock', 'env', 'ENC_COAUTHOR=' + os.environ.get('ENC_COAUTHOR', 'Claude Opus 5.6'), 'sh', 'tools/gitsave.sh', f'v34.0: build {N} live: ' + WORDS[:160], 'tools', 'docs', 'CLAUDE.md', cwd=R); say('LIVE:', line); print((g.stdout + g.stderr).strip()[-120:])
