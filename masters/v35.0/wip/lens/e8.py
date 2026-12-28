def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/films/shots.mjs',[
 ("  let line = null, last = null, notes = [], film = '', folk = [];","""  /* WHERE A LENS STANDS IS FOUND ONCE AND KEPT (28 Dec 2026, measured on a processor slowed four times: a search of its hundred and more places took thirty to sixty thousandths of a second, all of it in the one picture the cut falls on: two or three pictures late, at every second cut). A place is kept as what was chosen (how far round, how far off, which side of whom), never as
     where in the world: it is set out again from where they stand when the cut comes, on whatever page this is, and asked once whether a wall is before it; only if one is does the search begin again. Kept from: the tool that wrote it into the chapter (`filmLife.found`, tools/films/keep.mjs), the roll under the curtain, or the last time this shot was seen */
  const KEPT = new WeakMap(); let SEED = null, telling = false; const seedOf = (kind) => (SEED && SEED.kind === kind ? SEED : null);      // (telling: a tool is reading: what costs a second search is told only then)
  let line = null, last = null, notes = [], film = '', folk = [];"""),
 # one face
 ("const own = turnTo(y, Math.atan2(m[12] - E.x, m[14] - E.z)) / RAD, to = B ?","const Z = seedOf('face'), own = turnTo(y, Math.atan2(m[12] - E.x, m[14] - E.z)) / RAD, to = B ?"),
 ("else for (const q of free) for (const h of up != null || said(C) ? [up || 0] : [0, 0.12, -0.1]) for (const k of sd != null ? [0] : [0, 10, -10, 22, -22, 36, -36, 50, -50, 66, -66]) { const a = sd != null ? sd : Math.max(-78, Math.min(78, a0 + k)), f = far * q; T.push([",
  "else for (const q of Z ? [Z.q] : free) for (const h of up != null || said(C) ? [up || 0] : Z ? [Z.h] : [0, 0.12, -0.1]) for (const k of sd != null || Z ? [0] : [0, 10, -10, 22, -22, 36, -36, 50, -50, 66, -66]) { const a = sd != null ? sd : Z ? Z.a : Math.max(-78, Math.min(78, a0 + k)), f = far * q; T.push(["),
 ("E.z + Math.cos(y + a * RAD) * f, a]); }\n    let best = null; for (const [dev, x, yy, z, a] of T)","E.z + Math.cos(y + a * RAD) * f, a, q, h]); }\n    let best = null; for (const [dev, x, yy, z, a, q, h] of T)"),
 ("if (!best || score < best.score) best = { score, stop, bad, cross, x, y: yy, z, a, d }; if (score < 0.02 || said(C)) break; }","if (!best || score < best.score) best = { score, stop, bad, cross, x, y: yy, z, a, d, q, h }; if (score < 0.02 || said(C)) break; }"),
 ("    return { kind: 'face', C, H, E, name, size, d: best.d,","    return { kind: 'face', seed: { kind: 'face', q: best.q, h: best.h, a: best.a }, C, H, E, name, size, d: best.d,"),
 # over a shoulder
 ("const own = place(C.eye), all = []; for (const s of S) for (const xF of X0 != null ? [X0] : (nr ? [0.3, 0.4] : [0.24, 0.34, 0.44]).map(v => v * s)) for (const up of own || C.up != null ? [pick(C.up) || 0] : [0.02, 0.09, -0.07, 0.16]) for (const b of own ? [0] : C.far != null ? [pick(C.far)] : [0.55, 0.7, 0.9, 1.15, 1.45, 1.8, 2.2]) {",
  "const Z = seedOf('over'), own = place(C.eye), all = []; for (const s of Z ? [Z.s] : S) for (const xF of X0 != null ? [X0] : Z ? [Z.xF] : (nr ? [0.3, 0.4] : [0.24, 0.34, 0.44]).map(v => v * s)) for (const up of own || C.up != null ? [pick(C.up) || 0] : Z ? [Z.up] : [0.02, 0.09, -0.07, 0.16]) for (const b of own ? [0] : C.far != null ? [pick(C.far)] : Z ? [Z.b] : [0.55, 0.7, 0.9, 1.15, 1.45, 1.8, 2.2]) {"),
 ("    return { kind: 'over', C, H, N, E, near:","    return { kind: 'over', seed: { kind: 'over', s: best.s, xF: best.xF, up: best.up, b: best.b }, C, H, N, E, near:"),
 # two or more
 ("list.push({ score, stop, bad, cross, hid, fits: got.fits,","list.push({ score, stop, bad, cross, hid, fi, fits: got.fits,"),
 ("pass(T, [mid]); if (fovs.length > 1) pass(","pass(T, [Z ? Math.min(Z.fi, fovs.length - 1) : mid]); if (!Z && fovs.length > 1) pass("),
 ("const ROUND = Array.from({ length: across ? 24 : 13 }","const Z = seedOf('two'), ROUND = Array.from({ length: across ? 24 : 13 }"),
 ("    best = find(own ? [null] : sd != null ? [sd] : ROUND); if (!own && sd != null","    best = find(own ? [null] : sd != null ? [sd] : Z ? [Z.a] : ROUND); if (telling && !own && sd != null"),
 ("    return { kind: 'two', C, P, E: G,","    return { kind: 'two', seed: { kind: 'two', a: best.a, fi: best.fi }, C, P, E: G,"),
 # a thing
 ("    let best = null; for (const k of own || sd != null ? [0] : [0, 12, -12,","    const Z = seedOf('thing'); let best = null; for (const k of own || sd != null ? [0] : Z ? [Z.k] : [0, 12, -12,"),
 ("    return { kind: 'thing', C, E,","    return { kind: 'thing', seed: { kind: 'thing', k: best.k }, C, E,"),
 # opened: with what is kept, and without it where a wall has come before that
 ("  function open(C, t0, t1, m, t) {\n","""  function open(C, t0, t1, m, t, found) {
    const pg = nar() ? 'p' : 'd', K0 = KEPT.get(C), z = (K0 && K0[pg]) || found || null, l = line, h = last, n = notes.slice(); SEED = z; let X = openOnce(C, t0, t1, m, t); if (z && (!X || X.stop === 2) && !said(C)) { SEED = null; line = l; last = h; notes = n; X = openOnce(C, t0, t1, m, t); } SEED = null;
    if (X && X.seed && !(K0 && K0[pg])) { const s = X.seed, r = {}; for (const k in s) r[k] = typeof s[k] === 'number' ? +s[k].toFixed(3) : s[k]; KEPT.set(C, Object.assign(K0 || {}, { [pg]: r })); } return X;
  }
  function openOnce(C, t0, t1, m, t) {
"""),
 ("return { open, frame, focus, along, keyed, say, begin:","return { open, frame, focus, along, keyed, say, tellAll: (v) => { telling = !!v; }, keptOf: (C) => KEPT.get(C) || null, begin:"),
])
s=open('src/films/shots.mjs',encoding='utf-8').read()
# whether something solid stands before the place taken, for whoever opened it
import re
n=0
for kind in ("kind: 'face', seed:","kind: 'over', seed:","kind: 'two', seed:","kind: 'thing', seed:"):
    assert s.count("return { "+kind)==1,kind; s=s.replace("return { "+kind,"return { stop: best.stop, "+kind); n+=1
