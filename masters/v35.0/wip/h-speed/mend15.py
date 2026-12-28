import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
("     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest\n",
 "     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest.\n     AND THE LARGER A SURFACE, THE LATER, where the engine asks for it (`renderer.encMeasure`, main.js `render.frontFirst`: a function that gives a thing's own surface in square metres, asked once a shape): a room's things before its walls and floor, a crowd before the ground\n     it stands on. The things that wear one paint stay together, placed by the largest of them, so nothing is switched more often than before. Not asked for: three's order among them, as ever\n"),
("    orig: '\\t\\trenderItemsIndex = 0;\\n\\n\\t\\topaque.length = 0;\\n',\n    ours: '\\t\\trenderItemsIndex = 0;\\n\\t\\tranked = plain = false;      // encounters v34.0 (tools/patchthree.mjs)\\n\\n\\t\\topaque.length = 0;\\n' },",
 "    orig: '\\tfunction init() {\\n\\n\\t\\trenderItemsIndex = 0;\\n\\n\\t\\topaque.length = 0;\\n',\n    ours: '\\tfunction init( by ) {\\n\\n\\t\\trenderItemsIndex = 0;\\n\\t\\tranked = plain = false; measure = by || null;      // encounters v34.0 (tools/patchthree.mjs)\\n\\n\\t\\topaque.length = 0;\\n' },\n  { what: 'the engine\\'s own measure of a surface, if it gives one',\n    orig: '\\t\\t\\tcurrentRenderList.init();\\n',\n    ours: '\\t\\t\\tcurrentRenderList.init( _this.encMeasure );      // encounters v34.0 (tools/patchthree.mjs)\\n' },"),
("\\tlet ranked = false, plain = false;\n","\\tlet ranked = false, plain = false, measure = null;\n"),
("\\t\\titem.first = 0;\n","\\t\\titem.first = 0; item.big = 0;\n"),
("\\t\\tif ( item.first !== 0 ) ranked = true;\n",
 "\\t\\tif ( item.first !== 0 ) ranked = true;\n\\t\\telse if ( measure !== null ) {\n\n\\t\\t\\tif ( item.geometry.encArea === undefined ) item.geometry.encArea = measure( object );\n\\t\\t\\tif ( ! ( material.encArea >= item.geometry.encArea ) ) material.encArea = item.geometry.encArea;\n\\t\\t\\titem.big = material.encArea; ranked = true;\n\n\\t\\t}\n"),
("a.first - b.first || a.material.id - b.material.id ||","a.first - b.first || a.big - b.big || a.material.id - b.material.id ||"),
])
edit('src/main.js',[
("function applyRender() {\n","""/* v34.0 (24 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops") · WHAT STANDS IN FRONT IS PAINTED FIRST (the hundred-and-tenth seam, `render: { frontFirst: true }`). The library draws a chapter's solid things in the order their paints were made: the walls first, and every
   table, tree and stall over them, each point of the picture painted 1.5 to 2 times over. A chapter that declares it has its people first (that much is every chapter's: tools/patchthree.mjs) and then its things by their own surface, the smallest before the largest: a room's shell, a road,
   a meadow come last, and are painted only where nothing stands before them. The same picture to the point wherever no two surfaces share a plane; absent, three's own order. A thing's surface is worked out once, as it is first drawn (under the curtain): three thousand of its triangles at the most.
   `surfaceFor` is a pure function the fixture proves both ways */
const _sfA = new THREE.Vector3(), _sfB = new THREE.Vector3(), _sfC = new THREE.Vector3();
function surfaceOf(o) {
  const g = o.geometry, P = g.attributes.position, I = g.index; if (!P || !P.count) return 0; const all = Math.floor((I ? I.count : P.count) / 3), step = Math.max(1, Math.ceil(all / 3000)); let s = 0, n = 0;
  for (let t = 0; t < all; t += step, n++) { const q = t * 3; _sfA.fromBufferAttribute(P, I ? I.getX(q) : q); _sfB.fromBufferAttribute(P, I ? I.getX(q + 1) : q + 1).sub(_sfA); _sfC.fromBufferAttribute(P, I ? I.getX(q + 2) : q + 2).sub(_sfA); s += _sfB.cross(_sfC).length() / 2; }
  const m = o.matrixWorld.getMaxScaleOnAxis(), a = s / Math.max(1, n) * all * m * m; return Number.isFinite(a) ? a : 0;
}
function surfaceFor(ch) { return ch && ch.render && ch.render.frontFirst === true ? surfaceOf : null; }
function applyRender() {
  renderer.encMeasure = surfaceFor(CH);
"""),
])
edit('masters/v33.0/parts/a_head.js',[("    render: { freePictures: true, grade: GRADES.ROOM, far: 1700 },","    render: { freePictures: true, frontFirst: true, grade: GRADES.ROOM, far: 1700 },")])
