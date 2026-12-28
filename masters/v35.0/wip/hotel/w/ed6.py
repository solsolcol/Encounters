import sys,re
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:160]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worlds_street.js',[
 # from inside the hall the lit windows sink too (the minimart most)
 ("return mix(n * mix(uStH.y, 1.0, 0.55 * w), d, uStH.z) * own; }","return mix(n * mix(uStH.y, 1.0, (0.55 - 0.45 * uStH.w) * w), d, uStH.z) * own; }"),
 ("h.set(day ? 0 : 1, inside && !day ? 0.34 : 1, day ? 1 : 0, 0); V.uS.value.set(LB.z1 + 0.06, inside && !day ? 0.36 : 1, 0, 0); if (GLASS53.q) GLASS53.q.visible = inside && !day; if (GLASS53.m) GLASS53.m.opacity = 0.16 * (1 - 0.6 * hallNightK());",
  "h.set(day ? 0 : 1, inside && !day ? 0.24 : 1, day ? 1 : 0, inside && !day ? 1 : 0); V.uS.value.set(LB.z1 + 0.06, inside && !day ? 0.30 : 1, inside && !day ? 1.7 : 1, 0); if (GLASS53.q) GLASS53.q.visible = inside && !day; if (GLASS53.m) GLASS53.m.opacity = 0.9 * (1 - 0.6 * hallNightK()); if (FLOOD53.m) FLOOD53.m.color.setRGB(1.0, 0.86, 0.62).multiplyScalar(day ? 0.18 : 0.12 + 1.3 * lightK('street'));"),
 ("if (day) RLU.uStO.value.x = 0.5; else RLU.uStO.value.x = ST53.mart * lightK('street');","if (day) RLU.uStO.value.set(0.5, 0, 0, 0); else RLU.uStO.value.set(ST53.mart * lightK('street'), ST53.flood * lightK('street'), 0, 0);"),
 ("L[2].set(x + 0.24, 1.80, z + 0.50, 0.19); }","L[2].set(x + 0.24, 1.80, z + 0.50, 0.19); L[3].set(x, 1.80, z - 0.56, 0.16); }"),
 ("const ST53 = { lamp: 140, keep: 0.42, hall: 1.15, shrine: 0.72, mart: 3.6 };","const ST53 = { lamp: 140, keep: 0.42, hall: 1.15, shrine: 0.72, mart: 3.6, flood: 84 };"),
 # its strings hang: from post to post, each its own swag, all the way round
 ("const E = [], Rl = []; for (let i = 5; i >= 1; i--) E.push([sx - 0.40, 1.772, sz + 0.39 - i * 0.13]); for (let i = 0; i <= 8; i++) E.push([sx - 0.38 + i * 0.095, 1.770 - 0.004 * (i % 2), sz + 0.392]); for (let i = 1; i <= 5; i++) E.push([sx + 0.40, 1.772, sz + 0.39 - i * 0.13]); for (let i = 0; i <= 9; i++) Rl.push([sx - 0.44 + i * 0.098, 1.424 - 0.003 * (i % 2), sz + 0.462]);",
  "/* (each string hangs from corner to corner in swags, all the way round: drawn tight along the eaves, it was a short white bar to whoever looked along it) */\n      const E = [], Rl = [], swag = (L, a, b, y, dip, n, parts) => { for (let s = 0; s < parts; s++) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, k = (s + u) / parts; L.push([a[0] + (b[0] - a[0]) * k, y - dip * 4 * u * (1 - u), a[1] + (b[1] - a[1]) * k]); } }, e = 0.402, zf = 0.396, zb = -0.424;\n      swag(E, [sx - e, sz + zf], [sx + e, sz + zf], 1.774, 0.052, 4, 2); swag(E, [sx + e, sz + zf], [sx + e, sz + zb], 1.774, 0.052, 4, 2); swag(E, [sx + e, sz + zb], [sx - e, sz + zb], 1.774, 0.052, 4, 2); swag(E, [sx - e, sz + zb], [sx - e, sz + zf], 1.774, 0.052, 4, 2); swag(Rl, [sx - 0.46, sz + 0.464], [sx + 0.46, sz + 0.464], 1.436, 0.050, 4, 2);"),
 # the hall's lamps in its glass: every one of them, small and bright
 ("if (Z + dz > zg - 7.5) L.push([X + dx, LB.h, 2 * zg - (Z + dz), 0.17]); L.push([X - 3.95, 1.50, 2 * zg - (Z - 5.6), 0.30]);","L.push([X + dx, LB.h - 0.004, 2 * zg - (Z + dz), 0.13]); L.push([X - 3.95, 1.50, 2 * zg - (Z - 5.6), 0.24]); L.push([X - 4.80, 2.45, 2 * zg - (Z - 4.0), 0.16]);"),
 ("blending: THREE.AdditiveBlending, fog: false }), zg = LB.z1, L = [];","blending: THREE.AdditiveBlending, fog: false }), zg = LB.z1, L = [];",),
])
s=open(D+'b_worlds_street.js',encoding='utf-8').read()
a="    /* THE LITTLE HOUSE'S OWN LIGHT:"; assert s.count(a)==1
s=s.replace(a,"""    /* THE LAMP UNDER THE CANOPY'S EDGE, turned out over the road for whoever comes to the door at night (its pool on the asphalt: b_worldl_light.js stFlood) */
    function flood53(X, Z) { const x = X + 1.2, y = 3.045, z = Z + 4.66, c = Math.cos(0.77), s = Math.sin(0.77), P = (u, v, w) => [x + u, y - v * c - w * s, z - v * s + w * c]; FLOOD53.m = B({ color: 0xffdca0 });
      bar(mSteelDark, [x - 0.115, y + 0.075, z], [x - 0.115, y - 0.02, z], 0.006, 5); bar(mSteelDark, [x + 0.115, y + 0.075, z], [x + 0.115, y - 0.02, z], 0.006, 5);
      const B8 = [[-0.10, -0.075], [0.10, -0.075], [0.10, 0.075], [-0.10, 0.075]], F = B8.map(([u, v]) => P(u, v, 0.05)), K = B8.map(([u, v]) => P(u * 0.8, v * 0.7, -0.05)); quadUV(mSteelDark, K[1], K[0], K[3], K[2]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quadUV(mSteelDark, F[i], K[i], K[j], F[j]); quadUV(mSteelDark, F[j], K[j], K[i], F[i]); } quadUV(FLOOD53.m, P(-0.085, 0.060, 0.051), P(0.085, 0.060, 0.051), P(0.085, -0.060, 0.051), P(-0.085, -0.060, 0.051)); quadUV(FLOOD53.m, P(0.085, 0.060, 0.051), P(-0.085, 0.060, 0.051), P(-0.085, -0.060, 0.051), P(0.085, -0.060, 0.051));
      glowField([[x, y - 0.04, z + 0.04, 0.62, 0xffc070, 0.42]], 'street', gL); }

"""+a); open(D+'b_worlds_street.js','w',encoding='utf-8').write(s)
ed(D+'b_world.js',[
 ("      shrine53(X + 3.4, Z + 3.9);","      flood53(X, Z); shrine53(X + 3.4, Z + 3.9);"),
 ("const v = 0.12 + 0.88 * Math.min(1, k); T.mt.color.setRGB(0.93 * v, 0.96 * v, 1.0 * v);","const v = 0.022 + 1.18 * Math.pow(Math.min(1, k), 1.25); T.mt.color.setRGB(0.93 * v, 0.96 * v, 1.0 * v);      /* (v35.0: a tube that is out is a grey glass stick, no lamp: it had kept an eighth of its light, and stood there lit in a dark corridor) */"),
 ("const mCounterWood = M({ map: wPic(wVeneer(53016, [96, 60, 36], true)","const mCounterWood = M({ map: wPic(wVeneer(53016, [114, 74, 45], true)"),
 ("q.material.roughness = Math.max(q.material.roughness, 0.42); } }) });","q.material.roughness = Math.max(q.material.roughness, 0.42);\n          /* (the camera's own flash stands on the scan as white spots: held back here, in this drawing alone; his file and its paint are as he sent them) */\n          const was = q.material.onBeforeCompile; q.material.onBeforeCompile = function (sh, rn) { was.call(this, sh, rn); sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\\n{ float fl = smoothstep(0.10, 0.34, min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.034, 0.022), fl); }'); }; q.material.customProgramCacheKey = () => 'rl53 nangkwak'; q.material.needsUpdate = true; } }) });"),
])
