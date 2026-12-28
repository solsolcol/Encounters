import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# ---- what nobody would see on a phone is taken out again: the car's lamps, the neighbour's tube
if 'function van53(X)' in s:
    a=s.index("    function van53(X) {"); a0=s.rfind("    /* THE CAR THAT WAITS FOR THEM",0,a); a=a0 if a0>0 and a-a0<700 else a; b=s.index("    function van(on) {"); c=s.index("\n",b)+1; s=s[:a]+s[c:]
    s=s.replace(" van53(X);      // (its name is as it was: a tree is a tree to a film; WORLD.van: b_worlds_street.js)","      // (its name is as it was: a tree is a tree to a film)"); s=s.replace("keyNear, cups, van, plantAside","keyNear, cups, plantAside"); assert 'van53' not in s
a=s.index("    /* THE NEIGHBOUR'S TUBE:") if "    /* THE NEIGHBOUR'S TUBE:" in s else s.index("    function tube53(X, Z) {"); b=s.index("    function flood53(X, Z) {"); s=s[:a]+s[b:]
put("tube53(X, Z); flood53(X, Z);","flood53(X, Z);")
put(" if (tube53.m) tube53.m.color.setRGB(0.80, 1.0, 0.93).multiplyScalar(day ? 0.75 : 0.15 + 1.6 * lightK('street'));","")
a=s.index("    const RLTUBE = '"); a0=s.rfind("    /* (a tube somebody left on",0,a); a=a0 if a0>0 and a-a0<400 else a; b=s.index("\n",s.index("    const RLTUBE = '"))+1; s=s[:a]+s[b:]
put("RLGLSL + RLSTREET + RLTUBE)","RLGLSL + RLSTREET)"); put(" + stTube(vRLp, sn) * uStO.z; }","; }")
put("RLU.uStO.value.set(0.5, 0, 1.6, 0);","RLU.uStO.value.set(0.5, 0, 0, 0);"); put("ST53.flood * lightK('street'), ST53.tube * lightK('street'), 0);","ST53.flood * lightK('street'), 0, 0);"); put("flood: 84, tube: 30 };","flood: 84 };")
a=s.index("        if (O.z > 0 && y < 2.92) {"); b=s.index("\n",a)+1; s=s[:a]+s[b:]
# ---- WHAT COMES AT HIM HAS SOMETHING LIKE A FACE, for as long as it takes to reach him
put("uniform vec4 uF, uD, uK;\\nuniform vec3 uLo, uHi;","uniform vec4 uF, uD, uK;\\nuniform float uFc;\\nuniform vec3 uLo, uHi;")
put("  float d = smoothstep(0.06, 0.52, f + (n - 0.5) * mix(1.9, 2.4, r));\\n'","  float d = smoothstep(0.06, 0.52, f + (n - 0.5) * mix(1.9, 2.4, r)), fr = 0.0;\\n'\n      /* (two pits and a mouth that opens as it comes: carved into the smoke's front, their rims red, nothing in them; the smoke\\'s own turning pulls them about, so that one is never sure) */\n      + '  if (uFc > 0.0 && uK.y < 0.5) { float g = mix(1.0, wide, 0.85), pu = (n - 0.5) * 0.10, pv = (a - 0.5) * 0.10; vec2 z = vec2(abs(q.z + pu) - 0.128 * g, q.y + pv - 1.525 + 0.10 * abs(q.z)) / vec2(0.066 * g, 0.060 + 0.022 * r), m = vec2(q.z + pu * 1.4, q.y + pv - 1.20 + 0.13 * r) / vec2((0.082 + 0.045 * r) * g, 0.055 + 0.215 * r); float v = max(exp(-dot(z, z)), exp(-dot(m, m) * dot(m, m))), w = smoothstep(0.62, 0.12, q.x) * uFc; fr = smoothstep(0.08, 0.40, v) * (1.0 - smoothstep(0.42, 0.80, v)) * w; d *= 1.0 - smoothstep(0.40, 0.72, v) * w * (1.0 - smoothstep(0.30, 0.55, q.x)); }\\n'")
put("smoothstep(0.20, 0.95, f + (a - 0.5) * 0.8);\\n  return d; }","smoothstep(0.20, 0.95, f + (a - 0.5) * 0.8) * (1.0 - 0.75 * uFc) + fr * 1.15;\\n  return d; }")
put("uK: { value: new THREE.Vector4(0, 0, 0, SMK.dep ? 1 : 0) },","uK: { value: new THREE.Vector4(0, 0, 0, SMK.dep ? 1 : 0) }, uFc: { value: 0 },")
put("function smokeLay(V, kind, x, y, z, dx, dz, rush, wide, k, t, reach) {","function smokeLay(V, kind, x, y, z, dx, dz, rush, wide, k, t, reach, face = 0) {")
put("U.uK.value.set(k, kind, reach, SMK.dep ? 1 : 0);","U.uK.value.set(k, kind, reach, SMK.dep ? 1 : 0); U.uFc.value = face;")
put("smokeLay(SV.thing, 0, at.x, 0, at.z, dx, dz, r, s, k, t, v.r);","smokeLay(SV.thing, 0, at.x, 0, at.z, dx, dz, r, s, k, t, v.r, getState() === 'cine' ? 0.45 + 0.55 * Math.min(1, r * 2.5) : 0);      // (in a film it comes at him with something like a face; in play it only stands)")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
