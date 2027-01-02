    /* ---------------------------------------------------------- per frame */
    /* the room's own motion, on wall time, whenever the room is the world drawn (its fan, the aircon's louvre, the
       pinwheel in the fan's air) — in play and in its films alike; the possessions will set fanK (CP7) */
    let roomWall = 0;
    function roomFrame(now) {
      const dt = roomWall ? Math.min(0.1, now - roomWall) : 0; roomWall = now;
      if (worldOf(yaw.position.x) !== 'R') return;
      lookFrame(false);
      if (roomLive.fan) { roomLive.fanA = (roomLive.fanA + dt * 6.0 * roomLive.fanK) % (Math.PI * 2); roomLive.fan.rotation.y = roomLive.fanA; }
      if (roomLive.louvre) roomLive.louvre.rotation.x = 0.45 + 0.3 * Math.sin(now * 2 * Math.PI / 11);
      if (roomLive.real) { const to = getState() === 'cine' ? 0 : 1, was = roomLive.playW == null ? to : roomLive.playW, w = was + Math.max(-dt / 1.2, Math.min(dt / 1.2, to - was)); if (w !== roomLive.playW) { roomLive.playW = w; roomLive.real(roomLive.lookK); } }      // (his room while it is walked in: world_room.js, playW)
      if (roomLive.pinwheel) roomLive.pinwheel.rotation.z += dt * 1.6 * roomLive.fanK;
      if (!roomLive.yantDone && kit && getState() === 'play') { roomLive.yantDone = true; yantPrint(); }
      smokeFrame(now);
    }
    /* THE INCENSE'S SMOKE (V13): a thread from each lit stick's ember — soft billboards rising off the tip on wall time,
       swaying and spreading as they climb and thinning out — that LEANS toward him while a yield fills (smokeLean, from
       openFrame) and rises STRAIGHT when he keeps the door shut (smokeStill, ending D's payoff). Painted, never a light;
       drawn only over an ember that burns, so it rides the stick down as it burns and dies with the ember */
    const SMOKE_N = 14;                                      // (at 7 a thread read as a string of beads: by photograph)
    function smokeFrame(now) {
      if (!roomLive.smoke) {
        const tS = tex(makeWispT(THREE, cnv));             // (World M's cloud of puffs, at this size, was not seen at all: by photograph)
        roomLive.smoke = roomLive.embers.map(() => Array.from({ length: SMOKE_N }, (_, j) => {
          const m = new THREE.SpriteMaterial({ map: tS, color: 0xd6d0c8, transparent: true, opacity: 0, depthWrite: false, fog: false }); mats.push(m);
          const sp = new THREE.Sprite(m); sp.visible = false; worldR.add(sp); return { sp, ph: j / SMOKE_N };
        }));
      }
      const lean = roomLive.smokeLean || 0, still = roomLive.smokeStill || 0;
      roomLive.embers.forEach((em, i) => {
        /* (v24.2, L5-7: and not a thread the lens stands in — the little one's close-up kneels on his stick's line, 0.16–0.21
           m from it, and his thread ran up the middle of the frame through his face; his ember is under the frame there) */
        const on = em.visible && Math.hypot(em.position.x - yaw.position.x, em.position.z - yaw.position.z) > 0.30;
        for (const s of roomLive.smoke[i]) {
          if (!on) { s.sp.visible = false; continue; }
          const u = (now * 0.3 + s.ph + i * 0.37) % 1;            // its place up the thread (0 → 1 in a little over three seconds)
          /* a thin thread off the tip, curling and widening as it climbs (the sway and the width grow with the height) */
          const sway = (1 - 0.85 * still) * (0.003 + 0.034 * u * u) * Math.sin(now * 1.3 + i * 2.1 + u * 6.0);
          const ln = 0.24 * lean * u * u;                          // (toward the mat: −x, and across to its z)
          const ax = MAT.x - em.position.x, az = MAT.z - em.position.z, al = Math.hypot(ax, az) || 1;
          s.sp.position.set(em.position.x + ln * ax / al + 0.3 * sway, em.position.y + 0.004 + 0.36 * u, em.position.z + ln * az / al + sway);
          const sz = 0.014 + 0.095 * u * u * (1 - 0.45 * still);
          s.sp.scale.set(sz, Math.max(0.05, sz * 1.6), 1);         // (tall enough that each overlaps the next)
          s.sp.material.opacity = 0.5 * Math.min(1, u * 8) * Math.pow(1 - u, 1.3);
          s.sp.visible = true;
        }
      });
    }
    /* THE SAK YANT HE CHOSE (chapter 1), printed and pinned to his cork board: read once, on his first frame in the room,
       from the equipped Sak Yant box (none — a player who came in by the selector — and the board carries no print) */
    function yantPrint() {
      const id = ['yantgaoyord', 'yanthahtaew', 'yantsroi'].find(i => kit.equipped && kit.equipped(i));
      if (!id || !roomLive.yantBoard) return;
      const k = { yantgaoyord: 'gao', yanthahtaew: 'hah', yantsroi: 'sroi' }[id], A = { gao: 0.84, hah: 1.6, sroi: 0.66 }[k], w = 0.11;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * A), M({ map: tex(makeYantCloth(THREE, cnv, k)), roughness: 0.9 }));
      m.position.set(0.215, 0.08, 0.004); m.rotation.z = 0.025; roomLive.yantBoard.add(m); roomLive.yantPrint = m;
      const pn = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), M({ color: 0xc82a20, roughness: 0.4 })); pn.position.set(0.215, 0.08 + w * A / 2 - 0.012, 0.009);
      roomLive.yantBoard.add(pn);
    }
    let cntWall = 0;
    /* THE BEDS (CP11, §9.3): one mix for play and every film, eased on wall time from the world he is in and the hour the
       room's light says it is (the look a beat or a shot sets — so a film, a resume and an ending land on the same mix
       the light does). World S: the shop's air at the counter, the corridor after hours outside it (the opening film
       carries its own corridor); World R: the flat at night and its fan, 3 a.m. (DEEP, and from the aftermath on), the
       morning at the window (DAWN, MORNING — lower in the day's AFTERNOON and DRAINED), the night sinking under a
       possession's own light, the little one's water (BLUE, in his film); World M: the courtyard at first light (D).
       And the music under play: the offerings' khim (k5care) until the box is wound — the box's own tune is the lullaby
       and the two never play together — and the question's held tone (k5night) from the question to the last opening;
       both silent in every film, which has its own. Levels against the files' RMS (night -30, deep -34, dawn -26, water
       -24, the fan -26): the room near -40 dBFS, the water -28.
       v24.3 (the sound buff, masters/v24.2/L3-sound-report.md): the room was ~10 dB quieter than the rest of episode 3
       (its beds -40 against e3c1's -29, and nothing on a phone once the duck takes them 8 dB lower under a line) — every
       bed comes up to -34…-37 dBFS when nobody speaks; the counter gets the shop after closing under its air and its own
       music (k5counter, from the cloth's opening until the box plays; the box's tune then plays ON, a loop, at half under
       film K's music and a little under the owner's asks); the offerings' second loop from the incense on; the question's
       held tone FROM the question (L3-4: it came in 17 s after it); the decision's own music from z5fasc; COME BACK's climb
       following his level (L3-1); a heartbeat under each yield, rising with the hold (§4.3; L3-12: a hesitant hold had
       outlasted its riser in silence); film M's hall at night and D's courtyard at first light their own beds (L3-8); the
       grey afternoons (A, C) the afternoon's bed, no longer the dawn's birds at a third; and World S's beds go down with the
       epilogue's black */
    const bedMix = { air: 0, mall: 0, night: 0, fan: 0, deep: 0, dawn: 0, under: 0, care: 0, held: 0,
                     shopnight: 0, counter: 0, box: 0, care2: 0, decide: 0, climb: 0, heart: 0, tnight: 0, court: 0, day: 0 };
    const BED_TAU = { care: 2.0, held: 2.0, care2: 2.0, counter: 2.0, box: 1.2, decide: 1.0, climb: 0.6, heart: 0.35 };
    function mixBeds(wdt, st) {
      if (!(wdt > 0)) return;
      const w = worldOf(yaw.position.x), L = roomLive.lookName || 'NIGHT';
      const film = st === 'cine', card = st === 'result' || st === 'complete';
      const want = { air: 0, mall: 0, night: 0, fan: 0, deep: 0, dawn: 0, under: 0, care: 0, held: 0,
                     shopnight: 0, counter: 0, box: 0, care2: 0, decide: 0, climb: 0, heart: 0, tnight: 0, court: 0, day: 0 };
      if (w === 'S') {
        const out = yaw.position.z > 0.15;
        const dark = endLive.shot === 'epi' && endLive.epiU > EPI.fade0;   // (the epilogue's black: the counter goes with its picture)
        if (fLive.shot !== 'O' && !dark) { want.air = out ? 0.05 : 0.2; want.mall = out ? 0.4 : 0.22; want.shopnight = out ? 0.12 : 0.32; }
        if (!card && !dark && endLive.shot !== 'epi') {
          /* (v24.5, R1 P1: under a film's own music the box is not heard — film K's vow ran it at 0.12 under two other
             tunes at other tempi for a minute; it plays on, and is heard again where the film hands back) */
          if (cntLive.lull) want.box = film ? 0 : 0.39;
          else if (!film && cntLive.opened && phase === 'counter') want.counter = cntDone.has('vow') ? 0.2 : 0.28;
        }
      } else if (w === 'R') {
        /* (CP13: the little one's water holds through COME BACK too — its look is SURFACE, and the water went to 0 the
           moment the climb began, under the deepest blue) */
        const little = fLive.shot === 'little' && (L === 'BLUE' || L === 'SURFACE');
        /* (CP12, the endings: C's harsh small hours are ONLY THE FAN, the room emptied of its night; A's grey afternoon
           is the fan and the day bed, as the plan's A table has it (CP13); D's night is three in the morning, after the
           possessions, so it is the deep bed; and D's years and the home film's weeks — a day and a night every two
           seconds — hold one quiet morning under the music rather than flicker through five beds) */
        const years = (endLive.on === 'D' && /^y\d/.test(endLive.shot)) || (homeLive.on && wallNow() - (homeLive.weeksT || 0) < 0.3);
        const bare = film && L === 'HARSH';
        const day = L === 'DAWN' || L === 'MORNING', aft = L === 'AFTERNOON' || L === 'DRAINED';
        const deep = L === 'DEEP' || (L === 'BLUE' && !little) || (!film && (phase === 'after' || phase === 'decide'))
                  || (film && endLive.on === 'D' && L === 'NIGHT');
        const poss = L === 'RED' || L === 'AMBER' || L === 'SURFACE' || little;
        if (years) want.dawn = 0.3;
        else if (bare) { /* only the fan */ }
        else if (day) want.dawn = 0.42;
        else if (aft) want.day = 0.53;
        else if (deep) want.deep = 0.9;
        else want.night = poss ? (L === 'SURFACE' ? 0 : 0.15) : 0.55;
        want.under = little ? 0.6 : 0;
        if (roomLive.fan) want.fan = (bare || L === 'DRAINED' ? 0.32 : day || aft || years ? 0.13 : 0.22) * roomLive.fanK;
        if (!film && !card) {
          /* the offerings' khim until the drinks are given, the second loop from the incense on, crossfaded (tau 2 s) */
          if (phase === 'care' && drinksN() < 3) want.care = 0.22;
          else if (phase === 'care' || (phase === 'sit' && !(careLive.boxOpenTo >= 1))) want.care2 = 0.24;
          if (OPEN_I[phase] !== undefined || (phase === 'sit' && openLive.busy)) want.held = 0.2;   // (L3-4: from the question)
          if (phase === 'decide' || (phase === 'after' && openLive.fasc)) want.decide = 0.25;   // (from "...fascinated by it" through the panel)
        }
        /* the heartbeat under a yield: rising with the hold, easing away when he lets go (it drains with the fill) */
        if (openLive.busy && openLive.kid >= 0 && phase !== 'after') want.heart = openLive.held ? 0.16 + 0.27 * cl01(openLive.k) : 0.1 * cl01(openLive.k);
        /* COME BACK's climb: from START (onBegin) to the surfacing, louder as he rises (0.18 -> 0.92) */
        if (littleLive.climbOn) want.climb = 0.17 + 0.15 * cl01((littleLive.lv - 0.18) / 0.74);
      } else if (w === 'M') {
        if (endLive.on === 'D') want.court = 0.53;           // D's temple at first light
        else if (film) want.tnight = 0.47;                   // film M's hall at night (L3-8: it had no sound of its own)
      }
      for (const k in bedMix) {
        const tau = BED_TAU[k] || 0.9;
        bedMix[k] += (want[k] - bedMix[k]) * (1 - Math.exp(-wdt / tau));
      }
      const B = DATA.ambience.beds;
      /* (CP13: and the room's sound sinks under a yield, by k — eased by openFrame, so the film that takes over finds it
         coming back rather than jumping) */
      const sink = w === 'R' ? openLive.sink : 1;
      B[0][1] = bedMix.air; B[1][1] = bedMix.mall; B[2][1] = bedMix.night * sink; B[3][1] = bedMix.fan * sink; B[3][3] = Math.max(0.4, roomLive.fanK);
      B[4][1] = bedMix.deep * sink; B[5][1] = bedMix.dawn; B[6][1] = bedMix.under; B[7][1] = bedMix.care; B[8][1] = bedMix.held * sink;
      B[9][1] = bedMix.shopnight; B[10][1] = bedMix.counter; B[11][1] = bedMix.care2;
      B[12][1] = bedMix.decide; B[13][1] = bedMix.climb; B[14][1] = bedMix.heart; B[15][1] = bedMix.tnight;
      B[16][1] = bedMix.court; B[17][1] = bedMix.day * sink;
      /* v24.5 (R1-3): the counter's music box is its own loop (loopAt), not a bed — begun on the lid, from its head, at its
         level at once (as a bed it faded in under its first notes and, on a replay, came in mid-phrase), held at the box's
         mix while the lid is up, and brought down when it shuts (or the run is reset) */
      const bs0 = cntLive.boxSrc;
      if (cntLive.lull && !(bs0 && !bs0.__ended)) {
        cntLive.boxSrc = loopAt('k5boxloop', want.box, ...atCnt(CNT_BOX));
        if (cntLive.boxSrc) { bedMix.box = want.box; cntLive.boxSrc.__gv = want.box; }
      } else if (!cntLive.lull && bs0) { sfxDown(bs0, 0.6); cntLive.boxSrc = null; }
      const bs = cntLive.boxSrc;
      if (bs && bs.__g && Math.abs((bs.__gv ?? -1) - bedMix.box) > 0.004) {
        try { bs.__g.gain.setTargetAtTime(bedMix.box, bs.context.currentTime, 0.05); } catch { /* over */ }
        bs.__gv = bedMix.box;
      }
    }
    /* v24.3 · THE PLACES' OWN NOISES (e3c3's ambTick, v21.13 — the fix for the same "too quiet"): one at a time on the
       chapter's clock from their own seeded stream, each panned to where it comes from, a third quieter while a line is
       said, in play only and never under a panel or a yield. His room at 22:50: a gecko on the wall by the window, a
       motorbike on the road below, a dog far off across the estate, the lift's motor through the corridor wall, a
       neighbour's gate down the corridor, the fridge and the tap in the kitchen through his door; at three in the morning
       only the gecko, the tap, the dog, the fridge and the night bus. The shop after closing: the guard's keys down the
       corridor, a far lift's chime, a cleaner's mop, a walkie-talkie, the escalator, a shutter coming down. reset() rewinds
       the stream (the v8.1 law) */
    const sideA = (lo, hi) => (ambRand() < 0.5 ? -1 : 1) * (lo + ambRand() * (hi - lo));
    const AMB5 = {
      room: [
        { n: 'k5gecko', v: 0.5, len: 2.5, at: () => ({ x: 1.55, z: -0.2 + ambRand() * 1.6 }) },
        { n: 'k5moto', v: 0.25, len: 5.0, at: () => ({ x: 4.5, z: sideA(0, 4) }) },
        { n: 'k5dog', v: 0.3, len: 3.0, at: () => ({ x: 14, z: sideA(2, 9) }) },
        { n: 'k5liftmotor', v: 0.57, len: 5.0, at: () => ({ x: -1.7, z: 2.6 }) },
        { n: 'k5gate', v: 0.34, len: 3.0, at: () => ({ x: DOOR.x + sideA(1.5, 4), z: 3.4 }) },
        { n: 'k5fridge', v: 0.13, len: 4.0, at: () => ({ x: -0.6, z: 3.4 }) },
        { n: 'k5drip', v: 0.6, len: 3.0, at: () => ({ x: -0.6, z: 3.4 }) },
      ],
      late: [
        { n: 'k5gecko', v: 0.45, len: 2.5, at: () => ({ x: 1.55, z: -0.2 + ambRand() * 1.6 }) },
        { n: 'k5drip', v: 0.6, len: 3.0, at: () => ({ x: -0.6, z: 3.4 }) },
        { n: 'k5dog', v: 0.26, len: 3.0, at: () => ({ x: 14, z: sideA(2, 9) }) },
        { n: 'k5fridge', v: 0.13, len: 4.0, at: () => ({ x: -0.6, z: 3.4 }) },
        { n: 'k5bus', v: 0.23, len: 5.0, at: () => ({ x: 6, z: sideA(0, 5) }) },
      ],
      mall: [
        { n: 'k5guard', v: 0.37, len: 5.0, at: () => ({ x: SX + sideA(2, 8), z: 2.5 }) },
        { n: 'k5liftding', v: 0.35, len: 3.0, at: () => ({ x: SX + sideA(8, 14), z: 3.5 }) },
        { n: 'k5mop', v: 0.36, len: 4.8, at: () => ({ x: SX + sideA(3, 10), z: 2.5 }) },
        { n: 'k5walkie', v: 0.16, len: 2.5, at: () => ({ x: SX + sideA(2, 8), z: 2.5 }) },
        { n: 'k5escal', v: 0.18, len: 5.0, at: () => ({ x: SX + sideA(6, 12), z: 4.0 }) },
        { n: 'k5shutter', v: 0.2, len: 3.5, at: () => ({ x: SX + sideA(5, 14), z: 2.5 }) },
      ],
    };
    const AMB5_SEED = 0x2433;
    let ambSeed = AMB5_SEED, ambAt = 0, ambBusy = 0, ambLast = '', ambN = 0, ambSrc = null;
    function ambRand() {
      ambSeed = (ambSeed + 0x6D2B79F5) | 0; let t = ambSeed;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function ambTick() {
      if (!worldSfx || (soundOff && soundOff())) return;
      const w = worldOf(yaw.position.x);
      const panel = !!(kit && kit.eventActive && kit.eventActive());
      const pool = w === 'S' ? (phase === 'counter' ? AMB5.mall : null)
                 : w === 'R' ? (['care', 'sit', 'open1', 'open2', 'open3'].includes(phase) && !openLive.busy ? AMB5.room
                              : phase === 'after' ? AMB5.late : null) : null;
      if (!pool || panel) { ambAt = 0; return; }
      if (!ambAt) { ambAt = dayClock.t + 4 + ambRand() * 6; return; }
      if (dayClock.t < ambAt || dayClock.t < ambBusy) return;
      let k = Math.floor(ambRand() * pool.length);
      if (pool[k].n === ambLast) k = (k + 1 + Math.floor(ambRand() * (pool.length - 1))) % pool.length;
      const sd = pool[k], at = sd.at();
      const vol = sd.v * (dayClock.t < speak.until ? 0.66 : 1) * (0.85 + 0.3 * ambRand());
      const src = worldSfx(sd.n, vol, 0.94 + 0.12 * ambRand(), panAt(at.x, at.z) * 0.8);
      if (src) {
        ambSrc = src;                                                 // (v24.5, R1-5: brought down if a film begins under it)
        ambN++; ambLast = sd.n; ambBusy = dayClock.t + sd.len + 0.8;
        ambAt = dayClock.t + (w === 'S' ? 10 + ambRand() * 10 : 9 + ambRand() * 11);
      } else ambAt = dayClock.t + 1.5;
    }
    function updateNotes(dt, t) {
      const now = wallNow();
      roomFrame(now);
      /* the counter's motion — the owner's mixer, the things he sets down, the box — on WALL time and ABOVE the state's
         return, so his films draw them too (v5.19: the mixers above the cine return); the lean rides the chapter clock */
      const wdt = cntWall ? Math.min(0.5, now - cntWall) : 0; cntWall = now;
      peopleTick(wdt); setsTick(wdt); boxTick(wdt);
      /* (v24.2, L1-9: a film owns the camera — a play-time turn or lean still in flight when one starts is void, or its
         tween, on the chapter clock that stands still under a film, held the film's camera half-turned throughout) */
      if (getState() === 'cine') { cntLive.view = null; cntLive.lean = null; } else { viewTick(); leanTick(); }
      careFrame(wdt); openFrame(wdt);
      const st = getState();
      /* (v24.5, R1-5: a place's noise still sounding when a film begins goes with the place — the guard's keys, a mop or
         the escalator ran on into film M, a room noise into a possession) */
      if (st === 'cine' && ambSrc) { sfxDown(ambSrc, 0.5); ambSrc = null; }
      mixBeds(wdt, st);
      const live = st === 'play' || st === 'unlock' || st === 'choose';
      /* a Continue into the room is put there UNDER the chapter card, so the card lifts on the world it resumes in */
      if (!booted && !preplaced && kit) {
        const RA = resumeAt(kit.getPhase());
        if (RA) { preplaced = RA.w; placeIn(RA.w); }
      }
      if (!live) { lastWall = 0; return; }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        applyPhase(kit ? kit.getPhase() : null);
      }
      runTodo(); runSpeak(); runQueue();
      ambTick();                                           // v24.3: the places' own noises
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume
       A Continue lands on the order still open, in its world (§10.1). Until CP6 there are no offerings, so a care
       phase resumes at the mat. */
    function resumeAt(p0) {
      const tag = String(p0 || '').split(':'), p = PHASES.includes(tag[0]) ? tag[0] : 'counter';
      if (PHASES.indexOf(p) >= PHASES.indexOf('care')) return { w: 'R', at: p, tag: tag[1] || '' };
      return null;
    }
    function applyPhase(p) {
      const RA = resumeAt(p);
      if (RA) {
        careResume(RA.at === 'care' ? RA.tag : CARE_ORDER.slice(0, 8).join(','));
        if (RA.at === 'open3' && RA.tag === 'mat') seated = true;   // (v24.2, L1-8: seated before toWorld posts the order — no false COMPLETE as openResume sits him)
        toWorld(RA.w, true, RA.at, RA.at === 'care' || (RA.at === 'open3' && RA.tag === 'mat') ? RA.tag : undefined);   // (v24.2: open3's 'mat' kept)
        if (['open1', 'open2', 'open3', 'after', 'decide'].includes(RA.at)) openResume(RA.at, RA.tag);   // where the last possession left him (CP7)
        return;
      }
      const tag = String(p || '').split(':');
      /* a first arrival: his look down a little, so the owner's face and the three on the glass are both in the frame (by
         photograph: at the spawn's own pitch the three's feet were cut by the bottom edge) */
      /* (CP13, the save lens: the phase reads 'counter' with no receipts on a normal arrival, and the look was skipped —
         the bundle sat under the resting hand on a phone) */
      if (!p || p === 'counter') { yaw.rotation.y = DATA.spawn.rot; pitch.rotation.x = -0.22; }   // (on him: he speaks first; the cloth's opening turns the look to the three)
      counterResume(tag[0] === 'counter' ? tag[1] : '');          // the counter, as its receipts say (§10.1)
    }

    /* ---------------------------------------------------------- lifecycle */
    /* the room as build() leaves it, at 22:50 (the reset law: whatever a phase or a film moves, the next run finds where
       it began) — its clock, its fan, its door and drawer shut, the music box's lid down, no stick lit; the glows and the
       window are the NIGHT look's (reset() sets it). The printed Sak Yant stays: it is what he wears. */
    function roomReset() {
      roomClock('22:50');
      roomLive.fanK = 1;
      for (const k in bedMix) bedMix[k] = 0;           // (CP11: the beds start again from silence, the v8.1 law)
      if (roomLive.door) roomLive.door.rotation.y = 0;
      if (roomLive.drawer) roomLive.drawer.position.z = DESK_DRAWER_Z;
      if (roomLive.boxLid) roomLive.boxLid.rotation.x = 0;
      for (const em of roomLive.embers) em.visible = false;
    }
    /* the counter as build() leaves it (the reset law): the bundle wrapped on the glass, nothing else out, the box shut and
       silent, no beat said, no lean, no film's look */
    function counterReset() {
      cntDone.clear(); cntBusy = false; kidForce(1, null);
      cntLive.opened = false; cntLive.helloOn = false; cntLive.lean = null; cntLive.view = null; cntLive.ownerLook = 0; cntLive.lookPt = null;
      cntLive.lull = false; cntLive.boxOpen = cntLive.boxOpenTo = 0; cntLive.windT = 0;
      sfxDown(cntLive.boxSrc, 0.1); cntLive.boxSrc = null;     // (v24.5: the box's loop, from its head next run)
      for (const S of cntLive.sets) setShow(S, false, true);
      setShow(cntLive.bundleSet, true, true);
      if (cntLive.box) { cntLive.box.lid.rotation.x = 0; cntLive.box.key.rotation.x = 0; cntLive.box.drum.rotation.x = 0; }
      for (const P of people) { P.talkUntil = 0; P.bkT = 0; P.bkU = P.nodU = null; }
      if (fLive.hands) { fLive.hands.visible = true; fLive.hands = null; }   // a film cut short by a reset gives his hands back too
      madeF.end(); cardF.end();                // (and its sets, its windows, its lens and its look)
    }
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0;
      ambSeed = AMB5_SEED; ambAt = 0; ambBusy = 0; ambLast = ''; ambN = 0;   // v24.3: the places' noises from the top
      sfxDown(ambSrc, 0.1); ambSrc = null;                                   // (v24.5: and the one sounding, down)
      worldRun++; wDark = false; decOpen = false; seated = false;
      worldM.visible = false;
      roomReset();
      counterReset();
      careReset();
      openReset();
      endReset();                              // (whatever an ending touched, as build() left it: CP8)
      grocerAt(1); doorsTo(0);                 // (the corridor as play has it: the grocer's shut, the doors shut — CP9)
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      if (kit) {
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.hold) kit.hold(null);
        if (kit.handPose) kit.handPose(null, 0, { secs: 0 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        kit.presence(0);
        look('NIGHT', 0);                      // the room as it is at 22:50 (its glows, the window), for the next arrival
        kit.daylight(null, 0);                 // and the light of the world the chapter begins in
        kit.setPhase('counter');
      }
      phase = 'counter';
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      return out;
    }
    function dispose() {
      alive = false;
      for (const g of treeStands) g && g.userData.disposeTrees?.();   // (CP5: before the sweep, or it walks into the shared kit — v6.15)
      treeStands.length = 0;
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      /* the parsed scans hold the geometry and the material the clones share: freed once, through the parse */
      for (const p of parsedGlb.values()) p.then(({ scene: sc }) => sc.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
          m.dispose();
        }
      })).catch(() => {});
      /* (v29.1, R124: the code review) the things that ride his hands are built outside the world (kit.hold carries them),
         so the sweep above never met their shapes: the three drinks carried together (R112), and the one bottle, the
         lighter and the sticks before them; their shapes are freed with the world's (their materials are the chapter's
         own, made by M and freed with `mats`) */
      for (const h of [careLive.held, careLive.carry3, careLive.lighter, careLive.sticks]) if (h && h.g) h.g.traverse(o => { if (o.geometry) geos.add(o.geometry); });
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    /* THE ENDINGS' THINGS, made now (CP13, the films lens — v14.15's law: they were built on first use, on screen, each
       texture painted and uploaded and each program compiled in the middle of a scene). Every one is built here, under
       the curtain, hidden; and a map an ending SWAPS in (the late dashboard, the calendar's pages, the laptop's thread,
       D's crossed months) is hung on a hidden scrap, so the curtain's warm uploads it with the rest */
    {
      const P = endProps(); cProps(); const D = dProps();
      dashLate(true); dashLate(false); calSwap('A'); calSwap('C'); calSwap(null); laptopPage(true); laptopPage(false);
      if (D.calPage && D.cals.length) { D.calPage.material.map = D.cals[0]; D.calPage.material.needsUpdate = true; }   // (its program with a map, from the start)
      for (const m of [P.dashL, P.calA, P.calC, P.page && P.page.t, ...(D.cals || [])]) {
        if (!m) continue;
        const hp = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), B({ map: m }));
        hp.visible = false; hp.position.set(0, 1.5, 0); worldR.add(hp);
      }
    }

    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => true,
      /* v35.0 (Chad's R307, 29 Dec 2026: "facial animations", inside his own shots): the owner's face moves, on Chad's own model of him (src/faces/plain.mjs); what he feels on each line: masters/v34.0/faces/notes/e3c5.txt */
      faced: { load: 'e3c5faces', secs: SECS, people: { owner: { person: () => cntLive.owner, file: 'ownerhf', code: 'ow5', body: /BakedMaterial/, self: { seed: 7, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.45, knit: 0.35, lift: 0.6, blink: 4.9, apart: 2.0, low: 0.22 }, mood: ['calm', 0.3] } } },
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      /* v24.3, L3-5: his bare feet on the room's tiles (the engine's shod four on concrete were the loudest thing in a
         22:50 bedroom); the counter and the temple keep the engine's */
      stepSound: () => (worldOf(yaw.position.x) === 'R' ? 'k5step' : null),
      /* the sky where he is: the room, at the origin, keeps the engine's own; the shop and the temple carry theirs with
         them (chapter 4's L4-2 — away from the origin the engine's sky stood out of reach) */
      skyAt: () => worldOf(yaw.position.x) === 'R' ? null : { x: yaw.position.x, z: yaw.position.z },
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      film: { SX, MX, ROOM, SHOP, RCNT, OWN, MAT, R_ARRIVE, S_SPAWN, worldM, SH },   // (SH: the shop's handles — its doors, the grocer's shutter — for probes, CP9)
      pileVia: { what: 'his room\'s mat (the home film carries him there)', x: MAT.x, z: MAT.z },
      arrivals: [{ what: 'his room (the home film puts him inside its door)', x: R_ARRIVE.x, z: R_ARRIVE.z },
                 { what: 'beside his desk (standing up from the chair puts him there, CP13)', x: STAND_UP.x, z: STAND_UP.z }],
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine,
      look, presets: PRESETS, room: roomLive,                 // the room's looks (§10.2), for the films and for probes
      kids: () => kidLive.map(L => ({ key: L.K.key, ready: L.ready })),
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], world: worldOf(yaw.position.x),
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null,
                     seated, decOpen, kids: kidLive.map(L => L.K.key + (L.ready ? '' : '?')),
                     counter: { step: cntStep(), done: cntTag(), busy: cntBusy, opened: cntLive.opened, lean: !!cntLive.lean,
                                owner: !!(cntLive.owner && cntLive.owner.ready) },
                     care: { step: careStep(), done: careTag(), busy: careBusy, carry: careLive.carry, seat: careLive.seat, foamed: careLive.foamed },
                     open: { busy: openLive.busy, kid: openLive.kid, k: +openLive.k.toFixed(2), came: littleLive.cameBack, slips: littleLive.slipN } }),
      counter: { solve: leanSolve, LEAN, sets: cntLive.sets, live: cntLive },   // the counter's handles (§4.0b), for probes
      careLab, careLive,                                       // PLAY I's held moments and its live state (CP6), for probes
      madeF, cardF, introF, homeF,                             // the counter's films' controllers (film M, film K), the opening film's and the home film's (CP9): every picture a function of their clock
      redF, shyF, littleF, W,                                  // the three possessions' controllers (CP7), and the words their events show
      endT: { begin: endBegin, frame: endFrame, metta: endMetta, live: endLive, props: endProps, END },   // the endings' controller (CP8), and its clocks (for probes)
      redStampTo, redStampAuto, redStampEnd, comeBegin, comeClimb, surfaceStart, surfaceFrame,
      openLive, doubles: { of: doubleOf, set: doubleSet, off: doublesOff }, cityOut,   // (for probes)
      ownerTalk: (secs) => personTalk(cntLive.owner, secs),    // a film's line from the owner rides his talking take
      ownerNod: () => { if (cntLive.owner) cntLive.owner.nodT = performance.now() / 1000; },   // and his nod (the opening's beckon, CP13)
      nightSet,
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

