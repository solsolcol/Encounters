/* EPISODE 2 · CHAPTER 4 · THE CYCLIST — v12.1
   Night two. An outfield live range: one firing line, eight lanes, targets
   out in the dark at a hundred, two hundred and three hundred metres, and a
   flare going up every serial to light them. The chapter spends its first
   half teaching one reflex — a shape crossing left to right out there is
   answered with the rifle — and then sends something across that is not a
   target, while the tower says on the radio that there is nobody out there
   at all.

   Chad's flow (docs/V12.0-E2C4-PLAN.md §0, his words): the drill first so
   the game trains you to shoot moving shapes; a shape crosses and everyone
   shouts there is someone there but the radio says nobody is; shoot it and
   it vanishes and returns nearer, three times, then the bell rings; hold
   and it crosses slow and close and turns its head; the decision opens with
   it still coming, on a clock; the other platoon crashes off the line
   shouting the film's own line; ending narration over the tonner at dawn.

   THE RANGE IS COMPRESSED, and the reason is the camera: its far plane is
   160 m (v8.9's law), so a target at a true 300 m is simply clipped away.
   The tower's commands say a hundred, two hundred and three hundred because
   that is what a range officer says; the geometry puts them at 62, 98 and
   132 m, which is inside the far plane and reads at the same angular size a
   real one would through a night sight. Nothing in the game measures it.

   Engine seams: NONE that are new. This is the chapter v12.0's rifle mode
   was built for, plus the kit as it stood at v11.6.                      */
