# his.py <tree> : his face while something else uses his mouth (over a tree that has GLASS in it)
import sys, os
R=sys.argv[1].rstrip('/')+'/'
def ed(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs: assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(R+f+'.new','w',encoding='utf-8').write(s); os.replace(R+f+'.new',R+f)
ed('src/faces/mix.mjs',[
 ("frown = 1, shut = 1, twice = 0.17, apart = 0 } = {}) {","frown = 1, shut = 1, twice = 0.17, apart = 0, level = {}, lean = 0 } = {}) {"),
 ("smile, frown, shut, twice, apart }; }","smile, frown, shut, twice, apart, level: Object.entries(level), lean }; }      // (`level`: the rest of the mouth's own movements that THIS model wants for its two corners to stand level: laid on the head itself, last of all, since a face here is even by law; `lean`: how many degrees the head was made leaning, taken back: cast.mjs)"),
 ("head[1] = head[1] * (1 - p[1]) + d(0); head[2] = head[2] * (1 - p[1]) + d(2); } return head; }","head[1] = head[1] * (1 - p[1]) + d(0); head[2] = head[2] * (1 - p[1]) + d(2); } for (const k of q.keep) if (k.h) { const w = window1(t, k.t, k.to, k.a, k.b); for (let i = 0; i < 3; i++) head[i] += k.h[i] * w; } return head; }      // (a `keep` may hold the head too: `h`, [nod, turn, tilt] in degrees)")])
ed('src/faces/cast.mjs',[
 ("if (b || turn) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); headBeat(P, h); }","if (b || turn) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); if (P.self.lean) h[2] -= P.self.lean; headBeat(P, h); }"),
 ("if (F.hd) { const w = hdDrive(F.hd, o), J = F.q.morphTargetInfluences","if (F.hd) { const w = hdDrive(F.hd, o); if (P.self && P.self.level) for (const [n, v] of P.self.level) if (n in F.hd.D) w[F.hd.D[n]] += v; const J = F.q.morphTargetInfluences")])
ed('masters/v33.0/parts/c_zface.js',[
 ("smile: 0, ease: 0.50, lids: 0.05, bed: 0.15,","smile: 0, level: { mouthFrownLeft: 0.21 }, lean: 1.75, ease: 0.50, lids: 0.05, bed: 0.15,"),
 ("(his shut lids are Chad's own pick, R128 to R135: nothing is laid on them)","(his shut lids are Chad's own pick, R128 to R135: nothing is laid on them. `level` and `lean`, for the whole of the finale: his model's own mouth stands 0.85 mm higher at its left corner than his eyes do, with no feeling on it, and his whole head was made leaning 1.75 degrees with it: \"one corner of the mouth up, nearly smiling\", a judge who knew nothing, 25 Dec 2026; Chad, R185: \"he keeps having a smirk and smug for no reason\". Nothing in his head's file is touched, no brow, lid or lash: R200)"),
 ("    const FC55 = FACE.cast(THREE, { keeps: airKeeps,","""    /* WHILE SOMETHING ELSE USES HIS MOUTH (25 Dec 2026, a judge who knew nothing of it, of his face near in the glass: "calm, soft-eyed, one corner of the mouth up, nearly smiling; the mouth opens and nothing else in his face or body answers it; it turns the fright into a portrait"). Bounded by Chad's own words (R184: neutral, calm, small, still reactive;
       R185: no smirk): no fright is shown. His lids stand a millimetre over his rest and stay there, no blink through a word (the line's own, `blank`); the inner brow is a breath up and nothing knits it; the corners are down and level; the jaw does the words and nothing more; and in the
       longest silence of a line he swallows, his lips shut: the one thing in it that is his. (The notes had asked for wide lids all along; his own quiet self let a fifth of it through, and his look a hand's width down into the glass took that.) `HUSH55`: those silences, by the words' own times (masters/v34.0/faces/data/e5c5-rows.json.gz) */
    const GRIP55 = { pre: 0.55, in: 0.7, stay: 0.4, out: 1.1 }, GRS = new WeakMap();
    const gripsOf = (T) => { let L = GRS.get(T); if (!L) GRS.set(T, L = Object.keys(T).filter(n => /^zv55v/.test(n) && Number.isFinite(T[n])).map(n => [n, T[n], T[n] + (SECS[n] || 3)])); return L; };
    const GRIP = { v: { eyeWideLeft: 0.86, eyeWideRight: 0.86, eyeSquintLeft: 0, eyeSquintRight: 0, browInnerUp: 0.18, browInnerUpLeft: 0.18, browInnerUpRight: 0.18, browDownLeft: 0.04, browDownRight: 0.04, browOuterUpLeft: 0, browOuterUpRight: 0, mouthSmileLeft: 0, mouthSmileRight: 0, mouthDimpleLeft: 0, mouthDimpleRight: 0, mouthFrownLeft: 0.2, mouthFrownRight: 0.2 } },
      GULP = { v: { jawOpen: 0, mouthPressLeft: 0.34, mouthPressRight: 0.34, mouthShrugLower: 0.30, jawForward: 0.08 }, h: [1.4, 0, 0] },
      HUSH55 = { zv55v1: [[0.59, 2.12]], zv55v2: [[1.24, 2.18]], zv55v3: [[0.61, 2.68]], zv55v4: [[1.10, 1.82]], zv55v5: [[1.52, 2.64]], zv55v6: [[1.08, 1.86]], zv55v7: [[0.61, 1.88]], zv55v9: [[0.53, 2.04]], zv55v10: [[0.90, 1.98]], zv55v11: [[2.23, 3.38], [6.45, 7.51]], zv55v12: [[1.75, 3.26], [4.30, 5.56]] };
    const gripKeeps = (name, who, T) => who !== 'zavier' ? [] : gripsOf(T).flatMap(([n, t0, t1]) => [{ t: t0 - GRIP55.pre, to: t1 + GRIP55.stay, a: GRIP55.in, b: GRIP55.out, ...GRIP }, ...(HUSH55[n] || []).map(([p, q]) => { const L = q - p, s = t0 + p + 0.3 * L; return { t: s, to: s + 0.28 * L, a: Math.min(0.25, 0.2 * L), b: Math.min(0.4, 0.3 * L), ...GULP }; })]);
    const FC55 = FACE.cast(THREE, { keeps: (name, who, T) => airKeeps(name, who, T).concat(gripKeeps(name, who, T)),""")])
ed('masters/v33.0/parts/c_yfilm.js',[
 ("    function eyesF(who, seq, places, t, o = {}) {","""    /* (25 Dec 2026) WHEN THE STRANGE WORDS HAVE HIM: from half a second before one begins until a while after it ends, eased, 0 to 1. His face and his eyes in the glass keep this one time (c_zface.js GRIP55, gripsOf) */
    function gripOf(T, t) { let w = 0; for (const [, a, b] of gripsOf(T)) if (t > a - GRIP55.pre && t < b + GRIP55.stay + GRIP55.out) w = Math.max(w, smo(c01((t - a + GRIP55.pre) / GRIP55.in)) * (1 - smo(c01((t - b - GRIP55.stay) / GRIP55.out)))); return w; }
    function eyesF(who, seq, places, t, o = {}) {"""),
 ("            let nd = 0; if (k === 'A' || k === 'D') for (const q in T)","            const gw = gripOf(T, t); let nd = 0; if (k === 'A' || k === 'D') for (const q in T)"),
 ("nd = 0.075 * e * (","nd = 0.18 * e * ("),
 ("            eyesF('zavier', LKZ, nd ? Object.assign({}, PT, { glass: () => { const g = PT.glass(); return [g[0], g[1] - nd, g[2]]; } }) : PT, t); if (nd) { const g0 = PT.glass; F1.eyesOn.zavier = () => g0(); }",
  """            /* (25 Dec 2026: under `in`, the name his look has through every one of these words, the nod had moved nothing; and at 0.075 it was half a degree, his neck taking a third of it: 0.18 is the two degrees meant. And while they have him his eyes are level, on his own in the glass; a look a hand's width down into it had taken his lids down with it) */
            if (nd || gw > 0) { const at = (f) => Object.assign({}, PT, { glass: () => f(PT.glass()), in: () => f(PT.in()) }), hz = headAt('zavier'), E = at((g) => [g[0], g[1] + (hz()[1] - g[1]) * gw, g[2]]);
              eyesF('zavier', LKZ, at((g) => [g[0], g[1] - nd, g[2]]), t); F1.eyesOn.zavier = () => headTo(Z, LKZ, E, t + 0.16, 0.001, null, 0, () => { const q = hz(); return { x: q[0], y: q[1], z: q[2] }; }); }
            else eyesF('zavier', LKZ, PT, t);""")])
ed('docs/FACE-STANDARD.md',[
 ("`rest` in `FACE.person` brings them down (Cheryl: 2.9 mm, two thirds of it taken).","`rest` in `FACE.person` brings them down (Cheryl: 2.9 mm, two thirds of it taken). ONE corner higher than the other against the line of the eyes is a smirk nobody asked for: `level` lays what that side lacks on the head itself and `lean` takes back the degrees a head was made leaning (Zavier: his left corner stands 0.85 mm high, his head leaned 1.75 degrees; 25 Dec 2026).")])
print('laid')
