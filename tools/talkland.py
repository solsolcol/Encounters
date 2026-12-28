#!/usr/bin/env python3
"""tools/talkland.py <vNN.0> <folder of finished lines> <scene> [<scene> ...] [--dry] · THE NEW TALK OF A CHAPTER, LAID INTO THE GAME SCENE BY SCENE (R300, 28 Dec 2026).
A scene's new lines (masters/<v>/script/talk2.json) go in only with the build that says them: a sound nobody asks for would fall into the pack every player downloads. For the scenes named: each new line's row into masters/<v>/script/lines.json, right after the line it follows in the talk, with its words, its prompt and its MEASURED length;
its two files from <folder>/audio/<key>.mp3 and <folder>/audio-opus/<key>.ogg into assets/; his own lines into voices/ADULT_TAKES.txt; then the chapter's own registry.py --write and install.py. The code that says them (parts/) is written by hand, and the assembler run after.
<folder>/lines2.json: [{ key, secs, ... }] or { key: { secs, ... } }. A line that is in the game already with other words (the talk was mended after it went live) is laid over itself.
It refuses a line without both files or without a length, and a scene it does not know."""
import json, os, re, shutil, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = [a for a in sys.argv[1:] if a != '--dry']; DRY = '--dry' in sys.argv; v, src, want = A[0], A[1], A[2:]; M = os.path.join(R, 'masters', v)
T = json.load(open(os.path.join(M, 'script', 'talk2.json'), encoding='utf-8')); P = json.load(open(os.path.join(M, 'voices', {'v29.0': 'prompts3.json'}.get(os.path.basename(M), 'prompts2.json')), encoding='utf-8')); L2 = json.load(open(os.path.join(src, 'lines2.json'), encoding='utf-8')); L2 = {r['key']: r for r in L2} if isinstance(L2, list) else L2
lp = os.path.join(M, 'script', 'lines.json'); D = json.load(open(lp, encoding='utf-8')); S0 = open(lp, encoding='utf-8').read(); how = next((lambda d, i=i, e=e: json.dumps(d, ensure_ascii=False, indent=i) + e) for i in (2, 1, 4, None) for e in ('', '\n') if json.dumps(D, ensure_ascii=False, indent=i) + e == S0); rows = D['lines']; have = {r['key'] for r in rows}; known = {s['scene'] for s in T}; assert want and set(want) <= known, 'scenes: ' + ' '.join(sorted(known))
new = []
for s in T:
    if s['scene'] not in want: continue
    prev = None
    for l in s['lines']:
        k = l.get('key')
        if not k: continue
        if not l['today'] and k not in have:
            q = L2.get(k); assert q and isinstance(q.get('secs'), (int, float)), k + ': no measured length in ' + src; f = [os.path.join(src, 'audio', k + '.mp3'), os.path.join(src, 'audio-opus', k + '.ogg')]; assert all(os.path.getsize(x) > 1000 for x in f), k + ': a file missing'
            row = dict(key=k, who=l['who'], at=s['scene'], where=l['where'], text=l['text'], secs=round(q['secs'], 2)); i = next((j for j, r in enumerate(rows) if r['key'] == prev), None)
            if i is None: i = next((j for j, r in enumerate(rows) if r.get('at') == s['scene']), len(rows)) - 1
            rows.insert(i + 1, row); have.add(k); new.append((k, f))
        elif not l['today'] and (r := next(r for r in rows if r['key'] == k))['text'] != l['text']:      # (its words were written again after it went live: said again, and laid over itself)
            q = L2.get(k); assert q and isinstance(q.get('secs'), (int, float)), k + ': no measured length in ' + src; f = [os.path.join(src, 'audio', k + '.mp3'), os.path.join(src, 'audio-opus', k + '.ogg')]; assert all(os.path.getsize(x) > 1000 for x in f), k + ': a file missing'
            r.update(text=l['text'], where=l['where'], secs=round(q['secs'], 2)); new.append((k, f))
        prev = k
print(len(new), 'new lines for', ' '.join(want), ':', ' '.join(k for k, _ in new))
if DRY or not new: sys.exit(0)
for k, f in new: shutil.copyfile(f[0], os.path.join(R, 'assets/audio', k + '.mp3')); shutil.copyfile(f[1], os.path.join(R, 'assets/audio-opus', k + '.ogg'))
open(lp, 'w', encoding='utf-8').write(how(D))
ap = os.path.join(M, 'voices', 'ADULT_TAKES.txt')
if os.path.exists(ap): t = open(ap, encoding='utf-8').read().rstrip('\n'); add = [k for k, _ in new if k.startswith('zv') and k not in t.split()]; open(ap, 'w', encoding='utf-8').write(t + ''.join('\n' + k for k in add) + '\n')
for c in (['script', 'registry.py', '--write'], ['voices', 'install.py']):
    p = os.path.join(M, c[0], c[1]); r = subprocess.run([sys.executable, '-I', p] + c[2:], capture_output=True, text=True, cwd=R); print(c[1], r.returncode, (r.stdout + r.stderr).strip()[-300:]); assert r.returncode == 0
