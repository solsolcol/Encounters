    /* ================================================================ THE NEXT MORNING IN HIS FLAT (the tracker's CP5.5; the
       plan's D and the mornings of its 11 A to D; his R53 and R54 of 15 Dec 2026, of the stand-in shell that stood there:
       "What the hell is this scene why is it so empty", and his two pictures of its bare walls and sky circled). His flat is
       episode 5 chapter 1's own, copied into b_world.js (HX, LIV, BALC, HIS: its measures and its things). Here: what the
       morning adds to it, and how each ending's morning is shot.
         THE MORNING'S THINGS: the brass bowl of water on his altar (Grandmaster Pho's bowl, `w4bigbowl`, as chapter 1
       sets it, smaller); on his balcony, a low plastic stool and a plastic dipper (each a few clean shapes, made here: R13 of
       episode 5 chapter 1), the water poured from the dipper over Ryan's head (its stream, its splash, the floor going dark
       and wet under him); the sun through his glass on his floor (painted light: v9.4).
         WHAT IS NOT HERE, AND WHY: the plan's towel round Ryan's shoulders (a towel draped on a body is no simple shape, and
       no model of one fits him: left out, never a block). His hands are never shown pouring (R17: the dipper floats, tilting
       on its own, as a thing he carries may) */
    const MRN = (() => {
      const g = hisG, own = (x) => { owned.push(x); return x; };
      /* THE STOOL: a Singapore kopitiam stool in blue plastic, a round seat with its rolled rim, four legs splayed out, a ring
         between them; its seat top at the height Ryan's sitting take sits at (MRN.seat, set from his photographs) */
      const mPl = M({ color: 0x2e68ad, roughness: 0.42 }), mPl2 = M({ color: 0x285f9e, roughness: 0.5, side: THREE.DoubleSide });
      const stool = new THREE.Group(); stool.name = 'the stool on his balcony'; stool.visible = false; g.add(stool);
      const SEAT = 0.43;
      { const top = new THREE.Mesh(own(new THREE.CylinderGeometry(0.155, 0.152, 0.028, 40)), mPl); top.position.y = SEAT - 0.014; stool.add(top);
        const rim = new THREE.Mesh(own(new THREE.CylinderGeometry(0.152, 0.146, 0.045, 40, 1, true)), mPl2); rim.position.y = SEAT - 0.05; stool.add(rim);
        const roll = new THREE.Mesh(own(new THREE.TorusGeometry(0.152, 0.008, 8, 40)), mPl); roll.rotation.x = Math.PI / 2; roll.position.y = SEAT - 0.003; stool.add(roll);
        for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, h = SEAT - 0.06, leg = new THREE.Mesh(own(new THREE.BoxGeometry(0.036, h, 0.04)), mPl);
          const r0 = 0.112, r1 = 0.15, tilt = Math.atan2(r1 - r0, h);
          leg.position.set(Math.cos(a) * (r0 + r1) / 2, h / 2, Math.sin(a) * (r0 + r1) / 2); leg.rotation.order = 'YXZ'; leg.rotation.y = -a; leg.rotation.z = tilt; stool.add(leg); }
        const ring = new THREE.Mesh(own(new THREE.TorusGeometry(0.135, 0.009, 6, 32)), mPl); ring.rotation.x = Math.PI / 2; ring.position.y = 0.13; stool.add(ring); }
      /* THE HOLY WATER'S BOWL (build 74's picture: the plastic dipper made here in code read as a block of teal plastic, and a
         dipper is the bathroom's, not the altar's): what is poured over him is the holy water, so it is poured from the brass
         bowl that stood on his altar, the same real model (w4bigbowl), floating in front of his eyes as it is held (R17: no
         hand), tipping as it pours. The group keeps its old name for the code that moves it */
      const dipper = new THREE.Group(); dipper.name = 'the holy water bowl, poured'; dipper.visible = false; g.add(dipper);
      place('mrnPourBowl', 'w4bigbowl', 0, -0.03, 0, 0, { parent: dipper, s: 0.5, lift: 3, done: tint(0xffd9a0, 1.0) });
      /* THE STREAM: a strip of falling water, turned to the lens round its own upright, its picture running down. (Build 77's
         picture: a pale even bar beside the railing's post, read as a strip of glass, not water.) Water poured from a bowl's
         lip is a narrow column, clear in its body, darker at its two edges where it bends the light behind it, with bright
         threads of light running down its middle: so it reads against light and dark alike. (Build 78's: bright in its middle
         and dark at both edges, evenly all the way down, it read as a chrome pipe standing on his head. Water is clear: the
         room shows through it; what is seen of it is a few thin bright lines and thinner darker ones, each wavering down it,
         and its edges never straight) */
      const sT = (() => { const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
        let sd = 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        const body = x.createLinearGradient(0, 0, 64, 0);
        /* (build 79's: so clear it was only a hair-thin bright line on the pale wall behind him. Against a pale wall water shows a
           little darker than the wall, and bright where it catches the light: a faint grey-blue all across, and the lines) */
        for (const [u, col] of [[0, 'rgba(120,140,160,0)'], [0.16, 'rgba(120,140,160,0.26)'], [0.5, 'rgba(160,180,198,0.3)'], [0.84, 'rgba(120,140,160,0.26)'], [1, 'rgba(120,140,160,0)']]) body.addColorStop(u, col);
        x.fillStyle = body; x.fillRect(0, 0, 64, 256);
        /* a wavering line down the strip (wrapping top to bottom), `w` wide */
        const line = (cx, amp, per, ph, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath();
          for (let y = -4; y <= 260; y += 4) { const xx = cx + amp * Math.sin((y / 256) * Math.PI * 2 * per + ph); if (y === -4) x.moveTo(xx, y); else x.lineTo(xx, y); } x.stroke(); };
        for (let i = 0; i < 5; i++) line(14 + rnd() * 36, 2 + rnd() * 5, 1 + Math.floor(rnd() * 3), rnd() * 6.28, 0.8 + rnd() * 1.2, 'rgba(70,92,115,' + (0.18 + rnd() * 0.16).toFixed(2) + ')');
        for (let i = 0; i < 7; i++) line(12 + rnd() * 40, 2 + rnd() * 6, 1 + Math.floor(rnd() * 3), rnd() * 6.28, 0.7 + rnd() * 1.6, 'rgba(255,255,255,' + (0.5 + rnd() * 0.45).toFixed(2) + ')');
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; return t; })();
      const sM = new THREE.MeshBasicMaterial({ map: sT, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }); sM.toneMapped = false; mats.push(sM);
      const stream = new THREE.Mesh(own(new THREE.PlaneGeometry(1, 1)), sM); stream.name = 'the water poured'; stream.visible = false; stream.renderOrder = 6; g.add(stream);
      /* THE SPLASH: droplets off his head and shoulders, each on its own arc by the film's clock */
      const dT = (() => { const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
        gr.addColorStop(0, 'rgba(235,245,255,0.8)'); gr.addColorStop(0.35, 'rgba(215,235,255,0.35)'); gr.addColorStop(1, 'rgba(200,225,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
      const drops = []; for (let i = 0; i < 18; i++) { const m = new THREE.SpriteMaterial({ map: dT, color: 0xdcecff, transparent: true, depthWrite: false, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 6; g.add(sp);
        const a = i * 2.39996, sp0 = 0.55 + 0.45 * ((i * 37) % 11) / 10; drops.push({ sp, dx: Math.cos(a) * sp0, dz: Math.sin(a) * sp0, up: 0.6 + 0.9 * ((i * 53) % 7) / 6, ph: (i * 0.137) % 1 }); }
      /* THE WATER RUNNING DOWN HIM: drops sliding from his crown over his head, down his brow and the sides of his head, and
         falling from them: what a close look at a head being bathed shows */
      const runs = []; for (let i = 0; i < 10; i++) { const m = new THREE.SpriteMaterial({ map: dT, color: 0xf4faff, transparent: true, depthWrite: false, opacity: 0 }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 7; g.add(sp);
        runs.push({ sp, phi: -1.2 + 2.4 * i / 9 + 0.13 * Math.sin(i * 7.1), ph: (i * 0.271) % 1, per: 0.9 + 0.35 * ((i * 5) % 4) / 3 }); }
      /* THE FLOOR WET under him: a dark, glossy patch growing as the water runs off him */
      /* (28 Dec 2026: it was a dark disc with an edge like a compass's, "a hole in the floor". Water on tiles: a shape of its own, thin at its rim, drops thrown off it, one finger of it going to the drain by the rail) */
      const wetT = (() => { const W = 512, H = 400, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), q = rng(54930), blob = (cx, cy, r, k) => { x.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.2832, e = r * (1 + k * (0.52 * Math.sin(a * 2 + 0.9) + 0.30 * Math.sin(a * 3 + 2.2) + 0.20 * Math.sin(a * 5 + 4.0) + 0.10 * Math.sin(a * 9 + 1.1))); x.lineTo(cx + Math.cos(a) * e, cy + Math.sin(a) * e * 0.86); } x.fill(); };
        x.filter = 'blur(3px)'; x.fillStyle = 'rgba(255,255,255,0.92)'; blob(W * 0.47, H * 0.46, 118, 0.26); blob(W * 0.36, H * 0.60, 56, 0.3); blob(W * 0.60, H * 0.36, 48, 0.3); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = 'rgba(255,255,255,0.86)'; for (const [w, o] of [[24, 0], [13, 5]]) { x.lineWidth = w; x.beginPath(); x.moveTo(W * 0.55, H * 0.58); x.bezierCurveTo(W * 0.66, H * (0.66 + o / 400), W * 0.72, H * 0.70, W * 0.872, H * 0.814); x.stroke(); }
        x.filter = 'blur(1.2px)'; for (let i = 0; i < 70; i++) { const a = q() * 6.2832, d = 118 + Math.pow(q(), 1.6) * 118, r = 1.2 + q() * 4.6 * (1 - (d - 118) / 160); x.globalAlpha = 0.55 + 0.4 * q(); x.beginPath(); x.ellipse(W * 0.47 + Math.cos(a) * d, H * 0.46 + Math.sin(a) * d * 0.84, r * 1.3, r, a, 0, 6.2832); x.fill(); } x.globalAlpha = 1; x.filter = 'none';
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t; })();
      const wM = M({ color: 0x14171a, roughness: 0.06, metalness: 0, transparent: true, opacity: 0, depthWrite: false, alphaMap: wetT }); wM.name = 'the wet floor';
      const wet = new THREE.Mesh(own(new THREE.PlaneGeometry(1.8, 1.4)), wM); wet.rotation.x = -Math.PI / 2; wet.visible = false; wet.renderOrder = 2; g.add(wet);
      /* THE SUN ON HIS FLOOR: the morning through his glass, warm, slanted, across the living room's tiles (painted) */
      const sun = []; for (const [x, z, w, h, o] of [[HX - 3.1, 1.55, 1.1, 1.5, 0.16], [HX - 1.8, 1.7, 0.95, 1.3, 0.14], [HX + 1.6, 1.6, 1.0, 1.4, 0.15]]) {
        const r = pool(x, 0.004, z, w, h, 0xffe6bd, o, { parent: g }); sun.push(r); }
      /* THE VIEW FROM HIS BALCONY, the next morning (his R53/R54: an empty pale sky where the city should be): a photograph of
         the kind of view a 26th floor in the east has (other towers, the pool at a tower's foot, rain trees, the expressway,
         the sea with its ships; a picture made for it, w54view, its top fifth faded into the sky), on a curved wall 60 m out
         round the living room, 130 degrees of it facing the glass, its horizon at his eye: drawn as it is (no light, no fog),
         behind everything of the flat. Unseen until its picture lands (v4.7) */
      const view = (() => { const R = 60, A = 65 * Math.PI / 180, N0 = 48, S0 = -15, N = N0 - S0 + 10, C = [HX, 0.5], arc = R * 2 * A, H = arc / (2240 / 960), top = EYE + 0.46 * H, bot = top - H;
        const pos = new Float32Array((N + 1) * 6), uv = new Float32Array((N + 1) * 4), idx = [];
        /* (v35.0: every shot on his balcony looks along it, to the left of the glass, and the picture ended there in the middle of the sky, a straight edge beside his head: the wall it is on is turned that way by 14 degrees, and its two ends go into the haze) */
        const TO = 14 * Math.PI / 180, ends = new Float32Array((N + 1) * 8);
        /* (28 Dec 2026, two strangers of the shot along his balcony: "the block outside dissolves into a blue smear": there the picture still ended. It goes on past both its ends as far as the balcony's own walls let anybody see, turned back on itself: the near block's front goes on as the same front) */
        for (let i = 0; i <= N; i++) { const s = i + S0, th = A - 2 * A * s / N0 - TO, x = C[0] + R * Math.sin(th), z = C[1] + R * Math.cos(th), u = s / N0, w = u < 0 ? -u : u > 1 ? 2 - u : u;
          pos.set([x, top, z, x, bot, z], i * 6); { const a = smo(c01(Math.min(i, N - i) / 2)); ends.set([1, 1, 1, a, 1, 1, 1, a], i * 8); } uv.set([w, 0, w, 1], i * 4); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
        const geo = own(new THREE.BufferGeometry()); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.BufferAttribute(ends, 4)); geo.setIndex(idx);
        const m = new THREE.MeshBasicMaterial({ color: 0xf2f2f2, vertexColors: true, transparent: true, depthWrite: false, fog: false, toneMapped: false, side: THREE.DoubleSide }); mats.push(m);
        const q = new THREE.Mesh(geo, m); q.name = 'the view from his balcony'; q.visible = false; q.renderOrder = -2; q.frustumCulled = false; g.add(q);
        if (!have('w54view')) waiting.add('w54view');
        else { parsePend++; loadImageTexture('w54view', 'image/webp').then(tx => { parsePend--; if (!alive) return;
          if (!tx) { console.warn('e5c4 world: the view from his balcony did not load: the morning keeps the plain sky'); return; }
          tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true; madeTex.push(tx); m.map = tx; m.needsUpdate = true; q.visible = true; })
          .catch(() => { parsePend = Math.max(0, parsePend - 1); }); }
        /* (build 75's balcony shots: looking down from his balcony past the picture's side and under its foot, the lens saw the
           sky's bare white below the city, a white curve at the frame's foot round Ryan. Behind the picture, all round and down to
           the ground under his block: a ring of the morning's haze, the trees' and the town's own colours at its foot rising to the
           pale of the horizon, so no edge of the picture is ever seen against nothing) */
        { const hTop = EYE + 6, hBot = GH - 2, hg = own(new THREE.CylinderGeometry(62, 62, hTop - hBot, 64, 8, true)), P = hg.attributes.position, col = new Float32Array(P.count * 3);
          const lo = new THREE.Color(0x56664f), mid = new THREE.Color(0x8e9a8c), hi = new THREE.Color(0xc8d6e2), c = new THREE.Color();
          for (let i = 0; i < P.count; i++) { const y = P.getY(i) + (hTop + hBot) / 2, u = Math.min(1, Math.max(0, (y - hBot) / (EYE - hBot)));
            if (u < 0.85) c.copy(lo).lerp(mid, u / 0.85); else c.copy(mid).lerp(hi, (u - 0.85) / 0.15); if (y > EYE) c.copy(hi); col.set([c.r, c.g, c.b], i * 3); }
          hg.setAttribute('color', new THREE.BufferAttribute(col, 3));
          const hm = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false }); mats.push(hm);
          const hz = new THREE.Mesh(hg, hm); hz.name = 'the morning haze round his view'; hz.position.set(C[0], (hTop + hBot) / 2, C[1]); hz.renderOrder = -3; hz.frustumCulled = false; g.add(hz); }
        return q; })();
      /* THE CANDLE ON HIS ALTAR, LIT: the morning's holy water is made before a lit candle (build 77's altar: its wick black,
         nothing burning). Its flame where episode 5 chapter 1 measured this candle's (`w51candle`: its top + 0.255) */
      const flameTex = (() => { const c = document.createElement('canvas'); c.width = 32; c.height = 64; const x = c.getContext('2d');
        const gr = x.createRadialGradient(16, 44, 1, 16, 40, 22); gr.addColorStop(0, 'rgba(255,252,230,1)'); gr.addColorStop(0.35, 'rgba(255,196,96,0.95)'); gr.addColorStop(1, 'rgba(255,120,30,0)');
        x.fillStyle = gr; x.beginPath(); x.moveTo(16, 2); x.quadraticCurveTo(30, 40, 16, 62); x.quadraticCurveTo(2, 40, 16, 2); x.fill();
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
      const flM = new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false }); flM.toneMapped = false; mats.push(flM);
      const flame = new THREE.Sprite(flM); flame.name = 'the candle on his altar, lit'; flame.visible = false; flame.renderOrder = 6; g.add(flame);
      const FLAME = [HIS.altar.x + 0.12, HIS.altar.top + 0.255, HIS.altar.z - 0.24];
      return { stool, dipper, stream, drops, runs, wet, sun, SEAT, view, flame, FLAME };
    })();
    /* the brass bowl of water on his altar, in front of his Buddha (between the candle and the glass: each measured) */
    /* (build 77's altar: no bowl there at all. Its key was never declared by the chapter, so stand() only waited for it: from
       build 72 the morning had no bowl, and nothing said so; b_world.js's WORLD_REUSE declares it now, and the assembler stops a
       key loaded and never declared. Warm, as episode 5 chapter 1 tints this silver bowl, its file untouched) */
    place('mrnBowl', 'w4bigbowl', HIS.altar.x + 0.2, HIS.altar.top + 0.003, HIS.altar.z - 0.03, 0, { parent: hisG, s: 0.55, lift: 3, done: tint(0xffd9a0, 1.0) });

    /* WHERE THE MORNING'S PEOPLE STAND (his flat's own measures): at his front door, in the corridor outside it facing in
       (the door in the living room's -z wall, x HX-4.2..-3.4; the corridor z -4.3..-2.62); come in, a step inside the door;
       Ryan on the stool on the balcony, past the sliding door (x HX-0.7..0.8), facing along the balcony to +x */
    const MORNAT = {
      /* (Ryan in the doorway behind her: at x -3.3 the wall beside the door hid him, build 72's picture; build 73's from the
         room's far corner: Lily half behind the door frame. All of them IN the opening now, a step outside it: Lily at its
         middle, Ryan behind her shoulder, the others behind them) */
      /* (build 77's close shot, from the room's side of the doorway: Ryan, the one with the fever, behind the door frame but for
         a sliver of his shirt, and half the picture bare wall. Square on to the opening now, from inside: Lily at its left,
         Ryan at its right a half step behind her, both whole in it, the others behind them in the corridor) */
      /* (build 78's D: Mei Ling's smile, her model's own face, between Lily's head and Ryan's the morning after the night that
         went wrong: the ones behind stand behind the two who matter, Mei Ling behind Ryan, Rose behind Lily, Benny at the frame) */
      /* (v35.0, the motion check: Uncle Benny and Mei Ling stood 0.25 m from each other for D's whole first shot, one body in the other, and Lily and Ryan 0.40: now nobody stands nearer than 0.49
         to anybody. Uncle Benny still at the frame, his face clear of it; Mei Ling seen between Lily and Ryan, not hidden behind him) */
      door:   { lily: [HX - 3.93, -2.9, 0.05], ryan: [HX - 3.62, -3.3, -0.08], rose: [HX - 4.07, -3.5, 0.2], meiling: [HX - 3.79, -4.06, 0.05], benny: [HX - 3.37, -3.78, -0.2] },
      /* (build 102's D, photographed on a phone: Mei Ling's way to her place ran 6 cm from Auntie Rose standing in hers, as it
         had since the straight lines: the two places swapped, so the last in stops short of the one before her) */
      /* (v35.0: Uncle Benny, the last one in, stops just inside the door behind them all. Past Ryan there is no room for a man: his way there went along the wall, his shoulder in it and 0.32 m from
         Ryan's middle, to a place with his legs against the sofa) */
      inside: { lily: [HX - 3.5, -1.65, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.15, -0.9, 1.2], meiling: [HX - 4.02, -1.42, 0.9], benny: [HX - 3.8, -2.1, 0.25] },
      /* THE WAYS BETWEEN (v35.0): in by `via`, out by `out0`, the middle of the opening (DOORIN) and `out1`; each through the middle of the opening, clear of its jambs and of the open door's leaf (it stands into the room along x HX-4.2 to z -1.7), round whoever
         already stands in their place; the last point of each is the place itself */
      via:    { lily: [[HX - 3.8, -2.7], [HX - 3.74, -2.2]], ryan: [[HX - 3.73, -3.0], [HX - 3.8, -2.66], [HX - 3.78, -2.34], [HX - 3.46, -2.16]], rose: [[HX - 3.86, -2.88], [HX - 3.84, -2.38], [HX - 3.95, -1.72]],
                meiling: [[HX - 3.9, -3.5], [HX - 3.8, -2.78], [HX - 3.84, -2.25], [HX - 3.93, -1.8]], benny: [[HX - 3.62, -3.12], [HX - 3.8, -2.72]] },
      /* (where they stand as the lens comes back to the door, long after: room round each to turn and go) */
      leave:  { lily: [HX - 3.72, -1.78, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.1, -1.0, 1.2] },
      out0:   { lily: [], ryan: [[HX - 3.46, -2.14]], rose: [[HX - 3.86, -1.62]] }, out1: { lily: [[HX - 3.8, -2.8], [HX - 3.55, -3.25]], ryan: [[HX - 3.8, -2.84], [HX - 3.6, -3.28]], rose: [[HX - 3.8, -2.88]] },
      /* where each goes as they leave: along the corridor to the right of his door, out of the doorway's sight from the room's
         corner (the shot that watches them go looks left through the opening). Each went 0.6 m back from where it had stood
         at the door, and in B Auntie Rose, last out, walked through Auntie Lily standing there (8 cm), as she had since the
         straight lines */
      out:    { lily: [HX - 2.55, -3.35], ryan: [HX - 3.15, -3.5], rose: [HX - 3.7, -3.65] },
      watch:  { lily: [HX + 0.55, 2.05, -0.15], rose: [HX - 0.6, 1.95, 0.2], meiling: [HX + 1.4, 1.9, -0.5], benny: [HX - 1.3, 1.8, 0.4] },
      stool:  [HX - 0.25, 3.42, Math.PI / 2]
    };
    const _mh = new THREE.Vector3();
    const headOfN = (n, dy = 0) => () => { const P = cast[n]; if (P && P.ready && P.head && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_mh); return [_mh.x, _mh.y + dy, _mh.z]; }
      const q = MORNAT.door[n] || MORNAT.door.lily; return [q[0], 1.5, q[1]]; };
    /* THE MORNING'S SHOTS, every ending's (from @morning to its end): the open door and who stands in it, their lines; the
       altar and its bowl; Ryan on the stool through the open glass, then close on the water; his face and the eye of the
       one who speaks to him; then the door again or the light on the balcony. `M` the ending's own beats (from END54) */
    function morningKeys(k, T) {
      const keys = [], ryanF = headOfN('ryan', 0.03), lilyF = headOfN('lily', 0.03);
      /* (build 70's picture: from beside the door its open leaf filled a third of the frame and a bare wall the rest; build 72's,
         from the room's middle: the door in the middle of bare wall, the room behind the lens. From by his glass, the room's
         far corner: the door, his altar cabinet and the room between them, where they will come in) */
      const doorEye = [HX + 0.4, EYE, 1.6], doorAt = [HX - 3.5, 1.3, -0.65];
      keys.push(keyAt(T.morning, 'door', doorEye, doorAt, { cut: true, fp: 56, fd: 46 }));
      /* (the room seen, then a cut in close on the doorway: who stands there, side by side, large enough to see their faces
         (build 75's: from the room's corner Ryan was hidden behind Lily and half the frame was wall)) */
      /* (v35.0: in B there are three of them: a hand's breadth further to the left, or Auntie Rose stands behind Auntie Lily's hair) */
      const doorClose = [k === 'B' ? HX - 4.02 : HX - 3.8, EYE, k === 'B' ? -0.5 : -0.55];
      /* (v35.0: where the lens ends as they come in. A phone's narrow frame was aimed at Ryan's place and cut Auntie Lily at its side; aimed between the two it holds both. In B Auntie Rose comes in as well, right up to where the lens stood: it backs before them into the room, and a desktop's frame has all three. In D five come in: a desktop's lens ends a foot further to the left, or the last of them, in green, is half a face at its side) */
      const inEye = k === 'B' ? [HX - 3.45, EYE, 0.35] : doorClose, inTwo = () => (camera.aspect < 1 ? (k === 'B' ? [HX - 3.27, 1.36, -1.75] : [HX - 3.34, 1.36, -1.66]) : k === 'B' ? [HX - 3.5, 1.36, -1.6] : k === 'D' ? [HX - 3.525, 1.35, -1.6] : [HX - 3.2, 1.35, -1.6]);
      keys.push(keyAt(T.morning + 1.6, 'door', doorClose, [HX - 3.8, 1.42, -3.0], { cut: true, fp: 50, fd: 42 }));
      /* (who speaks at the door: the lens eases onto their face; then, on "Come in", onto the two coming in) */
      /* (each line at the door eased onto its speaker from the close place, never back across the room) */
      const talk = (key, who) => { if (T[key] == null || T[key] - 0.15 < T.morning + 1.65) return; keys.push(keyAt(T[key] - 0.15, 'door', doorClose, headOfN(who, 0.02), { fp: 44, fd: 37 })); };
      if (k === 'A') { talk('ly54A2', 'lily'); talk('ry54A3', 'ryan'); }
      if (k === 'B') { talk('ly54B1', 'lily'); talk('rs54B3', 'rose'); }
      if (k === 'C') { talk('ly54C2', 'lily'); }
      if (k === 'D') { talk('zv54D5', 'ryan'); }
      /* (v35.0: in B and C the lens began its way to where they will stand as soon as they had spoken, seven and ten seconds before the shot's end, and had the bare wall beside the door in the
         picture, Ryan cut by its edge, for two seconds before anybody came in. It stays with them now: on Lily's face as she comes in past his eyes, then on Ryan, who waits behind her in the doorway, and in with him) */
      const inAt = T[{ B: 'zv54B6', C: 'zv54C6' }[k]]; if (inAt != null) keys.push(keyAt(inAt + 1.2, 'door', doorClose, headOfN('lily', 0.02), { fp: 46, fd: 38 }), keyAt(inAt + 2.35, 'door', doorClose, headOfN('ryan', 0.02), { fp: 50, fd: 41 }), keyAt(inAt + 3.9, 'door', doorClose, headOfN('ryan', 0.02), { fp: 54, fd: 44 }));
      const long = inAt == null || inAt + 5.4 < T.altar - 1; if (inAt != null && long) keys.push(keyAt(inAt + 5.4, 'door', inEye, inTwo, { fp: 59, fd: 45 }));                 // (and on both, once he is there, where the shot is long enough)
      const twoAt = k === 'A' ? T.ry54A3 + 1.45 : k === 'D' ? T.zv54D5 + 3.4 : null; if (camera.aspect < 1 && twoAt && twoAt < T.altar - 1) keys.push(keyAt(twoAt, 'door', inEye, inTwo, { fp: 62, fd: 45 }));      // (on a phone the lens is there as they are: in A it is on Ryan's face as he speaks, and opens from him to the two of them)
      keys.push(keyAt(T.altar - 0.01, 'door', inEye, long ? inTwo : headOfN('ryan', 0.02), { fp: !long ? 56 : k === 'A' || k === 'D' ? 62 : 60, fd: 46 }));
      /* the altar: the bowl, the candle, the Buddha; a slow push in */
      const bowl = [HIS.altar.x + 0.2, HIS.altar.top + 0.08, HIS.altar.z - 0.03];
      keys.push(keyAt(T.altar, 'altar', [HX - 2.75, 1.42, 0.62], bowl, { cut: true, fp: 46, fd: 38 }));
      keys.push(keyAt(T.balcony - 0.01, 'altar', [HX - 3.2, 1.32, 0.48], bowl, { fp: 40, fd: 33 }));
      /* the balcony: from inside, through the open sliding door, Ryan on his stool with the city behind him */
      const S = MORNAT.stool, rHead = [S[0], 1.08, S[1]];
      /* (build 70's picture: from the room's middle Auntie Lily stood between the lens and him and the dipper hung in the air;
         build 72's, from inside by the glass: the glass door's dark frame over a third of the picture, the city out of it, Lily
         cut in half; build 73's, straight in front of him: the lens turned its back on the city and saw a blank parapet. He sits
         facing along the balcony (+x), the city off his right (+z): from in front of him on the room's side, looking back at him
         and out, his face three-quarter and the railing and the city behind him) */
      /* (R65, 16 Dec 2026: "Ryan's hands also clips through his thighs when seated down". His sitting take is Meshy's own and
         sinks both hands 11 to 12 cm into his thighs (people/RECORD.md), and no code bends a hand (R35 to R37 of episode 5
         chapter 1): the shot is fitted to the take (R17). From his seated eye's height, a longer lens on his face and
         shoulders with the city behind, aimed at his face (build 101's aim, past him toward the city, put him half out of a
         phone's frame at its right edge): the frame's foot 5 degrees above his hands on a phone, 8 on a desktop) */
      keys.push(keyAt(T.balcony, 'balcony', [S[0] + 1.3, 1.25, S[1] - 0.6], [S[0] - 0.02, 1.1, S[1] + 0.08], { cut: true, fp: 38, fd: 32 }));
      /* THE POUR IS HIS OWN, through his eyes: standing over Ryan at his left front and looking down on his head, the dipper
         in front of him (no hand: R17, a thing held may float as it is held), the water out of its lip onto Ryan's crown */
      /* (build 74's picture: from 0.4 m the vessel filled the frame and his head was a sliver at its corner. A step back, the bowl
         at the top of the frame, his head under it, the water between them) */
      /* (build 76's: from the room's side, looking that steeply down past the railing, the frame behind his head was the haze's
         flat wall where the ground twenty-six floors down should be. From the railing's side, looking down and in toward the
         room: his crown, the water falling onto it, his balcony's floor behind) */
      /* (build 77's: from above, his crown, the tiles round it and a pale bar by the post: a floor, a head and a strip of glass,
         no water read. Not through his eyes now: a close shot at Ryan's own height from his right front, his bowed head and face
         in it, the room's shade behind him, the water falling into the shot from the bowl above it (out of the frame, as the hands
         that pour stay out of it: R17), onto his crown and running down him. The lens is never on the balcony's open side, so
         the water is seen against the shade and not the bright sky) */
      const pourAt = [S[0] + 0.03, 1.13, S[1] - 0.02];
      keys.push(keyAt(T.balcony + 2.4, 'the water', [S[0] + 1.0, 1.24, S[1] + 0.52], pourAt, { cut: true, fp: 46, fd: 37 }));
      keys.push(keyAt(T.balcony + 6.4, 'the water', [S[0] + 0.8, 1.2, S[1] + 0.44], pourAt, { fp: 40, fd: 32 }));
      /* their words on the balcony: his face (seated, from his side), and him seen from where the Brother stands */
      /* (R65: from where the Brother stands, looking down on a seated man, a 52-degree lens took in his lap and both hands in it:
         a longer lens now, aimed a little above his head, the frame's foot clear of his hands) */
      const face = [S[0] + 0.85, 1.12, S[1] + 0.05], brother = [HX + 0.75, EYE, 2.45], brotherF = headOfN('ryan', 0.1);
      for (const key of Object.keys(T).filter(x => /^(ry|zv|ly)54[A-D]\d+$/.test(x) && T[x] > T.balcony + 6.5 && T[x] < (T.later != null ? T.later : T.black)).sort((a, b) => T[a] - T[b]))
        keys.push(/^ry54/.test(key) ? keyAt(T[key] - 0.1, 'his face', face, ryanF, { cut: true, fp: 42, fd: 35 }) : keyAt(T[key] - 0.1, 'the brother', brother, brotherF, { cut: true, fp: 38, fd: 32 }));
      /* later: the door again (they go), then the light on the balcony for his last thoughts; D's later is the late light */
      if (T.later != null) {
        if (k === 'D') { keys.push(keyAt(T.later, 'late light', [HX + 1.1, EYE, 0.6], [S[0], 0.7, S[1]], { cut: true, fp: 58, fd: 48 })); }
        else { keys.push(keyAt(T.later, 'door', doorEye, doorAt, { cut: true, fp: 56, fd: 46 }));
          keys.push(keyAt(T.later + 5.0, 'the glass', [HX - 1.0, EYE, -0.6], [HX + 0.2, 1.4, 6.0], { cut: true, fp: 62, fd: 52 })); }
      }
      return keys;
    }
    /* THE MORNING AS THE FILM'S CLOCK HAS IT: who stands where, the door open, the sliding door open, the pour */
    const POUR = { at: 2.9, secs: 4.2 };
    /* THE TORCH IN THE MORNING (build 77's pictures: the night's torch on his eyes still threw a hard round spot of light on
       the wall behind his altar and beside his door, in full daylight): put away from the morning's first frame, given back
       when the film ends or a seek goes back before the morning, and only if the morning put it away */
    let torchAway = false;
    function morningTorch(away) {
      if (!kit || !kit.torchOn || !kit.torchIsOn) return;
      if (away) { if (kit.torchIsOn()) { kit.torchOn(false); torchAway = true; } }
      else if (torchAway) { torchAway = false; kit.torchOn(true); }
    }
    /* THROUGH THE DOORWAY (R65, 16 Dec 2026: "At the ending cutscene, back at the house, ryan clips through the wall when
       entering the house". Each walked a straight line from the corridor to his place in the room, and Ryan's (and Uncle
       Benny's, and Auntie Rose's) went through the wall beside the door, the opening x HX-4.2..-3.4. Now each comes to the
       opening's front, inside its jambs, through its middle, then to his place; one after another, the nearest the door first, at
       a walk; and out the same way) */
    /* (v35.0, the motion check, 176 faults of the four mornings: each of them turned round half a circle in 0.4 to 0.6 s (up to 706 degrees a second), jumped by up to 15 cm where the standing take's
       clock was changed as the walk began and as it ended, and went by each other at 0.32 to 0.38 m. The ways are journeys now (c_yfilm.js): the body comes round before it goes, the legs go as the
       ground asks, and each waits for the one before to be through the door (DOOR_NEXT) and has room (0.45 m at the least, middle to middle, whoever stands or walks). As they leave, the lens finds them standing, and one after another they turn and go) */
    const DOORIN = [HX - 3.8, -2.25], DOOR_V = 0.95, DOOR_ROOM = 0.45, DOOR_NEXT = 1.05, DOOR_FIRST = ['lily', 'ryan', 'rose', 'meiling', 'benny'], MWAYS = new WeakMap();
    function morningWays(k, T) {
      if (MWAYS.has(T)) return MWAYS.get(T);
      const atDoor = END_AT_DOOR[k], names = DOOR_FIRST.filter(n => atDoor.includes(n)), comeIn = T[{ A: 'zv54A7', B: 'zv54B6', C: 'zv54C6', D: 'zv54D5' }[k]], later = T.later != null ? T.later : T.black;
      /* "Come in" (the line that says it, or two seconds before the altar): the door group walks a step inside */
      const tIn = comeIn != null ? comeIn + 1.2 : T.altar - 3;
      const go = (n, j, a, way, b, turn, t0) => journey(n, { at: [a[0], a[1]], ry: a[2], from: t0, to: t0 + 11, off: atDoor.indexOf(n) * 0.4, beat: 0.15 + 0.5 * (j % 2),
        acts: [{ t: t0, go: way.concat([[b[0], b[1]]]), v: Math.min(DOOR_V, 0.92 * GAIT54[n].w.pace), up: 0.6, down: 0.8, then: turn }] });
      const W = { in: waysApart(names.map((n, j) => go(n, j, MORNAT.door[n], MORNAT.via[n], MORNAT.inside[n], MORNAT.inside[n][2], tIn + DOOR_NEXT * j)), DOOR_ROOM, tIn + 14, 'ending ' + k + ', coming in'),
        out: k === 'D' ? null : waysApart(names.map((n, j) => go(n, j, MORNAT.leave[n], MORNAT.out0[n].concat([DOORIN], MORNAT.out1[n]), MORNAT.out[n], Math.PI / 2, later + 0.25 + 0.7 * j)), DOOR_ROOM, later + 12, 'ending ' + k + ', going') };
      MWAYS.set(T, W); return W;
    }
    function morningFrame(k, T, t) {
      morningTorch(true);
      /* (the bowl is taken from his altar out to Ryan: build 78's pour had it still full on the altar behind him) */
      if (things.mrnBowl) things.mrnBowl.visible = t < T.balcony;       // (until the cut itself: a twentieth of a second before it, it was gone from the altar for the shot's last picture)
      MRN.flame.visible = true; MRN.flame.position.set(MRN.FLAME[0] + 0.0012 * Math.sin(t * 23.0), MRN.FLAME[1], MRN.FLAME[2]);
      MRN.flame.scale.set(0.02, 0.042 * (1 + 0.1 * Math.sin(t * 17.3) + 0.05 * Math.sin(t * 31.7)), 1);
      const atDoor = END_AT_DOOR[k], later = T.later != null ? T.later : T.black, onBalc = t >= T.balcony && t < later;
      for (const n of NINE) if (!atDoor.includes(n)) hideF(cast[n]);
      /* the front door open from the morning's first frame until they have gone; the glass slid open on the balcony. (R65: it
         shut at later + 4, inside the shot that watches them go and with the last of them still in the doorway: now on the
         cut to the glass, at later + 5, a shot that cannot see it (v24.12)) */
      const doorOpen = t < (k === 'D' ? later : later + 5.05) ? 1 : 0;
      if (things.hisDoorPivot) things.hisDoorPivot.rotation.y = -95 * DEG * doorOpen;
      if (things.hisDoorSolid) things.hisDoorSolid.position.y = doorOpen ? -5 : 1.05;
      if (things.balconySlide) things.balconySlide.position.x = t >= T.balcony - 0.2 ? -0.72 : 0;
      const W = morningWays(k, T);
      atDoor.forEach((n, i) => { const P = cast[n]; if (!P) return;
        if (n === 'ryan' && onBalc) { const S = MORNAT.stool; standF(P, S[0], S[1], S[2], t, (ROLES.ryan.use && ROLES.ryan.use.sit) || 'Chair_Sit_Idle_M'); if (P.group) P.group.position.y = -0.05; return; }
        if (onBalc && MORNAT.watch[n]) { const q = MORNAT.watch[n]; standF(P, q[0], q[1], q[2], t + i * 0.3); return; }
        /* (later: they go out of the door, the first in the first out) */
        journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });
      morningPour(k, T, t);
    }
    /* his crown: where the head bone is and the way its own up points (the doze take bows him), 0.17 m along it */
    const _crQ = new THREE.Quaternion(), _crU = new THREE.Vector3();
    function crownOf(S) {
      const P = cast.ryan;
      if (P && P.ready && P.head && P.group && P.group.visible) { P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(_mh); P.head.getWorldQuaternion(_crQ);
        _crU.set(0, 1, 0).applyQuaternion(_crQ); if (_crU.y < 0.3) _crU.set(0, 1, 0); return [_mh.x + _crU.x * 0.17, _mh.y + _crU.y * 0.17, _mh.z + _crU.z * 0.17]; }
      return [S[0], 1.17, S[1]];
    }
    /* THE POUR, by the film's clock: the stool there while Ryan is on the balcony; the dipper over his head tips and pours
       (POUR.at into the balcony's beat, for POUR.secs), the stream from its lip to his crown, the splash off him, the floor
       darkening under him; D's late light: the floor already wet, nothing poured */
    function morningPour(k, T, t) {
      const later = T.later != null ? T.later : T.black, onBalc = t >= T.balcony && (t < later || k === 'D');
      const S = MORNAT.stool, M0 = MRN;
      M0.stool.visible = onBalc; if (onBalc) { M0.stool.position.set(S[0], -0.05, S[1]); M0.stool.rotation.y = S[2]; }
      /* (the dipper only in the shot through his eyes: it comes into it there, tips, pours, and goes with the shot) */
      const u = (t - T.balcony - POUR.at) / POUR.secs, pouring = onBalc && u >= -0.12 && u <= 1.25 && !(k === 'D' && t >= later);
      /* (build 75's picture: the altar's bowl held 0.6 m from the lens read as a large white disc round his head, and no water
         was seen. The vessel stays above the frame, as hands that pour stay out of it (R17): the water falls into the shot from
         over his eyes onto Ryan's crown; the bowl was seen full on his altar the shot before) */
      M0.dipper.visible = false;
      /* (his crown where the take holds his head: the head bone and its own up, 0.17 m along it; else the stool's) */
      const head = crownOf(S);
      const DIP = [head[0] + 0.16, head[1] + 0.27, head[2] - 0.08];
      if (pouring) { const tip = smo(c01((u + 0.12) / 0.3)) - smo(c01((u - 1.0) / 0.25)); M0.dipper.position.set(DIP[0], DIP[1], DIP[2]); M0.dipper.rotation.set(0, Math.PI, -0.15 - 1.55 * tip); }
      const flow = pouring ? c01(u / 0.12) * c01((1.05 - u) / 0.12) : 0;
      M0.stream.visible = flow > 0.01; M0.stream.material.opacity = 0.9 * flow;
      if (M0.stream.visible) { const top = 2.05, bot = head[1] + 0.005; M0.stream.position.set(head[0] + 0.004 * Math.sin(t * 7.0), (top + bot) / 2, head[2]); M0.stream.scale.set((0.024 + 0.008 * flow) * (1 + 0.12 * Math.sin(t * 13.0)), top - bot, 1);
        camera.getWorldPosition(_mh); M0.stream.rotation.set(0, Math.atan2(_mh.x - M0.stream.position.x, _mh.z - M0.stream.position.z), 0); M0.stream.material.map.offset.y = (t * 2.6) % 1; }
      M0.drops.forEach((d) => { const per = 0.62, a = ((t - T.balcony - POUR.at) / per + d.ph) % 1, age = a * per, live = flow > 0.05 && age >= 0;
        d.sp.visible = live; if (!live) return; const x = head[0] + d.dx * age * 0.9, z = head[2] + d.dz * age * 0.9, y = head[1] + 0.02 + d.up * age - 4.9 * age * age;
        /* (small and clear: build 74's white dots in the air) */
        d.sp.position.set(x, Math.max(-0.04, y), z); d.sp.scale.setScalar(0.012 + 0.008 * (1 - a)); d.sp.material.opacity = 0.7 * (1 - a) * flow; });
      /* the water running down him: each drop over his head from the crown (a sphere of 0.125 m under it), down his brow or his
         side as its own line goes, then off him and down */
      const runK = pouring ? c01((u + 0.05) / 0.2) * c01((1.25 - u) / 0.2) : 0;
      M0.runs.forEach((r) => { const a = ((t - T.balcony - POUR.at) / r.per + r.ph) % 1, live = runK > 0.02 && t - T.balcony - POUR.at >= 0;
        r.sp.visible = live; if (!live) return;
        const R = 0.135, cx = head[0], cy = head[1] - R, cz = head[2], th = Math.min(1.75, a * 2.6), dx = Math.cos(r.phi), dz = Math.sin(r.phi);
        let x = cx + R * Math.sin(th) * dx, y = cy + R * Math.cos(th), z = cz + R * Math.sin(th) * dz;
        if (a * 2.6 > 1.75) { const f = (a * 2.6 - 1.75) / 2.6 * r.per; y -= 4.9 * f * f; x += dx * 0.05 * f; z += dz * 0.05 * f; }
        r.sp.position.set(x, Math.max(-0.04, y), z); r.sp.scale.setScalar(0.011 + 0.003 * Math.sin(a * 9.0)); r.sp.material.opacity = 0.85 * runK * (a < 0.9 ? 1 : (1 - a) * 10); });
      const wetK = !onBalc ? 0 : (k === 'D' && t >= later) ? 0.9 : c01((t - T.balcony - POUR.at) / (POUR.secs + 1.5));
      M0.wet.visible = wetK > 0.01; M0.wet.material.opacity = 0.55 * wetK; if (M0.wet.visible) { M0.wet.position.set(S[0], -0.047, S[1]); M0.wet.scale.setScalar(0.4 + 0.6 * wetK); }
    }
    function morningOff() {
      MRN.stool.visible = false; MRN.dipper.visible = false; MRN.stream.visible = false; MRN.wet.visible = false; for (const d of MRN.drops) d.sp.visible = false;
      for (const r of MRN.runs) r.sp.visible = false; MRN.flame.visible = false; morningTorch(false); if (things.mrnBowl) things.mrnBowl.visible = true;
      if (things.hisDoorPivot) things.hisDoorPivot.rotation.y = 0; if (things.hisDoorSolid) things.hisDoorSolid.position.y = 1.05;
      if (things.balconySlide) things.balconySlide.position.x = 0;
    }
