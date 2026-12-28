# lidsB.py <game folder> : THE BLINK AS THE 270 REAL ONES ARE, and none carried over a cut
import os, sys
R = sys.argv[1].rstrip('/') + '/'
def ed(f, *pairs):
    s = open(R + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:90]); s = s.replace(a, b)
    open(R + f + '.new', 'w', encoding='utf-8').write(s); os.replace(R + f + '.new', R + f); print(f, len(pairs))
ed('src/faces/mix.mjs',
 ("""/* a blink as real ones are (the mean of 270 measured): down in 0.060 s, shut for 0.062, then open again quickly at first and slowly at the last. `k` stretches the shut part (a tired lid) */
export const lid = (d, k = 1) => { if (d <= 0) return 0; if (d < 0.066) return step(d / 0.066); d -= 0.066 + 0.056 * k; if (d < 0) return 1; const w = Math.sqrt(k), u = d / (0.52 * w); return u >= 1 ? 0 : (0.42 * (1 - step(d / (0.20 * w))) + 0.58 * (1 - step(u))); };""",
  """/* a blink as real ones are (the mean of 270 measured, docs/research/V34.0-FACES-MIND.md 1.7): down in 0.075 s, shut a thirtieth of a second, two thirds of the way open again in 0.18 and the rest slowly, nine tenths open at 0.37. `k` stretches the shut part (a tired lid).
   (25 Dec 2026: the numbers here were said to be those and were not: held against the same table picture by picture they stood 0.14 of the eye off it on the average, and each blink kept the eye over half shut for 0.25 s where a real one does for 0.18: one second in fourteen of every readable face, hers and his. These stand 0.017 off it) */
export const lid = (d, k = 1) => { if (d <= 0) return 0; if (d < 0.075) return step(d / 0.075); d -= 0.075 + 0.030 * k; if (d < 0) return 1; const w = Math.sqrt(k), u = d / (0.40 * w); return u >= 1 ? 0 : (0.65 * (1 - step(d / (0.18 * w))) + 0.35 * (1 - step(u))); };"""),
 ("""   blinks of 81 people, fewest from half a second before a head turn, most in it) */
export function blinkAt(P, q, t, live = t, ride = null) {
  const gone =""",
  """   blinks of 81 people, fewest from half a second before a head turn, most in it).
   `shot`: NO SHOT OPENS ON SHUT EYES (25 Dec 2026, counted: of the finale's 271 shots with a face near enough to be read, 29 did). Since when this shot has stood, on the film's clock and on the wall's: a blink is not carried over a cut; one whose lids were still down as the cut came, or that would begin in the quarter of a second after it, comes three to seven tenths into the
   shot instead (a fright's own stays where the fright is); null in play, and for whoever does not say */
export function blinkAt(P, q, t, live = t, ride = null, shot = null) {
  const from = (a, cut, fright) => shot === null || a >= cut + 0.25 ? a : a < cut - 0.22 ? -9 : fright && a >= cut ? a : cut + 0.30 + 0.40 * chance(Math.round(a * 30), P.seed + 7);
  const gone ="""),
 ("let k = ride !== null ? lid(t - ride) : 0; for (const b of q.blink) { if (b[0] > t) break; if (t - b[0] < 1.4 && !gone(b[0])) k = Math.max(k, lid(t - b[0], b[1])); }", "let k = ride !== null && !(shot !== null && ride < shot[0]) ? lid(t - ride) : 0; for (const b of q.blink) { if (b[0] > t) break; if (t - b[0] < 1.4 && !gone(b[0])) k = Math.max(k, lid(t - from(b[0], shot && shot[0], b[2]), b[1])); }"),
 ("k = Math.max(k, lid(live - at - w)); } return k; }", "k = Math.max(k, lid(live - from(at + w, shot && shot[1]))); } return k; }"),
 ("k = Math.max(k, lid(live - at - wait(a))); if (chance(i, P.seed + 31) < P.twice) k = Math.max(k, lid(live - at - 0.44)); } return k; }", "k = Math.max(k, lid(live - from(at + wait(a), shot && shot[1]))); if (chance(i, P.seed + 31) < P.twice) k = Math.max(k, lid(live - from(at + 0.44, shot && shot[1]))); } return k; }"),
 ("export function blinkNear(P, q, t, live, back, on) {", "export function blinkNear(P, q, t, live, back, on, shot = null) {"), ("if (blinkAt(P, q, t + d, live + d) > 0.3) return true;", "if (blinkAt(P, q, t + d, live + d, null, shot) > 0.3) return true;"),
 ("blinkAt(P, q, t - 0.008, live - 0.008, ride)]", "blinkAt(P, q, t - 0.008, live - 0.008, ride, env.shot || null)]"), ("blinkAt(P, q, t, live, ride)]]", "blinkAt(P, q, t, live, ride, env.shot || null)]]"))
ed('src/faces/cast.mjs',
 ("blinkNear(P.self, q, t, live, 0.9, 0.4)", "blinkNear(P.self, q, t, live, 0.9, 0.4, shot)"),
 ("    const E = doze ? null : (() => { const y0 = F.yw,", "    /* (since when this shot stands, where the film says so: `shot` its beginning on the film's clock; on the wall's, that and what the film had been held for when it came: mix.mjs blinkAt) */\n    const S0 = S.on && Number.isFinite(S.shot) ? S.shot : null; if (S0 !== null && (P.cutS !== S0 || P.cutI !== id)) { P.cutS = S0; P.cutI = id; P.cutH = H.h; } const shot = S0 === null ? null : [S0, S0 + P.cutH];\n    const E = doze ? null : (() => { const y0 = F.yw,"),
 ("face(P.self, q, t, { ride: P.ride ? P.ride.t : null,", "face(P.self, q, t, { shot, ride: P.ride ? P.ride.t : null,"))
ed('masters/v33.0/parts/c_yfilm.js',
 ("          F1.seg = seg;\n", "          F1.seg = seg; F1.segAt = keys.length ? keys[seg].t : 0;      // (and since when: a face does not carry a blink over a cut, src/faces/mix.mjs blinkAt)\n"))
ed('masters/v33.0/parts/c_zface.js', ("film: () => ({ on: F1.film, seg: F1.seg,", "film: () => ({ on: F1.film, seg: F1.seg, shot: F1.segAt,"))
