import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# ---- 508's window with its lamp out
put("      wokenWindows(q, P, U, px, py, zb, FACE53);\n    }\n","""      wokenWindows(q, P, U, px, py, zb, FACE53); curtains508(px, py, zb);
    }
    /* 508'S WINDOW WITH ITS LAMP OUT (v35.0: a long lens on it from across the road; "the curtains vanish with the light", and then the gap between them went on glowing over a dead lamp): the same two curtains out of the same picture, hanging in the dark, nothing between them but black, the window's frame before them. The nearer corner of the right one can be lifted and let
       fall (WORLD.light('w508Hem', k)): the cloth comes up and aside as if somebody inside had taken it by its hem, and catches the street's lamps while it is up */
    function curtains508(px, py, zb) {
      const m = facadeMat('w53fhotel', { k: 0.7 }); m.vertexColors = true; faceHook(m, 0.7, 'w53fhotel'); const P = [], U = [], C = [], I = [], v = (u, w, z, k) => { P.push(px(u), py(w), zb + z); U.push(u / 1360, w / 2048); C.push(k[0], k[1], k[2]); return P.length / 3 - 1; };
      const pc = (u0, w0, u1, w1, z, k) => { const a = v(u0, w1, z, k), b = v(u1, w1, z, k), c = v(u1, w0, z, k), d = v(u0, w0, z, k); I.push(a, b, c, a, c, d); };
      pc(750, 564, 977, 741, 0.0030, [0.012, 0.012, 0.012]);
      const cloth = (e0, e1, nx, ny, z, k) => { const o = P.length / 3; for (let j = 0; j <= ny; j++) { const t = j / ny, w = 740 - 175 * t, a = e0(t), b = e1(t); for (let i = 0; i <= nx; i++) v(a + (b - a) * i / nx, w, z, k); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = o + j * (nx + 1) + i; I.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); } return o; };
      cloth(() => 751, (t) => 852 - 6.5 * t, 6, 4, 0.0042, [0.30, 0.31, 0.38]); const NX = 14, NY = 16, k0 = [0.17, 0.155, 0.24], o = cloth((t) => 883.5 + 4 * t, () => 976, NX, NY, 0.0050, k0);
      for (const r of [[743, 556, 752.5, 750], [973.5, 556, 982, 750], [743, 556, 982, 566.5], [743, 738.5, 982, 750], [858, 560, 867.5, 746]]) pc(...r, 0.030, [0.95, 0.95, 0.95]);      /* (three centimetres before the cloth: what is lifted stays behind it) */
      const g = new THREE.BufferGeometry(); owned.push(g); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); const q = new THREE.Mesh(g, m); q.name = "508's window in the dark"; q.visible = false; gL.add(q);
      { const n = new Float32Array(P.length); for (let i = 2; i < n.length; i += 3) n[i] = 1; g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); } WIN508.dark = { q, g, o, NX, NY, k0, P0: Float32Array.from(P), h: 0 };
    }
    function hem508(h) { const D = WIN508.dark; if (!D || Math.abs(h - D.h) < 1e-3) return; D.h = h; const p = D.g.attributes.position, c = D.g.attributes.color, W = D.P0[(D.o + D.NX) * 3] - D.P0[D.o * 3];
      for (let j = 0; j <= D.NY; j++) for (let i = 0; i <= D.NX; i++) { const n = D.o + j * (D.NX + 1) + i, u = i / D.NX, t = j / D.NY, w = Math.pow(1 - t, 1.7) * Math.exp(-Math.pow(u / 0.52, 2)), a = h * w, f = 0.5 + 0.5 * Math.sin(u * 19 + t * 5 + 1.2), L = 1 + a * (1.4 + 4.2 * f);
        p.setXYZ(n, D.P0[n * 3] + W * 0.20 * a, D.P0[n * 3 + 1] + 0.34 * a * (1 - 0.25 * u), D.P0[n * 3 + 2] + 0.020 * a); c.setXYZ(n, D.k0[0] * L, D.k0[1] * L, D.k0[2] * (1 + a * 2.6 * f)); } p.needsUpdate = true; c.needsUpdate = true; }
""")
put("const k = c01(lightK('w508')); m.color.setScalar(0.7 * (0.085 + 0.915 * k)); m.visible = !!m.map; }      /* (its lamp out, the same curtains hang there in the dark) */","const k = c01(lightK('w508')), on = k > 0.02; m.color.setScalar(0.7 * k); m.visible = !!m.map && on; if (WIN508.dark) { WIN508.dark.q.visible = !on; if (!on) hem508(c01(lookOver.w508Hem || 0)); } }      /* (its lamp out, the same curtains hang there in the dark: curtains508) */")
# ---- somebody sits down on the near bed: the paint's own program lets the place under him down
put("      /* his breath as it goes by (b_worldx_smoke.js breathLight): x, y, z, strength */","      /* where a bed goes down as if somebody sat on it (WORLD.light('r508Sit', k)): x, z, how deep, how wide */\n      uSit: { value: new THREE.Vector4(0, 0, 0, 0.21) },\n      /* his breath as it goes by (b_worldx_smoke.js breathLight): x, y, z, strength */")
put("sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec3 vRLp;').replace('#include <project_vertex>', '","sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec3 vRLp;\\nuniform vec4 uSit;').replace('#include <project_vertex>', '#ifndef USE_INSTANCING\\nif (uSit.z > 0.0) { vec4 sq = modelMatrix * vec4(transformed, 1.0); vec2 sd = (sq.xz - uSit.xy) / uSit.w; float sr = dot(sd, sd); if (sr < 7.0 && sq.y > 0.2 && sq.y < 0.9) { float sw = exp(-sr) * smoothstep(0.24, 0.40, sq.y); transformed.y -= uSit.z * sw / max(1e-4, length(modelMatrix[1].xyz));\\n#ifndef FLAT_SHADED\\nvNormal = normalize(vNormal + mat3(viewMatrix) * vec3(-sd.x, 0.0, -sd.y) * (2.0 * uSit.z / uSit.w * sw));\\n#endif\\n} }\\n#endif\\n")
put("    function rlTick(at) { if (!RLP.on) return;","    function rlTick(at) { if (!RLP.on) return; { const k = at === '5' ? c01(lookOver.r508Sit || 0) : 0, b = k && ROOMS.r508 && ROOMS.r508.beds[0]; if (b) RLU.uSit.value.set(b.cx - 0.20, b.zb + 1.16, 0.058 * k, 0.21); else RLU.uSit.value.z = 0; }")
# ---- three cups on the low table at one in the morning
put("    function chairB(on) {","    /* (and a cup before each of the three who sit there: WORLD.cups(on)) */\n    const CUPS53 = { g: null };\n    function cupsMake(X, Z) { const g = CUPS53.g = new THREE.Group(); g.name = 'three cups on the low table'; g.visible = false; gL.add(g); apart(g, () => { cup53(X + 2.76, 0.4405, Z - 4.0 - 0.41, 2.3); cup53(X + 2.74, 0.4405, Z - 4.0 + 0.36, 0.4); cup53(X + 3.06, 0.4405, Z - 4.0 + 0.06, -0.9); }); }\n    function cups(on) { if (CUPS53.g) CUPS53.g.visible = !!on; }\n    function chairB(on) {")
put("keyBoard(LB, X, Z); keyNearMake();","keyBoard(LB, X, Z); keyNearMake(); cupsMake(X, Z);")
put("doorGlass, keyNear, plantAside,","doorGlass, keyNear, cups, plantAside,")
# ---- the neighbour's tube over his shutter
put("    const RLBODY = '","    /* (a tube somebody left on under the awning next door, over a shut shutter: cold, two steps of pavement in its light) */\n    const RLTUBE = 'vec3 stTube(vec3 p, vec3 n) { if (p.y > 2.92) return vec3(0.0); vec3 L = vec3(9.0, 2.80, 63.16) - p; L.x -= clamp(L.x, -0.6, 0.6); float d2 = dot(L, L); return vec3(0.78, 0.96, 0.90) * max(0.0, (dot(n, L) * inversesqrt(d2 + 1e-4) + 0.10) / 1.10) / (d2 + 0.30) * smoothstep(30.0, 9.0, d2); }\\n';\n    const RLBODY = '")
put("RLGLSL + RLSTREET)","RLGLSL + RLSTREET + RLTUBE)")
put("+ stFlood(vRLp, sn) * uStO.y; }","+ stFlood(vRLp, sn) * uStO.y + stTube(vRLp, sn) * uStO.z; }")
put("if (day) RLU.uStO.value.set(0.5, 0, 0, 0); else RLU.uStO.value.set(ST53.mart * lightK('street'), ST53.flood * lightK('street'), 0, 0);","if (day) RLU.uStO.value.set(0.5, 0, 0.6, 0); else RLU.uStO.value.set(ST53.mart * lightK('street'), ST53.flood * lightK('street'), ST53.tube * lightK('street'), 0);")
put("mart: 3.6, flood: 84 };","mart: 3.6, flood: 84, tube: 9.5 };")
put("        { const C = RLU.uLC.value, k = N.w * RLU.uStS.value.z; if (k > 0) for (const B of RLU.uLL.value)","        if (O.z > 0 && y < 2.92) { let lx = 9.0 - x; lx -= Math.max(-0.6, Math.min(0.6, lx)); const ly = 2.80 - y, lz = 63.16 - z, d2 = lx * lx + ly * ly + lz * lz, il = 1 / Math.sqrt(d2 + 1e-4); rlSix(c, O.z * rlStep(30, 9, d2) / (d2 + 0.30), lx * il, ly * il, lz * il, 0.78, 0.96, 0.90, 0.10); }\n        { const C = RLU.uLC.value, k = N.w * RLU.uStS.value.z; if (k > 0) for (const B of RLU.uLL.value)")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
