import sys,re
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worldl_light.js',[
 # a place's light ends at its own walls; the car's at its doors
 ("+ 'float rlIn(vec3 p, vec3 lo, vec3 hi) { vec3 a = smoothstep(vec3(-0.23, -0.6, -0.23), vec3(-0.07, -0.3, -0.07), min(p - lo, hi - p)); return a.x * a.y * a.z; }\\n'",
  "/* (a place's light ends in the middle of its own walls; the lift's car, whose doors stand in the wall it is seen through, at their inner face: uRLc its wall and which way its floor lies) */\n      + 'float rlIn(vec3 p, vec3 lo, vec3 hi) { vec3 a = smoothstep(vec3(-0.150, -0.6, -0.150), vec3(-0.112, -0.3, -0.112), min(p - lo, hi - p)); return a.x * a.y * a.z; }\\n'"),
 ("uLL[3], uLH[2]; uniform vec3 uLC;","uLL[4], uLH[2], uPL[2]; uniform vec3 uLC; uniform vec2 uRLc;"),
 ("uLL: { value: rlV4(3) },","uLL: { value: rlV4(4) }, uRLc: { value: new THREE.Vector2(0, 0) },"),
 ("uPM: { value: rlV4(2) },","uPM: { value: rlV4(2) }, uPL: { value: rlV4(2) },"),
 ("and whoever stands in it (x, z, his height, 0 nobody) */","whoever stands in it (x, z, his height, 0 nobody), and the leaf that stands open in it (its hinge x, z; from there to its free edge) */"),
 ("if (rw.z > 0.0) rw.z *= rlIn(vRLp, uRLlo[2], uRLhi[2]);","if (rw.z > 0.0) rw.z *= rlIn(vRLp, uRLlo[2], uRLhi[2]) * smoothstep(0.050, 0.072, (uRLc.x - vRLp.z) * uRLc.y);"),
 # the leaf
 ("      + 'vec3 ptAll(vec3 p, vec3 n) {","      /* the door's own leaf in the way: a line from p along L (as far as 1) crosses it, softly as far as the lamp is wide */\n      + 'float ptLeaf(vec3 p, vec3 L, float r, vec4 Q) { float ln = length(Q.zw); if (ln < 0.01) return 0.0; vec2 a = Q.xy - p.xz, l = L.xz; float q = l.x * Q.w - l.y * Q.z; if (abs(q) < 1e-6) return 0.0; float t = (a.x * Q.w - a.y * Q.z) / q; if (t <= 0.0 || t >= 1.0) return 0.0; return ptCut((a.x * l.y - a.y * l.x) / q * ln, max(0.008, r * t), -0.05, ln); }\\n'\n      + 'vec3 ptAll(vec3 p, vec3 n) {"),
 ("if (v <= 0.0) continue; e += S.w * nl * v * (1.0 - ptBody(p, L, r, uPM[i])) / (ld + 0.4); }","if (v <= 0.0) continue; e += S.w * nl * v * (1.0 - ptBody(p, L, r, uPM[i])) * (1.0 - ptLeaf(p, L, r, uPL[i])) / (ld + 0.4); }"),
 ("v *= 1.0 - ptBody(p, d * (3.0 * t + 0.3), 2.5 * r + 0.03, uPM[i]);","v *= (1.0 - ptBody(p, d * (3.0 * t + 0.3), 2.5 * r + 0.03, uPM[i])) * (1.0 - ptLeaf(p, d * (t + 0.02), 2.5 * r + 0.02, uPL[i]));"),
 ("a = D.k * 95 * DEG, x = R.P.x + COR.x1 + COR.wall, z0 = D.zc - DOOR_W / 2, free = D.k >= 0.95 ? 0 : Math.max(0, Math.cos(a)) * DOOR_W, A = RLU.uPA.value[0], S = RLU.uPS.value; A.set(x, z0 + free, D.zc + DOOR_W / 2, DOOR_H - 0.01);",
  "a = D.k * 95 * DEG, x = R.P.x + COR.x1 + COR.wall, z0 = D.zc - DOOR_W / 2, A = RLU.uPA.value[0], S = RLU.uPS.value; A.set(x, z0, D.zc + DOOR_W / 2, DOOR_H - 0.01); RLU.uPL.value[0].set(x - 0.004, z0, DOOR_W * Math.sin(a), DOOR_W * Math.cos(a));"),
 # the bulbs of the little house after the street is dimmed; a fourth behind it; the canopy's own lamp
 ("+ stMart(vRLp, sn) * uStO.x; vec3 sv = normalize(cameraPosition - vRLp); for (int i = 0; i < 3; i++) { vec4 B = uLL[i]; if (B.w <= 0.0 || uStN.w <= 0.0) continue;","+ stMart(vRLp, sn) * uStO.x + stFlood(vRLp, sn) * uStO.y; }\\n'\n      + '@@DIM@@{ vec3 sn = inverseTransformDirection(normal, viewMatrix), sv = normalize(cameraPosition - vRLp); for (int i = 0; i < 4; i++) { vec4 B = uLL[i]; if (B.w <= 0.0) continue;"),
 ("vec3 E = uLC * (uStN.w * B.w * nl / (d2 + 0.004)) * smoothstep(9.0, 4.0, d2); irradiance += E;","vec3 E = uLC * (uStN.w * uStS.z * B.w * nl / (d2 + 0.004)) * smoothstep(9.0, 4.0, d2); irradiance += E;"),
 ("return vec3(0.86, 0.95, 1.0) * x * (max(0.0, n.y) * g * 0.62 + max(0.0, n.z) * v * 0.55); }\\n';","return vec3(0.86, 0.95, 1.0) * x * (max(0.0, n.y) * g * 0.62 + max(0.0, n.z) * v * 0.55); }\\n'\n      /* (the lamp under the canopy's edge, turned out over the road for whoever comes across it: a round pool two metres about) */\n      + 'vec3 stFlood(vec3 p, vec3 n) { vec3 L = vec3(1.2, 3.02, 64.66) - p; float d2 = dot(L, L), l = inversesqrt(d2 + 1e-4), c = dot(L, vec3(0.0, 0.6931, -0.7208)) * l; return c < 0.74 ? vec3(0.0) : vec3(1.0, 0.70, 0.40) * smoothstep(0.80, 0.965, c) * max(0.0, dot(n, L) * l) / (d2 + 0.3); }\\n';"),
 ("lob: { n: 'lobby', d: [0, 0, 0], w: [1.0, 0.82, 0.58, 0.55], k: 2.4,","lob: { n: 'lobby', d: [0, 0, 0], w: [1.0, 0.82, 0.58, 0.55], k: 2.9,"),
 ("lobby: { off: 1, on: 1, lamp: 0.8, tv: 1, street: 1, car: 1 }","lobby: { off: 1, on: 1, lamp: 0.9, tv: 0.45, street: 1, car: 1 }"),
 ("const RLIN = { 3: ['r304', 'c3', 'car3'], 5: ['r508', 'c5', 'car5'], L: ['lob', 'carL'], 2: ['r214'] };","const RLIN = { 3: ['r304', 'c3', 'car3'], 5: ['r508', 'c5', 'car5'], L: ['lob', null, 'carL'], 2: ['r214'] };      // (a car is always the third)"),
 ("      ptTick(at); const tag = at + ok;","      if (at === 'L') RLU.uRLc.value.set(LB.z0, 1); else if (FLOORS[+at]) RLU.uRLc.value.set(FLOORS[+at].P.z + COR.zl, -1);\n      ptTick(at); const tag = at + ok;"),
])
# the dimming stands between the lamps and the bulbs
p=D+'b_worldl_light.js'; s=open(p,encoding='utf-8').read()
i=s.index("+ 'if (uStS.y < 0.999 && vRLp.z > uStS.x"); j=s.index("#endif\\n}\\n",i)+len("#endif\\n}\\n"); dim=s[i+3:j]; s=s[:i]+"+ '"+s[j:]; assert s.count('@@DIM@@')==1; s=s.replace('@@DIM@@',dim+"if (vRLp.z > 62.56 && vRLp.z < 100.0 && uStN.w > 0.0) "); open(p,'w',encoding='utf-8').write(s)
