R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:100],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('src/main.js',[("let ctxGuardT = 0;\n","let ctxGuardT = 0;\nlet treeTurn = 0;                          // v34.0: how many times anything has been hung on anything or taken down (below, with the matrices): the soft focus's list asks it\n")])
edit('masters/v33.0/parts/b_world.js',[
# back to what it was, and the flag round the one call alone
(", xr = renderer.xr.enabled, mu = sc.matrixWorldAutoUpdate;\n        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false; sc.matrixWorldAutoUpdate = false;      // (v34.0: we are in the middle of the picture's own drawing: every place in the world was worked out as it began)\n",
 ", xr = renderer.xr.enabled;\n        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false;\n"),
("renderer.shadowMap.autoUpdate = prevAuto; sc.matrixWorldAutoUpdate = mu;\n        renderer.setRenderTarget(prevT); mirrorOut","renderer.shadowMap.autoUpdate = prevAuto;\n        renderer.setRenderTarget(prevT); mirrorOut"),
("        renderer.render(sc, cam);\n        filmLightAim(camera);\n","        placedDraw(renderer, sc, cam);\n        filmLightAim(camera);\n"),
("if (renderer.autoClear === false) renderer.clear(); renderer.render(sc, cam); } finally { renderer.setRenderTarget(prevT);","if (renderer.autoClear === false) renderer.clear(); placedDraw(renderer, sc, cam); } finally { renderer.setRenderTarget(prevT);"),
("    const MIR = { busy: false, n: 0, list: [], warmed: false, sz: new THREE.Vector2(),\n",
 "    /* (v34.0, H-SPEED) a picture drawn in the middle of the screen's own: every place in the world was worked out as that drawing began, so none is worked out again (the whole scene was gone through once more for every mirror in the picture) */\n    const placedDraw = (r, sc, cam) => { const mu = sc.matrixWorldAutoUpdate; sc.matrixWorldAutoUpdate = false; try { r.render(sc, cam); } finally { sc.matrixWorldAutoUpdate = mu; } };\n    const MIR = { busy: false, n: 0, list: [], warmed: false, sz: new THREE.Vector2(),\n"),
])
edit('masters/v33.0/parts/b_worldx_life.js',[
("        X.far = lifeFar(m, fb.scene); for (const q of X.far) dress(q, far); g.add(m); X.model = m;",
 "        X.far = lifeFar(m, fb.scene); for (const q of X.far) dress(q, far); m.traverse(q => { if (q.isBone && !q.parent.isBone) { let hung = false; q.traverse(c => { if (!c.isBone && (c.isMesh || c.isLight || c.isSprite || c.isPoints || c.isLine)) hung = true; }); if (!hung) q.visible = false; } });      // (v34.0: bones draw nothing, and the drawing went through all of them looking for something to draw: 66 a person, every pass)\n        g.add(m); X.model = m;"),
])
