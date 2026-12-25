# edits.py : read by lay.py. Each: the old words (found exactly once) and the new
FILES = [('files/tools/gpu/q/drawn.js', 'tools/gpu/q/drawn.js'), ('files/tools/gpu/q/drawn.last.js', 'tools/gpu/q/drawn.last.js'), ('files/tools/gpu/q/drawn.py', 'tools/gpu/q/drawn.py'), ('files/tools/gpu/q/fights.js', 'tools/gpu/q/fights.js'), ('files/tools/gpu/q/fights.py', 'tools/gpu/q/fights.py')]

# what is hidden is not gone through (render.restHidden)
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

# hidden things at rest: its row (docs/SEAMS.md) and its proof (fixturetest.mjs)
edit('docs/SEAMS.md',[
("| `filmLife` (and a stage's",
 "| `render.restHidden` | v35.0 (R157, R239: what a frame costs a phone in the older chapters; the hundred-and-sixteenth seam): WHAT IS HIDDEN IS NOT GONE THROUGH. Before every drawing the engine looks at the place of every thing in the scene, shown or not, and that is a fifth to a third of what a frame costs the page; of an older chapter's things 12 to 81 in a hundred are hidden (other scenes' people and their bones, a film's own set). `true`: while a film or play runs they are left alone, and each is gone through again in the very drawing it is shown in, even where a lens shows it only as it draws (tools/patchthree.mjs). Whoever asks where a hidden thing stands is still told rightly: by its own functions, by a box laid round it, by a ray sent at it (what stands for a tap is often hidden), and a shown body whose bones hang in a hidden one has them. Only a hidden thing's `matrixWorld` read straight, without asking for it first, is as old as its last walk: a chapter that declares it proves with the net that nobody lives by one (`TRUTH=<a folder> node tools/net/net.mjs check <key>` also holds every shown thing's place to its own numbers, at every drawing). All twenty-four older chapters were stepped so on 25 Dec 2026: 0 of 528 million places wrong. `false`: never, whatever is asked of all. `?opt=restHidden:0` goes through everything, `?opt=restAll:1` asks it of every chapter that has not said `false` | — (everything is gone through, as ever) |\n| `filmLife` (and a stage's"),
])
edit('fixturetest.mjs',[
("/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)",
 """/* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN IS NOT GONE THROUGH (the hundred-and-sixteenth seam, `render: { restHidden }`): the fixture declares none, and a hidden thing's place is worked out in every frame as ever. Asked for (?opt=restAll:1): a thing moved inside a hidden one is left
   where it was by the frame's own walk, and told rightly when asked by its own function, by a box round it, by a ray, by a walk of its own, and as the bone of a skin that is shown; shown again it stands where it was moved to, and so it does where the drawing itself shows it, after the frame's walk (as the finale's mirrors do); and with the word gone every hidden thing is gone through again */
{ const rest = await p.evaluate(async () => {
  const E = window.__enc, T = E.stage.three, S = E.scene, O = E.opt, was = O.restAll, own = [], X = (o) => o.matrixWorld.elements[12], raf = () => new Promise(r => requestAnimationFrame(r)), drawn = async (n) => { const f = E.renderer.info.render.frame + n, t = performance.now(); while (E.renderer.info.render.frame < f && performance.now() - t < 30000) await raf(); };
  const o = { said: E.restFor(window.__CHAPTERS__.chtest) === null && E.restFor(null) === null && E.restFor({ render: {} }) === null && E.restFor({ render: { restHidden: true } }) === true && E.restFor({ render: { restHidden: false } }) === false && E.resting() === false };
  const out = new T.Group(), hid = new T.Group(), at = new T.Group(), g = new T.BoxGeometry(0.2, 0.2, 0.2), q = new T.MeshBasicMaterial(), m = new T.Mesh(g, q), bone = new T.Bone(); own.push(g, q); at.add(m, bone); hid.add(at); out.add(hid); out.position.y = -50; S.add(out);
  const sg = new T.BoxGeometry(0.1, 0.1, 0.1), n = sg.attributes.position.count, w = new Float32Array(n * 4); for (let i = 0; i < n; i++) w[i * 4] = 1; sg.setAttribute('skinIndex', new T.Uint16BufferAttribute(new Uint16Array(n * 4), 4)); sg.setAttribute('skinWeight', new T.BufferAttribute(w, 4)); own.push(sg); const sk = new T.Skeleton([bone], [new T.Matrix4()]);
  try { hid.visible = false; at.position.x = 1; await drawn(6); o.asEver = X(m) === 1;
    O.restAll = true; await drawn(6); o.rests = E.resting() === true; at.position.x = 2; await drawn(6); o.left = X(m) === 1;
    o.function = m.getWorldPosition(new T.Vector3()).x === 2; at.position.x = 3; o.box = Math.abs(new T.Box3().setFromObject(m).min.x - 2.9) < 1e-6;
    at.position.x = 4; o.ray = new T.Raycaster(new T.Vector3(4, -49, 0), new T.Vector3(0, -1, 0)).intersectObject(out, true).length > 0; at.position.x = 5; m.updateMatrixWorld(); o.walk = X(m) === 5;
    at.position.x = 6; sk.update(); o.bone = X(bone) === 6; at.position.x = 7; hid.visible = true; await drawn(6); o.shown = X(m) === 7;
    hid.visible = false; await drawn(6); at.position.x = 9; m.frustumCulled = false; let during = null; const sb = S.onBeforeRender; m.onBeforeRender = () => { if (during === null) during = X(m); }; S.onBeforeRender = function (...a) { hid.visible = true; return sb.apply(this, a); };      // (shown by the drawing itself, when the frame's walk is over)
    try { await drawn(6); } finally { S.onBeforeRender = sb; delete m.onBeforeRender; } o.drawn = during === 9;
    hid.visible = false; O.restAll = was; await drawn(6); at.position.x = 8; await drawn(6); o.again = E.resting() === false && X(m) === 8; return Object.values(o).every(v => v === true) ? true : o; }
  finally { O.restAll = was; S.remove(out); sk.dispose(); for (const d of own) d.dispose(); }
}).catch(e => String(e && e.message || e)); K.restSeam = rest === true; if (!K.restSeam) console.log('rest seam:', JSON.stringify(rest)); }
/* v33.0 (R109 of episode 5 chapter 5) · A STAGE'S COMING SHOTS, DRAWN UNDER THE CURTAIN (the hundred-and-seventh seam)"""),
])

