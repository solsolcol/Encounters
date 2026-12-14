    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v32.0/parts/c_cast.js;
       the plan's 5.3 and 7). NINE PEOPLE WALK BEHIND HIM, each ONE BODY (nothing is cast twice):
         cast.ryan     RYAN (NEW, the tracker's CP3.2): Auntie Lily's quiet nephew, about 23, on his first outing; the one who
                       sees it without wanting to. The story turns on him: his full body within 2.2 m and in every close shot
         cast.jason    JASON (NEW, CP3.3): about 32, his phone always out; wants a ghost and sees nothing all night
         cast.lily     AUNTIE LILY, cast.desmond DESMOND: the last chapter's two, the same two people (declared)
         cast.benny    UNCLE BENNY, cast.rose AUNTIE ROSE, cast.meiling MEI LING (CP3.5: three of the Wai Kru's crowd of
                       episode 4 chapter 3, people the player has never been told a name for, each given Meshy's own Walking
                       and talk on its own rig and its clothes' colours changed; never one of the three he has retired)
         cast.ravi, cast.mala  RAVI and MALA of episode 4 chapter 4, the family of his first case, on the outing as themselves
                       (the "two more" of the plan's 7: no lines, the back of the line; declared)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock (take,
       rest, talk). Made here his way (R35 to R55 of episode 5 chapter 1): Meshy's model, rig (no finger bones) and takes,
       played as they come; no code pass on their hands (`P.ht = null`). Nobody is a block figure: a body is not drawn at all
       until its model has landed (v21.16).
       UNTIL A ROLE'S OWN BODY LANDS, ONE OF THE GAME'S OWN PEOPLE WEARS IT (the tracker's M1; CAST_STANDINS, declared in the
       head's `placeholders`): the build is not deployed with a stand-in in it (the tracker's rule 1; checked at M9) */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    /* (the roles, who wears each until its body lands, and what is declared: a_roles.js, read before build()) */
    function castOne(name) {
      const R = ROLES[name].use, sk = {}; if (R.full) sk[0] = R.full; if (R.mid) sk[2] = R.mid;
      const o = { y: 0, take: R.rest, talk: R.talk || null, skins: sk, blobW: 0.75, blobD: 0.55, pace: true };
      if (R.meshy) { o.hdBones = ['Spine', 'neck', 'Head']; if (R.talk) o.headDamp = { [R.talk]: [0.5] }; }
      const P = mkPerson(R.key, 0, 0, 0, o);
      P.name54 = name; P.takes54 = R;
      P.ht = null;                                                 // (R45 to R55 of episode 5 chapter 1: no code pass on a hand made here)
      /* (R7 of the last chapter: in PLAY a person can be seen from anywhere, so one speaks there without the talking take's
         gesture, which presses an elbow or a hand into its own body on some of these rigs; the films show the gesture only
         where its arms have been measured clear: tools/probes/armclip.js, the tracker's CP3.4) */
      P.stillTalk = true;
      P.hidden = true; P.group.visible = false;
      return P;
    }
    const NINE = ['ryan', 'jason', 'lily', 'desmond', 'benny', 'rose', 'meiling', 'ravi', 'mala'];
    for (const n of NINE) cast[n] = castOne(n);

    /* ================================================================ THE LINE BEHIND HIM (the plan's 9.1: two by two, at his
       pace, never overtaking). Who walks where: on the way IN Auntie Lily keeps her nephew right behind the Brother, and
       Desmond walks in the middle, as he said; on the way BACK Ryan is last, alone, Auntie Lily just ahead of him.
       A place in the line is a row and a side: row r stands ROW metres behind the row before it, the two of a row 0.55 m
       either side of the footway's middle; a last one alone walks its middle */
    const LINE = {
      in:   ['lily', 'ryan', 'jason', 'meiling', 'desmond', 'rose', 'benny', 'ravi', 'mala'],
      back: ['jason', 'meiling', 'rose', 'benny', 'desmond', 'ravi', 'mala', 'lily', 'ryan']
    };
    const ROW = 1.55, SIDE = 0.55;
    /* where the i-th of a line of n stands when the line's head is at s and it runs `dir` along the road (-1: toward the
       village, the walk in; 1: toward the hospital, the walk back): its s, its d, and the turn that faces it along the walk */
    function lineSpot(i, n, s, dir) {
      const row = Math.floor(i / 2), alone = (i === n - 1) && (n % 2 === 1);
      const sp = s + dir * row * ROW, d = alone ? 0 : (i % 2 === 0 ? -SIDE : SIDE);
      return { s: sp, d, ry: dir < 0 ? faceIn(sp) : faceOut(sp) };
    }
    function lineStand(order, s, dir, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) return; const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standAt(cast[n], { x, z, ry: q.ry }); });
    }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.in; worldAt = p;
      if (p === 'turn') {
        /* the eight ahead of him toward the village, turned back; Ryan alone at the lamp's edge, his body to the tree */
        lineStand(LINE.back.filter(n => n !== 'ryan'), st.line.s, st.line.dir);
        const [rx, rz] = roadPos(st.ryan.s, st.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
        standAt(cast.ryan, { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) });
      } else lineStand(p === 'in' ? LINE.in : LINE.back, st.line.s, st.line.dir);
      if (place && st.at) { const A = stationAt(st.at); yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('in', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
