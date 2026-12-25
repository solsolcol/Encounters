KEY = 'e4c4'
E = [
('c_scast.js', "    buildCast();\n",
"""    buildCast();
    /* THE ALTAR'S LAMPS ON HER FAMILY (v35.0, R240: "clearly superior and better to what currently exists"). Once the tube has died the room is lit by her altar alone, and nobody in it was lit by it: the look's own key is one even breath of warm light for the
       whole flat, so in all four endings Amma, Mala and Ravi stood almost black (22 of 255 in the middle of the picture) beside Grandmaster Pho, whom Chad had drawn unlit, at 52 and his robe at 197. HE IS NOT TOUCHED (look D is his). The three are brought up to him, by the lamps one can see:
       the altar's, taken where they burn (`at`), weaker with every step from them and below the shelf they stand on (its own edge keeps their light off knees and floor), on the side of a face that is turned to them, the other side in shade, with only what the walls give back. Only in the dark look (`k`, come and gone as the
       room's own light comes and goes), and never in what Spirit Vision has turned (`uFamR`, its wave from his eyes): the negative is his, to the pixel. No light is added to the scene (v15.1): it is laid in the three people's own programs */
    const KINL = { k: 0, to: 0, secs: 1.6, on: { value: new THREE.Vector4(-0.10, 1.85, 5.00, 0) }, r: { value: 0 }, lamp: { value: new THREE.Color(KINC.lamp[0], KINC.lamp[1], KINC.lamp[2]) }, fill: { value: KINC.fill }, low: { value: new THREE.Vector2(KINC.low[0], KINC.low[1]) } };
    function famLook(name, secs) { KINL.to = name === 'DARK' ? 1 : 0; KINL.secs = secs || 1.6; if (!secs) KINL.k = KINL.to; }
    function famTick(wdt) {
      const d = KINL.to - KINL.k; if (d) KINL.k += Math.sign(d) * Math.min(Math.abs(d), wdt / KINL.secs);
      const v = kit && kit.vision ? kit.vision() : null; KINL.on.value.w = KINL.k; KINL.r.value = v ? v.r : 0;
    }
    const KINDONE = new Set();
    function famLit(mt) {
      if (!mt || KINDONE.has(mt)) return; KINDONE.add(mt); const was = mt.onBeforeCompile;
      mt.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r);
        sh.uniforms.uFam = KINL.on; sh.uniforms.uFamR = KINL.r; sh.uniforms.uFamL = KINL.lamp; sh.uniforms.uFamF = KINL.fill; sh.uniforms.uFamY = KINL.low;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c4: her lamp\\'s light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\\nvarying vec3 vFamW;'), '#include <project_vertex>', '#include <project_vertex>\\nvFamW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\nvarying vec3 vFamW;\\nuniform vec4 uFam;\\nuniform float uFamR;\\nuniform vec3 uFamL;\\nuniform float uFamF;\\nuniform vec2 uFamY;'),
          '#include <lights_fragment_maps>', '#include <lights_fragment_maps>\\n{ float fo = uFam.w * (uFamR > 0.01 ? smoothstep(uFamR - 0.35, uFamR + 0.35, distance(cameraPosition, vFamW)) : 1.0);\\n'
            + '  if (fo > 0.001) { vec3 fv = uFam.xyz - vFamW, fn = inverseTransformDirection(normal, viewMatrix); float fd = length(fv); fv /= fd; float nl = dot(fn, fv);\\n'
            + '    directLight.direction = normalize((viewMatrix * vec4(fv, 0.0)).xyz); directLight.color = uFamL * (fo * (0.12 + 0.88 * smoothstep(uFamY.x, uFamY.y, vFamW.y)) / (1.0 + 0.25 * fd * fd)); directLight.visible = true;\\n'
            + '    vec3 fs = reflectedLight.directSpecular; RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);\\n'
            + '    reflectedLight.directSpecular = fs + min(reflectedLight.directSpecular - fs, vec3(0.09));\\n'      // (a lamp's shine on carved hair, never a white speck on one thread of it)
            + '    vec3 fw = vec3(0.26, 0.15, 0.10); reflectedLight.directDiffuse += directLight.color * (max(saturate((nl + fw) / (1.0 + fw)) - saturate(nl), vec3(0.0)) + uFamF * (0.75 + 0.25 * fn.y)) * BRDF_Lambert(material.diffuseColor);\\n'      // (skin lets a little of a lamp round the edge of its shade, redder there)
            + '  } }'); };
      mt.customProgramCacheKey = () => 'famLit'; mt.needsUpdate = true;
    }
    /* (every skin of the three: the near one, the full one and the far one are three files, each with its own sheets) */
    for (const k of ['p4amma', 'p4ammah', 'p4ammam', 'p4mala', 'p4malah', 'p4malam', 'p4ravi', 'p4ravih', 'p4ravim']) if (have(k)) parseOnce(k).then(({ scene: sc }) => { if (alive) sc.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) famLit(m); }); }).catch(() => {});
"""),
('c_scast.js', "    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };\n",
"    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };\n    const KINC = { lamp: [2.6, 1.72, 1.02], fill: 0.14, low: [0.25, 1.12] };      // (the altar's lamps on her family, and how much of a lamp the walls give back to the side turned from it: famLit, below)\n"),
('c_story.js', "      phoLook.level.value = name === 'DARK' ? 0.55 : 1;\n", "      phoLook.level.value = name === 'DARK' ? 0.55 : 1; famLook(name, secs);\n"),
('c_story.js', "      phoLook.level.value = 0.55;\n", "      phoLook.level.value = 0.55; famLook('DARK', now ? 0 : 1.6);\n"),
('c_story.js', "    function lampTick(wdt, t) {\n", "    function lampTick(wdt, t) {\n      famTick(wdt);\n"),
]
T = [('c_scast.js', '    function famLook(name, secs) {', '    window.__FAM = KINL;\n    function famLook(name, secs) {')]
