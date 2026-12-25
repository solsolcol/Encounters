# sure.py <main.js> <b_world.js> : two things made sure (25 Dec 2026): a group whose inside moves is placed anew, and a thing its own shader moves is judged by its ball only
import sys
def edit(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:130],s.count(a)); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('sure:',p.split('/')[-1],len(pairs))
edit(sys.argv[1],[
("  const moved = (g) => { const p = g.attributes.position; return p === undefined ?","  /* (a material whose own words move its points in the shader: its box on the page is not where it is drawn) */\n  const SHIFT = new WeakMap(), shifts = (m) => { const f = m.onBeforeCompile; if (typeof f !== 'function' || f === THREE.Material.prototype.onBeforeCompile) return false; let v = SHIFT.get(f); if (v === undefined) SHIFT.set(f, v = /begin_vertex|project_vertex|transformed|gl_Position/.test(String(f))); return v; };\n  const moved = (g) => { const p = g.attributes.position; return p === undefined ?"),
("if (!t || t.isShaderMaterial) plain = false;","if (!t || t.isShaderMaterial || shifts(t)) plain = false;"),
])
edit(sys.argv[2],[
("    /* the place a thing belongs to: its whole box inside that place's walls, or wholly before the lobby's glass; or null. Worked out again when it is moved, by how far it reaches from its own middle */\n",
 "    /* the place a thing belongs to: its whole box inside that place's walls, or wholly before the lobby's glass; or null (a card of light, which turns to whoever looks; a body; a lot whose copies are moved). Worked out again whenever it, or anything shown inside it that can move by itself, is not where it was */\n    let _c55 = 0, _k55 = 0; const cellSum = (o) => { if (!o.visible) return; if (o.encRest === true) o.updateMatrixWorld(); const e = o.matrixWorld.elements, c = o.children; _k55 = (_k55 + 0.6180339887) % 1; _c55 += (1 + _k55) * (1 + e[12] + e[13] * 1.3 + e[14] * 1.7 + e[0] * 2.3 + e[1] * 2.9 + e[2] * 3.7 + e[5] * 4.3 + e[8] * 5.3 + e[10] * 6.1);      // (each weighed by its turn: two leaves sliding apart do not cancel)\n      for (let i = 0; i < c.length; i++) cellSum(c[i]); };\n"),
])
s=open(sys.argv[2],encoding='utf-8').read(); i=s.index("    function cellOfThing(K, o) {"); j=s.index("    /* (a floor left: whatever was laid"); 
s=s[:i]+"""    const moves55 = (s) => s.matrixAutoUpdate !== false || s.children.some(moves55);
    function cellOfThing(K, o) {
      if (o.encRest === true) o.updateMatrixWorld(); const e = o.matrixWorld.elements, q = o.__c55 || (o.__c55 = { K: null, c: null, at: 0, still: false, n: -1, x: 0, y: 0, z: 0, a: 0, b: 0 });
      if (q.K === K && q.still && q.n === o.children.length && q.x === e[12] && q.y === e[13] && q.z === e[14] && q.a === e[0] && q.b === e[2]) return q.c;
      _c55 = _k55 = 0; cellSum(o); if (q.K === K && !q.still && q.at === _c55) return q.c;
      q.K = K; q.at = _c55; q.c = null; q.still = !o.children.some(moves55); q.n = o.children.length; q.x = e[12]; q.y = e[13]; q.z = e[14]; q.a = e[0]; q.b = e[2]; let no = false; o.traverse(s => { if (s.isSprite || s.isPoints || s.isSkinnedMesh || (s.isInstancedMesh && s.instanceMatrix.usage === THREE.DynamicDrawUsage)) no = true; }); if (no) return null;
      const B = CELL55.b.setFromObject(o), w = COR.wall / 2 - 0.005, x0 = B.min.x, x1 = B.max.x, z0 = B.min.z, z1 = B.max.z; if (B.isEmpty() || !Number.isFinite(x0 + x1 + z0 + z1)) return null;
      if (z0 > K.front) return q.c = K.OUT; for (const c of K.cells) if (x0 > c.x0 - w && x1 < c.x1 + w && z0 > c.z0 - w && z1 < c.z1 + w) return q.c = c; return null;
    }
"""+s[j:]
open(sys.argv[2],'w',encoding='utf-8').write(s); a="      for (const G of K.kids) for (const o of G.children) if (!K.pass.has(o)) o.encPart = all ? null : of(cellOfThing(K, o));"; s=open(sys.argv[2],encoding='utf-8').read(); assert s.count(a)==1
s=s.replace(a,"      CELL55.n++; let i = 0; for (const G of K.kids) for (const o of G.children) if (!K.pass.has(o)) { const q = o.__c55; i++; o.encPart = all || !o.visible || (q !== undefined && q.K === K && of(q.c) === null && ((CELL55.n + i) & 63) !== 0) ? null : of(cellOfThing(K, o)); }      // (what is drawn anyway is not asked; one in sixty-four is, each time, in case it has come to stand in one place)")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('cellOfThing written anew')
# (MAIN's question, 25 Dec 2026: does any of it hold a light?) none does today; whatever ever does is always drawn: a light come and gone would build every shader of the picture on the screen
s=open(sys.argv[2],encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); s=s.replace(a,b)
one("    function cellTick(cam, at) {\n",
    "    /* (a thing with a light inside is never left out whole: the number of lights would change, and every shader be built again on the screen. None here has one; asked once of each, the first time it would be) */\n    const lay55 = (o, p) => { if (p === 0) { if (o.__lit55 === undefined) { o.__lit55 = false; o.traverse(s => { if (s.isLight) o.__lit55 = true; }); } if (o.__lit55) p = null; } o.encPart = p; };\n    function cellTick(cam, at) {\n")
