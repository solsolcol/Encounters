    /* ------------------------------------------------------ the chapter clock */
    /* v16.1 inserts 'bless' (the monk) and 'go' (the walk to the room); every
       comparison below is by NAME, never by a number, so the order can grow */
    const PHASES = ['stall', 'shoes', 'wai', 'present', 'bless', 'go', 'wait', 'seat', 'yant', 'turn', 'decide'];
    const pIdx = (p) => PHASES.indexOf(p);
    const roomPhase = (p) => pIdx(p) >= pIdx('wait');
    let phase = 'stall';
    let booted = false;
    let booked = 0;                  // (v35.0) until when the window for lines is kept for the chapter's own first one
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();                      // one-shot lines already said: 'hi', 'shoes', 'katha'

    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    function sayLine(name, vol = 1, onStart, pan) {
      if (!worldSfx) return false;
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      if (soundOff && soundOff()) { start(); return true; }          // (v35.0: a line is a beat, heard or not, as in every chapter since episode 3's third: muted, it was waited for three seconds and dropped)
      speak.pending = { name, vol, start, pan, give: dayClock.t + 3 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1) { lineQ.push({ name, onStart, vol }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ[0];
      if (q.fn) { lineQ.shift(); q.fn(); return; }
      if (q.gap) { lineQ.shift(); speak.until = dayClock.t + q.gap; return; }
      lineQ.shift();
      sayLine(q.name, q.vol, q.onStart, panOf(q.name));
    }
    /* who says a line decides where it comes from: the Ajarn's from the dais,
       the auntie's from the stall — a stereo pan off the lens's own heading */
    function panOf(name) {
      const at = name.startsWith('aj1') ? AJ : name.startsWith('au1') ? STALL
               : name.startsWith('mk1') ? MON : name.startsWith('hp1') ? HELP : null;
      return at ? panAt(at.x, at.z) : 0;
    }
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z;
      const a = Math.atan2(dx, -dz) + yaw.rotation.y;          // 0 ahead, +right
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }
    function sfxAt(name, x, z, vol, near = 3, far = 18, rate = 1) {
      if (!worldSfx) return null;
      const d = Math.hypot(x - yaw.position.x, z - yaw.position.z);
      const k = THREE.MathUtils.clamp((far - d) / (far - near), 0, 1);
      if (k <= 0.02) return null;
      return worldSfx(name, vol * (0.25 + 0.75 * k * k), rate, panAt(x, z));
    }
    if (warmSounds) warmSounds(['mk1come', 'mk1chant', 'mk1iti', 'mk1teach', 'hp1room', 'aj1mat', 'z1sadhu', 'z1room', 'z1thank',
                                'roomdoor', 'watersprinkle', 'roomamb', 'eavebells', 'wingflap',
                                'z1wai', 'z1wait', 'z1trance', 'z1warm', 'au1hi', 'au1sell', 'au1shoes',
                                'aj1next', 'aj1sit', 'aj1breathe', 'aj1katha', 'aj1done', 'aj1ask',
                                'aj1which', 'aj1chosen', 'yantseal',
                                'yantap', 'yantblow', 'yantwarm', 'e3bell', 'shoesoff', 'barestep',
                                'trayset', 'coins', 'incenselit', 'e3gong',
                                /* fired from walkOut()/ending(), helpers the engine's source scan cannot
                                   read (v10.2) — so warmed here, or the last line over the black is silent */
                                'z1close', 'z1next', 'e3close', 'step1', 'step2', 'step3', 'step4']);   // (a footstep is one of these four: 'step' itself is in no pack, and nothing was warmed)

    function talk(rig, secs) {
      rig.nod = secs;
      if (rig === auntie && rig.acts && rig.acts.Talk) {
        auntie.play('Talk', 1, 0.35);
        after(secs + 0.2, () => { if (auntie.cur === 'Talk') auntie.play('Armature|Sit_Cross_Legged|baselayer', 1, 0.45); });
      }
    }

    /* ------------------------------------------------------------ the phases */
    function setPhase(p) {
      phase = p;
      if (kit) kit.setPhase(p);
      objectiveFor(p);
      syncProps();
    }
    function objectiveFor(p) {
      if (!kit) return;
      const W = DATA.words;
      const obj = { stall: W.objStall, shoes: W.objShoes, wai: W.objWai, present: W.objPresent,
                    bless: W.objBless, go: W.objGo,
                    wait: W.objWait, seat: W.objSeat, yant: W.objStill }[p];
      kit.objective(obj || null);
      const wp = { stall: { x: STALL.x + 1.1, y: 1.4, z: STALL.z },
                   shoes: { x: RACK.x, y: 1.2, z: RACK.z + 0.4 },
                   wai: { x: WAI.x, y: 1.3 + LIFT, z: WAI.z - 0.6 },
                   present: { x: mdW(-1.0, 1.0).x, y: 1.3 + LIFT, z: mdW(-1.0, 1.0).z },
                   bless: { x: BLESS.x, y: 1.0 + LIFT, z: BLESS.z },
                   go: { x: KDOOR.x + 0.3, y: 1.7 + LIFT, z: KDOOR.z },
                   wait: { x: WAIT.x, y: 1.0 + LIFT, z: WAIT.z },
                   seat: { x: CUSH.x, y: 1.0 + LIFT, z: DAIS.z + DAIS.d / 2 + 0.55 } }[p];
      kit.waypoint(wp || null);
    }
    /* everything a phase implies about the world is DERIVED from the phase,
       every time it changes and on a resume (the v11.6 law): the tray in his
       hands, his shoes on the rack, his offering on the dais, who is on the
       stool, which zone glows */
    function syncProps() {
      const i = pIdx(phase);
      handTray.visible = i >= 1 && i <= 3 && getState() === 'play';
      myShoes.visible = i >= 2;
      myTray.visible = i >= pIdx('bless');
      zone.visible = phase === 'wait' && !seated;
      zoneSeat.visible = phase === 'seat' && !seated;
      zoneBless.visible = phase === 'bless' && !blessing;
      if (i >= pIdx('seat') && !otherLeaving) putOther(false);
    }

    /* 1 · THE STALL */
    function buyOffering() {
      if (phase !== 'stall') return false;
      talk(auntie, SECS.au1sell);
      queueLine('au1sell');
      if (worldSfx) { worldSfx('coins', 0.7); after(1.2, () => worldSfx('trayset', 0.8)); }
      if (kit) kit.conduct({ note: 'Bought a Sangkathan set for the Ajarn.', s: 0, a: 2 });
      // the tray she hands over comes off her counter
      const t = stallTrays[2]; if (t) t.visible = false;
      setPhase('shoes');
      return true;
    }
    /* 2 · THE SHOES */
    function shoesOff() {
      if (phase !== 'shoes') return false;
      if (worldSfx) worldSfx('shoesoff', 0.9);
      setPhase('wai');
      return true;
    }
    /* 3 · THE ALTAR — he kneels, and bows three times, the way the man
       beside him does. The pose is the kit's (a low eye, a narrow neck). */
    let kneel = null;                             // { t0 } while kneeling
    function beginWai() {
      if (phase !== 'wai' || kneel) return false;
      yaw.position.x = WAI.x; yaw.position.z = WAI.z;
      if (kit) kit.root(true);
      turnTo(0, 0.8, { y: SALA.floor + 0.98, span: 0.7, lo: -0.9, hi: 0.8 });
      kneel = { t0: dayClock.t };
      // he lights three sticks from the altar candle, and the bell is struck
      if (worldSfx) { worldSfx('incenselit', 0.7); after(0.9, () => worldSfx('e3bell', 0.55, 1, 0)); }
      after(1.6, () => queueLine('z1wai'));
      after(6.4, () => {
        kneel = null;
        if (kit) { kit.pose('standing', { secs: 0.7 }); kit.root(false); kit.conduct({ note: 'Paid your respects at the altar first.', s: 2, a: 2 }); }
        setPhase('present');
      });
      return true;
    }
    function kneelTick() {
      if (!kneel) return;
      /* three bows: the head goes down to the floor and comes back up, over
         the six seconds, a little slower each time */
      const t = dayClock.t - kneel.t0;
      let dip = 0;
      for (const [a, b] of [[1.2, 2.6], [2.8, 4.2], [4.4, 5.9]]) {
        if (t > a && t < b) { const k = (t - a) / (b - a); dip = Math.sin(k * Math.PI); }
      }
      pitch.rotation.x = -0.12 - dip * 0.75;
    }
    /* 4 · THE OFFERING, to the monk (v16.1: it was the Ajarn's) */
    function present() {
      if (phase !== 'present') return false;
      if (worldSfx) worldSfx('trayset', 0.85, 1, panAt(MD.x, MD.z));
      monk.nod = 1.2;
      if (kit) kit.conduct({ note: 'Gave the offering to the monk with both hands.', s: 0, a: 2 });
      setPhase('bless');
      queueGap(0.7);
      queueLine('mk1come', () => { monkFace(true); monk.nod = SECS.mk1come; monkDo(MONK_TALK, SECS.mk1come); });
      return true;
    }
    /* 4b · THE BLESSING (v16.1). He kneels under the monk's raised seat and
       bows; the monk chants the blessing (the Pali in a Thai monk's mouth) and
       flicks lustral water over him from the silver bowl, three times; then
       (v19.9) the short Itipiso, the Buddha's virtues; then the teaching, Chad's words — "blessings don't replace hard work and
       merit" — and he answers "Sadhu", bows, and stands. Laid on the line
       queue so no line is dropped on a slow frame; the flicks are timed from
       the moment the chant actually starts. */
    let blessing = null;                          // { t0, chantAt, bowAt } while kneeling
    /* v16.5: the praying hands held LOWER than chapter 1's −0.235 (Chad: "move
       the prayer hands down even more so that i cannot see that protruding
       thumbs"). Swept on the phone crop: at −0.34 the thumbs still show, at
       −0.36 a sliver touches the bottom edge, at −0.37 only the tips of the
       joined fingers rise into frame. The lens's vertical angle is fixed, so
       the phone and the desktop agree. */
    const PRAY_Y = -0.37;
    const FLICKS = [3.0, 6.3, 9.8];               // seconds into the chant: its three breaths (v16.2, Arthur)
    /* v21.31 · THE CHANTS, CAPTIONED (Chad: "when player is getting blessing from the monk, and the monk chants his
       lines, i also want subtitles with original pali words and the translated meaning, the same way it is done in
       episode 3 chapter 3 ... for the sakyant ajahn, when the ajahn chants his namo tassa, also add subtitles for
       that"). e3c3's seam (kit.captions): each line up while it is chanted, the Pali over what it means, counted on
       wall time from the moment the voice starts. Timed on each take's own breaths, measured: the blessing's four
       phrases end and begin at 2.71/3.72, 5.83/7.05 and 9.34/10.50 of its 12.74 s; the Itipiso's seven phrases fall
       into Chad's three lines at 7.35/8.44 and 14.82/16.02 of its 26.79 s; the Ajarn says his homage twice, the
       breath between at 5.0–5.7 of 10.57 s */
    const CAPS = {
      bless: [['bless1', 0.05, 3.2], ['bless2', 3.4, 6.45], ['bless3', 6.65, 9.9], ['bless4', 10.1, 12.95]],
      iti: [['iti1', 0.05, 7.9], ['iti2', 8.1, 15.4], ['iti3', 15.6, 27.0]],
      namo: [['namo', 0.05, 5.6], ['namo', 5.75, 10.75]]
    };
    function chantCaps(k) {
      if (!kit || !kit.captions || !CAPS[k]) return;
      const Wd = DATA.words;
      kit.captions(CAPS[k].map(([w, at, end]) => ({ at, end, text: Wd[w], sub: Wd[w + 'en'] })));
    }
    function beginBless() {
      if (phase !== 'bless' || blessing) return false;
      yaw.position.x = BLESS.x; yaw.position.z = BLESS.z;
      if (kit) kit.root(true);
      const face = Math.atan2(-(MON.x - BLESS.x), -(MON.z - BLESS.z));
      turnTo(face, 0.9, { y: SALA.floor + 0.98, span: 0.6, lo: -0.9, hi: 0.8 });
      blessing = { t0: dayClock.t, chantAt: -1, bowAt: -1, flick: 0, mark: 0 };
      /* v16.5 (Chad: "his hands should switch to the same exact praying
         hands pose that was used back in episode 1 chapter 1 option 4") */
      if (kit && kit.pray) kit.pray(true, { secs: 1.4, y: PRAY_Y });
      monkFace(true);
      syncProps();
      if (worldSfx) worldSfx('barestep', 0.45, 0.85);
      after(1.0, () => { if (worldSfx) worldSfx('e3bell', 0.4, 1, panAt(MD.x, MD.z)); });
      /* the blessing keeps its own time whether or not a line sounds (a line
         whose bytes have not arrived is dropped, and every harness runs
         muted): the chant's start is stamped when the queue REACHES it, and
         the queue is held for each chant's and the teaching's own lengths */
      const hold = (secs) => queueFn(() => { if (blessing) speak.until = Math.max(speak.until, blessing.mark + secs); });
      queueGap(2.2);
      queueFn(() => { if (blessing) blessing.chantAt = blessing.mark = dayClock.t; });
      queueLine('mk1chant', () => { monk.nod = SECS.mk1chant * 0.6; monkDo(MONK_BLESS, SECS.mk1chant); chantCaps('bless'); });
      hold(SECS.mk1chant + 0.3);
      /* v19.9 — the short Itipiso straight after (Chad: "Can i add another
         short itipiso chant after that short chant too?"). The whisk is down
         by then (the flicks end 11.4 s into the blessing chant); a chanting
         monk sits still, so he keeps his rest and only his head moves with
         the words. */
      queueGap(0.9);
      queueFn(() => { if (blessing) blessing.mark = dayClock.t; });
      queueLine('mk1iti', () => { monk.nod = SECS.mk1iti * 0.6; chantCaps('iti'); });
      hold(SECS.mk1iti + 0.3);
      queueGap(0.9);
      queueFn(() => { if (blessing) blessing.mark = dayClock.t; });
      queueLine('mk1teach', () => { monk.nod = SECS.mk1teach; monkDo(MONK_TALK, SECS.mk1teach); });
      hold(SECS.mk1teach + 0.3);
      queueGap(0.5);
      queueFn(() => { if (blessing) blessing.bowAt = dayClock.t; });
      queueGap(0.5);
      queueLine('z1sadhu');
      queueGap(1.0);
      queueFn(() => endBless());
      return true;
    }
    function endBless() {
      if (!blessing) return;
      blessing = null;
      if (kit) {
        if (kit.pray) kit.pray(false, { secs: 0.9 });   // v16.5: the hands come down as he stands
        kit.pose('standing', { secs: 0.7 }); kit.root(false);
        kit.conduct({ note: 'Knelt for the monk\'s blessing, and heard what it asks of you.', s: 3, a: 2 });
      }
      monkFace(false);
      setPhase('go');
      goCall();
    }
    /* the pitch while kneeling: looking up at him, a bow as he kneels and a
       bow when he answers — the lens is his head, so the bows are the lens */
    function blessTick() {
      if (!blessing) return;
      const t = dayClock.t - blessing.t0;
      let dip = 0;
      if (t > 0.9 && t < 2.2) dip = Math.sin((t - 0.9) / 1.3 * Math.PI);
      if (blessing.bowAt >= 0) { const u = dayClock.t - blessing.bowAt; if (u > 0 && u < 1.5) dip = Math.sin(u / 1.5 * Math.PI); }
      if (!turning) pitch.rotation.x = 0.30 - dip * 0.95;
      // the flicks, off the chant's own start
      if (blessing.chantAt >= 0) {
        const c = dayClock.t - blessing.chantAt;
        while (blessing.flick < FLICKS.length && c >= FLICKS[blessing.flick] + 0.32) sprinkle(blessing.flick++);
      }
    }
    /* THE WATER: a spray of drops thrown from the whisk's tip toward his face,
       falling as they come, a cold glint on the screen, the sound of it */
    const drops = [];
    let dropP = null;
    if (makeSoftDot) {
      const N = 60, geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3).fill(-999), 3));
      const dot = makeSoftDot(); madeTex.push(dot);
      dropP = new THREE.Points(geo, new THREE.PointsMaterial({ map: dot, size: 0.035, transparent: true, opacity: 0.85, depthWrite: false, color: 0xe8f4ff, fog: false }));
      dropP.frustumCulled = false; world.add(dropP);
      for (let i = 0; i < N; i++) drops.push({ life: 0, p: new THREE.Vector3(), v: new THREE.Vector3() });
    }
    const _tip = new THREE.Vector3(), _to = new THREE.Vector3();
    function sprinkle(i) {
      if (worldSfx) worldSfx('watersprinkle', 0.75, 0.94 + i * 0.05, panAt(MON.x, MON.z) * 0.5);
      if (kit) { kit.flash({ color: '#dcefff', secs: 0.45 }); if (kit.haptic) kit.haptic([18, 30, 12]); }
      monkArmFlick = 1;
      if (!dropP) return;
      whisk.updateWorldMatrix(true, false);
      _tip.copy(whisk.userData.tip).applyMatrix4(whisk.matrixWorld);
      camera.getWorldPosition(_to);
      let n = 0;
      for (const d of drops) {
        if (d.life > 0 || n >= 20) continue;
        n++;
        d.life = 0.7 + hash(n, i) * 0.4;
        d.p.copy(_tip);
        d.v.copy(_to).sub(_tip).multiplyScalar(1.3 + hash(n, i + 7) * 0.5);
        d.v.x += (hash(n, i + 3) - 0.5) * 1.6; d.v.y += 1.2 + hash(n, i + 5) * 0.9; d.v.z += (hash(n, i + 9) - 0.5) * 1.6;
      }
    }
    function dropTick(wdt) {
      if (!dropP) return;
      const a = dropP.geometry.attributes.position;
      let any = false;
      drops.forEach((d, i) => {
        if (d.life > 0) {
          d.life -= wdt; d.v.y -= 9.0 * wdt; d.p.addScaledVector(d.v, wdt); any = true;
          a.array[i * 3] = d.p.x; a.array[i * 3 + 1] = d.p.y; a.array[i * 3 + 2] = d.p.z;
        } else a.array[i * 3 + 1] = -999;
      });
      if (any || dropP.userData.was) a.needsUpdate = true;
      dropP.userData.was = any;
    }
    /* HIS ARM. While he blesses, the right arm is lifted from the shoulder (a
       rotation in the WORLD about his own left-right axis, turned into the
       bone's frame so it is right whatever the rig's rest pose), dipped to the
       bowl, raised, and flicked down on each throw of water; the whisk rides
       his hand. Put back before the mixer runs (the v11.5 law, as the head). */
    let monkArmK = 0, monkArmFlick = 0;
    const _qa = new THREE.Quaternion(), _qp = new THREE.Quaternion(), _qw = new THREE.Quaternion(), _ax = new THREE.Vector3(1, 0, 0);
    const _hp = new THREE.Vector3();
    /* a point IN a hand: k of the way from the wrist (the hand bone) to the
       middle fingertip — the fingers' grip, not the wrist (v17.1) */
    function handGrip(r, k, out) {
      r.hand.getWorldPosition(out);
      if (r.tip) { r.tip.getWorldPosition(_tg); out.lerp(_tg, k); }
      return out;
    }
    const _tg = new THREE.Vector3(), _wUp = new THREE.Vector3(0, -0.035, 0);   // v17.1b (Chad: "The stick should be below his palm, not on top of it"): under the hand
    function monkArmPre() { if (monk.arm && monk.armWrote) monk.arm.quaternion.copy(monk.armWrote); }
    function monkArmPost(wdt) {
      const want = blessing && blessing.chantAt >= 0 && dayClock.t - blessing.chantAt < FLICKS[2] + 1.6 ? 1 : 0;
      monkArmK += (want - monkArmK) * (1 - Math.exp(-wdt * 3.2));
      monkArmFlick = Math.max(0, monkArmFlick - wdt * 3.0);
      if (monk.arm) {
        if (!monk.armWrote) monk.armWrote = new THREE.Quaternion();
        monk.armWrote.copy(monk.arm.quaternion);
        const ang = monkArmK * 1.05 - monkArmFlick * 0.55 * Math.sin(Math.min(1, monkArmFlick) * Math.PI);
        if (Math.abs(ang) > 1e-4) {
          monk.arm.parent.getWorldQuaternion(_qp);
          monk.arm.getWorldQuaternion(_qw);
          _qa.setFromAxisAngle(_ax, -ang);
          _qw.premultiply(_qa);
          monk.arm.quaternion.copy(_qp.invert().multiply(_qw));
          monk.model.updateMatrixWorld(true);
        }
      }
      // the whisk: in his hand while he blesses, across the bowl when not
      if (monk.hand && monkArmK > 0.02) {
        /* v17.1 (Chad: "Why is the stick item on his hand like that? It
           makes no sense"): it hung off the WRIST bone pointing at the lens,
           a bundle floating beside a hand that was not holding it. His rig has
           no finger bones (one tip bone), so it cannot close a fist round a
           handle, and his takes hold the palms up — so the whisk lies UNDER
           THE OPEN HAND (Chad: "below his palm, not on top of it"), its bound
           handle under the middle of the hand and the
           stalks running out past the fingertips the way the hand points, as a
           loosely held brush does; each throw of water tips the stalks up
           toward the one being blessed. */
        handGrip(monk, 0.42, _hp);
        monk.hand.getWorldPosition(_to);
        const fdir = _hp.clone().sub(_to).normalize();
        camera.getWorldPosition(_to);
        const toCam = _to.sub(_hp).setY(0).normalize();
        const dir = fdir.clone().addScaledVector(new THREE.Vector3(0, 1, 0), 0.06 + monkArmFlick * 0.8).addScaledVector(toCam, monkArmFlick * 0.3).normalize();
        whisk.position.copy(_hp).add(_wUp).addScaledVector(dir, -0.04);
        whisk.lookAt(whisk.position.clone().add(dir));
      } else {
        const wr = mdW(bowlL.x - 0.14, bowlL.z);                       // v16.9: across the bowl, in the turned dais's frame (v19.1: wherever placeBowl put it)
        whisk.position.set(wr.x, bowlPos.y + 0.07, wr.z);
        whisk.rotation.set(0, Math.PI / 2 + 0.2 + MD.ry, 0);
        whisk.rotateX(-0.12);
      }
    }
    function monkFace(on) {
      monk.lookPitch = on ? -0.14 : 0;
    }

    /* 4c · THE MAN BY THE WALKWAY: he turns to the player and tells him where
       the Ajarn is. Said again on a resume into 'go', so nobody lands there
       without being told where to go. */
    let helperLook = false;
    function goCall() {
      helperLook = true;
      queueGap(0.8);
      queueLine('hp1room', () => { assistant.nod = SECS.hp1room; });
    }
    function helperTick(wdt) {
      const g = assistant.group;
      let want = HELP_RY;
      if (helperLook) want = Math.atan2(yaw.position.x - g.position.x, yaw.position.z - g.position.z);
      let d = want - g.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      g.rotation.y += d * (1 - Math.exp(-wdt * 2.5));
      // he stops watching once the player has gone down the walkway
      if (helperLook && (roomPhase(phase) || yaw.position.x < WALK.x1 + 2.0)) helperLook = false;
    }

    /* 4d · THE DOOR, AND THE SCENE CHANGE (v16.1: "after opening the door, it
       will be a scene change with a fade to black and fade to scene, put the
       player inside the room, but load all the assets first while fading
       before the room shows up"). The door swings; the black comes up; IN THE
       BLACK he is put inside the room, the room's light is applied, the man
       under the needle is on the stool and the rod is working; then the room
       is WARMED (kit.warm: every texture uploaded, every program compiled, a
       frame drawn with everything forced visible) and every rig in it has
       landed — and only then does the black go. */
    let entering = null;
    let kutiK = 0, roomDoorK = 0, roomDoorWant = 0;
    function openDoor() {
      if (phase !== 'go' || entering) return false;
      entering = { t0: dayClock.t };
      if (kit) kit.root(true);
      if (worldSfx) worldSfx('roomdoor', 0.9);
      after(0.5, () => { if (kit) kit.fade(1, 0.6); });
      /* nothing moves until the black is ALL the way up: the kit's fade runs
         on the frame's clamped dt, so on a device under twenty frames a
         second it takes longer than its 0.6 s (measured on the probe box:
         the room was swapped in with the screen still part-lit) */
      const whenBlack = () => { if (!alive || phase !== 'go' || !entering) return;   // v18.7: an entry cleared under the fade (applyPhase, reset) stops waiting
        if (!kit || kit.getFade() >= 0.99 || dayClock.t - entering.t0 > 12) intoRoom(); else after(0.1, whenBlack); };
      after(1.1, whenBlack);
      return true;
    }
    function placeInRoom(at) {
      const p = at || RIN;
      yaw.position.x = p.x; yaw.position.z = p.z;
      /* v18.7: turned a little further right than v16.1, so the Ajarn, the
         masks over him and the altar row on the east wall are all in a phone's
         frame the moment the black lifts (Chad: "it still must be easily seen
         by the player the moment he enters the room"). v19.1: the altar row
         is on the BACK wall now, left of the masks, so the view is turned back
         to the gap between them — the altar on one side of a phone's frame,
         the masks on the other, the Ajarn at its edge (a phone sees ~37
         degrees across; the two rows and the Ajarn span 49 from here). */
      yaw.rotation.y = Math.atan2(-((ROOM.x - 0.45) - p.x), -((ROOM.z - 2.9) - p.z));
      pitch.rotation.x = -0.04;
      if (kit) kit.daylight(ROOMLIGHT, 0);
    }
    function intoRoom() {
      if (!alive || phase !== 'go') return;
      placeInRoom();
      if (kit) kit.pose('standing', { secs: 0.05 });
      putOther(true); workOn = true; strikeAt = dayClock.t + 1.2;
      setPhase('wait');
      const warmed = kit && kit.warm ? kit.warm() : Promise.resolve(0);
      const t0 = performance.now();
      const landed = () => new Promise(res => {
        const poll = () => ((ajarn.ready && other.ready) || performance.now() - t0 > 8000 || !alive) ? res() : setTimeout(poll, 100);
        poll();
      });
      warmed.then(landed).then(() => {
        if (!alive) return;
        kutiK = 0; if (kutiLeaf) kutiLeaf.rotation.y = 0;
        if (kit) { kit.fade(0, 0.9); kit.root(false); }
        entering = null;
        queueGap(1.1);
        queueLine('z1room');
        queueGap(0.4);
        queueLine('aj1mat', () => { ajarn.nod = SECS.aj1mat; });
      });
    }
    function doorTick(wdt) {
      const want = entering ? 1 : 0;
      kutiK += (want - kutiK) * (1 - Math.exp(-wdt * (want ? 4.0 : 8.0)));
      if (kutiLeaf) kutiLeaf.rotation.y = kutiK * 1.35;
      roomDoorK += (roomDoorWant - roomDoorK) * (1 - Math.exp(-wdt * 3.5));
      if (roomLeaf) roomLeaf.rotation.y = -roomDoorK * 1.3;          // outward, into the passage
    }
    /* 5 · THE WAIT — he sits on the mat and watches the man before him. The
       sequence is laid out once, off the chapter's clock; the lines go
       through the queue so none is dropped on a slow frame. */
    let seated = null;                            // 'mat' | 'stool' while seated
    let otherLeaving = null;
    function sitMat() {
      seated = 'mat'; syncProps();
      yaw.position.x = WAIT.x; yaw.position.z = WAIT.z;
      const face = Math.atan2(-(CUSH.x - WAIT.x), -(CUSH.z - WAIT.z));
      if (kit) kit.root(true);
      turnTo(face, 1.1, { y: SALA.floor + 0.86, span: 1.5, lo: -0.7, hi: 0.7 });
      if (worldSfx) worldSfx('barestep', 0.5, 0.85);
      waitSeq();
    }
    /* v18.7 (Chad: "While the customer is getting his sakyant and playing
       the sit dodge animation, i want a player voiceline to say something
       like 'This guy seems to be in some kind of trance...'"): z1trance follows
       the katha (~6.0-16.6, then 17.2-26.5), and everything after the work —
       the rod stopping, the blow, the man standing, "Next" — moves 5.5 s
       later so the line is said while he is still under the rod. */
    function waitSeq() {
      after(2.4, () => queueLine('z1wait'));
      after(6.0, () => { if (!heard.has('katha2')) { heard.add('katha2'); queueLine('aj1katha', () => { ajarn.nod = SECS.aj1katha; chantCaps('namo'); }, 0.8);
                                                       queueGap(0.6); queueLine('z1trance'); } });
      after(27.0, () => { workOn = false; });
      after(28.1, () => sfxAt('yantblow', CUSH.x, CUSH.z - 0.2, 0.85, 2, 12));
      after(29.7, () => otherLeaves());
      after(31.5, () => queueLine('aj1next', () => { ajarn.nod = SECS.aj1next; }));
      after(33.7, () => {
        seated = null;
        if (kit) { kit.pose('standing', { secs: 0.7 }); kit.root(false); }
        setPhase('seat');
      });
    }
    /* the man stands, wais, and walks out down the steps and away across
       the courtyard — the botak recruit's own walk take, glided under him on
       the same dt his mixer is given (the v9.3 law) */
    /* v16.1: he leaves by the room's door — off the dais, across the planks,
       the door opens for him, and he is gone into the dark beyond it */
    const LEAVE = [{ x: CUSH.x, z: CUSH.z + 0.2 }, { x: CUSH.x - 0.1, z: DAIS.z + DAIS.d / 2 + 0.55 },
                   { x: RDOOR.x + 0.55, z: RDOOR.z - 1.0 }, { x: RDOOR.x, z: RDOOR.z - 0.35 }, { x: RDOOR.x, z: RDOOR.z + 0.4 }];
    /* v18.7: he STANDS first (Sit_to_stand, once, held at its end), then walks.
       The stand carries his hips ~0.36 m forward of where the walk take keeps
       them, so on the frame the takes change the group is moved by exactly the
       hips' jump — he walks on from where he stood up, not from the stool —
       and the path starts there. His height eases from the seated grounding to
       the standing one over the stand (each measured on his skin). */
    function otherLeaves() {
      if (!other.group.visible) return;
      const canStand = !!(other.acts && other.acts[C_STAND] && other.model);
      otherLeaving = { seg: 0, s: 0, t: 0, stand: canStand ? 0 : -1, path: LEAVE };
      if (canStand) other.play(C_STAND, 1, 0.25, true);
      else if (other.acts) other.play(C_WALK, 1.05 / C_STRIDE, 0.5);
    }
    /* v19.3: the stool is his only once the man on it has STOOD UP and walked
       clear of it. 'seat' is set on the chapter's wall clock (4 s after he
       starts to rise), but his stand and his walk run on the frame's clamped
       dt, as his mixer does (the v9.3 law) — so on a phone under twenty frames
       a second he was still rising from the stool when the zone fired, and
       sitting put the camera inside him (photographed on the probe box: the
       back of his head stretched across the frame). */
    function stoolClear() {
      const L = otherLeaving;
      if (!L) return true;
      if (L.stand >= 0) return false;
      return Math.hypot(other.group.position.x - CUSH.x, other.group.position.z - CUSH.z) > 1.0;
    }
    function leaveTick(dt) {
      const L = otherLeaving; if (!L) return;
      const g = other.group;
      if (L.stand >= 0) {
        L.stand += dt;
        const dur = other.acts[C_STAND].getClip().duration, k = Math.min(1, L.stand / dur);
        if (other.seatY !== undefined && other.standY !== undefined)
          other.model.position.y = other.seatY + (other.standY - other.seatY) * k * k * (3 - 2 * k);
        if (L.stand < dur) return;
        g.updateMatrixWorld(true); other.hips.getWorldPosition(_v); const bx = _v.x, bz = _v.z;
        other.play(C_WALK, 1.05 / C_STRIDE, 0);
        g.updateMatrixWorld(true); other.hips.getWorldPosition(_v);
        g.position.x += bx - _v.x; g.position.z += bz - _v.z;
        L.stand = -1;
        L.path = [{ x: g.position.x, z: g.position.z }, ...LEAVE.slice(1)];
        return;
      }
      const P = L.path;
      if (L.seg >= P.length - 1) { g.visible = false; otherLeaving = null; after(1.2, () => { roomDoorWant = 0; }); return; }
      const a = P[L.seg], b = P[L.seg + 1];
      const len = Math.hypot(b.x - a.x, b.z - a.z);
      L.s += 1.05 * dt;
      if (L.s >= len) {
        L.s -= len; L.seg++;
        if (L.seg === 2 && !L.door) { L.door = true; roomDoorWant = 1; sfxAt('roomdoor', RDOOR.x, RDOOR.z, 0.7, 1, 10); }
        return;
      }
      const k = L.s / len;
      g.position.x = a.x + (b.x - a.x) * k; g.position.z = a.z + (b.z - a.z) * k;
      /* off the dais (the first leg), then the room's planks */
      g.position.y = L.seg === 0 ? SALA.floor + DAIS.h * (1 - k) : SALA.floor;
      const want = Math.atan2(b.x - a.x, b.z - a.z);
      let d = want - g.rotation.y; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      g.rotation.y += d * (1 - Math.exp(-dt * 6));
      if (other.acts && other.acts[C_WALK]) other.acts[C_WALK].setEffectiveTimeScale(1.05 / C_STRIDE);
      // through the door and gone
      if (L.seg === P.length - 2) g.visible = k < 0.6;
    }
    /* 6 · THE STOOL — back to the Ajarn, facing out at the courtyard */
    function sitStool() {
      seated = 'stool'; syncProps();
      yaw.position.x = CUSH.x; yaw.position.z = CUSH.z;
      if (kit) kit.root(true);
      /* v16.5 (Chad: "Same for the sakyant part, hands should be praying"):
         together from the moment he sits until a scene takes the hands */
      if (kit && kit.pray) kit.pray(true, { secs: 1.4, y: PRAY_Y });
      turnTo(Math.PI, 1.1, { y: STOOL_TOP + 0.80, span: 0.9, lo: -0.6, hi: 0.55 });
      if (worldSfx) worldSfx('barestep', 0.5, 0.9);
      setPhase('yant');
      queueGap(0.6);
      queueLine('aj1sit', () => { ajarn.nod = SECS.aj1sit; });
      /* v17.6 (Chad: "before the ajahn starts, the ajahn asks the player which
         sakyant design the player would like to choose. Then a window frame
         pops up ... After the player confirms which sakyant, then it goes to
         the flow that you already have"): the question, the window, his
         answer — and only then the breath, the gong and the rod, as before */
      queueGap(0.5);
      queueLine('aj1which', () => { ajarn.nod = SECS.aj1which; });
      queueGap(0.25);
      queueFn(() => chooseYant());
    }
    const YANTS = ['yantgaoyord', 'yanthahtaew', 'yantsroi'];   // Chad's three (v17.6b)
    let yantPick = null;
    function chooseYant() {
      if (!kit || !kit.choose || phase !== 'yant') { yantBegin(); return; }
      /* v17.6b: the seal sounds — the room's own temple bell under a golden
         shimmer (yantseal: three takes of a bell prompt came back as pure
         shimmer, so the bell's body is e3bell's) */
      kit.choose(YANTS, { label: DATA.words.yantLabel, title: DATA.words.yantTitle, confirm: DATA.words.yantConfirm, hint: DATA.words.yantHint,
                          sound: [['e3bell', 0.75], ['yantseal', 0.8]] })
        .then(id => {
          if (!alive || phase !== 'yant' || !id) return;     // torn down under the window: the run starts again
          yantPick = id;
          queueGap(0.35);
          queueLine('aj1chosen', () => { ajarn.nod = SECS.aj1chosen; });
          yantBegin();
        });
    }
    function yantBegin() {
      queueGap(0.5);
      queueLine('aj1breathe', () => { ajarn.nod = SECS.aj1breathe; });
      queueGap(0.4);
      // one stroke of the small gong beside him: the work begins
      queueFn(() => { sfxAt('e3gong', AJ.x + 0.9, AJ.z, 0.55, 1, 12); });
      queueGap(1.1);
      queueFn(() => startYant());
    }
    /* 7 · THE YANT — the heartbeat kind, re-skinned: the tick is the rod's
       own tap (the one engine seam), fourteen strikes quickening from 66 bpm
       as a rod does, and a flinch costs sanity on the frame it happens. */
    function startYant() {
      if (!kit || phase !== 'yant') return;
      workOn = 'player';
      /* v17.6b (Chad: "the ajahn voiceline of namo tassa should start after the
         player clicks start on the heartbeat minigame"): the katha waits for
         START — the event's own onBegin — not for the briefing to open */
      const katha = () => after(0.6, () => { if (!heard.has('katha3')) { heard.add('katha3'); sayLine('aj1katha', 0.7, () => { ajarn.nod = SECS.aj1katha; chantCaps('namo'); }, panOf('aj1katha')); } });
      kit.event({ kind: 'heartbeat', label: DATA.words.evYant, brief: DATA.words.evYantBrief, demo: 'beat', onBegin: katha,
                  n: 14, bpm: 66, win: 0.26, zone: 5.8, lead: 2.0, accel: 0.975, minPeriod: 0.5,
                  tick: 'yantap', tickVol: 0.95, missCost: 3,
                  penalty: { stat: 'sanity' },
                  award: { stat: 'sanity', per: 1, lo: 0, hi: 8 } })
        .then(r => {
          if (!alive) return;
          workOn = false;
          if (r && r.aborted) return;
          stir();
        });
    }
    /* 8 · THE STIRRING. The last strike; he blows on it; and on the frame
       after, it warms — a gold wash from the top of the screen, a shimmer,
       the morning a shade brighter, a tingle in the hands. Nothing more. */
    /* v16.1: in the ROOM now — the room's own look, warmed, and handed back
       to the room's look (not the courtyard's dawn) as it fades */
    const WARM = { ...ROOMLIGHT, hemi: [0xfff0d6, 0x8a765e, 1.35], key: [0xffd8a0, 1.2, 16, 9, 18], fill: [0xe8d8c0, 0.55],
                   vmHemi: [0xfff2dc, 0x94836e, 1.05], vmKey: [0xffd8a8, 0.8] };
    /* v17.6: the yant he chose goes ON HIM — straight into the Sak Yant box,
       never the bag (ink is not carried), and it cannot come off (`fixed`) */
    function yantOn() {
      if (!kit || !yantPick) return;
      for (const y of YANTS) if (y !== yantPick && kit.has(y)) kit.take(y);
      kit.equip(yantPick);
      if (kit.urge) kit.urge(null);
    }
    function stir() {
      yantOn();
      setPhase('turn');
      after(0.5, () => sfxAt('yantblow', CUSH.x, CUSH.z - 0.2, 1.0, 1, 10));
      after(1.6, () => {
        if (worldSfx) worldSfx('yantwarm', 0.9);
        if (kit) {
          kit.flash({ color: '#ffcf7a', secs: 2.4 });
          if (kit.haptic) kit.haptic([40, 60, 30, 90, 20]);
          kit.daylight(WARM, 1.2);
        }
        warmK = 1;
      });
      after(3.2, () => queueLine('z1warm'));
      after(5.4, () => { if (kit) kit.daylight(ROOMLIGHT, 3.5); });
      /* v17.6: and when his line about the warmth has been said, the design
         is shown — the ITEM UNLOCKED splash, its line drawing turning gold;
         the chapter's clock waits under it, so "Finish. Turn around." comes
         when it is closed */
      after(7.9, () => { if (kit && kit.unlock && yantPick) kit.unlock(yantPick, { sub: DATA.words.yantSub }); });
      after(8.0, () => {
        queueLine('aj1done', () => { ajarn.nod = SECS.aj1done; });
        queueGap(0.3);
        queueFn(() => turnRound());
      });
    }
    const faceAjarn = () => Math.atan2(-(AJ.x - yaw.position.x), -(AJ.z - yaw.position.z));
    let turning = null, warmK = 0;
    /* THE LENS TURNS FOR HIM when he sits, kneels or turns round: eased on
       wall time, the neck held narrow while it turns, and the pose's own
       clamp set on the new heading when it lands (CP3: a player who sat on the
       mat with his back to the dais watched a wall through the whole wait) */
    function turnTo(to, secs, o, done) {
      turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done };
    }
    function turnTick(wdt) {
      if (!turning) return;
      const T = turning;
      T.t += wdt / T.secs;
      const k = smooth(Math.min(1, T.t));
      let d = T.to - T.from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      yaw.rotation.y = T.from + d * k;
      if (kit) kit.pose('lying', { y: T.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: T.lo, pitchHi: T.hi, secs: 0.9 });
      if (T.t >= 1) {
        turning = null;
        if (kit) kit.pose('lying', { y: T.y, yaw: T.to, span: T.span, pitchLo: T.lo, pitchHi: T.hi, secs: 0.05 });
        if (T.done) T.done();
      }
    }
    function turnRound() {
      if (worldSfx) worldSfx('barestep', 0.45, 0.8);
      turnTo(faceAjarn(), 1.6, { y: STOOL_TOP + 0.80, span: 0.8, lo: -0.5, hi: 0.6 }, () => {
        pitch.rotation.x = 0.16;                       // and up, to his face
        ajarnFace(true);
        queueGap(0.5);
        queueLine('aj1ask', () => { ajarn.nod = SECS.aj1ask; });
        queueGap(0.7);
        queueFn(() => { setPhase('decide'); if (kit) kit.root(false); startDecision(); });
      });
    }

    /* the Ajarn at work: bursts of strikes and a pause to re-ink, the rod's
       tip on the man's upper back, heard from wherever the player is */
    let workOn = true, strikeAt = 0, burst = 0, strikeK = 0;
    const BACK_OFF = -0.13;        // v18.7: his upper spine to the skin of his back (photographed)
    function workTick(wdt) {
      ajarnTakeTick();
      const onOther = workOn === true && other.group.visible && !otherLeaving;
      rodG.visible = onOther && getState() !== 'cine';
      if (!onOther) return;
      strikeK = Math.max(0, strikeK - wdt * 7);
      if (dayClock.t >= strikeAt) {
        if (burst <= 0) { burst = 6 + Math.floor(hash(dayClock.t | 0, 3) * 6); strikeAt = dayClock.t + 1.6 + hash(dayClock.t | 0, 5) * 1.6; return; }
        burst--; strikeK = 1;
        sfxAt('yantap', CUSH.x, CUSH.z - 0.15, 0.55, 2.5, 16, 0.95 + hash(burst, dayClock.t | 0) * 0.1);
        strikeAt = dayClock.t + 0.42 + hash(burst, 11) * 0.14;
      }
      // the rod: from his right hand to the man's shoulder blade, tapping
      const tip = new THREE.Vector3(CUSH.x + 0.07, STOOL_TOP + 0.58, CUSH.z - 0.17);
      /* v18.7: Chad's customer flinches (Sit_Dodge), so the tip rides HIS back —
         behind his upper spine (he faces +z: behind is −z) — not a fixed point */
      if (other.spine) { other.spine.getWorldPosition(tip); tip.x += 0.05; tip.y += 0.04; tip.z += BACK_OFF; }
      if (ajarn.hand) {
        /* v16.8 (Chad: "put the rod on his right hand while he is doing it"):
           the butt IN his hand, the tip on the man's back 6 cm off the skin
           and driven in on each strike; the rod keeps to between 0.45 and
           1.1 of its length as his hand moves with the take */
        /* v17.1 (Chad: "Fix the rod to his fingers not his wrist"): the hand
           bone IS the wrist; the rod is gripped in the fingers, 60 % of the
           way from the wrist to the middle fingertip, its butt standing 6 cm
           out of the back of the grip as a held rod's does */
        handGrip(ajarn, 0.6, _hp);
        const aim = tip.clone().addScaledVector(tip.clone().sub(_hp).normalize(), -0.06 + strikeK * 0.06);
        const dir = aim.clone().sub(_hp).normalize();
        _hp.addScaledVector(dir, -0.06);
        const L = Math.min(1.1, Math.max(0.45, _hp.distanceTo(aim) / 0.74));
        rodG.position.copy(_hp); rodG.scale.set(1, 1, L); rodG.lookAt(aim);
      } else {
        const butt = new THREE.Vector3(AJ.x + 0.2, SALA.floor + (ajarn.seatTop ?? 1.2) + 0.28, AJ.z + 0.45);
        const dir = tip.clone().sub(butt).normalize();
        // held at the middle, the tip 6 cm off the skin, driven in on each strike
        rodG.position.copy(tip).addScaledVector(dir, -0.72 + strikeK * 0.06 - 0.06);
        rodG.lookAt(tip);
      }
    }

    /* ------------------------------------------------------------- hotspots
       Anchors at EYE height (the v7.5 law), on the thing itself. */
    const hotspots = [
      { id: 'stall', pos: { x: STALL.x + 0.55, y: 1.35, z: STALL.z }, radius: 2.6, prompt: DATA.words.hotStall,
        enabled: () => phase === 'stall', onInteract() { return buyOffering(); } },
      { id: 'shoes', pos: { x: RACK.x, y: 1.1, z: RACK.z + 0.1 }, radius: 2.2, prompt: DATA.words.hotShoes,
        enabled: () => phase === 'shoes', onInteract() { return shoesOff(); } },
      { id: 'wai', pos: { x: WAI.x, y: 1.35 + LIFT, z: WAI.z - 0.9 }, radius: 2.2, prompt: DATA.words.hotWai,
        enabled: () => phase === 'wai' && !kneel, onInteract() { return beginWai(); } },
      { id: 'present', pos: { x: mdW(-0.7, 0.95).x, y: 1.2 + LIFT, z: mdW(-0.7, 0.95).z }, radius: 2.4, prompt: DATA.words.hotPresent,
        enabled: () => phase === 'present', onInteract() { return present(); } },
      { id: 'bless', pos: { x: BLESS.x, y: 1.25 + LIFT, z: BLESS.z - 0.5 }, radius: 2.3, prompt: DATA.words.hotBless,
        enabled: () => phase === 'bless' && !blessing, onInteract() { return beginBless(); } },
      { id: 'door', pos: { x: KDOOR.x + 0.08, y: 1.5 + LIFT, z: KDOOR.z }, radius: 2.2, prompt: DATA.words.hotDoor,
        enabled: () => phase === 'go' && !entering, onInteract() { return openDoor(); } }
    ];

    /* ------------------------------------------------------------- the pile
       THE AJARN IS THE PILE: after the yant he asks, and the decision opens by
       itself; a player who closes it answers him again from the stool. */
    const PILE_POS = new THREE.Vector3(AJ.x, 0, AJ.z);
    const INTERACT_R = 3.2;
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const syncCamera = () => { camera.updateWorldMatrix(true, false); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); };
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, DAIS_TOP + 1.0, PILE_POS.z).project(camera); }
    function pileLive() { return phase === 'decide'; }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (!pileLive() || pileDist() > INTERACT_R) return false;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.18;
    }
    function interactPile() {
      if (getState() !== 'play' || pileDist() >= INTERACT_R || phase !== 'decide') return false;
      startDecision(); return true;
    }

    /* ---------------------------------------------------------- per frame */
    function inSala(x, z) { return x > SALA.x0 && x < SALA.x1 && z < SALA.z1 - 0.1 && z > SALA.z0; }
    function inWalk(x, z) { return x <= SALA.x0 && x > WALK.x1 - 0.2 && Math.abs(z - WALK.z) < WALK.hw + 0.2; }
    function inRoom(x, z) { return Math.abs(x - ROOM.x) < ROOM.hw + 0.5 && z > ROOM.z0 - 0.5 && z < ROOM.z1 + 0.5; }
    function watchTick() {
      const x = yaw.position.x, z = yaw.position.z;
      // the auntie greets him the first time he comes near
      if (phase === 'stall' && !heard.has('hi') && Math.hypot(x - STALL.x, z - STALL.z) < 6.0) {
        heard.add('hi'); queueLine('au1hi', () => talk(auntie, SECS.au1hi));      // (v35.0: she talks as the line begins, now that it may wait for his)
      }
      // and calls after him if he walks into the sala in his shoes
      if (pIdx(phase) <= 1 && inSala(x, z) && !heard.has('shoes')) {
        heard.add('shoes'); talk(auntie, SECS.au1shoes); lineQ.unshift({ name: 'au1shoes', vol: 1.0 });
        if (kit) kit.conduct({ note: 'Walked into the sala in your shoes.', s: 0, a: -2 });
      }
      /* v16.1: v16.0's murmured katha on stepping into the sala was the
         Ajarn's, and the Ajarn is not in the sala any more; the room has it
         (waitSeq), and the sala has the monk's chant at the blessing */
      // the zones: step into the glow and he sits
      if (phase === 'wait' && !seated && Math.hypot(x - WAIT.x, z - WAIT.z) < 0.62) sitMat();
      if (phase === 'seat' && !seated && stoolClear() && Math.hypot(x - zoneSeat.position.x, z - zoneSeat.position.z) < 0.62) sitStool();
    }
    /* THE BEDS, by where he is and what is happening: the dawn everywhere,
       the chant louder toward the ubosot and softer under the sala's roof,
       the music only under the waiting and the rod */
    let lastMix = 0;
    const mixK = { chant: 0.12, music: 0 };
    function mixBeds(wdt) {
      /* v17.6: the choice window and the unlock splash sit OVER the room — the
         room keeps its sound under them (they used to read as "not play" and
         let the music and the room tone fall away while he chose) */
      const st0 = getState(), st = st0 === 'choose' || st0 === 'unlock' ? 'play' : st0;
      const x = yaw.position.x, z = yaw.position.z;
      const under = inSala(x, z) ? 1 : 0;
      const room = inRoom(x, z), roofed = under || inWalk(x, z);
      const chantWant = st === 'play' || st === 'decide' ? (0.10 + 0.20 * THREE.MathUtils.clamp((x + 8) / 16, 0, 1)) * (room ? 0.3 : roofed ? 0.7 : 1) : 0.10;
      let musicWant = 0;
      /* e3wait is levelled to -19 dBFS RMS (masters/v16.0), so 0.45 puts it
         near -26 in the room: over the dawn bed (-25 body x 0.26-0.34) and
         the chant, under every voice — the episode-2 lesson that a bed the
         player cannot hear is not a bed (v9.7, v10.4, v10.7) */
      if (st === 'play') musicWant = phase === 'yant' ? 0.52 : (phase === 'wait' || phase === 'seat') ? 0.45
                                   : phase === 'turn' ? 0.36 : phase === 'bless' ? 0.26 : 0;
      else if (st === 'decide') musicWant = 0.30;
      mixK.chant += (chantWant - mixK.chant) * (1 - Math.exp(-wdt / 1.2));
      mixK.music += (musicWant - mixK.music) * (1 - Math.exp(-wdt / 1.6));
      /* in the room the dawn outside is through a shuttered window, and the
         room has its own tone: the fans, the birds beyond the wall */
      DATA.ambience.beds[0][1] = room ? 0.08 : roofed ? 0.26 : 0.34;
      DATA.ambience.beds[1][1] = mixK.chant;
      DATA.ambience.beds[2][1] = mixK.music;
      DATA.ambience.beds[3][1] = room && (st === 'play' || st === 'decide') ? 0.55 : 0;
    }
    /* v16.4: the bodhi cloth's tail sways, the bells swing */
    const bellQ = new THREE.Quaternion(), bellE = new THREE.Euler(), bellM = new THREE.Matrix4(), bellS = new THREE.Vector3(1, 1, 1);
    function dressTick(t) {
      for (const g of tungs) {
        if (g.tail) { g.m.rotation.x = 0.15 + Math.sin(t * 1.1 + g.ph) * 0.06; continue; }
        g.m.rotation.x = Math.sin(t * 1.3 + g.ph) * 0.09; g.m.rotation.z = Math.sin(t * 0.9 + g.ph * 2) * 0.04;
      }
      for (let i = 0; i < bellHang.length; i++) {
        const ph = i * 0.73;
        bellE.set(Math.sin(t * 2.1 + ph) * 0.2 + Math.sin(t * 3.7 + ph * 2) * 0.06, 0, Math.sin(t * 1.7 + ph * 1.3) * 0.12);
        bellQ.setFromEuler(bellE); bellM.compose(bellHang[i], bellQ, bellS);
        bellIM.setMatrixAt(i, bellM);
        bellE.x *= 1.8; bellE.z *= 1.8; bellQ.setFromEuler(bellE); bellM.compose(bellHang[i], bellQ, bellS);
        leafIM.setMatrixAt(i, bellM);
      }
      bellIM.instanceMatrix.needsUpdate = true; leafIM.instanceMatrix.needsUpdate = true;
    }
    function lifeTick(t, wdt) {
      for (const f of fans) f.rotation.y += wdt * 2.2;
      if (roomFans[0]) roomFans[0].rotation.y += wdt * 2.4;
      if (roomFans[1]) roomFans[1].rotation.z += wdt * 14;
      if (standHead) standHead.rotation.y = Math.sin(t * 0.35) * 0.8;
      if (roomSmoke) {
        const a = roomSmoke.geometry.attributes.position, seed = roomSmoke.userData.seed, N = seed.length, at = roomSmoke.userData.at;
        for (let i = 0; i < N; i++) {
          const k = ((t * 0.1 + seed[i]) % 1);
          a.array[i * 3] = at.x + Math.sin(k * 8 + i) * 0.04 * (1 + k * 3);
          a.array[i * 3 + 1] = at.y + k * 0.9;
          a.array[i * 3 + 2] = at.z + Math.cos(k * 6 + i) * 0.03 * (1 + k * 2);
        }
        a.needsUpdate = true;
      }
      for (let i = 0; i < candles.length; i++) {
        const c = candles[i];
        c.scale.y = 1.8 + Math.sin(t * 11 + i * 1.7) * 0.25 + Math.sin(t * 23 + i) * 0.12;
      }
      if (smokeP) {
        const a = smokeP.geometry.attributes.position, seed = smokeP.userData.seed, N = seed.length;
        for (let i = 0; i < N; i++) {
          const k = ((t * 0.12 + seed[i]) % 1);
          a.array[i * 3] = ALT.x + Math.sin(k * 9 + i) * 0.05 * (1 + k * 3);
          a.array[i * 3 + 1] = SALA.floor + 1.1 + k * 1.3;
          a.array[i * 3 + 2] = ALT.z + 0.72 + Math.cos(k * 7 + i) * 0.04 * (1 + k * 2);
        }
        a.needsUpdate = true;
      }
      dressTick(t); pigeonTick(wdt, t); bellSoundTick(wdt);
      zoneTick(zone, t); zoneTick(zoneSeat, t); zoneTick(zoneBless, t);
      warmK = Math.max(0, warmK - wdt * 0.25);
    }
    function updateNotes(dt, t) {
      const nowW = performance.now() / 1000;
      const wdt = lastMix ? Math.min(0.5, nowW - lastMix) : 0;
      lastMix = nowW;
      // the mixers run in every state (v5.19): a cutscene owns the poses, never the clocks
      for (const r of [ajarn, other, auntie, assistant, monk]) {
        if (!r.mixer || !r.group.visible) continue;
        headPre(r); if (r === monk) monkArmPre();
        if (r === ajarn) ajarnUp(dt);
        r.mixer.update(dt); rootComp(r); r.model && r.model.updateMatrixWorld(true);
        headPost(r, wdt); if (r === monk) monkArmPost(wdt);
      }
      lifeTick(t, wdt);
      mixBeds(wdt);
      leaveTick(dt);
      dropTick(wdt); doorTick(wdt); helperTick(wdt);
      handTray.visible = getState() === 'play' && pIdx(phase) >= 1 && pIdx(phase) <= 3;
      /* v18.8: a fixed 0.17 m to the left put the set half off a portrait
         phone's frame (it sees a third of the width); 0.42 of the visible
         half-width at its depth, never more than 0.17 */
      if (handTray.visible) handTray.position.x = -Math.min(0.17, 0.72 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect * 0.42);
      if (getState() !== 'play') { lastWall = 0; rodG.visible = false; return; }
      const now = performance.now() / 1000;
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        /* (v35.0) the engine says this chapter's own first line ('z1arrive': "Five in the morning, and the temple was already awake.") about two seconds into play, outside the chapter's window for lines: the auntie, who stands within his reach as he comes in, began her greeting 1.3 s before he had
           finished (v5.30: one voice at a time; found by the examiner, 25 Dec 2026). The window is booked for it, as the next chapter has done since v18.5; and, as there, only a run that begins in the courtyard says it: taken up again in the master's room it was not five in the morning any more */
        const p0 = kit ? kit.getPhase() : null, fresh = !p0 || String(p0).split(':')[0] === PHASES[0];
        DATA.voiceLine = fresh ? 'z1arrive' : null;
        if (fresh) speak.until = booked = Math.max(speak.until, dayClock.t + 2.2 + SECS.z1arrive + 0.3);
        applyPhase(p0);
      }
      runTodo(); runSpeak(); runQueue();
      watchTick(); kneelTick(); blessTick(); turnTick(wdt); workTick(wdt);
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume
       Every phase is its own receipt; the world is made to match it. A resume
       mid-sequence lands at the start of that sequence, standing: the wait is
       sat again, the stool is sat again (the rod has not started), and the
       question after the yant is asked again from the stool. */
    function applyPhase(p) {
      if (!PHASES.includes(p)) p = 'stall';
      if (booked && pIdx(p) > 0) { if (speak.until === booked) speak.until = dayClock.t; booked = 0; }      // (put down further on in the morning, nothing waits for its first line)
      seated = null; kneel = null; turning = null; otherLeaving = null; blessing = null; entering = null;
      if (p === 'yant') p = 'seat';
      if (pIdx(p) >= pIdx('seat')) putOther(false); else putOther(true);
      workOn = pIdx(p) < pIdx('seat');
      /* v16.1: a phase in the ROOM lands in the room, in its light — where the
         save stood him if that was inside it, else just inside the door; the
         curtain has warmed it. A phase before it lands in the wat's dawn. */
      if (roomPhase(p)) {
        const x = yaw.position.x, z = yaw.position.z;
        if (inRoom(x, z)) { const r = yaw.rotation.y; placeInRoom({ x, z }); yaw.rotation.y = r; }
        else placeInRoom();
      } else if (kit) kit.daylight(null, 0);
      if (p === 'turn' || p === 'decide') {
        yaw.position.x = CUSH.x; yaw.position.z = CUSH.z;
        seated = 'stool';
        if (kit) { kit.pose('lying', { y: STOOL_TOP + 0.80, yaw: faceAjarn(), span: 0.8, pitchLo: -0.5, pitchHi: 0.6, secs: 0.05 }); kit.root(false); }
        if (kit && kit.pray) kit.pray(true, { secs: 0, y: PRAY_Y });   // v16.5: still on the stool, hands still together
        yaw.rotation.y = faceAjarn();
        ajarnFace(true);
        setPhase('decide');
        return;
      }
      if (kit) { kit.pose('standing', { secs: 0.05 }); kit.root(false); if (kit.pray) kit.pray(false, { secs: 0 }); }
      setPhase(p);
      if (p === 'go') goCall();                     // told again where the Ajarn is
    }

    /* ---------------------------------------------------------- lifecycle */
    function putAjarn() {
      ajarn.group.visible = true; ajarn.nod = 0; ajarn.lookYaw = 0; ajarn.lookPitch = 0;
      ajBlessUntil = 0; ajWas = !!workOn; ajUp = 0;
      if (ajarn.acts) ajarn.play(workOn ? AJ_WORK : AJ_REST, 1, 0);
    }
    /* v16.8: the take follows the work — the answering take while the rod is
       going, the thumbs-up ONCE on the frame the work stops (the slap on the
       back), then the idle. Read in workTick every frame, so a resume, a
       replay or a skipped scene cannot leave him in the wrong one. */
    let ajBlessUntil = 0, ajWas = true;
    function ajarnTakeTick() {
      if (!ajarn.acts) return;
      const working = !!workOn;
      if (working && !ajWas) { ajBlessUntil = 0; ajarn.play(AJ_WORK, 1, 0.5); }
      if (!working && ajWas) {
        ajarn.play(AJ_BLESS, 1, 0.4, true);
        ajBlessUntil = dayClock.t + ajarn.acts[AJ_BLESS].getClip().duration;
      }
      if (!working && ajBlessUntil && dayClock.t >= ajBlessUntil) { ajBlessUntil = 0; ajarn.play(AJ_REST, 1, 0.6); }
      ajWas = working;
    }
    /* v35.0 (R238 to R242): AT REST HE SITS UP, as the line below has always said he does when he speaks to you. His rest
       take, Chair_Sit_Idle_M, is no rest: from its 1.2 s to its 8.8 it folds him down over his own lap (measured: his head 41 cm
       before his hips and 25 cm lower), up for three seconds and down again, all through the four endings, whose pictures are laid
       for his face in the middle (on a phone half of it was off the left side). The take is gone about in its upright stretch alone,
       from 9.55 s over its own seam to 0.55 s and back, slowest at both ends: every bone is the take's own, breath and all */
    const AJ_UP = { mid: 10.4, way: 0.85, secs: 7 };
    let ajUp = 0;
    function ajarnUp(dt) {
      const a = ajarn.acts && ajarn.acts[AJ_REST]; if (!a) return;
      const T = a.getClip().duration; ajUp = (ajUp + dt) % AJ_UP.secs;
      a.timeScale = 0; a.time = (AJ_UP.mid + AJ_UP.way * Math.sin(ajUp / AJ_UP.secs * Math.PI * 2) + T) % T;
    }
    /* WHEN HE SPEAKS TO YOU he sits up: the same rig's other sitting take,
       parked on its upright opening frame (v8.0 measured it: the head is over
       the hips for the first eighth of the clip, then it folds), and his head
       lifted to the man in front of him. The doze is for when he works. */
    function ajarnFace(on) {
      if (!ajarn.acts) return;
      /* he looks up at you; the idle is his rest take, and a blessing still
         in its gesture is let finish (ajarnTakeTick hands over to the idle) */
      if (on) { if (!ajBlessUntil && !workOn) ajarn.play(AJ_REST, 1, 0.6); ajarn.lookPitch = -0.12; }
      else putAjarn();
    }
    function snap() { return { phase }; }
    function restore() {
      putAjarn();
      ajarn.nod = 0;
      if (kit) kit.root(false);
      handTray.visible = false;
      /* an ending leaves the room for the courtyard's dawn; the card is over
         the room again, where he sat */
      roomDoorWant = 0; roomDoorK = 0; if (roomLeaf) roomLeaf.rotation.y = 0;
      if (kit && roomPhase(phase)) kit.daylight(ROOMLIGHT, 0);
    }
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      /* v17.6: a replay sits on the stool again and chooses again, so the
         yant from the run before comes off with the run (the v8.1 law, in the
         bag's form — the torch precedent) */
      yantPick = null;
      if (kit) for (const y of YANTS) if (kit.has(y)) kit.take(y);
      booted = false; booked = 0; dayClock.t = 0; lastWall = 0;
      DATA.voiceLine = 'z1arrive';   // (v35.0) the boot decides again whether it is said
      pigeonReset(); bellNext = 2;                     // v16.4: the flock back on the paving
      seated = null; kneel = null; turning = null; otherLeaving = null; workOn = true; strikeAt = 0; burst = 0; warmK = 0;
      blessing = null; entering = null; helperLook = false; monkArmK = 0; monkArmFlick = 0;
      kutiK = 0; roomDoorK = 0; roomDoorWant = 0;
      if (kutiLeaf) kutiLeaf.rotation.y = 0; if (roomLeaf) roomLeaf.rotation.y = 0;
      assistant.group.rotation.y = HELP_RY; monkFace(false);
      monkBack = null; if (monk.acts) monk.play(MONK_REST, 0, 0, false, 0);   // v16.8: a replay finds him at rest (the v8.1 law)
      for (const d of drops) d.life = 0;
      for (const t of stallTrays) t.visible = true;
      putAjarn(); putOther(true);
      if (kit) {
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });      // v16.5
        kit.daylight(null, 0); kit.presence(0);
        kit.setPhase('stall');
      }
      phase = 'stall';
      syncProps();
    }
    /* v16.4 · THE GROUND under a point (the engine's groundAt seam): the sala's
       base and the walkway at the floor's height, the staircase a ramp from
       the base's edge down to its foot, the private room at the floor's
       height, and the courtyard at zero */
    /* v16.9: the temple's base (its landing, the hall and the ledges the
       collision keeps him off), the staircase in front of it, the front
       door's threshold (0.26 m, then 0.18 — measured off the model), the
       walkway out of its west door */
    function groundAt(x, z) {
      if (x < -200) return SALA.floor;
      if (Math.abs(x) <= STAIR.hw && z > STAIR.top && z < STAIR.foot) return SALA.floor * (STAIR.foot - z) / (STAIR.foot - STAIR.top);
      if (x > FDOOR.x0 - 0.1 && x < FDOOR.x1 + 0.1 && z > FDOOR.z0 && z < FDOOR.z1) return SALA.floor + (z > -2.45 ? 0.26 : 0.18);
      if (x >= TBASE.x0 && x <= TBASE.x1 && z >= TBASE.z0 && z <= STAIR.top) return SALA.floor;
      if (x < TBASE.x0 && x >= WALK.x1 - 0.1 && Math.abs(z - WALK.z) <= WALK.hw + 0.15) return SALA.floor;
      return 0;
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      /* v16.4: a column from the ground its centre stands on — collision samples
         1.0 m above the GROUND now, so a column on the raised floor must reach
         past 1.1 + 1.0 (the engine's groundAt seam) */
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0;
        bb.max.y = Math.max(bb.max.y, groundAt((bb.min.x + bb.max.x) / 2, (bb.min.z + bb.max.z) / 2) + 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      // v16.9: the temple, from its own mesh — and its back door, behind the altar
      for (const [x0, z0, x1, z1] of TEMPLE_BLOCK) out.push(new THREE.Box3(new THREE.Vector3(x0, 0, z0), new THREE.Vector3(x1, SALA.floor + 1.8, z1)));
      out.push(new THREE.Box3(new THREE.Vector3(-1.2, 0, SALA.z0 - 1.4), new THREE.Vector3(1.5, SALA.floor + 1.8, SALA.z0 + 0.05)));
      // both daises, the man by the walkway, the waiting man
      for (const D of [DAIS, MD]) {
        const turned = Math.abs(Math.sin(D.ry || 0)) > 0.5, hx = (turned ? D.d : D.w) / 2, hz = (turned ? D.w : D.d) / 2;   // v16.9: the monk's is turned
        out.push(new THREE.Box3(new THREE.Vector3(D.x - hx - 0.14, 0, D.z - hz - 0.14), new THREE.Vector3(D.x + hx + 0.14, SALA.floor + 1.4, D.z + hz + 0.14)));
      }
      // v18.7: the dais's front step, under the customer's feet
      out.push(new THREE.Box3(new THREE.Vector3(STEP.x - STEP.w / 2 - 0.14, 0, STEP.z - STEP.d / 2), new THREE.Vector3(STEP.x + STEP.w / 2 + 0.14, SALA.floor + 1.4, STEP.z + STEP.d / 2 + 0.14)));
      out.push(new THREE.Box3(new THREE.Vector3(HELP.x - 0.35, 0, HELP.z - 0.35), new THREE.Vector3(HELP.x + 0.35, SALA.floor + 1.8, HELP.z + 0.35)));
      out.push(new THREE.Box3(new THREE.Vector3(BENCH.x - 0.4, 0, BENCH.z1), new THREE.Vector3(BENCH.x + 0.75, SALA.floor + 1.4, BENCH.z0)));
      return out;
    }
    function dispose() {
      alive = false;
      DATA.voiceLine = 'z1arrive';   // (v35.0) DATA outlives the build
      if (treeStand) treeStand.userData.disposeTrees?.();   // BEFORE the sweep: the kit's maps are shared (v6.15)
      if (ordTrees) ordTrees.userData.disposeTrees?.();
      camera.remove(handTray);
      const geos = new Set(), mats = new Set();
      const sweep = (root) => root.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      sweep(world); sweep(handTray);
      scene.remove(world);
      for (const r of [ajarn, other, auntie, assistant, monk]) r.mixer?.stopAllAction();
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      if (film) { scene.remove(film.root); }
      S = null;
    }

