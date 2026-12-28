import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("shake: how much his right hand trembles (0 to 1) }", "shake: how much his right hand trembles (0 to 1);\n                             dust: how much of a wall's plaster lies on his back and his right shoulder (0 to 1): said once by a mark, it stays until another says otherwise }"),
 ("M.shake = c01(+m.shake || 0);", "M.shake = c01(+m.shake || 0); { let d = 0; for (const q of marks || []) { if (q[0] > t + 1e-6) break; if (q[1] && q[1].dust != null) d = q[1].dust; } M.dust = c01(d); }"),
])
ed('src/people/himself.mjs',[
 ("sh.uniforms.uHrZ = HAIR;", "sh.uniforms.uHrZ = HAIR; if (cloth) { sh.uniforms.uDsK = DUST.k; sh.uniforms.uDsM = DUST.m; }"),
 ("a => a + '\\nvarying vec3 vHrZ;'); put('vertexShader', '#include <project_vertex>', a => a + '\\nvHrZ = (modelMatrix * vec4(transformed, 1.0)).xyz;');", "a => a + '\\nvarying vec3 vHrZ;' + (cloth ? '\\nuniform mat4 uDsM;\\nvarying vec3 vDsT;' : '')); put('vertexShader', '#include <project_vertex>', a => a + '\\nvHrZ = (modelMatrix * vec4(transformed, 1.0)).xyz;' + (cloth ? '\\nvDsT = (uDsM * vec4(vHrZ, 1.0)).xyz;' : ''));"),
 ("a => a + '\\nuniform vec4 uHrZ;\\nvarying vec3 vHrZ;\\nfloat hrZ = 0.0;');", "a => a + '\\nuniform vec4 uHrZ;\\nvarying vec3 vHrZ;\\nfloat hrZ = 0.0;' + (cloth ? DUSTGLSL : ''));"),
 ("(0.55 + 0.90 * smoothstep(0.0006, 0.0100, yH)); }');", "(0.55 + 0.90 * smoothstep(0.0006, 0.0100, yH)); }' + (cloth ? '\\nif (uDsK > 0.0) { float dD = uDsK * dustAt(vDsT) * (1.0 - hrZ); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.40, 0.375, 0.335) * (0.62 + 0.38 * smoothstep(0.01, 0.16, dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)))), dD); }' : ''));"),
 ("const prev = m.onBeforeCompile, pk = m.customProgramCacheKey;\n      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); sh.uniforms.uHrZ", "const prev = m.onBeforeCompile, pk = m.customProgramCacheKey, cloth = m.name !== 'face' && m.name !== 'zshoe';\n      m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); sh.uniforms.uHrZ"),
 ("+ ':hrzb' + (m.name === 'face' ? 'e' : ''); }", "+ ':hrzb' + (m.name === 'face' ? 'e' : '') + (cloth ? 'd' : ''); }"),
 ("  function matte() { P.group.traverse(", """  /* THE WALL HE WAS THROWN AGAINST STAYS ON HIM (28 Dec 2026, MAIN and two strangers of the storyboard: "he is thrown through a door and stands at the counter with not a hair out of place"): plaster dust on his back, over the shoulder blades, and on his right shoulder, where one sees it from in front; patchy, thin where he has moved, on the cloth alone, never on his skin or his hair. It goes with his chest: laid in the chest's own room (`uDsM`: metres to his left, up and before the middle of it), and it is a word of a mark (`dust`), nothing of his paint. At 0, one question a point and no more */
  const DUST = { k: { value: 0 }, m: { value: new THREE.Matrix4() }, b: undefined, q: new THREE.Quaternion() }, DUSTGLSL = `
uniform float uDsK;
varying vec3 vDsT;
float dsH(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float dsN(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(dsH(i), dsH(i + vec3(1, 0, 0)), f.x), mix(dsH(i + vec3(0, 1, 0)), dsH(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(dsH(i + vec3(0, 0, 1)), dsH(i + vec3(1, 0, 1)), f.x), mix(dsH(i + vec3(0, 1, 1)), dsH(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float dustAt(vec3 p) { float back = smoothstep(-0.035, -0.105, p.z) * smoothstep(-0.36, -0.12, p.y) * smoothstep(0.30, 0.20, p.y) * smoothstep(0.27, 0.12, abs(p.x)), side = smoothstep(-0.105, -0.175, p.x) * smoothstep(-0.13, 0.03, p.y) * smoothstep(0.32, 0.20, p.y), m = max(back, 0.92 * side);
  if (m < 0.004) return 0.0; float a = dsN(p * 15.0 + 4.0), b = dsN(p * vec3(46.0, 30.0, 46.0)), c = dsN(p * 210.0), n = 0.55 * a + 0.30 * b + 0.15 * c; return clamp(m * smoothstep(0.40 - 0.16 * m, 0.70, n) * (0.55 + 0.45 * c), 0.0, 0.86); }
`;
  function dust(k) { DUST.k.value = k; if (!(k > 0)) return; if (DUST.b === undefined) { DUST.b = P.bone[Object.keys(P.bone).find(n => /Spine2$/.test(n))] || P.bone[Object.keys(P.bone).find(n => /Spine1$/.test(n))] || null; if (DUST.b) { const now = P.group.rotation.y; DUST.q.copy(DUST.b.getWorldQuaternion(new THREE.Quaternion()).invert()).multiply(new THREE.Quaternion().setFromAxisAngle(UP, now)); } }
    if (!DUST.b) { DUST.k.value = 0; return; } const q = DUST.b.getWorldQuaternion(new THREE.Quaternion()).multiply(DUST.q), p = DUST.b.getWorldPosition(new THREE.Vector3()); DUST.m.value.compose(p, q, new THREE.Vector3(1, 1, 1)).invert(); }
  function matte() { P.group.traverse("""),
 ("if (M.shake > 0.004) shake(M.shake, M.t); }", "if (M.shake > 0.004) shake(M.shake, M.t); if (OWN) dust(M.dust || 0); }"),
])
