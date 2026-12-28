R='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/'
def one(p,a,b,n=1):
    s=open(R+p,encoding='utf-8').read(); assert s.count(a)==n,(p,a[:120],s.count(a)); open(R+p,'w',encoding='utf-8').write(s.replace(a,b))
M='src/main.js'
one(M,"uniform float cNear; uniform float cFar; uniform float fNear;\nvarying vec2 vUv;","uniform float cNear; uniform float cFar; uniform sampler2D nearTex; uniform vec2 nearUv;\nvarying vec2 vUv;")
one(M,"        if (focusOn > 2.5 && fNear > 0.75 && s.g > s.r) w = 0.0;","        if (focusOn > 2.5 && s.g > s.r) w = 0.0;")
one(M,"    if (rc > 0.5) {\n      float L = max(0.0, log2(rc / 3.0)), sp = gh(floor(p), 11.0)","    if (rc > 0.5 && (focusOn < 2.5 || f0.r >= f0.g)) {\n      float L = max(0.0, log2(rc / 3.0)), sp = gh(floor(p), 11.0)")
s=open(R+M,encoding='utf-8').read(); a=s.index("  /* (28 Dec 2026, R291: the first shoulder a film shot again was taken over:"); b=s.index("  vec3 own = col;\n",a)
s=s[:a]+"""  /* (28 Dec 2026, R291: the first shoulder a film shot again was taken over: his soft head ended in a hard line, like paper cut out and laid on the man behind him; and the same day a reader of episode 5 chapter 4's opening: "a pale cut-out line round the boy's shirt", who stood in front of a man in focus in a picture over nobody's shoulder.) WHATEVER IS SOFT BEFORE WHAT IS SHARP, in any shot
     of a film shot again (edge 2): what stands nearer than the focus spreads over what is behind it, as a lens spreads it. nearTex says how wide the widest circle is that can reach this point (FOCUS_NEAR); of twenty points in it, those whose own circle does come this far are how much of him is seen here, each by the share a circle of its size leaves in one place: all of him inside, half at his
     very outline, nothing a circle's radius off; and under his edge what stands behind is taken from round about, since no picture has it. One look where nothing soft is near; without edge 2, not a word of this is run */
  if (focusOn > 2.5) {
    float R = texture2D(nearTex, uv * nearUv).g * fBlur;
    if (R > 0.75) {
      vec2 tx = 0.75 / vec2(textureSize(cocTex, 0)); float g0 = texture2D(cocTex, uv).g * fBlur, g1 = max(g0, fBlur * max(max(texture2D(cocTex, uv + vec2(tx.x, 0.0)).g, texture2D(cocTex, uv - vec2(tx.x, 0.0)).g), max(texture2D(cocTex, uv + vec2(0.0, tx.y)).g, texture2D(cocTex, uv - vec2(0.0, tx.y)).g)));      // (his outline is written at half the picture's size: a point beside it is his too, or a hair's breadth of him stays standing outside)
      float mine = smoothstep(0.3, 0.9, g1), sp = gh(floor(p), 17.0) * 6.2831853, L = max(0.0, log2(R / 3.5)), A = 0.0, N = 1.0, nb = 0.0; vec3 F = vec3(0.0), B = vec3(0.0);
      if (g0 > 0.3) { A = smoothstep(0.3, 0.9, g0) * min(R * R / (g0 * g0), 20.0); F = textureLod(map, uv, min(L, max(0.0, log2(g0 / 3.5)))).rgb * A; }
      for (int i = 0; i < 20; i++) {
        float fi = float(i), rr = R * sqrt((fi + 0.5) / 20.0), aa = fi * 2.39996323 + sp; vec2 su = clamp(uv + vec2(cos(aa), sin(aa)) * rr / res, lo, hi); float s = texture2D(cocTex, su).g * fBlur; vec3 t = textureLod(map, su, L).rgb;
        float w = s > 0.3 ? smoothstep(rr - 1.0, rr + 1.0, s) * min(R * R / (s * s), 20.0) : 0.0, n = 1.0 - smoothstep(0.3, 0.9, s); F += t * w; A += w; N += smoothstep(rr - 1.0, rr + 1.0, R); B += t * n; nb += n;
      }
      if (A > 0.0) { vec3 fore = F / A; col = mix(mix(col, nb > 0.5 ? B / nb : fore, mine), fore, min(1.0, A / N)); }
    }
  }
"""+s[b:]; open(R+M,'w',encoding='utf-8').write(s)
one(M,"cocTex: { value: null }, fNear: { value: 0 },","cocTex: { value: null }, nearTex: { value: null }, nearUv: { value: new THREE.Vector2(1, 1) },")
one(M,"  focus.near = Number.isFinite(o.near) ? o.near : 0; focus.edge = o.edge","  focus.edge = o.edge")
one(M,"if (focus.er) { focus.er.dispose(); focus.er = null; } focus.w = focus.h = 0; focus.skins = []; }","if (focus.er) { focus.er.dispose(); focus.er = null; } if (focus.nr) { for (const t of focus.nr) t.dispose(); focus.nr = null; } focus.w = focus.h = 0; focus.skins = []; }")
one(M,"function focusEdgeDraw(rt) {","function focusEdgeDraw(rt, sn = focus.es) {"); one(M,"renderer.autoClear = true; renderer.render(focus.es, grade.cam); }","renderer.autoClear = true; renderer.render(sn, grade.cam); }")
one(M,"function focusEdgePass(U) {","""/* (28 Dec 2026) HOW FAR WHAT IS SOFT IN FRONT REACHES: a map of the picture, one point to sixteen of it each way. First the widest circle of anything nearer than the focus in each such piece (`way` 0, read from what FOCUS_EDGE wrote down); then to each piece the widest of its row, and of its column, that comes that far (`most` pieces at the furthest; `per`, the largest circle's radius in pieces).
   So the picture's own pass looks once at a point nobody soft is near, and knows how wide to look at one where somebody is, whoever he is and whatever the shot. A film shot again only (edge 2) */
const FOCUS_NEAR = `
uniform sampler2D tex; uniform int way; uniform int most; uniform float per;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy), m = textureSize(tex, 0) - 1; float g = 0.0;
  if (way == 0) { for (int j = 0; j < 8; j++) for (int i = 0; i < 8; i++) g = max(g, texelFetch(tex, min(p * 8 + ivec2(i, j), m), 0).g); }
  else for (int i = -most; i <= most; i++) { float t = texelFetch(tex, clamp(p + (way == 1 ? ivec2(i, 0) : ivec2(0, i)), ivec2(0), m), 0).g; if (t * per > float(abs(i)) - 2.0) g = max(g, t); }
  gl_FragColor = vec4(0.0, g, 0.0, 1.0);
}`;
function focusNearBuild() {
  if (focus.nm) return; gradeBuild(); const mat = new THREE.ShaderMaterial({ uniforms: { tex: { value: null }, way: { value: 0 }, most: { value: 2 }, per: { value: 1 } }, vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: FOCUS_NEAR, depthTest: false, depthWrite: false, toneMapped: false });
  focus.nm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); focus.nm.frustumCulled = false; focus.ns = new THREE.Scene(); focus.ns.add(focus.nm);
}
function focusNearPass(U) {
  focusNearBuild(); const w = Math.ceil(focus.w / 8), h = Math.ceil(focus.h / 8), made = () => new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  if (!focus.nr || focus.nr[0].width !== w || focus.nr[0].height !== h) { if (focus.nr) for (const t of focus.nr) t.dispose(); focus.nr = [made(), made()]; }
  const N = focus.nm.material.uniforms, [a, b] = focus.nr; N.per.value = U.fBlur.value / 16; N.most.value = Math.min(9, Math.ceil(N.per.value) + 2);
  for (const [way, from, to] of [[0, focus.er, a], [1, a, b], [2, b, a]]) { N.way.value = way; N.tex.value = from.texture; focusEdgeDraw(to, focus.ns); }
  focus.nears++; U.nearTex.value = a.texture; U.nearUv.value.set(focus.w / (8 * w), focus.h / (8 * h));
}
function focusEdgePass(U) {""")
one(M,"  focusEdgeDraw(focus.er); focus.edges++; U.cocTex.value = focus.er.texture;\n","  focusEdgeDraw(focus.er); focus.edges++; U.cocTex.value = focus.er.texture; if (focus.edge === 2) focusNearPass(U);\n")
one(M,"edge: false, edges: 0, calls: 0,","edge: false, edges: 0, nears: 0, calls: 0,")
one(M,"function focusEdgeWarm() { const t = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false }); try { focusEdgeBuild(); focusEdgeDraw(t); }","function focusEdgeWarm() { const t = new THREE.WebGLRenderTarget(2, 2, { depthBuffer: false }); try { focusEdgeBuild(); focusEdgeDraw(t); if (Object.values(CH.filmLife || {}).some(D => D && Array.isArray(D.shots))) { focusNearBuild(); focusEdgeDraw(t, focus.ns); } }")
s=open(R+M,encoding='utf-8').read(); import re
i=s.index("      U.fNear.value = focus.edge === 2 && focus.near > 0"); j=s.index("\n",i); s=s[:i]+s[j+1:]; open(R+M,'w',encoding='utf-8').write(s)
one(M,"edge: focus.edge, edges: fo","edge: focus.edge, nears: focus.nears, edges: fo")
S='src/films/shots.mjs'; s=open(R+S,encoding='utf-8').read(); i=s.index("    /* (how far off the one stands over whose shoulder it looks: his soft edge spreads"); j=s.index("    return { z, id, range, near, k:",i); s=s[:i]+s[j:].replace("return { z, id, range, near, k:","return { z, id, range, k:",1); open(R+S,'w',encoding='utf-8').write(s)
one('src/films/over.mjs',", edge: sf ? (O.edge == null ? 2 : O.edge) : true, near: sf ? sf.near : 0 } : null);",", edge: sf ? (O.edge == null ? 2 : O.edge) : true } : null);")
F='fixturetest.mjs'
one(F,"  R.focusEdge = !ed.bad && ed.never === 0","""  /* (28 Dec 2026) AND THE SOFT ONE IN FRONT (edge 2, a film shot again). The same two things the other way about: the focus on the check four metres off, the white card before it and soft. Asked as before (edge true) its side keeps a hard step inside a glow of itself, which is what a reader called a cut-out line; asked with 2 there is no step in it anywhere, its middle lies where the card's side
     is, the card's own inside is as white as it was, the check beyond its reach is the check to the byte; three small passes a frame, and none where 2 is not asked */
  const ft = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n), n0 = E.focus().nears, own = [], put = (m, x, y, z, r) => { m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(x, y, z).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); if (r) m.rotateZ(r); m.frustumCulled = false; sc.add(m); own.push(m); };
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'); for (let y = 0; y < 1024; y += 4) for (let x = 0; x < 1024; x += 4) { c.fillStyle = (x + y) & 4 ? '#262626' : '#060606'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv);
    put(new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })), 0, 0, -4); put(new T.Mesh(new T.PlaneGeometry(1.2, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false })), 0.62, 0, -1.5, 0.12);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(W * 240 * 4); gl.readPixels(0, (H >> 1) - 120, W, 240, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(b); }); });
    window.__clk.hold(); K.grade({ grain: 0, vignette: 0, split: 0, glow: 0 }, { secs: 0 }); const ask = async (o) => { K.focus(o, { secs: 0 }); await frs(2); return shot(); }, F = { dist: 4, range: 0.3, blur: 5 }, far = 1 / 1.5 - 1 / 4 - 0.3 / 16, RAD = far * 32 * H / 800;
    try { const none = await ask(null), was = await ask({ ...F, edge: true }), n1 = E.focus().nears, now = await ask({ ...F, edge: 2 }), n2 = E.focus().nears, v = (b, x, y) => b[(y * W + x) * 4 + 1], side = (y) => { for (let x = W >> 2; x < W - 8; x++) if (v(none, x, y) >= 128) return x; return null; };
      const q = { step: [0, 0, 0], mid: 0, inside: 0, off: 0, n: 0 }; for (let y = 8; y < 232; y += 4) { const x0 = side(y); if (x0 == null || x0 < RAD * 2 + 12) continue; q.n++; [none, was, now].forEach((b, k) => { let m = 0; for (let x = Math.round(x0 - RAD - 4); x < Math.min(W - 4, x0 + RAD + 4); x++) m = Math.max(m, Math.abs((v(b, x + 2, y) + v(b, x + 3, y)) / 2 - (v(b, x, y) + v(b, x - 1, y)) / 2)); q.step[k] += m; }); q.mid += (v(now, x0 - 1, y) + v(now, x0, y) + v(now, x0 - 1, y + 1) + v(now, x0, y + 1)) / 4;
        const xi = Math.min(W - 6, Math.round(x0 + RAD * 1.3 + 4)); q.inside = Math.max(q.inside, Math.abs(v(now, xi, y) - v(none, xi, y))); for (let x = 4; x < x0 - RAD * 1.3 - 24; x++) if (v(now, x, y) !== v(none, x, y)) q.off++; }
      return { rad: +RAD.toFixed(1), n: q.n, step: q.step.map(s => +(s / q.n).toFixed(1)), mid: +(q.mid / q.n).toFixed(1), inside: q.inside, off: q.off, notAsked: n1 - n0, asked: n2 - n1, err: gl.getError() }; }
    finally { K.focus(null, { secs: 0 }); window.__clk.go(); for (const m of own) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); } tx.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.focusFront = !ft.bad && ft.n > 20 && ft.step[0] > 150 && ft.step[2] < 0.35 * ft.step[1] && ft.step[2] < 60 && ft.mid > 80 && ft.mid < 185 && ft.inside < 12 && ft.off === 0 && ft.notAsked === 0 && ft.asked >= 3 && ft.err === 0; console.log('focusFront', JSON.stringify(ft));
  R.focusEdge = !ed.bad && ed.never === 0""")
print('laid')
