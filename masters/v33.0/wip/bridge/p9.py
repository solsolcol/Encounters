B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("w = 0.0; for (int i = 0; i < 16; i++) { float k = (float(i) + j) / 16.0, wt = 1.0 - 0.45 * k; vec2 u = uVP + (uv - uVP) * (1.0 - uBlur * k); c += vec3(S(u + cd * 0.7).r, S(u).g, S(u - cd * 0.7).b) * wt; w += wt; } c /= w; }",
    "sp = min(uChr, 1.0) * 0.85; vec3 w = vec3(0.0); for (int i = 0; i < 13; i++) { float k = (float(i) + j) / 13.0; vec3 wt = (1.0 - 0.45 * k) * max(vec3(1.0 - sp * (2.0 * k - 1.0), 1.0, 1.0 + sp * (2.0 * k - 1.0)), 0.0); c += S(uVP + (uv - uVP) * (1.0 - uBlur * k)) * wt; w += wt; } c /= w; }")
rep("vec3 bl = BL(bu, 2.6) * 0.34 + BL(bu, 4.0) * 0.36 + BL(bu, 5.4) * 0.40;","vec3 bl = textureLod(tIn, bu, 2.6).rgb * 0.34 + BL(bu, 4.0) * 0.36 + BL(bu, 5.4) * 0.40;")
rep("int NS = vD > 9.0 ? 8 : 18;","int NS = vD > 9.0 ? 8 : int(uSteps);")
rep("'uniform sampler2D tAt; uniform float uHave, uT, uFlip, uWater; varying vec3 vP, vE, vW;","'uniform sampler2D tAt; uniform float uHave, uT, uFlip, uWater, uSteps; varying vec3 vP, vE, vW;")
rep("uSoft: { value: 1 }, uSwell: { value: 0 } };","uSoft: { value: 1 }, uSwell: { value: 0 }, uSteps: { value: R.nar ? 11 : 18 } };")
rep("new THREE.WebGLRenderTarget(16, 16, { samples: 4,","new THREE.WebGLRenderTarget(16, 16, { samples: R.nar ? 2 : 4,")
open(p,'w',encoding='utf-8').write(s); print('ok')
