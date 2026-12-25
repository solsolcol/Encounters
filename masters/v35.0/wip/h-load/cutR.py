# cutR.py <tree> : NOTHING ON THE TITLE LONGER THAN A TOUCH CAN BEAR (after N M U L W G Q): the same work in pieces found out by the clock, a few things a piece in a room of their own, big pictures sent up a strip at a time, the chip waited for without holding the page
from cutlib import *
s=get('src/main.js')
# ---- 1. the room for a few things, the pace, the chip waited for, a picture by strips
s=rep(s,"/* (what has a drawing of its own to do as it is drawn: always in a draw of the whole world, never in a piece of it) */\n","""/* v34.0 · THE TITLE STILL ANSWERS (24 Dec 2026). What the title does while it is read must never keep a finger waiting: so its pieces are cut to about a hundredth of a second of the device it runs on, whatever that is: how many things that is, is found out as it goes (warmPace). (What cannot be cut stays longer: one big picture, one shot of a film.)
   A ROOM FOR A FEW THINGS (roomOf): the world's own lights, fog and air, and of its things only these. What three draws of it is drawn by the very programs the world's own drawing asks for (they are chosen by the light, the air and the thing), and nothing else is walked through, moved or hidden for
   it: a drawing of the whole world with all but ten things masked costs a slow phone thirty thousandths before anything is drawn.
   THE CHIP IS WAITED FOR WITHOUT HOLDING THE PAGE (gpuCalm): a question put to it (is this program sound, where are its numbers) is answered only after everything it has been given to do, and the page stands still meanwhile; so it is given time to finish first, asked by a flag it raises.
   A PICTURE GOES UP WHOLE, one at a time: a strip of one already unpacked costs the browser a copy of all of it (measured: eight strips 270 thousandths where the whole is 90) */
const warmPace = (n = 6, most = 24) => ({ n, took(ms) { this.n = Math.max(1, Math.min(most, Math.round(this.n * Math.max(0.3, Math.min(1.6, 11 / Math.max(0.5, ms)))))); } });
const _room = new THREE.Scene(); _room.matrixWorldAutoUpdate = false;
const lightsNow = () => { const L = []; scene.traverseVisible(o => { if (o.isLight) L.push(o); }); return L; };
function roomOf(some, lights) { _room.fog = scene.fog; _room.environment = scene.environment; _room.environmentIntensity = scene.environmentIntensity; _room.environmentRotation.copy(scene.environmentRotation); _room.children = lights.concat(some); return _room; }
/* a few things drawn into one pixel, or (`deep`) for the soft focus into a target of its own */
function roomDraw(some, lights, deep = false) {
  const cull = [], hid = [], sm = renderer.shadowMap, au = sm.autoUpdate, nu = sm.needsUpdate, clr = renderer.autoClear, prev = renderer.getRenderTarget(), sc = renderer.getScissorTest(), cc = deep ? renderer.getClearColor(new THREE.Color()) : null, ca = deep ? renderer.getClearAlpha() : 0;
  if (deep) { some = some.filter(o => !focusLeaves(o)); if (!some.length) return; if (!focus.mat) focus.mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); if (!focus.room) focus.room = new THREE.WebGLRenderTarget(2, 2); }
  const talk = deep ? some.filter(focusFace) : [], paint = talk.map(o => { const m = o.material; o.material = FACES.fxDepth(THREE, o); return m; });      // (a talking face stands in the depth by a material of its own: focusSkins)
  for (const o of some) { if (o.frustumCulled) { o.frustumCulled = false; cull.push(o); } if (!o.visible) { o.visible = true; hid.push(o); } }
  try { sm.autoUpdate = false; sm.needsUpdate = false; renderer.autoClear = true; roomOf(some, lights);
    if (deep) { _room.overrideMaterial = focus.mat; renderer.setScissorTest(false); renderer.setRenderTarget(focus.room); } else { renderer.setScissor(0, 0, 1, 1); renderer.setScissorTest(true); }
    renderer.render(_room, camera);
  } catch { /* a warm drawing that fails costs a hitch later, never the chapter */ }
  finally { talk.forEach((o, i) => { o.material = paint[i]; }); _room.overrideMaterial = null; _room.children = []; for (const o of cull) o.frustumCulled = true; for (const o of hid) o.visible = false; sm.autoUpdate = au; sm.needsUpdate = nu; renderer.autoClear = clr; renderer.setRenderTarget(prev); renderer.setScissorTest(deep ? sc : false); if (deep) renderer.setClearColor(cc, ca); }
}
const focusLeaves = (o) => { const ms = Array.isArray(o.material) ? o.material : [o.material]; return o.isSprite || o.isPoints || o.isLine || hasOwn(o, 'onBeforeRender') || ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending)); };
async function gpuCalm(R, most = 4000) {
  const gl = renderer.getContext(); let f = null; try { f = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null; gl.flush(); } catch { /* a lost context */ } if (!f) return;
  const t = performance.now(); for (;;) { await warmRest(R, true); if (R.dead || R.hurry || performance.now() - t > most) break; let st = 0; try { st = gl.getSyncParameter(f, gl.SYNC_STATUS); } catch { break; } if (st === gl.SIGNALED || !st) break; } try { gl.deleteSync(f); } catch { /* gone with its context */ }
}
/* what a new program must be asked before the first thing is drawn with it (is it sound, where are its numbers), asked of a few at a time; and each body's own ball, which the first draw it is in measures, likewise */
const _known = new WeakSet();
async function progsKnown(R) {
  for (let q = 0; q < 300 && !renderer.info.programs.every(P => P.isReady()); q++) { await warmRest(R, true); if (R.dead || R.hurry) return; }
  await gpuCalm(R); for (const P of renderer.info.programs.slice()) { if (R.dead || R.hurry) return; if (_known.has(P)) continue; _known.add(P); try { P.getUniforms(); P.getAttributes(); } catch { /* the drawing says it */ } await warmRest(R); }
}
async function ballsKnown(R, L) { for (const o of L) if (o.isSkinnedMesh && o.boundingSphere === null) { if (R.dead || R.hurry) return; try { o.computeBoundingSphere(); } catch { /* the drawing says it */ } await warmRest(R); } }
/* (what has a drawing of its own to do as it is drawn: always in a draw of the whole world, never in a piece of it) */
""")
# ---- 2. the pieces
a=s.index("async function warmPieces(R, within, k0, k1) {\n"); b=s.index("/* (whoever asks for a warm with nobody's run to join,",a)
s=s[:a]+"""async function warmPieces(R, within, k0, k1) {
  const L = [], own = [], at = (u) => warmAt(R, k0 + (k1 - k0) * u); scene.traverse(o => { if (warmDrawn(o)) (hasOwn(o, 'onBeforeRender') ? own : L).push(o); });
  const tgt = vis.decl ? new THREE.WebGLRenderTarget(1, 1) : null, run = within || ((f) => { f(); return true; });
  let li = null;      // (the lights that shine in the state being warmed: which they are is looked up once)
  const all = async (f, u0, u1, L_ = L) => { const P = warmPace(); for (let i = 0; i < L_.length;) { const some = L_.slice(i, i + P.n), t = performance.now(); run(() => f(some, li || (li = lightsNow()))); P.took(performance.now() - t); i += some.length; at(u0 + (u1 - u0) * i / L_.length); await warmRest(R, true); if (R.dead || R.hurry) return false; } return true; };
  try {
    scene.updateMatrixWorld();
    if (!await all((some, li) => { const prev = renderer.getRenderTarget(); for (const t of tgt ? [null, tgt] : [null]) { renderer.setRenderTarget(t); try { renderer.compile(roomOf(some, li), camera); } catch { /* the drawing makes it */ } finally { _room.children = []; } } renderer.setRenderTarget(prev); }, 0, 0.3, L.concat(own))) return false;      // (every thing's, what draws a picture of its own as well: a program is asked for without calling anything of theirs; the finale's road in the rain had none for the light its lobby is played in, and it was made under the card)
    await progsKnown(R); await ballsKnown(R, L); if (R.dead || R.hurry) return false;
    if (renderer.shadowMap.enabled && (li || (li = lightsNow())).some(o => o.castShadow && o.shadow && !o.shadow.map)) run(() => { warmGeometry(renderer, scene, camera, OPT.warmTiny, true, new Set()); });      // (a light with no shadow map yet has its map made first: warmGeometry's own word on why)
    if (!await all((some, li) => roomDraw(some, li), 0.3, 0.8)) return false;
    if (focusAsked() && !await all((some, li) => roomDraw(some, li, true), 0.8, 1)) return false;
    return true;
  } finally { if (tgt) tgt.dispose(); }
}
"""+s[b:]
# ---- 3. the pictures
s=rep(s,"let i = 0; for (const t of tex) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } warmAt(R, 0.2 * ++i / tex.size); await warmRest(R); if (R.dead) return false; } }\n","let i = 0; for (const t of tex) { if (R.hurry) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } } else { try { renderer.initTexture(t); } catch { /* as above */ } if (i % 6 === 5) await gpuCalm(R); } warmAt(R, 0.2 * ++i / tex.size); await warmRest(R, !R.hurry); if (R.dead) return false; } if (!R.hurry) await gpuCalm(R); }\n")
# ---- 4. a shot's posing and its drawing parted, what is new in it drawn a few things at a time first
s=rep(s,"async function prerollRun(R = null) {\n","""/* (on the title: what is new in this staging a few things at a time, each in the light of the moment, and then the shot as the curtain draws it, with nothing new left in it but what draws a picture of its own) */
async function prerollSlow(R, it, all) {
  const t0 = performance.now(), gone = async () => { await warmRest(R); return R.dead || R.hurry || pre.it !== it; }; scene.updateMatrixWorld(); if (await gone()) return true; if (focus.on) focus.k = focus.to; const br = scene.onBeforeRender; try { br.call(scene, renderer, scene, camera, null); } catch { /* the drawing says it */ } if (await gone()) return true;
  const oi = OPT.instCull, os = OPT.sphereCull; let some = null; OPT.instCull = false; OPT.sphereCull = false; try { cullInstances(camera, false); if (!prerollFresh()) { if (all) return false; } else some = _prNew.filter(o => !hasOwn(o, 'onBeforeRender')); } finally { OPT.instCull = oi; OPT.sphereCull = os; _prNew.length = 0; _prOld.length = 0; }
  if (await gone()) return true;
  if (some && some.length) { const deep = !!grade.decl && focusLive(), li = lightsNow(); for (const d of deep ? [false, true] : [false]) { const P = warmPace(); let t = t0; for (let i = 0; i < some.length;) { const q = some.slice(i, i + P.n), t1 = performance.now(); if (t1 - t > 8) { await warmRest(R, true); if (R.dead || R.hurry || pre.it !== it) return true; } const t2 = performance.now(); roomDraw(q, li, d); t = 0; P.took(performance.now() - t2); i += q.length; } }
    await warmRest(R, true); if (R.dead || R.hurry || pre.it !== it) return true; }
  return prerollDraw(all);
}
async function prerollRun(R = null) {
""")
s=rep(s,"        let drawn = true; try { drawn = prerollDraw(r.value === 'all'); } catch (err) { console.warn('preroll: a shot could not be drawn', err); }\n","""        let drawn = true; const slow = R && !R.hurry && OPT.preSkip; if (slow) { await warmRest(R); if (pre.it !== it) break; }
        try { drawn = slow ? await prerollSlow(R, it, r.value === 'all') : prerollDraw(r.value === 'all'); } catch (err) { console.warn('preroll: a shot could not be drawn', err); }
        if (pre.it !== it) break;
""")
# ---- 5. let go a few at a time
s=rep(s,"""function aheadDrop() {
  const n0 = renderer.info.programs.length; for (const S of ahead.made.values()) for (const st of S.values()) st.dispatchEvent({ type: 'dispose' });
""","""async function aheadRelease(R) { const L = []; for (const S of ahead.made.values()) for (const st of S.values()) L.push(st); const P = warmPace(20, 400); for (let i = 0; i < L.length;) { const t = performance.now(), n = P.n; for (let j = 0; j < n && i < L.length; j++) L[i++].dispatchEvent({ type: 'dispose' }); P.took(performance.now() - t); await warmRest(R, true); if (R.hurry || R.dead) return; } }      // (on the title: a few at a time; what is left goes with aheadDrop, which finds the rest gone)
function aheadDrop() {
  const n0 = renderer.info.programs.length; for (const S of ahead.made.values()) for (const st of S.values()) st.dispatchEvent({ type: 'dispose' });
""")
# ---- 6. what was drawn is written down a few at a time; what the title let go of
s=rep(s,"""    const seen = new WeakMap(); for (const root of [scene, vmScene]) root.traverse(o => { if (warmDrawn(o)) seen.set(o, warmLookOf(o)); });
    warm.done = """,""" return warmWritten(R); }).then(seen => { if (!seen) return false;
    warm.done = """)
