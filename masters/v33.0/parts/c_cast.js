    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v33.0/parts/c_cast.js)
         cast.cheryl  CHERYL, his friend on the trip (the plan's 7): made here end to end his way (a reference in his A pose,
                      measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on
                      her own rig, played as they come; no code pass on her hands, `P.ht = null`): in the taxi, at the desk,
                      at her door, in her room, in every ending. Her story's importance gives her the full body within 2.2 m
                      (v26.5: `skins`, landed with her prep: M3)
       The night clerk and the taxi driver are bodies the game already has (the plan's 7), each counted and declared at M3
       (CP3.4). Nobody is a block figure: a body is not drawn at all until its model has landed (v21.16). */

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
    /* HER TAKES, Meshy's own on her own rig (masters/v33.0/people/takes.sh; the plan's 7), measured and photographed before
       they are cast (M3, CP3.3; masters/v33.0/people/RECORD.md): her talk the soft open stance (Listening_Gesture), not the
       palms-up shrug, which read as "who knows?" under her frightened lines; `back` F2's step away from the mirror. Until
       her file lands nothing is drawn and no take is asked for */
    const TAKES = {
      /* (R12: `seat` and `doze` her own seated takes, made at Meshy on her own rig for the cab's back seat and the armchair:
         a standing take lowered into the cab and Meshy's library Asleep_Chair, its eyes open and its hands held up off the
         arms, put her legs through both seats, tools/probes/e5c5clips.mjs and e5c5seat.mjs, 18 Dec 2026) */
      /* (`doze` is Sleep_Chair, the third tried: Doze_Chair, like Asleep_Chair before it, read as awake from every lens (her eyes
         are painted open; her hands floated a hand's width over her lap); Sleep_Chair folds her arms and lays her head to
         her right on the chair's wing, people/takes.sh) */
      /* (R14 to R17, 20 Dec 2026: Chad: "Did you even look at the lady's sitting animation and posture? Its ridiculously bad.
         Seriously why cant you reuse an old proper sitting animation?"; of the taxi, "the way she sits and turns her head";
         and "Why keep wasting credits generating new animations when you could have just reused old ones". Sit_Cab and
         Sleep_Chair, both text-to-motion written for her, reclined her like a sit-up (his picture, R19) and are out of her
         file. Her two seats now wear takes the game already had, laid on her rig in world space (tools/retarget.mjs, `same`,
         --align --hips; docs/ANIMATION-LIBRARY.md): `seat` the library's Chair_Sit_Idle_M from Lily's file (episode 5 chapter
         3's lobby), upright, played only in its calm window (SEAT55.seatWin: from 1.5 s to 8.5 s its right hand goes to its
         chin); `doze` the library's Sit_and_Doze_Off from Darren's file (episode 5 chapter 2; Ryan's sit in chapter 4), the
         head bowed and nodding, played whole (it loops on itself: its last pose is its first)) */
      cheryl: { rest: 'Idle_3', walk: 'Walking', talk: 'Listening_Gesture', back: 'Step_Back', seat: 'Chair_Sit_Idle_M', doze: 'Sit_and_Doze_Off', full: 'p55cherylh' },
      /* THE NIGHT CLERK (CP3.4): a body the game has, in the hotel's uniform (people/clerk.sh); his file's own takes (Idle_3,
         seiza, prostrate, offer, sway: Meshy's, on his rig), standing behind the desk in his rest and speaking in it (no
         talking gesture: P.stillTalk); his near body at every distance (`skins` empty: the desk's shot is 1.75 m) */
      clerk: { rest: 'Idle_3', walk: 'Idle_3', talk: 'Idle_3' },
      /* THE TAXI'S DRIVER (M7, the opening's back seat): e4devh's near body as it is (WORLD_REUSE), his file's own Idle_3,
         seated by the cabin's own place (c_yfilm.js seatF); seen only from behind */
      driver: { rest: 'Idle_3', walk: 'Idle_3', talk: 'Idle_3' }
    };
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (build 24) her FULL body (every triangle the generator made, on her own rig's bones by name) within 2.2 m and in
         every close shot: a person the story turns on is never drawn up close from her lighter body (v26.5) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, blobW: 0.7, blobD: 0.5,
        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true, skins: T.full ? { 0: T.full } : {} });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      P.ht = null;                                                 // (R45 to R55 of e5c1: no code pass on a hand made here)
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.cheryl = castOne('cheryl', 'p55cheryl', at0('hers', 'cheryl'));
    cast.clerk = castOne('clerk', 'p55clerk', null);
    cast.driver = castOne('driver', 'e4devh', null);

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
      /* (R26 of the finale: "Why is she loop walking on the same spot". A film poses its people (pose() sets P.cur), and the
         film that walks her into her room left her walking take as hers; play went on playing it where she stood. A person
         stood at a station of play stands: at rest, eased in; a take the play then gives her (the door's Tremble) wins) */
      rest(P, 0.4);
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.cheryl, st.cheryl || null);
      standAt(cast.clerk, st.clerk || null);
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
