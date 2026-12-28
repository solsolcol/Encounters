# cutM.py <tree> : THE TITLE'S WORK IN SMALL PIECES (after T and N): nothing on it longer than one thing's own cost, so a press is answered at once
from cutlib import *
s=get('src/main.js')
# ---- 1. a stage may dress itself a slice at a time
s=rep(s,"function whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {\n","""/* v34.0 · A STAGE THAT IS NOT READY YET MAY SAY IT HAS MORE TO DO (`stage.more`, a seam): work of its own on what has landed (the finale's bodies dressed, their faces' paint worked out: seconds of a slow phone's time) done a slice a call instead of all in the first one. It is asked
   again as soon as the page has drawn, and is not taken for a world that will never be ready meanwhile. A stage without it is asked as it always was */
const stageReady = () => !!stage.ready(), stageMore = () => stage.more === true;
function whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {
""")
s=rep(s,"""    if (settled) { if (quietSince < 0) quietSince = now; } else quietSince = -1;
    const world = stage.ready() && handsReady && ghostReady;
    if (world && settled) aheadAll();
""","""    if (settled) { if (quietSince < 0) quietSince = now; } else quietSince = -1;
    const world = stageReady() && handsReady && ghostReady, more = !world && stageMore(); if (more) quietSince = now;
    if (world && settled) aheadAll();
""")
s=rep(s,"    setTimeout(gate, 180);\n","    if (more) pageTurn(gate); else setTimeout(gate, 180);\n")
s=rep(s,"  if (zav.loading || !items.every(id => iv.state[id] === 'ready' || iv.state[id] === 'none') || !(handsReady && ghostReady && stage.ready())) { warm.calm = 0; return again(200); }\n","  if (zav.loading || !items.every(id => iv.state[id] === 'ready' || iv.state[id] === 'none') || !(handsReady && ghostReady && stageReady())) { warm.calm = 0; return again(stageMore() ? 8 : 200); }\n")
s=rep(s,"|| (OPT.titleWarm && !warm.done) || !stage.ready() ? 0 : calm + 1;","|| (OPT.titleWarm && !warm.done) || !stageReady() ? 0 : calm + 1;")
# ---- 2. the soft focus's draw of some things only
s=rep(s,"""function focusWarm() {
  if (CH.filmLife) { LIFE.warm(CH.filmLife); if (LIFE.asksLook(CH.filmLife)) gradeBuild(); }      // (seam 111: whoever a film may look at is read under the cover, and a film's look has its program made there)
  if (!gradeDeclOf(CH) && !(CH.filmLife && LIFE.asksFocus(CH.filmLife))) return;
""","""/* (does this chapter ask for the soft focus at all; and what a film's look needs once, whoever warms it, the curtain in one breath or the title by the piece) */
function focusAsked() {
  if (CH.filmLife) { LIFE.warm(CH.filmLife); if (LIFE.asksLook(CH.filmLife)) gradeBuild(); }      // (seam 111: whoever a film may look at is read under the cover, and a film's look has its program made there)
  return !!(gradeDeclOf(CH) || (CH.filmLife && LIFE.asksFocus(CH.filmLife)));
}
function focusWarm(only = null) {      // (v34.0: `only`, a Set, as warmGeometry's)
  if (!focusAsked()) return;
""")
s=rep(s,"""      const want = !left(o); if (want && focusFace(o)) faces.push(o);
      if (o.visible !== want) { flips.push(o); o.visible = want; }
      if (want && o.frustumCulled)""","""      const want = !left(o) && (!only || only.has(o)); if (want && focusFace(o)) faces.push(o);
      if (o.visible !== want) { flips.push(o); o.visible = want; }
      if (want && o.frustumCulled)""")
