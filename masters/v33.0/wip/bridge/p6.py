B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/bridge/'
p=B+'parts/c_zzbridge.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("+ 26.0 * uSwell * uSwell * uSwell;","+ 0.9 * uSwell;")
# the white: a soft light out of the number's own place, wider and wider, never an edge
rep("uWhite: { value: 0 } };\n      const fs","uWhite: { value: new V3(0, 0.5, 0.5) } };\n      const fs")
rep("uniform float uAsp, uBlur, uMem, uBloom, uGain, uChr, uTan, uPane, uWhite; uniform vec4 uFl; uniform vec3 uBx, uBy, uBz, uE2;","uniform float uAsp, uBlur, uMem, uBloom, uGain, uChr, uTan, uPane; uniform vec4 uFl; uniform vec3 uBx, uBy, uBz, uE2, uWhite;")
rep("'vec3 S(vec2 u) { return texture2D(tIn, clamp(u, 0.0015, 0.9985)).rgb; }',","'vec3 S(vec2 u) { return texture2D(tIn, clamp(u, 0.0015, 0.9985)).rgb; }',\n          'vec3 BL(vec2 u, float l) { vec2 t = 0.62 * exp2(l) / vec2(textureSize(tIn, 0)); return 0.25 * (textureLod(tIn, u + t, l).rgb + textureLod(tIn, u - t, l).rgb + textureLod(tIn, u + vec2(t.x, -t.y), l).rgb + textureLod(tIn, u + vec2(-t.x, t.y), l).rgb); }',")
rep("vec3 bl = textureLod(tIn, bu, 3.0).rgb * 0.34 + textureLod(tIn, bu, 4.6).rgb * 0.36 + textureLod(tIn, bu, 6.0).rgb * 0.40;","vec3 bl = BL(bu, 2.6) * 0.34 + BL(bu, 4.0) * 0.36 + BL(bu, 5.4) * 0.40;")
rep("c = mix(c, vec3(1.0, 0.99, 0.97), clamp(uWhite * (1.35 - 0.55 * r * (1.0 - uWhite)), 0.0, 1.0));","if (uWhite.x > 0.0) { vec2 wd = (gl_FragCoord.xy / uRes - uWhite.yz) * vec2(uAsp, 1.0); float k = uWhite.x, wa = 1.6 * k * exp(-dot(wd, wd) / (0.012 + 1.9 * k * k * k)) + 1.05 * k * k * k * k; c = 1.0 - (1.0 - clamp(c, 0.0, 1.0)) * exp(-3.2 * wa * vec3(1.0, 0.985, 0.95)); }")
rep("FU.uWhite.value = Math.pow(brSm(T.white + 0.42, T.cut - 0.05, t), 1.6);","{ const k = brSm(T.white - 0.05, T.cut - 0.04, t); aW.set(PH.x, PH.y + 0.01, PH.z - 0.0445).project(cam2); FU.uWhite.value.set(k, aW.x * 0.5 + 0.5, aW.y * 0.5 + 0.5); }")
# the dust and the sparks big enough to be seen
rep("[0.62, 0.74, 0.90], 3.0);","[0.62, 0.74, 0.90], 6.0);")
rep("[1.5, 0.52, 0.16], 3.4);","[1.9, 0.62, 0.18], 11.0);")
rep("if (A.w < 0.05 || B.w < 0.02)","if (A.w < 0.05 || B.w < 0.02 || a <= 0.0)")
open(p,'w',encoding='utf-8').write(s); print('ok')
