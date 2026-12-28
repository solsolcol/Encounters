import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
# seen along its length, from his own eyes, it is thinner; his open sight lays its own colour from what it is given (no lift there: its thin edge went lemon yellow); over one he blesses nothing of it lies close before the lens
put("uniform vec4 uA, uB, uK, uW;\\nuniform vec3 uLo, uHi;\\nin vec3 vW;\\nout vec4 oC;\\n'\n      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\nfloat ridge(","uniform vec4 uA, uB, uK, uW;\\nuniform vec3 uLo, uHi;\\nuniform float uTh;\\nin vec3 vW;\\nout vec4 oC;\\n'\n      + 'float n3(vec3 p) { return texture(tN, p).r; }\\nfloat sq(float x) { return x * x; }\\nfloat ridge(")
put("k *= smoothstep(0.06, 0.30, t) * smoothstep(0.0, 0.14, zb - t); float al = 1.0 - exp(-k * st * 8.5);","k *= smoothstep(0.06 + 0.26 * uK.w, 0.30 + 0.50 * uK.w, t) * smoothstep(0.0, 0.14, zb - t); float al = 1.0 - exp(-k * st * uTh);")
put("c.rgb * pow(c.a, -0.28)), c.a * uK.y) * uK.x; }'","c.rgb * pow(c.a, -0.28 * (1.0 - uK.z))), c.a * uK.y) * uK.x; }'")
put("uW: { value: new THREE.Vector4() }, uLo: { value: new THREE.Vector3() }, uHi: { value: new THREE.Vector3() } };","uW: { value: new THREE.Vector4() }, uTh: { value: 8.5 }, uLo: { value: new THREE.Vector3() }, uHi: { value: new THREE.Vector3() } };")
put("`gentle` for one he blesses, close to him: wider, slower to be seen through */\n    function plumeLay(V, T, from, dir, reach, k, gentle, wall) {","`gentle` for one he blesses, close to him: wider, slower to be seen through; `thick` how much there is of it (less where the lens looks along it) */\n    function plumeLay(V, T, from, dir, reach, k, gentle, wall, thick) {")
put("if (wall) U.uW.value.set(","U.uTh.value = thick; if (wall) U.uW.value.set(")
put("Math.min(1.2, k), soft, five);","Math.min(1.2, k), soft, five, his ? 5.0 : 8.5);")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
