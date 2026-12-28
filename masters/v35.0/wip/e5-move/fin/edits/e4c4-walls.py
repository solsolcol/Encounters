KEY = 'e4c4'
# her altar's light on the room it burns in (after e4c4-light: its uniforms)
E = [
('c_scast.js', "    /* (every skin of the three: the near one, the full one and the far one are three files, each with its own sheets) */\n",
"""    /* AND ON THE ROOM IT BURNS IN (v35.0): a warm light lay on three people and on no wall beside them. The same lamps, by the same measure of how far and how turned away, on the walls, the ceiling and the floor about her altar and in its own cabinet, and gone three steps from it; and the three flames of her brass
       lamp, which burned on the floor and lit nothing, their small pool. Only while the room is dark, and never in what his sight has turned; no light is added to the scene */
    const ROOML = { a: { value: new THREE.Vector4(-0.15, 1.72, 4.80, 0.32) }, b: { value: new THREE.Vector4(VILAKKU.x, 0.50, VILAKKU.z, 0.08) } };
    function roomLit(mt) {
      if (!mt || KINDONE.has(mt) || !mt.isMeshStandardMaterial) return; KINDONE.add(mt); const was = mt.onBeforeCompile, key = mt.customProgramCacheKey ? mt.customProgramCacheKey() : '';
      mt.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r);
        sh.uniforms.uRoo = KINL.on; sh.uniforms.uRooR = KINL.r; sh.uniforms.uRooL = KINL.lamp; sh.uniforms.uRoA = ROOML.a; sh.uniforms.uRoB = ROOML.b;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c4: the room\\'s lamp light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\\nvarying vec3 vRooW;'), '#include <project_vertex>', '#include <project_vertex>\\nvRooW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\nvarying vec3 vRooW;\\nuniform vec4 uRoo;\\nuniform float uRooR;\\nuniform vec3 uRooL;\\nuniform vec4 uRoA;\\nuniform vec4 uRoB;'),
          '#include <lights_fragment_maps>', '#include <lights_fragment_maps>\\n{ float fo = uRoo.w * (uRooR > 0.01 ? smoothstep(uRooR - 0.35, uRooR + 0.35, distance(cameraPosition, vRooW)) : 1.0);\\n'
            + '  if (fo > 0.001) { vec3 rn = inverseTransformDirection(normal, viewMatrix), rv = uRoA.xyz - vRooW; float rd = length(rv), ra = uRoA.w * saturate((dot(rn, rv / rd) + 0.25) / 1.25) / (0.5 + 1.5 * rd * rd);\\n'
            + '    rv = uRoB.xyz - vRooW; rd = length(rv); ra += uRoB.w * saturate((dot(rn, rv / rd) + 0.15) / 1.15) / (0.06 + 2.2 * rd * rd);\\n'
            + '    reflectedLight.directDiffuse += uRooL * (fo * ra) * BRDF_Lambert(material.diffuseColor); } }'); };
      mt.customProgramCacheKey = () => key + 'roomLit'; mt.needsUpdate = true;
    }
    for (const m of [mWall, mCeil, mFloor, mSkirt]) roomLit(m);
    if (have('w4prayershelf')) parseOnce('w4prayershelf').then(({ scene: sc }) => { if (alive) sc.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) roomLit(m); }); }).catch(() => {});
    /* (every skin of the three: the near one, the full one and the far one are three files, each with its own sheets) */
"""),
]
T = [('c_scast.js', '    function roomLit(mt) {', '    window.__ROOM = ROOML;\n    function roomLit(mt) {')]
