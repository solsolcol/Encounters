# sparktest.py <main.js in> <out>: an engine for looking only: window.__eTest 1 as it is live, 2 with the line against a window's own point, 3 with twice the samples laid the same for every point of the strip, 4 both
import sys
s=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("uniform sampler2D cocTex; uniform float focusOn;","uniform sampler2D cocTex; uniform float eTest; uniform float focusOn;")
rep("cocTex: { value: null }, focusOn: { value: 0 },","cocTex: { value: null }, eTest: { value: 0 }, focusOn: { value: 0 },")
rep("U.focusOn.value = fl ? (focus.edge ? 2 : 1) : 0;","U.eTest.value = window.__eTest || 0; U.focusOn.value = fl ? (focus.edge ? 2 : 1) : 0;")
rep("        a *= mix(1.0, smoothstep(0.7, 0.95, a), smoothstep(0.35, 0.65, nr));","        if (eTest == 2.0 || eTest == 4.0) a *= 1.0 - smoothstep(0.02, 0.06, best);\n        a *= mix(1.0, smoothstep(0.7, 0.95, a), smoothstep(0.35, 0.65, nr));")
rep("      for (int i = 0; i < 12; i++) {\n        float fi = float(i), rr = rm * sqrt((fi + 0.5) / 12.0), aa = fi * 2.39996323 + sp;\n        vec2 su = clamp(uv + vec2(cos(aa), sin(aa)) * rr / res, lo, hi), s = texture2D(cocTex, su).rg * fBlur;",
"      float ns = eTest >= 3.0 && lone > 0.0 ? 32.0 : 12.0; if (eTest >= 3.0) sp *= own;\n      for (int i = 0; i < 32; i++) { if (float(i) >= ns) break;\n        float fi = float(i), rr = rm * sqrt((fi + 0.5) / ns), aa = fi * 2.39996323 + sp;\n        vec2 su = clamp(uv + vec2(cos(aa), sin(aa)) * rr / res, lo, hi), s = texture2D(cocTex, su).rg * fBlur;")
open(sys.argv[2],'w',encoding='utf-8').write(s); print('test laid')
