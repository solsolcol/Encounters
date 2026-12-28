#!/usr/bin/env python3
"""newlines.py <chapter> · FACES FOR LINES JUST RECORDED, ONE COMMAND (28 Dec 2026, Chad's R300: fuller talk in every older chapter; HEADS2). Run after a scene's new lines have gone in (tools/talkland.py, whose registry it reads), before the chapter is built:
      /home/user/mpenv/bin/python masters/v34.0/faces/newlines.py e5c3
   For every line of the chapter said by somebody whose face moves (masters/v34.0/faces/chapters/<chapter>.json: `heads`, less what `unseen` names) that has no face yet: its sounds timed off the take itself (tools/face/voice/wordrows.py, a second or two a line, kept in data/<chapter>-rows.json.gz);
   how it is said, moved from notes/<chapter>-new.txt (written beforehand, with the talk) into notes/<chapter>.txt; then chapter.sh, and assets/faces-<chapter>.json put in its place. A take said again: name it after the chapter and its sounds are timed anew. Nobody forgets a line this way: one with no note is said aloud (its lips move all the same,
   its brows are a person's who says something of that length), and chaptertest refuses a chapter whose seen line has no face."""
import gzip, json, os, re, subprocess, sys, tempfile
F = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(F, '../../..')); K = sys.argv[1]; again = sys.argv[2:]
sys.path.insert(0, os.path.join(R, 'tools/face/voice')); from speak import registry
C = json.load(open(f'{F}/chapters/{K}.json', encoding='utf-8')); who = {h['lines'] for h in C['heads'].values()}; un = re.compile(C['unseen']) if C.get('unseen') else None; V = registry()
want = [k for k, r in V.items() if r.get('ch') == K and k[:2] in who and not (un and un.search(k))]
gz = f'{F}/data/{K}-rows.json.gz'; rows = json.load(gzip.open(gz)) if os.path.exists(gz) else {}; new = [k for k in want if k not in rows or k in again]
W = tempfile.mkdtemp(); rf = f'{W}/rows.json'; json.dump({k: v for k, v in rows.items() if k not in new}, open(rf, 'w'))
if new:
    r = subprocess.run([sys.executable, f'{R}/tools/face/voice/wordrows.py', rf] + new, cwd=R, capture_output=True, text=True); print(r.stdout.strip()[-1500:]); assert r.returncode == 0, r.stderr[-800:]
    rows = json.load(open(rf)); gone = [k for k in new if k not in rows]; assert not gone, 'no take in assets for ' + ' '.join(gone)
    with open(gz + '.t', 'wb') as f, gzip.GzipFile(filename='', mode='wb', fileobj=f, mtime=0, compresslevel=9) as g: g.write(json.dumps(rows).encode())
    os.replace(gz + '.t', gz)
# how they are said
nf, wf = f'{F}/notes/{K}.txt', f'{F}/notes/{K}-new.txt'; N = open(nf, encoding='utf-8').read().rstrip('\n'); HEAD = re.compile(r'(?m)^(?=# [a-z]{2}[0-9]\S* \|)'); have = set(re.findall(r'(?m)^# ([a-z]{2}[0-9]\S*) \|', N)); moved = []
if os.path.exists(wf):
    P = HEAD.split(open(wf, encoding='utf-8').read()); keep = [P[0].rstrip('\n')]
    for b in P[1:]:
        k = b.split()[1]
        if k in V and k not in have: N += '\n\n' + b.strip('\n'); have.add(k); moved.append(k)
        elif k not in have: keep.append(b.strip('\n'))
    open(nf + '.t', 'w', encoding='utf-8').write(N + '\n'); os.replace(nf + '.t', nf); open(wf + '.t', 'w', encoding='utf-8').write('\n\n'.join(keep) + '\n'); os.replace(wf + '.t', wf); print(len(moved), 'notes moved in:', ' '.join(moved), '|', len(keep) - 1, 'wait for their takes')
bare = [k for k in want if k not in have]
if bare: print('NO NOTE (the lips move, nothing is felt):', ' '.join(bare))
r = subprocess.run(['sh', f'{F}/chapter.sh', K, W], cwd=R, capture_output=True, text=True, env={**os.environ, 'PY': sys.executable}); print((r.stdout + r.stderr).strip()[-700:]); src = f'{W}/faces-{K}.json'; assert os.path.exists(src), 'chapter.sh made nothing'
to = f'{R}/assets/faces-{K}.json'; open(to + '.t', 'wb').write(open(src, 'rb').read()); os.replace(to + '.t', to); J = json.load(open(to)); L = J.get('lines') or J; print(f'assets/faces-{K}.json: {len(L)} lines, {len(new)} of them new or timed again'); left = [k for k in want if k not in L]; assert not left, 'still without a face: ' + ' '.join(left)