s=rep(s,"function warmBegin(items, hurry) {\n","""/* (every thing that stands now with the look it was drawn in; under a curtain at once, on the title a few at a time) */
async function warmWritten(R) { const seen = new WeakMap(), L = []; for (const root of [scene, vmScene]) root.traverse(o => { if (warmDrawn(o)) L.push(o); }); const P = warmPace(60, 2000); for (let i = 0; i < L.length;) { const t = performance.now(), n = R.hurry ? L.length : P.n; for (let j = 0; j < n && i < L.length; j++, i++) seen.set(L[i], warmLookOf(L[i])); P.took(performance.now() - t); if (i < L.length) { await warmRest(R, true); if (R.dead) return null; } } if (!R.hurry && OPT.askAhead && ahead.stage === R.stage) { await aheadRelease(R); if (R.dead) return null; } return seen; }
function warmBegin(items, hurry) {
""")
s=rep(s,"  if (!now && performance.now() - R.t < (R.hurry ? 90 : 28)) return null;","  if (!now && performance.now() - R.t < (R.hurry ? 90 : 12)) return null;")
s=rep(s,"  if (sliced && typeof stage.warmPasses === 'function') { const it =","  if (sliced && typeof stage.warmPasses === 'function') { await progsKnown(R); if (R.dead) return false; const it =")
s=rep(s,"""    scene.updateMatrixWorld();
    vmScene.updateMatrixWorld();
    if (PEOPLE.any) PEOPLE.covered();
    smear.at = -1; ""","""    /* (v34.0: on the title nobody looks through them: every place of a world of ten thousand things worked out again at every frame was forty thousandths of a slow phone's, before the button was looked at. Four times a second there; the moment START is pressed, every frame) */
    if (state !== 'title' || !OPT.titleWarm || !(performance.now() - coveredAt < 250)) { coveredAt = performance.now(); scene.updateMatrixWorld(); vmScene.updateMatrixWorld(); }
    if (PEOPLE.any) PEOPLE.covered();
    smear.at = -1; """)