one("for (const o of K.out) o.encPart = p; }","for (const o of K.out) lay55(o, p); }")
one("{ const q = o.__c55; i++; o.encPart = all || !o.visible || (q !== undefined && q.K === K && of(q.c) === null && ((CELL55.n + i) & 63) !== 0) ? null : of(cellOfThing(K, o)); }",
    "{ const q = o.__c55; i++; lay55(o, all || !o.visible || (q !== undefined && q.K === K && of(q.c) === null && ((CELL55.n + i) & 63) !== 0) ? null : of(cellOfThing(K, o))); }")
i=s.index("      for (const P of people) if (P.group) { const p = P.group.position; P.group.encPart = "); j=s.index(" }\n",i); L=s[i:j]
assert L.count("P.group.encPart = ")==1 and L.endswith(";"), L
L=L.replace("P.group.encPart = ","lay55(P.group, ")[:-1]+");"
s=s[:i]+L+s[j:]
open(sys.argv[2],'w',encoding='utf-8').write(s); print('no light is ever left out')
# (the desktop's proof, 25 Dec 2026: ending A at 46.7 s and D at 42: a fault of the game's own that the rule happened to hide) a mirror's size is set as its picture is about to be made, not by a glass that makes none
s=open(sys.argv[2],encoding='utf-8').read()
top="        renderer.getDrawingBufferSize(MIR.sz);\n        glassK(cam.position, Math.tan((camera.fov || 60) * Math.PI / 360)); const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);\n"
one(top,"")
one("        MIR.busy = true; MIR.z = at.z; MIR.px = ",
    "        /* (25 Dec 2026, H-SPEED) ITS SIZE IS SET HERE, AS ITS PICTURE IS ABOUT TO BE MADE. It was the first thing asked, of a glass that then made none too: his mirror hangs back to back with hers on the one wall, and with her room in the lens it set the one picture they share to its own size, which empties it, after hers was made and\n           before it was shown: her mirror stood black at the edge of a desktop's picture (ending A at 46.7 s, D at 42) */\n"
    + top + "        MIR.busy = true; MIR.z = at.z; MIR.px = ")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('a mirror sizes only its own picture')
