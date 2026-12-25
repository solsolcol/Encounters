#!/usr/bin/env python3
# since.py <chapter: e5c5> <line> ... · WHAT THE PROJECT KEEPS OF A LINE'S FACE, MADE AGAIN FOR A LINE WHOSE VOICE WAS CHANGED A LITTLE (25 Dec 2026): data/<chapter>-since.json.gz, laid by chapter.sh over the big files of data/, which stay as they were.
#   A LINE CUT OUT OF ITS OWN TAKE (the voice's page, cuts.json, names it): the moments of its words, its lips and the performers' stretches (who says it, whoever listens) are cut at the same moment by the same whole number of thirtieths of a second.
#       The lips are joined where one mouth is like the other, just before the shut lips of the word that is gone; the performance is eased from one side to the other over two thirds of a second, so that a brow or a head goes and never springs
#   A LINE SAID AGAIN IN ITS OWN READ (a word changed, the rest as it was; the new take stands in the game's files, its words in the registry): the sounds of the new take at their own moments (tools/face/voice/say.py), the lips from them (lips.py) held as act/act3.py
#       holds them, and the performers' stretches carried from the old words to the new ones, the difference between the two voices spread evenly (over a third of a second each way), so that nobody hurries for a word. A line said in ANOTHER read is performed again: act/make.sh
#   A LINE PERFORMED AGAIN (its note changed: what is felt in it, act/act3.py run in a work folder whose ch2, zv2, ck2.json name these lines alone, listen.json none): what that folder's out/ holds of it, with whoever listens as they were. made=<that out/ folder>
#   A blink inside what is gone goes with it; a look away keeps its own length. Nothing here is needed twice: chapter.sh only lays what it wrote
#     /home/user/mpenv/bin/python masters/v34.0/faces/since.py e5c5 ch55b7 ch55c4        (or: since.py e5c5 made=<work>/out ch55k1 ch55k2)        then sh masters/v34.0/faces/chapter.sh e5c5 <folder>
import gzip, json, os, re, subprocess, sys, tempfile, numpy as np; sys.dont_write_bytecode = True
from scipy.ndimage import gaussian_filter1d
F = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(F, '..', '..', '..')); sys.path.insert(0, os.path.join(R, 'tools/face/voice')); K, LINES = sys.argv[1], [q for q in sys.argv[2:] if not q.startswith('made=')]; MADE = next((q[5:] for q in sys.argv[2:] if q.startswith('made=')), None)
CH = json.load(open(f'{F}/chapters/{K}.json', encoding='utf-8')); CUTS = json.load(open(os.path.join(R, CH['cuts']), encoding='utf-8')) if CH.get('cuts') else {}
big = lambda n: json.load(gzip.open(f'{F}/data/{K}-{n}.json.gz')); ROWS, HELD, ACTS = big('rows'), big('rows-held'), big('acts'); OUT = f'{F}/data/{K}-since.json.gz'; O = json.load(gzip.open(OUT)) if os.path.exists(OUT) else {'rows': {}, 'rows-held': {}, 'acts': {}}
EASE = 10                                                    # (thirtieths of a second either side of a cut)
def joined(x, at, n, h):                                     # a list of rows, a thirtieth of a second each; `n` of them out from `at`, the two sides laid over one another for `h` before and after
    x = np.asarray(x, float); j = np.arange(len(x) - n); u = np.clip((j - at + h) / (2 * h), 0, 1); u = (u * u * (3 - 2 * u)).reshape(-1, *([1] * (x.ndim - 1))); return x[:len(x) - n] * (1 - u) + x[n:] * u
