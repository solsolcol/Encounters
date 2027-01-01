  /* ============================================================== THE FILM
     ~62 s, his own voice over five memories and then the wat: the camp gate
     the day he left NS, the office at night, the warehouse of his own boxes,
     the desk and the amulet by one candle, the plane window at dawn — and the
     temple gate, walked through, to where play begins. Each memory is cut to
     the next through a short dip to black. `e3film` runs under the whole of
     it and turns Thai as he arrives. */
  function intro(c, s, api) {
    const { step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, armR, tr } = api;
    const F = stage.film, P = F.P;
    const at = (o, x, y, z) => ({ x: o.x + x, y, z: o.z + z });

    step(0, () => { if (api.kit) api.kit.daylight(F.ORD_DAY, 0); armR.visible = false; F.boom.rotation.z = 0; if (F.amuletSpin()) F.amuletSpin().rotation.y = 0.3; });
    fade(0.0, 0.0, 1, 1);
    sfx(0.2, 'e3film', 0.85);

    // 1 · THE CAMP GATE, the day he walked out (0 – 9.4)
    fade(0.5, 2.5, 1, 0);
    camTo(0.0, 9.4, at(P.ord, 0, 1.62, 7.5), at(P.ord, 0.2, 1.62, -3.5), rawK);
    yawTo(0.0, 9.4, faceFrom(P.ord.x, P.ord.z + 7.5, P.ord.x + 0.6, P.ord.z - 20), faceFrom(P.ord.x + 0.2, P.ord.z - 3.5, P.ord.x - 0.8, P.ord.z - 20), rawK);
    pitchTo(0.0, 3.0, 0.02, 0.05, smoothK);
    sfx(0.9, 'boomgate', 0.8);
    tr(1.3, 4.3, k => { F.boom.rotation.z = -1.32 * k; }, smoothK);
    sfx(2.6, 'z1pro1');                               // 6.27 s → 8.87, under the dip (v18.6, Brian)
    fade(8.7, 9.4, 0, 1);
    step(9.4, () => { if (api.kit) api.kit.daylight(null, 0); });      // (v35.0: the day of that road is its own)

    // 2 · THE OFFICE AT NIGHT (9.4 – 19.4)
    const HD = at(P.off, 1.3, 1.0, 0);
    fade(9.6, 10.6, 1, 0);
    camTo(9.4, 19.4, at(P.off, 4.8, 1.55, 3.9), at(P.off, 1.95, 1.22, 1.15), smoothK);
    yawTo(9.4, 19.4, faceFrom(P.off.x + 4.8, P.off.z + 3.9, HD.x, HD.z - 0.4), faceFrom(P.off.x + 1.95, P.off.z + 1.15, HD.x - 0.05, HD.z - 0.25), smoothK);
    pitchTo(9.4, 19.4, -0.10, -0.16, smoothK);
    tr(9.4, 19.4, k => { F.root.userData.code.at = k * 10; });      /* (what stands on his screens goes by the film's clock) */
    sfx(9.7, 'officehum', 0.55);
    sfx(10.3, 'keytype', 0.55);
    sfx(11.0, 'z1pro2');                              // 4.91 s → 15.91
    sfx(15.4, 'keytype', 0.4);
    fade(18.7, 19.4, 0, 1);

    // 3 · THE CAMERA BUSINESS (19.4 – 33.6), v19.0: one slow pan along the
    // table — over the cameras he sells, left to right, and onto the laptop,
    // where the orders climb while he says he wanted it to do better
    fade(19.6, 20.5, 1, 0);
    tr(19.4, 33.6, k => {
      const e = k * k * (3 - 2 * k) * 0.85 + k * 0.15;          // eased, and never quite still
      const x = P.ware.x - 0.78 + e * 1.02, y = 0.95 + e * 0.07, z = P.ware.z + 0.56 - e * 0.04;
      // it ends ON the laptop's screen (its middle, measured: the lid stands 0.12 m behind the base's centre) — on a phone, aimed at the base, the screen was half out of frame
      const tx = P.ware.x - 0.62 + e * 0.99, ty = 0.79 + e * 0.14, tz = P.ware.z + 0.18 - e * 0.43;
      api.yaw.position.set(x, y, z);
      api.yaw.rotation.y = faceFrom(x, z, tx, tz);
      api.pitch.rotation.x = -Math.atan2(y - ty, Math.hypot(x - tx, z - tz));
    }, rawK);
    sfx(19.8, 'wareamb', 0.6);
    sfx(20.4, 'taperip', 0.7);
    sfx(20.3, 'z1pro3');                              // 6.92 s → 27.22 (v18.6: 20.6 → 20.3, Brian's take is longer)
    tr(19.4, 33.6, k => { F.root.userData.chart.at = 0.15 + k * 0.85; });
    sfx(24.2, 'orderchime', 0.45);
    sfx(27.6, 'z1pro4');                              // 6.19 s → 33.79, under the dip (v18.6: 26.8 → 27.6, clear of z1pro3)
    sfx(28.6, 'orderchime', 0.55);
    sfx(30.6, 'orderchime', 0.6);
    sfx(31.8, 'orderchime', 0.65);
    fade(32.9, 33.6, 0, 1);

    // 4 · THE DESK AT NIGHT, AND THE AMULET (33.6 – 42.4): one candle, a slow circle
    const AM = at(P.desk, -0.02, 0.76, 0.02);
    fade(33.8, 35.0, 1, 0);
    sfx(33.9, 'candlelit', 0.7);
    tr(33.6, 42.4, k => {
      // close on it: 32 cm out to 19, the lens coming down toward the cloth
      const a = 0.9 - k * 0.9, r = 0.30 - k * 0.16;
      const x = AM.x + Math.sin(a) * r, z = AM.z + Math.cos(a) * r, y = 0.98 - k * 0.1;
      api.yaw.position.set(x, y, z);
      api.yaw.rotation.y = faceFrom(x, z, AM.x, AM.z);
      api.pitch.rotation.x = -Math.atan2(y - AM.y, Math.hypot(x - AM.x, z - AM.z));
    }, rawK);
    tr(33.6, 42.4, k => { const g = F.amuletSpin(); if (g) g.rotation.y = 0.3 + k * 0.9; }, smoothK);
    sfx(35.0, 'z1pro5');                              // 5.56 s → 40.56
    fade(41.7, 42.4, 0, 1);

    // 5 · THE PLANE WINDOW AT DAWN (42.4 – 50.2)
    fade(42.6, 43.6, 1, 0);
    /* v19.0: from his own seat in Chad's cabin — first down the cabin at the
       rows ahead (the passengers over their seat backs, the line of windows),
       then turning to his own window and pushing in on it, the way it always
       ended: the wing below, the cloud sea, the sun */
    camTo(42.4, 44.8, at(P.plane, 0.16, 1.43, -0.34), at(P.plane, 0.20, 1.43, -0.30), smoothK);
    yawTo(42.4, 44.8, faceFrom(P.plane.x + 0.16, P.plane.z - 0.34, P.plane.x + 0.55, P.plane.z + 3.2), faceFrom(P.plane.x + 0.2, P.plane.z - 0.3, P.plane.x + 0.9, P.plane.z + 3.0), smoothK);
    pitchTo(42.4, 44.8, -0.10, -0.10, smoothK);
    camTo(44.8, 50.2, at(P.plane, 0.20, 1.43, -0.30), at(P.plane, 0.44, 1.36, -0.04), smoothK);
    yawTo(44.8, 50.2, faceFrom(P.plane.x + 0.2, P.plane.z - 0.3, P.plane.x + 0.9, P.plane.z + 3.0), faceFrom(P.plane.x + 0.44, P.plane.z - 0.04, P.plane.x + 3, P.plane.z + 0.35), smoothK);
    pitchTo(44.8, 50.2, -0.10, -0.08, smoothK);   // level-ish: the sky and the sun in the window (at -0.26 it was all cloud sea)
    tr(42.4, 50.2, k => { api.yaw.position.y += Math.sin(k * 40) * 0.0012; });
    sfx(42.5, 'cabinhum', 0.6);
    sfx(43.3, 'seatchime', 0.5);
    sfx(44.0, 'z1pro6');                              // 5.41 s → 49.41
    fade(49.5, 50.2, 0, 1);

    // 6 · THE WAT, at dawn: through the gate, to where play begins (50.2 – 62)
    step(50.2, () => { armR.visible = false; });
    fade(50.5, 52.4, 1, 0);
    sfx(50.3, 'watamb', 0.7);
    sfx(50.6, 'e3chant', 0.45);
    camTo(50.2, 60.4, { x: 0.2, y: 1.62, z: 26.0 }, { x: 0, y: 1.62, z: 12.4 }, smoothK);
    yawTo(50.2, 60.4, faceFrom(0.2, 26, 0.6, 0), 0, smoothK);
    /* v16.9: tilted UP through the gate — the temple is twice the old sala's
       height (its spire is 21 m), and at 0.10 → 0.02 the gate and then the
       frame's top cut it in half */
    pitchTo(50.2, 56.0, 0.26, 0.30, smoothK);
    pitchTo(56.0, 60.4, 0.30, 0.24, smoothK);
    sfx(53.2, 'e3bell', 0.55);
    fade(60.2, 61.9, 0, 1);
    step(62.0, () => { armR.visible = true; });
    c.endFade = 1;
    c.keepFade = true;
  }

