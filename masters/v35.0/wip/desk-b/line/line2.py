# ch55c4 SAID AGAIN, one word changed (MAIN, 25 Dec 2026): python3 -I line2.py <tree with / at its end>
import sys, os, json, subprocess, shutil, re
H = os.path.abspath(sys.argv[1]) + '/'; R = '/home/user/Encounters/'; L = os.path.dirname(os.path.abspath(sys.argv[0])) + '/'; PY = '/home/user/mpenv/bin/python'; K = 'ch55c4'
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
def need(p):
    if os.path.lexists(H + p): return
    os.makedirs(os.path.dirname(H + p), exist_ok=True); os.symlink(R + p, H + p); tmp.append(H + p)
OLD = "Can we just sit down here for a while? I don't want to go back up to any room until it's bright."; NEW = OLD.replace('just sit down', 'just stay down'); V = 'masters/v33.0/voices/'
# 1 · the takes, the pick, the voice
os.makedirs(H + V + 'raw', exist_ok=True)
for k in 'fgh': shutil.copyfile(L + 'raw/%s_%s.mp3' % (K, k), H + V + 'raw/%s_%s.mp3' % (K, k))
M = json.load(open(L + 'pick4.json')); import statistics
def dump(p, J, n=1): wr(p, json.dumps(J, indent=n, ensure_ascii=False) + ('\n' if rd(p).endswith('\n') else ''))
for p in ('picks.json', 'prompts.json', 'sessions-v2.json', 'heard.json'): assert json.dumps(json.loads(rd(V + p)), indent=1, ensure_ascii=False) == rd(V + p).rstrip('\n'), p + ' is not in its own shape'
J = json.loads(rd(V + 'picks.json')); J[K] = {'who': 'ch', 'text': '[tired] ' + NEW, 'pick': 'f', 'why': 'the tighter read', 'med': round(statistics.median(m['e_last'] - m['e_first'] for m in M.values()), 2), 'takes': M, 'pali': False}; dump(V + 'picks.json', J)
J = json.loads(rd(V + 'prompts.json')); assert J[K]['say'] == OLD; J[K]['prompt'], J[K]['say'] = '[tired] ' + NEW, NEW; dump(V + 'prompts.json', J)
J = json.loads(rd(V + 'sessions-v2.json')); Q = J['sessions'][K]; assert len(Q) == 5; Q += ['zvRYUs1uN8OQBzTrMDou', '2dXoHmbWmMJGPI7ioYlZ', 'YE52uMJy00o7eQJWDyLD']; dump(V + 'sessions-v2.json', J)
rep(V + 'cuts.json', ('masters/v34.0/faces/cutlines.py cuts the words\' moments, the lips (at `lips`) and the performances by the same', 'masters/v34.0/faces/since.py cuts the words\' moments, the lips (at `lips`) and the performances by the same'))
rep(V + 'chain.py', ('(masters/v34.0/faces/cutlines.py)', '(masters/v34.0/faces/since.py)'))
for p in ('trims.json', 'wall.json'): need(V + p)
for p in ('masters/v21.0/prep.py', 'masters/v11.1/level.py', 'masters/v9.7/peak.py'): need(p)
print(run('python3', '-I', V + 'chain.py', K, cwd=H).strip()[:600])
# 2 · its words, its length, what is heard
dur = lambda f: float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', H + f).strip()); a, b = dur('assets/audio-opus/%s.ogg' % K), dur('assets/audio/%s.mp3' % K); assert abs(a - b) < 0.08
q = json.loads(rd('masters/v33.0/script/lines.json')); r = next(x for x in q['lines'] if x['key'] == K); assert r['text'] == OLD; print('secs', r['secs'], '->', round(a, 2)); LONG = round(a, 2) - r['secs']; r['text'], r['secs'] = NEW, round(a, 2); wr('masters/v33.0/script/lines.json', json.dumps(q, indent=1, ensure_ascii=False) + '\n')
J = json.loads(rd(V + 'heard.json')); J[K] = {'take': 'f', 'heard': M['f']['heard']}; dump(V + 'heard.json', J); norm = lambda t: re.sub(r'[^a-z ]', '', t.lower()); assert norm(M['f']['heard']) == norm(NEW)
for x in q['lines']: need('assets/audio/%s.mp3' % x['key']); need('assets/audio-opus/%s.ogg' % x['key'])
print(run('python3', '-I', 'masters/v33.0/script/registry.py', '--write', cwd=H).strip()[-60:])
# 3 · its face: one way for every line changed a little (the cut line's own step gives way to it)
rep('masters/v34.0/faces/notes/e5c5.txt', ('On "sit": pleads, a little.\nOn "while": lifts her brows.', 'On "stay": pleads, a little.\nOn "while": lifts her brows.'))
s = rd('masters/v34.0/faces/chapter.sh'); i = s.index('# (25 Dec 2026) A LINE CUT OUT OF ITS OWN TAKE'); j = s.index('gzip -dc "$F/data/life-rows.json.gz"'); wr('masters/v34.0/faces/chapter.sh', s[:i] + '''# (25 Dec 2026) LINES CHANGED A LITTLE SINCE THE BIG FILES WERE KEPT (a take cut, a word said again): data/<key>-since.json.gz, made by since.py, laid over them line by line
if has since; then gzip -dc "$F/data/$K-since.json.gz" > "$W/since.json"; "$P" -c 'import json, os, sys
W = sys.argv[1]; S = json.load(open(W + "/since.json"))
for n, L in S.items():
    f = W + "/" + n + ".json"
    if os.path.exists(f): J = json.load(open(f)); J.update(L); json.dump(J, open(f, "w"))
print("changed since:", " ".join(S["rows"]))' "$W"; fi
''' + s[j:]); print('masters/v34.0/faces/chapter.sh')
wr('masters/v34.0/faces/act/make.sh', subprocess.run(['git', '-C', R, 'show', 'aacd10c8:masters/v34.0/faces/act/make.sh'], capture_output=True, text=True, check=True).stdout)      # (as it was: nothing has to be known of a cut there any more)
rep('tools/face/voice/lips.py', ("(f\"{os.environ.get('WHOLE') or '-'}/{k}.mp3\", f'{REPO}/assets/audio-opus/{k}.ogg', f'{REPO}/assets/audio/{k}.mp3') if os.path.exists(q)), None)      # (WHOLE: takes as they were before a cut, act/make.sh)", "(f'{REPO}/assets/audio-opus/{k}.ogg', f'{REPO}/assets/audio/{k}.mp3') if os.path.exists(q)), None)"))
os.remove(H + 'masters/v34.0/faces/cutlines.py'); shutil.copyfile(L + 'since.py', H + 'masters/v34.0/faces/since.py')
rep('masters/v34.0/faces/README.md', ("- cutlines.py (25 Dec 2026) : a line made shorter by cutting its own take, never said again (masters/v33.0/voices/cuts.json, read by the voice's chain too): the moments of its words, its lips and the performer's stretch cut with it; chapter.sh runs it, data/ keeps the line whole\n",
 "- since.py (25 Dec 2026) : a line changed a little after data/'s big files were kept: cut out of its own take (masters/v33.0/voices/cuts.json, read by the voice's chain too) or said again with a word changed. The moments of its words, its lips and the performers' stretches go with it, into data/e5c5-since.json.gz, which chapter.sh lays over the big files\n"))
