"""cube.py : the place's own traced light, read for people (src/light/index.mjs): run on lab/lib/index.mjs, writes lab3/lib/index.mjs. A chapter that says neither `cube` nor `wall` runs the same words as before"""
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/'
s=open(R+'lab/lib/index.mjs',encoding='utf-8').read()
def put(a,b,n=1):
    global s
    k=s.count(a); assert k==n,(k,a[:220]); s=s.replace(a,b)
# ---- what a chapter may say
put("     run     (x, z, dx, dz) => metres:","""     cube    (x, y, z, out, X) => keep: THE PLACE'S OWN TRACED LIGHT, read where they stand (their face, their hips, their shoes): `out` takes the light on a surface that looks to each of six ways (+x -x +y -y +z -z, red green blue: eighteen numbers), in the very measure the walls there take it; what is answered is how much of the chapter's own even light is
             left there (1: all of it, no traced light at this spot; nothing is read into `out` then). It takes the place of the even light on them whole, so somebody stands as bright as the wall beside them, and as dark; `lamps` give only the side a face has and the edge from behind (`k` of a lamp in the cube's own measure, at a metre), never one ray more: the lit cheek has what a wall that looks the
             same way has, the other what is left when its lamp is taken out. How much of a lamp falls somewhere may be asked of the chapter itself (`e: (x, y, z) => strength`, its place still says from where). A lamp the cube knows nothing of says `add: true`. In a place with a cube `lit` 1 and `follow` 1 are as bright as the wall is; a `follow` under 1 lets a film's own eye open in the dark and close under a lamp (0.6: twice as bright where there is a seventh of a room's light, a third less where there is thrice as much; `low` and `high` the least and the most of it)
     wall    (x, z, out) => metres: how far the nearest wall is from there, `out` [x, z of the point of it nearest to them, and the way it looks, x and z]: within a hand's reach they lay a soft shade on it, as they do on the ground (more than 0.75 m, or nothing: none)
     run     (x, z, dx, dz) => metres:""")