# ---- 3. every step of the warm by the piece on the title
a=s.index("  if (!R.hurry) {\n    const L = []; scene.traverse(o => { if (warmDrawn(o) && !hasOwn(o, 'onBeforeRender')) L.push(o); });"); b=s.index("  /* v14.16: compileAsync only where",a)
s=s[:a]+"""  const sliced = !R.hurry && await warmPieces(R, null, 0.2, 0.36); if (R.dead) return false;
"""+s[b:]
s=rep(s,"""  try {
    const par = renderer.extensions && renderer.extensions.has && renderer.extensions.has('KHR_parallel_shader_compile');
    if (par) await cap(Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(vmScene, vmCam)]), 15000);
    else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
  } catch {}
""","""  try {
    const par = renderer.extensions && renderer.extensions.has && renderer.extensions.has('KHR_parallel_shader_compile');
    if (sliced) renderer.compile(vmScene, vmCam);      // (v34.0: the world's are made, by the piece)
    else if (par) await cap(Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(vmScene, vmCam)]), 15000);
    else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
  } catch {}
""")
s=rep(s,"""      if (par) pend = Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(vmScene, vmCam)]);
      else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
""","""      if (sliced) renderer.compile(vmScene, vmCam);
      else if (par) pend = Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(vmScene, vmCam)]);
      else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
""")
s=rep(s,"  try { focusWarm(); } catch {}\n  try { smearWarm(); } catch {}","  try { if (!sliced) focusWarm(); } catch {}\n  try { smearWarm(); } catch {}")
s=rep(s,"""  warmGeometry(renderer, scene, camera, OPT.warmTiny, true);
  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);
""","""  /* (v34.0: a stage whose things draw pictures of their own, the finale's mirrors, has a warm of its own for them that it can hand over a pass at a time, `warmPasses`: run here before the draw that would run all of it inside itself) */
  if (sliced && typeof stage.warmPasses === 'function') { const it = stage.warmPasses(renderer, scene, camera); try { for (;;) { const q = it.next(); if (q.done) break; await warmRest(R); if (R.dead) return false; } } catch (err) { console.warn('warmPasses', err); } }
  { const H = sliced ? warmHooks() : null; if (!H || H.length) warmGeometry(renderer, scene, camera, OPT.warmTiny, true, H && new Set(H)); }      // (after the pieces, only what draws a picture of its own is left)
  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);
""")
# the pieces
s=rep(s,"/* (whoever asks for a warm with nobody's run to join,","""/* (what has a drawing of its own to do as it is drawn: always in a draw of the whole world, never in a piece of it) */
const warmHooks = () => { const L = []; scene.traverse(o => { if (warmDrawn(o) && hasOwn(o, 'onBeforeRender')) L.push(o); }); return L; };
/* the world made ready by the piece, in the light it stands in or in one of the states play will reach (`within`, which lays the state, does one thing in it and takes it back): a few things' programs, all of them waited for, then a few things drawn once, and once
   more for the soft focus. Answers whether all of it was done here; START pressed on the way, the rest is left to the whole draws, which are the quicker when nobody has to be answered */
async function warmPieces(R, within, k0, k1) {
  const L = [], step = 40, at = (u) => warmAt(R, k0 + (k1 - k0) * u); scene.traverse(o => { if (warmDrawn(o) && !hasOwn(o, 'onBeforeRender')) L.push(o); });
  const tgt = vis.decl ? new THREE.WebGLRenderTarget(1, 1) : null, run = within || ((f) => { f(); return true; });
  try {
    for (let i = 0; i < L.length; i += step) { const some = L.slice(i, i + step), bag = { traverse(f) { for (const o of some) f(o); }, traverseVisible() {} };
      for (const t of tgt ? [null, tgt] : [null]) { const prev = renderer.getRenderTarget(); run(() => { renderer.setRenderTarget(t); try { renderer.compile(bag, camera, scene); } catch {} finally { renderer.setRenderTarget(prev); } }); }
      at(0.3 * i / L.length); await warmRest(R); if (R.dead || R.hurry) return false; }
    for (let q = 0; q < 300 && !renderer.info.programs.every(P => P.isReady()); q++) { await warmRest(R, true); if (R.dead || R.hurry) return false; }
    for (let i = 0; i < L.length; i += step) { const some = new Set(L.slice(i, i + step)); run(() => { warmGeometry(renderer, scene, camera, OPT.warmTiny, true, some); }); at(0.3 + 0.5 * i / L.length); await warmRest(R); if (R.dead || R.hurry) return false; }
    if (gradeDeclOf(CH)) for (let i = 0; i < L.length; i += step) { const some = new Set(L.slice(i, i + step)); run(() => { try { focusWarm(some); } catch {} }); at(0.8 + 0.2 * i / L.length); await warmRest(R); if (R.dead || R.hurry) return false; }
    return true;
  } finally { if (tgt) tgt.dispose(); }
}
/* (whoever asks for a warm with nobody's run to join,""")
# ---- 4. the light states by the piece too
a=s.index("  for (const st of states) {\n    const undo = [], added = [];\n"); b=s.index("/* (the light a frame is drawn in, as the programs know it",a); old=s[a:b]
assert old.count("renderer.compile(scene, camera);")==1 and old.count("warmGeometry(renderer, scene, camera, true, true);")==1 and old.count("await warmRest(R); if (R.dead) return;")==1, old
new="""  /* (one state laid over the world, `f` done in it, and everything taken back before the page has its turn: answers nothing where the state cannot be reached) */
  const inState = (st, f) => {
    const undo = [], added = [];
    const set = (o, k, v) => { if (o[k] !== v) { undo.push([o, k, o[k]]); o[k] = v; } };
    const extra = (L) => { scene.add(L); added.push(L); };
    try {
      for (const o of lights) if (o.intensity <= 0.0005 && o.visible) set(o, 'visible', false);
      if (st === 'settled') { /* nothing more */ }
      else if (st.lights) {
        for (let a = st.show; a && a !== scene; a = a.parent) set(a, 'visible', true);
        for (let a = st.also; a && a !== scene; a = a.parent) set(a, 'visible', true);
        for (const o of st.lights) set(o, 'visible', true);
      }
      else if (st === 'ghost' || st === 'ghostSolid') {
        set(ghost, 'visible', true); set(ghostLight, 'visible', true);
        for (const m of ghostMats) set(m, 'transparent', st === 'ghost');
      } else if (st === 'torch') set(torchLight, 'visible', true);
      else if (st === 'flash') set(weaponFlash, 'visible', true);
      else if (st.mem && !lightMemApply(st.mem, allLights, set, extra)) return;
      f(sig());
    } finally {
      for (let i = undo.length - 1; i >= 0; i--) { const [o, k, v] = undo[i]; o[k] = v; }
      for (const L of added) { scene.remove(L); L.dispose?.(); }
      for (const m of ghostMats) m.needsUpdate = true;   // re-picks the variant for her real transparency
    }
  };
  let nth = 0;
  for (const st of states) {
    nth++; if (!R.hurry) {                    // (v34.0: on the title, by the piece; what draws a picture of its own drawn after them)
      let k = null; inState(st, q => { k = q; }); if (k === null || done.has(k)) continue;
      const k0 = 0.4 + 0.07 * (nth - 1) / states.length, whole = await warmPieces(R, (f) => inState(st, f), k0, k0 + 0.07 / states.length); if (R.dead) return;
      if (whole) { done.add(k); const H = warmHooks(); if (H.length) inState(st, () => { warmGeometry(renderer, scene, camera, true, true, new Set(H)); }); await warmRest(R); if (R.dead) return; continue; }
    }
    inState(st, (k) => {
      if (done.has(k)) return;
      done.add(k);
      renderer.compile(scene, camera);
      /* and DRAWN once, into one pixel under the cover: a driver may build a
         program's pipeline at its first draw rather than at link (ANGLE on
         Metal does), so a compile alone can leave part of the stall in play */
      warmGeometry(renderer, scene, camera, true, true);   // with shadows: a light turned on may have no map yet
      focusWarm();                            // v33.0 (R40): the soft focus's programs in this light state too
    });
    await warmRest(R); if (R.dead) return;
  }
}
"""
s=s[:a]+new+s[b:]
put('src/main.js',s)

