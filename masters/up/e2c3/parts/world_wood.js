    /* ------------------------------------------------ THE WOOD AS IT IS
       (2 Jan 2027, Chad's R344, R346, R391, "especially those code generated ones"; masters/up/e2c3/wood/wood.py, from
       photographs of soldiers at a scrape they are digging and of an old fig and rubber wood here.) The floor is one skin
       of broad dead leaves over red laterite, with six scrapes truly dug in it and their clods thrown up on the lip; his
       strangler fig is a strangler fig, a Malayan banyan on its skirt of hanging roots; his fallen log is a fallen trunk;
       his ferns are bird's-nest ferns. Every one stands where he put it, every trunk of Chad's own stand stays, and what
       stood for them is laid aside, never taken out: it is drawn if the files never land. No root hangs where he walks,
       nor across anything his torch is to find. */
    let woodReady = !(ctx.props && ctx.props.has && ['ph_wood', 'ph_fig', 'ph_woodkit'].every(k => ctx.props.has(k))), woodKit = null;
    if (!woodReady) Promise.all(['ph_wood', 'ph_fig', 'ph_woodkit'].map(k => loadGltf(k))).then(([W9, F9, K9]) => {
      if (!alive) return;
      ctx.props.mine(() => {
        const find = (g, n) => { let m = null; g.scene.traverse(o => { if (!m && o.isMesh && o.name.startsWith(n)) m = o; }); return m; };
        /* the floor: leaves and bare earth, two photographs of each (its colour, its relief), which lies where being kept at every point of the skin: red how much earth, green how much of the sky is seen from there, blue an unevenness that breaks the pattern */
        const fl = find(W9, 'floor'), ea = find(W9, 'earth'), m = fl.material; ea.removeFromParent(); ea.geometry.dispose();
        for (const t of [m.map, m.normalMap, m.roughnessMap, ea.material.map, ea.material.normalMap]) if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
        m.name = 'woodFloor'; m.userData.keepPaint = 1; m.vertexColors = true; m.metalness = 0; m.normalScale.set(1.3, 1.3);
        const own = { eMap9: { value: ea.material.map }, eNor9: { value: ea.material.normalMap } };
        m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, own); sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform sampler2D eMap9; uniform sampler2D eNor9; float earth9 = 0.0; float turn9 = 0.0; const mat2 TURN9 = mat2( 0.809, -0.588, 0.588, 0.809 );')
          .replace('#include <map_fragment>', `
            vec2 q9 = TURN9 * vMapUv * 0.83 + 0.37; turn9 = smoothstep( 0.38, 0.62, vColor.b ); vec4 leaf9 = mix( texture2D( map, vMapUv ), texture2D( map, q9 ), turn9 ), soil9 = texture2D( eMap9, vMapUv * 1.35 );
            float hi9 = dot( leaf9.rgb, vec3( 0.34, 0.5, 0.16 ) ); earth9 = smoothstep( 0.30, 0.62, vColor.r + ( 0.13 - hi9 ) * 1.1 ); soil9.rgb = mix( vec3( dot( soil9.rgb, vec3( 0.34, 0.5, 0.16 ) ) ), soil9.rgb, 0.62 ); diffuseColor *= vec4( mix( leaf9.rgb * vec3( 0.46, 0.42, 0.40 ), soil9.rgb * vec3( 0.40, 0.34, 0.30 ), earth9 ), 1.0 );`)
          .replace('#include <color_fragment>', 'diffuseColor.rgb *= 0.45 + 0.55 * vColor.g;')
          .replace('#include <normal_fragment_maps>', `
            vec3 n9 = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0, n8 = texture2D( normalMap, TURN9 * vNormalMapUv * 0.83 + 0.37 ).xyz * 2.0 - 1.0; n8.xy = n8.xy * TURN9; n9 = mix( mix( n9, n8, turn9 ), texture2D( eNor9, vNormalMapUv * 1.35 ).xyz * 2.0 - 1.0, earth9 ); n9.xy *= normalScale; normal = normalize( tbn * n9 );`)
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = max( roughnessFactor, 0.86 );      /* (dead leaves give nothing back at a low look: the far floor was a grey sheet) */')
          .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vColor.g; reflectedLight.indirectSpecular *= vColor.g * 0.5;'); };
        m.customProgramCacheKey = () => 'woodFloor3'; m.needsUpdate = true;
        const up = new THREE.Group(); up.name = 'wood'; for (const o of [...W9.scene.children]) up.add(o); for (const o of [...F9.scene.children]) up.add(o);
        up.traverse(o => { if (!o.isMesh) return; o.receiveShadow = true; const q = o.material; o.castShadow = o !== fl && !/Leaves|Branches|Cap/.test(q.name); if (q === m) return; q.metalness = 0; q.envMapIntensity = 1; for (const t of [q.map, q.normalMap]) if (t) t.anisotropy = 4;
          if (/Leaves|Branches|Cap|Vines/.test(q.name)) { q.side = THREE.DoubleSide; q.alphaTest = 0.45; q.transparent = false; q.depthWrite = true; if (/Leaves/.test(q.name)) q.color.setRGB(0.72, 0.86, 0.70); q.roughness = 0.8; }
          else if (/Bark/.test(q.name)) { q.color.setRGB(0.50, 0.42, 0.35); q.roughness = 0.95; } else { q.color.setRGB(0.8, 0.72, 0.62); q.roughness = 0.95; } });
        world.add(up); ctx.props.aside(woodWas);
        /* how high the skin lies at a place, for whatever is planted on it */
        const P9 = fl.geometry.attributes.position; fl.updateWorldMatrix(true, false); const v9 = new THREE.Vector3(), XZ = new Float32Array(P9.count * 3); for (let i = 0; i < P9.count; i++) { v9.fromBufferAttribute(P9, i).applyMatrix4(fl.matrixWorld); XZ[i * 3] = v9.x; XZ[i * 3 + 1] = v9.z; XZ[i * 3 + 2] = v9.y; }
        const lie = (x, z) => { let d = 1e9, y = 0; for (let i = 0; i < XZ.length; i += 3) { const a = XZ[i] - x, b = XZ[i + 1] - z, e = a * a + b * b; if (e < d) { d = e; y = XZ[i + 2]; } } return y; };
        /* his ferns, where his cards stood, and a few at the fig's foot and along the log; dead branches on the floor */
        const kinds = ['ferna', 'fernb', 'fernc', 'fernd', 'twig0', 'twig1', 'twig2'].map(n => { const o = find(K9, n); o.geometry.computeBoundingBox(); const h = o.geometry.boundingBox.max.y - o.geometry.boundingBox.min.y, leaf = n.startsWith('fern'), q = o.material; q.metalness = 0; q.roughness = leaf ? 0.72 : 0.95; o.updateWorldMatrix(true, false); return [{ geo: o.geometry, mat: q, m: new THREE.Matrix4().makeScale(1 / h, 1 / h, 1 / h).multiply(o.matrixWorld), leaf }]; });
        const at = [], put = (x, z, h, kind, always) => at.push({ x, z, h, kind, y: lie(x, z) - 0.02, always }), clear = (x, z) => SCRAPES.every(m => Math.hypot(x - m.x, z - m.z) > 1.5) && !(Math.abs(x) < 1.5 && z > 8);
        for (let i = 0; i < FERN_N; i++) { const a = hash(i, 31) * Math.PI * 2, r = 5.4 + hash(i, 32) * 11, x = CENTRE.x + Math.cos(a) * r, z = CENTRE.z + Math.sin(a) * r; if (clear(x, z)) put(x, z, 0.40 + hash(i, 33) * 0.46, i % 4); }
        for (let i = 0; i < 11; i++) { const a = hash(i, 61) * Math.PI * 2, r = 1.0 + hash(i, 62) * 1.6, x = FIG.x + Math.cos(a) * r, z = FIG.z + Math.sin(a) * r; if (z < -4.9 || i < 4) put(x, Math.min(z, -5.0), 0.34 + hash(i, 63) * 0.4, i % 4, true); }
        for (let i = 0; i < 7; i++) put(LOG.x + (i - 3) * 0.62, LOG.z - 0.55 - hash(i, 66) * 0.5, 0.30 + hash(i, 67) * 0.34, i % 4, true);
        for (let i = 0; i < 30; i++) { const a = hash(i, 71) * Math.PI * 2, r = 2.2 + hash(i, 72) * 9, x = CENTRE.x + Math.cos(a) * r, z = CENTRE.z + Math.sin(a) * r; if (clear(x, z)) put(x, z, 0.16 + hash(i, 73) * 0.16, 4 + i % 3); }
        woodKit = plantTrees(world, at, { seed: 31, kit: kinds, torchlit: true, tint: new THREE.Color(0.66, 0.74, 0.60) });
      });
      woodReady = true;
    }).catch(e => { console.warn('the wood did not land', e); woodReady = true; });

