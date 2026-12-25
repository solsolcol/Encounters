  /* ---------------------------------------------------------- the scenes
     All four begin where the decision opened: in his lane, facing downrange,
     the thing stopped at the foot of the berm. `P` and `F` read his real
     position and facing off the snapshot, so a scene is right whichever way
     he was standing. Hands hidden in A, B and D; C keeps the rifle, because
     C is what the rifle does. */
  const P = (s) => ({ x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z });

  /* A · KEEP YOUR ARC. REPORT IT. CARRY ON. (21.5 s)
     He does not move. It finishes its crossing and FADES into the tree line
     — and then, from the left, the OTHER detail comes off the line shouting
     the thing he decided not to shout. The range is closed by the tower.
     Five men saw it; he has his own, and it is a different thing from
     theirs, which is the lesson in a picture.
     v13.2, Chad: "why are there so many voicelines for that? It talks too
     long." There were FIVE — the recruit's shout, the bunkmate's shout, the
     encik's weapons-down, the tower's endex and the dawn — and two of them
     say what another has just said. The bunkmate's echo and the encik's
     order are cut; what is left is the shout he chose not to make, the
     range being closed, and his own last line. 26.9 s -> 21.5. */
  function scArc(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), HIS = stage.HIS;
    step(0, () => {
      handsRoot.visible = false;
      if (kit) { if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false); if (kit.weaponOut) kit.weaponOut(false); }
      stage.cycStart(3);
      stage.setMover(false);
    });
    fade(0, 0.25, 0, 0);
    /* the dying flare over the whole scene */
    tr(0, 14.0, k => stage.setFlare(150 * Math.max(0, 1 - k)), rawK);
    /* 0–7.2 it crosses out to the right and goes into the trees */
    camTo(0, 7.2, { x: P0.x, y: 1.62, z: P0.z }, { x: P0.x, y: 1.62, z: P0.z }, rawK);
    pitchTo(0, 7.2, -0.04, -0.02, smoothK);
    /* v14.3: THE LENS FOLLOWS THE THING IT IS WATCHING. The camera is nailed
       to his own spot while the subject travels 17.5 m across and 2 out, and
       the pan was a hand-typed -0.44 rad against a bearing that runs to
       -1.005: measured, the subject ends 32.4 degrees off the lens axis and
       is already past 18.6 degrees — a portrait phone's horizontal half-view
       — one and a third seconds in. So on the only device Chad plays on, the
       whole of this scene's beat, including the FADE he asked for ("every
       appearance and exit of the cyclist should always be in a fading
       manner"), happened off the right-hand edge. The yaw is the subject's
       own bearing now, at 0.92 of it so the lens trails a fast crossing the
       way a head does rather than locking onto it like a turret. */
    const FOLLOW = 0.92;
    const bearing = (k) => {
      const sx = HIS.x - 1.2 + k * 17.5, sz = -8 - k * 2.0;
      return Math.atan2(-(sx - P0.x), -(sz - P0.z)) * FOLLOW;
    };
    const ARC_END = bearing(1);
    tr(0, 7.2, k => { api.yaw.rotation.y = bearing(k); }, rawK);
    tr(0, 7.2, k => {
      stage.cyc.group.position.set(HIS.x - 1.2 + k * 17.5, 0, -8 - k * 2.0);
      stage.cyc.group.rotation.y = -Math.PI / 2;
      /* v13.2: the fade starts earlier and finishes into nothing — "every
         appearance and exit of the cyclist should always be in a fading
         manner to be more eerie" */
      stage.cycAlpha(k > 0.58 ? Math.max(0, (1 - k) / 0.42) : 1);
    }, rawK);
    sfx(0.4, 'chain', 0.5);
    step(7.3, () => stage.cycEnd());
    /* 7.6 THE OTHER DETAIL COMES OFF THE LINE, to the left.
       v14.4: AND THE LENS FINDS THE MEN WHO ARE THERE. 1.15 was a hand-typed
       absolute while the camera sits at the player's real position (`P0` is
       `P(s)`, and nothing roots him in this chapter), so where the pan
       LANDED depended on where he happened to stop walking - it would only
       have aimed at the line if he stood at z ~ 1.36. Measured from the
       lane-six firing point it came to rest 21-23 degrees off every man on
       the line: on a portrait phone (18.6-degree half-view) the centre of
       the frame is berm, open ground and the treeline for the 4.8 seconds a
       voice is shouting "Get off the line! Somebody in the lalang!" from
       nowhere. There is no `detail` model in this chapter and never was -
       build() makes the seven static `fboaim` shooters, the safety officer
       and the tower man, and that is all - so the shout is an off-screen
       voice and the picture under it should be the firing line reacting.
       `faceFrom` gives the bearing from where the player actually IS to
       lane two's man, which puts lanes one to five across both crops. The
       same value starts the pan back, so the two cannot drift apart. */
    const LINE_END = faceFrom(P0.x, P0.z, stage.LANE(2), 0.2);
    yawTo(7.6, 9.4, ARC_END, LINE_END, smoothK);
    sfx(7.8, 'r4run');                     // "Get off the line! Somebody in the lalang! GO! GO!"
    tr(9.4, 12.6, (k, t) => { api.camera.rotation.z = Math.sin(t * 7.5) * 0.018 * (1 - k); }, rawK);
    /* 12.4 the tower closes the range, and the lens comes back to his own lane */
    yawTo(12.4, 16.0, LINE_END, 0.0, smoothK);   // v14.4: from where the pan actually got to
    pitchTo(12.4, 16.0, -0.02, -0.12, smoothK);
    step(15.8, () => { api.camera.rotation.z = 0; });
    sfx(12.6, 'rangepa', 0.5);
    sfx(13.1, 't4endex');                  // "All lanes. Cease fire. Unload, clear weapons. The range is closed."
    fade(20.5, 21.5, 0, 1);
    step(21.6, () => { handsRoot.visible = true; });
    /* THE DAWN — and it has to fire INSIDE the scene's own length. `c.dur` is
       the maximum t1 of the TRACKS (playCineFn), and a sting is not a track,
       so a cue written past the last track is simply never reached: all four
       endings cued n4dawn 0.1-0.2 s after their last step, so the chapter's
       closing line — the sentence that loads chapter 5 — has never once
       played. It starts under the fade to black now and runs on under the
       card, which is what the note below always described, and chaptertest
       fails the build if any cue in any chapter is ever late again. */
    sfx(21.2, 'n4dawn');
    c.endFade = 1;
  }

  /* B · PUT THE TORCH ON IT AND GO CLOSER (17.6 s)
     Forward of the line, which the brief said never to do. The safety
     officer behind him, the tower calling a man on the range, the walk down
     the arc under a dying flare — and the ground where it was is empty. The
     bell starts again BEHIND him, between him and the line.
     v13.2, Chad: "player needs a voiceline as he walks into the range and
     say something like 'Somehow I feel drawn to investigate more, surely my
     eyes werent playing tricks on me', ghost cyclist needs to have its ding
     sound and laughing sound. And shorten it as he walks for too long. Make
     it quicker. Encik has a voiceline that panic shouts 'get back here!
     now!' before the scene fades into black." All five: `n4draw` in his own
     words as he steps off, the bell riding his alpha (the bed), the laugh
     when the turn finds him, the walk 10 s -> 6.4, and `e4back` under the
     black. 22 s -> 17.6. */
  function scCloser(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s), HIS = stage.HIS;
    step(0, () => {
      handsRoot.visible = false;
      if (kit) { if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false); if (kit.weaponOut) kit.weaponOut(false); if (kit.torchOn) kit.torchOn(true); }
      stage.cycStart(3); stage.setMover(false);
    });
    fade(0, 0.25, 0, 0);
    tr(0, 16.0, k => stage.setFlare(120 * Math.max(0, 1 - k * 1.2)), rawK);
    /* 0–2.4 he stands. 2.4–11 over the berm and down the arc. */
    sfx(0.6, 'e4line');                    // "LANE SIX! GET BACK ON THE LINE! NOW!" (3.08 s -> 3.68)
    sfx(4.0, 'n4draw');                    // "Somehow I feel drawn to investigate more..." (5.15 s -> 9.15)
    /* v13.2: THE WALK IS 6.4 s, not 10. Chad's "shorten it as he walks for
       too long. Make it quicker." — same start, same end, 1.56x the pace,
       and the head-bob frequency goes with it so the stride still reads. */
    camTo(0, 2.0, { x: P0.x, y: 1.62, z: P0.z }, { x: HIS.x, y: 1.66, z: -1.4 }, smoothK);
    camTo(2.0, 8.4, { x: HIS.x, y: 1.66, z: -1.4 }, { x: HIS.x + 0.6, y: 1.62, z: -9.6 }, smoothK);
    tr(2.0, 8.4, (k, t) => { api.yaw.position.y = 1.62 + Math.sin(t * 6.4) * 0.035; }, rawK);
    yawTo(0, 8.4, 0.0, 0.06, smoothK);
    pitchTo(0, 8.4, -0.04, -0.34, smoothK);
    /* it is not there when he gets there — and it FADES out rather than
       being switched off (Chad: every exit fades).

       v14.3: AS A TRACK, because `cycEnd(true)` cannot fade inside a scene.
       `cycEnd(fadeOut)` deliberately SKIPS the one line that clears the
       alpha and leaves the ramp to `cycFrame` — and `cycFrame` is called
       from `updateNotes` BELOW `if (getState() !== 'play') return`, so under
       a cutscene it never runs. The chapter's own comment at `cycStart` says
       this outright ("a SCENE still sets the alpha outright through
       `cycAlpha`, because `cycFrame` does not run under a cutscene and a
       ramp there would never advance") and v13.2 then wrote three scene
       calls that rely on exactly that ramp. Measured consequence here: he
       stood at FULL alpha, bell ringing, through the whole walk to the
       "empty ground" the outcome card describes. 0.9 s is play's own rate
       (CYC_FADE 1.1 alpha a second), so a scene exit looks like a play exit. */
    tr(2.1, 3.0, k => stage.cycAlpha(Math.max(0, 1 - k)), rawK);
    step(3.02, () => { stage.cycEnd(); });
    sfx(9.4, 'rangepa', 0.5);
    sfx(9.9, 't4man');                     // "ALL LANES CEASE FIRE! Man on the range!..." (5.88 s -> 15.78)
    /* 8.4–11 the torch on empty ground, tyre tracks that stop */
    pitchTo(8.4, 11.0, -0.34, -0.62, smoothK);
    yawTo(8.4, 11.0, 0.06, -0.30, smoothK);
    /* 11.4 THE BELL, BEHIND HIM — and the turn. He fades IN where v12.1
       snapped him on, and the bed puts the ding under him for as long as he
       is there.
       v14.3: the fade is a TRACK. `cycStart(3, true)` set the alpha to 0.02
       and left it for `cycFrame` to walk up — and `cycFrame` does not run
       under a cutscene, so the scene's payoff frame, the thing standing
       behind him at the end of the 180, was drawn at TWO PER CENT for its
       whole two and a half seconds. (Worse than invisible: v12.4 measured
       that this model is not drawn correctly through the transparent path at
       all, so what little was there had no head and no torso.) He is full by
       14.5, which is before the bell at 14.8. */
    sfx(11.4, 'chain', 0.85);
    yawTo(12.0, 14.6, -0.30, Math.PI + 0.04, smoothK);
    pitchTo(12.0, 14.6, -0.62, -0.06, smoothK);
    step(13.6, () => {
      /* v14.3: -2.6 -> -5.2, because the berm is at z -3.2..-1.6 and 0.9 m
         tall. `ghostcyclist.glb` is 0.720 x 1.575 x 1.906 with its length on
         z, so at -2.6 he stood with 1.55 m of his 1.91 m length and 0.9 m of
         his 1.58 m height INSIDE the earth mound, with a sandbag through the
         saddle — a head and shoulders over a bank, and a front wheel out
         through its face. Nobody had seen it, because he has been drawn at
         two per cent here since v13.2 (above); the alpha fix is what makes
         this the shot. At -5.2 his whole length is downrange of the berm's
         face and he is 4.4 m from the lens, still between the camera at
         -9.6 and the line, which is what the beat asks for. */
      stage.cycStart(3); stage.cyc.group.position.set(HIS.x + 0.4, 0, -5.2); stage.cyc.group.rotation.y = 0;
      stage.cycAlpha(0.02);
    });
    tr(13.6, 14.5, k => stage.cycAlpha(0.02 + 0.98 * k), rawK);
    sfx(14.8, 'bikebell', 0.9);
    sfx(15.2, 'ghostlaugh', 0.75);         // Chad: "ghost cyclist needs to have its ding sound and laughing sound"
    tr(14.8, 17.0, (k, t) => { api.camera.rotation.z = Math.sin(t * 9) * 0.02 * (1 - k); }, rawK);
    /* and the encik, from the line behind him, as the light goes */
    sfx(15.9, 'e4back');                   // "GET BACK HERE! NOW!" (1.88 s -> 17.78)
    fade(16.6, 17.6, 0, 1);
    step(17.95, () => { handsRoot.visible = true; api.camera.rotation.z = 0; if (kit && kit.torchOn) kit.torchOn(false); });
    /* v14.3: 17.3 -> 17.85. The cue's own comment did the arithmetic and then
       ignored it — `e4back` runs to 17.78, so the sentence that loads chapter
       5 opened 0.48 s UNDER a shouted bark at full level, and `cineEnd` keeps
       speech on a natural end, so both ran on together under the card. The
       same defect this release fixed in scene C; scene B had not been
       re-checked (v5.30: nothing of his starts while another voice is live).
       The step moves to 17.95 so `c.dur` still lands after the cue. */
    sfx(17.85, 'n4dawn');                  // the dawn, under the card (scene A's note)
    c.endFade = 1;
  }

  /* C · FIRE AT IT UNTIL IT STOPS COMING (18.4 s)
     The rifle stays up — this is the one scene the weapon belongs in.
     v13.2, Chad: "the rifle shooting has no recoil or effects, and the
     ghost cyclist needs to fade in and out too, with its ding sound, and
     follow the rhythm i mentioned above, the change in direction, the
     cyclist coming closer... But make this cutscene quicker and limit to
     just 2 shots, before the third one, where the cyclist appears behind
     the player, and the player camera does a 180 turn, sees the cyclist and
     gives a shocked gasp sound."
     So: TWO rounds, each a real shot (`kit.weaponShot` — the Shoot take,
     the muzzle flash, the light and the camera kick, which is what "no
     recoil or effects" named); each one FADES him out and he fades back
     NEARER and going the OTHER way, which is play's own rhythm shown to a
     player who chose not to find it out; and then the third press finds
     nothing downrange because he is BEHIND, the lens whips round, and the
     gasp. 21 s -> 18.4. */
  function scFire(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, rawK, smoothK, stage, kit } = api;
    const HIS = stage.HIS, P0 = P(s);
    /* THE ALPHA IS THE SCENE'S, and it has to be — v14.3.
       v13.2 wrote `cycStart(3, true)` here, which sets the alpha to 0.02 and
       leaves the walk up to `cycFrame`. `cycFrame` is called from
       `updateNotes` BELOW `if (getState() !== 'play') return`, so under a
       cutscene it never runs, and this scene's every appearance — the
       opener, both returns and the reveal behind him — was drawn at TWO PER
       CENT for its whole length. Not merely faint: v12.4 measured that this
       one baked mesh is not drawn correctly through the transparent path at
       all (the head and the torso are simply absent), so the scene in which
       the player fires three rounds, whips round and gasps had nothing to
       fire at, turn to, or gasp at. `cycStart`'s own comment said the rule
       and v13.2 wrote against it.

       `show(t0, ...)` and `hide(t0)` are the same beats with the ramp
       written as a TRACK, which is the only thing that runs in a cutscene.
       0.55 s rather than play's 0.9: the beats here are 1.6 s apart.
       Registered in chronological order, because `cineSeek` re-applies every
       passed track on every frame clamped to k = 1 (v6.12) — so the LAST
       registered track wins at any moment, and chronological order is what
       makes that the right one. */
    const FADE = 0.55;
    const show = (t0, z, x, ry) => {
      step(t0, () => {
        stage.cycStart(3);                                 // alpha 1, position and scale set
        stage.cyc.group.position.set(HIS.x + (x || 0), 0, z);
        stage.cyc.group.rotation.y = (ry === undefined) ? Math.PI : ry;
        stage.cycAlpha(0.02);                              // and the track takes it up from here
      });
      tr(t0, t0 + FADE, k => stage.cycAlpha(0.02 + 0.98 * k), rawK);
    };
    const hide = (t0) => {
      tr(t0, t0 + FADE, k => stage.cycAlpha(Math.max(0, 1 - k)), rawK);
      step(t0 + FADE + 0.02, () => stage.cycEnd());
    };
    step(0, () => {
      if (kit) { if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false); if (kit.weaponOut) kit.weaponOut(true); }
      stage.setMover(false);
    });
    show(0, -8);
    fade(0, 0.25, 0, 0);
    /* v14.3: AND THE LENS GOES TO HIS LANE. Every `show()` here places the
       ghost at an ABSOLUTE world x (HIS.x plus an offset) and the yaw is
       driven to an absolute 0, but the camera was left wherever the player
       happened to be standing — and nothing roots him during the moment, so
       he is free to walk two lanes over before the bell. Measured from lane
       eight (9.1, 1.2), which is reachable, the ghost fades in 29.5 degrees
       off frame centre against a portrait phone's ~19-degree half-view: the
       player fires three rounds, whips round and gasps at ground he can see
       is empty the whole time. Scene B already teleports its camera to the
       lane for the same reason; this is the same two lines, under the
       opening fade so the move is never seen. */
    camTo(0, 0.6, { x: P0.x, y: 1.62, z: P0.z }, { x: HIS.x, y: 1.62, z: 0.35 }, smoothK);
    yawTo(0, 12.6, 0.0, 0.0, rawK);
    pitchTo(0, 2.4, -0.04, -0.02, smoothK);
    /* A ROUND: a real shot out of the engine, then he fades out, and fades
       back nearer and turned the other way. `kit.weaponShot()` is the visual
       half of `weaponFire` — the take, the flash, the light and the kick —
       because a scene must not spend a round or raycast a serial. */
    const round = (t0, z, x, ry) => {
      sfx(t0, 'rifleshot', 0.9);            // the report is the scene's, always
      step(t0, () => {
        if (kit && kit.weaponShot) kit.weaponShot();   // the take, the flash, the kick
        stage.setFlare(240);
      });
      hide(t0);
      tr(t0, t0 + 0.14, k => stage.setFlare(240 * (1 - k)), rawK);
      sfx(t0 + 0.5, 'ghostlaugh', 0.6);     // he laughs when he is shot at
      step(t0 + 1.6, () => { stage.setFlare(140); });
      show(t0 + 1.6, z, x, ry);
      tr(t0 + 1.6, t0 + 3.0, k => stage.setFlare(140 * (1 - 0.55 * k)), rawK);
      sfx(t0 + 1.9, 'bikebell', 0.8);       // and the bell comes back with him
    };
    /* nearer each time, and the second one turned a quarter so the change of
       direction reads even standing still */
    round(1.2, -5.6, 1.1, Math.PI);
    round(5.0, -3.4, -0.9, Math.PI - 0.6);
    /* 8.8 THE THIRD PRESS — and the arc is empty. He is behind. */
    sfx(8.8, 'rifleshot', 0.9);
    step(8.8, () => {
      if (kit && kit.weaponShot) kit.weaponShot();
      stage.setFlare(200);
    });
    hide(8.8);
    tr(8.8, 8.98, k => stage.setFlare(200 * (1 - k)), rawK);
    tr(9.0, 14.0, k => stage.setFlare(70 * (1 - k)), rawK);
    sfx(9.9, 'bikebell', 0.95);             // BEHIND him
    /* the 180. `yawTo` takes the short way, so this is written as one turn
       to PI and not as two. */
    yawTo(10.2, 11.4, 0.0, Math.PI, smoothK);
    show(10.9, 2.4, 0.5, 0);                // standing between him and the line, facing him
    sfx(11.5, 'n4gasp');                    // the shocked gasp (1.07 s)
    tr(11.4, 13.2, (k, t) => { api.camera.rotation.z = Math.sin(t * 9) * 0.026 * (1 - k); }, rawK);
    sfx(12.6, 'ghostlaugh', 0.8);
    /* v14.3: "Who fired? LANE SIX" — and here it was always the player who
       fired, three times, which is exactly the report Chad made. The take is
       0.53 s shorter than the lane-five one it replaces, so the cue comes
       0.3 s forward to 13.1 and its tail now lands at 17.85, CLEAR of
       `n4dawn` at 18.0 where the old one ran 0.65 s into it (v5.30: nothing
       of his starts while another voice is live). */
    sfx(13.1, 't4who');                     // "CEASE FIRE! Who fired? Lane six..." (4.72 s -> 17.82)
    step(13.8, () => { if (kit && kit.weaponOut) kit.weaponOut(false); });
    step(14.05, () => { api.armR.visible = false; });      // (v35.0) the rifle is down and out of the picture; no bare hand jumps up in its place, over him
    pitchTo(13.4, 16.6, 0.02, -0.30, smoothK);
    step(16.8, () => { api.camera.rotation.z = 0; });
    fade(17.4, 18.4, 0, 1);
    sfx(18.0, 'n4dawn');                    // the dawn, under the card (scene A's note)
    c.endFade = 1;
  }

  /* D · GET UP AND RUN (13.4 s)
     v13.2, Chad: "the player should sound scared while running, heavy
     breathing, with voiceline. The player runs a few steps away and then
     faints the same way he would faint if his sanity went to 0. The
     cutscene then fades into black."
     So the run is SHORT — six metres, not the whole way back to the ammo
     point — and it ends in the engine's own faint, beat for beat: the whip
     up, the decaying judder, the fall under gravity, the settle onto his
     side with the horizon vertical, and the dark. The two shouts from the
     other detail are gone with the long run they were paced against; what
     is left is his own voice, his breathing, and the ground.
     The faint here is a COPY of `scFaint`'s shape, not a call to it: the
     engine's faint ends a run at sanity zero, and this is a chapter ending
     at a choice. Same picture, different meaning. 18.6 s -> 13.4. */
  function scRun(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, rawK, smoothK, stage, handsRoot, kit } = api;
    const P0 = P(s);
    step(0, () => {
      handsRoot.visible = false;
      if (kit) { if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false); if (kit.weaponOut) kit.weaponOut(false); }
      stage.cycStart(3); stage.setMover(false);
    });
    fade(0, 0.25, 0, 0);
    tr(0, 8.0, k => stage.setFlare(110 * Math.max(0, 1 - k * 1.4)), rawK);
    sfx(0.3, 'bikebell', 0.85);
    /* 0.6 the turn, and SIX METRES of running — long enough to be a run,
       short enough that the faint is the thing the scene is about */
    yawTo(0.6, 2.0, 0.0, Math.PI - 0.2, smoothK);
    camTo(1.2, 6.9, { x: P0.x, y: 1.62, z: P0.z }, { x: P0.x - 1.6, y: 1.62, z: P0.z + 6.0 }, rawK);
    tr(1.2, 6.9, (k, t) => {
      api.yaw.position.y = 1.62 + Math.abs(Math.sin(t * 8.4)) * 0.075;
      api.camera.rotation.z = Math.sin(t * 8.4) * 0.028;
    }, rawK);
    pitchTo(1.2, 5.0, -0.04, -0.16, smoothK);
    /* his own voice, then his breathing — laid out against their MEASURED
       lengths so the two cannot stack (n4runD 2.51 -> 3.51, n4pant 3.16 ->
       6.96, and the faint's own line at 7.5) */
    sfx(1.0, 'n4runD');                    // "No. No, no— I'm not staying out here!"
    sfx(3.8, 'n4pant');                    // the breathing
    /* 6.9 THE FAINT — the engine's own shape (scFaint), in the chapter */
    step(6.9, () => { api.camera.rotation.z = 0; api.yaw.position.y = 1.62; });
    sfx(7.0, 'boom');
    pitchTo(7.0, 7.38, -0.16, 0.62, k => k * k);          // the whip: eyes roll skyward
    tr(7.0, 8.7, (k, t) => {                               // the decaying judder
      const e = t - 7.0, decay = Math.exp(-2.2 * e);
      api.yaw.rotation.y = (Math.PI - 0.2) + Math.sin(e * 31) * 0.05 * decay;
      api.camera.rotation.z = Math.sin(e * 23 + 1.7) * 0.10 * decay;
    }, rawK);
    tr(7.45, 8.35, k => { api.yaw.position.y = 1.62 - (1.62 - 0.42) * k * k; }, rawK);   // the fall
    sfx(8.28, 'kick');
    pitchTo(7.9, 8.5, 0.62, -0.12);
    tr(8.35, 8.75, k => { api.yaw.position.y = 0.42 + Math.sin(Math.PI * k) * 0.06; }, rawK);
    /* onto his side: the horizon goes vertical, cheek on the sand */
    tr(8.6, 10.1, k => { api.camera.rotation.z = 0.02 + 1.30 * k; }, rawK);
    pitchTo(8.6, 10.1, -0.12, -0.05);
    tr(8.7, 10.2, k => { api.yaw.position.y = 0.48 - 0.13 * k; }, rawK);
    tr(10.1, 11.9, (k, t) => { api.camera.rotation.z = 1.32 + Math.sin(t * 1.4) * 0.02; }, rawK);
    fade(11.6, 12.8, 0, 1);
    /* and everything the faint moved is put BACK — a scene that leaves the
       lens on its side and the eye at 0.35 m hands play a man lying down
       (the v8.1 law in its camera form; `restore()` owns the world, not the
       camera the scene drove) */
    step(13.0, () => {
      handsRoot.visible = true;
      api.camera.rotation.z = 0; api.yaw.position.y = 1.62;
    });
    sfx(12.4, 'n4dawn');                   // the dawn, under the card (scene A's note)
    c.endFade = 1;
  }

