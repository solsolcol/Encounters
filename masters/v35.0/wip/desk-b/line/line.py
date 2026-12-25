# ch55b7 CUT (MAIN, 25 Dec 2026): python3 -I line.py <tree with / at its end>
import sys, os, json, subprocess, shutil, re
H = os.path.abspath(sys.argv[1]) + '/'; R = '/home/user/Encounters/'; L = os.path.dirname(os.path.abspath(sys.argv[0])) + '/'; PY = '/home/user/mpenv/bin/python'; K = 'ch55b7'
rd = lambda p: open(H + p, encoding='utf-8').read()
def wr(p, s): open(H + p, 'w', encoding='utf-8').write(s)
def rep(p, *ab):
    s = rd(p)
    for a, b in ab: assert s.count(a) == 1, (p, s.count(a), a[:90]); s = s.replace(a, b)
    wr(p, s); print(p)
def run(*a, ok=(0,), **k):
    r = subprocess.run(a, capture_output=True, text=True, **k)
    if r.returncode not in ok: print((r.stdout + r.stderr)[-1500:]); sys.exit(1)
    return r.stdout + r.stderr
tmp = []
def need(p):                              # a file of the project's these tools read and nobody writes: a link while they run
    if os.path.lexists(H + p): return
    os.makedirs(os.path.dirname(H + p), exist_ok=True); os.symlink(R + p, H + p); tmp.append(H + p)
c = json.load(open(L + 'cuts.json', encoding='utf-8'))[K]; NEW = c['says']; OLD = NEW.replace('calling your name', 'pulling your arm and calling your name')
shutil.copyfile(L + 'cuts.json', H + 'masters/v33.0/voices/cuts.json'); shutil.copyfile(L + 'cutlines.py', H + 'masters/v34.0/faces/cutlines.py')
# 1 · the voice
rep('masters/v33.0/voices/chain.py',
 ("#   THE PHONE'S COPY     (phone.json:", "#   A TAKE CUT           (cuts.json; 25 Dec 2026) some words of a line taken out of its own take where the breath is quiet on both sides, before anything else is done to it: whole thirtieths of a second, so that its lips and the\n#                        performer under it are cut by the very same (masters/v34.0/faces/cutlines.py)\n#   THE PHONE'S COPY     (phone.json:"),
 ("WALL = set(json.load(", "CUTS = {k: v for k, v in json.load(open(os.path.join(HERE, 'cuts.json'), encoding='utf-8')).items() if k != 'about'} if os.path.exists(os.path.join(HERE, 'cuts.json')) else {}\nWALL = set(json.load("),
 ("def enc_peak(n, wav, tm, to):", "def cutout(src, out, at, frames, h=0.006):      # `frames` thirtieths of a second out of a take at `at`, its two silences laid over one another for 12 ms\n    import numpy as np, wave\n    sr = int(run('ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', src).stdout.strip()); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-f', 'f32le', '-'], check=True, capture_output=True).stdout, np.float32)\n    a, n, h = round(at * sr), round(frames * sr / 30), round(h * sr); w = 0.5 - 0.5 * np.cos(np.pi * (np.arange(2 * h) + 0.5) / (2 * h)); y = np.concatenate([x[:a - h], x[a - h:a + h] * (1 - w) + x[a + n - h:a + n + h] * w, x[a + n + h:]])\n    f = wave.open(out, 'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes()); f.close(); return n / sr\ndef enc_peak(n, wav, tm, to):"),
 ("% (lid, k)); opts = []; cut = []\n", "% (lid, k)); opts = []; cut = []\n    if lid in CUTS and CUTS[lid]['take'] == k:\n        q = os.path.join(TMP, 'c_%s.wav' % lid); g = cutout(src, q, CUTS[lid]['at'], CUTS[lid]['frames']); src = q; t = dict(t, len=t['len'] - g, e_last=t['e_last'] - g, wps=len(CUTS[lid]['says'].split()) / (t['e_last'] - g - t['e_first'])); cut.append('%.3f s cut out of it at %.3f: \"%s\"' % (g, CUTS[lid]['at'], ' '.join(CUTS[lid]['gone'])))\n"))