open('src/films/shots.mjs','w',encoding='utf-8').write(s); print('kinds',n)
edit('src/films/over.mjs',[
 ("S.shot = SH.open(on[2], on[0], on[1], m, t);","S.shot = SH.open(on[2], on[0], on[1], m, t, foundOf(on[2], narrow));"),
 ("  function begin(name, D) {","  /* what the tools worked out beforehand for this film (`filmLife.found.<film>`: { phone: { <a shot's t>: its place }, desk, keys }) */\n  const foundOf = (C, nr) => { const F = S.found && S.found[nr ? 'phone' : 'desk']; return (F && F[C.t.toFixed(2)]) || null; };\n  function begin(name, D, found) {"),
 ("S.name = name; S.D = D;","S.name = name; S.D = D; S.found = IS(found) ? found : null;"),
 ("SH.keyed(X, O.key, O.keys, force)","SH.keyed(X, O.key, S.found && S.found.keys, force)"),
 ("tryKey: (k) => { force = k; },","tryKey: (k) => { force = k; }, tellAll: SH.tellAll, kept: (L, name) => { const D = declOf(L, name); return D && Array.isArray(D.shots) ? D.shots.map(C => [C.t, SH.keptOf(C)]) : null; },"),
])
s=open('src/films/shots.mjs',encoding='utf-8').read()
a="A film's `keys` [[a shot's t, k, side], ...] is what the storyboard measured (board.mjs keys=1): every face that stood more than a stop darker than the place behind it, and how much light brings it back; it is used where the director has written nothing\n"
assert s.count(a)==1; s=s.replace(a,"`filmLife.found.<film>.keys` [[a shot's t, k, side], ...] is what the storyboard measured (board.mjs keys=1): every face that stood more than a stop darker than the place behind it, and how much light brings it back; it is used where the director has written nothing\n"); open('src/films/shots.mjs','w',encoding='utf-8').write(s)
m=open('src/main.js',encoding='utf-8').read()
for a,b in [("LIFE.begin(cine.name || '', LIFE.declOf(L, cine.name)); }","LIFE.begin(cine.name || '', LIFE.declOf(L, cine.name), L.found && L.found[cine.name]); }"),
 ("LIFE.begin(name, LIFE.declOf(CH.filmLife, name)); lifeFilm = F;","LIFE.begin(name, LIFE.declOf(CH.filmLife, name), CH.filmLife.found && CH.filmLife.found[name]); lifeFilm = F;"),
 ("LIFE.begin(name, D); LIFE.of = CH.filmLife; }","LIFE.begin(name, D, CH.filmLife.found && CH.filmLife.found[name]); LIFE.of = CH.filmLife; }"),
 ("  lifeShots: (name) => LIFE.list(CH.filmLife, name),","  lifeShots: (name) => { LIFE.tellAll(true); return LIFE.list(CH.filmLife, name); },      // (asked by the tools alone: from then on what costs a second search is told too)\n  lifeKept: (name) => LIFE.kept(CH.filmLife, name),")]:
    assert m.count(a)==1,(m.count(a),a[:90]); m=m.replace(a,b)
open('src/main.js','w',encoding='utf-8').write(m)
