def ed(f, pairs):
    s = open(f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(f, 'w', encoding='utf-8').write(s); print('ok', f, len(pairs))
P = 'masters/v32.0/parts/'
ed(P + 'c_zzface.js', [
 ("    /* a landed head's materials take the lids', the lashes' and the mouth's laws once, over the night's own light (nightOwn clones a material: always first) */\n    function faceLand(P) { if (!FC54 || !P || !P.ready || !P.lv || !P.lv[0] || P.lv[0].joined) return; nightOwn(P);",
  """    /* HAIR REFLECTS NOTHING (Chad, 26 Dec 2026, R288, of the finale's two: "why both his and cheryl's hair look so plastic and reflective ... You could have just made it non reflective"; for every head made or lifted since). A generated head of hair is one lump of thick smooth locks, and any lamp slides over it as over
       rubber: so no lamp and no room is given back by it at all, on whichever of a person's bodies is drawn. What is hair is told by its paint, inside the head's own ball and never in an open eye: nearly black, or grey (skin is never as grey as hair: red stands a third over blue in it). What is black takes a little soft light in the place of its shine (HAIR54.soft: two in a hundred, as
       unshining black hair gives back), or it is a hole in the picture. The finale's own rule (masters/v33.0/parts/b_worldz_people.js), said for a chapter whose people are lit by the engine's lamps alone */
    const HAIR54 = { soft: 0.0195, ball: { mala: 0.30, meiling: 0.22, lily: 0.20 } }, uHs54 = { value: new THREE.Vector2(HAIR54.soft, 1) };
    function hairOwn(P) {
      if (!P.hr54) P.hr54 = { value: new THREE.Vector4(0, -999, 0, HAIR54.ball[NINE.find(n => cast[n] === P)] || 0.175) };
      P.group.traverse(q => { if (!q.isSkinnedMesh || q.userData.hr54) return; q.userData.hr54 = 1; for (const m of [].concat(q.material)) { if (!m.isMeshStandardMaterial || !m.map || m.name === 'lid' || m.name === 'mouth' || m.userData.hr54) continue; m.userData.hr54 = 1;
        const prev = m.onBeforeCompile, pk = m.customProgramCacheKey, U = P.hr54, eye = !!FC54 && m.name === 'face' && !!q.geometry.attributes.uv1;
        m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); sh.uniforms.uHr54 = U; sh.uniforms.uHs54 = uHs54;
          const put = (where, at, f) => { if (!sh[where].includes(at)) throw new Error('hair54: no ' + at); sh[where] = sh[where].replace(at, f(at)); }; put('vertexShader', '#include <common>', a => a + '\\nvarying vec3 vHr54;'); put('vertexShader', '#include <project_vertex>', a => a + '\\nvHr54 = (modelMatrix * vec4(transformed, 1.0)).xyz;');
          put('fragmentShader', '#include <common>', a => a + '\\nuniform vec4 uHr54;\\nuniform vec2 uHs54;\\nvarying vec3 vHr54;\\nfloat hr54 = 0.0;');
          put('fragmentShader', '#include <map_fragment>', a => a + '\\n{ vec3 cH = diffuseColor.rgb; float mH = max(cH.r, max(cH.g, cH.b)), sH = (mH - min(cH.r, min(cH.g, cH.b))) / max(mH, 1e-4), yH = dot(cH, vec3(0.2126, 0.7152, 0.0722)), dH = smoothstep(0.085, 0.035, yH), bH = smoothstep(uHr54.w, uHr54.w * 0.86, distance(vHr54, uHr54.xyz)) * uHs54.y;\\n'
            + (eye ? '{ vec2 qH = vLdO * uLdR.xy + uLdR.zw; vec4 nH = texture2D(uLdD, clamp(qH, vec2(0.002, 0.004), vec2(0.998, 0.996))); float vH = nH.r * 4.0 - 1.0; bH *= 1.0 - step(0.0, qH.x) * step(qH.x, 1.0) * step(0.0, qH.y) * step(qH.y, 1.0) * smoothstep(-0.10, 0.0, vH) * smoothstep(1.10, 1.0, vH) * smoothstep(0.0, 0.03, nH.b) * smoothstep(0.0, 0.03, 1.0 - nH.b); }\\n' : '')
            + 'hr54 = bH * max(dH, smoothstep(0.44, 0.28, sH)); diffuseColor.rgb += bH * dH * uHs54.x * vec3(1.10, 1.0, 0.84) * (0.55 + 0.90 * smoothstep(0.0006, 0.0100, yH)); }');
          put('fragmentShader', '#include <aomap_fragment>', a => a + '\\nreflectedLight.directSpecular *= 1.0 - hr54; reflectedLight.indirectSpecular *= 1.0 - hr54;'); };
        m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':hr54' + (eye ? 'e' : ''); }; m.needsUpdate = true; } }); }
    /* where each one's hair is now: the middle of the skull, over the bone the head hangs on, along the head's own up */
    const _h54 = new THREE.Vector3(); function hairTick() { for (const n of NINE) { const P = cast[n]; if (!P || !P.hr54 || !P.head || !P.headRest || !P.group.visible) continue; P.head.getWorldPosition(_a54); P.head.getWorldQuaternion(_q54); _h54.set(0, 0.085, 0.012).applyQuaternion(P.headRest).applyQuaternion(_q54).add(_a54); P.hr54.value.set(_h54.x, _h54.y, _h54.z, P.hr54.value.w); } }
    /* a landed head's materials take the lids', the lashes' and the mouth's laws once, over the night's own light (nightOwn clones a material: always first) */
    function faceLand(P) { if (P && P.ready && P.group) { nightOwn(P); hairOwn(P); } if (!FC54 || !P || !P.ready || !P.lv || !P.lv[0] || P.lv[0].joined) return;"""),
 ("    function faceMid() { if (FC54) for (const n of NINE)", "    function faceMid() { hairTick(); if (FC54) for (const n of NINE)"),
])