s=rep(s,"let forceDraw = 0;\n","let forceDraw = 0, coveredAt = -1e9;\n")
put('src/main.js',s)
# ---- 6b. the pictures a paint of its own holds; and the unpacked pictures let go a few at a time
s=get('src/main.js')
s=rep(s,"for (const root of [scene, vmScene]) root.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) for (const k in m) { const v = m[k]; if (v && v.isTexture) tex.add(v); } });\n    let i = 0;","for (const root of [scene, vmScene]) root.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) { for (const k in m) { const v = m[k]; if (v && v.isTexture) tex.add(v); } const U = m && m.uniforms; if (U) for (const k in U) { const v = U[k] && U[k].value; if (v && v.isTexture && !v.isRenderTargetTexture && !v.isVideoTexture) tex.add(v); } } });      // (a paint of its own keeps its pictures among its numbers)\n    let i = 0;")
s=rep(s,"function picsFree() {\n  if (!picsOn() || PICS.hold) return 0;\n","function picsFree() { const it = picsFreeing(); for (;;) { const r = it.next(); if (r.done) return r.value; } }\n/* (v34.0: on the title a few at a time, its button to answer meanwhile; anything that lands or leaves on the way, and the rest is left for the next time) */\nasync function picsFreeSlow() { const it = picsFreeing(), seq = loadSeq, st = stage; let t = performance.now(); for (;;) { if (it.next().done || loadSeq !== seq || stage !== st) return; if (state === 'title' && performance.now() - t > 9) { await new Promise(r => setTimeout(r, 8)); t = performance.now(); } } }\nfunction* picsFreeing() {\n  if (!picsOn() || PICS.hold) return 0;\n")
s=rep(s,"mine.then(ok => { if (state === 'title') pre.intro = false; if (!ok) return titleWork(); try { picsFree(); } catch {} if (OPT.askAhead)","mine.then(async ok => { if (state === 'title') pre.intro = false; if (!ok) return titleWork(); try { await picsFreeSlow(); } catch {} if (OPT.askAhead)")
s=rep(s,"  add(scene); add(vmScene);\n  /* (never a picture the hands' pass draws","  add(scene); yield; add(vmScene);\n  /* (never a picture the hands' pass draws")
s=rep(s,"    try { img.close(); } catch {}\n    PICS.freed.add(src); n++;\n","    try { img.close(); } catch {}\n    PICS.freed.add(src); n++; yield;\n")
put('src/main.js',s)
# ---- 7. the finale: its mirrors' passes with a room of their own
def both(part,pairs):
    for p in ('masters/v33.0/parts/'+part,'src/chapters/e5/e5c5.js'):
        if not os.path.exists(R+p): continue
        t=get(p)
        for a,b in pairs: t=rep(t,a,b)
        put(p,t)
