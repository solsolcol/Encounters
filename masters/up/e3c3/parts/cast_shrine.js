    /* ---- WORLD B's PEOPLE: the medium in his chair; the assistant at his
       desk; the woman being read when he comes in, on the devotees' stool
       before the table; the father waiting his turn beside it. The stools
       stay where they stand when their people get up (shrPeople.attach). */
    const MED_AT = { x: LX(0), z: -7.55 };
    const WIFE_AT = { x: LX(-0.42), z: -5.82 }, FATHER_AT = { x: LX(1.32), z: -5.2 };
    const ASST_AT = { x: LX(3.62), z: -6.5 };
    const MED_SIT = 'Chair_Sit_Idle_M', MED_READ = 'Sitting_Answering_Questions', MED_NO = 'Sit_Finger_Wag_No';
    const WIFE_SIT = 'Armature|Sit_Cross_Legged|baselayer', ASST_CLAP = 'Armature|Sitting_Clap|baselayer', ASST_REST = 0.0;
    const stoolStays = (r) => { if (r.stool) { r.stool.updateWorldMatrix(true, false); shrPeople.attach(r.stool); } };
    /* sized STANDING (on his walk's first frame): sized on the seated take a
       seated span read as his full height, and he stood 2.3 m tall in every
       ending that stands him up (the v21.0 review) */
    const medium = mkRig('medium', { parent: shrPeople, x: MED_AT.x, z: MED_AT.z, ry: 0, height: 1.74, idle: 'Chair_Sit_Idle_M', look: 0,
      sizeOn: 'Walking', then: (r) => seatMedium(r) });
    const asst = mkRig('sitman', { parent: shrPeople, x: ASST_AT.x, z: ASST_AT.z, ry: -Math.PI / 2, height: 1.25, idle: ASST_CLAP, at: ASST_REST, seated: true, stool: 0x2a64b4 });
    const wife = mkRig('sitwoman', { parent: shrPeople, x: WIFE_AT.x, z: WIFE_AT.z, ry: Math.PI, height: 1.2, idle: WIFE_SIT, seated: true, stool: 0xc8261c, anims: ['sitwomantalk', 'wifewalk'], then: stoolStays, splitTalk: true, standH: 1.64, walkDy: -0.024 });
    /* v21.8 (Chad: "For the other male customer, i dont want that customer to be doing that fist pumping animation,
       maybe replace that with another 3D male model"): the father is the botak man now, sized STANDING on his own walk
       (the parade square's frame, 0.122) and seated on his own Chair_Sit_Idle_M parked inside its UPRIGHT window —
       the take folds him over for more than half its length (e2c1's v8.0 measure), so it is never played through;
       his own Walking takes him out */
    const father = mkRig('botak', { parent: shrPeople, x: FATHER_AT.x, z: FATHER_AT.z, ry: Math.atan2(MED_AT.x - FATHER_AT.x, MED_AT.z - FATHER_AT.z), height: 1.72, sizeOn: 'Walking', sizeAt: 0.122, idle: 'Chair_Sit_Idle_M', at: 0.06, seated: true, stool: 0x2a64b4, then: stoolStays, standH: 1.72 });
    /* v21.30 · THE NEXT ONE (ending B, as approved: "he looks back at the lit doorway: inside, the medium is already with
       someone else, and the assistant calls the next one in"). A woman who came in while he was at the table, waiting on
       the stool nearest the door: never in play, shown by ending B alone (F.nextOne) and put away by castHome. The shop
       auntie's file and parked frame, hands in her lap (no new download); placed by her hips over the stool's place,
       turned to the medium, and the plain stool there gives way to the one mkRig builds under her */
    const NEXT_AT = { x: LX(-2.55), z: -3.7 };
    const nextOne = mkRig('sitclap', { parent: shrPeople, x: NEXT_AT.x, z: NEXT_AT.z, ry: Math.atan2(MED_AT.x - NEXT_AT.x, MED_AT.z - NEXT_AT.z),
      height: 1.22, idle: SIT_W, at: 0.0, sizeAt: 0.15, seated: true, stool: 0x2a64b4,
      then: (r) => { if (!r.hips) return; r.hips.getWorldPosition(_v); r.group.position.x += NEXT_AT.x - _v.x; r.group.position.z += NEXT_AT.z - _v.z; } });
    nextOne.group.visible = false;
    function nextOneShow(on) { nextOne.group.visible = !!on; if (nearStool) nearStool.visible = !on; }

    /* THE MEDIUM'S CHAIR, built round his own seated takes (e3c1's v17.1 law:
       the seat is ours, the sitting is the take's): each take's hips measured
       in his group's frame so a change of take never slides him (rootComp),
       his soles put on the floor, the cushion under the underside of his
       thighs, the back just clear of his own, the arms either side. */
    const LOWER_RE = /(Hips|UpLeg|Leg|Foot|Toe)/;
    function splitTake(r, take, lower, tag) {
      const a = r.acts[take]; if (!a) return;
      const c = a.getClip(), tracks = c.tracks.filter(t => LOWER_RE.test(t.name.split('.')[0]) === lower);
      r.acts[take + tag] = r.mixer.clipAction(new THREE.AnimationClip(take + tag, c.duration, tracks));
    }
    /* the medium's seated takes: MED_SIT whole, or MED_SIT's legs under
       another take's upper body — a crossfade either way (the legs' tracks
       hand over to themselves, so they never move) */
    const medOn = new Set();
    /* v21.1: HIS REST IS THE TAKE'S UPRIGHT STRETCH. Chair_Sit_Idle_M is the
       take v8.0 wrote down as "not an idle": measured by FK over medium.glb's
       own 10.67 s, his head stands 0.40 over his hips from 0 to 1.3 s and from
       9.2 s to the end, and for the five seconds between it drops to 0.18 and
       slides 0.32 forward — he folded over his table for three quarters of
       every loop, and under every reading his hips (MED_SIT^low) tipped the
       talking take forward with them. So both are driven on WALL time through
       that stretch only — 9.2 s round the loop's seam to 1.2 s, a slow there
       and back (the seam is continuous: 0.402 / 0.049 either side) — the way
       e2c1's riders sit inside their take's upright window. */
    const MED_WIN = [9.2, 1.2];
    const MED_RECLINE = 0.085;                      // v21.9: his chair's back leans back this far about its foot (seatMedium)
    let medRestT = 0;
    function medRestTick(wdt) {
      const r = medium; if (!r.acts) return;
      medRestT += Math.min(wdt, 0.25);
      for (const k of [MED_SIT, MED_SIT + '^low']) {
        const a = r.acts[k]; if (!a || !medOn.has(k)) continue;
        const dur = a.getClip().duration, span = dur - MED_WIN[0] + MED_WIN[1];
        let t = MED_WIN[0] + span * (0.5 - 0.5 * Math.cos(medRestT * Math.PI / (span * 1.4)));
        if (t >= dur) t -= dur;
        a.paused = true; a.time = t;
      }
    }
    function medPose(name, fade = 0.45, ts = 1) {
      const r = medium; if (!r.acts || !r.acts[MED_SIT]) return;
      const want = name === MED_SIT ? [MED_SIT] : (r.acts[name + '^up'] ? [MED_SIT + '^low', name + '^up'] : [name]);
      for (const k of [...medOn]) if (!want.includes(k)) { r.acts[k].fadeOut(fade); medOn.delete(k); }
      for (const k of want) {
        const a = r.acts[k]; if (!a) continue;
        a.setEffectiveTimeScale(ts);
        if (medOn.has(k)) continue;
        a.reset(); a.setEffectiveWeight(1); a.play(); if (fade > 0) a.fadeIn(fade);
        medOn.add(k);
      }
      r.cur = name;
    }
    function seatMedium(r) {
      if (!r.hips || !r.acts) return;
      for (const t of [MED_READ, MED_NO]) splitTake(r, t, false, '^up');
      splitTake(r, MED_SIT, true, '^low');
      const takes = [MED_SIT];
      const hipAt = {}, seats = [], all = [];
      for (const take of takes) {
        let hx = 0, hz = 0, n = 0;
        /* measured over the poses he will actually rest in (MED_WIN), never across the fold */
        const tdur = r.acts[take].getClip().duration;
        for (const k of [9.2, 9.9, 10.5, 0.4, 1.1].map(s => Math.min(s, tdur) / tdur)) {
          r.play(take, 1, 0, false, k); r.mixer.update(0); r.model.updateMatrixWorld(true);
          r.hips.getWorldPosition(_v); const hy = _v.y, wx = _v.x, wz = _v.z;
          const hl = r.group.worldToLocal(_v.clone()); hx += hl.x; hz += hl.z; n++;
          const m = { sole: Infinity, seat: Infinity, toe: -Infinity, back: Infinity, wide: 0 }, pts = [];
          r.model.traverse(o => {
            if (!o.isSkinnedMesh) return;
            o.skeleton.update();
            const N = o.geometry.attributes.position.count;
            for (let i = 0; i < N; i += 5) {
              o.getVertexPosition(i, _sv); _sv.applyMatrix4(o.matrixWorld);
              const along = _sv.z - wz, side = _sv.x - wx;              // he faces +z (ry 0)
              pts.push(_sv.y, along, side);
              if (_sv.y < m.sole) m.sole = _sv.y;
              if (Math.abs(side) < 0.2 && along > -0.22 && along < 0.04 && _sv.y < hy + 0.05 && _sv.y > hy - 0.45 && _sv.y < m.seat) m.seat = _sv.y;
            }
          });
          for (let i = 0; i < pts.length; i += 3) {
            const y = pts[i], along = pts[i + 1], side = pts[i + 2];
            if (y < m.sole + 0.14) { if (along > m.toe) m.toe = along; m.wide = Math.max(m.wide, Math.abs(side)); }
            if (Math.abs(side) < 0.24 && y > m.seat + 0.14 && y < m.seat + 0.62 && along < m.back) m.back = along;
          }
          all.push({ ...m, take });
          if (isFinite(m.seat)) seats.push(m.seat);
        }
        hipAt[take] = [hx / n, hz / n];
      }
      const ref = hipAt[MED_SIT] || [0, 0];
      for (const a of Object.values(r.acts)) a.stop();
      medOn.clear(); r.cur = null; medPose(MED_SIT, 0); headPre(r); spinePre(r); armsPre(r); r.mixer.update(0.0001); recapture(r);
      // the soles on the floor: the rest take's lowest skin to y 0
      const rest = all.filter(m => m.take === MED_SIT), sole = Math.min(...rest.map(m => m.sole));
      if (isFinite(sole)) { const dy = r.group.position.y - sole; r.model.position.y += dy; for (const m of all) { m.sole += dy; m.seat += dy; } for (let i = 0; i < seats.length; i++) seats[i] += dy; }
      r.rootBase = { x: r.model.position.x, z: r.model.position.z };
      r.baseY = r.model.position.y; r.yOff = r.yTo = 0;
      /* his EYES, where every shot of him aims: off his seated head bone (a
         Mixamo head bone sits ~10 cm under the eyes — v5.04), never a typed
         height, which was set against the 2.3 m man he was by mistake */
      if (r.head) { r.group.updateWorldMatrix(true, true); r.head.getWorldPosition(_v); MED_EYE.y = +(_v.y + 0.1).toFixed(3); }
      const seatY = seats.length ? (Math.min(...seats) + Math.max(...seats)) / 2 : 0.48;
      const back = Math.min(...all.map(m => m.back).filter(isFinite));
      const knee = Math.max(...all.map(m => m.toe).filter(isFinite)) - 0.2;
      const s0 = isFinite(back) ? Math.max(back - 0.04, -0.34) : -0.28, s1 = Math.min(0.4, Math.max(0.18, knee - 0.12));
      // the chair, in the world (he faces +z: along is +z from his hips)
      const hx = MED_AT.x + ref[0], hz = MED_AT.z + ref[1];
      const g = new THREE.Group(); g.position.set(hx - SHR.x, 0, hz); shrG.add(g);
      const CU = 0.06, top = seatY - CU, D = s1 - s0, zc = (s0 + s1) / 2, W = 0.7;
      box(W, 0.06, D, 0, top - 0.03, zc, matLacq, g);
      box(W - 0.06, CU, D - 0.04, 0, top + CU / 2, zc, new THREE.MeshStandardMaterial({ color: 0xa81810, roughness: 0.8 }), g);
      for (const sx of [-1, 1]) for (const sz of [s0 + 0.04, s1 - 0.04]) box(0.06, top - 0.06, 0.06, sx * (W / 2 - 0.04), (top - 0.06) / 2, sz, matLacqIn, g);
      box(W, 0.1, 0.03, 0, top - 0.11, s1, matLacq, g, false); box(W - 0.1, 0.02, 0.012, 0, top - 0.09, s1 + 0.016, matGold, g, false);
      const bh = 0.82;
      /* v21.9: the back RECLINES, about its foot (MED_RECLINE). Measured in the chair's frame over every phase of the
         takes he sits in (dbg-e3c3readscan): his rest take clears an upright back by 2.9 cm at least, but the reading
         take tips his head back at 6.3–6.9 s of its 9.7 — and the wife's reading runs it 7.2 s — 5 cm into the crest.
         Leaned back 4.9°, the crest stands 7 cm further back at that height and the small of the back only 1–2 cm, so
         the seat he sits in is unchanged */
      const bk = new THREE.Group(); bk.position.set(0, top, s0); bk.rotation.x = -MED_RECLINE; g.add(bk);
      box(W, bh, 0.05, 0, bh / 2, -0.03, matLacq, bk);
      box(W - 0.16, bh - 0.2, 0.012, 0, bh / 2 + 0.03, -0.002, matLacqIn, bk, false);
      for (const [w, h, y] of [[W - 0.12, 0.02, 0.15], [W - 0.12, 0.02, bh - 0.06]]) box(w, h, 0.012, 0, y, 0, matGold, bk, false);
      const roundel = new THREE.Mesh(new THREE.CircleGeometry(0.09, 20), matGold); roundel.position.set(0, bh * 0.62, 0.002); bk.add(roundel);
      box(W + 0.14, 0.08, 0.08, 0, bh + 0.04, -0.03, matLacq, bk);
      for (const sx of [-1, 1]) { const horn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8), matGold); horn.position.set(sx * (W / 2 + 0.08), bh + 0.09, -0.03); horn.rotation.z = -sx * 0.9; bk.add(horn); }
      for (const sx of [-1, 1]) {
        box(0.05, 0.05, D, sx * (W / 2 - 0.02), top + 0.24, zc, matLacq, g);
        box(0.05, 0.24, 0.05, sx * (W / 2 - 0.02), top + 0.12, s1 - 0.04, matLacq, g);
      }
      /* (built when his GLB lands, long after build() handed the engine its
         blockers — a push to `solids` here reached nothing, and he and his chair
         could be walked through: the box goes into the engine's own array) */
      lateSolid(hidBox(W + 0.1, 1.4, D + 0.12, hx - SHR.x, 0.7, hz + zc, shrG));
      r.chair = g;
      r.seatInfo = { seatY: +seatY.toFixed(3), s0: +s0.toFixed(3), s1: +s1.toFixed(3), sole: +sole.toFixed(3), recline: MED_RECLINE,
                     takes: all.map(m => [m.take, +m.seat.toFixed(3), +m.sole.toFixed(3), +m.toe.toFixed(3), +m.back.toFixed(3)]) };
      /* PF-4: his palms measured now, under the loading screen — a scan of every skinned vertex, twice, which ran on
         the roar's cut the first time he took up the sword and the bell (the palm is in the hand bone's own frame,
         so the pose it is measured in does not matter — the v21.1 review) */
      if (r.handR) palmOf(r, r.handR);
      if (r.handL) palmOf(r, r.handL);
      redoShadows();
    }
    function rootComp(r) {
      if (!r.rootOff || !r.model || !r.acts) return;
      let wx = 0, wz = 0, ws = 0;
      for (const [name, a] of Object.entries(r.acts)) {
        if (!a.isScheduled()) continue;
        const w = a.getEffectiveWeight(); if (!(w > 0)) continue;
        const o = r.rootOff[name]; ws += w;
        if (o) { wx += o[0] * w; wz += o[1] * w; }
      }
      if (ws <= 0) return;
      r.model.position.x = r.rootBase.x - wx / ws;
      r.model.position.z = r.rootBase.z - wz / ws;
    }

