import sys
R=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
W=sys.argv[2] if len(sys.argv)>2 else 'masters/v33.0/parts/b_world.js'
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/patchthree.mjs',[
("  { what: 'a two-sided see-through thing turned over is not a new material',",
"""  { what: 'what stands wholly outside the part of a picture that will be looked at is not sent',
    orig: '\\t\\t\\t_frustum.setFromProjectionMatrix( _projScreenMatrix, WebGLCoordinateSystem, camera.reversedDepth );\\n',
    ours: '\\t\\t\\t_frustum.setFromProjectionMatrix( camera.encSeen ? seenPartOf( camera.encSeen, _projScreenMatrix ) : _projScreenMatrix, WebGLCoordinateSystem, camera.reversedDepth );      // encounters v34.0 (tools/patchthree.mjs)\\n' },
  { what: 'a two-sided see-through thing turned over is not a new material',"""),
("\\'vertexTangents\\', \\'toneMapping\\' ];\\n\\nclass WebGLRenderer {\\n' },",
 "\\'vertexTangents\\', \\'toneMapping\\' ];\\n\\n/* encounters v34.0: a drawing of which only a part will be looked at (a mirror\\'s picture behind its glass, a film between its bars) says which: `camera.encSeen` { x0, y0, x1, y1 }, 0 to 1 across and up. The picture\\'s own numbers are not touched; only what is looked for in it is that part */\\nconst _encSeen = new Matrix4();\\nfunction seenPartOf( s, m ) {\\n\\n\\tconst hx = Math.max( 1e-4, s.x1 - s.x0 ), hy = Math.max( 1e-4, s.y1 - s.y0 );\\n\\treturn _encSeen.set( 1 / hx, 0, 0, ( 1 - s.x0 - s.x1 ) / hx, 0, 1 / hy, 0, ( 1 - s.y0 - s.y1 ) / hy, 0, 0, 1, 0, 0, 0, 0, 1 ).multiply( m );\\n\\n}\\n\\nclass WebGLRenderer {\\n' },"),
])
edit(W,[
("    const MIR = { busy: false, n: 0, list: [], warmed: false, sz: new THREE.Vector2(),\n",
"""    /* (v34.0, 24 Dec 2026, H-SPEED) ONLY THE PART OF A MIRROR'S PICTURE THAT ITS GLASS SHOWS IS DRAWN. Its picture is the whole screen's, and the glass on the wall a quarter of it, the wet road the lower half: the rest was drawn, lit and never looked at, the dearest thing in those shots. `tm` takes a
       point of the glass to its place in its own picture, 0 to 1 across and up; `C` its corners, four by four; `mx`, `my` how far aside its shader reads at the most. Back: that part, inside a film's bars where there are any; 0 where none of the glass is on the screen; null, all of it, where nothing can be
       said. The lens and every pixel inside that part are the same to the bit: the rest is shut off, and what stands wholly outside it is not sent (tools/patchthree.mjs, camera.encSeen) */
    const _sA = new THREE.Vector4(), _sB = new THREE.Vector4(), _sC = new THREE.Vector4(), _sZ = new THREE.Vector2();
    function seenPart(r, tm, C, mx, my) {
      let x0 = 9, y0 = 9, x1 = -9, y1 = -9; const E = 0.02, put = (x, y, w) => { x /= w; y /= w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
      for (let q = 0; q + 3 < C.length; q += 4) for (let i = 0; i < 4; i++) { const a = C[q + i], b = C[q + (i + 1) % 4]; _sA.set(a.x, a.y, a.z, 1).applyMatrix4(tm); _sB.set(b.x, b.y, b.z, 1).applyMatrix4(tm);
        if (_sA.w > E) put(_sA.x, _sA.y, _sA.w); if (_sA.w > E !== _sB.w > E) { const k = (E - _sA.w) / (_sB.w - _sA.w); put(_sA.x + (_sB.x - _sA.x) * k, _sA.y + (_sB.y - _sA.y) * k, E); } }      // (cut off a little before the lens, where it runs past it)
      if (!(x1 >= x0) || !Number.isFinite(x0 + x1 + y0 + y1)) return null;
      if (r.getScissorTest()) { r.getScissor(_sC); r.getSize(_sZ); const h = _sZ.y || 1; if (_sC.w > h * 0.3) { y0 = Math.max(y0, _sC.y / h); y1 = Math.min(y1, (_sC.y + _sC.w) / h); } }      // (a film's bars: nothing under them is shown, and a mirror turns a picture side for side, never up for down)
      if (x1 <= 0 || x0 >= 1 || y1 <= y0 || y1 <= 0 || y0 >= 1) return 0;
      return { x0: Math.max(0, x0 - mx), y0: Math.max(0, y0 - my), x1: Math.min(1, x1 + mx), y1: Math.min(1, y1 + my) };
    }
    /* that part laid on the picture's target: all of it cleared first (a phone's chip, drawing in tiles, then has nothing of the last one to load back), then everything but the part shut off */
    function partOn(r, rt, S) { r.clear(); const x = Math.max(0, Math.floor(S.x0 * rt.width) - 2), y = Math.max(0, Math.floor(S.y0 * rt.height) - 2); rt.scissor.set(x, y, Math.min(rt.width, Math.ceil(S.x1 * rt.width) + 2) - x, Math.min(rt.height, Math.ceil(S.y1 * rt.height) + 2) - y); rt.scissorTest = true; r.setRenderTarget(rt); }
    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(),
"""),
("            clip = new THREE.Vector4(), q = new THREE.Vector4();\n      /* (M6, the night's exchange:",
 "            clip = new THREE.Vector4(), q = new THREE.Vector4(), corners = [0, 1].flatMap(() => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector3(x * gw / 2, y * gh / 2, 0)));      // (the glass flat, and the glass bulging: the second four come forward with `press`)\n      /* (M6, the night's exchange:"),
("        MIR.busy = true; glass.visible = false;\n        const prevT = renderer.getRenderTarget(), prevAuto",
"""        /* (v34.0) the part of it the glass shows; the shader's own reach aside: the ripple's 0.012, a crack's 0.03, what presses out of it 0.03 */
        const U = mat.uniforms, pz = Math.max(0, U.press.value) * 0.085, reach = 0.004 + 0.0125 * Math.abs(U.ripple.value) + (U.crack.value > 0.001 ? 0.031 : 0) + (pz > 0 ? 0.031 : 0); for (let i = 4; i < 8; i++) corners[i].z = pz;
        const S = MIR.whole ? null : seenPart(renderer, tm, corners, reach, reach); MIR.part = S;
        if (S === 0) { if (glass.material !== mat) glass.material = mat; return; }
        MIR.busy = true; glass.visible = false;
        const prevT = renderer.getRenderTarget(), prevAuto"""),
("        renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true);\n        if (renderer.autoClear === false) renderer.clear();\n        filmLightAim(cam, 1.9);",
 "        renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true);\n        if (S) partOn(renderer, rt, S); else if (renderer.autoClear === false) renderer.clear();\n        cam.encSeen = S;\n        filmLightAim(cam, 1.9);"),
("        placedDraw(renderer, sc, cam);\n        filmLightAim(camera);\n","        try { placedDraw(renderer, sc, cam); } finally { cam.encSeen = null; rt.scissorTest = false; }\n        filmLightAim(camera);\n"),
("        wc.position.copy(wv).addScaledVector(wn, 2.2); wc.position.y += 0.07; wc.lookAt(wv); wc.updateMatrixWorld();\n        draw(renderer, sc, wc); } });\n",
 "        wc.position.copy(wv).addScaledVector(wn, 2.2); wc.position.y += 0.07; wc.lookAt(wv); wc.updateMatrixWorld();\n        MIR.whole = true; try { draw(renderer, sc, wc); } finally { MIR.whole = false; } } });\n"),
# the wet road
("at = new THREE.Vector3();\n      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tD: { value: RMIR.rt.texture }, uTM: { value: tm }",
 "at = new THREE.Vector3(), corners = [[-200, 0], [200, 0], [200, 1], [-200, 1]].map(([x, k]) => new THREE.Vector3(LOB.x + x, GY_ROAD + 0.009, ST.road[k]));      // (v34.0: its four corners in the world)\n      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tD: { value: RMIR.rt.texture }, uTM: { value: tm }"),
("        MIR.busy = true; m.visible = false; const wv = WET.mesh && WET.mesh.visible;",
 "        const S = MIR.whole ? null : seenPart(renderer, tm, corners, 0.02, 0.13); RMIR.part = S; if (S === 0) return;      // (v34.0: the road's part of its picture; its own shader draws a light out by 0.122 of the height at the most)\n        MIR.busy = true; m.visible = false; const wv = WET.mesh && WET.mesh.visible;"),
("renderer.state.buffers.depth.setMask(true); if (renderer.autoClear === false) renderer.clear(); placedDraw(renderer, sc, cam); } finally { renderer.setRenderTarget(prevT);",
 "renderer.state.buffers.depth.setMask(true); if (S) partOn(renderer, RMIR.rt, S); else if (renderer.autoClear === false) renderer.clear(); cam.encSeen = S; placedDraw(renderer, sc, cam); } finally { cam.encSeen = null; RMIR.rt.scissorTest = false; renderer.setRenderTarget(prevT);"),
])
edit('src/main.js',[
("  if (band) { renderer.setScissor(0, letterbox.y, letterbox.w, letterbox.h); renderer.setScissorTest(true); }\n  try {\n",
 "  if (band) { renderer.setScissor(0, letterbox.y, letterbox.w, letterbox.h); renderer.setScissorTest(true); }\n  /* v34.0 (H-SPEED): and what stands wholly under a film's bars is not sent at all, in the world's drawing and in the soft focus's (its own reach round a pixel added there): tools/patchthree.mjs, camera.encSeen */\n  if (band && OPT.bandCull) { const H = renderer.getSize(_grs).y || 1; bandSeen.y0 = letterbox.y / H; bandSeen.y1 = (letterbox.y + letterbox.h) / H; camera.encSeen = bandSeen; } else camera.encSeen = null;\n  try {\n"),
("  } finally { if (band) renderer.setScissorTest(false); stallLog.drawMs","  } finally { camera.encSeen = null; if (band) renderer.setScissorTest(false); stallLog.drawMs"),
("let letterbox = null, letterboxTimer = 0;\n","let letterbox = null, letterboxTimer = 0;\nconst bandSeen = { x0: 0, y0: 0, x1: 1, y1: 1 }, focusSeen = { x0: 0, y0: 0, x1: 1, y1: 1 };      // v34.0: the part of the picture between a film's bars, and that part as the soft focus reads it\n"),
("  try {\n    renderer.setScissorTest(false);\n    renderer.setRenderTarget(focus.rt); renderer.setClearColor(0xffffff, 1);",
 "  const seen0 = camera.encSeen; if (seen0) { const m = Math.pow(2, focus.blur) / 800 + 0.015; focusSeen.y0 = Math.max(0, seen0.y0 - m); focusSeen.y1 = Math.min(1, seen0.y1 + m); camera.encSeen = focusSeen; }      // (v34.0: the farthest a pixel's softness is gathered from)\n  try {\n    renderer.setScissorTest(false);\n    renderer.setRenderTarget(focus.rt); renderer.setClearColor(0xffffff, 1);"),
("    renderer.setRenderTarget(prevT); renderer.setScissorTest(sc);\n    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv;","    renderer.setRenderTarget(prevT); renderer.setScissorTest(sc); camera.encSeen = seen0 || null;\n    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv;"),
("const OPT = { instCull: true, sphereCull: true,","const OPT = { bandCull: true, instCull: true, sphereCull: true,"),
])
