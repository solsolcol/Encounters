import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the dark in the doorway goes up to the room's ceiling behind the lintel
put("(2.12 - q.y) * 1.8), min(0.30 + q.x * 2.0","(2.60 - q.y) * 1.8), min(0.30 + q.x * 2.0")
put("if (kind === 1) { lo.set(-0.55, 0.0, -0.56); hi.set(1.05, 2.12, 0.56); }","if (kind === 1) { lo.set(-0.55, 0.0, -0.56); hi.set(1.05, 2.54, 0.56); }")
# its red deeper, less a fire
put("+ vec3(0.66, 0.050, 0.030) * hot + vec3(0.34, 0.16, 0.05) * hot * hot * hot;","+ vec3(0.56, 0.026, 0.020) * hot + vec3(0.30, 0.050, 0.020) * hot * hot * hot;")
# sparks: hidden by the world where the vision has its depth; shorter, a breath and not a beam
put("const SPKF = 'precision highp float;\\nuniform vec4 uC;\\nin vec3 vQ;\\nin float vA;\\nout vec4 oC;\\nvoid main() { vec2 q","const SPKF = 'precision highp float;\\nuniform vec4 uC;\\nuniform sampler2D uDepth;\\nuniform vec3 uRes;\\nin vec3 vQ;\\nin float vA;\\nout vec4 oC;\\nvoid main() { if (uRes.z > 0.5 && gl_FragCoord.z > texture(uDepth, gl_FragCoord.xy / uRes.xy).r + 0.00002) discard; vec2 q")
put("uV: { value: new THREE.Vector2(780, 1688) } };\n      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SPKV","uV: { value: new THREE.Vector2(780, 1688) }, uDepth: vis && SMK.dep ? SMK.dep.uDepth : { value: null }, uRes: { value: new THREE.Vector3(1, 1, 0) } };\n      const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SPKV")
put("U.uV.value.set(W, W / Math.max(0.2, camera.aspect)); } }","U.uV.value.set(W, W / Math.max(0.2, camera.aspect)); if (S.vis && SMK.dep) U.uRes.value.set(SMK.dep.uRes.value.x, SMK.dep.uRes.value.y, 1); } }")
put("at(max(0.0, t - 0.030))","at(max(0.0, t - (uE.w > 0.5 ? 0.026 : 0.011)))")
put("float e = 1.0 - exp(-t * (1.7 + 1.5 * aS.y)), w = 0.010 + uE.x * e * (0.35 + 0.65 * e);","float e = 1.0 - exp(-t * (1.5 + 1.9 * aS.y)), w = 0.022 + uE.x * e * (0.55 + 0.45 * e);")
put("mist = aR.y > 0.86;","mist = aR.y > 0.80;")
put("if (mist) { l = 0.0; k *= 0.050; }","if (mist) { l = 0.0; k *= 0.060; }")
put("k = t <= 0.0 || t >= life ? 0.0 : min(1.0, t / 0.05)","k = t <= 0.0 || t >= life || (aR.y > 0.46 && aR.y <= 0.80) ? 0.0 : min(1.0, t / 0.05)")
put("o = his ? 0.32 : 0.03,","o = his ? 0.32 : -0.035,")
put("dir = [SV.bd.x, his ? 0.03 : -0.05, SV.bd.z];","dir = [SV.bd.x, his ? 0.03 : -0.17, SV.bd.z];")
put("sparkLay(S, T, from, dir, 2.5, his ? 0.42 : 0.30, 0.40, 0.86,","sparkLay(S, T, from, dir, 2.4, his ? 0.46 : 0.34, 0.42, 0.90,")
put("k * 0.85, [1.0, 0.30, 0.10], 1);","k * 0.80, [0.94, 0.17, 0.07], 1);")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
