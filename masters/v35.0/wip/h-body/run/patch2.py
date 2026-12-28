E='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/enc/'
def edit(f, pairs):
    p=E+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1, (f, s.count(a), a[:100]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/faces/mix.mjs',[
("BODIED = ['bow', 'twist', 'side', 'left', 'right', 'sway']", "BODIED = ['bow', 'twist', 'side', 'left', 'right', 'sway', 'elbowLeft', 'forwardLeft', 'outLeft', 'elbowRight', 'forwardRight', 'outRight'], BSPAN = [20, 24, 14, 14, 14, 10, 100, 50, 40, 100, 50, 40], BCLOCK = 1 / 1.5"),
("""and the hips to their left in half centimetres.""" if False else "the hips to their left in half centimetres. Small by nature (a chest three degrees at the most, a shoulder four, the hips under two centimetres) and never an arm, a hand or a finger. Written at half the face's points and read at half its clock.",
 "the hips to their left in half centimetres; and since H-BODY each arm's own strokes, over an arm at rest: the elbow's bend, the upper arm forward and out (never a hand or a finger). Small by nature (her chest five degrees at the most, his under four), but NOT SMOOTHED FLAT: a stroke keeps its moment and most of its speed, and what is still stays still (masters/v34.0/faces/act/act4.py). Written at two thirds of the face's points and read at two thirds of its clock; `BSPAN`: how many degrees the whole of each curve is."),
("const PB = new Float64Array(6);", "const PB = new Float64Array(12);"),
("PB.fill(0.5); read(a.A.C, p[0] * 0.5, PB); for (let k = 0; k < 6; k++) out[k] = out[k] * (1 - p[1]) + (PB[k] - 0.5) * 10 * p[1]; } return on ? out : null; }",
 """PB.fill(0.5); read(a.A.C, p[0] * BCLOCK, PB); for (let k = 0; k < 12; k++) out[k] = out[k] * (1 - p[1]) + (PB[k] - 0.5) * BSPAN[k] * p[1]; } return on ? out : null; }
/* WHAT A FEELING DOES TO A BODY, over seconds: the shoulders up, the chest bowed, the elbows bent and the arms forward, in degrees. By the same three people acting it (BEAT: against their own plain talk, in fear all three: shoulders up 4.3, 2.3 and 1.8 degrees, chest bowed 4.6, 7.9 and 4.4 further, elbows bent 63, 42 and 47 more
   with the hands 7 to 18 cm further in, and the whole body SLOWER, 0.92, 0.57 and 0.86 of its pace; in sadness the chest 3.3, 6.3 and 0, the shoulders down or level, the hands lower). Ours at about two thirds, since a phone's hands are shown only as their take has them; tiredness, shame and relief by the same reading of sadness and of rest.
   `P.carry`: how much of it a person shows (a calm man little) */
export const CARRY = { terrified: [4.3, 4.6, 30, 6], frightened: [3.0, 3.4, 20, 4], uneasy: [1.4, 1.2, 8, 1], sick: [0.6, 3.0, 12, 2], 'near tears': [-0.4, 3.2, 6, 1], hurt: [-0.3, 2.6, 6, 1], ashamed: [-1.0, 3.2, 0, 0], tired: [-1.3, 2.0, -4, 0], relieved: [-1.4, -0.6, -3, 0], concerned: [0.3, 1.0, 5, 1] };
export function carryAt(P, q, t, out) { out.fill(0); for (const m of q.mood) { if (t < m.t) break; const w = step((t - m.t) / Math.max(2.4, m.secs || 0)), c = CARRY[m.name]; for (let i = 0; i < 4; i++) out[i] = out[i] * (1 - w) + (c ? c[i] * (m.k ?? 1) * (P.carry ?? 1) : 0) * w; } return out; }
/* A BREATH THAT IS HEARD IS SEEN: the shoulders rise as the air goes in and sink as it goes out, in degrees, on the breath's own second (the chapter's list: [when, how long, how, how much]). A caught breath is up in a quarter of a second, held, and let down over one; people take the breath before a line in four tenths of a
   second, their shoulders up by half a degree, and 1.0 to 1.7 at three quarters of their lines (BEAT, 1,114 lines after a silence); a caught one is taken at twice that */
export function breathAt(q, t) { let y = 0; for (const e of q.air || []) { const u = t - e[0], L = e[1], k = e[3]; if (u < -0.6 || u > L + 1.8) continue; const up = (a, b) => step((u - a) / (b - a)), how = e[2];
  y += k * (how === 'catch' ? 3.4 * up(-0.06, 0.24) * (1 - up(0.45, 1.6)) - 0.6 * up(1.0, 1.7) * (1 - up(1.7, L + 1.8)) : how === 'pant' ? 2.0 * Math.max(0, Math.sin(Math.PI * Math.min(3, Math.max(0, u / Math.max(0.24, L / 3))) % Math.PI)) * up(-0.1, 0.1) * (1 - up(L, L + 0.5))
    : how === 'in' || how === 'nose' ? (how === 'in' ? 2.4 : 1.7) * up(-0.05, Math.max(0.35, L * 0.8)) * (1 - up(L, L + 1.4)) : how === 'noseout' ? 2.0 * up(-0.05, 0.4 * L) * (1 - up(0.45 * L, L)) - 1.4 * up(0.5 * L, L) * (1 - up(L, L + 1.7)) : 1.1 * up(-0.6, 0) * (1 - up(0, 0.8 * L)) - 1.6 * up(0.1 * L, L) * (1 - up(L, L + 1.7))); } return y; }"""),
("head[1] = head[1] * (1 - p[1]) + d(0); head[2] = head[2] * (1 - p[1]) + d(2); } return head; }",
 """head[1] = head[1] * (1 - p[1]) + d(0); head[2] = head[2] * (1 - p[1]) + d(2); }
  /* WHAT A LISTENER GIVES BACK (24 Dec 2026, H-BODY; the blind judge: "the listener gives nothing back"): a nod where the other's words have landed, chosen line by line by what is said (masters/v34.0/faces/act/answers.json), over whatever the head is doing. People nod about seven times a minute in talk, both of them (Novick 2012: 6.9, 4.8 to 10); he had
     done it once in one and a third minutes of listening. [when, degrees, how]: one, two (yes), a slow one, the chin up, a small shake, a tilt that is held */
  for (const a of q.act) { if (!a.A.N) continue; for (const n of a.A.N) { const u = t - a.t - n[0], k = n[2]; if (u < -0.35 || u > 3.2) continue; const D = P.slow || 1, w = (s, L) => wave(Math.max(0, Math.min(1, (u - s) / (L * D)))) * (u > s && u < s + L * D ? 1 : 0);
      if (k === 'nod') head[0] += n[1] * (w(-0.25, 0.72) - 0.16 * w(-0.25 + 0.6 * D, 0.5)); else if (k === 'yes') head[0] += n[1] * (w(-0.3, 0.58) + 0.62 * w(-0.3 + 0.5 * D, 0.55)); else if (k === 'slow') head[0] += n[1] * step((u + 0.3) / (0.55 * D)) * (1 - step((u - 0.55 * D) / (1.1 * D)));
      else if (k === 'up') head[0] -= n[1] * step((u + 0.15) / 0.28) * (1 - step((u - 0.35) / 0.9)); else if (k === 'no') head[1] += n[1] * (w(-0.2, 0.62) - 1.1 * w(0.16, 0.66) + 0.45 * w(0.6, 0.6)); else if (k === 'tilt') head[2] += n[1] * step((u + 0.3) / 0.6) * (1 - step((u - 1.3) / 0.9)); } }
  return head; }"""),
])
edit('src/faces/mix.mjs',[
("shut = 1, twice = 0.17, apart = 0 } = {}) {","shut = 1, twice = 0.17, apart = 0, elbow = 25, carry = 1, slow = 1 } = {}) {"),
("ease, lids, bed, smile, frown, shut, twice, apart }; }","ease, lids, bed, smile, frown, shut, twice, apart, elbow, carry, slow }; }"),
("   opening everything felt may ever take together (1: no such limit);","   opening everything felt may ever take together (1: no such limit); of the body (H-BODY): `elbow`, how far theirs is bent as an arm hangs, `carry`, how much of a feeling their shoulders and chest show, `slow`, how much slower than most they nod;"),
("enter: s.enter || null, still:","enter: s.enter || null, air: s.air || [], still:"),
])
edit('src/faces/index.mjs',[("C: a.c ? open(a.c, BODIED, true) : null,","C: a.d ? open(a.d, BODIED, true) : null, N: a.n && a.n.length ? a.n : null,")])
edit('src/faces/cast.mjs',[
("bodyAt, lookAway,","bodyAt, carryAt, breathAt, lookAway,"),
("BO = new Float64Array(6);","BO = new Float64Array(12), CA = new Float64Array(4);"),
("if (b || turn) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); headBeat(P, h); }",
 "if (turn) { carryAt(P.self, q, t, CA); const br = breathAt(q, t); BO[3] += CA[0] + br; BO[4] += CA[0] + br; BO[0] -= 0.4 * br; } if (b || turn) bodyLay(THREE, P, BO, h, { t: live, id, seg: S.on ? S.seg : 'play', how, said: !!b, bow: turn ? CA[1] : 0, elbow: CA[2], forward: CA[3], hang: P.self.elbow }); headBeat(P, h); }"),
("keep: K.keeps ? K.keeps(name, who, T) : [], known: true","keep: K.keeps ? K.keeps(name, who, T) : [], air: K.airs ? K.airs(name, who, T) : [], known: true"),
])
edit('src/faces/body.mjs',[
("const NONE = [0, 0, 0, 0, 0, 0], ","const "),
("k = smo(c01(S.k)), some = !!b; if (!some) b = NONE; const sw =","k = smo(c01(S.k)), some = o.said !== false, sw ="),
("if (!F && Math.abs(c[0])","if (!F && !(W && W.turn && (W.stand > 0.01 || S.arm > 0.01)) && Math.abs(c[0])"),
("on: 0, sat: 0, go: 0, f:","on: 0, sat: 0, go: 0, arm: 0, f:"),
("const F = W && W.turn ? follow(P, B, W, d, cut) : null,","const F = W && W.turn ? follow(P, B, W, d, cut, o.bow || 0) : null,"),
("function follow(P, B, W, d, cut) {","function follow(P, B, W, d, cut, bow) {"),
("past(_e.x / D2R, FOLLOW.nodFree), FOLLOW.mostNod);","past(_e.x / D2R, FOLLOW.nodFree), FOLLOW.mostNod) + bow * Math.min(1, S.on + 0.7 * S.sat + 0.5 * S.go);"),
("if (pin > 0) hold(x, pin); }\n}","if (pin > 0) hold(x, pin); }\n  if (W && W.turn && o.hang) { const a = W.stand * (1 - smo(c01(2.2 * W.walk))), r = cut ? 9 : Math.max(0, d) / 0.3; S.arm += Math.max(-r, Math.min(0.5 * r, a - S.arm)); if (S.arm > 0.01) hang(P, B, b, o, smo(c01(S.arm))); }      // (as a walk or a turn on the spot begins, the arms are the walk's within three tenths of a second: drawn in, never carried through a door; back over six)\n}"),
("/* the hips turned over the feet,","""/* HOW AN ARM HANGS (24 Dec 2026, H-BODY; the judge: "her arm hangs dead straight as she talks"). Nobody's elbow hangs straight: with their hands as low as they go, BEAT's three people had theirs bent 29, 26 and 39 degrees (never under 17) and the hand 8 cm or more before the shoulder; our takes hang theirs at 5 to 9, 87 seconds in a hundred
   of her talking. So an elbow at rest is bent to `hang` degrees (more in fear: `elbow`), and over that goes what the performer's own arm did on the words. The bend is the RIG'S OWN: about the one line its elbow turns on in every take that bends it (hingeOf: the same to a hundredth in all twenty of hers), the upper arm goes back a little as the
   forearm comes forward, AND TURNS ON ITS OWN LENGTH until the forearm goes forward and not across the body (our takes hang the arm turned in: bent on the hinge alone, his hand came to rest before his lap; people's hang 6 to 9 cm outside the shoulder), and the wrist, the hand and the fingers stay as the take has them. An elbow the take already bends further is left alone, the one passing into the other over sixteen degrees (`hang` 0: the arms are the take's own: a clerk behind his desk) */
function hingeOf(P, x) {
  let best = 0.6, ax = null; const u = x.fore.position.clone().normalize(), h = x.hand.position.clone().normalize(), v = new T.Vector3(), q = new T.Quaternion();
  for (const n in P.acts || {}) { const c = P.acts[n] && P.acts[n].getClip ? P.acts[n].getClip() : P.acts[n], k = c && c.tracks && c.tracks.find(k => k.name === x.fore.name + '.quaternion'); if (!k) continue; const V = k.values, st = 4 * Math.max(1, Math.floor(V.length / 96)); for (let i = 0; i + 3 < V.length; i += st) { v.copy(h).applyQuaternion(q.set(V[i], V[i + 1], V[i + 2], V[i + 3])); const a = u.angleTo(v); if (a > best) { best = a; ax = u.clone().cross(v).normalize(); } } }
  return ax;
}
function hang(P, B, b, o, w) {
  if (!B.hinge) { if (!P.acts) return; B.hinge = B.sh.map(x => hingeOf(P, x)); } const top = B.spine[B.spine.length - 1]; top.b.getWorldQuaternion(_hq).multiply(top.r);      // (the arms' own forward and side are the chest's)
  for (let i = 0; i < B.sh.length; i++) { const x = B.sh[i], G = B.hinge[i], j = x.k > 0 ? 6 : 9; if (!G) continue; _u.copy(x.fore.position).normalize(); _v.copy(x.hand.position).normalize().applyQuaternion(x.fore.quaternion); const now = _u.angleTo(_v) / D2R, rest = o.hang ? 8 * Math.log(1 + Math.exp(Math.min(12, (o.hang + (o.elbow || 0) - now) / 8))) : 0, bend = w * Math.min(Math.max(0, 95 - now), rest + b[j]), fore = w * (b[j + 1] + (o.forward || 0) - 0.12 * rest), out = w * (b[j + 2] + 0.13 * rest) * x.k;
    if (bend < 0.05 && Math.abs(fore) + Math.abs(out) < 0.05) continue; x.fore.quaternion.premultiply(_q.setFromAxisAngle(G, bend * D2R)); x.fore.updateWorldMatrix(false, true);
    { x.arm.getWorldPosition(_a); x.fore.getWorldPosition(_v); x.hand.getWorldPosition(_h); _u.subVectors(_v, _a).normalize(); _n.subVectors(_h, _v); _n.addScaledVector(_u, -_n.dot(_u)); _y.set(-0.14 * x.k, 0, 1).applyQuaternion(_hq); _y.addScaledVector(_u, -_y.dot(_u)); const roll = Math.atan2(_x.crossVectors(_n, _y).dot(_u), _n.dot(_y)) * smo(c01(bend / 16)); turnW(x.arm, _q.setFromAxisAngle(_u, Math.max(-0.9, Math.min(0.9, roll)))); }
    turnW(x.arm, _q.setFromAxisAngle(_x.set(1, 0, 0).applyQuaternion(_hq), -fore * D2R)); turnW(x.arm, _q.setFromAxisAngle(_y.set(0, 0, 1).applyQuaternion(_hq), out * D2R)); x.arm.updateWorldMatrix(false, true); }
}
/* the hips turned over the feet,"""),
])
edit('masters/v33.0/parts/c_zface.js',[
("const FC55 = FACE.cast(THREE, { keeps: airKeeps, stance: stance55,","/* and what a breath does to the shoulders (mix.mjs breathAt): [when, how long, how, how much] */\n    const airBody = (name, who, T) => (AIR55[name] || []).filter((a) => a[0] === who && Number.isFinite(T[a[1]])).map((a) => [airAt(T, a), a[4], a[5], who === 'zavier' ? 0.6 : 1]);\n    const FC55 = FACE.cast(THREE, { keeps: airKeeps, airs: airBody, stance: stance55,"),
("head: 0.55, alive: 0, rest: { mouthFrownLeft: 0.42, mouthFrownRight: 0.42 } })","head: 0.55, alive: 0, elbow: 27, carry: 1, rest: { mouthFrownLeft: 0.42, mouthFrownRight: 0.42 } })"),
("apart: 1.9, twice: 0, head: 0.35, alive: 0, shut: 0 })","apart: 1.9, twice: 0, head: 0.35, alive: 0, shut: 0, elbow: 25, carry: 0.35, slow: 1.35 })"),
("apart: 1.9, twice: 0, head: 0.5, alive: 0, shut: 0 }) };","apart: 1.9, twice: 0, head: 0.5, alive: 0, shut: 0, elbow: 0, carry: 0.5 }) };"),
])
print('patched 2')
