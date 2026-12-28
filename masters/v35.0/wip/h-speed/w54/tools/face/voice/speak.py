# tools/face/voice/speak.py · FROM A RECORDED LINE TO A WHOLE MOVING FACE, one command for every line of the game (R170; docs/V34.0-FACES-PLAN.md section 5, docs/research/V34.0-FACES-DRIVE.md)
#     python3 tools/face/voice/speak.py ch55k3 zv55m1 ...        some lines        python3 tools/face/voice/speak.py @e5c5        every line of a chapter that a person in it says
#         [--notes <file>]  { "ch55k3": { "feel": { "fear": 0.6 } | [[seconds, { ... }], ...], "as": "Claire" }, ... }: what the line feels, on NVIDIA's ten names (net.py EMO); no note, nothing asked
#         [--out <folder>]  where <line>.npz goes (A2F3_HOME/faces): w (frames x 52, 60 a second), names, lip (mm between the lips), say (every sound and word with its time)
#         [--again]         made again though it is there: a line is otherwise made once for each take, feeling and actor, so a stop loses nothing
#         [--words]         a thought, said over a shut mouth: only its words laid on the take, no lips made
#   What it does with a line: its words laid on the take (say.py); the network's whole skin for that voice and feeling (net.py); the lips' own gap kept as the skin becomes shapes, and the
#   script's own p, b and m finished where the network left them open; this person's own measure; then the numbers that refuse it (CHECK below). Nothing here ever runs on a phone.
import os, sys, re, json, hashlib, time, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import net, say
from net import HOME, REPO, Head, take, wav
WOMEN = 'cheryl55 mother auntie auntie2 auntie3 mala panoi grace51 lily53 rose54 meiling54 pim53 laywoman amma yinkeeper4 staffgirl3 wife3 granny cust2a yai devotee3'.split()       # who speaks through "Claire"
LOUD = 'jamesTeen james encik sergeant rangenco tower bunkmate buddy buddyC3 recruit3 recruit4 jun5 jason54'.split()                                                                      # through "James": the loud and the young; every other man through "Mark"
SIZE = {'clerk55': 0.75, 'pho': 0.85, 'encik': 1.15}                                                                                                                                      # how big a mouth this person makes (1: as the actor's)
SYM = {'Claire': 1.0, 'Mark': 10.0, 'James': 10.0}                                                                                                                                        # how hard left and right are held alike in the solve (James's own mouth hangs crooked)
CLOSE = ('P', 'B', 'M'); OPEN = ('AA', 'AE', 'AW', 'AY', 'AO', 'EH', 'EY', 'OW')

def registry():
    js = "const fs=require('fs'),vm=require('vm'),c={window:{}};vm.createContext(c);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);process.stdout.write(JSON.stringify(c.window.__VOICE__.LINES))"
    return {r['id']: r for r in json.loads(subprocess.run(['node', '-e', js, REPO + '/src/voicelines.js'], capture_output=True, check=True).stdout) if r.get('id')}
def actor(who): return 'Claire' if who in WOMEN else 'James' if who in LOUD else 'Mark'

def bump(t, c, flat=0.030, ease=0.075): u = np.clip((np.abs(t - c) - flat) / ease, 0, 1); return 1 - u * u * (3 - 2 * u)
def finish(gap, P, shut=-0.2, lag=0.073):                 # where the script says p, b or m and the skin did not shut: brought to nothing where it came nearest, or at the actors' own moment, 73 ms before the sound's mark
    g, t, n = gap.copy(), np.arange(len(gap)) / 60, 0
    for q in P:
        if q['p'] not in CLOSE: continue
        m = np.where((t > q['t'] - 0.19) & (t < q['t'] + 0.03))[0]
        if not len(m): continue
        i = m[np.argmin(g[m])]
        if g[i] > 0.3: n += 1; c = t[i] if g[i] < 2.2 else q['t'] - lag; b = bump(t, c); g = np.minimum(g, g * (1 - b) + shut * b)
    return g, n

SMALL = set("a an the and but or for of to at as was were are is am be been can could have has had do does you your yours he she it we they them that than from my me us our so if in on not no i'm it's that's there's he's she's you're we're they're i'll i've you'll don't".split())      # (words said in passing: their vowel is hardly a mouth at all)
def check(g, P):                                          # what refuses a line: read off the finished lips
    t = np.arange(len(g)) / 60; W = []
    for q in P:
        m = (t > q['t'] - 0.15) & (t < q['t'] + 0.03)
        if q['p'] in CLOSE and q['t'] > 0.12 and m.any() and g[m].min() >= 1: W.append(f"{q['p'].lower()} of \"{q['word']}\" at {q['t']:.2f} s stays {g[m].min():.1f} mm open")
        m = (t >= q['a'] - 0.02) & (t <= q['b'] + 0.05)
        if q['p'] in OPEN and q['stress'] and q['sure'] > 0.3 and re.sub(r"[^a-z']", '', q['word'].lower()) not in SMALL and m.any() and g[m].max() < 0.8: W.append(f"the {q['p'].lower()} of \"{q['word']}\" at {q['t']:.2f} s is said with a shut mouth")
    if len(g) > 40:
        d = g - g.mean(); F = np.abs(np.fft.rfft(d * np.hanning(len(d)))) ** 2; f = np.fft.rfftfreq(len(d), 1 / 60); s = F[f > 12].sum() / max(F.sum(), 1e-9)
        if s > 0.05: W.append(f'{100 * s:.0f} % of its movement is faster than twelve times a second')
    return W

