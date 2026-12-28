import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("   deeds        { film: (T) => [{ t, to, a, b, v: { browDownLeft: 0.2, .. } }, ...] } what his face does on its own at a second (a breath and a lowered brow before each line he says are there already)",
  "   deeds        { film: (T, ACT) => [{ t, to, a, b, v: { browDownLeft: 0.2, .. } }, ...] } what his face does on its own at a second (a breath and a lowered brow before each line he says are there already);\n                ACT.fear(t, secs), ACT.hurt(t, to, k): the one face of fear, and pain held small after it (himself.mjs ACT). A row's own word `wide`: how much further than at rest his lids stand open (1: 1.6 mm)"),
 ("export const SELF = {", """/* HE IS AFRAID ONCE (28 Dec 2026, MAIN, of episode 5 chapter 3's door: "He is never once afraid" is the sentence of the whole chapter. He is calm everywhere else, by Chad's word, R184: this is the moment that earns it, half a second of it).
   `fear`: open terror as twenty-four actors do it, muscle by muscle, set on his own head (masters/v34.0/faces/mind/heads/zavier.json, docs/research/V34.0-FACES-MIND.md: everything together within a tenth of a second; eyes fixed, no blink; both brows up AND drawn together), with a mouth that has lost its breath and does not cry out. `hurt`: what stays in his face after a blow, held: the brows together, the lids drawn, the lips shut on it */
const BOTH = (o) => Object.fromEntries(Object.entries(o).flatMap(([n, v]) => /^(jaw|mouthFunnel|mouthShrug)/.test(n) ? [[n, v]] : [[n + 'Left', v], [n + 'Right', v]]));
export const ACT = {
  fear: (t, secs = 0.6, k = 1, m = {}) => [{ t, to: t + secs, a: 0.11, b: 0.16, wide: 1.1 * k, h: [-3 * k, 0, 0], v: BOTH(Object.fromEntries(Object.entries({ browInnerUp: 0.95, browOuterUp: 0.40, browDown: 0.50, eyeWide: 1, jawOpen: 0.30, mouthStretch: 0.30, mouthLowerDown: 0.18, nostrilWide: 0.70, ...m }).map(([n, v]) => [n, v * k]))) }],
  hurt: (t, to, k = 1, m = {}) => [{ t, to, a: 0.25, b: 0.60, v: BOTH(Object.fromEntries(Object.entries({ browDown: 0.42, browInnerUp: 0.30, eyeSquint: 0.22, mouthPress: 0.22, nostrilWide: 0.30, ...m }).map(([n, v]) => [n, v * k]))) }] };
export const SELF = {"""),
 ("const own = K.deeds && K.deeds[name]; return own ? L.concat(own(T).filter(", "const own = K.deeds && K.deeds[name]; return own ? L.concat(own(T, ACT).filter("),
 ("Math.max(0, Math.min(1, (1056 / Math.max(1, hp) - 9.0) / 1.6))); raised(k); }", "Math.max(0, Math.min(1, (1056 / Math.max(1, hp) - 9.0) / 1.6))); raised(k + wideAt()); }"),
 ("  const tall = () => Math.min(2,", "  /* (a deed's own `wide`: laid here, over what the face can give of itself, whose own end is a clear open eye) */\n  const wideAt = () => { if (!film) return 0; let w = 0; for (const q of keepsOf(film.name, film.T)) if (q.wide && film.t > q.t && film.t < q.to + (q.b || 0.45)) w = Math.max(w, q.wide * smo((film.t - q.t) / (q.a || 0.35)) * (1 - smo((film.t - q.to) / (q.b || 0.45)))); return w; };\n  const tall = () => Math.min(2,"),
])
