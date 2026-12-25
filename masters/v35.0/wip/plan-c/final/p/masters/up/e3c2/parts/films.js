  /* ============================================================== THE FILM
     ~55 s, his own voice over four memories and then the hall's doors: the
     second yant going in, letter by letter under the needle; his business,
     bigger, on chapter 1's table; his own hand lifting off his knee in Ma's
     flat before the home altar while the chant plays on his phone; his hands
     coming apart on this hall's floor, alone, and snapping back — and the
     ordination hall at dusk, him walking up to it by himself. `e3film2`
     runs under it all. */
  function intro(c, s, api) {
    const { step, sfx, sfxFade, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, armR, handsRoot, tr, lens, CAM_FOV } = api;
    const F = stage.film, P = F.P;
    const at = (o, x, y, z) => ({ x: o.x + x, y, z: o.z + z });
    step(0, () => { handsRoot.visible = false; });
    fade(0.0, 0.0, 1, 1);
    sfx(0.2, 'e3film2', 0.85);

    // 1 · THE SECOND YANT (0 – 10): skin filling the frame, the needle, one letter after another
    fade(0.6, 2.2, 1, 0);
    /* v19.5: a MACRO — the lens 0.16 m off the skin at 16°, closing to 0.145
       at 13.5°, tilted a little down and drifting down the column with the
       needle (two rows in ten seconds), so the letter going in is always in
       the middle of a phone's frame. The lens is handed back at 10.0 by a
       second track pushed AFTER (a passed track re-applies every frame: the
       v6.12 leak would hold 13.5° through the rest of the film). */
    const MC = MACRO, mcos = Math.cos(MC.tilt), msin = Math.sin(MC.tilt);
    /* the lens follows the letter being written: on the first, across to the
       second while the first's last pokes land, on to the third (a straight
       drift left each letter a third of the frame off centre at its end) */
    const macroCam = (t, yy) => { const d = MC.d0 + (MC.d1 - MC.d0) * t / 10; return at(P.yant, 0.0015 - 0.0025 * t / 10, yy + d * msin, d * mcos); };
    const MCY = [[0.0, MC.y + 0.003], [2.0, MC.y - 0.001], [4.2, MC.y - MC.step], [6.4, MC.y - 2 * MC.step], [10.0, MC.y - 2 * MC.step - 0.004]];
    for (let i = 0; i < MCY.length - 1; i++) camTo(MCY[i][0], MCY[i + 1][0], macroCam(MCY[i][0], MCY[i][1]), macroCam(MCY[i + 1][0], MCY[i + 1][1]), i === MCY.length - 2 ? rawK : smoothK);
    yawTo(0.0, 10.0, 0, 0, rawK);
    pitchTo(0.0, 10.0, -MC.tilt, -MC.tilt, rawK);
    lens(0.0, 10.0, MC.fov0, MC.fov1, smoothK);
    lens(10.0, 10.0, CAM_FOV, CAM_FOV);
    tr(0.0, 10.0, (k, t) => F.yantAt(t), rawK);       // the ink and the needle: a pure function of the clock
    for (const t of YANT_TAPS) sfx(t, 'yantap', 0.5);
    sfx(2.2, 'z2pro1');                               // 5.64 s → 7.84
    fade(9.3, 10.0, 0, 1);

    // 2 · HIS BUSINESS, BIGGER (10 – 20.5): the table, the cameras he sells, the orders climbing
    fade(10.2, 11.2, 1, 0);
    /* v19.5: chapter 1's pan, his business alone — left to right low over
       the rows of cameras and onto the laptop's screen, where the orders
       climb while he says it was bigger now (chapter 1's numbers: it ends
       on the screen's middle, the lid 0.12 m behind the base's centre) */
    tr(10.0, 20.5, k => {
      const e = k * k * (3 - 2 * k) * 0.85 + k * 0.15;          // eased, and never quite still
      const x = P.biz.x - 0.78 + e * 1.02, y = 0.95 + e * 0.07, z = P.biz.z + 0.56 - e * 0.04;
      const tx = P.biz.x - 0.62 + e * 0.99, ty = 0.79 + e * 0.14, tz = P.biz.z + 0.18 - e * 0.43;
      api.yaw.position.set(x, y, z);
      api.yaw.rotation.y = faceFrom(x, z, tx, tz);
      api.pitch.rotation.x = -Math.atan2(y - ty, Math.hypot(x - tx, z - tz));
    }, rawK);
    tr(10.0, 20.5, k => F.chartAt(0.15 + k * 0.85), rawK);
    // (the office's room tone and the van's door went with the office: chapter 1's sounds for chapter 1's table)
    sfx(10.3, 'wareamb', 0.6);
    sfx(10.9, 'taperip', 0.6);
    sfx(11.2, 'z2pro2');                              // 6.84 s → 18.04
    sfx(13.6, 'orderchime', 0.45);                    // the orders coming in faster
    sfx(16.4, 'orderchime', 0.55);
    sfx(18.4, 'orderchime', 0.6);
    sfx(19.4, 'orderchime', 0.65);
    fade(19.8, 20.5, 0, 1);

    /* v19.5 · 3 · MA'S FLAT, IN CHAPTER 4'S OWN EVENING: its daylight (sky,
       fog, the three lights, the hands' rig) swapped in for the shot and
       handed back at 35.6 — STEPS, not tracks (a passed track re-applies every
       frame: it would hold the flat's light over the hall), and a skip runs
       both in order. The key is ch4's at 0.15: there is no shadow map 300 m
       out, so its dusk would come through the walls. */
    const FLAT_EVE = {
      stops: [[0.00, '#e08a4e'], [0.16, '#b45f4c'], [0.34, '#7e4a5e'], [0.58, '#453360'], [0.80, '#2a2547'], [1.00, '#191c33']],
      bg: 0x2a2547, fog: [0x372f4e, 0.010], hemi: [0x8a7bb0, 0x3a3226, 0.50], key: [0xff9a5e, 0.15, -20, 3, -8], fill: [0x5a6a9c, 0.20],
      stars: 0.35, moon: 0, sun: 0, clouds: 0.35, vmHemi: [0xc9b8d8, 0x4a4034, 0.60], vmKey: [0xffd9a8, 0.55] };
    step(20.5, () => { if (api.kit && api.kit.daylight) api.kit.daylight(FLAT_EVE, 0); });
    step(35.6, () => { if (api.kit && api.kit.daylight) api.kit.daylight(null, 0); });
    /* the hands in the flat's light: chapter 4's rig, and the altar bulb's
       warmth on them (2 m off — chapter 4's own falloff); the chapter's own
       rig back from the temple floor on (a later track wins; a skip applies both) */
    const VMD = DATA.daylight;
    tr(20.5, 35.6, (k, t) => { api.vmHemi.color.setHex(0xc9b8d8); api.vmHemi.groundColor.setHex(0x4a4034); api.vmHemi.intensity = 0.52; api.vmKey.color.setHex(0xffd9a8); api.vmKey.intensity = 0.55;
                               if (api.vmFire) api.vmFire.intensity = 2.4 * 0.515 * (0.82 + Math.sin(t * 11.3) * 0.12); }, rawK);
    tr(35.6, 55.2, () => { api.vmHemi.color.setHex(VMD.vmHemi[0]); api.vmHemi.groundColor.setHex(VMD.vmHemi[1]); api.vmHemi.intensity = VMD.vmHemi[2]; api.vmKey.color.setHex(VMD.vmKey[0]); api.vmKey.intensity = VMD.vmKey[1];
                           if (api.vmFire) api.vmFire.intensity = 0; }, rawK);
    // 3 · MA'S FLAT AT NIGHT (20.5 – 35.6): the altar before him, the chant on his phone, and his hand lifts
    /* the hand RESTS (v19.2: fingers together, part-way to the prayer hand),
       on his crossed legs on the floor; the lens sits on chapter 5's altar
       axis at a seated eye, the cabinet's lamp and oranges at the top of the
       frame, and rises with the hand onto the whole altar */
    const RELAX = 0.85, FC = F.FLATCAM, FY = F.flatYaw;
    step(20.5, () => { handsRoot.visible = true; armR.visible = true; });
    tr(20.5, 25.5, () => { api.handsPose(0, 0, { from: 'rest', relax: RELAX }); }, rawK);
    fade(20.7, 21.8, 1, 0);
    camTo(20.5, 35.6, at(P.flat, FC.x, FC.y, FC.z), at(P.flat, FC.x - 0.07, FC.y - 0.01, FC.z - 0.08), smoothK);
    yawTo(20.5, 21.0, FY, FY, rawK);
    pitchTo(20.5, 25.5, -0.52, -0.52, smoothK);
    sfx(20.6, 'flatnight', 0.9);                      // the flat at night, and the chant on his phone in it
    sfx(21.8, 'z2pro3');                              // 5.72 s → 27.52
    /* v19.2: up through the whole of "Slow. Graceful. Like a Thevada's. And I
       wasn't doing it." — it dropped at 31.4, with two sentences still to
       say over a parked hand */
    tr(25.5, 33.9, (k, t) => { api.handsPose(0.85 * smooth(Math.min(1, (t - 25.5) / 5.9)), 0.8 + t * 0.62, { from: 'rest', relax: RELAX }); }, rawK);
    pitchTo(25.5, 30.2, -0.52, 0.03, smoothK);        // his eyes follow it up, onto the altar
    sfx(25.8, 'handsrise', 0.5);
    sfx(28.6, 'z2pro4');                              // 6.84 s → 35.44, under the dip
    sfx(34.0, 'handslip', 0.55);
    tr(33.9, 34.6, (k) => { api.handsPose(0.85 * (1 - smooth(k)), 0.8 + (33.9 + k * 0.7) * 0.62, { from: 'rest', relax: RELAX }); }, rawK);   // v19.2: the rise's own clock carried on (a new one jumped the hand 5 cm and 26° on the slip)
    /* and he holds it DOWN: pressed onto his leg, trembling, until it stops */
    tr(34.6, 35.6, (k, t) => {
      api.handsPose(0, 0, { from: 'rest', relax: RELAX });
      const q = 1 - smooth(Math.min(1, (t - 34.6) / 1.0));
      armR.position.y -= 0.022 * smooth(Math.min(1, (t - 34.6) / 0.35));
      armR.position.x += Math.sin(t * 37) * 0.0024 * q; armR.position.z += Math.sin(t * 29 + 1) * 0.0016 * q;
    }, rawK);
    pitchTo(34.0, 35.0, 0.03, -0.55, smoothK);
    fade(35.0, 35.6, 0, 1);

    // 4 · THE TEMPLE FLOOR (35.6 – 44.0): alone on his mat in this hall, the hands come apart, and snap back
    /* v19.5: in the chapter's own hall (Chad: "why not make it look like the
       actual temple interior of that chapter itself"), emptied for the shot
       ("Just have him solo") — a TRACK that answers the clock (a step could
       never be undone by a seek), the hall full again from 44.0 and on a skip */
    tr(35.6, 55.2, (k, t) => stage.solo(t < 44.0), rawK);
    /* v18.4: a TRACK, not a step — cineSeek re-applies every passed track
       every frame, so after a once-step here shot 3's hand would be written
       back over it */
    tr(35.6, 37.4, () => { api.handsPose(0, 0, { y: FLOOR_Y }); }, rawK);
    fade(35.8, 36.8, 1, 0);
    const PL = stage.PLACE, Y0 = faceFrom(PL.x, PL.z + 0.16, 0.0, stage.PED.z);
    camTo(35.6, 44.0, { x: PL.x, y: 0.98, z: PL.z + 0.16 }, { x: PL.x, y: 0.97, z: PL.z + 0.12 }, rawK);
    yawTo(35.6, 40.6, Y0, Y0, rawK);
    pitchTo(35.6, 37.0, -0.40, -0.34, smoothK);
    sfx(35.8, 'e3vesper', 0.32);
    sfx(36.4, 'z2pro5');                              // 4.75 s → 41.15
    tr(37.4, 40.2, (k) => { api.handsPose(0.6 * smooth(k), 1.0 + k * 2.2, { y: FLOOR_Y }); }, rawK);
    sfx(37.6, 'handsrise', 0.45);
    tr(40.2, 40.5, (k) => { api.handsPose(0.6 * (1 - k), 3.2, { y: FLOOR_Y }); }, rawK);
    sfx(40.25, 'handslip', 0.8);
    /* he glances left, then right, along the empty rows: did anyone see? */
    yawTo(40.6, 41.6, Y0, Y0 + 0.85, smoothK);
    pitchTo(40.6, 41.4, -0.34, -0.42, smoothK);
    yawTo(41.7, 42.8, Y0 + 0.85, Y0 - 0.85, smoothK);
    yawTo(42.9, 43.6, Y0 - 0.85, Y0, smoothK);
    pitchTo(42.9, 43.6, -0.42, -0.34, smoothK);
    fade(43.4, 44.0, 0, 1);
    /* (v19.2: ONE chant carries across the cut — the floor's cue runs 28 s,
       to 63.8, and goes down with the doors' fade) */

    // 5 · THE HALL'S DOORS AT DUSK (44.0 – 55.2): he walks up to them alone
    /* v19.5 (Chad: "no need to have other people also walking in to the
       temple. Just have the player walking in by himself"): one walk, at a
       walk's pace, up the courtyard path, up the flight between the nagas,
       across the porch to the threshold — the eye on the treads' own ramp
       (the porch is 1.4 m over the yard), the lens on the doorway and the
       nave's Buddha through it, opening on the roofline against the dusk */
    step(44.0, () => { handsRoot.visible = false; });
    fade(44.2, 45.8, 1, 0);
    const WALK5 = [{ x: 0.3, z: 18.0 }, { x: 0.05, z: 9.3 }, { x: 0.0, z: 6.3 }, { x: 0.0, z: 2.9 }];
    const W5L = []; let w5tot = 0;
    for (let i = 1; i < WALK5.length; i++) { const d = Math.hypot(WALK5[i].x - WALK5[i - 1].x, WALK5[i].z - WALK5[i - 1].z); W5L.push(d); w5tot += d; }
    const eyeAt = (z) => 1.62 + Math.min(0, Math.max(-1.4, -0.15 - (z - 6.6) * (0.2 / 0.36)));
    // the pitch, by the clock: the roofline against the dusk, down onto the doors as he climbs, level into the nave
    const pitchNow = (t) => t < 49.0 ? 0.40 + (0.16 - 0.40) * smooth((t - 44.0) / 5.0) : t < 52.6 ? 0.16 + (0.03 - 0.16) * smooth((t - 49.0) / 3.6) : 0.03 - 0.06 * smooth(Math.min(1, (t - 52.6) / 2.4));
    tr(44.0, 55.0, (k, t) => {
      const e = k * k * (3 - 2 * k) * 0.35 + k * 0.65;          // walking already as the picture comes up, and slowing at the door
      let d = e * w5tot, i = 0;
      while (i < W5L.length - 1 && d > W5L[i]) { d -= W5L[i]; i++; }
      const a = WALK5[i], b = WALK5[i + 1], f = Math.min(1, d / W5L[i]);
      const x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f;
      api.yaw.position.set(x, eyeAt(z) + Math.abs(Math.sin(t * 5.4)) * 0.018 * (1 - smooth(Math.max(0, (t - 53.4) / 1.4))), z);
      /* and a look down to the left as he nears the flight, at the naga rearing at its foot (on a phone's
         narrow frame the flight's nagas are otherwise never seen) */
      const gl = Math.max(0, 1 - Math.abs(z - 12.6) / 2.6);
      api.yaw.rotation.y = faceFrom(x, z, 0, stage.PED.z) + 0.46 * smooth(gl);
      api.pitch.rotation.x = pitchNow(t) - 0.16 * smooth(gl);
    }, rawK);
    sfx(44.0, 'templedusk', 0.7);
    sfx(45.8, 'z2pro6');                              // 6.77 s → 52.57
    sfx(52.6, 'e3bell', 0.35);
    fade(53.6, 55.0, 0, 1);
    sfxFade(53.6, 55.0, 'e3vesper');                 // v18.5: the doors' chant and the dusk go down WITH the picture (they were cut at 55.1)
    sfxFade(53.6, 55.0, 'templedusk');
    step(55.1, () => { handsRoot.visible = true; armR.visible = true; });
    c.endFade = 1;
    c.keepFade = true;
  }

