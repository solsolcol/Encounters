    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v30.0/parts/c_cast.js)
       Begun by WORDS (M1) as the skeleton's cast; CAST (M3) lands Darren's own body (p52darren) and PLAY swaps it in, and
       the FILMS and PLAY pieces pose them. ONE BODY EACH, so nothing is cast twice (two bodies of one man cost a phone twice
       and drift apart). Each is a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the
       play's wall clock (take, hold, rest, talk):
         cast.pho     Grandmaster Pho SEATED cross-legged on his cushion in his room in Thailand, in his look D (Chad's pick,
                      v24.52: "unlit, except for the robe"), as episode 5 chapter 1 seats him at Grace's table: framed head
                      and shoulders on the call, his hands never in the picture (the plan's 4: R17)
         cast.darren  DARREN (the plan's 4), his own body (p52darren, made here at Meshy, R12): seated on the bench, lying on
                      it, sitting up; his takes Meshy's own on his own rig
       Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- GRANDMASTER PHO'S LAWS, copied from episode 5
       chapter 1 as it stands (assemble.py pins its sha1), itself copied from episode 4 chapter 5: his robe's flecks, his
       posture numbers, his look D, the dark specks painted over his robe's cover (its R33), and chapter 3's numbers for him
       seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, which
       its people's machinery lays after the shoulders' hold and takes off before the mixer: copied with it). Each forearm
       turned up about its own elbow's hinge, the hand carried as the take holds it, no hand, wrist or finger bone touched
       (R35 to R37); laid only on a body given `P.lift5` (liftInit5): nobody here yet */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* GRANDMASTER PHO SEATED CROSS-LEGGED on his cushion in Thailand: chapter 3's hall seat, its numbers (CROSS) and its
       cloth (w3pholap, a declared reuse), as episode 5 chapter 1 seats him. TODO-WORLD: the cushion's own height when its
       model stands (chapter 1's was 0.12 m) */
    const CUSHION_TOP = 0.12;
    { const S0 = at0('thai', 'pho');
      cast.pho = mkPerson('pho', S0.x, S0.z, S0.ry, { y: CUSHION_TOP, take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: 0, over: CROSS.hips, takes: /^Sit/ }, skins: false, look: lookD, blobW: 1.05, blobD: 0.85,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD, cross: CROSS });
      cast.pho.home = { x: S0.x, z: S0.z, ry: S0.ry, y: CUSHION_TOP }; }
    /* DARREN (the plan's 4; R8, "Darren but no apron"; R12, his second body made from the clean picture, every take Meshy's
       own on his own rig, NO finger bones, played as they come; his hair smoothed here: people/hairsmooth.mjs MODE=radial,
       masters/v30.0/people/RECORD.md). SEATED on the bench by his own body (episode 5 chapter 1's seatDown, as Grace on her
       sofa): his group on the floor, each sitting take set down by his skin onto the bench's top (BENCH.seat), his soles on
       the floor. LYING on his side on it (Lie_Side): his group on the bench's top, the take turned so his head lies at the
       bench's -z end (BENCH.head) and set down by the lowest of his skin (darrenLie). His full body within 2.2 m and in close
       shots (v26.5); no code pass on his hands (`ht` null: R43 of e5c1) */
    const DARREN_SITS = /^(Sit_Rest|Chair_Sit_Idle_M|Sitting_Answering_Questions|Taken|Sit_and_Doze_Off)$/;
    const DARREN_REST = 'Chair_Sit_Idle_M';
    { const S0 = at0('open', 'darren');
      cast.darren = mkPerson('p52darren', S0.x, S0.z, S0.ry, { y: 0, take: DARREN_REST, centre: true,
        talk: 'Sitting_Answering_Questions', skins: { 0: 'p52darrenh' }, blobW: 0.8, blobD: 0.6,
        seat: { y: BENCH.seat, takes: DARREN_SITS, down: Object.assign({}, MASTER_DOWN) } });
      cast.darren.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      cast.darren.ht = null;
      whenReady(cast.darren, (P) => darrenLie(P)); }
    /* LYING ON HIS SIDE ON THE BENCH: Lie_Side measured once on his own body (its moment LIE_AT): the way his head lies from
       his hips in his own frame (P.lieTurn: the turn that lays his head toward -z) and the lowest of his skin (its first
       hundredth, so a hand hanging off is not the bench), brought to the bench's top less a centimetre of give */
    const LIE_AT = 1.0;
    /* (4 Dec 2026, photographed on the bench: Meshy's Lie_Side lays him about fifteen degrees head-down in its own frame, his
       head drooping off the bench's end and his hips in the air. The whole body is LEVELLED, never a bone bent: the turn
       that lays his head-to-hips line flat (P.lieQuat), on his model while he lies (lieTilt), measured with it on) */
    function darrenLie(P) {
      if (!P.acts.Lie_Side || !P.lv[1] || !P.head || !P.hips) return;
      const keepW = Object.assign({}, P.w), keepT = {}; for (const k in P.acts) keepT[k] = P.acts[k].time;
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === 'Lie_Side' ? 1 : 0);
      P.acts.Lie_Side.time = LIE_AT; P.mixer.update(0); P.model.position.set(0, 0, 0); P.model.quaternion.identity(); P.group.updateMatrixWorld(true);
      const v = new THREE.Vector3(), hd = new THREE.Vector3(), hp = new THREE.Vector3();
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      const d = hd.clone().sub(hp), dh = new THREE.Vector3(d.x, 0, d.z);
      P.lieQuat = dh.lengthSq() > 1e-6 ? new THREE.Quaternion().setFromUnitVectors(d.clone().normalize(), dh.clone().normalize()) : new THREE.Quaternion();
      P.lieTilt = +(Math.atan2(d.y, dh.length()) * 180 / Math.PI).toFixed(1);
      /* measured again with the levelling on: where his hips lie (brought onto his spot) and the lowest of his skin */
      P.model.quaternion.copy(P.lieQuat); P.group.updateMatrixWorld(true);
      P.head.getWorldPosition(hd); P.group.worldToLocal(hd); P.hips.getWorldPosition(hp); P.group.worldToLocal(hp);
      P.lieTurn = Math.PI - Math.atan2(hd.x - hp.x, hd.z - hp.z);
      P.off.Lie_Side = [hp.x, hp.z];
      const ys = [];
      for (const q of P.lv[1]) { const pos = q.geometry.attributes.position; if (!pos) continue;
        for (let i = 0; i < pos.count; i += 2) { q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld); P.group.worldToLocal(v); ys.push(v.y); } }
      if (ys.length > 100) { ys.sort((a, b) => a - b); P.offY.Lie_Side = ys[Math.floor(ys.length * 0.01)] + 0.01; }
      P.model.quaternion.identity();
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keepW[k] || 0); P.acts[k].time = keepT[k]; }
      P.mixer.update(0); personSettle(P);
      P.lieRead = { turn: +P.lieTurn.toFixed(3), tilt: P.lieTilt, offY: P.offY.Lie_Side != null ? +P.offY.Lie_Side.toFixed(3) : null };
    }
    /* his model levelled while he lies (and given back for every other take): called wherever Lie_Side is put on or off */
    function lieTilt(P, on) { if (!P || !P.model) return; if (on && P.lieQuat) P.model.quaternion.copy(P.lieQuat); else P.model.quaternion.identity(); }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Grandmaster Pho is always in
       his room in Thailand (only the call's shots see it); Darren is at his station of the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st || (P.standOnly && (st.sit || st.lie))) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      /* (Darren seated: his group on the floor, the seat his takes' own (seatDown); lying: on the bench's top, turned so his
         head lies at its -z end, in Lie_Side) */
      if (P === cast.darren && st.sit) { put(P, st.x, st.z, st.ry, 0); take(P, DARREN_REST, 0.4); lieTilt(P, false); }
      else if (P === cast.darren && st.lie) { put(P, st.x, st.z, P.lieTurn != null ? P.lieTurn : st.ry, st.y != null ? st.y : BENCH.seat); take(P, 'Lie_Side', 0); lieTilt(P, true); }
      else put(P, st.x, st.z, st.ry, st.y != null ? st.y : (P.home && P.home.y) || 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.safe; worldAt = p;
      standAt(cast.pho, Object.assign({ y: CUSHION_TOP }, STATION.thai.pho));
      standAt(cast.darren, st.darren || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.12; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldPhase('safe', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
