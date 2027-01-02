    /* ------------------------------------------------- the compound, alive (CP5): the water's ripples and its sky, the
       lightning in it, the standing fan, the TV under the house */
    function yardFrame(now) {
      if (worldOf(yaw.position.x) !== 'C') { yard.last = 0; return; }
      const dt = yard.last ? Math.min(0.1, Math.max(0, now - yard.last)) : 0; yard.last = now;
      yardHour();
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      for (const wm of yard.waterMats) {
        const U = wm.uniforms; U.uTime.value = now % 1000; U.uFlash.value = fl; U.uSkyK.value.copy(domeLive.tint);
        if (!U.uHas.value && domeLive.mat && domeLive.mat.map) { U.uSky.value = domeLive.mat.map; U.uHas.value = 1; }
      }
      if (yard.standFan) { const f = yard.standFan; f.blades.rotation.z += dt * 24; f.head.rotation.y = f.base + Math.sin(now * 0.45) * 0.7; }
      if (yard.tvMat) { const k = 0.55 + 0.25 * Math.sin(now * 3.1) * Math.sin(now * 1.7) + (Math.sin(now * 13) > 0.92 ? 0.3 : 0); yard.tvMat.color.setRGB(0.35 * k, 0.45 * k, 0.6 * k); }
      /* (v24.9) the door waits for Pong at the steps; if his walk has not ended 20 s after the order (a walk that never
         ticks), he is put there and the door opens — a safety net, never the normal path (he arrives in about 7 s) */
      /* (v24.24, L3-5: on the chapter clock — a tab hidden through his walk counted as twenty seconds of it) */
      if (phase === 'called' && !play.pongAtDoor && play.calledAt && dayClock.t - play.calledAt > 20) {
        const P = cast.pong;
        if (P && P.walk) personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry);
        pongAtSteps();
      }
    }
    /* the ground's height where the compound is not flat: the sala's floor and its two steps (v16.4's seam) */
    function groundAt(x, z) {
      if (x > 125 || x < -125) return 0;
      const SL = CMP.SALA;
      if (x > SL.x0 && x < SL.x1 && z > SL.z0 && z < SL.z1) return SL.floor;
      if (x > -1.1 && x < 1.1 && z >= SL.z1 && z < SL.z1 + 0.3) return 0.22;
      if (x > -1.1 && x < 1.1 && z >= SL.z1 + 0.3 && z < SL.z1 + 0.6) return 0.11;
      /* the receiving room's three steps and its floor (the cast walk up them and in; the player is kept off by the
         steps' own blocker and the room's walls, and goes in by the door's press) */
      const RX0 = CMP.ROOMX;
      if (x > 7.15 && x < 8.65 && z >= RX0.z1 && z < RX0.z1 + 0.9) return z < RX0.z1 + 0.3 ? RX0.base : z < RX0.z1 + 0.6 ? RX0.base * 2 / 3 : RX0.base / 3;
      if (x > RX0.x0 && x < RX0.x1 && z > RX0.z0 && z < RX0.z1) return RX0.base;
      return 0;
    }

    /* ------------------------------------------------- the room, alive (CP4) — it runs in the films as well as in play
       (updateNotes calls it before its play-only gate), and only while the lens is in World R */
    const _rv = new THREE.Vector3(), _rv2 = new THREE.Vector3();
    const roomCtl = {
      /* the tube: on, or dying — a tick, a buzz, three stutters, out (§4.5's lead-in) */
      tube(on, die) { room.tubeTo = on ? 1 : 0; room.tubeDie = !on && die ? wallNow() : 0; if (on) room.tubeDie = 0; },
      candles(on, secs = 0.8) { room.candleTo = on ? 1 : 0; room.candleSecs = Math.max(0.01, secs); },
      rain(k, secs = 2) { room.rainFrom = room.rainK; room.rainTo = Math.max(0, Math.min(1, k)); room.rainT0 = wallNow(); room.rainSecs = Math.max(0.01, secs); },
      breathe() { room.breathT = wallNow(); },
      gust() { room.gustT = wallNow(); },                      // (v24.5, L1-2: the curtain in the doorway, stirred)
      cup(i) { room.cupAt = i ? 1 : 0; const c = RMC.CUP[room.cupAt]; room.cup.position.set(c.x, RMC.LOWT.top, c.z); if (room.cupRing) room.cupRing.visible = !!room.cupAt; },
      /* the cloth lies differently (flash 3): turned half a fold and slid off the bowl's centre, so the brass rim shows
         on one side and the hem hangs lower on the other */
      clothShift(on) {
        /* (v24.39) the ghost jar lies turned the same way (its cloth's hanging corners where they were not); the state is
           kept, so a jar that lands after a resume into the storm's end lies as the room says */
        room.clothShifted = !!on;
        if (room.jar) { room.jar.rotation.y = on ? 0.45 : 0; room.jar.position.x = RMC.BOWL.x + (on ? 0.028 : 0); room.jar.position.z = RMC.BOWL.z + (on ? -0.012 : 0); }
        if (!room.cloth) return; room.cloth.rotation.y = on ? 0.45 : 0; room.cloth.position.x = RMC.BOWL.x + (on ? 0.028 : 0); room.cloth.position.z = RMC.BOWL.z + (on ? -0.012 : 0); },
      clock(run) { room.clockRun = !!run; },
      smoke(which, on) { const sp = room.smoke[which === 'altar' ? 0 : 1]; if (sp) sp.on = !!on; },
      /* the table's smoke turned to the bowl (the sign), or straight up with the fan's air (the storm has passed) */
      smokeStraight(on) { if (room.smoke[1]) room.smoke[1].on = !on; if (room.smoke[2]) room.smoke[2].on = !!on; },
      fan(on) { room.fanOn = !!on; }
    };
    room.smoke.forEach(sp => { sp.on = true; });
    if (room.smoke[2]) room.smoke[2].on = false;
    room.candleK = 0; room.candleTo = 0; room.candleSecs = 0.8; room.rainFrom = 0; room.rainT0 = 0; room.rainSecs = 1; room.fanSpeed = 1;
    /* (v24.31) THE RATTLE'S SIZE (Chad: "i think the movements move too much, you can lessen it a little"): each term at 0.6
       of v24.24's — a slide of 2.4 mm, a hop of 1.5, a tip of 0.03 rad and a twist of 0.024 at full tremor, times the
       thing's own amp. Measured at v24.30 under the storm's full tremor (tools/probes/shake.mjs), the vases' rims travelled
       17 mm and tipped 4.5 degrees, the glasses 5, the cup 6. */
    const RATTLE = { slide: 0.0024, hop: 0.0015, tilt: 0.03, twist: 0.024 };
    const _shE = new THREE.Euler(), _shQ = new THREE.Quaternion(), _shP = new THREE.Vector3(), _shM = new THREE.Matrix4();
    /* one rattle at wall time `now`, size `a`, phase `ph`: its slide and hop into `pos` (an offset from where it rests), its
       tip and twist into _shE; a thing standing on its foot (`base`, the foot's radius) is lifted by that radius times its
       tip, so its low edge stays on the shelf instead of sinking into it */
    function rattle(now, a, ph, base, pos) {
      const rx = a * RATTLE.tilt * Math.sin(now * 29 + ph), ry = a * RATTLE.twist * Math.sin(now * 23 + ph * 2), rz = a * RATTLE.tilt * Math.sin(now * 31 + ph * 1.7);
      _shE.set(rx, ry, rz);
      return pos.set(a * RATTLE.slide * Math.sin(now * 41 + ph) * Math.sin(now * 7 + ph),
                     a * RATTLE.hop * Math.abs(Math.sin(now * 37 + ph * 1.3)) + base * Math.hypot(rx, rz),
                     a * RATTLE.slide * Math.sin(now * 43 + ph * 0.7) * Math.sin(now * 5 + ph));
    }
    function roomFrame(now) {
      if (worldOf(yaw.position.x) !== 'R') { room.last = 0; return; }
      stockLod();                                                       // (v24.36) the cabinets' pieces, near or far
      const dt = room.last ? Math.min(0.1, Math.max(0, now - room.last)) : 0; room.last = now;
      const fl = kit && kit.flashNow ? kit.flashNow() : 0;
      /* (v24.24, Chad: "Why not make things move or vibrate or shake as he chants or in the cutscenes. Right now those
         things dont really move much") THE ROOM UNDER THE CHANT: while it goes on — the work, the storm and its film — the
         offerings on the altar, the cabinets' glass and the cup on the table rattle in bursts with its phrases, the yant
         cloths swing out from the wall, the ribbons and the curtain stir with no fan to move them, and the flames lean and
         gutter. Each a function of the wall clock and its own phase, laid on its place and taken off again (nothing
         drifts); it eases in with the chant and is gone the moment the chant stops (stormEnd and reset zero chantNext) */
      if (play.slateAt > 0) {                     // (v24.24, L6-5: his chalk going on — slateBegin)
        const k = Math.min(1, (now - play.slateAt) / 1.6);
        slateWrite(true, k);
        if (k >= 1) { play.slateAt = 0; if (cast.master) cast.master.bow = 0; }
      }
      const chanting = play.chantNext > 0 && (phase === 'work' || phase === 'storm');
      room.tremor += ((chanting ? (phase === 'storm' ? 1 : 0.75) : 0) - room.tremor) * Math.min(1, dt * (chanting ? 0.9 : 3));
      const tr = room.tremor < 1e-3 ? 0 : room.tremor;
      const burst = tr * (0.3 + 0.7 * Math.pow(Math.max(0, Math.sin(now * 1.73) * Math.sin(now * 0.61 + 1.1)), 0.6));
      if (tr > 0 || room.shook) {
        room.shook = tr > 0;
        for (const s2 of room.shakers) {
          const a = burst * s2.amp;
          if (s2.inst) {                                  // (v24.31) an instanced group: each one about its own origin
            for (let i = 0; i < s2.inst.length; i++) {
              const I = s2.inst[i]; rattle(now, a, I.ph, s2.base, _shP).add(I.p);
              _shQ.setFromEuler(_shE).multiply(I.q); s2.o.setMatrixAt(i, _shM.compose(_shP, _shQ, I.sc));
            }
            s2.o.instanceMatrix.needsUpdate = true;
            continue;
          }
          rattle(now, a, s2.ph, s2.base, _shP);
          s2.o.position.copy(s2.p).add(_shP);
          s2.o.rotation.set(s2.r.x + _shE.x, s2.r.y + _shE.y, s2.r.z + _shE.z);
        }
        for (const h of room.hangs) {
          /* (v24.31) at half v24.24's swing (12 degrees out from the wall with no air to move them); a garland at 0.35 of
             that, and never sideways — it hangs from both ends */
          const k = h.amp == null ? 1 : h.amp;
          h.g.rotation.x = -k * (tr * (0.025 + 0.065 * (0.5 + 0.5 * Math.sin(now * 1.9 + h.ph))) + burst * 0.015 * Math.abs(Math.sin(now * 17 + h.ph)));   // out from the wall, never into it
          h.g.rotation.z = h.sway === false ? 0 : k * tr * 0.025 * Math.sin(now * 1.3 + h.ph);
        }
        /* the cup on the table rattles where it stands (its own z is ending C's, never touched here) — (v24.31) at 0.6 of
           v24.24's, its twist at a quarter (it turned six degrees each way four times a second), lifted on its foot as it
           tips */
        if (room.cup) {
          const c = RMC.CUP[room.cupAt], a = burst * 1.3, rx = a * 0.024 * Math.sin(now * 33);
          room.cup.position.set(c.x + a * 0.0018 * Math.sin(now * 47) * Math.sin(now * 9), RMC.LOWT.top + a * 0.0012 * Math.abs(Math.sin(now * 39)) + room.cupFoot * Math.abs(rx), c.z + a * 0.0018 * Math.sin(now * 53 + 1));
          room.cup.rotation.x = rx; room.cup.rotation.y = a * 0.02 * Math.sin(now * 27);
        }
      }
      /* the tube */
      let tk = room.tubeTo;
      if (room.tubeDie) {
        const e = now - room.tubeDie;
        tk = e > 1.7 ? 0 : (e < 0.12 || (e > 0.3 && e < 0.42) || (e > 0.66 && e < 0.74) || (e > 1.02 && e < 1.06)) ? 0.15 : e > 1.3 ? 0.45 * (1 - (e - 1.3) / 0.4) : 1;
      }
      room.tubeK = tk;
      if (room.tubeMat) room.tubeMat.color.setRGB(0.12 + 0.8 * tk, 0.13 + 0.87 * tk, 0.13 + 0.83 * tk);
      if (room.tubeHalo) room.tubeHalo.material.opacity = 0.42 * tk;
      if (room.tubeCeil) room.tubeCeil.material.opacity = 0.3 * tk;
      /* the wall fan runs on the same power: it spins down when the tube dies */
      const want = room.fanOn && tk > 0.3 ? 1 : room.fanOn && room.tubeTo > 0 ? 1 : 0;
      room.fanSpeed += (want - room.fanSpeed) * Math.min(1, dt * (want ? 2.5 : 0.6));
      const fs = room.fanSpeed;
      if (room.fanBlades) { room.fanBlades.rotation.z += dt * 26 * fs; room.fanBlur.material.opacity = 0.2 * fs; }
      const t = now;
      if (room.fanRibbon) {
        const g = room.fanRibbon.m.geometry, P = g.attributes.position, b = room.fanRibbon.base;
        for (let i = 0; i < P.count; i++) {
          const z = b[i * 3 + 2], s = Math.max(0, z) / 0.26;
          P.setXYZ(i, b[i * 3] + fs * 0.02 * s * Math.sin(t * 17 + s * 9), b[i * 3 + 1] - (1 - fs) * 0.26 * s + fs * 0.016 * s * Math.sin(t * 13 + s * 7), z * (fs * 0.92 + (1 - fs) * 0.15));
        }
        P.needsUpdate = true;
      }
      /* the altar's ribbons: hung straight when the fan is still, taken right (+x) when it runs */
      for (const rb of room.ribbons) {
        const P = rb.m.geometry.attributes.position, b = rb.base;
        for (let i = 0; i < P.count; i++) {
          const y = b[i * 3 + 1], s = -y / 0.3;
          P.setXYZ(i, b[i * 3] + fs * (0.07 * s * s + 0.018 * s * Math.sin(t * 9 + rb.ph + s * 8)) + tr * 0.045 * s * Math.sin(t * 5.3 + rb.ph + s * 3),
                   y + fs * 0.025 * s * s, b[i * 3 + 2] + fs * 0.012 * s * Math.sin(t * 7 + rb.ph) + tr * 0.03 * s * Math.sin(t * 4.1 + rb.ph * 1.3));   // (v24.24: and under the chant)
        }
        P.needsUpdate = true;
      }
      /* the curtain stirs in the same air — and (v24.5, L1-2) billows into the room in a draught, 2.6 s, when it is sent */
      if (room.curtain) {
        const P = room.curtain.geometry.attributes.position, b = room.curtainBase, hh = (RMC.CURT.h - 0.06) / 2;
        const gu = room.gustT ? wallNow() - room.gustT : 99, gk = gu < 2.6 ? Math.sin(Math.PI * gu / 2.6) : 0;
        for (let i = 0; i < P.count; i++) { const lo = (hh - b[i * 3 + 1]) / (2 * hh);
          P.setZ(i, b[i * 3 + 2] + fs * 0.018 * lo * Math.sin(t * 2.1 + b[i * 3] * 9) + gk * 0.12 * lo * (0.7 + 0.3 * Math.sin(t * 3.3 + b[i * 3] * 6))
                    + tr * 0.06 * lo * (0.5 + 0.5 * Math.sin(t * 1.4 + b[i * 3] * 5)) * (0.6 + 0.4 * Math.sin(t * 2.7)) ); }   // (v24.24: it stirs under the chant)
        P.needsUpdate = true;
      }
      /* the candles: lit by the master (CP8), flames leaned by the fan in screen space, glows stronger when the tube is out */
      room.candleK += (room.candleTo - room.candleK) * Math.min(1, dt / room.candleSecs * 3);
      const ck = room.candleK, dark = 1 - tk;
      camera.updateMatrixWorld();
      for (const c of room.candles) {
        const fk = ck * (0.86 + 0.14 * Math.sin(t * 23 + c.ph) * Math.sin(t * 7.3 + c.ph * 2)) * (1 - 0.4 * burst * Math.max(0, Math.sin(t * 13 + c.ph * 3)));   // (v24.24: guttering under the chant)
        c.fl.material.opacity = fk; c.gl.material.opacity = ck * (0.22 + 0.5 * dark) * (0.9 + 0.1 * Math.sin(t * 11 + c.ph));
        c.gl.scale.setScalar(0.26 + 0.24 * dark);
        c.fl.scale.set(0.022 + 0.004 * Math.sin(t * 17 + c.ph), (0.048 + 0.008 * Math.sin(t * 13 + c.ph)) * (1 + 0.35 * burst * Math.abs(Math.sin(t * 9 + c.ph))), 1);
        const lean = fs * (0.32 + 0.14 * Math.sin(t * 6 + c.ph)) + 0.04 * Math.sin(t * 19 + c.ph) + tr * 0.55 * Math.sin(t * 2.3 + c.ph) * (0.5 + 0.5 * Math.sin(t * 11 + c.ph));
        _rv.set(c.x + RX, c.y, c.z).project(camera); _rv2.set(c.x + RX + lean * 0.05, c.y + 0.05, c.z).project(camera);
        const ax = (_rv2.x - _rv.x) * innerWidth, ay = (_rv2.y - _rv.y) * innerHeight;
        c.fl.material.rotation = -Math.atan2(ax, ay);
      }
      for (const pl of room.pools) pl.material.opacity = ck * (0.12 + 0.35 * dark);
      /* (v35.0, 2 Jan 2027) THE MODELLED ROOM'S TWO LIGHTS, as his own go: the tube's follows the chapter's own sky light, in its colour and its strength (the room, the power cut, the lightning, the hush: look.js), and flickers and dies with the tube; the candles' burns with the candles, and alone when the tube is out */
      room.now9 = { tk, ck, dark, fl, t };      // (read by the room's own hour, once his lamps stand for this picture: world_room.js, U.follow)
      if (room.wash) room.wash.material.opacity = ck * (0.05 + 0.4 * dark) + fl * 0.0;
      /* the clock (the pendulum stops at flash 3, §4.5) */
      if (room.clockRun) room.clockT += dt;
      if (room.pendulum) room.pendulum.rotation.z = room.clockRun ? 0.16 * Math.sin(room.clockT * Math.PI * 2 / 1.5) : room.pendulum.rotation.z * Math.max(0, 1 - dt * 3);
      if (room.hands) { const m = 40 + room.clockT / 60; room.hands.mh.rotation.z = -(m / 60) * Math.PI * 2; room.hands.hh.rotation.z = -((4 + m / 60) / 12) * Math.PI * 2; }
      /* the cloth's one breath: up over 0.9 s, down over 1.4 s — (v24.39) the ghost jar's cloth dome once it has landed,
         the bowl's cloth (the fallback) otherwise */
      if (room.breathT > 0 && room.jarB) {
        const e = now - room.breathT, k = e < 0.9 ? Math.sin(e / 0.9 * Math.PI / 2) : e < 2.3 ? Math.cos((e - 0.9) / 1.4 * Math.PI / 2) : 0;
        const J = room.jarB, P = J.attr;
        for (let n = 0; n < J.idx.length; n++) { const i = J.idx[n]; P.setY(i, J.base[i] + (e >= 2.3 ? 0 : k * J.lift * J.w[n])); }
        P.needsUpdate = true;
        if (e >= 2.3) room.breathT = -1;
      } else if (room.breathT > 0 && room.cloth) {
        const e = now - room.breathT, k = e < 0.9 ? Math.sin(e / 0.9 * Math.PI / 2) : e < 2.3 ? Math.cos((e - 0.9) / 1.4 * Math.PI / 2) : 0;
        const P = room.cloth.geometry.attributes.position, b = room.clothBase, w = room.clothW;
        for (let i = 0; i < P.count; i++) P.setY(i, b[i * 3 + 1] + k * (0.022 * w[i] + (w[i] === 0 ? 0.004 * Math.max(0, 1 - (Math.hypot(b[i * 3], b[i * 3 + 2]) - 0.118) / 0.06) : 0)));
        P.needsUpdate = true;
        if (e >= 2.3) { room.breathT = -1; P.array.set(b); P.needsUpdate = true; }
        room.cloth.geometry.computeVertexNormals();
      }
      /* the smoke: puffs along their paths, growing and thinning */
      const pxScale = Math.min(devicePixelRatio || 1, LOW ? 1.6 : 2) * innerHeight / (2 * Math.tan(camera.fov * Math.PI / 360));
      for (const sp of room.smoke) {
        const P = sp.g.attributes.position, A = sp.g.attributes.aA, Sz = sp.g.attributes.aS, Ro = sp.g.attributes.aR;
        sp.mat.uniforms.uScale.value = pxScale;
        sp.list.forEach((p, i) => {
          if (!sp.on) { A.setX(i, 0); return; }
          const u = ((t / sp.secs) + p.ph) % 1;
          sp.curve.getPointAt(u, _rv);
          P.setXYZ(i, _rv.x + 0.008 * Math.sin(t * 1.7 + p.ph * 20) * u, _rv.y, _rv.z);
          Sz.setX(i, 0.025 + u * 0.1);
          A.setX(i, sp.op * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.9) * (1 - u * 0.5));
          Ro.setX(i, p.rot + t * 0.2 * (p.ph - 0.5));
        });
        P.needsUpdate = A.needsUpdate = Sz.needsUpdate = Ro.needsUpdate = true;
      }
      /* the storm outside: the rain on its scroll, the painted sky lit by the lightning, its light on the floor */
      if (room.rainT0) { const u = Math.min(1, (now - room.rainT0) / room.rainSecs); room.rainK = room.rainFrom + (room.rainTo - room.rainFrom) * u * u * (3 - 2 * u); }
      for (const rn of room.rains) { rn.material.opacity = room.rainK * 0.55; if (rn.material.map) rn.material.map.offset.y += dt * (1.6 + 1.4 * room.rainK); }
      const vb = 0.27 + 1.9 * fl;
      for (const v of room.views) v.material.color.setRGB(vb, vb, vb * 1.08);
      for (const bd of room.floorBands) bd.material.opacity = Math.min(0.7, fl * 0.55);
      /* the leak over the bucket, in the storm */
      if (room.drip) {
        if (room.rainK > 0.4) {
          room.dripT += dt;
          const per = 1.35, e = room.dripT % per, fall = 0.74;
          room.drip.visible = e < fall;
          if (e < fall) room.drip.position.y = RM.H - 0.01 - 0.5 * 9.8 * e * e * ((RM.H - 0.19) / (0.5 * 9.8 * fall * fall));
          const re = e - fall;
          room.ripple.material.opacity = re > 0 && re < 0.55 ? 0.6 * (1 - re / 0.55) : 0;
          room.ripple.scale.setScalar(1 + (re > 0 ? re * 9 : 0));
        } else { room.drip.visible = false; room.ripple.material.opacity = 0; }
      }
    }

