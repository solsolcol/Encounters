# gold2f.py <parts folder> [hook]: the last touch to the blessing of ending B over build 279. With `hook` the numbers can be changed in the open page (window.__G), for my own copy on the card only.
import sys,os
P=sys.argv[1]; H=len(sys.argv)>2
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        if s.count(a)!=1: sys.exit('%s: %d x %r'%(f,s.count(a),a[:150]))
        s=s.replace(a,b)
    os.remove(P+f); open(P+f,'w',encoding='utf-8').write(s); print(f,'laid')
N=dict(LM='0.30',DM='0.24',MC='vec3(1.0, 0.80, 0.40)',LC='vec3(1.0, 0.83, 0.50)',DT='vec3(0.88, 1.0, 0.76)',AT='vec3(1.0, 0.80, 0.45)',LT='vec3(0.93, 1.0, 0.86)')
if H: N.update(LM='uG.x',DM='uG.y',MC='vec3(1.0, uG.z, uG.w)',LC='vec3(1.0, uI.x, uI.y)',DT='uH.xyz',AT='vec3(1.0, uI.z, uI.w)')
L=[
 # her light: its middle at the cheek and the jaw, half of it left at the neck, a third at the shoulder
 ("return k * (0.13 + smoothstep(-0.030, 0.070, p.z)) * exp(-sq(max(0.0, abs(p.z - 0.060) - 0.030) / 0.085) - sq((p.y + 0.060) / 0.165)) *",
  "return k * (0.13 + smoothstep(-0.030, 0.070, p.z)) * exp(-sq(max(0.0, p.z > 0.045 ? p.z - 0.060 : 0.030 - p.z) / (p.z > 0.045 ? 0.060 : 0.085)) - sq((p.y + 0.115) / (p.y > -0.115 ? 0.130 : 0.085))) *"),
 # her mist: where the line of sight meets HER, not on the wood beside her nor on her hair; his: paler and less, none on the wall
 ("st = (b - a) / 22.0, j = by(); vec4 c = vec4(0.0);","st = (b - a) / 22.0, j = by(), hx = (1.16 - o.x) / d.x, hy = o.y + d.y * hx, hz = o.z + d.z * hx, her = smoothstep(-0.30, -0.17, hy) * (1.0 - smoothstep(-0.085, 0.0, hy)) * smoothstep(-0.055, 0.045, hz) * (1.0 - smoothstep(0.046, 0.076, hz)); vec4 c = vec4(0.0);"),
 ("k *= uTh.w > 0.5 ? 0.30 * smoothstep(-0.32, -0.18, y) * (1.0 - smoothstep(-0.09, 0.05, y)) * smoothstep(-0.06, 0.07, z) * (1.0 - smoothstep(0.13, 0.24, z)) : mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)) * (1.0 - smoothstep(0.05, 0.13, y) * smoothstep(0.125, 0.20, abs(z))), uK.w); }",
  "k *= uTh.w > 0.5 ? "+N['LM']+" * her : mix(1.0, "+N['DM']+" * smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)) * (1.0 - smoothstep(0.03, 0.10, y) * smoothstep(0.108, 0.155, abs(z))), uK.w); }"),
 ("mix(vec3(1.0, 0.68, 0.22), vec3(1.0, 0.85, 0.55), uTh.w)","mix("+N['MC']+", "+N['LC']+", uTh.w)"),
 ("mix(vec3(1.0, 0.57, 0.20), vec3(0.92, 1.0, 0.86), uTh.w)","mix(uTh.z > 1.5 ? "+N['AT']+" : "+N['DT']+", "+N['LT']+", uTh.w)"),
 ("new THREE.Vector4(8.5, 1.7, light ? 1 : 0, 0) }","new THREE.Vector4(8.5, 1.7, light, 0) }")]
if H: L+=[("uniform vec4 uTh;\\nin vec3 vW;\\nout vec4 oC;\\n'\n      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq","uniform vec4 uTh, uG, uH, uI;\\nin vec3 vW;\\nout vec4 oC;\\n'\n      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq"),
 ("uTh: { value: new THREE.Vector4(8.5, 1.7, light, 0) },","uTh: { value: new THREE.Vector4(8.5, 1.7, light, 0) }, uG: { value: new THREE.Vector4(0.30, 0.24, 0.80, 0.40) }, uH: { value: new THREE.Vector4(0.88, 1.0, 0.76, 0) }, uI: { value: new THREE.Vector4(0.83, 0.50, 0.80, 0.45) },"),
 ("U.uTh.value.x = thick;","{ const G = window.__G || {}; if (G.g) U.uG.value.fromArray(G.g); if (G.h) U.uH.value.fromArray(G.h); if (G.i) U.uI.value.fromArray(G.i); } U.uTh.value.x = thick;")]
ed('b_worldx_smoke.js',L)
g=lambda k,v: '((window.__G || {}).%s ?? %s)'%(k,v) if H else v
ed('c_play.js',[("(lily ? 0.62 : 0.30) * k","(lily ? "+g('l','0.83')+" : "+g('d','0.26')+") * k"),("lily ? 4.8 : 3.4, lily)","lily ? "+g('t','0.90')+" : 3.4, lily)"),("soft && !lily ? 0.21 * k : 0","soft && !lily ? "+g('a','0.14')+" * k : 0")])
