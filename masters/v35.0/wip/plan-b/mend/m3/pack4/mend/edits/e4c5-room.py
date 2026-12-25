KEY = 'e4c5'
W = 'b_world.js'; Y = 'c_yfilm.js'; C = 'c_cast.js'
E = [
(W, "    buildGlass();\n    flush(world);\n",
"""    buildGlass();
    flush(world);
    /* DAY COMES IN AT THE WINDOW HE ALREADY HAS (v35.0, R240). The receiving room was one even white, wall, ceiling and floor: in all four endings a man in a box with nothing in it. It is the same room; what a room does with one window's light is laid on it, painted (v9.4: no light added): every wall a little darker with each step
       from the window and into its corners, under the ceiling and at the floor, darker under the shelf, the table and the two cushions; and on the wall across from the window, where the collector sits, what the shophouses' panes throw back of the afternoon: the window's own two panes, leaning, soft at their
       edges, before his face and not behind it. Drawn before everything else that is seen through (renderOrder), so no smoke and no glass is dimmed by it */
    {
      const R = ROOM, K = 0.004, r = rng(35040), W2 = (R.z0 + R.z1) / 2, at = [R.x1, 1.55, 240.0], ex = (d, s) => Math.exp(-Math.max(0, d) / s), g2 = (d, s) => Math.exp(-(d / s) * (d / s)), box2 = (x, a, b, s) => 1 / (1 + Math.exp(-(x - a) / s)) - 1 / (1 + Math.exp(-(x - b) / s));
      /* (`f` gives how dark at a place of the wall, 0 to 1; laid as a picture of a shade's own colour, its last step broken up by chance so that no band is seen on a white wall) */
      const lay = (w, h, col, f, a, b, c, d, add) => { const [cv, x] = canvas(w, h), I = x.createImageData(w, h), D = I.data;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = (j * w + i) * 4, k = f((i + 0.5) / w, 1 - (j + 0.5) / h); D[n] = col[0]; D[n + 1] = col[1]; D[n + 2] = col[2]; D[n + 3] = Math.max(0, Math.min(255, k * 255 + r() - 0.5)); }
        x.putImageData(I, 0, 0); const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, cv, false)), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }); mats.push(m);
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); owned.push(g);
        const q = new THREE.Mesh(g, m); q.renderOrder = add ? -2 : -3; q.name = 'the receiving room\\'s light'; world.add(q); return q; };
      const SH = [46, 42, 48], L = R.z1 - R.z0, X = R.x1 - R.x0, H = R.ceil, up = (y) => 0.17 * ex(H - y, 0.34) + 0.13 * ex(y, 0.26);
      /* the wall across from the window (west), the two beside it (north behind his teacher, south with the door), the window's own */
      lay(256, 144, SH, (u, v) => { const z = R.z0 + u * L, y = v * H; return 0.13 + 0.20 * ex(z - R.z0, 0.5) + 0.20 * ex(R.z1 - z, 0.5) + up(y) + 0.10 * (1 - g2(z - at[2], 1.7)); }, [R.x0 + K, 0, R.z0], [R.x0 + K, 0, R.z1], [R.x0 + K, H, R.z1], [R.x0 + K, H, R.z0]);
      const side = (x, y) => 0.10 + 0.24 * (R.x1 - x) / X + 0.12 * ex(x - R.x0, 0.5) + 0.10 * ex(R.x1 - x, 0.35) + up(y);
      lay(256, 144, SH, (u, v) => { const x = R.x1 - u * X, y = v * H, dx = Math.abs(x - R.cx) - 0.46; return side(x, y) + 0.24 * (dx < 0 ? 1 : ex(dx, 0.07)) * (y < 1.56 ? ex(1.56 - y, 0.16) : 0); }, [R.x1, 0, R.z1 - K], [R.x0, 0, R.z1 - K], [R.x0, H, R.z1 - K], [R.x1, H, R.z1 - K]);
      lay(256, 144, SH, (u, v) => side(R.x0 + u * X, v * H), [R.x0, 0, R.z0 + K], [R.x1, 0, R.z0 + K], [R.x1, H, R.z0 + K], [R.x0, H, R.z0 + K]);
      lay(256, 144, SH, (u, v) => { const z = R.z1 - u * L, y = v * H; return z > 238.94 && z < 241.06 && y > 0.86 && y < 2.18 ? 0 : 0.26 + 0.14 * ex(z - R.z0, 0.5) + 0.14 * ex(R.z1 - z, 0.5) + up(y); }, [R.x1 - K, 0, R.z1], [R.x1 - K, 0, R.z0], [R.x1 - K, H, R.z0], [R.x1 - K, H, R.z1]);
      /* the ceiling and the floor */
      lay(160, 200, SH, (u, v) => { const x = R.x0 + u * X, z = R.z0 + v * L; return 0.07 + 0.17 * (R.x1 - x) / X + 0.12 * (ex(x - R.x0, 0.4) + ex(R.x1 - x, 0.3) + ex(z - R.z0, 0.4) + ex(R.z1 - z, 0.4)); }, [R.x0, H - K, R.z0], [R.x1, H - K, R.z0], [R.x1, H - K, R.z1], [R.x0, H - K, R.z1]);
      const under = (x, z, cx, cz, hx, hz, s) => box2(x, cx - hx, cx + hx, s) * box2(z, cz - hz, cz + hz, s);
      lay(256, 320, SH, (u, v) => { const x = R.x0 + u * X, z = R.z1 - v * L; return Math.min(0.72, 0.05 + 0.12 * (R.x1 - x) / X + 0.13 * (ex(x - R.x0, 0.3) + ex(R.x1 - x, 0.3) + ex(z - R.z0, 0.3) + ex(R.z1 - z, 0.3)) + 0.42 * under(x, z, R.cx - 0.05, R.cz, 0.62, 0.36, 0.05)
        + 0.36 * (under(x, z, R.cx - 0.03, R.cz + 0.78, 0.30, 0.30, 0.05) + under(x, z, R.cx - 1.27, R.cz - 0.05, 0.31, 0.30, 0.05) + under(x, z, R.cx - 0.03, R.cz - 0.80, 0.30, 0.30, 0.05))); }, [R.x0, 0.002, R.z1], [R.x1, 0.002, R.z1], [R.x1, 0.002, R.z0], [R.x0, 0.002, R.z0]);
      /* what the panes across the street throw back: two leaning panes on the wall before him (his face in profile stands at 240.45 on it as the student sees him) */
      lay(256, 160, [255, 232, 196], (u, v) => { const y = 0.55 + v * 1.7, z = 239.9 + u * 2.0 - 0.30 * (y - 1.2), s = 0.022, p = box2(z, 240.42, 240.96, s) + box2(z, 241.03, 241.50, s * 1.3); return 0.34 * p * box2(y, 0.84, 1.86, s * 1.2) * (1 - 0.35 * v); }, [R.x0 + K * 1.6, 0.55, 239.9], [R.x0 + K * 1.6, 0.55, 241.9], [R.x0 + K * 1.6, 2.25, 241.9], [R.x0 + K * 1.6, 2.25, 239.9], true);
    }
"""),
# the shadows of what stands on the cloth
(Y, "      return { list, set(on) { for (const p of list) p.g.visible = on; for (const k of ['w5wuathanu', 'w5rakyom', 'w5hunphayon']) if (things[k]) things[k].visible = on; } };\n    })();\n",
"""      /* (v35.0: twenty-one things stood on a white cloth and threw nothing on it. Each its own small shade, soft, dark where it stands and longer away from the window, following its piece when a film moves it; one draw for all of them, gone with them. The padded case's is its own, always there with it) */
      const KEYS3 = ['w5wuathanu', 'w5rakyom', 'w5hunphayon'], SH = (() => {
        const pic2 = (w, h, f) => { const [c, x] = canvas(w, h), I = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = (j * w + i) * 4; I.data[n] = 34; I.data[n + 1] = 30; I.data[n + 2] = 36; I.data[n + 3] = Math.max(0, Math.min(255, 255 * f((i + 0.5) / w, (j + 0.5) / h))); } x.putImageData(I, 0, 0); return tex(done(THREE, c, false)); };
        const mk = (map) => { const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(m); return m; };
        const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
        /* (the piece stands at two thirds of the picture's width: a dark round where it touches, a tail toward the far side from the window, wider and fainter) */
        const one = mk(pic2(128, 64, (u, v) => { const x = (u - 0.66) * 3.0, y = (v - 0.5) * 1.5, r2 = (x * x + y * y) / 0.05, b = Math.max(0, -x), w = 0.17 + 0.16 * b, e = Math.min(1, Math.min(u, 1 - u, v, 1 - v) * 9); return e * (0.62 * Math.exp(-r2) + 0.34 * Math.exp(-(y * y) / (w * w)) * Math.exp(-b * 1.35) * (x < 0.05 ? 1 : Math.exp(-(x - 0.05) * 14))); }));
        const many = new THREE.InstancedMesh(g, one, 20); many.frustumCulled = false; many.renderOrder = -1; many.name = 'the pieces\\' shade'; many.visible = false; world.add(many);
        const big = new THREE.Mesh(g, mk(pic2(96, 80, (u, v) => { const x = Math.abs(u - 0.5) * 2, y = Math.abs(v - 0.5) * 2, k = (t) => 1 / (1 + Math.exp((t - 0.72) / 0.075)); return 0.60 * k(x) * k(y); }))); big.renderOrder = -1; big.name = 'the case\\'s shade'; world.add(big);
        const _m = new THREE.Matrix4(), all = () => list.map(p => p.g).concat(KEYS3.map(k => things[k]).filter(Boolean));
        return { frame(on) { many.visible = on; if (on) { const A = all(); many.count = Math.min(20, A.length); A.slice(0, 20).forEach((q, i) => { _m.makeScale(0.105, 1, 0.052); _m.setPosition(q.position.x - 0.0168, CLOTHY5(q.position.x) + 0.0012, q.position.z); if (!q.visible) _m.makeScale(0, 0, 0); many.setMatrixAt(i, _m); }); many.instanceMatrix.needsUpdate = true; }
            const pc = things.padcase; if (pc) { big.position.set(pc.position.x - 0.012, CLOTHY5(pc.position.x) + 0.0008, pc.position.z); big.rotation.y = pc.rotation.y; big.scale.set(0.47, 1, 0.39); } } };
      })();
      SH.frame(false);
      return { list, shade: SH, set(on) { for (const p of list) p.g.visible = on; for (const k of ['w5wuathanu', 'w5rakyom', 'w5hunphayon']) if (things[k]) things[k].visible = on; SH.frame(on); } };
    })();
"""),
# the pieces' shade follows what an ending moves (the three pushed across, the seventeen packed, the case)
(Y, "        if (X.things) X.things(t, E, me);\n", "        if (X.things) X.things(t, E, me);\n        PIECES5.shade.frame(!gathered);\n"),
# the collector: the side of him away from the window a little in shade
(C, "      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }\n",
"""      cast.col.home = { x: S0.x, z: S0.z, ry: S0.ry }; }
    /* (v35.0) the window's light falls on him from where the window is: the sky and the sun of the day's look lit him the same on every side, as if there were no room. The side of him that is turned from it takes six tenths of the day's light, eased round him; his file untouched, no light added */
    if (have('p5collector')) parseOnce('p5collector').then(({ scene: sc }) => { if (!alive) return; const got = new Set(); sc.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material)) { if (!m || got.has(m) || !m.isMeshStandardMaterial) continue; got.add(m); const was = m.onBeforeCompile;
      m.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec3 vColW;').replace('#include <project_vertex>', '#include <project_vertex>\\nvColW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nvarying vec3 vColW;').replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\\n{ vec3 cw = normalize(vec3(' + ROOM.x1.toFixed(2) + ', 1.70, 240.0) - vColW), cn = inverseTransformDirection(normal, viewMatrix);\\n  float cs = mix(0.60, 1.06, smoothstep(-0.55, 0.80, dot(cn, cw))); reflectedLight.directDiffuse *= cs; reflectedLight.indirectDiffuse *= cs; }'); };
      m.customProgramCacheKey = () => 'colLit'; m.needsUpdate = true; } }); }).catch(() => {});
"""),
]
