# gold2z.py <parts folder>: the last touch to the blessing of ending B, over build 279 (28 Dec 2026; MAIN's last word: her light as it is but no wisp on the wood and her hair and no lemon patch on the shoulder; his at two thirds, paler, nothing on the wall)
import sys,os
P=sys.argv[1]
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
ed('b_worldx_smoke.js',[
 ("/* (its light on the one it is blown over: broad and even; or, uTh.w, from ONE SIDE: a cheek, the jaw and the neck take it, the other side keeps its shade) */",
  "/* (its light on the one it is blown over: broad and even; or, uTh.w, from ONE SIDE: a cheek and the jaw take it, the neck half of it, the shoulder a third (its middle stood on the shoulder and burnt a lemon patch there), the other side keeps its shade) */"),
 ("return k * (0.13 + smoothstep(-0.030, 0.070, p.z)) * exp(-sq(max(0.0, abs(p.z - 0.060) - 0.030) / 0.085) - sq((p.y + 0.060) / 0.165)) *",
  "return k * (0.13 + smoothstep(-0.030, 0.070, p.z)) * exp(-sq(max(0.0, p.z > 0.045 ? p.z - 0.060 : 0.030 - p.z) / (p.z > 0.045 ? 0.060 : 0.085)) - sq((p.y + 0.115) / (p.y > -0.115 ? 0.130 : 0.085))) *"),
 # the mist over one he blesses is laid by where the line of sight meets THEM (1.16 m from his lips), not by where it is in the air
 ("st = (b - a) / 22.0, j = by(); vec4 c = vec4(0.0);\\n'",
  "st = (b - a) / 22.0, j = by(); vec4 c = vec4(0.0);\\n'\n      /* (the mist over one he blesses, by where the line of sight meets them: over her cheek, jaw and neck alone, none of it on the wood beside her or on her hair, where it lay like dust; over him broad, none on the pale wall round his head, where it was a yellow patch: it ends on his own outline) */\n      + '  float hx = (1.16 - o.x) / d.x, hy = o.y + d.y * hx, hz = o.z + d.z * hx, own = uTh.w > 0.5 ? 0.30 * smoothstep(-0.30, -0.17, hy) * (1.0 - smoothstep(-0.085, 0.0, hy)) * smoothstep(-0.055, 0.045, hz) * (1.0 - smoothstep(0.052, 0.080, hz)) : 1.0 - smoothstep(0.050, 0.085, hy) * max(smoothstep(0.108, 0.136, abs(hz)), smoothstep(0.17, 0.25, hy));\\n'"),
 ("k *= uTh.w > 0.5 ? 0.30 * smoothstep(-0.32, -0.18, y) * (1.0 - smoothstep(-0.09, 0.05, y)) * smoothstep(-0.06, 0.07, z) * (1.0 - smoothstep(0.13, 0.24, z)) : mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)) * (1.0 - smoothstep(0.05, 0.13, y) * smoothstep(0.125, 0.20, abs(z))), uK.w); }",
  "k *= uTh.w > 0.5 ? own : mix(1.0, 0.20 * own * smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)), uK.w); }"),
 ("float y = o.y + d.y * t; float z = o.z + d.z * t; k *=","float y = o.y + d.y * t; k *="),
 ("mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.85, 0.55), uTh.w)","mix(vec3(1.0, 0.76, 0.32), vec3(1.0, 0.83, 0.50), uTh.w)"),
 ("oC = vec4(mix(vec3(1.0, 0.57, 0.20), vec3(0.92, 1.0, 0.86), uTh.w) * min(1.0, c.a * uK.x), 1.0);",
  "oC = vec4((uTh.z > 1.5 ? vec3(1.0, 0.80, 0.45) * own : mix(vec3(0.90, 1.0, 0.72), vec3(0.93, 1.0, 0.86), uTh.w)) * min(1.0, c.a * uK.x), 1.0);"),
 ("new THREE.Vector4(8.5, 1.7, light ? 1 : 0, 0) }","new THREE.Vector4(8.5, 1.7, light, 0) }")])
ed('c_play.js',[
 ("/* (on Lily from one side, half as strong and paler, nothing round her: \"natural skin\"; on Desmond broad, and a little of it on the counter behind him) */",
  "/* (on Lily from one side and pale, nothing round her: \"black hair, true skin, soft light on her cheek\"; on Desmond broad, two thirds of what it was and paler (\"a heat lamp or paint, not a quiet holy gold\"), and a little of it on the counter behind him) */"),
 ("(lily ? 0.62 : 0.30) * k","(lily ? 0.95 : 0.24) * k"),("lily ? 4.8 : 3.4, lily)","lily ? 1.1 : 3.4, lily)"),("soft && !lily ? 0.21 * k : 0","soft && !lily ? 0.20 * k : 0")])
