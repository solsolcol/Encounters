# patch_eng.py: the acted layer laid into a copy of the engine (eng/); the same edits, as a diff, are what the main session merges
import re
def edit(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs: assert s.count(a)==1,(p,s.count(a),a[:90]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('eng/mix.mjs',[
("/* the smooth step every coming and going uses","""/* ONE PERSON'S PERFORMANCE (R196 to R200, 24 Dec 2026: "barely animation at all"; "I didnt ask you to rebuild the characters"). A face put together from a mood, a word's beat, another person's brows and a third one's listening is nobody's face. So a
   line may carry ONE unbroken stretch of ONE real person, the same one for a part from the first scene to the last (BEAT: thirty people filmed talking, Apache-2.0; ours are its numbers 26, 15 and 16): brows, lids, cheeks, nose, the colour of the mouth,
   the blinks and the small turn of the head together, found by the rhythm of the voice, laid on our heads by the millimetre, over the posture actors hold in that feeling. And the one who listens has a stretch of theirs while they listened. While it plays
   it takes the place of the mood, the events, the bed, the life, the beats and the blinks of its own; what remains over it: the voice's lips, what the film does to them (a start), what the shot asks (`keep`, `over`), the eyes. `PLAYED` is what of a face it holds */
export const PLAYED = ('browInnerUp browDownLeft browDownRight browOuterUpLeft browOuterUpRight eyeSquintLeft eyeSquintRight eyeWideLeft eyeWideRight cheekSquintLeft cheekSquintRight noseSneerLeft noseSneerRight mouthSmileLeft mouthSmileRight mouthFrownLeft mouthFrownRight '
  + 'mouthDimpleLeft mouthDimpleRight mouthPressLeft mouthPressRight mouthStretchLeft mouthStretchRight mouthRollLower mouthRollUpper mouthShrugLower mouthShrugUpper nostrilWideLeft nostrilWideRight').split(' '), TURNED = ['turn', 'nod', 'tilt'];
const PN = PLAYED.length, PI = PLAYED.map(n => n === 'browInnerUp' ? [I.browInnerUp, I.browInnerUpLeft, I.browInnerUpRight] : [I[n]]), PV = new Float64Array(PN), PH = new Float64Array(3), PIN = 1.05, PO = 1.2, PC = new Set(['mouthSmileLeft', 'mouthSmileRight', 'mouthFrownLeft', 'mouthFrownRight', 'mouthDimpleLeft', 'mouthDimpleRight'].map(n => I[n]));
/* (one stretch passing into the next: the first is kept whole until the second is all there, so the face is never on its way from two places at once) */
const playedAt = (a, t, heard) => { const u = (a.l && heard ? heard(a.l, t - a.t) : t - a.t) + a.A.pre; if (u <= 0) return null; if (a.to !== undefined) return t < a.to ? [Math.min(u, a.A.secs), step(u / PIN)] : null; return u < a.A.secs ? [u, window1(u, 0, a.A.secs - PO, PIN, PO)] : null; };
function played(q, t, heard, out) { let any = 0; for (const a of q.act) { const p = playedAt(a, t, heard); if (!p) continue; const [u, w] = p; any = Math.max(any, w); PV.fill(0); read(a.A.T, u, PV); for (let k = 0; k < PN; k++) for (const i of PI[k]) out[i] += (RS[i] + PV[k] - out[i]) * w; } return any; }

/* the smooth step every coming and going uses"""),
("keep: by(s.keep)","act: [], re: [], keep: by(s.keep)"),
("for (const l of q.say) { const c = l.score; if (!c) continue; lay(c.ev, l.t); for (const p of c.pose) q.pose.push([l.t + p[0], l.t + p[1], p[2], p[3], p[4]]); for (const b of c.beat) q.beat.push([l.t + b[0], b[1], b[2], b[3]]); for (const b of c.blink) q.blink.push([l.t + b[0], b[1]]);",
 "for (const l of q.say) { const c = l.score, A = l.act; if (A) { q.act.push({ t: l.t, l, A }); for (const b of A.blink) q.blink.push([l.t + b, 1]); } if (!c) continue; if (!A) { lay(c.ev, l.t); for (const p of c.pose) q.pose.push([l.t + p[0], l.t + p[1], p[2], p[3], p[4]]); for (const b of c.beat) q.beat.push([l.t + b[0], b[1], b[2], b[3]]); for (const b of c.blink) q.blink.push([l.t + b[0], b[1]]); }"),
("for (const h of by(s.hear)) { lay(h.score.ev, h.t);","for (const h of by(s.hear)) { if (h.act) { q.act.push({ t: h.t, A: h.act }); for (const b of h.act.blink) q.blink.push([h.t + b, 1]); q.lines.push([h.t - 0.3, h.t + h.act.secs - h.act.pre]); continue; } if (!h.score) continue; lay(h.score.ev, h.t);"),
("lay(R.ev, r.t, r.k ?? 1);","{ const n = q.ev.length; lay(R.ev, r.t, r.k ?? 1); q.re.push(...q.ev.slice(n)); }"),
("  q.ev.sort((a, b) => a[2] - b[2]);","  q.act.sort((a, b) => a.t - a.A.pre - b.t + b.A.pre); q.act.forEach((a, i) => { const b = q.act[i + 1]; if (b && b.t - b.A.pre < a.t - a.A.pre + a.A.secs) a.to = b.t - b.A.pre + PIN + 0.04; }); q.re.sort((a, b) => a[2] - b[2]); q.ev.sort((a, b) => a[2] - b[2]);"),
("export function headAt(P, q, t) {","export function headAt(P, q, t, heard) {"),
("for (let i = 0; i < 3; i++) head[i] *= P.head; return head; }","for (let i = 0; i < 3; i++) head[i] *= P.head; for (const a of q.act) { if (!a.A.H) continue; const p = playedAt(a, t, heard); if (!p) continue; PH.fill(0.5); read(a.A.H, p[0], PH); const d = (k) => (PH[k] - 0.5) * 20 * p[1]; head[0] = head[0] * (1 - p[1]) + d(1); head[1] = head[1] * (1 - p[1]) + d(0); head[2] = head[2] * (1 - p[1]) + d(2); } return head; }"),
("clear(); zero(); for (const e of q.ev) { if (e[2] > t) break;","clear(); zero(); happens(P, q.ev, t, SHOWS); spread(0.55); lay(out);\n  /* THE LIFE UNDER THE LINE"),
])
s=open('eng/mix.mjs',encoding='utf-8').read()
# the loop over the events becomes a function of its own (the same sums), so that what is DONE to a face can be laid again over a performance
i=s.index("happens(P, q.ev, t, SHOWS); spread(0.55); lay(out);\n  /* THE LIFE UNDER THE LINE"); j=s.index("/* THE LIFE UNDER THE LINE",i+60); mid=s[i:j]; body=mid.split("/* THE LIFE UNDER THE LINE",1)[1]; k=body.index("spread(0.55); lay(out);"); loop="if (e[2] > t) break;"[:0]+body[:k].strip()
s=s[:i]+"happens(P, q.ev, t, SHOWS); spread(0.55); lay(out);\n  "+s[j:]
fn="/* every event's own muscle at this moment, into X and T */\nfunction happens(P, E, t, SHOWS) { for (const e of E) { if (e[2] > t) break; "+loop+" }\n"
a="/* EVERYTHING FELT AT A MOMENT"; assert s.count(a)==1; s=s.replace(a,fn+a)
a="else felt(P, q, t, env, live, SHOWS, hush, out);"; assert s.count(a)==1
s=s.replace(a,a+"\n  /* the performance, and over it what the film does to them */\n  if (q.act.length && asleep < 1 && taken < 1) { const any = played(q, t, heard, out); if (any > 0 && q.re.length) { S0.set(out); clear(); zero(); happens(P, q.re, t, SHOWS); spread(0.55); lay(out); for (let i = 0; i < M; i++) out[i] = S0[i] + (out[i] - S0[i]) * any; } }")
a="return { head: headAt(P, q, t), eyes: [gx, gy] };"; assert s.count(a)==1; s=s.replace(a,"return { head: headAt(P, q, t, heard), eyes: [gx, gy] };")
a="for (let i = 0; i < M; i++) { V[i] = TV[i] * cut; C[i] = CLAIM[i] * w * cut; } layFrom(out); }\n  /* THE SHOT'S OWN WORD"; assert s.count(a)==1; s=s.replace(a,"for (let i = 0; i < M; i++) { V[i] = TV[i] * cut; C[i] = l.act && PC.has(i) ? 0 : CLAIM[i] * w * cut; } layFrom(out); }      // (the corners of a mouth are the performer's: what a voice claims of them it would give back in a sixth of a second as it ends)\n  /* THE SHOT'S OWN WORD")
open('eng/mix.mjs','w',encoding='utf-8').write(s)
edit('eng/index.mjs',[("import { NAMES, M, I, BED, LIFE, person,","import { NAMES, M, I, BED, LIFE, PLAYED, TURNED, person,"),
("track(k) { if (!TR.has(k))","act(k, who) { const key = k + '|' + (who || ''); if (!TR.has(key)) { const q = Object.prototype.hasOwnProperty.call(L, k) ? L[k] : null, a = q && (who ? q.h && q.h[who] : q.a); let A = null; if (a) { const T = open(a.t, PLAYED, true); A = { T, H: a.r ? open(a.r, TURNED, true) : null, pre: T.pre, secs: T.secs, blink: a.b || [] }; } TR.set(key, A); } return TR.get(key); },\n  track(k) { if (!TR.has(k))")])
s=open('eng/cast.mjs',encoding='utf-8').read()
for a,b in [("if (W.re.test(n)) say.push({ t: T[n], key: n, score: S, track: W.mute && W.mute.test(n) ? null : B.track(n) }); else if (S.hear && S.hear[who]) hear.push({ t: T[n], score: S.hear[who] }); }","if (W.re.test(n)) say.push({ t: T[n], key: n, score: S, track: W.mute && W.mute.test(n) ? null : B.track(n), act: B.act(n) }); else { const act = B.act(n, who); if (act || (S.hear && S.hear[who])) hear.push({ t: T[n], score: (S.hear && S.hear[who]) || { ev: [], pose: [], beat: [], blink: [] }, act }); } }"),
 ("track: till && k ? { ...k, secs: Math.min(k.secs, T[till] - T[at] - dt) } : k }); }","track: till && k ? { ...k, secs: Math.min(k.secs, T[till] - T[at] - dt) } : k, act: till ? null : B.act(n) }); }"),
 ("track: W.mute && W.mute.test(name) ? null : K.book().track(name) }); else if (S.hear && S.hear[who]) L.hear.push({ t, score: S.hear[who] }); else continue;","track: W.mute && W.mute.test(name) ? null : K.book().track(name), act: K.book().act(name) }); else { const act = K.book().act(name, who); if (act || (S.hear && S.hear[who])) L.hear.push({ t, score: (S.hear && S.hear[who]) || { ev: [], pose: [], beat: [], blink: [] }, act }); else continue; }")]:
    assert s.count(a)==1,a[:80]; s=s.replace(a,b)
open('eng/cast.mjs','w',encoding='utf-8').write(s); print('patched')
