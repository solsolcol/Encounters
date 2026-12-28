# cutP.py <tree> : THE PROGRAMS ASKED FOR AHEAD, OF STAND-INS, while the files are still landing
from cutlib import *
s=get('src/main.js')
s=rep(s,"async function warmWorld(items) {\n","""/* v34.0 · THE PROGRAMS ASKED FOR AHEAD, OF STAND-INS (24 Dec 2026; the wait between Start and the finale's first picture measured part by part: 18.9 s on a fast machine, 51 at a mid phone's speed). The page asks for a program and the GRAPHICS
   PROCESS makes it, beside the page. It stood idle all the while the files were landing; then, everything landed, the curtain asked for every program at once and stood waiting for them one after another (6.7 s of those 18.9). So each is asked for as soon
   as what it is for is there: from the title on, and again as each file lands, a few milliseconds at a time.
   NOTHING OF A MATERIAL ITSELF IS TOUCHED. three is handed a stand-in of it: an object that reads everything from the material and keeps for itself whatever three writes. three finds a program by its whole name, so when the material's own turn comes, under
   the curtain as ever, everything in its place and its hooks run then as they always were, the program is there already. One asked for too early (its picture not landed yet) has another name, serves nobody, and is let go with the stand-ins once the world
   is warm. A body with bones is left until the chapter says its world is ready: its paint is hooked then. The lights are as warmLightStates settles them; a chapter whose play hides every one of them says so (`render: { noLight: true }`), and is asked for
   that too. Only on the title and under a curtain, never while a film or play is on screen. `?opt=askAhead:0` asks for nothing; held by tools/probes/progtext.mjs (the same programs, letter for letter) */
const ahead = { stage: null, made: new Map(), list: [], i: 0, rt: null, timer: 0, landed: -1, bodies: false, warm: null, asked: 0, ms: 0, wasted: 0 };
function aheadSig(o, m) {
  const g = o.geometry, a = (g && g.attributes) || {}, q = (g && g.morphAttributes) || {}, mo = q.position || q.normal || q.color;
  let s = m.version + (o.isSkinnedMesh ? 's' : o.isInstancedMesh ? (o.instanceColor ? 'I' : 'i') : o.isPoints ? 'p' : o.isLine ? 'l' : o.isSprite ? 'S' : 'm') + (o.receiveShadow ? 'r' : '');
  for (const k in a) s += ' ' + k + (k === 'color' ? a[k].itemSize : ''); return mo ? s + '|' + mo.length + (q.normal ? 'n' : '') + (q.color ? 'c' : '') : s;
}
function aheadLook() {
  const add = (root, vm) => root.traverse(o => {
    if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material || (o.isSkinnedMesh && !vm && !ahead.bodies)) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) { if (!m) continue;
      const k = aheadSig(o, m); let S = ahead.made.get(m); if (!S) ahead.made.set(m, S = new Map()); if (S.has(k)) continue;
      const st = Object.create(m), po = Object.create(o); Object.defineProperty(st, '_listeners', { value: {}, writable: true, configurable: true }); Object.defineProperty(po, 'material', { value: st, writable: true, configurable: true });
      S.set(k, st); ahead.list.push([po, vm]); } });
  add(scene, false); if (handsReady) add(vmScene, true);
}
function aheadStep(ms) {
  const L = ahead.list, t0 = performance.now(); if (ahead.i >= L.length) return false;
  const lights = [], off = [], prev = renderer.getRenderTarget(), none = !!(CH.render && CH.render.noLight), n0 = renderer.info.programs.length; if (vis.decl && !ahead.rt) ahead.rt = new THREE.WebGLRenderTarget(1, 1);
  const hide = (all) => { for (const o of lights) if (o.visible && (all || (!o.isHemisphereLight && o.intensity <= 0.0005))) { off.push(o); o.visible = false; } }, show = () => { for (const o of off) o.visible = true; off.length = 0; };
  try {
    shadowCasterSync(); scene.traverse(o => { if (o.isLight && !o.isAmbientLight) lights.push(o); });
    while (ahead.i < L.length && performance.now() - t0 < ms) {
      const vm = L[ahead.i][1], some = []; while (ahead.i < L.length && some.length < (state === 'title' ? 1 : 6) && L[ahead.i][1] === vm) some.push(L[ahead.i++][0]);
      const bag = { traverse(f) { for (const o of some) f(o); }, traverseVisible() {} };      // (three takes what is new from the first and the lights from the second)
      for (let k = 0; k < (none && !vm ? 2 : 1); k++) { if (!vm) hide(k === 1);
        for (const t of vis.decl ? [null, ahead.rt] : [null]) { renderer.setRenderTarget(t); try { renderer.compile(bag, vm ? vmCam : camera, vm ? vmScene : scene); } catch (err) { console.warn('programs ahead', err); } }
        show(); }
    }
  } finally { show(); renderer.setRenderTarget(prev); ahead.asked += renderer.info.programs.length - n0; ahead.ms += performance.now() - t0; }
  return true;
}
/* (the stand-ins let go: a program only they were holding goes with them) */
function aheadDrop() {
  const n0 = renderer.info.programs.length; for (const S of ahead.made.values()) for (const st of S.values()) st.dispatchEvent({ type: 'dispose' });
  ahead.wasted = n0 - renderer.info.programs.length; ahead.made.clear(); ahead.list.length = 0; ahead.i = 0; ahead.landed = -1; ahead.bodies = false; if (ahead.rt) { ahead.rt.dispose(); ahead.rt = null; }
}
function aheadRun() {
  clearTimeout(ahead.timer); ahead.timer = 0; if (!OPT.askAhead || !stage || ahead.warm === stage || !(state === 'title' || state === 'chapter')) return;
  if (ahead.stage !== stage) { aheadDrop(); ahead.stage = stage; }
  const landed = loadSeq - loadPending; if (landed !== ahead.landed && ahead.i >= ahead.list.length) { ahead.landed = landed; aheadLook(); }
  const more = aheadStep(state === 'title' ? 12 : 30); ahead.timer = setTimeout(aheadRun, more ? (state === 'title' ? 24 : 8) : 250);
}
/* (the graphics taken away, as a phone takes them: every program asked for is gone with them. The stand-ins are let go that instant and the asking begins again once they are back; it went on holding the old ones, and START met every program unmade) */
canvas.addEventListener('webglcontextlost', () => { clearTimeout(ahead.timer); ahead.timer = 0; aheadDrop(); ahead.stage = ahead.warm = null; }, false);
canvas.addEventListener('webglcontextrestored', () => { aheadRun(); }, false);
/* (the world stands ready, its bodies dressed: all that is left is asked for at once, and the pictures are sent up while it is made) */
function aheadAll() { if (!OPT.askAhead || ahead.warm === stage || ahead.stage !== stage || ahead.bodies) return; ahead.bodies = true; aheadLook(); aheadStep(1e9); }
async function warmWorld(items) {
""")
s=rep(s,"""      warmWorld(items).then(() => { try { picsFree(); } catch {} warming = false; warmedAt = loadSeq; calm = 0; setTimeout(gate, 30); });
""","""      warmWorld(items).then(() => { try { picsFree(); } catch {} warming = false; warmedAt = loadSeq; calm = 0; if (OPT.askAhead) { ahead.warm = stage; aheadDrop(); progSeen = -1; } setTimeout(gate, 30); });
""")
s=rep(s,"""    const world = stage.ready() && handsReady && ghostReady;
""","""    const world = stage.ready() && handsReady && ghostReady;
    if (world && settled) aheadAll();
""")
s=rep(s,"""  let packsIn = false;
  Promise.all([packLoad(), packLoad(CH_KEY)])""","""  let packsIn = false;
  aheadRun();                                           // (what the title had no time to ask for, and a chapter just built)
  Promise.all([packLoad(), packLoad(CH_KEY)])""")
s=opt(s,'askAhead')
s=rep(s,"                 preroll: () => ({ n: pre.n,","                 ahead: () => ({ asked: ahead.asked, ms: Math.round(ahead.ms), wasted: ahead.wasted, left: ahead.list.length - ahead.i }),\n                 preroll: () => ({ n: pre.n,")
s=rep(s,"tick();\n\naddEventListener('resize', () => {\n  camera.aspect","tick();\nsetTimeout(aheadRun, 80);      // v34.0: and the title is up\n\naddEventListener('resize', () => {\n  camera.aspect")
put('src/main.js',s)
for p in [q for q in ('masters/v33.0/parts/a_head.js','src/chapters/e5/e5c5.js') if os.path.exists(R+q)]: assert get(p).count('noLight: true')==1, p+': lay cut A first'
print('P laid')
