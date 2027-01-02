    /* ======================================================== THE COUNTER'S FILMS (CP5; CP9 photographs and polishes)
       Every picture is a function of the film's clock (chapter 4's stage.merit shape: a seek, a skip and a slow phone land
       on the same frame); the film functions below hold only their cues, fades and the one track that calls frame(t).
       The light follows the shot, set only when it changes (fLight). */
    const fLive = { lit: null, shot: '', hands: null };
    function fLight(p) { if (fLive.lit !== p && kit && kit.daylight) { kit.daylight(p, 0); fLive.lit = p; } }
    function camAt(px, py, pz, tx, ty, tz) {
      yaw.position.set(px, py, pz);
      const dx = tx - px, dy = ty - py, dz = tz - pz;
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
    }
    function lensTo(f) { if (camera.fov !== f) { camera.fov = f; camera.updateProjectionMatrix(); } }
    /* (v24.2, L5-4: a phone's frame is a third of a desktop's width, so a close shot that holds the three on a desktop holds
       ONE of them there; on a phone such a shot slides along the three instead, each in its turn — where along them by
       u, 0 → 1, eased) */
    const zAlong = u => ALTAR_Z[0] + (ALTAR_Z[2] - ALTAR_Z[0]) * smooth(cl01(u));
    const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    function candles(t) {                      // the night set's flames, flickering on the film's clock
      for (const f of nightSet.flames) {
        const fl = 1 + 0.12 * Math.sin(t * 13 + f.k) + 0.07 * Math.sin(t * 29 + f.k * 3);
        f.fl.scale.set(0.028 * fl, 0.06 * (2 - fl) * 0.95, 1); f.fl.position.y = f.y + 0.002 * Math.sin(t * 17 + f.k);
        f.halo.material.opacity = 0.42 + 0.06 * Math.sin(t * 11 + f.k);
      }
      for (const s of nightSet.smoke) {
        const u = (s.t + t * 0.11) % 1;
        s.sp.position.set(s.x + Math.sin(u * 7 + s.t * 9) * 0.03 * u, s.y + u * 0.55, s.z + Math.cos(u * 5) * 0.02 * u);
        const sc = 0.06 + u * 0.22; s.sp.scale.set(sc, sc, 1); s.sp.material.opacity = 0.16 * Math.sin(Math.PI * u);
      }
    }
    /* FILM M · "Where They Came From" (§4.0b): M1 the lens drops to the three on his glass; black; M2 the hall at night, the
       three on their tray before the monk, the thread from his hands, his chant low; M3 the little one's face in the
       candlelight; black — and the counter lifts it (the kit's fade). ow5monk runs under all of it. */
    /* (MFT is at the top level since CP12) */
    const madeF = {
      T: MFT,
      begin() { worldM.visible = true; gardenSet(false); nightSet.g.visible = true; threadLay(); fLive.lit = null; fLive.shot = '';   // (v24.7: the hall, never D's garden)
                if (mLive.winGlow) mLive.winGlow.color.setHex(0x101622);                // the windows dark (they glowed with chapter 4's sunset)
                for (const w of mLive.shafts) if (w.mesh) w.mesh.visible = false; },
      end() { worldM.visible = false; nightSet.g.visible = false; fLive.lit = null;
              if (fLive.hands) { fLive.hands.visible = true; fLive.hands = null; }    // (chapter 4's law: nothing else gives the hands back after a film)
              if (mLive.winGlow) mLive.winGlow.color.setHex(0xffffff);
              for (const w of mLive.shafts) if (w.mesh) w.mesh.visible = true;
              if (kit) kit.daylight(null, 0); lensTo(72); },
      frame(t, api) {
        if (!worldM.visible) madeF.begin();
        if (api && api.handsRoot) { fLive.hands = api.handsRoot; api.handsRoot.visible = false; }   // his hands are not in this film
        const ss = smooth, T = nightSet.tray, F = MHALL.F;
        candles(t);
        if (t < MFT.m2) {                      // M1 · at the counter: his eyes drop to the three on the red cloth
          /* all three in the frame on THIS screen (by photograph: on a phone the first cut kept only the middle one) — the
             lens narrows only where the screen is wide, and the lens stops as far back as its width needs: 0.29 m either
             side of the middle one, at 29 degrees down onto them */
          const k = ss(cl01(t / 2.4)), zoom = camera.aspect >= 1 ? 14 : 0;
          fLight(SHOP_EVE); lensTo(72 - zoom * k);
          const hw = Math.tan((72 - zoom) * Math.PI / 360) * camera.aspect, D = Math.max(0.64, 0.29 / hw);
          const p = lerp3([S_SPAWN.x, 1.62, S_SPAWN.z], [SX + CNT.x - 0.875 * D, CNT.y + 0.10 + 0.484 * D, CNT.z - 0.02], k);
          camAt(p[0], p[1], p[2], SX + CNT.x, CNT.y + 0.12 - 0.02 * k, CNT.z);
        } else if (t < MFT.m3) {               // M2 · the hall at night: over the three's shoulders to the monk, drifting in
          fLight(TEMPLE_NIGHT); lensTo(52);
          const k = ss(cl01((t - MFT.m2) / (MFT.m3 - MFT.m2)));
          const p = lerp3([T.x - 1.35, F + 1.02, T.z + 1.05], [T.x - 0.98, F + 0.9, T.z + 0.72], k);
          /* a narrow screen turns a little toward the tray (by photograph: on a phone the three sat at its left edge); and the
             aim RISES as the lens comes in and down, so his face stays clear of the letterbox's top bar on every screen (by
             photograph: aimed lower as it came in, his eyes went under the bar by the shot's middle, on a phone and a desktop
             alike — the frame's height is the same on both) */
          const ay = F + 0.70 + 0.10 * k;
          const q = lerp3([T.x + 0.62, ay, T.z - 0.04], [T.x, ay, T.z], camera.aspect < 1 ? 0.45 : 0);   // (across only: tipped down too, it put his face out of the top)
          camAt(MX + p[0], p[1], p[2], MX + q[0], q[1], q[2]);
        } else {                               // M3 · the little one's face in the candlelight, the lens drifting nearer
          fLight(TEMPLE_NIGHT); lensTo(46);
          const k = ss(cl01((t - MFT.m3) / (MFT.b2 + 0.6 - MFT.m3)));
          const fz = T.z + 0.12, fy = T.y + 0.205;
          const p = lerp3([T.x + 0.46, fy + 0.06, fz + 0.2], [T.x + 0.33, fy + 0.03, fz + 0.12], k);
          camAt(MX + p[0], p[1], p[2], MX + T.x, fy, fz);
        }
      }
    };
    /* THE OPENING FILM (CP9, §4.0a): O1 his eyes down Golden Mile's corridor at closing time — out of the lift lobby, the
       neighbours' shutters down, every other tube out, the grocer's rolling down as he passes, one shop still lit ahead —
       and O2 through its glass: the owner at his counter, a small bundle in red cloth before him; he looks up and
       beckons; the door's bell as it opens; black. Every picture from this frame(t). End and reset put the grocer's
       shutter down and the doors shut (the reset law) */
    function grocerAt(k) {                                   // the grocer's shutter: 1 down, 0 rolled up into its box
      const g = SH.grocerShutter; if (!g) return;
      const kk = Math.max(0.001, Math.min(1, k)), H = 2.75;
      g.scale.y = kk; g.position.y = H - H * kk / 2; g.material.map.repeat.y = 2.6 * kk; g.visible = kk > 0.002;
    }
    function doorsTo(k, only) { for (const L of SH.doorLeaves) L.hinge.rotation.y = only && L.s !== only ? 0 : L.s * 1.38 * k; }
    const introF = {
      T: OFT,
      begin() { fLive.lit = null; fLive.shot = 'O'; grocerAt(0); doorsTo(0); },
      end() { grocerAt(1); doorsTo(0); cntLive.ownerLook = 0; fLive.shot = ''; lensTo(72); if (fLive.hands) { fLive.hands.visible = true; fLive.hands = null; }
              if (cntLive.owner) { cntLive.owner.talkUntil = 0; cntLive.owner.nodT = 0; cntLive.owner.bkT = 0; cntLive.owner.bkU = cntLive.owner.nodU = null; } },
      frame(t, api) {
        if (fLive.shot !== 'O') introF.begin();
        if (api && api.handsRoot) { fLive.hands = api.handsRoot; api.handsRoot.visible = false; }   // his hands are not in it
        fLight(SHOP_EVE); lensTo(72);
        const ss = smooth;
        grocerAt(t < OFT.sh0 ? 0 : ss(cl01((t - OFT.sh0) / (OFT.sh1 - OFT.sh0))));
        cntLive.ownerLook = t >= OFT.up ? 1 : 0;                 // the owner's eyes come up to the glass
        if (cntLive.owner) {                                     // and he beckons him in, his hand and a nod, by the film's clock (CP13)
          cntLive.owner.bkU = t >= OFT.beckon && t < OFT.beckon + BK_SECS ? (t - OFT.beckon) / BK_SECS : null;
          cntLive.owner.nodU = t >= OFT.beckon + 0.5 && t < OFT.beckon + 1.9 ? (t - OFT.beckon - 0.5) / 1.4 : null;
        }
        if (t < OFT.o2) {                                        // O1 · the corridor: out of the lift lobby, down toward the light
          /* (CP13, the films' second vision review: walked on at full pace to the cut, he had the owner's head behind the
             door's right jamb for its last 0.7 s on a phone. He slows to a stop 2.5 m short of the door's middle now, the
             owner in the right leaf's clear glass for the last second, and his steps go as he stops) */
          const u = cl01((t - OFT.o1) / (OFT.o2 - OFT.o1)), w = walkW(u);   // (eased from the lift, steady, eased to a stop)
          const x = -12.6 + 10.1 * w, z = 2.4 - 0.4 * w, bob = 0.011 * walkV(u) * Math.sin(w * 10.1 / 0.72 * Math.PI);
          /* to the grocer's, rolling down on his right as he comes up to it and passes (by photograph, CP9: rolled at 8.4 it
             came down a few metres behind him, and the glance found the kitchen's shutter, already down). CP13, by photograph
             again: a FIXED turn of 0.95 put the corridor's column (x −7, z 3.2) dead in the middle of a phone's frame at
             7.0 s, the shutter a sliver at its edge — his eyes go to the shutter's middle wherever he is, which keeps the
             column 35–44° off to the right; and round to the one lit front ahead from 7.8, his eyes on its middle as he
             comes up to it (from 10.8 a phone looked at the blank wall at the corridor's end for three seconds) */
          const glance = ss(cl01((t - 4.8) / 0.8)) * (1 - ss(cl01((t - 6.6) / 0.9)));
          const left = ss(cl01((t - 7.8) / 2.2));
          const toShut = Math.atan2(MALL.z1 - z, -8 - x), toShop = Math.min(0.95, Math.atan2(z, 0 - x));   // (from his heading, +x: right is +, left is +)
          yaw.position.set(SX + x, 1.62 + bob, z);
          yaw.rotation.y = -Math.PI / 2 - toShut * glance + toShop * left; pitch.rotation.x = -0.05 - 0.04 * left;
        } else if (t < OFT.door) {                                // O2 · his glass: the owner, the bundle; he looks up, beckons
          /* (CP13, by photograph: from x 1.2–1.4 the line to the bundle crossed the glass where its gold name is, and HOUSE
             lay across the bundle; from 2.35–2.55 it crosses the clear pane past the name's end, x 2.5 — and the second
             review: there the pane's mullion at x 2.6 stood down the left third of a phone's frame for four seconds. From
             x 3.1–2.95 it is 22° off his eyes, outside a phone's frame) */
          const k = ss(cl01((t - OFT.o2) / (OFT.door - OFT.o2)));
          const p = lerp3([3.1, 1.62, 1.8], [2.95, 1.6, 1.45], k);
          camAt(SX + p[0], p[1], p[2], SX + OWN.x - 0.4, 1.32 + 0.1 * k, OWN.z + 0.1);
        } else {                                                  // to the door: he walks to it, its bell, both leaves open; in; to the owner
          /* (CP13, by photograph: the push followed the shop's middle to the altar at the back, and the owner who had just
             beckoned him left the frame. Then the second review: his eyes held on the owner all along the glass put the
             gold name across his face — 暹 on it at 20.0 on a phone, the name across his waist at 20.5 — and the shut
             leaf's pull hung by the lens as he went in. His eyes go where he walks now, along the glass to the door's
             middle and in through it as both leaves swing out to his sides (their edges never come nearer x 0 than they
             start, 0.4 m off the lens at the closest); and to the owner once he is in the doorway, where no glass stands
             between them) */
          const k = ss(cl01((t - OFT.door) / (OFT.open - OFT.door))), push = ss(cl01((t - OFT.open - 0.3) / 1.0));
          const p = lerp3(lerp3([2.95, 1.6, 1.45], [0.0, 1.62, 1.0], k), [0.0, 1.62, -0.45], push);
          const a = ss(cl01((t - OFT.door) / 0.8)), b = ss(cl01((t - OFT.open - 0.65) / 0.8));
          const T = lerp3(lerp3([OWN.x - 0.4, 1.42, OWN.z + 0.1], [p[0] * 0.6, 1.35, -2.2], a), [OWN.x - 0.2, 1.5, OWN.z], b);
          camAt(SX + p[0], p[1], p[2], SX + T[0], T[1], T[2]);
          doorsTo(ss(cl01((t - OFT.open) / 0.8)));               // both leaves open out toward him, one to either side
        }
      }
    };
    /* THE HOME FILM (CP9, §4.0c), in his room: every picture from this frame(t). The room is set by the film's own clock —
       the three, the box and the card, the drinks, the sticks, the bag, the receipts and the calendar's page — and end()
       hands it to PLAY I exactly as a Continue at 22:50 finds it (careResume then sets the offerings) */
    const homeLive = { on: false, cals: null };
    function homeKids(n) { kidLive.forEach((L, i) => { if (L.altar) L.altar.visible = i < n; }); }
    function homeReceipts(n) { roomLive.receipts.forEach((r, i) => { r.visible = i < n; }); }
    function homeCal(i) {                                    // his October, day by day: the 4th … the 24th crossed through
      const cal = roomLive.calendar; if (!cal) return;
      if (!cal.userData.map0) cal.userData.map0 = cal.material.map;
      if (!homeLive.cals) homeLive.cals = [4, 8, 12, 16, 20, 24].map(d => tex(makeCalendarT(THREE, cnv, d)));
      const want = i < 0 ? cal.userData.map0 : homeLive.cals[Math.min(homeLive.cals.length - 1, i)];
      if (cal.material.map !== want) { cal.material.map = want; cal.material.needsUpdate = true; }
    }
    function homeDoor(k) { if (roomLive.door) roomLive.door.rotation.y = -1.1 * k; }    // (it opens INTO the room; at −1.1 its edge clears the altar's end)
    const homeF = {
      T: HFT,
      begin() {
        homeLive.on = true; fLive.lit = null; fLive.shot = 'H'; endLive.looked = '';
        for (let i = 0; i < 3; i++) { bottleShow(i, false); stickShow(i, false); stubShow(i, false); }
        if (roomLive.box) roomLive.box.visible = false; if (roomLive.card) roomLive.card.visible = false;
        careLive.boxOpen = careLive.boxOpenTo = 0; careLive.drumRate = 0;
        homeKids(0); homeReceipts(1); homeCal(0); cityOut(1);
        if (careLive.deskBag) careLive.deskBag.visible = true;
        if (careLive.drinksBag) careLive.drinksBag.visible = false;
      },
      end() {
        homeLive.on = false; fLive.shot = '';
        if (homeLive.clk !== '22:50') { homeLive.clk = '22:50'; roomClock('22:50'); }
        homeKids(3); homeReceipts(roomLive.receipts.length); homeCal(-1); homeDoor(0);
        if (roomLive.box) roomLive.box.visible = true; if (roomLive.card) roomLive.card.visible = true;
        careLive.boxOpen = careLive.boxOpenTo = 0; careLive.drumRate = 1;
        careLive.bottles.forEach(B => { if (B && B.liq) B.liq.scale.y = 1; });
        /* (CP13: stubShow, not stickShow — H3 leaves the sticks as burnt stubs, and play's first stick was shown as one) */
        for (let i = 0; i < 3; i++) { bottleShow(i, false); stubShow(i, false); }
        if (careLive.deskBag) careLive.deskBag.visible = false;
        if (careLive.drinksBag) { careLive.drinksBag.visible = true; careLive.drinksBag.position.y = DESK.top + 0.018; }   // (on the desk, where H3 set it down)
        lensTo(72); if (fLive.hands) { fLive.hands.visible = true; fLive.hands = null; }
      },
      frame(t, api) {
        if (fLive.shot !== 'H') homeF.begin();
        if (api && api.handsRoot) { fLive.hands = api.handsRoot; api.handsRoot.visible = false; }   // no hands: the things move by themselves (Chad's ruling)
        const ss = smooth, T = HFT;
        lensTo(72);
        /* his bedside clock: the first evening's hour, then tonight's (CP13, the films' vision review: it read 22:50 under
           a dusk sky) */
        { const clk = t < T.h2 ? '19:24' : '22:50'; if (homeLive.clk !== clk) { homeLive.clk = clk; roomClock(clk); } }
        if (t < T.ins) {                                     // H1 · the door at the first dusk; in; the lamp; the bag on the desk
          endLook(t < T.lamp ? 'DUSK' : 'DUSKLIT');
          homeDoor(ss(cl01((t - T.open) / 1.0)));
          /* through the middle of the doorway, then on past the mat to where the bag can be seen over the chair's back (CP9,
             by photograph: from just inside the door the chair's back stood in front of it, and the open door beside the lens) */
          const k1 = ss(cl01((t - (T.open + 0.5)) / 1.3)), k2 = ss(cl01((t - (T.open + 1.5)) / 1.3)), turn = ss(cl01((t - (T.lamp - 0.2)) / 1.3));
          const p = lerp3(lerp3([DOOR.x, 1.62, 3.0], [R_ARRIVE.x, 1.62, R_ARRIVE.z], k1), [0.0, 1.66, 0.35], k2);
          const q = lerp3([DOOR.x, 1.5, 0.0], [DESK_AT.bag[0], DESK.top + 0.12, DESK_AT.bag[1]], turn);
          camAt(p[0], p[1], p[2], q[0], q[1], q[2]);
        } else if (t < T.h2) {                               // the four inserts, close
          endLook('DUSKLIT');
          homeDoor(0);
          if (t < T.ins2) {                                   // the three set out on the new altar, one by one, the dusk city behind
            homeKids(t > T.ins + 0.5 ? (t > T.ins + 1.1 ? (t > T.ins + 1.7 ? 3 : 2) : 1) : 0);
            lensTo(50);
            const k = ss(cl01((t - T.ins) / (T.ins2 - T.ins)));
            /* a wide screen holds all three; a narrow one sees one at a time, so it goes to each as it is set down (CP9, by
               photograph: centred on the middle one, a phone never saw the first or the last arrive) */
            const zt = camera.aspect >= 1 ? ALTAR_Z[1]
              : ALTAR_Z[0] + (ALTAR_Z[1] - ALTAR_Z[0]) * ss(cl01((t - (T.ins + 0.85)) / 0.45)) + (ALTAR_Z[2] - ALTAR_Z[1]) * ss(cl01((t - (T.ins + 1.45)) / 0.45));
            camAt(MAT.x + 0.05 - 0.08 * k, 1.02, (camera.aspect >= 1 ? MAT.z : zt) - 0.05, RISER.x, ALTAR.top + ALTAR.riser + 0.12, zt);
          } else if (t < T.ins3) {                            // the music box at the altar's end, the owner's card against it
            homeKids(3);
            if (roomLive.box) roomLive.box.visible = t > T.ins2 + 0.3;
            if (roomLive.card) roomLive.card.visible = t > T.ins2 + 1.0;
            lensTo(44);
            const bz = (RISER.z1 + ALTAR.z1) / 2;
            camAt(1.30 - 0.50, ALTAR.top + 0.28, bz - 0.24, 1.28, ALTAR.top + 0.05, bz);
          } else if (t < T.ins4) {                            // the first red drink, set down before the red one
            homeKids(3); if (roomLive.box) roomLive.box.visible = true; if (roomLive.card) roomLive.card.visible = true;
            bottleShow(0, t > T.ins3 + 0.4);
            lensTo(46);
            camAt(ROW.back - 0.42, ALTAR.top + 0.26, ALTAR_Z[0] + 0.14, ROW.back, ALTAR.top + 0.09, ALTAR_Z[0] + 0.06);
          } else {                                            // and the first stick lit in its sand
            bottleShow(0, true);
            if (t > T.ins4 + 0.6) stickFresh(0); else stickShow(0, false);
            lensTo(48);
            /* (CP13, the films' second vision review: aimed at the bowl, the frame's top edge stood 0.1 m over the tip and
               the smoke's thin start was all of it that showed — "no smoke". Aimed up the stick, the tip and 0.14 m of its
               thread are in it, the bowl still at its foot) */
            camAt(ROW.mid - 0.46, ALTAR.top + 0.34, ALTAR_Z[0] - 0.05, ROW.mid, ALTAR.top + 0.13, ALTAR_Z[0]);
          }
        } else if (t < T.h3) {                               // H2 · THE WEEKS
          homeKids(3); if (roomLive.box) roomLive.box.visible = true; if (roomLive.card) roomLive.card.visible = true;
          if (careLive.deskBag) careLive.deskBag.visible = false;
          if (careLive.drinksBag) careLive.drinksBag.visible = false;
          homeLive.weeksT = wallNow();                        // (CP13: the beds hold one quiet morning through it — mixBeds)
          const u = t - T.h2, days = ['DUSK', 'NIGHT', 'DEEP', 'DAWN', 'MORNING', 'AFTERNOON'], step = 0.38;
          const dd = days[Math.floor(u / step) % days.length], night = dd === 'NIGHT' || dd === 'DEEP';
          endLook(t < T.h2c ? dd : 'AFTERNOON');
          cityOut(dd === 'NIGHT' || dd === 'DUSK' ? 1 : dd === 'DEEP' ? 0 : -1);
          careLive.boxOpen = careLive.boxOpenTo = night && t < T.h2c ? 1 : 0;   // (its lid open every night, shut every morning)
          const day = Math.floor(u / (step * days.length));
          for (let i = 0; i < 3; i++) {                       // fresh each evening, drunk down by the afternoon
            bottleShow(i, true); const B = careLive.bottles[i];
            if (B && B.liq) B.liq.scale.y = 1 - 0.5 * ((Math.floor(u / step) % days.length) / (days.length - 1));
            if (dd === 'DUSK' || dd === 'NIGHT') stickFresh(i); else { stickShow(i, false); stubShow(i, true); }
          }
          homeReceipts(1 + Math.min(roomLive.receipts.length - 1, Math.floor(day * 0.9)));
          homeCal(Math.floor(day * 0.8));
          wallUp(t >= T.h2b && t < T.h2c ? 3 : 1);
          if (t < T.h2b || t >= T.h2c) {                     // the altar from the bed, locked off; then the three alone in the afternoon
            /* (CP13, the films' second vision review: on a phone the altar was a thin band across the middle — the three
               60–100 px tall, the window and the block over them filling half the frame. A narrow screen draws in on
               them: at 48° the three's 0.85 m fill nine tenths of its width) */
            lensTo(camera.aspect < 1 ? (t >= T.h2c ? 46 : 48) : (t >= T.h2c ? 56 : 66));
            camAt(BED.x1 - 0.3, 1.05, 0.45, RISER.x, ALTAR.top + 0.32, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
          } else {                                            // the desk wall: his calendar crossed day by day, a receipt each Buddha Day
            /* (a wide screen holds both; a narrow one sees the calendar, then the board) */
            const narrow = camera.aspect < 1, half = t < (T.h2b + T.h2c) / 2, ax = narrow ? (half ? 0.85 : -0.5) : 0.15;
            lensTo(58);
            camAt(ax, 1.42, narrow ? -0.95 : -0.62, ax, 1.44, -1.79);
          }
        } else {                                             // H3 · TONIGHT, 22:50: the door in the dark, the bag, the lamp
          homeKids(3); if (roomLive.box) roomLive.box.visible = true; if (roomLive.card) roomLive.card.visible = true;
          careLive.boxOpen = careLive.boxOpenTo = 0;
          for (let i = 0; i < 3; i++) { bottleShow(i, false); stickShow(i, false); stubShow(i, true); }
          homeReceipts(roomLive.receipts.length); homeCal(-1);
          endLook(t < T.lamp2 ? 'DEEP' : 'NIGHT'); cityOut(0);
          if (careLive.deskBag) careLive.deskBag.visible = false;
          /* the provision shop's bag, SET DOWN (CP13, the films' second vision review: it popped onto the desk at 29.4 with
             the lens nearly still on it). A close insert as it lands — lowered into the frame from its top, the hand that
             holds it above the frame, the way H1's inserts set the three down — and back to his eyes */
          const bagIn = t >= T.bag - 0.2 && t < T.bag + 0.9;
          if (careLive.drinksBag) {
            const d = careLive.drinksBag; d.visible = t > T.bag - 0.2;
            d.position.y = DESK.top + 0.018 + 0.32 * (1 - ss(cl01((t - (T.bag - 0.15)) / 0.4)));
          }
          /* (CP13, the films lens: it shut from 30.0 with the lens still at R_ARRIVE, 0.67 m from the hinge — inside the
             leaf's 0.82 m sweep — so the door passed through the camera. It shuts behind him once he has come 0.4 of the
             way to the three, a metre from the hinge, the lens turned to them) */
          homeDoor(ss(cl01((t - (T.h3 + 0.4)) / 1.0)) * (1 - ss(cl01((t - (T.lamp2 + 1.2)) / 0.8))));
          /* and, the lamp on, he comes in front of them: their faces in its light, as play will find them (CP9, by photograph:
             from the door they were three dark shapes seen from the side). A narrow screen cannot hold the three's 0.7 m and
             still see a face (CP13, the films' second vision review: the red one and the little one cut by its edges, their
             faces 40 px, the window 60 % of it): it comes lower and nearer and goes along them, the red one to the little
             one, in the lamp's light */
          const k = ss(cl01((t - (T.h3 + 0.9)) / 1.6)), turn = ss(cl01((t - (T.lamp2 + 0.2)) / 1.6)), come = ss(cl01((t - (T.lamp2 + 0.4)) / 1.8));
          if (bagIn) {
            lensTo(50);
            camAt(DESK_AT.bag[0] + 0.06, DESK.top + 0.5, DESK_AT.bag[1] + 0.66, DESK_AT.bag[0], DESK.top + 0.08, DESK_AT.bag[1]);   // (0.8 m: on a phone it fills two thirds of the frame)
          } else if (camera.aspect < 1) {
            const along = ss(cl01((t - (T.lamp2 + 1.2)) / 2.4)), zt = ALTAR_Z[0] + (ALTAR_Z[2] - ALTAR_Z[0]) * along;
            lensTo(72 - 12 * come);
            const p = lerp3(lerp3([DOOR.x, 1.62, 3.0], [R_ARRIVE.x, 1.62, R_ARRIVE.z], k), [0.5, 1.3, ALTAR_Z[0] + (zt - ALTAR_Z[0]) * 0.6], come);
            const q = lerp3([DESK_AT.bag[0], DESK.top + 0.1, DESK_AT.bag[1]], [RISER.x, ALTAR.top + ALTAR.riser + 0.13, zt], turn);
            camAt(p[0], p[1], p[2], q[0], q[1], q[2]);
          } else {
            const p = lerp3(lerp3([DOOR.x, 1.62, 3.0], [R_ARRIVE.x, 1.62, R_ARRIVE.z], k), [0.45, 1.62, 0.55], come);
            const q = lerp3([DESK_AT.bag[0], DESK.top + 0.1, DESK_AT.bag[1]], [RISER.x, ALTAR.top + ALTAR.riser + 0.14, ALTAR_Z[1]], turn);
            camAt(p[0], p[1], p[2], q[0], q[1], q[2]);
          }
        }
      }
    };
    /* FILM K · "The Card" (§4.0b): K1 his eyes go down to the card on the glass; K2 a macro down it, line by line (k5pen:
       the last stroke of his pen heard as the lens arrives — CP9 brings the pen into the frame); K3 the lens lifts to his
       face — he looks straight at the player — over ow5never, ow5wrong and ow5promise. */
    /* (KFT is at the top level since CP12) */
    const _kv = new THREE.Vector3();
    const CARD_SWAY = [0.0, 0.375];                 // (of the idle, of the talking take: nearest to his kept lens, 0.4 of a degree at the most; tools/lens/walk.mjs, eight points tried)
    const cardF = {
      T: KFT,
      begin() {
        fLive.lit = null; fLive.shot = 'K'; cntLive.ownerLook = 1;
        /* (v35.0, 29 Dec 2026: the lens leans on where his head sways to, and his sway stood wherever it had got to: this film was never twice the same, by up to 1.7 degrees. On the cut that begins it his two takes are set to one point, so every showing is the one Chad's lens was kept from) */
        const o = cntLive.owner, at = (a, k, r) => { const D = a.getClip().duration, x = k * D - (KFT.k2 + 0.4) * r; a.time = ((x % D) + D) % D; };
        if (o && o.ready) { if (o.idle) at(o.idle, CARD_SWAY[0], o.o.idleRate || 1); if (o.talk) at(o.talk, CARD_SWAY[1], o.o.talkRate || 1); }
      },
      end() { cntLive.ownerLook = 0; cntLive.lookPt = null; fLive.shot = ''; lensTo(72); if (fLive.hands) { fLive.hands.visible = true; fLive.hands = null; } kidForce(1, null);
              if (cntLive.owner) cntLive.owner.talkUntil = 0; },   // (CP13: a skip runs all three of his talks at once — 20 s of silent gesture)
      frame(t, api) {
        if (fLive.shot !== 'K') cardF.begin();
        /* the shy one stands just past the card, only his feet at the frame's top edge while it is read: his far level
           there, not the 451k near one his 0.24–0.30 m would choose (CP13, the geometry lens) */
        kidForce(1, t < KFT.k3 ? 1 : null);
        if (api && api.handsRoot) { fLive.hands = api.handsRoot; api.handsRoot.visible = false; }   // nor in this one: the card and his face
        fLight(SHOP_EVE);
        const ss = smooth, cx = SX + CNT_CARD.x, cz = CNT_CARD.z, cy = CNT.y + 0.001;
        /* a narrow screen stands a fifth further off, so the card's whole width is in it (by photograph: on a phone the
           first letter of each line was cut by the frame's left edge) */
        const back = camera.aspect < 1 ? 1.2 : 1;
        if (t < KFT.k2) {                       // K1 · down to the card
          const k = ss(cl01(t / KFT.k2));
          lensTo(72 - 28 * k);
          const p = lerp3([S_SPAWN.x, 1.62, S_SPAWN.z], [cx + 0.036 - 0.1 * back, cy + 0.15 * back, cz], k);   // (K2's first frame)
          camAt(p[0], p[1], p[2], cx + 0.036 * k, cy, cz);
        } else if (t < KFT.k3) {               // K2 · read down it (its top is +x, away from him): from the first line to the last
          lensTo(44);
          const k = ss(cl01((t - KFT.k2) / (KFT.k3 - 0.6 - KFT.k2)));
          const along = 0.036 - 0.072 * k;      // from 3.6 cm up the card to 3.6 cm down it
          camAt(cx + along - 0.1 * back, cy + 0.15 * back, cz, cx + along, cy, cz);
        } else cardTalk(t);                    // K3 · his three asks, in ten shots (v24.7)
      }
    };
    /* K3 · HIS THREE ASKS (v24.7, Chad: "Have some different camera angles, look at the kumanthongs from various close-up
       angles, panning, etc, while he speaks so that the camera is not just simply fixed on the shop owner"): ten shots cut
       on his words, KFT's s2…s10 — his face for what he asks of the one who takes them home, the three, the music box and
       the card for what they need — every picture a function of t. He looks into the lens where the lens is where the
       player stands, and at the player (PLAYER_EYE) where it is not (cntLive.lookPt: the head's look reads it) */
    const PLAYER_EYE = new THREE.Vector3(S_SPAWN.x, 1.62, S_SPAWN.z);
    const kidFace = (i) => [SX + CNT.x, CNT.y + KIDS[i].h * 0.74, CNT_Z[i]];   // each one's face on the cloth
    /* (CP13, the counter's vision review: aimed at his head BONE, the lens followed every sway of his talking take — on a
       phone his face drifted from the left third to past the middle; it holds on where his face is at rest, a quarter of his
       head's sway, so he moves in the frame and the frame does not chase him) */
    function ownerFace() {
      const P = cntLive.owner && cntLive.owner.head ? cntLive.owner.head.getWorldPosition(_kv) : _kv.set(SX + OWN.x, 1.55, OWN.z);
      return P.set(SX + OWN.x + (P.x - SX - OWN.x) * 0.25, 1.53 + (P.y - 1.53) * 0.25, OWN.z + (P.z - OWN.z) * 0.25);
    }
    function cardTalk(t) {
      const ss = smooth, T = KFT, cx = SX + CNT_CARD.x, cz = CNT_CARD.z, cy = CNT.y + 0.001;
      const u = (a, b) => ss(cl01((t - a) / (b - a)));
      cntLive.lookPt = null;
      if (t < T.s2) {                          // S1 · up from the card to his face: "But listen, ah. Never keep them for greed"
        lensTo(40);
        const k = u(T.k3, T.k3 + 2.0), F = ownerFace();
        const p = lerp3([cx - 0.136, cy + 0.15, cz], [SX + 2.36, 1.6, OWN.z - 0.05], k);
        camAt(p[0], p[1], p[2], F.x, F.y - 0.02, F.z);
      } else if (t < T.s3) {                   // S2 · "not for money, not for lottery numbers": along the three, at their height
        lensTo(50);
        const k = u(T.s2, T.s3), z = CNT_Z[0] - 0.12 + (CNT_Z[2] - CNT_Z[0] + 0.24) * k;
        camAt(SX + CNT.x - 0.46, CNT.y + 0.23, z - 0.05, SX + CNT.x, CNT.y + 0.16, z);
      } else if (t < T.s4) {                   // S3 · "If that is why you want them, don't take them": his face, nearer
        lensTo(34);
        const k = u(T.s3, T.s4), F = ownerFace();
        camAt(SX + 2.55 + 0.18 * k, 1.47, OWN.z + 0.04, F.x, F.y - 0.01, F.z);
      } else if (t < T.s5) {                   // S4 · "And never ask them to do anything wrong": the red one, close
        lensTo(40);
        const k = u(T.s4, T.s5), f = kidFace(0), d = 0.36 - 0.07 * k;
        camAt(f[0] - d, f[1] + 0.03, f[2] - 0.03 - 0.08 * (1 - k), f[0], f[1] - 0.02, f[2]);
      } else if (t < T.s6) {                   // S5 · "Children grow like the one who raises them": the little one, his long hair
        lensTo(38);
        const k = u(T.s5, T.s6), f = kidFace(2), d = 0.34 - 0.06 * k;
        camAt(f[0] - d, f[1] + 0.07 - 0.03 * k, f[2] + 0.07, f[0], f[1] - 0.01, f[2]);
      } else if (t < T.s7) {                   // S6 · "so you keep the precepts yourself": over their heads, up to him
        lensTo(44);
        const k = u(T.s6, T.s7), F = ownerFace();
        cntLive.lookPt = PLAYER_EYE;
        camAt(SX + 2.84 + 0.06 * k, CNT.y + 0.14, CNT.z + 0.12, F.x, F.y - 0.04, F.z);
      } else if (t < T.s8) {                   // S7 · "Every day… as long as you live": from beyond the music box, round the three
        lensTo(46);
        const k = u(T.s7, T.s8), th = (Math.PI / 2) * k, r = 0.56, C = [SX + CNT.x, CNT.y + 0.12, -2.50];
        const q = lerp3([SX + CNT_BOX.x, CNT.y + 0.06, CNT_BOX.z], [SX + CNT.x, CNT.y + 0.14, CNT.z], ss(cl01(k * 1.4)));
        camAt(C[0] - r * Math.sin(th), C[1] + 0.12 - 0.04 * k, C[2] + r * Math.cos(th), q[0], q[1], q[2]);
      } else if (t < T.s9) {                   // S8 · "If one day you really cannot… or to a temple": his face, from his side
        lensTo(40);
        const k = u(T.s8, T.s9), F = ownerFace();
        cntLive.lookPt = PLAYER_EYE;
        camAt(SX + 3.02 + 0.10 * k, 1.44, OWN.z + 0.78 - 0.08 * k, F.x, F.y - 0.03, F.z);
      } else if (t < T.s10) {                  // S9 · "Never just leave them": the shy one, close
        lensTo(40);
        const k = u(T.s9, T.s10), f = kidFace(1), d = 0.32 - 0.05 * k;
        camAt(f[0] - d, f[1] + 0.02, f[2] - 0.05, f[0], f[1] - 0.02, f[2]);
      } else {                                 // S10 · "Can or not?": his face square to the lens — he is asking him
        lensTo(40);
        const k = u(T.s10, T.end), F = ownerFace();
        camAt(SX + 2.42 + 0.22 * k, 1.6, OWN.z - 0.05, F.x, F.y - 0.02, F.z);
      }
    }