HEADS = {}
def head(idn): return HEADS.setdefault(idn, Head(idn, sym=SYM[idn]))
def thought(key, r, out):
    f = take(key)
    if not f: return print(f'{key}: no take')
    x = wav(f); L = say.lay(r.get('text') or '', x); n = int(round(len(x) / 16000 * 60)) + 1; H = head('Claire'); np.savez_compressed(f'{out}/{key}.npz', w=np.zeros((n, H.N), np.float32), names=np.array(H.names), lip=np.zeros(n, np.float32), fps=60, actor='', take=hashlib.sha1(open(f, 'rb').read()).hexdigest()[:16], say=json.dumps(L, ensure_ascii=False))
    print(f"{key} ({r.get('who')}) {len(x) / 16000:.2f} s: {len(L['words'])} words laid, a shut mouth" + (f"; not in the lists: {' '.join(L['miss'])}" if L['miss'] else ''), flush=True); return True
def make(key, r, note, out, again=False):
    f = take(key)
    if not f: return print(f'{key}: no take')
    who = r.get('who') or ''; idn = note.get('as') or actor(who); spec = note.get('feel') or {}; H = head(idn); sha = hashlib.sha1(open(f, 'rb').read() + json.dumps([idn, spec], sort_keys=True).encode()).hexdigest()[:16]
    c, o = f'{HOME}cache/{key}-{sha}.npz', f'{out}/{key}.npz'; T0 = time.time(); x = wav(f)
    if again or not os.path.exists(c): Z = net.speak(idn, x, spec, head=H); np.savez_compressed(c + '.part.npz', **Z); os.replace(c + '.part.npz', c)
    Z = np.load(c); L = say.lay(r.get('text') or '', x); g, n = finish(Z['lip'], L['p']); y = np.zeros(len(H.act)); Y = []
    for i in range(len(g)): y = H.solve(Z['b'][i].astype(np.float64), y, float(g[i])); Y.append(y)
    Y = np.array(Y); W = np.zeros((len(Y), H.N)); W[:, H.act] = Y; k = SIZE.get(who, 1.0)
    if k != 1:
        for j, q in enumerate(H.names):
            if q.startswith(('jaw', 'mouth')): W[:, j] = np.clip(W[:, j] * k, 0, 1)
    gap = H.gap(W[:, H.act]); tq = np.arange(len(gap)) / 60      # (24 Dec 2026, "My mum": now and then the actor's shapes cannot shut his lips where the skin did, 2.5 mm left at the m. The gap is what the game's own head shuts its lips by (src/faces/mix.mjs, `meet`): where the finished skin was shut and the shapes are not, the gap says shut)
    for q in L['p']:
        if q['p'] in CLOSE and q['t'] > 0.12:
            m = np.where((tq > q['t'] - 0.15) & (tq < q['t'] + 0.03))[0]
            if len(m) and gap[m].min() >= 1 and g[m].min() < 0.5: b = bump(tq, tq[m[np.argmin(g[m])]]); gap = np.minimum(gap, gap * (1 - b) - 0.2 * b)
    bad = check(gap, L['p']); np.savez_compressed(o, w=W.astype(np.float32), names=np.array(H.names), lip=gap.astype(np.float32), fps=60, actor=idn, take=sha, say=json.dumps(L, ensure_ascii=False))
    shut = sum(q['p'] in CLOSE for q in L['p']); print(f"{key} ({who}, {idn}{', ' + json.dumps(spec) if spec else ''}) {len(x) / 16000:.2f} s in {time.time() - T0:.0f} s: {shut} p b m, {n} finished here; opens {np.percentile(gap, 95):.1f} mm" + (f"; not in the lists: {' '.join(L['miss'])}" if L['miss'] else '') + ''.join('\n    REFUSED: ' + b for b in bad), flush=True)
    return not bad

if __name__ == '__main__':
    A = sys.argv[1:]; opt = lambda n, d=None: (A.pop(A.index(n) + 1), A.remove(n))[0] if n in A else d; notes = opt('--notes'); out = opt('--out', HOME + 'faces'); again = '--again' in A; words = '--words' in A; A = [a for a in A if a not in ('--again', '--words')]
    V = registry(); N = json.load(open(notes)) if notes else {}; K = [k for a in A for k in ([i for i, r in V.items() if r.get('ch') == a[1:] and r.get('who')] if a.startswith('@') else [a])]
    net.fetch(); os.makedirs(HOME + 'cache', exist_ok=True); os.makedirs(out, exist_ok=True); ok = [thought(k, V.get(k, {}), out) if words else make(k, V.get(k, {}), N.get(k, {}), out, again) for k in K]; bad = [k for k, q in zip(K, ok) if q is False]
    print(f'{len(K)} lines, {len(bad)} refused' + (': ' + ' '.join(bad) if bad else '')); sys.exit(1 if bad else 0)