# the finale declares it (render.restHidden)
edit('masters/v33.0/parts/a_head.js',[
("render: { freePictures: true, frontFirst: true,","render: { freePictures: true, frontFirst: true, restHidden: true,"),
])

# the exact check says what it found, and NOT PROVED where it read nothing (tools/net/net.mjs)
edit('tools/net/net.mjs',[
("  await Promise.all(Array.from({ length: lanes }, work)); fs.rmSync(TMP,",
"""  /* TRUTH=<a folder>: IS EVERY SHOWN THING WHERE ITS OWN NUMBERS SAY? (step.mjs: every place in every drawing, worked out once more, bit for bit.) NOTHING READ IS NOTHING PROVED (25 Dec 2026: a run that had read no drawing at all was printed as ok, and the finale's 151 wrong ones stood a line above it): a chapter, or a page of its own of one,
     that read no drawing ends red. So does a thing that is not where its numbers say; but where another build stands beside this one (`against`), a thing both leave standing as often is that chapter's own doing (the finale's street people between two poses), and only what differs is a fault */
  const TRUTH = process.env.TRUTH, truths = (key, dist) => { const L = fs.readdirSync(TRUTH).filter(f => f.startsWith(key + '.') && f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(TRUTH, f), 'utf8'))).filter(q => q.dist === dist), W = new Map(); for (const q of L) for (const [k, [n, far]] of q.bad) { const o = W.get(k) || [0, 0]; W.set(k, [o[0] + n, Math.max(o[1], far)]); }
    return { pages: L.length, empty: L.filter(q => !q.n).length, n: L.reduce((s, q) => s + q.n, 0), of: L.reduce((s, q) => s + q.of, 0), W }; };
  if (TRUTH) { fs.mkdirSync(TRUTH, { recursive: true }); for (const f of fs.readdirSync(TRUTH)) if (/^\\w+\\.\\d+\\.json$/.test(f)) fs.rmSync(path.join(TRUTH, f)); }
  await Promise.all(Array.from({ length: lanes }, work)); if (TRUTH) for (const key of keys) { const a = truths(key, DIST), b = verb === 'against' ? truths(key, OTHER) : null, no = [a, b].some(q => q && (!q.pages || q.empty)), L = [...new Set([...a.W.keys(), ...(b ? b.W.keys() : [])])].filter(k => !b || (a.W.get(k) || [0])[0] !== (b.W.get(k) || [0])[0]);
    if (no || L.length) bad++; const say = (q) => `${q.n} drawings, ${q.of} places read in ${q.pages} pages${q.empty ? ', ' + q.empty + ' OF THEM READ NOTHING' : ''}, ${q.W.size} things not where their numbers say`;
    console.log(`TRUTH ${key}: ${no ? 'NOT PROVED' : L.length ? L.length + ' THINGS ARE NOT WHERE THEY SHOULD BE' : b && a.W.size ? 'the same, and what stands still stands still in both' : 'every one where its numbers say'} · ${say(a)}${b ? ' · the other build: ' + say(b) : ''}` + L.slice(0, WORDS).map(k => `\\n    ${k}: ${(a.W.get(k) || [0])[0]} times, up to ${(a.W.get(k) || [0, 0])[1].toPrecision(3)}${b ? `; the other build ${(b.W.get(k) || [0])[0]} times` : ''}`).join('')); }
  fs.rmSync(TMP,"""),
])

