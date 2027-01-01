    /* ------------------------------------------------------------- hotspots
       Anchors at EYE height on the thing itself (the v7.5 law).
       v21.9 (Chad: "the objective markers all have a timing that automatically
       completes if the user camera faces it. I don't want this auto timer,
       instead the user either has to tap it, click it, or press E on each
       objective in order to complete it and move to the next"): the four
       look-spots (v22.5: six) are PRESSED, never timed — `pressAim` (the twenty-eighth
       seam): E, the badge or a click under pointer lock presses the one the
       reticle is on; a tap or an unlocked click on its mark, or on the thing
       itself (`hits`, a box round it), presses it from anywhere in reach.
       The framed amulets are the trays in the staff's counter now: since
       v21.8 the wall behind it holds Chad's shelves of images, and the
       line ("Somdej, Phra Rod, Nang Phaya...") names amulets. */
    const _tapRay = new THREE.Raycaster(), _tapPtr = new THREE.Vector2(), _tapHit = new THREE.Vector3();
    const tapBox = (x0, y0, z0, x1, y1, z1) => {
      const bb = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
      return (cx, cy) => {
        camera.updateMatrixWorld();
        _tapPtr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
        _tapRay.setFromCamera(_tapPtr, camera);
        return !!_tapRay.ray.intersectBox(bb, _tapHit);
      };
    };
    const hotspots = [
      { id: 'lkWall', lookKey: 'wall', pos: { x: -3.2, y: 1.15, z: -3.4 }, radius: 9, aim: 0.30, pressAim: true, once: true, markFar: 9, markY: 0.25, prompt: W.lookWall,
        hits: tapBox(LCNT.x0 - 0.05, 0.35, LCNT.z1 - 0.05, LCNT.x1 + 0.05, LCNT.top + 0.02, LCNT.z0 + 0.05),   // the staff's counter, its trays
        enabled: () => phase === 'browse' && !browseHeld(), onInteract() { return lookAt('wall'); } },
      { id: 'lkTim', lookKey: 'tim', pos: { x: LPT.x, y: RCNT.top + 0.12, z: LPT.z }, radius: 6, aim: 0.20, pressAim: true, once: true, markFar: 6, prompt: W.lookTim,
        hits: tapBox(LPT.x - 0.13, RCNT.top - 0.02, LPT.z - 0.15, LPT.x + 0.13, RCNT.top + 0.40, LPT.z + 0.15),   // the LP Tim on its stand
        enabled: () => phase === 'browse' && !browseHeld(), onInteract() { return lookAt('tim'); } },
      { id: 'lkAltar', lookKey: 'altar', pos: { x: 0, y: 1.45, z: ALTAR.z + 0.1 }, radius: 9, aim: 0.30, pressAim: true, once: true, markFar: 9, prompt: W.lookAltar,   // (v21.8: on the row's Buddha and the monk before it)
        hits: tapBox(-ALTAR.w / 2 - 0.05, 0, SHOP.z0, ALTAR.w / 2 + 0.05, 2.45, ALTAR.z + ALTAR.d / 2 + 0.05),   // the altar, its row and the screen behind
        enabled: () => phase === 'browse' && !browseHeld(), onInteract() { return lookAt('altar'); } },
      /* (v21.9: the row's middle, its mark in the space between the row and the shelf-shrine over it — on the row it
         would stand on a master's face, under it it read as the owner's) */
      /* (v21.10: it opens the masters' gallery, and is not `once` — it stays until every page has been read) */
      { id: 'lkMasters', lookKey: 'masters', pos: { x: SHOP.x1 - 0.05, y: MSTR.y0 + MSTR.h / 2, z: MSTR.z }, radius: 9, aim: 0.26, pressAim: true, markFar: 9, markY: MSTR.h / 2 + 0.11, prompt: W.lookMasters,
        hits: tapBox(SHOP.x1 - 0.2, MSTR.y0 - 0.03, MSTR.z - MSTR.half - 0.04, SHOP.x1, MSTR.y0 + MSTR.h + 0.04, MSTR.z + MSTR.half + 0.04),   // the six portraits, one row (v21.10: its measured length)
        enabled: () => phase === 'browse' && !looked.has('masters') && !browseHeld(), onInteract() { return galleryBegin(); } },   // (v21.11: not while the owner introduces it; v21.21: nor while any line of the browse is said)
      /* v22.5 · THE LERSI MASKS (Chad: "add another objective at the row of lersi masks. The player should say a
         voiceline after clicking the objective marker on the row of lersi masks"): on the masks' middle, its mark in
         the strip between their spires and the ceiling; the tap box the masks and their two shelves (LERSI, measured).
         They hang at 1.25-2.65 m, over the Buddha row on the altar (0.94-1.76), which is what his line is about. Like
         every look: pressed, never timed, held while any line of the browse is said, spent once */
      { id: 'lkLersi', lookKey: 'lersi', pos: { x: LERSI.x, y: LERSI.y + LERSI.h / 2, z: SHOP.z0 + 0.36 }, radius: 9, aim: 0.26, pressAim: true, once: true, markFar: 9,
        markY: LERSI.h / 2 + 0.13, prompt: W.lookLersi,
        hits: tapBox(LERSI.x - LERSI.w / 2, LERSI.y - 0.03, SHOP.z0, LERSI.x + LERSI.w / 2, LERSI.y + LERSI.h + 0.02, SHOP.z0 + 0.012 + LERSI.d),
        enabled: () => phase === 'browse' && !browseHeld(), onInteract() { return lookAt('lersi'); } },
      /* v22.5 · THE SHELF OF BUDDHAS (Chad: "also add another objective at the shelf of buchas"): Chad's shelf of
         images by the door, the first of the three on the staff's wall (SHELF_ZS[0]) — Buddhas on every one of its five
         rows among monks, hermits and deities. The anchor on its upper rows (the counter hides the lower ones from the
         floor), its mark just over its top; the tap box the shelf itself. The same rules as every other look */
      { id: 'lkShelf', lookKey: 'shelf', pos: { x: SHELF_X + SHELF.d / 2, y: 1.35, z: SHELF_ZS[0] }, radius: 9, aim: 0.26, pressAim: true, once: true, markFar: 9,
        markY: 0.70, prompt: W.lookShelf,
        hits: tapBox(SHELF_X - SHELF.d / 2, 0, SHELF_ZS[0] - SHELF.w / 2, SHELF_X + SHELF.d / 2, 1.92, SHELF_ZS[0] + SHELF.w / 2),
        enabled: () => phase === 'browse' && !browseHeld(), onInteract() { return lookAt('shelf'); } },
      { id: 'owner', pos: { x: OWN.x - 0.05, y: 1.45, z: OWN.z }, radius: 2.7, prompt: W.hotOwner, markY: 0.3,   // (just over his head: at the default it stood under the objective box from the counter — VP-4)
        enabled: () => phase === 'owner', onInteract() { return giftBegin(); } },
      { id: 'mat', pos: { x: MAT.x, y: 1.0, z: MAT.z }, radius: 1.5, prompt: W.hotMat, markY: -0.55,   // (just over the mat's glow: 1.45 m up it read as the altar's, beside a second marker — VP-5)
        enabled: () => phase === 'join' && !seated && wornNow(), onInteract() { kneel(); return true; } },
      /* (the anchor at 1.45, near eye height, the mark still just over the bundle at 1.13: at 1.05 the badge and the
         "!" went out as he walked up to the table — 55° under a level gaze at the table's edge, the v14.1 class, GF-2.
         At the default 0.55 the mark had stood at eye height and read as over the medium's table, eight metres on) */
      { id: 'joss', pos: { x: JOSS_W.x, y: 1.45, z: JOSS_W.z }, radius: 2.2, prompt: W.hotIncense, markY: -0.32,
        enabled: () => phase === 'arrive' && !inc && !shrDark, onInteract() { return incenseBegin(); } },
      { id: 'stool', pos: { x: STOOL_W.x, y: 0.95, z: STOOL_W.z }, radius: 1.6, prompt: W.hotStool, markY: 0.15,   // (at 0.5 it stood behind the WISDOM bar and under the objective at reach — VP-4)
        enabled: () => phase === 'wait' && !sitB, onInteract() { sitDown(); return true; } }
    ];

    /* ---------------------------------------------------------- per frame */
    function watchTick() {
      const x = yaw.position.x, z = yaw.position.z;
      if (phase === 'join' && !seated && wornNow() && Math.hypot(x - MAT.x, z - MAT.z) < 0.5) kneel();
      if (phase === 'wait' && !sitB && Math.hypot(x - STOOL_W.x, z - STOOL_W.z) < 0.5) sitDown();
      /* (v21.9: the owner no longer calls him over when he walks up to the
         counter or after 45 s of wandering — the browse ends on the fourth
         press, and only there; see lookAt) */
    }
    /* THE BEDS: the mall's murmur through the glass (louder by the front);
       the radio's Thai music while it is on (v21.8: from the start, until the
       owner turns it off for the monk); the melody nobody else hears from the
       monk's last word, through the trance and into its film; the dance's own
       cloth and feet. All four go to nothing at the shrine. */
    let danceTo = 0, rite = false;
    const mixK = { mall: 0.3, chant: 0, dance: 0, move: 0, lor: 0, room: 0, bed: 0, rit: 0, gal: 0, galDuck: 0, air: 0, walla: 0, ins: 0, fan: 0 };
    let mixCard = false;
    function mixBeds(wdt, st) {
      const atShop = !inShrine(yaw.position.x);
      const front = THREE.MathUtils.clamp((yaw.position.z + 4.5) / 4.0, 0, 1);
      /* (v21.2: the radio plays Thai traditional music now — Chad turned down every chant — and two melodies in
         different keys and tempos fight, where a chant under the piphat never did; so as the melody nobody else
         hears comes up, the radio sinks under it to a quarter and stays there through the trance. The room still
         hears its radio; he hears the other thing) */
      const under = 1 - 0.75 * THREE.MathUtils.clamp(mixK.dance / 0.85, 0, 1);
      /* (v21.8: the radio plays while he browses, as a shop's does — a background, 0.3 where it was 0.42 under the
         owner's Namo — and the owner turns it off for the monk's chant) */
      let mall = atShop ? 0.12 + 0.2 * front : 0, ch = atShop && radioOn ? 0.3 * under : 0, dn = atShop ? danceTo * 0.85 : 0, mv = 0;
      if (phase === 'trance' && atShop) { mv = 0.5; }
      if (danceHalt) { dn = 0; mv = 0; ch = 0; }        // the trance film: the music STOPS
      if (st === 'cine' && !booted) { mall = 0.25; ch = 0; dn = 0; mv = 0; }     // the opening film has its own sounds
      const ease = (k, to, s) => k + (to - k) * (1 - Math.exp(-wdt / s));
      mixK.mall = ease(mixK.mall, mall, 0.8); mixK.chant = ease(mixK.chant, ch, 1.2);
      mixK.dance = ease(mixK.dance, dn, dn > mixK.dance ? 4.0 : danceHalt ? 0.05 : 1.5); mixK.move = ease(mixK.move, mv, danceHalt ? 0.05 : 1.0);
      if (danceHalt) mixK.chant = ease(mixK.chant, 0, 0.05);
      /* WORLD B: the street louder by the shutters, the room tone, the bed the
         readings are given over, and once he has roared, the rites' drum */
      const inB = !atShop, outK = THREE.MathUtils.clamp((yaw.position.z + 3.0) / 4.0, 0, 1);
      /* under the outcome and sealed cards the night goes quiet: the rites'
         drum and the reading bed stop and the street and the room sink (the
         ending's own music is what the card is read over) */
      const card = st === 'result' || st === 'complete';
      const lor = inB ? (card ? 0.06 : 0.08 + 0.32 * outK) : 0, room = inB ? (card ? 0.1 : 0.26) : 0;
      /* ST-2: the endings hold the rites' drum and the room tone down with a duck, and the duck is cleared as the
         scene ends — so on the card's first frame both sprang back to their play levels and only then eased away
         (the drum climbing back under the outcome card). The two the scenes duck land on the card's own level. */
      if (card && !mixCard && inB) { mixK.rit = 0; mixK.room = room; }
      mixCard = card;
      const bed = inB && !card && !roarDone && !rite ? (phase === 'arrive' ? 0.22 : 0.3) : 0;
      const rit = inB && !card && (roarDone || rite) ? 0.5 : 0;
      mixK.lor = ease(mixK.lor || 0, lor, 0.8); mixK.room = ease(mixK.room || 0, room, 0.8);
      mixK.bed = ease(mixK.bed || 0, bed, bed > (mixK.bed || 0) ? 2.0 : 0.6); mixK.rit = ease(mixK.rit || 0, rit, 1.2);
      /* v21.10: while the masters' gallery is open its own bed rises and the shop's radio and the mall sink under it.
         v21.25 (Chad: "the background music of the shop clashes with the music of this gallery mode. The background
         music should be softened heavily while this gallery mode opens, and priority is on the music of this gallery
         mode"): two melodies in different keys collide even 16 dB apart (measured in the phone band, 300 Hz–5 kHz: the
         radio at 0.3 x 0.2 sat at -41 dBFS RMS against the gallery's bed at -26), and the radio sank only as fast as the
         bed rose. Now the radio goes down to 8 % of its level on its own duck (galDuck: 0.18 s here, and the engine's
         0.3 s glide on the loop after it — the full −22 dB in about two seconds, the window's bell and his answer over
         the first of it), the gallery's bed comes up to 0.7 (+2 dB): about 26 dB apart; the shop's air and the mall's
         murmur, which carry no melody, sink to a fifth as before. v21.26: and the radio is held down until the
         gallery's bed has all but gone (under 0.12) before it comes back — the two returned and left at about the same
         rate, so for half a second after a close both melodies sat within a few dB of each other again */
      const galTo = st === 'gallery' ? 0.7 : 0;
      mixK.gal = ease(mixK.gal || 0, galTo, galTo > (mixK.gal || 0) ? 1.0 : 0.6);
      const galHeld = st === 'gallery' || (mixK.gal || 0) > 0.12;
      mixK.galDuck = ease(mixK.galDuck || 0, galHeld ? 1 : 0, galHeld ? 0.18 : 0.8);
      const galUnder = 1 - 0.8 * THREE.MathUtils.clamp((mixK.gal || 0) / 0.7, 0, 1);
      const radioUnder = 1 - 0.92 * THREE.MathUtils.clamp(mixK.galDuck || 0, 0, 1);
      /* v21.13 (CP3, Chad: "Some parts are too quiet"): the shop's own air — the A/C and its fans — under everything
         in World A, sinking under the melody nobody else hears; the corridor's people through the glass, louder by the
         front; in World B the lorong's crickets, louder by the shutters, and the shrine's ceiling fan. Levelled against
         the files' measured RMS (shopair -19, mallwalla -30, nightinsects -18, shrinefan -26 dBFS): the room tones near
         -38, the people -39 at the back to -32 at the glass, the crickets -42 inside to -30 at the door. Nothing new
         under the opening film, which has its own sounds */
      const filmA = st === 'cine' && !booted;
      const sinkD = 1 - 0.5 * THREE.MathUtils.clamp(mixK.dance / 0.85, 0, 1);
      const air = atShop && !filmA ? (danceHalt ? 0.05 : 0.11 * sinkD) : 0;
      const walla = atShop && !filmA && !danceHalt ? (0.36 + 0.44 * front) * under : 0;
      const ins = inB ? (card ? 0.05 : 0.06 + 0.22 * outK) : 0;
      const fan = inB ? (card ? 0.08 : 0.17 * (1 - 0.5 * outK)) : 0;
      mixK.air = ease(mixK.air || 0, air, 1.0); mixK.walla = ease(mixK.walla || 0, walla, 0.8);
      mixK.ins = ease(mixK.ins || 0, ins, 0.8); mixK.fan = ease(mixK.fan || 0, fan, 0.8);
      const B = DATA.ambience.beds;
      B[0][1] = mixK.mall * galUnder; B[1][1] = mixK.chant * radioUnder; B[2][1] = mixK.dance; B[3][1] = mixK.move;
      B[4][1] = mixK.lor; B[5][1] = mixK.room; B[6][1] = mixK.bed; B[7][1] = mixK.rit; B[8][1] = mixK.gal;
      B[9][1] = mixK.air * galUnder; B[10][1] = mixK.walla * galUnder; B[11][1] = mixK.ins; B[12][1] = mixK.fan;
    }
    const ZONE_T0 = wallNow(), _cq = new THREE.Quaternion();
    function lifeTick(wdt) {
      const t = wallNow() - ZONE_T0;
      camera.getWorldQuaternion(_cq);
      for (let i = 0; i < flames.length; i++) {
        if (!flames[i].visible) continue;
        flames[i].userData.core.scale.y = 2.2 * (1 + Math.sin(t * 11 + i * 1.7) * 0.16 + Math.sin(t * 23 + i) * 0.07);
        flames[i].userData.glow.quaternion.copy(_cq);
      }
      lpGlowTick(t);
      zone.visible = phase === 'join' && !seated && wornNow();
      zoneTick(zone, t);
      zoneB.visible = phase === 'wait' && !sitB;
      zoneTick(zoneB, t);
      jossSmokeTick(t);
      medStandTick(wdt);
      toolsFlyTick(wdt);                                   // v21.30: the sword and the bell carried down to the table
      shrineTick(wdt, t);
    }

    /* v21.13 (CP3): THE PLACES' OWN NOISES, one at a time on the chapter's clock from their own seeded stream (the
       e2c3 bush stream's shape, v11.3): in the shop, the mall beyond the glass — a neighbour's roller shutter, a
       trolley, a phone ringing next door, a cash drawer, a plastic bag, a child laughing past, slippers; at the shrine,
       the lorong and the room — a house gecko on the wall, a motorbike and a car going by, a dog and a cat far off, the
       kopitiam's cups, a neighbour's TV, a wind chime at the door. Each panned to where it comes from; the street's
       louder by the shutters; a third quieter while a line is being said. Never two at once, never over the monk's
       chant, the trance, the call to the table or the roar, nothing under a panel (they run in play only); reset()
       rewinds the stream (the v8.1 law) */
    const sideX = (lo, hi) => (ambRand() < 0.5 ? -1 : 1) * (lo + ambRand() * (hi - lo));
    const AMB = {
      shop: [
        { n: 'mshutter', v: 0.30, len: 3.5, at: () => ({ x: sideX(6, 12), z: 2.5 }) },
        { n: 'trolley', v: 0.30, len: 5.0, at: () => ({ x: sideX(0, 10), z: 2.5 }) },
        { n: 'phonering', v: 0.14, len: 2.7, at: () => ({ x: sideX(6, 7), z: -3.0 }) },
        { n: 'cashdraw', v: 0.18, len: 2.5, at: () => ({ x: sideX(6, 7), z: -2.0 }) },
        { n: 'bagrustle', v: 0.26, len: 2.5, at: () => ({ x: sideX(0, 4), z: 1.0 }) },
        { n: 'childpass', v: 0.18, len: 3.5, at: () => ({ x: sideX(2, 9), z: 2.5 }) },
        { n: 'slipperspass', v: 0.30, len: 4.5, at: () => ({ x: sideX(0, 6), z: 1.5 }) },
      ],
      shrine: [
        { n: 'gecko', v: 0.28, len: 2.5, at: () => ({ x: sideX(4.3, 4.4), z: -3 - ambRand() * 5 }) },
        { n: 'motorbike', v: 0.42, len: 6.0, street: true, at: () => ({ x: sideX(4, 20), z: 8 }) },
        { n: 'carpass', v: 0.38, len: 6.0, street: true, at: () => ({ x: sideX(4, 20), z: 8 }) },
        { n: 'dogfar', v: 0.16, len: 3.5, street: true, at: () => ({ x: sideX(20, 40), z: 30 }) },
        { n: 'kopiclatter', v: 0.20, len: 5.0, street: true, at: () => ({ x: KOPI.x, z: KOPI.z }) },
        { n: 'tvfar', v: 0.15, len: 7.0, at: () => ({ x: sideX(5.5, 6), z: -5 }) },
        { n: 'windchime', v: 0.24, len: 4.0, at: () => ({ x: 0, z: 0.2 }) },
        { n: 'catfar', v: 0.14, len: 2.5, street: true, at: () => ({ x: sideX(10, 25), z: 20 }) },
      ],
    };
    const AMB_SEED = 0x2113;
    let ambSeed = AMB_SEED, ambAt = 0, ambBusy = 0, ambLast = '', ambN = 0;
    function ambRand() {
      ambSeed = (ambSeed + 0x6D2B79F5) | 0; let t = ambSeed;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function ambTick() {
      if (!worldSfx || (soundOff && soundOff())) return;
      const atShop = !inShrine(yaw.position.x);
      const live = atShop ? ['browse', 'owner', 'gift', 'wear', 'join'].includes(phase) : ['arrive', 'wait'].includes(phase) && !roarDone;
      if (!live) { ambAt = 0; return; }
      if (!ambAt) { ambAt = dayClock.t + 4 + ambRand() * 6; return; }
      if (dayClock.t < ambAt || dayClock.t < ambBusy) return;
      const pool = atShop ? AMB.shop : AMB.shrine;
      let k = Math.floor(ambRand() * pool.length);
      if (pool[k].n === ambLast) k = (k + 1 + Math.floor(ambRand() * (pool.length - 1))) % pool.length;
      const sd = pool[k], at = sd.at(), wx = atShop ? at.x : LX(at.x);
      const outK = THREE.MathUtils.clamp((yaw.position.z + 3.0) / 4.0, 0, 1);
      const vol = sd.v * (sd.street ? 0.5 + 0.5 * outK : 1) * (dayClock.t < speak.until ? 0.66 : 1) * (0.85 + 0.3 * ambRand());
      if (worldSfx(sd.n, vol, 0.94 + 0.12 * ambRand(), panAt(wx, at.z))) {
        ambN++; ambLast = sd.n; ambBusy = dayClock.t + sd.len + 0.8;
        ambAt = dayClock.t + (atShop ? 8 + ambRand() * 10 : 9 + ambRand() * 11);
      } else ambAt = dayClock.t + 1.5;
    }

    /* v21.17 · THE LORONG'S BUSES, going by (passG, above). A pass is a function of the chapter's clock, so it runs
       where that clock runs — in play at the shrine, through the arrival, the wait, the readings and the call to the
       table — and a film, a scene, a card, a menu or the decision ENDS it on that frame (e2c3's far runs, v11.4: a bus
       held in the road behind a panel is a bus that jumps when play comes back); the next is booked from play's clock
       after it. The lanes in turn, a speed each from the stream; reset() rewinds it (the v8.1 law). Its engine: the
       loop at 1/(1 + (d/r)²)² of its level (the street lamps' own falloff), a little over a third of that from the
       back of the room (outK), idling while it stands at the stop, panned to its bearing on his screen */
    const BUS_LANES = [{ z: 5.55, dir: 1 }, { z: 11.45, dir: -1 }];   // the near lane runs east, its doors on our kerb; the far lane west
    const BUS_SEED = 0x2117, BUS_END = 78, BUS_VOL = 0.72, BUS_R = 12;
    let busSeed = BUS_SEED, busNext = 0, busPass = null, busN = 0, busLane = 0, busWatch = null;
    function busRand() {
      busSeed = (busSeed + 0x6D2B79F5) | 0; let t = busSeed;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function busX(p, t) {                                  // where a pass's middle is (local x) at chapter time t
      if (!p.stop) return p.x0 + p.dir * p.v * (t - p.t0);
      const s = p.stop, tau = Math.max(0, t - s.go), ta = s.vmax / s.acc;   // standing, then pulling away: accelerating, then cruising
      return p.x0 + p.dir * (tau < ta ? 0.5 * s.acc * tau * tau : 0.5 * s.acc * ta * ta + s.vmax * (tau - ta));
    }
    const _bv = new THREE.Vector3();
    function busPan(lx, z) {                               // its bearing on his screen, −1 left … +1 right
      _bv.set(LX(lx), 1.4, z); camera.worldToLocal(_bv);
      return THREE.MathUtils.clamp(_bv.x / (Math.abs(_bv.z) + 2.0), -1, 1) * 0.85;
    }
    function busEnd() {
      busPass = null; passG.visible = false; busWatch = null;
      DATA.ambience.beds[13][1] = 0;
    }
    function busStart() {
      const L = BUS_LANES[busLane % 2]; busLane++;
      busPass = { x0: -L.dir * BUS_END, dir: L.dir, z: L.z, v: 10.5 + busRand() * 3.5, t0: dayClock.t, stop: null };   // 38–50 km/h, a lorong's
      busN++;
    }
    function busTick(st) {
      const B = DATA.ambience.beds[13];
      const live = st === 'play' && inShrine(yaw.position.x) && !roarDone && ['arrive', 'wait', 'called'].includes(phase);
      if (!live) { if (busPass) busEnd(); busNext = 0; B[1] = 0; return; }
      const t = dayClock.t;
      if (!busPass && shrDark) { B[1] = 0; return; }       // (none under the arrival's black: the first is the one that brought him)
      if (!busPass) {
        if (!busNext) busNext = t + 6 + busRand() * 8;
        if (t < busNext) { B[1] = 0; return; }
        busStart();
      }
      const p = busPass, x = busX(p, t);
      if (p.dir * x > BUS_END) { busEnd(); busNext = t + 20 + busRand() * 14; return; }
      passG.position.set(x, 0, p.z); passG.rotation.y = p.dir > 0 ? Math.PI : 0; passG.visible = true;
      const d = Math.hypot(LX(x) - yaw.position.x, p.z - yaw.position.z), fall = 1 / (1 + (d / BUS_R) ** 2);
      const outK = THREE.MathUtils.clamp((yaw.position.z + 3.0) / 4.0, 0, 1);
      B[1] = BUS_VOL * fall * fall * (0.4 + 0.6 * outK) * (p.stop && t < p.stop.go ? 0.55 : 1);
      B[2] = busPan(x, p.z);
    }
    /* THE ARRIVAL (a fresh one): under the black the bus that brought him is put at the stop across the road and the
       view on it — framed for a phone's third of the width, the whole bus in it (it spans 27–58° off the street's
       line from where he stands; a desktop sees the five-foot way's pillar beside it too) */
    function busArrive() {
      busPass = { x0: BUS_STOP.x, dir: -1, z: BUS_STOP.z, v: 0, t0: dayClock.t, stop: { go: Infinity, acc: 1.45, vmax: 11.5 } };
      busNext = 0; busN++;
      yaw.rotation.y = Math.atan2(-(LX(BUS_STOP.x) - yaw.position.x), -(BUS_STOP.z - yaw.position.z)); pitch.rotation.x = 0.02;
      busTick(getState());
    }
    /* as the black lifts: its doors shut; two seconds on it pulls away to the west and the view goes with it, and on
       round to the shrine's door; then the order, its mark, and his feet are his */
    function busLeave(run) {
      const p = busPass;
      if (p && p.stop) {
        busWatch = { p };
        if (worldSfx) worldSfx('busdoorshut', 0.5, 1, busPan(BUS_STOP.x - 4, BUS_STOP.z));
        after(2.0, () => {
          if (busPass !== p) return;
          p.stop.go = dayClock.t;
          if (worldSfx) worldSfx('busaway', 0.62, 1, busPan(BUS_STOP.x, BUS_STOP.z));
        });
      }
      after(4.4, () => {
        if (run !== shrineRun) return;
        busWatch = null;
        faceTo({ x: ARRIVE.x, y: 1.55, z: ARRIVE.z - 4.3 }, 2.8);
      });
      after(7.3, () => {
        if (run !== shrineRun) return;
        shrDark = false; objectiveFor(phase);
        if (kit) kit.root(false);
      });
    }
    function busWatchTick(wdt) {                           // the view held on the bus as it goes (eased: a head following it)
      if (!busWatch || busPass !== busWatch.p) { busWatch = null; return; }
      const p = busPass, toY = Math.atan2(-(LX(busX(p, dayClock.t)) - yaw.position.x), -(p.z - yaw.position.z));
      let d = toY - yaw.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      yaw.rotation.y += d * (1 - Math.exp(-wdt / 0.45));
    }

    /* ------------------------------------------------------------ the frame */
    let lastFrame = 0;
    function updateNotes(dt, t) {
      /* the people's clocks run in play AND under a film or a panel (v5.19:
         a guard that owns the poses must not own the clocks) — on wall time */
      const now = wallNow();
      /* one wall step for the people AND the chapter clock (capped alike, 0.5 s):
         a walk on a 0.1 s cap crawled at a fifth of its speed on a slow box
         while the clock it was timed against ran on (the v9.3 law) */
      const wdt = lastFrame ? Math.min(0.5, now - lastFrame) : 0; lastFrame = now;
      const st = getState();
      const live = st === 'play' || st === 'unlock' || st === 'choose';
      if (live || st === 'cine' || st === 'decide') peopleTick(wdt);
      mixBeds(wdt, st);
      busTick(st);                                         // v21.17: the lorong's buses (after the beds: it writes the last of them)
      lifeTick(wdt);
      /* a Continue into the shrine: World B goes up UNDER the chapter card, or
         the card lifted on the shop at noon for the frames before play boots
         the phase (the v21.0 review) */
      if (!booted && !preplaced && kit) {
        const ppTag = String(kit.getPhase() || '').split(':'), pp = ppTag[0];
        if ((pp === 'trance' && ppTag[1] === 'done') || PHASES.indexOf(pp) >= PHASES.indexOf('arrive')) {   // v21.8: an unplayed trance stays in the shop
          const at = pp === 'trance' ? 'arrive' : pp;
          preplaced = true; placeAtShrine(at); shrineState(at);
          jossHold(true); warmProps(true);                       // (the curtain's warm, still to come, builds them; the boot lets go)
        }
      }
      if (!live) { lastWall = 0; return; }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        applyPhase(kit ? kit.getPhase() : null);
      }
      runTodo(); runSpeak(); runQueue();
      if (st !== 'play') return;          // a splash: time passes, nothing is played
      faceTick(wdt); busWatchTick(wdt); turnTick(wdt); bowTick(); watchTick(); wearTick(); chantTick(); tranceTick(wdt);
      walkBTick(wdt); bowBTick(wdt);
      ambTick();                                           // v21.13: the places' own noises
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume
       A Continue lands on the order that is still open: the gift is never
       given twice, the celebration is set as the chant finds it, a chant or
       a trance under way is begun again from its mat — or, once the trance
       is spent, at the shrine (the plan's 4.7). */
    function applyPhase(p) {
      const tag = String(p || '').split(':');
      p = tag[0];
      if (!PHASES.includes(p)) p = 'browse';
      if (p === 'gift') p = 'owner';
      if (p === 'chant') p = 'join';
      if (p === 'trance') p = tag[1] === 'done' ? 'arrive' : 'join';   // v21.8: only a PLAYED trance is spent (awareDone)
      const at = PHASES.indexOf(p);
      if (at >= PHASES.indexOf('owner')) called = true;
      if (at >= PHASES.indexOf('wear')) {
        gifted = true; lpAmulet.visible = false; lpHalo.visible = false;
        if (kit && !kit.has('timkp')) kit.give('timkp');
        /* a Continue with it still in the bag: the bag asks again — at 'join' too (taken off after it was worn), not only 'wear' */
        else if (kit && kit.urge && at < PHASES.indexOf('arrive') && !kit.equipped('timkp')) kit.urge('timkp');
      } else if (kit && kit.has('timkp')) takeTimBack();            // a fresh run: the owner gives it again
      if (at >= PHASES.indexOf('join')) { wornDone = true; snapCelebration(); }
      if (at >= PHASES.indexOf('arrive')) { toShrine(true, p); return; }
      /* v21.9: a Continue in the browse lands on the same count — the looks
         already pressed are spent (their marks gone, their lines not said again) */
      if (p === 'browse' && tag[1]) {
        for (const k of tag[1].split(',')) {
          if (LOOKS[k]) looked.add(k);
          else if (k.startsWith('g.')) galSeen.add(k.slice(2));   // v21.10: the gallery's pages read
        }
        for (const h of hotspots) if (h.lookKey && looked.has(h.lookKey)) h.done = true;
        /* v21.21: saved after the last look and before the owner's order (the order now waits for his call): the
           browse is spent, so the Continue lands on the order itself, the owner already looking up.
           (v22.5: a save from before the lersi masks and the shelf holds four looks at most, so it lands in the browse
           with those two still to do, and the owner calls after them — however far through the four it was) */
        if (looked.size >= LOOK_N) { p = 'owner'; called = true; }
      }
      setPhase(p);
      if (p === 'browse') {
        browseMark();
        browseT0 = dayClock.t;
        /* (v21.24: not once he has begun introducing the masters — pressed in the first 1.6 s, the hello queued behind
           that introduction, began on the frame the window opened, over its bell, and his answer was refused behind it) */
        after(1.6, () => { if (phase === 'browse' && !heard.has('ow3hello') && !galIntro) queueLine('ow3hello', () => talk(owner, SECS.ow3hello), 1, panAt(OWN.x, OWN.z)); });
      }
      if (p === 'owner') owner.look = 1;
    }

    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; preplaced = false; dayClock.t = 0; lastWall = 0;
      looked.clear(); called = false; gifted = false; wornDone = false; seated = null; turning = null; facing = null;
      bowing = null; chant = null; trance = null; celebrate = null; curTgt = 0; browseT0 = -1;
      galSeen.clear(); galUp = false; galIntro = false;          // v21.10: the masters' gallery unread again (v21.11: and introduced again)
      holdTill = 0;                                              // v21.21: nothing held
      objWas = null; danceTo = 0; danceHalt = false; passerHeld = false; filmG.visible = false; if (ctx.kit && ctx.kit.far) ctx.kit.far(0); passer.group.position.z = PASS.z;
      inc = null; sitB = null; walkB = null; bowB = null; roarDone = false; rite = false; jossHold(false);
      shrineRun++; shrDark = false;                              // (a warm still running belongs to the run before)
      girlPhone.visible = false;
      if (ownerStool) { ownerStool.rotation.z = 0; ownerStool.position.y = 0; }
      for (const k in mixK) mixK[k] = 0;
      ambSeed = AMB_SEED; ambAt = 0; ambBusy = 0; ambLast = ''; ambN = 0;   // v21.13: the places' noises from the top
      busEnd(); busSeed = BUS_SEED; busNext = 0; busN = 0; busLane = 0;      // v21.17: the lorong's buses from the top
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      // the LP Tim back on its stand; the candles out; the radio on again (v21.8: it plays while he browses)
      lpAmulet.visible = true; lpHalo.visible = true;
      flames.forEach(f => { f.visible = false; }); flamesOn = false;
      radioOn = true; radioLed.visible = true;
      castHome();
      worldB(false);
      if (kit) {
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.hands) kit.hands(0, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        takeTimBack();
        kit.setPhase('browse');
      }
      phase = 'browse';
    }

    /* a blocker made after build() returned: the engine iterates the array
       blockers() handed it, so the box joins THAT array (the chapter's, while
       the stage is still being built) */
    function lateSolid(o) {
      if (!S || !S.blockers) { solids.push(o); return; }
      o.updateWorldMatrix(true, false);
      const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40);
      S.blockers.push(bb);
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
      /* the tree stands FIRST: their geometry and every map are the session's shared kit, and the sweep below would
         have freed them out from under every later chapter with trees (v6.15's law; the v21.1 review) */
      for (const g of treeStands) g && g.userData.disposeTrees?.();
      treeStands.length = 0;
      const geos = new Set(), mats = new Set();
      const sweep = (root) => root.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      sweep(world);
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    return (S = {
      world, noteTex, blockers: blockers(),
      /* v35.0 (Chad's R307, 29 Dec 2026: "facial animations", inside his own shots): the owner's face moves, on Chad's own model of him (src/faces/plain.mjs); what he feels on each line: masters/v34.0/faces/notes/e3c3.txt. The medium's is made and held until his eyes stay his file's own (masters/v35.0/wip/held/faces-e3) */
      faced: { load: 'e3c3faces', secs: SECS, people: {
        zavier: { person: () => HIM3.r, file: 'p55zavn', whole: true, self: ctx.lib && ctx.lib.himself && ctx.lib.himself.self, mood: ['pensive', 1] },      /* (1 Jan 2027, his R428: his face is seen in his own opening now: near the lens his whole near body, with the face that moves, on the bones he walks on) */
        owner: { person: () => owner, file: 'ownerhf', code: 'ow3', body: /BakedMaterial/, self: { seed: 7, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.45, knit: 0.35, lift: 0.6, blink: 4.9, apart: 2.0, low: 0.22 }, mood: ['calm', 0.3] } } },
      ready: () => true,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      SHOP, MALL, SHR, MAT,
      /* THE TRANCE FILM's hooks (tranceFilm, below): the cast, where the
         celebration put them, and the few things a film must do in the shop
         that are not a camera — a man standing up, his stool going over, a
         phone raised, a passer-by stopping at the glass, the clock, and the
         melody nobody else hears stopping dead */
      film: {
        cast: { owner, staff, girl, manW, auntie, youth, passer, monk },
        monkLook(w) { monk.look = w; },
        MAT, OWN_SIT, STAFF_AT, CLOCK, BUDDHA_FACE, ROWS_BACK,
        SHOUT, CLAP: SIT_W, CLAP_AT: 0.0,               // the youth's take; the auntie's, and its frame with her hands in her lap (0.15, the 'palms together' one, is an overhead clap with the wrists crossed — measured, v21.1)
        put(r, x, z, ry) { r.path = null; r.turnTo = null; r.group.position.x = x; r.group.position.z = z; if (ry !== undefined) r.group.rotation.y = ry; },
        take(r, name, ts = 1, fade = 0.3, at) { return r.play(name, ts, fade, false, at); },
        walkRate(r, v) { return v / (WALK_NAT * (r.opts.standH || r.height || 1.7)); },
        stand(r) { r.sitting = false; r.idle = 'Idle_9'; r.play('Idle_9', 1, 0.55); r.yTo = 0; },
        look(r, w) { r.look = w; },
        /* (it pivots on the floor under its seat, so tipped, half of it went under
           the tile: each frame it is lifted until its lowest point rests on the floor) */
        /* (it goes over BEHIND him: +z tipped its top toward −x, in front of him, and swept the seat through his legs
           as he rose and into his path — GF-10) */
        stoolTip(k) { if (!ownerStool) return; ownerStool.rotation.z = -1.45 * k; ownerStool.position.y = 0;
          if (k > 0) { ownerStool.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(ownerStool, true); ownerStool.position.y = Math.max(0, -bb.min.y); } },
        phone(on) { girlPhone.visible = !!on; },
        passerStop(on) { passerHeld = !!on;
          if (on) { passer.group.position.set(-1.55, 0, 0.78); passer.group.rotation.y = Math.PI; passer.play('Walking', 1, 0.3, false, 0.122); }
          else passer.play('Walking', 1, 0.3); },
        clockTo,
        danceStop(on = true) { danceHalt = !!on; if (on) danceTo = 0; },
        radio(on) { radioSwitch(!!on); },
        shrineCast: { medium, asst, wife, father },
        mediumSeat: () => medium.seatInfo || null,
        roar: roarFx, RECOIL, MED_EYE, TABLE_AT, medPose, medStand, MED_SIT, MED_READ, MED_NO, MED_RITE, MED_ANGRY,
        /* (v21.9: what the roar film's lens keeps clear of, below its height + 0.15: the waiting stools, the joss table,
           the urn, the medium's table) */
        SHR_KEEP: [[-2.55, -3.7, 0.4, 0.5], [MYSTOOL.x, MYSTOOL.z, 0.4, 0.5], [-2.55, -5.7, 0.4, 0.5], [JOSS.x, JOSS.z, 0.65, 1.4],
                   [URN.x, URN.z, 0.6, 1.1], [MTB.x, MTB.z, 0.85, 0.85]].map(([x, z, r, h]) => ({ x: LX(x), z, r, h })),
        SHR_ROOM: { x0: LX(SB.x0), x1: LX(SB.x1), z0: SB.z0, z1: SB.z1, h: SB.H },   // (v21.8: where the roar film's lens may stand)
        rite(on) { rite = !!on; },
        // the endings (CP8)
        LX, MED_AT, ASST_AT, SHRINE_NIGHT, entShutter: entShutterK, bus: busK, cup: cupProp,
        DECIDE_AT: { x: TABLE_AT.x, z: TABLE_AT.z + 0.2 }, DECIDE_PITCH: -0.3,   // where afterRoar frames the decision (the roar film ends on it)
        GIRL_AT,
        gust(k) { shrLife.gust = THREE.MathUtils.clamp(k, 0, 1); },
        stars: starsK,
        asstLook(w) { asst.look = w; asst.lookAt = null; },
        nextOne: nextOneShow, NEXT_AT, lid: lidSet,
        lookToward(r, p) {        // (a head turns only toward a point within 7 m: aimed 5 m out along its line to p, kopiLook's way)
          if (!r || !r.head) return;
          const h = r.head.getWorldPosition(new THREE.Vector3()), d = new THREE.Vector3(p.x - h.x, p.y - h.y, p.z - h.z);
          r.lookAt = h.add(d.multiplyScalar(5 / Math.max(0.01, d.length()))); r.look = 1;
        },
        /* v21.30 · the endings told whole (docs/V21.30-PLAN.md): he sits to talk with the young man (the sword and the
           bell set down, not snapped), he talks seated, the talismans, the urn's sticks for A's nights, the kopitiam's
           two looking over (B — a head turns only toward a point within 7 m, so the look is aimed at a point 5 m out
           along their line to him), the shop the next morning (C) */
        medSit: medSitDown,
        medTalk(on) { medPose(on ? MED_READ : MED_SIT, 0.45); },
        tal: talSet, talAsst(on) { talAsst.visible = !!on; }, talHeld,
        TAL_EDGE: { x: LX(TAL_EDGE.x), y: TAL_EDGE.y, z: TAL_EDGE.z },
        TAL_ASST: { x: LX(ASD.x - 0.3), y: 0.737, z: ASD.z + 0.04 }, ASD: { x: LX(ASD.x), z: ASD.z },
        urnLight, URN: { x: LX(URN.x), z: URN.z }, KOPI: { x: LX(KOPI.x), z: KOPI.z },
        kopiLook(p) {
          for (const r of [kopiRigs[1], kopiRigs[2]]) {
            if (!r || !r.head) continue;
            if (!p) { r.lookAt = null; r.look = 0.85; continue; }
            const h = r.head.getWorldPosition(new THREE.Vector3()), d = new THREE.Vector3(p.x - h.x, p.y - h.y, p.z - h.z);
            r.lookAt = h.add(d.multiplyScalar(5 / Math.max(0.01, d.length()))); r.look = 1;
          }
        },
        talk(r, secs) { talk(r, secs); },
        shopMorning, RCNT, ALTAR, MSTR, SHOP, DOOR,
        // the opening film (CP9; v21.2: one pocket, Golden Mile Complex): its light, the bus, the man in the corridor
        FM, FILM_MORN, OWN,
        pockets(on) {
          if (!on) hourWas = -1; filmG.visible = !!on; if (ctx.kit && ctx.kit.far) ctx.kit.far(on ? 520 : 0);      // (v35.0: over Beach Road the town is seen to its edge; 520: from as far back as the lens goes the sky's far side is 470 m off: at 420 it was cut, a round hole in the sky behind the roof, R398)
          if (on) streetTidy();                                           // (v35.0: what lands late of the drawn street goes behind the modelled one)
          for (const w of mallWalkers) w.r.group.visible = !!on;          // v21.15: their clocks stop with the pocket
          for (const r of mallSitters) r.group.visible = !!on;
        },
        /* v21.15: Beach Road on the film's clock — every car where its lane and speed put it at t, each walker where
           his pace does (a track: a seek and a skip find the same street) */
        mallLife(t) {
          for (const c of mallCars) { const x = carX(c, t); c.car.position.x = x; c.car.visible = x > c.lo && x < c.hi; }
          for (const w of mallWalkers) { w.r.group.position.x = w.x0 + w.v * t; w.r.group.position.z = w.z; }
        },
        /* (k 0: the road's morning; 1: the chapter's own light indoors: on him as he comes in off the road, by the film's clock) */
        hourIn(k, sun = k) {      /* (`sun`: what lights him and throws his shadow goes over as he steps in under the roof, and not with the air: a shadow of the sun had gone with him down the hall for four seconds, 1 Jan 2027) */
          k = Math.round(cl01(k) * 160) / 160; sun = Math.round(cl01(sun) * 160) / 160; if (k + sun * 1000 === hourWas || !ctx.kit || !ctx.kit.daylight) return; hourWas = k + sun * 1000; if (k >= 1 && sun >= 1) { ctx.kit.daylight(null, 0); return; } if (k <= 0 && sun <= 0) { ctx.kit.daylight(FILM_MORN, 0); return; }
          const A = FILM_MORN, B = DATA.daylight, c = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), k).getHex(), n = (x, y) => x + (y - x) * k, mixed = { ...A, bg: c(A.bg, B.bg), fog: [c(A.fog[0], B.fog[0]), n(A.fog[1], B.fog[1])] };
          for (const q of ['hemi', 'key', 'fill', 'vmHemi', 'vmKey']) { const w = /ey$|^fill$/.test(q) ? sun : k; mixed[q] = A[q].map((v, i) => (i === 0 || (i === 1 && /emi$/.test(q)) ? new THREE.Color(v).lerp(new THREE.Color(B[q][i]), w).getHex() : v + (B[q][i] - v) * w)); } ctx.kit.daylight(mixed, 0);
        },
        hallDoors, HALLAT, HIMT, himAt: himWay, him: himFilm, himOff() { if (HIM3.r) HIM3.r.group.visible = false; },
        /* v21.19: the bus he rides in on, by the film's clock (busRideX); its glass a passenger's window while he is
           in it (to 8.2), and a bus's tinted glass from the street after */
        busAt: busRideX,
        busRide(t) {
          const x = busRideX(t); mallBusG.visible = x > -150; mallBusG.position.set(x, 0, RIDE.z); mallBusG.rotation.y = 0;
          const g = mallBusG.userData.glass; if (g) g.opacity = t < 9.9 ? 0.3 : 0.62;
          if (!busPanes.length) mallBusG.traverse(q => { const m = q.material; if (m && /^place:(inn|out)$/.test(m.name) && !busPanes.some(p => p[0] === m)) busPanes.push([m, m.opacity]); });
          for (const [m, o] of busPanes) m.opacity = o * (t > 7.2 && t < 9.9 ? 1 - 0.96 * cl01((t - 7.2) / 1.8) : 1);      // (R398: its glass clears as the lens comes up to it, so that nothing jumps when the lens is through)
        },
        GM,
        passerTo(x, z, ry) { passerHeld = true; passer.group.position.set(x, 0, z); passer.group.rotation.y = ry; },
        passerOut() { passerHeld = true; passer.group.visible = false; },      // (R398: behind the lens for the rest of the film, he is not drawn walking on the spot)
        passerFree() { passerHeld = false; passer.group.visible = true; passer.group.position.z = PASS.z; passer.group.rotation.y = PASS.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
      },
      pileVia: { what: 'the mat at the altar (the trance carries him to the shrine)', x: MAT.x, z: MAT.z },   // walktest: the medium is behind a scene change
      arrivals: [{ what: "the shrine's arrival (the trance film puts him at its door)", x: ARRIVE.x, z: ARRIVE.z }],   // walktest floods the shrine from here
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine,
      galleryPages, galleryBegin,                                  // v21.10: for probes — the pages as the window gets them
      kopiRigs, busG, mallBusG,                                    // v21.14: for probes — the kopitiam's three, the two buses
      passG, shrineFresh: () => toShrine(false),                  // (for probes: the arrival as the trance film hands it over)
      buses: () => ({ n: busN, next: +busNext.toFixed(2), lane: busLane, watch: !!busWatch, t: +dayClock.t.toFixed(2),   // v21.17: the lorong's passes
                             pass: busPass && { x: +busX(busPass, dayClock.t).toFixed(2), z: busPass.z, dir: busPass.dir, stop: !!busPass.stop,
                                                vol: +DATA.ambience.beds[13][1].toFixed(3), pan: +DATA.ambience.beds[13][2].toFixed(2) } }),
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], galSeen: [...galSeen], galUp, galIntro,
                     held: browseHeld(), holdTill: Number.isFinite(holdTill) ? +holdTill.toFixed(2) : 'line',   // v21.21
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null,
                     looked: [...looked], called, gifted, worn: wornNow(), seated, celebrate,
                     trance: trance ? { t: +trance.t.toFixed(1), tgt: curTgt, ev: trance.ev, done: trance.done } : null,
                     rigsReady: rigs.every(r => r.ready),
                     owner: { x: +owner.group.position.x.toFixed(2), z: +owner.group.position.z.toFixed(2), cur: owner.cur, sitting: !!owner.sitting },
                     staff: { x: +staff.group.position.x.toFixed(2), z: +staff.group.position.z.toFixed(2), cur: staff.cur },
                     flames: flames.map(f => f.visible), radio: radioOn, timOnStand: lpAmulet.visible,
                     beds: DATA.ambience.beds.map(b => b[0] + ':' + (+b[1]).toFixed(2)).join(' '),
                     amb: { n: ambN, last: ambLast, next: ambAt ? +(ambAt - dayClock.t).toFixed(1) : null } }),
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