# ---- 5. the finale: its bodies dressed a slice at a time, its mirrors' warm a pass at a time
def both(part,pairs):
    for p in ('masters/v33.0/parts/'+part,'src/chapters/e5/e5c5.js'):
        if not os.path.exists(R+p): continue
        t=get(p)
        for a,b in pairs: t=rep(t,a,b)
        put(p,t)
both('c_cast.js',[("    function filmLightHook(P) {\n      if (!PLSKY.ready) return;","    /* (v34.0: `until`, a moment on the page's clock: past it, once a paint has been dressed, the rest is left for the next call; answers whether all of him is dressed. A face's paint is the dearest thing done here: half a second of a slow phone's time) */\n    function filmLightHook(P, until = Infinity) {\n      let left = false, did = 0;\n      if (!PLSKY.ready) return true;"),
 ("        if (!m.isMeshStandardMaterial || m.userData.flHook) continue;\n        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '', pkey","        if (!m.isMeshStandardMaterial || m.userData.flHook) continue;\n        if (left || (did && performance.now() > until)) { left = true; continue; } did++;\n        const prev = m.onBeforeCompile, pk = prev ? String(prev) : '', pkey"),
 ("        m.userData.flHook = true; m.needsUpdate = true; rlPatch(m); } });      // (R69: and the hotel's real light, b_world.js)\n","        m.userData.flHook = true; m.needsUpdate = true; rlPatch(m); } });      // (R69: and the hotel's real light, b_world.js)\n      return !left;\n")])
both('c_yfilm.js',[("""      lampWarm: () => { if (cast.cheryl && cast.cheryl.ready) phoneLight(cast.cheryl, 0);
        for (const P of people) if (P.ready && P.group) { filmLightHook(P);""","""      /* (v34.0: `until`: past that moment on the page's clock the rest of them wait for the next call; answers whether all are dressed) */
      lampWarm: (until = Infinity) => { if (cast.cheryl && cast.cheryl.ready) phoneLight(cast.cheryl, 0);
        for (const P of people) if (P.ready && P.group) { if (!filmLightHook(P, until)) return false;""")])
