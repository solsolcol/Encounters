# mend17.py <folder>/ : WHAT STANDS NEAR IS DRAWN BEFORE WHAT STANDS BEHIND IT (render.frontFirst)
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
("     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest\n",
 "     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest.\n     AND THE NEAR BEFORE THE FAR, where the engine asks for it (`renderer.encFront`, metres; main.js, `render: { frontFirst }`): the things that end nearer than that are drawn by how deep they reach, the furthest point of their own sphere from the lens, those of one paint together:\n     a cup before its table, the table before the floor and the wall it stands by; whatever reaches further keeps three's order after them. Of seven rules tried over twelve chapters this was the cheapest everywhere (1.47 paintings for each point seen, people first; 1.14 so)\n"),
("    orig: '\\t\\trenderItemsIndex = 0;\\n\\n\\t\\topaque.length = 0;\\n',\n    ours: '\\t\\trenderItemsIndex = 0;\\n\\t\\tranked = plain = false;      // encounters v34.0 (tools/patchthree.mjs)\\n\\n\\t\\topaque.length = 0;\\n' },",
 "    orig: '\\tfunction init() {\\n\\n\\t\\trenderItemsIndex = 0;\\n\\n\\t\\topaque.length = 0;\\n',\n    ours: '\\tfunction init( front ) {\\n\\n\\t\\trenderItemsIndex = 0;\\n\\t\\tranked = plain = false; limit = front > 0 ? front : 0; turn = ++ _encTurn;      // encounters v34.0 (tools/patchthree.mjs)\\n\\n\\t\\topaque.length = 0;\\n' },\n  { what: 'and how far the near reaches, if the engine asks for that order too',\n    orig: '\\t\\t\\tcurrentRenderList.init();\\n',\n    ours: '\\t\\t\\tcurrentRenderList.init( _this.encFront );      // encounters v34.0 (tools/patchthree.mjs)\\n' },"),
("\\tlet ranked = false, plain = false;\n","\\tlet ranked = false, plain = false, limit = 0, turn = 0;\n"),
("\\t\\titem.first = 0;\n","\\t\\titem.first = 0; item.reach = Infinity;\n"),
("\\t\\tif ( item.first !== 0 ) ranked = true;\n",
 "\\t\\tif ( item.first !== 0 ) ranked = true;\n\\t\\telse if ( limit > 0 ) {\n\n\\t\\t\\tconst ball = object.boundingSphere || item.geometry.boundingSphere, reach = ball ? item.z + ball.radius * object.matrixWorld.getMaxScaleOnAxis() : Infinity;\n\\t\\t\\tif ( reach < limit ) {\n\n\\t\\t\\t\\titem.reach = reach; ranked = true;\n\\t\\t\\t\\tif ( material.encTurn !== turn ) { material.encTurn = turn; material.encReach = reach; } else if ( reach > material.encReach ) material.encReach = reach;\n\n\\t\\t\\t}\n\n\\t\\t}\n"),
("a drawing of which only a part will be looked at (a mirror\\'s picture","one number for every list begun, whichever scene\\'s it is */\\nlet _encTurn = 0;\\n\\n/* encounters v34.0: a drawing of which only a part will be looked at (a mirror\\'s picture"),
("\\tfunction painterFirst( a, b ) {\n\n\\t\\treturn a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.first - b.first || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.z - b.z || a.id - b.id;\n\n\\t}\n",
 "\\tfunction painterFirst( a, b ) {\n\n\\t\\treturn a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.first - b.first || byReach( a, b ) || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.reach - b.reach || a.z - b.z || a.id - b.id;\n\n\\t}\n\n\\tfunction byReach( a, b ) {\n\n\\t\\tif ( a.reach === Infinity ) return b.reach === Infinity ? 0 : 1;\n\\t\\treturn b.reach === Infinity ? - 1 : a.material.encReach - b.material.encReach;\n\n\\t}\n"),
])

edit('src/main.js',[
("function applyRender() {\n","""/* v34.0 (24 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops") · WHAT STANDS NEAR IS DRAWN BEFORE WHAT STANDS BEHIND IT (the hundred-and-eleventh seam, `render: { frontFirst }`). The library draws a chapter's solid things in the order their
   paints were made: the walls first, and every table, tree and stall over them, so each point of the picture is painted 1.4 to 2.3 times over. A chapter that declares `frontFirst: true` has whatever ends within 25 m of the lens drawn the nearest first (a number: that many metres), and
   the rest after it in the old order (at a distance two faces a hand apart share one depth, and the one drawn last is the one seen: their order is left alone). The people first is every chapter's, declared or not (tools/patchthree.mjs, where both are done). The same picture to the point
   wherever no two solid faces share a plane; a chapter that declares it proves it on its own shots (tools/gpu/hsame.mjs). Absent, 0: three's own order. `frontFor` is a pure function the fixture proves */
const FRONT_FIRST = 25;
function frontFor(ch) { const f = ch && ch.render && ch.render.frontFirst; return f === true ? FRONT_FIRST : f > 0 ? f : 0; }
function applyRender() {
  renderer.encFront = frontFor(CH);
"""),
("renderer.shadowMap.enabled = true;\nrenderer.shadowMap.type = THREE.PCFShadowMap;\n","renderer.shadowMap.enabled = true;\nrenderer.shadowMap.type = THREE.PCFShadowMap;\nrenderer.encFront = frontFor(CH);      // (v34.0: what stands near drawn before what stands behind it, for a chapter that declares it: applyRender)\n"),
("                 farFor,\n","                 farFor, frontFor,\n"),
])
edit('masters/v33.0/parts/a_head.js',[("    render: { freePictures: true, grade: GRADES.ROOM, far: 1700 },","    render: { freePictures: true, frontFirst: true, grade: GRADES.ROOM, far: 1700 },")])