for p in ('picks.json', 'trims.json', 'wall.json', 'prompts.json', 'finish.py', 'raw/%s_%s.mp3' % (K, c['take'])): need('masters/v33.0/voices/' + p)
for p in ('masters/v21.0/prep.py', 'masters/v11.1/level.py', 'masters/v9.7/peak.py'): need(p)
print(run('python3', '-I', 'masters/v33.0/voices/chain.py', K, cwd=H).strip()[:600])
# 2 · its words, its length, what is heard
J = rd('masters/v33.0/script/lines.json'); assert J.count(json.dumps(OLD, ensure_ascii=False)) == 1; wr('masters/v33.0/script/lines.json', J.replace(json.dumps(OLD, ensure_ascii=False), json.dumps(NEW, ensure_ascii=False)))
keys = [r['key'] for r in json.loads(J)['lines']]
for k in keys: need('assets/audio/%s.mp3' % k); need('assets/audio-opus/%s.ogg' % k)
# (finish.py's own two steps for this one line: it stops today at a line that was never picked, zv55s1)
dur = lambda f: float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', H + f).strip()); a, b = dur('assets/audio-opus/%s.ogg' % K), dur('assets/audio/%s.mp3' % K); assert abs(a - b) < 0.08; q = json.loads(rd('masters/v33.0/script/lines.json')); r = next(x for x in q['lines'] if x['key'] == K); print('secs', r['secs'], '->', round(a, 2), '(the mp3 %.2f)' % b); r['secs'] = round(a, 2); wr('masters/v33.0/script/lines.json', json.dumps(q, indent=1, ensure_ascii=False) + '\n')
h = json.loads(rd('masters/v33.0/voices/heard.json')); h[K]['heard'] = run('python3', '-c', """import numpy as np, subprocess, sys
from faster_whisper import WhisperModel
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).copy(); s, _ = WhisperModel('small.en', device='cpu', compute_type='int8').transcribe(x, language='en', beam_size=5, vad_filter=False); print(' '.join(g.text.strip() for g in s))""", H + 'assets/audio-opus/%s.ogg' % K).strip().split('\n')[-1]; print('heard, unprompted:', h[K]['heard']); wr('masters/v33.0/voices/heard.json', json.dumps(h, indent=1, ensure_ascii=False)); norm = lambda t: re.sub(r'[^a-z ]', '', t.lower()); assert norm(h[K]['heard']) == norm(NEW), 'the words heard'
rep('masters/v33.0/script/registry.py', ("    rows, unmeasured = [], []\n", "    cuts = os.path.join(HERE, '..', 'voices', 'cuts.json'); CUT = json.load(open(cuts, encoding='utf-8')) if os.path.exists(cuts) else {}\n    rows, unmeasured = [], []\n"),
 ("        text = (PR0.get(r['key']) or {}).get('prompt') or r.get('say') or r['text']\n", "        text = (PR0.get(r['key']) or {}).get('prompt') or r.get('say') or r['text']\n        if r['key'] in CUT: text = text[:text.index('] ') + 2] + CUT[r['key']]['says']      # (a take cut afterwards says what is left of it: the registry records what is heard; its prompt stays whole in voices/prompts.json)\n"))
print(run('python3', '-I', 'masters/v33.0/script/registry.py', '--write', cwd=H).strip()[-200:])
# 3 · its face: the words' moments, the lips and the performer cut with it
rep('masters/v34.0/faces/chapters/e5c5.json', ('\n "heads": {', '\n "cuts": "masters/v33.0/voices/cuts.json",\n "heads": {'))
rep('masters/v34.0/faces/notes/e5c5.txt', ('On "whole": shakes her head.\nOn "pulling": bows her brows.\nOn "name": pleads.', 'On "whole": shakes her head.\nOn "calling": bows her brows.\nOn "name": pleads.'), ('Listening: Zavier, ashamed, clearly, from "pulling"; shuts his eyes on "name"; presses his lips on "blink".', 'Listening: Zavier, ashamed, clearly, from "calling"; shuts his eyes on "name"; presses his lips on "blink".'))
rep('masters/v34.0/faces/chapter.sh', ('done; gzip -dc "$F/data/life-rows.json.gz"', 'done\n# (25 Dec 2026) A LINE CUT OUT OF ITS OWN TAKE (chapters/<key>.json names the page, `cuts`): whatever data/ keeps of it whole is cut with it here. UNCUT=1 leaves it whole: act/make.sh, which makes the performances from the whole takes\n[ -n "$UNCUT" ] || { T=$("$P" -c \'import json, sys; print(json.load(open(sys.argv[1])).get("cuts", ""))\' "$C"); [ -z "$T" ] || "$P" "$F/cutlines.py" "$R/$T" "$W"; }\ngzip -dc "$F/data/life-rows.json.gz"'))
rep('masters/v34.0/faces/act/make.sh', ('MARKS=1 sh "$F/e5c5.sh" "$W/file"', '"$P" -c \'import json, os, shutil, sys      # (a line cut out of its own take is performed whole, and cut last: ../cutlines.py)\nV, W = sys.argv[1:]; os.makedirs(W, exist_ok=True)\nfor k, c in json.load(open(V + "/cuts.json", encoding="utf-8")).items():\n    if k != "about": shutil.copy("%s/raw/%s_%s.mp3" % (V, k, c["take"]), "%s/%s.mp3" % (W, k))\' "$F/../../v33.0/voices" "$W/whole"\nUNCUT=1 WHOLE=$W/whole MARKS=1 sh "$F/e5c5.sh" "$W/file"'))
rep('tools/face/voice/lips.py', ("f = next((q for q in (f'{REPO}/assets/audio-opus/{k}.ogg', f'{REPO}/assets/audio/{k}.mp3') if os.path.exists(q)), None)", "f = next((q for q in (f\"{os.environ.get('WHOLE') or '-'}/{k}.mp3\", f'{REPO}/assets/audio-opus/{k}.ogg', f'{REPO}/assets/audio/{k}.mp3') if os.path.exists(q)), None)      # (WHOLE: takes as they were before a cut, act/make.sh)"))
for r_, _, fs in os.walk(R + 'masters/v34.0/faces'):
    q = r_[len(R):]
    if any(x in q for x in ('/capture', '/cast', '/trial', '/state', '/surface', '__pycache__')): continue
    for f in fs: need(q + '/' + f)