s = json.load(open(H + V + 'cuts.json')) if False else None
for r_, _, fs in os.walk(R + 'masters/v34.0/faces'):
    q_ = r_[len(R):]
    if any(x in q_ for x in ('/capture', '/cast', '/trial', '/state', '/surface', '__pycache__')): continue
    for f in fs:
        if f != 'cutlines.py': need(q_ + '/' + f)
need('node_modules'); os.environ['PYTHONDONTWRITEBYTECODE'] = '1'; print(run(PY, '-B', 'masters/v34.0/faces/since.py', 'e5c5', 'ch55b7', K, cwd=H).strip())
W = L + 'made2'; shutil.rmtree(W, ignore_errors=True); o = run('sh', 'masters/v34.0/faces/chapter.sh', 'e5c5', W, ok=(0, 1), cwd=H); print('\n'.join(o.strip().split('\n')[-3:])[:700]); shutil.copyfile(W + '/faces-e5c5.json', H + 'assets/faces-e5c5.json.new'); os.replace(H + 'assets/faces-e5c5.json.new', H + 'assets/faces-e5c5.json')
x, y = json.loads(subprocess.run(['git', '-C', R, 'show', 'HEAD:assets/faces-e5c5.json'], capture_output=True, text=True).stdout), json.load(open(H + 'assets/faces-e5c5.json')); print('the face file: changed', [k for k in x['lines'] if x['lines'][k] != y['lines'].get(k)], 'and beside the lines', [k for k in x if k != 'lines' and x[k] != y.get(k)])
S = json.load(__import__('gzip').open(H + 'masters/v34.0/faces/data/e5c5-since.json.gz'))['rows'][K]['say']['words']; O = json.load(__import__('gzip').open(R + 'masters/v34.0/faces/data/e5c5-rows.json.gz'))[K]['say']['words']; print('old', O); print('new', S)
# 4 · the pictures and looks written on her words
g = lambda Z, i, j: (Z[i][2], Z[j][1]); (a0, a1), (b0, b1) = g(O, 8, 9), g(S, 8, 9); t3 = b0 + (3.0 - a0) / (a1 - a0) * (b1 - b0); t16 = S[4][1] + (1.6 - O[4][1]) / (O[4][2] - O[4][1]) * (S[4][2] - S[4][1]); print('the cut to her, 3.0 -> %.2f; his look, 1.6 -> %.2f' % (t3, t16)); t3, t16 = '%.1f' % t3, '%.1f' % t16
if t3 != '3.0': rep('masters/v33.0/parts/c_yfilm.js', ("creeps(T.lobby, T.ch55c4 + 3.0, 'lobC'", "creeps(T.lobby, T.ch55c4 + %s, 'lobC'" % t3), ("sees(T.ch55c4 + 3.0, T.zv55c5 - 0.15, 'her'", "sees(T.ch55c4 + %s, T.zv55c5 - 0.15, 'her'" % t3))
if t16 != '1.6': rep('masters/v33.0/parts/c_yfilm.js', ("[T.ch55c4 + 1.6, 'zv']", "[T.ch55c4 + %s, 'zv']" % t16))
# 5 · ending C's clock after it stays where it was: he answers so much sooner as she speaks longer (0.22 s of the 0.45 after her line), or every cut of the talk after it would land elsewhere than where it was judged (landCuts draws each landing from its own second)
rep('masters/v33.0/parts/y_endings.js', ("['ch55c4', 0.45], ['zv55c5', 0.8]", "['ch55c4', %s], ['zv55c5', 0.8]" % ('%.2f' % (0.45 - LONG)).rstrip('0'))); print('he answers %.2f s after her voice ends, 0.59 before' % (0.45 - LONG + round(a, 2) - M['f']['e_last']))
for f in tmp: os.remove(f)
