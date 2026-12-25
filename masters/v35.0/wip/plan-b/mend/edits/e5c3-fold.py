KEY = 'e5c3'
C = 'c_cast.js'
E = [
(C, "    cast.lily = castOne('lily', 'p53lily', null);\n",
"""    cast.lily = castOne('lily', 'p53lily', null);
    /* (v35.0, R240 to R242) THE FOLDS UNDER THEIR ARMS ARE CLOTH. As an arm moves in, the web of cloth at the armpit folds over and its inner side shows: drawn as an inner side is, lit from behind, it stood as a dark (on Desmond a pale) scrap with hard edges, a hole in the blouse. There, and only there (within 9 to 13 cm of the two
       places, measured in each body's file over every take they stand and sit in), the inner side takes its light as the cloth beside it does, the face it turns mirrored toward the lens, so the light runs on over the fold. Sleeves' and collars' insides stay as dark as they were */
    function foldLit(mt, a, b) {
      if (!mt || mt.userData.foldLit) return; mt.userData.foldLit = true; const was = Object.prototype.hasOwnProperty.call(mt, 'onBeforeCompile') ? mt.onBeforeCompile : null, A = { value: new THREE.Vector3(...a) }, B2 = { value: new THREE.Vector3(...b) };
      mt.onBeforeCompile = (sh, r) => { if (was) was.call(mt, sh, r); sh.uniforms.uPitA = A; sh.uniforms.uPitB = B2;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e5c3: a fold\\'s light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\\nuniform vec3 uPitA, uPitB; varying float vPit;'), '#include <begin_vertex>', '#include <begin_vertex>\\nvPit = smoothstep(0.130, 0.090, min(distance(position, uPitA), distance(position, uPitB)));');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\\nvarying float vPit;'), '#include <normal_fragment_begin>', '#include <normal_fragment_begin>\\nif (!gl_FrontFacing && vPit > 0.0) { vec3 fv = normalize(vViewPosition), fo = -normal; normal = normalize(mix(normal, fo - 2.0 * min(dot(fo, fv), 0.0) * fv, vPit)); }'); };
      mt.needsUpdate = true;
    }
    for (const [P0, a, b] of [[cast.lily, [0.206, 0.393, 0.071], [-0.210, 0.389, 0.066]], [cast.desmond, [0.191, 0.393, 0.075], [-0.226, 0.360, 0.016]]]) {
      whenReady(P0, (P) => { for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) foldLit(mt, a, b); });
      if (P0 && have(P0.key + 'h')) parseOnce(P0.key + 'h').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) for (const mt of [].concat(q.material)) foldLit(mt, a, b); }); }).catch(() => {});      // (its own failure is told where the body is landed)
    }
"""),
]
