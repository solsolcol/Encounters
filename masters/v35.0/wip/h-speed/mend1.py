import sys
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:100],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
# ---- three: the other side of a two-sided see-through thing
edit('tools/patchthree.mjs',[
("  { what: 'what three copies of an answer onto its material',",
"""  { what: 'a two-sided see-through thing turned over is not a new material',
    orig: '\\t\\t\\t\\tmaterial.side = BackSide;\\n\\t\\t\\t\\tmaterial.needsUpdate = true;\\n\\t\\t\\t\\t_this.renderBufferDirect( camera, scene, geometry, material, object, group );\\n\\n\\t\\t\\t\\tmaterial.side = FrontSide;\\n\\t\\t\\t\\tmaterial.needsUpdate = true;\\n',
    ours: '\\t\\t\\t\\tmaterial.side = BackSide;\\n\\t\\t\\t\\tsideTurned( material );      // encounters v34.0 (tools/patchthree.mjs)\\n\\t\\t\\t\\t_this.renderBufferDirect( camera, scene, geometry, material, object, group );\\n\\n\\t\\t\\t\\tmaterial.side = FrontSide;\\n\\t\\t\\t\\tsideTurned( material );\\n' },
  { what: 'what three copies of an answer onto its material',"""),
("""		function wireLights( uniforms, ls ) {
""","""		/* a see-through thing with two sides is drawn twice, its back and then its front, and three calls it a new material each time (its version goes up, so its program is worked out from nothing, twice a drawing, for ever). Once it has answers kept, its program is only
		   asked for again, by the side it now shows: the colour space it was drawn for is forgotten, which is one of three's own reasons to ask */
		function sideTurned( material ) {

			const p = properties.get( material );
			if ( p.encAnswers !== undefined && p.__version === material.version ) p.outputColorSpace = ''; else material.needsUpdate = true;

		}

		function wireLights( uniforms, ls ) {
"""),
("if ( keep.length > 11 ||","if ( keep.length > 23 ||"),
("     the same the answer is the same, and only the wiring to this drawing's own lights is done, as three does it. Anything else goes three's own way.\n",
 "     the same the answer is the same, and only the wiring to this drawing's own lights is done, as three does it. Anything else goes three's own way. And a see-through thing with two sides, drawn back then front, no longer counts as a new material twice a drawing.\n"),
])
# ---- the engine: the soft focus's second drawing
edit('src/main.js',[
("""  const stale = (o, pa) => pa !== null && pa.__mzW !== o.__mzPW;
""","""  /* v34.0 (24 Dec 2026, H-SPEED): how many times anything has been hung on something or taken down, anywhere: who keeps a list of the scene's things asks this number, and goes through the whole scene (4,700 things in the finale) only when it has changed */
  for (const k of ['add', 'remove', 'attach']) { const f = O[k]; O[k] = function () { treeTurn++; return f.apply(this, arguments); }; }
  const stale = (o, pa) => pa !== null && pa.__mzW !== o.__mzPW;
"""),
("  let n = 0; scene.traverse(() => { n++; });\n  if (!focus.hide || focus.hideN !== n) {\n    focus.hide = []; focus.hideN = n;\n",
 "  let n = focus.hideN; if (!focus.hide || focus.turn !== treeTurn) { focus.turn = treeTurn; n = 0; scene.traverse(() => { n++; }); }      // (v34.0: counted again only when something was hung or taken down since: it was the whole scene, every frame)\n  if (!focus.hide || focus.hideN !== n) {\n    focus.hide = []; focus.hideN = n;\n"),
("  const sBR = scene.onBeforeRender, sOv = scene.overrideMaterial, sBg = scene.background, sc = renderer.getScissorTest(), prevT = renderer.getRenderTarget();\n  scene.onBeforeRender = () => {}; scene.overrideMaterial = focus.mat; scene.background = null;\n",
 "  const sBR = scene.onBeforeRender, sOv = scene.overrideMaterial, sBg = scene.background, sc = renderer.getScissorTest(), prevT = renderer.getRenderTarget(), sMu = scene.matrixWorldAutoUpdate;\n  scene.onBeforeRender = () => {}; scene.overrideMaterial = focus.mat; scene.background = null; scene.matrixWorldAutoUpdate = false;      // (v34.0: every place in the world was worked out for the picture a moment ago and nothing has moved since: not all of them again)\n"),
("    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv; scene.background = sBg;\n    for (let i = 0; i < focus.hide.length; i++)",
 "    scene.onBeforeRender = sBR; scene.overrideMaterial = sOv; scene.background = sBg; scene.matrixWorldAutoUpdate = sMu;\n    for (let i = 0; i < focus.hide.length; i++)"),
("                hide: null, hideN: -1, drawn: 0, calls: 0, cur: 2, lod: 0 };","                hide: null, hideN: -1, turn: -1, drawn: 0, calls: 0, cur: 2, lod: 0 };"),
])
# ---- the chapter: a mirror's own drawing works no places out again
edit('masters/v33.0/parts/b_world.js',[
("        const prevT = renderer.getRenderTarget(), prevAuto = renderer.shadowMap.autoUpdate, xr = renderer.xr.enabled;\n        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false;\n",
 "        const prevT = renderer.getRenderTarget(), prevAuto = renderer.shadowMap.autoUpdate, xr = renderer.xr.enabled, mu = sc.matrixWorldAutoUpdate;\n        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false; sc.matrixWorldAutoUpdate = false;      // (v34.0: we are in the middle of the picture's own drawing: every place in the world was worked out as it began)\n"),
("        renderer.xr.enabled = xr; renderer.shadowMap.autoUpdate = prevAuto;\n        renderer.setRenderTarget(prevT); mirrorOut(renderer, camera);\n",
 "        renderer.xr.enabled = xr; renderer.shadowMap.autoUpdate = prevAuto; sc.matrixWorldAutoUpdate = mu;\n        renderer.setRenderTarget(prevT); mirrorOut(renderer, camera);\n"),
])
