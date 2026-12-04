    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v30.0/parts/c_cast.js)
       Begun by WORDS (M1) as the skeleton's cast; CAST (M3) lands Darren's own body (p52darren) and PLAY swaps it in, and
       the FILMS and PLAY pieces pose them. ONE BODY EACH, so nothing is cast twice (two bodies of one man cost a phone twice
       and drift apart). Each is a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the
       play's wall clock (take, hold, rest, talk):
         cast.pho     Grandmaster Pho SEATED cross-legged on his cushion in his room in Thailand, in his look D (Chad's pick,
                      v24.52: "unlit, except for the robe"), as episode 5 chapter 1 seats him at Grace's table: framed head
                      and shoulders on the call, his hands never in the picture (the plan's 4: R17)
         cast.darren  DARREN (the plan's 4). TODO-CAST: until his own body lands, Ravi of episode 4 chapter 4 (p4ravi, met
                      there only, never in episode 5) wears the role, STANDING ONLY: he has no seated or lying take, so he is
                      drawn only where Darren stands and hidden where Darren sits on the bench or lies on it (invisible is
                      better than wrong: the play's presses and the films' shots stand on Darren's PLACE, never his body)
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
    /* DARREN'S STAND-IN (TODO-CAST): Ravi as episode 4 chapter 4 stands him (his Idle_3, his Stand_and_Chat to talk, his full
       body within 2.2 m: v26.5), standing; hidden wherever Darren sits or lies (worldPhase) */
    const DARREN_KEY = 'p4ravi';
    { const S0 = at0('open', 'darren');
      cast.darren = mkPerson(DARREN_KEY, S0.x, S0.z, S0.ry, { take: 'Idle_3', phase: 0.55,
        talk: 'Stand_and_Chat', shoulders: STAND_SHOULDERS, skins: { 0: 'p4ravih', 2: 'p4ravim' }, blobW: 0.8, blobD: 0.6, hidden: true });
      cast.darren.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      /* (the stand-in can only stand: a station that sits or lies hides him) */
      cast.darren.standOnly = true; }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Grandmaster Pho is always in
       his room in Thailand (only the call's shots see it); Darren is at his station of the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st || (P.standOnly && (st.sit || st.lie))) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false; put(P, st.x, st.z, st.ry, st.y != null ? st.y : (P.home && P.home.y) || 0);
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
