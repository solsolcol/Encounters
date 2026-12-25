# patch_body.py <folder of the engine's files>: the body of the same moment, the performer's own looks away (mix, index, cast)
import sys; D=sys.argv[1].rstrip('/')+'/'
def ed(f,prs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in prs: assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
ed('mix.mjs',[
("TURNED = ['turn', 'nod', 'tilt'","BODIED = ['bow', 'twist', 'side', 'left', 'right', 'sway'], TURNED = ['turn', 'nod', 'tilt'"),
("/* THE HEAD: what the feeling holds,","""/* THE BODY OF THE SAME MOMENT (24 Dec 2026). Whoever was filmed for a line had a body too, and it was recorded with the face: a chest that bows, turns and leans, two shoulders that rise, a weight that goes from one leg to the other. A face that acts on a body that stands still is half a performance. `BODIED`, on the line's own clock:
   degrees forward, to their left, over; each shoulder's rise in degrees; the hips to their left in half centimetres. Small by nature (a chest three degrees at the most, a shoulder four, the hips under two centimetres) and never an arm, a hand or a finger. Written at half the face's points and read at half its clock. `out`: the six; nobody's body playing, null: nothing is laid */
const PB = new Float64Array(6);
export function bodyAt(q, t, heard, out) { let on = false; out.fill(0); for (const a of q.act) { if (!a.A.C) continue; const p = playedAt(a, t, heard); if (!p) continue; on = true; PB.fill(0.5); read(a.A.C, p[0] * 0.5, PB); for (let k = 0; k < 6; k++) out[k] = out[k] * (1 - p[1]) + (PB[k] - 0.5) * 10 * p[1]; } return on ? out : null; }
/* THE PERFORMER'S OWN LOOKS AWAY: a calm speaker leaves the one they talk to seven to sixteen times a minute (Until Dawn's, read frame by frame) and comes back; ours had done it under three. [when, for how long, degrees to their left, degrees up] on the line's clock, where they really looked away.
   Never in or near a start, never where the shot itself has them look at something new, and never where it holds their eyes (`keep`). `held(line)`: how long the film has stood still since that line began (a look away does not last as long as a choice). Answers the look under way, by name, or nothing */
const EYED = new Set(NAMES.map((n, i) => /^eyeLook/.test(n) ? i : -1).filter(i => i >= 0));
export function lookAway(q, t, held) {
  for (let i = q.act.length - 1; i >= 0; i--) { const a = q.act[i]; if (!a.A.G || a.to !== undefined && t > a.to) continue; const L = a.G || (a.G = a.A.G.map(g => { let t0 = a.t + g[0], t1 = t0 + g[1];
      for (const l of q.look) { if (l.t > t1 + 0.3) break; if (l.t <= t0 && l.t > t0 - 1.3) { const d = l.t + 1.3 - t0; t0 += d; t1 += d; } else if (l.t > t0) t1 = Math.min(t1, l.t - 0.02); }      // (the shot has them look at something new: their own look waits until that one has rested, or gives way to it)
      if (a.to !== undefined) t1 = Math.min(t1, a.to); return t1 - t0 < 0.9 || q.re.some(e => t0 < e[4] + 1.6 && t1 > e[2] - 0.4) || q.keep.some(k => t1 > k.t - k.a && t0 < k.to + k.b && k.v.some(v => EYED.has(v[0]))) ? null : [t0 - a.t, t1 - t0, g[2], g[3]]; }).filter(Boolean));
    for (const g of L) { const u = t - a.t + (a.l && held ? held(a.l) : 0) - g[0]; if (u >= 0 && u < g[1]) return { id: a.t + ':' + g[0], x: g[2], y: g[3] }; } }
  return null; }
/* THE HEAD: what the feeling holds,"""),
])
ed('index.mjs',[
("PLAYED, TURNED, person,","PLAYED, TURNED, BODIED, person,"),
("H: a.r ? open(a.r, TURNED, true) : null, pre: T.pre, secs: T.secs, blink: a.b || [] }","H: a.r ? open(a.r, TURNED, true) : null, C: a.c ? open(a.c, BODIED, true) : null, G: a.g && a.g.length ? a.g : null, pre: T.pre, secs: T.secs, blink: a.b || [] }"),
("     cast.mjs   a chapter's people and their faces:","     body.mjs   what the same person's chest, shoulders and hips did at that moment, laid over whatever take plays\n     cast.mjs   a chapter's people and their faces:"),
])
ed('cast.mjs',[
("act: W.mute && W.mute.test(n) ? null : B.act(n) }); else {","act: W.mute && W.mute.test(n) ? B.act(n, who) : B.act(n) }); else {"),      # a thought: the stretch of his own silence the file has under his own name (h.<who> on his own line)
("act: till || (W.mute && W.mute.test(n)) ? null : B.act(n) }); }","act: till ? null : W.mute && W.mute.test(n) ? B.act(n, who) : B.act(n) }); }"),
("act: W.mute && W.mute.test(name) ? null : K.book().act(name) });","act: W.mute && W.mute.test(name) ? K.book().act(name, who) : K.book().act(name) });"),
("       says: { turn: [['phi', 0, 'u52phi1'], ..] },","       stance: (P) => ({ stand, sit, walk }),        how a body stands now, each 0 to 1 (body.mjs: what of a line's own body is laid on it; the rest of 1 is a fall, someone getting up). None: half of the chest and nothing else\n       says: { turn: [['phi', 0, 'u52phi1'], ..] },"),
("     FC.light(camera)              the point of light","     FC.bodyBack(P)                the first thing of every frame, before anything writes a pose: what a line laid on this body is taken off again\n     FC.light(camera)              the point of light"),
("import { M, I, ready, face, headAt, eleven, blinkNear, chance } from './mix.mjs';","import { M, I, ready, face, headAt, bodyAt, lookAway, eleven, blinkNear, chance } from './mix.mjs';\nimport { bodyLay, bodyBack } from './body.mjs';"),
("  const FO = new Float64Array(M), FE = new Float64Array(11);","  const FO = new Float64Array(M), FE = new Float64Array(11), BO = new Float64Array(6);"),
("if (!doze) headBeat(P, headAt(P.self, q, t, hear));","const how = K.stance ? K.stance(P) : null, waited = (l) => H.h - (H.at.has(l) ? H.at.get(l) : H.h); bodyBack(P); if (!doze) { const h = headAt(P.self, q, t, hear), b = bodyAt(q, t, hear, BO); if (b) bodyLay(THREE, P, b, h, { t: live, id, seg: S.on ? S.seg : 'play', how }); headBeat(P, h); }"),
])
ed('cast.mjs',[
("since = cut ? 99 : G0.cue === cue ? t - G0.tc : 0, near = !cut && G0.cue === cue ? G0.near : 9,","la = (sure > 0.5 || !at || !(sure > 1e-3)) && !(cry > 0 || tears > 0 || shut > 0 || taken > 0) && !(how && how.stand + how.sit + how.walk < 0.5) ? lookAway(q, t, waited) : null, cn = la ? cue + '~' + la.id : cue, since = cut ? 99 : G0.cue === cn ? t - G0.tc : 0, near = !cut && G0.cue === cn ? G0.near : 9,"),
("g = eyesAsk(P, F, at, sure, since, near), e = eyesGo(P, g[0], g[1], t, seg, cue, was","g = eyesAsk(P, F, at, sure, since, near), yb = Math.abs(F.yw || 0), _sd = la || P.eyeOff ? aside(P, F, la, g, was, !(sure > 1e-3) || !at) : 0, e = eyesGo(P, g[0], g[1], t, seg, cn, was"),
("e.near = Math.min(e.near, Math.abs(F.yw || 0));","e.near = Math.min(e.near, yb);"),
("  /* a murmur that goes round for as long as they are held,","""  /* a look away (mix.mjs lookAway): their own few degrees over whatever they look at, to the side there is room for in an eye's reach; `was`, where the thing of a frame ago stands, carries the same while it is the same look, so the thing is held through a turning head while they look past it */
  function aside(P, F, la, g, was, free) {
    const y0 = free ? 0 : F.yw || 0, L = P.eyeOff; if (!la) { P.eyeOff = null; if (free) F.yw = 0; return; }
    if (!L || L.id !== la.id) P.eyeOff = { id: la.id, x: Math.abs(y0 / D2R + la.x) > 14 ? -la.x : la.x, y: la.y, n: 0 }; const O = P.eyeOff, put = (v) => { v[0] = Math.max(-1, Math.min(1, v[0] + O.x * D2R / 0.32)); v[1] = Math.max(-1, Math.min(0.6, v[1] + O.y * D2R / 0.24)); };
    if (was && O.n++) put(was); put(g); F.yw = g[0] * 0.32;      // (what they look at is their own now, and it is within reach)
  }
  /* a murmur that goes round for as long as they are held,"""),
("lidU: () => lidU(THREE), tap: null }; return API;","lidU: () => lidU(THREE), bodyBack, tap: null }; return API;"),
])
import shutil,os; shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),'body.mjs'),D+'body.mjs')
print('engine patched in',D)
