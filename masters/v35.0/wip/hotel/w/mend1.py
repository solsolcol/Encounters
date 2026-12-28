import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
ed(D+'b_worlds_street.js',[("        if (renderer && renderer.compile) { /* (their program is made under the curtain with the rest: they stand in the scene, unseen) */ }\n",""),
 ("const A = ALMS53; if (!A.day) return; if (!A.asked) almsLoad(); A.day.visible = day;","const A = ALMS53; if (!A.day) return; A.day.visible = day;"),
 ("const ALMS53 = { g: null, L: [], asked: false, t: 0, day: null }","const ALMS53 = { g: null, L: [], t: 0, day: null }"),
 ("function almsLoad() { ALMS53.asked = true; if (!have('w53alms'))","function almsLoad() { if (!have('w53alms'))"),
 ("pool(X + 28.6, GY_ROAD + 0.007, Z + 6.0, 5.2, 2.4, 0xffc88a, 0.16, { parent: day }); }","pool(X + 28.6, GY_ROAD + 0.007, Z + 6.0, 5.2, 2.4, 0xffc88a, 0.16, { parent: day }); almsLoad(); }")])
ed(D+'b_worldl_light.js',[
 ("uPM: { value: rlV4(2) } };","uPM: { value: rlV4(2) },\n      /* the street as it is seen from inside the lit hall at night (from this z on, how much of it): b_worlds_street.js streetTick */\n      uStS: street53().uS };"),
 ("uniform vec4 uPA[2], uPB[2], uPS[6], uPC[2], uPM[2]; varying vec3 vRLp;\\n'","uniform vec4 uPA[2], uPB[2], uPS[6], uPC[2], uPM[2], uStS; varying vec3 vRLp;\\n'"),
 ("const RLBODY = '\\n#ifdef RE_IndirectDiffuse\\n{ vec3 rw = uRLw;","const RLBODY = '\\n#ifdef RE_IndirectDiffuse\\nif (uStS.y < 0.999 && vRLp.z > uStS.x && vRLp.z < 100.0) { float sk = mix(1.0, uStS.y, smoothstep(0.3, 3.4, vRLp.z - uStS.x)); reflectedLight.directDiffuse *= sk; reflectedLight.directSpecular *= sk; irradiance *= sk;\\n#ifdef RE_IndirectSpecular\\niblIrradiance *= sk; radiance *= sk;\\n#endif\\n}\\n{ vec3 rw = uRLw;"),
 ("const day = lookNameW === 'DAWN', q = lightK('lobby'), h = lightK('hallNight'),","const day = lookNameW === 'DAWN', q = lightK('lobby'), h = 1 - 0.965 * hallNightK(),"),
 ("rlSet(V, 'lamp', G.lamp); rlSet(V, 'door', k * o * G.door); }","rlSet(V, 'lamp', carLampK(F) * G.lamp); rlSet(V, 'door', k * o * G.door); }"),
 ("rlSet(V, 'lift', (R.lift ? Math.max(0, R.lift.k) : 0) * G.lift);","rlSet(V, 'lift', (R.lift ? Math.max(0, R.lift.k) : 0) * carLampK(F) * G.lift);"),
 ("rlSet(V, 'car', (L ? Math.max(0, L.k) : 0) * G.car); }","rlSet(V, 'car', (L ? Math.max(0, L.k) : 0) * carLampK('L') * G.car); }"),
 ("    const rlDoor = (F, no) =>","    /* (a car's own lamp: WORLD.light('car3' | 'car5' | 'carL', k)) */\n    const carLampK = (F) => c01(lightK('car' + F));\n    const rlDoor = (F, no) =>"),
 ("RLU.uPB.value[0].set(0, 1, P.beam, P.glass * m);","const bk = F === 5 ? c01(lightK('r508Beam')) : 1; RLU.uPB.value[0].set(0, 1, P.beam * bk, P.glass * m * bk);"),
 ("RLU.uPB.value[1].set(1, s, P.beam, P.glass);","const ck = carLampK(at === 'L' ? 'L' : +at); RLU.uPB.value[1].set(1, s, P.beam * ck, P.glass * ck);"),
])
ed(D+'b_worldh_hall.js',[
 ("lathe(K.pane, [[0.0, -0.0035], [0.050, -0.0035], [0.062, -0.0070]], X + dx, H, Z + dz, 24); }","lathe(HALLPANE[g] || (HALLPANE[g] = B({ color: 0xfff2dc })), [[0.0, -0.0035], [0.050, -0.0035], [0.062, -0.0070]], X + dx, H, Z + dz, 24); }"),
 (", pane: B({ color: 0xfff2dc }) }; }"," }; }"),
 ("    /* a mug on its saucer, tea in it */","""    /* A LAMP'S SHADE OF PLEATED CLOTH WITH A BULB IN IT: brightest where the bulb stands behind it, darker to its two bound edges, the pleats' own shade; its inside brighter still. One picture for every such lamp here (the rooms' shades wear it as their own glow: b_world.js) */
    function shadePic() { if (shadePic.t) return shadePic.t; const [c, x] = wCanvas(512, 128), I = x.createImageData(512, 128), r = rng(53481), st = Array.from({ length: 64 }, () => 0.94 + 0.12 * r()); for (let j = 0; j < 128; j++) for (let i = 0; i < 512; i++) { const v = 1 - (j + 0.5) / 128, s = Math.min(1, v * 2), cap = v > 0.5, p = (i % 8) / 8, b = cap ? 0.62 : (0.40 + 0.64 * Math.exp(-Math.pow((s - 0.42) / 0.30, 2))) * (0.90 + 0.14 * Math.sin(p * Math.PI * 2)) * st[i >> 3], e = !cap && (s < 0.05 || s > 0.95) ? 0.42 : 1, k = b * e, o = (j * 512 + i) * 4; I.data[o] = Math.min(255, 262 * Math.pow(k, 0.80)); I.data[o + 1] = Math.min(255, 218 * Math.pow(k, 1.05)); I.data[o + 2] = Math.min(255, 152 * Math.pow(k, 1.45)); I.data[o + 3] = 255; } x.putImageData(I, 0, 0); return shadePic.t = tex(done(THREE, c, false)); }
    function lampShade53(x, y, z) { const K = kit53(), m = lampShade53.m || (lampShade53.m = B({ map: shadePic(), side: THREE.DoubleSide })); lathe(m, [[0.128, 0], [0.080, 0.165], [0.0795, 0.165]], x, y, z, 40); lathe(K.gold, [[0.1285, -0.001], [0.1305, 0.002], [0.1285, 0.006]], x, y, z, 32); lathe(K.gold, [[0.0800, 0.160], [0.0822, 0.163], [0.0800, 0.167]], x, y, z, 28); lathe(K.bulb, [[0.0, 0.110], [0.018, 0.100], [0.027, 0.075], [0.020, 0.045], [0.012, 0.030]], x, y, z, 16); bar(mBrass, [x, y - 0.01, z], [x, y + 0.03, z], 0.008, 8); }
    /* a mug on its saucer, tea in it */"""),
])