both('b_world.js',[("          for (let i = 0; i < L.length; i += 40) { mwAll(r, sc, cam, bare, new Set(L.slice(i, i + 40)), onto); yield; } if (!bare || onto === 2) mwSeen.add(key); }\n","          const li = []; sc.traverseVisible(o => { if (o.isLight && (!bare || o.isAmbientLight)) li.push(o); }); let n = 6; for (let i = 0; i < L.length;) { const t = performance.now(), some = L.slice(i, i + n); mwFew(r, sc, cam, bare, some, onto, li); i += some.length; n = Math.max(1, Math.min(24, Math.round(n * Math.max(0.3, Math.min(1.6, 11 / Math.max(0.5, performance.now() - t)))))); yield; } if (!bare || onto === 2) mwSeen.add(key); }\n"),
 ("      const mwMirror = (r, sc, M0) => {","""      /* (v34.0) a few things of the scene alone, in its own lights (or in none), fog and air, in a room of their own: the programs are the scene's own, and nothing else is walked through for them (main.js roomOf) */
      const mwRoom = new THREE.Scene(); mwRoom.matrixWorldAutoUpdate = false;
      const mwFew = (r, sc, cam, bare, some, onto, li) => {
        const hid = [], cull = [], prevT = r.getRenderTarget(), sci = r.getScissorTest(), sv = new THREE.Vector4(), prevAuto = r.shadowMap.autoUpdate; r.getScissor(sv);
        for (const o of some) { if (!o.visible) { hid.push(o); o.visible = true; } if (o.frustumCulled) { cull.push(o); o.frustumCulled = false; } }
        mwRoom.fog = sc.fog; mwRoom.environment = sc.environment; mwRoom.environmentIntensity = sc.environmentIntensity; mwRoom.environmentRotation.copy(sc.environmentRotation); mwRoom.children = li.concat(some); r.shadowMap.autoUpdate = false; MIR.busy = true;
        try { if (onto & 1) { r.setRenderTarget(mwT); r.render(mwRoom, cam); } if (bare && (onto & 2)) { r.setRenderTarget(null); r.setScissorTest(true); r.setScissor(0, 0, 1, 1); r.render(mwRoom, cam); } }
        finally { mwRoom.children = []; r.setScissor(sv); r.setScissorTest(sci); r.setRenderTarget(prevT); MIR.busy = false; r.shadowMap.autoUpdate = prevAuto; for (const o of hid) o.visible = false; for (const o of cull) o.frustumCulled = true; const vp = cam && cam.viewport; if (vp !== undefined) r.state.viewport(vp); }
      };
      const mwMirror = (r, sc, M0) => {""")])
print('R laid')
