    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v31.0/parts/c_cast.js)
       Three people made here end to end his way (the plan's 4; R35 to R55 of episode 5 chapter 1: a reference in his A pose,
       measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on each one's
       own rig, played as they come; no code pass on their hands, `P.ht = null`): ONE BODY EACH, so nothing is cast twice.
         cast.desmond  DESMOND, the devotee (Singaporean Chinese, mid forties, glasses, a plain T-shirt, shorts, the hotel's
                       slippers): at his door, in the lift, on the fifth floor, at the lift through BACK AWAY, in the lobby
         cast.pim      PIM, the night receptionist (Thai, late forties, the hotel's pale blouse and its name badge): at her
                       counter
         cast.lily     AUNTIE LILY, a devotee in her sixties (ending B's night, ending D's breakfast)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock
       (take, hold, rest, talk). Their story's importance gives each the full body within 2.2 m (v26.5: `skins`). Nobody is
       a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* THEIR TAKES, Meshy's own on each one's own rig (masters/v31.0/people/people.sh): standing rest Idle_3, the rig's own
       Walking, a standing chat (Stand_and_Chat), talking (Desmond's Talk_with_Hands_Open; Pim's and Lily's
       Talk_with_Right_Hand_Open), listening (Desmond's Listening_Gesture), seated (Chair_Sit_Idle_M, played only in its
       upright stretch, c_yfilm.js SITWIN, and never shown below the chest: its hands lie in the thighs (R7, R17); Lily's
       talk while seated Sitting_Answering_Questions) */
    const TAKES = {
      desmond: { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', chat: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Chair_Sit_Idle_M' },
      pim:     { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat' },
      lily:    { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat', sit: 'Chair_Sit_Idle_M', sittalk: 'Sitting_Answering_Questions' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (R15: "The guy in glasses walks way too slowly". Their Walking is Meshy's own, ON THE SPOT: its hips travel nowhere
         (measured: 0.002 mm over its 1.067 s), so the play's pace, read from that travel, fell to its floor of 0.6 m a second,
         and to 0.48 on the fifth floor, where it was slowed again: a fifth of his own pace and under half a walk's. `pace`
         asks the people's machinery to read the pace from the foot that is down, as it does for the library's walks: under
         a body that stays where it is, a planted foot goes back at the pace the body would go forward) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, skins: { 0: key + 'h' }, blobW: 0.7, blobD: 0.5,
        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      P.ht = null;                                                 // (R45 to R55: no code pass on a hand made here)
      /* (R7: in PLAY he can be seen from anywhere, so a person speaks there without the talking take's gesture: Desmond's
         Talk_with_Hands_Open presses an elbow 5 to 6 cm into his side, Pim's and Lily's sink a hand in a thigh, measured on
         their own skins (tools/probes/e5c3arms.mjs RUN=lab); the films show the gesture only from the chest up) */
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.desmond = castOne('desmond', 'p53desmond', at0('knock', 'desmond'));
    cast.pim = castOne('pim', 'p53pim', at0('lobby', 'pim'));
    cast.lily = castOne('lily', 'p53lily', null);
    /* v35.0 (R238 to R242): THE THREE STAND AS PEOPLE STAND, in the films alone: what is laid is laid over their takes and the ways above for the one picture and taken off again (src/people/index.mjs). Their standing takes rock from foot to foot without stopping, the head 12 cm to and fro (two judges of this chapter, of both versions alike: "everybody rocks, by up to a third of the
       picture, while the lens stays put"): a fifth of that is left, and now and then a change of leg. Their walks, starts, stops and turns are gathered here already, so those are let be */
    if (ctx.lib) { const OWN = { not: ['play'], pace: false, soft: false, ease: false, turns: 520, rock: true }; ctx.lib.people(THREE, { who: {
      desmond: { ...OWN, P: () => cast.desmond, seed: 29, leg: 0.5 }, pim: { ...OWN, P: () => cast.pim, seed: 37, leg: 0.6 }, lily: { ...OWN, P: () => cast.lily, seed: 61, leg: 0.6, slow: 1.2 } } }); }

    /* ================================================================ WHAT SPIRIT VISION SEES (the plan's 4 and 6): nothing on
       the people; the force through 508's door is the play's and the films' own (c_play.js, c_yfilm.js) */

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase (null: not in the place) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.desmond, st.desmond || null);
      standAt(cast.pim, st.pim || null);
      standAt(cast.lily, st.lily || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('room', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
