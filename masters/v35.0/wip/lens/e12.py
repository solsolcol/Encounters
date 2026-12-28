def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/main.js',[
 ("    vec4 f0 = texture2D(cocTex, uv); float lone","    vec4 f0 = texture2D(cocTex, uv);\n    if (focusOn > 2.5) { vec2 tx = 0.75 / vec2(textureSize(cocTex, 0)); f0.r = max(f0.r, max(max(texture2D(cocTex, uv + vec2(tx.x, 0.0)).r, texture2D(cocTex, uv - vec2(tx.x, 0.0)).r), max(texture2D(cocTex, uv + vec2(0.0, tx.y)).r, texture2D(cocTex, uv - vec2(0.0, tx.y)).r))); }      // (28 Dec 2026: beside somebody soft in front the room's softness, read between two of its points, fell to nothing for one of the picture's: a light rim all round his head)\n    float lone"),
])
edit('src/films/shots.mjs',[
 ("blur: C.blur != null ? C.blur : Math.log2(OPENING * 800 / (2 * Math.tan(fov * RAD / 2))) };","blur: C.blur != null ? C.blur : Math.log2((X.kind === 'over' ? 1.5 : 1) * OPENING * 800 / (2 * Math.tan(fov * RAD / 2))) };      // (over a shoulder the lens is opened half as wide again: he is an edge, not a second face)"),
])