(() => {
  const DATA = {
    id: 4,
    episode: 2,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Ghost Cyclist',
    cardLabel: 'Chapter 4',
    cardTitle: 'The Ghost Cyclist',
    brief: 'The live range, after dark. Eight lanes, live rounds, and a tower that runs everything. You are on lane six. Nobody fires until the tower says fire, and nobody — nobody — goes forward of the line.',
    /* v14.4: IT HAS STOPPED, AND THE PROMPT SAYS SO. Both routes into the
       decision place the figure on the LAST pass — `onCrossed` and `onBell`
       both call `cycStart(PASS_Z.length - 1, true)` — and `PASS_SPD[3]` is
       0, on which `cycStart` sets `cycStopped` and `cycFrame` returns at
       once. v13.2 made that deliberate ("the STOPPED one ... has to be
       SHOWN before the bell"), and this sentence, which is the last thing
       the player reads before choosing, was never re-read against it. */
    prompt: 'It has stopped, and it is facing the line. The tower says the target area is empty, and everyone on the line can see it. Your rifle is loaded. What do you do?',
    choices: [
      { k: 'A', text: 'Keep your arc. Report it. Carry on.',
        d: { sanity: 15, awareness: 21, wisdom: 28 }, verdict: 'best',
        say: 'I kept my lane. I said what I saw, in the proper words, and then I carried on.',
        teach: 'Carry on with your duties, keep your mind clear, stay grounded.' },
      { k: 'B', text: 'Put the torch on it and go closer',
        d: { sanity: -9, awareness: 18, wisdom: -6 }, verdict: 'bad',
        say: 'I went out to look. The ground was empty, and the sound came from behind me.',
        teach: 'Not everything needs to be challenged or investigated.' },
      { k: 'C', text: 'Fire at it until it stops coming',
        d: { sanity: -24, awareness: 6, wisdom: -30 }, verdict: 'worst',
        say: 'I put a whole magazine into it. Every round brought it closer.',
        teach: 'Do not engage, do not provoke, and do not feed your own fear.' },
      { k: 'D', text: 'Get up and run',
        d: { sanity: -21, awareness: -15, wisdom: -24 }, verdict: 'bad',
        say: 'I ran. Five other men ran with me. Nobody looked back down the range.',
        teach: 'Your own experience and somebody else\'s account are two different things.' }
    ],
    /* (v30.0, R91: the Pali line under the card his pick; AN 4.14 read at its source, docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'Your own experience and somebody else\'s account are two different things. Not everything needs to be challenged or investigated. Carry on with your duties, keep your mind clear, and stay grounded.<br><i>Indriya-saṃvara — guarding the senses: seeing a thing without seizing on it (AN 4.14).</i>',

    /* units metres, y up. The firing line runs along x at z = 0, lanes 1 to
       8 left to right at 2.6 m spacing; HIS is lane six. Downrange is −z.
       The berm stands at z = −2.4 and is a blocker across the whole width,
       so in play there is no way forward of the line at all — which is what
       the safety brief says and what scene B has to break. */
    /* BESIDE the ammo table, not on it: the table is 2.2 x 0.9 at
       (-7.6, 8.6) and `solid()` pads a blocker by 0.14, so its box runs
       x -8.84..-6.36 — a spawn at -6.5 stands INSIDE it, and a blocked
       spawn fills nothing, so every walkable check fails with it
       (v7.9's lesson). -5.6 is 0.76 m clear of the pad. */
    /* v12.3: facing the FIRING POINT, which is the only thing the first
       objective asks for. rot 0 faces -z and the lane zone lies at
       (3.9, 0.35), i.e. 50 degrees off to the right — and the 72-degree lens
       is VERTICAL, so a portrait phone's horizontal half-view is about 21
       degrees: the glowing circle the player is told to walk into was not on
       his screen at the frame play began. atan2(-dx, -dz) puts it dead
       centre (forward is (-sin y, -cos y)). */
    spawn:     { x: -5.6, y: 1.62, z: 8.2, rot: -0.880 },   // beside the ammo point, facing the firing point
    shrine:    { x: 3.9, z: -1.2 },                    // the engine's anchor for HER; unused (ghost: null)
    ghostHome: { x: 3.9, z: -1.2 },
    bounds:    { minX: -13.0, maxX: 17.0, minZ: -2.0, maxZ: 10.5 },

    ghost: null,

    /* NIGHT on open ground: no moon, a colder and emptier sky than the
       jungle's, almost no fog because the whole chapter is about seeing a
       long way. The flare is what light there is, and it is a tween. */
    daylight: {
      stops: [[0.00, '#070910'], [0.30, '#05070c'], [1.00, '#020306']],
      bg: 0x05070c,
      fog: [0x070a10, 0.012],
      hemi: [0x26304a, 0x0a0e12, 0.30],
      key: [0x5a6a8a, 0.06, 10, 20, -6],
      fill: [0x2a3448, 0.05],
      stars: 0.55, moon: 0,
      sun: 0, clouds: 0,
      vmHemi: [0x262f44, 0x0a0c10, 0.34],
      vmKey: [0x8ea3cc, 0.24]
    },

    /* the flare, as a daylight declaration: the whole arc white for its
       seconds. `kit.daylight(FLARE, secs)` tweens to it and back. */
    /* THE TORCH IS THE SCENES' AND NOBODY ELSE'S (v12.2, said properly at
       v12.3). v12.2 tried to say it by declaring an inventory item the
       chapter never issues, so `torchAvail()` would stay false. That was
       wrong for the one player who matters: the BAG CARRIES ACROSS A
       CHAPTER (restart() puts the run's numbers back, never the inventory)
       and chapter 3 forces the torch into the hand slot to be playable at
       all — so anyone arriving here the way the episode is played arrived
       with it equipped, and the torch button, F and the hand swap were all
       live on a live range, which is exactly what Chad said must not
       happen. `player: false` says it outright; `kit.torchOn()` from a
       scene is still ungated (v11.6: "a film owns its light"), which is
       what scene B needs when he walks out with it. */
    torch: { on: false, player: false, angle: 0.36, intensity: 16, distance: 30, penumbra: 0.6,
             red: true, color: 0xff3a22, model: 'flashlight', click: 'torchclick' },

    /* RIFLE MODE (v12.0), and v12.2: THE RIFLE NEVER LEAVES HIS HANDS.
       Chad: "it should immediately start with the rifle equipped in hand, and
       on screen the rifle is already there. Player should not be allowed to
       unequip the rifle. Player should not be able to use the torch, or
       switch to normal hands. Just for this chapter, the rifle stays on at
       all times."

       That is ONE deleted word — `item`. `weaponAvail()` reads
       "const id = weaponDecl.item; if (!id) return true;", so a weapon with
       no inventory id is ALWAYS available: out from the first frame of play,
       nothing in the bag to unequip, and no path back to bare hands, since
       the weapon's own arms replace the hand and the torch whenever it is
       up. No engine change, and episode 1 declares no weapon at all.

       `kick` was 0.016 rad — 0.9 degrees, with no recovery, so it read as
       nothing per shot and as an 18-degree drift up the range over a
       magazine. The real recoil is the chapter's now (`recoil()` below), so
       the engine's is off. */
    /* v13.0 (Chad: "you can remove the reload system, ammo count system,
       those are unnecessary and overcomplicate the shooting mechanics,
       without having any impact on the game, just give the player unlimited
       ammo with no need for reload"). `rounds`/`mags` stay declared because
       the phase string still carries them and a resume still parses them —
       they simply never move, and neither the count nor the reload button is
       drawn. The engine's default is unlimited: false, so the fixture and
       episode 1 are untouched by construction. */
    weapon: { model: 'rifle', unlimited: true, rounds: 20, mags: 2, fireGap: 0.42, kick: 0,
              /* THE KICK, measured against the lens rather than guessed:
                 0.032 rad is 1.8 degrees, which on the 72-degree lens is
                 21 pixels of a 844-tall phone and on the 30-degree aim is
                 51 — a punch you see, and it springs all the way home in a
                 fifth of a second, so the next shot starts from the same
                 sight picture. 0.010 of sideways scatter stops a magazine
                 climbing in a dead straight line. */
              recoil: 0.032, recoilYaw: 0.010, recover: 0.20,
              /* THE CONE. A board is 1.05 x 1.5 m and the nearest bank is
                 62 m out: 11 x 16 pixels on a phone, 5 x 8 at the far bank.
                 1.7 degrees of assist is what turns "aim at the speck" into
                 "aim at the shape". */
              assist: 0.030,
              /* AND THE AIM: 72 degrees down to 30 is 2.4x, which makes the
                 near boards 39 px tall and the far ones 18 — visible. */
              zoom: 30,
              /* v13.1 — THE MUZZLE FLASH (Chad's Sketchfab cone). `flashPos` is
                 the engine's default, which IS this rifle's barrel tip,
                 measured off the gun body's own skinned vertices at the
                 engine's rest pose, so the number belongs there rather than
                 here. `flashSize` 0.15 m and `flashSecs` 0.07 are the
                 chapter's, bracketed by render on the night range: at 0.18
                 the burst swallowed the front sight, and a flash that hides
                 the thing you aim with is a flash that costs the player a
                 serial. */
              flash: 'muzzle', flashSize: 0.15, flashSecs: 0.07,
              shot: 'rifleshot', reload: 'riflereload', empty: 'rifledry', cock: 'riflecock' },

    assets: ['fboaim', 'fbosling', 'ghostcyclist', 'rifle', 'flashlight', 'kamaz',
             'muzzle', 'ammocrate', 'ammomags',
             'tree1', 'tree2', 'tree3', 'tree4'],

    musicVol: 0,
    /* v13.2, Chad: "Any time the cyclist appears, there should be the cycling
       bell ding sound that keeps playing. Always." `bikebell` is a single
       3.34 s ding, so as a BED it repeats about every three seconds — which
       is what a bell rung by somebody riding sounds like, and it costs no new
       download. It is keyed to his ALPHA rather than to play, deliberately:
       the scenes fade him in and out too, and Chad asked for the ding there
       as well. */
    ambience: { beds: [['rangeamb', 0.36], ['e2dread', 1.0], ['flarehiss', 0], ['moverrail', 0], ['chain', 0], ['bikebell', 0]] },

    words: {
      approach: 'the target area',
      /* v12.2: these said "raise your rifle", which was true when play
         opened on empty hands and is a lie now that it is already up —
         photographed at the spawn, the boot hint read "Left thumb walks ·
         right thumb looks · Tap to raise your rifle" over a rifle that was
         plainly in shot. `act`/`actTouch` are the boot hint; `interact` is
         the badge on the decision object, which only appears in `decide`. */
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer it',
      interactTouch: 'Tap to answer it',
      /* v14.4: the Step back hint. The engine's default names chapter 1's
         glowing pile of notes; there is no pile on a live range. */
      actLine: 'Press E to answer it again',
      actLineTouch: 'Tap to answer it again',
      /* v12.3: an OBSERVATION, not an order. The drain starts in the stag,
         where the objective correctly says to wait on the line and there is
         nothing on the range to act on — a banner telling the player to act
         while the HUD above it tells him to wait is the v8.7 lie in its
         third direction. What is true at every moment this banner is up is
         that something is out there. */
      /* v14.4: AND SAID ONCE. The banner is TWO spans — `hud.ghostAlarm`,
         which `showHaunt` replaces with this word, and `hud.ghostWarning`,
         which nothing ever replaced — so appending the drain sentence here
         rendered "Something is out there. Sanity level dropping." directly
         above "Sanity level is dropping until you take action." Every other
         chapter's `presence` is a bare noun phrase for exactly that reason.
         Worse, the engine's half is the ORDER this chapter's own comment
         above argues against, so only half the intent was ever implemented.
         `presenceWarn` (v14.4, engine) is the second span's override. */
      presence: 'Something is out there.',
      presenceWarn: 'There is nothing you can do about it yet.',
      objLine: 'Move to lane six',
      /* v14.3, Chad: "disable shooting until the player actually reaches
         lane 6. The HUD ui should say something like 'Shooting only allowed
         at lane 6' if player tries to shoot anywhere else." The words are
         the chapter's, through `kit.weaponBlock`, so they are on his sheet
         and the engine never hard-codes a lane. */
      noFire: 'Shooting only allowed at lane six',
      objLoad: 'Load on the order',
      objHold: 'On the line. Do NOT fire until the tower gives the order.',
      objS1: 'Static target, 100 metres. Fire on the order · {n}/3',
      /* v13.0: `objS2` (the pop-up serial) went with the serial — item 19.
         objS3 keeps its key so the mover's words are the words it has always
         had and Chad's sheet edits to it are not silently dropped. */
      objS3: 'Moving target, 200 metres · {n}/2',
      objCease: 'Cease fire. Stand fast.',
      objStag: 'Wait on the line. Weapons loaded.',
      objConfuse: 'Hold it in your sight. Do not fire.',
      /* v14.4: "or decide" offered something the player cannot do. The
         decision object answers only in phase 'decide' — `pileInView`,
         `pointerHitsPile` and `interactPile` all say so — so through the
         whole moment E and a tap do nothing and no badge ever names it.
         The decision opens from `onBell`, which is three rounds or the 15 s
         hold: neither is "deciding". Say only what is true. */
      objMoment: 'It is in the target area. Hold your sight on it.',
      hotTrack: 'Keep it in your sight',
      /* v14.4: the three load-drill item labels and every conduct note that
         prints on the outcome card, moved out of the code and into `words`
         so `textsync` exports them and Chad's sheet can reach them. The
         tool's own rule is that a chapter's words are whatever string keys
         `words` carries; e2c1 has obeyed it since v7.1 and this chapter had
         eight strings on screen that the sheet could not see. */
      itemMag: 'MAGAZINE',
      itemCock: 'COCK',
      itemSafety: 'SAFETY',
      noteEarly: 'Fired before the order.',
      noteAfterCease: 'Fired after the cease-fire.',
      noteFiredAt: 'Fired at it.',
      noteSerialClean: 'Shot the ',
      noteSerialSome: 'Put rounds on the ',
      noteLoad: 'Loaded on the order, in order.',
      noteTrack: 'Held it in your sight. Kept your lane.',
      loadBrief: 'LOAD ON THE ORDER',
      /* v13.0 (Chad: "the instructions in text can also be shorter") — 240
         characters to 122, because the picture above it now says most of it */
      loadBody: 'Magazine on. Cock. Safety catch on. TAP (or SPACE) as each bar reaches the band. Early counts against you.',
      loadGo: 'READY'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'n4'
  };

  /* the MEASURED length of every line the chapter says outside a cutscene
     (ffprobe on the shipped mp3, masters/v12.1/secs.json) — `sayLine`
     states its one-voice-at-a-time window in these, so a re-generated
     take that got longer cannot make two voices talk over each other */