# ---- the measure: the walls' own
put("E0 = Math.max(0.02, lum(...side) + farE), s = EVEN / E0;","CU = !!K.cube, E0 = CU ? LIT : Math.max(0.02, lum(...side) + farE), s = CU ? 1 : EVEN / E0; let keep = 1;")
put("""      AH.set(A[0]); const soft = Math.max(0, R.soft);
""","""      if (CU) for (let h = 0; h < 3; h++) { CUBE.fill(0); const q = A[h], kp = K.cube(h ? _hp.x : hx, Y[h], h ? _hp.z : hz, CUBE, X); if (h === 0) keep = kp == null ? 1 : kp; const g = kp == null ? 1 : kp; for (let i = 0; i < 18; i++) q[i] = q[i] * g + CUBE[i]; }
      AH.set(A[0]); const soft = Math.max(0, R.soft);
""")
put("const A = [0, 1, 2].map(() => new Float64Array(18)),","const CUBE = new Float64Array(18), A = [0, 1, 2].map(() => new Float64Array(18)),")
# a lamp the cube has in it already gives no more light, only its side
put("const one = (l, w, c, win, wide) => { for (let h = 2; h >= 0; h--) {","const one = (l, w, c, win, wide) => { const had = CU && !!l.src && !l.add; for (let h = 2; h >= 0; h--) {")
put("const q = A[h], v = [O.x, O.y, O.z]; for (let i = 0; i < 3; i++) { const a = Math.abs(v[i]) * e,","const q = A[h], v = [O.x, O.y, O.z]; if (!had) for (let i = 0; i < 3; i++) { const a = Math.abs(v[i]) * e,")
put("for (let i = 0; i < 3; i++) bk[i] += c[i] * u * R.floor;","if (!had) for (let i = 0; i < 3; i++) bk[i] += c[i] * u * R.floor;")
put("const e = f.k * s * (1 - R.key) * ro * 0.5; for (let h = 0; h < 3; h++)","const e = f.k * s * (1 - R.key) * ro * keep * 0.5; for (let h = 0; h < 3; h++)")
put("f.far = true; one(f, s * R.key, f.c, false); }","f.far = true; f.add = true; one(f, s * R.key * (keep + (1 - keep) * R.own), f.c, false); }")
put("if (Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile')) m.onBeforeCompile(sh, r); if (K.hook)","if (Object.prototype.hasOwnProperty.call(m, 'onBeforeCompile')) m.onBeforeCompile(sh, r); /* (a paint whose own rule takes every lamp off its hair at the very end, src/people/himself.mjs: the soft light from all round that stands in the lamps' place here stays, or a head of hair is a black hole) */ if (hair) sh.fragmentShader = sh.fragmentShader.replace('reflectedLight.directSpecular *= 1.0 - hrZ;', 'reflectedLight.directSpecular = mix(reflectedLight.directSpecular, plHs * vec3(1.12, 0.98, 0.80) * (0.35 + 1.30 * smoothstep(0.0024, 0.0066, dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)))), hrZ);'); if (K.hook)")
put("let hl = null, hlAt = -1; const heads = () => { const n = performance.now(); if (!hl || n - hlAt > 250) {","let hl = null, hlAt = -1; const heads = (anew) => { const n = performance.now(); if (!hl || n - hlAt > 250 || (anew && n !== hlAt)) {")
put("const H = X.H = heads().find(q => q.bone === X.head) || null;","/* (whoever lands within a quarter of a second of somebody else is not on the list that one was found on: looked for once more, or they had no eyes, no nose and no way their face looks for the rest of the chapter, and were lit flat: Auntie Lily on a phone, one run in two) */ const mine = (L) => L.find(q => q.bone === X.head), H = X.H = mine(heads()) || mine(heads(true)) || null;")
put("  glare: 1, ","  own: 0,           // where a place has its own traced light (`cube`): how much of the chapter's key light counts all the same, as a lamp of its own: 0 in play (the walls have it all), more in a film whose pictures are each lit for a face\n  glare: 1, ")
put("for (const l of LS) { let w = EVEN;","for (const l of LS) { let w = CU ? 1 : EVEN;")
put("q.glow = !!l.glow;","q.glow = !!l.glow; q.add = !!l.add; q.how = l.e || null;")
put("const e = falls(l, h ? _hp.x : hx, Y[h], h ? _hp.z : hz, O) * w;","const f0 = falls(l, h ? _hp.x : hx, Y[h], h ? _hp.z : hz, O), e = (l.how ? +l.how(h ? _hp.x : hx, Y[h], h ? _hp.z : hz) : f0) * w;")
# how bright: as the wall that looks the same way
put("X.eAll = Math.max(soft === 1 ? ef : at_(AH), seen, soft === 1 ? 0 : 0.7 * lm(AH, 2));","X.eAll = Math.max(soft === 1 ? ef : at_(AH), seen, soft === 1 ? 0 : 0.7 * lm(AH, 2)); if (CU) { X.eAll = Math.max(X.eAll, 0.6 * Math.max(lm(QH, 0), lm(QH, 1), lm(QH, 4), lm(QH, 5))); X.open = Math.min(R.high, Math.max(R.low, Math.pow(Math.max(0.01, X.eAll) / EVEN, R.follow - 1))); }")
put("      lit: (X) => LIT * (X.who.lit || 1) *","      lit: (X) => K.cube ? (X.who.lit || 1) * X.eAll : LIT * (X.who.lit || 1) *")
put("const bright = R.lit * E0 / LIT;","const bright = CU ? R.lit * X.open : R.lit * E0 / LIT;")
# nobody rests while a tube may stutter in the walls
put("&& !(!anew && X.at && rests(X, TURN))","&& !(!anew && X.at && !K.cube && rests(X, TURN))")
# in the dark somebody is seen by an edge, and black hair by the little that comes back of it: both stand up to the dark (a room with a seventh of the light: the edge two and a half times, the hair five)
put("if (R.edge !== 1) W.rim = (rim0 == null ? 1 : rim0) * R.edge;","const dim = CU ? EVEN / Math.max(0.01, X.eAll * X.open) : 1; if (R.edge !== 1 || CU) W.rim = (rim0 == null ? 1 : rim0) * R.edge * (CU ? Math.min(3.5, Math.max(1, dim)) : 1);")
put("U.st.value.set(R.satin, beam, W.black == null ? R.black : Math.min(R.black, W.black), X.bare ? 1 : 0);","U.st.value.set(R.satin, beam, (W.black == null ? R.black : Math.min(R.black, W.black)) * (CU ? Math.min(4.5, Math.max(0.4, Math.pow(dim, 1.2))) : 1), X.bare ? 1 : 0);")
# ---- the shade on a wall beside them
put("      /* the shade on the ground: from the strongest lamp, by where it really hangs */","      if (K.wall) wallShade(X, U, A[1]);\n      /* the shade on the ground: from the strongest lamp, by where it really hangs */")
put("function giveBack(X) { for (let i = 0; i < X.on.length; i += 3)","function giveBack(X) { if (X.wq) X.wq.visible = false; for (let i = 0; i < X.on.length; i += 3)")
put("    /* the eyes, the nose, the way up of a head: from a moving face's own irises where it has one,","""    /* SOMEBODY BESIDE A WALL TAKES ITS LIGHT FROM IT: a soft dark shape of them on it, as wide and as faint as they stand off it (the ground's own shade, laid upright: the same seven joints, the same sum) */
    const _wo = [0, 0, 0, 0], _wj = new THREE.Vector3(), WALLV = 'uniform vec4 uC;\\nuniform vec4 uW;\\nvarying vec2 vP;\\nvoid main() { vP = position.xz * 2.0 * vec2(0.62, 1.15); gl_Position = projectionMatrix * viewMatrix * vec4(uC.x + uW.x * vP.x, uC.y - vP.y, uC.z + uW.y * vP.x, 1.0); }',
      WALLF = 'uniform vec4 uC;\\nuniform vec4 uJ[7];\\nuniform float uS;\\nvarying vec2 vP;\\nfloat plAo(vec4 a, vec4 b) { vec3 p = vec3(vP.x, 0.0, vP.y), ba = b.xyz - a.xyz, pa = p - a.xyz; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0), r = mix(a.w, b.w, h); vec3 d = a.xyz + ba * h - p; float l2 = max(dot(d, d), 1e-5); return 1.0 - clamp(d.y / sqrt(l2), 0.0, 1.0) * min(1.0, r * r / l2); }\\n'
        + 'void main() { vec2 e = abs(vP) / vec2(0.62, 1.15); float f = max(smoothstep(0.45, 1.0, e.x), smoothstep(0.78, 1.0, e.y)); float ao = min(plAo(uJ[0], uJ[1]), plAo(uJ[2], uJ[3])) * min(plAo(uJ[1], uJ[4]), plAo(uJ[3], uJ[4])) * plAo(uJ[4], uJ[5]) * plAo(uJ[5], uJ[6]); gl_FragColor = vec4(vec3(mix(1.0, ao, uS * (1.0 - f))), 1.0); }';
    function wallShade(X, U) {
      const d = K.wall(_hp.x, _hp.z, _wo), J = X.plF && !X.plF.no && X.plF.J; if (!(d < 0.75) || !J) { if (X.wq) X.wq.visible = false; return; }
      if (!X.wq) { const m = new THREE.ShaderMaterial({ vertexShader: WALLV, fragmentShader: WALLF, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
        uniforms: { uC: { value: new THREE.Vector4() }, uW: { value: new THREE.Vector4() }, uJ: { value: J.map(() => new THREE.Vector4()) }, uS: { value: 0 } } }); own(m); const q = X.wq = new THREE.Mesh(X.plF.q.geometry, m); q.name = 'the shade beside ' + X.key; q.frustumCulled = false; q.renderOrder = 2; X.plF.q.parent.add(q); }
      const u = X.wq.material.uniforms, nx = _wo[2], nz = _wo[3], tx = -nz, tz = nx, y = (_hd.y + _hp.y) / 2 - 0.05, V = u.uJ.value; u.uC.value.set(_wo[0] + nx * 0.006, y, _wo[1] + nz * 0.006, 0); u.uW.value.set(tx, tz, 0, 0); for (let i = 0; i < 7; i++) { _wj.setFromMatrixPosition(J[i].matrixWorld); const ax = _wj.x - _wo[0], az = _wj.z - _wo[1]; V[i].set(ax * tx + az * tz, Math.max(0.03, ax * nx + az * nz), y - _wj.y, WALLR[i]); }
      u.uS.value = 0.8 * (1 - sm(0.35, 0.75, d)); X.wq.visible = true; }
    const WALLR = [0.055, 0.065, 0.055, 0.065, 0.17, 0.15, 0.11];
    /* the eyes, the nose, the way up of a head: from a moving face's own irises where it has one,""")
put("if (F && F.q) F.q.removeFromParent(); }","if (F && F.q) F.q.removeFromParent(); if (S.X[n].wq) S.X[n].wq.removeFromParent(); }")
open(R+'lab3/lib/index.mjs','w',encoding='utf-8').write(s); print('cube laid',len(s))
