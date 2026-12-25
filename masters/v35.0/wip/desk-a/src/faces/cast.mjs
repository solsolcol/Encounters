/* cast.mjs · A CHAPTER'S PEOPLE AND THEIR FACES (R170, 24 Dec 2026: "How do you ensure this can be applied across the entire game across all chapters and episodes?"). What the finale's own part did for its three people, made
   one thing any chapter asks for: who has a face, the scenes' moods, whose lines they are; and the lips, the brows, the listening, the eyes that rest and go, the lids, the lashes and the inside of the mouth come by themselves.
     const FC = FACE.cast(THREE, {
       camera, lookSave,                             the chapter's lens; its own way of keeping a head's bones before they are turned
       book: () => the chapter's lines (FACE.book),  clock: () => play's clock,
       film: () => ({ on, seg, looks, eyesOn, starts }),   where a film stands: playing or not, which stretch (a cut makes a new one), whom each looks at and when, what startles them
       who: { darren: { P: () => cast.darren, self: FACE.person({..}), re: /^dr52/, mute: /^dr52x$/, play: true } },      (`play`: plays by it outside films too; `mute`: heard, never on his lips)
       moods: { open: { darren: ['tired', 0.5] }, ..., play: { .. } }, startle: { darren: 0.9 }, cry: [[index, strength], ..],
                                                     a mood may change inside a film: { darren: [['tired', 0.5], ['lift', 0.4, 'puzzled', 0.6]] } (a mark of its times, seconds after it, the mood); `play` may be a function of who
       place: (what, who) => [x, y, z] | null,       where the things the notes' `Looks` name stand (given: the notes' own looks move the eyes, where the film does not; null: the lens)
       stance: (P) => ({ stand, sit, walk }),        how a body stands now, each 0 to 1 (body.mjs: what of a line's own body is laid on it; the rest of 1 is a fall, someone getting up). None: half of the chest and nothing else.
                                                     `turn: 1` with it: THE WHOLE BODY ACTS (body.mjs, docs/research/V34.0-BODIES.md): the trunk goes with the head, the arms hang as arms do and move on the words, the weight stands on one leg and changes as the talk turns, a mood is in the shoulders, a listener nods. Of the person themselves (FACE.person): `elbow`,
                                                     `carry`, `slow`, `leg`, `arms`. It reads P.acts and P.cur (their takes, the one playing). Absent: none of it
       airs: (film, who, T) => [[when, how long, how, how much], ..],   the breaths that are heard, for the shoulders (mix.mjs breathAt); none: nothing
       keeps: (film, who, T) => [{ t, to, a, b, v: { jawOpen: 0.1, .. } }, ..],   what a film's own clock asks of a face over whatever it plays: the lips of a breath (R198; none: nothing)
       says: { turn: [['phi', 0, 'u52phi1'], ..] },  what comes out of a mouth at a mark and not under its own name: [mark, seconds after it, the line, until this mark]
       times: { open: () => OP52, .. },              the clocks of films that are objects and not functions
       skin: { of: { cheryl: S, .. }, sheet: (key) => texture | null, lights: [[direction, colour], ..] },   whose skin has its lines, its colour, its sheen (surface.mjs): each one's numbers as skinsheet.py prints them with the sheet's own key, `sheen`, `lines`; the
                                                     chapter's own painted lights on a face, as its shader names them. None: every face's shader is what it was, letter for letter
       glint: () => 0..1,                            how much light there is to stand in an eye, where the places lay none of their own on faces: join and light then
     })
     FC.dress(P, mesh, material)   the skin, the lashes or the mouth of a face made by the game's own recipe: { lids, lid, mouth, before(sh), after(sh), key }: what the material's onBeforeCompile lays, before and after the chapter's own light
     FC.join(P, made)              or: the whole of it laid on every material a landed body's face has, for a chapter with no light hooks of its own (called every frame: it does each once)
     FC.bodyBack(P)                the first thing of every frame, before anything writes a pose: what a line laid on this body is taken off again
     FC.light(camera)              the point of light in each eye, for this drawing
     P.faceTears = 0..1            tears standing in their eyes, over whatever the lines' own notes have there;  P.faceTaken = 0..1            something else holds them;  P.faceShut = 0..1  their lids closed by the scene;  P.faceDoze = true  asleep;  P.faceCry = 0..1: each said every frame, by whatever poses them
     FC.wrap(films, names, end)    every film of the chapter drives its people's faces after its own frame
     onFilm(X, name)               told of each film as it is made, if asked for
     FC.clock(wdt), FC.play(wdt)   once a frame, before and after the bodies;  FC.say(line) as a line is spoken in play;  FC.full(P, d) whether the fuller body is to be drawn at d metres;  FC.of(P) a body's face, or null
   Nothing here decides by chance and nothing but the eyes' own spring and a held breath of the clock is remembered from frame to frame. */