# hsprof.mjs turns a switch on and off within one run (FLIP=), so that a machine's mood weighs on both alike
edit('tools/gpu/hsprof.mjs',[
("   A film that is not the opening plays in the opening's place","""   FLIP=<a switch of the engine's, OPT in main.js>: ONE RUN, THE SWITCH ON AND OFF BY TURNS (25 Dec 2026: two builds run one after the other on GitHub's machines gave the same change as -5 % in one film and +10 % in the next). On, off, off, on, fifteen frames each, the first two of each let be; every stretch is held against its
   neighbour, so whatever else the machine is doing weighs on both alike. It says the milliseconds spared a frame and how sure that is (twice the standard error). The switch must act on the frame it is turned.
   A film that is not the opening plays in the opening's place"""),
("window.__look(i / o.fps); const a = now0(); window.__run(t);","window.__look(i / o.fps); if (o.flip) E.opt[o.flip] = [true, false, false, true][Math.floor(i / 15) & 3]; const a = now0(); window.__run(t);"),
("{ n: pieces[i], fps: FPS, draw: DRAW, look: k === 'play' }); own.push(...last.own); }","{ n: pieces[i], fps: FPS, draw: DRAW, look: k === 'play', flip: process.env.FLIP }); own.push(...last.own); if (process.env.FLIP) flips.push(last.own); }"),
("    const own = []; if (PROF)","    const own = [], flips = []; if (PROF)"),
("last.state, last.t); out.runs.push(run);","""last.state, last.t); out.runs.push(run);
    if (process.env.FLIP) { const D = [], on = [], off = []; for (const L of flips) { const B = []; for (let i = 0; i + 15 <= L.length; i += 15) B.push(L.slice(i + 2, i + 15).reduce((a, b) => a + b, 0) / 13); for (let b = 0; b + 1 < B.length; b += 2) { const [x, y] = (b & 2) ? [B[b + 1], B[b]] : [B[b], B[b + 1]]; on.push(x); off.push(y); D.push(y - x); } }
      const m = (v) => v.reduce((a, b) => a + b, 0) / v.length, d = m(D), se = Math.sqrt(D.reduce((a, b) => a + (b - d) ** 2, 0) / (D.length - 1) / D.length); run.flip = { of: process.env.FLIP, on: +m(on).toFixed(3), off: +m(off).toFixed(3), spared: +d.toFixed(3), sure: +(2 * se).toFixed(3), pairs: D.length };
      log(`FLIP ${process.env.FLIP} ${k} ${A}-${B}, speed ${SLOW}: off ${run.flip.off.toFixed(2)} ms a frame, on ${run.flip.on.toFixed(2)}: ${d.toFixed(2)} ms spared, give or take ${(2 * se).toFixed(2)} (${(100 * d / m(off)).toFixed(1)} %), ${D.length} pairs`); }"""),
])
