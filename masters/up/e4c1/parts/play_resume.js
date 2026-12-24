    /* ------------------------------------------------------------ a resume (§10.1) */
    /* A CONTINUE IS PLACED BEFORE THE CARD (the v4.8 contract): under the chapter card the saved moment's picture is set —
       where he is, the light, the board, who sits where, his kneel and the room's state — so the card's dissolve shows the
       moment and nothing jumps when play begins (CP13: only the room's door was placed, so a wait showed the yard at noon
       with Pong at the gate, and a storm showed the room lit from the door, then everything moved). applyPhase does it all
       again on the first live frame, and every part of it is idempotent. */
    /* a bookmark read once (v24.9): its phase, its own tag, and whether he asked Pong (~ask). A save from v24.0–v24.8 in
       the queue ('wait:joy,pong;n12;mlim') lands at the door, with Pong asked if its list says so; an old day mark
       ('~fri', the birthday pick that went) is read and let go */
    function readMark(p0) {
      const t = String(p0 || '').split(':'), old = t[0] === 'wait';
      let p = old ? 'called' : t[0];
      if (!PHASES.includes(p)) p = 'arrive';
      let tag = t.slice(1).join(':'), asked = false;
      const di = tag.indexOf('~');
      if (di >= 0) { asked = tag.slice(di + 1) === 'ask'; tag = tag.slice(0, di); }
      if (old) { asked = tag.split(';').some(part => !/^[nm]/.test(part) && part.split(',').includes('pong')); tag = ''; }
      return { p, tag, asked };
    }
    /* he stands by the sala's front, turned to the master's door with Pong beside its steps */
    const YARD_AT = { x: 3.1, z: 3.8, yaw: -0.45, pitch: -0.05 };
    function preStage(p0) {
      const { p, tag } = readMark(p0);
      if (p === 'called') {
        yaw.position.x = YARD_AT.x; yaw.position.z = YARD_AT.z; yaw.rotation.y = YARD_AT.yaw; pitch.rotation.x = YARD_AT.pitch;
        look('YARD2', 0); boardSet(14);
        if (kit && kit.rain) kit.rain(0.12, { secs: 0, len: 0.5 });   // (v24.24, L1-4: the drizzle already falling under the card)
        whenReady(cast.pong, (P) => { if (!booted) { personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry); seatNow(P, false); } });
        return 'C';
      }
      const RA = resumeAt(p0);
      if (!RA) return '';
      if (p === 'work' || p === 'storm') warmWork();   // (v24.5, L3 P2: under the card — the storm's first thunder was asked for on the first live frame)
      if (p === 'storm' || p === 'decide') warmEndings();   // (v24.24, L1-2: an ending picked at once after a Continue had its first cues still decoding)
      placeIn('R');
      if (p === 'consult') return 'R';
      slateWrite(true);                            // (v24.24, L1-4: his chalk there under the card, not after it)
      yaw.position.x = RX + CMAT.x; yaw.position.z = CMAT.z; yaw.rotation.y = faceMaster(); pitch.rotation.x = -0.06;
      if (kit) kit.pose('lying', { y: KNEEL.y, yaw: faceMaster(), span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.05 });
      const bagged = PIECES.find(k => kit && kit.has && kit.has(k)) || '';
      play.item = p === 'items' && PIECES.includes(tag) ? tag : bagged;     // the piece he took is not on the tray
      if (p !== 'items') play.offered = true;
      trayShow(true);
      if (p === 'items') return 'R';
      roomCtl.candles(true, 0.01);
      if (p === 'work') { roomCtl.rain(0.7, 0.01); prayOn(true); return 'R'; }   // (v24.24, L1-4: and his wai)
      if (p === 'storm' && tag !== 'done') { roomCtl.rain(1, 0.01); roomCtl.tube(false); look('DARK', 0); return 'R'; }
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
      room.fanSpeed = 0;                           // (v24.24, L1-4: the power is out — the fan was seen turning down after the card)
      look('HUSH', 0);
      return 'R';
    }
    function resumeAt(p0) {
      const { p, tag } = readMark(p0);
      if (PHASES.indexOf(p) >= PHASES.indexOf('consult')) return { w: 'R', at: p, tag };
      return null;
    }
    /* A CONTINUE LANDS WHERE A RELOAD WOULD (§10.1): each phase's receipt is in its string — whether he asked Pong (~ask),
       the piece he took (items:takrut), the signs he has noticed (work:smoke,her) — and the world, the people and the room
       are put as that moment had them */
    const seatNow = (P, on) => { if (!P) return; P.seated = !!on; P.sitW = on ? 1 : 0; P.sitOff = null; P.walk = null; };
    function yardResume() {
      yaw.position.x = YARD_AT.x; yaw.position.z = YARD_AT.z; yaw.rotation.y = YARD_AT.yaw; pitch.rotation.x = YARD_AT.pitch;
      if (kit) kit.pose('standing', { secs: 0.05 });
      look('YARD2', 0); boardSet(14);
      play.greeted = true;
      calledBegin(true);
    }
    function applyPhase(p0) {
      const { p, tag, asked } = readMark(p0);
      /* (v24.24, L1-3: a v24.0–v24.8 save at the door asked Pong in the stock book's page, never in the mark) */
      if (asked || (kit && kit.ledger && kit.ledger.entries().some(e => e.id === 'who:pong'))) play.asked.add('pong');   // (before any bookmark is written again: setPhase carries it on)
      if (p === 'arrive') { arriveBegin(); return; }
      if (p === 'called') { play.called = true; yardResume(); return; }
      /* the room */
      if (!(p === 'decide' || (p === 'storm' && tag === 'done'))) warmWork();   // (v24.24, L1-2: not once the work is over)
      const bagged = ['nangkwak', 'takrut', 'phayant'].find(k => kit && kit.has && kit.has(k));
      if (p === 'items') { if (['nangkwak', 'takrut', 'phayant'].includes(tag)) play.item = tag; else if (bagged) play.item = bagged; }
      if (p === 'work' || p === 'storm' || p === 'decide') { play.item = bagged || ''; play.offered = true; }
      if (p === 'work') for (const k of tag.split(',')) if (SIGN[k]) play.signs.add(k);
      if (p === 'storm' || p === 'decide') for (const k of Object.keys(SIGN)) play.signs.add(k);
      toWorld('R', true, p, tag);
      if (p === 'consult') { consultBegin(true); return; }
      slateWrite(true);                            // the reading was given: his slate has its chalk (v24.9: no birthday pick)
      kneel(true);
      if (p === 'items') { itemsBegin(true); return; }
      trayShow(true);
      if (p === 'work') { workBegin(true); return; }
      roomCtl.candles(true, 0.01);
      if (p === 'storm' && tag !== 'done') { cast.master.look = 0; play.chantNext = wallNow() + 0.5; stormBegin(true); return; }   // (CP13: his eyes shut for the chant, and the chant under it)
      /* decide: the room as the storm left it */
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
      room.fanSpeed = 0;
      look('HUSH', 0);
      decideBegin(true);
    }