M = L + 'made'; shutil.rmtree(M, ignore_errors=True); need('node_modules')
o = run('sh', 'masters/v34.0/faces/chapter.sh', 'e5c5', M, ok=(0, 1), cwd=H); print('\n'.join(o.strip().split('\n')[-4:])[:900]); shutil.copyfile(M + '/faces-e5c5.json', H + 'assets/faces-e5c5.json.new'); os.replace(H + 'assets/faces-e5c5.json.new', H + 'assets/faces-e5c5.json')
a, b = json.load(open(R + 'assets/faces-e5c5.json')), json.load(open(H + 'assets/faces-e5c5.json')); print('the face file: changed', [k for k in a['lines'] if a['lines'][k] != b['lines'].get(k)], 'and beside the lines', [k for k in a if k != 'lines' and a[k] != b.get(k)])
# whole again, the same as before? (the road act/make.sh takes)
os.makedirs(M + '/whole', exist_ok=True); shutil.copyfile(R + 'masters/v33.0/voices/raw/%s_%s.mp3' % (K, c['take']), M + '/whole/%s.mp3' % K); run('sh', 'masters/v34.0/faces/chapter.sh', 'e5c5', M + '/uncut', ok=(0, 1), cwd=H, env={**os.environ, 'UNCUT': '1', 'WHOLE': M + '/whole'})
import numpy as np; x, y = json.load(open(L + 'base/lips.json')), json.load(open(M + '/uncut/lips.json')); print('uncut: the lips of the other lines the same:', all(x[k] == y[k] for k in x if k != K), '; of this one, the largest difference', round(float(np.abs(np.array(x[K]['w'])[:198] - np.array(y[K]['w'])[:198]).max()), 3)) if len(x[K]['w']) else None
# 4 · the pictures cut on her words
rep('masters/v33.0/parts/c_yfilm.js', ("sees(T.ch55b7 - 0.15, T.ch55b7 + 4.3, 'clo'", "sees(T.ch55b7 - 0.15, T.ch55b7 + 3.37, 'clo'"), ("sees(T.ch55b7 + 4.3, T.lobby, 'toHim'", "sees(T.ch55b7 + 3.37, T.lobby, 'toHim'"))
# 5 · the films' own times for the faces' test, read off a build of this very cut (tools/face/lates/times.mjs on the rented card; they stood as they were before build 214)
shutil.copyfile(L + 'times.json', H + 'tools/face/lates/e5c5.json.new'); os.replace(H + 'tools/face/lates/e5c5.json.new', H + 'tools/face/lates/e5c5.json')
rep('masters/v34.0/faces/README.md', ("- act/ (24 Dec 2026, R196 to R200) :", "- cutlines.py (25 Dec 2026) : a line made shorter by cutting its own take, never said again (masters/v33.0/voices/cuts.json, read by the voice's chain too): the moments of its words, its lips and the performer's stretch cut with it; chapter.sh runs it, data/ keeps the line whole\n- act/ (24 Dec 2026, R196 to R200) :"))
for f in tmp: os.remove(f)
