# m1.py <tree>/ : WHAT CANNOT BE SEEN IS NOT SENT: the drawing library's own question, and the engine's answer (H-SPEED, 25 Dec 2026)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:130],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
("   `npm run build` runs it before esbuild bundles three.",
"""   v35.0 (25 Dec 2026, H-SPEED) · WHAT CANNOT BE SEEN IS NOT SENT. three asks of each thing whether the ball round it touches the picture's cone, and that is all it asks: a street under a hotel room is drawn whatever way one looks in the room, behind its walls. Where the engine gives it one (`renderer.encSee`, main.js; a chapter's
     word, `render: { onlySeen: true }`), every thing that passes three's question is asked a second: `begin( lens, its cone )` once a drawing, then `may( thing, part )` of each. `encPart` on a group says through which openings the lens of THIS drawing sees it: null, as ever; 0, through none: nothing under it is gone through or drawn;
     a list of cones: only what stands in one of them. No `encSee`, and nothing is asked.

   `npm run build` runs it before esbuild bundles three."""),
("""    ours: '\\t\\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\\n\\n\\t\\t\\tif ( object.visible === false ) return;\\n\\t\\t\\tif ( object.encRest === true ) object.updateMatrixWorld();      // encounters v35.0 (tools/patchthree.mjs)\\n' },
""","""    ours: '\\t\\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\\n\\n\\t\\t\\tif ( object.visible === false ) return;\\n\\t\\t\\tif ( object.encRest === true ) object.updateMatrixWorld();      // encounters v35.0 (tools/patchthree.mjs)\\n' },
  { what: 'what cannot be seen is not sent: whom to ask, and through what this part of the scene is seen',
    orig: '\\t\\tconst _projScreenMatrix = new Matrix4();\\n',
    ours: '\\t\\tconst _projScreenMatrix = new Matrix4();\\n\\t\\tlet _encSee = null, _encPart = null;      // encounters v35.0 (tools/patchthree.mjs)\\n' },
  { what: 'asked anew as each drawing begins',
    orig: '\\t\\t\\tprojectObject( scene, camera, 0, _this.sortObjects );\\n',
    ours: '\\t\\t\\t_encSee = _this.encSee || null; _encPart = null; if ( _encSee !== null ) _encSee.begin( camera, _frustum );      // encounters v35.0 (tools/patchthree.mjs)\\n\\t\\t\\tprojectObject( scene, camera, 0, _this.sortObjects );\\n' },
  { what: 'a group seen through no opening is passed by, one seen through some says which',
    orig: '\\t\\t\\tconst visible = object.layers.test( camera.layers );\\n\\n\\t\\t\\tif ( visible ) {\\n\\n\\t\\t\\t\\tif ( object.isGroup ) {\\n\\n\\t\\t\\t\\t\\tgroupOrder = object.renderOrder;\\n',
    ours: '\\t\\t\\tconst encPart0 = _encPart;      // encounters v35.0 (tools/patchthree.mjs)\\n\\t\\t\\tif ( _encSee !== null && object.encPart !== null && object.encPart !== undefined ) { if ( object.encPart === 0 ) return; _encPart = object.encPart; }\\n\\n\\t\\t\\tconst visible = object.layers.test( camera.layers );\\n\\n\\t\\t\\tif ( visible ) {\\n\\n\\t\\t\\t\\tif ( object.isGroup ) {\\n\\n\\t\\t\\t\\t\\tgroupOrder = object.renderOrder;\\n' },
  { what: 'a card of light, asked',
    orig: '\\t\\t\\t\\t\\tif ( ! object.frustumCulled || _frustum.intersectsSprite( object ) ) {\\n',
    ours: '\\t\\t\\t\\t\\tif ( ( ! object.frustumCulled || _frustum.intersectsSprite( object ) ) && ( _encSee === null || _encSee.may( object, _encPart ) ) ) {      // encounters v35.0 (tools/patchthree.mjs)\\n' },
  { what: 'and every other thing',
    orig: '\\t\\t\\t\\t\\tif ( ! object.frustumCulled || _frustum.intersectsObject( object ) ) {\\n',
    ours: '\\t\\t\\t\\t\\tif ( ( ! object.frustumCulled || _frustum.intersectsObject( object ) ) && ( _encSee === null || _encSee.may( object, _encPart ) ) ) {      // encounters v35.0 (tools/patchthree.mjs)\\n' },
  { what: 'and the group\\'s own openings given back as it is left',
    orig: '\\t\\t\\t\\tprojectObject( children[ i ], camera, groupOrder, sortObjects );\\n\\n\\t\\t\\t}\\n\\n\\t\\t}\\n',
    ours: '\\t\\t\\t\\tprojectObject( children[ i ], camera, groupOrder, sortObjects );\\n\\n\\t\\t\\t}\\n\\n\\t\\t\\t_encPart = encPart0;      // encounters v35.0 (tools/patchthree.mjs)\\n\\n\\t\\t}\\n' },
"""),
])
edit('src/main.js',[
("function restFrame() { resting = OPT.restHidden",
"""/* v35.0 (25 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops") · WHAT CANNOT BE SEEN IS NOT SENT (the hundred-and-eighteenth seam, `render: { onlySeen: true }`). Asked thing by thing of the card itself (tools/gpu/unseen.mjs), nine drawings in ten in the finale's rooms showed not
   one point: the street and the city under the hotel, drawn behind the walls whatever way he looked; the two leads, up to 640,000 triangles, drawn while they stood behind the lens; long flat things whose ball touched the picture and whose box did not. Each costs a phone a tenth of a millisecond, seen or not. A chapter that declares it has
   three more things asked of whatever three itself would draw (tools/patchthree.mjs, `see` below):
   ITS OWN BOX, not the ball round it, against the picture's cone. A body: every bone of it, with `encReach` metres of skin round each (0.5 unless the skin says; -1: never asked). And THROUGH WHICH OPENINGS it is seen: a chapter that knows its walls lays `encPart` on a group before each drawing (its scene.onBeforeRender, for that
   drawing's own lens, a mirror's too): null, as ever; 0, through none; or the cones `ctx.seeThrough(lens, corners)` gives, one for each window or open door the lens can see it through.
   NEVER ASKED, and so always drawn: what says it must not be left out (frustumCulled off, a body apart), what draws or asks something of its own as it is drawn (its own onBeforeRender), what moves its own points in a shader of its own or on the page. Only in a frame of a film or of play: everything drawn under a curtain, to be made ready,
   is drawn whole. A group given 0 holds no light. What is left out shows not one point: the chapter that declares it proves it (tools/gpu/unseen.mjs with PROVE=2, whole, both screens). `?opt=onlySeen:0` sends everything. Absent, nothing is asked. `seeFor` is a pure function the fixture proves */
let seeing = false;
function seeFor(ch) { return !!(ch && ch.render && ch.render.onlySeen === true); }
function restFrame() { resting = OPT.restHidden"""),
("  renderer.encFront = frontFor(CH); restHid = restFor(CH);\n","  renderer.encFront = frontFor(CH); restHid = restFor(CH); seeing = seeFor(CH);\n"),
("renderer.setPixelRatio(pixelRatioFor(CH)); restHid = restFor(CH);\n","renderer.setPixelRatio(pixelRatioFor(CH)); restHid = restFor(CH); seeing = seeFor(CH);\n"),
("restHidden: true, restAll: false, bandCull: true,","onlySeen: true, restHidden: true, restAll: false, bandCull: true,"),
("""/* v15: A SHADOW NOBODY CASTS. A light that casts shadows puts a shadow-map
""","""/* v35.0 (seam 118, `onlySeen`, above) */
THREE.Object3D.prototype.encPart = null;
const see = (() => {
  const F = new Float64Array(20), REACH = 0.5, has = Object.prototype.hasOwnProperty, c = new THREE.Vector3(), S = { turn: 0, asked: 0, left: 0 };
  /* wholly on the far side of one of these planes? a box; or every bone of a body and its reach */
  const boxOut = (A, q) => { for (let i = 0; i < A.length; i += 4) { const a = A[i], b = A[i + 1], d = A[i + 2]; if (a * q.x + b * q.y + d * q.z + A[i + 3] + Math.abs(a) * q.hx + Math.abs(b) * q.hy + Math.abs(d) * q.hz < 0) return true; } return false; };
  const bodyOut = (A, B, r) => { for (let i = 0; i < A.length; i += 4) { const a = A[i], b = A[i + 1], d = A[i + 2], k = A[i + 3] + r; let all = true; for (let j = 0; j < B.length; j++) { if (!B[j]) continue; const e = B[j].matrixWorld.elements; if (a * e[12] + b * e[13] + d * e[14] + k >= 0) { all = false; break; } } if (all) return true; } return false; };
  const moved = (g) => { const p = g.attributes.position; return p === undefined ? -1 : p.isInterleavedBufferAttribute ? p.data.version : p.version; };
  /* the box round a thing in the world, kept while it stands still. `box`: its own; else the box round its ball, which three has asked already (what a shader moves, or a ball laid by hand round more than the points) */
  const boxOf = (o) => {
    const g = o.geometry, m = o.matrixWorld.elements; let q = o.__see;
    if (q !== undefined && q.g === g && q.m[12] === m[12] && q.m[13] === m[13] && q.m[14] === m[14] && q.m[0] === m[0] && q.m[1] === m[1] && q.m[2] === m[2] && q.m[4] === m[4] && q.m[5] === m[5] && q.m[6] === m[6] && q.m[8] === m[8] && q.m[9] === m[9] && q.m[10] === m[10] && q.v === moved(g)) return q;
    if (q === undefined) q = o.__see = { g: null, m: new Float64Array(16), v: -1, anew: false, box: false, none: false, x: 0, y: 0, z: 0, hx: 0, hy: 0, hz: 0 };
    if (q.g !== g) q.anew = false; else if (q.v !== moved(g)) q.anew = true; q.g = g; q.v = moved(g); q.m.set(m);
    const ball = o.isInstancedMesh || o.isBatchedMesh ? o.boundingSphere : (g.boundingSphere === null && g.attributes.position !== undefined ? (g.computeBoundingSphere(), g.boundingSphere) : g.boundingSphere);
    if (q.anew || !ball || !(ball.radius >= 0) || !Number.isFinite(ball.radius)) { q.none = true; return q; } q.none = false;      // (points laid anew on the page, once: nobody can say, then or later)
    let plain = !(o.isInstancedMesh || o.isBatchedMesh) && !o.morphTargetInfluences && g.attributes.position !== undefined; for (const t of Array.isArray(o.material) ? o.material : [o.material]) if (!t || t.isShaderMaterial) plain = false;
    if (plain) { if (g.boundingBox === null) g.computeBoundingBox(); const b = g.boundingBox, hx = (b.max.x - b.min.x) / 2, hy = (b.max.y - b.min.y) / 2, hz = (b.max.z - b.min.z) / 2, x = b.min.x + hx, y = b.min.y + hy, z = b.min.z + hz, w = Math.sqrt(hx * hx + hy * hy + hz * hz);
      plain = Number.isFinite(w) && ball.radius <= w * 1.0005 + 1e-5 && Math.abs(ball.center.x - x) + Math.abs(ball.center.y - y) + Math.abs(ball.center.z - z) <= w * 0.002 + 1e-4;
      if (plain) { c.set(x, y, z).applyMatrix4(o.matrixWorld); q.x = c.x; q.y = c.y; q.z = c.z; q.hx = Math.abs(m[0]) * hx + Math.abs(m[4]) * hy + Math.abs(m[8]) * hz + 0.002; q.hy = Math.abs(m[1]) * hx + Math.abs(m[5]) * hy + Math.abs(m[9]) * hz + 0.002; q.hz = Math.abs(m[2]) * hx + Math.abs(m[6]) * hy + Math.abs(m[10]) * hz + 0.002; } }
    if (!plain) { c.copy(ball.center).applyMatrix4(o.matrixWorld); q.x = c.x; q.y = c.y; q.z = c.z; q.hx = q.hy = q.hz = ball.radius * o.matrixWorld.getMaxScaleOnAxis() + 0.002; }
    q.box = plain; return q;
  };
  /* the picture's four sides and its near one (a mirror's lens is cut off at its glass; its far side says nothing) */
  S.begin = (cam, fr) => { S.turn++; const P = fr.planes; for (let i = 0; i < 5; i++) { const p = P[i < 4 ? i : cam.reversedDepth ? 4 : 5]; F[i * 4] = p.normal.x; F[i * 4 + 1] = p.normal.y; F[i * 4 + 2] = p.normal.z; F[i * 4 + 3] = p.constant; } };
  S.may = (o, part) => {
    S.asked++;
    if (o.isSkinnedMesh) {
      const sk = o.skeleton, r = o.encReach === undefined ? REACH : o.encReach; if (!(r >= 0) || !sk || o.bindMode === 'detached') return true;
      let s = sk.__see; if (s === undefined) s = sk.__see = { turn: -1, part: null, r: 0, on: true };
      if (s.turn !== S.turn || s.part !== part || s.r !== r) { if (resting) restBones(sk); s.turn = S.turn; s.part = part; s.r = r; s.on = !bodyOut(F, sk.bones, r); if (s.on && part !== null) { s.on = false; for (const p of part) if (!bodyOut(p, sk.bones, r)) { s.on = true; break; } } }
      if (!s.on) S.left++; return s.on;
    }
    if (o.frustumCulled !== true || !o.isMesh || has.call(o, 'onBeforeRender')) return true;
    const q = boxOf(o); if (q.none) return true;
    if (q.box && boxOut(F, q)) { S.left++; return false; }
    if (part !== null) { for (const p of part) if (!boxOut(p, q)) return true; S.left++; return false; }
    return true;
  };
  /* every box worked out under the curtain, not at the first look toward a thing */
  S.ready = (root) => root.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && o.geometry && o.frustumCulled === true && !has.call(o, 'onBeforeRender')) boxOf(o); });
  S.boxOf = boxOf;
  return S;
})();
/* WHAT A LENS SEES THROUGH A FLAT OPENING, its corners in the world, in order (a window, an open door): the cone from the lens through it, as planes (Float64Array, four numbers each, the seen side positive). 0: the opening itself is not in this lens's picture. null: the lens stands in the opening, or in its plane, and nothing can be said */
const _svM = new THREE.Matrix4(), _svE = new THREE.Vector3(), _svA = new THREE.Vector3(), _svB = new THREE.Vector3(), _svC = new THREE.Vector3();
function seeThrough(cam, C, near = 0.04) {
  _svE.setFromMatrixPosition(cam.matrixWorld); _svC.set(0, 0, 0); for (const p of C) _svC.add(p); _svC.divideScalar(C.length);
  _svA.subVectors(C[1], C[0]); _svB.subVectors(C[2], C[0]); _svA.cross(_svB).normalize(); if (Math.abs(_svB.subVectors(_svE, C[0]).dot(_svA)) < near) return null;
  _svM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); const e = _svM.elements; let L = 0, R = 0, T = 0, D = 0, N = 0; const n = C.length;
  for (const p of C) { const x = e[0] * p.x + e[4] * p.y + e[8] * p.z + e[12], y = e[1] * p.x + e[5] * p.y + e[9] * p.z + e[13], w = e[3] * p.x + e[7] * p.y + e[11] * p.z + e[15]; if (x < -w) L++; if (x > w) R++; if (y < -w) D++; if (y > w) T++; if (w <= 0.001) N++; }
  if (L === n || R === n || T === n || D === n || N === n) return 0;
  const A = new Float64Array(n * 4);
  for (let i = 0; i < n; i++) { _svA.subVectors(C[i], _svE); _svB.subVectors(C[(i + 1) % n], _svE); _svA.cross(_svB).normalize(); let k = -_svA.dot(_svE); if (_svA.dot(_svC) + k < 0) { _svA.negate(); k = -k; } A[i * 4] = _svA.x; A[i * 4 + 1] = _svA.y; A[i * 4 + 2] = _svA.z; A[i * 4 + 3] = k + 0.01; }
  return A;
}
/* v15: A SHADOW NOBODY CASTS. A light that casts shadows puts a shadow-map
"""),
("  loadFail,                           // v15.1: a model landed but its placement threw\n","  seeThrough,                         // v35.0 (seam 118): what this drawing's lens sees through a window or a door\n  loadFail,                           // v15.1: a model landed but its placement threw\n"),
("  return warmWorld([]).catch(() => {}).then(() => {\n    try { picsFree(); } catch {} ","  return warmWorld([]).catch(() => {}).then(() => {\n    if (seeing) try { see.ready(scene); } catch {}\n    try { picsFree(); } catch {} "),
("      warmWorld(items).then(() => { try { picsFree(); } catch {} warming = false;","      warmWorld(items).then(() => { if (seeing) try { see.ready(scene); } catch {} try { picsFree(); } catch {} warming = false;"),
("  try {\n  framesDrawn++;                           // v22.0: kit.smear lays only the frame drawn just before over this one\n","  renderer.encSee = seeing && OPT.onlySeen && curtainsUp === 0 && !pre.on && !warmFrame ? see : null;      // v35.0 (seam 118): a frame of the game itself; whatever is drawn to be made ready is drawn whole\n  try {\n  framesDrawn++;                           // v22.0: kit.smear lays only the frame drawn just before over this one\n"),
("  } finally { if (LIFE.laid) LIFE.off(); camera.encSeen = null; if (band)","  } finally { renderer.encSee = null; if (LIFE.laid) LIFE.off(); camera.encSeen = null; if (band)"),
("  if (forceDraw > 0) forceDraw--;\n  if (shadowDirty > 0)","  const warmFrame = forceDraw > 0; if (warmFrame) forceDraw--;\n  if (shadowDirty > 0)"),
("                 farFor, frontFor, restFor, resting: () => resting,","                 farFor, frontFor, restFor, seeFor, seeThrough, see, seeing: () => seeing, resting: () => resting,"),
])
