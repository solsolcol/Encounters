    /* ================================================================ THE PLACE'S LIGHT ON ITS PEOPLE (24 Dec 2026, R195 to R198: "simply not aaa game quality", "it looks like a 25 year old game",
       "bring everything up to until dawn's standard"; docs/research/V34.0-HIGGSFIELD-BLENDER.md sections 3 and 4.1). The knock's close shot of her was drawn truly (Blender's path tracer, this very model,
       paint, corridor and lamps) and laid beside the game's: what parts them first is not the head but the LIGHT. The hotel's walls have been lit by their own lamps since 23 Dec; the people were not:
       an even light from above and one from the side on every one of them, wherever they stood, and nothing of a body ever shaded another part of it (her neck was BRIGHTER than her cheek, 1.31 to 1; the
       true light gives 0.71). Two things, laid in every person's own program (no light added, no shadow pass, v15.1):
         THE PLACE'S LIGHT: the same grid the walls take (RLVOL), read where the person stands, at the head, the hips and the shoes, from each of six sides (plTick), and taken by each point by the way it
           faces (plE). Where a place has no grid (1203, 1205, the street, the porch) the stage's own lights stay; in the taxi the cabin's own (cabSkin).
         THE BODY'S OWN SHADE: how much of the open air over each point of a body is really open, and which way (`aSky`, four small bytes a point (the open way x 15, how open x 31), traced once per file: masters/v34.0/light), so a chin shades a
           neck, a brow its eyes, hair a cheek, a sleeve an arm, one leg the other; for the place's light by how open a point is (plShade), for a lamp or a film's own light by whether it comes in through
           the open part (plPass).
       One system for every head, the shipped ones and the new (H-SKIN and H-HAIR call these same functions) */
    const PL = { k: 1, keep: 0.0, gain: 1.0, bend: 0.5, spec: 1.0, film: [0.36, 0.5, 0.6], key: 0.9, sheen: 0.28, level: 1.15, hold: [0.73, 1.25], steep: 0.70, white: 0.5, fill: 0.85, lamp: 1.45, top: 0.5, place: { lobby: 1.3 } };      // (`film`: what stays of the film's own hand-held lights, the face's, the key, the rim, where the place lights a person)
    const PLTINT = { p55zav: [0.90, 1.05, 1.22] };
    const plV3 = (n) => Array.from({ length: n }, () => new THREE.Vector3());
    const plU = () => ({ a: { value: plV3(6) }, b: { value: plV3(6) }, c: { value: plV3(6) }, y: { value: new THREE.Vector3(1.5, 0.95, 0.12) }, k: { value: new THREE.Vector4(0, PL.keep, PL.gain, RLP.knee) }, f: { value: new THREE.Vector4(...PL.film, PL.sheen) }, d: { value: new THREE.Vector3(0, 1, 0) }, l: { value: new THREE.Vector3() }, h: { value: new THREE.Vector4(0, -999, 0, 0) }, fw: new THREE.Vector3(0, 0, 1), t: { value: new THREE.Vector3(1, 1, 1) } });
    const PLGLSL = '#define PL_ON\nvarying vec4 vSky;\nvarying vec3 vPlW;\nuniform vec3 uPlA[6];\nuniform vec3 uPlB[6];\nuniform vec3 uPlC[6];\nuniform vec3 uPlY;\nuniform vec4 uPlK;\nuniform vec4 uPlF;\nuniform vec3 uPlD;\nuniform vec3 uPlL;\nuniform vec4 uPlH;\nuniform vec3 uPlT;\nfloat plO = 1.0;\nvec3 plN = vec3(0.0, 1.0, 0.0), plD = vec3(0.0, 1.0, 0.0);\n'
      + 'vec3 plAt(int i) { return vPlW.y > uPlY.y ? mix(uPlB[i], uPlA[i], clamp((vPlW.y - uPlY.y) / max(uPlY.x - uPlY.y, 0.05), 0.0, 1.0)) : mix(uPlC[i], uPlB[i], clamp((vPlW.y - uPlY.z) / max(uPlY.y - uPlY.z, 0.05), 0.0, 1.0)); }\n'
      + 'vec3 plE(vec3 n) { vec3 q = n * n; return q.x * plAt(n.x >= 0.0 ? 0 : 1) + q.y * plAt(n.y >= 0.0 ? 2 : 3) + q.z * plAt(n.z >= 0.0 ? 4 : 5); }\n'
      + 'float plPass(vec3 l) { float c = sqrt(max(0.0, 1.0 - plO)); return mix(1.0, smoothstep(c - 0.36, c + 0.24, dot(plD, l)), clamp((1.0 - plO) * 3.2 - 0.12, 0.0, 1.0)); }\n'
      + 'vec3 plFilm() { return mix(vec3(1.0), uPlF.xyz, uPlK.x); }\n'
      + 'vec3 plShade(vec3 a) { a = clamp(a, 0.0, 0.9); return max(vec3(plO), ((plO * (2.0404 * a - 0.3324) + (-4.7951 * a + 0.6417)) * plO + (2.7552 * a + 0.6903)) * plO); }\n';
    const PLDIR = 'getDirectionalLightInfo( directionalLight, directLight );', PLBEGIN = THREE.ShaderChunk.lights_fragment_begin.replace(PLDIR, PLDIR + '\n directLight.color *= plPass(inverseTransformDirection(directLight.direction, viewMatrix));');
    if (PLBEGIN === THREE.ShaderChunk.lights_fragment_begin) console.warn("the people's own shade: three.js's directional light line has moved");
    /* HAIR'S OWN SHINE. A strand is a thin cylinder: what it mirrors comes from a whole ring of directions round it, so hair shines in soft bands across its fall wherever a room is bright, however black its colour; a head shaded as cloth is a black lump
       (her hair, at every distance, until 24 Dec 2026). The strands' way is the fall of the hair over the head (down, along the surface); the six sides' light each weighed by how near it stands to that ring; a second, deeper and fainter one. Its paint takes half of the light a skin would (hair stands in its own shade, strand by strand), so black hair stays black. Hair is the dark paint within reach of the skull's middle (`uPlH`: its place, and how far), its streaks the paint's own */
    const PLHAIR = '  { float lu = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), hk = smoothstep(0.10, 0.035, lu) * smoothstep(uPlH.w, uPlH.w * 0.82, distance(vPlW, uPlH.xyz)); if (hk > 0.003) { irradiance *= 1.0 - 0.5 * hk; vec3 T = normalize(vec3(0.0, -1.0, 0.0) + plN * plN.y + 1e-4), V = inverseTransformDirection(geometryViewDir, viewMatrix), a1 = vec3(0.0), a2 = vec3(0.0); float vt = dot(V, T), str = 0.45 + 1.1 * smoothstep(0.004, 0.03, lu);\n'
      + '    for (int i = 0; i < 7; i++) { vec3 q = i == 6 ? uPlD : vec3(i == 0 ? 1.0 : i == 1 ? -1.0 : 0.0, i == 2 ? 1.0 : i == 3 ? -1.0 : 0.0, i == 4 ? 1.0 : i == 5 ? -1.0 : 0.0), c = i == 6 ? uPlL * plPass(uPlD) : plAt(i) * plO; float u = dot(q, T) + vt, w = clamp(dot(q, plN) * 0.7 + 0.35, 0.0, 1.0); a1 += c * w * exp(-pow2(u - 0.10) * 9.0); a2 += c * w * exp(-pow2(u + 0.16) * 5.0); }\n'
      + '    float fr = 0.046 + 0.6 * pow(1.0 - saturate(dot(plN, V)), 5.0); reflectedLight.directSpecular += hk * uPlK.z * RECIPROCAL_PI * uPlF.w * (a1 * fr * 1.6 * str + a2 * (0.35 * diffuseColor.rgb + 0.65 * lu + 0.004) * str); } }\n';
    /* laid in a person's program: `sh` as onBeforeCompile gives it, `U` that person's (plU()). It stands FIRST in the chain, so the film's lights after it may ask plPass */
    function plHook(sh, U, hair) {
      sh.uniforms.uPlA = U.a; sh.uniforms.uPlB = U.b; sh.uniforms.uPlC = U.c; sh.uniforms.uPlY = U.y; sh.uniforms.uPlK = U.k; sh.uniforms.uPlF = U.f; sh.uniforms.uPlD = U.d; sh.uniforms.uPlL = U.l; sh.uniforms.uPlH = U.h; sh.uniforms.uPlT = U.t;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aSky;\nvarying vec4 vSky;\nvarying vec3 vPlW;')
        .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n{ vec3 plb = aSky.xyz / 15.0;\n#ifdef USE_SKINNING\nplb = (skinMatrix * vec4(plb, 0.0)).xyz;\n#endif\nvSky = vec4((modelMatrix * vec4(plb, 0.0)).xyz, aSky.w / 31.0); }')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvPlW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + PLGLSL)
        .replace('#include <emissivemap_fragment>', '{ plN = inverseTransformDirection(normal, viewMatrix); plO = clamp(vSky.w, 0.0, 1.0); plD = dot(vSky.xyz, vSky.xyz) > 0.04 ? normalize(vSky.xyz) : plN; }\n#include <emissivemap_fragment>')
        .replace('#include <lights_fragment_begin>', PLBEGIN)
        .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n{ vec3 plS = plShade(diffuseColor.rgb), plq = vec3(0.0); float on = uPlK.x, kp = mix(1.0, uPlK.y, on), nv = saturate(dot(normal, geometryViewDir));\n'
          + '  vec3 plt = mix(vec3(1.0), uPlT, smoothstep(0.30, 0.20, distance(vPlW, uPlH.xyz)));\n'
          + '  if (on > 0.001) { plq = plt * plE(normalize(mix(plN, plD, ' + PL.bend.toFixed(2) + '))) * uPlK.z; plq /= 1.0 + max(plq.r, max(plq.g, plq.b)) * uPlK.w; }\n'
          + '  reflectedLight.directDiffuse *= kp; reflectedLight.directSpecular *= kp; irradiance = (irradiance * kp + plq * on) * plS; iblIrradiance *= kp * plS;\n'
          + '  float plso = clamp(pow(nv + plO, exp2(-16.0 * material.roughness - 1.0)) - 1.0 + plO, 0.0, 1.0); radiance *= kp * plso;\n'
          + '  if (on > 0.001) { directLight.direction = normalize((viewMatrix * vec4(uPlD, 0.0)).xyz); directLight.color = plt * uPlL * uPlK.z * on * plPass(uPlD); directLight.visible = true; RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }\n'
          + (hair ? PLHAIR : '')
          + '  if (on > 0.001) radiance += plE(inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix)) * uPlK.z * RECIPROCAL_PI * on * plso * ' + PL.spec.toFixed(2) + '; }');
    }
    /* the grid read at one place: eighteen numbers (from +x, -x, +y, -y, +z, -z; r, g, b) laid in `out`, each place's own white and strength in them, exactly as the walls beside take them (RLGLSL rlAll). Answers how much of it holds there (0 where no grid is) */
    const _plq = new Float32Array(18), plSS = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    function plRead(x, y, z, out) {
      out.fill(0); if (rlHeld || !RLP.on) return 0; let sw = 0;
      for (const p of (RLPLACE[pocketW] || [])) { const V = RLVOL[p]; if (!V || !V.ready) continue; const b = V.box, x0 = Math.min(b[0], b[3]), x1 = Math.max(b[0], b[3]), y0 = b[1], y1 = b[4], z0 = Math.min(b[2], b[5]), z1 = Math.max(b[2], b[5]);
        const w = plSS(-0.23, -0.07, Math.min(x - x0, x1 - x)) * plSS(-0.6, -0.3, Math.min(y - y0, y1 - y)) * plSS(-0.23, -0.07, Math.min(z - z0, z1 - z)); if (w <= 0.001) continue; sw += w;
        const [nx, ny, nz] = V.n, u = Math.min(1, Math.max(0, (x - x0) / (x1 - x0))) * (nx - 1), v = Math.min(1, Math.max(0, (y - y0) / (y1 - y0))) * (ny - 1), t = Math.min(1, Math.max(0, (z - z0) / (z1 - z0))) * (nz - 1);
        const i = Math.min(nx - 2, u | 0), j = Math.min(ny - 2, v | 0), k = Math.min(nz - 2, t | 0), fu = u - i, fv = v - j, ft = t - k, A = V.acc, q = RLW[p], g = w * q[4] * RLP.gain;
        for (let d = 0; d < 6; d++) { let r = 0, gr = 0, bl = 0; for (let c = 0; c < 8; c++) { const a = c & 1, e = (c >> 1) & 1, f = c >> 2, kk = (a ? fu : 1 - fu) * (e ? fv : 1 - fv) * (f ? ft : 1 - ft); if (!kk) continue; const n = (((d * nz + k + f) * ny + j + e) * nx + i + a) * 3; r += A[n] * kk; gr += A[n + 1] * kk; bl += A[n + 2] * kk; }
          /* (a wall under a yellow lamp is a yellow wall; a face under it is still a face: the eye takes half of the lamp's colour out of skin, and so does a film's own white) */
          const l = r * 0.2126 + gr * 0.7152 + bl * 0.0722, a = q[3] * (p === 'lobby' ? 1 : PL.white), m = 1 - a; out[d * 3] += (l * Math.max(q[0], 1.04) * m + r * a) * g; out[d * 3 + 1] += (l * q[1] * m + gr * a) * g; out[d * 3 + 2] += (l * Math.min(q[2], 0.94) * m + bl * a) * g; } }
      if (sw > 0) for (let i = 0; i < 18; i++) out[i] /= sw; return Math.min(1, sw);
    }
    /* each person's three readings, before each drawing: at the head's joint, the hips' and a hand over the floor under them */
    const _plh = new THREE.Vector3(), _plp = new THREE.Vector3(), plLay = (A, q) => { for (let d = 0; d < 6; d++) A[d].set(q[d * 3], q[d * 3 + 1], q[d * 3 + 2]); };
    /* THE PLACE'S OWN KEY. Six soft sides blur a lamp into a glow: a face lit by them alone has no lit cheek and no dark one. What is strongest in them, the way it comes from and how much of it, is taken out of the six (for one lamp alone it is that
       lamp exactly) and laid as a lamp of its own, which the brow, the nose and the chin can stand in the way of; the rest stays round the person as it was */
    const _pld = new THREE.Vector3();
    function plKey(U, A, B) {
      _pld.set(0, 0, 0); for (let x = 0; x < 3; x++) { const p = A[x * 2], m = A[x * 2 + 1], v = (p.x - m.x) * 0.2126 + (p.y - m.y) * 0.7152 + (p.z - m.z) * 0.0722; if (x === 0) _pld.x = v; else if (x === 1) _pld.y = v * PL.top; else _pld.z = v; }      // (`top`: a ceiling gives its light from all over it, not from one lamp: half of what comes down stays round the person, so a brow is lit even with the lamp behind)
      const n = _pld.length(); if (n < 1e-4) { U.l.value.set(0, 0, 0); return; } _pld.multiplyScalar(1 / n); const q = [_pld.x, _pld.y, _pld.z], L = U.l.value.set(0, 0, 0);
      for (let x = 0; x < 3; x++) { const g = q[x] * (x === 1 ? PL.top : 1); L.x += (A[x * 2].x - A[x * 2 + 1].x) * g; L.y += (A[x * 2].y - A[x * 2 + 1].y) * g; L.z += (A[x * 2].z - A[x * 2 + 1].z) * g; } L.x = Math.max(0, L.x); L.y = Math.max(0, L.y); L.z = Math.max(0, L.z); L.multiplyScalar(PL.key);
      for (const C of [A, B]) for (let x = 0; x < 3; x++) { const e = C[x * 2 + (q[x] >= 0 ? 0 : 1)], w = Math.abs(q[x]); e.x = Math.max(e.x * 0.12, e.x - L.x * w); e.y = Math.max(e.y * 0.12, e.y - L.y * w); e.z = Math.max(e.z * 0.12, e.z - L.z * w); }
      L.multiplyScalar(PL.lamp); for (const C of [A, B]) for (const e of C) e.multiplyScalar(PL.fill);      // (what a picture asks for: a little more between the lit side and the other than a room gives by itself)
      /* (a lamp right overhead makes two black pits of anybody's eyes; what a crew does about it: it comes down to half way, on the side it leans to already, and where it leans to none on the side the film's own key stands) */
      if (q[1] > PL.steep) { const h = Math.hypot(q[0], q[2]), w = plSS(0.05, 0.7, h), k = FLU.kd.value, kh = Math.hypot(k.x, k.z) || 1; let x = (h > 1e-3 ? q[0] / h : 0) * w + k.x / kh * (1 - w), z = (h > 1e-3 ? q[2] / h : 0) * w + k.z / kh * (1 - w); const c = Math.sqrt(1 - PL.steep * PL.steep); _pld.set(x * c, PL.steep, z * c).normalize(); }      /* (right under a lamp the two sides pull against one another and the light comes from overhead: stretched back to its full length it sprang from one side of a face to the other in one picture, 24 Dec 2026) */
      U.d.value.copy(_pld); }
    /* where a place has no grid of its own: the same six sides made from what does light the person there, for the hair's shine alone (`on` stays 0: the skin and the cloth keep the stage's own lights): the cabin's light in the taxi, the stage's three elsewhere */
    let PLL = null; const _plv = new THREE.Vector3();
    function plStage(P, out) {
      out.fill(0); const C = P.cabU, put = (d, r, g, b, k) => { out[d * 3] += r * k; out[d * 3 + 1] += g * k; out[d * 3 + 2] += b * k; };
      if (C && C.on.value > 0.5) { const m = WORLD.CAB.inv.value; for (let d = 0; d < 6; d++) { _plv.set(d === 0 ? 1 : d === 1 ? -1 : 0, d === 2 ? 1 : d === 3 ? -1 : 0, d === 4 ? 1 : d === 5 ? -1 : 0).transformDirection(m); const v = [_plv.x, _plv.y, _plv.z]; for (let i = 0; i < 3; i++) { const a = C.a0.value[i * 2 + (v[i] < 0 ? 0 : 1)]; put(d, a.x, a.y, a.z, v[i] * v[i]); } } return; }
      if (!PLL) { PLL = []; scene.traverse(o => { if (o.isHemisphereLight || o.isDirectionalLight || o.isAmbientLight) PLL.push(o); }); }
      for (const L of PLL) { if (!L.visible || !L.intensity) continue; const c = L.color, k = L.intensity; if (L.isDirectionalLight) { _plv.setFromMatrixPosition(L.matrixWorld); if (L.target) { _plv.x -= L.target.matrixWorld.elements[12]; _plv.y -= L.target.matrixWorld.elements[13]; _plv.z -= L.target.matrixWorld.elements[14]; } _plv.normalize(); const v = [_plv.x, _plv.y, _plv.z]; for (let i = 0; i < 3; i++) put(i * 2 + (v[i] >= 0 ? 0 : 1), c.r, c.g, c.b, k * Math.abs(v[i])); }
        else for (let d = 0; d < 6; d++) { const w = L.isHemisphereLight ? (d === 2 ? 1 : d === 3 ? 0 : 0.5) : 1; put(d, c.r, c.g, c.b, k * w); if (w < 1) put(d, L.groundColor.r, L.groundColor.g, L.groundColor.b, k * (1 - w)); } }
    }
    function plTick(P) {
      const U = P.plU; if (!U || !P.head || !P.hips) return; P.head.getWorldPosition(_plh); P.hips.updateWorldMatrix(true, false); P.hips.getWorldPosition(_plp); const g = P.group.position.y || 0;
      const on = plRead(_plh.x, _plh.y + 0.06, _plh.z, _plq); plLay(U.a.value, _plq); const o2 = plRead(_plp.x, _plp.y, _plp.z, _plq); plLay(U.b.value, _plq); const fy = Math.min(_plp.y - 0.05, g + 0.12); plRead(_plp.x, fy, _plp.z, _plq); plLay(U.c.value, _plq); if (on < 0.02) { plStage(P, _plq); plLay(U.a.value, _plq); plLay(U.b.value, _plq); plLay(U.c.value, _plq); }
      /* HOW MUCH OF IT. The place says where the light comes from, its colour and how it falls; a film's exposure is set for the people: between two lamps a face would sink out of the picture, under one it would burn. So a person's light is brought half way
         (the root) to one level, read where the face looks: who walks from lamp to lamp still goes from light to less light, and a room whose lamps go out still goes dark. And the film's small light on a face gives back only what is still wanting there:
         a third of itself where a lamp has the face, more where somebody stands with the lamp behind them */
      const fw = U.fw; if (P.faceU && P.face && P.face.ms && P.faceU.p.value.y > -900) fw.set(P.faceU.p.value.x - _plh.x, 0, P.faceU.p.value.z - _plh.z); else P.group.getWorldDirection(fw); fw.y = 0; if (fw.lengthSq() < 1e-6) fw.set(0, 0, 1); fw.normalize(); const A6 = U.a.value, lm = (v) => v.x * 0.2126 + v.y * 0.7152 + v.z * 0.0722;
      const ef = Math.max(0.02, fw.x * fw.x * lm(A6[fw.x >= 0 ? 0 : 1]) + fw.z * fw.z * lm(A6[fw.z >= 0 ? 4 : 5])), gn = on < 0.02 ? 1 : Math.min(2.8, Math.max(0.8, Math.sqrt(PL.level * (pocketW === 'L' ? PL.place.lobby : 1) / ef)));
      plKey(U, U.a.value, U.b.value); U.y.value.set(Math.max(_plh.y + 0.06, _plp.y + 0.05), _plp.y, fy); U.k.value.set(Math.min(on, o2) * PL.k, PL.keep, PL.gain * gn, RLP.knee); U.f.value.set(Math.min(0.9, Math.max(PL.film[0] * 0.85, PL.film[0] + (PL.hold[0] * (pocketW === 'L' ? PL.place.lobby : 1) - ef * gn) * PL.hold[1])), PL.film[1], PL.film[2], PL.sheen * (/^p55zav/.test(P.key) ? 0.6 : 1));
      { const t = PLTINT[P.key]; if (t) U.t.value.set(t[0], t[1], t[2]); }      // (his skin's paint runs orange: the place's lamp a little less so on his head and neck, as the film's own light always was)
      U.h.value.set(_plh.x, _plh.y + 0.08, _plh.z, P.key === 'p55cheryl' ? 0.32 : 0.24);
    }
    /* THE BODIES' OWN SHADE, traced once per file (masters/v34.0/light): one small file for all of them, each mesh's four bytes a point named `<the body's file>|<the mesh>`. Laid on the geometry as `aSky` before that person's
       program is made. A body it has nothing for (the street's crowd) counts as open: a constant attribute costs nothing */
    const PLSKY = { by: null, ready: !have('p55sky') };
    if (!PLSKY.ready) parseOnce('p55sky').then(({ scene: sc }) => { if (!alive) return; PLSKY.by = {}; sc.traverse(o => { if (o.geometry && o.geometry.attributes._sky) { const a = o.geometry.attributes._sky; PLSKY.by[o.name.replace(/__/g, '|')] = a; } }); PLSKY.ready = true; }).catch(e => { PLSKY.ready = true; console.warn('p55sky failed to load', e); });
    function plSky(key, mesh) {                                                          // (a body's near and full files share its key's beginning; which mesh it is, by its own count of points)
      const g = mesh.geometry, n = g.attributes.position.count; if (g.attributes.aSky) return;
      for (const k in PLSKY.by || {}) if (k.startsWith(key) && PLSKY.by[k].count === n) { g.setAttribute('aSky', PLSKY.by[k]); return; }
      const z = new Int8Array(n * 4); for (let i = 3; i < z.length; i += 4) z[i] = 31; g.setAttribute('aSky', new THREE.BufferAttribute(z, 4)); }