import { M, I, ready, face, headAt, bodyAt, carryAt, breathAt, legAt, lookAway, eleven, blinkNear, chance } from './mix.mjs';
import { bodyLay, bodyBack } from './body.mjs';
import { fxLay, fxHook, fxSet, edgeHook, edgeKey } from './skin.mjs';
import { hdOf, hdDrive, hdMouth, hdMouthSet, hdLash } from './head.mjs';
import { lidU, lidLine, lidHook, lashHook, glintU, glintHook } from './lids.mjs';
import { skinU, skinLay, skinHook, skinSet, skinTurn, skMouthU, skMouthHook, skMouthSet, tintAt } from './surface.mjs';
const c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, smo = (x) => x * x * (3 - 2 * x);
export const FM = { blink: 0, jaw: 1, wide: 2, round: 3, press: 4, smile: 5, browUp: 6, worry: 7, lookX: 8, lookY: 9, lidUp: 10 };
/* WHERE THE EYES ARE, against where they are asked to be. R169 (23 Dec 2026: "Sonetimes the eyes and iris and the white glitter in the eyes of both characters seem to randomly twitch
   and move rapidly left to right or right to left ... How to fix it in a way that works across all scenes automatically and in future chapters?"): what threw them, all measured (tools/filmcheck
   EYES=), was random darts, a change of whom they look at by the longer way round, and what stands far to the side looked for, let go and looked for again. So nothing lays an eye but this one place, for everyone, in every film and in play; no
   dart, no look nobody asked for, never past the mark.
   R186 and R197 (24 Dec 2026: "ease the facial expressions they are extremely rigid and stiff looking"; "barely animation at all"): 150 looks of build 177 read: the eyes waited three tenths of a second before they went, then took six tenths over twelve degrees, so
   they came to the thing a second after they were asked, with the head or after it, and stood still in a head that turned: a sleepy or a wooden person. In life they go first, are there in a quarter of a second, and hold the thing while the head
   comes round (docs/research/V34.0-HIGGSFIELD-FACES.md section 6; V34.0-FACES-MIND.md 1.4, 1.5). So an eye does two things:
     it GOES the moment what the person looks at is another thing (`cue`, the look's own name; or what is asked jumps by itself): 0.12 s and 0.014 more for every degree, ten degrees in 0.26, eased at both ends, never past the mark;
     else it HOLDS THE THING IN THE ROOM: turned back in the head exactly as the head turns, nods and sways under it.
   After a cut or a seek they are there already. A turn of 1 here is 18 degrees. The motion check reads them in every film of every build (its kind `face`) */