t='masters/v33.0/parts/c_yfilm.js' if os.path.exists(R+'masters/v33.0/parts/c_yfilm.js') else 'src/chapters/e5/e5c5.js'
u=get(t); i=u.index("      lampWarm: (until = Infinity) =>"); line=u[i:u.index('\n      end: endPic',i) if '\n      end: endPic' in u[i:i+900] else i+900]; assert line.rstrip().endswith("} },"), line[-200:]
both('c_yfilm.js',[(line,line.rstrip()[:-3]+" return true; },")])
both('d_play.js',[("if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); if (FILMSAPI.lampWarm) FILMSAPI.lampWarm(); } return r; },","if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); if (FILMSAPI.lampWarm && !FILMSAPI.lampWarm(performance.now() + 40)) { if (S) S.more = true; return false; } } return r; },      // (v34.0: some twelve milliseconds of it a call: main.js stageReady)\n      more: false, warmPasses: (r, sc, cam) => WORLD.mirrorPasses(r, sc, cam),\n     ")])
both('b_world.js',[("      const mwAll = (r, sc, cam, bare) => {\n","      const mwAll = (r, sc, cam, bare, only = null, onto = 3) => {      // (v34.0: `only`, a Set: some things of the scene and no others; `onto`: 1 the target, 2 the screen, 3 both)\n"),
 ("            if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.frustumCulled) { cull.push(o); o.frustumCulled = false; } } });\n        const prevAuto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;   // (as a mirror's own drawing","            if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.frustumCulled) { cull.push(o); o.frustumCulled = false; }\n            if (only && (o.isMesh || o.isPoints || o.isLine || o.isSprite) && !only.has(o) && o.layers.mask) { mask.push(o, o.layers.mask); o.layers.mask = 0; } } });\n        const prevAuto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;   // (as a mirror's own drawing"),
 ("        const hid = [], cull = [], shown = [], prevT = r.getRenderTarget(), sci = r.getScissorTest(), sv = new THREE.Vector4(); r.getScissor(sv);\n        /* (build 147)","        const hid = [], cull = [], shown = [], mask = [], prevT = r.getRenderTarget(), sci = r.getScissorTest(), sv = new THREE.Vector4(); r.getScissor(sv);\n        /* (build 147)"),
 ("          r.setRenderTarget(mwT); r.render(sc, cam);\n          if (bare) { r.setRenderTarget(null);","          if (onto & 1) { r.setRenderTarget(mwT); r.render(sc, cam); }\n          if (bare && (onto & 2)) { r.setRenderTarget(null);"),
 ("          for (const o of hid) o.visible = true; for (const o of cull) o.frustumCulled = true; for (const o of shown) o.visible = false;\n          const vp","          for (const o of hid) o.visible = true; for (const o of cull) o.frustumCulled = true; for (const o of shown) o.visible = false; for (let i = 0; i < mask.length; i += 2) mask[i].layers.mask = mask[i + 1];\n          const vp"),
 ("""      q.onBeforeRender = (r, sc, cam) => {
        if (MIR.busy) return;
        const n = [0, 0, 0, 0];""","""      const mwSig = (sc) => {
        const n = [0, 0, 0, 0];"""),
 ("""(sc.fog.isFogExp2 ? 'e' : 'f') : 'n'), rdy = worldReady() ? 'r' : 'w';
        if (!mwSeen.has(sig + rdy)) { mwSeen.add(sig + rdy); mwAll(r, sc, cam, false); }""","""(sc.fog.isFogExp2 ? 'e' : 'f') : 'n'), rdy = worldReady() ? 'r' : 'w';
        return [sig, rdy]; };
      const mwMirror = (r, sc, M0) => { const sBR = sc.onBeforeRender; sc.onBeforeRender = () => {}; try { M0.warm(r, sc); } finally { sc.onBeforeRender = sBR; } };
      /* (v34.0, 24 Dec 2026) THE SAME PASSES HANDED OVER ONE AT A TIME, for the title, which has a button to answer while they are made (main.js warmWorld, the stage's `warmPasses`): a few things of the scene a step, then a mirror a step. What is done here the hook below finds done */
      mirrorPasses = function* (r, sc, cam) {
        const [sig, rdy] = mwSig(sc), L = []; sc.updateMatrixWorld(); sc.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) L.push(o); });
        for (const [key, bare, onto] of [[sig + rdy, false, 1], ['bare' + rdy, true, 1], ['bare' + rdy, true, 2]]) { if (mwSeen.has(key)) continue;
          for (let i = 0; i < L.length; i += 40) { mwAll(r, sc, cam, bare, new Set(L.slice(i, i + 40)), onto); yield; } if (!bare || onto === 2) mwSeen.add(key); }
        if (rdy === 'r' && !mwSeen.has('M' + sig)) { for (const M0 of MIR.list) { mwMirror(r, sc, M0); yield; } mwSeen.add('M' + sig); MIR.warmed = true; }
        q.userData.warmed = [...mwSeen].join(' ');
      };
      q.onBeforeRender = (r, sc, cam) => {
        if (MIR.busy) return;
        const [sig, rdy] = mwSig(sc);
        if (!mwSeen.has(sig + rdy)) { mwSeen.add(sig + rdy); mwAll(r, sc, cam, false); }"""),
 ("MIR.warmed = true; const sBR = sc.onBeforeRender; sc.onBeforeRender = () => {};\n          try { for (const M0 of MIR.list) M0.warm(r, sc); } finally { sc.onBeforeRender = sBR; } }\n","MIR.warmed = true; for (const M0 of MIR.list) mwMirror(r, sc, M0); }\n"),
 ("    const MIR = { busy: false, n: 0, list: [], warmed: false,","    let mirrorPasses = function* () { /* made with the mirrors' warm, below */ };\n    const MIR = { busy: false, n: 0, list: [], warmed: false,"),
 ("    const WORLD = { things, look: worldLook,","    const WORLD = { things, mirrorPasses: (r, sc, cam) => mirrorPasses(r, sc, cam), look: worldLook,")])
