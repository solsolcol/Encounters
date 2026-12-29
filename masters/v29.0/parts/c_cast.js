    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v29.0/parts/c_cast.js)
       Begun by WORDS (M1) as the skeleton's cast; CAST (M3) swaps Grace's and Marcus's own bodies in, and the FILMS and
       PLAY pieces pose them. ONE BODY EACH, so nothing is cast twice (two bodies of one man cost a phone twice and drift
       apart). Each is a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's
       wall clock (take, hold, rest, talk):
         cast.pho     Grandmaster Pho SEATED cross-legged on his cushion at Grace's low table, in his look D (Chad's pick,
                      v24.52: "unlit, except for the robe"), every posture law episode 4 learned on him: copied here number
                      for number (a declared reuse). Standing at dawn he is chapter 5's copy with finger bones (p5pho):
                      FILMS adds that body with the dawn
         cast.grace   GRACE (the plan's 6): her own body, `p51grace` (CAST's first throw, which stays: Chad has not
                      answered on her second), seated on her sofa
         cast.marcus  MARCUS (the plan's 6): his own body, `p51marcus`, seated on the rattan chair by her door
       (PLAY swapped the stand-ins, Mala and the collector, for these on 27 Nov 2026.) Nobody is a block figure: a body
       is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- GRANDMASTER PHO'S LAWS, copied from episode 4
       chapter 5 as it shipped (assemble.py pins its sha1): his robe's flecks, his posture numbers, his look D, the dark
       specks painted over his robe's cover (its R33), and chapter 3's numbers for him seated cross-legged */
//@@COPY 4633-6153 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits
//@@COPY 12714-12970 :: /* R33 (23 Nov 2026; R28, the brown bits on his robe). WRITTEN BY tools/phodark.py

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* GRANDMASTER PHO SEATED CROSS-LEGGED on his cushion at her low table (the plan's 5.3 and 8.1): chapter 3's hall seat,
       its numbers (CROSS) and its cloth (w3pholap, a declared reuse), as episode 4 chapter 5 seats him in case three.
       TODO-WORLD: the cushion's own height when its model stands (chapter 5's was 0.12 m) */
    const CUSHION_TOP = 0.12;
    { const S0 = at0('room', 'pho');
      cast.pho = mkPerson('pho', S0.x, S0.z, S0.ry, { y: CUSHION_TOP, take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] }, seat: { y: 0, over: CROSS.hips, takes: /^Sit/ }, twin: true, skins: have('phohf') ? { 0: 'phohf' } : false, look: lookD, blobW: 1.05, blobD: 0.85,
        talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD, cross: CROSS });
      cast.pho.home = { x: S0.x, z: S0.z, ry: S0.ry, y: CUSHION_TOP }; }
    /* GRACE (the plan's 6; CAST's first throw, `p51grace`, her full body `p51graceh` within 2.2 m: v26.5) ON HER SOFA (its
       cushions' top 0.51 m, measured: WORLD.md), seated by her own posed skin (seatDown, as chapter 5 seats its sitters).
       Her rest is `gsofa` (written for her: restless; its hands are laid in her lap, GRACE_CROSS) inside its clean window only: at 0.6 of
       its length her right forearm goes into her hip (people/RECORD.md 4), so the window is its first quarter, there and
       back slowly. She stands up twice in the room (the plan's 8.1) by `rise` (seat.rise: her height laid from her own
       feet as she comes up) and sits again by the same take played back. She has met the player only here (a new body). */
    const GRACE_SEAT = (STATION.room.grace && STATION.room.grace.y) || 0.51;
    /* HER FEET IN FRONT OF THE SOFA (PLAY, 27 Nov, MEASURED by tools/probes/e5c1lab.mjs): her gsofa tucks her feet far back,
       and seated deep on the sofa, as her leaning take needs, her shins stood inside its front: 1,628 of her points under the
       seat's top, the deepest 0.36 m, her ankles some 0.2 m behind its face (z 0.087) while her hips are at z -0.316. Brought
       forward whole by seatDown's `edge` until the shins cleared, she sat on the very edge leaning back on nothing, sliding off
       (photographed). So her body stays where it sits and only her FEET go forward: the ankles her seated legs are laid to
       (restLegs, the seat's own leg-laying) moved `GRACE_FEET` m ahead, the knees' pole with them, so her shins stand just in
       front of the sofa's face */
    const GRACE_FEET = 0.32;   // (0.26 first: clipscan of the room still crossed her calves with the sofa's front, 27 Nov)
    function feetOut(P, d) {
      const LG = P.restLegs; if (!LG || LG.feetOut) return; LG.feetOut = true;
      for (const S0 in LG.R) { const r = LG.R[S0]; r.ank.z += d; r.pole.z += d; }
    }
    /* (R16, 27 Nov, MEASURED again on the lower sofa: seated at hipOver 0.1 her hip joints stood AT the cushion's top and the
       underside of her seat 0.094 m under it; so her hip joints are laid 0.184 over her seat (0.1 + 0.094 - the 1 cm a body sinks
       into a cushion, v9.3). And her ankles are laid where her knees can stand highest with her feet flat, under them and a
       little ahead: both at z 0.20 in the room (0.45 ahead of her place), the shins near upright; laid by the same amount
       forward of the take's own, the right one stood 9 cm further out and its knee 3 cm lower, into the front roll) */
    /* (R16's second round, 30 Nov, MEASURED by seatScan against real photographs of women sitting on a low sofa (masters/v29.0/
       PLAY.md 3): her knees had stood 22 cm apart and her ankles 31, her shins leaning out, her arms out at her sides with the
       hands behind her hips, and her back as the take has it, upright turn never laid (her rig names its spine `Spine01`,
       `Spine02` and `neck`, which the shared uprightInit did not find: assemble.py's EDITS now read them). A woman sitting anxiously on a sofa
       holds her knees close (about 12 cm between their middles), her shins near upright with her feet under her knees, sits
       up off the back leaning a little forward, and rests her hands on her thighs. So her ankles are laid GRACE_ANKLE_Z ahead
       of her place (shins 1 to 4 degrees from upright), GRACE_KNEE_HALF aside of her middle (each knee's pole there, high and
       ahead), her pelvis turned GRACE_SITUP forward, and her hands laid on her thighs (restHands) */
    const GRACE_SITUP = 8;
    const GRACE_HIPOVER = 0.195, GRACE_ANKLE_Z = 0.42, GRACE_KNEE_HALF = 0.05;   // (hipOver: 0.184 left 16 points of her right thigh 1 to 1.5 cm in: measured)
    const graceFeetOut = (P) => { const LG = P.restLegs; if (!LG || LG.feetOut) return; LG.feetOut = true;
      const loc = (n) => { const b = P.bone[n]; return b ? P.group.worldToLocal(b.getWorldPosition(new THREE.Vector3())) : null; };
      P.group.updateWorldMatrix(true, true); const hl = loc('LeftUpLeg'), hr = loc('RightUpLeg'), mid = hl && hr ? (hl.x + hr.x) / 2 : 0;
      for (const S0 in LG.R) { const r = LG.R[S0], sg = S0 === 'Left' ? 1 : -1;
        r.ank.z = GRACE_ANKLE_Z; r.ank.x = mid + sg * (GRACE_KNEE_HALF + 0.015);
        r.pole.set(mid + sg * GRACE_KNEE_HALF, 0.9, GRACE_ANKLE_Z + 0.35); } };
    /* (her hands in her lap, the right lying on the back of the left (the coordinator's pick, 30 Nov, so "Her hands never
       stopped" stays true: her right thumb moves across the left hand's back, c_play.js thumbTick), as a woman sitting
       anxiously holds them (real photographs, PLAY.md 3): a third of the way from her hips to her knees, at her middle, the
       left hand's fingers toward her right knee and the right's toward her left, the right laid on the left's back
       (GRACE_CROSS.over above the left palm's own lap). Laid by the seated people's own layer (crossHands, on her lap's heights:
       c_play.js lapTop), solved once she sits as she sits, and drawn only in her rest (gsofa) */
    /* (MEASURED, 30 Nov, by jointscan's own measures in the page over 90 lays (c_play.js armRead): laid palm down, both
       forearms' skin was wrung (elbow -120, wrists -78 and -87). Her left hand lies on its back in her lap (turned `tilt` about
       its fingers' line), her right on its side across it (the right's thumb then lies over the left palm and fingers), and
       each forearm's turn is shared between its two ends (rollSplit): elbows -37 and -35, wrists -37 and -35, every wrist
       within 12 degrees sideways and 7 bent). Her rig's bind holds the palms FORWARD (measured from its file), so a hand laid
       palm down needs the forearm turned about 180 degrees (measured: elbow and wrist -99 each after sharing), past what a
       forearm with no twist bone carries; held on their edges, the palms toward each other as in a real woman's clasped hands
       (the photographs), searched over 324 lays by jointscan's own measures (armRead, with its forearm's turn from thumb-up):
       forearms turned 24 and 45 from thumb-up, rolls 30 and 32 shared, wrists within 12 sideways and 6 bent) */
    const GRACE_CROSS = { at: 0.35, L: { dx: 0.03, dz: 0.015, yaw: -0.8, pole: [1, -0.6, -0.4], tilt: -1.8 }, R: { dx: 0, dz: -0.005, yaw: 0.8, pole: [-1, -0.6, -0.4], tilt: 1.5 }, over: 0.03 };
    /* (Marcus's, searched the same way on his own body (the coordinator's check, 30 Nov): forearms turned 45 and 30 from thumb-up,
       rolls 35 and 41 shared, wrists within 13 sideways and 26 bent) */
    const MARCUS_CROSS = { at: 0.35, L: { dx: 0.03, dz: 0.015, yaw: -0.8, pole: [1, -0.6, -0.4], tilt: -1.5 }, R: { dx: 0, dz: -0.005, yaw: 0.72, pole: [-1, -0.6, -0.4], tilt: 1.2 }, over: 0.03 };
    /* R20 (Chad, 30 Nov, of build 5's clasps: "The fingers look absolutely ridiculous and you passed it? ... Why dont the hands
       just sit flat on the thighs"): BOTH HANDS FLAT ON THEIR THIGHS, palms down, fingers straight and together, the thumb
       alongside; no clasp, no curl, no thumb moving. `C.flat` lays each hand on its own thigh (`sep`), palm down on the lap's
       own heights, its fingers along the thigh turned `yaw` in toward the knees' middle, the elbow out to its side (`pole`);
       c_play.js handsFlat straightens the fingers and closes them, and shares the forearm's turn (rollSplit). Drawn in
       `only`'s takes: her rest; his rest and his seated talk. The clasps above are kept for the record and laid nowhere */
    /* (R20, the lab's search, 30 Nov: 12 lays a body by handRead. At yaw 0.15 the wrists stood 28 to 49 degrees toward the little
       finger and the hands sank 1 to 5 cm; turned in 0.65 and lifted 0.03 her wrists stood 9 and 2 sideways, nothing sunk. BUT
       photographed, both people's hands met in the middle, the fingers of one over the other's, at the inside of the thighs;
       and measured skin to cloth, every palm stood 3 cm over the lap (the lift), which handRead's sink cannot see.
       SO EACH PALM LIES ON ITS OWN THIGH'S RIDGE (measured in the lab, 30 Nov: the lap's heights across each thigh at five
       places along it; her thighs run parallel, 14 cm apart, sloping 17 degrees down to her knees, his spread 9 and 6 degrees
       out and slope 7; each ridge lies 1 to 3 cm out from the line of hip to knee), its fingers along the thigh toward the
       knee and turned in from it by `bias` (hers 0.4 and 0.2 rad, his 0.4 and 0.35: each arm's own shoulder sets it; her
       left shoulder stands 10 cm out from her left hip, her right 2), the elbow down and back, the palm 8 mm over the
       cloth. 120 lays and 120 more on the fingers' line searched (the lab's hands9 and hands10): the four passed every
       number of R20's rule, skin to cloth: palm 0 to 0.4 cm, fingers 0.2 to 1.3, nothing under it deeper than 0.4; wrists
       within 4 sideways and 13 bent; palms 0 to 18 from facing down (the thigh's own slope); the forearm's pieces 23 to 28.
       The numbers below are the ridge's place found there, from each hip joint, in each person's own frame) */
    const GRACE_FLAT = { flat: true, sep: true, at: 0.6, lift: 0.008, L: { dx: 0.0078, dz: 0.0003, yaw: -0.4221, pole: [0.5, -1, -0.8] }, R: { dx: -0.0174, dz: 0.0026, yaw: 0.2234, pole: [-0.5, -1, -0.8] } };
    const MARCUS_FLAT = { flat: true, sep: true, at: 0.6, lift: 0.008, L: { dx: 0.0455, dz: 0.0369, yaw: -0.2473, pole: [0.3, -1, -0.9] }, R: { dx: -0.0532, dz: 0.0009, yaw: 0.2525, pole: [-0.5, -1, -0.8] } };
    /* (two hands clasped loosely in a seated lap, `C` as GRACE_CROSS: laid by crossHands on the lap's heights, the right on
       the left, each turned `tilt` on its edge, drawn only in the take `only`) */
    function claspHands(P, C, only) {
      const loc = (n) => { const b = P.bone[n] || P.bone['mixamorig:' + n]; return b ? P.group.worldToLocal(b.getWorldPosition(new THREE.Vector3())) : null; };
      const top = lapTop(P, { legs: !!C.flat });                 // (it lays the body as it sits first: the knees are read where they lie)
      P.group.updateWorldMatrix(true, true); const hl = loc('LeftUpLeg'), hr = loc('RightUpLeg'), kl = loc('LeftLeg'); if (!hl || !hr || !kl) return;
      const mx = (hl.x + hr.x) / 2, at = hl.z + C.at * (kl.z - hl.z);
      /* (`sep`: each hand on its own thigh, on its edge, nothing passing between the other's fingers: `dx` out from that thigh's
         hip joint, no hand over the other) */
      /* (R20, 30 Nov: a flat palm `level` across its thigh, pitched with the thigh's own slope along its fingers: the palm's facing
         read from the lap's rise across a 1.2 cm map swung 10 degrees for a few millimetres of shift, her left palm 29 from
         facing down and 1.2 cm into her thigh where 8 mm aside it lay at 17 and on it) */
      const L = { x: (C.sep ? hl.x : mx) + C.L.dx, z: at + C.L.dz, yaw: C.L.yaw, pole: C.L.pole, level: !!C.flat }, R = { x: (C.sep ? hr.x : mx) + C.R.dx, z: at + C.R.dz, yaw: C.R.yaw, pole: C.R.pole, level: !!C.flat };
      if (C.sep) { L.lift = C.lift || 0; R.lift = C.lift || 0; } else R.lift = top(L.x, L.z) + C.over - top(R.x, R.z);
      P.clasped = crossHands(P, { L, R }, top); if (P.restHands) P.restHands.only = only;
      P.handsFlat = !!C.flat; P.handsOnly = only;
      /* (R20, the coordinator, 30 Nov: a hand laid flat on these rigs needs its forearm turned 160 to 200 degrees, so the
         forearm turns along its length on twist bones of its own: c_play.js twistEnsure, twistSplit) */
      P.twistOn = !!C.flat;
      if (P.restHands) for (const sd of ['L', 'R']) { const r = P.restHands.R[sd], tl = C[sd].tilt; if (!r || !tl) continue;
        const n0 = r.n.clone(); r.n.applyAxisAngle(r.f, tl).normalize(); r.W.addScaledVector(n0, 0.02).addScaledVector(r.n, -0.02); }
      if (P.restHands && C.drop) for (const sd of ['L', 'R']) { const r = P.restHands.R[sd]; if (r) r.W.y -= C.drop; }
    }
    function graceRestHands(P) { claspHands(P, GRACE_FLAT, /^gsofa$/); }
    /* R104 (Chad, 2 Dec 2026: "Also grace's hands, her right hand tend to clip easily into her thighs, see if you can make her
       hands slightly higher"). Her hands are Meshy's sitting take as it comes (R35 to R37: no hand, wrist or finger bone of
       hers is bent by code, and none is here). They are LIFTED BY HER ELBOWS: each forearm turned up about its own elbow's
       hinge (the axis square to her upper arm and her forearm, so the arm stays in its own plane, as a real elbow keeps it:
       v25.3) by GRACE_LIFT degrees, the hand carried up with it exactly as the take holds it, while her seated take is worn
       (by its weight: none while she stands or walks); laid after the shoulders' hold and taken off with the others before
       the mixer runs again (v11.5; assemble.py hooks it into the people's machinery). MEASURED (handSink, her hand's skin
       against her lap's surface without her arms, over the take's whole window): below, in the tracker */
    /* (MEASURED, 2 Dec 2026, handSink over her take's window, three moments each: as Meshy's take holds them her right hand
       sank 5.0 to 5.4 cm into her thigh (467 to 661 of its 946 points over 3 mm under), her left 1.5 to 3.0 cm; lifted 10 and
       6 degrees, 1.3 to 2.5 and 0 to 0.5; 14 and 8, the right at most 1.2 cm at one moment (2 points), the left clear by 0.2
       to 0.8; 18 and 10, both clear, the right by 0.8 to 2.6 cm (over it). So 16 and 9: on her thighs, not over them) */
    /* (and `rise`: while her stand-up's take still has her seated, by how far she has NOT risen (its own weight less its risen
       share, personSettle's riseK), so her hands come up off her thighs as she pushes up and are her take's own once standing) */
    /* (R106, 2 Dec 2026: "Cant you see the hands clipping into each other? One hand should be above the other". In Meshy's own
       take her LEFT hand lies on her RIGHT, 1 cm clear of it everywhere they cross (handOver, c_play.js); build 24's lift
       raised the lower one (her right, 16) far more than the upper (9) and pushed it up through the left, 4 to 8 cm deep.
       MEASURED with the right at 16 (on her thigh, 0 to 1.1 cm): the left at 16, still 1.1 to 1.5 cm into the right at 7 to
       10 points; at 20, on it and touching (0 to 0.1 cm), no point into it; at 24 and 28, 2 to 3 cm over it. So 16 and 20:
       the left on top of the right, as the take has it) */
    const GRACE_LIFT = { takes: { gsofa: 1 }, rise: true, R: 16, L: 20 };
    const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3(), _lfC = new THREE.Vector3(), _lfU = new THREE.Vector3(), _lfQ = new THREE.Quaternion(), _lfR = new THREE.Quaternion();
    function liftInit5(P, O) {
      const bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = {};
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'Arm$')), fo = bone(new RegExp('^(mixamorig:?)?' + sd + 'ForeArm$')), hd = bone(new RegExp('^(mixamorig:?)?' + sd + 'Hand$'));
        if (!up || !fo || !hd || fo.parent !== up) { console.warn(P.key + ': no ' + sd + ' arm to lift'); continue; }
        S[sd[0]] = { up, fo, hd, sv: new THREE.Quaternion(), on: false };
      }
      P.lift5 = { S, O, take: Object.assign({}, O.takes) };
    }
    function liftLay5(P) {
      const H = P.lift5; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (H.O.rise && P.rise && P.w.rise > 0) k += Math.max(0, P.w.rise - (P.riseK || 0));
      if (!(k > 1e-4)) return; k = Math.min(1, k);
      for (const sd in H.S) {
        const R = H.S[sd], deg = +H.O[sd] || 0; if (!deg) continue;
        R.up.updateWorldMatrix(true, true);
        R.up.getWorldPosition(_lfA); R.fo.getWorldPosition(_lfB); R.hd.getWorldPosition(_lfC);
        _lfU.subVectors(_lfB, _lfA); _lfC.sub(_lfB);                 // (the upper arm, shoulder to elbow; the forearm, elbow to wrist)
        const ax = _lfU.cross(_lfC); if (ax.lengthSq() < 1e-10) continue;   // (a straight arm has no hinge to read)
        ax.normalize();                                              // (u x f: a turn about it by a positive angle bends the elbow more)
        R.up.getWorldQuaternion(_lfQ); ax.applyQuaternion(_lfQ.invert());    // (in the upper arm's frame, the forearm's parent)
        _lfR.setFromAxisAngle(ax, deg * Math.PI / 180 * k);
        R.sv.copy(R.fo.quaternion); R.fo.quaternion.premultiply(_lfR); R.on = true;
        R.fo.updateWorldMatrix(false, true);
      }
    }
    function liftBack5(P) { const H = P.lift5; if (!H) return; for (const sd in H.S) { const R = H.S[sd]; if (R.on) { R.fo.quaternion.copy(R.sv); R.on = false; } } }

    /* (MARCUS the same, measured by the same clipscan: his calves through the rattan chair's front, 1,046 crossings from
       0.09 to 0.42 m up; his feet laid `MARCUS_FEET` forward along his own facing, the chair's) */
    const MARCUS_FEET = 0.2;
    const GRACE_SITS = /^(gsofa|wsit|gcry|palmover|Sitting_Answering_Questions|rise)$/;
    const GSOFA_WIN = [0.05, 3.6, 11.3];   // (her sofa take's upright stretch: from, length, seconds there and back; build 9)
    /* (build 9, MEASURED on both rigs every 0.2 s: Meshy's plain Idle (library 0, 4.0 s) turns the whole body one way from 0.8
       to 1.6 s and the other from 2.0 to 3.2 s, the hands swinging 0.35 m across it; behind Grace in the keepsake at 8 s, from
       the lens across the table, Marcus read as reaching out to take her. Its calm stretch, 0.05 to 0.6 s (the hands within
       2 cm, the head still), was all that played in build 9, there and back at the take's own pace at its fastest: v8.0's rule) */
    /* (build 10, R42 "Cant you just make him stand idle normally": both now stand in `mstand`, Meshy's written stand laid on
       each rig by Meshy (5.97 s; its hips travel 1.2 cm aside, 3.1 cm back and forth, 0.3 cm up, at most 0.1 m a second),
       named Idle; the whole of it plays, there and back on a cosine, its fastest moment the take's own pace: pi x 5.8 / 18.2
       = 1.0 (a written take is not a loop: v26.0) */
    const IDLE_WIN = [0.05, 5.8, 18.2];
    { const S0 = at0('room', 'grace');
      /* (R35/R36/R37, Chad, 30 Nov 2026: her takes are Meshy's own on her own Meshy rig, played AS THEY COME (people.sh): no
         window cut from a take, no head damped, no pelvis turned upright, no hand, wrist or finger laid. She is only seated:
         put on her seat's height, as every body is) */
      /* (build 9, 30 Nov, MEASURED over its whole 11.33 s on her rig (e5c1lab, the head and hips every quarter second):
         Meshy's Chair_Sit_Idle_F sits her upright 0 to 3.75 s (head 1.038 m, its travel under 2 cm, her hands in her lap),
         then folds her over until 10.25 s, her head down to 0.84 m and 0.33 m forward, at her knees (build 8's keepsake at
         8 s). So her rest is its UPRIGHT STRETCH only, as v8.0's rule has it for a take that folds the body over: from 0.05,
         3.6 s of it, there and back on a cosine over 11.3 s (its fastest moment the take's own pace). The films use the same
         numbers (c_yfilm.js gsofaUp1) */
      /* (v35.0, docs/V35.0-MOTION-FIRST.md) Meshy's Walking begins with the same picture twice, hers and Marcus's: once a cycle the whole body stood dead still for a thirtieth of a second. The cycle is cut from its second picture to its last, which is its first again */
      const WALK_CUT = { Walking: [1 / 30, 32 / 30, 0] };
      cast.grace = mkPerson('p51grace', S0.x, S0.z, S0.ry, { y: 0, take: 'gsofa', centre: true, win: { gsofa: GSOFA_WIN.slice(), Idle: IDLE_WIN.slice() }, loops: WALK_CUT,
        skins: { 0: have('p51gracehf') ? 'p51gracehf' : 'p51graceh' }, blobW: 0.75, blobD: 0.6,
        seat: { y: GRACE_SEAT, takes: GRACE_SITS, down: Object.assign({}, MASTER_DOWN, { hipOver: GRACE_HIPOVER, edge: -9 }), rise: 'rise' } });
      whenReady(cast.grace, () => graceDouble());              // (her body's own copy, made once she is: riseFwd, her standing reflection)
      whenReady(cast.grace, () => liftInit5(cast.grace, GRACE_LIFT));   // (R104: her hands lifted by her elbows while she sits)
      whenReady(cast.grace, (P) => WORLD.skinLightOn(P.group));   // (R110: her lamp's and the candle's light on her skin)
      cast.grace.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      /* (R43, 1 Dec 2026: "Did you apply some finger manipulation again?" YES, found that day: the hands' pass copied in from
         chapter 5 (handsTrue: each finger's two outer joints forced onto one hinge read off the knuckles' line at rest and
         held between -5 and 115 degrees, each knuckle's roll taken out, the wrist's twist past 25 degrees half given to the
         forearm) ran on her and on Marcus every frame, rebending Meshy's takes; on rigs whose fingers were fanned at rest it
         bent them sideways, the claws of R42 and R44. It never runs on these two: their hands are Meshy's takes as they come,
         R35-R37. `ht` null is "no pass for this body": handsTrue makes its pass once, when `ht` is still undefined) */
      cast.grace.ht = null; }
    /* HER FEET FLAT WHEN SHE STANDS (PLAY, 27 Nov; MEASURED, tools/probes/e5c1lab.mjs: at the end of `rise` her ankles stand
       0.19 m up and her toes 0.03, against 0.125 and 0.028 standing in her Idle_3. The written take stands her up on tiptoe,
       and grounded by her toes she was held 7 cm up with her heels in the air for the whole of a stand-up: "floating"). The
       take's foot and toe turns are laid, in memory (her file untouched: v12.4), toward her own standing feet (Idle_3's first
       moment) by how far she has risen at each moment (the rise curve's own k: 0 seated, so a seated foot is the take's), and
       the rise is grounded again from the feet it now has (riseCurve, as her setting-up did). One change to the clip, so the
       films that stand her up or sit her down wear it too. Done once: a replay never builds again, and the clip is hers */
    const FEETFLAT = new WeakSet();
    function riseFeetFlat(P) {
      const A = P.acts.rise, I = P.acts.Idle_3, R = P.rise && P.rise.rise, skins = P.lv && P.lv[1];
      if (!A || !I || !R || !skins || !skins[0]) return;
      const clip = A.getClip(); if (FEETFLAT.has(clip)) return; FEETFLAT.add(clip);
      const keep = Object.assign({}, P.w), kt = {}; for (const k in P.acts) kt[k] = P.acts[k].time;
      const only = (name) => { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0); };
      const gq = new THREE.Quaternion(), bq = (b, out) => { P.group.updateMatrixWorld(true); P.group.getWorldQuaternion(gq).invert(); return b.getWorldQuaternion(out).premultiply(gq); };
      const bone = (n) => P.bone[n] || P.bone['mixamorig' + n] || P.bone['mixamorig:' + n];
      /* her standing feet, in her body's own frame (a foot's turn in the world, not against its shin: her shins lean
         otherwise at the rise's end, and the shin's own turn copied put her toes 7 cm in the air, measured) */
      only('Idle_3'); I.time = 0; P.mixer.update(0);
      const want = {};
      for (const sd of ['Left', 'Right']) { const f = bone(sd + 'Foot'), t = bone(sd + 'ToeBase'); if (f) want[sd + 'Foot'] = bq(f, new THREE.Quaternion()); if (t) want[sd + 'ToeBase'] = t.quaternion.clone(); }
      const tracks = [];
      for (const tr of clip.tracks) { const m = /(Left|Right)(Foot|ToeBase)\.quaternion$/.exec(tr.name); if (m && want[m[1] + m[2]]) tracks.push({ tr, side: m[1], part: m[2] }); }
      /* each foot key's shin, read off the take as it stands, before any key is changed */
      only('rise'); const plan = [];
      for (const T of tracks) { if (T.part !== 'Foot') continue; const f = bone(T.side + 'Foot'), legs = [];
        for (let i = 0; i < T.tr.times.length; i++) { A.time = T.tr.times[i]; P.mixer.update(0); legs.push(bq(f.parent, new THREE.Quaternion())); }
        plan.push({ T, legs }); }
      const qa = new THREE.Quaternion(), qw = new THREE.Quaternion();
      for (const { T, legs } of plan) for (let i = 0; i < T.tr.times.length; i++) {
        const k = riseOff(R, T.tr.times[i], 'k'); if (!(k > 0)) continue;
        qw.copy(legs[i]).invert().multiply(want[T.side + 'Foot']);
        qa.fromArray(T.tr.values, i * 4); if (qa.dot(qw) < 0) qw.set(-qw.x, -qw.y, -qw.z, -qw.w);
        qa.slerp(qw, k).toArray(T.tr.values, i * 4); }
      for (const T of tracks) { if (T.part !== 'ToeBase') continue; const qb = want[T.side + 'ToeBase'];
        for (let i = 0; i < T.tr.times.length; i++) { const k = riseOff(R, T.tr.times[i], 'k'); if (!(k > 0)) continue;
          qa.fromArray(T.tr.values, i * 4); qw.copy(qb); if (qa.dot(qw) < 0) qw.set(-qw.x, -qw.y, -qw.z, -qw.w);
          qa.slerp(qw, k).toArray(T.tr.values, i * 4); } }
      riseCurve(P, 'rise', skins);
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keep[k] || 0); P.acts[k].time = kt[k]; }
      personSettle(P); P.mixer.update(0);
      P.feetFlat = tracks.map(T => T.side + T.part);
    }
    /* (R35: her stand-up is Meshy's Sit_to_Stand_Transition_F as it comes: riseFeetFlat, which rewrote the written take's feet,
       and the resting hands' lay are not laid on it; her feet where her seat's legs put them) */
    whenReady(cast.grace, graceFeetOut);
    /* MARCUS (the plan's 6; `p51marcus`, his full body `p51marcush`: CAST-3 is making him again without glasses at Chad's
       word, R7, under the same keys, so a new body drops in here unchanged) ON THE RATTAN CHAIR by her door (its cushion's
       top 0.42 m, measured), seated by his own posed skin; his rest the seated talk's upright first second, there and back
       slowly (Chair_Sit_Idle_M sinks his fingertips into his thighs: people/RECORD.md 8.4). A new body: met only here */
    const MARCUS_SEAT = (STATION.room.marcus && STATION.room.marcus.y) || 0.42;
    { const S0 = at0('room', 'marcus');
      /* (R17, 30 Nov: his rest was the seated talk's first second, both palms up as if answering all the time, his right forearm
         wrung 135 to 160 degrees and his shoulders raised 16 to 18 (jointscan). At rest he sits in Chair_Sit_Idle_M's upright
         first second, his hands on his thighs, every joint in a real body's range (armRead: rolls 14 to 27, wrists within 16);
         the talk is still his take while he speaks) */
      /* (R35/R36/R37: his takes are Meshy's own on his own Meshy rig, played as they come: no window, no shoulders let down, no
         head damped, no hand laid) */
      /* (build 9, 30 Nov, MEASURED: Chair_Sit_Idle_M's upright stretch hangs his wrists at 0.446 m beside his thighs over this
         chair's 0.42 m cushion, so his fingers went into it (build 8's picture from the player's place), and from 1.25 to
         8.75 s it leans him forward, his head 0.23 m down. His rest is `Sit_Rest`, Meshy's own text-to-motion laid on his rig by
         Meshy ("sits upright ... both hands resting flat on the tops of his thighs"): the library's Sit_on_Chair_Arms_Crossed
         crossed his forearms in an X with both hands splayed open, and Chair_Sit_Idle_F, Grace's calm sit, sank his hands into
         his own thighs (build 9's pictures from in front of him). The talk is still his own take while he speaks) */
      cast.marcus = mkPerson('p51marcus', S0.x, S0.z, S0.ry, { y: 0, take: 'Sit_Rest', centre: true, win: { Idle: IDLE_WIN.slice() }, loops: { Walking: [1 / 30, 32 / 30, 0] },
        skins: { 0: have('p51marcushf') ? 'p51marcushf' : 'p51marcush' }, talk: 'Sitting_Answering_Questions', blobW: 0.8, blobD: 0.8,
        seat: { y: MARCUS_SEAT, takes: /^(Sit|Chair)/, down: Object.assign({}, MASTER_DOWN, { hipOver: 0.1, edge: -9 }) } });
      cast.marcus.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      cast.marcus.ht = null; }   // (R43: no hands' pass on him: Grace's note above)
    whenReady(cast.marcus, (P) => feetOut(P, MARCUS_FEET));
    whenReady(cast.marcus, (P) => WORLD.skinLightOn(P.group));   // (R110: her lamp's and the candle's light on his skin)
    /* (his hands clasped loosely in his lap, as a man waiting does (pexels 5699431), laid as Grace's (claspHands): his
       rig's bind holds the palms FORWARD (measured from its file: palms facing +z, arms at its sides), so a palm laid flat
       down needs the forearm turned about 180 degrees, more than a forearm with no twist bone can carry; on its edge, about
       90, shared between the elbow and the wrist (c_play.js rollSplit). Chair_Sit_Idle_M's own hands went into his inner
       thighs, and laid flat on his thighs on their edges they stood as claws (both photographed 30 Nov); laid only in that take) */
    /* (R35: no lay of his hands: Chair_Sit_Idle_M's own, Meshy's, on his own rig) */


    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). The evening's three stand
       in her room in the room and the breaking; nobody stands in his flat at night (he is alone: the plan's 8.3) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false; put(P, st.x, st.z, st.ry, st.y != null ? st.y : (P.home && P.home.y) || 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.pho, st.pho ? Object.assign({ y: CUSHION_TOP }, st.pho) : null);
      /* (a sitter's group stands on the FLOOR: seatDown lays the body on its seat, `seat.y` above it; a station's y is its seat's height) */
      standAt(cast.grace, st.grace ? Object.assign({}, st.grace, { y: 0 }) : null); standAt(cast.marcus, st.marcus ? Object.assign({}, st.marcus, { y: 0 }) : null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.04; }
    }
    function worldFrame(wdt, st) {
      if (st !== 'cine') talkTick5();   // (R86: Grace's speaking look, before the looks are laid)
      if (FACES51) FACES51.before(); peopleTick(wdt, st !== 'cine');                // (their faces: c_zface.js)
      if (st !== 'cine') { if (FACES51) FACES51.near(); peopleLevels(); if (FACES51) FACES51.mid(); lodTick(); }
      if (FACES51) FACES51.play(wdt, st);
    }
    function worldReset() { worldAt = null; worldPhase('room', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)) && (!FACES51 || FACES51.stand()); }

    /* ================================================================ A COPY OF GRACE'S BODY WITH A SKELETON OF ITS OWN
       (1 Dec 2026), never drawn in the world. Two jobs:
       1 · HER RISE WITH HER FEET KEPT WHERE SHE SAT (R56: "Grace legs clip into the sofa before she sits down."; R61: "When
         grace stands up from the sofa, her legs clip into the sofa"). Meshy's rise was made for a chair: as it stands, it draws
         the feet back under the seat, and her sofa is deep (its front 0.34 m before her seat's middle): MEASURED on build 10, her
         standing shins 15 cm inside its front, and that was where her walk ended before she sat. So her body is carried
         FORWARD by exactly what the take draws her feet back: read from the take itself, once, on this copy (the rise posed
         every twentieth of a second from its seated moment, 1.15 s, the two ankles' middle along her facing), so her feet stay
         where she sits them, before the sofa, and she rises over them, in the opening's sit and in the play's two stand-ups.
         riseFwd(c): how far forward at the take's time c (0 at and before the seated moment).
       2 · HER REFLECTION STANDING (R64: "In the reflection in the window, grace facing the other way makes her clip completely
         into the sofa, why not have her stand up and face that direction instead"): the glass showed her own seated body
         turned on its spot toward her door, its legs through the sofa. Now the glass shows THIS copy, standing in her
         written stand (Idle, its window, its pace) where her feet are, turned to the stairs, while she sits on in the room
         (c_play.js graceReflTick; WORLD.reflect 'graceUp'); her own copy in the glass is put out while it stands */
    const GDBL = { tried: false, root: null, m: null, mixer: null, acts: {}, skins: [], feet: null, idleFoot: null, clock: 0, R: null };
    const RISEFWD = { from: 1.15, step: 0.05 };
    function graceDouble() {
      if (GDBL.tried) return GDBL.root ? GDBL : null;
      const G = cast.grace; if (!G || !G.ready || !have('p51grace')) return null;
      GDBL.tried = true;
      parseOnce('p51grace').then(({ scene: src, animations }) => {
        if (!alive) return;
        const m = cloneSkinned(src), root = new THREE.Group(); root.name = 'her standing reflection'; root.add(m);
        m.traverse(q => { if (q.isSkinnedMesh) { q.frustumCulled = false; GDBL.skins.push(q); } if (q.isBone) GDBL[q.name] = q; });
        const mixer = new THREE.AnimationMixer(m);
        for (const c of animations) if (c.name === 'rise' || c.name === 'Idle') { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); a.timeScale = 0; GDBL.acts[c.name] = a; }
        const L = GDBL.LeftFoot, R = GDBL.RightFoot, a = new THREE.Vector3(), b = new THREE.Vector3();
        const at = (name, t) => { for (const k in GDBL.acts) GDBL.acts[k].setEffectiveWeight(k === name ? 1 : 0); GDBL.acts[name].time = t; mixer.update(0); root.updateMatrixWorld(true); };
        /* 1: the rise's feet, measured */
        if (GDBL.acts.rise && L && R) { const d = GDBL.acts.rise.getClip().duration, F = []; let z0 = null;
          for (let c = RISEFWD.from; c <= d - 1e-3; c += RISEFWD.step) { at('rise', c); L.getWorldPosition(a); R.getWorldPosition(b);
            const z = (a.z + b.z) / 2; if (z0 == null) z0 = z; F.push(Math.max(0, z0 - z)); }
          GDBL.feet = F; }
        /* 2: the stand, its ankles' middle on its own spot and its soles on the floor (its toes' lowest 2.5 cm over it) */
        if (GDBL.acts.Idle && L && R) { at('Idle', IDLE_WIN[0]); L.getWorldPosition(a); R.getWorldPosition(b);
          let low = Infinity; for (const n of ['LeftToeBase', 'RightToeBase', 'LeftFoot', 'RightFoot']) if (GDBL[n]) low = Math.min(low, GDBL[n].getWorldPosition(new THREE.Vector3()).y);
          m.position.set(-(a.x + b.x) / 2, Number.isFinite(low) ? 0.025 - low : 0, -(a.z + b.z) / 2); root.updateMatrixWorld(true); }
        GDBL.root = root; GDBL.m = m; GDBL.mixer = mixer;
      }).catch(err => console.warn('e5c1: her standing copy', err));
      return null;
    }
    function riseFwd(c) {
      const F = GDBL.feet; if (!F || !F.length) { graceDouble(); return 0; }
      const u = (c - RISEFWD.from) / RISEFWD.step; if (!(u > 0)) return 0;
      const i0 = Math.min(F.length - 1, Math.floor(u)), i1 = Math.min(F.length - 1, i0 + 1), f = Math.min(1, u - Math.floor(u));
      return F[i0] + (F[i1] - F[i0]) * f;
    }
    /* the copy in its stand at its own pace (the play's frame), stood at (x, z) turned to ry, and its matrices made (it is in
       no scene: nothing else makes them) */
    function graceDoubleTick(wdt, x, z, ry) {
      const D = graceDouble(); if (!D || !D.acts.Idle) return null;
      D.clock += wdt; const W = IDLE_WIN, u = (D.clock / W[2]) % 1;
      for (const k in D.acts) D.acts[k].setEffectiveWeight(k === 'Idle' ? 1 : 0);
      D.acts.Idle.time = W[0] + W[1] * (0.5 - 0.5 * Math.cos(u * 2 * Math.PI)); D.mixer.update(0);
      D.root.position.set(x, 0, z); D.root.rotation.y = ry; D.root.updateMatrixWorld(true);
      return D;
    }
    /* the sky stands over him: over his flat or the street when he is in one (200 m off: the dome is 150 m), else the origin */
    function worldSkyAt() { const x = yaw.position.x; return x > 100 ? { x: FLAT.cx, z: FLAT.cz } : x < -100 ? { x: STREET.cx, z: STREET.cz } : null; }

    /* WHERE A SCENE CHANGE PUTS HIM DOWN (walktest floods from each): his flat, where the film of home leaves him in bed */
    const ARRIVALS = [
      { what: 'his flat, where the film of home leaves him', x: STATION.night.at.x, z: STATION.night.at.z }
    ];
    /* THE GROUND HE IS KEPT ON (stage.keepIn): her front room, and his flat */
    const KEEP = { what: 'her front room and his flat', boxes: [
      { minX: ROOM.x0, maxX: ROOM.x1, minZ: ROOM.z0, maxZ: ROOM.z1 },
      { minX: FLAT.x0, maxX: FLAT.x1, minZ: FLAT.z0, maxZ: FLAT.z1 } ] };
    /* EACH LATER GROUND, walked by the walk test (v26.18): his flat at three o'clock, put in place as a Continue lands */
    /* (v29.1, R124: walktest on build 5 failed both of its checks here, "where it puts him (307.46, 0.8) is on open floor" and
       "can WALK to hotspot phone": since the night began in his bed (getting up a press, R103's groan before it) the ground
       put him IN the bed and the walk flooded from inside its blocker. Getting up is a press that stands him beside the bed
       (getUp: STATION.night.at), as a door pressed carries him into a room (an arrival); so the ground walked is the night
       after it, as a Continue saved after getting up lands: 'night:u', applied with its mark as a save is (setPhase takes
       a bare phase)) */
    const GROUNDS = [
      { what: 'his flat at three in the morning', enter: () => { if (S && S.applyPhase) S.applyPhase('night:u'); }, ready: () => worldAt === 'night' && worldReady() }
    ];
    /* EACH THING TO PRESS IS TRIED BY THE WALK TEST IN THE GROUND IT BELONGS TO (v26.18 `ground`): the night's in his flat */
    const GROUND_OF = { getup: GROUNDS[0].what, phone: GROUNDS[0].what };
    function worldHotspots(list) { for (const h of list) if (h && GROUND_OF[h.id] && !h.ground) h.ground = GROUND_OF[h.id]; return list; }
