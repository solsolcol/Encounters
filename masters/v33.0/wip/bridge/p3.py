B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("transparent: flip, depthWrite: !flip,","transparent: flip, depthWrite: true,")
rep("vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }'].join('\\n'),\n          fragmentShader: ['uniform sampler2D tAt; uniform float uHave, uT, uFlip, uWater;","vW = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); if ((aF > 1.5 && vE.z > 0.0) || (aF < 0.5 && vE.z <= 0.0)) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }'].join('\\n'),\n          fragmentShader: ['uniform sampler2D tAt; uniform float uHave, uT, uFlip, uWater;")
rep("clamp(' + size + ' / A.w, 0.8, 26.0)","clamp(' + size.toFixed(2) + ' / A.w, 0.8, 26.0)")
rep("new THREE.PerspectiveCamera(50, 1, 0.02, 190)","new THREE.PerspectiveCamera(50, 1, 0.05, 190)")
rep("transparent: true, depthWrite: false, depthTest: true, blending","transparent: true, depthWrite: false, depthTest: false, blending")
rep("vec3(1.0, 0.50, 0.17) * halo * 0.34 + vec3(1.0, 0.78, 0.46) * core * 0.95","vec3(1.0, 0.48, 0.16) * halo * 0.30 + vec3(1.0, 0.76, 0.42) * core * 1.15")
rep("gl_FragColor = vec4(vC * a * 0.50, 1.0); }'","gl_FragColor = vec4(vC * a * 0.36, 1.0); }'")
rep("(0.16 * exp(-x1 * x1 * 22.0) + 0.07 * exp(-x2 * x2 * 14.0))","(0.10 * exp(-x1 * x1 * 40.0) + 0.05 * exp(-x2 * x2 * 26.0))")
rep("for (int i = 0; i < 12; i++) { float k = (float(i) + j) / 12.0,","for (int i = 0; i < 16; i++) { float k = (float(i) + j) / 16.0,")
rep("Math.min(0.20, (v - 3.0) * 0.0185)","Math.min(0.15, (v - 3.0) * 0.0145)")
open(p,'w',encoding='utf-8').write(s); print('ok')
