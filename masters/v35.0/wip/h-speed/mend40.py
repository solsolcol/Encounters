# mend40.py <folder>/ : what is hidden is not gone through (render.restHidden)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[
# --- the chapter's word
("function applyRender() {\n  renderer.encFront = frontFor(CH);\n  const r = pixelRatioFor(CH);\n",
"""/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH (the hundred-and-sixteenth seam, `render: { restHidden: true }`). Before every drawing the place of every thing in the scene is looked at, shown or not: a third of what a frame costs the page in an older chapter, and of its things
   four in ten to eight in ten are hidden (the people of another scene, a film's own set, their bones). A chapter that declares it has them left alone while a film or play runs. Each is gone through again in the very drawing it is shown in, at the latest as the renderer comes to it; and whoever asks where a hidden thing stands is told rightly: by its own
   functions (getWorldPosition and the like go up the whole chain), by a box laid round it, by a ray sent at it, and by a body that is shown while the bones it wears are not (below, where the places are worked out). Only a number read straight out of a hidden thing's `matrixWorld` is as old as its last walk: a
   chapter that declares it proves by the net (tools/net) that nobody does. `?opt=restHidden:0` goes through everything; `?opt=restAll:1` asks it of every chapter that has not said `restHidden: false`. `restFor` is a pure function the fixture proves */
let restHid = null, resting = false, restDeep = 0, restBones = null;
function restFor(ch) { const r = ch && ch.render ? ch.render.restHidden : null; return r === true || r === false ? r : null; }
function restFrame() { resting = OPT.restHidden && (restHid === true || (OPT.restAll && restHid === null)) && (state === 'play' || state === 'cine'); restDeep = 0; }
function applyRender() {
  renderer.encFront = frontFor(CH); restHid = restFor(CH);
  const r = pixelRatioFor(CH);
"""),
("renderer.setPixelRatio(pixelRatioFor(CH));\nrenderer.setSize(innerWidth, innerHeight);\n","renderer.setPixelRatio(pixelRatioFor(CH)); restHid = restFor(CH);\nrenderer.setSize(innerWidth, innerHeight);\n"),
("const OPT = { ","const OPT = { restHidden: true, restAll: false, "),
# --- the walk
("""  O.updateMatrixWorld = function (force) {
    if (this.matrixAutoUpdate) this.updateMatrix();
    const pa = this.parent;
    if (this.matrixWorldNeedsUpdate || force || stale(this, pa)) { compute(this, pa); force = true; }
    const children = this.children;
    for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(force);
  };
  O.updateWorldMatrix = function (updateParents, updateChildren, force = false) {
    const pa = this.parent;
    if (updateParents === true && pa !== null) pa.updateWorldMatrix(true, false);
    if (this.matrixAutoUpdate) this.updateMatrix();
    if (this.matrixWorldNeedsUpdate || force || stale(this, pa)) { compute(this, pa); force = true; }
    if (updateChildren === true) {
      const children = this.children;
      for (let i = 0, l = children.length; i < l; i++) children[i].updateWorldMatrix(false, true, force);
    }
  };
""","""  /* (v35.0, restHidden, above) While hidden things rest: `hidTop`, the topmost hidden thing above this one or itself, null where all is shown; `wakeTo`, every place from that one down to this, each from the one above it, as the walk would have worked them out. A thing moved with its parent is asked for by
     `force` 1, not `true`: `true` is a caller's own and goes through everything, hidden or not. A bone is never left out for being hidden: its skin may be shown.
     WHAT IS SHOWN ONLY AFTER THE WALK IS WALKED AS IT IS DRAWN. A chapter may show a thing in the drawing itself, for one lens and not another (the finale's street and lobby, by what each mirror and the screen can see; three's own LOD does it too), when the frame's walk is over. So what was left out is marked, `encRest`, and the renderer, meeting a marked thing shown, has it gone through there and then, before it asks anything of it (tools/patchthree.mjs) */
  O.encRest = false;
  const hidTop = (o) => { let h = null; for (let q = o; q !== null; q = q.parent) if (!q.visible) h = q; return h; };
  const wakeTo = (o, h) => { const pa = o.parent; if (o !== h && pa !== null) wakeTo(pa, h); if (o.matrixAutoUpdate) o.updateMatrix(); if (o.matrixWorldNeedsUpdate || stale(o, pa)) compute(o, pa); };
  const wakeAbove = (pa) => { const h = hidTop(pa); if (h !== null) wakeTo(pa, h); };
  O.updateMatrixWorld = function (force) {
    const pa = this.parent;
    if (resting && restDeep === 0 && pa !== null) wakeAbove(pa);
    if (this.encRest) this.encRest = false;
    if (this.matrixAutoUpdate) this.updateMatrix();
    if (this.matrixWorldNeedsUpdate || force || stale(this, pa)) { compute(this, pa); force = resting && force !== true ? 1 : true; }
    const children = this.children;
    if (!resting) { for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(force); return; }
    restDeep++;
    if (force === true) for (let i = 0, l = children.length; i < l; i++) children[i].updateMatrixWorld(true);
    else for (let i = 0, l = children.length; i < l; i++) { const c = children[i]; if (c.visible || c.isBone === true) c.updateMatrixWorld(force); else if (!c.encRest) c.encRest = true; }
    restDeep--;
  };
  O.updateWorldMatrix = function (updateParents, updateChildren, force = false) {
    const pa = this.parent;
    if (updateParents === true && pa !== null) pa.updateWorldMatrix(true, false);
    else if (resting && restDeep === 0 && pa !== null) wakeAbove(pa);
    if (this.matrixAutoUpdate) this.updateMatrix();
    if (this.matrixWorldNeedsUpdate || force || stale(this, pa)) { compute(this, pa); force = true; }
    if (updateChildren === true) {
      const children = this.children;
      restDeep++;
      for (let i = 0, l = children.length; i < l; i++) children[i].updateWorldMatrix(false, true, force);
      restDeep--;
    }
  };
  /* a skin that is shown while its bones are not (a crowd wears the bones of a body put away): they are gone through before it is drawn */
  restBones = (sk) => { const B = sk.bones; let T = sk.__mzTop;
    if (T === undefined || T.n !== B.length || T.b !== B[0]) { const S = new Set(); for (let b of B) if (b) { while (b.parent !== null && b.parent.isBone === true) b = b.parent; S.add(b); } T = sk.__mzTop = { n: B.length, b: B[0], L: [...S] }; }
    for (const t of T.L) if (hidTop(t) !== null) t.updateMatrixWorld(); };
  /* a ray goes at hidden things too (what stands for a tap is often one) */
  const wakeUnder = (o) => { for (const c of o.children) if (c.visible) wakeUnder(c); else c.updateWorldMatrix(false, true); };
  const RC = THREE.Raycaster.prototype;
  for (const k of ['intersectObject', 'intersectObjects']) { const f = RC[k]; RC[k] = function (o, all = true, hits) { if (resting) for (const q of Array.isArray(o) ? o : [o]) { if (hidTop(q) !== null) q.updateWorldMatrix(false, true); else if (all) wakeUnder(q); } return f.call(this, o, all, hits); }; }
"""),
("    if (!OPT.boneSkip) return updateFull.call(this);\n","    if (resting) restBones(this);\n    if (!OPT.boneSkip) return updateFull.call(this);\n"),
("  stallMark();                             // v33.0 (R109): a film's long frames, kept for ?diag\n","  stallMark();                             // v33.0 (R109): a film's long frames, kept for ?diag\n  restFrame();                             // v35.0: what is hidden is not gone through, for a chapter that declares it\n"),
("                 farFor, frontFor,","                 farFor, frontFor, restFor, resting: () => resting,"),
])
edit('tools/net/step.mjs',[
("if (WORKED.get(s) !== P.now) { WORKED.set(s, P.now); s.updateMatrixWorld(); } if (c && !c.parent) c.updateMatrixWorld(); };\n",
 """if (WORKED.get(s) !== P.now) { WORKED.set(s, P.now); s.updateMatrixWorld(); if (s === E.scene) { if (E.resting && E.resting()) worn(); if (process.env.TRUTH) truth(s); } } if (c && !c.parent) c.updateMatrixWorld(); };
/* (render.restHidden, main.js: hidden things are not gone through. The bones a shown skin wears are, before it is drawn, though they stand in a body put away: as the renderer asks for them; and his own hands, read here the moment they are shown, a drawing before the game would) */
const worn = () => { E.scene.traverseVisible(o => { if (o.isSkinnedMesh && o.skeleton) o.skeleton.update(); }); if (E.handsRoot) E.handsRoot.updateWorldMatrix(true, true); };
/* TRUTH=<a folder>: IS EVERY SHOWN THING WHERE ITS OWN NUMBERS SAY? (render.restHidden, main.js: hidden things are not gone through.) At every drawing each shown thing's place, and every bone of a shown skin, is worked out once more from the numbers alone, up the whole chain, and held to the one the picture would be drawn with, bit for bit. A chapter may keep some of its own still on purpose (the finale's street people between two poses): what counts is that a build with the rule and one without it name the same things, the same number of times */
const TRU = { n: 0, of: 0, bad: new Map() }; let TM = null; const truth = (s) => { const M4 = s.matrixWorld.constructor, at = new Map(), of = (o) => { let m = at.get(o); if (m) return m; let L = o.matrix; if (o.matrixAutoUpdate) { L = new M4().compose(o.position, o.quaternion, o.scale); if (o.pivot) L = o.matrix; } m = o.matrixWorldAutoUpdate === false ? o.matrixWorld : o.parent ? new M4().multiplyMatrices(of(o.parent), L) : L; at.set(o, m); return m; };
  const hold = (o, w) => { TRU.of++; const a = of(o).elements, b = o.matrixWorld.elements; for (let i = 0; i < 16; i++) if (a[i] !== b[i] && !(Math.abs(a[i] - b[i]) < 1e-12)) { const k = w + ' ' + (o.name || o.type) + ' < ' + (o.parent ? o.parent.name || o.parent.type : ''); const q = TRU.bad.get(k) || [0, 0]; q[0]++; q[1] = Math.max(q[1], Math.abs(a[i] - b[i])); TRU.bad.set(k, q); return; } };
  TRU.n++; s.traverseVisible(o => { hold(o, 'thing'); if (o.isSkinnedMesh && o.skeleton) for (const b of o.skeleton.bones) if (b) hold(b, 'bone'); }); };
if (process.env.TRUTH) process.on('exit', () => fs.writeFileSync(path.join(process.env.TRUTH, `${key}.${process.pid}.json`), JSON.stringify({ key, dist: process.env.ENC_DIST, only: ONLY, n: TRU.n, of: TRU.of, bad: [...TRU.bad] })));      // (net.mjs reads them, and says NOT PROVED where nothing was read)
"""),
("paintNow = endOfSec || i === 0; E.scene.updateMatrixWorld(); const cam = E.camera;","paintNow = endOfSec || i === 0; E.scene.updateMatrixWorld(); if (E.resting && E.resting()) worn(); const cam = E.camera;"),
])

edit('tools/patchthree.mjs',[
("   `npm run build` runs it before esbuild bundles three. It is idempotent",
"""   v35.0 (25 Dec 2026, H-SPEED) · WHAT RESTED IS WALKED THE MOMENT IT IS DRAWN. In a chapter that declares `render: { restHidden: true }` the frame's walk over every thing's place leaves hidden things out and marks them (`encRest`, main.js). A thing shown after that walk, in the drawing itself, is met here still marked: its place, and all that
     hangs on it, is worked out before the renderer asks whether it stands in the picture. In any other chapter nothing is ever marked, and this asks one question of each thing and goes on.

   `npm run build` runs it before esbuild bundles three. It is idempotent"""),
("const PATCHES = [\n",
"""const PATCHES = [
  { what: 'a thing that rested, hidden, is walked as it is met shown',
    orig: '\\t\\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\\n\\n\\t\\t\\tif ( object.visible === false ) return;\\n',
    ours: '\\t\\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\\n\\n\\t\\t\\tif ( object.visible === false ) return;\\n\\t\\t\\tif ( object.encRest === true ) object.updateMatrixWorld();      // encounters v35.0 (tools/patchthree.mjs)\\n' },
"""),
])
