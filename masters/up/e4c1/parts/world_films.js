    /* ============================================== THE FILM SETS (CP6, §4.0, §4.7, §4.8, §6.2)
       Places seen only in films: his shop at dawn in a Singapore neighbourhood mall (World S, x −250: the opening's
       shutter, ledger and message, and the coda's grey morning), the taxi home in the rain (World T, x −500: the coda's
       rear seat), and Pong's pickup from the inside (a cabin carried by the pickup in World C, for the drive in and the
       endings' drives). Built in code, every surface this chapter's own; lit by the presets and painted glows (v15.1). */
    const SHOP = { x0: -2.4, x1: 2.4, z0: -3.2, z1: 3.0, H: 3.0 };          // the unit, local to World S (its shutter at z1)
    const COR = { x0: -12, x1: 12, z0: 3.0, z1: 8.2, H: 3.6 };          // the mall's corridor outside it
    const COUNTER = { x0: -1.5, x1: 1.5, z: -1.55, h: 1.0, d: 0.6 };        // his counter (its customer face at z + d/2)
    /* (v24.22) the shop as a shop: the display inside the counter (its tray's floor, its compartments), the altar on the
       back wall behind him (its cabinet and three tiers stepping up and back, the Buddha on the top one), the statue
       shelves either side of it; on the counter's glass his laptop (its screen's UV island measured off the file: u
       −0.0033…1.0044, v −0.3276…1.3144, so repeat and offset put the whole canvas on the glass), his notebook, his pen */
    const DISPLAY = { floor: 0.52, rows: 5, cols: 28 };       // (v24.22: a dealer's compartments, 10.5 × 10.8 cm — 3 × 16 read as a tray of empty boxes)
    const SHRINE = { w: 1.2, h: 0.95, d: 0.5, tiers: [{ w: 1.2, h: 0.16, d: 0.48, y: 0.95 }, { w: 0.9, h: 0.2, d: 0.32, y: 1.11 }, { w: 0.56, h: 0.2, d: 0.2, y: 1.31 }] };
    const BU = { x0: 0.8, x1: 2.36, d: 0.34, H: 2.06, base: 0.9, ys: [1.30, 1.68] };   // (v24.22) the back wall's two display units: their inner and outer x, depth, height, the cupboard's top, the shelves
    const LAP = { x: -0.15, z: COUNTER.z - 0.06, ry: -Math.PI / 2 + 0.1, uv: [0.99236, 0.60901, 0.003275, 0.19951] };
    const BOOK_AT = { x: 0.98, z: COUNTER.z - 0.05 }, PEN_AT = { x: 1.3, z: COUNTER.z - 0.02 };
    const shop = { u: 0, uFrom: 0, uTo: 0, t0: 0, t1: 0, curtain: null, curTex: null, bar: null, spill: null, spillMat: null,
                   leds: [], ledK: 1, ledFrom: 1, ledTo: 1, l0: 0, l1: 0, phone: null, phoneOn: 0, ledger: null, pen: null,
                   lap: null, lapOn: 0, lapWed: 1, lapBar: 1, stockCount: 0 };      // (v24.22: his laptop's sales, the stock stood)
    /* (v24.33: d, the street driven — buildTaxiStreet) */
    const taxi = { wipers: [], wipe: true, glass: [], sweep: [], sweepU: { value: 9 }, meter: null, last: 0, d: 0 };
    const cab = { root: null, glass: [], garland: null, show: false, drops: 0, last: 0, swing: 0 };
    /* (v24.18) the model's cab (Chad's Rivian, its wheel on the right): the driver's seat pan, measured off the file along
       the seat's centre line, and the passenger's eye a seated man's 0.74 m over his own seat pan, his head back with the
       backrest — the drawn cab's numbers were 0.42 / 0.76 / an eye at (−0.42, 1.50, 0.08) */
    const CAB_SEAT = { x: 0.385, z: -0.17, top: 0.81 }, CAB_EYE = [-0.385, 1.55, 0.0];

    /* rain on glass: beads born at random, swelling, sliding a little and gone — each one a small lens, dark at its rim
       and lit at its top where it catches the light. Unlit and transparent, over whatever is behind the glass. */
    /* CP6, from the photographs: one grid of tiny beads read as a starfield, not water. Two layers on two different
       grids (no lattice shows), bigger beads, and each one drawn as the small lens it is — a darker body, the light
       gathered in a crescent at its foot (what lies behind it, upside down) and a point of light at its top — sliding
       along `dir` (the wind and the weight: back and down on a side window) and leaving its wet path behind it. */
    function rainGlassMat(o = {}) {
      const m = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uK: { value: o.k == null ? 1 : o.k }, uCells: { value: new THREE.Vector2(o.cx || 24, o.cy || 14) },
                    uHi: { value: new THREE.Color(o.hi == null ? 0xd8e4f0 : o.hi) }, uSlide: { value: o.slide == null ? 0.18 : o.slide },
                    uRate: { value: o.rate == null ? 0.07 : o.rate }, uDark: { value: o.dark == null ? 0.35 : o.dark },
                    uDir: { value: new THREE.Vector2(...(o.dir || [0, -1])).normalize() } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: [
          'uniform float uTime, uK, uSlide, uRate, uDark; uniform vec2 uCells, uDir; uniform vec3 uHi; varying vec2 vUv;',
          'float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
          'float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0); return length(pa - ba * h); }',
          'void main() {',
          '  vec4 acc = vec4(0.0);',
          '  for (int k = 0; k < 2; k++) {',                                    // two layers, each on its own grid
          '    float fk = float(k);',
          '    vec2 g = vUv * uCells * (1.0 - 0.27 * fk) + fk * vec2(0.5, 0.37);',
          '    vec2 cid = floor(g) + fk * 17.0; vec2 f = fract(g);',
          '    float r0 = h1(cid), r1 = h1(cid + 3.1), r2 = h1(cid + 7.7), r3 = h1(cid + 11.3);',
          '    if (r3 > uK) continue;',
          '    float life = fract(uTime * uRate * (0.6 + r2) + r0);',
          '    float run = uSlide * life * life;',
          '    vec2 c0 = vec2(0.5) - uDir * uSlide * 0.5 + (vec2(r1, r2) - 0.5) * 0.18;',   // its whole path stays inside the cell
          '    vec2 c = c0 + uDir * run;',
          '    float rad = (0.08 + 0.12 * r0 + 0.1 * r0 * r0 * r0) * smoothstep(0.0, 0.08, life);',
          '    vec2 d = (f - c) / max(rad, 0.001);',
          '    float dist = length(d);',
          '    float body = 1.0 - smoothstep(0.78, 1.0, dist);',
          /* a drop is a small lens: the light behind it comes through INVERTED, so its lower part is lit — a soft fill,
             never a line — and a thin glint runs along its upper rim. CP9, by photograph: a round highlight dot over a
             thin bright crescent drew a smiling face in every drop on the taxi's window */
          '    float fill = smoothstep(-0.25, 0.95, -d.y) * (1.0 - smoothstep(0.5, 0.95, dist)) * body;',
          '    float rim = smoothstep(0.58, 0.8, dist) * (1.0 - smoothstep(0.82, 0.97, dist));',
          '    float glint = rim * smoothstep(0.3, 0.95, dot(d / max(dist, 1e-3), vec2(-0.6, 0.8)));',
          '    float fade = 1.0 - smoothstep(0.8, 1.0, life);',
          '    float tr = (1.0 - smoothstep(0.012, 0.03, seg(f, c0, c))) * smoothstep(0.03, 0.15, run);',
          '    vec3 col = mix(uHi * 0.3, uHi * clamp(fill * 0.8 + glint * 1.15, 0.0, 1.0), body);',
          '    float a = body * clamp(fill * 0.45 + glint * 0.85 + uDark * (0.45 + 0.55 * smoothstep(0.55, 1.0, dist)), 0.0, 1.0);',
          '    a = max(a, tr * 0.28) * fade;',
          '    acc.rgb = mix(acc.rgb, col, a); acc.a = max(acc.a, a);',
          '  }',
          '  if (acc.a < 0.01) discard;',
          '  gl_FragColor = acc;',
          '}'].join('\n'),
        transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false
      });
      mats.push(m); return m;
    }

    /* HIS SHOP AS SUCH A SHOP REALLY IS, AND THE MALL ROUND IT (1 Jan 2027, Chad's R391 and R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad"; R363). Modelled from photographs of the amulet and Buddhist shops of Fu Lu Shou Complex (masters/up/e4c2/shop/shop.py): polished tiles, lit
       cases behind sliding glass, the glass counter of red compartments on its white fluted front, the gilt altar with its garlands, his cloths, frames and prints, the corridor between its stone piers under its long light, and the clock shop, the provision shop, the goldsmith, the tailor and the prayer goods behind their fronts. Every wall, shelf,
       tier, frame, stool, sign and shutter stands where his stood; what stood for each is laid aside, never taken out, and comes back if the file never lands. His amulets, his laptop, book and phone, the carton, the flowers and everybody in it stay his.
       Its light was followed once for each of its lamps apart (the cases, the ceiling, the mall by day, the corridor at night): `hour()` turns each as the chapter's own numbers stand on that frame: the cases' and the ceiling's switch, how far the shutter is up, day or night, and how strong the chapter's own sky burns (its seven hours, each with
       its level here, so that a change of hour eases as his does) */
    let ownHour = null;
    function ownShop(S0, o) {
      const P = ctx.props; if (!P || !P.place) return;
      const K = o.key, X = o.levels, sky9 = (() => { let r = S0; while (r.parent) r = r.parent; let h = null; r.traverse(q => { if (q.isHemisphereLight && !h) h = q; }); return h; }), curtain = [];
      /* the shutter itself: slats, each with its belly and its shade, one over another from the bar up; those that have gone up into the housing are not drawn */
      const PITCH = 0.0745, slats = (face) => { const Q = [[0, 0], [0.005, 0.004], [0.018, 0.0095], [0.037, 0.0125], [0.056, 0.0095], [0.069, 0.004], [0.0745, 0]], p = [], n = [], uv = [], ix = [], W2 = 2.19;
        Q.forEach(([y, z], i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], dy = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dy, dz); for (const s of [-1, 1]) { p.push(s * W2, y, z * (face > 0 ? 1 : -0.72)); n.push(0, -dz / l * (face > 0 ? 1 : 0.72), face * dy / l); uv.push(s * 5, y / PITCH); } });
        for (let i = 0; i < Q.length - 1; i++) { const a = i * 2; face > 0 ? ix.push(a, a + 1, a + 3, a, a + 3, a + 2) : ix.push(a, a + 3, a + 1, a, a + 2, a + 3); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g; };
      const shade = (() => { const [c, x] = cnv(16); c.height = 128; const gr = x.createLinearGradient(0, 128, 0, 0); for (const [k, v] of [[0, 92], [0.05, 120], [0.14, 176], [0.42, 196], [0.66, 214], [0.84, 196], [0.95, 138], [1, 88]]) gr.addColorStop(k, `rgb(${v - 4},${v},${v + 3})`); x.fillStyle = gr; x.fillRect(0, 0, 16, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; })();
      P.place(S0, K, { light: [K + 'a', K + 'b', K + 'c'], mix: [K + 'am', K + 'bm', K + 'cm'], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: X.top, film: X.film, paints: X.paints, hush: X.hush || null, who: 0.62, shine: X.shine, lamp: 1,
        boxes: [[[SHOP.x0, -0.01, SHOP.z0], [SHOP.x1, SHOP.H, SHOP.z1 - 0.01], [0, 1.45, 0.4]], [[COR.x0, -0.01, COR.z0 - 0.01], [COR.x1, COR.H, COR.z1 + 0.02], [0, 1.55, 5.6]]], with: () => o.old, then: (g, U) => {
        const shut = []; g.traverse(q => { if (q.isMesh && /^place:nshut/.test(q.name)) shut.push(q); }); const hemi = sky9();
        for (const f of [1, -1]) { const m = new THREE.MeshStandardMaterial({ map: shade, color: new THREE.Color(0.70, 0.74, 0.80), roughness: 0.5, metalness: 0.1 });      /* (his shutter is a cool grey: mine stood lighter and cream) */ const I = new THREE.InstancedMesh(slats(f), m, 39); I.name = 'place:slats'; I.frustumCulled = false; I.position.z = SHOP.z1; S0.add(I); const V = P.stood(I, { film: X.film, sun: [0, 1, 0], power: 0.0001, env: K + 'env', vis: 0, back: 0.25 });      /* (painted slats: what the room gives back in them stood twice as bright as his shutter) */ curtain.push([I, V, f]); mats.push(m); }
        const barU = shop.bar ? P.stood(shop.bar, { film: X.film, sun: [0, 1, 0], power: 0.0001, env: K + 'env', vis: 0 }) : null; if (shop.curtain) P.aside(shop.curtain);
        let was = ''; const mm = new THREE.Matrix4(), at = (T, h) => { let i = 0; while (i < T.length - 1 && T[i + 1][0] <= h) i++; const a = T[i], b = T[Math.min(i + 1, T.length - 1)], k = b === a ? 0 : Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0]))); return a.slice(1).map((v, j) => v + (b[1 + j] - v) * k); };
        const hour = () => { const s = o.state(), h = hemi ? hemi.intensity : 1, sig = [s.led, s.ceil, s.night ? 1 : 0, s.u, h].map(v => (+v).toFixed(3)).join(); if (sig === was) return; was = sig;
          const [e, r, gg, b, ml, nt, ld, cu] = at(X.hours, h), tone = [r * e, gg * e, b * e], c = (k, t) => [tone[0] * k * (t ? t[0] : 1), tone[1] * k * (t ? t[1] : 1), tone[2] * k * (t ? t[2] : 1)], N = [0.72, 0.86, 1.18], u9 = Math.max(0, Math.min(1, s.u)), q9 = Math.min(1, u9 / 0.18), up = 0.33 * q9 * q9 * (3 - 2 * q9) + 0.67 * Math.pow(u9, 1.1),      /* (his shop stood bright and its floor white with the shutter a third of the way up: mine lay at a third of it, 2 Jan 2027) */ day = s.night ? 0 : 1, led = (0.02 + 0.98 * s.led) * ld, cl = 0.01 + 0.99 * Math.max(s.ceil, day * 0.95 * up * (1 - s.led));      // (the morning that comes in under his shutter fills the shop before he has found the switch, as in his own picture of it)
         
          const mIn = c((day ? ml * X.w[2] : nt * X.w[2]) * up, day ? null : N), L = c(led * X.w[0]), C = c(cl * X.w[1]), B = X.pageB, out = c((0.5 * led * X.w[0] + 0.5 * cl * X.w[1]) * B * (0.15 + 0.85 * up)), md = c(day * ml * X.w[2] * B), nn = c((s.night ? nt : 0) * X.w[3] * B, N);
          const avg = (led * X.w[0] * 0.45 + cl * X.w[1] * 0.35 + (day ? ml * X.w[2] : 0) * up * 0.2), zero = [0, 0, 0];
          U.lamps({ pages: [[L, C, mIn], [out, md, nn], [zero, zero, c((s.night ? nt : 0) * X.w[3] * X.pageC, N)]], back: [c(avg), c(day * ml * X.w[2] * 0.8 + (s.night ? nt * 0.12 : 0) + 0.06 * led * up, s.night ? N : null)],
            lit: { led: c(Math.max(0.03, s.led * ld)), ceil: c(Math.max(0.05, s.ceil)), mall: c(day ? ml : 0.015), both: c(day ? ml : 0.55 * nt), sign: c(day ? ml : 0.20), nite: zero } });
          if (U.hush) U.hush.value.z = 0.08 + 0.92 * cl;      /* (his ceiling goes dark with its lamps: 2 Jan 2027, R360) */
          for (const q of shut) q.visible = !!s.night;
          const hC = Math.max(0.02, 2.8 * (1 - s.u)), n = Math.min(39, Math.ceil(hC / PITCH)); for (const [I, V, f] of curtain) { I.count = n; for (let i = 0; i < n; i++) I.setMatrixAt(i, mm.makeTranslation(0, 2.8 - hC + 0.05 + i * PITCH, 0)); I.instanceMatrix.needsUpdate = true; I.visible = s.u < 0.995;
            const q = f > 0 ? c(day ? 0.52 * ml : 0.5 * cu, day ? null : N) : c(cu + 0.30 * cl); V.up.value.set(q[0], q[1], q[2]); V.low.value.set(q[0] * 0.8, q[1] * 0.8, q[2] * 0.8); }
          if (barU) { const q = c(0.10 + 0.2 * cl + (day ? 0.25 * ml : 0.02)); barU.up.value.set(...q); barU.low.value.set(q[0] * 0.6, q[1] * 0.6, q[2] * 0.6); } };
        ownHour = hour; U.follow = hour; U.levels = X; U.again = () => { was = ''; hour(); }; U.now = () => ({ ...o.state(), h: hemi ? +hemi.intensity.toFixed(3) : 1 }); hour(); } });
    }
    /* ---------------------------------------------------- WORLD S · HIS SHOP AT DAWN (O1–O4, K2–K3) */
    function buildShop() {
      const S0 = worldS;
      const mesh = (g, m, x, y, z, p = S0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = S0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const pl = (w, h, m, x, y, z, rx = 0, ry = 0, p = S0) => { const o = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z, p); o.rotation.set(rx, ry, 0); return o; };
      const tTer = tex(makeTerrazzo(THREE, cnv)); tTer.repeat.set((COR.x1 - COR.x0) / 1.2, (COR.z1 - COR.z0) / 1.2);
      const tTile = tex(makeShopTiles(THREE, cnv)); tTile.repeat.set((SHOP.x1 - SHOP.x0) / 0.6, (SHOP.z1 - SHOP.z0) / 0.6);
      const tSlat = tex(makeShutterSlats(THREE, cnv));
      const tVel = tex(makeVelvet(THREE, cnv)); tVel.repeat.set(2, 1);
      const tCards = tex(makePriceCards(THREE, cnv));
      const tBub = tex(makeBubbleWrap(THREE, cnv)), tCart = tex(makeCarton(THREE, cnv));
      const tGl = tex(makeGlow(THREE, cnv));
      const mFloor = M({ map: tTile, roughness: 0.32, metalness: 0.0 });
      const mTer = M({ map: tTer, roughness: 0.4 });
      const mWall = M({ color: 0xebe5da, roughness: 0.85 });
      const mCeil = M({ color: 0xf2f0ea, roughness: 0.9, emissive: 0x4a4844 });
      const mGloss = M({ color: 0xf4f4f0, roughness: 0.25 });
      const mOak = M({ color: 0xdcc6a0, roughness: 0.55 });
      const mAlu = M({ color: 0xc8ccd0, roughness: 0.3, metalness: 0.85 });
      const mGlass = M({ color: 0xe4eef2, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.14, depthWrite: false });
      const mVel = M({ map: tVel, roughness: 0.95 });
      const mBlack = M({ color: 0x141416, roughness: 0.4 });
      const mLed = B({ color: 0xf6fbff });
      const mSlat = M({ map: tSlat, roughness: 0.5, metalness: 0.55, side: THREE.DoubleSide });
      const mShutPaint = M({ color: 0x8c949a, roughness: 0.5, metalness: 0.5 });
      shop.leds.push(mLed);

      /* the unit: floor, walls, ceiling — the front open to the corridor above the shutter's line */
      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mFloor, 0, 0, (SHOP.z0 + SHOP.z1) / 2, -Math.PI / 2);
      pl(SHOP.x1 - SHOP.x0, SHOP.z1 - SHOP.z0, mCeil, 0, SHOP.H, (SHOP.z0 + SHOP.z1) / 2, Math.PI / 2);
      pl(SHOP.x1 - SHOP.x0, SHOP.H, mWall, 0, SHOP.H / 2, SHOP.z0, 0, 0);
      pl(SHOP.z1 - SHOP.z0, SHOP.H, mWall, SHOP.x0, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, 0, Math.PI / 2);
      pl(SHOP.z1 - SHOP.z0, SHOP.H, mWall, SHOP.x1, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, 0, -Math.PI / 2);
      bx(SHOP.x1 - SHOP.x0, 0.12, 0.02, mGloss, 0, 0.06, SHOP.z0 + 0.01);                   // the skirting
      /* the ceiling's light: four downlights and a cove of LED along the sides */
      const dl = new THREE.CircleGeometry(0.075, 20);
      for (const [x, z] of [[-1.1, -1.6], [1.1, -1.6], [-1.1, 1.0], [1.1, 1.0]]) { const d = mesh(dl, mLed, x, SHOP.H - 0.004, z); d.rotation.x = Math.PI / 2; }
      for (const sx of [-1, 1]) bx(0.03, 0.012, SHOP.z1 - SHOP.z0 - 0.2, mLed, sx * (SHOP.x1 - 0.12), SHOP.H - 0.02, (SHOP.z0 + SHOP.z1) / 2);

      /* (v24.22) THE SHOP IS AN AMULET SHOP (Chad, 30 Oct: "Look at the amulet shop, it doesn't even look like one. No
         real amulet models, no deco, nothing ... The shop need to be improved significantly, have real amulets, look like
         a real shop. Have general amulets like somdej, khun paen, takruts, mitmor, buddha statues, rian amulets, and
         more"). Laid out the way the real ones are (photographs of a Golden Mile Complex shop, a Fu Lu Shou Complex
         counter and Bangkok's stalls): a lit glass counter of red compartment trays across the front of the counter
         area, glass cabinets of stock down both walls, the shop's own altar behind the counter with Buddha images on
         stepped tiers, garlands, candles and an incense pot, shelves of statues either side, framed yantra and pha yant
         cloths hung from the ceiling. Every piece of stock is a real model (the PIECES below), instanced by kind */
      /* THE BACK WALL: a red-and-gold panel behind the altar, the altar on its cabinet, shelves of statues either side */
      const mRed = M({ color: 0x8e1418, roughness: 0.42 }), mRedDk = M({ color: 0x5a0c10, roughness: 0.5 });
      const mGoldTrim = M({ color: 0xd4aa4c, roughness: 0.3, metalness: 0.9, envMapIntensity: 6 });
      pl(1.5, 1.95, M({ map: tex(makeAltarPanel(THREE, cnv)), roughness: 0.55 }), 0, 1.92, SHOP.z0 + 0.012, 0, 0);
      { const A = SHRINE;                                                            // the altar cabinet and its three tiers
        bx(A.w, A.h, A.d, mRed, 0, A.h / 2, SHOP.z0 + A.d / 2);
        bx(A.w + 0.02, 0.025, A.d + 0.02, mGoldTrim, 0, A.h - 0.011, SHOP.z0 + A.d / 2);   /* (v25.5) its top 1.5 mm over the cabinet's own: the two shared a plane before the lowest tier */
        bx(A.w - 0.04, 0.08, 0.01, mRedDk, 0, 0.04, SHOP.z0 + A.d + 0.006);              // its plinth, in shadow
        for (const sx of [-1, 1]) { bx(A.w / 2 - 0.06, A.h - 0.22, 0.008, mRedDk, sx * A.w / 4, A.h / 2 + 0.03, SHOP.z0 + A.d + 0.004);   // two doors
          bx(0.012, 0.09, 0.012, mGoldTrim, sx * 0.04, A.h / 2 + 0.05, SHOP.z0 + A.d + 0.012); }                                 // their handles
        for (const T of A.tiers) {
          bx(T.w, T.h, T.d, mRed, 0, T.y + T.h / 2, SHOP.z0 + T.d / 2);
          bx(T.w + 0.01, 0.018, 0.012, mGoldTrim, 0, T.y + T.h - 0.009, SHOP.z0 + T.d + 0.006);    // the gold band along its edge
        }
        /* two electric candles on the middle tier, their flames a painted glow */
        const mCandle = M({ color: 0xc81a1a, roughness: 0.35 }), mTip = B({ color: 0xffb070 });
        const T1 = A.tiers[1];
        const cz = SHOP.z0 + (T1.d + A.tiers[2].d) / 2;                                   // the strip tier 1 leaves in front of tier 2
        for (const x of [-0.37, 0.37]) { mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.2, 12), mCandle, x, T1.y + T1.h + 0.1, cz);
          mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 14), mGoldTrim, x, T1.y + T1.h + 0.006, cz);
          const tip = mesh(new THREE.SphereGeometry(0.012, 8, 6), mTip, x, T1.y + T1.h + 0.215, cz); tip.scale.y = 1.6; }
        /* the incense pot of sand at the front of the lowest tier, three sticks in it, their tips alight */
        const T0 = A.tiers[0], pz = SHOP.z0 + (T0.d + A.tiers[1].d) / 2;
        mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.07, 18), mGoldTrim, 0, T0.y + T0.h + 0.035, pz);
        mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.004, 18), M({ color: 0x8a7e6a, roughness: 0.95 }), 0, T0.y + T0.h + 0.066, pz);
        const mStick = M({ color: 0x9a2a1a, roughness: 0.7 });
        for (const [dx, lean] of [[-0.018, 0], [0, 0], [0.018, 0]]) {   /* (v25.5) upright */ const st = mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.2, 5), mStick, dx + lean * 0.1, T0.y + T0.h + 0.17, pz); st.rotation.z = -lean;
          const ember = mesh(new THREE.SphereGeometry(0.0035, 6, 4), mTip, dx + lean * 0.2, T0.y + T0.h + 0.27, pz); void ember; }
        /* three glasses of water, a plate of oranges, flowers in two brass vases */
        const mWater = M({ color: 0xdfeaf0, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
        const tz = SHOP.z0 + (T0.d + A.tiers[1].d) / 2;                                   // the middle of the strip tier 0 leaves in front
        for (const x of [-0.26, -0.2, -0.14]) mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.06, 12), mWater, x, T0.y + T0.h + 0.03, tz).renderOrder = 2;
        mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.012, 20), mGoldTrim, 0.22, T0.y + T0.h + 0.006, tz);
        const mOrange = M({ color: 0xe8781a, roughness: 0.55 });
        for (const [dx, dz, dy] of [[-0.03, -0.02, 0], [0.03, -0.02, 0], [0, 0.03, 0], [0, -0.005, 0.04]]) mesh(new THREE.SphereGeometry(0.03, 12, 9), mOrange, 0.22 + dx, T0.y + T0.h + 0.04 + dy, tz + dz);
        const mFlY = M({ color: 0xf2c030, roughness: 0.7 }), mFlW = M({ color: 0xf2eee6, roughness: 0.7 }), mLeaf = M({ color: 0x3a6a2a, roughness: 0.8, side: THREE.DoubleSide });
        for (const cx of [-0.48, 0.48]) {
          mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.13, 14), mGoldTrim, cx, T0.y + T0.h + 0.065, tz);
          const r = rng(4900 + Math.round(cx * 100));
          for (let k = 0; k < 9; k++) { const a = r() * 6.28, d = 0.02 + r() * 0.045;
            mesh(new THREE.SphereGeometry(0.022 + r() * 0.008, 8, 6), k % 3 ? mFlY : mFlW, cx + Math.cos(a) * d, T0.y + T0.h + 0.17 + r() * 0.07, tz + Math.sin(a) * d * 0.7); }
          for (let k = 0; k < 4; k++) { const lf = mesh(new THREE.PlaneGeometry(0.03, 0.09), mLeaf, cx + (k - 1.5) * 0.025, T0.y + T0.h + 0.15, tz + 0.01); lf.rotation.set(0.3, k, (k - 1.5) * 0.4); }
        }
        /* two jasmine garlands (phuang malai) draped along the middle tier's edge, their marigold tassels hanging */
        const mJas = M({ color: 0xf6f2e6, roughness: 0.75 }), mMari = M({ color: 0xf0901a, roughness: 0.7 }), mRose = M({ color: 0xb01828, roughness: 0.6 });
        const beadG = new THREE.SphereGeometry(0.009, 6, 5);
        for (const sx of [-1, 1]) {
          const n = 26, x0 = sx * 0.06, x1 = sx * (T1.w / 2 - 0.03), y0 = T1.y + T1.h - 0.01, zf = SHOP.z0 + T1.d + 0.012;
          const im = new THREE.InstancedMesh(beadG, mJas, n), m4 = new THREE.Matrix4();
          for (let i = 0; i < n; i++) { const u = i / (n - 1); m4.makeTranslation(x0 + (x1 - x0) * u, y0 - Math.sin(u * Math.PI) * 0.07, zf + Math.sin(u * Math.PI) * 0.012); im.setMatrixAt(i, m4); }
          im.computeBoundingSphere(); S0.add(im); owned.push(im);
          for (const [u, col] of [[0, mRose], [1, mMari]]) { const tx = x0 + (x1 - x0) * u;
            mesh(new THREE.SphereGeometry(0.016, 10, 8), col, tx, y0 - 0.02, zf + 0.004);
            const ts = mesh(new THREE.CylinderGeometry(0.004, 0.012, 0.09, 8), mMari, tx, y0 - 0.075, zf + 0.004); void ts; }
        }
      }
      /* THE BACK WALL'S DISPLAY UNITS either side of the altar (v24.22 — two floating shelves of four small images each read
         as a bare wall, and a phone's look into the shop from the corridor holds the whole back wall): as a dealer's back
         wall is, a white carcass on a cupboard, a red velvet back, two oak shelves and an LED under each, full of stock (the
         PIECES); over each, a framed yantra; the clock on the left wall */
      for (const sx of [-1, 1]) {
        const W2 = BU.x1 - BU.x0, cx = sx * (BU.x0 + BU.x1) / 2, zc = SHOP.z0 + BU.d / 2, zf = SHOP.z0 + BU.d;
        bx(W2, BU.base, BU.d, mGloss, cx, BU.base / 2, zc);                                              // the cupboard
        for (const k of [-1, 1]) { bx(W2 / 2 - 0.025, BU.base - 0.14, 0.01, mGloss, cx + k * W2 / 4, BU.base / 2 + 0.03, zf + 0.004);   // its doors
          bx(0.012, 0.1, 0.012, mGoldTrim, cx + k * 0.05, BU.base / 2 + 0.05, zf + 0.014); }                                         // their handles
        bx(W2 - 0.04, BU.H - BU.base, 0.012, mVel, cx, (BU.base + BU.H) / 2, SHOP.z0 + 0.008);           // the velvet back
        for (const xe of [BU.x0, BU.x1]) bx(0.025, BU.H, BU.d, mGloss, sx * xe, BU.H / 2, zc);          // its ends
        bx(W2 + 0.02, 0.035, BU.d + 0.01, mGloss, cx, BU.H - 0.0175, zc);                                // its top
        for (const y of BU.ys) bx(W2 - 0.03, 0.025, BU.d - 0.02, mOak, cx, y - 0.0125, zc + 0.005);     // the shelves, their tops at y
        for (const y of [BU.ys[0] - 0.034, BU.ys[1] - 0.034, BU.H - 0.044]) bx(W2 - 0.12, 0.008, 0.01, mLed, cx, y, zf - 0.03);   // an LED under each
        bx(0.46, 0.6, 0.025, mBlack, cx, 2.42, SHOP.z0 + 0.03);
        pl(0.4, 0.54, M({ map: tex(makeYantPrint(THREE, cnv, sx < 0 ? 0 : 1)), roughness: 0.75 }), cx, 2.42, SHOP.z0 + 0.045);
      }
      { const ck = new THREE.Group(); ck.position.set(SHOP.x0 + 0.004, 2.45, SHOP.z0 + 0.62); ck.rotation.y = Math.PI / 2; S0.add(ck);   // the clock on the left wall
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), M({ map: tex(makeShopClock(THREE, cnv)), roughness: 0.5 })); face.position.z = 0.012; ck.add(face);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.012, 8, 32), mBlack); rim.position.z = 0.012; ck.add(rim); }
      /* the pha yant cloths hung from the ceiling over the counter's back, as the real shops hang them (green, purple,
         red and white, a yantra printed on each) */
      { const cols = [['#2e7a4e', '#f2e6b8'], ['#5a2e7a', '#f2e0a8'], ['#9a1a1e', '#f6e2a6'], ['#efe8d6', '#8a1a1a']];
        [-2.05, -1.05, 1.05, 2.05].forEach((x, i) => {                               // clear of the framed yantras between them
          const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.66), M({ map: tex(makePhaYantCloth(THREE, cnv, cols[i][0], cols[i][1], i)), roughness: 0.9, side: THREE.DoubleSide }));
          cl.position.set(x, SHOP.H - 0.36, SHOP.z0 + 0.62); cl.rotation.y = (i % 2 ? 0.08 : -0.08); S0.add(cl);
          bx(0.46, 0.012, 0.012, mGoldTrim, x, SHOP.H - 0.025, SHOP.z0 + 0.62);
        }); }

      /* (v24.22) on each side wall over its cabinet, three more pha yant on gold rods, hung in a row as the shops hang them */
      { const cols2 = [['#9a1a1e', '#f6e2a6'], ['#efe8d6', '#8a1a1a'], ['#2e7a4e', '#f2e6b8'], ['#5a2e7a', '#f2e0a8'], ['#c89a34', '#5a1010'], ['#1e3a6a', '#f2e0a8']];
        let k = 0;
        for (const sx of [-1, 1]) for (const z of [-0.25, 0.7, 1.65]) {
          const c3 = cols2[k % cols2.length];
          const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.62), M({ map: tex(makePhaYantCloth(THREE, cnv, c3[0], c3[1], 4 + k)), roughness: 0.9, side: THREE.DoubleSide }));
          cl.position.set(sx * (SHOP.x1 - 0.012), 2.5, z); cl.rotation.y = -sx * Math.PI / 2; S0.add(cl);
          bx(0.012, 0.012, 0.44, mGoldTrim, sx * (SHOP.x1 - 0.016), 2.82, z);
          k++;
        } }
      /* (v24.22) on the side walls behind the counter, framed certificates of authenticity, three a side, as dealers hang
         them where the customer stands */
      { const mFr = M({ color: 0x2a1e14, roughness: 0.5 }); let k = 0;
        for (const sx of [-1, 1]) for (const z of [-1.15, -1.65, -2.15]) {
          bx(0.02, 0.4, 0.3, mFr, sx * (SHOP.x1 - 0.012), 1.72, z);
          for (const dz of [-0.15, 0.15]) bx(0.004, 0.412, 0.012, mGoldTrim, sx * (SHOP.x1 - 0.022), 1.72, z + dz);   // its gold rule, all four sides
          for (const dy of [-0.2, 0.2]) bx(0.004, 0.012, 0.312, mGoldTrim, sx * (SHOP.x1 - 0.022), 1.72 + dy, z);
          pl(0.26, 0.35, M({ map: tex(makeCertificate(THREE, cnv, k++)), roughness: 0.8 }), sx * (SHOP.x1 - 0.0235), 1.72, z, 0, -sx * Math.PI / 2);
        } }
      /* (v24.22) a track of spotlights over the counter, as a dealer's counter has — their faces lit with the LEDs, painted
         (v15.1: no lamp) */
      { const tz = COUNTER.z + 0.1;
        bx(2.6, 0.03, 0.04, mBlack, 0, SHOP.H - 0.015, tz);
        for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.set(-1.1 + i * 0.55, SHOP.H - 0.035, tz); g.rotation.x = -0.35; S0.add(g);
          const can = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 14), mBlack); can.position.y = -0.045; g.add(can);
          const lf = new THREE.Mesh(new THREE.CircleGeometry(0.026, 14), mLed); lf.rotation.x = Math.PI / 2; lf.position.y = -0.0905; g.add(lf); } }
      /* (v24.22) two stools on the customers' side of the counter */
      { const mSeat = M({ color: 0x8e1418, roughness: 0.5 });
        for (const x of [-1.15, 1.15]) { const st = new THREE.Group(); st.position.set(x, 0, COUNTER.z + COUNTER.d / 2 + 0.42); S0.add(st);
          const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.06, 20), mSeat); seat.position.y = 0.68; st.add(seat);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 8), mAlu); leg.position.y = 0.33; st.add(leg);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 6, 20), mAlu); ring.rotation.x = Math.PI / 2; ring.position.y = 0.26; st.add(ring);
          const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.025, 20), mAlu); ft.position.y = 0.0125; st.add(ft); } }
      /* (v24.22) THE STOCK: every piece a real model (the PIECES), collected here by kind and by where it stands, then
         stood all at once as InstancedMeshes (manyOf) — one draw a kind a place, each place culled on its own */
      const stock = new Map();                                     // `${key}|${place}` → [{ x, y, z, ry, rx, rz, s }]
      const put = (key, place, x, y, z, ry = 0, rx = 0, s = 1, rz = 0) => {
        const k = key + '|' + place; if (!stock.has(k)) stock.set(k, []); stock.get(k).push({ x, y, z, ry, rx, rz, s }); };
      const CASED = ['e4somdej', 'e4khunpaen', 'e4rian', 'e4jatukham'];   // the four cased kinds, dealt in turn along a row
      const CASED_S = { e4somdej: 1.15, e4khunpaen: 1, e4rian: 1, e4jatukham: 0.92 };   // the Somdej to a cased one's real 6 cm
      const cardMats = [0, 1, 2, 3].map(k => { const t = tCards.clone(); t.repeat.set(0.25, 1); t.offset.set(k * 0.25, 0); t.needsUpdate = true; madeTex.push(t); return M({ map: t, roughness: 0.8 }); });
      const priceCard = (x, y, z, ry, rx, k, sc = 1) => { const c2 = mesh(new THREE.PlaneGeometry(0.036 * sc, 0.024 * sc), cardMats[k % 4], x, y, z); c2.rotation.set(rx, ry, 0, 'YXZ'); return c2; };
      const mStand = M({ color: 0x7a1016, roughness: 0.5 });
      /* the two wall cabinets: white carcass, pale oak shelves, glass fronts, an LED strip under each shelf — full now:
         statues on the top shelf, a row of cased amulets on a sloped velvet board, takruts, Pidta, a meed mor and small
         Kring on the next, temple boxes at the bottom */
      const cabinet = (sx) => {
        const X = sx * 2.17, Z0 = -0.7, Z1 = 2.1, L = Z1 - Z0, ZC = (Z0 + Z1) / 2, D = 0.44, FX = sx * (2.17 - D / 2);   // FX: its glass front
        bx(0.02, 2.05, L, mVel, X + sx * (D / 2 - 0.01), 1.085, ZC);                         // the carcass: its back (v24.22: red velvet — white, it was the brightest thing in every close shot of the stock),
        for (const zz of [Z0, Z1]) bx(D, 2.05, 0.02, mGloss, X, 1.085, zz);                  // its ends,
        for (const y of [0.11, 2.1]) bx(D, 0.02, L, mGloss, X, y, ZC);                       // its floor and top (the inside shows through the glass)
        bx(D - 0.06, 0.1, L - 0.02, mBlack, X, 0.05, ZC);                     // the plinth, set back
        for (const y of [0.42, 0.86, 1.3, 1.74]) {
          bx(D - 0.04, 0.03, L - 0.06, mOak, X - sx * 0.01, y, ZC);
          bx(0.012, 0.006, L - 0.12, mLed, FX - sx * 0.03, y - 0.02, ZC);
        }
        for (const zz of [Z0 + 0.02, ZC, Z1 - 0.02]) bx(0.025, 2.0, 0.025, mAlu, FX, 1.08, zz);
        for (const y of [0.1, 2.08]) bx(0.025, 0.025, L, mAlu, FX, y, ZC);
        const gl = pl(L - 0.06, 1.96, mGlass, FX, 1.09, ZC, 0, -sx * Math.PI / 2); gl.renderOrder = 2;
        const face = -sx * Math.PI / 2, side = sx < 0 ? 'L' : 'R', top = (y) => y + 0.015;
        /* the top shelf: a Buddha in the middle, Kring and Pidta images either side of him, each on a round red stand,
           their faces to the shop (v24.22: nine where five stood a metre apart) */
        for (const [dz, key, s] of [[-1.2, 'e4pidta', 2.4], [-0.9, 'e4kring', 3.0], [-0.6, 'e4pidta', 2.8], [-0.3, 'e4kring', 3.4], [0, 'e4bucha', 0.72],
                                    [0.3, 'e4kring', 3.4], [0.6, 'e4pidta', 2.8], [0.9, 'e4kring', 3.0], [1.2, 'e4pidta', 2.4]]) {
          const z = ZC + dz, x = X - sx * 0.04, rs = key === 'e4bucha' ? 0.09 : key === 'e4kring' ? 0.05 : 0.045;
          mesh(new THREE.CylinderGeometry(rs, rs + 0.005, 0.03, 20), mStand, x, top(1.74) + 0.015, z);
          put(key, 'cab' + side + 'top', x, top(1.74) + 0.03, z, face, 0, s);
        }
        /* the middle shelf: a velvet board leaning back 20° toward the wall, two rows of cased amulets leaning on it the
           way a dealer pins them, faces to the aisle, a price card in front of some */
        /* (v24.22: three rows of twenty-two, a piece every 11 cm the way a dealer's board is pinned — two rows of eight a
           third of a metre apart read as a board with a few things left on it; in two places, each near or far on its own) */
        { const lean = 0.35, bh = 0.37, n = 22, y0 = top(1.3), x0 = X - sx * 0.12;          // x0: the board's foot, toward the aisle
          const board = mesh(new THREE.BoxGeometry(0.012, bh, L - 0.16), mVel, x0 + sx * (0.006 + Math.sin(lean) * bh / 2), y0 + Math.cos(lean) * bh / 2, ZC);
          board.rotation.z = -sx * lean;
          for (const [row, dy] of [[0, 0.004], [1, 0.118], [2, 0.232]]) for (let i = 0; i < n; i++) {
            const z = Z0 + 0.16 + (i + 0.5 + (row % 2) * 0.5) * (L - 0.4) / n, key = CASED[(i + row * 2) % 4];
            put(key, 'cab' + side + 'mid' + (i < n / 2 ? 0 : 1), x0 - sx * 0.008 + sx * Math.tan(lean) * dy, y0 + dy, z, face, -lean, CASED_S[key]);
            if (row === 0 && i % 4 === 1) priceCard(x0 - sx * 0.06, y0 + 0.002, z, face, -Math.PI / 2 + 0.3, i);
          }
        }
        /* the lower shelf: a takrut set on its pad, Pidta and small Kring on stands, a meed mor on its rest */
        { const y = top(0.86), x = X - sx * 0.06;
          for (const pz of [0.4, 1.95]) {                                                 // (v24.22) two takrut sets on their pads
            mesh(new THREE.BoxGeometry(0.22, 0.012, 0.42), mVel, x, y + 0.006, Z0 + pz);
            for (let k = 0; k < 3; k++) put('e4takrutsm', 'cab' + side + 'low', x - sx * 0.02, y + 0.0185, Z0 + pz - 0.13 + k * 0.13, face, 0, 0.07, Math.PI / 2);
          }
          for (const [dz, key, s] of [[0.78, 'e4pidta', 1.6], [0.95, 'e4kring', 1.8], [1.12, 'e4pidta', 1.6], [1.29, 'e4kring', 2.0], [1.46, 'e4pidta', 1.6], [1.63, 'e4kring', 1.8]]) {
            mesh(new THREE.CylinderGeometry(0.03, 0.032, 0.02, 14), mStand, x, y + 0.01, Z0 + dz);
            put(key, 'cab' + side + 'low', x, y + 0.02, Z0 + dz, face, 0, s);
          }
          const rest = mesh(new THREE.BoxGeometry(0.06, 0.03, 0.24), mVel, x, y + 0.015, Z0 + 2.5); void rest;      // (v24.22: past the second takrut set)
          put('e4meedmor', 'cab' + side + 'low', x, y + 0.031, Z0 + 2.5, face, 0, 1);   // along the shelf, its carved side to the aisle
        }
        /* the bottom shelf: the temples' own boxes, red and gold, stacked */
        { const y = top(0.42), r = rng(sx < 0 ? 4921 : 4923);
          for (let k = 0; k < 7; k++) { const w = 0.07 + r() * 0.05, h = 0.04 + r() * 0.03, z = Z0 + 0.25 + k * 0.36 + r() * 0.08;
            const bxm = bx(0.1 + r() * 0.06, h, w, k % 3 === 2 ? mGoldTrim : mRed, X - sx * (0.02 + r() * 0.06), y + h / 2, z);
            bxm.rotation.y = (r() - 0.5) * 0.4;
            if (k % 2 === 0) { const h2 = 0.03 + r() * 0.02; bx(0.09, h2, w * 0.9, k % 4 ? mRed : mGoldTrim, X - sx * 0.05, y + h + h2 / 2, z + 0.01).rotation.y = (r() - 0.5) * 0.5; } }
        }
        return { X, ZC, L, Z0 };
      };
      cabinet(-1); cabinet(1);
      /* the back wall's units (BU, built above): on the cupboard's top a velvet board of cased amulets, two rows of thirteen
         leaning back to the wall; Kring, Pidta and a Buddha on each shelf, each on its red stand, faces to the shop */
      for (const sx of [-1, 1]) {
        const side = sx < 0 ? 'L' : 'R', W2 = BU.x1 - BU.x0, cx = sx * (BU.x0 + BU.x1) / 2, zf = SHOP.z0 + BU.d, zs = SHOP.z0 + BU.d / 2 + 0.02;
        { const lean = 0.35, bh = 0.26, n = 13, BW = W2 - 0.12, zfoot = zf - 0.1, y0 = BU.base, pitch = (BW - 0.06) / n;
          const board = mesh(new THREE.BoxGeometry(BW, bh, 0.012), mVel, cx, y0 + Math.cos(lean) * bh / 2, zfoot - (0.006 + Math.sin(lean) * bh / 2));
          board.rotation.x = -lean;
          for (const [row, dy] of [[0, 0.004], [1, 0.118]]) for (let i = 0; i < n; i++) {
            const x = cx - BW / 2 + 0.03 + (i + 0.5 + (row % 2) * 0.5) * pitch, key = CASED[(i + row * 2 + (sx < 0 ? 1 : 3)) % 4];
            if (row === 1 && i === n - 1) continue;                                     // the staggered row is one short
            put(key, 'bu' + side + 'b' + (i < 7 ? 0 : 1), x, y0 + dy, zfoot + 0.008 - Math.tan(lean) * dy, 0, -lean, CASED_S[key]);
            if (row === 0 && i % 4 === 2) priceCard(x, y0 + 0.002, zfoot + 0.05, 0, -Math.PI / 2 + 0.3, i);
          }
        }
        for (const [y, place, row] of [[BU.ys[0], 's1', [['e4kring', 3.0], ['e4pidta', 2.6], ['e4kring', 3.4], ['e4bucha', 0.5], ['e4kring', 3.4], ['e4pidta', 2.6], ['e4kring', 3.0]]],
                                       [BU.ys[1], 's2', [['e4pidta', 2.8], ['e4kring', 3.6], ['e4bucha', 0.62], ['e4kring', 3.6], ['e4pidta', 2.8]]]]) {
          const step = (W2 - 0.1) / row.length;
          row.forEach(([key, sc], k) => { const x = cx - (W2 - 0.1) / 2 + (k + 0.5) * step, rs = key === 'e4bucha' ? 0.065 : key === 'e4kring' ? 0.05 : 0.045;
            mesh(new THREE.CylinderGeometry(rs, rs + 0.005, 0.03, 18), mStand, x, y + 0.015, zs);
            put(key, 'bu' + side + place, x, y + 0.03, zs, 0, 0, sc); });
        }
      }
      /* the altar's own images: the Buddha on the top tier, a Kring either side of him on the middle tier */
      { const A = SHRINE, T2 = A.tiers[2], T1 = A.tiers[1];
        mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 24), mGoldTrim, 0, T2.y + T2.h + 0.025, SHOP.z0 + T2.d / 2);
        put('e4bucha', 'altar', 0, T2.y + T2.h + 0.05, SHOP.z0 + T2.d / 2, 0, 0, 1);
        for (const sx of [-1, 1]) { const z = SHOP.z0 + (T1.d + T2.d) / 2;
          mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.025, 18), mGoldTrim, sx * 0.2, T1.y + T1.h + 0.0125, z);
          put('e4kring', 'altar', sx * 0.2, T1.y + T1.h + 0.025, z, 0, 0, 3.6); } }

      /* his counter (v24.22): a lit glass display counter, as the real shops have — an aluminium frame, a glass front,
         sides and top, and inside a red tray of compartments, each holding a piece of his stock (the PIECES) with its
         price card; on the glass his laptop with the shop's sales on it (Chad: "why he is recording sales on paper? It
         makes no sense. It should be on laptop"), his notebook and pen, his phone, a loupe, the PayNow stand, a
         calculator, a stand of his new cards. The top's upper face stays at C.h + 0.046, where everything on it has
         always stood */
      { const C = COUNTER, W = C.x1 - C.x0, FZ = C.z + C.d / 2, BZ = C.z - C.d / 2, top = C.h + 0.046;
        bx(W, 0.5, C.d, mGloss, 0, 0.25, C.z);                                           // the white cupboard under it
        pl(W - 0.1, 0.16, M({ map: tex(makeCounterFascia(THREE, cnv)), roughness: 0.5 }), 0, 0.3, FZ + 0.002);   // (v24.22) its fascia: what the shop sells
        const TY = DISPLAY.floor, TH = top - 0.012 - 0.5;                                 // the tray's floor; the glass's height
        bx(W - 0.03, 0.02, C.d - 0.03, mVel, 0, TY - 0.01, C.z);                        // the tray's red velvet floor
        { const dz = (C.d - 0.06) / DISPLAY.rows, dx = (W - 0.06) / DISPLAY.cols, mPart = mStand;   // its partitions
          for (let i = 0; i <= DISPLAY.rows; i++) bx(W - 0.06, 0.026, 0.006, mPart, 0, TY + 0.013, BZ + 0.03 + i * dz);
          for (let j = 0; j <= DISPLAY.cols; j++) bx(0.006, 0.026, C.d - 0.06, mPart, C.x0 + 0.03 + j * dx, TY + 0.013, C.z); }
        for (const [w, x, z, ry] of [[W - 0.02, 0, FZ, 0], [W - 0.02, 0, BZ, Math.PI], [C.d - 0.02, C.x0 + 0.005, C.z, -Math.PI / 2], [C.d - 0.02, C.x1 - 0.005, C.z, Math.PI / 2]]) {
          const gp = pl(w, TH, mGlass, x, 0.5 + TH / 2, z, 0, ry); gp.renderOrder = 2; }  // the glass front, his sliding doors at the back, the ends
        const gt = pl(W - 0.03, C.d - 0.03, mGlass, 0, top - 0.006, C.z, -Math.PI / 2); gt.renderOrder = 2;   // the glass top
        for (const x of [C.x0 + 0.01, C.x1 - 0.01]) for (const z of [FZ, BZ]) bx(0.02, TH + 0.012, 0.02, mAlu, x, 0.5 + (TH + 0.012) / 2, z);
        for (const z of [FZ, BZ]) { bx(W, 0.014, 0.022, mAlu, 0, top - 0.007, z); bx(W, 0.02, 0.022, mAlu, 0, 0.51, z); }
        for (const x of [C.x0 + 0.01, C.x1 - 0.01]) bx(0.022, 0.014, C.d, mAlu, x, top - 0.007, C.z);
        bx(0.012, TH, 0.012, mAlu, 0, 0.5 + TH / 2, FZ);                                   // the front's middle mullion
        bx(W - 0.08, 0.008, 0.01, mLed, 0, top - 0.026, FZ - 0.03);                        // the LEDs under the top's front edge
        bx(W - 0.08, 0.008, 0.01, mLed, 0, top - 0.026, BZ + 0.03);
        /* the compartments' stock, dealt from a fixed seed: cased amulets lying face up (their tops to the back, so they
           read upright from the customer's side), Pidta and Kring standing, a takrut lying, a card beside some */
        { const r = rng(4931), dz = (C.d - 0.06) / DISPLAY.rows, dx = (W - 0.06) / DISPLAY.cols;
          for (let i = 0; i < DISPLAY.rows; i++) for (let j = 0; j < DISPLAY.cols; j++) {
            const cx = C.x0 + 0.03 + (j + 0.5) * dx + (r() - 0.5) * 0.016, cz = BZ + 0.03 + (i + 0.5) * dz + (r() - 0.5) * 0.012, ry = (r() - 0.5) * 0.14;
            const place = 'counter' + Math.floor(j / 7), q = r();                            // four places along it (each culled, and near or far, on its own)
            if (q < 0.06) continue;                                                       // an empty one or two: sold
            if (q < 0.70) { const key = CASED[(i * 7 + j * 3) % 4], s = CASED_S[key], h = { e4somdej: 0.052, e4khunpaen: 0.056, e4rian: 0.05, e4jatukham: 0.064 }[key] * s;
              put(key, place, cx, TY + 0.0055 * s, cz + h / 2, ry, -Math.PI / 2, s); }
            else if (q < 0.80) put('e4pidta', place, cx, TY, cz, ry, 0, 1);
            else if (q < 0.90) put('e4kring', place, cx, TY, cz, ry, 0, 1);
            else put('e4takrutsm', place, cx, TY + 0.0062, cz, ry, 0, 0.07, Math.PI / 2);
            if (r() < 0.32) priceCard(cx + dx * 0.27, TY + 0.0015, cz + dz * 0.37, ry, -Math.PI / 2, i + j, 0.78);   // in the cell's front corner, clear of the piece
          }
        }
        /* the notebook he keeps: what he studies, and (the endings) what he saw — never his sales */
        const bk = new THREE.Group(); bk.position.set(BOOK_AT.x, top, BOOK_AT.z); bk.rotation.y = 0.06; S0.add(bk); bk.userData.dyn = true; shop.ledger = bk;
        const cover = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.31), M({ color: 0x2a3a5a, roughness: 0.6 })); cover.position.y = 0.006; bk.add(cover);
        const pen = new THREE.Group(); pen.position.set(PEN_AT.x, top + 0.0048, PEN_AT.z); pen.rotation.set(0, -0.5, Math.PI / 2); S0.add(pen); pen.userData.dyn = true; shop.pen = pen;
        { const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.004, 0.14, 8), M({ color: 0x1a2a6a, roughness: 0.3 })); pen.add(b2);
          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.004, 0.014, 8), mAlu); tip.position.y = -0.077; tip.rotation.x = Math.PI; pen.add(tip); }
        /* his phone: face up, its screen dark until a message comes (shop.phoneOn), then its lock screen with the message
           on it (shop.phoneWho: Pong's in the opening, the Ajahn's in ending B's coda). The screen is ALWAYS mapped and
           only its colour lights it, so waking it never asks for a new program on screen (v15.1). It reads the right
           way up from his side of the counter, where both shots of it stand. */
        const ph = new THREE.Group(); ph.position.set(0.48, top, C.z + 0.04); ph.rotation.y = -0.3; S0.add(ph); ph.userData.dyn = true;
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.009, 0.158), M({ color: 0x18181c, roughness: 0.25, metalness: 0.4 })); body.position.y = 0.0045; ph.add(body);
        const [pc, px] = sized(cnv, 256, 557); px.fillStyle = '#000'; px.fillRect(0, 0, 256, 557);
        const scr = B({ color: 0x050608, map: tex(done(THREE, pc, false)) });
        const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.148), scr); sc.rotation.set(-Math.PI / 2, 0, Math.PI); sc.position.y = 0.0095; ph.add(sc);
        shop.phone = { g: ph, scr, base: ph.position.clone(), x: px, drawn: '' };
        bx(0.09, 0.016, 0.13, M({ color: 0x2a2a2e, roughness: 0.6 }), 0.24, top + 0.008, C.z - 0.12).rotation.y = 0.2;   // the calculator
        { const cs = bx(0.1, 0.05, 0.04, mAlu, -1.02, top + 0.025, C.z + 0.12); cs.rotation.x = -0.2;
          bx(0.09, 0.055, 0.003, M({ color: 0xf6f4ee, roughness: 0.7 }), -1.02, top + 0.05, C.z + 0.11).rotation.x = -0.35; }
        /* the PayNow stand at the customer's corner of the counter, as every shop in Singapore has one */
        { const g = new THREE.Group(); g.position.set(-1.32, top, C.z + 0.2); g.rotation.y = 0.15; S0.add(g);
          const card2 = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.12), M({ map: tex(makePayNow(THREE, cnv)), roughness: 0.6 })); card2.position.set(0, 0.068, 0); card2.rotation.x = -0.18; g.add(card2);
          const acr = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.006, 0.05), mGlass); acr.position.y = 0.003; g.add(acr);
          const back = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.12), M({ color: 0xf0f0f0, roughness: 0.6 })); back.position.set(0, 0.068, -0.002); back.rotation.set(-0.18, Math.PI, 0); g.add(back); }
        /* his loupe beside the laptop: a jeweller's glass, a dealer's first tool */
        { const lg = new THREE.Group(); lg.position.set(-0.52, top, C.z - 0.02); lg.rotation.set(0, 0.6, 0); S0.add(lg);
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.022, 16), mBlack); barrel.rotation.z = Math.PI / 2; barrel.position.y = 0.016; lg.add(barrel);
          const lens = new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), M({ color: 0xcfe0ec, roughness: 0.02, metalness: 0.2, envMapIntensity: 4 })); lens.rotation.y = Math.PI / 2; lens.position.set(0.0115, 0.016, 0); lg.add(lens); }
        /* HIS LAPTOP, on the glass in front of his place, its screen the shop's sales (shop.lap: drawn when it changes,
           lit only when he wakes it). His own laptop — the one his dashcam orders climbed on in episode 3 chapter 1's film
           (`reuse`); its screen faces the model's own −x, so a quarter turn faces it at him. A drawn one stands in until
           the file lands (kept out of the merge — the v24.14 law) */
        { const [lc, lx] = sized(cnv, 1024, 720); lx.fillStyle = '#000'; lx.fillRect(0, 0, 1024, 720);
          const lt = tex(done(THREE, lc, false));
          lt.repeat.set(LAP.uv[0], LAP.uv[1]); lt.offset.set(LAP.uv[2], LAP.uv[3]);       // the screen's UV island onto the whole canvas (measured)
          const scrM = B({ color: 0x050608, map: lt });
          shop.lap = { x: lx, t: lt, m: scrM, sig: '', on: 0 };
          const old = new THREE.Group(); old.position.set(LAP.x, top, LAP.z); old.rotation.y = LAP.ry; old.userData.dyn = true; S0.add(old);
          const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.016, 0.24), mBlack); base.position.y = 0.008; old.add(base);
          const lid = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.23), scrM); lid.position.set(0.09, 0.12, 0); lid.rotation.set(0, -Math.PI / 2, 0); lid.rotateX(-0.41); old.add(lid);
          parseOnce('filmlaptop').then(({ scene: src }) => {
            if (!alive) return;
            const g = src.clone(true); g.position.set(LAP.x, top, LAP.z); g.rotation.y = LAP.ry;
            g.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = true;
              const m = o.material; o.material = (m && m.name === 'screen') ? scrM : m.clone(); if (o.material !== scrM) mats.push(o.material); });
            S0.add(g); old.visible = false;
          }).catch(err => { console.warn('filmlaptop failed to load', err); if (ctx.loadFail) ctx.loadFail('filmlaptop', err); }); }
        /* his stool behind it */
        { const st = new THREE.Group(); st.position.set(0.55, 0, C.z - 0.85); S0.add(st);
          const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), M({ color: 0x2a2a2e, roughness: 0.6 })); seat.position.y = 0.66; st.add(seat);
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.64, 8), mAlu); leg.position.y = 0.32; st.add(leg);
          const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18), mAlu); ft.position.y = 0.01; st.add(ft); }
        solids.push(hidBox(W, 1.0, C.d, 0, 0.5, C.z, S0));
      }

      /* the carton half unpacked by the right cabinet, its flaps out, bubble wrap spilling */
      { const g = new THREE.Group(); g.position.set(1.35, 0, 0.9); g.rotation.y = -0.35; S0.add(g);
        const mC = M({ map: tCart, roughness: 0.9 }), mCin = M({ color: 0x8a6a42, roughness: 0.95, side: THREE.DoubleSide });
        const W2 = 0.5, H2 = 0.36, D2 = 0.4;
        for (const [w, x, z, ry] of [[W2, 0, D2 / 2, 0], [W2, 0, -D2 / 2, Math.PI], [D2, W2 / 2, 0, Math.PI / 2], [D2, -W2 / 2, 0, -Math.PI / 2]]) {
          const f = new THREE.Mesh(new THREE.PlaneGeometry(w, H2), mC); f.position.set(x, H2 / 2, z); f.rotation.y = ry; g.add(f);
          const fi = new THREE.Mesh(new THREE.PlaneGeometry(w, H2), mCin); fi.position.set(x * 0.98, H2 / 2, z * 0.98); fi.rotation.y = ry + Math.PI; g.add(fi);
          const fl = new THREE.Mesh(new THREE.PlaneGeometry(w, D2 * 0.48), mCin); fl.position.set(x, H2, z); fl.rotation.set(0, ry, 0);
          fl.rotateX(-Math.PI / 2 - 0.55); fl.translateY(D2 * 0.24); g.add(fl);
        }
        const mBub = M({ map: tBub, roughness: 0.15, transparent: true, depthWrite: false, side: THREE.DoubleSide });
        const bw = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mBub); bw.scale.set(1.1, 0.55, 0.9); bw.position.set(0.02, H2 + 0.02, 0); g.add(bw);
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), mBub); sp.rotation.set(-Math.PI / 2 + 0.08, 0, 0.3); sp.position.set(-0.42, 0.012, 0.12); g.add(sp);
        solids.push(hidBox(0.56, 0.4, 0.46, 1.35, 0.2, 0.9, S0));
      }

      /* the congratulations stand by the door: a tripod, a round of flowers, two red ribbons — 开张大吉, GRAND OPENING */
      const flowerStand = (px, pz, pry, words, seed, cols = [0xd8202a, 0xf2c030, 0xf27aa0, 0xf6f0e0, 0xe8642a]) => {
        const g = new THREE.Group(); g.position.set(px, 0, pz); g.rotation.y = pry; S0.add(g); g.userData.flowers9 = 1;
        const mLeg = M({ color: 0xc8a050, roughness: 0.4, metalness: 0.6 });
        for (const a of [0, 2.1, 4.2]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.45, 6), mLeg); l.position.set(Math.cos(a) * 0.14, 0.7, Math.sin(a) * 0.14 - 0.05); l.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12); g.add(l); }
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 28), M({ color: 0x2e5a2e, roughness: 0.8 })); disc.rotation.x = Math.PI / 2; disc.position.set(0, 1.5, 0); g.add(disc);
        const n = 120, fm = cols.map(c2 => M({ color: c2, roughness: 0.7 }));
        const fg = new THREE.SphereGeometry(0.034, 8, 6), ins = fm.map(m2 => new THREE.InstancedMesh(fg, m2, n));
        const cnt = fm.map(() => 0), mm = new THREE.Matrix4(), rr = rng(seed);
        for (let k = 0; k < n * 2; k++) { const a = rr() * Math.PI * 2, d = Math.sqrt(rr()) * 0.34, ci = rr() * cols.length | 0; if (cnt[ci] >= n) continue;
          mm.makeTranslation(Math.cos(a) * d, 1.5 + Math.sin(a) * d, 0.04 + (0.34 - d) * 0.18 + rr() * 0.02); ins[ci].setMatrixAt(cnt[ci]++, mm); }
        ins.forEach((im, i) => { im.count = cnt[i]; g.add(im); });
        words.forEach(([t, lat, x]) => {
          const rb = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 1.05), M({ map: tex(makeRibbon(THREE, cnv, t, lat)), roughness: 0.4, side: THREE.DoubleSide }));
          rb.position.set(x, 0.92, 0.07); rb.rotation.z = -Math.sign(x) * 0.05; g.add(rb); });
        solids.push(hidBox(0.6, 1.6, 0.5, px, 0.8, pz, S0));
      };
      /* (v24.37) by the door's other side now, its flowers to the corridor as a well-wisher's stand faces: on the left it
         stood in the middle of a phone's look out from behind the counter, over the corridor and the shops across it where
         the people now pass, and it showed the corridor its bare back */
      flowerStand(1.62, 2.45, -0.35, [['开张大吉', false, -0.29], ['GRAND OPENING', true, 0.29]], 4851);   // (v24.5, L6-5: it read GRANDOPENING)
      /* (v24.37) and outside it in the corridor, two more from well-wishers, as a shop that has just opened has them lined up
         at its front: 生意兴隆 and 财源广进 (may business thrive, may wealth come in), 大展鸿图 and 开张志喜 (great plans
         unfolding, joy at the opening) */
      flowerStand(1.8, 3.45, -0.12, [['生意兴隆', false, -0.29], ['财源广进', false, 0.29]], 4853, [0xf27aa0, 0xf6f0e0, 0xd8202a, 0xf2b8d0, 0xfaf6ee]);
      flowerStand(2.65, 3.6, -0.3, [['大展鸿图', false, -0.29], ['开张志喜', false, 0.29]], 4857, [0xf2c030, 0xe8642a, 0xf6f0e0, 0xd8202a, 0xf2d870]);
      /* (v24.37) the ceiling's air-conditioner, as every unit has one: a white cassette, its grille and its four vents */
      { const yC = SHOP.H - 0.022, zC = 0.35;
        bx(0.84, 0.04, 0.84, mGloss, 0, yC, zC);
        bx(0.46, 0.006, 0.46, M({ color: 0xc8ccd0, roughness: 0.6 }), 0, yC - 0.022, zC);
        for (const [dx, dz, w, d] of [[0, -0.33, 0.6, 0.06], [0, 0.33, 0.6, 0.06], [-0.33, 0, 0.06, 0.6], [0.33, 0, 0.06, 0.6]]) bx(w, 0.006, d, M({ color: 0x5a5e64, roughness: 0.7 }), dx, yC - 0.021, zC + dz); }
      /* (v24.37) his door mat inside the shutter's line, and on his counter's end the casing he does, on an acrylic stand */
      { const mat = pl(1.1, 0.55, M({ map: tex(makeDoorMat(THREE, cnv)), roughness: 0.95 }), -0.35, 0.004, 2.55, -Math.PI / 2); void mat;
        const sg = pl(0.15, 0.21, M({ map: tex(makeCasingSign(THREE, cnv)), roughness: 0.35 }), -1.25, COUNTER.h + 0.046 + 0.112, COUNTER.z + 0.08, -0.18, 0); void sg;
        bx(0.17, 0.012, 0.07, M({ color: 0xe8f0f2, roughness: 0.1, transparent: true, opacity: 0.5 }), -1.25, COUNTER.h + 0.046 + 0.006, COUNTER.z + 0.09); }

      /* THE SHUTTER: the curtain hangs from its drum (y 2.8) and rises into it; the light comes in under its edge */
      { const SW = SHOP.x1 - SHOP.x0 - 0.1, TOP = 2.8;
        bx(SW + 0.2, 0.34, 0.34, mShutPaint, 0, TOP + 0.17, SHOP.z1 + 0.12);                     // the drum's housing
        for (const sx of [-1, 1]) bx(0.07, TOP, 0.09, mShutPaint, sx * (SW / 2 + 0.04), TOP / 2, SHOP.z1);   // the guide rails
        const g = new THREE.PlaneGeometry(SW, 1); g.translate(0, -0.5, 0);
        const ct = tSlat.clone(); ct.needsUpdate = true; madeTex.push(ct);
        const cm = M({ map: ct, roughness: 0.5, metalness: 0.55, side: THREE.DoubleSide });
        const cur = new THREE.Mesh(g, cm); cur.position.set(0, TOP, SHOP.z1); cur.userData.dyn = true; S0.add(cur);
        const bar = new THREE.Mesh(new THREE.BoxGeometry(SW, 0.06, 0.05), mShutPaint); bar.userData.dyn = true; S0.add(bar);
        for (const sx of [-0.6, 0.6]) { const hd = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.04), mAlu); hd.position.set(sx, 0, -0.04); bar.add(hd); }
        shop.curtain = cur; shop.curTex = ct; shop.bar = bar; shop.top = TOP;
        /* the light it lets in: a warm-grey bar on the floor that grows inward as it rises */
        const sm = B({ map: tGl, color: 0xffe2c0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
        const sp = new THREE.Mesh(new THREE.PlaneGeometry(SW + 1.2, 1), sm); sp.rotation.x = -Math.PI / 2; sp.position.set(0, 0.006, SHOP.z1); sp.userData.dyn = true; S0.add(sp);
        shop.spill = sp; shop.spillMat = sm;
      }

      /* (v24.37) THE MALL OPEN ROUND HIM (Chad, 2 Nov 2026: "Also i think the players amulet shop can still be improved more.
         And also the outside of the amulet shop too. Why are other stores also closed. Why not show real people walking past
         the shop etc."). The units the films can see are open for the morning's trade, each a room behind its rolled-up
         shutter, stocked as its kind of shop is and lit by its own ceiling (painted light: unlit, every face as bright as the
         light on it, v15.1): across the corridor the goldsmith (a phone's look out of his shop holds its counter and its
         man), the clock shop and the provision shop (a desktop's), and either side of his own the tailor and the
         prayer-goods shop (a desktop's edges as his shutter goes up). The units no shot sees keep their shutters down.
         Each unit draws in three meshes — its colours, its pictures (makeMallAtlas), its glass. Local to the unit: its
         front on z 0 facing +z, its room to −z, x across its front */
      const MAT_A = makeMallAtlas(THREE, cnv), MC = MAT_A.cells;
      const mMallC = B({ vertexColors: true, side: THREE.DoubleSide }), mMallT = B({ map: tex(MAT_A.tex), vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.5 });
      const mMallG = B({ color: 0xe8f4f8, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
      const _mc = new THREE.Color();
      function mallRoom(kind, cx, zf, face) {
        const W2 = 2.17, D = 5.6, HC = 2.95, V = { p: [], c: [] }, A = { p: [], c: [], u: [] }, GL = { p: [], c: [] };
        const lc = (hex, k = 1) => { _mc.set(hex); return [_mc.r * k, _mc.g * k, _mc.b * k]; };
        const q = (T, a, b, c2, d, ca) => { T.p.push(...a, ...b, ...c2, ...a, ...c2, ...d); for (let i = 0; i < 6; i++) T.c.push(...ca); };
        const pic = (a, b, c2, d, cell, k = 1) => { q(A, a, b, c2, d, lc(0xffffff, k)); const [u0, v0, u1, v1] = cell; A.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1); };
        /* a box, each face as bright as the light on it: [top, bottom, +x, −x, +z (the front), −z] */
        const KB = [0.95, 0.42, 0.72, 0.72, 0.84, 0.6];
        const box = (x0, x1, y0, y1, z0, z1, hex, K = KB, T = V) => {
          const f = (i) => lc(hex, K[i]);
          q(T, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], f(0)); q(T, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], f(1));
          q(T, [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], f(2)); q(T, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], f(3));
          q(T, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], f(4)); q(T, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], f(5));
        };
        /* pictures on the room's three walls, each read from inside: the back from −x to +x; the −x wall from the front
           back; the +x wall from the back to the front */
        const onBack = (x0, x1, y0, y1, cell, k) => pic([x0, y0, -D + 0.012], [x1, y0, -D + 0.012], [x1, y1, -D + 0.012], [x0, y1, -D + 0.012], cell, k);
        const onLeft = (z0, z1, y0, y1, cell, k) => pic([-W2 + 0.012, y0, z0], [-W2 + 0.012, y0, z1], [-W2 + 0.012, y1, z1], [-W2 + 0.012, y1, z0], cell, k);
        const onRight = (z0, z1, y0, y1, cell, k) => pic([W2 - 0.012, y0, z1], [W2 - 0.012, y0, z0], [W2 - 0.012, y1, z0], [W2 - 0.012, y1, z1], cell, k);
        const RM = { gold: [0xf2f0e8, 0xe6e2d8, 0x7a1214], clock: [0xe8dcc4, 0xcfc4ae], prov: [0xd8ccb0, 0xc4b89e], tailor: [0xece4dc, 0xd2c8be], prayer: [0xd8b896, 0xc8b49a, 0x7a1416] }[kind];   // [walls, floor, back wall]
        /* the room: its floor, ceiling, walls, the light panels in its ceiling */
        q(V, [-W2, 0.003, 0], [W2, 0.003, 0], [W2, 0.003, -D], [-W2, 0.003, -D], lc(RM[1], 0.74));
        q(V, [-W2, HC, 0], [W2, HC, 0], [W2, HC, -D], [-W2, HC, -D], lc(0xf4f2ec, 0.9));
        q(V, [-W2, 0, -D], [W2, 0, -D], [W2, HC, -D], [-W2, HC, -D], lc(RM[2] || RM[0], 0.8));
        for (const sx of [-1, 1]) q(V, [sx * W2, 0, -0.35], [sx * W2, 0, -D], [sx * W2, HC, -D], [sx * W2, HC, -0.35], lc(RM[0], 0.86));   /* (v25.5) from behind the unit's pillar, whose inner face is this plane */
        for (const [px, pz] of [[-1.1, -1.2], [1.1, -1.2], [-1.1, -3.4], [1.1, -3.4]]) box(px - 0.3, px + 0.3, HC - 0.02, HC - 0.005, pz - 0.3, pz + 0.3, 0xffffff, [1, 1, 1, 1, 1, 1]);
        box(-W2, W2, 0, 0.1, -D, -D + 0.02, 0x8a8478);                                     // the skirting
        /* a glass counter: its base, a coloured band, the tray under the glass, the glass box over it */
        const glassCounter = (x0, x1, z0, z1, h, base, band, tray) => {
          box(x0, x1, 0, h - 0.22, z0, z1, base);
          box(x0 - 0.005, x1 + 0.005, h - 0.24, h - 0.22, z0 - 0.005, z1 + 0.005, band, [1, 0.6, 0.9, 0.9, 0.95, 0.8]);
          if (tray) { const along = Math.abs(x1 - x0) >= Math.abs(z1 - z0);
            if (along) pic([x0 + 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z0 + 0.03], tray, 1);
            else pic([x1 - 0.03, h - 0.215, z1 - 0.03], [x1 - 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z0 + 0.03], [x0 + 0.03, h - 0.215, z1 - 0.03], tray, 1); }
          box(x0, x1, h - 0.22, h, z0, z1, 0xffffff, [1, 1, 1, 1, 1, 1], GL);
          for (const xx of [x0, x1]) for (const zz of [z0, z1]) box(xx - 0.008, xx + 0.008, h - 0.22, h, zz - 0.008, zz + 0.008, 0xc8ccd0, [0.95, 0.5, 0.8, 0.8, 0.85, 0.7]);
        };
        const cyl = (x, z, y0, y1, rad, n, hex) => { for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
          q(V, [x + Math.cos(a0) * rad, y0, z + Math.sin(a0) * rad], [x + Math.cos(a1) * rad, y0, z + Math.sin(a1) * rad], [x + Math.cos(a1) * rad, y1, z + Math.sin(a1) * rad], [x + Math.cos(a0) * rad, y1, z + Math.sin(a0) * rad], lc(hex, 0.7 + 0.25 * Math.cos((a0 + a1) / 2 - 0.6)));
          V.p.push(x, y1, z, x + Math.cos(a0) * rad, y1, z + Math.sin(a0) * rad, x + Math.cos(a1) * rad, y1, z + Math.sin(a1) * rad); const t = lc(hex, 0.95); V.c.push(...t, ...t, ...t); } };
        const rr = rng(6200 + Math.round(cx * 10) + (face > 0 ? 0 : 500));
        if (kind === 'gold') {
          /* the goldsmith: white and bright, a red back wall of chains, mirrors down both sides, an L of glass counters lit
             from inside with the trays under the glass */
          onBack(-1.95, 1.95, 0.95, 2.55, MC.goldWall, 0.95);
          box(-1.98, 1.98, 0.9, 0.95, -D + 0.04, -D + 0.08, 0xc8a040); box(-1.98, 1.98, 2.55, 2.6, -D + 0.04, -D + 0.08, 0xc8a040);
          for (const sx of [-1, 1]) { const xw = sx * (W2 - 0.015);
            q(V, [xw, 1.05, -1.6], [xw, 1.05, -4.9], [xw, 2.45, -4.9], [xw, 2.45, -1.6], lc(0xb8c8d0, 0.95));
            box(xw - 0.012, xw + 0.012, 1.02, 1.05, -4.92, -1.58, 0xc8a040); box(xw - 0.012, xw + 0.012, 2.45, 2.48, -4.92, -1.58, 0xc8a040); }
          glassCounter(-2.0, 0.9, -1.35, -0.75, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          glassCounter(-W2 + 0.02, -1.55, -4.6, -1.5, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          glassCounter(1.45, W2 - 0.02, -4.6, -2.2, 1.05, 0xf4f2ec, 0xc8a040, MC.goldTray);
          box(-1.9, 0.8, 0, 0.62, -2.2, -1.75, 0xe8e4dc);                                   // the counter behind the man: drawers, a till
          box(-0.6, -0.25, 0.62, 0.74, -2.1, -1.85, 0x2a2a2e);
          for (const x of [-1.6, 0.4]) { cyl(x, -0.42, 0, 0.62, 0.17, 10, 0xc8a040); cyl(x, -0.42, 0.62, 0.68, 0.19, 12, 0x8a1418); }   // two stools for its customers
        } else if (kind === 'clock') {
          /* the clock and watch repairer: clocks covering the walls, a glass counter of watches, his bench and lamp at the
             side, a tall clock in the corner */
          onBack(-2.1, 2.1, 0.75, 2.75, MC.clockWall, 0.92);
          onLeft(-0.6, -4.9, 1.2, 2.7, MC.clockWall, 0.88); onRight(-0.6, -4.9, 1.2, 2.7, MC.clockWall, 0.88);
          glassCounter(-1.7, 1.2, -1.45, -0.9, 1.0, 0x6a4a2c, 0x2a2a2e, MC.watchTray);
          box(1.35, 2.1, 0, 0.74, -2.6, -1.5, 0x5a3c22); box(1.35, 2.1, 0.74, 0.77, -2.6, -1.5, 0x7a5a3a);   // the bench
          box(1.9, 1.94, 0.77, 1.25, -2.2, -2.16, 0x2a2a2e); box(1.62, 1.94, 1.23, 1.27, -2.2, -2.16, 0x2a2a2e); box(1.56, 1.68, 1.14, 1.24, -2.22, -2.12, 0x3a3a40);
          box(1.5, 1.74, 0.77, 0.8, -1.95, -1.7, 0xd8d8dc);
          box(-2.05, -1.6, 0, 1.95, -5.4, -5.1, 0x4a2c18); box(-1.95, -1.7, 1.45, 1.75, -5.11, -5.09, 0xf2ecd8);   // the tall clock, its face
          cyl(1.2, -2.9, 0, 0.5, 0.16, 10, 0x2a2a2e);
        } else if (kind === 'prov') {
          /* the provision shop: shelved to the ceiling, packets hung in strips across its front, crates out at its foot */
          onLeft(-0.5, -5.0, 0.1, 2.5, MC.goods, 0.9); onRight(-0.5, -5.0, 0.1, 2.5, MC.goods, 0.9);
          onBack(-1.8, 1.8, 0.1, 2.5, MC.goods, 0.85);
          for (const hx of [-1.6, -0.9, 0.9, 1.6]) pic([hx - 0.25, 1.35, -0.12], [hx + 0.25, 1.35, -0.12], [hx + 0.25, 2.6, -0.12], [hx - 0.25, 2.6, -0.12], MC.hang, 0.92);
          for (let k = 0; k < 5; k++) { const x0 = -1.9 + k * 0.42 + rr() * 0.05, col = [0xc82a2a, 0x2a5ab8, 0x2a8a4a][k % 3];
            box(x0, x0 + 0.38, 0, 0.3, -0.75, -0.35, col); box(x0 + 0.02, x0 + 0.36, 0.3, 0.33, -0.73, -0.37, [0xe8a020, 0xe86a2a, 0x8ac83a, 0xf2e2b0][(rr() * 4) | 0]); }
          box(1.0, 2.0, 0, 0.95, -1.9, -1.4, 0xd8d4cc); box(1.3, 1.6, 0.95, 1.15, -1.85, -1.6, 0x2a2a2e);   // the till
        } else if (kind === 'tailor') {
          /* the tailor: rails of finished clothes down the right, bolts of cloth on the back wall, the cutting table and the
             machine, a long mirror */
          onBack(-1.9, 1.9, 0.5, 2.6, MC.fabric, 0.9);
          for (const z0 of [-0.6, -2.4]) { box(W2 - 0.55, W2 - 0.52, 1.75, 1.78, z0 - 1.6, z0, 0xc8ccd0);
            for (let k = 0; k < 13; k++) { const zz = z0 - 0.08 - k * 0.115, col = [0xe8e8e4, 0x3a5a9a, 0xc8443a, 0x2a2a2e, 0x8a7a5a, 0x4a8a5a, 0xd888a8][(rr() * 7) | 0], len = 0.65 + rr() * 0.45;
              box(W2 - 0.78, W2 - 0.3, 1.74 - len, 1.72, zz - 0.035, zz + 0.035, col, [0.9, 0.5, 0.75, 0.75, 0.82, 0.62]); } }
          box(-1.6, 0.4, 0, 0.88, -2.9, -2.1, 0x8a6a4a); box(-1.62, 0.42, 0.88, 0.91, -2.92, -2.08, 0xd8c8a8);   // the cutting table
          box(-1.4, -0.95, 0.91, 1.15, -2.7, -2.45, 0x2a2a2e); box(-1.38, -1.0, 1.15, 1.22, -2.68, -2.6, 0x2a2a2e);  // the machine
          q(V, [-W2 + 0.012, 0.3, -1.2], [-W2 + 0.012, 0.3, -1.9], [-W2 + 0.012, 2.1, -1.9], [-W2 + 0.012, 2.1, -1.2], lc(0xb8c8d0, 0.95));   // the mirror
          box(0.6, 1.8, 0, 0.95, -1.5, -1.0, 0xe8e0d4);
        } else if (kind === 'prayer') {
          /* the prayer-goods shop: red and gold to the ceiling, joss sticks in buckets at its front, gold paper in stacks,
             red lanterns hung */
          onBack(-2.0, 2.0, 0.2, 2.6, MC.prayer, 0.9); onLeft(-0.4, -5.0, 0.2, 2.6, MC.prayer, 0.88); onRight(-0.4, -5.0, 0.2, 2.6, MC.prayer, 0.88);
          for (let k = 0; k < 4; k++) { const x = -1.8 + k * 0.3; cyl(x, -0.45, 0, 0.32, 0.12, 10, 0xc8a040);
            for (let j = 0; j < 9; j++) { const a = j * 0.7, d = 0.02 + (j % 3) * 0.03; box(x + Math.cos(a) * d - 0.004, x + Math.cos(a) * d + 0.004, 0.32, 0.95 + rr() * 0.2, -0.45 + Math.sin(a) * d - 0.004, -0.45 + Math.sin(a) * d + 0.004, j % 2 ? 0xd83a2a : 0xe8b82a); } }
          for (let k = 0; k < 4; k++) box(0.2 + k * 0.42, 0.56 + k * 0.42, 0, 0.18 + rr() * 0.3, -0.85, -0.45, 0xf2d04a);
          for (const lx of [-1.2, 0, 1.2]) { cyl(lx, -0.6, 2.35, 2.62, 0.2, 10, 0xc81a1a); box(lx - 0.006, lx + 0.006, 2.62, HC, -0.606, -0.594, 0xc8a040); cyl(lx, -0.6, 2.3, 2.35, 0.05, 6, 0xe8b82a); }
          box(-0.9, 0.9, 0, 0.95, -2.4, -1.9, 0x7a1416);
        }
        const G2 = new THREE.Group(); G2.position.set(cx, 0, zf); G2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(G2);
        const mk = (T, mat, uv) => { if (!T.p.length) return null; const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(T.p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(T.c, 3));
          if (uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(T.u, 2));
          geo.computeBoundingSphere(); const m = new THREE.Mesh(geo, mat); G2.add(m); return m; };
        mk(V, mMallC); mk(A, mMallT, true); const gm = mk(GL, mMallG); if (gm) gm.renderOrder = 2;
        return G2;
      }
      /* THE CORRIDOR: terrazzo, a skylight's soft grey down its middle, the other units' fronts and their signs (v24.37: the ones a shot can see open for the day, mallRoom) */
      { pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mTer, 0, 0, (COR.z0 + COR.z1) / 2, -Math.PI / 2);
        pl(COR.x1 - COR.x0, COR.z1 - COR.z0, mCeil, 0, COR.H, (COR.z0 + COR.z1) / 2, Math.PI / 2);
        const sky = B({ color: 0xdfe6ec });
        pl(COR.x1 - COR.x0 - 0.6, 1.4, sky, 0, COR.H - 0.01, (COR.z0 + COR.z1) / 2, Math.PI / 2);
        for (const dz of [-0.76, 0.76]) bx(COR.x1 - COR.x0, 0.12, 0.12, mGloss, 0, COR.H - 0.06, (COR.z0 + COR.z1) / 2 + dz);
        const signs = [['JIN FU PROVISION', '金福', '#b81e24', '#fff4d8'], ['MEI LING TAILOR', '美玲', '#1e4a8a', '#ffffff'], ['TIONG HOE CLOCKS', '中和', '#2a2a2a', '#f2c84a'],
                       ['SIN HUAT PHARMACY', '新发', '#2a7a4a', '#ffffff'], ['GOOD LUCK GOLDSMITH', '好运', '#7a1a1a', '#f6d870'], ['KIM LEE MOBILE', '金利', '#e86a1a', '#ffffff']];
        const unitW = 4.8;
        const unit = (cx, z, face, sg, open) => {                 // face: +1 looks toward +z, −1 toward −z; (v24.37) open: its kind, its shutter rolled up
          const pz = z;
          if (open) mallRoom(open, cx, pz, face);
          else { const cur = new THREE.Mesh(new THREE.PlaneGeometry(unitW - 0.5, 2.8), mSlat); cur.position.set(cx, 1.4, pz); cur.rotation.y = face > 0 ? 0 : Math.PI; S0.add(cur);
            const ct2 = cur.material; void ct2; }
          bx(unitW - 0.3, 0.34, 0.3, mShutPaint, cx, 2.97, pz - face * 0.1);
          bx(unitW, COR.H - 3.14, 0.2, mWall, cx, 3.14 + (COR.H - 3.14) / 2, pz - face * 0.1);
          if (sg) { const s2 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.46), B({ map: tex(makeShopSign(THREE, cnv, sg[0], sg[1], sg[2], sg[3])) })); s2.position.set(cx, 3.36, pz + face * 0.012); s2.rotation.y = face > 0 ? 0 : Math.PI; S0.add(s2); }
          bx(0.46, COR.H, 0.46, M({ color: 0xc8c4bc, roughness: 0.5 }), cx + unitW / 2, COR.H / 2, pz - face * 0.12);
        };
        /* (v24.37) who is where, each sign once (they were dealt in turn, and MEI LING's hung over two fronts): across the
           corridor the goldsmith, the clock shop and the provision shop open, a phone's and a desktop's look out of his shop
           holding them; either side of his own the tailor and the prayer-goods shop open, at a desktop's edges as his
           shutter goes up; the four no shot sees shut */
        signs.push(['HOCK SENG PRAYER ITEMS', '福成', '#9a1414', '#f6d870'], ['WAH LEE TRAVEL', '华利', '#1e5a8a', '#ffffff'], ['HAPPY OPTICAL', '眼镜', '#2a7a8a', '#ffffff']);
        for (const [cx, k, open] of [[-9.6, 7, null], [-4.8, 4, 'gold'], [0, 2, 'clock'], [4.8, 0, 'prov'], [9.6, 3, null]]) unit(cx, COR.z1, -1, signs[k], open);   // across the corridor
        for (const [cx, k, open] of [[-9.6, 5, null], [-4.8, 1, 'tailor'], [4.8, 6, 'prayer'], [9.6, 8, null]]) unit(cx, SHOP.z1, 1, signs[k], open);              // his neighbours
        /* (v24.37) the pillar at his shop's right: each unit stands one at its +x end, so his own end had none, and a 0.2 m
           slot beside his shutter opened onto nothing (a ray-cast and a desktop photograph found it) */
        bx(0.46, COR.H, 0.46, M({ color: 0xc8c4bc, roughness: 0.5 }), SHOP.x1, COR.H / 2, SHOP.z1 - 0.12);
        /* his own fascia over his shutter: a red GRAND OPENING banner (the sign proper is still on order) */
        bx(SHOP.x1 - SHOP.x0, COR.H - 3.14, 0.2, mWall, 0, 3.14 + (COR.H - 3.14) / 2, SHOP.z1 + 0.1);
        { const bn = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.4), M({ map: tex(makeShopBanner(THREE, cnv)), roughness: 0.6 })); bn.position.set(0, 3.36, SHOP.z1 + 0.21); S0.add(bn); }   // (v24.22: its words — the amulets, GRAND OPENING)
        /* the corridor's ends and an EXIT sign */
        for (const sx of [-1, 1]) pl(COR.z1 - COR.z0, COR.H, mWall, sx * COR.x1, COR.H / 2, (COR.z0 + COR.z1) / 2, 0, -sx * Math.PI / 2);
        { const ex = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.15), B({ map: tex(makeExitSign(THREE, cnv)) })); ex.position.set(COR.x1 - 0.02, 2.7, (COR.z0 + COR.z1) / 2); ex.rotation.y = -Math.PI / 2; S0.add(ex); }
        /* a mop bucket against a pillar, left by the cleaner whose broom we only hear */
        { const bk2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.3, 14), M({ color: 0xf2c218, roughness: 0.5 })); bk2.position.set(-4.2, 0.15, COR.z1 - 0.5); S0.add(bk2);
          const mop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), M({ color: 0x8a6a4a, roughness: 0.7 })); mop.position.set(-4.12, 0.7, COR.z1 - 0.45); mop.rotation.z = 0.2; S0.add(mop); }
      }
      /* (v24.22) and the stock stood, kind by kind, place by place */
      const KIND_H = { e4somdej: 0.052, e4khunpaen: 0.056, e4rian: 0.05, e4jatukham: 0.064, e4pidta: 0.03, e4kring: 0.04, e4meedmor: 0.17, e4bucha: 0.3, e4takrutsm: 1.0 };
      for (const [k, list] of stock) { const key = k.split('|')[0]; manyOf(key, list, S0, KIND_H[key] || 0.06); }
      shop.stockCount = [...stock.values()].reduce((a, l) => a + l.length, 0);
      /* (1 Jan 2027) what the modelled shop stands for: all that was built here but his amulets and their price cards, what lies on his counter, the carton, the flowers, the cleaner's bucket, the shutter's own moving parts */
      { const keep9 = new Set([shop.ledger, shop.pen, shop.phone && shop.phone.g, shop.curtain, shop.bar, shop.spill, shop.lapOld]), on9 = (q) => q.position.y > 1.0455 && q.position.y < 1.4 && Math.abs(q.position.x) <= 1.5 && q.position.z > -1.9 && q.position.z < -1.2, small9 = (q) => { const g = q.geometry.parameters || {}; return q.geometry.type === 'PlaneGeometry' && g.width < 0.05 && g.height < 0.05; };
        const stay9 = (q) => keep9.has(q) || on9(q) || (q.material && q.material.visible === false) || (q.isInstancedMesh ? !((q.geometry.parameters || {}).radius < 0.01) : q.isMesh && small9(q)) || (q.isGroup && (q.position.x === 1.35 && q.position.z === 0.9 || q.userData.flowers9)) || (q.isMesh && q.position.x < -4.1 && q.position.x > -4.21 && q.position.z > 7.6 && q.position.z < 7.8);
        /* (2 Jan 2027, found in a picture: the still pieces of this world are joined after this (mergeStatic), and what had been named here to step aside was by then part of something else: his old shop stood inside the new one, its frames before the new frames, its walls flickering through. So what steps aside is gathered first and joined by itself, as the yard's is) */
        const was9 = shop.was = new THREE.Group(); was9.name = 'shopWas'; was9.userData.dyn = true; for (const q of S0.children.filter(q => !stay9(q))) was9.add(q); S0.add(was9);
        ownShop(S0, { key: 'ph_own1', old: [was9], state: () => ({ led: shop.ledK, ceil: shop.ledK, night: false, u: shop.u }), levels: { top: 2.4, film: 1.25, paints: { tile: [1.50, 1.58, 1.70], terr: [0.80, 0.82, 0.84], oak: [1.50, 1.75, 1.85], rooms: [1.7, 1.6, 1.5], nshut: 1.6, alu: 2.2, prt: [1.2, 1.02, 1.0] }, shine: 16, w: [1.3, 1.06, 1, 1], pageB: 1, pageC: 1, hours: [[0.22, 1.25, 1, 1, 1, 1, 1, 1, 0.09], [0.51, 1.3, 1, 1, 1, 1, 1, 1, 0.14], [0.92, 1.2, 1, 1, 1, 1, 1, 1, 0.17], [0.96, 1.0, 1, 1, 1, 1, 1, 1, 0.2], [1.10, 1.42, 1, 1, 1, 1, 1, 1, 0.17]] } }); }
    }

    /* ---------------------------------------------------- WORLD T · THE TAXI HOME (K1)
       The rear-left seat of a Singapore taxi at night in the rain (the car faces −z; the uncle drives on the right): the
       front seats' backs, the dashboard and its red meter far off, the windscreen with its wipers, his window beside
       him beaded with rain and the city sliding past behind it, out of focus. The streetlights passing are painted on
       the cabin's own surfaces (an emissive sweep), never a light (v15.1). */
    /* (v24.21) the taxi's driver's side: the front seats' place, the wheel (centre, radius, its top tilted away from him)
       and where his hips sit on the seat's cushion (measured off e4seat: the cushion's middle 0.25–0.30 m over the
       floor, its backrest's front face 0.19 m behind the seat's centre) */
    const TSEAT = { z: -0.51 }, TWHEEL = { x: 0.38, y: 0.95, z: -0.95, r: 0.19, tilt: -0.44 };
    function buildTaxi() {
      const T0 = worldT;
      const mesh = (g, m, x, y, z, p = T0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = T0) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      /* a streetlight passing is a BAND of warm light sliding from the front of the cabin to the back (the car drives
         toward −z), painted on the surfaces' own emissive. One function for all four materials, so they share one
         program (three keys a program on onBeforeCompile's source). CP6: the first cut lit the whole cabin at once and
         at its peak it read as a beige box. (`sw * sw`, never pow(sw, 2.0): pow of a negative base is undefined.) */
      /* (v24.23) and under it the city's own glow, painted the same way (a light the room never adds — v15.1): each
         material's `userData.glow`, a little more on a face turned up or to a window, so the seats, the doors and the roof
         show their shape in the dark (Chad: "do as you suggested"). A lit black seat stays black under any light the
         world can afford, which is why turning TAXI's lights up alone left them black (photographed). The lamp's band is
         shaped the same way, mostly onto what faces up — a light from above coming in through the windows — because the
         band laid flat lit the seats' backs a flat beige at its peak (photographed, CP6's "beige box" again). A
         `function` so `this` is the material; every material shares the one program (its text is the cache key) and
         keeps its own `uGlow` */
      const sweepBand = function (sh) {
        sh.uniforms.uSweep = taxi.sweepU;
        sh.uniforms.uGlow = { value: (this.userData && this.userData.glow) || new THREE.Color(0, 0, 0) };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vSwZ;')
          .replace('#include <project_vertex>', '#include <project_vertex>\nvSwZ = (modelMatrix * vec4(transformed, 1.0)).z;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSwZ;\nuniform float uSweep;\nuniform vec3 uGlow;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 nW = inverseTransformDirection(normal, viewMatrix); float sw = (vSwZ - uSweep) / 0.6;\n'
            + '  totalEmissiveRadiance *= exp(-sw * sw) * (0.15 + 0.85 * max(nW.y, 0.0) + 0.35 * abs(nW.x));\n'
            + '  totalEmissiveRadiance += uGlow * (0.55 + 0.45 * abs(nW.x) + 0.6 * max(nW.y, 0.0)); }');
      };
      const glowOf = (m, r, g, b) => { m.userData.glow = new THREE.Color(r, g, b); return m; };
      const sweepM = (o, gl) => { const m = glowOf(M(o), ...gl); m.onBeforeCompile = sweepBand; taxi.sweep.push(m); return m; };
      /* (v24.23) the roof's lining the pale grey fabric a taxi's is, and the doors a dark grey rather than black — under
         TAXI's lifted light the car's inside reads as a car's inside, not a black box round its windows (Chad: "do as you
         suggested"; photographed: two thirds of a phone's frame had been black roof and black seat backs) */
      /* the glows, linear: what each needs to sit 30–45 of 255 on screen in the dark (the roof the palest, the dash the
         darkest), worked through the exposure and the tone curve and then photographed */
      const mSeat = sweepM({ color: 0x23262e, roughness: 0.9 }, [0.008, 0.007, 0.0075]), mPanel = sweepM({ color: 0x27282e, roughness: 0.7 }, [0.009, 0.008, 0.0085]);
      const mLiner = sweepM({ color: 0x77757c, roughness: 0.95 }, [0.022, 0.019, 0.02]);
      const mDash = sweepM({ color: 0x141518, roughness: 0.6 }, [0.006, 0.005, 0.0055]), mChrome = M({ color: 0x9aa0a6, roughness: 0.25, metalness: 0.9 });
      const W = 0.76, FLOOR = 0.32, ROOF = 1.5;
      /* the shell: floor, roof liner, the door panels to the belt line, pillars */
      bx(2 * W, 0.02, 3.2, mPanel, 0, FLOOR, -0.4);
      bx(2 * W, 0.02, 2.31, mLiner, 0, ROOF, -0.055); bx(2 * W, 0.06, 0.06, mPanel, 0, 1.475, -1.2);
      for (const sx of [-1, 1]) {
        bx(0.05, 0.66, 2.6, mPanel, sx * W, FLOOR + 0.33, -0.3);                  // the doors below the windows
        bx(0.06, 0.06, 2.6, mPanel, sx * (W - 0.03), 0.98, -0.3);                  // the belt line's sill
        bx(0.06, 0.5, 0.1, mPanel, sx * W, 1.24, -0.1);                            // the B-pillar
        bx(0.06, 0.5, 0.16, mPanel, sx * W, 1.24, 0.85);                           // the C-pillar
        const ap = bx(0.06, 0.72, 0.06, mPanel, sx * (W - 0.04), 1.24, -1.46); ap.rotation.x = 0.86;   // the A-pillar along the screen
        bx(0.08, 0.04, 0.5, mPanel, sx * (W - 0.06), 0.86, 0.35);                  // the arm rest
      }
      /* the seats: the bench he sits on, the two front seats' backs with their headrests */
      bx(1.4, 0.16, 0.56, mSeat, 0, 0.6, 0.62); const rb = bx(1.4, 0.64, 0.14, mSeat, 0, 0.98, 0.95); rb.rotation.x = -0.18;
      const backs = [];
      for (const sx of [-1, 1]) {                    // CP6: a rounded shoulder, bolsters and a headrest, not a slab
        const sb = new THREE.Group(); sb.position.set(sx * 0.38, 0.92, -0.18); sb.rotation.x = -0.12; T0.add(sb);
        sb.userData.dyn = true; backs.push(sb);      // (v24.21: the fallback, kept out of the merge — mergeStatic)
        bx(0.5, 0.56, 0.14, mSeat, 0, -0.05, 0, sb);
        const top = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 14), mSeat, 0, 0.23, 0, sb); top.rotation.z = Math.PI / 2;
        for (const bs of [-1, 1]) mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.56, 10), mSeat, bs * 0.25, -0.05, 0.01, sb);
        const hr = mesh(new THREE.SphereGeometry(0.1, 16, 10), mSeat, 0, 0.44, -0.05, sb); hr.scale.set(1.3, 0.85, 0.55);
        bx(0.02, 0.1, 0.02, mChrome, -0.06, 0.32, -0.05, sb); bx(0.02, 0.1, 0.02, mChrome, 0.06, 0.32, -0.05, sb); }
      /* (v24.21) THE FRONT SEATS ARE A REAL MODEL (Chad, 30 Oct: "Why are there still ugly generated trucks, replace all of
         them with real truck models"): a reference picture of a car's front seat on white, checked, then Meshy's
         image-to-3D and its remesh (masters/v24.20/make.sh), 9,061 triangles at 1.08 m, turned to face the road. Each
         stands on the floor with its backrest's rear where the drawn back's was (TSEAT.z, measured off the file: the rear
         at +0.40 of its own depth), and the passing streetlight's band rides its leather too; the drawn backs only if the
         file never lands */
      parseOnce('e4seat').then(({ scene: ss }) => {
        if (!alive) return;
        for (const sx of [-1, 1]) {
          const m = ss.clone(true); m.position.set(sx * 0.38, FLOOR, TSEAT.z); T0.add(m);
          m.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = true;
            const mm = o.material = glowOf(o.material.clone(), 0.0075, 0.0065, 0.0065); mats.push(mm); mm.onBeforeCompile = sweepBand; taxi.sweep.push(mm); });   // (v24.23) black leather: its shoulders catch the most
        }
        for (const b of backs) b.visible = false;
      }).catch(err => { console.warn('e4seat failed to load', err); if (ctx.loadFail) ctx.loadFail('e4seat', err); });
      /* (v24.21) the driver's wheel and its column, on the right as Singapore drives — the taxi uncle's hands on it */
      { const wg = new THREE.Group(); wg.position.set(TWHEEL.x, TWHEEL.y, TWHEEL.z); wg.rotation.x = TWHEEL.tilt; T0.add(wg);
        wg.add(new THREE.Mesh(new THREE.TorusGeometry(TWHEEL.r, 0.018, 8, 36), mDash));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 14), mDash); hub.rotation.x = Math.PI / 2; wg.add(hub);
        for (const a of [0, Math.PI, -Math.PI / 2]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.022, 0.014), mDash); sp.position.set(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0); sp.rotation.z = a; wg.add(sp); }
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.42, 10), mDash); col.rotation.x = Math.PI / 2; col.position.z = -0.21; wg.add(col); }
      /* the dashboard, far off: its top, the meter's red figures, a phone in its holder glowing with a map. (v24.23, by
         photograph: at x 0.24 the phone stood right behind the uncle's left hand on the wheel from the back seat, so he
         read as a man on his phone while he drove — it stands on a stalk on the dash's top just right of the meter now,
         clear of his hands from both seats' views: 9° from his hand on a phone, 9° on a desktop) */
      bx(2 * W, 0.08, 0.5, mDash, 0, 0.96, -1.42); bx(2 * W, 0.34, 0.06, mDash, 0, 0.78, -1.18);
      { const mt = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.05), B({ map: tex(makeMeter(THREE, cnv)) })); mt.position.set(0.0, 1.03, -1.2); mt.rotation.x = -0.25; T0.add(mt); taxi.meter = mt;
        const PH = { x: 0.06, y: 1.17, z: -1.34 }, mHold = M({ color: 0x0c0c10, roughness: 0.3 });
        const ph2 = bx(0.08, 0.15, 0.012, mHold, PH.x, PH.y, PH.z); ph2.rotation.x = -0.2;
        bx(0.014, 0.1, 0.014, mHold, PH.x, 1.045, PH.z - 0.01);                       // its stalk, down to the dash's top
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.135), B({ map: tex(makeNavMap(THREE, cnv)) })); scr.position.set(PH.x, PH.y, PH.z + 0.008); scr.rotation.x = -0.2; T0.add(scr); }
      /* the city outside (v24.33): a street built at its distances, run past on the coda's clock — buildTaxiStreet, where
         v24.23's painted strips slid past the windows (makeCityNight, retired with them) */
      buildTaxiStreet();
      /* his window and the windscreen: rain on them */
      { const side = rainGlassMat({ cx: 22, cy: 12, hi: 0xffd8b4, slide: 0.4, rate: 0.08, k: 0.55, dark: 0.24, dir: [-0.85, -0.5] });   // back and down
        const g1 = mesh(new THREE.PlaneGeometry(0.86, 0.46), side, -W + 0.012, 1.22, 0.38); g1.rotation.y = Math.PI / 2; g1.userData.dyn = true; g1.renderOrder = 3;
        const g2 = mesh(new THREE.PlaneGeometry(0.78, 0.46), side, -W + 0.012, 1.22, -0.58); g2.rotation.y = Math.PI / 2; g2.userData.dyn = true; g2.renderOrder = 3;
        const front = rainGlassMat({ cx: 40, cy: 17, hi: 0xffcc98, slide: 0.18, rate: 0.16, k: 0.5, dark: 0.24, dir: [0, 1] });   // the wind pushes them up
        const ws = mesh(new THREE.PlaneGeometry(2 * W, 0.66), front, 0, 1.24, -1.46); ws.rotation.x = 0.86; ws.userData.dyn = true; ws.renderOrder = 3;
        taxi.glass.push(side, front);
        /* the wipers, pivoting at the screen's foot in its own plane */
        const wp = new THREE.Group(); wp.position.set(0, 1.035, -1.7); wp.rotation.x = 0.86; T0.add(wp); wp.userData.dyn = true;
        for (const px of [-0.42, 0.16]) { const piv = new THREE.Group(); piv.position.set(px, 0, 0.01); wp.add(piv);
          const arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.012, 0.012), M({ color: 0x0a0a0a, roughness: 0.6 })); arm.position.x = 0.3; piv.add(arm);
          taxi.wipers.push(piv); } }
    }
    /* (v24.33) THE STREET BEHIND THE RAIN, BUILT (Chad, 2 Nov 2026: "i think the view out the taxi window can be improved
       further"). v24.23 painted the city on two sheets sliding past his window, and through the wet glass it read as
       smears with no depth (photographed). Now a Singapore road at night stands in World T and runs past the cabin on the
       coda's own clock (TST.V metres a second; taxi.d, set by codaFrame, so a seek lands the same street): beside his
       window the kerb, the footpath, the lamp posts and the palms race past, the void-deck shops of the HDB blocks go by
       lit along the next road back, a second row of blocks drifts behind them, and through the windscreen the road runs
       on — its lanes, the median's palms and double lamps, a car ahead, oncoming lights. Two segments of TST.SEG metres
       leapfrog; the far end is in TAXI's fog. Everything is painted light — unlit sheets, glows, pools on the ground, the
       lights again in the wet road — and no light is added (v15.1); the palms and the cars are the chapter's own real
       models (v24.13, v24.20), the cars' glass painted, so no empty seat shows. The cabin's sweep band is the lamps
       passing overhead now, read off the same street */
    const TST = { V: 13.5, SEG: 120, LAMPS: [-8, -38, -68, -98], MLAMPS: [-23, -53, -83, -113] };
    const street = { segs: [], lights: [], refl: null, reflPos: null, cars: [], people: [], eye: new THREE.Vector3() };
    function buildTaxiStreet() {
      const T0 = worldT, SG = TST.SEG;
      const tGlow = tex(makeGlow(THREE, cnv)), tStreak = tex(makeStreak(THREE, cnv));
      const mRoad = B({ color: 0x0a0a0e }), mGround = B({ color: 0x0c0d11 }), mFoot = B({ color: 0x18181d }), mKerb = B({ color: 0x34343a });
      const mVerge = B({ color: 0x0b100b }), mMark = B({ color: 0xa8a8a4 }), mPole = B({ color: 0x24262a }), mHead = B({ color: 0xfff1dc });
      const mEnd = B({ color: 0x131419 });
      const mPool = B({ map: tGlow, color: 0xffd2a0, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
      /* the shops' light out over the walk in front of them, brightest at their fronts (photographed: without it the lower
         half of his window was black ground) */
      const tSpill = (() => { const [c, x] = sized(cnv, 64, 8), g = x.createLinearGradient(0, 0, 64, 0);
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.fillRect(0, 0, 64, 8); return tex(done(THREE, c, false)); })();
      const mSpill = B({ map: tSpill, color: 0xffe6c4, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false });
      /* (v24.35) THE SHOPS UNDER THE BLOCKS, BUILT (Chad, 2 Nov 2026: "Those storefronts the taxi pass by are not real, at
         least put more effort into it"). v24.33 painted them on a sheet at each block's foot. Now each block stands on its
         covered walkway — the columns along its front, the tubes in its ceiling, the beam over it with each shop's lightbox
         — and behind the walkway a row of real rooms with their fronts open: a minimart (aisles, a wall of fridges, its
         till by the door, the ice-cream chest out front), a provision shop (shelved to the ceiling, its crates, a table of
         snacks and its rice out on the walk, snacks hanging in strips), a clinic behind its frosted front, a bakery's
         counter of trays, a hair salon (mirrors, chairs, its pole by the door), a medical hall (its wall of drawers, its
         jars), a laundromat, a hardware shop shuttered for the night, and the lift lobby with the block's number and its
         recycling bins; on about half the blocks a coffee shop on the near corner, two units wide and open on its side: its
         stalls along the back (drinks, noodles, economy rice, one shut), their signs and the drinks menu, round tables with
         their stools inside and out on the walk, its fans, its fridge, a TV high on the wall; a bicycle at a column. All
         painted light (v15.1): unlit, each face as bright as the light on it (baked into its vertex colours), the pictures
         from makeStoreAtlas. Two meshes a segment and a Points of the lightboxes' and tubes' glows; the shops have their
         own seeded stream, so the blocks stand exactly where v24.33 put them. */
      const ATL = makeStoreAtlas(THREE, cnv), CELL = ATL.cells;
      const mShopC = B({ vertexColors: true, side: THREE.DoubleSide });
      const mShopT = B({ map: tex(ATL.tex), vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.5 });
      const mShopGlow = new THREE.PointsMaterial({ map: tGlow, size: 2.6, sizeAttenuation: true, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(mShopGlow);
      const SH = { XF: -11.6, XB: -17.4, XW: -8.95, XC: -9.25, YF: 0.18, YS: 3.72, YC: 3.4 };
      const _sc = new THREE.Color();
      const lc = (hex, k = 1) => { _sc.set(hex); return [_sc.r * k, _sc.g * k, _sc.b * k]; };
      /* a quad of four corners in colours (one, or one a corner), or in a cell of the atlas: the shops are drawn from both
         sides, so its winding does not matter; a cell's u runs from its first corner to its second, v from the second to
         the third */
      const qC = (V, a, b, c, d, ca, cb = ca, cc = ca, cd = ca) => { V.p.push(...a, ...b, ...c, ...a, ...c, ...d); V.c.push(...ca, ...cb, ...cc, ...ca, ...cc, ...cd); };
      const qT = (A, a, b, c, d, cell, k = 1) => {
        const [u0, v0, u1, v1] = cell, t = lc(0xffffff, k);
        A.p.push(...a, ...b, ...c, ...a, ...c, ...d); for (let i = 0; i < 6; i++) A.c.push(...t);
        A.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
      };
      /* a face toward the road (+x), its bottom-left the higher z as the road sees it; a side wall's face from the front
         (xF) to the back (xB); a floor or a ceiling */
      const fX = (x, y0, y1, zHi, zLo) => [[x, y0, zHi], [x, y0, zLo], [x, y1, zLo], [x, y1, zHi]];
      const fZ = (z, y0, y1, xF, xB) => [[xF, y0, z], [xB, y0, z], [xB, y1, z], [xF, y1, z]];
      const fY = (y, x0, x1, z0, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
      /* a box, each face as bright as the light on it, K = [top, bottom, +x, −x, +z, −z]: out on the walk lit from the
         shops behind it and the tubes over it (KO), inside a shop from its ceiling (KI); `skip` names faces never seen */
      const KO = [0.9, 0.35, 0.42, 0.85, 0.62, 0.62], KI = [0.78, 0.42, 0.68, 0.55, 0.6, 0.6];   // (photographed: a shop at full white read as a glare)
      const bC = (V, x0, x1, y0, y1, z0, z1, hex, K = KI, skip = '') => {
        const c = (i) => lc(hex, K[i]);
        if (!skip.includes('t')) qC(V, ...fY(y1, x0, x1, z0, z1), c(0));
        if (!skip.includes('b')) qC(V, ...fY(y0, x0, x1, z0, z1), c(1));
        if (!skip.includes('p')) qC(V, ...fX(x1, y0, y1, z1, z0), c(2));
        if (!skip.includes('n')) qC(V, ...fX(x0, y0, y1, z1, z0), c(3));
        if (!skip.includes('z')) qC(V, ...fZ(z1, y0, y1, x1, x0), c(4));
        if (!skip.includes('w')) qC(V, ...fZ(z0, y0, y1, x1, x0), c(5));
      };
      /* an upright cylinder (a table's top, a stool, a fan's hub), its side and its top; and one in a cell (the salon's pole) */
      const cyC = (V, x, z, y0, y1, rad, n, hex, kTop = 1, kSide = 0.72) => {
        const top = lc(hex, kTop);
        for (let i = 0; i < n; i++) {
          const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
          qC(V, [x + c0 * rad, y0, z + s0 * rad], [x + c1 * rad, y0, z + s1 * rad], [x + c1 * rad, y1, z + s1 * rad], [x + c0 * rad, y1, z + s0 * rad], lc(hex, kSide * (0.8 + 0.2 * (c0 + c1) / 2)));
          V.p.push(x, y1, z, x + c0 * rad, y1, z + s0 * rad, x + c1 * rad, y1, z + s1 * rad); V.c.push(...top, ...top, ...top);
        }
      };
      const cyT = (A, x, z, y0, y1, rad, n, cell, k = 1) => {
        const [u0, v0, u1, v1] = cell, t = lc(0xffffff, k);
        for (let i = 0; i < n; i++) {
          const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, uA = u0 + (u1 - u0) * i / n, uB = u0 + (u1 - u0) * (i + 1) / n;
          const p0 = [x + Math.cos(a0) * rad, 0, z + Math.sin(a0) * rad], p1 = [x + Math.cos(a1) * rad, 0, z + Math.sin(a1) * rad];
          A.p.push(p0[0], y0, p0[2], p1[0], y0, p1[2], p1[0], y1, p1[2], p0[0], y0, p0[2], p1[0], y1, p1[2], p0[0], y1, p0[2]);
          A.u.push(uA, v0, uB, v0, uB, v1, uA, v0, uB, v1, uA, v1); for (let j = 0; j < 6; j++) A.c.push(...t);
        }
      };
      /* floor tiles, 1.45 m of the cell a quad, the last of a row cut to fit (and its cell with it); k0 at x0, k1 at x1 */
      const tileQ = (A, x0, x1, zHi, zLo, y, k0, k1) => {
        const TS = 1.45, [u0, v0, u1, v1] = CELL.tiles;
        for (let xa = x0; xa > x1 + 1e-6; xa -= TS) {
          const xb = Math.max(x1, xa - TS), fx = (xa - xb) / TS, k = k0 + (k1 - k0) * ((x0 - (xa + xb) / 2) / Math.max(1e-6, x0 - x1));
          for (let za = zHi; za > zLo + 1e-6; za -= TS) {
            const zb = Math.max(zLo, za - TS), fz = (za - zb) / TS;
            qT(A, [xa, y, za], [xa, y, zb], [xb, y, zb], [xb, y, za], [u0, v0, u0 + (u1 - u0) * fz, v0 + (v1 - v0) * fx], k);
          }
        }
      };
      const SROOM = {
        mart: { wall: 0xe4e8ea, floor: 0xd2d6d4, light: 0xffffff }, prov: { wall: 0xd4c4a4, floor: 0xbcb098, light: 0xfff0d4 },
        clinic: { wall: 0xf0f2f0, floor: 0xd6dad6, light: 0xffffff }, bakery: { wall: 0xf0dabe, floor: 0xd4c0a2, light: 0xfff0c8 },
        salon: { wall: 0xf0e4ec, floor: 0xd6ced2, light: 0xffffff }, med: { wall: 0xc6a676, floor: 0xa6885e, light: 0xffe2b0 },
        laundry: { wall: 0xe6eef2, floor: 0xced6da, light: 0xffffff }, kopi: { wall: 0xdedacd, floor: 0xd0c8b8, light: 0xf4fbff },
        lift: { wall: 0xd6d2c6, floor: 0xc8c0b0, light: 0xf4fbff }
      };
      const KINDS = ['mart', 'prov', 'clinic', 'bakery', 'salon', 'med', 'laundry', 'hard'];
      const SIGNS = { kopi: 'sKopi', mart: 'sMart', prov: 'sProv', clinic: 'sClinic', bakery: 'sBakery', salon: 'sSalon', med: 'sMed', laundry: 'sLaundry', hard: 'sHard' };
      const GLOWC = { kopi: 0x3aa860, mart: 0x4a80d8, prov: 0xe04a3a, clinic: 0xd8f0ec, bakery: 0xe08a3a, salon: 0xb050a0, med: 0xc03a2a, laundry: 0x3ab0d0, lift: 0x6a7ad0 };
      const PAL3 = [0xc8302a, 0xe8b82a, 0x2a6ac8, 0x2a9a4a, 0xe86a1a], STOOL = [0x2a5ab0, 0xc03030, 0x2a8a4a, 0x8a5a2a];
      /* one block's walk and its shops, from z0 along L toward −z, into the segment's V (colours), A (pictures), GP (glows);
         answers whether its near corner is the coffee shop (its end wall then stands only behind the shop) */
      function shopRow(L, z0, rs, nBlk, V, A, GP, SE, plan) {
        const { XF, XB, XW, XC, YF, YS, YC } = SH, NU = Math.max(4, Math.round(L / 6.2)), UW = L / NU;
        /* who stands where: the coffee shop on the near corner of about half the blocks (two units), the lift lobby in the
           middle, the rest dealt from the kinds — no kind twice in a block, so at most one shut. A `plan` (by unit; 'kopi'
           takes two) puts chosen kinds where his window looks, and the deal fills the rest without them */
        const deck = KINDS.filter(k => !(plan || []).includes(k));
        for (let q = deck.length - 1; q > 0; q--) { const j = (rs() * (q + 1)) | 0; [deck[q], deck[j]] = [deck[j], deck[q]]; }
        const units = []; let i = 0;
        if (plan) {
          for (let d = 0; i < NU;) {
            const want = plan[i];
            if (want === 'kopi' && i + 1 < NU) { units.push({ kind: 'kopi', i0: i, n: 2 }); i += 2; }
            else { units.push({ kind: want && want !== 'kopi' ? want : deck[d++ % deck.length], i0: i, n: 1 }); i++; }
          }
        } else {
          if (rs() < 0.55) { units.push({ kind: 'kopi', i0: 0, n: 2 }); i = 2; }
          const lobby = Math.min(NU - 1, Math.max(i, (NU / 2) | 0));
          for (let d = 0; i < NU; i++) units.push(i === lobby ? { kind: 'lift', i0: i, n: 1 } : { kind: deck[d++ % deck.length], i0: i, n: 1 });
        }
        /* the walk's edge stepping down to the path, its ceiling, the beam over it */
        qC(V, ...fX(XW, 0.12, YF, z0, z0 - L), lc(0x8a8478, 0.35));
        qC(V, ...fY(YS, XF, -8.79, z0, z0 - L), lc(0xb8b2a6, 0.5), lc(0xb8b2a6, 0.34), lc(0xb8b2a6, 0.34), lc(0xb8b2a6, 0.5));
        qC(V, ...fX(-8.79, YS, 4.1, z0, z0 - L), lc(0xd6cebe, 0.3));
        /* the columns along its front, one at each party wall and at both ends, their skirting dark; the tubes, one a unit */
        for (let k = 0; k <= NU; k++) {
          const zc = z0 - k * UW;
          bC(V, XC - 0.25, XC + 0.25, 0.42, YS, zc - 0.25, zc + 0.25, 0xd6cebe, KO, 'tb');
          bC(V, XC - 0.26, XC + 0.26, YF, 0.42, zc - 0.26, zc + 0.26, 0x5a5650, KO, 'b');
        }
        for (let k = 0; k < NU; k++) {
          const zc = z0 - (k + 0.5) * UW;
          bC(V, -10.66, -10.54, YS - 0.06, YS - 0.01, zc - 0.62, zc + 0.62, 0xf4fbff, [1, 1, 1, 1, 1, 1], 't');
          GP.p.push(-10.6, YS - 0.18, zc); GP.c.push(...lc(0xd8f0ff, 0.3));
        }
        /* a bicycle at a column, side-on to the road */
        const bike = (bz, hex) => {
          const bx = XW - 0.32, yW = YF + 0.34;
          const ring = (cz) => { for (let k = 0; k < 12; k++) { const a0 = k / 12 * Math.PI * 2, a1 = (k + 1) / 12 * Math.PI * 2;
            qC(V, [bx, yW + Math.sin(a0) * 0.29, cz + Math.cos(a0) * 0.29], [bx, yW + Math.sin(a0) * 0.34, cz + Math.cos(a0) * 0.34],
                  [bx, yW + Math.sin(a1) * 0.34, cz + Math.cos(a1) * 0.34], [bx, yW + Math.sin(a1) * 0.29, cz + Math.cos(a1) * 0.29], lc(0x18181a, 0.7)); } };
          const bar = (y0, za, y1, zb, w = 0.035, h2 = hex) => { const dy = y1 - y0, dz = zb - za, l = Math.hypot(dy, dz) || 1, ny = -dz / l * w / 2, nz = dy / l * w / 2;
            qC(V, [bx, y0 + ny, za + nz], [bx, y1 + ny, zb + nz], [bx, y1 - ny, zb - nz], [bx, y0 - ny, za - nz], lc(h2, 0.6)); };
          ring(bz + 0.52); ring(bz - 0.52);
          bar(yW, bz + 0.52, yW + 0.45, bz + 0.02); bar(yW + 0.45, bz + 0.02, yW + 0.5, bz - 0.42); bar(yW, bz - 0.52, yW + 0.5, bz - 0.42);
          bar(yW, bz + 0.52, yW, bz + 0.02); bar(yW + 0.5, bz - 0.42, yW + 0.62, bz - 0.48); bar(yW + 0.45, bz + 0.02, yW + 0.6, bz + 0.08);
          bar(yW + 0.62, bz + 0.0, yW + 0.62, bz + 0.18, 0.06, 0x111111); bar(yW + 0.62, bz - 0.4, yW + 0.66, bz - 0.56, 0.04, 0x222222);
        };
        if (rs() < 0.8) bike(z0 - UW * (1 + ((rs() * (NU - 1)) | 0)) + 0.9, PAL3[(rs() * PAL3.length) | 0]);
        let corner = false;
        for (const u of units) unit(u);
        return { corner };
        function unit({ kind, i0, n }) {
          const zA = z0 - i0 * UW, zB = zA - n * UW, Wu = n * UW, zc = (zA + zB) / 2, a = zA - 0.14, b = zB + 0.14;
          const Z = (s) => zA - s, X = (d) => XF - d, shut = kind === 'hard', kopi = kind === 'kopi', side = kopi && i0 === 0;
          if (side) corner = true;
          /* the walk before it, lit by it */
          const kw = shut ? 0.36 : 0.5;
          qC(V, ...fY(YF, XF, XW, zA, zB), lc(0xc8bfae, kw), lc(0xc8bfae, 0.3), lc(0xc8bfae, 0.3), lc(0xc8bfae, kw));
          /* its sign, over its own front under the walk's ceiling (the lift lobby's: the block's number) — (Chad, 2 Nov 2026,
             of a first build that had a lightbox on the beam over the walk as well: "Why are there 2 layers of signboard" ...
             "You should remove the top one not the lower one") — and its glow just before it */
          const sc = kind === 'lift' ? CELL['blk' + (nBlk % 4)] : CELL[SIGNS[kind]], sw = kind === 'lift' ? Math.min(2.6, Wu - 1.2) : (Wu - 1.0) * 0.9;
          qT(A, ...fX(XF + 0.05, 3.03, YS - 0.06, zc + sw / 2, zc - sw / 2), sc, shut ? 0.25 : 0.85);
          if (!shut) { GP.p.push(XF + 0.35, 3.35, zc); GP.c.push(...lc(GLOWC[kind] || 0xffffff, 0.3)); }
          /* its front: a pier at each party wall (none on the coffee shop's open side), the band over the opening, the
             shutter's box (or the shutter itself, down) */
          if (!side) bC(V, XF - 0.12, XF + 0.04, YF, YS, zA - 0.26, zA, 0xcfc8ba, KO, 'tb');
          bC(V, XF - 0.12, XF + 0.04, YF, YS, zB, zB + 0.26, 0xcfc8ba, KO, 'tb');
          qC(V, ...fX(XF + 0.03, 3.0, YS, zA, zB), lc(0xbdb6a8, 0.5));
          bC(V, XF - 0.06, XF + 0.16, 2.84, 3.0, b, a, 0x6a6e72, KO, 'n');
          if (shut) {
            qT(A, ...fX(XF + 0.05, YF, 2.86, a, (a + b) / 2), CELL.shutter, 0.6); qT(A, ...fX(XF + 0.05, YF, 2.86, (a + b) / 2, b), CELL.shutter, 0.6);
            return;
          }
          /* the room: its floor, its back wall, its side walls (not the open side), its ceiling and its lights */
          const P = SROOM[kind], tiled = kopi || kind === 'lift';
          if (tiled) tileQ(A, XF, XB, side ? zA : a, b, YF + 0.004, 0.66, 0.54);
          else qC(V, ...fY(YF + 0.004, XF, XB, a, b), lc(P.floor, 0.7), lc(P.floor, 0.55), lc(P.floor, 0.55), lc(P.floor, 0.7));
          qC(V, ...fX(XB, YF, YC, side ? zA : a, b), lc(P.wall, 0.58), lc(P.wall, 0.58), lc(P.wall, 0.7), lc(P.wall, 0.7));
          if (!side) qC(V, ...fZ(a, YF, YC, XF, XB), lc(P.wall, 0.6), lc(P.wall, 0.52), lc(P.wall, 0.64), lc(P.wall, 0.7));
          qC(V, ...fZ(b, YF, YC, XF, XB), lc(P.wall, 0.6), lc(P.wall, 0.52), lc(P.wall, 0.64), lc(P.wall, 0.7));
          qC(V, ...fY(YC, XF, XB, side ? zA : a, b), lc(P.wall, 0.45));
          const nL = Math.max(1, Math.round(Wu / 2.6));
          for (const d of [1.3, 3.8]) for (let k = 0; k < nL; k++) { const s = (k + 0.5) * Wu / nL; qC(V, ...fY(YC - 0.01, X(d - 0.3), X(d + 0.3), Z(s - 0.6), Z(s + 0.6)), lc(P.light, 1)); }
          if (side) {
            /* the coffee shop's open side: the band between its ceiling and the slab, a column at its corner */
            qC(V, ...fZ(zA, YC, 4.1, XF, XB), lc(0xd6cebe, 0.32));
            bC(V, XF - 0.42, XF - 0.02, YF, YC, zA - 0.4, zA, 0xd6cebe, KO, 'tb');
          }
          switch (kind) {
            case 'mart': {
              const nf = Math.max(2, Math.floor((Wu - 0.6) / 1.3)), fw = (Wu - 0.6) / nf;
              for (let k = 0; k < nf; k++) qT(A, ...fX(XB + 0.03, YF + 0.05, 2.15, Z(0.3 + k * fw), Z(0.3 + (k + 1) * fw - 0.05)), CELL.fridge, 0.86);
              bC(V, XB, XB + 0.75, 2.15, 2.4, b, a, 0x30343a, KI, 'nb');
              for (const sf of [0.34, 0.66]) {
                const zc2 = Z(Wu * sf), x0 = X(4.6), x1 = X(1.5);
                bC(V, x0, x1, 1.55, 1.6, zc2 - 0.32, zc2 + 0.32, 0xc8ccd0, KI, 'b');
                for (const [zz, cl] of [[zc2 + 0.32, CELL.goodsA], [zc2 - 0.32, CELL.goodsC]]) for (let q = 0; q < 2; q++) {
                  const xa = x1 - q * 1.55, xb = xa - 1.55; qT(A, [xa, YF, zz], [xb, YF, zz], [xb, 1.55, zz], [xa, 1.55, zz], cl, 0.92);
                }
                qT(A, ...fX(x1 + 0.01, YF, 1.55, zc2 + 0.32, zc2 - 0.32), CELL.goodsB, 0.76);
              }
              bC(V, X(1.6), X(0.4), YF, 1.0, Z(Wu - 0.35), Z(Wu - 1.25), 0x46566a, KI, 'b');
              bC(V, X(1.4), X(0.6), 1.0, 1.04, Z(Wu - 0.3), Z(Wu - 1.3), 0xd8d8d0, KI, 'b');
              bC(V, X(1.2), X(0.9), 1.04, 1.3, Z(Wu - 0.6), Z(Wu - 0.95), 0x22262c, KI, 'b');
              qT(A, ...fZ(b + 0.01, 1.1, 2.3, X(0.3), X(1.9)), CELL.goodsA, 0.76);
              for (let q = 0; q < 3; q++) qT(A, ...fZ(a - 0.01, YF, 2.0, X(1.6 + q * 1.35), X(2.95 + q * 1.35)), CELL.goodsB, 0.76);
              for (let q = 0; q < 2; q++) qT(A, ...fZ(b + 0.01, YF, 2.0, X(2.2 + q * 1.6), X(3.8 + q * 1.6)), CELL.goodsA, 0.76);
              bC(V, XF + 0.25, XF + 0.95, YF, 0.86, Z(1.45), Z(0.55), 0xe8ecee, KO, 'b');           // the ice-cream chest out on the walk
              bC(V, XF + 0.27, XF + 0.93, 0.86, 0.9, Z(1.43), Z(0.57), 0x9ab8d0, KO, 'b');
              break;
            }
            case 'prov': {
              for (let q = 0; q < 4; q++) {
                qT(A, ...fZ(a - 0.01, YF, 2.9, X(0.25 + q * 1.38), X(1.63 + q * 1.38)), q % 2 ? CELL.goodsC : CELL.goodsA, 0.76);
                qT(A, ...fZ(b + 0.01, YF, 2.9, X(0.25 + q * 1.38), X(1.63 + q * 1.38)), q % 2 ? CELL.goodsA : CELL.goodsB, 0.76);
              }
              const nb = Math.max(2, Math.round((Wu - 0.3) / 1.5)), bw = (Wu - 0.3) / nb;
              for (let k = 0; k < nb; k++) qT(A, ...fX(XB + 0.02, YF, 2.9, Z(0.15 + k * bw), Z(0.15 + (k + 1) * bw)), CELL.goodsB, 0.74);
              bC(V, X(1.5), X(0.4), YF, 0.95, Z(1.2), Z(0.3), 0x7a5a3a, KI, 'b');
              for (const [s, h0] of [[0.5, 0], [0.5, 0.3], [0.5, 0.6], [1.0, 0], [1.0, 0.3]]) {           // the crates out on the walk
                bC(V, XF + 0.2, XF + 0.55, YF + h0, YF + h0 + 0.3, Z(s + 0.42), Z(s), 0x76100a, KO, 'b');
                qT(A, ...fX(XF + 0.56, YF + h0, YF + h0 + 0.3, Z(s), Z(s + 0.42)), CELL.crate, 0.8);
              }
              const tz = Wu * 0.5;                                                                   // a folding table of snacks
              bC(V, XF + 0.25, XF + 0.85, 0.72, 0.75, Z(tz + 0.6), Z(tz - 0.6), 0x8a8a84, KO, 'b');
              for (const lx of [-0.55, 0.55]) bC(V, XF + 0.3, XF + 0.34, YF, 0.72, Z(tz + lx) - 0.02, Z(tz + lx) + 0.02, 0x4a4a48, KO, 'tb');
              for (let k = 0; k < 6; k++) { const s0 = tz - 0.55 + k * 0.19; bC(V, XF + 0.3, XF + 0.8, 0.75, 0.85 + rs() * 0.12, Z(s0 + 0.17), Z(s0), PAL3[(rs() * PAL3.length) | 0], KO, 'b'); }
              for (let k = 0; k < 3; k++) bC(V, XF + 0.2, XF + 0.7, YF + k * 0.22, YF + k * 0.22 + 0.22, Z(Wu - 0.3), Z(Wu - 0.95), 0xd6c8a8, KO, 'b');   // its rice
              for (const s of [1.7, Wu - 1.5]) qT(A, ...fX(XF + 0.15, 2.0, 2.95, Z(s), Z(s + 0.5)), CELL.hang, 1);
              break;
            }
            case 'clinic': {
              const dw = 1.0, ds = Wu - 0.25 - dw;                                                   // its door at the far side
              qT(A, ...fX(XF + 0.06, YF, 2.86, a, Z(ds / 2 + 0.12)), CELL.frosted, 0.82);
              qT(A, ...fX(XF + 0.06, YF, 2.86, Z(ds / 2 + 0.12), Z(ds + 0.14)), CELL.frosted, 0.82);
              for (const s of [ds + 0.14, ds + 0.14 + dw]) bC(V, XF, XF + 0.08, YF, 2.86, Z(s) - 0.03, Z(s) + 0.03, 0x3a3e44, KO, 'tb');
              bC(V, X(2.6), X(2.0), YF, 1.05, Z(Wu - 0.4), Z(Wu - 2.6), 0xe6e8e6, KI, 'b');
              bC(V, X(2.0), X(2.0) + 0.02, 0.6, 0.8, Z(Wu - 0.45), Z(Wu - 2.55), 0x16867a, KI, '');
              for (let k = 0; k < 4; k++) bC(V, X(1.0), X(0.5), YF, 0.47, Z(0.9 + k * 0.6), Z(0.4 + k * 0.6), 0x2a5a9a, KI, 'b');
              qT(A, ...fX(XB + 0.02, 1.0, 1.9, Z(Wu * 0.5 - 0.3), Z(Wu * 0.5 + 0.3)), CELL.poster1, 0.95);
              break;
            }
            case 'bakery': {
              const x0 = X(1.3), x1 = X(0.5), n2 = Math.max(2, Math.round((Wu - 0.8) / 1.2)), w2 = (Wu - 0.8) / n2;
              bC(V, x0, x1, YF, 1.15, Z(Wu - 0.4), Z(0.4), 0x9a9a92, KI, 'b');
              for (let k = 0; k < n2; k++) qT(A, ...fX(x1 + 0.01, YF + 0.05, 1.15, Z(0.4 + k * w2), Z(0.4 + (k + 1) * w2)), CELL.bread, 0.86);
              bC(V, x0, x1, 1.15, 1.18, Z(Wu - 0.4), Z(0.4), 0xe8eef0, KI, 'b');
              const nb = Math.max(2, Math.round((Wu - 0.4) / 1.3)), bw = (Wu - 0.4) / nb;
              for (const [y0, y1] of [[0.9, 1.7], [1.8, 2.6]]) for (let k = 0; k < nb; k++) qT(A, ...fX(XB + 0.02, y0, y1, Z(0.2 + k * bw), Z(0.2 + (k + 1) * bw)), CELL.bread, 0.78);
              break;
            }
            case 'salon': {
              for (let k = 0; k < 3; k++) {
                const d0 = 1.0 + k * 1.4, zc2 = Z(0.95), xc2 = X(d0 + 0.5);
                qT(A, ...fZ(a - 0.01, 0.95, 2.15, X(d0), X(d0 + 1.0)), CELL.mirror, 0.8);
                bC(V, xc2 - 0.24, xc2 + 0.24, 0.42, 0.55, zc2 - 0.24, zc2 + 0.24, 0x3a1818, KI, 'b');
                bC(V, xc2 - 0.24, xc2 + 0.24, 0.55, 1.15, zc2 - 0.3, zc2 - 0.22, 0x3a1818, KI, 'b');
                bC(V, xc2 - 0.08, xc2 + 0.08, YF, 0.42, zc2 - 0.08, zc2 + 0.08, 0x8a8a8a, KI, 'tb');
              }
              bC(V, X(4.4), X(1.0), 0.8, 0.88, a - 0.3, a, 0xf0f0ee, KI, 'b');
              bC(V, X(3.6), X(1.2), YF, 0.46, b, b + 0.45, 0x5a5a5c, KI, 'b');
              qT(A, ...fX(XB + 0.02, 1.1, 2.0, Z(Wu * 0.5 - 0.3), Z(Wu * 0.5 + 0.3)), CELL.poster2, 0.9);
              cyT(A, XF + 0.14, Z(0.42), 1.55, 2.3, 0.08, 8, CELL.pole, 1);
              cyC(V, XF + 0.14, Z(0.42), 2.3, 2.38, 0.1, 8, 0xe8e8e8, 1, 0.8); cyC(V, XF + 0.14, Z(0.42), 1.47, 1.55, 0.1, 8, 0xe8e8e8, 1, 0.8);
              break;
            }
            case 'med': {
              const nd = Math.max(2, Math.round((Wu - 0.3) / 1.6)), dw = (Wu - 0.3) / nd;
              for (let k = 0; k < nd; k++) qT(A, ...fX(XB + 0.02, 0.3, 3.0, Z(0.15 + k * dw), Z(0.15 + (k + 1) * dw)), CELL.drawers, 0.78);
              const nj = Math.max(2, Math.round((Wu - 1.2) / 1.2)), jw = (Wu - 1.2) / nj;
              bC(V, X(2.0), X(1.4), YF, 1.08, Z(Wu - 0.8), Z(0.4), 0x6a4a2a, KI, 'b');
              for (let k = 0; k < nj; k++) qT(A, ...fX(X(1.4) + 0.01, YF + 0.1, 1.05, Z(0.4 + k * jw), Z(0.4 + (k + 1) * jw)), CELL.jars, 0.8);
              for (let k = 0; k < 3; k++) qT(A, ...fZ(a - 0.01, 1.0, 1.75, X(2.4 + k * 1.1), X(3.5 + k * 1.1)), CELL.jars, 0.76);
              break;
            }
            case 'laundry': {
              for (let k = 0; k < 4; k++) qT(A, ...fZ(a - 0.01, YF, 1.88, X(0.6 + k * 1.2), X(1.8 + k * 1.2)), CELL.washers, 0.8);
              for (let k = 0; k < 3; k++) qT(A, ...fZ(b + 0.01, YF, 1.88, X(1.0 + k * 1.2), X(2.2 + k * 1.2)), CELL.washers, 0.76);
              bC(V, X(4.0), X(1.6), YF, 0.45, Z(Wu * 0.5 + 0.25), Z(Wu * 0.5 - 0.25), 0x6a7a8a, KI, 'b');
              break;
            }
            case 'lift': {
              qT(A, ...fX(XB + 0.02, YF, 2.5, Z(Wu * 0.5 - 1.25), Z(Wu * 0.5 + 1.25)), CELL.lift, 0.9);
              qT(A, ...fZ(a - 0.01, 0.4, 2.2, X(1.2), X(3.6)), CELL.letters, 0.88);
              qT(A, ...fZ(b + 0.01, 1.0, 1.9, X(2.0), X(2.6)), CELL.poster1, 0.85);
              for (const s of [0.5, 1.25]) { bC(V, XW - 0.7, XW - 0.1, YF, 1.0, Z(s + 0.6), Z(s), 0x1a56a4, KO, 'b'); bC(V, XW - 0.72, XW - 0.08, 1.0, 1.06, Z(s + 0.62), Z(s - 0.02), 0x2a6ac0, KO, 'b'); }
              break;
            }
            case 'kopi': {
              tileQ(A, XW - 0.02, XF, zA, zB, YF + 0.003, 0.5, 0.66);                                 // its tiles out on the walk
              const ns = 3, sw2 = (Wu - 0.6) / ns;
              for (let k = 0; k < ns; k++) {                                                         // its stalls along the back
                const s0 = 0.3 + k * sw2 + 0.1, s1 = 0.3 + (k + 1) * sw2 - 0.1, closed = k === 2 && rs() < 0.5;
                bC(V, XB, X(4.95), YF, 1.0, Z(s1), Z(s0), 0x9aa0a6, KI, 'b');
                qT(A, ...fX(X(4.95) + 0.01, YF + 0.02, 1.0, Z(s0), Z(s1)), closed ? CELL.shutter : k === 0 ? CELL.stallDrink : CELL.stallFood, closed ? 0.55 : 1);
                qT(A, ...fX(XB + 0.03, 2.1, 2.5, Z(s0 + 0.2), Z(s1 - 0.2)), CELL[['sDrinks', 'sNoodle', 'sRice'][k]], closed ? 0.35 : 1);
                if (k === 0) qT(A, ...fX(XB + 0.03, 2.56, 3.22, Z(s0 + 0.1), Z(s1 - 0.1)), CELL.menu, 0.95);
              }
              bC(V, X(4.6), X(3.9), YF, 2.0, b, b + 0.8, 0x30343a, KI, 'b');                          // its fridge
              qT(A, ...fX(X(3.9) + 0.01, YF + 0.05, 1.95, b + 0.78, b + 0.02), CELL.fridge, 0.86);
              bC(V, X(2.6), X(1.7), 2.45, 3.0, b, b + 0.08, 0x111111, KI, '');                       // the TV, high on the wall
              qT(A, [X(1.75), 2.5, b + 0.09], [X(2.55), 2.5, b + 0.09], [X(2.55), 2.95, b + 0.09], [X(1.75), 2.95, b + 0.09], CELL.tv, 1);
              for (const [d, s] of [[1.6, Wu * 0.25], [1.6, Wu * 0.75], [3.6, Wu * 0.5]]) {          // its fans
                const fx = X(d), fz = Z(s), fy = YC - 0.28;
                cyC(V, fx, fz, fy, YC, 0.035, 6, 0x8a8a8a);
                for (let k = 0; k < 3; k++) { const an = k * 2.094 + d * 1.7;
                  qC(V, [fx + Math.cos(an - 0.14) * 0.1, fy, fz + Math.sin(an - 0.14) * 0.1], [fx + Math.cos(an - 0.07) * 0.68, fy, fz + Math.sin(an - 0.07) * 0.68],
                        [fx + Math.cos(an + 0.07) * 0.68, fy, fz + Math.sin(an + 0.07) * 0.68], [fx + Math.cos(an + 0.14) * 0.1, fy, fz + Math.sin(an + 0.14) * 0.1], lc(0xd8d8d4, 0.55)); }
              }
              const TB = [];                                                                         // its tables and stools, inside and out on the walk
              for (const d of [1.5, 3.2]) for (let k = 0; k < 3; k++) TB.push([X(d), Z((k + 0.5) * Wu / 3)]);
              for (let k = 0; k < 3; k++) TB.push([XF + 1.35, Z((k + 0.5) * Wu / 3 + 0.4)]);
              let ti = 0;
              for (const [tx, tz] of TB) {
                const tNo = ti++;
                cyC(V, tx, tz, 0.72, 0.76, 0.42, 10, 0xe6e2da, 0.95, 0.7);
                bC(V, tx - 0.04, tx + 0.04, YF, 0.72, tz - 0.04, tz + 0.04, 0x3a3a3a, KI, 'tb');
                const sc2 = STOOL[(rs() * STOOL.length) | 0];
                let deep = null;
                for (let q = 0; q < 4; q++) { const an = q * Math.PI / 2 + 0.4 + rs() * 0.3, sx = tx + Math.cos(an) * 0.62, sz = tz + Math.sin(an) * 0.62;
                  cyC(V, sx, sz, 0.4, 0.45, 0.16, 10, sc2, 0.9, 0.7); cyC(V, sx, sz, YF, 0.4, 0.13, 8, sc2, 0.6, 0.5);   // (10 sides: at 6 they read as cubes)
                  if (!deep || sx < deep.x) deep = { x: sx, z: sz }; }
                /* someone on the stool at its far side, facing the road across the table (seatSitters) */
                /* (the coffee shop his window passes always has its people: four tables of the nine) */
                if (plan ? [0, 2, 4, 7].includes(tNo) : rs() < 0.55) SE.push({ x: deep.x, y: 0.45, z: deep.z, ry: Math.atan2(tx - deep.x, tz - deep.z) });
              }
              break;
            }
          }
        }
      }
      /* the road and the ground either side stand still (they have nothing on them to see go by); the lanes' paint does not */
      const flatQ = (w, d, m, x, y, z, p = T0) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); p.add(o); return o; };
      flatQ(16.0, 300, mRoad, 6.1, 0, -110);
      flatQ(60, 300, mGround, -39, 0.01, -110); flatQ(60, 300, mGround, 44.1, 0.01, -110);
      /* a sheet of a building's face: w by h, its tile `tw` by `th` metres, facing +x (ry 0) or −x (ry π) */
      const face = (w, h, m, tw, th, x, y, z, ry, p, u0 = 0) => {
        const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * w / tw, uv.getY(i) * h / th);
        const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = ry + Math.PI / 2; p.add(o); return o;
      };
      const box = (w, h, d, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); p.add(o); return o; };
      const cylY = (r0, r1, h, m, x, y, z, p) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 8), m); o.position.set(x, y, z); p.add(o); return o; };
      const glowPts = [];
      /* (v24.35) the block's first two storeys over its shops, BUILT — they are the top half of a phone's frame through his
         window, where the painted face's flat windows sat right over the built shops: each flat's window set back in the
         wall, in its white frame, lit behind a curtain (warm or cool) or dark; the slab's edge at each floor; an
         air-conditioner's compressor on its ledge under some, and out of others the laundry poles an HDB block's windows
         carry, washing on them. The wall as dark as the painted face's, a little lighter at the first floor where the
         shops and the lamps reach. The painted face goes on from the third storey (shopRow's caller) */
      function floorsAbove(L, z0, rs, V, A) {
        const XW0 = -8.8, XG = XW0 - 0.12, FH = 2.8, nb = Math.max(1, Math.round(L / 3.0)), bw = L / nb;
        for (let f = 0; f < 2; f++) {
          const y0 = 4.1 + f * FH, sill = y0 + 0.95, top = sill + 1.3, y1 = y0 + FH, wall = f ? 0x23252b : 0x2e3036;
          bC(V, XW0, XW0 + 0.2, y0, y0 + 0.24, z0 - L, z0, 0x3a3c42, [0.9, 1, 0.8, 0.8, 0.8, 0.8], 'n');   // the slab's edge
          for (let k = 0; k < nb; k++) {
            const zA = z0 - k * bw, zB = zA - bw, zc = (zA + zB) / 2, wA = zc + 0.75, wB = zc - 0.75;
            qC(V, ...fX(XW0, y0 + 0.24, sill, zA, zB), lc(wall)); qC(V, ...fX(XW0, top, y1, zA, zB), lc(wall));
            qC(V, ...fX(XW0, sill, top, zA, wA), lc(wall)); qC(V, ...fX(XW0, sill, top, wB, zB), lc(wall));
            qC(V, ...fY(top, XG, XW0, wA, wB), lc(wall, 0.7)); qC(V, ...fY(sill, XG, XW0 + 0.06, wA, wB), lc(0x4a4c52));
            qC(V, ...fZ(wA, sill, top, XW0, XG), lc(wall, 0.8)); qC(V, ...fZ(wB, sill, top, XW0, XG), lc(wall, 0.8));
            const v = rs(), lit = v < 0.46;
            qT(A, ...fX(XG, sill, top, wA, wB), lit ? (v < 0.28 ? CELL.curtWarm : CELL.curtCool) : CELL.glassDark, lit ? 0.82 : 1);
            for (const [ya, yb, za, zb] of [[sill, sill + 0.05, wA, wB], [top - 0.05, top, wA, wB], [sill, top, wA, wA - 0.05], [sill, top, wB + 0.05, wB], [sill, top, zc + 0.025, zc - 0.025]])
              qC(V, ...fX(XG + 0.02, ya, yb, za, zb), lc(0xd8d8d2, lit ? 0.42 : 0.2));
            const w2 = rs();
            if (w2 < 0.35) {                                                       // an air-conditioner on its ledge
              const zA2 = zA - 0.15, zB2 = zA2 - 0.8;
              bC(V, XW0, XW0 + 0.32, y0 + 0.3, y0 + 0.85, zB2, zA2, 0x7a7e84, [0.5, 0.3, 0.4, 0.3, 0.36, 0.36], 'n');
              qT(A, ...fX(XW0 + 0.33, y0 + 0.3, y0 + 0.85, zA2, zB2), CELL.aircon, f ? 0.22 : 0.3);
              bC(V, XW0, XW0 + 0.4, y0 + 0.26, y0 + 0.3, zB2 - 0.05, zA2 + 0.05, 0x4a4a4a, [0.4, 0.3, 0.35, 0.3, 0.32, 0.32], 'n');
            } else if (w2 < 0.6) {                                                 // laundry poles, and washing on two of them
              const yP = top + 0.2;
              for (const dz of [-0.45, 0, 0.45]) bC(V, XW0, XW0 + 1.35, yP - 0.02, yP + 0.02, zc + dz - 0.02, zc + dz + 0.02, 0x8a7a5a, [0.5, 0.3, 0.42, 0.3, 0.36, 0.36], 'n');
              for (const dz of [-0.45, 0.45]) if (rs() < 0.8) qT(A, ...fZ(zc + dz, yP - 0.78, yP, XW0 + 0.06, XW0 + 1.3), CELL.clothes, f ? 0.26 : 0.34);
            }
          }
        }
      }
      /* (v24.35) THE COFFEE SHOPS' PEOPLE — no shop at night is empty, and no person is a block (v21.16): episode 1's
         seated people from the tentage (three of them, each reuse declared in DATA.reuse), posed ONCE on the frame their
         hands rest on and their skin BAKED to plain geometry (e3c3's passengers' way, v21.16: every vertex and its normal
         through the skin, the hips at the origin) — a still, no skeleton, no mixer, nothing to tick — unlit like the shop
         round them (their own pictures, the tubes' cool white over them). One or two at a table, on the stool at its far
         side so they face the road; until a file lands the stool is empty. A person further than the shops a window sees
         is not drawn (streetFrame): the windscreen would otherwise draw every coffee shop's people down the road */
      const SITTERS = [
        { key: 'sitman', height: 1.25, take: 'Armature|Sitting_Clap|baselayer', at: 0.0 },
        { key: 'sitclap', height: 1.22, take: 'mixamo.com', at: 0.0, sizeAt: 0.15 },
        { key: 'sitshout', height: 1.27, take: 'Armature|Sit_Shout_Hands_on_Mouth|baselayer', at: 0.0 }];
      const _sp = new THREE.Vector3(), _sq = new THREE.Vector3(), _sN = new THREE.Matrix3(), stills = new Map();
      const GETC = ['getX', 'getY', 'getZ', 'getW'];
      const copyAttr = (at) => {                       // (component by component: an interleaved or a quantized one reads right)
        const out = new Float32Array(at.count * at.itemSize);
        for (let i = 0; i < at.count; i++) for (let k = 0; k < at.itemSize; k++) out[i * at.itemSize + k] = at[GETC[k]](i);
        return new THREE.BufferAttribute(out, at.itemSize);
      };
      function sitterStill(spec) {
        if (stills.has(spec.key)) return stills.get(spec.key);
        const pr = parseOnce(spec.key).then((gltf) => {
          if (!alive) return null;
          const g = cloneSkinned(gltf.scene), holder = new THREE.Group(); holder.add(g);
          const mixer = (gltf.animations || []).length ? new THREE.AnimationMixer(g) : null;
          const pose = (name, at) => {
            const clip = mixer && gltf.animations.find(c => c.name === name); if (!clip) return;
            mixer.stopAllAction(); const a = mixer.clipAction(clip); a.play(); a.time = clip.duration * at; a.paused = true; mixer.update(0);
          };
          /* sized as a seated person is (the bone span to the crown, on his own take), then posed on the frame he sits in */
          pose(spec.take, spec.sizeAt ?? spec.at);
          holder.updateMatrixWorld(true);
          let lo = Infinity, hi = -Infinity, crown = false, hips = null;
          g.traverse(o => {
            if (!o.isBone) return;
            o.getWorldPosition(_sp); lo = Math.min(lo, _sp.y); hi = Math.max(hi, _sp.y);
            if (/HeadTop_End|head_end/.test(o.name)) crown = true;
            if (!hips && /Hips(_\d+)?$/.test(o.name)) hips = o;
          });
          if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(spec.height / ((hi - lo) / (crown ? 1 : 0.935)));
          pose(spec.take, spec.at);
          holder.updateMatrixWorld(true);
          const hp = hips ? hips.getWorldPosition(new THREE.Vector3()) : new THREE.Vector3();
          const parts = []; let seat = Infinity;
          g.traverse(o => {
            if (!o.isMesh || !o.geometry.attributes.position) return;
            const src = o.geometry, pos = src.attributes.position, nrm = src.attributes.normal, n = pos.count;
            const P = new Float32Array(n * 3), N = new Float32Array(n * 3);
            _sN.getNormalMatrix(o.matrixWorld);
            for (let i = 0; i < n; i++) {
              _sp.fromBufferAttribute(pos, i);
              if (nrm) _sq.fromBufferAttribute(nrm, i).add(_sp);
              if (o.isSkinnedMesh) { o.applyBoneTransform(i, _sp); if (nrm) o.applyBoneTransform(i, _sq); }
              if (nrm) { _sq.sub(_sp).applyMatrix3(_sN).normalize(); N[i * 3] = _sq.x; N[i * 3 + 1] = _sq.y; N[i * 3 + 2] = _sq.z; }
              _sp.applyMatrix4(o.matrixWorld).sub(hp);
              P[i * 3] = _sp.x; P[i * 3 + 1] = _sp.y; P[i * 3 + 2] = _sp.z;
              if (Math.abs(_sp.x) < 0.14 && Math.abs(_sp.z) < 0.14 && _sp.y < seat) seat = _sp.y;     // what sits on the stool: the skin under the hips
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
            if (nrm) geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
            for (const k of ['uv', 'uv1', 'color']) if (src.attributes[k]) geo.setAttribute(k, copyAttr(src.attributes[k]));
            if (src.index) geo.setIndex(new THREE.BufferAttribute(src.index.array.slice(), 1));
            for (const gr of src.groups) geo.addGroup(gr.start, gr.count, gr.materialIndex);
            if (!nrm) geo.computeVertexNormals();
            geo.computeBoundingSphere();
            const night = (m) => B({ map: m.map || null, color: 0xb8bcb8, fog: true, side: m.side, transparent: m.transparent, alphaTest: m.alphaTest || 0 });
            const ms = Array.isArray(o.material) ? o.material : [o.material];
            parts.push({ geo, mat: ms.length > 1 ? ms.map(night) : night(ms[0]) });
          });
          if (mixer) { mixer.stopAllAction(); mixer.uncacheRoot(g); }
          return parts.length ? { parts, seatDy: isFinite(seat) ? seat : -0.1 } : null;
        }).catch(err => { console.warn('e4c1: a coffee shop sitter (' + spec.key + ') failed', err); if (ctx.loadFail) ctx.loadFail(spec.key, err); return null; });
        stills.set(spec.key, pr);
        return pr;
      }
      /* a segment's seats taken, dealt round the three */
      function seatSitters(g, s, seats) {
        seats.forEach((st0, i) => {
          sitterStill(SITTERS[(i + s) % SITTERS.length]).then(st => {
            if (!alive || !st) return;
            const p = new THREE.Group(); p.position.set(st0.x, st0.y - st.seatDy - 0.012, st0.z); p.rotation.y = st0.ry;
            for (const part of st.parts) { const m = new THREE.Mesh(part.geo, part.mat); m.castShadow = false; m.receiveShadow = false; p.add(m); }
            g.add(p);
            street.people.push({ o: p, s, z: st0.z });
          });
        });
      }
      for (let s = 0; s < 2; s++) {
        const g = new THREE.Group(); g.userData.dyn = true; g.name = 'taxiStreet' + s; T0.add(g);
        const r = rng(4911 + s * 17);
        const mW = B({ map: tex(makeHdbFace(THREE, cnv, 4901 + s * 10, false)) }), mC = B({ map: tex(makeHdbFace(THREE, cnv, 4903 + s * 10, true)) });
        /* (v24.35) the segment's shops: their colours, their pictures and their glows, built block by block (shopRow) */
        const SV = { p: [], c: [] }, SA = { p: [], c: [], u: [] }, SGL = { p: [], c: [] }, SEATS = [], rs = rng(6113 + s * 29);
        let nBlk = s * 7;
        /* the kerb, the footpath, the verge (left); the median; the far kerb and its footpath */
        box(0.18, 0.15, SG, mKerb, -1.95, 0.075, -SG / 2, g);
        box(2.7, 0.13, SG, mFoot, -3.4, 0.065, -SG / 2, g);
        box(1.6, 0.12, SG, mVerge, -5.55, 0.06, -SG / 2, g);
        box(2.6, 0.12, SG, mFoot, -7.65, 0.06, -SG / 2, g);
        box(2.2, 0.2, SG, mVerge, 6.2, 0.1, -SG / 2, g); box(0.12, 0.2, SG, mKerb, 5.06, 0.1, -SG / 2, g); box(0.12, 0.2, SG, mKerb, 7.34, 0.1, -SG / 2, g);
        box(0.18, 0.15, SG, mKerb, 14.15, 0.075, -SG / 2, g); box(3.0, 0.13, SG, mFoot, 15.7, 0.065, -SG / 2, g);
        /* the lanes' paint: the edges solid, the lane lines dashed 3 m in 12 */
        for (const lx of [-1.72, 4.96, 7.44, 13.98]) flatQ(0.12, SG, mMark, lx, 0.012, -SG / 2, g);
        for (const lx of [1.66, 10.7]) for (let z = -2; z > -SG; z -= 12) flatQ(0.12, 3, mMark, lx, 0.012, z - 1.5, g);
        /* the lamps: the kerb's, every 30 m, an arm reaching over the lane; the median's, two arms; a pool of light under each */
        for (const z of TST.LAMPS) {
          cylY(0.08, 0.12, 8.6, mPole, -2.3, 4.3, z, g);
          const arm = box(1.7, 0.08, 0.08, mPole, -1.48, 8.56, z, g); arm.rotation.z = 0.1;
          box(0.56, 0.1, 0.24, mHead, -0.66, 8.6, z, g);
          glowPts.push([s, -0.66, 8.5, z]);
          flatQ(10, 10, mPool, -0.9, 0.02, z, g); flatQ(8, 8, mPool, -3.2, 0.16, z, g);
        }
        for (const z of TST.MLAMPS) {
          cylY(0.09, 0.13, 9.4, mPole, 6.2, 4.7, z, g);
          for (const sx of [-1, 1]) { const arm = box(1.5, 0.08, 0.08, mPole, 6.2 + sx * 0.75, 9.35, z, g); arm.rotation.z = -sx * 0.1;
            box(0.56, 0.1, 0.24, mHead, 6.2 + sx * 1.42, 9.38, z, g); glowPts.push([s, 6.2 + sx * 1.42, 9.28, z]); flatQ(8, 8, mPool, 6.2 + sx * 2.2, 0.02, z, g); }
        }
        /* a bus stop on the footpath: its shelter, its bench, its lit panel — (v24.36) a framed advert lit from inside,
           the same poster on its two faces (the road's and the walk's), where v24.33 left it a blank white board */
        { const z = -48 - r() * 6, zp = z + 2.3, zr = z - 2.15;
          /* (v24.37, the reviewer: "a big flat dark-grey slanted slab ... nothing holds up the roof's near corner", "the thin
             pole ... goes up past it and ends in mid-air") its roof was laid ACROSS the walk, 3.6 m deep and 1.7 long, so
             its posts stood past both its ends: now along the kerb over them, its edge boards, its underside lit by its tube
             (painted, v15.1), its bench and posts in that light, and at its far end the route board a stop has */
          const mShel = B({ color: 0x8a8e96 }), mShelP = B({ color: 0x6a6e74 }), mShelB = B({ color: 0x7a7e84 });
          box(1.7, 0.08, 3.6, mShel, -3.7, 2.55, z, g);
          for (const ez of [-1.8, 1.8]) box(1.7, 0.12, 0.05, mPole, -3.7, 2.53, z + ez, g);
          box(0.05, 0.12, 3.6, mPole, -2.85, 2.53, z, g);
          for (const dz of [-1.6, 1.6]) box(0.08, 2.5, 0.08, mShelP, -4.4, 1.27, z + dz, g);
          box(0.06, 0.035, 3.1, mHead, -3.3, 2.49, z, g);
          /* (v24.37, the reviewer: "the shelter's bench is a plain pale-grey block with no legs") a seat on three legs and its
             back rail, as a stop's steel bench */
          box(0.42, 0.05, 2.6, mShelB, -4.25, 0.46, z, g); box(0.04, 0.3, 2.6, mShelB, -4.43, 0.7, z, g);
          for (const dz of [-1.1, 0, 1.1]) box(0.05, 0.44, 0.36, mShelP, -4.25, 0.22, z + dz, g);
          box(0.08, 1.84, 1.27, mPole, -4.45, 1.05, zp, g);
          qT(SA, ...fX(-4.45 + 0.042, 0.21, 1.89, zp + 0.55, zp - 0.55), CELL.advert, 0.88);
          qT(SA, ...fX(-4.45 - 0.042, 0.21, 1.89, zp - 0.55, zp + 0.55), CELL.advert, 0.88);
          box(0.06, 1.62, 0.5, mPole, -4.45, 1.35, zr, g); box(0.07, 0.56, 0.07, mShelP, -4.45, 0.28, zr, g);   // (v24.37, the reviewer: it floated) its pole to the walk
          qT(SA, ...fX(-4.45 + 0.032, 0.62, 2.12, zr + 0.22, zr - 0.22), CELL.routes, 0.8);
          qT(SA, ...fX(-4.45 - 0.032, 0.62, 2.12, zr - 0.22, zr + 0.22), CELL.routes, 0.8); }
        /* the HDB blocks along the next road back: their void-deck shops lit under them, twelve storeys over the shops */
        let z = -2 - r() * 6;
        while (z > -SG + 20) {
          const L = 36 + Math.floor(r() * 4) * 6, fl = 10 + Math.floor(r() * 4), H = fl * 2.8, zc = z - L / 2, u0 = r();
          /* (v24.35) the shops under the block, built (shopRow): its walk, its columns, its lit rooms; the block's face over them */
          /* (his window, measured: in every ending it looks out at two stretches only — the coda's first second, the
             first segment's first block 25-49 m in; and its last second and a half, the other's first block 26-58 m
             in, units 3 to 8 of each — so what stands there is chosen: the coffee shop and its people, the minimart,
             the lift lobby and the provision shop; then the medical hall, the salon, the clinic, the bakery, the
             laundromat and the hardware shop, shut. The rest of the street is dealt) */
          const plan = nBlk !== s * 7 ? null : s === 1 ? [null, null, null, 'kopi', null, 'mart', 'lift', 'prov', null]
                                                   : [null, null, null, 'med', 'salon', 'clinic', 'bakery', 'laundry', 'hard'];
          const shopsAt = shopRow(L, z, rs, nBlk++, SV, SA, SGL, SEATS, plan);
          flatQ(3.6, L, mSpill, -7.15, 0.14, zc, g);                                  // their light on the path before the walk
          /* its first two storeys built (floorsAbove), the painted face from the third — its windows' side always (the
             corridor's sheet would sit over built windows), the draw that chose between them kept so the street after it
             is the street v24.33 laid */
          floorsAbove(L, z, rs, SV, SA);
          r();
          face(L, H - 5.6, mW, 36, 33.6, -8.8, 9.7 + (H - 5.6) / 2, zc, 0, g, u0);
          /* its end walls: whole over the shops, and at the ground only behind the walk (it is open at its ends) — or, over a
             coffee shop on the corner, only behind the shop's back wall (it is open on that side) */
          const endW = (zz, open) => { box(12, H, 0.1, mEnd, -14.8, 4.1 + H / 2, zz, g); const xo = open ? -17.4 : -11.6; box(xo + 20.8, 4.1, 0.1, mEnd, (xo - 20.8) / 2, 2.05, zz, g); };
          endW(z - 0.05, shopsAt.corner); endW(z - L + 0.05, false);
          box(12.2, 0.4, L, mEnd, -14.8, H + 4.3, zc, g);                              // its roof's edge
          z -= L + 10 + r() * 8;
        }
        /* a second row behind them, and blocks across the far side of the road */
        for (let k = 0, z2 = -6 - r() * 10; k < 2; k++, z2 -= 60) { const L = 48, fl = 12 + (k + s) % 3, H = fl * 2.8;
          face(L, H, (k + s) % 2 ? mW : mC, 36, 33.6, -34, H / 2, z2 - L / 2, 0, g, r()); }
        for (let k = 0, z2 = -10 - r() * 10; k < 2; k++, z2 -= 58) { const L = 46, fl = 11 + (k + 2 * s) % 4, H = fl * 2.8;
          face(L, H, (k + s) % 2 ? mC : mW, 36, 33.6, 21, H / 2, z2 - L / 2, Math.PI, g, r()); }
        mergeStatic(g, new Set());
        /* (v24.35) the shops' two meshes and their glows, after the merge (which keeps no colours) */
        const mkShops = (buf, m, uv) => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(buf.p, 3));
          geo.setAttribute('color', new THREE.Float32BufferAttribute(buf.c, 3)); if (uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(buf.u, 2));
          geo.computeBoundingSphere(); const o = new THREE.Mesh(geo, m); o.name = 'shops'; g.add(o); return o; };
        mkShops(SV, mShopC, false); mkShops(SA, mShopT, true);
        seatSitters(g, s, SEATS);
        { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(SGL.p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(SGL.c, 3));
          geo.computeBoundingSphere(); const pts = new THREE.Points(geo, mShopGlow); pts.name = 'shopGlows'; g.add(pts); }
        street.segs.push(g);
      }
      /* the lamps' glows (one Points of all of them, moved with their segments each frame), and their streaks in the wet road */
      street.lights = glowPts;
      const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.BufferAttribute(new Float32Array(glowPts.length * 3), 3));
      const glow = new THREE.Points(gp, new THREE.PointsMaterial({ map: tGlow, color: 0xffe4bc, size: 2.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      mats.push(glow.material); glow.frustumCulled = false; glow.userData.dyn = true; T0.add(glow); street.glow = glow;
      const gr = new THREE.BufferGeometry(); gr.setAttribute('position', new THREE.BufferAttribute(new Float32Array(glowPts.length * 3), 3));
      const refl = new THREE.Points(gr, new THREE.PointsMaterial({ map: tStreak, color: 0xb89a78, size: 3.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      mats.push(refl.material); refl.frustumCulled = false; refl.userData.dyn = true; T0.add(refl); street.refl = refl;
      /* the palms: the verge's between the kerb's lamps, the median's between its own — Chad's palms (v24.13), far cut */
      /* (v24.35, Chad: "Why are there no trees at the roadside" — there was one palm on the verge every 30 m, so the two
         stretches his window looks at came out bare) the verge lined with his two palms, one every 11-13 m, alternating;
         the full cut where his window passes them (shopRow's two stretches), the far cut down the rest of the road; the
         median's at its lamps, as before */
      Promise.all([modelKit(['e4palm1far', 'e4palm2far'], null), modelKit(['e4palm1', 'e4palm2'], null)]).then(([kinds, nearK]) => {
        if (!alive || !kinds) return;
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
        street.segs.forEach((g, s) => {
          const r = rng(4931 + s * 7), spots = [], near = [], win = s === 1 ? [-20, -54] : [-21, -63];
          for (let z = -4 - r() * 3; z > -SG + 2; z -= 11 + r() * 2) (nearK && z < win[0] && z > win[1] ? near : spots).push([-5.5 + (r() - 0.5) * 0.4, z]);
          /* (v24.36) the median's at every other lamp: priced on a phone, the windscreen drew 427,631 triangles with every
             palm in, over the chapter's ~400k */
          TST.LAMPS.forEach((z, i) => { const zz = z + (r() - 0.5) * 2; if ((i + s) % 2 === 0) spots.push([6.2, zz]); });
          const plant = (kindsX, list) => kindsX.flatMap((parts, ki) => {
            const mine = list.filter((_, i) => (i + s + ki) % 2 === 0);
            if (!mine.length) return [];
            const hs = mine.map(() => [7 + r() * 3.5, r() * Math.PI * 2]), made = [];
            for (const pt of parts) {
              const im = new THREE.InstancedMesh(pt.geo, pt.mat, mine.length);
              mine.forEach(([x, z], i) => { q.setFromAxisAngle(Y, hs[i][1]); sc.setScalar(hs[i][0]);
                m4.compose(new THREE.Vector3(x, 0.1, z), q, sc).multiply(pt.m); im.setMatrixAt(i, m4); });
              im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; g.add(im); owned.push(im); made.push(im);
            }
            return made;
          });
          plant(kinds, spots); if (nearK) plant(nearK, near);
        });
      });
      /* the traffic: a car ahead in his lane, one pulling away in the next, two coming the other way (the chapter's own
         models, v24.20: the nose at −z, its length measured into the file), each with its lights. (v25.5) v24.20's three cars still, under keys of their own now that the yard's are remade: the same geometry, their sheets at 1024 (512 the metal's), for cars that pass at night in the rain; both sets at 2048 would have been 150 MB of sheets */
      const carLights = (o, front, red) => {
        const gl = new THREE.BufferGeometry(), z = front ? -2.12 : 2.12;
        gl.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.62, 0.72, z, 0.62, 0.72, z]), 3));
        const p = new THREE.Points(gl, new THREE.PointsMaterial({ map: tGlow, color: red ? 0xff3a28 : 0xfff6e8, size: red ? 0.9 : 1.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        mats.push(p.material); p.frustumCulled = false; o.add(p); return p;
      };
      for (const [key, x, oncoming, phase] of [['e4sedanfar', 0, false, 0], ['e4suvfar', 3.4, false, 0], ['e4sedanfar', 9.0, true, 0], ['e4truckfar', 12.4, true, 105]]) {
        const car = { o: new THREE.Group(), x, oncoming, phase }; car.o.userData.dyn = true; car.o.visible = false; T0.add(car.o);
        carLights(car.o, oncoming, !oncoming);
        street.cars.push(car);
        parseOnce(key).then(({ scene: cs }) => {
          if (!alive) return;
          const m = cs.clone(true);
          m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; bronzeLift(o, 2); carSharp(o); } });
          car.o.add(m); car.ready = true;
          /* (Chad's R387) here the road is moved and not the cars: what each has covered is the taxi's way and its own place before it */
          if (ctx.props) ctx.props.roll(m, key, { way: () => (oncoming ? 1 : -1) * (car.o.position.z - (taxi.d || 0)) });
        }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      }
    }
    /* the street on the coda's clock: each segment where the distance driven puts it; each car at its place on its own
       line; the glows with their lamps and their streaks where the wet road would show them to the eye */
    function streetFrame() {
      const d = taxi.d || 0, SG = TST.SEG;
      street.segs.forEach((g, s) => { g.position.z = -90 + ((d + SG * s) % (2 * SG)); });
      const t = d / TST.V;
      for (const c of street.cars) {
        const z = c.oncoming ? -170 + ((27 * t + c.phase) % 220) : c.x === 0 ? -19 - 2.5 * Math.sin(t * 0.35) : -36 - 1.1 * t;
        c.o.position.set(c.x, 0, z); c.o.rotation.y = c.oncoming ? Math.PI : 0;
        /* an oncoming car is drawn only between the fog (past 115 m it is gone in it) and the cabin it has passed */
        c.o.visible = !!c.ready && (!c.oncoming || (z > -115 && z < 14));
      }
      for (const pp of street.people) { const wz = pp.z + street.segs[pp.s].position.z; pp.o.visible = wz > -42 && wz < 10; }   // (v24.35: the coffee shops' people near, not down the road)
      if (!street.glow) return;
      const P = street.glow.geometry.attributes.position, R = street.refl.geometry.attributes.position;
      const E = street.eye.set(yaw.position.x - TX, yaw.position.y, yaw.position.z);
      street.lights.forEach(([s, x, y, z], i) => {
        const wz = z + street.segs[s].position.z; P.setXYZ(i, x, y, wz);
        /* its reflection: where the line from the eye to the light's mirror image under the road meets the road */
        const k = E.y / (E.y + y);
        R.setXYZ(i, E.x + (x - E.x) * k, 0.03, E.z + (wz - E.z) * k);
      });
      P.needsUpdate = true; R.needsUpdate = true;
      /* the lamp passing overhead (its band across the cabin): the nearest lamp within the cabin's length */
      let best = 9, bi = -1;
      street.lights.forEach(([s, x, y, z], i) => { const wz = z + street.segs[s].position.z; if (Math.abs(wz) < Math.abs(best) && wz > -3.2 && wz < 2.6) { best = wz; bi = i; } });
      taxi.sweepU.value = best;
      const sw = bi < 0 ? 0 : (street.lights[bi][1] < 0 ? 1 : 0.6) * (0.65 + 0.35 * Math.abs(Math.sin(bi * 12.9898)));
      for (const m of taxi.sweep) m.emissive.setRGB(0.1 * sw, 0.068 * sw, 0.028 * sw);
    }

    /* ---------------------------------------------------- THE PICKUP'S CABIN (O6, O7, the endings' drives)
       Pong's white double-cab from the passenger seat (Thailand drives on the left: Pong is on the right, +x, the car
       facing −z): the dash and its cluster, the wheel, the console and the radio, the mirror and the jasmine garland
       swinging from it, the pillars, the liner, the door panels, the seats; the windscreen beaded with the first fat
       drops. Carried by the pickup, hidden until a film sits in it; while it shows, the exterior's own glass is hidden
       (from inside, a solid slab of tinted glass is a wall). */
    function buildCabin(pk) {
      const R0 = new THREE.Group(); R0.visible = false; R0.userData.dyn = true; pk.add(R0); cab.root = R0;
      const mesh = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); R0.add(o); return o; };
      const bx = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
      const mDash = M({ color: 0x2a2a2c, roughness: 0.75 }), mTrim = M({ color: 0x3a3a3c, roughness: 0.8 }), mSeat = M({ color: 0x3a3632, roughness: 0.92 });
      const mLiner = M({ color: 0x8a8680, roughness: 0.95, side: THREE.DoubleSide }), mChrome = M({ color: 0xa8acb0, roughness: 0.25, metalness: 0.9 });
      const W = 0.86;
      bx(2 * W, 0.03, 1.9, mDash, 0, 0.56, -0.1);                                  // the floor
      const ln = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 1.75), mLiner); ln.rotation.x = Math.PI / 2; ln.position.set(0, 1.76, 0.08); R0.add(ln);
      /* the dash: its top under the windscreen's foot, its face, the cluster's hood on Pong's side, the vents, the radio */
      { const top = bx(2 * W, 0.05, 0.46, mDash, 0, 1.13, -1.16); top.rotation.x = 0.08;
        bx(2 * W, 0.4, 0.08, mDash, 0, 0.92, -0.93);
        bx(0.42, 0.1, 0.22, mTrim, 0.42, 1.2, -0.98);
        for (const [x, c2] of [[0.34, 0xe8f0ff], [0.5, 0xffd8a0]]) { const d2 = new THREE.Mesh(new THREE.CircleGeometry(0.05, 18), B({ color: c2, transparent: true, opacity: 0.55 })); d2.position.set(x, 1.15, -0.865); R0.add(d2); }
        for (const x of [-0.62, -0.18, 0.18, 0.66]) bx(0.12, 0.05, 0.02, M({ color: 0x0c0c0e, roughness: 0.8 }), x, 1.04, -0.885);
        const rd = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.06), B({ color: 0xff9a3a })); rd.position.set(0, 0.96, -0.883); R0.add(rd);
        bx(0.24, 0.32, 0.02, mTrim, 0, 0.94, -0.89); }
      /* the wheel and its column on Pong's side */
      { const wg = new THREE.Group(); wg.position.set(0.42, 1.22, -0.72); wg.rotation.x = -0.44; R0.add(wg);
        wg.add(new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.017, 8, 32), mTrim));
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 14), mTrim); hub.rotation.x = Math.PI / 2; wg.add(hub);
        for (const a of [0.0, 2.3, 3.98]) { const sp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.012), mTrim); sp.position.set(Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0); sp.rotation.z = a; wg.add(sp); }
        const col = bx(0.06, 0.06, 0.3, mTrim, 0.42, 1.12, -0.86); col.rotation.x = -0.44; }
      /* the console between the seats, the gear lever */
      bx(0.26, 0.32, 1.1, mTrim, 0, 0.72, -0.35);
      { const lv = bx(0.02, 0.18, 0.02, mChrome, 0, 0.97, -0.55); lv.rotation.x = 0.2; mesh(new THREE.SphereGeometry(0.032, 10, 8), mDash, 0, 1.06, -0.57); }
      /* the A-pillars along the windscreen's sides, the B-pillars, the door panels to the belt line */
      for (const sx of [-1, 1]) {
        const ap = bx(0.07, 0.86, 0.08, mDash, sx * (W - 0.05), 1.47, -1.08); ap.rotation.x = 0.77;
        bx(0.08, 0.62, 0.12, mDash, sx * (W - 0.03), 1.45, 0.86);
        bx(0.05, 0.58, 1.72, mTrim, sx * (W - 0.01), 0.86, -0.06);
        bx(0.08, 0.05, 0.6, mTrim, sx * (W - 0.06), 0.92, 0.02);                  // the arm rest
        bx(0.02, 0.025, 0.1, mChrome, sx * (W - 0.04), 1.02, -0.32);              // the handle
      }
      /* the cab's back wall, its small rear window over the tray */
      bx(2 * W, 0.64, 0.04, mTrim, 0, 0.88, 0.93);
      { const rw = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.5), M({ color: 0x0c1014, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false })); rw.position.set(0, 1.46, 0.945); R0.add(rw);
        for (const sx of [-1, 1]) bx((2 * W - 1.3) / 2, 0.56, 0.04, mTrim, sx * (W - (2 * W - 1.3) / 4), 1.46, 0.95); bx(2 * W, 0.08, 0.04, mTrim, 0, 1.73, 0.95); }
      /* the seats: his and Pong's, their backs and headrests — the cushion's top at 0.76, where a 1.70 m man's crown sits
         under the liner (1.76) with a hand to spare and his eye lands at the lens's 1.50 (CP9, by photograph: on a seat at
         0.99 Pong's head went up through the roof, and the turn to him found his chin under the liner; and, MEASURED in the
         cabin's frame, on a 0.80 cushion with his soles held on the floor his chair take lifted him 0.19 m off it, crown at
         1.91 — so his soles go under the floor, where nothing in the cabin can see them, and the crown is 1.68) */
      for (const sx of [-1, 1]) { bx(0.5, 0.14, 0.52, mSeat, sx * 0.42, 0.69, 0.02); const bk = bx(0.5, 0.66, 0.12, mSeat, sx * 0.42, 1.06, 0.34); bk.rotation.x = -0.16;
        bx(0.27, 0.18, 0.12, mSeat, sx * 0.42, 1.46, 0.4); }
      /* the mirror and the garland swinging from its stem */
      { bx(0.025, 0.08, 0.025, mDash, 0, 1.72, -0.8); bx(0.26, 0.07, 0.03, mDash, 0, 1.66, -0.79);
        cab.drawn = [...R0.children];               // (v24.18) the drawn cab: hidden once the model's own is there (cabSync)
        const gl = new THREE.Group(); gl.position.set(0.03, 1.63, -0.775); R0.add(gl); cab.garland = gl;
        const gm = M({ map: tex(makeGarland(THREE, cnv)), roughness: 0.7, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide });
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.24), gm); p2.position.y = -0.12; gl.add(p2);
        const p3 = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.24), gm); p3.position.y = -0.12; p3.rotation.y = Math.PI / 2; gl.add(p3); }
      /* the windscreen: its glass with the first drops on it (cab.drops), in the opening the exterior's slab filled */
      { const rg = rainGlassMat({ cx: 40, cy: 22, hi: 0xf0e2c8, slide: 0.06, rate: 0.05, k: 0, dark: 0.16 });
        const L = Math.hypot(0.6, 0.62), ws = new THREE.Mesh(new THREE.PlaneGeometry(2 * W - 0.14, L), rg);
        ws.position.set(0, (1.16 + 1.78) / 2, -(0.78 + 1.38) / 2); ws.rotation.x = Math.atan2(0.6, 0.62); ws.renderOrder = 3; R0.add(ws);
        cab.glass.push(rg); cab.ws = ws; }
    }

    /* ---------------------------------------------------- the road's own (O5–O7, ending C): a roadside spirit house at
       the crossroads where the farm track crosses the road, and the stall across from the lane where a woman turns round */
    function buildRoadside() {
      const C = worldC, ROADY = 0.8;
      const mesh = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; C.add(o); return o; };
      const bx = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
      /* the crossroads at x −48: the farm track up the bund onto the road, both sides */
      const mTrack = M({ map: tex(makeRedEarth(THREE, cnv)), roughness: 0.95, side: THREE.DoubleSide });
      for (const [z0, z1, y0, y1] of [[13.0, 17.6, -0.22, ROADY], [24.4, 29.0, ROADY, -0.22]]) {
        const g = new THREE.BufferGeometry(), x0 = -49.4, x1 = -46.6;
        g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([x0, y0, z0, x1, y0, z0, x1, y1, z1, x0, y1, z1]), 3));
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 2, 0, 2]), 2)); g.setIndex([0, 2, 1, 0, 3, 2]); g.computeVertexNormals();
        const o = new THREE.Mesh(g, mTrack); o.receiveShadow = true; C.add(o);
      }
      /* the spirit house at its corner: newer and gilded, on a white pillar on a pad, its soda bottles and garlands */
      { const X = -44.6, Z = 16.4, Y = ROADY - 0.22, mW = M({ color: 0xece6da, roughness: 0.6 }), mG = M({ color: 0xc89a3a, roughness: 0.35, metalness: 0.7 }),
              mR = M({ color: 0xa8201c, roughness: 0.5 }), mSoda = M({ color: 0xd8141c, roughness: 0.15, transparent: true, opacity: 0.85 });
        bx(1.1, 0.9, 1.1, M({ color: 0xa8a29a, roughness: 0.9 }), X, Y - 0.45, Z);
        bx(0.22, 1.33, 0.22, mW, X, Y + 0.665, Z);
        bx(0.9, 0.06, 0.9, mW, X, Y + 1.36, Z);
        bx(0.5, 0.42, 0.42, mG, X, Y + 1.6, Z - 0.12); bx(0.18, 0.28, 0.02, mR, X, Y + 1.56, Z + 0.1);
        for (const [dx, dz] of [[-0.24, 0.12], [0.24, 0.12], [-0.24, -0.34], [0.24, -0.34]]) bx(0.04, 0.42, 0.04, mG, X + dx, Y + 1.6, Z + dz);
        const roof = (y, w, d, h) => { const g = new THREE.ConeGeometry(Math.hypot(w, d) * 0.5, h, 4); g.rotateY(Math.PI / 4); const o = mesh(g, mR, X, y, Z - 0.12); o.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414); return o; };
        roof(Y + 1.94, 0.7, 0.62, 0.26); roof(Y + 2.12, 0.46, 0.4, 0.22);
        mesh(new THREE.ConeGeometry(0.03, 0.22, 6), mG, X, Y + 2.33, Z - 0.12);
        for (let k = 0; k < 6; k++) { const b2 = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), mSoda, X - 0.3 + k * 0.12, Y + 1.46, Z + 0.32); void b2; }
        const jas = M({ color: 0xf4f0e2, roughness: 0.7 });
        for (let k = 0; k < 3; k++) { const t2 = mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 14), jas, X - 0.15 + k * 0.15, Y + 1.45, Z + 0.22); t2.rotation.x = Math.PI / 2; }
        solids.push(hidBox(1.1, 2.4, 1.1, X, Y + 1.0, Z, C)); }
      /* the stall across the road: a lean-to of zinc on four posts, its table of fruit and bottled drinks, a bare bulb */
      { const X = 44.5, Z = 26.0, Y = ROADY, mPost = M({ color: 0x6a5a48, roughness: 0.85 }), mZ = M({ color: 0x8a7a68, roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide }),
              mTab = M({ color: 0x8a6a4a, roughness: 0.8 }), mBulb = B({ color: 0xffe2a0 });
        bx(3.4, 1.3, 2.4, mTrack, X, Y - 0.65, Z);                                    // its pad, built up to the road's level
        for (const [dx, dz] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) bx(0.08, dz < 0 ? 2.3 : 2.0, 0.08, mPost, X + dx, Y + (dz < 0 ? 1.15 : 1.0), Z + dz);
        const rf = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.2), mZ); rf.position.set(X, Y + 2.18, Z); rf.rotation.x = -Math.PI / 2 - 0.14; C.add(rf);
        bx(2.2, 0.05, 0.9, mTab, X, Y + 0.78, Z - 0.3); for (const dx of [-1.0, 1.0]) for (const dz of [-0.7, 0.1]) bx(0.05, 0.76, 0.05, mTab, X + dx, Y + 0.38, Z + dz);
        const cols = [0xe8a020, 0xd84a1a, 0x9ab830, 0xf2d040], r2 = rng(4871);
        for (let k = 0; k < 4; k++) { const bas = mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.1, 14, 1, true), M({ color: 0x9a7a4a, roughness: 0.9, side: THREE.DoubleSide }), X - 0.8 + k * 0.5, Y + 0.86, Z - 0.35); void bas;
          for (let j = 0; j < 7; j++) mesh(new THREE.SphereGeometry(0.06, 10, 8), M({ color: cols[k], roughness: 0.6 }), X - 0.8 + k * 0.5 + (r2() - 0.5) * 0.2, Y + 0.92 + r2() * 0.05, Z - 0.35 + (r2() - 0.5) * 0.2); }
        for (let k = 0; k < 8; k++) mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), M({ color: [0xe02a20, 0x2a8a3a, 0xf2a020][k % 3], roughness: 0.2, transparent: true, opacity: 0.85 }), X + 0.9 - (k % 4) * 0.08, Y + 0.91, Z - 0.05 - (k / 4 | 0) * 0.08);
        mesh(new THREE.SphereGeometry(0.05, 10, 8), mBulb, X, Y + 1.88, Z - 0.2);
        solids.push(hidBox(2.8, 2.2, 2.0, X, Y + 1.1, Z, C)); }
    }

    /* ---------------------------------------------------- the sets alive: the shutter, the LEDs, his phone; the taxi's
       city, wipers and streetlights; the cabin's garland and drops */
    /* his phone's lock screen: the time, and one message on it — who sent it and its first words (the sheet's) */
    function phoneDraw(who) {
      const P = shop.phone; if (!P || P.drawn === who) return; P.drawn = who;
      const x = P.x, Wd = DATA.words, ajahn = who === 'ajahn';
      const g = x.createLinearGradient(0, 0, 0, 557); g.addColorStop(0, ajahn ? '#3a3a44' : '#1c2a44'); g.addColorStop(1, ajahn ? '#121216' : '#0a0e18');
      x.fillStyle = g; x.fillRect(0, 0, 256, 557);
      x.fillStyle = 'rgba(255,255,255,0.92)'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.font = '300 64px "Helvetica Neue", Arial, sans-serif'; x.fillText(ajahn ? '9:12' : '9:48', 128, 120);
      /* the notification card */
      const cx = 14, cy = 176, cw = 228, ch = 112, r = 16;
      x.fillStyle = 'rgba(245,245,248,0.88)';
      x.beginPath(); x.moveTo(cx + r, cy); x.arcTo(cx + cw, cy, cx + cw, cy + ch, r); x.arcTo(cx + cw, cy + ch, cx, cy + ch, r);
      x.arcTo(cx, cy + ch, cx, cy, r); x.arcTo(cx, cy, cx + cw, cy, r); x.closePath(); x.fill();
      x.fillStyle = '#2fae5a'; x.beginPath(); x.arc(cx + 26, cy + 26, 13, 0, Math.PI * 2); x.fill();          // the chat app's mark
      x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx + 26, cy + 25, 7, 5.5, 0, 0, Math.PI * 2); x.fill();
      x.textAlign = 'left'; x.fillStyle = '#16161a';
      x.font = 'bold 19px "Helvetica Neue", Arial, sans-serif'; x.fillText(ajahn ? (Wd.phoneAjahn || 'Ajahn') : (Wd.phonePong || 'Pong'), cx + 48, cy + 32);
      x.fillStyle = '#6a6a72'; x.font = '15px "Helvetica Neue", Arial, sans-serif'; x.textAlign = 'right'; x.fillText(Wd.phoneNow || 'now', cx + cw - 12, cy + 31);
      x.textAlign = 'left'; x.fillStyle = '#26262c'; x.font = '18px "Helvetica Neue", Arial, sans-serif';
      if (ajahn) {
        /* his greeting, a lotus after it, and a wish for the shop under them (CP13: alone, a greeting landing a second
           after "...I stopped feeling like myself" read as the cause of it) */
        const msg = Wd.phoneAjahnMsg || 'Sawasdee krap';
        x.fillText(msg, cx + 16, cy + 64);
        if (Wd.phoneAjahnMsg2) x.fillText(Wd.phoneAjahnMsg2, cx + 16, cy + 88);
        /* a lotus after his words, drawn (an emoji is not on every phone's canvas) */
        const lx = cx + 24 + x.measureText(msg).width + 16, ly = cy + 58;
        for (let k = 0; k < 5; k++) { x.save(); x.translate(lx, ly + 6); x.rotate((k - 2) * 0.42); x.fillStyle = k % 2 ? '#e88aa8' : '#d8658a';
          x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(7, -9, 0, -18); x.quadraticCurveTo(-7, -9, 0, 0); x.fill(); x.restore(); }
        x.fillStyle = '#3a9a5a'; x.fillRect(lx - 9, ly + 7, 18, 2.5);
      } else {
        /* Pong's first message, wrapped to two lines */
        const words = String(Wd.chat1 || 'Brother!! Come Thailand. I bring you see one Ajahn.').split(/\s+/); let line = '', y = cy + 64, n = 0;
        for (const w of words) { const tl = line ? line + ' ' + w : w;
          if (x.measureText(tl).width > cw - 32 && line) { if (n === 1) { x.fillText(line + '…', cx + 16, y); line = ''; n++; break; } x.fillText(line, cx + 16, y); y += 24; n++; line = w; } else line = tl; }
        if (line && n < 2) x.fillText(line, cx + 16, y);
      }
      P.scr.map.needsUpdate = true;
    }
    const shopCtl = {
      shutter(u, secs = 0) { shop.uFrom = shop.u; shop.uTo = Math.max(0, Math.min(1, u)); shop.t0 = wallNow(); shop.t1 = shop.t0 + Math.max(0.001, secs); if (!secs) shop.u = shop.uTo; },
      lights(k, secs = 0) { shop.ledFrom = shop.ledK; shop.ledTo = k; shop.l0 = wallNow(); shop.l1 = shop.l0 + Math.max(0.001, secs); if (!secs) shop.ledK = k; },
      phone(on) { shop.phoneOn = on ? wallNow() : 0; }
    };
    /* (v24.16) which pickup is drawn: from outside, Chad's model; with the cabin shown (every such shot is from inside it,
       by the films' own cameras) the drawn body under it, its glass hidden (from inside, a slab of tinted glass is a
       wall). Until the model lands — or if it never does — the drawn pickup is the pickup, as it always was */
    /* (v24.21) Pong at the wheel whenever the pickup is driven or sat in — from outside as from inside */
    function driverSync() {
      const P = cast.pongCab, on = !!(yard.driving || cab.show); if (P && P.group) P.group.visible = on;
      /* one Pong: while he is at the wheel the yard's own is away (films.end puts him back), as cabCtl.show has done */
      if (on && cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; }
    }
    function cabSync() {
      const pk = yard.pickup, M = yard.pickupModel; if (!pk) return;
      const on = cab.show, gl = pk.userData.glass || [];
      /* (v24.18) the model is the pickup outside AND in: from inside its own tinted glass clears (the rain glass is the
         windscreen) and the drawn cab never shows; the drawn body and cab stand in only without the model */
      if (M) { M.visible = true; for (const o of pk.children) if (o !== M && o !== cab.root && !o.userData.rider) o.visible = false;
        for (const g of yard.pickupGlass || []) g.visible = !on; if (yard.roofPane) yard.roofPane.visible = on && !!(domeLive.mat && domeLive.mat.map);
        for (const o of cab.drawn || []) o.visible = false; }
      else { for (const g of gl) g.visible = !on; for (const o of cab.drawn || []) o.visible = true; }
    }
    const cabCtl = {
      show(on) { cab.show = !!on; if (cab.root) cab.root.visible = !!on; cabSync(); driverSync();
                 /* (v24.5: Pong is at the wheel — the yard's own Pong is away while the cab is shown, in every film as in the
                    opening (CP9); films.end puts him back) */
                 if (on && cast.pong && cast.pong.group && cast.pong.group.visible) { cast.pong.group.visible = false; FL.hidPong = true; } },
      drops(k) { cab.drops = k; for (const m of cab.glass) m.uniforms.uK.value = k; }
    };
    function shopFrame(now) {
      if (!worldS.visible) return;
      stockLod();                                                                       // (v24.22) near or far, place by place
      const k = Math.min(1, Math.max(0, (now - shop.t0) / Math.max(0.001, shop.t1 - shop.t0)));
      if (shop.t1 > 0 && k < 1) shop.u = shop.uFrom + (shop.uTo - shop.uFrom) * k * k * (3 - 2 * k); else if (shop.t1 > 0) shop.u = shop.uTo;
      if (shop.curtain) {
        const h = Math.max(0.02, shop.top * (1 - shop.u));
        shop.curtain.scale.y = h; shop.curTex.repeat.set(1, h / 0.6);
        shop.bar.position.set(0, shop.top - h, SHOP.z1); shop.bar.visible = shop.u < 0.995;
        const dep = 0.3 + 2.8 * shop.u; shop.spill.scale.y = dep; shop.spill.position.z = SHOP.z1 - dep / 2 + 0.2;
        /* (CP9, by photograph: at 0.34 additive on the pale terrazzo it blew out to a white oval in the middle of a phone's
           frame — warmer and two thirds as strong, it reads as morning light on a floor) */
        shop.spillMat.opacity = 0.2 * Math.min(1, shop.u * 2.5);
      }
      const kl = Math.min(1, Math.max(0, (now - shop.l0) / Math.max(0.001, shop.l1 - shop.l0)));
      if (shop.l1 > 0) shop.ledK = kl < 1 ? shop.ledFrom + (shop.ledTo - shop.ledFrom) * kl : shop.ledTo;
      for (const m of shop.leds) if (m) m.color.setRGB(0.12 + 0.88 * shop.ledK, 0.12 + 0.88 * shop.ledK, 0.13 + 0.87 * shop.ledK);
      if (ownHour) ownHour();      // (1 Jan 2027: the modelled shop's lamps follow these same numbers)
      /* (v24.22) his laptop: the sales page drawn only when what it shows changes (the caret blinks while he types), lit
         only while awake — the screen is always mapped and only its colour lights it (v15.1) */
      if (shop.lap) {
        const L = shop.lap, on = !!shop.lapOn, wk = shop.lapWed == null ? 1 : shop.lapWed, typing = on && wk > 0 && wk < 1;
        const sig = on ? [Math.round(wk * 40), Math.round((shop.lapBar == null ? 1 : shop.lapBar) * 20), typing ? Math.floor(now * 2.4) % 2 : 1].join(',') : 'off';
        if (sig !== L.sig) { L.sig = sig; if (on) { drawSalesApp(L.x, { wed: wk, bar: shop.lapBar, blink: !typing || Math.floor(now * 2.4) % 2 === 0, stock: shop.stockCount }); L.t.needsUpdate = true; }
          L.m.color.setRGB(on ? 0.56 : 0.02, on ? 0.56 : 0.024, on ? 0.56 : 0.03); }      /* (1 Jan 2027, R392: at its full white the page's words and figures burnt away) */
      }
      if (shop.phone) {
        const on = shop.phoneOn ? now - shop.phoneOn : -1, P = shop.phone;
        if (on >= 0) { phoneDraw(shop.phoneWho || 'pong'); P.scr.color.setRGB(1, 1, 1); const buzz = on < 1.6 ? Math.sin(on * 90) * 0.0012 * (1 - on / 1.6) : 0; P.g.position.x = P.base.x + buzz; }
        else { P.scr.color.setRGB(0.02, 0.024, 0.03); P.g.position.x = P.base.x; }
      }
    }
    function taxiFrame(now) {
      if (!worldT.visible) { taxi.last = 0; return; }
      taxi.last = now;
      for (const m of taxi.glass) m.uniforms.uTime.value = now % 1000;
      if (taxi.wipe) { const ph = (now % 1.7) / 1.7, a = ph < 0.5 ? Math.sin(ph * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5 : Math.sin((1 - ph) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
        taxi.wipers.forEach((w, i) => { w.rotation.z = 0.08 + a * (i ? 1.25 : 1.1); }); }
      /* (v24.33) the street outside, on the coda's clock, and a streetlight passing overhead as the warm band sliding front to
         back across the cabin (twice v24.23's first, shaped onto what faces up — sweepBand) when a lamp of that street is
         over the cabin, where it had come every 1.8 s of wall time from no lamp at all */
      streetFrame();
    }
    function cabFrame(now) {
      if (!cab.show) { cab.last = 0; return; }
      const dt = cab.last ? Math.min(0.1, now - cab.last) : 0; cab.last = now;
      for (const m of cab.glass) m.uniforms.uTime.value = now % 1000;
      if (cab.garland) { cab.swing += dt; cab.garland.rotation.z = Math.sin(cab.swing * 2.3) * 0.12 + Math.sin(cab.swing * 5.1) * 0.03; cab.garland.rotation.x = Math.sin(cab.swing * 1.7) * 0.06; }
    }

    buildCompound();
    buildVegetation();
    buildRoadside();
    yard.pickup.userData.dyn = true;                     // it drives in the films: never baked into the yard
    buildCabin(yard.pickup);
    if (yard.was) { mergeStatic(yard.was, new Set([...walls, ...solids])); mergeStatic(yard.wasR, new Set([...walls, ...solids])); }      // (v35.0: what the modelled yard stands for, each on its own, so that it can step aside whole)
    mergeStatic(yard.roomShell, new Set([...walls, ...solids]));   // (v24.26: the room's outside, baked on its own — buildCompound)
    mergeStatic(worldC, new Set([...walls, ...solids]));
    buildShop();
    buildTaxi();
    if (shop.was) mergeStatic(shop.was, new Set([...walls, ...solids]));
    mergeStatic(worldS, new Set([...walls, ...solids]));
    mergeStatic(worldT, new Set([...walls, ...solids]));

