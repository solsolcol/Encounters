def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:130]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/main.js',[
 ("uniform float focusOn; uniform float fDist; uniform float fRange; uniform float fBlur; uniform float cNear; uniform float cFar;\nvarying vec2 vUv;","uniform float focusOn; uniform float fDist; uniform float fRange; uniform float fBlur; uniform float cNear; uniform float cFar; uniform float fNear;\nvarying vec2 vUv;"),
 ("  vec3 own = col;\n  if (glow > 0.0) {","""  /* (28 Dec 2026, R291: the first shoulder a film shot again was taken over: his soft head ended in a hard line, like paper cut out and laid on the man behind him) SOMEBODY SOFT BEFORE WHOM IT IS SHARP ON. What stands nearer than the focus spreads over what is behind it, as a lens spreads it: at each point, how much of the circle he is blurred by (fNear, its radius) lies on him
     is how much of him is seen there, all of him inside, half at his very outline, nothing a circle's radius off; and under his edge what stands behind is taken from round about, since no picture has it. Asked for by kit.focus's `near` (metres to him) with edge 2; six looks round about first, so that the rest of the picture pays for nothing. Without it, not a word of this is run */
  if (focusOn > 2.5 && fNear > 0.75) {
    float sp = gh(floor(p), 17.0) * 6.2831853, mine = smoothstep(0.15, 0.4, texture2D(cocTex, uv).g * fBlur / fNear), any = mine; for (int i = 0; i < 6; i++) { float aa = float(i) * 1.04719755 + sp; any += texture2D(cocTex, clamp(uv + vec2(cos(aa), sin(aa)) * (i % 2 == 0 ? 0.95 : 0.5) * fNear / res, lo, hi)).g; }
    if (any > 0.0) {
      float L = max(0.0, log2(fNear / 3.5)), A = 0.0, nb = 0.0; vec3 F = vec3(0.0), B = vec3(0.0);
      for (int i = 0; i < 20; i++) { float fi = float(i), rr = fNear * sqrt((fi + 0.5) / 20.0), aa = fi * 2.39996323 + sp; vec2 su = clamp(uv + vec2(cos(aa), sin(aa)) * rr / res, lo, hi); float w = smoothstep(0.15, 0.4, texture2D(cocTex, su).g * fBlur / fNear); vec3 t = textureLod(map, su, L).rgb; F += t * w; A += w; B += t * (1.0 - w); nb += 1.0 - w; }
      vec3 fore = F / max(A, 1e-3); col = mix(mix(col, nb > 0.01 ? B / nb : fore, mine), fore, A / 20.0);
    }
  }
  vec3 own = col;
  if (glow > 0.0) {"""),
 ("uniform sampler2D depthTex; uniform float fDist; uniform float fRange; uniform float fBlur; uniform float cNear; uniform float cFar;\n#include <packing>\nvoid main() {\n  ivec2 p","uniform sampler2D depthTex; uniform float fDist; uniform float fRange; uniform float fBlur; uniform float cNear; uniform float cFar; uniform float strict;\n#include <packing>\nvoid main() {\n  ivec2 p"),
 ("  gl_FragColor = sharp ? vec4(0.0, 0.0, own.x * fBlur","  if (strict > 0.5 && own.y * fBlur >= 0.5) { gl_FragColor = vec4(0.0, own.y, 0.0, 0.0); return; }      // (edge 2: what is soft before the focus is written down as soft to its very outline: it spreads over what is sharp behind it)\n  gl_FragColor = sharp ? vec4(0.0, 0.0, own.x * fBlur"),
 ("cNear: { value: 0.08 }, cFar: { value: 160 } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FOCUS_EDGE,","cNear: { value: 0.08 }, cFar: { value: 160 }, strict: { value: 0 } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FOCUS_EDGE,"),
 ("E[k].value = U[k].value;\n  focusEdgeDraw(focus.er);","E[k].value = U[k].value; E.strict.value = focus.edge === 2 ? 1 : 0;\n  focusEdgeDraw(focus.er);"),
 ("      if (focus.edge) focusEdgePass(U);\n","      U.fNear.value = focus.edge === 2 && focus.near > 0 ? Math.max(0, Math.min(1, 1 / Math.max(0.05, focus.near) - 1 / focus.cur - focus.range / (focus.cur * focus.cur))) * U.fBlur.value : 0;\n      if (focus.edge) focusEdgePass(U);\n"),
 ("  focus.edge = o.edge === 2 ? 2 : !!o.edge;","  focus.near = Number.isFinite(o.near) ? o.near : 0; focus.edge = o.edge === 2 ? 2 : !!o.edge;"),
])
s=open('src/main.js',encoding='utf-8').read(); a="cocTex: { value: null }, focusOn: { value: 0 },"; assert s.count(a)==1; s=s.replace(a,"cocTex: { value: null }, fNear: { value: 0 }, focusOn: { value: 0 },"); open('src/main.js','w',encoding='utf-8').write(s)
edit('src/films/shots.mjs',[
 ("    return { z, id, range, k: C.soft != null","    /* (how far off the one stands over whose shoulder it looks: his soft edge spreads over whoever is sharp behind him) */\n    let near = 0; if (X.kind === 'over' && HD.seen(X.N)) { const e = eyesOf(X.N), c = midOf(e, X.N.tall), s = see(camOf(X.x, X.y, X.z, X.yaw, X.pitch, fov), c.x, c.y, c.z); if (s && s[2] < z - 0.2) near = s[2]; }\n    return { z, id, range, near, k: C.soft != null"),
])
edit('src/films/over.mjs',[("edge: sf ? (O.edge == null ? 2 : O.edge) : true } : null);","edge: sf ? (O.edge == null ? 2 : O.edge) : true, near: sf ? sf.near : 0 } : null);")])
