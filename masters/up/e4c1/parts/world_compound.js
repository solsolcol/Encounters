    /* ============================================== WORLD C · THE COMPOUND (CP5, §4.1)
       One small dense place in the central plains' rice country, about 34 × 23 m on a low mound above the flooded
       paddies: the red-earth yard inside a concrete-post fence, the old teak house on stilts (left), the open waiting
       sala (centre), the master's newer concrete receiving room (right), the takhian tree with its dresses behind,
       cars under a rain tree, the compound's own spirit house by the gate; outside, the lane to the road on its dyke,
       sugar palms on the bunds to the horizon, concrete poles and sagging wires, a roadside shelter. Everything is
       built here in code (CSP-safe): the vegetation through the engine's own stand machinery with this chapter's kits
       (S46), the paddies as water that mirrors the generated storm sky. */
    const CMP = {
      FENCE: { x0: -16, x1: 14, z0: -13, z1: 8 },
      HOUSE: { x0: -13.4, x1: -8.6, z0: -10.9, z1: -4.3, floor: 2.5, eave: 5.1, ridge: 7.5, verX: -6.6 },
      SALA: { x0: -3, x1: 3, z0: -4, z1: 0, floor: 0.32 },
      ROOMX: { x0: 5.6, x1: 11.4, z0: -11.4, z1: -6.4, base: 0.5, top: 3.4 },
      TAKHIAN: { x: 2.4, z: -10.4 }, RAINTREE: { x: 10.6, z: -0.7 }, MANGO: { x: -9.2, z: 2.6 },   // (v24.19: the rain tree stood at z 2.2, inside the middle car)
      SPIRIT: { x: -5.4, z: 5.4 }, SHELTER: { x: 6.0, z: 15.4 }, PICKUP: { x: 2.0, z: 13.15 },
      BOARD: { x: 2.75, z: 0.75 }, WATER_Y: -0.32
    };
    const yard = { board: null, boardN: 14, water: null, waterMats: [], tvMat: null, standFan: null, stands: [], dresses: [], kitGeos: [], kitMats: [] };
    function buildCompound() {
      const C = worldC, LOWQ = LOW, stay = new Set(), hisOwn = (o) => { stay.add(o); return o; };      /* (1 Jan 2027: what stays as he gave it when the yard is laid in modelled whole, at the end of this function) */
      const m4 = new THREE.Matrix4();
      const mesh = (g, m, x, y, z, p = C) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = C) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const cyl = (rt, rb, h, m, x, y, z, seg = 12, p = C) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
      const lathe = (pts, m, x, y, z, seg = 18, p = C) => mesh(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg), m, x, y, z, p);
      const flat = (w, h, m, p = C) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.add(o); return o; };
      /* a sloped quad between four corners (roofs, banks): two triangles, UVs in metres along its two edges */
      const quad = (a, b, c, d, m, p = C, uvs = 1) => {
        const g = new THREE.BufferGeometry();
        const P = new Float32Array([...a, ...b, ...c, ...d]);
        const lu = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / uvs, lv = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / uvs;
        g.setAttribute('position', new THREE.BufferAttribute(P, 3));
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, lu, 0, lu, lv, 0, lv]), 2));
        g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
        const o = new THREE.Mesh(g, m); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o;
      };

      /* ---- the sheets */
      const tEarth = tex(makeRedEarth(THREE, cnv)); tEarth.repeat.set(7, 5);
      const tLane = tex(makeRedEarth(THREE, cnv)); tLane.repeat.set(1.4, 2.4);
      const tGrass = tex(makeGrassT(THREE, cnv, 4641)); tGrass.repeat.set(30, 1.5);
      const tBank = tex(makeGrassT(THREE, cnv, 4643)); tBank.repeat.set(10, 1);
      const tAsph = tex(makeAsphalt(THREE, cnv)); tAsph.repeat.set(60, 1.2);
      const tTiles = tex(makeRoofTiles(THREE, cnv));
      const tZinc = tex(makeZinc(THREE, cnv, 4645)), tZincRed = tex(makeZinc(THREE, cnv, 4647, [150, 52, 40]));
      const tConc = tex(makeConcreteT(THREE, cnv, 4649)), tConcW = tex(makeConcreteT(THREE, cnv, 4651, '#d8dcd0'));
      const tBoards = tex(makeHouseBoards(THREE, cnv));
      const tGlowY = tex(makeGlow(THREE, cnv));
      const mEarthY = M({ map: tEarth, roughness: 0.95 });
      const mLane = M({ map: tLane, roughness: 0.95, side: THREE.DoubleSide });
      const mBank = M({ map: tBank, roughness: 1, side: THREE.DoubleSide });
      const mGrassD = M({ map: tGrass, roughness: 1, side: THREE.DoubleSide });
      const mAsph = M({ map: tAsph, roughness: 0.9 });
      const mLine = M({ color: 0xe8e6dc, roughness: 0.7 });
      const mYel = M({ color: 0xd8a830, roughness: 0.7 });
      const mTiles = M({ map: tTiles, roughness: 0.85, side: THREE.DoubleSide });
      const mZinc = M({ map: tZinc, roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide });
      const mZincR = M({ map: tZincRed, roughness: 0.6, metalness: 0.25, side: THREE.DoubleSide });
      const mConc = M({ map: tConc, roughness: 0.92 });
      const mConcW = M({ map: tConcW, roughness: 0.9 });
      const mBoards = M({ map: tBoards, roughness: 0.85 });
      const mTeakY = M({ color: 0x5a3a24, roughness: 0.75 });
      const mTeakO = M({ color: 0x6e5440, roughness: 0.85, side: THREE.DoubleSide });   // weathered, grey-brown
      const mWhite = M({ color: 0xece8de, roughness: 0.7 });
      const mGreenP = M({ color: 0x2e5a44, roughness: 0.55 });
      const mDark = M({ color: 0x141210, roughness: 0.9 });
      const mSteel = M({ color: 0x8a9096, roughness: 0.35, metalness: 0.8 });
      const mRust = M({ color: 0x6a4630, roughness: 0.8, metalness: 0.3 });
      const mGlassD = M({ color: 0x1a2028, roughness: 0.08, metalness: 0.4 });
      const mWire = M({ color: 0x1a1a1a, roughness: 0.6 });

      /* ---- THE PADDIES: water to the horizon, mirroring the storm sky (the same panorama, reflected), the rice in rows
         on it, a fresnel to the grey of the water when you look down into it */
      const tRice = tex(makeRiceRows(THREE, cnv));
      const RICE = yard.rice = [[-126, 26.7, 101, 38.2], [-126, -16.6, -25.6, 15.3], [23.6, -16.6, 101, 15.3]];      // (v35.0: x0, z0, x1, z1: where rice stands in rows, buildVegetation: its picture on the water is left out there, near by)
      const waterMat = (pud) => new THREE.ShaderMaterial({
        uniforms: { uSky: { value: null }, uHas: { value: 0 }, uTheta: { value: DOME_THETA }, uTint: { value: new THREE.Color(pud ? 0x2a1812 : 0x3a4246) },
                    uSkyK: { value: new THREE.Color(1, 1, 1) }, uTime: { value: 0 }, uRice: { value: tRice }, uRiceK: { value: 0.85 }, uFlash: { value: 0 },
                    uRiceOn: { value: 1 }, uRows: { value: RICE.map(f => new THREE.Vector4(...f)) }, uRowsOn: { value: 0 },
                    fogColor: { value: new THREE.Color() }, fogDensity: { value: 0 }, fogNear: { value: 1 }, fogFar: { value: 2 } },
        defines: pud ? { PUD: '' } : {},
        vertexShader: 'varying vec3 vW; varying vec2 vUv;\n#include <fog_pars_vertex>\nvoid main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
        fragmentShader: [
          'uniform sampler2D uSky; uniform float uHas; uniform float uTheta; uniform vec3 uTint; uniform vec3 uSkyK; uniform float uTime;',
          'uniform sampler2D uRice; uniform float uRiceK; uniform float uFlash; uniform float uRiceOn; uniform vec4 uRows[3]; uniform float uRowsOn; varying vec3 vW; varying vec2 vUv;',
          '#include <fog_pars_fragment>',
          'void main() {',
          '  vec3 v = normalize(vW - cameraPosition);',
          '  vec2 q = vW.xz;',
          '  float n1 = sin(q.x * 2.3 + uTime * 1.1) * sin(q.y * 1.9 - uTime * 0.9) + 0.5 * sin(q.x * 5.1 - q.y * 4.3 + uTime * 2.0);',
          '  vec3 n = normalize(vec3(n1 * 0.012, 1.0, n1 * 0.01));',
          '  vec3 r = reflect(v, n); r.y = abs(r.y);',
          '  float u = atan(r.z, -r.x) / 6.2831853; u = fract(u);',
          '  float th = acos(clamp(r.y, -1.0, 1.0));',
          '  vec3 sky = uHas > 0.5 ? texture2D(uSky, vec2(u, clamp(th / uTheta, 0.0, 0.999))).rgb : uTint * 1.6;',
          '  float f = 0.18 + 0.82 * pow(1.0 - clamp(-v.y, 0.0, 1.0), 5.0);',
          '  vec3 col = mix(uTint, sky * uSkyK, f);',
          '#ifndef PUD',
          '  vec4 rice = texture2D(uRice, vW.xz / 3.2);',
          '  float far = smoothstep(18.0, 90.0, length(vW.xz - cameraPosition.xz));',
          '  if (uRowsOn > 0.5) for (int i = 0; i < 3; i++) { vec4 f9 = uRows[i]; if (vW.x > f9.x && vW.x < f9.z && vW.z > f9.y && vW.z < f9.w) rice.a *= 0.12 + 0.88 * far; }',
          '  col = mix(col, rice.rgb * uRiceK, rice.a * uRiceOn * mix(0.75, 0.55, far));',
          '#endif',
          '  col *= 1.0 + uFlash * 1.6;',
          '#ifdef PUD',
          '  float rr = length(vUv - 0.5) * 2.0;',            // a rut's water has no edge: it thins into the mud
          '  gl_FragColor = vec4(col, 0.92 * (1.0 - smoothstep(0.5, 1.0, rr)));',
          '#else',
          '  gl_FragColor = vec4(col, 1.0);',
          '#endif',
          '#include <fog_fragment>',
          '#include <colorspace_fragment>',
          '}'].join('\n'),
        fog: true, toneMapped: false, transparent: !!pud, depthWrite: !pud
      });
      const water = waterMat(false), puddle = waterMat(true);
      mats.push(water, puddle); yard.waterMats.push(water, puddle);
      { const wg = new THREE.CircleGeometry(136, 64); wg.rotateX(-Math.PI / 2);
        const w = new THREE.Mesh(wg, water); w.position.set(0, CMP.WATER_Y, 6); w.receiveShadow = false; w.userData.dyn = true; C.add(w); yard.water = w; }
      /* the horizon's tree lines: a band just inside the water's edge, riding with nothing (the paddies are where they are) */
      { const tl = tex(makeTreeLine(THREE, cnv)); tl.repeat.set(7, 1);
        const g = new THREE.CylinderGeometry(132, 132, 7, 96, 1, true);
        const band = new THREE.Mesh(g, B({ map: tl, transparent: true, alphaTest: 0.35, side: THREE.BackSide, fog: false, toneMapped: false, color: 0x9aa4a8, depthWrite: false }));
        band.position.set(0, CMP.WATER_Y + 3.2, 6); band.renderOrder = -850; band.userData.dyn = true; C.add(band); yard.treeline = band; }

      /* ---- the mound the compound stands on, its banks into the water, the lane, the road on its dyke */
      const F = CMP.FENCE, M0 = { x0: F.x0 - 2.2, x1: F.x1 + 2.2, z0: F.z0 - 2.2, z1: F.z1 + 1.4 };
      { const g = flat(M0.x1 - M0.x0, M0.z1 - M0.z0, mEarthY); g.rotation.x = -Math.PI / 2; g.position.set((M0.x0 + M0.x1) / 2, 0, (M0.z0 + M0.z1) / 2); g.receiveShadow = true; }
      const W = CMP.WATER_Y - 0.08, BK = 2.4;
      quad([M0.x0, 0, M0.z0], [M0.x1, 0, M0.z0], [M0.x1 + BK, W, M0.z0 - BK], [M0.x0 - BK, W, M0.z0 - BK], mBank);
      quad([M0.x0 - BK, W, M0.z1 + BK], [M0.x0, 0, M0.z1], [M0.x0, 0, M0.z0], [M0.x0 - BK, W, M0.z0 - BK], mBank);
      quad([M0.x1, 0, M0.z0], [M0.x1, 0, M0.z1], [M0.x1 + BK, W, M0.z1 + BK], [M0.x1 + BK, W, M0.z0 - BK], mBank);
      quad([M0.x0, 0, M0.z1], [M0.x0 - BK, W, M0.z1 + BK], [-3.6 - BK, W, M0.z1 + BK], [-3.6, 0, M0.z1], mBank);
      quad([3.6, 0, M0.z1], [3.6 + BK, W, M0.z1 + BK], [M0.x1 + BK, W, M0.z1 + BK], [M0.x1, 0, M0.z1], mBank);
      /* the lane: flat to 13.5, then up onto the road's dyke */
      const ROADY = 0.8, RZ0 = 17.6, RZ1 = 24.4;
      { const L = flat(7.2, 13.5 - M0.z1, mLane); L.rotation.x = -Math.PI / 2; L.position.set(0, 0.003, (M0.z1 + 13.5) / 2); L.receiveShadow = true; }
      quad([-3.6, 0, 13.5], [3.6, 0, 13.5], [3.6, ROADY, RZ0], [-3.6, ROADY, RZ0], mLane);
      quad([-3.6, 0, M0.z1], [-3.6, 0, 13.5], [-3.6 - 1.6, W, 13.5], [-3.6 - BK, W, M0.z1 + BK], mBank);
      quad([3.6, 0, 13.5], [3.6, 0, M0.z1], [3.6 + BK, W, M0.z1 + BK], [3.6 + 1.6, W, 13.5], mBank);
      quad([-3.6, ROADY, RZ0], [-3.6, 0, 13.5], [-5.2, W, 13.5], [-5.2, W, RZ0 - 1.6], mBank);
      quad([3.6, 0, 13.5], [3.6, ROADY, RZ0], [5.2, W, RZ0 - 1.6], [5.2, W, 13.5], mBank);
      /* the road on its dyke, x −150…150 */
      const RL = 300;
      { const top = flat(RL, RZ1 - RZ0, mAsph); top.rotation.x = -Math.PI / 2; top.position.set(0, ROADY, (RZ0 + RZ1) / 2); top.receiveShadow = true;
        tAsph.repeat.set(RL / 5, (RZ1 - RZ0) / 5); }
      quad([-RL / 2, ROADY, RZ0], [-RL / 2, W, RZ0 - 1.9], [RL / 2, W, RZ0 - 1.9], [RL / 2, ROADY, RZ0], mGrassD);
      quad([RL / 2, ROADY, RZ1], [RL / 2, W, RZ1 + 1.9], [-RL / 2, W, RZ1 + 1.9], [-RL / 2, ROADY, RZ1], mGrassD);
      for (const zz of [RZ0 + 0.35, RZ1 - 0.35]) { const l = flat(RL, 0.12, mLine); l.rotation.x = -Math.PI / 2; l.position.set(0, ROADY + 0.004, zz); }
      for (let x = -RL / 2; x < RL / 2; x += 6) { const l = flat(3.0, 0.1, mYel); l.rotation.x = -Math.PI / 2; l.position.set(x + 1.5, ROADY + 0.004, (RZ0 + RZ1) / 2); }
      /* the bunds between the paddies: a grid of low grassy dykes, the compound and the road left clear */
      { const r = rng(4661), bund = (x0, z0, x1, z1) => { (yard.bunds = yard.bunds || []).push([x0, z0, x1, z1]); const L = Math.hypot(x1 - x0, z1 - z0), b = hisOwn(bx(L, 0.36, 0.7, mGrassD, (x0 + x1) / 2, CMP.WATER_Y + 0.1, (z0 + z1) / 2)); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); b.castShadow = false; };
        for (const zz of [-32, -55, -80, 40, 62, 86]) bund(-120, zz + (r() - 0.5) * 3, 120, zz + (r() - 0.5) * 3);
        for (const zz of [-18.5]) bund(-60, zz, 60, zz);
        for (const xx of [-24, -48, -74, -100, 22, 46, 70, 96]) { bund(xx, -110, xx + (r() - 0.5) * 4, -17); bund(xx + (r() - 0.5) * 3, 27, xx + (r() - 0.5) * 3, 110); }
        tGrass.repeat.set(1, 1); }

      /* ---- THE OLD HOUSE ON STILTS (left): sixteen posts, the floor at 2.5 m, silvered teak walls, a steep tiled gable,
         the open veranda (chan) toward the yard and its stair; underneath, where the family lives in the day */
      const H = CMP.HOUSE;
      { const xs = [-13.25, -11.65, -10.05, -8.75], zs = [-10.75, -8.55, -6.45, -4.45];
        for (const x of xs) for (const z of zs) { const p = bx(0.22, H.floor, 0.22, mTeakO, x, H.floor / 2, z); solids.push(p); }
        for (const x of [-7.6, -6.7]) for (const z of [-6.45, -4.45]) { const p = bx(0.2, H.floor, 0.2, mTeakO, x, H.floor / 2, z); solids.push(p); }
        /* the floor and its joists */
        bx(H.x1 - H.x0 + 0.4, 0.14, H.z1 - H.z0 + 0.4, mTeakY, (H.x0 + H.x1) / 2, H.floor + 0.07, (H.z0 + H.z1) / 2);
        for (const z of zs) bx(H.verX - H.x0 + 0.5, 0.2, 0.16, mTeakO, (H.x0 + H.verX) / 2 + 0.1, H.floor - 0.1, z);
        for (let x = H.x0; x <= H.x1; x += 0.6) bx(0.08, 0.12, H.z1 - H.z0, mTeakO, x, H.floor - 0.26, (H.z0 + H.z1) / 2);
        /* the veranda's deck, its rail, the stair down to the yard */
        bx(H.verX - H.x1, 0.12, 2.6, mTeakY, (H.x1 + H.verX) / 2, H.floor + 0.06, -5.45);
        for (let x = H.x1 + 0.2; x <= H.verX; x += 0.42) bx(0.05, 0.8, 0.05, mTeakO, x, H.floor + 0.5, -4.18);
        bx(H.verX - H.x1, 0.06, 0.08, mTeakO, (H.x1 + H.verX) / 2, H.floor + 0.92, -4.18);
        for (let z = -6.65; z <= -4.2; z += 0.42) bx(0.05, 0.8, 0.05, mTeakO, H.verX - 0.03, H.floor + 0.5, z);
        const SN = 9, SR = H.floor / SN;
        for (let k = 0; k < SN; k++) bx(0.32, 0.04, 1.0, mTeakY, H.verX + 0.25 + k * 0.28, H.floor - (k + 1) * SR + 0.02, -6.0);
        for (const zz of [-6.52, -5.48]) { const st = bx(Math.hypot(2.6, H.floor), 0.16, 0.06, mTeakO, H.verX + 1.3, H.floor / 2, zz); st.rotation.z = -Math.atan2(H.floor, 2.6); }
        solids.push(hidBox(2.8, 1.4, 1.2, H.verX + 1.3, 0.7, -6.0, C));
        /* the walls: boards standing on end, two windows with their shutters open, a door onto the veranda */
        const wy = H.floor + 0.14, wh = H.eave - wy, wxs = H.x1 - H.x0, wzs = H.z1 - H.z0;
        const wall = (len, x, z, ry, holes, notch) => {
          const s = new THREE.Shape(); s.moveTo(-len / 2, 0);
          if (notch) { s.lineTo(notch[0], 0); s.lineTo(notch[0], notch[1]); s.lineTo(notch[2], notch[1]); s.lineTo(notch[2], 0); }
          s.lineTo(len / 2, 0); s.lineTo(len / 2, wh); s.lineTo(-len / 2, wh); s.lineTo(-len / 2, 0);
          for (const h of holes) { const p = new THREE.Path(); p.moveTo(h[0], h[1]); p.lineTo(h[2], h[1]); p.lineTo(h[2], h[3]); p.lineTo(h[0], h[3]); p.lineTo(h[0], h[1]); s.holes.push(p); }
          const g = new THREE.ShapeGeometry(s); tBoards.repeat.set(1, 1);
          const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.2, uv.getY(i) / 2.4);
          const m = mesh(g, mBoards, x, wy, z); m.rotation.y = ry; m.material = mBoards; return m;
        };
        wall(wzs, H.x0, (H.z0 + H.z1) / 2, -Math.PI / 2, [[-1.6, 0.9, -0.6, 2.0], [0.8, 0.9, 1.8, 2.0]]);
        wall(wzs, H.x1, (H.z0 + H.z1) / 2, Math.PI / 2, [[0.8, 0.9, 1.8, 2.0]], [-2.6, 2.0, -1.7]);   // the door onto the veranda, a window
        wall(wxs, (H.x0 + H.x1) / 2, H.z1, 0, [[-1.6, 0.9, -0.6, 2.0], [0.6, 0.9, 1.6, 2.0]]);
        wall(wxs, (H.x0 + H.x1) / 2, H.z0, Math.PI, []);
        /* behind each hole, the house's dark inside; the open shutters folded back on the boards */
        const inside = (x, y, z, w, h, ry) => { const o = flat(w, h, mDark); o.position.set(x, y, z); o.rotation.y = ry; };
        const zcH = (H.z0 + H.z1) / 2;
        inside(-12.1, wy + 1.45, H.z1 - 0.12, 1.0, 1.1, 0); inside(-9.9, wy + 1.45, H.z1 - 0.12, 1.0, 1.1, 0);
        inside(H.x1 - 0.12, wy + 1.0, zcH + 2.15, 0.9, 2.0, Math.PI / 2); inside(H.x1 - 0.12, wy + 1.45, zcH - 1.3, 1.0, 1.1, Math.PI / 2);
        for (const [x, side] of [[-12.6, -1], [-11.6, 1], [-10.4, -1], [-9.4, 1]]) { const sh = bx(0.5, 1.1, 0.04, mTeakY, x + side * 0.27, wy + 1.45, H.z1 + 0.03); sh.rotation.y = side * 0.2; }
        { const dl = bx(0.9, 2.0, 0.05, mTeakY, H.x1 + 0.47, wy + 1.0, zcH + 2.6 + 0.04); dl.rotation.y = 0.12; }   // the door, open onto the veranda
        /* the roof: a steep gable of old tiles, ridge along z, the gable ends boarded, dark bargeboards */
        const ox = 0.7, oz = 0.5, xc = (H.x0 + H.x1) / 2;
        tTiles.repeat.set(1, 1);
        const rf = (x0r, x1r) => quad([x0r, H.eave - 0.25, H.z1 + oz], [xc, H.ridge, H.z1 + oz], [xc, H.ridge, H.z0 - oz], [x0r, H.eave - 0.25, H.z0 - oz], mTiles, C, 1.6);
        rf(H.x0 - ox, xc); quad([xc, H.ridge, H.z1 + oz], [H.x1 + ox, H.eave - 0.25, H.z1 + oz], [H.x1 + ox, H.eave - 0.25, H.z0 - oz], [xc, H.ridge, H.z0 - oz], mTiles, C, 1.6);
        for (const zg of [H.z1, H.z0]) {
          const tri = new THREE.Shape(); tri.moveTo(H.x0, 0); tri.lineTo(H.x1, 0); tri.lineTo(xc, H.ridge - H.eave); tri.lineTo(H.x0, 0);
          const g = new THREE.ShapeGeometry(tri); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.2, uv.getY(i) / 2.4);
          const m = mesh(g, mBoards, zg === H.z0 ? 2 * xc : 0, H.eave, zg);
          if (zg === H.z0) m.rotation.y = Math.PI;                                     // (the back gable faces back: its x is mirrored about the ridge)
        }
        for (const zg of [H.z1 + oz + 0.02, H.z0 - oz - 0.02]) for (const s2 of [-1, 1]) {
          const L = Math.hypot(xc - (s2 < 0 ? H.x0 - ox : H.x1 + ox), H.ridge - (H.eave - 0.25));
          const b = bx(L + 0.2, 0.22, 0.05, mTeakY, (xc + (s2 < 0 ? H.x0 - ox : H.x1 + ox)) / 2, (H.ridge + H.eave - 0.25) / 2, zg);
          b.rotation.z = -s2 * Math.atan2(H.ridge - H.eave + 0.25, xc - (H.x0 - ox));
        }
        bx(0.2, 0.16, H.z1 - H.z0 + 2 * oz + 0.1, mRust, xc, H.ridge + 0.06, (H.z0 + H.z1) / 2);
        /* under the house: a bamboo bench, a hammock, water jars, a motorbike, an old fridge, the TV (heard), sacks of
           rice, chillies drying on a mat; the laundry on a line along the back, over no path */
        const mBamboo = M({ color: 0xb89a5a, roughness: 0.7 });
        bx(1.9, 0.06, 0.95, mBamboo, -11.0, 0.46, -7.6); for (const [lx, lz] of [[-11.9, -7.2], [-10.1, -7.2], [-11.9, -8.0], [-10.1, -8.0]]) bx(0.07, 0.44, 0.07, mBamboo, lx, 0.22, lz);
        for (let k = 0; k < 12; k++) bx(1.9, 0.012, 0.012, M({ color: 0x8a7240, roughness: 0.8 }), -11.0, 0.495, -7.98 + k * 0.07);
        solids.push(hidBox(1.9, 0.6, 0.95, -11.0, 0.3, -7.6, C));
        { const hg = new THREE.PlaneGeometry(0.8, 1.9, 4, 16); hg.rotateX(-Math.PI / 2); const P = hg.attributes.position;
          for (let i = 0; i < P.count; i++) { const zz = P.getZ(i) / 0.95, xx = P.getX(i) / 0.4; P.setY(i, -0.48 * (1 - zz * zz) + 0.1 * xx * xx); }
          hg.computeVertexNormals();
          const hm = new THREE.Mesh(hg, M({ map: tex(makeDressCloth(THREE, cnv, 4671, '#2a5a8a', 'rgba(230,200,80,0.8)')), roughness: 0.9, side: THREE.DoubleSide }));
          hm.position.set(-10.05, 1.55, -9.65); C.add(hisOwn(hm));
          for (const zz of [-8.7, -10.6]) { const rp = hisOwn(cyl(0.008, 0.008, 0.2, M({ color: 0xd8c8a0, roughness: 0.8 }), -10.05, 1.6, zz, 4)); rp.rotation.x = Math.PI / 2; } }
        /* THE TAKHIAN'S DRESSES (v24.5, L5-8: the hotspot says "The dresses on the tree" and both lines speak of them — the
           tree stood bare; yard.dresses was declared and never filled). The folk custom for the female spirit believed to
           live in a takhian (plan §4.1), shown respectfully and never explained: three coloured cloths wound round the trunk,
           women's dresses hung on it on the yard's side, a small offering shelf at its foot — no figure. The tree stands at
           the height plantTrees deals it from its stand's seed (27) and spot (0): 19 m × (0.88 + 0.30·rnd), turned 0.4 */
        { const TX = CMP.TAKHIAN.x, TZ = CMP.TAKHIAN.z, TRY = 0.4;
          const dealt = (i, salt) => { const v = Math.sin((i + 1) * 12.9898 + 27 * 78.233 + salt * 43.758) * 43758.5453; return v - Math.floor(v); };
          const TH = 19 * (0.88 + dealt(0, 1) * 0.30);
          /* (v24.19) THE TRUNK IS WHICHEVER LANDED — the generated takhian (assets/e4takhian.glb: a buttressed bole whose
             roots spread ~1.6 m at the ground and round into a 0.8 m trunk by 1.8 m) or, if that file never lands, the
             code-built broadleaf the stand falls back to. The cloths, the dresses and their nails are fitted to IT: once the
             stand's kit lands (yard.dressTakhian, called from buildVegetation), its trunk is sliced where it stands — the
             same dealing plantTrees gives spot 0 of seed 27: TH tall, turned TRY, its small lean — every 10 cm from 1.3 m
             to 3.0 m, into a perimeter's centre and the bark's radius in 24 directions, and every ring and hem follows the
             bark in its own direction. The cloths moved up from 0.95 m to 1.42 m: below that the trunk is buttress fins, and
             a cloth is wound round the bole above them; the dresses moved up with them. */
          const TM = new THREE.Matrix4().compose(new THREE.Vector3(TX, 0, TZ),
            new THREE.Quaternion().setFromEuler(new THREE.Euler((dealt(0, 4) - 0.5) * 0.06, TRY, (dealt(0, 5) - 0.5) * 0.06)), new THREE.Vector3(TH, TH, TH));
          const NA = 24, Y0 = 1.3, DY = 0.1, NY = 17, DA = 2 * Math.PI / NA;
          const sliceTrunk = (parts) => {
            const tri = [], W = new THREE.Matrix4(), v = new THREE.Vector3(), prof = [];
            for (const pt of parts) {
              W.multiplyMatrices(TM, pt.m);
              const pos = pt.geo.attributes.position, ix = pt.geo.index, P = new Float32Array(pos.count * 3);
              for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(W); P[3 * i] = v.x; P[3 * i + 1] = v.y; P[3 * i + 2] = v.z; }
              const n = ix ? ix.count : pos.count;
              for (let t = 0; t < n; t += 3) {
                const a = 3 * (ix ? ix.getX(t) : t), b = 3 * (ix ? ix.getX(t + 1) : t + 1), c = 3 * (ix ? ix.getX(t + 2) : t + 2);
                if (Math.max(P[a + 1], P[b + 1], P[c + 1]) < Y0 - 0.05 || Math.min(P[a + 1], P[b + 1], P[c + 1]) > Y0 + DY * NY + 0.05) continue;
                tri.push(P[a], P[a + 1], P[a + 2], P[b], P[b + 1], P[b + 2], P[c], P[c + 1], P[c + 2]);
              }
            }
            for (let j = 0; j <= NY; j++) {
              const y = Y0 + j * DY, seg = [];
              for (let t = 0; t < tri.length; t += 9) {
                const q = [];
                for (let e = 0; e < 3; e++) { const A = t + 3 * e, B = t + 3 * ((e + 1) % 3), da = tri[A + 1] - y, db = tri[B + 1] - y;
                  if ((da < 0) !== (db < 0)) { const u = da / (da - db); q.push(tri[A] + u * (tri[B] - tri[A]), tri[A + 2] + u * (tri[B + 2] - tri[A + 2])); } }
                if (q.length === 4) seg.push(q);
              }
              let sx = 0, sz = 0, sw = 0;
              for (const q of seg) { const L = Math.hypot(q[2] - q[0], q[3] - q[1]); sx += (q[0] + q[2]) / 2 * L; sz += (q[1] + q[3]) / 2 * L; sw += L; }
              const cx = sw ? sx / sw : TX, cz = sw ? sz / sw : TZ, r = new Array(NA).fill(0);
              for (const q of seg) for (let e = 0; e < 4; e += 2) {
                const d = Math.hypot(q[e] - cx, q[e + 1] - cz); if (d > 2.5) continue;
                const k = Math.floor((Math.atan2(q[e] - cx, q[e + 1] - cz) / (2 * Math.PI) + 1) * NA) % NA; r[k] = Math.max(r[k], d);
              }
              /* a direction no cut reached takes the nearest that did, either side */
              const got = r.filter(x => x > 0);
              for (let k = 0; k < NA; k++) if (!(r[k] > 0)) { let a = 0, b = 0; for (let s = 1; s < NA && !(a && b); s++) { if (!a && r[(k + s) % NA] > 0) a = r[(k + s) % NA]; if (!b && r[(k - s + NA) % NA] > 0) b = r[(k - s + NA) % NA]; }
                r[k] = got.length ? ((a || b) + (b || a)) / 2 : 0.4; }
              prof.push({ cx, cz, r });
            }
            return prof;
          };
          /* the bark at a height and a direction (th: from +z toward +x), and the bole's centre at that height */
          const barkAt = (prof, y, th) => {
            const f = Math.min(NY, Math.max(0, (y - Y0) / DY)), j0 = Math.min(NY - 1, Math.floor(f)), fj = f - j0;
            const u = ((th / DA - 0.5) % NA + NA) % NA, k0 = Math.floor(u), fk = u - k0, k1 = (k0 + 1) % NA;
            const ring = (p) => p.r[k0] * (1 - fk) + p.r[k1] * fk, A = prof[j0], B = prof[j0 + 1];
            return { r: ring(A) * (1 - fj) + ring(B) * fj, cx: A.cx * (1 - fj) + B.cx * fj, cz: A.cz * (1 - fj) + B.cz * fj };
          };
          yard.dressTakhian = (parts) => {
            if (!alive || !parts || yard.dressed) return;
            yard.dressed = true;
            const prof = sliceTrunk(parts);
            /* the three cloths, each a band round the bark, 2.5 cm proud of it in every direction */
            [[0xb81e24, 1.42], [0xe8b020, 1.54], [0x2e8a3e, 1.66]].forEach(([col, y0]) => {
              const y1 = y0 + 0.115, P = [], U = [], I = [];
              for (let k = 0; k <= NA; k++) for (const [y, vv] of [[y0, 0], [y1, 1]]) { const th = (k + 0.5) * DA, s = barkAt(prof, y, th);
                P.push(s.cx + (s.r + 0.025) * Math.sin(th), y, s.cz + (s.r + 0.025) * Math.cos(th)); U.push(k / NA, vv); }
              for (let k = 0; k < NA; k++) { const q = 2 * k; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
              const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
              const b = new THREE.Mesh(g, M({ color: col, roughness: 0.85, side: THREE.DoubleSide })); b.castShadow = false; C.add(b);
            });
            /* the dresses: cloth hung from a nail, the shoulders against the bark, the hem standing a little off it */
            const dress = (th0, top, len, seed, a, b2) => {
              const cols = 8, rows = 12, P = [], U = [], I = [];
              for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
                const v = j / rows, u = i / cols * 2 - 1;
                const hw = 0.15 + 0.11 * v - 0.035 * Math.exp(-(((v - 0.32) / 0.12) ** 2));
                const y = top - v * len - (j === 0 ? 0.05 * Math.cos(u * Math.PI / 2) : 0);
                const th = th0 + u * hw / (barkAt(prof, y, th0).r + 0.03 + 0.05 * v), s = barkAt(prof, y, th), R = s.r + 0.03 + 0.05 * v;
                P.push(s.cx + R * Math.sin(th), y, s.cz + R * Math.cos(th)); U.push(i / cols, 1 - v);
              }
              for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = j * (cols + 1) + i; I.push(q, q + cols + 1, q + 1, q + 1, q + cols + 1, q + cols + 2); }
              const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
              const m = new THREE.Mesh(g, M({ map: tex(makeDressCloth(THREE, cnv, seed, a, b2)), roughness: 0.9, side: THREE.DoubleSide })); m.receiveShadow = true; C.add(m); yard.dresses.push(m);
              const s = barkAt(prof, top, th0), Rn = s.r + 0.012; bx(0.012, 0.012, 0.03, M({ color: 0x2a2420, roughness: 0.6 }), s.cx + Rn * Math.sin(th0), top + 0.01, s.cz + Rn * Math.cos(th0));   // its nail
            };
            dress(-0.62, 2.70, 0.86, 4811, '#c8285a', 'rgba(250,220,120,0.85)');    // pink, with gold flowers
            dress(-0.02, 2.76, 0.92, 4813, '#e8d24a', 'rgba(200,60,40,0.8)');     // yellow
            dress(0.58, 2.68, 0.84, 4815, '#3a6ab8', 'rgba(240,240,250,0.85)');     // blue, white flowers
            dress(1.18, 2.72, 0.88, 4817, '#7a2a8a', 'rgba(250,190,210,0.8)');     // purple
          };
          /* (v24.19) the yard's three trees are solid: the player walked through every trunk (no blocker since v23.6) —
             each a column round the bole's root, sized from the trees as planted (the takhian's buttress 0.9 m round at 1 m) */
          solids.push(hidBox(1.7, 2.6, 1.7, TX, 1.3, TZ, C), hidBox(1.6, 2.6, 1.6, CMP.RAINTREE.x, 1.3, CMP.RAINTREE.z, C), hidBox(0.8, 2.4, 0.8, CMP.MANGO.x, 1.2, CMP.MANGO.z, C));
          /* the small offering shelf at its foot, on the yard's side: a red cloth, flowers, a glass of red drink, a pot of
             incense with three sticks, a jasmine garland — 1.95 m out, clear of the buttress fins in that direction (they
             reach 1.4–1.8 m at the ground) */
          const SX = TX + 0.05, SZ = TZ + 1.95, mW = M({ color: 0x7a5232, roughness: 0.8 });
          const nSh = C.children.length; bx(0.52, 0.035, 0.34, mW, SX, 0.56, SZ); for (const [dx, dz] of [[-0.23, -0.14], [0.23, -0.14], [-0.23, 0.14], [0.23, 0.14]]) bx(0.035, 0.54, 0.035, mW, SX + dx, 0.27, SZ + dz);
          bx(0.5, 0.004, 0.36, M({ color: 0xa8141c, roughness: 0.9 }), SX, 0.58, SZ);
          cyl(0.03, 0.025, 0.12, M({ color: 0xd8d0c0, roughness: 0.4 }), SX - 0.15, 0.64, SZ - 0.04, 12);
          for (let k = 0; k < 5; k++) mesh(new THREE.SphereGeometry(0.028, 10, 8), M({ color: k % 2 ? 0xf0a020 : 0xe86818, roughness: 0.8 }), SX - 0.15 + Math.cos(k * 1.26) * 0.03, 0.73 + (k % 2) * 0.02, SZ - 0.04 + Math.sin(k * 1.26) * 0.03);
          cyl(0.026, 0.022, 0.09, M({ color: 0xc81e28, roughness: 0.15, transparent: true, opacity: 0.85 }), SX + 0.02, 0.623, SZ + 0.05, 12);
          cyl(0.05, 0.045, 0.07, M({ color: 0x8a6a3a, roughness: 0.7 }), SX + 0.16, 0.613, SZ - 0.02, 14);
          for (let k = 0; k < 3; k++) { const st = cyl(0.0025, 0.0025, 0.2, M({ color: 0xa83a28, roughness: 0.7 }), SX + 0.14 + k * 0.02, 0.74, SZ - 0.02, 4); st.rotation.z = (k - 1) * 0.08; }
          const gar = mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 18), M({ color: 0xf4f0e2, roughness: 0.7 }), SX + 0.02, 0.585, SZ + 0.12); gar.rotation.x = Math.PI / 2; C.children.slice(nSh).forEach(hisOwn);
          solids.push(hidBox(0.56, 0.9, 0.4, SX, 0.45, SZ, C)); }
        const mJar = M({ color: 0x4a2a18, roughness: 0.25, metalness: 0.05 });
        for (const [jx, jz, s3] of [[-13.0, -5.0, 1], [-12.4, -4.7, 0.85], [-6.2, -9.6, 0.9]]) {
          const j = lathe([[0, 0], [0.22, 0], [0.34, 0.25], [0.36, 0.42], [0.3, 0.6], [0.2, 0.68], [0.21, 0.72]], mJar, jx, 0, jz, 20); j.scale.setScalar(s3);
          cyl(0.24 * s3, 0.24 * s3, 0.02, mSteel, jx, 0.73 * s3, jz, 18); solids.push(hidBox(0.7 * s3, 0.8, 0.7 * s3, jx, 0.4, jz, C));
        }
        /* (v24.20) the motorbike is a real model — a red-and-black underbone with its front basket, the country's workhorse,
           generated from a checked reference picture (masters/v24.20/make.sh), 1.92 m, its front at +z as the drawn one's
           was; the drawn one stands in only if the file never lands (hidden from the first frame, out of the merge) */
        { const mb = buildMotorbike(-12.2, -9.9, 0.4); mb.visible = false; mb.userData.dyn = true;
          parseOnce('e4moto').then(({ scene: ms }) => {
            if (!alive) return;
            const m = ms.clone(true); m.position.set(-12.2, 0, -9.9); m.rotation.y = 0.4;
            m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; bronzeLift(o, 2); carSharp(o); } });
            worldC.add(m);
          }).catch(err => { mb.visible = true; console.warn('e4moto failed to load', err); if (ctx.loadFail) ctx.loadFail('e4moto', err); }); }
        const fr = bx(0.62, 1.5, 0.62, M({ color: 0xd4ccb4, roughness: 0.4 }), -13.0, 0.75, -10.4); solids.push(fr);
        bx(0.6, 0.004, 0.02, M({ color: 0x8a8678, roughness: 0.5 }), -13.0, 1.05, -10.08);
        bx(0.9, 0.55, 0.45, mTeakY, -8.95, 0.27, -10.45); solids.push(hidBox(0.9, 0.6, 0.45, -8.95, 0.3, -10.45, C));
        bx(0.62, 0.42, 0.36, mDark, -8.95, 0.78, -10.45);
        const tvM = B({ color: 0x5a7aa0 }); yard.tvMat = tvM;
        { const scr = hisOwn(flat(0.52, 0.32, tvM)); scr.position.set(-8.95, 0.79, -10.265); }
        for (let k = 0; k < 3; k++) { const sk = mesh(new THREE.CapsuleGeometry(0.2, 0.3, 4, 8), M({ color: 0xe8e2d0, roughness: 0.95 }), -6.95, 0.22 + (k === 2 ? 0.36 : 0), -10.2 + k * 0.42 - (k === 2 ? 0.63 : 0)); sk.rotation.z = Math.PI / 2; sk.scale.set(1, 1, 0.8); }
        { const cm = hisOwn(flat(1.6, 1.0, M({ map: tex(makeChilliMat(THREE, cnv)), roughness: 0.9 }))); cm.rotation.set(-Math.PI / 2, 0, 0.1); cm.position.set(-7.0, 0.012, -1.6); }
        /* the laundry line, between the two back posts and a pole, over the back of the plot where nobody walks */
        { const ly = 2.05, lz = -11.9, x0l = -13.6, x1l = -8.4;
          cyl(0.04, 0.05, 2.1, mTeakO, x0l, 1.05, lz); cyl(0.04, 0.05, 2.1, mTeakO, x1l, 1.05, lz);
          hisOwn(bx(x1l - x0l, 0.008, 0.008, M({ color: 0x3a3a3a, roughness: 0.6 }), (x0l + x1l) / 2, ly, lz));
          const cl = [['#d8d4c8', 0.55, 0.7], ['#b4282c', 0.5, 0.9], ['#2a6a9a', 0.62, 0.55], ['#e8c040', 0.48, 0.62], ['#5a8a4a', 0.9, 0.75], ['#ece8e0', 0.5, 0.5]];
          let px = x0l + 0.5;
          cl.forEach(([col, w, h], k) => { const pc = hisOwn(flat(w, h, M({ color: new THREE.Color(col), roughness: 0.9, side: THREE.DoubleSide }))); pc.position.set(px + w / 2, ly - h / 2, lz); pc.rotation.y = (k % 2 ? 0.05 : -0.04); px += w + 0.18; });
        }
      }

      /* ---- THE WAITING SALA (centre): a raised concrete floor and its steps, six white posts, a hipped roof of red
         zinc, two benches toward the master's door, a water dispenser, a standing fan (the queue's whiteboard went at v24.19) */
      const SL = CMP.SALA;
      { const sxc = (SL.x0 + SL.x1) / 2, szc = (SL.z0 + SL.z1) / 2;
        const fl = bx(SL.x1 - SL.x0, SL.floor, SL.z1 - SL.z0, mConcW, sxc, SL.floor / 2, szc);
        for (const [k, sy] of [[0, 0.22], [1, 0.11]]) bx(2.2, sy, 0.3, mConcW, sxc, sy / 2, SL.z1 + 0.15 + k * 0.3);
        for (const x of [SL.x0 + 0.15, sxc, SL.x1 - 0.15]) for (const z of [SL.z0 + 0.15, SL.z1 - 0.15]) { const p = bx(0.18, 2.6, 0.18, mWhite, x, SL.floor + 1.3, z); solids.push(p); }
        bx(SL.x1 - SL.x0 + 0.2, 0.16, 0.12, mWhite, sxc, SL.floor + 2.6, SL.z0 + 0.15); bx(SL.x1 - SL.x0 + 0.2, 0.16, 0.12, mWhite, sxc, SL.floor + 2.6, SL.z1 - 0.15);
        bx(0.12, 0.16, SL.z1 - SL.z0, mWhite, SL.x0 + 0.15, SL.floor + 2.6, szc); bx(0.12, 0.16, SL.z1 - SL.z0, mWhite, SL.x1 - 0.15, SL.floor + 2.6, szc);
        const ey = SL.floor + 2.68, ry = ey + 1.1, ex0 = SL.x0 - 0.6, ex1 = SL.x1 + 0.6, ez0 = SL.z0 - 0.6, ez1 = SL.z1 + 0.6, rx0 = sxc - 1.6, rx1 = sxc + 1.6;
        tZincRed.repeat.set(1, 1);
        quad([ex0, ey, ez1], [ex1, ey, ez1], [rx1, ry, szc], [rx0, ry, szc], mZincR, C, 1.2);
        quad([ex1, ey, ez0], [ex0, ey, ez0], [rx0, ry, szc], [rx1, ry, szc], mZincR, C, 1.2);
        quad([ex0, ey, ez0], [ex0, ey, ez1], [rx0, ry, szc], [rx0, ry, szc], mZincR, C, 1.2);
        quad([ex1, ey, ez1], [ex1, ey, ez0], [rx1, ry, szc], [rx1, ry, szc], mZincR, C, 1.2);
        /* the roof's underside, seen from the benches: a dark plane under each slope */
        quad([rx0, ry - 0.03, szc], [rx1, ry - 0.03, szc], [ex1, ey - 0.03, ez1], [ex0, ey - 0.03, ez1], mTeakO, C, 1.2);
        quad([rx1, ry - 0.03, szc], [rx0, ry - 0.03, szc], [ex0, ey - 0.03, ez0], [ex1, ey - 0.03, ez0], mTeakO, C, 1.2);
        for (const zz of [ez0, ez1]) bx(ex1 - ex0, 0.14, 0.03, mWhite, sxc, ey - 0.05, zz);
        for (const xx of [ex0, ex1]) bx(0.03, 0.14, ez1 - ez0, mWhite, xx, ey - 0.05, szc);
        cyl(0.012, 0.012, 0.5, mWhite, sxc, ey + 0.55, szc, 6); cyl(0.08, 0.08, 0.08, mWhite, sxc, ey + 0.28, szc, 14);
        for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2, bl = bx(0.55, 0.008, 0.11, mWhite, sxc + Math.cos(a) * 0.36, ey + 0.25, szc + Math.sin(a) * 0.36); bl.rotation.y = -a; }
        /* the benches, along z, the waiting facing +x (the master's door) */
        for (const bxp of [-1.6, 0.4]) {
          bx(0.42, 0.05, 2.6, mTeakY, bxp, SL.floor + 0.42, szc - 0.2);
          for (const bz of [szc - 1.35, szc + 0.95]) { bx(0.06, 0.4, 0.06, mTeakY, bxp - 0.16, SL.floor + 0.2, bz); bx(0.06, 0.4, 0.06, mTeakY, bxp + 0.16, SL.floor + 0.2, bz); }
          solids.push(hidBox(0.42, 0.5, 2.6, bxp, SL.floor + 0.25, szc - 0.2, C));
        }
        /* the water dispenser and its cups, the standing fan */
        bx(0.32, 0.95, 0.32, mWhite, SL.x0 + 0.4, SL.floor + 0.475, SL.z0 + 0.4);
        hisOwn(lathe([[0, 0], [0.13, 0], [0.135, 0.3], [0.08, 0.38], [0.04, 0.4], [0.04, 0.43]], M({ color: 0x5aa0d8, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.75 }), SL.x0 + 0.4, SL.floor + 0.95, SL.z0 + 0.4, 18));
        hisOwn(cyl(0.032, 0.026, 0.3, mWhite, SL.x0 + 0.62, SL.floor + 0.8, SL.z0 + 0.4, 10));
        solids.push(hidBox(0.4, 1.4, 0.4, SL.x0 + 0.45, 0.7, SL.z0 + 0.4, C));
        { const fx = SL.x1 - 0.55, fz = SL.z0 + 0.55;
          hisOwn(cyl(0.2, 0.22, 0.04, M({ color: 0x3a4a6a, roughness: 0.5 }), fx, SL.floor + 0.02, fz, 18));
          hisOwn(cyl(0.016, 0.016, 1.15, mSteel, fx, SL.floor + 0.6, fz, 8));
          const head = new THREE.Group(); head.position.set(fx, SL.floor + 1.22, fz); C.add(head); head.userData.dyn = true;
          const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 12), M({ color: 0x3a4a6a, roughness: 0.5 })); mot.rotation.x = Math.PI / 2; mot.position.z = -0.08; head.add(mot);
          head.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.006, 6, 32), mSteel));
          const blades = new THREE.Group(); head.add(blades);
          for (let k = 0; k < 3; k++) { const b2 = new THREE.Mesh(new THREE.CircleGeometry(0.09, 8, -0.5, 1.0), M({ color: 0x8ab0d0, roughness: 0.3, transparent: true, opacity: 0.85, side: THREE.DoubleSide })); b2.rotation.z = k * Math.PI * 2 / 3; b2.scale.set(1.8, 1, 1); blades.add(b2); }
          yard.standFan = { head, blades, base: -0.8 };
          solids.push(hidBox(0.44, 1.4, 0.44, fx, 0.7, fz, C)); }
        /* (v24.19) the queue's whiteboard is gone (Chad: "there is no need for queue number board, remove that" — since v24.9
           there has been no queue to number); yard.board stays null, so boardSet() draws nothing. Pa Noi keeps the spot she
           stood at beside it (CMP.BOARD), and her blocker (v24.5, L5-14: no person was a blocker, so walking into her put the
           lens inside her) */
        { const B0 = CMP.BOARD;
          solids.push(hidBox(0.5, 1.4, 0.5, B0.x + 0.62, 0.7, B0.z + 0.42, C)); }
        void fl;
      }

      /* ---- THE MASTER'S RECEIVING ROOM, outside (right): a newer concrete room on a plinth, pale paint, a low zinc
         roof, louvred windows, the open door at the top of three steps under a small awning, a jar of water by them to
         wash the feet. (Its inside is World R.) */
      const RX0 = CMP.ROOMX;
      const nShell = C.children.length;                   // (v24.26: where the room's own parts begin — the shell, below)
      { const xc = (RX0.x0 + RX0.x1) / 2, zc = (RX0.z0 + RX0.z1) / 2, w = RX0.x1 - RX0.x0, d = RX0.z1 - RX0.z0;
        bx(w + 0.1, RX0.base, d + 0.1, mConc, xc, RX0.base / 2, zc);
        const mRoomW = M({ map: tex(makeConcreteT(THREE, cnv, 4681, '#bcd6c8')), roughness: 0.9 });
        const body = bx(w, RX0.top - RX0.base, d, mRoomW, xc, (RX0.top + RX0.base) / 2, zc); walls.push(hidBox(w + 0.2, 3, d + 0.2, xc, 1.5, zc, C)); void body;
        const DX = 7.9, dw = 0.9, dh = 2.05;
        { const o = hisOwn(flat(dw, dh, mDark)); o.position.set(DX, RX0.base + dh / 2, RX0.z1 + 0.012); }
        { const gl = hisOwn(flat(dw * 0.9, dh * 0.6, B({ map: tGlowY, color: 0x9ad8b8, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }))); gl.position.set(DX, RX0.base + dh * 0.62, RX0.z1 + 0.016); }
        bx(0.07, dh + 0.07, 0.06, mTeakY, DX - dw / 2 - 0.035, RX0.base + (dh + 0.07) / 2, RX0.z1 + 0.03);
        bx(0.07, dh + 0.07, 0.06, mTeakY, DX + dw / 2 + 0.035, RX0.base + (dh + 0.07) / 2, RX0.z1 + 0.03);
        bx(dw + 0.14, 0.07, 0.06, mTeakY, DX, RX0.base + dh + 0.035, RX0.z1 + 0.03);
        /* the doorway dressed as a Thai room's is: a printed cotton curtain on a rod, a pelmet across the top and the two
           panels hitched to the jambs, so the dark between them is a room and not a hole (CP8, by photograph: from the
           steps the bare doorway was a black slab with a mark floating in it). The room's own print. */
        { const tC = tex(makeCurtainPrint(THREE, cnv)); tC.repeat.set(1.0, 2.2);
          const mC = M({ map: tC, roughness: 0.92, side: THREE.DoubleSide }), zc2 = RX0.z1 + 0.045;
          const wave = (w2, h2, n, a) => { const g = new THREE.PlaneGeometry(w2, h2, 14, 1), ps = g.attributes.position;
            for (let i = 0; i < ps.count; i++) { const u = (ps.getX(i) + w2 / 2) / w2; ps.setZ(i, a * Math.sin(u * Math.PI * 2 * n)); }
            ps.needsUpdate = true; g.computeVertexNormals(); return g; };
          hisOwn(mesh(wave(dw + 0.04, 0.3, 6, 0.012), mC, DX, RX0.base + dh - 0.15, zc2 + 0.006));
          for (const s2 of [-1, 1]) hisOwn(mesh(wave(0.24, dh - 0.36, 2.5, 0.016), mC, DX + s2 * (dw / 2 - 0.12), RX0.base + (dh - 0.3) / 2 + 0.02, zc2));
          hisOwn(cyl(0.009, 0.009, dw + 0.12, mSteel, DX, RX0.base + dh - 0.01, zc2 + 0.012, 8)).rotation.z = Math.PI / 2; }
        for (let k = 0; k < 3; k++) bx(1.5, RX0.base * (3 - k) / 3, 0.3, mConc, DX, RX0.base * (3 - k) / 6, RX0.z1 + 0.15 + k * 0.3);
        solids.push(hidBox(1.5, 0.5, 0.9, DX, 0.25, RX0.z1 + 0.45, C));
        quad([DX - 1.0, 2.95, RX0.z1], [DX + 1.0, 2.95, RX0.z1], [DX + 1.0, 2.7, RX0.z1 + 1.1], [DX - 1.0, 2.7, RX0.z1 + 1.1], mZinc, C, 1.2);
        for (const s2 of [-1, 1]) { const br = bx(0.04, 0.04, 1.0, mSteel, DX + s2 * 0.85, 2.72, RX0.z1 + 0.5); br.rotation.x = -0.3; }
        const jar = lathe([[0, 0], [0.2, 0], [0.3, 0.22], [0.31, 0.38], [0.24, 0.52], [0.25, 0.55]], M({ color: 0x5a3a24, roughness: 0.3 }), DX + 1.25, 0, RX0.z1 + 0.5, 18); void jar;
        cyl(0.27, 0.27, 0.01, M({ color: 0x5a6a72, roughness: 0.05, metalness: 0.4 }), DX + 1.25, 0.5, RX0.z1 + 0.5, 18);
        solids.push(hidBox(0.6, 0.6, 0.6, DX + 1.25, 0.3, RX0.z1 + 0.5, C));
        /* (v24.19) two pairs of sandals left at the foot of the steps, as everyone going in leaves them — black rubber
           flip-flops and brown plastic slides, generated (a GPT Image reference on white, then Meshy's image-to-3D) */
        for (const [key, x, z, ry] of [['e4sandalsa', DX - 0.42, RX0.z1 + 1.2, 0.25], ['e4sandalsb', DX + 0.4, RX0.z1 + 1.16, -0.35]])
          parseOnce(key).then(({ scene: ss }) => {
            if (!alive) return;
            const s3 = ss.clone(true); s3.position.set(x, 0.002, z); s3.rotation.y = ry;
            s3.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
            C.add(s3);
          }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
        /* windows: dark louvres in green frames, a sill under each */
        const tLouv = (() => { const [c2, x2] = sized(cnv, 64, 128); x2.fillStyle = '#20262c'; x2.fillRect(0, 0, 64, 128); for (let y = 0; y < 128; y += 14) { x2.fillStyle = '#7a8a94'; x2.fillRect(0, y, 64, 3); x2.fillStyle = '#3a444c'; x2.fillRect(0, y + 3, 64, 5); } return tex(done(THREE, c2, true)); })();
        const mLouv = M({ map: tLouv, roughness: 0.3, metalness: 0.2 });
        const win = (x, z, ry, wd) => {
          const g = flat(wd, 1.2, mLouv); g.position.set(x, RX0.base + 1.55, z); g.rotation.y = ry;
          const fr2 = (fw, fh, dx2, dy2) => { const b = bx(fw, fh, 0.05, mGreenP, 0, 0, 0); b.position.set(x + Math.cos(ry) * dx2 + Math.sin(ry) * 0.025, RX0.base + 1.55 + dy2, z - Math.sin(ry) * dx2 + Math.cos(ry) * 0.025); b.rotation.y = ry; };
          fr2(wd + 0.1, 0.06, 0, 0.62); fr2(wd + 0.1, 0.06, 0, -0.62); fr2(0.06, 1.3, -wd / 2, 0); fr2(0.06, 1.3, wd / 2, 0); fr2(0.05, 1.2, 0, 0);
          const sl = bx(wd + 0.2, 0.05, 0.12, mConc, 0, 0, 0); sl.position.set(x + Math.sin(ry) * 0.06, RX0.base + 0.92, z + Math.cos(ry) * 0.06); sl.rotation.y = ry;
        };
        win(RX0.x0 - 0.012, -8.2, -Math.PI / 2, 1.5); win(RX0.x1 + 0.012, -8.0, Math.PI / 2, 1.5);
        win(RX0.x0 + 2.8, RX0.z0 - 0.012, Math.PI, 1.2);
        /* the roof: a low gable of zinc, ridge along x */
        tZinc.repeat.set(1, 1);
        const oy = RX0.top, ory = oy + 0.8, ozz = 0.55, oxx = 0.45;
        quad([RX0.x0 - oxx, oy - 0.05, RX0.z1 + ozz], [RX0.x1 + oxx, oy - 0.05, RX0.z1 + ozz], [RX0.x1 + oxx, ory, zc], [RX0.x0 - oxx, ory, zc], mZinc, C, 1.2);
        quad([RX0.x1 + oxx, oy - 0.05, RX0.z0 - ozz], [RX0.x0 - oxx, oy - 0.05, RX0.z0 - ozz], [RX0.x0 - oxx, ory, zc], [RX0.x1 + oxx, ory, zc], mZinc, C, 1.2);
        for (const xg of [RX0.x0, RX0.x1]) {
          const tri = new THREE.Shape(); tri.moveTo(-d / 2, 0); tri.lineTo(d / 2, 0); tri.lineTo(0, ory - oy); tri.lineTo(-d / 2, 0);
          const m = mesh(new THREE.ShapeGeometry(tri), mRoomW, xg, oy, zc); m.rotation.y = xg === RX0.x0 ? -Math.PI / 2 : Math.PI / 2;
        }
        bx(w + 2 * oxx + 0.05, 0.08, 0.1, mSteel, xc, ory + 0.02, zc);
      }
      /* (v24.26) THE ROOM'S OUTSIDE, KEPT APART. From inside World R the door shows this yard itself (doorView), the
         yard drawn round the room by the room's own mapping, so the parts of this building that stand where World R's
         floor, walls and roof are drawn — its plinth, its walls, its doorway's dark and curtain, its windows, its roof —
         are one group, set aside while he is inside, and baked on their own (the yard's merge would have mixed them into
         its concrete, its teak and its zinc). Its steps, its awning, its water jar and the sandals are outside the door
         and stay the yard's: they are what the door looks out on. */
      { const shell = new THREE.Group(); shell.userData.dyn = true; shell.name = 'roomShell';
        const bb = new THREE.Box3(), c3 = new THREE.Vector3();
        for (const o of C.children.slice(nShell)) {
          bb.setFromObject(o); bb.getCenter(c3);
          if (c3.x > RX0.x0 - 0.1 && c3.x < RX0.x1 + 0.1 && c3.z > RX0.z0 - 0.1 && c3.z < RX0.z1 + 0.07 && c3.y > -0.05 && c3.y < RX0.top + 1.2) shell.add(o);
        }
        C.add(shell); yard.roomShell = shell; }

      /* ---- THE GATE: two white concrete posts with red caps, the hand-painted sign over the way in, the steel gates
         folded back against the fence; the fence itself — concrete posts and four strands of wire round the plot,
         a low wall either side of the gate */
      { const GX = GATE.w / 2;
        for (const s2 of [-1, 1]) {
          bx(0.42, 2.5, 0.42, mConcW, s2 * GX, 1.25, GATE.z); bx(0.5, 0.12, 0.5, M({ color: 0xa8241c, roughness: 0.6 }), s2 * GX, 2.56, GATE.z);
          lathe([[0, 0], [0.12, 0], [0.1, 0.1], [0.04, 0.22], [0, 0.26]], M({ color: 0xa8241c, roughness: 0.6 }), s2 * GX, 2.62, GATE.z, 12);
          const gt = new THREE.Group(); gt.position.set(s2 * (GX - 0.22), 0, GATE.z - 0.1); gt.rotation.y = Math.PI + s2 * 0.15; C.add(gt);
          bx(1.8, 0.05, 0.04, mGreenP, -s2 * 0.9, 1.5, 0, gt); bx(1.8, 0.05, 0.04, mGreenP, -s2 * 0.9, 0.2, 0, gt);
          for (let k = 0; k <= 9; k++) bx(0.025, 1.3, 0.025, mGreenP, -s2 * (0.05 + k * 0.19), 0.85, 0, gt);
        }
        bx(GATE.w + 0.6, 0.12, 0.16, mConcW, 0, 3.08, GATE.z);
        { const sg = hisOwn(flat(2.6, 0.81, M({ map: tex(makeGateSign(THREE, cnv)), roughness: 0.7 }))); sg.position.set(0, 2.62, GATE.z + 0.09); }
        bx(2.7, 0.88, 0.05, mSteel, 0, 2.62, GATE.z + 0.06);
        for (const s2 of [-1, 1]) { bx(0.06, 0.5, 0.06, mSteel, s2 * 1.1, 3.05, GATE.z + 0.06); }
        /* the low wall either side, then posts and wire round the rest */
        bx(F.x1 - GX - 0.2, 0.7, 0.18, mConcW, (GX + 0.2 + F.x1) / 2, 0.35, F.z1); bx(-GX - 0.2 - F.x0, 0.7, 0.18, mConcW, (F.x0 - GX - 0.2) / 2, 0.35, F.z1);
        const posts = [], run = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 2.5)); for (let k = 0; k <= n; k++) posts.push([x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n]); };
        run(F.x0, F.z1, F.x0, F.z0); run(F.x0, F.z0, F.x1, F.z0); run(F.x1, F.z0, F.x1, F.z1);
        for (const [px, pz] of posts) bx(0.12, 1.5, 0.12, mConc, px, 0.75, pz);
        for (let x = F.x0; x <= F.x1; x += 2.5) if (Math.abs(x) > GX + 0.3) bx(0.12, 1.5, 0.12, mConc, x, 0.75, F.z1);
        const strand = (x0, z0, x1, z1, y) => { const L = Math.hypot(x1 - x0, z1 - z0); const s3 = cyl(0.006, 0.006, L, mWire, (x0 + x1) / 2, y, (z0 + z1) / 2, 3); s3.rotation.set(0, -Math.atan2(z1 - z0, x1 - x0), Math.PI / 2); s3.castShadow = false; };
        for (const y of [0.45, 0.8, 1.15, 1.45]) { strand(F.x0, F.z1, F.x0, F.z0, y); strand(F.x0, F.z0, F.x1, F.z0, y); strand(F.x1, F.z0, F.x1, F.z1, y); }
        walls.push(hidBox(0.3, 2, F.z1 - F.z0, F.x0, 1, (F.z0 + F.z1) / 2, C), hidBox(F.x1 - F.x0, 2, 0.3, (F.x0 + F.x1) / 2, 1, F.z0, C),
                   hidBox(0.3, 2, F.z1 - F.z0, F.x1, 1, (F.z0 + F.z1) / 2, C),
                   hidBox(F.x1 - GX, 2, 0.3, (GX + F.x1) / 2, 1, F.z1, C), hidBox(-GX - F.x0, 2, 0.3, (F.x0 - GX) / 2, 1, F.z1, C));
        /* the lane's sides and its far end (the road beyond is the films') */
        walls.push(hidBox(0.3, 2, 7, -3.4, 1, F.z1 + 3.5, C), hidBox(0.3, 2, 7, 3.4, 1, F.z1 + 3.5, C), hidBox(7.2, 2, 0.3, 0, 1, 14.4, C));
      }

      /* ---- the compound's spirit house: weathered concrete on its pillar by the gate, faded red and gold, its
         offerings — a red soda with a straw, water, rice, incense, a garland (no figurines: E4-MODELS) */
      { const S0 = CMP.SPIRIT, mSp = M({ map: tex(makeConcreteT(THREE, cnv, 4691, '#c4bcae')), roughness: 0.9 }), mRedF = M({ color: 0x9a3a2c, roughness: 0.8, side: THREE.DoubleSide }), mGoldF = M({ color: 0xb08a3a, roughness: 0.5, metalness: 0.5 });
        bx(0.26, 1.35, 0.26, mSp, S0.x, 0.675, S0.z); bx(0.9, 0.07, 0.9, mSp, S0.x, 1.38, S0.z);
        for (const [dx, dz] of [[-0.42, 0], [0.42, 0], [0, -0.42]]) bx(dz ? 0.86 : 0.04, 0.12, dz ? 0.04 : 0.86, mSp, S0.x + dx, 1.47, S0.z + dz);
        bx(0.46, 0.4, 0.4, mSp, S0.x, 1.62, S0.z - 0.12); bx(0.16, 0.26, 0.02, mRedF, S0.x, 1.58, S0.z + 0.085);
        const ry2 = 1.82, rp = 2.12;
        quad([S0.x - 0.3, ry2, S0.z + 0.14], [S0.x + 0.3, ry2, S0.z + 0.14], [S0.x + 0.3, rp, S0.z - 0.12], [S0.x - 0.3, rp, S0.z - 0.12], mRedF);
        quad([S0.x + 0.3, ry2, S0.z - 0.38], [S0.x - 0.3, ry2, S0.z - 0.38], [S0.x - 0.3, rp, S0.z - 0.12], [S0.x + 0.3, rp, S0.z - 0.12], mRedF);
        for (const sx2 of [-0.3, 0.3]) { const ch = bx(0.02, 0.16, 0.02, mGoldF, S0.x + sx2, rp + 0.04, S0.z - 0.12); ch.rotation.z = sx2 > 0 ? -0.5 : 0.5; }
        cyl(0.018, 0.018, 0.13, M({ color: 0xc8141c, roughness: 0.15, transparent: true, opacity: 0.9 }), S0.x + 0.22, 1.48, S0.z + 0.25, 10);
        cyl(0.0025, 0.0025, 0.12, M({ color: 0xf2f2f2, roughness: 0.5 }), S0.x + 0.225, 1.58, S0.z + 0.25, 4).rotation.z = 0.2;
        cyl(0.025, 0.02, 0.06, M({ color: 0xcfe2e8, roughness: 0.05, transparent: true, opacity: 0.5 }), S0.x - 0.2, 1.45, S0.z + 0.26, 10);
        lathe([[0, 0], [0.05, 0], [0.06, 0.03]], mGoldF, S0.x, 1.415, S0.z + 0.26, 14);
        for (let k = 0; k < 4; k++) { const s3 = cyl(0.002, 0.002, 0.18, M({ color: 0xa82a1c, roughness: 0.8 }), S0.x + (k - 1.5) * 0.012, 1.5, S0.z + 0.3, 4); s3.rotation.z = (k - 1.5) * 0.06; }
        const jas = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 5, 4), M({ color: 0xf2eedc, roughness: 0.7 }), 30);
        for (let k = 0; k < 30; k++) { const u = k / 29; m4.makeTranslation(S0.x - 0.22 + u * 0.44, 1.78 - Math.sin(u * Math.PI) * 0.06, S0.z + 0.09); jas.setMatrixAt(k, m4); }
        C.add(jas);
        solids.push(hidBox(0.9, 1.6, 0.9, S0.x, 0.8, S0.z, C));
      }

      /* ---- the roadside shelter across the lane, by the road (ending D waits out the rain in it) */
      { const S1 = CMP.SHELTER;
        bx(2.6, 0.12, 1.6, mConc, S1.x, 0.06, S1.z);
        bx(2.2, 0.06, 0.4, mConcW, S1.x, 0.45, S1.z + 0.4); for (const dx of [-0.9, 0.9]) bx(0.1, 0.39, 0.3, mConcW, S1.x + dx, 0.25, S1.z + 0.4);
        for (const dx of [-1.15, 1.15]) for (const dz of [-0.65, 0.65]) bx(0.1, 2.3, 0.1, mWhite, S1.x + dx, 1.27, S1.z + dz);
        quad([S1.x - 1.4, 2.4, S1.z + 0.95], [S1.x + 1.4, 2.4, S1.z + 0.95], [S1.x + 1.4, 2.85, S1.z], [S1.x - 1.4, 2.85, S1.z], mZincR, C, 1.2);
        quad([S1.x + 1.4, 2.4, S1.z - 0.95], [S1.x - 1.4, 2.4, S1.z - 0.95], [S1.x - 1.4, 2.85, S1.z], [S1.x + 1.4, 2.85, S1.z], mZincR, C, 1.2);
      }

      /* ---- the poles and the wires: concrete poles along the road's far side, three conductors and a lower line,
         and a service drop from the pole by the lane to the house and the room */
      { const PZ = RZ1 + 0.6, PH = 8.6, poles = [];
        for (let x = -114; x <= 114; x += 38) poles.push(x);
        for (const x of poles) {
          const p = bx(0.22, PH, 0.22, mConc, x, ROADY + PH / 2 - 0.3, PZ); p.castShadow = false;
          bx(1.7, 0.1, 0.12, mConc, x, ROADY + PH - 0.6, PZ);
          for (const dx of [-0.75, 0, 0.75]) cyl(0.03, 0.03, 0.12, M({ color: 0xc8c8c0, roughness: 0.3 }), x + dx, ROADY + PH - 0.48, PZ, 6);
        }
        const sag = (a, b, s3, rad = 0.012) => {
          const pts = []; for (let k = 0; k <= 12; k++) { const u = k / 12; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - s3 * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u)); }
          const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, rad, 3), mWire); m.castShadow = false; C.add(hisOwn(m));
        };
        for (let i = 0; i < poles.length - 1; i++) for (const dx of [-0.75, 0, 0.75]) sag([poles[i] + dx, ROADY + PH - 0.42, PZ], [poles[i + 1] + dx, ROADY + PH - 0.42, PZ], 1.1);
        for (let i = 0; i < poles.length - 1; i++) sag([poles[i], ROADY + PH - 1.6, PZ - 0.12], [poles[i + 1], ROADY + PH - 1.6, PZ - 0.12], 1.3);
        const LP = [4.4, 0, 15.8], lh = 7.2;
        bx(0.2, lh, 0.2, mConc, LP[0], lh / 2, LP[2]).castShadow = false;
        bx(0.8, 0.08, 0.1, mConc, LP[0], lh - 0.4, LP[2]);
        bx(0.4, 0.55, 0.3, M({ color: 0x8a8a84, roughness: 0.5 }), LP[0] + 0.3, lh - 1.4, LP[2]);
        sag([LP[0], lh - 0.35, LP[2]], [0, ROADY + PH - 1.6, PZ], 0.6);
        sag([LP[0], lh - 0.5, LP[2]], [-8.6, CMP.HOUSE.eave - 0.2, -4.4], 0.9, 0.009);
        sag([LP[0], lh - 0.6, LP[2]], [9.4, CMP.ROOMX.top + 0.3, -6.4], 0.7, 0.009);
      }

      /* ---- the cars under the rain tree (four, built in code like the buses at v21.14 — generic, no makers' marks) and
         Pong's white double-cab at the gate */
      /* (v24.20) THE CARS ARE REAL MODELS (Chad: "Why are there still ugly generated trucks, replace all of them with real
         truck models"): a silver sedan, a white double-cab pickup dusted red to its sills, a dark grey SUV — what a
         village yard in the north-east parks under its tree — each a reference picture on white (GPT Image), checked,
         then Meshy and its remesh (masters/v24.20/make.sh), its nose at −z, its length and its footprint measured into
         the file (tools/prepmeshy.mjs): 4.4 / 5.3 / 4.8 m. Generic, no maker's marks. The code-built car stands in ONLY
         if a file never lands — hidden from the first frame, shown by the failure (v21.16's placeholder rule, for a car). (v25.5) AND REMADE (Chad, for the third time: "the 3 cars parked in the ajahn house, is still very low res and looks bad, it needs to look much better"): v24.26's bigger sheets were the wrong measure, the geometry and the painting were the generator's. The same three reference pictures through Hunyuan3D, asked for 100,000 triangles so nothing is thinned here (thinning its 500,000 crumpled every panel along the sheet's seams), their paint read as paint, the invented roundels off the sedan's boot and the SUV's tailgate (masters/v25.5/make.sh); each at a real car's size by its HEIGHT where the generator made it chunky (the sedan 4.40 m long, the pickup 4.89 and 1.85 tall, the SUV 4.48 and 1.82 tall), its blocker its own footprint. The taxi's street keeps v24.20's three (`e4sedanfar`...) */
      [['e4sedan', 8.3, 3.6, 0xb8bcc0, 'sedan', [1.8, 1.5, 4.4]], ['e4truck', 10.6, 3.4, 0xe8e8e4, 'suv', [1.9, 1.85, 4.9]], ['e4suv', 12.9, 3.7, 0x3a3e44, 'suv', [1.95, 1.8, 4.5]]]
        .forEach(([key, x, z, col, kind, [w, h, d]]) => {
          /* (kept out of the compound's merge — it bakes every still mesh whose OWN flag is visible, so a hidden group's
             meshes would be baked in and shown: the v24.14 chedi) */
          const c2 = buildCar(kind, col); c2.position.set(x, 0, z); c2.rotation.y = 0.04; c2.visible = false; c2.userData.dyn = true; C.add(c2);
          solids.push(hidBox(w, h, d, x, h / 2, z, C));
          parseOnce(key).then(({ scene: cs }) => {
            if (!alive) return;
            const m = cs.clone(true); m.position.set(x, 0, z); m.rotation.y = 0.04;
            /* the paint and the chrome take the room environment's lift (it is 0.05 here, main.js), as the Rivian's do */
            m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; bronzeLift(o, 2); carSharp(o); } });
            C.add(m);
          }).catch(err => { c2.visible = true; console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
        });
      /* (v24.16) Pong's pickup is Chad's — "Rivian R1T (2022)" by geyges (Sketchfab, Free Standard; tools/preppickup.mjs):
         its nose at −z and its axles on the drawn pickup's (the same 3.45 m wheelbase), so it stands exactly where the
         drawn one stood and every route drives it unchanged.
         (v24.18) AND ITS CAB IS THE MODEL'S (Chad: "the truck model already have a well designed interior and you are
         supposed to use it"). v24.16 painted its windows solid and stripped its seats, wheel and trim, and filmed every
         inside shot in a cabin built from boxes. The file's whole interior ships now — the leather seats and their belts,
         the wheel, the wood-trimmed dash, the cluster and the touchscreen, the console, the door cards, the mirror —
         reflected so the wheel is on the right as Thailand drives (MIRROR=1), and its windows are the file's own dark
         translucent glass, so the cab reads from outside too. From INSIDE (cabSync, the cabin's show) the glass clears
         and the chapter adds only what is the story's: the rain on the windscreen and the garland on the mirror; Pong
         sits in its driver's seat. The drawn body and cabin stand in only if the file never lands (v4.7).
         (v24.28) AND THE WHOLE TRUCK AS HE DELIVERED IT (Chad: "Do the pickup truck" — v14.14): every triangle (394k,
         where v24.16–v24.27 drew a 108k cut) and every map, on the sheets' own UV sets with the file's clearcoat, sheen and
         specular (tools/preppickup.mjs FULL). One level: a distance cut on the same maps showed its facets through the
         clear-coated paint as dark creases across the doors at 13 m (photographed on a phone; LEARNINGS) */
      { const pk = buildCar('pickup', 0xd09a2e); pk.position.set(CMP.PICKUP.x, 0, CMP.PICKUP.z); C.add(pk); yard.pickup = pk;
        solids.push(hidBox(2.05, 1.9, 5.55, CMP.PICKUP.x, 0.95, CMP.PICKUP.z + 0.135, C));
        parseOnce('e4pickup').then(({ scene: sc }) => {
          if (!alive) return;
          const m = sc.clone(true);
          /* metal reflects the room environment, which the scene keeps at 0.05 (main.js); the paint and the chrome are
             given enough of it to read as paint and chrome, never as black. The glass is its own (it casts no shadow: the
             sun comes through it into the cab) */
          yard.pickupGlass = [];
          m.traverse(o => { if (!o.isMesh) return; o.receiveShadow = true;
            const glass = [].concat(o.material).some(mt => mt && /^window_glass/.test(mt.name));
            o.castShadow = !LOW && !glass; if (glass) yard.pickupGlass.push(o);
            /* (v24.29: the lift is drawn now — tools/patchthree.mjs) by how metal a material REALLY is: the prep's meanMetal, its
               sheet's average; the factor is 1 wherever a sheet carries the metal, and would lift the tyres as the chrome. The
               paint and the chrome take the yard's vehicle lift, 2 (0.1 of the room: photographed on a phone, 0.7 — the 14
               written blind — washed the orange to pale yellow, 0.18 up paled it); the rest stays at the scene's own 0.05 */
            for (const mt of [].concat(o.material)) if (mt && 'envMapIntensity' in mt)
              mt.envMapIntensity = (mt.userData && mt.userData.meanMetal != null ? mt.userData.meanMetal : mt.metalness) > 0.3 ? 2 : 1;
            /* (v24.28) its own maps now: filtered at a slant as the yard's cars are (v24.26) */
            carSharp(o); });
          pk.add(m); yard.pickupModel = m; if (ctx.props) ctx.props.roll(m, 'e4pickup');      /* (31 Dec 2026, Chad's R387, this pickup ringed: "Do you know the wheels dont move when the car is moving") */
          /* THE SKY IN THE GLASS ROOF (v35.0, R240). Chad's truck has a roof of dark glass from the sun visors to the back seats; its file gives it as a black shell with a thin clear pane 3 cm under it, so in every shot of Pong at the wheel (the opening, endings A, B and C) nearly half of a phone's picture was a pure
             black hole over a golden evening. His file is not touched: a pane of our own is laid 4 mm under that clear one, on its own curve (read off the file, point by point), and shows what such a glass shows from inside: the yard's own sky where the eye looks through it, the same photograph and the
             same tint as the dome's, taken down as tinted glass takes it, a little of the cab's light on it where it is seen aslant, and the black band baked round its edge, breaking into dots. Shown from inside alone (cabSync); no light is added */
          { const nx = 12, nz = 14, x0 = -0.565, x1 = 0.565, z0 = -0.375, z1 = 0.885, g = new THREE.PlaneGeometry(1, 1, nx, nz), p = g.attributes.position;
            for (let i = 0; i <= nz; i++) for (let j = 0; j <= nx; j++) { const x = x0 + (x1 - x0) * j / nx, z = z0 + (z1 - z0) * i / nz; p.setXYZ(i * (nx + 1) + j, x, Math.max(1.830, 1.8445 - 0.0173 * z - 0.030 * Math.abs(x)) - 0.004, z); }
            const rm = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, toneMapped: false, uniforms: { tS: { value: null }, uT: { value: domeLive.tint }, uR: { value: new THREE.Vector4(x0, x1, z0, z1) } },
              vertexShader: 'varying vec3 vP; varying vec3 vD;\nvoid main() { vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vD = w.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * w; }',
              fragmentShader: ['uniform sampler2D tS; uniform vec3 uT; uniform vec4 uR; varying vec3 vP; varying vec3 vD;',
                'void main() {',
                '  vec3 d = normalize(vD); float th = acos(clamp(d.y, -1.0, 1.0)) / ' + DOME_THETA.toFixed(6) + ';',
                '  vec3 sky = textureLod(tS, vec2(fract(atan(d.z, -d.x) / 6.2831853 + 1.0), clamp(th, 0.0, 1.0)), 1.0).rgb * uT;',
                '  float f = pow(1.0 - clamp(d.y, 0.0, 1.0), 4.0);',
                '  vec3 c = sky * vec3(0.40, 0.44, 0.47) * (1.0 - 0.55 * f) + vec3(0.040, 0.037, 0.034) * f;',
                '  vec2 q = min(vP.xz - uR.xz, uR.yw - vP.xz) - vec2(0.045, 0.035); float e = min(q.x, q.y);',      // (metres in from the black band's edge)
                '  vec2 h = fract(vP.xz * 90.0) - 0.5; float dot_ = smoothstep(0.0, 0.10, length(h) - 0.42 * clamp(1.0 - (e - 0.012) / 0.045, 0.0, 1.0));',
                '  c *= smoothstep(0.004, 0.014, e) * mix(1.0, 0.25 + 0.75 * dot_, step(e, 0.057));',
                '  gl_FragColor = vec4(c + vec3(0.0035), 1.0);',
                '  #include <colorspace_fragment>',
                '}'].join('\n') });
            mats.push(rm); const rp = yard.roofPane = new THREE.Mesh(g, rm); rp.visible = false; rp.castShadow = rp.receiveShadow = false; rp.onBeforeRender = () => { rm.uniforms.tS.value = domeLive.mat && domeLive.mat.map; }; m.add(rp); }
          /* the story's two things in the model's cab: the garland under ITS mirror (measured off the file: the mirror's
             middle at x 0.06, y 1.66, z −0.61, angled to the driver), the rain on ITS windscreen (the glass from y 1.25 at
             z −1.38 to y 1.78 at z −0.55: 57° back, its middle 1 cm inside the glass) */
          if (cab.garland) cab.garland.position.set(0.05, 1.62, -0.6);
          if (cab.ws) { const th = Math.atan2(0.83, 0.53); cab.ws.geometry.dispose(); cab.ws.geometry = new THREE.PlaneGeometry(1.42, 0.92);
            cab.ws.rotation.set(th, 0, 0); cab.ws.position.set(0, 1.515 - 0.012 * Math.sin(th), -0.965 + 0.012 * Math.cos(th)); }
          cabSync();
        }).catch(err => { console.warn('e4pickup failed to load', err); if (ctx.loadFail) ctx.loadFail('e4pickup', err); }); }

      /* ---- puddles: the storm's sky again, in the ruts of the yard and the lane */
      { const r = rng(4701);
        const pud = [[-1.2, 4.2, 1.3, 0.6], [1.6, 6.4, 0.9, 0.45], [-0.4, 11.5, 1.5, 0.7], [5.6, 2.4, 1.1, 0.5], [-4.2, -0.6, 0.8, 0.4], [3.6, -5.2, 1.0, 0.5], [-2.0, 9.4, 0.7, 0.35], [1.2, 12.6, 1.2, 0.55]];
        const wet = B({ map: tGlowY, color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false });
        for (const [px, pz, rx, rz] of pud) {
          const d = flat(rx * 3.0, rz * 3.0, wet); d.rotation.x = -Math.PI / 2; d.position.set(px, 0.006, pz);
          const g = new THREE.CircleGeometry(1, 20); g.rotateX(-Math.PI / 2);
          const P = g.attributes.position; for (let i = 1; i < P.count; i++) { const k = 0.8 + r() * 0.35; P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); }
          const pm = new THREE.Mesh(g, puddle); pm.scale.set(rx, 1, rz); pm.position.set(px, 0.012, pz); pm.rotation.y = r() * 3; pm.userData.dyn = true; C.add(pm);
        }
      }
      /* ---- the worn ways: darker, packed earth where the feet and the tyres go — gate to sala, sala to the room's door,
         the house's stair to the sala, the gate to the cars (a yard's one flat red is what made it read as a carpet) */
      { const worn = B({ map: tGlowY, color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false });
        const way = (x0, z0, x1, z1, w) => { const L = Math.hypot(x1 - x0, z1 - z0); const d = flat(w, L + w, worn); d.rotation.set(-Math.PI / 2, 0, Math.atan2(-(x1 - x0), -(z1 - z0))); d.position.set((x0 + x1) / 2, 0.004, (z0 + z1) / 2); };
        way(0, 9.4, 0, 1.0, 2.8); way(1.8, -1.6, RDOOR.x - 0.4, RDOOR.z + 1.4, 1.7); way(-2.2, -1.4, CMP.HOUSE.verX + 2.4, -6.0, 1.5);
        way(0.6, 7.8, 8.6, 5.0, 2.4); way(-1.6, 1.0, CMP.SPIRIT.x + 0.6, CMP.SPIRIT.z - 0.4, 1.1); }
      /* LERSI CHIN'S YARD AS SUCH A COUNTRY COMPOUND REALLY IS (1 Jan 2027, Chad's R391 and R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad"; R363). Modelled whole from photographs (masters/up/e4c1/yard/yard.py): the red earth with its trodden ways, ruts and wet, the teak house of framed boards
         under its hollowed tiled gable, the sala with its rafters and slatted benches under red iron, the concrete room with its barred louvres, the gate and the folded iron leaves, the wall and the wire, the spirit house, the shelter, the road with its slotted poles. Every one stands where his stood; his sign, water, rice, trees, the tree's dresses and its shelf,
         the cars, the washing, the hammock, the mat, the screen, the fan, the curtain and the wires stay as he gave them (hisOwn); what stood for the rest is laid aside, never taken out, and comes back if the file never lands. The room's outside is a place of its own, under his roomShell: it is set aside with it while he is inside.
         Its sun and its sky are the chapter's own as they burn on that frame (yardHour), against the arrival's */
      { const keep = (o) => o.userData.dyn || !o.visible || stay.has(o) || !(o.isMesh || o.isInstancedMesh), shell = yard.roomShell, was = yard.was = new THREE.Group(), wasR = yard.wasR = new THREE.Group(); was.name = 'yardWas'; wasR.name = 'roomWas'; was.userData.dyn = wasR.userData.dyn = true;
        for (const o of C.children.slice()) if (!keep(o)) was.add(o);
        for (const o of shell.children.slice()) if (!keep(o)) wasR.add(o);
        C.add(was); shell.add(wasR);
        if (ctx.props && ctx.props.place) { const how = { hours: true, sun: [-30, 9, 14], warm: YARDLIT.warm, gain: 1, power: YARDLIT.power, top: 1.9, who: 0.6, film: YARDLIT.film };
          ctx.props.place(C, 'ph_yard', { ...how, paints: { earth: [1, 0.66, 0.47], track: [1, 0.54, 0.31], verge: [0.58, 0.60, 0.25], asphalt: [0.30, 0.27, 0.20], grass: [0.82, 1.02, 0.35] },      /* (HIS RED EARTH, 2 Jan 2027, R360: under a blue sky the modelled ground had gone mauve: brought to his own, 77 44 34 near the lens after the rain, by measure on his pictures) */ light: ['ph_yarda', 'ph_yardb'], shade: 'ph_yards', env: 'ph_yardenv', with: () => [was], then: (g, U) => { yardU.push(U); yardHour(true); U.follow = () => yardHour(); } });
          ctx.props.place(shell, 'ph_yroom', { ...how, light: ['ph_yrooma'], shade: 'ph_yrooms', env: 'ph_yroomenv', with: () => [wasR], then: (g, U) => { yardU.push(U); yardHour(true); } }); } }
    }
    /* the modelled yard's hour: how much of each colour of the sky's light and of the sun stands now against the arrival (YARD0, the hour it was lit at), read off the chapter's own two lamps */
    const yardU = [], YARDLIT = { warm: [1, 0.74, 0.46], power: 1.46, film: 1.25, sun: 0.9 }, YARDHOURS = [[0.95, 0.50, [0.95, 0.90, 0.85]], [0.82, 0.68, [0.95, 0.92, 0.88]], [0.58, 1.32, [0.62, 0.68, 0.76]], [0.86, 1.22, [0.80, 0.92, 0.88]], [1.0, 0.53, [0.95, 0.90, 0.85]]];      // (how strong his sky burns, how blue it is: the level of each colour)
    let yardWas = '', yardSky = null, yardKey = null;
    function yardHour(force) {
      if (!yardU.length) return;
      if (!yardSky) { let r = worldC; while (r.parent) r = r.parent; r.traverse(q => { if (q.isHemisphereLight && !yardSky) yardSky = q; if (q.isDirectionalLight && !yardKey) yardKey = q; }); if (!yardSky || !yardKey) return; }
      const h = yardSky, k = yardKey, sig = [h.color.r, h.color.g, h.color.b, h.intensity, k.color.r, k.color.g, k.color.b, k.intensity].map(v => v.toFixed(3)).join(); if (sig === yardWas && !force) return; yardWas = sig;
      const s = [k.color.r * k.intensity / 1.25, k.color.g * k.intensity / 0.674, k.color.b * k.intensity / 0.2435], q = h.color.b / Math.max(0.01, h.color.r);
      /* (each of his hours has its level and its colour here, read off his own pictures of 26 December beside these, and eases into the next as his sky does: YARDHOURS) */
      const amb = [0, 0, 0]; let W = 0; for (const [i9, q9, c] of YARDHOURS) { const d = (h.intensity - i9) * (h.intensity - i9) * 4 + (q - q9) * (q - q9) + 1e-5, w = 1 / (d * d); W += w; c.forEach((v, n) => { amb[n] += v * w; }); } const low = Math.min(1, h.intensity / 0.5);
      for (const U of yardU) { U.hour({ amb: amb.map(v => v / W * low), sun: 1, night: 0, lamps: 1 }); U.sc.value.x *= s[0] * YARDLIT.sun; U.sc.value.y *= s[1] * YARDLIT.sun; U.sc.value.z *= s[2] * YARDLIT.sun; }
    }

    /* a motorbike (an underbone, the country's workhorse): two wheels, the frame, a seat, the bars, a basket */
    function buildMotorbike(x, z, ry) {
      const G = new THREE.Group(); G.position.set(x, 0, z); G.rotation.y = ry; worldC.add(G);
      const mT = M({ color: 0x1a1a1a, roughness: 0.8 }), mB = M({ color: 0xa81c20, roughness: 0.35, metalness: 0.2 }), mC = M({ color: 0x9a9ea2, roughness: 0.3, metalness: 0.8 });
      for (const zz of [-0.62, 0.62]) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 8, 20), mT); w.position.set(0, 0.3, zz); w.rotation.y = Math.PI / 2; G.add(w);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 12), mC); hub.rotation.z = Math.PI / 2; hub.position.set(0, 0.3, zz); G.add(hub); }
      const add = (g, m, px, py, pz, rx = 0) => { const o = new THREE.Mesh(g, m); o.position.set(px, py, pz); o.rotation.x = rx; o.castShadow = !LOW; G.add(o); return o; };
      add(new THREE.BoxGeometry(0.22, 0.32, 0.7), mB, 0, 0.5, -0.05);
      add(new THREE.BoxGeometry(0.26, 0.09, 0.6), M({ color: 0x1a1a1a, roughness: 0.7 }), 0, 0.78, -0.22);
      add(new THREE.BoxGeometry(0.24, 0.42, 0.18), mB, 0, 0.68, 0.42, -0.35);
      add(new THREE.CylinderGeometry(0.014, 0.014, 0.62, 6), mC, 0, 1.0, 0.5).rotation.z = Math.PI / 2;
      add(new THREE.BoxGeometry(0.06, 0.6, 0.06), mC, 0, 0.62, 0.58, -0.35);
      add(new THREE.BoxGeometry(0.34, 0.2, 0.26), M({ color: 0x2a2a2a, roughness: 0.6 }), 0, 0.98, 0.72);
      solids.push(hidBox(0.6, 1.0, 1.7, x, 0.5, z, worldC));
      return G;
    }

    /* a car, built in code: a body extruded from its side profile, the glass inset in it (side windows, windscreen, rear
       glass), four wheels, lamps, a grille; a sedan, an SUV, or Pong's white double-cab pickup with its open tray.
       Generic, no maker's mark. It faces −z (its profile's +x is the nose). */
    function buildCar(kind, color) {
      const G = new THREE.Group();
      const mBody = M({ color, roughness: 0.3, metalness: 0.55 }), mGl = M({ color: 0x0c1014, roughness: 0.18, metalness: 0.0, emissive: 0xffffff, emissiveIntensity: 0.5, emissiveMap: carGlassSky() }),
            mT = M({ color: 0x161616, roughness: 0.85 }), mRim = M({ color: 0xa8acb0, roughness: 0.3, metalness: 0.8 }),
            mL = B({ color: 0xf0ead0 }), mR = B({ color: 0x8a1410 }), mBlk = M({ color: 0x1c1c1e, roughness: 0.6 });
      /* the side profile, x along the car (nose at +x), y up; the cabin's glass by its own corners */
      const PR = {
        pickup: { body: [[-2.62, 0.42], [-2.62, 1.0], [-0.95, 1.0], [-0.95, 1.8], [0.74, 1.82], [1.42, 1.13], [2.52, 1.0], [2.62, 0.45]],
                  side: [-0.86, 0.7, 1.14, 1.72], ws: [[0.78, 1.78], [1.38, 1.16]], rear: [[-0.93, 1.16], [-0.93, 1.74]], W: 1.82, wz: 1.72 },
        suv:    { body: [[-2.3, 0.42], [-2.32, 1.6], [-1.6, 1.72], [1.1, 1.72], [1.6, 1.1], [2.3, 0.98], [2.32, 0.45]],
                  side: [-1.5, 1.02, 1.12, 1.62], ws: [[1.14, 1.68], [1.56, 1.14]], rear: [[-2.3, 1.12], [-2.3, 1.58]], W: 1.8, wz: 1.42 },
        sedan:  { body: [[-2.25, 0.4], [-2.28, 0.88], [-1.6, 1.0], [-1.05, 1.42], [0.8, 1.44], [1.35, 0.98], [2.22, 0.86], [2.25, 0.42]],
                  side: [-1.0, 0.74, 0.98, 1.36], ws: [[0.84, 1.4], [1.3, 1.0]], rear: [[-1.56, 1.02], [-1.08, 1.38]], W: 1.76, wz: 1.42 }
      }[kind] || null;
      const P = PR.body, W = PR.W;
      const s = new THREE.Shape(); s.moveTo(P[0][0], P[0][1]); for (const q of P.slice(1)) s.lineTo(q[0], q[1]); s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
      g.translate(0, 0, -W / 2); g.rotateY(Math.PI / 2);
      const b = new THREE.Mesh(g, mBody); b.castShadow = !LOW; b.receiveShadow = true; G.add(b);
      const at = (px) => -px;                                                  // the profile's x → the car's z
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); G.add(o); return o; };
      /* the side glass: one block a hair wider than the body, so it shows as a window on both flanks */
      const glass = [];                              // (the cabin hides these: from inside, a slab of tinted glass is a wall)
      { const [x0, x1, y0, y1] = PR.side; glass.push(add(new THREE.BoxGeometry(W + 0.12, y1 - y0, x1 - x0), mGl, 0, (y0 + y1) / 2, at((x0 + x1) / 2))); }
      /* the windscreen and the rear glass: thin slabs laid on their slopes */
      const slab = (pa, pb) => { const L = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]); const o = add(new THREE.BoxGeometry(W - 0.12, 0.02, L), mGl, 0, (pa[1] + pb[1]) / 2 + 0.03, at((pa[0] + pb[0]) / 2)); o.rotation.x = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]); return o; };
      glass.push(slab(PR.ws[0], PR.ws[1]));
      if (kind === 'pickup') glass.push(add(new THREE.BoxGeometry(W - 0.3, PR.rear[1][1] - PR.rear[0][1], 0.02), mGl, 0, (PR.rear[0][1] + PR.rear[1][1]) / 2, at(PR.rear[0][0]) + 0.012));
      else glass.push(slab(PR.rear[0], PR.rear[1]));
      if (kind === 'pickup') {                       // the open tray: its floor, dark, under the sides of the body
        add(new THREE.BoxGeometry(W - 0.14, 0.04, 1.6), mBlk, 0, 0.98, at(-1.78));
        add(new THREE.BoxGeometry(W - 0.14, 0.4, 0.04), mBlk, 0, 0.82, at(-2.58));
      }
      for (const px of [PR.wz, -PR.wz]) for (const x of [-W / 2 + 0.06, W / 2 - 0.06]) {
        const w = add(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 18), mT, x, 0.36, at(px)); w.rotation.z = Math.PI / 2;
        const r = add(new THREE.CylinderGeometry(0.21, 0.21, 0.27, 12), mRim, x, 0.36, at(px)); r.rotation.z = Math.PI / 2;
      }
      const nose = P[P.length - 1][0] + 0.03, tail = P[0][0] - 0.03;
      for (const x of [-0.62, 0.62]) {
        add(new THREE.BoxGeometry(0.36, 0.12, 0.04), mL, x, kind === 'sedan' ? 0.76 : 0.88, at(nose));
        add(new THREE.BoxGeometry(0.2, 0.18, 0.04), mR, x * 1.14, kind === 'pickup' ? 0.86 : 0.86, at(tail));
      }
      add(new THREE.BoxGeometry(0.9, 0.24, 0.04), M({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.6 }), 0, kind === 'sedan' ? 0.62 : 0.72, at(nose + 0.01));
      for (const x of [-W / 2 - 0.04, W / 2 + 0.04]) add(new THREE.BoxGeometry(0.1, 0.08, 0.14), mBlk, x, PR.side[2] + 0.02, at(PR.side[1] + 0.12));   // the mirrors
      /* what a car is read by up close (the first photograph of the pickup beside the spawn was a white box): bumpers,
         black arches over the wheels, the doors' lines and handles, the plates — a Thai plate, black on white, its
         province under the number (generic numbers) */
      const mBump = kind === 'pickup' ? M({ color: 0x4a4c50, roughness: 0.45, metalness: 0.5 }) : mBody;
      add(new THREE.BoxGeometry(W + 0.08, 0.2, 0.18), mBump, 0, 0.52, at(nose) - 0.03);
      add(new THREE.BoxGeometry(W + 0.08, 0.2, 0.16), mBump, 0, 0.52, at(tail) + 0.03);
      const arch = new THREE.RingGeometry(0.37, kind === 'pickup' ? 0.47 : 0.42, 18, 1, 0, Math.PI);
      for (const px of [PR.wz, -PR.wz]) for (const sx of [-1, 1]) { const a = add(arch, mBlk, sx * (W / 2 + 0.054), 0.36, at(px)); a.rotation.y = sx * Math.PI / 2; }
      const seams = { pickup: [0.74, -0.12, -0.93], suv: [1.05, -0.1, -1.35], sedan: [0.75, -0.25, -1.05] }[kind], sh = PR.side[2] - 0.5;
      for (const px of seams) for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.006, sh, 0.012), mBlk, sx * (W / 2 + 0.052), 0.5 + sh / 2, at(px));
      for (let i = 1; i < seams.length; i++) for (const sx of [-1, 1]) add(new THREE.BoxGeometry(0.02, 0.03, 0.14), mRim, sx * (W / 2 + 0.06), PR.side[2] - 0.1, at(seams[i] + 0.16));
      if (kind === 'pickup') { for (const y of [0.66, 0.76]) add(new THREE.BoxGeometry(0.86, 0.025, 0.02), mRim, 0, y, at(nose + 0.035)); }
      { const pm = M({ map: tex(makePlate(THREE, cnv, kind === 'pickup' ? 'บข 4821' : kind === 'suv' ? 'กค 7316' : '2กษ 590', kind === 'pickup' ? 'กรุงเทพมหานคร' : 'ขอนแก่น')), roughness: 0.5 });
        const fp = add(new THREE.PlaneGeometry(0.34, 0.11), pm, 0, 0.52, at(nose) - 0.125); fp.rotation.y = Math.PI;
        add(new THREE.PlaneGeometry(0.34, 0.11), pm, 0, 0.52, at(tail) + 0.115); }
      G.userData.glass = glass;
      return G;
    }

    /* ============================================== THE RICE COUNTRY'S GREEN (CP5, S46)
       This chapter's own kits, each kind one metre tall at scale 1, planted by the engine's stand machinery (the same
       dealing, instancing, per-tree culling, `lowKeep` and `planted` record as Chad's four trees): the sugar palm in two
       ages, the banana, the bamboo clump, three broadleaf crowns (the takhian, the rain tree, a mango), a clump of young
       rice. Built here in code until Chad's models land (E4-MODELS). Foliage cards carry normals that point out of the
       crown, so a crown is lit as a volume, not as a pile of planes. */
    /* (v24.14) A KIT FROM CHAD'S MODELS: each file is one kind, already baked to the one-metre contract (tools/preptree.mjs),
       turned into the engine's parts the way its own treeKit turns Chad's first trees (v6.15): every mesh a part at its
       place in the file, foliage known by its material's cut-out (v6.16). If any file fails, the stand takes the code-built
       kit instead, whole — never half of one and half of the other */
    function modelKit(keys, fallback, o2 = {}) {
      return Promise.all(keys.map(k => parseOnce(k).then(({ scene: sc }) => {
        const parts = []; sc.updateMatrixWorld(true);
        sc.traverse(o => { if (!o.isMesh) return; const mt = o.material;
          /* (v24.26, Chad: "The tree leaves look off too", and "looks like it has missing textures") a generated tree's
             crown is a closed shell of shards: made one-sided at prep, the share of it whose back faces the lens was culled
             and read as holes (mango 18.8 %, rain tree 3.0 %, bamboo 2.2 %), and its roughness sheet (0.46 on average)
             shone like plastic. Both faces drawn, and the sheet lifted to about 0.8 — until a real tree replaces each */
          if (o2.twoSided && mt && !mt.__twoSided) { mt.side = THREE.DoubleSide; mt.__twoSided = true; }
          if (o2.rough && mt && !mt.__rough && 'roughness' in mt) { mt.roughness = Math.min(2.5, mt.roughness * o2.rough); mt.__rough = true; }
          /* (v24.36) `level`: of a two-level file (tools/lodpair.mjs, tools/planarfar.mjs: nodes <name>_near and
           <name>_far), only that level's meshes; a one-level file gives all of its meshes, as before */
        if (o2.level) { let lv = null; for (let a = o; a && !lv; a = a.parent) { const mm = /_(near|far)$/.exec(a.name || ''); if (mm) lv = mm[1]; }
          if (lv && lv !== o2.level) return; }
        parts.push({ geo: o.geometry, mat: mt, m: o.matrixWorld.clone(), leaf: !!(mt && (mt.alphaTest > 0 || mt.transparent)) }); });
        return parts.length ? parts : null;
      }).catch(err => { console.warn(k + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(k, err); return null; })))
        .then(kinds => kinds.every(Boolean) ? kinds : fallback);
    }
    function buildVegetation() {
      const I = new THREE.Matrix4();
      const kgeo = (g) => { yard.kitGeos.push(g); return g; };
      const kmat = (o) => { const m = new THREE.MeshStandardMaterial(o); yard.kitMats.push(m); return m; };
      const tFan = tex(makePalmFan(THREE, cnv)), tBark = tex(makePalmBark(THREE, cnv)); tBark.repeat.set(1, 7);
      const tBan = tex(makeBananaLeaf(THREE, cnv)), tBam = tex(makeBambooSpray(THREE, cnv)), tTB = tex(makeTreeBark(THREE, cnv)); tTB.repeat.set(2, 4);
      const tLeafA = tex(makeLeafCluster(THREE, cnv, 4711)), tLeafB = tex(makeLeafCluster(THREE, cnv, 4713, [58, 98, 34])), tLeafC = tex(makeLeafCluster(THREE, cnv, 4715, [40, 78, 34]));
      const tRiceC = tex(makeRiceClump(THREE, cnv));
      const mBark = kmat({ map: tBark, roughness: 0.95 }), mFan = kmat({ map: tFan, roughness: 0.8, alphaTest: 0.4, side: THREE.DoubleSide });
      const mStem = kmat({ color: 0x6a7a3a, roughness: 0.8 }), mBan = kmat({ map: tBan, roughness: 0.65, alphaTest: 0.4, side: THREE.DoubleSide });
      const mCulm = kmat({ color: 0x8a943e, roughness: 0.6 }), mSpray = kmat({ map: tBam, roughness: 0.8, alphaTest: 0.4, side: THREE.DoubleSide });
      const mTrunk = kmat({ map: tTB, roughness: 0.95 });
      const mLeafA = kmat({ map: tLeafA, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide }), mLeafB = kmat({ map: tLeafB, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide }),
            mLeafC = kmat({ map: tLeafC, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide });
      const mRiceC = kmat({ map: tRiceC, roughness: 0.9, alphaTest: 0.38, side: THREE.DoubleSide });
      const V = THREE.Vector3, Y = new V(0, 1, 0);
      /* a buffer from flat arrays */
      const geoOf = (P, N, U, IDX) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(U), 2)); g.setIndex(IDX); g.computeBoundingSphere(); return kgeo(g); };
      /* a foliage card: four corners, normals out of `ctr` */
      const card = (B, a, b, c, d, ua, ub, ctr) => {
        const o = B.P.length / 3;
        for (const [p, uv] of [[a, [ua[0], ua[1]]], [b, [ub[0], ua[1]]], [c, [ub[0], ub[1]]], [d, [ua[0], ub[1]]]]) {
          B.P.push(p.x, p.y, p.z); const n = p.clone().sub(ctr).normalize(); n.y = n.y * 0.6 + 0.4; n.normalize(); B.N.push(n.x, n.y, n.z); B.U.push(uv[0], uv[1]);
        }
        B.I.push(o, o + 1, o + 2, o, o + 2, o + 3);
      };
      /* ---- the sugar palm: a tall dark ringed trunk, a ball of stiff fans, the dead ones hanging under them */
      const palm = (seed, o) => {
        const r = rng(seed);
        const tg = kgeo(new THREE.CylinderGeometry(o.rTop, o.rBot, o.trunk, 7, 8, true)); tg.translate(0, o.trunk / 2, 0);
        const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = y / o.trunk; P.setX(i, P.getX(i) * (1 + 0.18 * Math.exp(-((k - 0.08) ** 2) / 0.004)) + o.bend * k * k); P.setZ(i, P.getZ(i) * (1 + 0.18 * Math.exp(-((k - 0.08) ** 2) / 0.004))); }
        tg.computeVertexNormals();
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(o.bend, o.trunk + 0.012, 0);
        const fan = (d, len, dead) => {
          let t1 = new V().crossVectors(d, Y); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0); t1.normalize();
          const roll = (r() - 0.5) * 1.0, t2 = new V().crossVectors(d, t1).normalize();
          t1.multiplyScalar(Math.cos(roll)).addScaledVector(t2, Math.sin(roll)).normalize();
          const nrm = new V().crossVectors(t1, d).normalize();
          const base = ctr.clone().addScaledVector(d, o.pet * (0.8 + r() * 0.4));
          const tip = base.clone().addScaledVector(d, len), fold = nrm.clone().multiplyScalar(len * 0.12);
          const A = base.clone().addScaledVector(t1, -len), Bq = base.clone().addScaledVector(t1, len), Cq = tip.clone().addScaledVector(t1, len), D = tip.clone().addScaledVector(t1, -len);
          const M0 = base.clone(), M1 = tip.clone().add(fold);
          A.addScaledVector(d, -len * 0.0); Cq.addScaledVector(nrm, -len * 0.08); D.addScaledVector(nrm, -len * 0.08);
          const u0 = dead ? 0.5 : 0, u1 = dead ? 1 : 0.5, um = (u0 + u1) / 2;
          card(B, A, M0, M1, D, [u0, 0.02], [um, 1], ctr); card(B, M0, Bq, Cq, M1, [um, 0.02], [u1, 1], ctr);
        };
        for (let i = 0; i < o.n; i++) {
          const el = Math.asin(Math.sin(o.elMin) + (Math.sin(o.elMax) - Math.sin(o.elMin)) * r()), az = i * 2.39996 + r() * 0.5;   // even over the sphere's band
          fan(new V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), o.len * (0.85 + r() * 0.3), false);
        }
        for (let i = 0; i < o.dead; i++) { const el = -1.05 - r() * 0.35, az = r() * Math.PI * 2; fan(new V(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)), o.len * 0.75, true); }
        return [{ geo: tg, mat: mBark, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mFan, m: I, leaf: true }];
      };
      const palmKit = [palm(4721, { trunk: 0.9, rTop: 0.015, rBot: 0.021, bend: 0.03, n: 40, dead: 7, len: 0.088, pet: 0.06, elMin: -0.7, elMax: 1.5 }),
                       palm(4723, { trunk: 0.86, rTop: 0.017, rBot: 0.024, bend: -0.04, n: 34, dead: 5, len: 0.094, pet: 0.06, elMin: -0.6, elMax: 1.5 }),
                       palm(4725, { trunk: 0.66, rTop: 0.026, rBot: 0.034, bend: 0.02, n: 30, dead: 4, len: 0.13, pet: 0.075, elMin: -0.45, elMax: 1.5 })];
      /* ---- the banana: a short trunk and broad torn leaves arching out and drooping */
      const banana = (seed) => {
        const r = rng(seed);
        const sg = kgeo(new THREE.CylinderGeometry(0.04, 0.055, 0.44, 7, 1, true)); sg.translate(0, 0.22, 0);
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, 0.55, 0);
        for (let k = 0; k < 8; k++) {
          const az = k * 2.39996 + r() * 0.4, dir = new V(Math.cos(az), 0, Math.sin(az)), side = new V(-dir.z, 0, dir.x);
          const L = 0.5 + r() * 0.22, rise = 0.32 + r() * 0.18, droop = 0.42 + r() * 0.2, y0 = 0.4 + r() * 0.06, segs = 8, o0 = B.P.length / 3;
          for (let s = 0; s <= segs; s++) {
            const t = s / segs, c = new V(0, y0, 0).addScaledVector(dir, 0.03 + t * L); c.y += rise * t - droop * t * t;
            const w = 0.11 * Math.pow(Math.sin(Math.min(1, t * 1.12 + 0.04) * Math.PI), 0.55);
            for (const sd of [-1, 1]) {
              const p = c.clone().addScaledVector(side, sd * w); p.y -= w * 0.28;
              B.P.push(p.x, p.y, p.z); const n = new V(0, 1, 0).addScaledVector(side, -sd * 0.3).normalize(); B.N.push(n.x, n.y, n.z); B.U.push(sd < 0 ? 0 : 1, t);
            }
            if (s) { const a = o0 + (s - 1) * 2; B.I.push(a, a + 1, a + 3, a, a + 3, a + 2); }
          }
        }
        return [{ geo: sg, mat: mStem, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mBan, m: I, leaf: true }];
      };
      const bananaKit = [banana(4731), banana(4733)];
      /* ---- the bamboo clump: culms leaning out of one root, sprays of narrow leaves along their tops */
      const bamboo = (seed) => {
        const r = rng(seed), culmGeos = [], B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, 0.62, 0);
        for (let k = 0; k < 12; k++) {
          const az = r() * Math.PI * 2, lean = 0.05 + r() * 0.24, h = 0.72 + r() * 0.28, base = new V(Math.cos(az) * 0.03, 0, Math.sin(az) * 0.03);
          const out = new V(Math.cos(az), 0, Math.sin(az)), top = base.clone().addScaledVector(out, Math.sin(lean) * h + 0.08 * h).setY(h * Math.cos(lean));
          const mid = base.clone().addScaledVector(out, Math.sin(lean) * h * 0.35).setY(h * 0.55);
          const curve = new THREE.QuadraticBezierCurve3(base, mid, top);
          culmGeos.push(new THREE.TubeGeometry(curve, 6, 0.0055, 5, false));
          for (let j = 0; j < 6; j++) {
            const t = 0.42 + j * 0.1, p = curve.getPoint(Math.min(1, t)), s = 0.08 + r() * 0.06;
            const a1 = r() * Math.PI, t1 = new V(Math.cos(a1), 0, Math.sin(a1)), up = new V(0, 1, 0);
            const c0 = p.clone().addScaledVector(t1, -s).addScaledVector(up, -s * 0.5), c1 = p.clone().addScaledVector(t1, s).addScaledVector(up, -s * 0.5);
            card(B, c0, c1, c1.clone().addScaledVector(up, s * 1.4), c0.clone().addScaledVector(up, s * 1.4), [0, 0], [1, 1], ctr);
            const t2 = new V(-t1.z, 0, t1.x), d0 = p.clone().addScaledVector(t2, -s).addScaledVector(up, -s * 0.5), d1 = p.clone().addScaledVector(t2, s).addScaledVector(up, -s * 0.5);
            card(B, d0, d1, d1.clone().addScaledVector(up, s * 1.4), d0.clone().addScaledVector(up, s * 1.4), [0, 0], [1, 1], ctr);
          }
        }
        /* the culms into one geometry */
        let nv = 0, ni = 0; for (const g of culmGeos) { nv += g.attributes.position.count; ni += g.index.count; }
        const CP = [], CN = [], CU = [], CI = []; let off = 0;
        for (const g of culmGeos) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { CP.push(p.getX(i), p.getY(i), p.getZ(i)); CN.push(n.getX(i), n.getY(i), n.getZ(i)); CU.push(u.getX(i), u.getY(i)); } for (let i = 0; i < g.index.count; i++) CI.push(g.index.getX(i) + off); off += p.count; g.dispose(); }
        void nv; void ni;
        return [{ geo: geoOf(CP, CN, CU, CI), mat: mCulm, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mSpray, m: I, leaf: true }];
      };
      const bambooKit = [bamboo(4741), bamboo(4743)];
      /* ---- the broadleaf: a trunk (buttressed, for the takhian), limbs, and a crown of leaf clusters in its own shape */
      const broadleaf = (seed, o, mLeaf) => {
        const r = rng(seed);
        const tg = kgeo(new THREE.CylinderGeometry(o.rTop, o.rBot, o.trunk, 9, 6, true)); tg.translate(0, o.trunk / 2, 0);
        const P = tg.attributes.position; for (let i = 0; i < P.count; i++) { const k = P.getY(i) / o.trunk, fl = 1 + (o.flare || 0) * Math.exp(-k * 9); P.setX(i, P.getX(i) * fl + o.lean * k * k); P.setZ(i, P.getZ(i) * fl); }
        tg.computeVertexNormals();
        const parts = [tg];
        for (let k = 0; k < o.limbs; k++) {
          const az = k / o.limbs * Math.PI * 2 + r() * 0.5, y0 = o.trunk * (0.7 + r() * 0.25), out = new V(Math.cos(az), 0, Math.sin(az));
          const a = new V(o.lean * 0.6, y0, 0), b = a.clone().addScaledVector(out, o.cr * (0.45 + r() * 0.3)).setY(o.cy + (r() - 0.3) * o.ch * 0.6);
          parts.push(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).setY(y0 + (b.y - y0) * 0.8), b), 4, o.rTop * 0.55, 5, false));
        }
        const LP = [], LN = [], LU = [], LI = []; let off = 0;
        for (const g of parts) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { LP.push(p.getX(i), p.getY(i), p.getZ(i)); LN.push(n.getX(i), n.getY(i), n.getZ(i)); LU.push(u.getX(i), u.getY(i)); } for (let i = 0; i < g.index.count; i++) LI.push(g.index.getX(i) + off); off += p.count; if (g !== tg) g.dispose(); }
        const B = { P: [], N: [], U: [], I: [] }, ctr = new V(o.lean, o.cy, 0);
        for (let k = 0; k < o.cards; k++) {
          const u1 = r() * 2 - 1, th = r() * Math.PI * 2, rr = Math.cbrt(r()) * 0.92, s1 = Math.sqrt(1 - u1 * u1);
          const p = new V(o.lean + Math.cos(th) * s1 * o.cr * rr, o.cy + u1 * o.ch * rr, Math.sin(th) * s1 * o.cr * rr);
          const s = o.card * (0.75 + r() * 0.5), a1 = r() * Math.PI, t1 = new V(Math.cos(a1), 0, Math.sin(a1)), t2 = new V(-t1.z, 0, t1.x), tilt = (r() - 0.5) * 0.8;
          const up = new V(0, Math.cos(tilt), Math.sin(tilt));
          for (const tt of [t1, t2]) {
            const c0 = p.clone().addScaledVector(tt, -s).addScaledVector(up, -s), c1 = p.clone().addScaledVector(tt, s).addScaledVector(up, -s);
            card(B, c0, c1, c1.clone().addScaledVector(up, 2 * s), c0.clone().addScaledVector(up, 2 * s), [0, 0], [1, 1], ctr);
          }
        }
        return [{ geo: geoOf(LP, LN, LU, LI), mat: mTrunk, m: I, leaf: false }, { geo: geoOf(B.P, B.N, B.U, B.I), mat: mLeaf, m: I, leaf: true }];
      };
      const broadKit = [broadleaf(4751, { trunk: 0.62, rTop: 0.016, rBot: 0.03, flare: 1.4, lean: 0.02, limbs: 6, cy: 0.74, cr: 0.21, ch: 0.24, cards: 120, card: 0.07 }, mLeafA),   // the takhian: tall, a high narrow crown
                        broadleaf(4753, { trunk: 0.38, rTop: 0.03, rBot: 0.05, flare: 0.5, lean: -0.03, limbs: 7, cy: 0.66, cr: 0.62, ch: 0.2, cards: 150, card: 0.11 }, mLeafB), // the rain tree: a wide low umbrella
                        broadleaf(4755, { trunk: 0.32, rTop: 0.035, rBot: 0.05, flare: 0.4, lean: 0.02, limbs: 5, cy: 0.62, cr: 0.42, ch: 0.34, cards: 120, card: 0.12 }, mLeafC)]; // the mango: round and dense
      /* ---- young rice: two cards crossed, the blades fanning out of the water */
      const riceG = (() => { const B = { P: [], N: [], U: [], I: [] }, ctr = new V(0, -2, 0);
        for (const a of [0, Math.PI / 2]) { const t = new V(Math.cos(a), 0, Math.sin(a)); const c0 = new V().addScaledVector(t, -0.45), c1 = new V().addScaledVector(t, 0.45); card(B, c0, c1, c1.clone().setY(1), c0.clone().setY(1), [0, 0], [1, 1], ctr); }
        return geoOf(B.P, B.N, B.U, B.I); })();
      const riceKit = [[{ geo: riceG, mat: mRiceC, m: I, leaf: true }]];

      /* ---- WHERE THEY STAND */
      const r = rng(4761), WY = CMP.WATER_Y;
      const inCompound = (x, z) => x > -22 && x < 20 && z > -19 && z < 13.6;
      const onRoad = (z) => z > 14.2 && z < 27.6;
      /* palms: along the bunds and scattered on them, out to the edge of the water; and the compound's own */
      const palms = [
        { x: -18.2, z: -14.6, h: 15, kind: 0, always: true }, { x: 16.4, z: -14.2, h: 13.5, kind: 1, always: true },
        { x: -18.6, z: 6.6, h: 12, kind: 0, always: true }, { x: 16.8, z: 9.2, h: 16, kind: 0, always: true },
        { x: -5.8, z: 13.8, h: 9, kind: 2, always: true }, { x: 6.2, z: 12.8, h: 14, kind: 1, always: true },
        { x: -19.8, z: -4.0, h: 11, kind: 2 }, { x: 18.6, z: -5.6, h: 7.5, kind: 2 }
      ];
      const bunds = [];
      for (const zz of [-32, -55, -80, 40, 62, 86]) bunds.push([-120, zz, 120, zz]);
      bunds.push([-60, -18.5, 60, -18.5]);
      for (const xx of [-24, -48, -74, -100, 22, 46, 70, 96]) { bunds.push([xx, -110, xx, -17]); bunds.push([xx, 27, xx, 110]); }
      for (const [x0, z0, x1, z1] of bunds) {
        const L = Math.hypot(x1 - x0, z1 - z0);
        for (let s = r() * 10; s < L; s += 13 + r() * 24) {
          const x = x0 + (x1 - x0) * s / L + (r() - 0.5) * 0.6, z = z0 + (z1 - z0) * s / L + (r() - 0.5) * 0.6;
          if (Math.hypot(x, z - 6) > 126 || inCompound(x, z) || onRoad(z)) continue;
          if (r() < 0.45) continue;
          palms.push({ x, z, y: WY + 0.1, h: 9 + r() * 10, kind: r() < 0.72 ? (r() < 0.5 ? 0 : 1) : 2 });
        }
      }
      for (const zz of [15.3, 26.7]) for (let x = -140; x < 140; x += 11 + r() * 16) {       // along the road's feet, for the drive in
        if (Math.abs(x) < 9 || Math.abs(x + 48) < 4 || Math.abs(x - 44.5) < 4) continue;
        palms.push({ x: x + (r() - 0.5) * 2, z: zz + (r() - 0.5) * 0.8, y: WY + 0.05, h: 10 + r() * 8, kind: r() < 0.75 ? (r() < 0.5 ? 0 : 1) : 2 });
      }
      for (let k = 0; k < 14; k++) {                         // the small groups out in the open paddies, two or three together
        const a = r() * Math.PI * 2, d = 30 + r() * 90, cx = Math.cos(a) * d, cz = 6 + Math.sin(a) * d;
        if (inCompound(cx, cz) || onRoad(cz)) continue;
        for (let j = 0; j < 1 + (r() * 3 | 0); j++) palms.push({ x: cx + (r() - 0.5) * 7, z: cz + (r() - 0.5) * 7, y: WY, h: 8 + r() * 11, kind: r() < 0.7 ? 0 : 2 });
      }
      /* (v24.14) CHAD'S PALMS — "Palm Trees" by ElectroNick (Sketchfab, CC BY 4.0): its two palms, each baked to the
         one-metre contract (tools/preptree.mjs), stand in all 117 of the places the code-built sugar palms stood. The near
         ones — the compound's own, everything within 40 m of the yard, and the road's where the drive in passes them — are
         every triangle (15,207 and 8,912); the fields' are the same two palms cut for their distance (about 5,000 each: a
         frond is a strip of cards, which a simplifier cannot take under two triangles). The spot's kind 0 and 1 are the
         two palms and the young kind 2 is the first again. The code-built kit is the fallback, used only if a file never
         lands (v4.7: a failed download costs a nicer tree, never the landscape) */
      const palmNear = (p) => p.always || Math.hypot(p.x, p.z) < 40 || (Math.abs(p.z - 21) < 7 && Math.abs(p.x) < 60);
      yard.stands.push(plantTrees(worldC, palms.filter(palmNear), { kit: modelKit(['e4palm1', 'e4palm2'], palmKit), seed: 21, lowKeep: 0.6, shadow: false }));
      yard.stands.push(plantTrees(worldC, palms.filter(p => !palmNear(p)), { kit: modelKit(['e4palm1far', 'e4palm2far'], palmKit), seed: 22, lowKeep: 0.5, shadow: false }));
      /* bananas: behind and beside the house, by the spirit house, behind the room */
      const bananas = [];
      const clump = (cx, cz, n, y = 0) => { for (let j = 0; j < n; j++) bananas.push({ x: cx + (r() - 0.5) * 2.2, z: cz + (r() - 0.5) * 2.0, y, h: 2.4 + r() * 1.5, kind: j % 2 }); };
      clump(-14.5, -12.3, 4); clump(-10.5, -12.4, 3); clump(-15.2, -2.0, 3); clump(-7.2, 6.6, 3); clump(12.8, -12.4, 3); clump(-15.0, 3.5, 2); clump(13.2, -1.0, 2);
      /* (v24.14) Chad's banana tree — "Banana Tree" by Garecra (Sketchfab, CC BY 4.0), baked to the contract with its own
         leaf cut-offs (preptree KEEPCUT); the code-built banana the fallback */
      yard.stands.push(plantTrees(worldC, bananas, { kit: modelKit(['e4banana'], bananaKit), seed: 23, lowKeep: 0.7, shadow: true }));
      /* bamboo at the back corners and the sides, outside the fence. (v24.19) The bamboo and the three broadleaves are
         generated models — a reference image of each on white (GPT Image, Higgsfield), checked, then Meshy's image-to-3D
         at its best settings and its remesh (Chad's workflow, 30 Oct 2026), prepared by tools/prepmeshy.mjs to the stand's
         one-metre contract with the trunk on the origin (masters/v24.19/make.sh); the code-built kits are the fallback,
         used only if a file never lands (v4.7) */
      yard.stands.push(plantTrees(worldC, [{ x: -17.6, z: -14.2, y: -0.15, h: 8.5, always: true }, { x: 15.8, z: -15.0, y: -0.15, h: 9.5, always: true },
                                            { x: 17.6, z: -2.4, y: -0.15, h: 7.5 }, { x: -18.4, z: 1.8, y: -0.15, h: 8 }], { kit: modelKit(['e4bamboo'], bambooKit, { twoSided: true, rough: 1.74 }), seed: 25, lowKeep: 0.6, shadow: false }));
      /* the takhian behind the sala, the rain tree over the cars, a mango by the house; rain trees along the road. The
         takhian's cloths and dresses are fitted to whichever trunk landed (yard.dressTakhian, the compound's) */
      const broadModel = modelKit(['e4takhian', 'e4raintree', 'e4mango'], broadKit, { twoSided: true, rough: 1.74 });
      broadModel.then(kinds => yard.dressTakhian && yard.dressTakhian(kinds && kinds[0]));
      /* (v24.27, Chad: "one of the trees have very blocky looking leaves") the yard's own rain tree and mango — the two he
         stands under — are Meshy's remesh of the same trees at 120k (masters/v24.19/make.sh): at 30k the remesher turned
         their crowns into big flat shards; at 120k they are leaves again. Kinds 3 and 4 of the same stand, so every tree's
         dealing (turn, lean, size) is the one it always had; the fields' six keep the 30k files (six of them at 120k would
         add 0.45 M triangles for trees 30-100 m away), and a spot whose file never lands keeps its 30k tree */
      const nearModel = Promise.all([broadModel, modelKit(['e4raintreehd', 'e4mangohd'], null, { twoSided: true, rough: 1.74 })])
        .then(([b, hd]) => b ? [...b, (hd && hd[0]) || b[1], (hd && hd[1]) || b[2]] : b);
      yard.stands.push(plantTrees(worldC, [{ x: CMP.TAKHIAN.x, z: CMP.TAKHIAN.z, h: 19, kind: 0, ry: 0.4, always: true },
                                            { x: CMP.RAINTREE.x, z: CMP.RAINTREE.z, h: 10.5, kind: 3, ry: 1.2, always: true },
                                            { x: CMP.MANGO.x, z: CMP.MANGO.z, h: 8, kind: 4, ry: 2.1, always: true },
                                            { x: -58, z: 29, y: WY, h: 11, kind: 3 }, { x: 31, z: 30, y: WY, h: 9, kind: 2 }, { x: 84, z: 29.5, y: WY, h: 12, kind: 1 },
                                            { x: -96, z: 30, y: WY, h: 10, kind: 2 }, { x: -30, z: -40, y: WY, h: 9, kind: 2 }, { x: 52, z: -46, y: WY, h: 10, kind: 1 }],
                                          { kit: nearModel, seed: 27, shadow: true }));
      /* (v24.19) two water buffalo standing in the paddy beside the road, for the opening film's huge wide (O5): its lens
         looks east along the dyke and holds them in the water on its left, on a phone's narrow frame too (about 7° off its
         axis, 43 m out); generated (a GPT Image reference on white, then Meshy's image-to-3D), standing still as a buffalo
         in a field does, the water to the hock */
      for (const [x, z, ry, sc] of [[-88, 12.4, 0.2, 1], [-83.6, 10.6, 2.75, 0.9]])
        parseOnce('e4buffalo').then(({ scene: bs }) => {
          if (!alive) return;
          const b = bs.clone(true); b.position.set(x, WY - 0.12, z); b.rotation.y = ry; b.scale.setScalar(sc);
          b.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
          worldC.add(b);
        }).catch(err => { console.warn('e4buffalo failed to load', err); if (ctx.loadFail) ctx.loadFail('e4buffalo', err); });
      /* young rice in rows on the near paddies, round the mound (the far paddies carry it in the water's own sheet) */
      const rice = [];
      const band = (x0, x1, z0, z1) => { for (let z = z0; z < z1; z += 0.62) for (let x = x0; x < x1; x += 0.55) { if (r() < 0.12) continue; rice.push({ x: x + (r() - 0.5) * 0.12, z: z + (r() - 0.5) * 0.1, y: WY - 0.02, h: 0.48 + r() * 0.12 }); } };
      band(-23, 21, -21.8, -16.6); band(-25, -19.6, -16.6, 12.6); band(17.6, 23, -16.6, 12.6); band(-23, -6.4, 12.4, 15.6); band(6.4, 23, 12.4, 15.6);
      yard.stands.push(plantTrees(worldC, rice, { kit: riceKit, seed: 29, lowKeep: 0.45, shadow: false }));
      /* v35.0 (31 Dec 2026, Chad's R363) · THE FIELDS THE ROAD GOES THROUGH. Their rice was a picture of green marks laid flat on the water, out to the horizon, and the road's bank a ramp with a
         blurred green on it: from the car, and from the lens that lies in the field as the pickup goes by, a patterned floor. Young rice stands in its rows now with the sky's water between them,
         whole plants where that lens passes, grass on the banks and on the dykes between the fields (src/props/rice.mjs); and the rain tree the lens goes behind is the yard's own full one. */
      if (ctx.props && ctx.props.rice) {
        const y9 = WY - 0.02, F9 = yard.rice, not = [[-58, 29, 2.7], [31, 30, 1.6], [84, 29.5, 2.4], [-96, 30, 1.6], [-88, 12.4, 1.1], [-83.6, 10.6, 1.1]].map(([x, z, q]) => [x - q, z - q, x + q, z + q]);
        for (const [x0, z0, x1, z1] of yard.bunds) if (Math.abs(x1 - x0) < Math.abs(z1 - z0)) { const at = (z) => x0 + (x1 - x0) * Math.min(1, Math.max(0, (z - z0) / (z1 - z0))); for (let z = 26; z < 39; z += 3) if (z0 < z + 3 && z1 > z) not.push([Math.min(at(z), at(z + 3)) - 0.42, z, Math.max(at(z), at(z + 3)) + 0.42, z + 3]); }
        const G9 = ctx.props.rice(worldC, { y: y9, h: 0.36, not, plants: [{ x: [-80, -34], z: [29.75, 32.9], gap: 0.33 }], fields: [
          { x: [F9[0][0], F9[0][2]], z: [F9[0][1] + 0.2, 29.5], gap: 0.36, across: 1.2 }, { x: [F9[0][0], F9[0][2]], z: [33.2, 38], gap: 0.6, across: 1.2 },
          ...[1, 2].flatMap(i => [{ x: [F9[i][0], F9[i][2]], z: [5, 15.1], gap: 0.36, across: 1.2 }, { x: [F9[i][0], F9[i][2]], z: [-16.4, 4.6], gap: 0.75, across: 1.6 }])] });
        const RD9 = 0.8, FT9 = WY - 0.08, on9 = (z, s) => [0.15, 0.26, 0.37, 0.48, 0.59, 0.7, 0.81, 0.92].map(k => [z + s * 1.9 * k, RD9 + (FT9 - RD9) * k]);
        ctx.props.bank(worldC, { x: [-150, 150], lines: on9(24.4, 1), h: 0.17 });
        ctx.props.bank(worldC, { x: [-150, 150], lines: on9(17.6, -1), h: 0.17, seed: 4, not: [[-34, 15, 40, 18]] });
        if (G9) for (const m of yard.waterMats) m.uniforms.uRowsOn.value = 1;
      }
      /* grass where nobody walks: tufts along the inside of the fence, round the trees' feet (the rice's cards, dried) */
      const mGrassT = kmat({ map: tRiceC, color: 0xb0a878, roughness: 0.95, alphaTest: 0.38, side: THREE.DoubleSide });
      const grassKit = [[{ geo: riceG, mat: mGrassT, m: I, leaf: true }]];
      const tufts = [], FN = CMP.FENCE, GH = GATE.w / 2;
      const strip = (x0, z0, x1, z1, n, spread) => { for (let k = 0; k < n; k++) { const u = r(); tufts.push({ x: x0 + (x1 - x0) * u + (r() - 0.5) * spread, z: z0 + (z1 - z0) * u + (r() - 0.5) * spread, h: 0.22 + r() * 0.22 }); } };
      strip(FN.x0 + 0.5, FN.z0 + 0.5, FN.x0 + 0.5, FN.z1 - 0.5, 40, 0.9); strip(FN.x1 - 0.5, FN.z0 + 0.5, FN.x1 - 0.5, FN.z1 - 0.5, 40, 0.9);
      strip(FN.x0 + 0.5, FN.z0 + 0.5, FN.x1 - 0.5, FN.z0 + 0.5, 60, 0.9);
      strip(FN.x0 + 0.5, FN.z1 - 0.6, -GH - 0.6, FN.z1 - 0.6, 26, 0.6); strip(GH + 0.6, FN.z1 - 0.6, FN.x1 - 0.5, FN.z1 - 0.6, 22, 0.6);
      strip(-3.3, 9.7, -3.3, 13.4, 14, 0.5); strip(3.3, 9.7, 3.3, 13.4, 12, 0.5);           // the lane's shoulders, where its edge met the bank
      for (const T of [CMP.TAKHIAN, CMP.RAINTREE, CMP.MANGO]) for (let k = 0; k < 14; k++) { const a = r() * Math.PI * 2, d = 0.9 + r() * 1.7; tufts.push({ x: T.x + Math.cos(a) * d, z: T.z + Math.sin(a) * d, h: 0.2 + r() * 0.22 }); }
      yard.stands.push(plantTrees(worldC, tufts, { kit: grassKit, seed: 31, lowKeep: 0.5, shadow: false }));
    }

