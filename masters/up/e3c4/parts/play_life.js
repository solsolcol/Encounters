    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0;
      looked.clear(); held.clear();
      worldRun++; wDark = false; decOpen = false;
      for (const P of people) { P.talkUntil = 0; P.talkW = 0; }   // (v22.3, L1-5: nobody left mouthing a line that is not said)
      yinReset();
      meritEnd(); duskK = 0;                         // the merit film's world put away (a replay can start inside it)
      hanReset(); runEnd();                          // World H: the piece, the vision, the lens, the door, the run-out's stares
      tReset();                                      // World T: the seat, the tray, the pieces, the presences, the clock, the room's answers
      endReset();                                    // the endings: the lids, the room, the lamps, the bag, the card, the stool, the owner (CP9)
      oEnd();                                        // the opening film: its office, its tray, the owner's head, the stuttering tube (CP10)
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      if (kit) {
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.hands) kit.hands(0, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        kit.setPhase('yin');
      }
      phase = 'yin';
    }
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
      for (const g of treeStands) g && g.userData.disposeTrees?.();
      treeStands.length = 0;
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    return (S = {
      /* v35.0 (Chad's R307, 29 Dec 2026: "facial animations", inside his own shots): the owner's face moves, on Chad's own model of him (src/faces/plain.mjs); what he feels on each line: masters/v34.0/faces/notes/e3c4.txt */
      faced: { load: 'e3c4faces', secs: SECS, people: { owner: { person: () => hLive.owner, file: 'ownerhf', code: 'ow4', body: /BakedMaterial/, self: { seed: 7, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.45, knit: 0.35, lift: 0.6, blink: 4.9, apart: 2.0, low: 0.22 }, mood: ['calm', 0.3] } } },
      world, blockers: blockers(),
      ready: () => true,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      /* (v22.3, L4-2: the sky where he is — away from World Y the engine's sky stood round the origin, out of reach, and
         World T's street had the background's flat colour for a sky, no dusk and no stars; centred on him it is a sky
         at any distance. World Y, at the origin, keeps the engine's own.) */
      skyAt: () => worldOf(yaw.position.x) === 'Y' ? null : { x: yaw.position.x, z: yaw.position.z },
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      film: { HX, TX, YSHOP, HSHOP, TSHOP, HARRIVE, TARRIVE },
      merit: meritCtl,                               // the merit film's controller (CP6): every picture a function of its clock
      runout: runCtl,                                // the run-out film's (CP7)
      endT: endCtl,                                  // the four endings' (CP9): every picture a function of the scene's clock
      filmO: filmCtl,                                // the opening film's (CP10): the same shape, its four places
      pileVia: { what: 'the tray shop\'s counter (two films carry him there)', x: TSTOOL.x, z: TSTOOL.z },
      arrivals: [{ what: 'the Hanuman shop (the merit film puts him at its door)', x: HARRIVE.x, z: HARRIVE.z },
                 { what: 'the tray shop (the run-out film puts him inside its door)', x: TARRIVE.x, z: TARRIVE.z }],
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine,
      // (a probe's handle: the locket held at a trial offset in the arm's frame, so its framing is chosen by photograph)
      holdTry: (pos, rot) => { if (kit && kit.hold) { yinHeld.visible = true; kit.hold(yinHeld, { pos, rot: rot || [ARM_INV.x - 0.25, ARM_INV.y, ARM_INV.z] }); } },
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], looked: [...looked], held: [...held],
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null, world: worldOf(yaw.position.x),
                     yin: { on: yin.on, cold: +yin.cold.toFixed(2), numb: +yin.numb.toFixed(2), rate: +yin.rate.toFixed(3), stopped: yin.stopped,
                            locket: yLive.locket ? yLive.locket.visible : null,   // (v22.2: on her satin, where he can pick it up)
                            girl: { placed: yin.girl.placed, a: +yin.girl.a.toFixed(2), shows: yin.girl.shows, side: yin.girl.side, at: yin.girl.at || null,
                                    ready: !!(yLive.girl && yLive.girl.ready), to: yin.girl.to, fail: yin.girl.fail || null },
                            beds: DATA.ambience.beds.map(b => b.map(v => typeof v === 'number' ? +v.toFixed(3) : v)), wrong: wrongI },
                     merit: { on: mLive.on, shot: mShotWas, monk: merit.monk.ready, fov: camera.fov, dusk: +duskK.toFixed(3) },
                     han: { on: hanX.on, released: hanX.released, tries: hanX.tries, stand: +stand.k.toFixed(2), vis: hanX.vis.on, visReady,
                            uw: +hanX.uw.toFixed(2), gold: +hanX.gold.toFixed(2), fov: +camera.fov.toFixed(2), hold: hold.mode,
                            people: [hLive.owner, hLive.staff, ...hLive.cust, hLive.walker].map(P => P ? (P.ready ? P.key : P.key + '?') : null),
                            run: runLive.shot, drop: hDrop.visible, face: visFaceNdc() },
                     tray: { seated: tX.seated, on: tX.on, trayIn: tX.trayIn, unknown: tX.unknown, held: [...held], amber: +tX.amber.toFixed(2),
                             red: +tX.red.toFixed(2), teal: +tX.teal.toFixed(2), silent: +tX.silent.toFixed(2), clock: tLive.clockOn, frozen: !!tLive.frozen,
                             tension: +tX.tension.toFixed(2), tea: +tX.tea.toFixed(2), turn: !!tTurn, bundle: tX.bundle.on, open: +tX.bundle.open.toFixed(2),
                             pres: ORDER.map(k => (PRES[k].ready ? '' : '?') + PRES[k].k.toFixed(2)), owner: tLive.owner && tLive.owner.ready,
                             yaw: +yaw.rotation.y.toFixed(3), pitch: +pitch.rotation.x.toFixed(3), y: +yaw.position.y.toFixed(3) },
                     end: { on: endLive.on, where: endLive.where, room: eRoom.visible, lamps: lampsG.visible, refl: reflG.visible, card: cardG.visible,
                            bag: bagG.visible, lids: lidTop.visible ? +lidTop.position.y.toFixed(3) : null,
                            shade: !!(eShade && eShade.ready), beds: [+mixE.dusk.toFixed(2), +mixE.room.toFixed(2)], fov: +camera.fov.toFixed(1) } }),
      // (a probe's handle: a tray piece held at a trial place in the arm's frame, so its framing is chosen by photograph)
      trayTry: (k, o) => { if (o) { if (o.lift != null) CLASP[k].lift = o.lift; if (o.ahead != null) CLASP[k].ahead = o.ahead; if (o.y != null) CLASP.y = o.y;
                                     if (o.s) { HOLD_T[k].s = o.s; heldModel[k].scale.setScalar(o.s); } } pieceShow(k, o && o.off ? 'tray' : 'hand'); },
      trayDbg: { day: (n, s) => kit && kit.daylight({ day: T_DAY, amber: T_AMBER, red: T_RED, teal: T_TEAL, still: T_STILL }[n], s || 0),
                 pres: (k, how) => presShow(k, how, true), turn: (yw, p, s) => seatTurn(yw, p, s || 0.3, { yaw: yw, span: 0.3 }),
                 at: (k) => { const [x, y, z] = PRES_AT[k](); return [eyeYaw(x, z), eyePitch(x, y, z)]; } },
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

