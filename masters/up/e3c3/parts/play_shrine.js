    /* ================================================ PLAY B · THE SHRINE
       arrive (the incense, three bows) → wait (his stool, two readings) →
       called (the assistant calls; the body walks him to the table and bows
       him) → the reading → the roar (a film) → decide. Every beat on the
       chapter clock; the shrine's people tick only while he is there. */
    const JOSS_W = { x: LX(JOSS.x), z: JOSS.z }, STOOL_W = { x: LX(MYSTOOL.x), z: MYSTOOL.z };
    const INC_AT = { x: LX(0), z: -0.92 };                   // where he stands to offer, the urn before him
    const TABLE_AT = { x: LX(0.1), z: -5.5 };               // where his legs stop him, before the medium's table
    const MED_EYE = { x: MED_AT.x, y: 1.42, z: MED_AT.z + 0.1 };
    const ALT_FACE = { x: LX(0), y: 1.6, z: -9.7 };
    const WIFE_HEAD = { x: WIFE_AT.x, y: 1.05, z: WIFE_AT.z }, FATHER_HEAD = { x: FATHER_AT.x, y: 1.08, z: FATHER_AT.z };
    let inc = null, sitB = null, walkB = null, bowB = null, roarDone = false;
    const camYawFrom = (from, p) => Math.atan2(-(p.x - from.x), -(p.z - from.z));
    const zoneB = mkZone(STOOL_W.x, STOOL_W.z, world);

    /* THE THREE STICKS IN HIS HANDS (the plan's 7.2): red stems, the brown
       incense over them, an ember at each tip and a thread of smoke, held
       between the palms through the bows (kit.hold, the twenty-seventh seam —
       a child of the right arm, drawn in the hands' own pass, so the palms
       close round them) and planted in the urn's sand. In the clasp's frame:
       +y is up the fingers, -z ahead; the origin is between the palms. */
    const jossHeld = new THREE.Group(); jossHeld.visible = false;
    const jossSmoke = [];
    { const tilt = new THREE.Group(); tilt.rotation.x = -0.16; jossHeld.add(tilt);
      const stemM = new THREE.MeshStandardMaterial({ color: 0xb02018, roughness: 0.55 });
      const coatM = new THREE.MeshStandardMaterial({ color: 0x5c3a22, roughness: 0.95 });
      const tipM  = new THREE.MeshBasicMaterial({ color: 0xff8030 });
      const glowM = addGlow(glowSod, 0.85);
      for (const m of [stemM, coatM, tipM, glowM]) owned.push({ dispose: () => m.dispose() });
      const stemG = new THREE.CylinderGeometry(0.0018, 0.0018, 0.12, 5), coatG = new THREE.CylinderGeometry(0.0027, 0.0024, 0.2, 6),
            tipG = new THREE.SphereGeometry(0.0034, 6, 4), glowG = new THREE.PlaneGeometry(0.03, 0.03);
      for (const g of [stemG, coatG, tipG, glowG]) owned.push({ dispose: () => g.dispose() });
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Group(); s.position.set((i - 1) * 0.007, 0, (i % 2) * -0.004); s.rotation.z = (i - 1) * -0.07; tilt.add(s);
        const st = new THREE.Mesh(stemG, stemM); st.position.y = -0.02; s.add(st);
        const ct = new THREE.Mesh(coatG, coatM); ct.position.y = 0.14; s.add(ct);
        const tp = new THREE.Mesh(tipG, tipM); tp.position.y = 0.242; s.add(tp);
        const gl = new THREE.Mesh(glowG, glowM); gl.position.y = 0.242; gl.renderOrder = 2; s.add(gl);
      }
      for (let i = 0; i < 6; i++) {
        const m = new THREE.MeshBasicMaterial({ map: matSmoke.map, transparent: true, depthWrite: false, opacity: 0, color: 0xd8d4cc, fog: false });
        owned.push({ dispose: () => m.dispose() });
        const q = new THREE.Mesh(glowG, m); q.renderOrder = 2; q.userData.ph = i / 6; tilt.add(q); jossSmoke.push(q);
      } }
    owned.push({ dispose: () => { if (kit && kit.hold && kit.holding && kit.holding() === jossHeld) kit.hold(null); } });
    function jossSmokeTick(t) {
      if (!jossHeld.visible) return;
      for (const q of jossSmoke) {
        const u = (t * 0.32 + q.userData.ph) % 1;               // a thread rising off the tips and fading
        q.position.set(0.004 * Math.sin(t * 1.7 + q.userData.ph * 9) + 0.01 * u * Math.sin(q.userData.ph * 5), 0.25 + u * 0.16, -0.01 * u);
        q.scale.setScalar(0.6 + u * 2.2);
        q.material.opacity = 0.32 * Math.sin(Math.PI * u) * (1 - u * 0.4);
      }
    }
    function jossHold(on) {
      jossHeld.visible = !!on;
      if (!kit || !kit.hold) return;
      if (on) kit.hold(jossHeld, { clasp: true });
      else if (kit.holding && kit.holding() === jossHeld) kit.hold(null);
    }

    /* 1 · THE INCENSE — at the joss table: three sticks lit at its candle, he
       turns to the altar over the urn, the hands together round the sticks,
       three bows, and he looks down into the urn and plants them in the sand
       (bowTick's three bows, made standing) */
    function incenseBegin() {
      if (phase !== 'arrive' || inc) return false;
      inc = { t0: dayClock.t };
      if (kit) kit.root(true);
      if (worldSfx) worldSfx('incenselit3', 0.8, 1, panAt(JOSS_W.x, JOSS_W.z));
      turnTo(camYawFrom(INC_AT, ALT_FACE), 1.5, { y: 1.62, span: 0.9, lo: -0.7, hi: 0.5, pos: INC_AT, pitch: -0.08 }, () => {
        if (kit && kit.pray) kit.pray(true, { secs: 1.0, y: -0.3 });
        jossHold(true);
        after(1.2, () => { bowing = { t0: dayClock.t, applied: 0, free: true }; });
        after(8.3, () => turnTo(yaw.rotation.y, 0.6, { y: 1.62, span: 0.9, lo: -0.7, hi: 0.5, pos: null, pitch: -0.42 }));   // down, into the urn
        after(8.9, () => {
          if (worldSfx) worldSfx('urnsand', 0.9, 1, 0);
          urnLight(true); jossHold(false);
          if (kit && kit.pray) kit.pray(false, { secs: 0.9 });
          bank(W.noteIncense, 0, 2);
          after(1.0, () => {
            if (kit) { kit.pose('standing', { secs: 0.4 }); kit.root(false); }
            asst.look = 1; asst.lookAt = null;
            queueGap(0.3);
            queueLine('as3sit', () => { asst.nod = SECS.as3sit; }, 1, panAt(ASST_AT.x, ASST_AT.z));
            setPhase('wait');
          });
        });
      });
      return true;
    }
    function urnLight(on) { urnLit = on; for (const o of bigUrn.userData.lit) o.visible = on; }

    /* 2 · HIS STOOL — and while he waits, the two readings he watches, each
       given with complete certainty, each sent off with a remedy */
    function sitDown() {
      if (phase !== 'wait' || sitB) return;
      /* he faces between the medium and the wife (each ~10° off the middle, so a
         phone's ±18° holds both through her reading); the father's turn comes
         with his reading, unless the player has already looked elsewhere */
      sitB = { t0: dayClock.t, aim: readAim(WIFE_HEAD, 0.5) };
      if (kit) kit.root(true);
      if (worldSfx) worldSfx('stoolscrape', 0.6, 1, panAt(STOOL_W.x, STOOL_W.z));
      turnTo(sitB.aim, 1.2, { y: 1.13, span: 1.35, lo: -0.75, hi: 0.5, pos: STOOL_W, pitch: -0.06 }, () => {
        if (kit) kit.root(false);
        /* VP-7: his hands joined and low while he waits his turn — the walking hand, its index finger out, pointed at
           each person being read through both readings (the v21.1 photographs). The body's walk lifts them out of
           this clasp, as e3c2's fight lifts them out of its prayer. */
        if (kit && kit.pray) kit.pray(true, { secs: 1.0, y: -0.4 });
        objectiveFor('watch');
        readingsBegin();
      });
    }
    /* a seated look between the medium's eyes and someone: `w` of the way from him to them */
    function readAim(p, w) {
      const ya = camYawFrom(STOOL_W, MED_EYE), yb = camYawFrom(STOOL_W, p);
      let d = yb - ya; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      return ya + d * w;
    }
    function readingsBegin() {
      medium.look = 1; medium.lookAt = WIFE_HEAD;
      queueGap(1.4);
      queueLine('dv3wife', () => talk(wife, SECS.dv3wife, 'Talk'), 1, panAt(WIFE_AT.x, WIFE_AT.z));
      queueGap(0.5);
      queueLine('md3read1', () => { medPose(MED_READ); after(SECS.md3read1, () => medPose(MED_SIT)); }, 1, panAt(MED_AT.x, MED_AT.z));
      queueGap(0.6);
      queueLine('md3drink', () => {
        medPose(MED_READ);
        after(0.9, () => talismanGiven(true));
        after(SECS.md3drink + 0.2, () => { medPose(MED_SIT); wife.nod = 1.4; });
      }, 1, panAt(MED_AT.x, MED_AT.z));
      /* v21.12 (Chad: "the customers in the taoist medium shop, they need to say 'thank you sifu' before they walk
         away"): she thanks him with the talisman in her hands, on her talking take, nodding — and only then goes */
      queueGap(0.45);
      queueLine('wf3thanks', () => { talk(wife, SECS.wf3thanks, 'Talk'); wife.nod = SECS.wf3thanks; after(SECS.wf3thanks + 0.5, wifeLeaves); },
                1, panAt(WIFE_AT.x, WIFE_AT.z));
    }
    function wifeLeaves() {
      if (worldSfx) worldSfx('stoolscrape', 0.55, 1, panAt(WIFE_AT.x, WIFE_AT.z));
      wife.look = 0;
      walkTo(wife, [{ x: WIFE_AT.x - 0.35, z: WIFE_AT.z + 0.55 }, { x: LX(-2.55), z: -2.4 }, { x: LX(-2.6), z: 0.6 }, { x: LX(-7.3), z: 1.0 }],
             { v: 0.95, then: (r) => { r.group.visible = false; } });
      medium.lookAt = FATHER_HEAD;
      if (sitB && !turning && sitB.aim !== undefined) {
        let dd = yaw.rotation.y - sitB.aim; while (dd > Math.PI) dd -= Math.PI * 2; while (dd < -Math.PI) dd += Math.PI * 2;
        if (Math.abs(dd) < 0.15) {                     // still where we put him: turn him to the father (40° round)
          sitB.aim = readAim(FATHER_HEAD, 0.6);
          turnTo(sitB.aim, 1.8, { y: 1.13, span: 1.35, lo: -0.75, hi: 0.5, pos: null, pitch: pitch.rotation.x });
        }
      }
      queueGap(2.2);
      queueLine('dv3father', () => { father.nod = SECS.dv3father; }, 1, panAt(FATHER_AT.x, FATHER_AT.z));
      queueGap(0.5);
      queueLine('md3read2', () => {
        medPose(MED_READ);
        after(SECS.md3read2 + 0.3, () => { medPose(MED_SIT); if (worldSfx) worldSfx('taobell', 0.75, 1, panAt(MED_AT.x, MED_AT.z)); });
      }, 1, panAt(MED_AT.x, MED_AT.z));
      /* v21.12 (Chad: "For the man customer, the taoist medium should also say he give him a talisman to bring home,
         before telling him it is done"): a fresh one is laid out from the stack as he says it and is gone into the
         father's hands on "bring it home"; then "Okay. Can go already."; then the father's thanks, and he goes */
      queueGap(2.4);
      queueLine('md3fu', () => {
        medPose(MED_READ); talismanGiven(false);
        after(2.1, () => { talismanGiven(true); father.nod = 1.2; });
        after(SECS.md3fu + 0.2, () => medPose(MED_SIT));
      }, 1, panAt(MED_AT.x, MED_AT.z));
      queueGap(0.4);
      queueLine('md3done', () => { father.nod = 1.5; }, 1, panAt(MED_AT.x, MED_AT.z));
      queueGap(0.35);
      queueLine('fa3thanks', () => { father.nod = SECS.fa3thanks + 0.4; after(SECS.fa3thanks + 0.7, fatherLeaves); },
                1, panAt(FATHER_AT.x, FATHER_AT.z));
    }
    function fatherLeaves() {
      if (worldSfx) worldSfx('stoolscrape', 0.55, 1, panAt(FATHER_AT.x, FATHER_AT.z));
      father.look = 0;
      walkTo(father, [{ x: FATHER_AT.x - 0.4, z: FATHER_AT.z + 0.75 }, { x: LX(-0.8), z: -2.6 }, { x: LX(-0.8), z: 0.6 }, { x: LX(-7.3), z: 1.1 }],
             { v: 1.0, then: (r) => { r.group.visible = false; } });
      medium.lookAt = null;                                   // and now he looks at the one still waiting
      queueGap(3.0);
      queueLine('as3next', () => { asst.nod = SECS.as3next; asst.lookAt = null; asst.look = 1; after(SECS.as3next + 0.4, bodyWalks); },
                1, panAt(ASST_AT.x, ASST_AT.z));
    }

    /* 3 · THE BODY WALKS — not his: rooted, the lens carried off the stool,
       across the floor to the table at a step that is not his own, the hands
       a little up; there it turns him to the medium and BOWS him, deep and
       formal (the case file: "the body moved forward and bowed to him") */
    function bodyWalks() {
      if (phase !== 'wait') return;
      setPhase('called', { complete: false });            // nor is the wait, as the body walks off without him
      if (kit) {
        kit.root(true); kit.presence(0.2);
        kit.pose('standing', { secs: 1.1 });
        if (kit.hands) kit.hands(0.3, { secs: 2.2 });
      }
      if (worldSfx) worldSfx('stoolscrape', 0.7, 1, panAt(STOOL_W.x, STOOL_W.z));
      after(0.6, () => queueLine('z3walk'));
      const pts = [{ x: STOOL_W.x + 0.25, z: STOOL_W.z - 0.15 }, { x: LX(-1.3), z: -5.25 }, TABLE_AT];
      walkB = { i: 0, pts, t: 0, wait: 1.2, step: 0 };
    }
    function walkBTick(wdt) {
      const W2 = walkB; if (!W2) return;
      if (W2.wait > 0) { W2.wait -= wdt; return; }
      W2.t += wdt;
      const tgt = W2.pts[W2.i], dx = tgt.x - yaw.position.x, dz = tgt.z - yaw.position.z, d = Math.hypot(dx, dz), v = 0.62 * wdt;
      // the eyes go where the legs go, a little late; the head bobs on the steps
      const want = Math.atan2(-dx, -dz);
      let a = want - yaw.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
      yaw.rotation.y += a * (1 - Math.exp(-wdt * 2.6));
      if (kit) kit.pose('lying', { y: 1.62 + 0.018 * Math.sin(W2.t * 8.6), yaw: yaw.rotation.y, span: 0.02, pitchLo: -0.3, pitchHi: 0.2, secs: 0.2 });
      if ((W2.step += wdt) > 0.58) { W2.step = 0; if (worldSfx) worldSfx(['step1', 'step2', 'step3', 'step4'][(W2.t * 7 | 0) % 4], 0.45, 0.9, 0); }
      if (d <= v) {
        yaw.position.x = tgt.x; yaw.position.z = tgt.z;
        if (++W2.i >= W2.pts.length) { walkB = null; bowToMedium(); }
        return;
      }
      yaw.position.x += dx / d * v; yaw.position.z += dz / d * v;
    }
    function bowToMedium() {
      medium.look = 1; medium.lookAt = null;
      turnTo(camYawFrom(TABLE_AT, MED_EYE), 0.9, { y: 1.62, span: 0.4, lo: -0.85, hi: 0.4, pos: null, pitch: -0.12 }, () => {
        if (kit && kit.pray) kit.pray(true, { secs: 0.7, y: -0.3 });
        bowB = { t: 0 };
        after(3.9, () => {
          if (kit && kit.pray) kit.pray(false, { secs: 0.8 });
          queueGap(0.4);
          /* v21.12 (Chad: "the taoist medium should say more words instead of just saying its a ghost ... The player
             should then immediately reply with a surprised voiceline like 'what...? ghost...? i don't think so...'
             before he turns into that roar sound"): the long reading, and his answer a breath after it, and the film
             on the black right after his last word */
          queueLine('md3ghost', () => { medPose(MED_READ); }, 1, panAt(MED_AT.x, MED_AT.z));
          queueGap(0.15);
          queueLine('z3what', () => { after(0.4, () => medPose(MED_SIT)); after(SECS.z3what + 0.15, startRoar); });
        });
      });
    }
    /* the bow: the lens goes down to the table's edge and comes back, the
       body dipping with it — on the clock, as deltas on his own look */
    function bowBTick(wdt) {
      const B2 = bowB; if (!B2) return;
      B2.t += wdt;
      const t = B2.t;
      const k = t < 1.3 ? smooth(t / 1.3) : t < 2.2 ? 1 : t < 3.4 ? 1 - smooth((t - 2.2) / 1.2) : 0;
      const p0 = B2.p0 ?? (B2.p0 = pitch.rotation.x);
      pitch.rotation.x = p0 - 0.78 * k;
      if (kit) kit.pose('lying', { y: 1.62 - 0.2 * k, yaw: yaw.rotation.y, span: 0.02, pitchLo: -1.0, pitchHi: 0.4, secs: 0.05 });
      if (t >= 3.4) bowB = null;
    }

    /* 4 · THE ROAR — a film from play (the twenty-sixth seam): the reading
       lands, and what answers is not him */
    function startRoar() {
      if (phase !== 'called' || !kit || !kit.film) return;
      if (kit.presence) kit.presence(0);
      if (!kit.film('roar', { onDone: () => afterRoar() })) afterRoar();
    }
    function afterRoar() {
      roarDone = true;
      medStand(true, 0);
      if (kit) { kit.root(true); if (kit.hands) kit.hands(0, { secs: 0.6 }); }
      yaw.position.x = TABLE_AT.x; yaw.position.z = TABLE_AT.z + 0.2;
      /* the decision panel covers the bottom half of the screen (a phone's
         lower 60 %): looking a little down puts his face and the bell in the
         top half, over it (at +0.05 a phone showed his hat and the plaque) */
      yaw.rotation.y = camYawFrom({ x: TABLE_AT.x, z: TABLE_AT.z + 0.2 }, MED_EYE); pitch.rotation.x = -0.3;   // (the roar film's last second eases onto this)
      if (kit) kit.pose('standing', { secs: 0.05 });
      setPhase('decide');
      after(0.6, () => openWhenClear(dayClock.t));
    }
    /* the decision opens once the black has lifted: the kit's fade only runs in
       PLAY, so a decision opened under it froze it there — a Continue into the
       end of the reading put the four answers over a black screen. Polled, not
       timed (a slow phone fades slowly), and never more than six seconds. */
    function openWhenClear(t0) {
      if (phase !== 'decide' || getState() !== 'play') return;
      if (kit && kit.getFade && kit.getFade() > 0.03 && dayClock.t - t0 < 6) { after(0.1, () => openWhenClear(t0)); return; }
      startDecision();
    }
    /* the medium on his feet for the rites: out of his chair to stand behind
       his table, the sword in his right hand and the bell in his left */
    const MED_STAND_DZ = 0.42;
    /* the rites' take: the bell held up in his left hand, the sword in his
       right (photographed against Stand_Talking_Angry and Talk_Passionately,
       whose arms fly out wide — those are kept for anger, scene B) */
    const MED_RITE = 'Talk_with_Left_Hand_Raised', MED_ANGRY = 'Stand_Talking_Angry';
    function medStand(on, secs = 0.6, take = MED_RITE) {
      const r = medium;
      if (!r.acts) return;
      medStanding = on;
      r.standTo = on ? 1 : 0;
      /* (an instant stand writes where he stands NOW: the tick only moves him
         while standK chases standTo, so a Continue into the reading's end left
         him standing up inside his own chair) */
      if (secs <= 0) { r.standK = r.standTo; r.group.position.z = MED_AT.z + MED_STAND_DZ * smooth(r.standK); }
      if (on) { medPose(take, secs > 0 ? 0.5 : 0); }
      else medPose(MED_SIT, secs > 0 ? 0.5 : 0);
      toolsInHands(on, secs > 0 ? 0.6 : 0);
    }
    function medStandTick(wdt) {
      const r = medium; if (r.standK === undefined) r.standK = 0;
      if (r.standTo === undefined || r.standK === r.standTo) return;
      r.standK += Math.sign(r.standTo - r.standK) * wdt / 0.6;
      r.standK = THREE.MathUtils.clamp(r.standK, 0, 1);
      r.group.position.z = MED_AT.z + MED_STAND_DZ * smooth(r.standK);
    }

    /* 8 · AWAY — the trance film ends on black (CP5); under it he is put in
       the medium's shrine that night, its light on, warmed, and the black
       lifts on "That night... I went." */
    const SHRINE_NIGHT = {
      stops: [[0.00, '#04060c'], [0.25, '#060912'], [0.55, '#080d1a'], [1.00, '#0b1224']],
      bg: 0x04060c, fog: [0x0a0b10, 0.018],
      hemi: [0xffd2a8, 0x2a1410, 0.55], key: [0xffb07a, 0.55, -2, 6, 3], fill: [0x6a7cff, 0.10],
      stars: 0.5, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xffd2a8, 0x2a1410, 0.6], vmKey: [0xffb07a, 0.5]
    };
    const ARRIVE = { x: LX(-2.25), z: 1.3 };
    function worldB(on) { shrPeople.visible = on; shrStars.visible = on; shopG.visible = mallG.visible = !on; }
    function placeAtShrine(at = 'arrive') {
      worldB(true);
      if (at === 'called' || at === 'decide') {             // the reading over: at his table, as afterRoar frames it
        yaw.position.x = TABLE_AT.x; yaw.position.z = TABLE_AT.z + 0.2;
        yaw.rotation.y = camYawFrom({ x: TABLE_AT.x, z: TABLE_AT.z + 0.2 }, MED_EYE); pitch.rotation.x = -0.3;
      } else {
        yaw.position.x = ARRIVE.x; yaw.position.z = ARRIVE.z;
        yaw.rotation.y = 0; pitch.rotation.x = -0.02;
      }
      if (kit) { kit.daylight(SHRINE_NIGHT, 0); kit.pose('standing', { secs: 0.05 }); }
    }
    /* the state a shrine phase is found in (an arrival, a Continue under the card, a Continue in play) */
    function shrineState(at) {
      const past = at !== 'arrive', done = at === 'called' || at === 'decide';
      if (past) urnLight(true);                                   // his sticks are already in the urn
      if (done) { wife.group.visible = false; father.group.visible = false; talismanGiven(true); }
      return done;
    }
    /* CF-7: the ash-water cup (ending A) and the held talisman (A, C, D) are drawn in the HANDS' pass, in no scene
       until their endings — held hidden in the hands while a warm runs, so their programs are built under a cover and
       not on their first frame (the joss sticks' v15.1 law; the v21.1 review) */
    function warmProps(on) {
      for (const o of [cupProp, talHeld]) {
        if (on) { if (!o.parent) { jossHeld.add(o); o.visible = false; o.userData.warmHeld = true; } }
        else if (o.userData.warmHeld) { o.userData.warmHeld = false; if (o.parent) o.parent.remove(o); o.visible = false; }
      }
    }
    /* (shrineRun, shrDark: declared with `alive`, at the top — objectiveFor reads shrDark) */
    function toShrine(resumed, at = 'arrive') {
      if (!PHASES.includes(at) || PHASES.indexOf(at) < PHASES.indexOf('arrive')) at = 'arrive';   // a phase, and one of the shrine's, whatever is passed
      trance = null; seated = null; turning = null; facing = null; bowing = null;
      danceTo = 0;
      const run = ++shrineRun;
      /* SR-1: a Continue into the shrine was placed UNDER the card (updateNotes' preplace) and the curtain warmed it
         there, so it raises no black of its own: it used to show the shrine, snap to black, warm, and fade it in a
         second time — and a Continue at the decision showed the door first and the table second (the v21.1 review) */
      const cold = resumed && preplaced;
      if (kit) {
        kit.root(true);
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.hands) kit.hands(0, { secs: 0 });
        kit.presence(0);
        if (!cold) kit.fade(1, 0.01);
      }
      if (!cold) placeAtShrine(at);
      const done = shrineState(at);
      /* ST-4: the shrine's order, its beep and its "!" wait for the picture: on the black before "That night... I
         went." they stood in a void (the v21.1 photographs) */
      shrDark = !resumed;
      setPhase(done ? 'decide' : at);
      if (cold) {
        /* (an earlier arrival this run supersedes may still be warming under its own black — an applyPhase before the
           chapter's boot arrives twice — and its warm returns on the run token without lifting that black, so the
           decision opened over it after openWhenClear's six seconds: the cold arrival lets that warm finish, holding
           what it holds, and lifts the black itself) */
        const go = () => {
          if (!alive || run !== shrineRun) return;
          jossHold(false); warmProps(false);
          if (kit && kit.getFade && kit.getFade() > 0.001) kit.fade(0, 1.2);
          if (done) { afterRoar(); return; }
          if (kit) kit.root(false);
          if (at === 'arrive') { queueGap(1.0); queueLine('z3shrine'); }
        };
        if (shrineWarm) shrineWarm.then(go); else go();
        return;
      }
      /* the joss sticks held under the black while the warm runs: they are
         drawn in the HANDS' pass, and a program the warm never saw is built on
         screen the moment he takes them at the urn (the v15.1 law) */
      jossHold(true); warmProps(true);
      const warmed = kit && kit.warm ? kit.warm() : Promise.resolve(0);
      shrineWarm = warmed;
      warmed.then(() => {
        if (shrineWarm === warmed) shrineWarm = null;
        jossHold(false); warmProps(false);
        if (!alive || run !== shrineRun) return;                  // (SR-6: a reset or a second arrival since)
        if (done) { kit && kit.fade(0, 1.2); afterRoar(); return; }
        if (!resumed) {
          busArrive();                                     // v21.17: the bus that brought him, at the stop across the road, under the black
          queueGap(0.4);
          queueLine('z3night', () => after(SECS.z3night * 0.55, () => {
            if (run !== shrineRun) return;
            if (kit) kit.fade(0, 1.8);
            busLeave(run);                                 // (the order, its mark and his feet once the view is round at the door)
          }));
          queueGap(0.9);
          queueLine('z3shrine');
        } else {
          if (kit) { kit.fade(0, 1.4); kit.root(false); }
          if (at === 'arrive') { queueGap(1.0); queueLine('z3shrine'); }
        }
      });
    }

    /* ------------------------------------------------------- the decision */
    const _ndc = new THREE.Vector3();
    /* the medium's table, over its far edge, in front of the man (it stood at
       z −5.4 — under the player's own feet at TABLE_AT, so a decision closed
       with Escape could never be reopened: straight down is never in view) */
    const PILE_POS = new THREE.Vector3(LX(MTB.x), 0, MTB.z - 0.25);
    const INTERACT_R = 2.4;
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => phase === 'decide' && inShrine(yaw.position.x);
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, 1.0, PILE_POS.z).project(camera); }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1;
    }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!pileLive()) return false;
      startDecision();
      return true;
    }

