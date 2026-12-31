    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      films.end();                                       // a film's props, people and pickup back where play keeps them (CP9)
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0; pausedAt = 0;
      worldRun++; wDark = false; decOpen = false;
      worldS.visible = false; worldT.visible = false;
      cabCtl.show(false); cabCtl.drops(0);
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      if (kit) {
        /* a minigame or an order left from the run before goes with it, whoever calls this (the engine's kitReset does
           both too; a reset is never trusted to come after it — CP8: the storm's brief stood over a resumed decision) */
        if (kit.abortEvent) kit.abortEvent();
        kit.objective(null, { complete: false });
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.pray) kit.pray(false, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        kit.setPhase('arrive');
        if (kit.captions) kit.captions(null);
        if (kit.rain) kit.rain(0);
        kit.waypoint(null);
      }
      domeTint('YARD0', 0);
      lookName = 'YARD0'; hushAt = -1;
      for (const k in bedMix) bedMix[k] = 0;
      phase = 'arrive';
      /* THE PLAY, BACK TO ITS FIRST FRAME (the v8.1 law: whatever a beat stated is cleared by whatever resets it) */
      play.run++;
      play.asked.clear(); play.busy = false;
      play.greeted = false; play.tree = false; play.pongAtDoor = false; play.calledAt = 0; play.called = false;
      play.item = ''; play.offerOn = false; play.offered = false;
      play.signs.clear(); play.signsOn = false; play.herSeen = false; play.kneeling = false; play.turning = null;
      play.breathNext = 0; play.gestNext = 0; play.chantNext = 0;
      play.clothSeen = false; play.gestSeen = false; play.gustNext = 0; room.gustT = 0; play.doorWp = undefined; play.chantAt = 0; play.slateAt = 0;   // (v24.5: L1-5, L1-2, L5-13, L5-7; v24.24: the slate)
      droneStop(0); chantStop(0);
      boardSet(14); slateWrite(null);
      matZone.visible = false; tray.visible = false;
      /* the dog asleep again, as the day began (it wakes in the film's O7) */
      dog.up = 0; dog.standW = 0; dog.lookW = 0; dog.barkT0 = 0; dog.cue = null; dog.lastNear = -1e9;
      /* the people where the day began */
      for (const P of people) { P.walk = null; P.lookAt = P.lookHome || null; P.hideUnseen = false; P.pendingOut = false; P.talkUntil = 0; P.turnTo = null; if (P.one) P.one.until = 0; }
      const at = (P, x, z, ry, y, seated) => whenReady(P, () => { P.group.visible = true; personPut(P, x, z, ry, y); seatNow(P, seated); });
      at(cast.pong, 3.45, 11.6, Math.PI, undefined, false);
      at(cast.noi, CMP.BOARD.x + 0.62, CMP.BOARD.z + 0.42, -0.46, undefined, false);
      whenReady(cast.noiR, (P) => { P.group.visible = false; personPut(P, 1.55, -1.0, -2.2); });
      if (cast.master) cast.master.look = 1;
      herCtl.show(false); herCtl.at('door');
      /* the room as he will find it */
      roomCtl.tube(true); roomCtl.candles(false, 0.01); roomCtl.rain(0, 0.01);
      roomCtl.cup(0); roomCtl.clothShift(false); roomCtl.clock(true); roomCtl.smokeStraight(false);
      chg.cup.pos.x = RX + RMC.CUP[0].x; chg.cup.pos.z = RMC.CUP[0].z;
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
      for (const st of yard.stands) st.userData.disposeTrees?.();
      for (const g of yard.kitGeos) g.dispose();
      for (const m of yard.kitMats) m.dispose();
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      for (const p of parsedGlb.values()) p.then(({ scene: sc }) => sc.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
          m.dispose();
        }
      })).catch(() => {});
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

    return (S = {
      world, noteTex, blockers: blockers(), groundAt,
      /* PONG'S FACE MOVES (31 Dec 2026; Chad's R170, R307, R377): his own model untouched, his face laid on whichever of his three bodies is drawn: in the car, in the yard, in the room (src/faces/plain.mjs); what he feels on a line: masters/v34.0/faces/notes/e4c1.txt */
      faced: { load: 'e4c1faces', secs: SECS, people: { pong: { person: () => { for (const P of [cast.pongCab, cast.pongR, cast.pong]) { if (!P || !P.ready || !P.group) continue; let on = true; for (let q = P.group; q; q = q.parent) if (!q.visible) { on = false; break; } if (on) return P; } return cast.pong; }, file: 'ponghf', code: 'pg1', body: /BakedMaterial/, self: { seed: 73, lead: 'right', shows: 0.8, hold: 0.5, smile: 0.45, frown: 0.45, knit: 0.4, lift: 0.75, blink: 4.1, apart: 1.8, low: 0.2 }, mood: ['polite', 0.2] } } },
      ready: () => true,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      /* the engine's sky rides with him in the rice country (its dome is behind ours); the room, the shop and the taxi
         carry theirs with them (chapter 4's L4-2: away from the origin the engine's sky stood out of reach) */
      skyAt: () => ({ x: yaw.position.x, z: yaw.position.z }),
      /* his footfall: bare on the room's tiles (his sandals stay at its door — CP13, L2-16: the shod four walked the room);
         the engine's own everywhere else */
      stepSound: () => (worldOf(yaw.position.x) === 'R' ? 'w4barestep' : null),
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      film: { RX, SX, TX, YARD, GATE, ROAD_Z, RM, RDOOR, R_ARRIVE, MASTER, CMAT, SHOP, COR, COUNTER, worldC, worldR, worldS, worldT },
      pileVia: { what: 'the receiving room\'s door (pressing it carries him inside)', x: RDOOR.x, z: RDOOR.z + 0.9 },
      arrivals: [{ what: 'the receiving room (just inside its door)', x: R_ARRIVE.x, z: R_ARRIVE.z }],
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine, queueLine, queueFn, queueGap,
      look, presets: PRESETS, dome: domeLive, worldOf, room: roomCtl, rmc: RMC, roomState: room, yard, cmp: CMP, doorView,
      shop: shopCtl, shopState: shop, cab: cabCtl, cabState: cab, taxi, films,
      cast, her: herCtl, herState: her, shadow, mends: twinMends,
      person: { talk: personTalk, do: personDo, rest: personRest, walk: personWalk, put: personPut, sit: personSit, ready: whenReady },
      play: { state: play, ask: askPong, askOpen, sign, kneel, offer, enterRoom, greet, treeLook, chooseItem, matZone, tray, herPos, chg, pongDoor: PONG_DOOR, bookEntries,
              spots: { smoke: smokePos, cloth: clothPos, shadow: shadowPos } },
      castInfo: () => Object.fromEntries(Object.entries(cast).map(([k, P]) => [k, P && { ready: P.ready, diag: P.diag || null,
        pos: [+P.group.position.x.toFixed(2), +P.group.position.y.toFixed(2), +P.group.position.z.toFixed(2)], vis: P.group.visible,
        /* where his face points against the lens, in degrees (what a look at the lens is graded on) */
        faceToLens: (() => { if (!P.ready || !P.head || !P.faceLocal) return null;
          const hq = new THREE.Quaternion(), hp = new THREE.Vector3(), cp = new THREE.Vector3();
          P.head.updateWorldMatrix(true, false); P.head.getWorldQuaternion(hq); P.head.getWorldPosition(hp); camera.getWorldPosition(cp);
          return +THREE.MathUtils.radToDeg(P.faceLocal.clone().applyQuaternion(hq).angleTo(cp.sub(hp).normalize())).toFixed(1); })(),
        looking: P.lookAt === camera ? 'lens' : P.lookAt ? 'thing' : (P.look > 0 ? 'play' : null), lookW: +P.lookW.toFixed(2) }])),
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], world: worldOf(yaw.position.x),
                     until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null, decOpen,
                     dog: dog.ready ? { up: +dog.up.toFixed(2), stand: +dog.standW.toFixed(2), look: +dog.lookW.toFixed(2), scale: +dog.scale.toFixed(5), lieY: +dog.lieY.toFixed(3) } : null }),
      dogCue: (o) => dogScene(o),                        // (probes: the dog posed from outside, as a scene poses it)
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

