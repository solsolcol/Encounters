    /* ------------------------------------ the film's three sets (v7.9) ---
       Chad, on v7.7: "I dont want to see the outside of the ferry and the
       sea, it should show first person pov within inside the ferry itself
       ... the player's POV is being seated inside the ferry at one of the
       seats, while looking at other recruits seating at other seats"; then
       "briefly show the scene of walking into Tekong, with the words
       'Welcome to Pulau Tekong'"; then "the Tekong bunk blocks, panning
       across the parade square ... recruits are all standing still ... with
       the encik model facing them". Three sets, each parked far outside the
       playable world in its own pocket (chapter 1's memory-pocket recipe —
       every material fog-free, because the chapter's fog eats anything that
       far out), each hidden except while the film shows it, and all three
       hidden again by reset() in case a film is cut before its own step. */
    const nfm = (o) => new THREE.MeshStandardMaterial(Object.assign({ fog: false }, o));
    const nbm = (o) => new THREE.MeshBasicMaterial(Object.assign({ fog: false }, o));
    const fmesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m;
    };
    const fbox = (parent, w, h, d, mat, x, y, z, ry = 0) => fmesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, 0, ry, 0);
    const hash = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
    /* a canvas painted onto a plane — the ferry's window light, the jetty's
       sign, the parade square's sky. `cnv` is the engine's CSP-safe one. */
    const paint = (S, fn, repeat) => {
      const [c, ctx] = cnv(S); fn(ctx, S);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
      return t;
    };
    const filmTex = [];                       // every canvas made here, for dispose()

    /* ------------------------------- THE SQUARE'S FURNITURE (v9.3) -------
       Chad: "There needs to be street light at the parade square, and 3 flag
       poles, one with singapore flag. Go google how its supposed to look
       like."

       WHERE, and why nothing here needs a blocker: the player's bounds are
       maxX 20, z -3.7..7.2, so both the poles (x 31.8) and the lamp rows
       (z +/-12) stand where he can never walk. That is deliberate — it is
       what keeps `walktest` and the fall-in route exactly as they were.

       The three poles stand in front of the far block, between the last bay
       divider (x 31) and the block's face (x 33) — which is where a camp
       actually puts them, and which is dead centre of what the rank looks at:
       from the line at x 14 facing +x they are 12.7 degrees off axis.

       THE FLAG is drawn, not downloaded (CSP-safe, no bytes): 2:3, the top
       half red (#EE2536, Pantone 032C) over white, with the white crescent
       and its ring of five stars in the hoist half of the red band. The two
       flanking poles carry plain unit colours — a navy and an olive field
       with a gold fly stripe. They are deliberately NOT anyone's real crest:
       a made-up insignia on a real parade square is worse than none, and if
       Chad wants the actual colours he can send them.

       Every flag WAVES by moving its own vertices, never its matrix, so
       v8.6's freezeStatic has nothing to say about it. */
    const sqLampMats = [], sqPools = [], sqFlags = [];
    {
      const flagTex = (fn) => { const t = paint(256, fn, null); filmTex.push(t); return t; };
      const sgFlag = paint(512, sgFlagPaint, null); sgFlag.anisotropy = 4; filmTex.push(sgFlag);
      /* Lighter than a real unit flag would be, on purpose: against an
         unlit block at dusk a navy field is a black rectangle. Measured by
         render — the first pass's #1d2f5c and #4a5a2e were both invisible. */
      const unitFlag = (field) => flagTex((ctx, S) => {
        const H = S * 2 / 3, y0 = (S - H) / 2;
        ctx.fillStyle = '#0b0b0b'; ctx.fillRect(0, 0, S, S);
        ctx.fillStyle = field; ctx.fillRect(0, y0, S, H);
        ctx.fillStyle = '#c8a23c'; ctx.fillRect(S - S * 0.055, y0, S * 0.055, H);
      });
      const matPoleF = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.5, metalness: 0.2 });
      const matFinial = new THREE.MeshStandardMaterial({ color: 0xc8a23c, roughness: 0.4, metalness: 0.7 });
      const matIsland = new THREE.MeshStandardMaterial({ color: 0xbdbcb2, roughness: 0.95 });
      /* v9.4, Chad, with a photograph of a real SAF flag stand: "attached flag
         pole. Follow similar." What his photo has that v9.3's did not:
           - the three poles stand CLOSE TOGETHER (a stand, not a row across
             the square) — 1.35 m apart against the old 3.6;
           - they rise from a STEPPED PLINTH, a broad kerb with a narrower
             platform on it, not a flat slab;
           - they are of similar height, the centre only a little taller;
           - the flags are LARGE against the pole and fly near the top.
         The stand keeps x 31.8, so the whole thing is still past the bays,
         in front of the block, and out of the player's reach. */
      const PLINTH = { x: 31.8, z: 0, step: 0.19, top: 0.34 };
      const kerb = new THREE.Mesh(new THREE.BoxGeometry(3.5, PLINTH.step, 6.2), matIsland);
      kerb.position.set(PLINTH.x, PLINTH.step / 2, PLINTH.z); kerb.receiveShadow = true; world.add(kerb);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.5, PLINTH.top - PLINTH.step, 5.0),
        new THREE.MeshStandardMaterial({ color: 0xc9c8bd, roughness: 0.9 }));
      deck.position.set(PLINTH.x, (PLINTH.step + PLINTH.top) / 2, PLINTH.z);
      deck.receiveShadow = true; world.add(deck);
      const POLES = [{ z:  1.35, h: 8.6, fw: 2.45, tex: null },
                     { z:  0.00, h: 9.4, fw: 2.70, tex: sgFlag },
                     { z: -1.35, h: 8.6, fw: 2.45, tex: null }];
      POLES.forEach((P, pi) => {
        const foot = PLINTH.top;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.082, P.h, 8), matPoleF);
        pole.position.set(PLINTH.x, foot + P.h / 2, P.z); pole.castShadow = !LOW; world.add(pole);
        const fin = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), matFinial);
        fin.position.set(PLINTH.x, foot + P.h + 0.09, P.z); world.add(fin);
        /* the flag: its hoist edge ON the pole, its width running out along
           -z, its face across the square. The geometry is shifted so local x
           runs 0..w from the hoist, which is what the wave is pinned to. */
        /* v10.2 (Chad): only the Singapore flag flies — the two flanking
           poles keep their finials and stand bare, the same in both squares */
        if (pi !== 1) return;
        const fh = P.fw * 2 / 3;
        const geo = new THREE.PlaneGeometry(P.fw, fh, 14, 4);
        geo.translate(P.fw / 2, 0, 0);
        const fm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
          map: P.tex, roughness: 0.85, side: THREE.DoubleSide,
          /* v9.4: a flag stand is FLOODLIT after dark, and this chapter's
             declared daylight is evening — rendered against the far block the
             cloth came out nearly black. The light is painted rather than
             cast: v8.4-v8.6 spent three releases getting the frame down, and
             the street lights beside these already pay their glow the same
             way (emissive heads, painted pools). 0.55 is measured against
             those heads' own 1.45 -- a lit flag, not a lamp. */
          emissive: new THREE.Color(0xffffff), emissiveMap: P.tex, emissiveIntensity: 0.55 }));
        fm.position.set(PLINTH.x, foot + P.h - 0.28 - fh / 2, P.z);
        fm.rotation.y = Math.PI / 2;
        world.add(fm);
        sqFlags.push({ mesh: fm, w: P.fw, base: geo.attributes.position.array.slice(), ph: pi * 1.7 });
        /* the uplight at each pole's foot: a small emissive disc and a wider
           painted pool on the deck, so the stand reads as lit from below */
        const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12),
          new THREE.MeshBasicMaterial({ color: 0xffe6bb }));
        lamp.rotation.x = -Math.PI / 2;
        lamp.position.set(PLINTH.x - 0.45, PLINTH.top + 0.011, P.z);
        world.add(lamp);
        const pool = new THREE.Mesh(new THREE.CircleGeometry(0.62, 18),
          new THREE.MeshBasicMaterial({ color: 0xffdca8, transparent: true, opacity: 0.16,
                                        blending: THREE.AdditiveBlending, depthWrite: false }));
        pool.rotation.x = -Math.PI / 2;
        pool.position.set(PLINTH.x - 0.45, PLINTH.top + 0.006, P.z);
        world.add(pool);
      });

      /* THE STREET LIGHTS: two rows of three down the square at z +/-12, arms
         reaching in over the tarmac. No real LIGHT is added — v8.4-v8.6 spent
         three releases getting this chapter's frame cost down and a light is
         the most expensive thing you can add to it. What makes them read is
         an EMISSIVE head and a painted pool on the ground, both driven off
         nightK, which is zero all through the fall-in and one after lights
         out. */
      const matLampPole = new THREE.MeshStandardMaterial({ color: 0x9aa0a2, roughness: 0.6, metalness: 0.35 });
      const poolTex = paint(128, (ctx, S) => {
        const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
        g.addColorStop(0, 'rgba(255,226,168,0.85)');
        g.addColorStop(0.45, 'rgba(255,214,140,0.30)');
        g.addColorStop(1, 'rgba(255,200,120,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
      });
      filmTex.push(poolTex);
      for (const lz of [-12, 12]) {
        const inward = lz > 0 ? -1 : 1;              // the arm reaches over the square
        for (const lx of [12, 20, 28]) {
          const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.13, 7.0, 8), matLampPole);
          pole.position.set(lx, 3.5, lz); pole.castShadow = !LOW; world.add(pole);
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.30, 8), matIsland);
          base.position.set(lx, 0.15, lz); world.add(base);
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 6), matLampPole);
          arm.position.set(lx, 6.92, lz + inward * 0.80);
          arm.rotation.x = Math.PI / 2 - inward * 0.18; world.add(arm);
          const headMat = new THREE.MeshStandardMaterial({ color: 0x8d9294, roughness: 0.5,
                            emissive: new THREE.Color(0xffd089), emissiveIntensity: 0 });
          const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.72), headMat);
          head.position.set(lx, 6.78, lz + inward * 1.58); head.rotation.x = inward * 0.10; world.add(head);
          sqLampMats.push(headMat);
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 7.0),
            new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0,
                                          depthWrite: false, blending: THREE.AdditiveBlending }));
          pool.rotation.x = -Math.PI / 2;
          pool.position.set(lx, -0.006, lz + inward * 1.6); world.add(pool);
          sqPools.push(pool);
        }
      }
    }
    /* The lamps are ON, and that is not laziness: this chapter's declared
       daylight is EVENING (v7.5 — the film crosses a day and hands play the
       dusk), so the square is dark from the first frame of play to the last.
       Street lights keyed to nightK would have been dark through the whole
       fall-in, which is the one beat they exist for; measured on the shipped
       build, nightK is 0 for every phase up to lights out. They lift a little
       further once the block goes dark. And the flags never stop moving. */
    function sqFurnitureTick(t, k) {
      for (const m of sqLampMats) m.emissiveIntensity = 1.45 + 0.85 * k;   // 1.9 blew the head to flat white
      for (const p of sqPools) p.material.opacity = 0.40 + 0.20 * k;
      for (const f of sqFlags) {
        const a = f.mesh.geometry.attributes.position, arr = a.array, b = f.base;
        for (let i = 0; i < arr.length; i += 3) {
          const x = b[i], grip = x / f.w;                  // pinned at the hoist, loose at the fly
          arr[i + 2] = b[i + 2] + Math.sin(x * 3.4 - t * 2.6 + f.ph) * 0.16 * grip * grip;
          arr[i + 1] = b[i + 1] - 0.05 * grip * grip;      // and it sags a little as it runs out
        }
        a.needsUpdate = true;
      }
    }

    /* ----------------------------------------------- ONE · the ferry cabin */
    /* v8.9: the pocket moved from (−70, −60) to (−70, −420), and the reason
       is the whole reason a pocket exists. v7.9 put it 92 m from the camp,
       which was fine while the sea was two vertical SHEETS 16 m off each
       side — they walled the camp out. Open the windows onto real water and
       the camp is simply there, on the horizon, in the middle of the Johor
       Strait: the first render of this build had the bunk block and its
       trees sitting on the sea. **The camera's far plane is 160 m**
       (`PerspectiveCamera(72, …, 0.08, 160)`), so a set parked past that
       from everything else cannot have anything of the world behind it —
       distance does the hiding, with no flags and nothing to remember to
       switch off. Camp 426 m away, jetty 461, parade 443; every piece of
       the ferry's own set is inside 155 m of the seat, and fog and the far
       plane are both measured from the CAMERA, so nothing else changes. */
    const FERRY = new THREE.Vector3(-70, 0, -420);
    const ferryRoot = new THREE.Group();
    ferryRoot.position.copy(FERRY);
    ferryRoot.visible = false;
    world.add(ferryRoot);
    const CAB = { hw: 1.82, h: 2.16, z0: -5.0, z1: 12.0 };
    const SEAT_X = [-1.32, -0.74, 0.74, 1.32];        // two, the aisle, two
    const SEAT_Z = [-3.4, -2.55, -1.7, -0.85, 0, 0.85, 1.7, 2.55, 3.4, 4.25, 5.1, 5.95, 6.8, 7.65];
    const PLAYER_SEAT = { x: 1.32, z: -0.85 };        // his window seat, on the +x side
    const CABL = CAB.z1 - CAB.z0, CABM = (CAB.z0 + CAB.z1) / 2;
    const FWIN = { sill: 0.86, head: 1.92, mid: 1.39 };      // v8.9: the ferry's window band, opened up (§3 below)
    /* ----------------------------------------------------- THE SEA (v8.9)
       Chad, on v7.9: "the ferry scene is too barebones and empty, sea does
       not look like sea." He was right, and the reason is structural rather
       than a matter of taste: v7.9's sea was a VERTICAL SHEET — one painted
       gradient with 220 white dashes on it, hung 16 m off each side of the
       cabin. A gradient standing up in front of a window has no perspective
       in it at all. Water recedes; a wall does not, so no amount of paint on
       that sheet could have made it read as water. Photographed on the phone
       crop at 13 s and 19 s it came out as a flat blue-green band with a few
       blurred dashes — the frames are in docs/V8.9-THE-SEA.md.

       So the sheet is gone and the sea is REAL GEOMETRY: a horizontal disc
       at the waterline under a sky dome. A horizontal plane gets its
       perspective for free — the same tile is metres across close to the
       hull and compresses to nothing at the horizon, which is exactly what
       makes water look like water — and it can then be SCROLLED, so the sea
       streams past a moving ferry instead of hanging there.

       Five layers, near to far:
         1. the hull side and its gunwale, so the water starts at a boat;
         2. the WAKE — a foam strip alongside, scrolling fastest (it is the
            nearest thing, so it carries most of the sense of speed);
         3. the WATER disc, a seamless crest tile repeated 80 times and
            scrolled slowly, with a second, larger, slower copy laid over it:
            two layers at different rates kill the tiling that one layer at
            this grazing angle always shows;
         4. the HAZE cylinder, which greys the far water into the sky — and
            also hides the disc's own rim, the trap the v7.7 ferry paid for
            once already (a sky bubble's back wall is a DEPTH surface, so
            everything must stand INSIDE its radius) — and every radius here
            is set by the CAMERA'S FAR PLANE of 160 m, not by taste: dome
            155, water 148, haze 136, shore 132, the furthest ship 128. The
            first pass used 420/400/388 and was simply CLIPPED, which put a
            hard edge across the sea at 160 m with the camp showing past it;
         5. the sky dome, the shore's tree line, and four ships out on it.
       Anisotropy is 8 on both water layers: a crown of leaves and a sheet of
       water are the same problem, all grazing angles (v6.16). */
    const SEA_Y = -2.45;                      // the waterline, under a saloon deck at 0
    const seaTex = paint(512, (ctx, S) => {
      ctx.fillStyle = '#2b5262'; ctx.fillRect(0, 0, S, S);
      /* every crest is drawn NINE times, at every wrap of the tile, so the
         texture is seamless by construction rather than by luck */
      const wrap = (fn) => { for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) fn(ox * S, oy * S); };
      const crest = (i, k, wide, hi, alpha, col) => {
        const x = hash(i, k) * S, y = hash(i, k + 1) * S;
        const w = S * wide * (0.6 + hash(i, k + 2) * 0.8), h = w * hi;
        const a = (hash(i, k + 3) - 0.5) * 0.55;
        wrap((ox, oy) => {
          ctx.save(); ctx.translate(x + ox, y + oy); ctx.rotate(a);
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, w);
          g.addColorStop(0, `rgba(${col},${alpha})`); g.addColorStop(0.55, `rgba(${col},${alpha * 0.45})`);
          g.addColorStop(1, `rgba(${col},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, w, h, 0, 0, 7); ctx.fill(); ctx.restore();
        });
      };
      for (let i = 0; i < 70; i++) crest(i, 41, 0.20, 0.16, 0.22, '30,68,80');      // the troughs, darker
      for (let i = 0; i < 90; i++) crest(i, 51, 0.13, 0.13, 0.26, '130,163,171');   // the swell
      for (let i = 0; i < 120; i++) crest(i, 61, 0.055, 0.20, 0.26, '176,197,201'); // the chop on top of it
      for (let i = 0; i < 150; i++) {                                               // and the glint on a crest's edge
        const x = hash(i, 71) * S, y = hash(i, 72) * S;
        const w = S * (0.010 + hash(i, 73) * 0.030), h = Math.max(1.2, w * 0.16);
        wrap((ox, oy) => {
          ctx.fillStyle = `rgba(232,241,243,${0.08 + hash(i, 74) * 0.22})`;
          ctx.beginPath(); ctx.ellipse(x + ox, y + oy, w, h, (hash(i, 75) - 0.5) * 0.4, 0, 7); ctx.fill();
        });
      }
    }, [34, 34]);                        // 8.7 m of sea per tile; 80 was 3.7 and the near water read as carpet
    seaTex.anisotropy = 8;
    filmTex.push(seaTex);
    const seaTex2 = seaTex.clone();           // the same paint, laid over itself at a different scale and rate
    seaTex2.repeat.set(9, 9); seaTex2.anisotropy = 8; seaTex2.needsUpdate = true;   // 33 m — the long swell under the chop
    filmTex.push(seaTex2);
    const seaDisc = fmesh(ferryRoot, new THREE.CircleGeometry(148, 72),
      nbm({ map: seaTex, color: 0xa9bcbd }), 0, SEA_Y, 0, -Math.PI / 2);
    const seaDisc2 = fmesh(ferryRoot, new THREE.CircleGeometry(148, 72),
      nbm({ map: seaTex2, color: 0xc3cfcd, transparent: true, opacity: 0.38, depthWrite: false }), 0, SEA_Y + 0.02, 0, -Math.PI / 2);
    /* the wake: streaks that wrap, on a strip that starts where the hull
       ends. It scrolls four times faster than the sea, because it is four
       times closer — that difference IS the parallax the eye reads as way
       being made through water. */
    const foamTex = paint(256, (ctx, S) => {
      ctx.clearRect(0, 0, S, S);
      for (let i = 0; i < 170; i++) {
        const x = hash(i, 81) * S, y = hash(i, 82) * S;
        const w = S * (0.03 + hash(i, 83) * 0.20), h = 1 + hash(i, 84) * 4;
        for (let oy = -1; oy <= 1; oy++) {
          const g = ctx.createLinearGradient(x, 0, x + w, 0);
          g.addColorStop(0, 'rgba(255,255,255,0)');
          g.addColorStop(0.4, `rgba(255,255,255,${0.20 + hash(i, 85) * 0.55})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g; ctx.fillRect(x, y + oy * S, w, h);
        }
      }
      for (let i = 0; i < 900; i++) {                                  // the bubble field in the churn
        const x = hash(i, 91) * S, y = hash(i, 92) * S;
        ctx.fillStyle = `rgba(255,255,255,${0.05 + hash(i, 93) * 0.35})`;
        ctx.beginPath(); ctx.arc(x, y, 0.6 + hash(i, 94) * 1.9, 0, 7); ctx.fill();
      }
    }, [2, 14]);
    foamTex.anisotropy = 8;
    filmTex.push(foamTex);
    const wakes = [];
    for (const sgn of [-1, 1]) {
      /* densest against the hull and gone by 4 m out: the strip is drawn
         with its own falloff in the material's opacity rather than in the
         tile, so one painted tile serves both sides */
      wakes.push(fmesh(ferryRoot, new THREE.PlaneGeometry(4.2, 150),
        nbm({ map: foamTex, transparent: true, opacity: 0.62, depthWrite: false }),
        sgn * 4.2, SEA_Y + 0.05, 3.0, -Math.PI / 2));
    }
    /* the hull below the window band, and the gunwale that caps it — without
       them the water runs straight up to the cabin wall and the boat has no
       outside at all */
    /* THE GUNWALE MUST SIT UNDER THE SILL, and this is arithmetic rather
       than styling. The eye is 3.76 m over the water, so the sea it can see
       runs from the horizon down to whatever the boat's own side hides. The
       first pass capped the hull at y 1.12 — 0.19 m under the seated eye —
       and every ray steeper than **9.6 deg** then landed on the gunwale's
       deck instead of on water: a ten-degree strip of sea in a 72 deg lens,
       which is the flat blue band the frame came back with. Capped at 0.80,
       just under the new sill at 0.86, the same arithmetic gives **30.4 deg**
       of open water. Three times the sea, for one number. */
    const matHull = nbm({ color: 0xdfe4e8 });
    const matHullLow = nbm({ color: 0x2c4f74 });
    const HULL_TOP = 0.80;
    for (const sgn of [-1, 1]) {
      fbox(ferryRoot, 0.24, HULL_TOP + 1.10, CABL + 3.0, matHull, sgn * (CAB.hw + 0.16), (HULL_TOP - 1.10) / 2, CABM);
      fbox(ferryRoot, 0.30, 2.20, CABL + 3.0, matHullLow, sgn * (CAB.hw + 0.19), -1.45, CABM);
      fbox(ferryRoot, 0.30, 0.09, CABL + 3.2, matHull, sgn * (CAB.hw + 0.17), HULL_TOP - 0.045, CABM);   // the gunwale cap
      fbox(ferryRoot, 0.06, 0.05, CABL + 3.2, nbm({ color: 0x2c4f74 }), sgn * (CAB.hw + 0.31), HULL_TOP - 0.16, CABM);  // its rubbing strake
    }
    /* the sky: a painted morning, dome-wrapped, its horizon on the texture's
       equator and the dome centred at the SEATED EYE — which is where the
       horizon of a real sea always is, whatever the boat is doing */
    const skyTex = paint(1024, (ctx, S) => {
      /* PAINT A FILM SET AT HALF THE BRIGHTNESS YOU WANT ON SCREEN. The
         renderer is ACESFilmic at exposure 1.42, which scales linear
         radiance by 1.42/0.6 = 2.37 BEFORE the curve, and the curve then
         rolls everything bright toward white. Measured through the real
         transform: a sky painted #87b2d6 — a perfectly ordinary blue —
         arrives on screen as #d5eaf2, which is what the first pass of this
         build rendered and why the window looked out on a white void. The
         stops below are the INVERSE: #314c78 lands as a proper #4e8bc8.
         Nothing else in the set needed it, because everything else is dark
         (water, hull, tree line) and the curve is nearly linear down there. */
      const g = ctx.createLinearGradient(0, 0, 0, S * 0.5);
      g.addColorStop(0, '#314c78'); g.addColorStop(0.42, '#466891'); g.addColorStop(0.78, '#6e8a9c');
      g.addColorStop(1, '#8ca5a9');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S * 0.5);
      ctx.fillStyle = '#7d9298'; ctx.fillRect(0, S * 0.5, S, S * 0.5);      // below the horizon, never seen
      /* clusters of soft puffs a third the size of one blob — v6.8's law,
         because a single big ellipse is 30 deg of sky and reads as a smear */
      for (let i = 0; i < 13; i++) {
        /* the band is 0.14–0.42 down the canvas, which on the dome is 65 deg
           of elevation down to 14 — the part of the sky a seated passenger
           can see out of a window. v8.9's first pass put them at 25–72 and
           the shot looked out at an empty white sky. */
        const cx = hash(i, 21) * S, cy = S * (0.14 + hash(i, 22) * 0.28), sc = 0.5 + hash(i, 23) * 1.1;
        for (let j = 0; j < 8; j++) {
          const dx = (hash(i * 13 + j, 24) - 0.5) * 150 * sc, dy = (hash(i * 13 + j, 25) - 0.5) * 34 * sc;
          const r = (8 + hash(i * 13 + j, 26) * 18) * sc;
          for (const ox of [-S, 0, S]) {
            const gg = ctx.createRadialGradient(cx + dx + ox, cy + dy, 0, cx + dx + ox, cy + dy, r);
            gg.addColorStop(0, `rgba(174,190,196,${0.16 + hash(i * 13 + j, 27) * 0.28})`);
            gg.addColorStop(1, 'rgba(174,190,196,0)');
            ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx + dx + ox, cy + dy, r, 0, 7); ctx.fill();
          }
        }
      }
      const hz = ctx.createLinearGradient(0, S * 0.40, 0, S * 0.5);        // the haze the horizon sits in
      hz.addColorStop(0, 'rgba(150,168,170,0)'); hz.addColorStop(1, 'rgba(150,168,170,0.92)');
      ctx.fillStyle = hz; ctx.fillRect(0, S * 0.40, S, S * 0.10);
    });
    filmTex.push(skyTex);
    fmesh(ferryRoot, new THREE.SphereGeometry(155, 40, 24), nbm({ map: skyTex, side: THREE.BackSide }), 0, 1.30, 0);
    /* Tekong ahead: a tree line on the water, drawn rather than modelled —
       at 388 m one tree is under a pixel, and what reads is the SILHOUETTE */
    /* the cylinder is 24 m tall with its base 12 m under its centre, so its
       waterline is SEA_Y and one unit of v is 24 m at 132 m out. The shore
       is painted against that: the strand at v 0.10 (2.4 m over the water)
       and the canopy to v 0.36 (8.6 m), which at this range is 3.7 deg of
       tree above 1.0 of beach — an island seen from a boat's saloon deck. */
    const shoreTex = paint(1024, (ctx, S) => {
      ctx.clearRect(0, 0, S, S);
      const base = S * 0.90;                        // v 0.10, the waterline of the island
      for (let i = 0; i < 620; i++) {               // the canopy, clumped, never a single silhouette
        const x = hash(i, 31) * S, h = S * (0.09 + hash(i, 32) * 0.17), w = S * (0.007 + hash(i, 33) * 0.016);
        ctx.fillStyle = `rgba(${34 + hash(i, 34) * 22},${52 + hash(i, 35) * 26},${40 + hash(i, 36) * 18},0.92)`;
        ctx.beginPath(); ctx.ellipse(x, base - h * 0.5, w, h * 0.60, 0, 0, 7); ctx.fill();
      }
      ctx.fillStyle = 'rgba(38,50,44,0.95)'; ctx.fillRect(0, base - S * 0.012, S, S * 0.020);  // the tree line's own mass
      ctx.fillStyle = 'rgba(208,212,196,0.80)'; ctx.fillRect(0, base + S * 0.008, S, S * 0.007);  // and its beach
      const hz = ctx.createLinearGradient(0, S * 0.58, 0, base + S * 0.016);
      hz.addColorStop(0, 'rgba(150,166,166,0.12)'); hz.addColorStop(1, 'rgba(150,166,166,0.46)');
      ctx.fillStyle = hz; ctx.fillRect(0, S * 0.58, S, base + S * 0.016 - S * 0.58);   // distance, painted on
    }, [6, 1]);
    filmTex.push(shoreTex);
    fmesh(ferryRoot, new THREE.CylinderGeometry(132, 132, 24, 64, 1, true),
      nbm({ map: shoreTex, side: THREE.BackSide, transparent: true, depthWrite: false }), 0, SEA_Y + 12, 0);
    /* and the haze that takes the far water into it, which is also what
         hides the disc's own rim */
    const hazeTex = paint(64, (ctx, S) => {
      const g = ctx.createLinearGradient(0, S, 0, 0);
      g.addColorStop(0, 'rgba(147,165,165,1)'); g.addColorStop(0.30, 'rgba(147,165,165,0.62)');
      g.addColorStop(1, 'rgba(147,165,165,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    });
    filmTex.push(hazeTex);
    fmesh(ferryRoot, new THREE.CylinderGeometry(136, 136, 30, 48, 1, true),
      nbm({ map: hazeTex, side: THREE.BackSide, transparent: true, depthWrite: false }), 0, SEA_Y + 13, 0);
    /* four ships on it. A tanker at three hundred metres is a dark bar with
       a block on one end — anything more is detail nobody can resolve. */
    const matShip = nbm({ color: 0x38434c }), matShipTop = nbm({ color: 0xb8bfc4});
    for (const sh of [[116, 0.55, 0.42], [92, 1.25, 0.26], [128, -0.35, 0.50], [104, 2.30, 0.34]]) {
      const [d, ang, sc] = sh;
      const g = new THREE.Group();
      g.position.set(Math.sin(ang) * d, SEA_Y + 1.2 * sc, Math.cos(ang) * d);
      g.rotation.y = ang + 1.3;
      ferryRoot.add(g);
      fbox(g, 74 * sc, 7 * sc, 12 * sc, matShip, 0, 0, 0);
      fbox(g, 13 * sc, 11 * sc, 11 * sc, matShipTop, -26 * sc, 8 * sc, 0);
      fbox(g, 2.0 * sc, 9 * sc, 2.0 * sc, matShipTop, -26 * sc, 17 * sc, 0);
    }
    /* the cabin: a dark blue carpet, cream walls with a window band, a white
       ribbed ceiling with the long light box down the middle, chrome poles */
    /* v8.9: the cabin was FLAT — every surface one untextured colour, which
       on the phone crop read as a white corridor with blue boxes in it
       (Chad: "too barebones and empty"). Two painted tiles fix most of it:
       a speckled carpet and a woven seat cloth, both greyscale so one tile
       serves every colour the cabin uses through the material's own tint. */
    const carpetTex = paint(256, (ctx, S) => {
      ctx.fillStyle = '#d8d8dc'; ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 5200; i++) {
        const v = 170 + hash(i, 101) * 85;
        ctx.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + hash(i, 102) * 0.5})`;
        ctx.fillRect(hash(i, 103) * S, hash(i, 104) * S, 1 + hash(i, 105) * 2, 1 + hash(i, 106) * 2);
      }
    }, [10, 34]);
    filmTex.push(carpetTex);
    const clothTex = paint(128, (ctx, S) => {
      /* NEAR-WHITE on purpose: a map multiplies the material's colour, so a
         mid-grey weave took the seats' blue down to a third of itself and the
         first render came back with black seats. The weave is in the alpha of
         the strokes, not in the base. */
      ctx.fillStyle = '#ececec'; ctx.fillRect(0, 0, S, S);
      for (let y = 0; y < S; y += 3) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(0, y, S, 1); }
      for (let x = 0; x < S; x += 3) { ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(x, 0, 1, S); }
      for (let i = 0; i < 1800; i++) {
        const v = 190 + hash(i, 111) * 60;
        ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
        ctx.fillRect(hash(i, 112) * S, hash(i, 113) * S, 1, 1);
      }
    }, [3, 3]);
    filmTex.push(clothTex);
    const matCarpet = nfm({ map: carpetTex, color: 0x2f3b60, roughness: 1 });
    const matPanel = nfm({ color: 0xc9d1d6, roughness: 0.75 });   // v8.9: see the tone-mapping note under skyTex
    const matRib = nfm({ color: 0xd6dcde, roughness: 0.6 });
    const matChrome = nfm({ color: 0xc8ced4, roughness: 0.25, metalness: 0.85 });
    const matPane = nbm({ color: 0xffffff, transparent: true, opacity: 0.10 });
    const matLight = nbm({ color: 0xfff4dc });
    fmesh(ferryRoot, new THREE.PlaneGeometry(CAB.hw * 2, CABL), matCarpet, 0, 0.01, CABM, -Math.PI / 2);
    fmesh(ferryRoot, new THREE.PlaneGeometry(CAB.hw * 2, CABL), matRib, 0, CAB.h, CABM, Math.PI / 2);
    for (let z = CAB.z0 + 0.5; z < CAB.z1; z += 0.6)                     // the ceiling's ribs
      fbox(ferryRoot, CAB.hw * 2, 0.03, 0.06, matPanel, 0, CAB.h - 0.02, z);
    fbox(ferryRoot, 0.92, 0.16, CABL - 1.6, matLight, 0, CAB.h - 0.10, CABM);
    for (const sgn of [-1, 1]) {
      /* the aperture: sill 0.86, head 1.92, 1.06 m of glass. v7.9 had 0.64
         between 1.06 and 1.70 — a letterbox, and the reason its window shot
         showed a strip. From the seated eye 0.64 m away this subtends 83 deg
         against a 72 deg lens, so the contemplative shot is ALL window. */
      fbox(ferryRoot, 0.10, FWIN.sill, CABL, matPanel, sgn * CAB.hw, FWIN.sill / 2, CABM);          // under the windows
      fbox(ferryRoot, 0.10, CAB.h - FWIN.head, CABL, matPanel, sgn * CAB.hw, (CAB.h + FWIN.head) / 2, CABM);   // over them
      fmesh(ferryRoot, new THREE.PlaneGeometry(CABL, FWIN.head - FWIN.sill), matPane, sgn * (CAB.hw - 0.05), FWIN.mid, CABM, 0, sgn > 0 ? -Math.PI / 2 : Math.PI / 2);
      fbox(ferryRoot, 0.16, 0.05, CABL, matPanel, sgn * (CAB.hw - 0.04), FWIN.sill + 0.02, CABM);  // the sill's own ledge
      for (let z = CAB.z0 + 1.7; z < CAB.z1; z += 1.7)                                // the mullions between the panes
        fbox(ferryRoot, 0.12, FWIN.head - FWIN.sill + 0.02, 0.09, matPanel, sgn * (CAB.hw - 0.01), FWIN.mid, z);
      for (let z = CAB.z0 + 2.0; z < CAB.z1; z += 3.0)                                // the poles at the aisle
        fmesh(ferryRoot, new THREE.CylinderGeometry(0.035, 0.035, CAB.h, 10), matChrome, sgn * 0.42, CAB.h / 2, z);
    }
    fbox(ferryRoot, CAB.hw * 2, CAB.h, 0.12, matPanel, 0, CAB.h / 2, CAB.z1);         // the forward bulkhead
    fbox(ferryRoot, CAB.hw * 2, CAB.h, 0.12, matPanel, 0, CAB.h / 2, CAB.z0);         // and the one behind him
    /* the seats: a pan, a raked back, a headrest and a chrome frame, blue and
       teal alternating down the rows as the photograph has them */
    /* measured against the photograph and the lens: the seated eye is at
       1.30 and a seat back tops out at 1.14, so the rows READ as rows —
       backs, heads over them, the window band clear above. A back that
       reaches 1.21 (v7.9's first pass) filled the whole frame with blue. */
    const seatGeo = { pan: new THREE.BoxGeometry(0.50, 0.09, 0.46), back: new THREE.BoxGeometry(0.50, 0.56, 0.11),
                      head: new THREE.BoxGeometry(0.46, 0.16, 0.13), leg: new THREE.CylinderGeometry(0.022, 0.022, 0.42, 8) };
    const matSeatA = nfm({ map: clothTex, color: 0x4a70b4, roughness: 0.9 }),
          matSeatB = nfm({ map: clothTex, color: 0x389099, roughness: 0.9 });
    const matHead = nfm({ map: clothTex, color: 0xd8dde2, roughness: 0.92 });     // the antimacassar every ferry seat has
    const ferrySeats = [], SA = [], SB = [], S9 = [];
    SEAT_Z.forEach((z, r) => SEAT_X.forEach((x, i) => {
      const m = ((r + i) % 3 === 0) ? matSeatB : matSeatA;
      const g = new THREE.Group(); g.position.set(x, 0, z); ferryRoot.add(g);
      fmesh(g, seatGeo.pan, m, 0, 0.43, 0);
      fmesh(g, seatGeo.back, m, 0, 0.73, -0.20, -0.12);
      fmesh(g, seatGeo.head, m, 0, 1.06, -0.24, -0.12);
      /* the antimacassar is a THIN band on the crown, not the whole headrest:
         made pale all over, the seat in front of the lens filled the 9 s shot
         with a grey slab, because at a 1.31 m eye a headrest at 1.06 is what
         the camera is looking at. */
      fmesh(g, new THREE.BoxGeometry(0.47, 0.05, 0.14), matHead, 0, 1.135, -0.245, -0.12);
      for (const dx of [-0.19, 0.19]) fmesh(g, seatGeo.leg, matChrome, dx, 0.21, 0.05);
      ferrySeats.push(g); (m === matSeatA ? SA : SB).push([x, 0.58, z - 0.03]); S9.push(...g.children);
    }));
    /* (v35.0, seam 128: they were blocks) the same seats, padded, fluted, with their shells and covers */
    if (ctx.props) for (const [L, m] of [[SA, matSeatA], [SB, matSeatB]]) ctx.props.put(ferryRoot, [0.5, 1.16, 0.6], L, 'seat', { with: S9, fog: false, paint: { cloth: m, cover: matHead, shell: m, tube: nfm({ color: 0x4b5459, roughness: 0.4, metalness: 0.2 }) } });
    /* ------------------------------------- and the things IN a ferry cabin
       The shot is twenty seconds long and the eye has nothing to do in it
       but read the room, so the room has to have something to read. Nothing
       here is a model: it is all boxes, tubes and one painted notice, and
       all of it stands still, so it costs one pass of geometry that v8.4's
       culling drops the moment the lens turns away. */
    {
      /* NOT `matChrome`: a metal with no environment map has nothing to
         reflect and renders near black, which is what the first pass's grab
         rails did. A light dielectric reads as brushed steel here. */
      const matGrab = nfm({ color: 0xb9c0c6, roughness: 0.35, metalness: 0.12 });
      const matShelf = nfm({ color: 0xc8d0d4, roughness: 0.7 });
      const matRing = nbm({ color: 0xe8631f }), matRingW = nbm({ color: 0xf2f2ef });
      const matBag = nfm({ map: clothTex, color: 0x3d4a3a, roughness: 1 });
      const matRed = nfm({ color: 0xb32d22, roughness: 0.6 });
      const matDark = nfm({ color: 0x2e3742, roughness: 0.8 });
      /* a grab rail across the top of every row — what a standing passenger
         holds, and what makes a row of seats read as a row rather than a
         stack of boxes */
      const railGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.18, 8);
      for (const z of SEAT_Z) for (const sgn of [-1, 1])
        fmesh(ferryRoot, railGeo, matGrab, sgn * 1.03, 1.17, z - 0.245, 0, 0, Math.PI / 2);
      /* the parcel shelf over the windows, both sides, with its lip */
      for (const sgn of [-1, 1]) {
        fbox(ferryRoot, 0.40, 0.04, CABL - 0.4, matShelf, sgn * (CAB.hw - 0.22), 1.99, CABM);
        fmesh(ferryRoot, new THREE.CylinderGeometry(0.014, 0.014, CABL - 0.4, 8), matGrab,
              sgn * (CAB.hw - 0.42), 2.06, CABM, Math.PI / 2, 0, 0);
        for (const zz of [-3.0, 0.6, 4.2, 7.4])                       // the bags people put up there
          fbox(ferryRoot, 0.30, 0.20, 0.46, matBag, sgn * (CAB.hw - 0.24), 2.11, zz);
        fbox(ferryRoot, 0.08, 0.16, CABL, nfm({ color: 0x59626b, roughness: 0.8 }), sgn * (CAB.hw - 0.03), 0.08, CABM);  // skirting
      }
      /* the forward bulkhead: two life rings, a notice, a muster sign */
      const ringGeo = new THREE.TorusGeometry(0.29, 0.075, 8, 22);
      for (const dx of [-1.16, 1.16]) {
        fmesh(ferryRoot, ringGeo, matRing, dx, 1.42, CAB.z1 - 0.12);
        for (let k = 0; k < 4; k++)                                   // its white quarters
          fmesh(ferryRoot, new THREE.TorusGeometry(0.29, 0.078, 8, 4, 0.52), matRingW, dx, 1.42, CAB.z1 - 0.12, 0, 0, k * Math.PI / 2 + 0.26);
      }
      const noticeTex = paint(512, (ctx, S) => {
        ctx.fillStyle = '#f2f3ee'; ctx.fillRect(0, 0, S, S);
        ctx.strokeStyle = '#22303c'; ctx.lineWidth = 7; ctx.strokeRect(10, 10, S - 20, S - 20);
        ctx.fillStyle = '#22303c'; ctx.textAlign = 'center';
        ctx.font = 'bold 62px sans-serif'; ctx.fillText('PASSENGERS', S / 2, 118);
        ctx.font = 'bold 150px sans-serif'; ctx.fillText('56', S / 2, 268);
        ctx.font = 'bold 44px sans-serif'; ctx.fillText('NO SMOKING', S / 2, 350);
        ctx.fillStyle = '#8d1f17';
        ctx.beginPath(); ctx.arc(S / 2, 420, 44, 0, 7); ctx.fill();
        ctx.fillStyle = '#f2f3ee'; ctx.fillRect(S / 2 - 30, 412, 60, 16);
      });
      filmTex.push(noticeTex);
      fmesh(ferryRoot, new THREE.PlaneGeometry(0.52, 0.52), nbm({ map: noticeTex }), 0, 1.48, CAB.z1 - 0.07, 0, Math.PI, 0);
      fbox(ferryRoot, 0.60, 0.18, 0.06, nbm({ color: 0x2c8b45 }), 0, 1.98, CAB.z1 - 0.10);   // the muster sign over it
      fbox(ferryRoot, 0.16, 0.40, 0.16, matRed, -1.60, 0.30, CAB.z1 - 0.18);                 // an extinguisher in the corner
      fbox(ferryRoot, 0.30, 0.70, 0.16, nbm({ color: 0xf0efe6 }), 1.58, 1.30, CAB.z1 - 0.14); // and a life-jacket locker
      fbox(ferryRoot, 0.60, 0.16, 0.06, nbm({ color: 0x2c8b45 }), 0, 1.98, CAB.z0 + 0.10);   // EXIT, behind him
      /* kit on the floor, because twenty recruits do not travel empty-handed */
      for (const [bx, bz, r] of [[-0.05, -2.2, 0.4], [0.06, 1.1, -0.9], [-0.02, 4.6, 0.2],
                                 [0.02, 6.9, 1.1], [-0.04, -4.2, -0.5]])
        fbox(ferryRoot, 0.34, 0.40, 0.52, matBag, bx, 0.20, bz, r);
      for (const [bx, bz] of [[-1.32, 2.55], [1.32, 5.95], [-0.74, -3.4]])   // and some on the spare seats
        fbox(ferryRoot, 0.30, 0.34, 0.42, matDark, bx, 0.63, bz, 0.3);
    }
    const ferryLight = new THREE.PointLight(0xfff2e0, 8, 26, 1.2); ferryLight.position.set(0, 2.0, 1.0); ferryRoot.add(ferryLight);
    const ferrySun = new THREE.PointLight(0xdfeaf6, 11, 30, 1.1); ferrySun.position.set(3.2, 1.5, 2.0); ferryRoot.add(ferrySun);
    let swellT = 0;
    const ferryTick = (dt) => {                     // the cabin breathing on a slow swell
      swellT += dt;
      ferryRoot.rotation.z = Math.sin(swellT * 0.62) * 0.008;
      ferryRoot.rotation.x = Math.sin(swellT * 0.83 + 1) * 0.005;
      ferryRoot.position.y = FERRY.y + Math.sin(swellT * 0.9) * 0.03;
      /* AND THE SEA RUNS. The ferry makes way in +z, so the water has to
         stream in −z relative to it. The plane is laid down with `rotation.x
         = −PI/2`, which maps the texture's +v onto world −z; raising
         `offset.y` samples further along +v, which slides the PATTERN the
         other way, toward +z. So the offsets go DOWN.
         Three rates, and the ratios are the point rather than the numbers:
         the wake is the nearest thing in frame and runs fastest, the fine
         sea layer next, the broad one slowest. Two layers moving at
         different speeds is also what breaks up the tiling that any single
         repeated sheet shows at this grazing an angle. */
      if (filmSea) filmSea.tick(dt);      // (v35.0, R319: world_sets.js)
      seaTex.offset.y -= dt * 0.085;
      seaTex2.offset.y -= dt * 0.026;
      foamTex.offset.y -= dt * 0.55;
      foamTex.offset.x = Math.sin(swellT * 0.4) * 0.03;
    };

    /* ------------------------------------------- TWO · the Tekong walkway */
    const JETTY = new THREE.Vector3(-70, 0, 40);
    const jettyRoot = new THREE.Group();
    jettyRoot.position.copy(JETTY);
    jettyRoot.visible = false;
    world.add(jettyRoot);
    const matWalk = nfm({ color: 0xc9c4b6, roughness: 0.92 });
    const matGreen = nfm({ color: 0x2f6b4f, roughness: 0.6, metalness: 0.3 });
    const matRoofJ = nfm({ color: 0xe6e6e0, roughness: 0.85 });
    const matRail = nfm({ color: 0xdadfe0, roughness: 0.5, metalness: 0.4 });
    fmesh(jettyRoot, new THREE.PlaneGeometry(7.0, 44), matWalk, 0, 0.01, 8, -Math.PI / 2);
    for (const sgn of [-1, 1]) {
      for (let z = -12; z <= 28; z += 4) {                                   // the columns
        fbox(jettyRoot, 0.22, 3.5, 0.22, matGreen, sgn * 3.1, 1.75, z);
        fbox(jettyRoot, 0.14, 0.14, 6.4, matGreen, sgn * 2.9, 3.42, z, 0);   // the trusses across
      }
      for (let z = -12; z <= 28; z += 1.6) fbox(jettyRoot, 0.05, 1.0, 0.05, matRail, sgn * 3.0, 0.5, z);
      for (const y of [0.55, 1.0]) fbox(jettyRoot, 0.06, 0.06, 42, matRail, sgn * 3.0, y, 8);
      fbox(jettyRoot, 0.7, 0.12, 44, matRoofJ, sgn * 3.1, 3.62, 8, 0);
    }
    fbox(jettyRoot, 7.0, 0.14, 44, matRoofJ, 0, 3.70, 8);                    // the roof itself
    for (let z = -12; z <= 28; z += 2.0) fbox(jettyRoot, 6.6, 0.05, 0.10, matGreen, 0, 3.60, z);
    /* the sign across the beam, in the photograph's black capitals */
    const signTex = paint(1024, (ctx, S) => {
      ctx.fillStyle = '#eceae2'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#1b1b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      /* the board is 5.0 x 1.7 and the canvas is SQUARE, so one texel is
         2.94x wider than it is tall. Type drawn straight onto it comes out
         stretched — and 'PULAU TEKONG' at 0.20 S ran off both ends of the
         canvas before it was ever stretched ("ELCOME T / LAU TEKO" on the
         first render). It is compressed by that ratio and then FITTED to the
         board by measurement, never by a guessed point size. */
      const K = 1.7 / 5.0;
      const line = (text, y) => {
        let px = Math.round(S * 0.26);
        ctx.font = 'bold ' + px + 'px Georgia, serif';
        const w = ctx.measureText(text).width * K;
        if (w > S * 0.88) { px = Math.floor(px * (S * 0.88) / w); ctx.font = 'bold ' + px + 'px Georgia, serif'; }
        ctx.save(); ctx.translate(S / 2, y); ctx.scale(K, 1); ctx.fillText(text, 0, 0); ctx.restore();
      };
      line('WELCOME TO', S * 0.34);
      line('PULAU TEKONG', S * 0.66);
    });
    filmTex.push(signTex);
    fmesh(jettyRoot, new THREE.PlaneGeometry(5.0, 1.7), nbm({ map: signTex }), 0, 2.92, 10.0, 0, Math.PI, 0);
    fbox(jettyRoot, 5.4, 1.9, 0.10, matRoofJ, 0, 2.92, 10.08);
    /* a bright morning behind it, and the island's trees over the rail */
    const skyJ = paint(512, (ctx, S) => {
      const g = ctx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#8fb4d8'); g.addColorStop(0.55, '#cfe0ee'); g.addColorStop(1, '#eef2f0');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    });
    filmTex.push(skyJ);
    fmesh(jettyRoot, new THREE.PlaneGeometry(120, 50), nbm({ map: skyJ }), 0, 18, 46, 0, Math.PI, 0);
    /* v10.4 · THE TERMINAL. Chad: "improve the welcome to pulau tekong ferry
       terminal area? it looks too bare now." The walkway had stood on
       nothing — no water under a jetty, no land at its end, nothing past the
       rails. Now: the sea on both sides (the ferry's own crest tile, so it
       moves), piles under the deck, the ferry moored alongside, bollards and
       life buoys, tube lights under the roof, benches, notice boards, and at
       the landward end the TERMINAL — a long low building the walkway runs
       into, its name across the parapet, pillars, a window band, planters
       and hedges, a guard post with its barrier, a shore fence, two flags.
       The trees move out to flank the building. All primitives, no download. */
    const matSeaJ = nfm({ map: seaTex, color: 0x7f9fb0, roughness: 0.32, metalness: 0.08 });
    fmesh(jettyRoot, new THREE.PlaneGeometry(190, 96), matSeaJ, 0, -0.9, -24, -Math.PI / 2);
    const matLand = nfm({ color: 0x7d8f52, roughness: 0.95 });
    fmesh(jettyRoot, new THREE.PlaneGeometry(190, 70), matLand, 0, -0.05, 54, -Math.PI / 2);
    const matApron = nfm({ color: 0xb9b5a8, roughness: 0.9 });
    fbox(jettyRoot, 34, 0.06, 16, matApron, 0, -0.03, 33);
    const matPile = nfm({ color: 0x4a4a46, roughness: 0.9 });
    for (const sgn of [-1, 1]) for (let z = -12; z <= 16; z += 4)
      fmesh(jettyRoot, new THREE.CylinderGeometry(0.17, 0.17, 1.3, 8), matPile, sgn * 3.3, -0.55, z);
    const matBoll = nfm({ color: 0x2c2c2c, roughness: 0.6, metalness: 0.4 });
    for (const sgn of [-1, 1]) for (let z = -10; z <= 14; z += 8)
      fmesh(jettyRoot, new THREE.CylinderGeometry(0.11, 0.14, 0.5, 8), matBoll, sgn * 3.35, 0.26, z);
    /* v13.0 (Chad: "the lifefloat ... is floating in the air, why? Shouldnt
       it be tied to the ledge?"). It was, measured: the walkway's top rail is
       at y 1.00 and the buoy's centre was at 1.55, so it hung 0.55 m of clear
       air above the only thing it could be tied to. The ring's hole is
       0.18 m in radius about its centre, so a centre at 0.86 puts the rail
       (0.97-1.03) inside the hole's upper part — the rail passes THROUGH the
       ring, which is what hanging on a rail looks like — and a lashing strap
       over the top closes it. */
    const matBuoy = nfm({ color: 0xd8402c, roughness: 0.7 });
    const matLash = nfm({ color: 0xe8e4d8, roughness: 0.9 });
    for (const sgn of [-1, 1]) for (let z = -6; z <= 26; z += 8) {
      fmesh(jettyRoot, new THREE.TorusGeometry(0.24, 0.06, 8, 20), matBuoy, sgn * 3.02, 0.86, z, 0, Math.PI / 2, 0);
      fbox(jettyRoot, 0.05, 0.22, 0.05, matLash, sgn * 3.02, 1.03, z);   // the strap over the rail
    }
    /* tube lights under the roof, and the light they give */
    const matTubeJ = nfm({ color: 0xf4f6f0, emissive: 0xf4f6f0, emissiveIntensity: 1.4, roughness: 0.6 });
    for (let z = -10; z <= 26; z += 6) fbox(jettyRoot, 0.14, 0.07, 1.3, matTubeJ, 0, 3.55, z);
    /* benches against the columns */
    const matWood = nfm({ color: 0x7a5a3a, roughness: 0.85 });
    for (const [sx, z] of [[-1, -6], [1, 0], [-1, 6], [1, 16]]) {
      fbox(jettyRoot, 0.42, 0.06, 1.7, matWood, sx * 2.55, 0.46, z);
      fbox(jettyRoot, 0.06, 0.5, 1.7, matWood, sx * 2.76, 0.72, z);
      for (const dz of [-0.7, 0.7]) fbox(jettyRoot, 0.4, 0.44, 0.06, matBoll, sx * 2.55, 0.22, z + dz);
    }
    /* notice boards on the columns, facing the walkway */
    const boardTexJ = paint(256, (ctx, S) => {
      ctx.fillStyle = '#d9d3c4'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#233b2d'; ctx.fillRect(0, 0, S, S * 0.16);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#f3f1ea' : '#e8e2d2'; ctx.fillRect(S * (0.08 + (i % 3) * 0.3), S * (0.24 + Math.floor(i / 3) * 0.38), S * 0.26, S * 0.32); }
      ctx.fillStyle = '#7a7466'; for (let i = 0; i < 6; i++) for (let l = 0; l < 4; l++) ctx.fillRect(S * (0.10 + (i % 3) * 0.3), S * (0.28 + Math.floor(i / 3) * 0.38 + l * 0.06), S * (0.14 + hash(i * 4 + l, 9) * 0.08), S * 0.02);
    });
    filmTex.push(boardTexJ);
    for (const [sx, z] of [[-1, 2], [1, 12], [-1, 20]])
      fmesh(jettyRoot, new THREE.PlaneGeometry(0.9, 0.9), nbm({ map: boardTexJ }), sx * 2.96, 1.75, z, 0, sx * Math.PI / 2, 0);
    /* the ferry they just left, moored alongside */
    const ferryJ = new THREE.Group(); ferryJ.position.set(-12.5, 0, -3); jettyRoot.add(ferryJ);
    const matHullJ = nfm({ color: 0xe9e9e3, roughness: 0.55 }), matBandJ = nfm({ color: 0x24457a, roughness: 0.5 });
    fbox(ferryJ, 17, 2.2, 5.2, matHullJ, 0, 0.2, 0);
    fbox(ferryJ, 17.04, 0.34, 5.24, matBandJ, 0, 0.95, 0);
    fbox(ferryJ, 12, 2.3, 4.2, matHullJ, -0.5, 2.45, 0);
    fbox(ferryJ, 12.04, 0.9, 4.24, matBandJ, -0.5, 2.5, 0);       // the window band
    fbox(ferryJ, 3.6, 1.7, 3.2, matHullJ, 3.2, 4.45, 0);
    fbox(ferryJ, 0.08, 4.5, 0.08, matRail, 2.0, 7.4, 0);
    fbox(ferryJ, 12.4, 0.12, 4.6, matHullJ, -0.5, 3.66, 0);
    /* a shore fence, the guard post and its barrier, hedges in planters */
    for (const sgn of [-1, 1]) {
      for (let x = 5; x <= 41; x += 3) fbox(jettyRoot, 0.08, 1.2, 0.08, matRail, sgn * x, 0.6, 18.5);
      for (const y of [0.55, 1.1]) fbox(jettyRoot, 37, 0.05, 0.05, matRail, sgn * 23, y, 18.5);
    }
    const matHut = nfm({ color: 0xd8d4c6, roughness: 0.85 });
    fbox(jettyRoot, 2.2, 2.6, 2.2, matHut, 6.2, 1.3, 26);
    fbox(jettyRoot, 2.6, 0.12, 2.6, matBandJ, 6.2, 2.66, 26);
    fmesh(jettyRoot, new THREE.PlaneGeometry(1.2, 0.8), nbm({ color: 0x1a2a3a }), 5.08, 1.5, 26, 0, -Math.PI / 2, 0);
    fbox(jettyRoot, 0.14, 1.0, 0.14, matBoll, 4.4, 0.5, 24.2);
    fbox(jettyRoot, 3.6, 0.08, 0.08, matBuoy, 5.9, 1.0, 24.2);   // the barrier arm, red, across the side path
    const matPlanter = nfm({ color: 0x8a8378, roughness: 0.9 }), matHedge = nfm({ color: 0x2f5a2c, roughness: 0.95 });
    const H9 = [];
    for (const x of [-9.5, -5.5, 5.5, 9.5]) {
      fbox(jettyRoot, 2.6, 0.5, 0.9, matPlanter, x, 0.25, 30.2);
      H9.push(fbox(jettyRoot, 2.3, 0.7, 0.7, matHedge, x, 0.85, 30.2));
    }
    if (ctx.props) ctx.props.clumps(H9, { fog: false, tint: 0xd6f5b0, seed: 23 });      // (v35.0, seam 128: hedges of real leaves)
    /* THE TERMINAL BUILDING: the walkway runs into its middle */
    const matTerm = nfm({ color: 0xe2ddcf, roughness: 0.88 }), matTermDark = nfm({ color: 0x1a1d22, roughness: 0.9, side: THREE.BackSide });
    const TZ0 = 32, TZ1 = 41;
    fbox(jettyRoot, 13.5 - 2.9, 4.6, 0.3, matTerm, -(2.9 + (13.5 - 2.9) / 2), 2.3, TZ0);   // the front, either side of the opening
    fbox(jettyRoot, 13.5 - 2.9, 4.6, 0.3, matTerm, (2.9 + (13.5 - 2.9) / 2), 2.3, TZ0);
    fbox(jettyRoot, 5.8, 1.3, 0.3, matTerm, 0, 3.95, TZ0);                                 // the lintel over the opening
    fbox(jettyRoot, 27, 4.6, 0.3, matTerm, 0, 2.3, TZ1);                                   // the back
    for (const sgn of [-1, 1]) fbox(jettyRoot, 0.3, 4.6, TZ1 - TZ0, matTerm, sgn * 13.5, 2.3, (TZ0 + TZ1) / 2);
    fmesh(jettyRoot, new THREE.BoxGeometry(26.6, 4.5, TZ1 - TZ0 - 0.4), matTermDark, 0, 2.25, (TZ0 + TZ1) / 2);   // the dark inside
    fbox(jettyRoot, 28.4, 0.35, TZ1 - TZ0 + 1.6, matRoofJ, 0, 4.78, (TZ0 + TZ1) / 2);      // the roof
    fbox(jettyRoot, 28.4, 0.9, 0.3, matTerm, 0, 5.35, TZ0 - 0.6);                          // the parapet (photographed: hidden from the walkway by its own roof, so the name goes on the lintel below)
    for (let x = -12; x <= 12; x += 4) if (Math.abs(x) > 3) fbox(jettyRoot, 0.45, 4.7, 0.45, matTerm, x, 2.35, TZ0 - 1.2);   // the pillars
    const W9 = [fmesh(jettyRoot, new THREE.PlaneGeometry(9.6, 1.1), nbm({ color: 0x1c2e44 }), -8.2, 2.7, TZ0 - 0.16, 0, Math.PI, 0),       // the window bands
      fmesh(jettyRoot, new THREE.PlaneGeometry(9.6, 1.1), nbm({ color: 0x1c2e44 }), 8.2, 2.7, TZ0 - 0.16, 0, Math.PI, 0)];
    /* (v35.0, seam 128) the terminal's opening was a black rectangle at the very middle of the walk in: a hall with its lamps on; its two bands of windows glazed */
    if (ctx.props) ctx.props.mine(() => { const sky = [0x86aede, 0xe6eef4, 0x9a9486], frame = nfm({ color: 0x2f6b46, roughness: 0.6 }); ctx.props.put(jettyRoot, [5.8, 3.3, 0.34], [[0, 1.65, TZ0]], 'door', { kind: 'open', face: '-z', fog: false, sky, paint: { frame }, room: { wide: 7, deep: 9, sill: 0, over: 1.1, lit: 1, lamp: 0xaab4b8, day: 0.9, curtain: 0, shine: 0, glass: 0xffffff, walls: [0xd8d3c4, 0xd8d3c4] } });
      ctx.props.put(jettyRoot, [9.6, 1.14, 0.18], [[-8.2, 2.7, TZ0 - 0.24], [8.2, 2.7, TZ0 - 0.24]], 'window', { kind: 'slide', face: '-z', panes: 8, surround: 0.07, fog: false, sky, with: W9, paint: { wall: matTerm, frame: nfm({ color: 0xcfd6d8, roughness: 0.4, metalness: 0.2 }) }, room: { lit: 0.5, day: 0.9, shine: 2.4, curtain: 0, wide: 1, deep: 8, walls: [0xd8d3c4, 0xc6cec8] } }); });
    const termTex = paint(1024, (ctx, S) => {
      ctx.fillStyle = '#e8e4d8'; ctx.fillRect(0, 0, S, S);
      ctx.fillStyle = '#1b2a1f'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const K = 0.9 / 5.0;                        // the board is 5.0 x 0.9 (see the sign above for why the type is compressed)
      const line = (text, y) => {
        let px = Math.round(S * 0.30);
        ctx.font = 'bold ' + px + 'px Georgia, serif';
        const w = ctx.measureText(text).width * K;
        if (w > S * 0.9) { px = Math.floor(px * (S * 0.9) / w); ctx.font = 'bold ' + px + 'px Georgia, serif'; }
        ctx.save(); ctx.translate(S / 2, y); ctx.scale(K, 1); ctx.fillText(text, 0, 0); ctx.restore();
      };
      line('PULAU TEKONG FERRY TERMINAL', S * 0.5);
    });
    filmTex.push(termTex);
    /* the terminal's name on a STANDING sign beside the walkway's end, on the
       apron: from under the walkway's roof the parapet is above the roof line
       and the lintel sits behind the WELCOME board (both photographed), so the
       name goes where the lens can reach it — right of the file of recruits */
    for (const dx of [-1.9, 1.9]) fbox(jettyRoot, 0.1, 2.1, 0.1, matRail, -7.6 + dx, 1.05, 29.4);   // the LEFT side: the guard post stands on the right (photographed)
    fbox(jettyRoot, 5.2, 1.1, 0.08, matTerm, -7.6, 2.0, 29.46);
    fmesh(jettyRoot, new THREE.PlaneGeometry(5.0, 0.9), nbm({ map: termTex }), -7.6, 2.0, 29.4, 0, Math.PI, 0);
    /* two flags at the terminal's front — the Singapore flag, drawn */
    const flagJ = paint(512, sgFlagPaint, null); flagJ.anisotropy = 4;
    filmTex.push(flagJ);
    for (const x of [-7, 7]) {
      fmesh(jettyRoot, new THREE.CylinderGeometry(0.04, 0.06, 7.5, 8), matRail, x, 3.75, 28.6);
      fmesh(jettyRoot, new THREE.PlaneGeometry(1.5, 1.0), nbm({ map: flagJ, side: THREE.DoubleSide }), x + 0.78, 6.9, 28.6, 0, 0, 0);
    }
    const jettyTrees = plantTrees(jettyRoot, [
      [-17, 22], [-20, 28], [-16, 36], [17, 24], [20, 30], [15, 38], [-24, 33], [24, 36], [-12, 45], [11, 46], [-30, 24], [30, 26],
    ].map(([x, z], i) => ({ x, z, h: 6.5 + hash(i, 8) * 3 })),
      { seed: 31, fog: false, tint: ctx.props && ctx.props.sun ? new THREE.Color(0.40, 0.50, 0.34) : new THREE.Color(0.7, 0.8, 0.68), roughness: 0.95, lowKeep: 0.6 });      // (v35.0, R319: in the sun now, which bleached them)
    const jettyLight = new THREE.PointLight(0xffffff, 14, 60, 1.0); jettyLight.position.set(0, 6, 6); jettyRoot.add(jettyLight);
    const termLight = new THREE.PointLight(0xffffff, 16, 60, 1.0); termLight.position.set(0, 7, 28); jettyRoot.add(termLight);

    /* --------------------------------------- THREE · the parade square */
    /* v7.9: the square moved OUT to x -200, not up. Its ground has to run
       to the horizon or the shot shows the void past its edge, and a plane
       that big at the old x 60 lay inside the camp's own terrain. Out here
       it overlaps only the other two FILM sets, which are never on screen
       at the same time. (Lifting it 40 m was tried first and broke the
       crowd: `mkCrowd` grounds a copy from a WORLD bone position against
       the group's LOCAL y, so every recruit went 40 m under the tarmac.) */
    const PARADE = new THREE.Vector3(-200, 0, 0);
    const paradeRoot = new THREE.Group();
    paradeRoot.position.copy(PARADE);
    paradeRoot.visible = false;
    world.add(paradeRoot);
    /* THE GROUND (v8.9). Chad: "parade square ground should be like a
       ccarpark ground." It was one flat cream colour with three thin white
       lines on it, and on the phone crop it read as a white void the block
       and the ranks were standing in — the frame is in docs/V8.9-THE-SEA.md.
       A Tekong square IS a car park most of the week, so it gets what one
       has: asphalt with its aggregate, worn patches and joints, and a grid
       of painted bays over the half of it the camera pans across.
       Painted at HALF the brightness it should read at, like the sky — the
       renderer is ACES at exposure 1.42 (see the note under `skyTex`). */
    const sqTex = paint(512, (ctx, S) => {
      ctx.fillStyle = '#3c3e40'; ctx.fillRect(0, 0, S, S);
      for (let i = 0; i < 9000; i++) {                       // the aggregate
        const v = 42 + hash(i, 201) * 46;
        ctx.fillStyle = `rgba(${v},${v},${v + 3},${0.3 + hash(i, 202) * 0.6})`;
        ctx.fillRect(hash(i, 203) * S, hash(i, 204) * S, 1 + hash(i, 205) * 2, 1 + hash(i, 206) * 2);
      }
      for (let i = 0; i < 26; i++) {                         // patches, wrapped so the tile stays seamless
        const x = hash(i, 211) * S, y = hash(i, 212) * S, r = S * (0.04 + hash(i, 213) * 0.13);
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
          const g = ctx.createRadialGradient(x + ox * S, y + oy * S, 0, x + ox * S, y + oy * S, r);
          const k = hash(i, 214) > 0.5 ? '86,88,88' : '50,52,53';
          g.addColorStop(0, `rgba(${k},${0.10 + hash(i, 215) * 0.16})`); g.addColorStop(1, `rgba(${k},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + ox * S, y + oy * S, r, 0, 7); ctx.fill();
        }
      }
      ctx.strokeStyle = 'rgba(30,31,32,0.55)'; ctx.lineWidth = 2;   // the seal joints, on the tile's own edges
      ctx.beginPath(); ctx.moveTo(0, 1); ctx.lineTo(S, 1); ctx.moveTo(1, 0); ctx.lineTo(1, S); ctx.stroke();
    }, [26, 21]);                                            // one tile ≈ 11.5 m of tarmac
    sqTex.anisotropy = 8;
    filmTex.push(sqTex);
    const matSq = nfm({ map: sqTex, color: 0xb9bdbd, roughness: 0.95 });
    const matCream = nfm({ color: 0xe9e0cc, roughness: 0.9 });
    const matOchre = nfm({ color: 0xd79a52, roughness: 0.9 });
    const matWin = nfm({ color: 0x2a3a44, roughness: 0.35, metalness: 0.3 });
    fmesh(paradeRoot, new THREE.PlaneGeometry(300, 240), matSq, 0, 0.01, 30, -Math.PI / 2);
    for (const lx of [-18, 0, 18]) fmesh(paradeRoot, new THREE.PlaneGeometry(0.12, 50), matWhite, lx, 0.02, 0, -Math.PI / 2);
    /* THE BAYS. Standard marking: a 2.5 m bay, 5.0 m deep, back-to-back in
       pairs with a 6.0 m aisle between pairs — a 16 m module, laid out from
       z −46 forward so the rows fall BEHIND and BESIDE the ranks rather than
       under them. One InstancedMesh for the whole grid (392 dividers and 8
       head lines), so a car park's worth of paint is ONE draw call; the
       lines are geometry rather than paint in the tile because a 10 cm
       stripe on an 11.5 m tile is two texels and would alias to nothing. */
    {
      const BAY_W = 2.5, BAY_D = 5.0, MOD = 16.0, X0 = -60, X1 = 60;
      const rows = [];                                   // [z of the bay's open end, direction]
      for (let m = 0; m < 4; m++) { const base = -46 + m * MOD; rows.push(base + BAY_D, base + BAY_D); }
      const divs = [];                                   // { x, z, len, horiz }
      for (let m = 0; m < 4; m++) {
        const base = -46 + m * MOD;
        for (const [z0, z1] of [[base, base + BAY_D], [base + BAY_D, base + 2 * BAY_D]]) {
          for (let x = X0; x <= X1 + 0.01; x += BAY_W) divs.push({ x, z: (z0 + z1) / 2, len: BAY_D, horiz: false });
          divs.push({ x: (X0 + X1) / 2, z: z1, len: X1 - X0, horiz: true });
        }
      }
      const bayGeo = new THREE.PlaneGeometry(1, 1);
      const bays = new THREE.InstancedMesh(bayGeo, nbm({ color: 0x8e8f88 }), divs.length);
      const mtx = new THREE.Matrix4(), q = new THREE.Quaternion()
        .setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
      const sc = new THREE.Vector3(), pos = new THREE.Vector3();
      divs.forEach((d, i) => {
        sc.set(d.horiz ? d.len : 0.11, d.horiz ? 0.11 : d.len, 1);
        pos.set(d.x, 0.02, d.z);
        mtx.compose(pos, q, sc);
        bays.setMatrixAt(i, mtx);
      });
      bays.instanceMatrix.needsUpdate = true;
      bays.frustumCulled = false;            // one object spanning 120 m; its own sphere is fine but this costs nothing
      paradeRoot.add(bays);
    }
    /* the block: four storeys of cream with ochre bands and a stair tower,
       the photograph's own proportions (a long face, a raised centre) */
    const BLK = { w: 46, h: 15.5, d: 11 };
    fbox(paradeRoot, BLK.w, BLK.h, BLK.d, matCream, 0, BLK.h / 2, 22);
    fbox(paradeRoot, 9.0, BLK.h + 3.2, BLK.d + 0.6, matCream, -2.0, (BLK.h + 3.2) / 2, 22);      // the stair tower
    fbox(paradeRoot, 9.4, 0.6, BLK.d + 1.0, matGreen, -2.0, BLK.h + 3.4, 22);                    // its green cap
    const T9 = [], T9X = -BLK.w / 2 + 2.2 + 4 * 3.5;
    for (let f = 0; f < 4; f++) {
      const y = 2.4 + f * 3.6;
      fbox(paradeRoot, BLK.w + 0.5, 0.35, 0.4, matOchre, 0, y + 1.5, 22 - BLK.d / 2 - 0.05);     // the floor bands
      for (let i = 0; i < 13; i++) {
        const x = -BLK.w / 2 + 2.2 + i * 3.5;
        if (Math.abs(x + 2.0) < 4.6) continue;                                                    // the tower's own face
        T9.push(fbox(paradeRoot, 1.7, 1.5, 0.25, matWin, x, y, 22 - BLK.d / 2 - 0.1));
      }
    }
    /* (v35.0, seam 128: they were dark boxes) the bunks' windows as his photograph has them, big, black-framed, of glass louvres; the stair tower's own narrow ones at its landings; the rain's pipes and the joints of its render */
    if (ctx.props) ctx.props.mine(() => { const zf = 22 - BLK.d / 2, zt = zf - 0.3, cream = matCream, wall = { wall: nfm({ color: 0xdcd2bd, roughness: 0.92 }), frame: nfm({ color: 0x23272b, roughness: 0.5, metalness: 0.3 }), blade: nfm({ color: 0xa9b9bd, roughness: 0.16, metalness: 0.12 }) }; const bunkW = { face: '-z', kind: 'louvre', panes: 3, blades: 8, thick: 0.3, hood: 0.34, fog: false, paint: wall, sky: [0x86aede, 0xdfe9f2, 0x8a867a], room: { lit: 0.06, day: 0.9, shine: 2, curtain: 0, walls: [0xd4d6c8, 0xcfcab8], wide: 2 } }; ctx.props.swap(T9.filter(w => w.position.x !== T9X), 'window', bunkW); ctx.props.swap(T9.filter(w => w.position.x === T9X), 'window', Object.assign({}, bunkW, { hood: 0, sill: 0, seed: 60 }));      // (the column the tower cuts has no hood to stand out through it)
      const S = []; for (let f = 0; f < 4; f++) for (const sx of [-1, 1]) S.push([-2.0 + sx * 2.9, 4.2 + f * 3.6, zt - 0.08]); ctx.props.put(paradeRoot, [0.75, 1.9, 0.18], S, 'window', { face: '-z', kind: 'louvre', panes: 1, blades: 12, surround: 0.08, fog: false, paint: wall, sky: [0x86aede, 0xdfe9f2, 0x8a867a], room: { lit: 0, day: 0.7, shine: 2, curtain: 0, deep: 2.4, sill: 1.6 } });
      ctx.props.put(paradeRoot, [0.12, BLK.h, 0.12], [-22.85, -6.75, 2.75, 22.85].map(x => [x, BLK.h / 2, zf - 0.07]), 'pipe', { face: '-z', r: 0.06, paint: { pvc: nfm({ color: 0xc9c0aa, roughness: 0.7 }) } }); });
    fbox(paradeRoot, 2.6, 1.8, 0.2, nfm({ color: 0xb03a34, roughness: 0.8 }), -2.0, BLK.h - 1.2, 22 - BLK.d / 2 - 0.16);  // the crest plate
    const paradeSky = paint(512, (ctx, S) => {
      const g = ctx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#7ea8d4'); g.addColorStop(0.6, '#c6d9e8'); g.addColorStop(1, '#e8eef0');
      ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    });
    filmTex.push(paradeSky);
    /* a BUBBLE, not a sheet — chapter 1's memory-pocket recipe. A flat sky
       200 m out still left the world's own dome showing as a pale arc in
       the corner of the pan; a 260 m sphere on BackSide wraps the whole
       set, and everything in it (the block at 22, the trees at 34, the
       ground's far corner at 212) stands inside that radius. */
    fmesh(paradeRoot, new THREE.SphereGeometry(260, 32, 20), nbm({ map: paradeSky, side: THREE.BackSide }), 0, 0, 0);
    const paradeTrees = plantTrees(paradeRoot, [
      [-34, 30], [-28, 34], [30, 30], [36, 33], [-40, 24], [42, 26],
    ].map(([x, z], i) => ({ x, z, h: 7 + hash(i, 12) * 3 })),
      { seed: 17, fog: false, tint: ctx.props && ctx.props.sun ? new THREE.Color(0.44, 0.54, 0.38) : new THREE.Color(0.72, 0.82, 0.7), roughness: 0.95, lowKeep: 0.6 });
    const paradeLight = new THREE.PointLight(0xffffff, 18, 90, 1.0); paradeLight.position.set(0, 14, -6); paradeRoot.add(paradeLight);

