# cutR.py <tree> : NOTHING ON THE TITLE LONGER THAN A TOUCH CAN BEAR (after N M U L W G Q): the same work in pieces found out by the clock, a few things a piece in a room of their own, big pictures sent up a strip at a time, the chip waited for without holding the page
from cutlib import *
s=get('src/main.js')
# ---- 1. the room for a few things, the pace, the chip waited for, a picture by strips
s=rep(s,"/* (what has a drawing of its own to do as it is drawn: always in a draw of the whole world, never in a piece of it) */\n","""/* v34.0 · THE TITLE STILL ANSWERS (24 Dec 2026). What the title does while it is read must never keep a finger waiting: so no piece of it is longer than about fifteen thousandths of a second on the device it runs on, whatever that is; how many things that is, is found out as it goes (warmPace).
   A ROOM FOR A FEW THINGS (roomOf): the world's own lights, fog and air, and of its things only these. What three draws of it is drawn by the very programs the world's own drawing asks for (they are chosen by the light, the air and the thing), and nothing else is walked through, moved or hidden for
   it: a drawing of the whole world with all but ten things masked costs a slow phone thirty thousandths before anything is drawn.
   THE CHIP IS WAITED FOR WITHOUT HOLDING THE PAGE (gpuCalm): a question put to it (is this program sound, where are its numbers) is answered only after everything it has been given to do, and the page stands still meanwhile; so it is given time to finish first, asked by a flag it raises.
   A BIG PICTURE GOES UP A STRIP AT A TIME (picStrips): one of four million points holds a slow phone's page for a tenth of a second and more. The same bytes to the same place, proved on this device before the first (stripsTrue): where a browser cuts a strip otherwise than it cuts the whole, whole they go */
const warmPace = (n = 6, most = 80) => ({ n, took(ms) { this.n = Math.max(1, Math.min(most, Math.round(this.n * Math.max(0.3, Math.min(1.8, 14 / Math.max(0.5, ms)))))); } });
const _room = new THREE.Scene(); _room.matrixWorldAutoUpdate = false;
const lightsNow = () => { const L = []; scene.traverseVisible(o => { if (o.isLight) L.push(o); }); return L; };
function roomOf(some, lights) { _room.fog = scene.fog; _room.environment = scene.environment; _room.environmentIntensity = scene.environmentIntensity; _room.environmentRotation.copy(scene.environmentRotation); _room.children = lights.concat(some); return _room; }
/* a few things drawn into one pixel, or (`deep`) for the soft focus into a target of its own */
function roomDraw(some, lights, deep = false) {
  const cull = [], hid = [], sm = renderer.shadowMap, au = sm.autoUpdate, nu = sm.needsUpdate, clr = renderer.autoClear, prev = renderer.getRenderTarget(), sc = renderer.getScissorTest(), cc = deep ? renderer.getClearColor(new THREE.Color()) : null, ca = deep ? renderer.getClearAlpha() : 0;
  if (deep) { some = some.filter(o => !focusLeaves(o)); if (!some.length) return; if (!focus.mat) focus.mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); if (!focus.room) focus.room = new THREE.WebGLRenderTarget(2, 2); }
  for (const o of some) { if (o.frustumCulled) { o.frustumCulled = false; cull.push(o); } if (!o.visible) { o.visible = true; hid.push(o); } }
  try { sm.autoUpdate = false; sm.needsUpdate = false; renderer.autoClear = true; roomOf(some, lights);
    if (deep) { _room.overrideMaterial = focus.mat; renderer.setScissorTest(false); renderer.setRenderTarget(focus.room); } else { renderer.setScissor(0, 0, 1, 1); renderer.setScissorTest(true); }
    renderer.render(_room, camera);
  } catch { /* a warm drawing that fails costs a hitch later, never the chapter */ }
  finally { _room.overrideMaterial = null; _room.children = []; for (const o of cull) o.frustumCulled = true; for (const o of hid) o.visible = false; sm.autoUpdate = au; sm.needsUpdate = nu; renderer.autoClear = clr; renderer.setRenderTarget(prev); renderer.setScissorTest(deep ? sc : false); if (deep) renderer.setClearColor(cc, ca); }
}
const focusLeaves = (o) => { const ms = Array.isArray(o.material) ? o.material : [o.material]; return o.isSprite || o.isPoints || o.isLine || hasOwn(o, 'onBeforeRender') || ms.some(m => m && (m.transparent || m.depthWrite === false || m.blending !== THREE.NormalBlending)); };
async function gpuCalm(R, most = 4000) {
  const gl = renderer.getContext(); let f = null; try { f = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null; gl.flush(); } catch { /* a lost context */ } if (!f) return;
  const t = performance.now(); for (;;) { await warmRest(R, true); if (R.dead || R.hurry || performance.now() - t > most) break; let st = 0; try { st = gl.getSyncParameter(f, gl.SYNC_STATUS); } catch { break; } if (st === gl.SIGNALED || !st) break; } try { gl.deleteSync(f); } catch { /* gone with its context */ }
}
/* `f` run with the picture three is about to send up caught on its way: { call, mip } (its arguments, and whether smaller copies are to be made of it) */
function picCaught(im, f) { const gl = renderer.getContext(), got = { call: null, mip: 0, times: 0 }, up = gl.texSubImage2D, mk = gl.generateMipmap; gl.texSubImage2D = function (...a) { if (a.length === 7 && a[6] === im) { got.call = a; got.times++; } else up.apply(gl, a); }; gl.generateMipmap = function (t) { if (got.call) got.mip = t; else mk.call(gl, t); }; try { f(); } finally { delete gl.texSubImage2D; delete gl.generateMipmap; } return got; }
const PIXS = ['UNPACK_FLIP_Y_WEBGL', 'UNPACK_PREMULTIPLY_ALPHA_WEBGL', 'UNPACK_ALIGNMENT', 'UNPACK_COLORSPACE_CONVERSION_WEBGL'];
function stripUp(gl, c, im, keep, y, h) { const was = PIXS.map(k => gl.getParameter(gl[k])); PIXS.forEach((k, i) => gl.pixelStorei(gl[k], keep[i])); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y); try { gl.texSubImage2D(c[0], c[1], 0, keep[0] && !(typeof ImageBitmap === 'function' && im instanceof ImageBitmap) ? im.height - y - h : y, im.width, h, c[4], c[5], im); } finally { gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0); PIXS.forEach((k, i) => gl.pixelStorei(gl[k], was[i])); } }
async function picStrips(t, R) {
  const im = t.image, gl = renderer.getContext(), P = renderer.properties.get(t), kind = typeof ImageBitmap === 'function' && im instanceof ImageBitmap ? 0 : typeof HTMLCanvasElement === 'function' && im instanceof HTMLCanvasElement ? 1 : -1;
  if (kind < 0 || !(im.width * im.height > 6e5) || t.isRenderTargetTexture || t.mipmaps.length || t.isDataTexture || t.isCubeTexture || (P.__version === t.version && P.__webglTexture) || R.hurry || !stripsTrue(kind, !!t.flipY)) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } return; }
  const got = picCaught(im, () => { try { renderer.initTexture(t); } catch { /* as above */ } }), c = got.call; if (!c || got.times !== 1) { if (c) { renderer.state.bindTexture(c[0], P.__webglTexture); gl.texSubImage2D(...c); if (got.mip) gl.generateMipmap(got.mip); } return; }
  const keep = PIXS.map(k => gl.getParameter(gl[k])), pace = warmPace(Math.max(16, Math.round(2e5 / im.width)), im.height);
  for (let y = 0; y < im.height;) { const h = R.hurry ? im.height - y : Math.min(im.height - y, pace.n), t0 = performance.now(); renderer.state.bindTexture(c[0], P.__webglTexture); try { stripUp(gl, c, im, keep, y, h); } catch { /* as above */ } pace.took(performance.now() - t0); y += h; if (R.dead && y < im.height) { /* the world is going: nobody will look at it */ return; } if (y < im.height) await warmRest(R, true); }
  if (got.mip) { renderer.state.bindTexture(c[0], P.__webglTexture); gl.generateMipmap(got.mip); }
}
/* (a small picture sent whole and in strips, and read back: the same? once for each kind of picture and each way up) */
const _strips = {};
function stripsTrue(kind, flip) {
  const k = kind * 2 + (flip ? 1 : 0); if (k in _strips) return _strips[k]; _strips[k] = false;
  try { const gl = renderer.getContext(), W = 9, H = 7, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'), D = g.createImageData(W, H); for (let i = 0; i < W * H; i++) { D.data[i * 4] = i * 4 % 256; D.data[i * 4 + 1] = i * 7 % 256; D.data[i * 4 + 2] = i * 13 % 256; D.data[i * 4 + 3] = 255; } g.putImageData(D, 0, 0);
    let im = cv; if (kind === 0) { if (typeof OffscreenCanvas !== 'function') return false; const oc = new OffscreenCanvas(W, H), og = oc.getContext('2d'); og.putImageData(D, 0, 0); im = oc.transferToImageBitmap(); }
    const keep = [flip, false, 4, gl.NONE], read = (strips) => { const tx = gl.createTexture(), fb = gl.createFramebuffer(), u = new Uint8Array(W * H * 4), c = [gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE]; renderer.state.bindTexture(gl.TEXTURE_2D, tx); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, H); for (let y = 0; y < H;) { const h = strips ? Math.min(3, H - y) : H; stripUp(gl, c, im, keep, y, h); y += h; }
      const was = gl.getParameter(gl.FRAMEBUFFER_BINDING); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tx, 0); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, u); gl.bindFramebuffer(gl.FRAMEBUFFER, was); renderer.state.unbindTexture(); gl.deleteFramebuffer(fb); gl.deleteTexture(tx); return u; };
    const a = read(false), b = read(true); let same = a.some(v => v > 0 && v < 255) && !gl.getError(); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) same = false; if (im.close) im.close(); _strips[k] = same; } catch { /* whole, then */ }
  return _strips[k];
}
/* (what has a drawing of its own to do as it is drawn: always in a draw of the whole world, never in a piece of it) */
""")
# ---- 2. the pieces
a=s.index("async function warmPieces(R, within, k0, k1) {\n"); b=s.index("/* (whoever asks for a warm with nobody's run to join,",a)
s=s[:a]+"""async function warmPieces(R, within, k0, k1) {
  const L = [], at = (u) => warmAt(R, k0 + (k1 - k0) * u); scene.traverse(o => { if (warmDrawn(o) && !hasOwn(o, 'onBeforeRender')) L.push(o); });
  const tgt = vis.decl ? new THREE.WebGLRenderTarget(1, 1) : null, run = within || ((f) => { f(); return true; });
  const all = async (f, u0, u1) => { const P = warmPace(); for (let i = 0; i < L.length;) { const some = L.slice(i, i + P.n), t = performance.now(); run(() => f(some, lightsNow())); P.took(performance.now() - t); i += some.length; at(u0 + (u1 - u0) * i / L.length); await warmRest(R, true); if (R.dead || R.hurry) return false; } return true; };
  try {
    scene.updateMatrixWorld();
    if (!await all((some, li) => { const prev = renderer.getRenderTarget(); for (const t of tgt ? [null, tgt] : [null]) { renderer.setRenderTarget(t); try { renderer.compile(roomOf(some, li), camera); } catch { /* the drawing makes it */ } finally { _room.children = []; } } renderer.setRenderTarget(prev); }, 0, 0.3)) return false;
    for (let q = 0; q < 300 && !renderer.info.programs.every(P => P.isReady()); q++) { await warmRest(R, true); if (R.dead || R.hurry) return false; }
    await gpuCalm(R); if (R.dead || R.hurry) return false;
    if (renderer.shadowMap.enabled) run(() => { warmGeometry(renderer, scene, camera, OPT.warmTiny, true, new Set()); });      // (a light with no shadow map yet has its map made first: warmGeometry's own word on why)
    if (!await all((some, li) => roomDraw(some, li), 0.3, 0.8)) return false;
    if (gradeDeclOf(CH) && !await all((some, li) => roomDraw(some, li, true), 0.8, 1)) return false;
    return true;
  } finally { if (tgt) tgt.dispose(); }
}
"""+s[b:]
# ---- 3. the pictures
s=rep(s,"let i = 0; for (const t of tex) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } warmAt(R, 0.2 * ++i / tex.size); await warmRest(R); if (R.dead) return false; } }\n","let i = 0; for (const t of tex) { if (R.hurry) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } } else { await picStrips(t, R); if (i % 6 === 5) await gpuCalm(R); } warmAt(R, 0.2 * ++i / tex.size); await warmRest(R, !R.hurry); if (R.dead) return false; } if (!R.hurry) await gpuCalm(R); }\n")
# ---- 4. a shot's posing and its drawing parted, what is new in it drawn a few things at a time first
s=rep(s,"async function prerollRun(R = null) {\n","""/* (on the title: what is new in this staging a few things at a time, each in the light of the moment, and then the shot as the curtain draws it, with nothing new left in it but what draws a picture of its own) */
async function prerollSlow(R, it, all) {
  const t0 = performance.now(); scene.updateMatrixWorld(); if (focus.on) focus.k = focus.to; const br = scene.onBeforeRender; try { br.call(scene, renderer, scene, camera, null); } catch { /* the drawing says it */ }
  const oi = OPT.instCull, os = OPT.sphereCull; let some = null; OPT.instCull = false; OPT.sphereCull = false; try { cullInstances(camera, false); if (!prerollFresh()) { if (all) return false; } else some = _prNew.filter(o => !hasOwn(o, 'onBeforeRender')); } finally { OPT.instCull = oi; OPT.sphereCull = os; _prNew.length = 0; _prOld.length = 0; }
  if (some && some.length) { const deep = !!grade.decl && focusLive(); for (const d of deep ? [false, true] : [false]) { const P = warmPace(); let t = t0; for (let i = 0; i < some.length;) { const q = some.slice(i, i + P.n), t1 = performance.now(); if (t1 - t > 8) { await warmRest(R, true); if (R.dead || R.hurry || pre.it !== it) return true; } const t2 = performance.now(); OPT.instCull = false; try { cullInstances(camera, false); roomDraw(q, lightsNow(), d); } finally { OPT.instCull = oi; } t = 0; P.took(performance.now() - t2); i += q.length; } }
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
put('src/main.js',s)
# ---- 7. the finale: its mirrors' passes with a room of their own
def both(part,pairs):
    for p in ('masters/v33.0/parts/'+part,'src/chapters/e5/e5c5.js'):
        if not os.path.exists(R+p): continue
        t=get(p)
        for a,b in pairs: t=rep(t,a,b)
        put(p,t)
both('b_world.js',[("          for (let i = 0; i < L.length; i += 40) { mwAll(r, sc, cam, bare, new Set(L.slice(i, i + 40)), onto); yield; } if (!bare || onto === 2) mwSeen.add(key); }\n","          let n = 6; for (let i = 0; i < L.length;) { const t = performance.now(), some = L.slice(i, i + n); mwFew(r, sc, cam, bare, some, onto); i += some.length; n = Math.max(1, Math.min(80, Math.round(n * Math.max(0.3, Math.min(1.8, 14 / Math.max(0.5, performance.now() - t)))))); yield; } if (!bare || onto === 2) mwSeen.add(key); }\n"),
 ("      const mwMirror = (r, sc, M0) => {","""      /* (v34.0) a few things of the scene alone, in its own lights (or in none), fog and air, in a room of their own: the programs are the scene's own, and nothing else is walked through for them (main.js roomOf) */
      const mwRoom = new THREE.Scene(); mwRoom.matrixWorldAutoUpdate = false;
      const mwFew = (r, sc, cam, bare, some, onto) => {
        const li = [], hid = [], cull = [], prevT = r.getRenderTarget(), sci = r.getScissorTest(), sv = new THREE.Vector4(), prevAuto = r.shadowMap.autoUpdate; r.getScissor(sv); sc.traverseVisible(o => { if (o.isLight && (!bare || o.isAmbientLight)) li.push(o); });
        for (const o of some) { if (!o.visible) { hid.push(o); o.visible = true; } if (o.frustumCulled) { cull.push(o); o.frustumCulled = false; } }
        mwRoom.fog = sc.fog; mwRoom.environment = sc.environment; mwRoom.environmentIntensity = sc.environmentIntensity; mwRoom.environmentRotation.copy(sc.environmentRotation); mwRoom.children = li.concat(some); r.shadowMap.autoUpdate = false; MIR.busy = true;
        try { if (onto & 1) { r.setRenderTarget(mwT); r.render(mwRoom, cam); } if (bare && (onto & 2)) { r.setRenderTarget(null); r.setScissorTest(true); r.setScissor(0, 0, 1, 1); r.render(mwRoom, cam); } }
        finally { mwRoom.children = []; r.setScissor(sv); r.setScissorTest(sci); r.setRenderTarget(prevT); MIR.busy = false; r.shadowMap.autoUpdate = prevAuto; for (const o of hid) o.visible = false; for (const o of cull) o.frustumCulled = true; const vp = cam && cam.viewport; if (vp !== undefined) r.state.viewport(vp); }
      };
      const mwMirror = (r, sc, M0) => {""")])
print('R laid')