const EYEGO = 0.12, EYEDEG = 0.014, EYEJUMP = 4, mj = (u) => u * u * u * (10 + u * (6 * u - 15));
/* `was`: where the thing they looked at a frame ago would stand against the head as it is now: what the head itself has done since is followed at any speed, and only what the thing did can send them off */
export function eyesGo(P, gx, gy, t, seg, cue, was, hold = 1) {
  const G = P.eyeG || (P.eyeG = { x: 0, y: 0, ax: 0, ay: 0, ox: 0, oy: 0, t0: -9, d: 1, cue: null, tc: -9, near: 9, t: -1e9, seg: null, went: false }), d = t - G.t; G.went = false;
  if (d < -1e-4 || d > 0.35 || seg !== G.seg) { G.ox = G.oy = 0; G.t0 = G.tc = -9; G.cue = cue; G.near = 9; }
  else if (d > 1e-5 && (cue !== G.cue || Math.hypot(gx - (was ? was[0] : G.ax), gy - (was ? was[1] : G.ay)) > EYEJUMP * d + 0.01 || G.k - hold > Math.max(0.12, 6 * d))) { G.ox = gx - G.x; G.oy = gy - G.y; G.t0 = G.t; G.d = Math.max(EYEGO + EYEDEG * 18 * Math.hypot(G.ox, 0.75 * G.oy), Math.hypot(gx, gy) < 0.08 && Math.hypot(G.x, G.y) > 0.2 ? 0.32 : 0);      /* (`hold`, 24 Dec 2026: how much of the look they still keep, eyesAsk's own `k`. A thing walked past swings from before them to behind in a picture or two and was let go of as fast: the eyes were thrown. What is LET GO of goes slowly, a third of a second; a head that turns or shivers changes nothing of it) */
    G.went = cue !== G.cue; if (G.went) { G.tc = t; G.near = 9; } G.cue = cue; }
  const w = 1 - mj(c01((t - G.t0) / G.d)); G.ax = gx; G.ay = gy; G.x = gx - G.ox * w; G.y = gy - G.oy * w; G.t = t; G.seg = seg; G.k = hold; return G;
}
/* A FACE LARGE ENOUGH TO BE READ IS ALWAYS THE FULL ONE (R167): it gives way to the lighter body at 7 m through play's lens, a boundary crossed only 7 % past it */
export const FACEFAR = 7.0;
export function castOf(THREE, K) {
  const V3 = () => new THREE.Vector3(), _fcV = V3(), _fcD = V3(), _fcM = new THREE.Matrix4(), _fcQ = new THREE.Quaternion(), _fcS = V3(), _fcP = V3(), _fnE = new THREE.Euler(), _fnQ = new THREE.Quaternion(), _fnR = new THREE.Quaternion(), D2R = Math.PI / 180, WHO = K.who, FAR = K.far || FACEFAR;
  /* the pieces of a body's full skin that carry the shapes, and the middle of its eyes (the irises' own points: what the gaze moves most), once */
  function of(P) {
    const LV = P && P.lv && (P.lv[0] || P.lv[1]); if (!LV) return null; if (P.face && P.face.of === LV) return P.face;      // (a body of one file carries its face in it: it has no fuller one)
    const all = LV.filter(q => q.morphTargetInfluences && q.geometry.morphAttributes.position), has = (k) => all.find(q => q.morphTargetDictionary && k in q.morphTargetDictionary), hm = has('foldNasoLeft'), hd = hm ? hdOf(hm) : null;      // (a head with its fifty movements: head.mjs)
    const ms = hd ? [hm] : all.filter(q => q.morphTargetInfluences.length >= 11); if (!ms.length) return (P.face = { of: LV, ms: null });
    const q = ms[0], g = q.geometry, pos = g.attributes.position, lx = hd ? hd.J.lookX : FM.lookX, ly = hd ? hd.J.lookY : FM.lookY, A = g.morphAttributes.position, mv = (i) => Math.abs(A[lx].getX(i)); let top = 0; const c = [0, 0, 0]; let n = 0;
    for (let i = 0; i < pos.count; i++) top = Math.max(top, mv(i));
    for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92) { c[0] += pos.getX(i); c[1] += pos.getY(i); c[2] += pos.getZ(i); n++; }
    const hi = q.skeleton.bones.indexOf(P.head); /* (the middle of each iris, the point of the skin nearest it: where the lamp's spark stands in the eye) */
    const ir = [-1, 1].map((sd) => { const m = [0, 0, 0]; let k = 0; for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92 && (pos.getX(i) - c[0] / n) * sd > 0) { m[0] += pos.getX(i); m[1] += pos.getY(i); m[2] += pos.getZ(i); k++; }
      let b = -1, bd = 1e9; if (k) for (let i = 0; i < pos.count; i++) if (mv(i) > top * 0.92) { const d = (pos.getX(i) - m[0] / k) ** 2 + (pos.getY(i) - m[1] / k) ** 2 + (pos.getZ(i) - m[2] / k) ** 2; if (d < bd) { bd = d; b = i; } } return b; });
    const mo = hd ? all.find(m => m !== hm && 'lipMeet0' in m.morphTargetDictionary) : null, mouth = mo ? hdMouth(THREE, mo, hd) : null, lash = hd ? has('blinkHalf') : null;
    P.face = { of: LV, ms, q, hi, hd, mouth, lash, gap: hd ? hd.mid : null, eye: new THREE.Vector3(c[0] / n, c[1] / n, c[2] / n), ir: ir[0] >= 0 && ir[1] >= 0 ? ir : null, irMv: ir.map(j => { if (j < 0) return [0, 0, 0, 0, 0, 0]; return [lx, ly].flatMap(k => [A[k].getX(j), A[k].getY(j), A[k].getZ(j)]); }), last: 0 }; return P.face;
  }
  /* the skin of whoever the chapter gives one: its points' own numbers laid before the shapes are taken over. (The sheet's two sides are turned with the head in `write`, in the world and not the lens, so a mirror's drawing has them right too. Never from the
     mesh's own onBeforeRender: a film's soft focus leaves out whatever has one of its own, and both leads' faces were a blur between sharp hair and a sharp shirt: seen in its first pictures) */
  const _skM = new THREE.Matrix4(), skinSheet = (U) => { if (U.on) return; const T = K.skin.sheet(U.S.key); if (T) { U.t.value = T; U.on = true; } };
  function skinFor(P, o) {
    if (!K.skin) return null; const who = Object.keys(WHO).find(w => WHO[w].P() === P), S = who && K.skin.of[who]; if (!S) return null; const U = P.skinU || (P.skinU = skinU(THREE, S)); skinSheet(U); if (!o.geometry.attributes.aSk) skinLay(THREE, o, S); return U;
  }
  /* what a face's own materials lay in their shader, round the chapter's own light: `before` where the lids and the lashes stand, `after` the shapes themselves, last of all */
  function dress(P, o, m, made) {
    const fu = P.faceU || (P.faceU = lidU(THREE)), mouth = m.name === 'mouth', lid = m.name === 'lid', skin = m.name === 'face' && !!(o.geometry && o.geometry.attributes.uv1);
    if (lid) { o.renderOrder = -1;                   // (the lashes' cards blend: drawn first of everything that does, right on the skin they lie on)
      for (const t of [m.map, m.aoMap]) if (t) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; fu.lp.value = m.map; fu.ld.value = m.aoMap; if (m.aoMap && made) made(m.aoMap); m.aoMap = null; if (m.userData && Array.isArray(m.userData.lid)) fu.ll.value.fromArray(m.userData.lid); }      // (the lids' two sheets ride on this material: its colour map the paint, its occlusion slot the numbers. They end where they end: left to repeat, a sheet drawn small mixes its first row with its last, and both his brows had a row of bright dots across them, a pixel high, whenever he stood more than arm's length off: 24 Dec 2026)
    const lids = skin && lidLine(o.geometry, fu.lr.value), sk = lids && o.morphTargetInfluences ? skinFor(P, o) : null, half = lid && o.morphTargetDictionary && 'blinkHalf' in o.morphTargetDictionary ? o.morphTargetDictionary.blinkHalf : 4; let fx = null; const hq = o.morphTargetInfluences ? of(P) : null;
    if (o.morphTargetInfluences && o.geometry.morphAttributes.position && !(hq && hq.hd && o !== hq.q)) { fx = fxLay(THREE, o, { share: lids, blink: ['eyeBlinkLeft' in (o.morphTargetDictionary || {}) ? 'eyeBlinkLeft' : 'blink', 'eyeBlinkRight'] }); if (made) made(fx.U.t.value); }
    /* (the teeth stand in the lips' shade: lit as the face is, with nothing here to shade them, parted lips showed a white line. Their paint at half) */
    if (mouth) m.color.setScalar(o.userData && o.userData.real ? 0.62 : 0.46);
    const mq = mouth && K.skin ? of(P) : null, wm = mq && mq.mouth && mq.mouth.mesh === o ? Object.keys(WHO).find(w => WHO[w].P() === P) : null, mo = wm && K.skin.of[wm] ? P.skinMo || (P.skinMo = skMouthU(THREE, o, K.skin.of[wm])) : null;      // (whoever the chapter gives a skin has a mouth lit through the lips: surface.mjs)
    const part = !lid && !mouth, face = part && !!fx;      // (the skin, the face's own piece and the rest of the body: no dark dots at the edges of its paint: skin.mjs edgeHook)
    return { fu, mouth, lid, lids, fx, key: (fx ? fx.area ? 'fxa' : 'fx' : '') + (half !== 4 ? 'half' + half : '') + (sk ? 'sk' : '') + (mo ? 'mo' : '') + (part ? edgeKey(face) : ''), before(sh) { if (mo) skMouthHook(sh, mo, { lights: K.skin.lights || [] }); if (lids) lidHook.call(this, sh, fu); if (lid) lashHook.call(this, sh, fu, half); if (sk) skinHook(sh, sk, { lids: true, lights: K.skin.lights || [] }); }, after(sh) { if (part) edgeHook(THREE, sh, { face }); if (fx) fxHook(sh, fx, { lids }); } };
  }
  /* the whole of it on a landed body, for a chapter that lays nothing of its own on its people's materials */
  function join(P, made) {
    if (!P || !P.ready || !P.lv || !P.lv[0] || P.lv[0].joined) return; P.lv[0].joined = true; const G = P.glintU || (P.glintU = glintU(THREE));
    for (const o of P.lv[0]) for (const m of [].concat(o.material)) { if (!m || !m.isMeshStandardMaterial || m.userData.fcHook) continue; const prev = m.onBeforeCompile, pkey = m.customProgramCacheKey ? m.customProgramCacheKey() : '', D = dress(P, o, m, made), eye = !D.mouth && !D.lid && !!(o.morphTargetDictionary || D.lids);
      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); if (eye) glintHook(sh, G); D.before.call(this, sh); D.after(sh); }; m.customProgramCacheKey = () => 'fc' + D.key + (D.mouth ? 'M' : D.lid ? 'A' : D.lids ? 'L' : '') + (eye ? 'g' : '') + ':' + pkey; m.userData.fcHook = true; m.needsUpdate = true; }
  }
  /* where the lamp's point stands in each eye for this drawing: from the iris as it looks straight ahead and half of what the look has moved it since, a little aside and up AS THE LENS SEES IT (a man on his back has no other up) */
  const _lgA = V3(), _lgB = V3(), _lgM = new THREE.Matrix4();
  function light(cam) {
    const k = K.glint(), R = cam.matrixWorld.elements; for (const w in WHO) { const P = WHO[w].P(), F = P && P.face, G = P && P.glintU; if (!G) continue; G.k.value = 0; if (!P.ready || P.hidden || !P.group.visible || !F || !F.ir || !F.v || !P.head) continue;
      _lgM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); const p = F.q.geometry.attributes.position, a = 0.5 * F.v[FM.lookX], b = 0.5 * F.v[FM.lookY];
      for (let i = 0; i < 2; i++) { const j = F.ir[i], q = F.irMv[i]; _lgA.set(p.getX(j) + q[0] * a + q[3] * b, p.getY(j) + q[1] * a + q[4] * b, p.getZ(j) + q[2] * a + q[5] * b).applyMatrix4(_lgM); G.e.value[i].copy(_lgA).addScaledVector(_lgB.set(R[0], R[1], R[2]), 0.0019 * (K.glintSide || 1)).addScaledVector(_lgB.set(R[4], R[5], R[6]), 0.0013); }
      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]); } }
  /* the clocks: what a face does by itself never stands still, and a voice goes on, while a film waits for a choice or runs slow under a quick moment. `h`: how much longer than the film the wall has gone since the
     film began (nothing, always, where nobody tells the wall's time: a film stepped by a measure is a function of its own clock) */
  let WCLK = 0; const HELD = new Map();      // (one a person: with one for all of them, two people drawn by turns each found the other's, began it anew every picture, and both faces froze whenever a film stood still for a choice: 24 Dec 2026)
  const clock = (wdt) => { WCLK += Math.max(0, Math.min(0.5, wdt || 0)); };
  function heldAt(who, id, t, say) { let H = HELD.get(who); if (!H) HELD.set(who, H = { id: null, t: 0, w: 0, h: 0, at: new Map() }); const d = t - H.t; if (H.id !== id || d < -1e-4 || d > 0.6) { H.id = id; H.h = 0; H.at.clear(); } else H.h += Math.max(0, WCLK - H.w - Math.max(0, d) - 1e-9); H.t = t; H.w = WCLK; for (const l of say) if (t >= l.t && !H.at.has(l)) H.at.set(l, H.h); return H; }
  /* THE LIPS KEEP TIME WITH THE SOUND ITSELF (R187, 24 Dec 2026: "And the lips dont match and sync the voices"). A film's clock and a voice's are two clocks: the sound begins on the frame after its cue, a device lets it out a tenth of a second
     and more after it is told to (a phone's own buffers), and a slow stretch of pictures leaves the voice ahead. So where the engine can say how far into THIS voice the ear is now (main.js voiceAt), the lips go by that: taken whole as the line
     begins, then followed smoothly, so no lip ever jumps; with the sound off, or in a film stepped by a measure, by the film's clock as before */
  const EAR = new WeakMap();
  /* (`d`: how far the ear is from the film in this line: the lips'. `s`: the same for the PERFORMANCE, the brows and the turn of the head that came a second before the voice did: it cannot be put back with the lips as the sound begins (24 Dec 2026, build 179: by a phone's
     tenth of a second or an earphone's quarter, in one picture: a twitch of the brows and the corners at the first word of every second line, which no check and no film recorded with the sound off could show). It goes a little slower, or quicker, until it is with the voice:
     never under six tenths of its pace. `u`: where the film has the line at this very picture; worked out once a picture, however often the face asks. A film gone back, or shown a second time in one sitting: the line is heard anew; or the face it had ended on stood in the first picture of the second showing) */
  function byEar(l, u) { const k = l.src || l, a = K.voiceAt && l.key ? K.voiceAt(l.key) : null, on = a !== null && a !== undefined; let e = EAR.get(k); if (e && u < e.u - 0.05) { EAR.delete(k); e = undefined; } if (!e) { if (!on) return null; EAR.set(k, e = { d: a - u, s: 0, w: WCLK, u }); return e; }
    const dt = Math.max(0, WCLK - e.w), adv = u - e.u; if (dt === 0 && adv === 0) return e; if (on) { const d = a - u; e.d = Math.abs(d - e.d) > 0.3 ? d : e.d + (d - e.d) * Math.min(1, dt * 4); }
    const far = e.d - e.s; e.s = Math.abs(far) > 0.8 || dt === 0 ? e.d : e.s + Math.max(0.6 * dt, Math.min(1.4 * dt, dt + far * Math.min(1, dt * 3))) - adv; e.w = WCLK; e.u = u; return e; }
  /* a small turn of the head over whatever the pose and the look have made of it, in the face's own axes; given back with the look before the next pose (the chapter's lookBack) */
  function headBeat(P, h) {
    if (!P.head || !P.headRest || Math.abs(h[0]) + Math.abs(h[1]) + Math.abs(h[2]) < 0.02) return; if (!P.lkSave || !P.lkSave.on) K.lookSave(P);
    _fnQ.setFromEuler(_fnE.set(h[0] * D2R, h[1] * D2R, h[2] * D2R, 'YXZ')); _fnR.copy(P.headRest); P.head.quaternion.multiply(_fnR).multiply(_fnQ).multiply(_fnR.invert()); P.head.updateWorldMatrix(false, true);
  }
  /* where a point of the world stands against their face, from the head as it now stands, in the eyes' own turns (1: 18 degrees across, 14 up and down): what is far to the side is looked for with three fifths of the
     turn, what is behind not at all (R169's own reading), and in a bow, with the thing over the brow, the eyes rest. `since`: how long ago they turned to it; `near`: the nearest to straight ahead it has stood since. A thing to the side is looked at to the end of the eyes' reach; one that the body's own turn has carried off is let go, as people let it go
     (a man who walks in and turns to the desk does not go on looking at the doors behind his shoulder) */
  function eyesAsk(P, F, p, sure, since = 0, near = 9) {
    if (!p || F.hi < 0 || !(sure > 1e-3)) { F.ek = 0; return [0, 0]; }
    _fcM.multiplyMatrices(P.head.matrixWorld, F.q.skeleton.boneInverses[F.hi]).multiply(F.q.bindMatrix); _fcV.copy(F.eye).applyMatrix4(_fcM); _fcM.decompose(_fcP, _fcQ, _fcS); _fcD.set(p[0], p[1], p[2]).sub(_fcV); const _fcL = Math.hypot(_fcD.x, _fcD.z); _fcD.normalize().applyQuaternion(_fcQ.invert());
    const yw = Math.atan2(_fcD.x, _fcD.z), pt = Math.atan2(_fcD.y, Math.hypot(_fcD.x, _fcD.z)), aw = Math.abs(yw), k = sure * (1 - smo(c01((pt - 0.30) / 0.35))) * (1 - smo(c01((aw - 1.75) / 0.55))) * (1 - smo(c01((since - 0.4) / 0.6)) * smo(c01((aw - near - 0.42) / 0.45))); F.yw = yw; F.ek = k; return [Math.max(-1, Math.min(1, yw / 0.32)) * (1 - 0.4 * smo(c01((aw - 0.9) / 0.6))) * k, Math.max(-1, Math.min(0.5 + 0.5 * smo(c01(((p[1] - _fcV.y) / Math.max(1e-3, _fcL) - 0.02) / 0.06)), pt / 0.24)) * k]; }      // (what is no higher than their own eyes never rolls them up past half way: in a bow the eyes go down with the head. The half given back over three degrees, not at one height: her eyes went up five degrees in one picture as his face crossed it, 24 Dec 2026)
  /* PLAYED TO THE LENS (R180): an actor does less in a close shot and more on a stage. A real brow raise of 2.2 mm is 9 pixels of a phone where the face fills the picture and 2 where it is a fifth of its height, so a face small in the
     picture plays bigger than life, by the root of how much smaller, never more than `most`; from a third of the picture's height up it plays as it is. By the lens of the moment alone: a cut changes it with the picture, a push eases it */
  const _rcV = V3(), REACH = { full: 0.34, most: 1.45, tall: 0.23 }, reach = (P) => { const c = K.camera; if (!P.head || !c.fov) return 1; c.updateWorldMatrix(true, false); const E = c.matrixWorld.elements; _rcV.setFromMatrixPosition(P.head.matrixWorld); const d = Math.hypot(_rcV.x - E[12], _rcV.y - E[13], _rcV.z - E[14]), f = REACH.tall / Math.max(0.05, 2 * d * Math.tan(c.fov * D2R / 2)); return Math.max(1, Math.min(REACH.most, Math.sqrt(REACH.full / Math.max(1e-3, f)))); };
  /* DOES SOMEBODY ELSE'S HAND LIE OVER HERS IN THE PICTURE? (24 Dec 2026; a judge who did not know which picture was new: "his hand covers hers in the picture, so they look as if they hold hands"; Chad's R37 and R110: friends, nothing else.) The place her hands are held at (low before her, by her own height), and every other person's hand from the wrist to its end:
     how far apart the lens sees them, in heights of her own head at her own distance. Under one they touch in the picture */
  const overHands = (P, E, H, G) => { let m = 9; const up = H[13] - G[13], ax = G[12] + G[8] * 0.11 * up - E[12], ay = G[13] + 0.56 * up - E[13], az = G[14] + G[10] * 0.11 * up - E[14], d = Math.hypot(ax, ay, az); if (!(d > 0.05)) return m;
    for (const w in WHO) { const Q = WHO[w].P(); if (!Q || Q === P || !Q.trunk || !Q.group.visible || Q.hidden) continue; for (const x of Q.trunk.sh) { const a = x.hand.matrixWorld.elements, b = x.fore.matrixWorld.elements; for (let u = 0; u < 0.8; u += 0.35) { const bx = a[12] + (a[12] - b[12]) * u - E[12], by = a[13] + (a[13] - b[13]) * u - E[13], bz = a[14] + (a[14] - b[14]) * u - E[14], e = Math.hypot(bx, by, bz); if (e > 0.05) m = Math.min(m, Math.hypot(ax / d - bx / e, ay / d - by / e, az / d - bz / e) * d / 0.23); } } } return m; };
  /* HOW THEY ARE SEEN (24 Dec 2026, H-BODY; twenty pictures read full size): `close`, 0 to 1 as the head grows from a sixth to under a third of the picture's height: there the hips' shift is not seen and only carries the head out of the frame that was set for it; `round`, 0 with the lens before them, 1 from the side or behind: hands held low that look right from before them stand off them from the side, and an arm that opens on a word reaches out at whoever is there. Smooth in the lens, set at once by a cut */
  const SEEN = [0, 0, 0, 9], seenOf = (P) => { const c = K.camera; SEEN[0] = SEEN[1] = SEEN[2] = 0; SEEN[3] = 9; if (!P.head || !c.fov) return SEEN; c.updateWorldMatrix(true, false); const E = c.matrixWorld.elements, H = P.head.matrixWorld.elements, G = P.group.matrixWorld.elements, x = E[12] - G[12], z = E[14] - G[14], s = (a) => { a = Math.max(0, Math.min(1, a)); return a * a * (3 - 2 * a); }, share = REACH.tall / Math.max(0.05, 2 * Math.hypot(E[12] - H[12], E[13] - H[13], E[14] - H[14]) * Math.tan(c.fov * D2R / 2));
    SEEN[0] = s((share - 0.16) / 0.14); SEEN[2] = Math.abs(Math.atan2(x * G[10] - z * G[8], x * G[8] + z * G[10])) / D2R; SEEN[1] = s((SEEN[2] - 40) / 25); if (P.self && P.self.arms) SEEN[3] = overHands(P, E, H, G); return SEEN; };
  const FO = new Float64Array(M), FE = new Float64Array(11), BO = new Float64Array(12), CA = new Float64Array(6);
  /* the face laid on the body: the whole set where its file has it, the first eleven where it has not */
  function write(P, F, o, key, taken) {
    eleven(o, FE); if (F.hd) { const w = hdDrive(F.hd, o), J = F.q.morphTargetInfluences, X = F.q.userData.fx; FE[FM.blink] = w[F.hd.J.blink]; for (let i = 0; i < w.length; i++) J[i] = w[i]; if (X) fxSet(X, J); if (F.mouth) hdMouthSet(F.mouth, F.hd); if (P.skinMo) skMouthSet(P.skinMo, F.hd); if (F.lash) hdLash(F.hd, F.lash); }
    else F.ms.forEach((q) => { const J = q.morphTargetInfluences, X = q.userData.fx; for (let i = 0; i < 11; i++) J[i] = FE[i];
      if (X) { const h = J[4]; if (q.material && q.material.name === 'lid') J[4] = 4 * FE[0] * (1 - FE[0]); fxSet(X, J); J[4] = h; } });      // (the lashes' half way: lids.mjs lashHook)
    if (P.skinU) { const U = P.skinU; skinSheet(U); if (F.hi >= 0) skinTurn(U, P.head, F.q.skeleton.boneInverses[F.hi], F.q.bindMatrix, _skM); skinSet(U, o, P.skinC || [0, 0, 0, 0]); }
    if (P.faceU && P.faceU.b) { P.faceU.b.value = FE[FM.blink]; if (P.faceU.s) P.faceU.s.value = P.self ? P.self.shut : 1; } (P.fv = P.fv || new Float64Array(M)).set(o); F.v = F.v || new Float64Array(11); F.v.set(FE); F.key = key; F.tk = taken; if (API.tap) API.tap(P, F, o, key, taken);      // (what the motion check reads: tools/filmcheck/page.js, kind `face`; `tap`: a measure's own ear, nothing in the game sets it)
  }
  function drive(P, F, q, t, id, at, sure, cue) {
    const H = heldAt(P.key, id, t, q.say), live = t + H.h, hear = (l, u, own) => { const on = H.h - (H.at.has(l) ? H.at.get(l) : H.h), e = byEar(l, t - l.t + on); return u + on + (e ? own ? e.s : e.d : 0); }, cry = P.faceCry || 0, doze = P.faceDoze === true, taken = P.faceTaken || 0, shut = P.faceShut || 0, tears = P.faceTears || 0, S = K.film(); P.faceCry = P.faceTaken = P.faceShut = P.faceTears = 0; P.faceDoze = false; F.as = doze ? 1 : shut; F.cr = Math.max(cry, tears); P.group.updateWorldMatrix(true, true); const how = K.stance ? K.stance(P) : null, waited = (l) => H.h - (H.at.has(l) ? H.at.get(l) : H.h); bodyBack(P); if (!doze) { const h = headAt(P.self, q, t, hear), b = bodyAt(q, t, hear, BO), turn = !!(how && how.turn && P.headRest); if (turn && !(P.lkSave && P.lkSave.on)) K.lookSave(P); if (turn) { carryAt(P.self, q, t, CA); const br = breathAt(q, t); BO[3] += CA[0] + br; BO[4] += CA[0] + br; BO[0] -= 0.7 * br; if (P.self.level) { BO[3] = Math.min(0.8, BO[3]); BO[4] = Math.min(0.8, BO[4]); } } if (b || turn) bodyLay(THREE, P, BO, h, { t: live, id, seg: S.on ? S.seg : 'play', how, said: !!b, bow: turn ? CA[1] : 0, elbow: CA[2], forward: CA[3], hang: P.self.elbow, aside: P.self.aside, inward: P.self.inward, take: P.cur, leg: turn ? legAt(P.self, q, t) * (1 - 0.45 * Math.min(1, CA[4] / 1.5)) : 0, back: turn ? CA[4] : 0, arms: P.self.arms, held: turn ? CA[5] : 0, level: P.self.level, close: turn ? seenOf(P)[0] : 0, round: turn ? SEEN[1] : 0, side: SEEN[2], near: SEEN[3] }); headBeat(P, h); }
    /* (a big look has its blink on it, from a twentieth of a second into it: nearly always past 33 degrees, more often than not past 20 (Evinger 1994), never where they have just blinked or are about to) */
    if (P.ride && (P.ride.id !== id || t < P.ride.t - 0.06)) P.ride = null;
    const E = doze ? null : (() => { const y0 = F.yw, G0 = P.eyeG, seg = S.on ? S.seg : 'play', cut = !G0 || seg !== G0.seg || t < G0.t - 1e-4 || t - G0.t > 0.35, la = (sure > 0.5 || !at || !(sure > 1e-3)) && !(cry > 0 || tears > 0 || shut > 0 || taken > 0) && !(how && how.stand + how.sit + how.walk < 0.5) ? lookAway(q, t, waited) : null, cn = la ? cue + '~' + la.id : cue, since = cut ? 99 : G0.cue === cn ? t - G0.tc : 0, near = !cut && G0.cue === cn ? G0.near : 9, was = !cut && P.eyeAt ? eyesAsk(P, F, P.eyeAt, sure, since, near) : null, g = eyesAsk(P, F, at, sure, since, near), yb = Math.abs(F.yw || 0), _sd = la || P.eyeOff ? aside(P, F, la, g, was, !(sure > 1e-3) || !at) : 0, e = eyesGo(P, g[0], g[1], t, seg, cn, was, F.ek === undefined ? 1 : F.ek); e.near = Math.min(e.near, yb); P.eyeAt = at ? [at[0], at[1], at[2]] : null; if (e.went && y0 !== undefined) { const turn = Math.abs(Math.atan2(Math.sin(F.yw - y0), Math.cos(F.yw - y0))) / D2R; if (turn > 20 && (turn > 33 || chance(Math.round(t * 10), P.self.seed) < 0.6) && !blinkNear(P.self, q, t, live, 0.9, 0.4)) P.ride = { t: t + 0.05, id }; } return { x: (e.x + 0.018 * Math.sin(live * 0.83 + F.hi)) * 18, y: (e.y + 0.010 * Math.sin(live * 1.27 + F.hi)) * 12 }; })();
    face(P.self, q, t, { ride: P.ride ? P.ride.t : null, gain: reach(P), life: K.book().life || null, eyes: E || { x: 0, y: 0 }, heard: hear, live, gap: F.gap, over: cry > 0 && K.cry ? { w: cry, v: K.cry } : null, asleep: doze ? 1 : shut, taken, under: taken > 0 && F.murmur ? murmur(F.murmur, q, t, live, taken) : null }, FO);
    if (P.skinU) { const c = tintAt(q, t, K.book().feel, P.skinC || (P.skinC = [0, 0, 0, 0])); if (P.self.blood !== 1) for (let i = 0; i < 4; i++) c[i] *= P.self.blood; if (tears > 0) { c[2] = Math.max(c[2], 0.8 * tears); c[3] = Math.max(c[3], tears); } }
    let key = null, held = 0; for (const l of q.say) if (t >= l.t && t < l.t + (l.score ? l.score.secs : 2.5) + 0.25 && l.track) key = l.key; for (const l of q.say) if (l.score && l.score.blank && t > l.t - 1.4 && t < l.t + l.score.end + 1.6) held = 1; write(P, F, FO, key, held);
  }
  /* a look away (mix.mjs lookAway): their own few degrees over whatever they look at, to the side there is room for in an eye's reach; `was`, where the thing of a frame ago stands, carries the same while it is the same look, so the thing is held through a turning head while they look past it */
  function aside(P, F, la, g, was, free) {
    const y0 = free ? 0 : F.yw || 0, L = P.eyeOff; if (!la) { P.eyeOff = null; if (free) F.yw = 0; return; }
    if (!L || L.id !== la.id) P.eyeOff = { id: la.id, x: Math.abs(y0 / D2R + la.x) > 14 ? -la.x : la.x, y: la.y, n: 0 }; const O = P.eyeOff, put = (v) => { v[0] = Math.max(-1, Math.min(1, v[0] + O.x * D2R / 0.32)); v[1] = Math.max(-1, Math.min(0.6, v[1] + O.y * D2R / 0.24)); };
    if (was && O.n++) put(was); put(g); F.yw = g[0] * 0.32;      // (what they look at is their own now, and it is within reach)
  }
  /* a murmur that goes round for as long as they are held, giving way to whatever is said through them */
  function murmur(key, q, t, live, k) { const T = K.book().track(key); if (!T) return null; let m = 1; for (const l of q.say) if (l.track) { const u = t - l.t, s = l.track.secs; m = Math.min(m, u < -0.3 || u > s + 0.5 ? 1 : u < 0 ? -u / 0.3 : u > s ? (u - s) / 0.5 : 0); } const n = Math.max(1, T.secs - 0.4); return { track: T, u: ((live % n) + n) % n, k: 0.8 * k * m }; }
  const SCR = new WeakMap(), moodOf = (B, Q, T) => (Array.isArray(Q[0]) ? Q : [Q]).map(m => m.length > 2 ? { t: (T ? T[m[0]] : 0) + m[1], name: m[2], k: m[3], secs: m[4] || 0.9 } : { t: -1e4, name: m[0], k: m[1] }).filter(m => B.feel[m.name] && Number.isFinite(m.t));      // (the lines' file never came: a face with no mood, never a film that stops)
  /* a film's own: the script made once for each of its stretches (a list of looks is a stretch's own), from the film's times */
  function filmScript(who, T, name, L) {
    let m = SCR.get(T); if (!m) SCR.set(T, m = new Map()); const id = who + name, a = m.get(id) || []; if (!a.length) m.set(id, a); const old = a.find(s => s.seq === (L ? L.seq : null)); if (old) return old.q;
    const W = WHO[who], B = K.book(), say = [], hear = [], ends = []; for (const n in T) { const S = B.line(n); if (!S || !Number.isFinite(T[n])) continue; if (S.secs && !W.re.test(n)) ends.push(T[n] + S.secs); if (W.re.test(n)) say.push({ t: T[n], key: n, score: S, track: W.mute && W.mute.test(n) ? null : B.track(n), act: W.mute && W.mute.test(n) ? B.act(n, who) : B.act(n) }); else { const act = B.act(n, who); if (act || (S.hear && S.hear[who])) hear.push({ t: T[n], score: (S.hear && S.hear[who]) || { ev: [], pose: [], beat: [], blink: [] }, act }); } }
    for (const [at, dt, n, till] of ((K.says || {})[name] || [])) if (W.re.test(n) && Number.isFinite(T[at])) { const k = B.track(n); say.push({ t: T[at] + dt, key: n, score: B.line(n), track: till && k ? { ...k, secs: Math.min(k.secs, T[till] - T[at] - dt) } : k, act: till ? null : W.mute && W.mute.test(n) ? B.act(n, who) : B.act(n) }); }
    for (const b of B.beats) if (b.w === who && b.f === name && Number.isFinite(T[b.at])) say.push({ t: T[b.at] + b.dt, key: null, score: b.s, track: null });
    const Q = ((K.moods || {})[name] || {})[who] || ['calm', 0.4], q = ready({ apart: W.self.apart, say, hear, ends, mood: moodOf(B, Q, T), looks: K.place && !L ? undefined : false, look: L ? L.seq.map(([t, at]) => ({ t: t - 0.16, at, now: true })) : [{ t: -1e4, at: 'lens', now: true }], react: (K.film().starts || []).map(t => ({ t, name: 'startle', k: (K.startle || {})[who] == null ? 0.9 : K.startle[who] })), keep: K.keeps ? K.keeps(name, who, T) : [], air: K.airs ? K.airs(name, who, T) : [], known: true }, B.feels(who)); a.push({ seq: L ? L.seq : null, q }); return q;
  }
  const PL = {};      // (each person's own play: what they said and heard, whom they look at, the script it makes)
  const lens = () => { const E = K.camera.matrixWorld.elements; return [E[12], E[13], E[14]]; };
  /* the thing a line's own note has them look at now, where the chapter says where it stands */
  function spot(who, q, t) { const a = seen(q, t); return K.place && a && a !== 'lens' ? K.place(a, who) : null; }
  /* what they look at now, by its name: the look the eyes go to when it changes */
  function seen(q, t) { let a = null; for (const l of q.look) { if (l.t > t) break; a = l.at; } return a; }
  function film(who, T, t, name) {
    const W = WHO[who], P = W.P(); if (!P || !P.ready || P.hidden || !P.group.visible) return; const F = of(P); if (!F || !F.ms) return; P.self = W.self; const S = K.film(), L = S.eyesOn && S.eyesOn[who] && S.looks && S.looks[who] || null;
    const q = filmScript(who, T, name, L); F.murmur = W.murmur; drive(P, F, q, t, name, S.eyesOn && S.eyesOn[who] ? S.eyesOn[who]() : spot(who, q, t) || lens(), P.faceGaze != null ? P.faceGaze : K.gaze ? K.gaze(who, name, T, t) : 0.9, seen(q, t)); for (const w in PL) PL[w].film = true;
  }
  function wrap(films, names, end) {
    const put = (X, id, T) => { if (!X || !X.frame) return X; const f0 = X.frame; if (K.onFilm) K.onFilm(X, id); X.frame = (t) => { const r = f0.call(X, t); for (const w in WHO) film(w, T(), t, id); if (K.glint) light(K.camera); return r; }; return X; };
    const lay = (fn, nm) => (...a) => { const T = a.find(q => q && typeof q === 'object' && !(q instanceof Set) && !Array.isArray(q)) || {}; return put(fn(...a), nm === 'end' ? a[0] : nm, () => T); };
    for (const n of names) if (films[n]) { if (typeof films[n] === 'function') films[n] = lay(films[n], n); else put(films[n], n, K.times[n]); } if (end) end.end = lay(end.end, 'end');
  }
  const full = (P, d) => !!(P.lv[0] && P.lv[0].length) && d < (P.lvShown === 0 ? FAR * 1.07 : FAR);
  /* in play: every line heard, their own or another's, on the chapter's clock, and what they look at; each change a new script the face they have gives way to, eased */
  const pl = (who) => { const t = K.clock(), L = PL[who]; if (L && t > L.t - 0.5) { L.t = Math.max(L.t, t); return L; } return (PL[who] = { say: [], hear: [], look: [{ t: -1e4, at: 'lens', now: true }], tg: 'lens', q: null, film: true, n: 0, t }); };      // (play's clock gone back is another run of the chapter: what was said in the last one lay ahead of it still, and was mouthed again, without a voice, as its moment came round)
  function say(name) { const S = K.book().line(name), t = K.clock(); if (!S) return; for (const who in WHO) { const W = WHO[who]; if (!W.play) continue; const L = pl(who); if (W.re.test(name)) L.say.push({ t, key: name, score: S, track: W.mute && W.mute.test(name) ? null : K.book().track(name), act: W.mute && W.mute.test(name) ? K.book().act(name, who) : K.book().act(name) });      // (24 Dec 2026: a line only thought is never PLAYED as a spoken one: his lips are shut, and a talker's brows and nods over them were a man making faces at nothing)
    else { const act = K.book().act(name, who); if (act || (S.hear && S.hear[who])) L.hear.push({ t, score: (S.hear && S.hear[who]) || { ev: [], pose: [], beat: [], blink: [] }, act }); else continue; } L.q = null; } }
  function play() { for (const who in WHO) if (WHO[who].play) playOne(who); if (K.glint) light(K.camera); }
  function playOne(who) {
    const W = WHO[who], P = W.P(), L = pl(who); if (!P || !P.ready) return; const E = lens(), near = !P.hidden && P.lv[0] && Math.hypot(P.group.position.x - E[0], P.group.position.z - E[2]) < (P.faceNear ? FAR * 1.07 : FAR);
    if (near && P.force == null) { P.force = 0; P.faceNear = true; } else if (!near && P.faceNear) { P.force = null; P.faceNear = false; }
    if (!near) return; const F = of(P); if (!F || !F.ms) return; P.self = W.self; const t = K.clock(), g = P.gaze && P.gaze.target, tg = g && g !== 'lens' ? g : 'lens', B = K.book();
    { const M0 = (K.moods || {}).play || {}, Q = typeof M0 === 'function' ? M0(who) : M0[who]; if (Q && Q !== L.Q && String(Q) !== String(L.Q)) { if (L.Q) { L.mood = [...(L.mood || moodOf(B, L.Q)).slice(-1), { t, name: Q[0], k: Q[1], secs: 1.4 }].filter(m => B.feel[m.name]); L.q = null; } L.Q = Q; } }
    if (tg !== L.tg) { L.tg = tg; const at = tg === 'lens' ? 'lens' : 'spot' + L.n++; L.look.push({ t, at, now: true }); if (L.look.length > 6) L.look.shift(); L.q = null; }
    if (!L.q || L.film) { const old = (l) => t - l.t < 14; L.say = L.say.filter(old); L.hear = L.hear.filter(old); L.q = ready({ apart: W.self.apart, say: L.say, hear: L.hear, mood: L.mood || moodOf(B, L.Q || ['calm', 0.4]), looks: K.place ? undefined : false, look: L.look, enter: P.fv ? { t, v: Float64Array.from(P.fv), secs: L.film ? 0.6 : 0.35 } : null }, B.feels(who)); L.film = false; }
    F.murmur = W.murmur; drive(P, F, L.q, t, 'play', tg === 'lens' ? spot(who, L.q, t) || E : tg, 0.92, seen(L.q, t));
  }
  const API = { of, dress, join, light, clock, film, wrap, full, say, play, write, drive, eyesAsk, lidU: () => lidU(THREE), bodyBack, tap: null }; return API;
}
