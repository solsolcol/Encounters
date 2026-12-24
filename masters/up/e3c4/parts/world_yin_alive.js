    /* ---------------------------------------------------------- WORLD Y, alive
       Every moving thing in the shop on WALL time (the v7.4 law), in every state — a film shows the shop too. `k` is
       the shop's light (CP5's cold takes it down), `flameK` the candles', `redK` the altar's red, `smokeK` the joss's;
       nothing runs while he is in another world. */
    let yT = 0, tubeStut = 0;
    const _bm = new THREE.Matrix4();
    function yTick(wdt) {
      /* (v22.3, L8-3: World Y by z as well as x — the merit temple and the office stand 250 m off in z, and the beads,
         the curtain's wave and the escalator ran through both films; and the bead curtain, which is never frustum-
         culled — its instance matrices begin at the origin — is drawn only here, where it was drawn from every world) */
      const inYw = Math.abs(yaw.position.x) <= 60 && Math.abs(yaw.position.z) <= 60;
      if (yLive.beads && yLive.beads.red) yLive.beads.red.visible = yLive.beads.dark.visible = inYw;
      if (!inYw || wdt <= 0) return;
      yT += wdt;
      const L = yLive.k;
      // the tubes: steady, with the faint shimmer a fluorescent tube has (CP5a: they no longer stutter by
      // themselves — a working shop's lights work); the front fitting stutters only when the shop ANSWERS a look
      // (lookAnswer's bottles: on and off at sixteen a second for 0.9 s)
      let tk = 1;
      if (tubeStut > 0) { tubeStut -= wdt; tk = hash(Math.floor(yT * 16), 11) < 0.45 ? 0.12 : 1; }
      tk *= 0.97 + 0.03 * Math.sin(yT * 31);
      if (yLive.tube) yLive.tube.material.color.setRGB(0.06 + 0.87 * tk * L, 0.06 + 0.9 * tk * L, 0.07 + 0.93 * tk * L);
      for (const g of yLive.tubeGlow) g.material.opacity = g.userData.op * tk * L;
      { const t2 = 0.97 + 0.03 * Math.sin(yT * 29 + 1.3);
        if (yLive.tube2) yLive.tube2.material.color.setRGB(0.06 + 0.87 * t2 * L, 0.06 + 0.9 * t2 * L, 0.07 + 0.93 * t2 * L);
        for (const g of yLive.tubeGlow2 || []) g.material.opacity = g.userData.op * t2 * L; }
      // (CP5a: the corridor's far tube no longer dies down by itself; the corridor's fittings are steady)
      // the altar's red: a slow throb you only notice when it stops
      const rk = yLive.redK * (0.93 + 0.07 * Math.sin(yT * 0.9));
      for (const g of yLive.redGlow) g.material.opacity = g.userData.op * rk;
      if (yLive.bulb) yLive.bulb.material.color.setRGB(Math.min(1, rk), 0.165 * rk, 0.1 * rk);
      // the candles
      // (CP5: a candle guttering is a DIP that shrinks every flame for a moment and gives them back)
      yLive.flameDip = Math.max(0, (yLive.flameDip || 0) - wdt * 0.9);
      const gut = 1 - 0.7 * Math.sin(Math.PI * Math.min(1, yLive.flameDip)) * (0.6 + 0.4 * Math.sin(yT * 31));
      for (const f of yLive.flames) {
        if (!f.sprite) continue;
        const fl = 1 + 0.13 * Math.sin(yT * 9.1 + f.seed) + 0.07 * Math.sin(yT * 23.7 + f.seed * 2) + 0.05 * Math.sin(yT * 3.3 + f.seed);
        const fk = yLive.flameK * gut;
        f.sprite.scale.set(f.s * 0.5 * (0.92 + 0.08 * fl) * Math.max(0.15, fk), f.s * fl * fk, 1);
        f.sprite.position.set(f.x + Math.sin(yT * 2.1 + f.seed) * 0.0015, f.y + (fl - 1) * f.s * 0.3 * fk - (1 - fk) * f.s * 0.4, f.z);
        f.pool.material.opacity = f.pool.userData.op * (0.82 + 0.18 * fl) * fk;
      }
      if (yLive.girlFlower) yLive.girlFlower.material.opacity = yLive.girlFlower.userData.op * (0.8 + 0.2 * Math.sin(yT * 0.5)) * yLive.flameK;
      if (yLive.fan) yLive.fan.rot.rotation.y += yLive.fan.speed * yLive.fan.k * wdt;
      if (yLive.flags) for (const fl of yLive.flags) fl.f.rotation.x = Math.sin(yT * 0.9 + fl.seed) * 0.12 + Math.sin(yT * 2.3 + fl.seed * 2) * 0.03;
      // the bead curtain: each string a spring; his head and shoulders part them as he passes, a draught stirs them
      const B = yLive.beads;
      if (B && B.red) {
        if (!B.off) { B.off = new Float32Array(B.n); B.vel = new Float32Array(B.n); B.offZ = new Float32Array(B.n); B.velZ = new Float32Array(B.n); B.lastZ = yaw.position.z; }
        const px = yaw.position.x, pz = yaw.position.z, near = Math.max(0, 1 - Math.abs(pz - B.z) / 0.55);
        const vz = (pz - B.lastZ) / wdt; B.lastZ = pz;
        const stepX = (B.x1 - B.x0) / (B.n - 1);
        const sub = Math.max(1, Math.ceil(wdt / 0.02)), h = wdt / sub;
        let moved = 0, ri = 0, di = 0;
        for (let s = 0; s < B.n; s++) {
          const sx = B.x0 + s * stepX, dx = sx - px, w = near * Math.exp(-(dx * dx) / 0.05);
          const tx = (dx >= 0 ? 1 : -1) * 0.3 * w + Math.sin(yT * 0.8 + s * 0.7) * 0.006;
          const tz = THREE.MathUtils.clamp(vz * 0.12, -0.25, 0.25) * w;
          for (let q = 0; q < sub; q++) {
            B.vel[s] += ((tx - B.off[s]) * 38 - B.vel[s] * 6.5) * h; B.off[s] += B.vel[s] * h;
            B.velZ[s] += ((tz - B.offZ[s]) * 30 - B.velZ[s] * 5) * h; B.offZ[s] += B.velZ[s] * h;
          }
          moved += Math.abs(B.vel[s]) + Math.abs(B.velZ[s]);
          for (let k = 0; k < B.per; k++) {
            const f = Math.pow((k + 1) / B.per, 0.85), o = B.off[s] * f;
            _bm.makeTranslation(sx + o, B.top - (k + 0.5) * B.step + Math.abs(o) * 0.12, B.z + B.offZ[s] * f);
            if (k % 2 === 0) B.red.setMatrixAt(ri++, _bm); else B.dark.setMatrixAt(di++, _bm);
          }
        }
        B.red.instanceMatrix.needsUpdate = true; B.dark.instanceMatrix.needsUpdate = true;
        B.push = moved;                                  // CP5 rattles them by this
      }
      // CP10 · the escalator up out of the floor below, running (an UP escalator: its landing's blocker is the one way
      // nobody goes — down it); the opening film stands him on a step of it, at its own speed
      const ES = yLive.escalator;
      if (ES && ES.steps) {
        const L = ES.e0.distanceTo(ES.e1), sh = ((yT * ES.v) % (L / ES.nS)) / L;
        for (let k = 0; k < ES.nS; k++) {
          let u = (k + 0.5) / ES.nS + sh; if (u > 1) u -= 1;
          _bm.makeTranslation(ES.e0.x + (ES.e1.x - ES.e0.x) * u, ES.e0.y + (ES.e1.y - ES.e0.y) * u - 0.06, ES.z); ES.steps.setMatrixAt(k, _bm);
        }
        ES.steps.instanceMatrix.needsUpdate = true;
      }
      // the back room's curtain: a draught from behind it, and CP5's gust
      const C = yLive.curtain;
      if (C) {
        C.gust = Math.max(0, C.gust - wdt * 0.5);
        const pos = C.mesh.geometry.attributes.position, b = C.base;
        for (let i = 0; i < pos.count; i++) {
          const x0 = b[i * 3], hang = (C.h / 2 - b[i * 3 + 1]) / C.h;
          const wave = Math.sin(x0 * 9 + yT * 1.1) * 0.012 + Math.sin(x0 * 23 - yT * 1.9) * 0.005;
          pos.setZ(i, Math.sin(x0 * 30) * 0.012 + (wave + C.gust * 0.14 * (0.5 + 0.5 * Math.sin(yT * 3 + x0 * 4))) * hang);
        }
        pos.needsUpdate = true; C.mesh.geometry.computeVertexNormals();
      }
      // the dust, and the joss's smoke
      const Mo = yLive.motes;
      if (Mo) {
        const p = Mo.pts.geometry.attributes.position, b = Mo.base;
        for (let i = 0; i < Mo.n; i++) p.setXYZ(i, b[i * 3] + Math.sin(yT * 0.11 + i) * 0.25, b[i * 3 + 1] + Math.sin(yT * 0.07 + i * 2.1) * 0.18, b[i * 3 + 2] + Math.cos(yT * 0.09 + i * 1.3) * 0.25);
        p.needsUpdate = true;
      }
      for (const sm of yLive.smoke) {
        sm.t = (sm.t + wdt / 5.5) % 1;
        const t = sm.t, a = yLive.smokeAt;
        sm.sp.position.set(a.x + Math.sin(t * 5 + sm.k) * 0.04 * t, a.y + t * 0.95, a.z + Math.cos(t * 4 + sm.k) * 0.03 * t + t * 0.05);
        const sc = 0.05 + t * 0.32; sm.sp.scale.set(sc, sc, 1);
        sm.sp.material.opacity = Math.sin(Math.PI * t) * 0.22 * yLive.smokeK;
        sm.sp.material.rotation = t * 1.5 + sm.k;
      }
    }

