# tools/face/facecode.py · WHAT A CHAPTER'S CODE MUST HOLD FOR ITS FACES (R166, R169): facecode.py <the chapter's parts folder, or its one .js> <standard.json>. Read off the source; what plays is the motion check's (tools/filmcheck, kind `face`).
import sys, os, re, json, glob
src = sys.argv[1]; S = json.load(open(sys.argv[2]))['moving']; J = '\n'.join(open(f, encoding='utf-8').read() for f in (sorted(glob.glob(src + '/*.js')) if os.path.isdir(src) else [src])); bare = re.sub(r'/\*.*?\*/', '', J, flags=re.S); bare = re.sub(r'(^|[\s;{}])//[^\n]*', r'\1', bare); num = lambda p: (lambda m: float(m.group(1)) if m else None)(re.search(p, bare)); rows = []
def row(what, ok, got): rows.append(bool(ok)); print('%s %s: %s' % ('  ok ' if ok else ' BAD ', what, got))
# (R170, 24 Dec 2026) a chapter whose faces are the expression engine's (src/faces, handed over as ctx.faces) holds only its own half: how a face is laid on its bodies, where the eyes go. The blink and the voice's lips are the engine's,
# read there, held to the same limits
ENG = 'ctx.faces' in bare; EJ = re.sub(r'/\*.*?\*/', '', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/faces/mix.mjs'), encoding='utf-8').read(), flags=re.S) if ENG else ''
SHARED = ENG and 'FACE.cast(' in bare      # (since the finale moved onto it, a chapter hands its people to the engine's own cast module and holds almost nothing: what it held is read there)
if SHARED: bare += '\n' + '\n'.join(re.sub(r'/\*.*?\*/', '', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../src/faces', f_), encoding='utf-8').read(), flags=re.S) for f_ in ('cast.mjs', 'lids.mjs'))
need = ['eyesGo', 'write', 'drive', 'full', 'lidHook', 'lashHook'] if SHARED else ['eyesGo', 'faceWrite', 'faceDo', 'faceFull', 'facePlace', 'lidHook', 'lashHook', 'mouthHook'] if ENG else ['blinkAt', 'lipsAt', 'eyesGo', 'faceLay', 'faceFull', 'facePlace', 'lidHook', 'lashHook', 'mouthHook']
miss = [n for n in need if not re.search(r'(function %s\(|%s\s*=\s*(\(|function|[a-z]+\s*=>))' % (n, n), bare)]; row('the shared pieces are there', not miss, 'all %d' % len(need) if not miss else 'missing ' + ', '.join(miss))
class G_(list):
    def group(s, k): return s[k - 1]
if ENG: q_ = re.search(r'if \(d < ([\d.]+)\) return step\(d / [\d.]+\); d -= [\d.]+ \+ ([\d.]+) \* k;.*?d / \(([\d.]+) \* w\)', EJ); ENGLID = G_(['', q_.group(1), q_.group(2), q_.group(3)]) if q_ else None
m = re.search(r'lidK = \(d\) => d < 0 \|\| d > ([\d.]+) \? 0 : d < ([\d.]+) \? smo\(d / [\d.]+\) : d < ([\d.]+) \? 1 : 1 - smo\(\(d - [\d.]+\) / ([\d.]+)\)', bare); m = ENGLID if ENG else m; a, b = S['blink_down_s'], S['blink_up_s']; row('a blink goes down in %g to %g s and up in %g to %g, eased' % (*a, *b), m and a[0] <= float(m.group(2)) <= a[1] and b[0] <= float(m.group(4)) <= b[1], 'down %s, up %s' % (m.group(2), m.group(4)) if m else 'not read')
m = re.search(r'floor\(t / ([\d.]+)\).{0,120}?i \* [\d.]+ \+ ([\d.]+) \+ hash1\([^)]*\) \* ([\d.]+)', bare); w = float(m.group(1)) + float(m.group(3)) if m else None; w = (2 * max([float(v) for v in re.findall(r'FACE\.person\(\{[^}]*?blink: ([\d.]+)', bare)] or [99]) - 0.9 + float((re.search(r'BLINKBY = ([\d.]+)', EJ) or [0, 99])[1])) if ENG else w; row('nobody goes longer than %g s without one' % S['blink_longest_wait_s'], w is not None and w <= S['blink_longest_wait_s'], '%.1f s at the most' % w if w else 'not read')
m = re.search(r'EYEW = ([\d.]+), EYEV = ([\d.]+), EYESTIR = ([\d.]+), EYEREST = ([\d.]+), EYECREEP = ([\d.]+), EYEWAIT = ([\d.]+)', bare); g = [float(q) for q in m.groups()] if m else None      # (a turn of 1 is 18 degrees)
row('the eyes go on a spring that never swings past, %d degrees a second at the most' % S['gaze_deg_a_second_most'], g and g[1] * 18 <= S['gaze_deg_a_second_most'] + 0.01 and '2 * EYEW * G.vx' in bare, 'spring %g, %.0f degrees a second' % (g[0], g[1] * 18) if g else 'not read')
row('they go only for a real change of look, over %g degrees for %g s, and not again within %g s' % (S['gaze_goes_past_deg'], S['gaze_waits_s'], S['gaze_not_again_within_s']), g and g[2] * 18 >= S['gaze_goes_past_deg'] - 0.01 and g[5] >= S['gaze_waits_s'] and g[3] >= S['gaze_not_again_within_s'], 'past %.1f degrees for %g s, not within %g s' % (g[2] * 18, g[5], g[3]) if g else 'not read')
m = re.search(r'm = ([\d.]+) \* d\b', bare); cr = float(m.group(1)) * 18 if m else None; row('else they rest and creep after it, over %g s, %g degrees a second at the most' % (S['gaze_creep_s'], S['gaze_creep_deg_a_second_most']), g and cr and g[4] >= S['gaze_creep_s'] and cr <= S['gaze_creep_deg_a_second_most'], '%g s, %.1f degrees a second' % (g[4], cr) if g and cr else 'not read')
one = [q for q in re.findall(r'v\[FM\.lookX\]\s*=([^;]{0,60})', bare)]; one = re.findall(r'(?<!function )eyesGo\(', bare) if ENG else one; row('one place lays them', len(one) == 1, '%d' % len(one)); row('no random darts', 'dartAt' not in bare and not re.search(r'look[XY][^;\n]{0,80}(hash1|Math\.random)', bare), 'none' if 'dartAt' not in bare else 'dartAt is here')
m = re.search(r'a = ([\d.]+) \* \(v\[8\] \|\| 0\)', bare); row('the point of light goes half as far as the iris', m and abs(float(m.group(1)) - S['glint_share_of_the_look']) < 0.01, m.group(1) if m else 'not read')
v = num(r'FACEFAR = ([\d.]+)'); row('the full face is drawn within %g m of the lens' % S['full_face_within_m'], v and v >= S['full_face_within_m'], '%s m' % v)
row('a lash takes no light from behind (it stood blue)', '0.0 * uFlRC * fFl' in bare, 'yes' if '0.0 * uFlRC * fFl' in bare else 'no'); n = bare.count('vec2(0.002, 0.004), vec2(0.998, 0.996)'); row("the lids' sheet is read half a point inside its edges (it drew a dotted line)", n >= 2, '%d places' % n)
i = J.find('LIP55'); a = J.find('{', i) if i >= 0 else -1
if a >= 0:
    t = re.findall(r"""['"]?([A-Za-z0-9_]+)['"]?\s*:\s*['"]([0-9a-f]+)['"]""", J[a:J.find('}', a)]); fast = 0; who = ''
    for k, q in t:
        S_ = [[int(q[j + c], 16) / 15 for c in range(4)] for j in range(0, len(q) - 3, 4)]; P = [[0] * 4] + S_ + [[0] * 4]
        for c, g in ((0, 0.80), (1, 0.75), (2, 0.85), (3, 0.95)):
            sm = [(P[j - 1][c] + 4 * P[j][c] + P[j + 1][c]) / 6 for j in range(1, len(P) - 1)]; sp = max([abs(y - x) * 25 * g for x, y in zip(sm, sm[1:])] or [0])
            if sp > fast: fast, who = sp, k
    row('no lip shape is laid on faster than %g of itself a second (%d lines)' % (S['lips_most_a_second'], len(t)), len(t) and fast <= S['lips_most_a_second'], '%.1f at the most, %s' % (fast, who))
print('%d of %d held: %s' % (sum(rows), len(rows), 'THE CODE PASSES' if all(rows) else 'REFUSED')); sys.exit(0 if all(rows) else 1)
