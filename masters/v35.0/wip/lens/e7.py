def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
p='src/films/shots.mjs'; s=open(p,encoding='utf-8').read()
i=s.index("  function between(E, x, y, z, ok) {"); j=s.index("    for (const { h, p } of folk) { if (ok.includes(h)) continue; const k = c01(((p.x - E.x)")
s=s[:i]+"""  /* (the solids round these eyes, looked out once for all the places a cut tries: what holds the eyes themselves hides nothing. A plain box is asked by its sides, whether the way goes through it, in a few sums; one with a shape of its own is walked through, a hand's breadth at a time) */
  let near = [], nearOf = null; const nearTo = (E) => { if (nearOf && nearOf[0] === E.x && nearOf[1] === E.y && nearOf[2] === E.z) return near; near = []; nearOf = [E.x, E.y, E.z]; for (const b of K.boxes ? K.boxes() : []) { const dx = Math.max(b.min.x - E.x, 0, E.x - b.max.x), dz = Math.max(b.min.z - E.z, 0, E.z - b.max.z); if (dx * dx + dz * dz > 200 || b.containsPoint(E)) continue; near.push([b, Object.prototype.hasOwnProperty.call(b, 'containsPoint')]); } return near; };
  function between(E, x, y, z, ok) {
    const L = Math.hypot(x - E.x, y - E.y, z - E.z), vx = x - E.x, vy = y - E.y, vz = z - E.z, k0 = 0.22 / L; for (const [b, own] of L > 0.22 ? nearTo(E) : []) {
      if (own) { const n = Math.max(2, Math.ceil(L / 0.08)); for (let i = 0; i <= n; i++) { const k = i / n; if (k >= k0 && b.containsPoint(V.set(E.x + vx * k, E.y + vy * k, E.z + vz * k))) return 2; } continue; }
      let lo = k0, hi = 1; for (const [e, v, a, c] of [[E.x, vx, b.min.x, b.max.x], [E.y, vy, b.min.y, b.max.y], [E.z, vz, b.min.z, b.max.z]]) { if (Math.abs(v) < 1e-9) { if (e < a || e > c) { hi = -1; break; } continue; } const p = (a - e) / v, q = (c - e) / v; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); if (lo > hi) break; } if (lo <= hi) return 2; }
"""+s[j:]
open(p,'w',encoding='utf-8').write(s)
edit(p,[
 ("export function shotsOf(THREE, K) {      // K: { camera, HD (heads.mjs), heads(): everybody's, group(name): the stage's own, solid(v, from) }","export function shotsOf(THREE, K) {      // K: { camera, HD (heads.mjs), heads(): everybody's, group(name): the stage's own, solid(v, from), boxes(): the solids themselves }"),
 # groups: the nearest place that holds them, by halving; all bearings through the middle lens, the other lenses only from the best of them
 ("if (d0 != null && fv != null) got = from(a, d0, fv); else if (d0 != null) { for (let f = 12; f < 84; f *= 1.06) { got = from(a, d0, f) || got; if (got && got.fits) break; } } else for (let d = Math.max(0.8, far * 0.45 + 0.5); d < 12; d *= 1.07) { const q = from(a, d, fv); if (q) got = q; if (q && q.fits) break; } if (!got) continue;",
  "if (d0 != null && fv != null) got = from(a, d0, fv); else { let lo = d0 != null ? 12 : Math.max(0.8, far * 0.45 + 0.5), hi = d0 != null ? 84 : 12; const at = (v) => (d0 != null ? from(a, d0, v) : from(a, v, fv)); got = at(hi); if (got && got.fits) for (let i = 0; i < 7; i++) { const v = Math.sqrt(lo * hi), q = at(v); if (q && q.fits) { hi = v; got = q; } else lo = v; } } if (!got) continue;"),
 ("const find = (T) => { let best = null; for (const a of T) for (let fi = 0; fi < fovs.length; fi++) { let got = null;","const find = (T) => { const pass = (T, F) => { for (const a of T) for (const fi of F) { let got = null;"),
 ("+ (got.fits ? 0 : 0.8); if (!best || score < best.score) best = { score, stop, bad, cross, hid, fits: got.fits, seen: seen / P.length, Q, a, d: got.d, least, mean: sum / F.length }; } return best; };",
  "+ (got.fits ? 0 : 0.8); list.push({ score, stop, bad, cross, hid, fits: got.fits, seen: seen / P.length, Q, a, d: got.d, least, mean: sum / F.length }); } }, list = [], mid = fovs.length >> 1, sorted = () => list.sort((p, q) => p.score - q.score); pass(T, [mid]); if (fovs.length > 1) pass(T.length > 6 ? sorted().slice(0, 5).map(q => q.a) : T, fovs.map((_, i) => i).filter(i => i !== mid)); return sorted()[0] || null; };"),
 ("X.of = C; X.t0 = t0; X.t1 = t1;","X.of = C; nearOf = null; X.t0 = t0; X.t1 = t1;"),
])
edit('src/main.js',[("  cue: (who, how) => { if (stage && typeof stage.filmCut === 'function')","  boxes: () => BLOCKERS,\n  cue: (who, how) => { if (stage && typeof stage.filmCut === 'function')")])
