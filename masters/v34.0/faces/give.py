#!/usr/bin/env python3
"""give.py <chapter> <who>=<letters>:<head file>:<Name>[:<the start of its lines' names>] ... · A CHAPTER'S SPEAKERS GIVEN MOVING FACES, ALL THE STEPS BUT THE WIRING (31 Dec 2026, Chad's R170, R307, R377). Each head made by tools/face/farmhead.sh and already in assets/<head file>.glb, its measures in masters/v34.0/faces/data/heads.json (`--head <file> <folder>` lays them there).
   Written: chapters/<chapter>.json, notes/<chapter>.txt (fromtags.py: from how each line was directed), data/<chapter>-rows.json.gz (every sound's own moment: newtakes.sh), data/<chapter>-lipmarks.json, assets/faces-<chapter>.json. The wiring is a few words in the chapter's stage: `faced` (src/faces/plain.mjs).
     python3 -I masters/v34.0/faces/give.py --head encikhf /tmp/enc-farm/<ask>/files/head_encik/encik
     python3 -I masters/v34.0/faces/give.py e2c5 encik=e5:encikhf:Encik"""
import json, os, re, shutil, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); F = R + '/masters/v34.0/faces/'; HF = F + 'data/heads.json'; H = json.load(open(HF)) if os.path.exists(HF) else {}
def put(p, t): open(p + '.new', 'w', encoding='utf-8').write(t); os.replace(p + '.new', p)
A = sys.argv[1:]
if A[0] == '--head':
    f, d = A[1:3]; w = os.path.basename(d.rstrip('/')); shutil.copy(f'{d}/{w}hf.glb', f'{R}/assets/.{f}.glb'); os.replace(f'{R}/assets/.{f}.glb', f'{R}/assets/{f}.glb'); shutil.copy(f'{d}/{w}-lm.npy', f'{F}rig/eyes/{w}-lm.npy'); H[f] = {'marks': f'masters/v34.0/faces/rig/eyes/{w}-lm.npy', 'lips': json.load(open(f'{d}/{w}.lipmarks.json'))}
    put(HF, '{\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v, separators=(',', ':')) for k, v in sorted(H.items())) + '\n}\n'); print(f, 'laid:', os.path.getsize(f'{R}/assets/{f}.glb') // 1024, 'KB'); sys.exit()
ch, P = A[0], [];
for a in A[1:]: w, q = a.split('='); q = q.split(':'); P.append((w, q[0], q[1], q[2], q[3] if len(q) > 3 else q[0]))
C = F + f'chapters/{ch}.json'; J = json.load(open(C)) if os.path.exists(C) else {'about': "whose faces this chapter has (e5c4.json says what each word means), each laid on his own model by the engine (src/faces/plain.mjs)", 'heads': {}}
for w, l, f, n, s in P: J['heads'][w] = {'lines': l, 'glb': f, 'marks': H[f]['marks'], 'mouth': '0.85'}
put(C, json.dumps(J, indent=1, ensure_ascii=False) + '\n')
print(subprocess.run(['python3', F + 'notes/fromtags.py', ch, *[f'{l}={n}' for w, l, f, n, s in P]], capture_output=True, text=True).stdout.strip()[-300:])
# (only the lines of those who have a face: two people may share two letters, the player's own among them)
N = F + f'notes/{ch}.txt'; T = re.split(r'(?m)^(?=# \w+ \|)', open(N, encoding='utf-8').read()); ok = lambda k: any(k.startswith(s) for w, l, f, n, s in P) or any(k.startswith(h['lines']) for w, h in J['heads'].items() if w not in [p[0] for p in P]); T = [q for q in T if not re.match(r'# (\w+) \|', q) or ok(re.match(r'# (\w+) \|', q)[1])]; put(N, ''.join(T)); keys = [m for q in T for m in re.findall(r'^# (\w+) \|', q)]
D = tempfile.mkdtemp(); rows = {}; rf = F + f'data/{ch}-rows.json.gz'
if os.path.exists(rf): import gzip; rows = json.loads(gzip.open(rf).read())
new = [k for k in keys if k not in rows]
for k in new: shutil.copy(f'{R}/assets/audio/{k}.mp3', D)
if new: r = subprocess.run(['sh', F + 'newtakes.sh', ch, D], capture_output=True, text=True, cwd=R); print((r.stdout + r.stderr).strip().split('\n')[-1][:200])
L = {w: H[h['glb']]['lips'] for w, h in J['heads'].items() if h['glb'] in H}; lf = F + f'data/{ch}-lipmarks.json'; old = json.load(open(lf)) if os.path.exists(lf) else {}; old.update(L); put(lf, '{\n' + ',\n'.join(json.dumps(w) + ': ' + json.dumps(v, separators=(',', ':')) for w, v in old.items()) + '\n}\n')
W = tempfile.mkdtemp(); r = subprocess.run(['sh', F + 'chapter.sh', ch, W], capture_output=True, text=True, cwd=R); print('\n'.join(q for q in (r.stdout + r.stderr).split('\n') if 'lines,' in q or 'REFUSED' in q or 'no finished' in q or 'rror' in q)[-500:])
if os.path.exists(f'{W}/faces-{ch}.json'): shutil.copy(f'{W}/faces-{ch}.json', f'{R}/assets/.f.json'); os.replace(f'{R}/assets/.f.json', f'{R}/assets/faces-{ch}.json'); print('assets/faces-%s.json' % ch, os.path.getsize(f'{R}/assets/faces-{ch}.json') // 1024, 'KB')
shutil.rmtree(D); shutil.rmtree(W)