def cut(k):
    c = CUTS[k]; at, n, (w0, w1) = c['at'], c['frames'], c['words']; L = n / 30; r, h, P = (json.loads(json.dumps(q[k])) for q in (ROWS, HELD, ACTS)); s = r['say']; gone = [q[0] for q in s['words'][w0:w1]]; assert gone == c['gone'], (k, 'the words that go are not', c['gone'], 'but', gone)
    s['p'] = [q if q['w'] < w0 else {**q, **{a: round(q[a] - L, 3) for a in ('t', 'a', 'b')}, 'w': q['w'] - (w1 - w0)} for q in s['p'] if not w0 <= q['w'] < w1]; s['words'] = s['words'][:w0] + [[q, round(a - L, 3), round(b - L, 3)] for q, a, b in s['words'][w1:]]; t = [q['t'] for q in s['p']]; assert t == sorted(t), (k, 'its sounds are no longer one after another')
    for q in (r, h): q['w'] = np.round(joined(q['w'], round(c['lips'] * 30), n, 1), 4).tolist(); q['gap'] = np.round(joined(q['gap'], round(c['lips'] * 30), n, 1), 3).tolist()
    for q in [P['a']] + list(P['h'].values()):
        i = round((at + q['pre']) * q['rate'])
        for a, d in (('v', 4), ('head', 2), ('body', 3)):
            if q.get(a): q[a] = np.round(joined(q[a], i, n, EASE), d).tolist()
        q['blink'] = [b if b < at else round(b - L, 3) for b in q['blink'] if not at - 0.05 <= b < at + L]; q['look'] = [g if g[0] < at else [round(max(at, g[0] - L), 2)] + g[1:] for g in q.get('look') or []]
    return r, h, P, '%.3f s out of it at %.3f (%s)' % (L, at, ' '.join(c['gone']))
def heldlips(k, r):                                          # act/act3.py's own sums (lips()): half the width, the lower lip half as far down, the jaw opened by how hard this one is said, the corners slow
    w, gap, j = np.array(r['w'], float), np.array(r['gap'], float), {n: i for i, n in enumerate(r['names'])}; note = open(f'{F}/notes/{K}.txt', encoding='utf-8').read(); note = note[note.index('\n# ' + k + ' | '):].split('\n\n')[0]; ff = {q.split(',')[0].strip(' .') for q in re.search(r'\nFeels: (.*)', note)[1].split(';')}; glad = ff & {'polite', 'relieved', 'amused'}
    g = json.load(open(f'{F}/act/effort.json')).get(k, {}).get('gain', 1.0) * {'ch': 1.22}.get(k[:2], 1.10) * (1.1 if 'terrified' in ff else 1); go = 1 + (g - 1) * (1 - np.clip(1 - gap / 3.0, 0, 1)); lo = .5 * (w[:, j['mouthLowerDownLeft']] + w[:, j['mouthLowerDownRight']])
    for s in ('Left', 'Right'): w[:, j['mouthStretch' + s]] *= .7 if glad else .5; w[:, j['mouthLowerDown' + s]] *= .5; w[:, j['mouthUpperUp' + s]] = np.minimum(.8, w[:, j['mouthUpperUp' + s]] * go * 1.4); w[:, j['mouthFrown' + s]] = gaussian_filter1d(w[:, j['mouthFrown' + s]], 7.0, mode='nearest') * .4
    w[:, j['jawOpen']] = np.minimum(.8, (w[:, j['jawOpen']] + .20 * lo) * go); return dict(names=r['names'], rate=r['rate'], w=np.round(w, 4).tolist(), gap=np.round(gap * go, 3).tolist())
def lipsof(k, r):                                            # tools/face/voice/lips.py on this one line, with how far each head's movements part its lips (chapter.sh's own two files)
    with tempfile.TemporaryDirectory() as d:
        M = json.load(open(f'{F}/data/{K}-lipmarks.json'))
        for q, m in M.items(): json.dump({'names': list(m), 'move': [[[0, 0, 0]] * 13 + [[0, a, 0], [0, b, 0]] for a, b in m.values()]}, open(f'{d}/{q}.json', 'w'))
        json.dump({h['lines']: q for q, h in CH['heads'].items()}, open(f'{d}/who.json', 'w')); json.dump({k: r}, open(d + '/in.json', 'w')); subprocess.run([sys.executable, f'{R}/tools/face/voice/lips.py', d + '/in.json', d + '/out.json', k], check=True, capture_output=True, env={**os.environ, 'LIPMARKS': d}); return json.load(open(d + '/out.json'))[k]