if os.path.exists(R+'docs/SEAMS.md'):
    t=get('docs/SEAMS.md'); L=t.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('| `render.noLight` |')]; assert len(i)==1
    L[i[0]+1:i[0]+1]=["| `stage.more` | v34.0 (24 Dec 2026; the title does the curtain's work; the 119th seam): A STAGE THAT HAS MORE TO DO BEFORE IT IS READY. `ready()` answers no and `more` stands true: work of the stage's own on what has landed (the finale's bodies dressed, their faces' paint worked out) is done a slice a call, and it is asked again as soon as the page has drawn, on the title and under a curtain alike, and is never taken for a world that will not come (the six quiet seconds) | — (asked every fifth of a second, as ever) |",
      "| `stage.warmPasses(r, scene, cam)` | v34.0 (the 120th seam): THE STAGE'S OWN WARM, HANDED OVER A PASS AT A TIME. A stage whose things draw pictures of their own as they are drawn (the finale's mirrors, whose pictures need programs of their own in every light) gives an iterator that draws one pass a step; on the title the engine runs it with the page given back between two steps, before the one whole draw in which the stage's own hook would otherwise do all of it in one breath and now finds it done. Under a curtain it is not called: the whole draw is quicker there | — (nothing is run) |",
      "| a stage's `preroll(info)`: `info.from`, `info.of` | v34.0: the opening's shots are drawn on the title now, while it is read, and may be cut short there by START: the iterator is closed that instant (its `finally` puts the world back) and opened again under the curtain with `from`, how many steps are drawn already; a stage that does not read it draws them again. It may write `info.of`, how many steps there are, for the loading line | — (`from` 0; the line reckons by itself) |"]
    put('docs/SEAMS.md','\n'.join(L))
if os.path.exists(R+'fixturetest.mjs'):
    t=get('fixturetest.mjs')
    t=rep(t,"""    await open(); await q.evaluate(() => new Promise(r => { const E = window.__enc, t0 = performance.now(), look =""","""    /* (a stage that has more to do is asked again at once, five times here, and not taken for ready; one that hands over its own warm has every pass of it run, once) */
    await open(); await q.evaluate(() => { const S = window.__enc.stage, r0 = S.ready, N = window.__more = { n: 0, p: 0, t: [] }; S.ready = () => { N.t.push(performance.now()); if (N.n < 5) { N.n++; S.more = true; return false; } S.more = false; return r0(); }; S.warmPasses = function* () { N.p++; yield; N.p++; yield; N.p++; }; });
    await q.waitForFunction(() => window.__enc.warm().done);
    K.stageMore = await q.evaluate(() => { const N = window.__more; return N.n === 5 && N.t[5] - N.t[0] < 5 * 200; }); K.warmPasses = await q.evaluate(() => window.__more.p === 3);
    await open(); await q.evaluate(() => new Promise(r => { const E = window.__enc, t0 = performance.now(), look =""")
    put('fixturetest.mjs',t)
print('M laid')