def again(k):
    import say; from net import wav, take
    js = "const fs=require('fs'),vm=require('vm'),c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);process.stdout.write(c.window.__VOICE__.LINES.find(r=>r.id===process.argv[2]).text)"; tx = subprocess.run(['node', '-e', js, R + '/src/voicelines.js', k], capture_output=True, check=True, text=True).stdout
    was, x = ROWS[k], wav(take(k)); r = dict(names=was['names'], rate=was['rate'], w=was['w'], gap=was['gap'], say=say.lay(tx, x)); a, b = was['say']['words'], r['say']['words']; assert not r['say']['miss'] and len(a) == len(b) and sum(p[0] != q[0] for p, q in zip(a, b)) <= 2, (k, 'not the same line with a word changed: it is performed again (act/make.sh)', [p[0] for p in a], [q[0] for q in b])
    r = lipsof(k, r); h = heldlips(k, r); P = json.loads(json.dumps(ACTS[k])); X = [q[1] for q in b] + [b[-1][2]]; late = [q[1] - p[1] for p, q in zip(a, b)] + [b[-1][2] - a[-1][2]]; G = np.arange(-4, b[-1][2] + 6, 0.01); S = G - gaussian_filter1d(np.interp(G, X, late), 35, mode='nearest')      # (from a moment of the new voice to the same moment of the old one: how much later each word begins, smoothed)
    assert np.diff(S).min() > 0.005 and np.diff(S).max() < 0.0135, (k, 'the two takes do not go alike: it is performed again (act/make.sh)'); old, new, D = (lambda t: np.interp(t, G, S)), (lambda t: np.interp(t, S, G)), late[-1]
    for q in [P['a']] + list(P['h'].values()):
        n = len(q['v']); m = n + round(D * q['rate']); t = np.clip((old(np.arange(m) / q['rate'] - q['pre']) + q['pre']) * q['rate'], 0, n - 1)
        for c, d in (('v', 4), ('head', 2), ('body', 3)):
            if q.get(c): z = np.asarray(q[c], float); q[c] = np.round(np.stack([np.interp(t, np.arange(n), z[:, i]) for i in range(z.shape[1])], 1), d).tolist()
        q['blink'] = [round(float(new(e)), 3) for e in q['blink']]; q['look'] = [[round(float(new(g[0])), 2)] + g[1:] for g in q.get('look') or []]
    sp = np.diff(S) / 0.01; return r, h, P, 'said again: %s; %.2f s for %.2f; the performers go at %.2f to %.2f of their own pace' % (', '.join(f'"{p[0]}" is now "{q[0]}"' for p, q in zip(a, b) if p[0] != q[0]), b[-1][2] - b[0][1], a[-1][2] - a[0][1], sp.min(), sp.max())
if __name__ == '__main__':
    for k in LINES if MADE else ():
        A, L = (json.load(open(f'{MADE}/{q}.json'))[k] for q in ('acts', 'rows3')); O['rows-held'][k], O['acts'][k] = L, {'a': A['a'], 'h': A['h'] or O['acts'].get(k, ACTS[k])['h']}; print(k + ': performed again')
    for k in () if MADE else LINES:
        r, h, P, say_ = (cut if k in CUTS else again)(k); r['lips'] = 'words'; O['rows'][k], O['rows-held'][k], O['acts'][k] = r, h, P; print(k + ': ' + say_)
    for n in O: O[n] = {k: O[n][k] for k in sorted(O[n])}
    b = gzip.compress(json.dumps(O, separators=(',', ':')).encode(), 9, mtime=0); open(OUT + '.new', 'wb').write(b); os.replace(OUT + '.new', OUT); print('%s: %d lines, %d KB' % (os.path.relpath(OUT, R), len(O['acts']), len(b) // 1024))
