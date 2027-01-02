/* Episode 4 · Chapter 4 · "The Woman Who Rose From Her Wheelchair"
   ---------------------------------------------------------------------------
   THE FOURTH CHAPTER OF CASE FILE 4, "The Teacher In White": S1·13, case one. Months into his training, Grandmaster
   Pho comes to Singapore, and a Tamil family in an HDB block asks him to see their mother: seven years in a wheelchair,
   every doctor, many practitioners, nothing changed. She once served Mae Kali. The student goes with him, and it is
   the first time the work is done in front of him, at night, in a home, with something in the room only he can see.

   THIS FILE IS GENERATED (masters/v27.0/assemble.py, from masters/v27.0/parts/*.js): edit the parts and assemble
   again, never this file. docs/V27.0-E4C4-PLAN.md is the design (§0 Chad's words, the contract; §4 every beat and
   line); docs/V27.0-E4C4-BUILD.md is where the build stands.

   CHAD'S DIRECTION (17 Nov 2026, the plan's §0): her own HDB flat in Singapore; she speaks English; her family, her,
   Grandmaster Pho and the player in the room; the horror of episodes 1 and 2 brought back; new ways to fight and to act,
   as the live range was in episode 2; and SPIRIT VISION, a button on the HUD like the torch's (the engine's fiftieth
   seam): the world's colours inverted, a slight blur and a vignette, spirits drawn as glowing shapes only through it,
   a wave of light out over every edge when it opens and back to him when it shuts, its own sounds, the heart.

   THE CASE FILE'S LESSON IS THE CHAPTER'S SHAPE: she had seen the doctors first (history before conclusions); a
   sensitivity only lets him see, the work is his teacher's (the holy water and the room are his part); and not
   everything he sees is against him (the husband who watches over her; the goddess's light at her altar).

   FAIRNESS (the standing rule: no practice and no practitioner is ever the villain). Her goddess is the protector,
   never the cause; her trance is shown as her own people know it, with respect; every practitioner the family tried is
   sincere; the hungry ones come for a share of merit, and are released, never destroyed. GOLD is Grandmaster Pho's
   alone; her goddess's presence is a dark blue light, never a figure.

   HE IS NEVER SEEN: every shot is his eyes. THE ENDING STAYS THAT NIGHT, in her flat: she stands, and it stops there. */

(() => {
  'use strict';

  let S = null;

  /* ---------------------------------------------------- the light (painted, never a lamp added on screen: v15.1)
     The build sheet's axes (docs/research/V27.0-HDB.md): the origin the middle of her main door's opening on the
     corridor's face, +z into the flat, +x to the right of someone walking in, y up. Her flat faces the corridor; the
     estate is beyond the corridor's parapet, to -z. */
  const sky = (o) => Object.assign({ stars: 0, moon: 0, sun: 0, clouds: 0 }, o);
  /* HER FLAT AT NIGHT: a fluorescent tube in the middle of the living room's ceiling (cool white, even, from above),
     and the estate's night through the corridor windows. The sky is Singapore's at night: never black, an orange-grey
     glow from the city low down, a few stars */
  /* (R36, 18 Nov: a Singapore night's sky is never black: the city's light on its haze, warm and low, a dull purple-grey
     overhead; the opening now begins on it. Build 20's photographs still read it black above the blocks: a step lighter) */
  const FLAT = sky({
    stops: [[0.00, '#5a463e'], [0.10, '#463837'], [0.30, '#2e2a36'], [0.60, '#1b1a24'], [1.00, '#0e0f17']],
    bg: 0x14131a, fog: [0x14131a, 0.004],
    hemi: [0xe8eef6, 0x9a8f7e, 0.95], key: [0xf2f6ff, 0.9, 1.0, 2.5, 2.6], fill: [0xb8c4d8, 0.22],
    stars: 0.25, moon: 0,
    vmHemi: [0xe8eef6, 0x857a6c, 0.9], vmKey: [0xf2f6ff, 0.62] });
  /* (18 Nov, photographed: the hemisphere's ground was a dark brown, so every face looking down, the ceiling first,
     drew near black under a lit tube; it is the beige floor's bounce now, the way a tiled room under a tube is lit) */
  /* THE BLESSING: the tube dead, the fan stopped, the TV dead; the lamp at her altar and the estate through the grilles
     are all the light there is. The key is the lamp: warm, low, from the altar's wall; the fill the estate's cold */
  const DARK = sky({
    stops: [[0.00, '#3a2f30'], [0.10, '#2a2328'], [0.30, '#191820'], [0.60, '#101119'], [1.00, '#0a0b12']],
    bg: 0x0c0b10, fog: [0x0c0b10, 0.012],
    hemi: [0x5a5a78, 0x1c140c, 0.22], key: [0xffb060, 0.55, -0.2, 1.5, 5.0], fill: [0x6070a0, 0.12],
    stars: 0.25, moon: 0,
    vmHemi: [0x5a5a78, 0x1c140c, 0.36], vmKey: [0xffb878, 0.42] });
  /* THE ESTATE (the opening film): a slab block's corridors in rows of white light, white street lamps, the sky's city
     glow; the key is the corridor's own battens */
  const ESTATE = sky({
    stops: [[0.00, '#4a3a36'], [0.08, '#352a2e'], [0.25, '#1e1b24'], [0.55, '#12131c'], [1.00, '#0a0b12']],
    bg: 0x16141c, fog: [0x1a1720, 0.006],
    hemi: [0x9aa4c0, 0x2a2420, 0.42], key: [0xeef4ff, 0.65, 0, 2.4, -0.9], fill: [0x8090b4, 0.18],
    stars: 0.3, moon: 0,
    vmHemi: [0x9aa4c0, 0x2a2420, 0.5], vmKey: [0xeef4ff, 0.5] });
  const PRESETS = { FLAT, DARK, ESTATE };

  /* every line's length: an ESTIMATE at the speaker's pace until its take is measured at M8 (the registry will carry
     the same numbers); the queue books its window by it and every film's times are built from it, so a re-said line
     moves what follows it. The names are QUOTED on purpose: build.py gives a sound to a chapter's own pack only when
     the chapter names it in quotes (v21.1). Written by masters/v27.0/script/secs.py from masters/v27.0/script/lines.py. */
  /* SECS BEGIN */
  const SECS = {      // 80 of 80 MEASURED from their takes; the rest estimated at the speaker's pace
    /* him */
    'q4o1': 6.65, 'q4o2': 4.65, 'q4h1': 3.61, 'q4h2': 3.53, 'q4h3': 9.77, 'q4s1': 4.01, 'q4s2': 3.05, 'q4s3': 4.09,
    'q4f1': 2.97, 'q4f2': 2.89, 'q4f3': 2.33, 'q4f4': 3.61, 'q4A1': 3.53, 'q4B1': 3.21, 'q4C0': 6.41, 'q4C1': 3.69,
    'q4D1': 4.25, 'q4R1': 2.17, 'q4A': 4.25, 'q4B': 3.29, 'q4C': 3.85, 'q4D': 4.65,
    /* Ravi */
    'rv4o1': 2.6, 'rv4h1': 8.33, 'rv4h2': 6.73, 'rv4f1': 1.93, 'rv4t1': 1.77, 'rv4A1': 2.51, 'rv4A2': 0.61,
    'rv4C1': 2.58, 'rv4D1': 2.98, 'rv4R1': 4.59,
    /* Grandmaster Pho */
    'ph4h0': 7.53, 'ph4h1': 6.81, 'ph4h2': 2.81, 'ph4s0': 8.57, 'ph4s1': 4.57, 'ph4s2': 6.17, 'ph4s3': 8.45,
    'ph4s4': 9.77, 'ph4b0': 4.86, 'ph4k1': 5.85, 'ph4k2': 3.99, 'ph4k3': 6, 'ph4k4': 6.17, 'ph4b1': 4.65,
    'ph4b2': 7.78, 'ph4b3': 4.36, 'ph4b4': 4.41, 'ph4b5': 5.2, 'ph4b6': 4.43, 'ph4b7': 1.47, 'ph4b8': 3.56,
    'ph4b9': 5.05, 'ph4f1': 4.95, 'ph4f2': 2.59, 'ph4f3': 5.37, 'ph4A1': 6.61, 'ph4B0': 1.19, 'ph4B1': 9.13,
    'ph4C1': 5.13, 'ph4D0': 2.24, 'ph4D1': 11.05, 'ph4z0': 10.56, 'ph4z1': 6.63,
    /* Mala */
    'ml4h1': 14.65, 'ml4h2': 9.61, 'ml4h3': 7.61, 'ml4t1': 1.13, 'ml4t2': 1.45, 'ml4A1': 2.27, 'ml4B1': 1.62,
    'ml4B2': 1.01, 'ml4B3': 1.38, 'ml4R1': 3.53, 'ml4z1': 2.56,
    /* Amma */
    'am4h1': 1.81, 'am4A1': 0.72, 'am4C1': 1.25, 'am4z1': 1.18
  };
  /* SECS END */

  /* A FILM'S TIMES are built from SECS (chapter 3's tl): a list of ['line', gap], [secs] (a pause) and ['@mark'] (a named
     moment); the answer maps every line and mark to its start on the film's own clock, and `end` to where the list ends,
     so the cues and the pictures read the same numbers, and a re-measured take moves everything after it (v5.15). */
  function tl(start, list) {
    const T = {}; let t = start;
    for (const it of list) {
      if (typeof it[0] === 'number') { t += it[0]; continue; }
      if (it[0][0] === '@') { T[it[0].slice(1)] = t; continue; }
      T[it[0]] = t; t += (SECS[it[0]] || 2.5) + (it[1] || 0);
    }
    T.end = t;
    return T;
  }

  /* THE OPENING FILM (§4.0): black and his two lines; the estate at night; the lift lobby; the corridor and her gate;
     Ravi at the gate; inside, the room; the turn of her head and the window's reflection; the title (M7) */
  const OPENT = tl(0, [[1.2], ['q4o1', 1.0], ['@estate'], [1.0], ['q4o2', 2.0], ['@lobby'], [6.5], ['@corridor'], [6.0], ['@gate'], [1.2],
                       ['rv4o1', 1.0], ['@inside'], [6.0], ['@turn'], [3.4], ['@window'], [2.2], ['@black'], [1.4]]);

  const DATA = {
    id: 4,
    episode: 4,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Woman Who Rose From Her Wheelchair',
    cardLabel: 'Chapter 4',
    cardTitle: 'The Woman Who Rose From Her Wheelchair',
    brief: 'An HDB flat at night. Grandmaster Pho has been asked to see a mother who has not walked in seven years. You go with him.',
    /* the prompt is the turning point's own picture (the plan's §4.4): the decision sits AT it, as Chad's own did in
       episode 2 chapter 5 */
    prompt: 'Her son is running at her. Grandmaster Pho cannot let go.',
    /* THE DECISION (the plan's §4.4; its ranks the default D3: C best, D good, B bad, A worst). Four different kinds of
       answer: force on another person (A), the student's own fight (B), the people in the room (C), his own part held
       (D). Each card's lesson is Master Z's own words from S1·13 first, then what you did. Checked against every earlier
       decision of episodes 3 and 4 (the plan's §4.6): none repeats one. */
    choices: [
      { k: 'A', text: 'Grab him and hold him back',
        d: { sanity: -6, awareness: -3, wisdom: -18 }, verdict: 'worst', critical: true,
        say: 'I held her son back. His fear was only love.',
        teach: 'Look carefully at a person’s history, their previous practices and their circumstances before reaching any conclusion. You looked at the son running and saw a man in the way. He was her son, and his fear was only love.' },
      { k: 'B', text: 'Throw the holy water at the spirit on her back',
        d: { sanity: -9, awareness: 3, wisdom: -9 }, verdict: 'bad',
        say: 'I threw the water. It was never mine to fight.',
        teach: 'Sensitivity only lets you experience something; cultivation is what teaches you how to examine it. You saw it and threw everything you had at it. Your part was the holy water, and keeping the spirits away from her. The work was your teacher’s.' },
      { k: 'C', text: 'Go to him: tell him she is safe, and stay with him',
        d: { sanity: 6, awareness: 6, wisdom: 18 }, verdict: 'best',
        say: 'I told him only what I saw. He held her hand.',
        teach: 'Experience teaches you not to jump to conclusions. You told her son what you saw and nothing more, and he stayed with her.' },
      { k: 'D', text: 'Keep your place: hold the holy water, trust your teacher',
        d: { sanity: 3, awareness: 0, wisdom: 9 }, verdict: 'good',
        say: 'I held my place. Next time, I see the people too.',
        teach: 'Sensitivity only lets you experience something; cultivation is what teaches you how to examine it. You held your part and your teacher’s work was done. There were two people afraid in that room, and you were the one who could see.' }
    ],
    /* S1·13's own lesson, the case file's words exactly, chosen and in its order (no Pali term is added: v11.10) */
    core: 'If you or someone you love cannot walk properly, see a doctor first and keep seeing them: she had already been through the doctors before she ever came to us, and that order is the right one. Look carefully at a person’s history, their previous practices and their circumstances before reaching any conclusion. Sensitivity only lets you experience something; cultivation is what teaches you how to examine it.',

    /* units metres, y up; the build sheet's axes (above). Play begins just inside her door, turned into the room: her
       chair before her altar on the far wall is what a portrait phone must see first */
    spawn:     { x: 0.15, y: 1.62, z: 1.0, rot: Math.PI },   // facing into the room, her chair and her altar (a turn of 0 looks back at the door)
    shrine:    { x: -0.15, z: 3.9 },             // the engine's anchor (ghost: null): her chair, the chapter's pile
    ghostHome: { x: -0.15, z: 3.9 },
    /* the flat and its corridor: the living room, her room, the passage and the kitchen are walked; the bedrooms and the
       baths are behind their doors (stage.keepIn is the walked part) */
    bounds:    { minX: -3.7, maxX: 6.6, minZ: -1.9, maxZ: 11.1 },

    ghost: null,
    fireLight: null,
    daylight: FLAT,
    /* (the speed-up of v26.11 chapter 3 took: a picture's decoded copy let go once it is on the graphics chip) */
    render: { freePictures: true },
    /* (released at v27.0, 18 Nov: in the run, after chapter 3; it was a preview chapter until then, D9) */

    /* SPIRIT VISION (the fiftieth seam, plan §5): this chapter's colours and sounds. The spirits are handed to the
       engine by the build (ctx.spirit) */
    /* SPIRIT VISION's own sound (masters/v27.0/sound.sh): the wave out (u4vison) and back (u4visoff, the same swell run
       backwards, as the wave is), its bed and its music brought up with it while the world's beds fall back 60 % under
       it, and his heart: up to 112 as he opens, its beat heard (his own thump, harmonised for a phone), back to 76 */
    /* (R61, Chad, 18 Nov evening: "make the tracer effect just ever so slightly slower so that the player can see the
       tracing effect even more? Also make the tracer effect look a little more obvious visually": out in 1.6 s where it
       was 1.3, home in 1.25 where it was 1.0; its front 18 cm wide where it was 12, the edges behind it traced half again
       as bright) */
    /* (R105, Chad, 19 Nov: the tracer "more obvious, slightly wider, blue colour stronger ... slightly slower ... linger on
       slightly longer as it travels outwards", and tracing more of everything): out over 2.2 s where it was 1.6 and home
       over 1.6 where it was 1.25; its band half as wide again (0.18 to 0.27); a deeper blue (0x3a96ff, where the engine's
       is the pale 0x8cf2ff) laid on before its light is added, its light stronger on surfaces and edges (0.32 and 3.2,
       from 0.22 and 2.6); every edge it crosses keeping the blue for 0.7 s behind it; the finer lines traced too */
    vision: { outSecs: 2.2, inSecs: 1.6, band: 0.27, line: 0.24,
              front: 0x3a96ff, glow: 0.32, burn: 3.2, laid: 0.55, linger: 0.7, detail: 1,
              heart: { bpm: 112, rest: 76, sound: 'u4heart', vol: 0.55, secs: 2.2, restSecs: 4.5 },
              sound: { on: 'u4vison', off: 'u4visoff', vol: 0.85, bed: ['u4visbed', 0.56], music: ['u4vismus', 0.32], duck: 0.6 } },
    /* THE HOLY WATER (the fifty-first seam, plan §6): his own hands, the small silver bowl in his left, a flick of the
       right hand's fingers a press; the HUD says the chapter's words */
    /* (R141, Chad, 21 Nov 2026: "completely and cleanly and safely remove the reload water mechanism on both desktop and
       mobile, as some players have given feedback that it makes the game too hard without adding any gameplay depth"):
       THE WATER NEVER RUNS OUT. The weapon is the engine's `unlimited` (v13.0's: no count, no reload button, R and every
       refill a no-op, no flick ever dry), so there is nothing to fill again and nothing that says so: the sign over his
       teacher's bowl and its tap (R127, R133), R (R136), the motes of the refill (R63), the dry flick's words (R57) and the
       dip's sound are gone. The bowl still glows gold through his sight (R62: his blessed water) */
    /* the holy water is IN HIS HANDS only once Grandmaster Pho has given him the bowl (the item, given in the blessing):
       until then the hands are his own and empty (an item-less weapon is always out) */
    /* (Chad, 18 Nov: "make the aoe of the water flicking bigger": the drops thrown wider, as wide as what a flick now
       reaches: c_story.js onShot) */
    weapon: { hands: 'own', pose: 'bowl', item: 'holywater', unlimited: true, fireGap: 0.35, spray: { count: 16, spread: 0.24 },
              words: { fire: 'FLICK' }, shot: 'u4flick',
              /* (Chad, 18 Nov: "Flick icon can be a spraying water icon instead of a word."): the button draws water flung
                 (shell.html .wpnIco-spray), FLICK stays its name for a screen reader; no AIM (the water has no zoom) */
              icon: 'spray',
              /* (Chad, 18 Nov evening, R54: "why are there the hands holding the bowl like that? there is no need to have this
                 pose, remove the hands and bowl."): nothing drawn in his hands while the water is out (main.js `view`) */
              view: false },

    assets: [
      /* the people, the spirits and the things made for this chapter (masters/v27.0/make.sh) */
      /* >>> this chapter's own keys: written by masters/v27.0/keys.py (edit its table, not this list) >>> */
      'p4amma', 'p4ammam', 'p4ammah', 'p4ravi', 'p4ravim', 'p4ravih', 'p4mala', 'p4malam', 'p4malah', 'p44ravihf',
      'p44malahf', 'p44faces', 'p4oppress', 'p4wander', 'p4large', 'p4appa', 'w4wheelchair', 'w4prayershelf',
      'w4vilakku', 'w4waterbowl', 'w4bigbowl', 'w4sofa', 'w4cabinet', 'w4dintable', 'w4dinechair', 'w4framesmall',
      'w4hugger', 'w4folder', 'w4gate', 'w4frameport', 'w4armchair', 'w4tubelight', 'w4tvconsole', 'w4stool',
      'w4standfan', 'w4shoerack', 'w4tulsi', 'w4doorleaf', 'w4fridge', 'w4pilltray', 'w4clock', 'w4phonetable',
      'w4bed', 'w4commode', 'w4poles', 'w4thoranam', 'w4altartray', 'w4coffee', 'w4garland', 'w4angsana',
      'w4foxpalm', 'w4streetlamp', 'w4bougain', 'w4corrpots', 'w4bicycle', 'w4clothesrack', 'w4t_kali',
      'w4t_ganesha', 'w4t_murugan', 'w4t_appa', 'w4t_oldphoto', 'w4t_oldphotofull', 'iconwater',
      /* <<< this chapter's own keys <<< */
      /* Grandmaster Pho, Chad's own model, as chapter 3 cast him (reuseInEpisode) */
      'pho', 'phohf'
    ],
    /* FRESH (chaptertest): what this chapter takes from the chapters of its own episode, declared (Chad, v17.4) */
    reuse: {},
    reuseInEpisode: { pho: "Grandmaster Pho himself, Chad's own model in his look D, as chapter 3 cast him: the same man, come to Singapore" },
    placeholders: {},
    items: ['holywater',                         // the small silver bowl, given in the blessing (kit.give: c_story.js takeWater)
            'amulet'],                           // (shown, never given: his Luang Phor Phiboon amulet in the call, kit.unlock gold, c_story.js; its model warmed by the curtain)

    musicVol: 0,
    /* THE BEDS (M8): every one at 0 here; the chapter's mixer sets each by the room and the beat */
    /* THE BEDS, every one at 0 here: mixBeds (c_tsound.js) sets each by the beat, and a film sets its own */
    ambience: { beds: [['u4flatbed', 0], ['u4estate', 0], ['u4histmus', 0], ['u4dark', 0], ['u4whisper', 0], ['u4corridor', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer',
      interactTouch: 'Tap to answer',
      actLine: 'Press E to answer',
      actLineTouch: 'Tap to answer',
      /* (18 Nov) said under the reticle when the eye is pressed while his teacher holds his sight shut (the engine's visionHeldSay) */
      visionHeld: 'Grandmaster Pho closed your Spirit Vision. Breathe.',
      /* (R131, 20 Nov) said under the reticle as the climax holds his sight open, and when the eye is pressed while it does */
      visionLocked: 'Your Spirit Vision stays open until the fight is over.',
      // PLAY I · history first (§4.1)
      objHistory: 'Learn her history · {n}/5',
      hotRavi: 'Talk to Ravi',
      hotMala: 'Talk to Mala',
      hotFolder: 'Read the letters',
      /* the clinic's letter, read on the screen while he thinks his line (§4.1 source 3): what it says, over what it is */
      letter: '“No structural cause identified. Physiotherapy advised. Review in six months.”',
      letterSub: 'The last of many letters in a thick folder, from many clinics.',
      hotOld: 'Look at the old photograph',
      hotAppa: 'Look at his photograph',
      objAmma: 'Go to her',
      hotAmma: 'Go to her',
      objTell: 'Tell Grandmaster Pho what you learned',
      hotTell: 'Tell him',
      // PLAY II · the sight (§4.2)
      objOpen: 'Open your Spirit Vision',
      objLook: 'Look at each spirit · {n}/3',
      hotLook: 'Look',
      objClose: 'Close your Spirit Vision',
      // PLAY III · the blessing (§4.3)
      objWater: 'Take the holy water',
      hotWater: 'Take the holy water',
      /* (R135, Chad, 20 Nov: "The objective label text should be: Keep the green spirits away from Amma by using the holy
         water.") */
      objHold: 'Keep the green spirits away from Amma by using the holy water.',
      guardTitle: 'PROTECT AMMA',
      /* (Chad, 18 Nov: "I think the 'hold the room' instructions are too long and can be shortened , but it still needs to
         read natural, direct and straightforward."; the button shows water now, not the word FLICK) */
      /* (19 Nov, R96: its sentence on the strain, approved by Chad as written, after the sentence on Spirit Vision) */
      /* (R141, 21 Nov: the water never runs out, so the sentence on reloading is gone from both: "Tap the gold icon above the
         holy water bowl to reload." and "Press R to reload.") */
      guardBrief: 'Grandmaster Pho is blessing Amma. Keep the green spirits away from her. Open your Spirit Vision to see them, and tap the water button to flick holy water at them. Spirit Vision strains you. Close it when the ring turns red, and open it again when it empties. If her bar runs out, the blessing fails.',
      guardBriefKey: 'Grandmaster Pho is blessing Amma. Keep the green spirits away from her. Open your Spirit Vision (V) to see them, and click or press Space to flick holy water at them. Spirit Vision strains you. Close it when the ring turns red, and open it again when it empties. If her bar runs out, the blessing fails.',
      // the fight's stakes and the call (Chad, 18 Nov: plan §0 R16 to R29)
      ammaBar: 'Amma',
      objGold: 'Flick the golden water',
      // the card when her life runs out: what happened, over Master Z's own words (the case file S1·12, word for word)
      lostSay: 'Too many green spirits reached Amma. Her cry broke the blessing, and it could not be finished.',
      lostTeach: 'Learning when to open myself and when to close is the true path of cultivation. Today I can use these sensitivities to help others, which is the point of them.',
      // the chant's captions: the Pali as chanted over its meaning (v21.31), Thanissaro Bhikkhu's A Chanting Guide,
      // word for word (docs/research/V27.0-BLESSING.md §1.3; docs/research/V27.0-VERDICTS.md B13, B14)
      cap1: 'Katā me rakkhā, Katā me parittā. Paṭikkamantu bhūtāni.',
      cap1Sub: 'I have made this protection, I have made this spell. May the beings depart.',
      cap2: 'Dukkhappattā ca niddukkhā, Bhayappattā ca nibbhayā, Sokappattā ca nissokā, Hontu sabbe’pi pāṇino.',
      cap2Sub: 'May all beings: who have fallen into suffering be without suffering, who have fallen into danger be without danger, who have fallen into sorrow be without sorrow.',
      // the card's What you did
      noteHistory: 'You learned her history before you used your Spirit Vision.',
      noteAppa: 'You flicked holy water at her husband, who was watching over her.',
      noteNerve: 'You kept your Spirit Vision open too long. Your teacher closed it for you.',
      noteKept: 'You kept the green spirits away from her family.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'q4'
  };
    /* ================================================================ THE SEAMS' TWINS, FOUND ONCE WHEN A BODY'S FILE IS MADE (25 Dec 2026, H-LOAD's measure of the wait before each chapter; the finale's own piece, masters/v33.0/parts/a_twins.js, which says it whole)
       mendTwins (a seam's copies of one point must move as one) searched every point of every body for its twins at every loading, on every phone. Here is what it found, written by tools/twins.mjs: for each body's file, for each of its skins in the file's own order, a print of the very numbers the search reads,
       the box round it, and after them the points it mended, two by two (this point takes that one's weights). mendTwins takes the print again and believes the row only where it is the same: a file made again without its row is searched as it always was, never wrong, only slower. MADE AGAIN BY THE ASSEMBLING ITSELF
       THE FILES IT WAS MADE FROM, the first twelve of each one's sha1: p44malahf 622d0cc467ca, p44ravihf 6d65f9a0c8b6, p4amma f9aefe296422, p4ammah 4cc939127b45, p4ammam 9a0908b137f6, p4appa 57455f92b4b0, p4large a45beb9aa958, p4mala 95cd962c6406, p4malah 5e01dd290629, p4malam cfb2d5523c68, p4oppress 8f1d5ec1dc26, p4ravi 3026cae5a726, p4ravih 992e9a2a530c, p4ravihf e623e2e2f35a, p4ravim 5548c13b8088, p4wander 85192af0aadf, pho df95bef025b1, phohf d328ea71fc10 */
    const TWINS44 = {
      p44malahf: { 0: [2520857975, [-0.5872371593371379, -1, -0.23584704123050632, 0.5872371593371379, 1, 0.23584704123050632]], 1: [4118563179, [-0.07300027466658529, 0.620075075533311, -0.037110507522812586, 0.1119418927579577, 0.9039887691885128, 0.14539017914365063]], 2: [3458164042, [-0.09750663777581102, 0.6295052949613946, -0.07208471938230535, 0.13525803399761957, 0.9592272713400677, 0.2616657002471999]], 3: [3794790191, [-0.034638508255256814, 0.8201849421674245, 0.08648945585497604, 0.0738547929319132, 0.8535416730246895, 0.11487166966765343]] },
      p44ravihf: { 0: [2390953850, [-0.5086214789269692, -1, -0.2043519394512772, 0.5086214789269692, 1, 0.2043519394512772]], 1: [2100822593, [-0.09057893612475967, 0.6151921140171513, -0.007080294198431349, 0.10242011780144658, 0.9157689138462477, 0.13672292245246742]], 2: [3160834462, [-0.08587908566545606, 0.6474806970427567, -0.03857539597766045, 0.09494308297982729, 0.8911099581896417, 0.22714926602984709]], 3: [1813073713, [-0.05160679952391125, 0.8128910184026612, 0.08520767845698417, 0.055787835322122864, 0.8443861201818904, 0.11285744804223762]] },
      p4amma: { 0: [3813177715, [-0.5032502212591937, -1, -0.22461622974333934, 0.5032502212591937, 1, 0.22461622974333934]] },
      p4ammah: { 0: [2342327297, [-0.5033722952970977, -1, -0.22473830378124332, 0.5033722952970977, 1, 0.22473830378124332]] },
      p4ammam: { 0: [934341796, [-0.5033722952970977, -1, -0.22473830378124332, 0.5033722952970977, 1, 0.22473830378124332]] },
      p4appa: { 0: [2991510001, [-0.4734336375011444, -1, -0.20899075289162877, 0.4734336375011444, 1, 0.20899075289162877]] },
      p4large: { 0: [138515998, [-0.6546220282601398, -1, -0.24976348155156103, 0.6546220282601398, 1, 0.24976348155156103]] },
      p4mala: { 0: [3982936393, [-0.5873592333750419, -1, -0.23560289315469832, 0.5873592333750419, 1, 0.23560289315469832]] },
      p4malah: { 0: [2520857975, [-0.5872371593371379, -1, -0.23584704123050632, 0.5872371593371379, 1, 0.23584704123050632]] },
      p4malam: { 0: [37711697, [-0.5876033814508499, -1, -0.23584704123050632, 0.5876033814508499, 1, 0.23584704123050632]] },
      p4oppress: { 0: [332939769, [-0.4955290383617664, -1, -0.1489303262428663, 0.4955290383617664, 1, 0.1489303262428663]] },
      p4ravi: { 0: [3417998648, [-0.5083773308511612, -1, -0.2042298654133732, 0.5083773308511612, 1, 0.2042298654133732]] },
      p4ravih: { 0: [2390953850, [-0.5086214789269692, -1, -0.2043519394512772, 0.5086214789269692, 1, 0.2043519394512772]] },
      p4ravihf: { 0: [1029661650, [-0.5086214789269692, -1, -0.2043519394512772, 0.5086214789269692, 1, 0.2043519394512772]], 1: [2100822593, [-0.09057893612475967, 0.6151921140171513, -0.007080294198431349, 0.10242011780144658, 0.9157689138462477, 0.13672292245246742]], 2: [3160834462, [-0.08587908566545606, 0.6474806970427567, -0.03857539597766045, 0.09494308297982729, 0.8911099581896417, 0.22714926602984709]], 3: [1813073713, [-0.05160679952391125, 0.8128910184026612, 0.08520767845698417, 0.055787835322122864, 0.8443861201818904, 0.11285744804223762]] },
      p4ravim: { 0: [3546897087, [-0.5087435529648732, -1, -0.2042298654133732, 0.5087435529648732, 1, 0.2042298654133732]] },
      p4wander: { 0: [914751705, [-0.4519486068300424, -1, -0.19617297891170996, 0.4519486068300424, 1, 0.19617297891170996]] },
      pho: { 0: [4219160735, [-0.6475417340617085, -1, -0.21045564134647665, 0.6352122562334056, 0.7400738547929319, 0.24756614886928924]], 1: [683452218, [-0.6472975859859005, -0.13293862727744377, -0.14941862239448225, 0.6475417340617085, 1, 0.2053285317545091]], 2: [4063413996, [-0.27762688070314645, -0.793084505752739, -0.2479323709830012, 0.36490981780449844, 0.19531846064638203, 0.2479323709830012]] },
      phohf: { 0: [1774952062, [-0.1064485610522782, 0.6371654408398694, -0.029541917172765282, 0.09155552842799158, 0.9302957243568224, 0.15051728873561815]], 1: [4268499660, [-0.12649922177800832, 0.6584978789635917, -0.05587939085055086, 0.11331522568437756, 0.9860530411694692, 0.27155369731742296]], 2: [769569748, [-0.05859553819391461, 0.8494521927549059, 0.10025330362865079, 0.046449171422467725, 0.8774376659443953, 0.12491225928525651]] }
    };

  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, unifySkeletons,
            makeHellNote, HEAD_RE } = ctx;

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    let parsePend = 0;                                   // (R51: models being unpacked now: stage.ready waits for none)
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };
    const noteTex = tex(makeHellNote());                  // the contract wants one (the engine's note prop reads it at boot)
    const mats = [];
    const M = (o) => { const m = new THREE.MeshStandardMaterial(o); mats.push(m); return m; };
    const B = (o) => { const m = new THREE.MeshBasicMaterial(o); mats.push(m); return m; };   // unlit: a glow, a painted layer
    /* ONE PASS FOR A FLAT CARD (v26.11, the speed-ups' first: no memory made and thrown away each frame). three draws a
       see-through two-sided material in two passes, its back faces and then its front faces, and looks its program up
       again before each (renderObject sets material.needsUpdate both times: two look-ups a card a frame, each a
       hundred-field object built and thrown away, and a draw that paints nothing). A card that is ONE FLAT FACE is wholly
       front or wholly back to any eye, so of the two passes one draws nothing and the other draws every triangle in the
       geometry's own order; one pass (forceSinglePass) draws the same triangles in the same order, and an unlit material
       that reads no normal (MeshBasicMaterial with no envMap) shades them the same. Only such cards are given it, where
       they are made (the sun's rays, the taper's flame, the place to kneel), and each is checked when the world is built
       (onePassCheck): a material given it whose every user is not one flat plain card is drawn as three draws it, and the
       console says so. `?opt=onePass:0` draws all of them as three does: the proof compares the two pixel for pixel. */
    const ONEPASS = !ctx.opt || ctx.opt('onePass');
    /* NO LIST MADE AND THROWN AWAY EACH FRAME (v26.11): where a frame made a new list or a new turn to hold numbers it had
       (a hand's resting finger turns, two lists joined to walk them), it keeps one and fills it again: the same numbers
       copied into it in the same order, so every turn laid after it is the same to the bit. `?opt=noGarbage:0` makes
       them anew as before (the proof compares every bone of every body, the two ways) */
    let NOGARB = !ctx.opt || ctx.opt('noGarbage');                   // (a probe turns it over in one page: stage.garb)
    /* A BONE'S ANGLES WORKED OUT WHEN THEY ARE READ (v26.11, the speed-ups' second: the bones' arithmetic without the
       machinery's overhead). three keeps every object's turn twice, as a quaternion and as three angles, and each time the
       quaternion changes it works the angles out again at once (Object3D's onQuaternionChange: a rotation matrix and an
       arcsine and two arctangents). A body's bones turn thousands of times a frame (every take writes each one, every pose
       laid after it turns it again) and nothing ever reads their angles: the matrices are made from the quaternion. So a
       bone's quaternion only marks its angles stale, and they are worked out, by three's own setFromQuaternion on the same
       quaternion, the moment anything reads or writes any of them: every read gives the very numbers the old way held, and
       a write to one angle finds the others as the old way had them. Proved by every angle read both ways after the same
       turns (stage.lazyProof) and every bone compared. `?opt=lazyRot:0` leaves three's way */
    const LAZYROT = !ctx.opt || ctx.opt('lazyRot');
    const FASTTWINS = !ctx.opt || ctx.opt('fastTwins');               // (the seams' twins found by whole-number cells: twinsFast)
    const FASTSKIN = !ctx.opt || ctx.opt('fastSkin');                 // (a posed vertex with each bone's matrix made once a pose: skinVertex)
    const SHEETONCE = !ctx.opt || ctx.opt('sheetOnce');               // (a body's sheet set up once, never uploaded again for nothing: c_cast.js sheetOf)
    const KEEPSHARED = !ctx.opt || ctx.opt('keepShared');             // (a film's full body gives back only what no other body draws: c_cast.js fullOff)
    function lazyRot(o) { if (LAZYROT) lazyInstall(o); }
    const LAZY = new WeakSet();
    function lazyInstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || LAZY.has(e)) return;
      let dirty = false, x = e._x, y = e._y, z = e._z, order = e._order;
      const sync = () => { dirty = false; e.setFromQuaternion(q, undefined, false); };
      Object.defineProperty(e, '_x', { get() { if (dirty) sync(); return x; }, set(v) { if (dirty) sync(); x = v; }, configurable: true });
      Object.defineProperty(e, '_y', { get() { if (dirty) sync(); return y; }, set(v) { if (dirty) sync(); y = v; }, configurable: true });
      Object.defineProperty(e, '_z', { get() { if (dirty) sync(); return z; }, set(v) { if (dirty) sync(); z = v; }, configurable: true });
      Object.defineProperty(e, '_order', { get() { if (dirty) sync(); return order; }, set(v) { if (dirty) sync(); order = v; }, configurable: true });
      LAZY.add(e);
      q._onChange(() => { dirty = true; });
    }
    /* (a probe's: the angles back to three's own way on this object, the numbers as they stand) */
    function lazyUninstall(o) {
      const q = o.quaternion, e = o.rotation;
      if (!q || !e || !LAZY.has(e)) return;
      const x = e._x, y = e._y, z = e._z, order = e._order;
      delete e._x; delete e._y; delete e._z; delete e._order;
      e._x = x; e._y = y; e._z = z; e._order = order;
      LAZY.delete(e);
      q._onChange(() => { e.setFromQuaternion(q, undefined, false); });
    }
    /* (the proof, for a probe: pairs of objects, one turned the old way and one the new, put through the same long string
       of turns and reads, every read and every quaternion compared bit for bit; then every bone of every body read
       against its angles worked out afresh from its quaternion. Answers the count of numbers compared and of those
       that differed) */
    function lazyProof(seed = 1, steps = 4000) {
      let r = seed >>> 0; const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
      const same = (a, b) => Object.is(a, b);
      let n = 0, bad = 0; const chk = (a, b) => { n++; if (!same(a, b)) bad++; };
      const A = [], Bq = [];
      for (let i = 0; i < 6; i++) { const a = new THREE.Object3D(), b = new THREE.Object3D(); lazyInstall(b); A.push(a); Bq.push(b); }
      const tq = new THREE.Quaternion(), te = new THREE.Euler(), ax = new THREE.Vector3(), arr = [0, 0, 0, 0], orders = ['XYZ', 'YXZ', 'ZXY', 'ZYX', 'YZX', 'XZY'];
      for (let k = 0; k < steps; k++) {
        const i = Math.floor(rnd() * A.length), a = A[i], b = Bq[i], op = Math.floor(rnd() * 12);
        const v = [rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1], ang = (rnd() * 2 - 1) * 3.2;
        tq.set(v[0], v[1], v[2], v[3]).normalize();
        for (const o of [a, b]) {
          if (op === 0) o.quaternion.copy(tq);
          else if (op === 1) o.quaternion.slerp(tq, 0.37);
          else if (op === 2) o.quaternion.premultiply(tq);
          else if (op === 3) { arr[0] = tq.x; arr[1] = tq.y; arr[2] = tq.z; arr[3] = tq.w; o.quaternion.fromArray(arr); }
          else if (op === 4) o.rotation.x = ang;
          else if (op === 5) o.rotation.y = ang;
          else if (op === 6) o.rotation.set(ang, -ang * 0.5, ang * 0.25, orders[k % 6]);
          else if (op === 7) o.rotation.reorder(orders[(k + 3) % 6]);
          else if (op === 8) o.quaternion.setFromAxisAngle(ax.set(v[0], v[1], v[2]).normalize(), ang);
          else if (op === 9) o.rotateY(ang);
          else if (op === 10) o.quaternion.invert();
          else o.lookAt(v[0] * 5, v[1] * 5, v[2] * 5);
        }
        if (rnd() < 0.5) { chk(a.rotation.x, b.rotation.x); chk(a.rotation.y, b.rotation.y); chk(a.rotation.z, b.rotation.z); chk(a.rotation.order, b.rotation.order); }
        chk(a.quaternion.x, b.quaternion.x); chk(a.quaternion.y, b.quaternion.y); chk(a.quaternion.z, b.quaternion.z); chk(a.quaternion.w, b.quaternion.w);
      }
      for (let i = 0; i < A.length; i++) { const a = A[i], b = Bq[i]; const ea = a.rotation.toArray(), eb = b.rotation.toArray(); for (let j = 0; j < 4; j++) chk(ea[j], eb[j]);
        a.updateMatrix(); b.updateMatrix(); for (let j = 0; j < 16; j++) chk(a.matrix.elements[j], b.matrix.elements[j]); }
      let bones = 0, boneBad = 0;
      world.traverse(o => { if (!o.isBone || !LAZY.has(o.rotation)) return; bones++; te.setFromQuaternion(o.quaternion, o.rotation.order, false);
        if (!same(te.x, o.rotation.x) || !same(te.y, o.rotation.y) || !same(te.z, o.rotation.z)) boneBad++; });
      return { compared: n, differed: bad, lazyBones: bones, bonesDiffering: boneBad };
    }
    function flatCard(g) {
      const p = g && g.attributes && g.attributes.position; if (!p || (g.morphAttributes && g.morphAttributes.position)) return false;
      const ix = g.index ? g.index.array : null, n = ix ? ix.length : p.count;
      let have = false, nx = 0, ny = 0, nz = 0, ax = 0, ay = 0, az = 0, off = 0, size = 0;
      for (let t = 0; t + 2 < n; t += 3) {
        const a = ix ? ix[t] : t, b = ix ? ix[t + 1] : t + 1, c = ix ? ix[t + 2] : t + 2;
        const Ax = p.getX(a), Ay = p.getY(a), Az = p.getZ(a), ux = p.getX(b) - Ax, uy = p.getY(b) - Ay, uz = p.getZ(b) - Az, wx = p.getX(c) - Ax, wy = p.getY(c) - Ay, wz = p.getZ(c) - Az;
        const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx, L = Math.hypot(cx, cy, cz);
        if (!(L > 1e-12)) continue;
        if (!have) { nx = cx / L; ny = cy / L; nz = cz / L; ax = Ax; ay = Ay; az = Az; have = true; }
        if ((cx * nx + cy * ny + cz * nz) / L < 0.999999) return false;                    // (a triangle facing another way)
        for (let k = 0; k < 3; k++) { const X = Ax + (k === 1 ? ux : k === 2 ? wx : 0), Y = Ay + (k === 1 ? uy : k === 2 ? wy : 0), Z = Az + (k === 1 ? uz : k === 2 ? wz : 0);
          off = Math.max(off, Math.abs((X - ax) * nx + (Y - ay) * ny + (Z - az) * nz)); size = Math.max(size, Math.hypot(X - ax, Y - ay, Z - az)); }
      }
      return have && off <= 1e-6 * Math.max(size, 1e-6);
    }
    function onePassCheck() {
      const users = new Map();
      world.traverse(o => { if (!o.material) return; for (const m of [].concat(o.material)) if (m && m.forceSinglePass) { if (!users.has(m)) users.set(m, []); users.get(m).push(o); } });
      for (const [m, os] of users) {
        const bad = !m.isMeshBasicMaterial || !!m.envMap ? m.type : (os.find(o => !o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || !flatCard(o.geometry)) || null);
        if (!bad) continue;
        m.forceSinglePass = false;
        console.warn('onePass: a material given one pass is drawn in two (' + (typeof bad === 'string' ? bad : (bad.name || bad.type) + ' is not one flat plain card') + ')');
      }
      return users.size;
    }
    const wallNow = () => performance.now() / 1000;
    const have = (key) => DATA.assets.includes(key);      // a thing is asked for only once its file is in the build
    const waiting = new Set();                            // the keys the world names that have not landed yet (stage.info)
    const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), smo = (k) => k * k * (3 - 2 * k), sgk = (t, a, b) => c01((t - a) / (b - a));
    const lp = (a, b, k) => a + (b - a) * k, lp3 = (a, b, k) => [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)];
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    const isNarrow = () => camera.aspect < 1;
    const TOUCHY = !!((window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window);   // (the engine's HAS_TOUCH: which words a brief gives)


    /* ------------------------------------------------------------- HER FLAT'S PLAN (docs/research/V27.0-HDB.md)
       The build sheet's Plan A: HDB's 4-room Model A corridor unit of 1993 to 96 (107 m2). The origin is the middle of
       her main door's opening on the corridor's face; +z into the flat, +x to the right of someone walking in, y up; her
       floor at 0, the corridor's at -0.10. Every place in this chapter is one of these numbers. */
    const FL = { x0: -3.65, x1: 6.55, z0: 0, z1: 10.10, ceil: 2.55, face: 0.18, wall: 0.12, corr: -0.10 };
    const ROOMS = {
      living:  { x0: -0.80, x1: 2.85, z0: 0, z1: 5.15 },     // her altar on its far wall, her chair before it
      hers:    { x0: 2.85, x1: 6.55, z0: 0, z1: 3.55 },      // her bed, behind a folding partition folded open
      passage: { x0: 2.85, x1: 6.55, z0: 3.55, z1: 5.10 },
      dining:  { x0: 3.05, x1: 6.55, z0: 5.10, z1: 10.10 },  // the table, the cabinet, the kitchen at its back
      master:  { x0: -0.80, x1: 3.05, z0: 5.15, z1: 10.10 }, // shut
      bed3:    { x0: -3.65, x1: -0.80, z0: 0, z1: 4.25 },    // shut (its door eases open a hand's width: a scare)
      nook:    { x0: -1.75, x1: -0.80, z0: 4.25, z1: 5.40 },
      store:   { x0: -3.65, x1: -1.75, z0: 4.25, z1: 5.40 },
      bed2:    { x0: -3.65, x1: -0.80, z0: 5.40, z1: 10.10 },
      bath2:   { x0: 3.05, x1: 4.60, z0: 8.45, z1: 11.00 }
    };
    /* (R52) bedroom 3's bed: along its back wall, its head against the party wall (the bed model is 2.01 m by 0.95 m, its
       length along its own z, so turned a quarter it runs along x): behind the door's gap, a step in */
    const BED3_BED = { x: -2.62, z: 3.70 };
    /* the openings: doors (x or z along their wall, their width) and windows (with their sill and head) */
    const DOOR_MAIN = { x0: -0.50, x1: 0.50, h: 2.10 };
    const DOOR_BED3 = { z0: 2.70, z1: 3.60, h: 2.10 };       // in the living room's left wall (x -0.80)
    const DOOR_MASTER = { x0: 1.55, x1: 2.35, h: 2.10 };     // in its back wall (z 5.15)
    const DOOR_STORE = { z0: 4.45, z1: 5.25, h: 2.10 };      // in the nook's left side (x -1.75)
    const DOOR_BED2 = { x0: -1.75, x1: -0.95, h: 2.10 };     // in the nook's back (z 5.40)
    const DOOR_BATH2 = { x0: 3.35, x1: 4.10, h: 2.10 };      // in bath 2's front (z 8.45), from the kitchen
    const WIN_LIVING = { x0: 0.62, x1: 2.80, sill: 0.90, head: 2.10 };
    const WIN_HERS = { x0: 2.95, x1: 6.40, sill: 0.90, head: 2.10 };
    const WIN_BED3 = { x0: -3.45, x1: -1.00, sill: 0.90, head: 2.10 };
    const WIN_KITCHEN = { x0: 4.65, x1: 6.45, sill: 1.00, head: 2.10 };
    /* THE CORRIDOR (HDB's access balcony): 1.75 m wide, its floor 0.10 below hers, a parapet 1.0 m high at its edge, its
       ceiling the floor above's slab; her neighbours' doors every 10.2 m; the lift lobby along it to the west */
    const CORR = { z0: -1.75, z1: 0, x0: -26, x1: 26, para: -1.90, paraTop: 0.90, soffit: 2.65 };
    const LOBBY = { x0: -21.5, x1: -16.5 };
    /* her neighbours' doors along the corridor (every 10.2 m; the one where the lift lobby opens has none) */
    const NEIGHBOURS = [-20.4, -10.2, 10.2, 20.4].filter(nx => !(nx > LOBBY.x0 - 0.6 && nx < LOBBY.x1 + 0.6));
    /* THE ESTATE: her block on the 8th storey (her floor 20.4 m above the ground); the next block across, 40 m out */
    const GROUND_Y = -20.4;
    const ACROSS = { z: -42, x0: -60, x1: 45, d: 12, storeys: 13, storey: 2.85 };
    /* where people and things stand (c_people.js, c_props.js read these): her chair before her altar, a metre and a bit
       out; Grandmaster Pho's stool at her right; his bowl on the floor at the chair's foot */
    const ALTAR = { x: -0.15, z: 5.15, shelf: 1.50 };
    const CHAIR = { x: -0.15, z: 3.85, ry: 0 };             // she faces her altar (+z): a body and a thing at a turn of 0 face +z
    /* (18 Nov evening, R42's measures, tools/probes/clipscan.mjs on the history: seated, his robe and left shin crossed her
       wheelchair's side 6 cm (x 0.11 to 0.17 against its edge at 0.175) and his foot stood on his bowl's rim: his stool
       10 cm further from her, the bowl 15 cm nearer the door) */
    const STOOL = { x: 0.72, z: 3.55 };
    const BOWL = { x: 0.35, z: 3.05 };
    /* her kuthu vilakku on the floor beside her shrine's right end, below Appa's photograph: where Mala kneels to light it
       (18 Nov, measured: her kneeling take's right hand rides 0.085 m to her right and 0.30 before her, 0.57 m up, so it
       stands over the lamp's wick at 0.43; set before the shrine's middle, her knees were in her mother's footrest) */
    const VILAKKU = { x: 0.32, z: 4.80 };

    const world = new THREE.Group();
    scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };

    /* ------------------------------------------------- one parse per asset (chapter 3's own, copied) */
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            if (unifySkeletons) unifySkeletons(gltf.scene);
            mendTwins(key, gltf.scene);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      const pr = parsedGlb.get(key); parsePend++;
      pr.then(() => setTimeout(() => { parsePend--; }, 0), () => { parsePend--; });
      return pr;
    }
    /* (v24.17) Chad's Nang Kwak is bronze, about 0.8 metal by its own metal-roughness sheet, and a metal shows only what
       it reflects: under the scene's environment at 0.05 she drew as a black silhouette on the tray and the altar
       (photographed), where the bag's own view shows her warm bronze. The pickup's lift (v24.16), held to her metal: the
       material is shared by her two copies, so both read as the same piece */
    /* (v24.29) THE LIFT IS DRAWN NOW (tools/patchthree.mjs: three ignored a material's envMapIntensity under the scene's
       environment, so the 10 written here never reached a pixel and she stayed the black silhouette above). Drawn as
       written, 10 x 0.05 = 0.5 of the room washed the shop's bronze and gold to pale silver; photographed on a phone at
       0.05 / 0.08 / 0.12 / 0.18 / 0.25 the images read bronze-gold at 0.12-0.18 and pale from 0.25 — episode 3's own
       bracket for its Buddha images (BUDDHA_ENV 0.15) — so a piece takes 3 (0.15). A vehicle's paint and chrome take k 2
       (0.1: silver reads silver and red red, where 0.18 up washed the sedan white) */
    function bronzeLift(o, k = 3) { for (const mt of [].concat(o.material)) if (mt && mt.metalnessMap && 'envMapIntensity' in mt) mt.envMapIntensity = k; }
    /* (v24.22) MANY OF ONE MODEL: a real model stood at many places as InstancedMeshes — one per mesh of the file, the
       file's own node transform folded into every instance — so a shop full of stock costs a draw a kind a place, never a
       draw a piece. `list`: [{ x, y, z, ry, rx, rz, s }] in `parent`'s frame, turned ry about y, then rx about its own x
       (a lean back, a lying down), then rz about its own z. Its gold, bronze and copper are metal and show only what they
       reflect: the pickup's lift (bronzeLift). The instances are `owned`, so dispose frees their buffers */
    const _mq = new THREE.Quaternion(), _me = new THREE.Euler(0, 0, 0, 'YXZ'), _mp = new THREE.Vector3(), _ms = new THREE.Vector3(), _mm = new THREE.Matrix4();
    /* (v24.22) NEAR AND FAR. A stock file carries its piece twice: `<key>_near` as it was made, `<key>_far` a light level
       of the same surface (a cased piece's front baked onto its own geometry, tools/planarfar.mjs; a statue cut by
       tools/lodpair.mjs). Each place stands both and draws the near level only while its nearest piece would fill more
       than STOCK_NEAR of the frame's height (`stockLod`, every frame World S is shown): measured on the first build, the
       phone's widest look into the shop drew 406k triangles, three quarters of them pieces a few pixels tall at their
       full 2–12k. A file with no levels stands as it is, always */
    const stockLods = [], STOCK_NEAR = 0.04;
    /* (v24.36) `done`, if given, is handed every InstancedMesh made, once they stand (the samnak's cabinets shake theirs
       with the room and put their stand-ins away); without it, as before */
    function manyOf(key, list, parent, size = 0.06, done = null) {
      if (!list.length) return;
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        src.updateMatrixWorld(true);
        const lv = { near: [], far: [] }, made = [];
        src.traverse(o => {
          if (!o.isMesh) return;
          const mat = o.material.clone(); mats.push(mat); bronzeLift({ material: mat });
          const im = new THREE.InstancedMesh(o.geometry, mat, list.length);
          list.forEach((it, i) => {
            _me.set(it.rx || 0, it.ry || 0, it.rz || 0, 'YXZ'); _mq.setFromEuler(_me);
            _mm.compose(_mp.set(it.x, it.y, it.z), _mq, _ms.setScalar(it.s || 1)).multiply(o.matrixWorld);
            im.setMatrixAt(i, _mm);
          });
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
          im.castShadow = false; im.receiveShadow = true; im.name = 'stock:' + key;
          parent.add(im); owned.push(im); made.push(im);
          if (/_far$/.test(o.name)) lv.far.push(im); else if (/_near$/.test(o.name)) lv.near.push(im);
        });
        if (lv.near.length && lv.far.length) {
          /* the place's sphere in the world: the middle of its pieces and the farthest of them from it; and the size of
             its pieces on the shelf (the file's own height times their largest scale) */
          const c = new THREE.Vector3(); for (const it of list) c.add(_mp.set(it.x, it.y, it.z)); c.divideScalar(list.length);
          let r = 0; for (const it of list) r = Math.max(r, c.distanceTo(_mp.set(it.x, it.y, it.z)));
          parent.updateMatrixWorld(true); parent.localToWorld(c);
          const sMax = list.reduce((a, it) => Math.max(a, it.s || 1), 0);
          for (const im of lv.near) im.visible = false;                  // the far level until the first frame asks
          stockLods.push({ near: lv.near, far: lv.far, c, r: r + 0.05, size: size * sMax, on: false });
        }
        if (done) done(made);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    const _sl = new THREE.Vector3();
    function stockLod() {
      if (!stockLods.length) return;
      camera.getWorldPosition(_sl);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of stockLods) {
        const d = Math.max(0.05, _sl.distanceTo(L.c) - L.r), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue;
        L.on = on;
        for (const im of L.near) im.visible = on;
        for (const im of L.far) im.visible = !on;
      }
    }
    /* A SEAM'S TWINS MOVE AS ONE (v24.5, found by the photographs of Pong's head: a hair-thin dark line ran across the
       room's floor from behind his arm to the far wall). One vertex of his trousers, at his right hip, is weighted wholly
       to his LEFT KNEE while its two twins at the same place (a seam's copies) follow his hips — sat cross-legged, his
       knee carries it a metre off and three triangles of a 2 cm cap stretch into a needle across the floor. Twins at one
       place must deform as one: a vertex whose twins agree on a bone it carries no weight on at all takes their weights.
       Once a file, on the parse every clone shares; how many each file needed is kept (`stage.mends`) */
    const twinMends = {}, twinFound = {}; let twinLog = null;      // (twinFound: what the search had to find in this session, for tools/twins.mjs: nothing, while the table holds every file)
    const twinPrint = (m, ...L) => { let h = 2166136261; const on = (x) => { h = Math.imul(h ^ x, 16777619); }; for (const a of L) { const A = a.array, b = new Uint8Array(A.buffer, A.byteOffset, A.byteLength), N = b.length & ~3; if (A.byteOffset & 3) for (let i = 0; i < N; i += 4) on(b[i] | b[i + 1] << 8 | b[i + 2] << 16 | b[i + 3] << 24); else { const w = new Uint32Array(A.buffer, A.byteOffset, N >> 2); for (let i = 0; i < w.length; i++) h = Math.imul(h ^ w[i], 16777619); } for (let i = N; i < b.length; i++) on(b[i]); on(a.count); } const B = m.skeleton ? m.skeleton.bones : []; for (const o of B) on(B.indexOf(o && o.parent)); return h >>> 0; };
    function mendTwins(key, root) {
      let n = 0, mk = -1;
      root.traverse(m => {
        if (!m.isSkinnedMesh) return; mk++;
        const g = m.geometry, pa = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
        if (!pa || !si || !sw) return;
        let mine = 0;
        const print = FASTTWINS ? twinPrint(m, pa, si, sw, ...(g.morphAttributes.position || [])) : 0, row = FASTTWINS && TWINS44[key] && TWINS44[key][mk];
        if (row && row[0] === print) { const b = row[1]; if (g.boundingBox === null) g.boundingBox = new THREE.Box3(); g.boundingBox.min.set(b[0], b[1], b[2]); g.boundingBox.max.set(b[3], b[4], b[5]);
          for (let a = 2; a < row.length; a += 2) for (let q = 0; q < 4; q++) { si.setComponent(row[a], q, si.getComponent(row[a + 1], q)); sw.setComponent(row[a], q, sw.getComponent(row[a + 1], q)); } const k = (row.length - 2) / 2; n += k; if (k) { si.needsUpdate = true; sw.needsUpdate = true; } return; }
        g.computeBoundingBox(); const bb = g.boundingBox;
        const tol = 1.5e-3 * Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z);   // ~2.5 mm on a body
        const bones = m.skeleton ? m.skeleton.bones : [], near = (a, b2) => { const A = bones[a], B = bones[b2];
          return !A || !B || A === B || A.parent === B || B.parent === A; };   // a joint's own boundary is never mended
        if (!(tol > 0)) return;
        twinLog = [print, [bb.min.x, bb.min.y, bb.min.z, bb.max.x, bb.max.y, bb.max.z]]; const fast = FASTTWINS ? twinsFast(pa, si, sw, tol, near) : -1; if (fast >= 0) (twinFound[key] = twinFound[key] || {})[mk] = twinLog;
        if (fast >= 0) { n += fast; mine += fast; }
        else {
          const cell = (v) => Math.floor(v / tol), cells = new Map(), K = (a, b2, c) => a + ',' + b2 + ',' + c;
          for (let i = 0; i < pa.count; i++) {
            const k = K(cell(pa.getX(i)), cell(pa.getY(i)), cell(pa.getZ(i)));
            let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i);
          }
          const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
          const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
          for (let i = 0; i < pa.count; i++) {
            const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i), cx = cell(x), cy = cell(y), cz = cell(z), tw = [];
            for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) {
              const l = cells.get(K(cx + a, cy + b2, cz + c)); if (!l) continue;
              for (const j of l) if (j !== i && Math.hypot(pa.getX(j) - x, pa.getY(j) - y, pa.getZ(j) - z) <= tol) tw.push(j);
            }
            if (tw.length < 2) continue;
            const d0 = dom(tw[0]);
            if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
            for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
            n++; mine++;
          }
        }
        if (mine) { si.needsUpdate = true; sw.needsUpdate = true; }
      });
      if (n) twinMends[key] = n;
    }

    /* (v26.11, FASTTWINS: the speed-ups' third, the load's own work. The search above built a text key for every vertex and
       twenty-seven more for its neighbours' cells, on every vertex of every body file: 31 of the 96 seconds this box took
       to reach play. Here the same cells, of the same Math.floor(v / tol), are keyed by one exact whole number (the three
       cell numbers in mixed radix over the file's own range of cells, -0 the same as 0 as the text was), each cell's list
       in the vertices' own order, the neighbours visited in the same order, each position read once (the same doubles
       getX gives), the same distance test: so every vertex finds the same twins in the same order and is mended with the
       same weights. A file with a coordinate that is not a finite number takes the search above. `?opt=fastTwins:0`
       takes it always; the proof hashes every mended skin both ways (stage.twinHash)) */
    function twinsFast(pa, si, sw, tol, near) {
      const N = pa.count, X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N), C = new Float64Array(3 * N);
      let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
      for (let i = 0; i < N; i++) {
        const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return -1;
        X[i] = x; Y[i] = y; Z[i] = z;
        const cx = Math.floor(x / tol), cy = Math.floor(y / tol), cz = Math.floor(z / tol);
        C[3 * i] = cx; C[3 * i + 1] = cy; C[3 * i + 2] = cz;
        if (cx < x0) x0 = cx; if (cx > x1) x1 = cx; if (cy < y0) y0 = cy; if (cy > y1) y1 = cy; if (cz < z0) z0 = cz; if (cz > z1) z1 = cz;
      }
      if (!(N > 0)) return 0;
      const sy = y1 - y0 + 3, sz = z1 - z0 + 3;
      if (!((x1 - x0 + 3) * sy * sz < 4503599627370496)) return -1;          // (2^52: every key an exact whole number)
      const key = (a, b2, c) => ((a - x0 + 1) * sy + (b2 - y0 + 1)) * sz + (c - z0 + 1);
      const cells = new Map();
      for (let i = 0; i < N; i++) { const k = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(i); }
      const dom = (i) => { let k = 0; for (let q = 1; q < 4; q++) if (sw.getComponent(i, q) > sw.getComponent(i, k)) k = q; return si.getComponent(i, k); };
      const weightOn = (i, bone) => { let w = 0; for (let q = 0; q < 4; q++) if (si.getComponent(i, q) === bone) w += sw.getComponent(i, q); return w; };
      /* (a neighbour's key is the vertex's own plus a fixed whole number, in the old order: a, then b2, then c, each -1 to
         1; and the distance test is decided by the squares where they are clear of tol by a millionth of a millionth,
         Math.hypot only in between, so every decision is Math.hypot's own) */
      const syz = sy * sz, OFF = [], t2 = tol * tol, t2lo = t2 * (1 - 1e-9), t2hi = t2 * (1 + 1e-9);
      for (let a = -1; a <= 1; a++) for (let b2 = -1; b2 <= 1; b2++) for (let c = -1; c <= 1; c++) OFF.push(a * syz + b2 * sz + c);
      let mine = 0; const tw = [];
      for (let i = 0; i < N; i++) {
        const x = X[i], y = Y[i], z = Z[i], kc = key(C[3 * i], C[3 * i + 1], C[3 * i + 2]); tw.length = 0;
        for (let o = 0; o < 27; o++) {
          const l = cells.get(kc + OFF[o]); if (!l) continue;
          for (const j of l) { if (j === i) continue; const dx = X[j] - x, dy = Y[j] - y, dz = Z[j] - z, q = dx * dx + dy * dy + dz * dz;
            if (q > t2hi) continue; if (q < t2lo || Math.hypot(dx, dy, dz) <= tol) tw.push(j); }
        }
        if (tw.length < 2) continue;
        const d0 = dom(tw[0]);
        if (!tw.every(j => dom(j) === d0) || weightOn(i, d0) > 0 || near(dom(i), d0)) continue;
        for (let q = 0; q < 4; q++) { si.setComponent(i, q, si.getComponent(tw[0], q)); sw.setComponent(i, q, sw.getComponent(tw[0], q)); }
        twinLog.push(i, tw[0]); mine++;
      }
      return mine;
    }

    /* ------------------------------------------------- the flat's surfaces (none from a picture yet: every one is
       painted below; the table stays so the copied loaders read their own) */
    const SURF = {};
    const surfTex = new Map();
    function surfLoad(name) {
      if (!surfTex.has(name)) {
        const key = 'w4t_' + name;
        if (!have(key)) { waiting.add(key); surfTex.set(name, Promise.resolve(null)); }
        else surfTex.set(name, loadImageTexture(key, SURF[name][1]).then(t => { if (t && alive) madeTex.push(t); return alive ? t : null; }).catch(() => null));
      }
      return surfTex.get(name);
    }
    /* a material of a surface. o: tile [u, v] metres (or one number), mirror 'u' | 'v' | 'uv', clamp (one picture, laid
       once: its piece is drawn with tile = its own size), tint, basic (unlit), cut (its holes cut out), and whatever else
       a material takes */
    function surf(name, o = {}) {
      const { tile = 1, mirror = '', tint = null, gain = null, basic = false, cut = false, clampV = false, clamp = false, ...rest } = o;
      const lift = (c) => { if (gain != null) { const k = Array.isArray(gain) ? gain : [gain, gain, gain]; c.r *= k[0]; c.g *= k[1]; c.b *= k[2]; } return c; };
      const avg = lift(new THREE.Color(SURF[name][0])); if (tint != null) avg.multiply(new THREE.Color(tint));
      const base = { color: avg, ...rest };
      if (!basic) { if (base.roughness == null) base.roughness = 0.9; if (base.metalness == null) base.metalness = 0; }
      if (cut) { base.alphaTest = 0.5; base.side = THREE.DoubleSide; }
      const m = basic ? B(base) : M(base);
      surfLoad(name).then(t0 => {
        if (!t0 || !alive) return;
        const t = t0.clone(); t.needsUpdate = true; madeTex.push(t);
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : /u/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : /v/.test(mirror) ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1);
        m.map = t; lift(m.color.set(tint != null ? tint : 0xffffff)); m.needsUpdate = true;
      });
      return m;
    }
    /* a surface's picture with its own holes and ONE flat colour (a fretwork painted pale grey: the cut-out is the
       picture's, the paint is not). The picture is drawn once onto a canvas and filled through its own alpha */
    function surfFlat(name, css, o = {}) {
      const { tile = 1, clampV = false, clamp = false, ...rest } = o;
      const m = M({ color: css, roughness: 0.85, metalness: 0, alphaTest: 0.5, side: THREE.DoubleSide, ...rest });
      surfLoad(name).then(t0 => {
        if (!t0 || !alive || !t0.image) return;
        const im = t0.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#ffffff'; x.fillRect(0, 0, c.width, c.height);
        const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;
        const tu = Array.isArray(tile) ? tile[0] : tile, tv = Array.isArray(tile) ? tile[1] : tile;
        t.wrapS = clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.wrapT = clamp || clampV ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
        t.repeat.set(1 / tu, -1 / tv); t.offset.set(0, 1); m.map = t; m.needsUpdate = true;
      });
      return m;
    }

    /* ------------------------------------------------- what never moves is merged, one mesh a material
       quad(): a flat four-cornered piece, a → b its u and a → d its v, both in metres (front: a, b, c, d anticlockwise).
       box(): six of them. geo(): any three geometry, its own UVs scaled. flush() makes the meshes. */
    const batches = new Map();
    const batchOf = (mat) => { let b = batches.get(mat); if (!b) batches.set(mat, b = { mat, p: [], n: [], u: [] }); return b; };
    function quad(mat, a, b, c, d, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = d[0] - a[0], dy = d[1] - a[1], dz = d[2] - a[2];
      const lu = Math.hypot(ax, ay, az), lv = Math.hypot(dx, dy, dz);
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const P = [a, b, c, a, c, d], U = [[u0, v0], [u0 + lu, v0], [u0 + lu, v0 + lv], [u0, v0], [u0 + lu, v0 + lv], [u0, v0 + lv]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a triangle (a gable's end), its UVs the wall's own metres from a */
    function tri(mat, a, b, c, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat);
      const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = c[0] - a[0], dy = c[1] - a[1], dz = c[2] - a[2];
      let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const lu = Math.hypot(ax, az) || Math.hypot(ax, ay, az), hu = Math.hypot(dx, dz);
      const U = [[u0, v0], [u0 + lu, v0 + ay], [u0 + hu, v0 + dy]];
      [a, b, c].forEach((p, i) => { Bt.p.push(p[0], p[1], p[2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); });
    }
    /* a flat piece of any number of corners (anticlockwise from its front), its UVs true metres: u along its first edge,
       v up the piece. A hip roof's trapezoid drawn as a quad() would squeeze its tiles toward the hip. */
    function planar(mat, pts, u0 = 0, v0 = 0) {
      const Bt = batchOf(mat), a = pts[0], b = pts[1], c = pts[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], ul = Math.hypot(ux, uy, uz) || 1, ex = ux / ul, ey = uy / ul, ez = uz / ul;
      let nx = uy * (c[2] - a[2]) - uz * (c[1] - a[1]), ny = uz * (c[0] - a[0]) - ux * (c[2] - a[2]), nz = ux * (c[1] - a[1]) - uy * (c[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const vx = ny * ez - nz * ey, vy = nz * ex - nx * ez, vz = nx * ey - ny * ex;
      for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) {
        const dx = q[0] - a[0], dy = q[1] - a[1], dz = q[2] - a[2];
        Bt.p.push(q[0], q[1], q[2]); Bt.n.push(nx, ny, nz); Bt.u.push(u0 + dx * ex + dy * ey + dz * ez, v0 + dx * vx + dy * vy + dz * vz);
      }
    }
    const floor = (mat, x0, z0, x1, z1, y = 0) => quad(mat, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], x0, -z1);
    /* an upright piece from (x0, z0) to (x1, z1): it faces the left of that way (west to east faces south) */
    const wall = (mat, x0, z0, x1, z1, y0, y1, u0 = 0) => quad(mat, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], u0, y0);
    function box(mat, cx, cy, cz, w, h, d, ry = 0, top = mat, skipBottom = true) {
      const c = Math.cos(ry), s = Math.sin(ry), hw = w / 2, hh = h / 2, hd = d / 2;
      const P = (lx, ly, lz) => [cx + lx * c + lz * s, cy + ly, cz - lx * s + lz * c];
      const a = P(-hw, -hh, hd), b = P(hw, -hh, hd), e = P(hw, -hh, -hd), f = P(-hw, -hh, -hd);
      const a1 = P(-hw, hh, hd), b1 = P(hw, hh, hd), e1 = P(hw, hh, -hd), f1 = P(-hw, hh, -hd);
      quad(mat, a, b, b1, a1, 0, cy - hh); quad(mat, b, e, e1, b1, 0, cy - hh); quad(mat, e, f, f1, e1, 0, cy - hh); quad(mat, f, a, a1, f1, 0, cy - hh);
      quad(top, a1, b1, e1, f1);
      if (!skipBottom) quad(mat, f, e, b, a);
    }
    const _gm = new THREE.Matrix4(), _gv = new THREE.Vector3(), _gn = new THREE.Matrix3();
    function geo(mat, g0, m4, su = 1, sv = 1) {
      const g = g0.index ? g0.toNonIndexed() : g0, Bt = batchOf(mat);
      const pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
      _gn.getNormalMatrix(m4);
      for (let i = 0; i < pa.count; i++) {
        _gv.fromBufferAttribute(pa, i).applyMatrix4(m4); Bt.p.push(_gv.x, _gv.y, _gv.z);
        _gv.fromBufferAttribute(na, i).applyMatrix3(_gn).normalize(); Bt.n.push(_gv.x, _gv.y, _gv.z);
        Bt.u.push(ua ? ua.getX(i) * su : 0, ua ? ua.getY(i) * sv : 0);
      }
      if (g !== g0) g.dispose(); g0.dispose();
    }
    /* an upright round post from the ground (or y0) to y1 */
    function post(mat, x, z, r, y0, y1, sides = 8, r1 = r) {
      geo(mat, new THREE.CylinderGeometry(r1, r, y1 - y0, sides, 1, true), _gm.makeTranslation(x, (y0 + y1) / 2, z), 2 * Math.PI * r, y1 - y0);
    }
    /* a straight round bar between two points */
    const _ba = new THREE.Vector3(), _bb = new THREE.Vector3(), _bq = new THREE.Quaternion(), _bu = new THREE.Vector3(0, 1, 0), _bs = new THREE.Vector3(1, 1, 1);
    function bar(mat, a, b, r, sides = 6) {
      _ba.set(a[0], a[1], a[2]); _bb.set(b[0], b[1], b[2]);
      const len = _ba.distanceTo(_bb); if (len < 1e-4) return;
      _bq.setFromUnitVectors(_bu, _bb.clone().sub(_ba).normalize());
      _gm.compose(_ba.clone().add(_bb).multiplyScalar(0.5), _bq, _bs);
      geo(mat, new THREE.CylinderGeometry(r, r, len, sides, 1, true), _gm, 2 * Math.PI * r, len);
    }
    function flush(parent = world) {
      for (const Bt of batches.values()) {
        if (!Bt.p.length) continue;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(Bt.p, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(Bt.n, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(Bt.u, 2));
        g.computeBoundingSphere(); g.computeBoundingBox();
        const m = new THREE.Mesh(g, Bt.mat); m.receiveShadow = false; m.castShadow = false; m.matrixAutoUpdate = false; m.updateMatrix();
        parent.add(m); owned.push(m);
      }
      batches.clear();
    }

    /* (a seeded stream, v6.15: every scatter in this chapter is the same scatter on every run. `rng` is at the file's
       foot, beside the drawn surfaces that also use it) */

    /* ------------------------------------------------- a model stood once (a tree, a seat, the parasol)
       Prepped in real metres with its origin on its base's middle (v13.1), so a place is a place; `h` fits one that
       was not (a tree from an earlier chapter) to a height. Answers the group at once; the model lands in it. */
    function stand(key, x, y, z, ry = 0, o = {}) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; (o.parent || world).add(g);
      if (!have(key)) { waiting.add(key); return g; }
      parseOnce(key).then(({ scene: src }) => {
        if (!alive) return;
        const m = src.clone(true);
        m.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = false; q.material = q.material.clone(); mats.push(q.material); bronzeLift(q, o.lift || 3); } });
        if (o.h) { m.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(m); const k = o.h / Math.max(1e-3, bb.max.y - bb.min.y);
          m.scale.multiplyScalar(k); m.position.y -= bb.min.y * k; m.position.x -= (bb.min.x + bb.max.x) / 2 * k; m.position.z -= (bb.min.z + bb.max.z) / 2 * k; }
        if (o.s) m.scale.multiplyScalar(o.s);
        g.add(m); g.userData.model = m;
        if (o.done) o.done(m, g);
        /* a file of TWO LEVELS (props/lods.sh: nodes <key>_near and <key>_far over the same vertices): the far one is
           drawn until the piece stands taller than a twenty-fifth of the screen (lodTick, the measure many() uses) */
        const near = [], far = []; m.traverse(q => { if (q.isMesh) { if (/_far$/.test(q.name)) far.push(q); else if (/_near$/.test(q.name)) near.push(q); } });
        /* (o.near: a copy that is only ever seen close, in his hands: its full level always, and no place in the world
           for lodTick to measure) */
        if (near.length && far.length && o.near) { for (const q of far) q.visible = false; }
        else if (near.length && far.length) { g.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3());
          for (const q of near) q.visible = false;
          standLods.push({ near, far, c, r: 0, size: Math.max(0.05, bb.max.y - bb.min.y), on: false, g, moves: !!o.moves }); }
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return g;
    }
    /* every two-level thing's level, from the lens: called every frame of play, and by a film on its own clock (a cut
       chooses from the cut's own lens: v24.22). stockLod is many()'s (the copied one); this is stand()'s, the same rule */
    const standLods = [], _sl2 = new THREE.Vector3();
    function lodTick() {
      stockLod();
      if (!standLods.length) return;
      camera.getWorldPosition(_sl2);
      const span = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
      for (const L of standLods) { if (L.g && L.moves) L.g.getWorldPosition(L.c).y += L.size / 2;                // (a thing the play carries about is measured where it is now)
        const d = Math.max(0.05, _sl2.distanceTo(L.c)), on = L.size / (d * span) > STOCK_NEAR;
        if (on === L.on) continue; L.on = on;
        for (const q of L.near) q.visible = on; for (const q of L.far) q.visible = !on; }
    }
    /* A HUE TURNED in a material (one soda bottle in red, orange and green; one small candle in pink and blue): the
       picture's own colour is turned about the grey axis before the light falls on it, so whites, blacks and greys
       stay as they are. A program of its own for each angle (compiled under the curtain with the rest: v14.15) */
    function hueTurn(mat, deg) {
      const a = deg * Math.PI / 180, uHue = { value: new THREE.Vector2(Math.cos(a), Math.sin(a)) };
      mat.onBeforeCompile = (sh) => { sh.uniforms.uHue = uHue;
        sh.fragmentShader = 'uniform vec2 uHue;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ vec3 hk = vec3(0.57735); vec3 hv = diffuseColor.rgb; diffuseColor.rgb = hv * uHue.x + cross(hk, hv) * uHue.y + hk * dot(hk, hv) * (1.0 - uHue.x); }'); };
      mat.customProgramCacheKey = () => 'hueTurn';
      mat.needsUpdate = true;
    }
    /* many of one thing (the copied manyOf), asked for only once its file is in the build */
    function many(key, list, parent = world, size = 0.3, done = null) {
      if (!list.length) return;
      if (!have(key)) { waiting.add(key); return; }
      manyOf(key, list, parent, size, done);
    }


    /* ================================================================ HER FLAT'S SURFACES
       Painted here (cnv: a canvas, done: its texture), each at its own real size so a metre on the wall is a metre of
       its picture (the batched quads' UVs are metres). A 1990s HDB flat: homogeneous ceramic floor tiles in the living
       rooms and her room, small white wall tiles in the kitchen, painted plaster walls, a tiled skirting, a plaster
       ceiling. The colours are an old flat's: the paint a tired cream, the tiles a speckled beige. */
    const rep = (t, tu, tv) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / tu, 1 / tv); return t; };
    /* the floor: 300 mm speckled beige ceramic tiles, their grout a little darker, a few worn paler */
    const mFloor = (() => { const W = 512, T = 128, [c, x] = cnv(W), r = rng(41207);
      x.fillStyle = '#bba78c'; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const k = 0.92 + r() * 0.12, base = [196 * k, 178 * k, 150 * k];
        x.fillStyle = `rgb(${base[0] | 0},${base[1] | 0},${base[2] | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
        for (let s = 0; s < 700; s++) { const v = r(); x.fillStyle = v < 0.5 ? 'rgba(120,96,70,0.28)' : 'rgba(250,240,220,0.3)';
          x.fillRect(i * T + 2 + r() * (T - 4), j * T + 2 + r() * (T - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      x.strokeStyle = 'rgba(90,76,60,0.55)'; x.lineWidth = 3;
      for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * T, 0); x.lineTo(i * T, W); x.stroke(); x.beginPath(); x.moveTo(0, i * T); x.lineTo(W, i * T); x.stroke(); }
      const t = tex(done(THREE, c, true)); rep(t, 1.2, 1.2); t.anisotropy = 8;
      return M({ map: t, roughness: 0.42, metalness: 0 }); })();
    /* the kitchen's floor: smaller terracotta-red quarry tiles (150 mm) */
    const mKitFloor = (() => { const W = 256, T = 64, [c, x] = cnv(W), r = rng(7713);
      x.fillStyle = '#6e3a2a'; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.9 + r() * 0.16;
        x.fillStyle = `rgb(${(150 * k) | 0},${(78 * k) | 0},${(56 * k) | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4); }
      const t = tex(done(THREE, c, true)); rep(t, 0.6, 0.6); return M({ map: t, roughness: 0.6 }); })();
    /* the walls: plaster painted a tired cream, only faintly uneven (18 Nov, photographed: 1600 blotches of up to 12 px
       laid over one another read as a speckled wallpaper under the tube, which an HDB wall's paint is not; now a few
       hundred soft ones, fainter) */
    const wallPaint = (hex, seed) => { const W = 256, [c, x] = cnv(W), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, W, W);
      /* (soft round spots, a radial fall each: squares, however faint, read as tiles of a pattern) */
      /* (18 Nov, photographed on a phone: 260 of them at 2 % read as damp stains on every wall; a painted HDB wall is even:
         a few, at under 1 %, so it is paint and not a flat colour) */
      for (let s = 0; s < 120; s++) { const cx = r() * W, cy = r() * W, q = 8 + r() * 26, dark = r() < 0.5;
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? 'rgba(0,0,0,0.007)' : 'rgba(255,255,255,0.009)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); }
      const t = tex(done(THREE, c, true)); rep(t, 1.4, 1.4); return t; };
    const mWall = M({ map: wallPaint('#d9cdb4', 3301), roughness: 0.92 });
    const mWallHers = M({ map: wallPaint('#cfd8c8', 3302), roughness: 0.92 });      // her room a pale green, as she chose it once
    const mWallOut = M({ map: wallPaint('#c9c2b2', 3303), roughness: 0.95 });      // the corridor's face: HDB's grey-cream
    const mCeil = M({ color: 0xe6e4de, roughness: 0.95, emissive: 0x2c2b28 });   // (a ceiling under its own tube is lit: painted light)
    /* the skirting: a strip of the floor's tile, 100 mm high, round every wall */
    const mSkirt = M({ color: 0x9c8a72, roughness: 0.5 });
    /* the kitchen's walls: white 150 mm tiles to 1.5 m, paint above */
    const mKitTile = (() => { const W = 256, T = 64, [c, x] = cnv(W);
      x.fillStyle = '#d8dcd8'; x.fillRect(0, 0, W, W); x.fillStyle = '#f2f3f0';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
      const t = tex(done(THREE, c, true)); rep(t, 0.6, 0.6); return M({ map: t, roughness: 0.25 }); })();
    /* a door's leaf where no model stands (a bedroom's, a bath's, her neighbours'): a veneer of brown timber */
    const mVeneer = (() => { const W = 128, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), r = rng(9921);
      x.fillStyle = '#7a5434'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(${40 + r() * 30},${22 + r() * 16},${10},${0.18 + r() * 0.2})`; x.lineWidth = 1 + r() * 2;
        const xx = r() * W; x.beginPath(); x.moveTo(xx, 0); x.bezierCurveTo(xx + r() * 8 - 4, H * 0.3, xx + r() * 8 - 4, H * 0.7, xx + r() * 6 - 3, H); x.stroke(); }
      const t = tex(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; rep(t, 0.9, 2.1);
      return M({ map: t, roughness: 0.55 }); })();
    const mFrame = M({ color: 0xcfd2d4, roughness: 0.4, metalness: 0.5 });          // the windows' aluminium
    const mGrille = M({ color: 0xe4e4de, roughness: 0.6, metalness: 0.2 });         // the grilles, painted white
    /* the glass at night: dark, holding a faint picture of the room (nothing is mirrored for real) */
    const mGlassNight = M({ color: 0x0a0d14, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.32, depthWrite: false });
    /* the corridor's floor: grey terrazzo with darker chips; its parapet and soffit painted */
    const mCorrFloor = (() => { const W = 256, [c, x] = cnv(W), r = rng(5150);
      x.fillStyle = '#8f8d88'; x.fillRect(0, 0, W, W);
      for (let s = 0; s < 2600; s++) { const v = r(); x.fillStyle = v < 0.4 ? 'rgba(50,50,48,0.5)' : v < 0.8 ? 'rgba(200,198,190,0.5)' : 'rgba(140,110,80,0.5)'; const q = 1 + r() * 3; x.fillRect(r() * W, r() * W, q, q); }
      const t = tex(done(THREE, c, true)); rep(t, 1.0, 1.0); return M({ map: t, roughness: 0.5 }); })();
    const mSoffit = M({ color: 0xbab6ac, roughness: 0.95 });
    /* the corridor's LED battens: the light itself, unlit and bright (painted light: v9.4) */
    const mBatten = B({ color: 0xf2f6ff });

    /* ================================================================ THE SHELL
       Walls are boxes (a wall's thickness drawn, so an opening shows its reveal), split round their openings: below a
       window's sill, above its head and between, above a door's head. Each piece is also a SOLID where it stands on
       walkable floor (collision is a column from the floor: v5.03). */
    /* a wall along x (z fixed at its middle `zc`, thickness d) from x0 to x1, with openings [{x0, x1, y0, y1}] */
    function wallX(mat, zc, d, x0, x1, opens = [], y0 = 0, y1 = FL.ceil, solid = true) {
      const cuts = opens.slice().sort((a, b) => a.x0 - b.x0); let at = x0;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        box(mat, (a + b) / 2, (ya + yb) / 2, zc, b - a, yb - ya, d, 0, mat, false);
        if (sol && solid) solidBox(b - a, Math.max(1.2, yb - ya), d, (a + b) / 2, Math.max(0.6, (ya + yb) / 2), zc); };
      for (const o of cuts) { piece(at, o.x0, y0, y1, true); piece(o.x0, o.x1, y0, o.y0, o.y0 > 0.6); piece(o.x0, o.x1, o.y1, y1, false); at = o.x1; }
      piece(at, x1, y0, y1, true);
    }
    /* a wall along z (x fixed at `xc`, thickness d) from z0 to z1, with openings [{z0, z1, y0, y1}] */
    function wallZ(mat, xc, d, z0, z1, opens = [], y0 = 0, y1 = FL.ceil, solid = true) {
      const cuts = opens.slice().sort((a, b) => a.z0 - b.z0); let at = z0;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        box(mat, xc, (ya + yb) / 2, (a + b) / 2, d, yb - ya, b - a, 0, mat, false);
        if (sol && solid) solidBox(d, Math.max(1.2, yb - ya), b - a, xc, Math.max(0.6, (ya + yb) / 2), (a + b) / 2); };
      for (const o of cuts) { piece(at, o.z0, y0, y1, true); piece(o.z0, o.z1, y0, o.y0, o.y0 > 0.6); piece(o.z0, o.z1, o.y1, y1, false); at = o.z1; }
      piece(at, z1, y0, y1, true);
    }
    /* a window in a wall along x: its aluminium frame, its glass (two sliding panes) and, where it looks on the corridor,
       its grille of white bars */
    function windowX(o, zc, d, grille) {
      const w = o.x1 - o.x0, h = o.head - o.sill, zf = zc;                               // in the wall's middle
      const fr = 0.04;
      box(mFrame, (o.x0 + o.x1) / 2, o.sill + fr / 2, zf, w, fr, d * 0.6);
      box(mFrame, (o.x0 + o.x1) / 2, o.head - fr / 2, zf, w, fr, d * 0.6);
      box(mFrame, o.x0 + fr / 2, (o.sill + o.head) / 2, zf, fr, h, d * 0.6);
      box(mFrame, o.x1 - fr / 2, (o.sill + o.head) / 2, zf, fr, h, d * 0.6);
      const n = Math.max(2, Math.round(w / 0.9));
      for (let i = 1; i < n; i++) box(mFrame, o.x0 + (w * i) / n, (o.sill + o.head) / 2, zf, 0.035, h, d * 0.5);
      glass.push({ x0: o.x0, x1: o.x1, y0: o.sill, y1: o.head, z: zf });
      if (grille) { const gz = zc - d / 2 - 0.05;                                          // on the corridor's side
        for (let gx = o.x0 + 0.11; gx < o.x1 - 0.05; gx += 0.12) bar(mGrille, [gx, o.sill, gz], [gx, o.head, gz], 0.008, 6);
        for (const gy of [o.sill + 0.02, (o.sill + o.head) / 2, o.head - 0.02]) bar(mGrille, [o.x0, gy, gz], [o.x1, gy, gz], 0.01, 6); }
    }
    const glass = [];
    /* (R36) the rooms behind her neighbours' corridor windows: six cells, curtains lit warm or cool, a television's blue,
       two dark; painted light (an unlit picture: v9.4) */
    function nbRooms() {
      const n = 6, W = 256, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H * n; const x = c.getContext('2d'), rr = rng(5512);
      const looks = [['#e7b46c', 0.9], ['#f0d6a4', 0.85], ['#cfdbe8', 0.8], ['#7a92d4', 0.75], ['#15161b', 0], ['#1b1a1f', 0]];
      looks.forEach(([col, glow], i) => { const y0 = i * H;
        x.fillStyle = col; x.fillRect(0, y0, W, H);
        if (glow) { for (let px = 0; px < W; px += 6) { x.fillStyle = `rgba(0,0,0,${0.04 + 0.08 * Math.abs(Math.sin(px * 0.7 + i))})`; x.fillRect(px, y0, 3, H); }
          const g = x.createRadialGradient(W * 0.5, y0 + H * 0.2, 4, W * 0.5, y0 + H * 0.2, W * 0.7); g.addColorStop(0, 'rgba(255,255,240,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0.15)');
          x.fillStyle = g; x.fillRect(0, y0, W, H); }
        else { x.fillStyle = 'rgba(120,130,150,0.08)'; x.fillRect(W * 0.2, y0 + 10, W * 0.15, H - 20); } });
      const t = tex(done(THREE, c, false)); const m = B({ map: t });
      const at = (mat, a, b, cc, d, k) => {
        const Bt = batchOf(mat), v0 = 1 - (k + 1) / n + 0.002, v1 = 1 - k / n - 0.002;
        const P = [a, b, cc, a, cc, d], U = [[0, v0], [1, v0], [1, v1], [0, v0], [1, v1], [0, v1]];
        for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(0, 0, -1); Bt.u.push(U[i][0], U[i][1]); } };
      return { m, at, n };
    }
    function buildShell() {
      const F = FL, h = F.ceil, t = F.wall, R = ROOMS;
      /* the floors: tiles in the living rooms, her room and the passage; quarry tiles in the kitchen; the corridor's
         terrazzo 0.10 down. (Each floor is laid under its walls, so no seam shows at a wall's foot) */
      floor(mFloor, R.living.x0, F.face, R.living.x1, R.living.z1);
      floor(mFloor, R.hers.x0, F.face, R.hers.x1, R.passage.z1);
      floor(mFloor, R.nook.x0, R.nook.z0, R.nook.x1, R.nook.z1);
      /* the dining room is the living room's tile; the kitchen at its back (from z 7.6, where its tiled walls begin) its
         own red quarry tile (18 Nov, photographed: the whole dining room had been laid in the kitchen's) */
      floor(mFloor, R.dining.x0, R.dining.z0, R.dining.x1, 7.6);
      floor(mKitFloor, R.dining.x0, 7.6, R.dining.x1, R.dining.z1);
      floor(mCorrFloor, CORR.x0, CORR.z0, CORR.x1, CORR.z1 + 0.002, F.corr);
      /* the ceilings (over everything walked, and over the corridor: the floor above) */
      const ceil = (x0, z0, x1, z1, y) => quad(mCeil, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
      ceil(R.living.x0, F.face, R.living.x1, R.living.z1, h); ceil(R.hers.x0, F.face, R.hers.x1, R.passage.z1, h);
      ceil(R.dining.x0, R.dining.z0, R.dining.x1, R.dining.z1, h); ceil(R.nook.x0, R.nook.z0, R.nook.x1, R.nook.z1, h);
      /* BEDROOM 3, behind its door (R52, Chad, 18 Nov evening: "why does the side room door open into nothing outside? i
         can see green floor from that open door": its door eases open in the fight's scare, and nothing had been built
         behind it, so through the gap was the estate's lawn twenty metres down). A spare room with its light off: its
         floor, ceiling and walls in the flat's own tile and paint, darkened (no light is added: v9.4), the curtain drawn
         over its window on the corridor, its inside wall faced in its own paint, and a bed against its far wall
         (c_props.js). Nobody walks in: its doorway is a solid (below) */
      { const mFloor3 = M({ map: mFloor.map, color: 0x4a4844, roughness: 0.55 }), mWall3 = M({ map: mWall.map, color: 0x57534c, roughness: 0.95 });
        const mCeil3 = M({ color: 0x3e3d3a, roughness: 0.95 }), mCurt3 = M({ color: 0x3b404d, roughness: 0.92, emissive: 0x0c0e13, side: THREE.DoubleSide });
        const B3 = R.bed3, zi = F.face + 0.003, W3 = WIN_BED3;
        floor(mFloor3, B3.x0, F.face, B3.x1, B3.z1);
        quad(mCeil3, [B3.x0, h, F.face], [B3.x1, h, F.face], [B3.x1, h, B3.z1], [B3.x0, h, B3.z1]);
        wallZ(mWall3, F.x0 - 0.09, 0.18, F.face, B3.z1 + t, [], 0, h, false);                       // the party wall
        wallX(mWall3, B3.z1 + t / 2, t, F.x0 - 0.18, R.nook.x0 - t / 2, [], 0, h, false);            // its back wall, over the store
        /* the facade's inside face in the room's own paint, round the window (below the sill, above the head, either side) */
        const skin = (x0, x1, y0, y1) => quad(mWall3, [x1, y0, zi], [x0, y0, zi], [x0, y1, zi], [x1, y1, zi]);
        skin(B3.x0, B3.x1, 0, W3.sill); skin(B3.x0, B3.x1, W3.head, h); skin(B3.x0, W3.x0, W3.sill, W3.head); skin(W3.x1, B3.x1, W3.sill, W3.head);
        /* the curtain, drawn: a dark cloth a hand inside the glass, its hem below the sill and its rail above the head */
        const zc = F.face + 0.10;
        quad(mCurt3, [W3.x1 + 0.12, W3.sill - 0.12, zc], [W3.x0 - 0.12, W3.sill - 0.12, zc], [W3.x0 - 0.12, W3.head + 0.15, zc], [W3.x1 + 0.12, W3.head + 0.15, zc]); }
      quad(mSoffit, [CORR.x0, CORR.soffit, CORR.para], [CORR.x1, CORR.soffit, CORR.para], [CORR.x1, CORR.soffit, F.face], [CORR.x0, CORR.soffit, F.face]);
      /* THE FRONT FACADE (z 0 to 0.18): her door, the living room's window, her room's, bedroom 3's (on the corridor) */
      const fz = F.face / 2;
      wallX(mWallOut, fz, F.face, F.x0, F.x1, [
        { x0: WIN_BED3.x0, x1: WIN_BED3.x1, y0: WIN_BED3.sill, y1: WIN_BED3.head },
        { x0: DOOR_MAIN.x0, x1: DOOR_MAIN.x1, y0: 0, y1: DOOR_MAIN.h },
        { x0: WIN_LIVING.x0, x1: WIN_LIVING.x1, y0: WIN_LIVING.sill, y1: WIN_LIVING.head },
        { x0: WIN_HERS.x0, x1: WIN_HERS.x1, y0: WIN_HERS.sill, y1: WIN_HERS.head }]);
      windowX(WIN_LIVING, fz, F.face, true); windowX(WIN_HERS, fz, F.face, true); windowX(WIN_BED3, fz, F.face, true);
      /* the corridor's face of the facade continues past her flat to her neighbours', and up to the soffit: each flat its
         own plan's three windows on the corridor (bedroom 3's, the living room's, the main bedroom's), framed and grilled
         as hers are, a lit room or a dark one behind each (R36, 18 Nov: the walk to her gate passed blank walls) */
      const nbWins = [];
      for (const nx of NEIGHBOURS) for (const [a, b] of [[WIN_BED3.x0, WIN_BED3.x1], [WIN_LIVING.x0, WIN_LIVING.x1], [WIN_HERS.x0, WIN_HERS.x1]]) {
        const x0 = Math.max(CORR.x0 + 0.3, nx + a), x1 = Math.min(CORR.x1 - 0.3, nx + b); if (x1 - x0 < 0.8) continue;
        nbWins.push({ x0, x1, sill: 0.9, head: 2.1 }); }
      const opens = (ws) => ws.map(w => ({ x0: w.x0, x1: w.x1, y0: w.sill, y1: w.head }));
      wallX(mWallOut, fz, F.face, CORR.x0, F.x0, opens(nbWins.filter(w => w.x1 <= F.x0)), 0, CORR.soffit, false);
      wallX(mWallOut, fz, F.face, F.x1, CORR.x1, opens(nbWins.filter(w => w.x0 >= F.x1)), 0, CORR.soffit, false);
      { const rooms = nbRooms(), nr = rng(5511);
        nbWins.forEach((w, i) => { windowX(w, fz, F.face, true);
          const k = (nr() * rooms.n) | 0, z = F.face + 0.28;                       // the room behind it: its curtains, lit or not
          rooms.at(rooms.m, [w.x1 + 0.1, w.sill - 0.1, z], [w.x0 - 0.1, w.sill - 0.1, z], [w.x0 - 0.1, w.head + 0.1, z], [w.x1 + 0.1, w.head + 0.1, z], k); }); }
      box(mWallOut, (F.x0 + F.x1) / 2, (h + CORR.soffit) / 2, fz, F.x1 - F.x0, CORR.soffit - h, F.face);
      /* THE BACK FACADE (z 10.10): the kitchen's casement window over the laundry poles */
      wallX(mWall, F.z1 + 0.09, 0.18, R.dining.x0 + 1.55, R.dining.x1, [{ x0: WIN_KITCHEN.x0, x1: WIN_KITCHEN.x1, y0: WIN_KITCHEN.sill, y1: WIN_KITCHEN.head }]);
      windowX(WIN_KITCHEN, F.z1 + 0.09, 0.18, false);
      /* THE PARTY WALLS (x -3.65 and 6.55), on the walked side only */
      wallZ(mWallHers, R.hers.x1 + 0.09, 0.18, F.face, R.passage.z1);
      wallZ(mWall, R.dining.x1 + 0.09, 0.18, R.dining.z0, F.z1);
      /* THE LIVING ROOM: its left wall (bedroom 3's, its door shut but for a hand's width), its back wall (her altar's,
         and the main bedroom's door, shut), the nook open to it */
      wallZ(mWall, R.living.x0 - t / 2, t, F.face, R.bed3.z1 + t / 2, [{ z0: DOOR_BED3.z0, z1: DOOR_BED3.z1, y0: 0, y1: DOOR_BED3.h }]);
      wallX(mWall, R.living.z1 + t / 2, t, R.living.x0 - t, R.master.x1 + t / 2, [{ x0: DOOR_MASTER.x0, x1: DOOR_MASTER.x1, y0: 0, y1: DOOR_MASTER.h }]);
      /* the nook: bedroom 3's back wall over it, the store's door at its west end, bedroom 2's at its back */
      wallX(mWall, R.bed3.z1 + t / 2, t, R.nook.x0 - t / 2, R.living.x0 - t / 2);
      wallZ(mWall, R.nook.x0 - t / 2, t, R.nook.z0, R.nook.z1 + t / 2, [{ z0: DOOR_STORE.z0, z1: DOOR_STORE.z1, y0: 0, y1: DOOR_STORE.h }]);
      wallX(mWall, R.nook.z1 + t / 2, t, R.nook.x0 - t / 2, R.living.x0, [{ x0: DOOR_BED2.x0, x1: DOOR_BED2.x1, y0: 0, y1: DOOR_BED2.h }]);
      wallZ(mWall, R.living.x0 - t / 2, t, R.nook.z1, R.living.z1 + t);                    // the main bedroom's west wall at the nook
      /* HER ROOM: its back wall to the passage (the folding partition stands open at x 2.85: c_props.js) */
      wallX(mWallHers, R.hers.z1 + t / 2, t, R.hers.x0 + 0.95, R.hers.x1);
      /* the main bedroom's east wall along the dining room, and bath 2's walls with its door (shut) */
      wallZ(mWall, R.dining.x0 - t / 2, t, R.passage.z1, F.z1);
      wallX(mKitTile, R.bath2.z0 - t / 2, t, R.bath2.x0, R.bath2.x1 + t / 2, [{ x0: DOOR_BATH2.x0, x1: DOOR_BATH2.x1, y0: 0, y1: DOOR_BATH2.h }]);
      wallZ(mKitTile, R.bath2.x1 + t / 2, t, R.bath2.z0, F.z1);
      /* the kitchen's tiled skin over the back walls to 1.5 m (inside the dining room's back third) */
      quad(mKitTile, [R.dining.x1 - 0.002, 0, 7.6], [R.dining.x1 - 0.002, 0, F.z1], [R.dining.x1 - 0.002, 1.5, F.z1], [R.dining.x1 - 0.002, 1.5, 7.6], 7.6, 0);
      /* the doors that stay shut: each doorway's leaf is the door's own model (c_props.js DOORS; bedroom 3's stands a
         hand's width open); here only what stops him walking through */
      solidBox(DOOR_MASTER.x1 - DOOR_MASTER.x0, 2.1, 0.1, (DOOR_MASTER.x0 + DOOR_MASTER.x1) / 2, 1.05, R.living.z1 + 0.05);
      solidBox(0.1, 2.1, DOOR_STORE.z1 - DOOR_STORE.z0, R.nook.x0 - 0.05, 1.05, (DOOR_STORE.z0 + DOOR_STORE.z1) / 2);
      solidBox(DOOR_BED2.x1 - DOOR_BED2.x0, 2.1, 0.1, (DOOR_BED2.x0 + DOOR_BED2.x1) / 2, 1.05, R.nook.z1 + 0.05);
      solidBox(DOOR_BATH2.x1 - DOOR_BATH2.x0, 2.1, 0.1, (DOOR_BATH2.x0 + DOOR_BATH2.x1) / 2, 1.05, R.bath2.z0 - 0.05);
      solidBox(0.1, 2.1, DOOR_BED3.z1 - DOOR_BED3.z0, R.living.x0 - 0.06, 1.05, (DOOR_BED3.z0 + DOOR_BED3.z1) / 2);
      /* the skirting round the walked rooms (100 mm of the tile, standing 6 mm proud of the paint) */
      const sk = (a, b) => wall(mSkirt, a[0], a[1], b[0], b[1], 0, 0.1);
      sk([R.living.x0 + 0.006, F.face + 0.006], [R.living.x0 + 0.006, R.living.z1 - 0.006]);
      sk([R.living.x1 - 1.2, R.living.z1 - 0.006], [R.living.x0 + 0.006, R.living.z1 - 0.006]);
      sk([R.hers.x1 - 0.006, F.face + 0.006], [R.hers.x1 - 0.006, R.passage.z1]);
    }

    /* ================================================================ OUTSIDE HER DOOR
       The corridor: her neighbours' doors and gates every 10.2 m (painted: their leaves are veneer and their grilles bars),
       the battens over it, its parapet at its edge; the lift lobby to the west (the opening film, M7). */
    function buildCorridor() {
      const c = CORR, y0 = FL.corr;
      /* the parapet: a wall 0.15 thick, a coping on top, from end to end but where the lift lobby opens */
      box(mWallOut, (c.x0 + c.x1) / 2, (y0 + c.paraTop) / 2, c.para + 0.075, c.x1 - c.x0, c.paraTop - y0, 0.15, 0, mWallOut, false);
      box(mSoffit, (c.x0 + c.x1) / 2, c.paraTop + 0.03, c.para + 0.075, c.x1 - c.x0, 0.06, 0.24);
      /* the slab's edge above, and the floor's edge below (the facade's bands, seen from across) */
      box(mWallOut, (c.x0 + c.x1) / 2, c.soffit + 0.2, c.para + 0.1, c.x1 - c.x0, 0.4, 0.2);
      box(mWallOut, (c.x0 + c.x1) / 2, y0 - 0.25, c.para + 0.1, c.x1 - c.x0, 0.3, 0.2);
      /* the battens: a 1.2 m LED fitting under the soffit every 7 m, its body and its lit diffuser, and the light it
         throws: a pool on the soffit round it, on the wall and the floor under it, on the parapet across (R36, 18 Nov:
         the corridor's lights were slivers in an evenly lit tunnel) */
      const mFix = M({ color: 0xd8d8d2, roughness: 0.6, metalness: 0.2 });
      const poolTex = (() => { const W = 128, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d');
        const g = x.createRadialGradient(W / 2, W / 2, 1, W / 2, W / 2, W / 2); g.addColorStop(0, 'rgba(255,250,238,0.42)'); g.addColorStop(0.45, 'rgba(255,250,238,0.14)'); g.addColorStop(1, 'rgba(255,250,238,0)');
        x.fillStyle = g; x.fillRect(0, 0, W, W); return tex(done(THREE, cv, false)); })();
      const mPoolC = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); mats.push(mPoolC);
      const pool = (cx, cy, cz, w, h, ax) => {           // a pool laid on a surface: 'y' a ceiling or floor, '-z' the wall, '+z' the parapet
        const hw = w / 2, hh = h / 2, Bt = batchOf(mPoolC);
        /* (R48) a pool stops at the corridor's end walls: its light is cut where the wall stands (its u the pool's own) */
        const xa = Math.max(cx - hw, c.x0 + 0.02), xb = Math.min(cx + hw, c.x1 - 0.02); if (xb - xa < 0.05) return;
        const ua = (xa - cx + hw) / w, ub = (xb - cx + hw) / w;
        const P = ax === 'yd' ? [[xa, cy, cz - hh], [xb, cy, cz - hh], [xb, cy, cz + hh], [xa, cy, cz + hh]]
                : ax === 'yu' ? [[xa, cy, cz + hh], [xb, cy, cz + hh], [xb, cy, cz - hh], [xa, cy, cz - hh]]
                : ax === '-z' ? [[xb, cy - hh, cz], [xa, cy - hh, cz], [xa, cy + hh, cz], [xb, cy + hh, cz]]
                : [[xa, cy - hh, cz], [xb, cy - hh, cz], [xb, cy + hh, cz], [xa, cy + hh, cz]];
        const U = ax === '-z' ? [[1 - ub, 0], [1 - ua, 0], [1 - ua, 1], [1 - ub, 1]] : [[ua, 0], [ub, 0], [ub, 1], [ua, 1]], I = [0, 1, 2, 0, 2, 3];
        const nn = ax === 'yd' ? [0, -1, 0] : ax === 'yu' ? [0, 1, 0] : ax === '-z' ? [0, 0, -1] : [0, 0, 1];
        for (let i = 0; i < 6; i++) { const q = P[I[i]], uv = U[I[i]]; Bt.p.push(q[0], q[1], q[2]); Bt.n.push(nn[0], nn[1], nn[2]); Bt.u.push(uv[0], uv[1]); } };
      /* (R48) a pool on a beam's side, the face across the corridor turned to its batten (sgn: the way it faces in x); the
         middle band of the pool's light, so the face is lit up its whole depth and fades toward its two ends */
      const poolX = (xf, cy, cz, w, h, sgn) => {
        const hw = w / 2, hh = h / 2, Bt = batchOf(mPoolC);
        const P = sgn > 0 ? [[xf, cy - hh, cz + hw], [xf, cy - hh, cz - hw], [xf, cy + hh, cz - hw], [xf, cy + hh, cz + hw]]
                          : [[xf, cy - hh, cz - hw], [xf, cy - hh, cz + hw], [xf, cy + hh, cz + hw], [xf, cy + hh, cz - hw]];
        const U = [[0, 0.38], [1, 0.38], [1, 0.62], [0, 0.62]], I = [0, 1, 2, 0, 2, 3];
        for (let i = 0; i < 6; i++) { const q = P[I[i]], uv = U[I[i]]; Bt.p.push(q[0], q[1], q[2]); Bt.n.push(sgn, 0, 0); Bt.u.push(uv[0], uv[1]); } };
      /* (R48, Chad, 18 Nov 2026: "the corridor can still be improved"). A real access balcony (docs/research/V27.0-HDB.md
         [47], the corridor photograph): its ceiling crossed bay by bay by DOWNSTAND BEAMS, PIERS rising from the parapet to
         the slab above, the lights between the beams, pipes along the wall under the ceiling, the floor's joints across it.
         The beams every 3.4 m from her party wall (a third of her flat's 10.2 m frontage), 0.22 wide, 0.30 deep (the
         research's DEFAULT downstand), from her wall's face out over the parapet; a pier at every second beam, on the
         parapet's coping, 0.24 wide and standing 0.09 proud of the parapet's inner face; the battens in the middle of every
         second bay (7 m apart before; 6.8 now), the one past the last beam in the bay the end wall closes */
      const BAY = 3.4, beams = [], mJoint = M({ color: 0x5c5a55, roughness: 0.7 });
      for (let x = FL.x0; x > c.x0 + 0.3; x -= BAY) beams.push(x);
      for (let x = FL.x0 + BAY; x < c.x1 - 0.3; x += BAY) beams.push(x);
      beams.sort((a, b) => a - b);
      const BEAM_D = 0.30, BEAM_W = 0.22, PIER_W = 0.24;
      for (const xb of beams) {
        box(mSoffit, xb, c.soffit - BEAM_D / 2, (c.para + 0.005) / 2, BEAM_W, BEAM_D, -c.para - 0.005, 0, mSoffit, false);
        if (Math.round((xb - FL.x0) / BAY) % 2 === 0)
          box(mWallOut, xb, (c.paraTop + 0.06 + c.soffit) / 2, c.para + 0.12, PIER_W, c.soffit - c.paraTop - 0.06, 0.24);
        /* the floor's joint under the beam: a seam across the terrazzo */
        quad(mJoint, [xb - 0.008, y0 + 0.0025, 0], [xb + 0.008, y0 + 0.0025, 0], [xb + 0.008, y0 + 0.0025, c.z0], [xb - 0.008, y0 + 0.0025, c.z0]);
      }
      const battens = [];
      for (let x = FL.x0 + BAY / 2; x > c.x0 + 0.7; x -= 2 * BAY) battens.push(x);
      for (let x = FL.x0 + BAY / 2 + 2 * BAY; x < c.x1 - 0.7; x += 2 * BAY) battens.push(x);
      for (const x of battens) {
        box(mFix, x, c.soffit - 0.024, -0.9, 1.26, 0.048, 0.09);
        box(mBatten, x, c.soffit - 0.052, -0.9, 1.2, 0.008, 0.06);
        pool(x, c.soffit - 0.004, -0.9, 3.6, 1.7, 'yd');
        pool(x, 1.45, -0.004, 4.2, 2.6, '-z');
        pool(x, y0 + 0.004, -0.85, 3.2, 1.6, 'yu');
        pool(x, 0.5, c.para + 0.155, 3.4, 1.1, '+z');
        /* the two beams of its bay, their faces turned to it */
        const has = (bx) => beams.some(q => Math.abs(q - bx) < 0.01);
        if (has(x - BAY / 2)) poolX(x - BAY / 2 + BEAM_W / 2 + 0.003, c.soffit - BEAM_D / 2, c.para / 2, -c.para - 0.04, BEAM_D, 1);
        if (has(x + BAY / 2)) poolX(x + BAY / 2 - BEAM_W / 2 - 0.003, c.soffit - BEAM_D / 2, c.para / 2, -c.para - 0.04, BEAM_D, -1);
      }
      /* the town gas pipe along the corridor's wall under the soffit, yellow, on its brackets; each flat's electricity
         meter box by its door and its number over it; the corridor's two ends: a wall of vent blocks before the stair */
      const mGas = M({ color: 0xd2b031, roughness: 0.55, metalness: 0.1 }), mBox = M({ color: 0x8d8b84, roughness: 0.5, metalness: 0.35 });
      bar(mGas, [c.x0, 2.38, -0.07], [c.x1, 2.38, -0.07], 0.022, 8);
      for (let gx = c.x0 + 0.6; gx < c.x1; gx += 1.6) box(mBox, gx, 2.38, -0.04, 0.03, 0.07, 0.08);
      const plates = (() => { const W = 512, H = 64, cv = document.createElement('canvas'); cv.width = W; cv.height = H * 4; const x = cv.getContext('2d');
        x.fillStyle = '#e8e5dc'; x.fillRect(0, 0, W, H * 4); x.fillStyle = '#1e1e22'; x.font = 'bold 44px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        ['#08-210', '#08-212', '#08-214', '#08-216'].forEach((t, i) => x.fillText(t, W / 2, H * i + H / 2));
        return B({ map: tex(done(THREE, cv, false)) }); })();
      const doors = [0, ...NEIGHBOURS].sort((a, b) => a - b);
      doors.forEach((dx, i) => {
        box(mBox, dx - 0.75, 1.62, -0.055, 0.3, 0.42, 0.11);
        const k = Math.min(3, i), v0 = 1 - (k + 1) / 4 + 0.01, v1 = 1 - k / 4 - 0.01, Bt = batchOf(plates);
        /* (u runs from the +x end: seen from the corridor +x is on the left, and the plates were mirrored: build 20) */
        const P = [[dx + 0.16, 2.2, -0.006], [dx - 0.16, 2.2, -0.006], [dx - 0.16, 2.26, -0.006], [dx + 0.16, 2.26, -0.006]], U = [[0, v0], [1, v0], [1, v1], [0, v1]], I = [0, 1, 2, 0, 2, 3];
        for (let j = 0; j < 6; j++) { const q = P[I[j]]; Bt.p.push(q[0], q[1], q[2]); Bt.n.push(0, 0, -1); Bt.u.push(U[I[j]][0], U[I[j]][1]); }
      });
      /* (R48) the water main along the same wall under the gas pipe, galvanised grey on its own brackets (the corridor
         photograph [47]: the pipes run along the wall's top), a valve on it over each door */
      const mWater = M({ color: 0x8e9294, roughness: 0.45, metalness: 0.4 }), mValve = M({ color: 0x9a2a22, roughness: 0.5 });
      bar(mWater, [c.x0, 2.27, -0.075], [c.x1, 2.27, -0.075], 0.026, 8);
      for (let gx = c.x0 + 1.4; gx < c.x1; gx += 1.6) box(mBox, gx, 2.27, -0.035, 0.03, 0.08, 0.07);
      for (const dx of doors) { box(mWater, dx + 0.62, 2.27, -0.075, 0.09, 0.075, 0.075); bar(mValve, [dx + 0.62, 2.31, -0.075], [dx + 0.62, 2.34, -0.075], 0.006, 5);
        box(mValve, dx + 0.62, 2.345, -0.075, 0.075, 0.008, 0.02); }
      const mVent = B({ map: (() => { const W = 256, cv = document.createElement('canvas'); cv.width = cv.height = W; const x = cv.getContext('2d');
        x.fillStyle = '#8f8a80'; x.fillRect(0, 0, W, W);
        for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = '#23242a'; x.fillRect(i * 32 + 5, j * 32 + 5, 22, 22);
          x.fillStyle = 'rgba(220,214,190,0.22)'; x.fillRect(i * 32 + 9, j * 32 + 9, 14, 14); }
        const t = tex(done(THREE, cv, true)); rep(t, 0.9, 0.9); return t; })() });
      quad(mVent, [c.x1 - 0.02, y0, c.z1], [c.x1 - 0.02, y0, c.para + 0.15], [c.x1 - 0.02, c.soffit, c.para + 0.15], [c.x1 - 0.02, c.soffit, c.z1]);
      quad(mVent, [c.x0 + 0.02, y0, c.para + 0.15], [c.x0 + 0.02, y0, c.z1], [c.x0 + 0.02, c.soffit, c.z1], [c.x0 + 0.02, c.soffit, c.para + 0.15]);
      /* the corridor's own collision (the opening film walks it; play never does: the gate is shut behind them) */
      solidBox(c.x1 - c.x0, 1.2, 0.15, (c.x0 + c.x1) / 2, 0.5, c.para + 0.075);
      for (const m of [mFix, mPoolC, mJoint, mGas, mBox, mWater, mValve]) old9.add(m);
    }

    /* ================================================================ THE ESTATE AT NIGHT
       (Chad, 18 Nov: "i think the intro cutscene can be improved much further, for example the hdb blocks at the start look
       way too basic and need to be improved much more. See how you can improve the intro cutscene without being too draggy.
       Improve the environment, props, assets, etc where needed.")
       What the opening film sees from her corridor on the 8th storey, built as a real estate is (docs/research/V27.0-HDB.md
       §2.3). THE BLOCK ACROSS, 40 m out: a thirteen-storey corridor slab of the early 1990s, as hers is, its corridor side to
       her. A void deck under it, lit by its tubes; on each of twelve storeys an access corridor 1.9 m deep with its parapet,
       the slab's edge under it and the next slab over it, an LED batten every 7 m and the light it throws on the ceiling,
       the wall and the floor; behind each parapet a row of flats of her own plan (bedroom 3's window, the door behind its
       grille gate, the living room's window, the main bedroom's), each a household of its own: lit warm, cool or by a
       television, or dark; the gate shut or the door open on a lit room; shoes, pots, a bicycle, a red altar lamp by a
       door, the unit's number. The party walls stand out of the face as fins; a lift core with its lobby lit brighter and
       its motor room above the roof, the block's number painted on it; a stair tower at each end; on the roof its frame,
       its tanks and its masts. Below: a road with its markings, the footpaths and the grass, the estate's trees and its
       street lamps (real models, made for this chapter), their light on the ground, a covered walkway lit by its tubes.
       Beyond and between: the blocks of the estate round it and the taller blocks of a newer one, every corridor a lit line
       and every window its own, fading into the haze; the city's glow low in the sky. Painted light throughout (v9.4: no
       light is added), every size true. Seeded (v6.15): the same estate on every run. */
    function buildEstate() {
      const A = ACROSS, G = GROUND_Y, SH = A.storey, NS = A.storeys, TOP = G + NS * SH;
      const WZ = A.z, PZ = A.z + 1.9, PO = PZ + 0.15;            // the flats' corridor wall; the parapet's inner and outer faces
      const BAY = 10.2, STAIR = 6.6, LOBBY_I = 4;                 // a unit's frontage; a stair tower's width; the bay the lift lobby is
      const r = rng(270042);
      const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
      const lit = (c, rx, ry) => { const t = tex(done(THREE, c, true)); if (rx) rep(t, rx, ry); t.anisotropy = 8; return t; };
      /* a quad whose UVs are given (an atlas's cell), not metres */
      function quadUV(mat, a, b, c, d, u0, v0, u1, v1) {
        const Bt = batchOf(mat);
        const ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2], dx = d[0] - a[0], dy = d[1] - a[1], dz = d[2] - a[2];
        let nx = ay * dz - az * dy, ny = az * dx - ax * dz, nz = ax * dy - ay * dx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        const P = [a, b, c, a, c, d], U = [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]];
        for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx, ny, nz); Bt.u.push(U[i][0], U[i][1]); }
      }

      /* ---------------------------------------------- THE FLATS BEHIND THE PARAPETS: an atlas of households
         Twelve frontages of her plan, 10.2 m by 2.6 m each at 100 px a metre, every one a different household under the
         corridor's light; drawn on the corridor wall bay by bay, a seeded deal so no two neighbours are the same. A lobby
         cell for the lift's storeys. */
      const NV = 12, PXM = 100, CW = 1024, CH = 260, [ac, ax] = canvas(CW, CH * (NV + 1));
      const WALLC = ['#a49a87', '#a8a08e', '#9f9888', '#aaa290', '#a19786'];
      const CURT = ['#f0c27e', '#e8b070', '#f4d39a', '#d99a7a', '#e7c6a0', '#c8d6e6', '#e2e6ee', '#d6c2e0', '#b9d3a8', '#f2dcb6'];
      const DOORC = ['#5c3b27', '#6d4a30', '#7b2b23', '#3f5a4a', '#4b3a2e', '#6b5a48', '#2f3f5a'];
      function windowAt(x, ox, oy, rr, x0, x1, sill, head, look) {
        const X = (m) => ox + m * PXM, Y = (m) => oy + CH - m * PXM;
        const L = X(x0), R = X(x1), T = Y(head), Bm = Y(sill);
        /* the opening's reveal and its aluminium frame */
        x.fillStyle = '#5b5850'; x.fillRect(L - 4, T - 4, R - L + 8, Bm - T + 8);
        if (look === 'dark') {
          const g = x.createLinearGradient(L, T, R, Bm); g.addColorStop(0, '#1d1f27'); g.addColorStop(0.55, '#121319'); g.addColorStop(1, '#191a20');
          x.fillStyle = g; x.fillRect(L, T, R - L, Bm - T);
          x.fillStyle = 'rgba(160,170,190,0.10)'; x.fillRect(L + (R - L) * 0.15, T + 4, (R - L) * 0.12, Bm - T - 8);   // a reflection
        } else {
          const base = look === 'tv' ? '#7f97d8' : look === 'cool' ? '#dbe4ef' : CURT[(rr() * CURT.length) | 0];
          x.fillStyle = base; x.fillRect(L, T, R - L, Bm - T);
          /* curtains' folds, a gap between the two halves where the room shows brighter */
          const gap = L + (R - L) * (0.3 + rr() * 0.4), gw = rr() < 0.5 ? 0 : 6 + rr() * 26;
          for (let px = L; px < R; px += 5) { x.fillStyle = `rgba(0,0,0,${0.05 + 0.07 * Math.abs(Math.sin(px * 0.9 + rr()))})`; x.fillRect(px, T, 2.5, Bm - T); }
          if (gw) { x.fillStyle = look === 'tv' ? 'rgba(200,215,255,0.8)' : 'rgba(255,244,220,0.85)'; x.fillRect(gap, T, gw, Bm - T); }
          const g = x.createLinearGradient(0, T, 0, Bm); g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(0,0,0,0.18)');
          x.fillStyle = g; x.fillRect(L, T, R - L, Bm - T);
        }
        /* louvres (the older blocks' corridor windows) or two sliding panes */
        if (rr() < 0.55) { x.fillStyle = 'rgba(40,40,44,0.55)'; for (let py = T + 9; py < Bm; py += 10) x.fillRect(L, py, R - L, 1.6); }
        else { x.fillStyle = '#6a675f'; x.fillRect((L + R) / 2 - 2, T, 4, Bm - T); }
        /* a grille over it, white or dark (fitted by owners: most have one) */
        if (rr() < 0.85) { x.fillStyle = rr() < 0.6 ? 'rgba(222,222,214,0.95)' : 'rgba(40,40,42,0.95)';
          for (let px = L + 6; px < R - 2; px += 12) x.fillRect(px, T - 2, 2.4, Bm - T + 4);
          x.fillRect(L - 3, (T + Bm) / 2 - 1.5, R - L + 6, 3); }
        /* the sill */
        x.fillStyle = '#8a8476'; x.fillRect(L - 8, Bm, R - L + 16, 5);
      }
      function household(x, ox, oy, rr, v) {
        const X = (m) => ox + m * PXM, Y = (m) => oy + CH - m * PXM;
        /* the wall, lit from the battens over the corridor: brighter near the ceiling, a little dimmer down to the floor */
        x.fillStyle = WALLC[v % WALLC.length]; x.fillRect(ox, oy, CW, CH);
        const g = x.createLinearGradient(0, oy, 0, oy + CH); g.addColorStop(0, 'rgba(255,248,232,0.16)'); g.addColorStop(0.45, 'rgba(255,248,232,0.04)'); g.addColorStop(1, 'rgba(0,0,0,0.26)');
        x.fillStyle = g; x.fillRect(ox, oy, CW, CH);
        for (let s = 0; s < 220; s++) { x.fillStyle = `rgba(${rr() < 0.5 ? '0,0,0' : '255,255,255'},0.03)`; x.fillRect(ox + rr() * CW, oy + rr() * CH, 3 + rr() * 9, 3 + rr() * 9); }
        /* its skirting, a tiled dado on some */
        x.fillStyle = 'rgba(70,64,56,0.55)'; x.fillRect(ox, Y(0.12), CW, 0.12 * PXM);
        /* the downpipe at the party wall, the gas riser by it */
        x.fillStyle = '#6f6c66'; x.fillRect(X(10.02), oy, 9, CH); x.fillStyle = '#c9b33c'; x.fillRect(X(9.86), Y(2.6), 4, CH);
        /* bedroom 3's window, the living room's, the main bedroom's (her plan's places, from the bay's left) */
        const looks = ['warm', 'warm', 'cool', 'tv', 'dark', 'dark', 'warm', 'cool', 'dark', 'warm'];
        const pick = () => looks[(rr() * looks.length) | 0];
        windowAt(x, ox, oy, rr, 0.2, 2.65, 0.9, 2.1, pick());
        windowAt(x, ox, oy, rr, 4.27, 6.45, 0.9, 2.1, pick());
        windowAt(x, ox, oy, rr, 6.6, 10.0, 0.9, 2.1, pick());
        /* the door: its frame, the leaf or, open, the lit room behind; the grille gate in front of it */
        const open = rr() < 0.28, DL = X(3.65), DR = X(4.55), DT = Y(2.1), DB = Y(0);
        x.fillStyle = '#4a463f'; x.fillRect(DL - 5, DT - 5, DR - DL + 10, DB - DT + 5);
        if (open) { const gg = x.createLinearGradient(0, DT, 0, DB); gg.addColorStop(0, '#f6d9a2'); gg.addColorStop(1, '#b98d5a');
          x.fillStyle = gg; x.fillRect(DL, DT, DR - DL, DB - DT);
          x.fillStyle = 'rgba(60,40,28,0.55)'; x.fillRect(DL + 10, Y(1.0), DR - DL - 20, 0.45 * PXM);        // a sofa's back in the room
        } else { x.fillStyle = DOORC[(rr() * DOORC.length) | 0]; x.fillRect(DL, DT, DR - DL, DB - DT);
          x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(DL + 4, DT + 4, 4, DB - DT - 8);
          x.fillStyle = '#c8a24a'; x.fillRect(DR - 14, Y(1.05), 8, 3); }
        x.fillStyle = rr() < 0.7 ? 'rgba(36,36,38,0.96)' : 'rgba(210,210,204,0.95)';
        for (let px = DL + 3; px < DR; px += 8) x.fillRect(px, DT + 14, 2.2, DB - DT - 14);
        x.fillRect(DL - 2, DT + 4, DR - DL + 4, 10); x.fillRect(DL - 2, Y(1.05), DR - DL + 4, 3); x.fillRect((DL + DR) / 2 - 1.5, DT + 4, 3, DB - DT - 4);
        /* by the door: the unit's number, the meter box, and on some a red altar lamp (Chinese households) or the mango
           leaves over the door (Indian ones) */
        x.fillStyle = '#e8e4d8'; x.fillRect(DR + 8, Y(1.75), 20, 9);
        x.fillStyle = '#7d7a72'; x.fillRect(DL - 46, Y(1.75), 30, 38);
        const deity = rr();
        if (deity < 0.3) { const gl = x.createRadialGradient(DL - 22, Y(1.05), 1, DL - 22, Y(1.05), 22); gl.addColorStop(0, 'rgba(255,60,40,0.95)'); gl.addColorStop(1, 'rgba(255,40,20,0)');
          x.fillStyle = gl; x.fillRect(DL - 46, Y(1.05) - 24, 48, 48); x.fillStyle = '#ff6a4a'; x.fillRect(DL - 26, Y(1.1), 8, 10); }
        else if (deity < 0.42) { x.fillStyle = '#2f6a2a'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(DL + 4 + i * 10, DT + 6, 3.5, 8, 0, 0, Math.PI * 2); x.fill(); } }
        /* along the wall: a shoe rack, pots, a bicycle (most hidden by the parapet from her storey; seen on the lower ones) */
        if (rr() < 0.8) { const sx = X(rr() < 0.5 ? 2.75 : 4.7); x.fillStyle = '#3a3a3c'; x.fillRect(sx, Y(0.5), 0.8 * PXM, 0.5 * PXM);
          for (let i = 0; i < 9; i++) { x.fillStyle = ['#2b2b2b', '#6a4a30', '#a0a0a0', '#2c4a7a', '#8a2a2a'][(rr() * 5) | 0]; x.fillRect(sx + 4 + (i % 4) * 18, Y(0.12 + ((i / 4) | 0) * 0.17), 14, 5); } }
        const pots = (rr() * 4) | 0;
        for (let i = 0; i < pots; i++) { const px = X(0.4 + rr() * 9.2), h = 0.35 + rr() * 0.6;
          x.fillStyle = ['#7a4a2e', '#2a3a2a', '#9a9a92'][(rr() * 3) | 0]; x.fillRect(px - 9, Y(0.28), 18, 0.28 * PXM);
          x.fillStyle = `rgb(${40 + rr() * 30},${80 + rr() * 50},${40 + rr() * 25})`;
          for (let k = 0; k < 7; k++) { x.beginPath(); x.ellipse(px + (rr() - 0.5) * 30, Y(0.28 + rr() * h), 6 + rr() * 9, 5 + rr() * 8, 0, 0, Math.PI * 2); x.fill(); } }
        if (rr() < 0.18) { const bx = X(5.2 + rr() * 3); x.strokeStyle = '#1e1e20'; x.lineWidth = 3;
          for (const wx of [bx, bx + 105]) { x.beginPath(); x.arc(wx, Y(0.33), 31, 0, Math.PI * 2); x.stroke(); }
          x.beginPath(); x.moveTo(bx, Y(0.33)); x.lineTo(bx + 45, Y(0.85)); x.lineTo(bx + 105, Y(0.33)); x.moveTo(bx + 45, Y(0.85)); x.lineTo(bx + 30, Y(0.33)); x.stroke(); }
      }
      for (let v = 0; v < NV; v++) household(ax, 0, v * CH, rng(9100 + v * 37), v);
      /* the lift lobby's cell: tiled walls under bright tubes, two stainless lift doors, the call button, the floor's number */
      { const ox = 0, oy = NV * CH, X = (m) => ox + m * PXM, Y = (m) => oy + CH - m * PXM;
        ax.fillStyle = '#c9c8bf'; ax.fillRect(ox, oy, CW, CH);
        ax.strokeStyle = 'rgba(120,118,108,0.5)'; ax.lineWidth = 1;
        for (let px = 0; px < CW; px += 15) { ax.beginPath(); ax.moveTo(px, oy); ax.lineTo(px, oy + CH); ax.stroke(); }
        for (let py = oy; py < oy + CH; py += 15) { ax.beginPath(); ax.moveTo(0, py); ax.lineTo(CW, py); ax.stroke(); }
        for (const lx of [1.1, 3.0]) { const g = ax.createLinearGradient(X(lx), 0, X(lx + 1.1), 0); g.addColorStop(0, '#9ea2a6'); g.addColorStop(0.5, '#d9dde0'); g.addColorStop(1, '#8e9296');
          ax.fillStyle = '#5a5c5e'; ax.fillRect(X(lx) - 6, Y(2.15) - 6, 1.1 * PXM + 12, 2.15 * PXM + 6);
          ax.fillStyle = g; ax.fillRect(X(lx), Y(2.15), 1.1 * PXM, 2.15 * PXM); ax.fillStyle = '#4a4c4e'; ax.fillRect(X(lx + 0.55) - 1, Y(2.15), 2, 2.15 * PXM);
          ax.fillStyle = '#ff5a3a'; ax.fillRect(X(lx + 0.4), Y(2.4), 0.3 * PXM, 0.12 * PXM); }
        ax.fillStyle = '#e8e8e0'; ax.fillRect(X(2.6), Y(1.25), 10, 16);
        ax.fillStyle = 'rgba(255,255,255,0.12)'; ax.fillRect(ox, oy, CW, CH * 0.4); }
      const atlasT = lit(ac); atlasT.wrapS = atlasT.wrapT = THREE.ClampToEdgeWrapping;
      const mFlats = B({ map: atlasT, fog: true });

      /* ---------------------------------------------- the corridor's ceiling and floor, lit by its battens (7 m apart) */
      const strip = (W, Hh, base, hot, edge, seed, terr) => { const [c, x] = canvas(W, Hh), rr = rng(seed);
        x.fillStyle = base; x.fillRect(0, 0, W, Hh);
        if (terr) for (let s = 0; s < 2600; s++) { const v = rr(); x.fillStyle = v < 0.5 ? 'rgba(30,30,28,0.35)' : 'rgba(220,216,206,0.25)'; x.fillRect(rr() * W, rr() * Hh, 1 + rr() * 2, 1 + rr() * 2); }
        const g = x.createRadialGradient(W / 2, Hh * 0.5, 4, W / 2, Hh * 0.5, W * 0.48); g.addColorStop(0, hot); g.addColorStop(0.35, edge); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.globalCompositeOperation = 'lighter'; x.fillStyle = g; x.fillRect(0, 0, W, Hh); x.globalCompositeOperation = 'source-over';
        return c; };
      /* (these and every atlas below are laid with their own UVs, quadUV: one picture a tile, so no repeat is set on them) */
      const mCeil7 = B({ map: lit(strip(512, 128, '#55524b', 'rgba(255,250,236,0.62)', 'rgba(255,250,236,0.18)', 7101)), fog: true });
      const mFloor7 = B({ map: lit(strip(512, 128, '#3a3833', 'rgba(255,248,230,0.42)', 'rgba(255,248,230,0.12)', 7102, true)), fog: true });
      const mBat = B({ color: 0xf6f9ff, fog: true }), mBatHer = B({ color: 0xf6f9ff, fog: true });
      /* the parapet's outer face (its paint, its accent band, a coping catching the corridor's light on its edge, rain
         streaks under it), the slab's edge under it: a 5 m tile */
      /* (R103, Chad, 19 Nov: "the overall hdb environment can be improved much further, the streets, the environment below,
         the blocks"): EACH BLOCK ITS OWN PAINT, as an estate's repainting gives every block of a precinct a scheme of its
         own: a body colour, a band of accent along each storey's parapet, the fins and the stair towers in the body's
         colour with the accent up one edge. The block across keeps its terracotta, a step warmer and lighter (build 20 had
         drawn the whole estate in one dark grey-brown, and at night every block read as the same block); the one to the
         west a cool grey with teal, the one to the east a sand with sage. Each still painted about half as bright as it
         should read (v8.9: the tone mapping lifts it). The repainting is kept: a few rain streaks under the coping, not
         the grime of a block left unpainted (an estate's blocks are repainted every five to seven years) */
      const PAINT = {
        across: { body: '#58524a', band: '#7c4434', coping: '#958e80', fin: ['#4c4740', '#57524a', '#625c52'] },
        west:   { body: '#4f5458', band: '#2f6670', coping: '#8e9294', fin: ['#44494d', '#4d5256', '#575c60'] },
        east:   { body: '#5a5648', band: '#55693f', coping: '#959080', fin: ['#4c493d', '#565346', '#605c4e'] } };
      /* the parapet's outer face (its paint, its accent band, a coping catching the corridor's light on its edge, rain
         streaks under it), the slab's edge under it: a 5 m tile */
      const paraMat = (P, seed) => B({ fog: true, map: lit((() => { const [c, x] = canvas(512, 160), rr = rng(seed);
        x.fillStyle = P.body; x.fillRect(0, 0, 512, 160);
        x.fillStyle = P.band; x.fillRect(0, 60, 512, 22);                                // the block's band of colour
        x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(0, 60, 512, 3);               // its top edge catching the light
        x.fillStyle = P.coping; x.fillRect(0, 0, 512, 7);                                // the coping's lit edge
        x.fillStyle = 'rgba(0,0,0,0.30)'; x.fillRect(0, 7, 512, 6);                      // its shadow
        x.fillStyle = '#2c2a27'; x.fillRect(0, 128, 512, 32);                            // the slab's edge
        /* the repainting's age: a faint mottle, the paint a shade lighter where the rain does not reach */
        for (let s2 = 0; s2 < 900; s2++) { x.fillStyle = rr() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.035)'; x.fillRect(rr() * 512, rr() * 128, 2 + rr() * 6, 2 + rr() * 5); }
        for (let s2 = 0; s2 < 28; s2++) { const sx = rr() * 512, sw = 2 + rr() * 5, sl = 14 + rr() * 60;
          const g = x.createLinearGradient(0, 13, 0, 13 + sl); g.addColorStop(0, 'rgba(20,18,16,0.20)'); g.addColorStop(1, 'rgba(20,18,16,0)');
          x.fillStyle = g; x.fillRect(sx, 13, sw, sl); }
        return c; })()) });
      const finMat = (P) => B({ fog: true, map: lit((() => { const [c, x] = canvas(64, 512);
        /* (the parapets' paint: drawn near black they read as poles, build 20) */
        const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, P.fin[0]); g.addColorStop(0.7, P.fin[1]); g.addColorStop(1, P.fin[2]);
        x.fillStyle = g; x.fillRect(0, 0, 64, 512); x.fillStyle = 'rgba(255,255,255,0.05)'; x.fillRect(0, 0, 6, 512);
        x.fillStyle = P.band; x.fillRect(52, 0, 12, 512);                                // the accent up its edge
        return c; })()) });
      const mPara = paraMat(PAINT.across, 7103), mParaHer = paraMat(PAINT.across, 7103), farPaints = [];
      const mParaIn = B({ color: 0x6e695f, fog: true });                                // its inner face and top, in the corridor's light
      const mFin = finMat(PAINT.across);
      const mDark = B({ color: 0x24242a, fog: true });                                  // ends and backs, in the night
      const mRoofEdge = B({ color: 0x302f34, fog: true });

      /* ---------------------------------------------- THE BLOCK ACROSS, storey by storey */
      /* nine flats a storey between the stair towers (105 m: 6.6 + 9 x 10.2 + 6.6), the lift lobby in the fifth */
      const bays = []; for (let bx = A.x0 + STAIR; bx + BAY <= A.x1 - STAIR + 0.01; bx += BAY) bays.push(bx);
      const LX = bays[LOBBY_I] + BAY / 2;
      const deal = rng(4404);
      for (let s = 1; s < NS; s++) {
        const fl = G + s * SH, ce = fl + SH - 0.25;
        /* the floor slab's edge and the parapet (outer face, inner face, top), end to end */
        quadUV(mPara, [A.x0, fl - 0.30, PO], [A.x1, fl - 0.30, PO], [A.x1, fl + 1.0, PO], [A.x0, fl + 1.0, PO], 0, 0, (A.x1 - A.x0) / 5, 1);
        quad(mParaIn, [A.x1, fl, PZ], [A.x0, fl, PZ], [A.x0, fl + 1.0, PZ], [A.x1, fl + 1.0, PZ]);
        quad(mParaIn, [A.x0, fl + 1.0, PO + 0.03], [A.x1, fl + 1.0, PO + 0.03], [A.x1, fl + 1.0, PZ], [A.x0, fl + 1.0, PZ]);
        /* the corridor's floor and ceiling, its battens */
        quadUV(mFloor7, [A.x0, fl + 0.01, PZ], [A.x1, fl + 0.01, PZ], [A.x1, fl + 0.01, WZ], [A.x0, fl + 0.01, WZ], 0, 0, (A.x1 - A.x0) / 7, 1);
        quadUV(mCeil7, [A.x0, ce, WZ], [A.x1, ce, WZ], [A.x1, ce, PZ], [A.x0, ce, PZ], 0, 0, (A.x1 - A.x0) / 7, 1);
        for (let bx = A.x0 + 3.5; bx < A.x1; bx += 7) box(mBat, bx, ce - 0.03, (WZ + PZ) / 2, 1.2, 0.04, 0.08);
        /* the flats behind it, bay by bay (and the lift lobby's cell where the lobby is) */
        for (const [bi, bx] of bays.entries()) {
          const lobby = bi === LOBBY_I;
          const v = lobby ? NV : (deal() * NV) | 0, flip = deal() < 0.5;
          const v0 = 1 - (v + 1) / (NV + 1), v1 = 1 - v / (NV + 1), u0 = flip ? 1 : 0, u1 = flip ? 0 : 1;
          quadUV(mFlats, [bx, fl, WZ], [bx + BAY, fl, WZ], [bx + BAY, ce, WZ], [bx, ce, WZ], u0, v0 + 0.0004, u1, v1 - 0.0004);
        }
      }
      /* the ends past the first and last bays: the stair towers. (R103, "the blocks": each tower had been drawn as a dark
         slab with a grid of dim dots. Now as a real stair tower is: the block's paint, the accent band up its edge, and at
         every landing its wide opening under the stair's own tube, a screen of breeze blocks across it, the flight's
         handrail seen through it, its ledge; the ground storey the void deck's) */
      const stairTower = (P, storeys, seed) => lit((() => { const W = 256, H = 1024, [c, x] = canvas(W, H), rr = rng(seed);
        const tall = storeys * SH + 1.4, yOf = (m) => H * (1 - m / tall);              // a metre up the tower, in the picture
        x.fillStyle = P.body; x.fillRect(0, 0, W, H);
        for (let s2 = 0; s2 < 1400; s2++) { x.fillStyle = rr() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.03)'; x.fillRect(rr() * W, rr() * H, 2 + rr() * 5, 2 + rr() * 5); }
        x.fillStyle = P.band; x.fillRect(W - 40, 0, 26, H);                               // the accent band up its edge
        for (let st = 1; st < storeys; st++) {
          const lo = yOf(st * SH + 1.0), hi = yOf(st * SH + 2.3), ox = 26, ow = 168;
          const on = rr() < 0.92;
          /* the opening, lit by the stair's tube from above */
          const g = x.createLinearGradient(0, hi, 0, lo); g.addColorStop(0, on ? '#fff3d8' : '#2a2a2e'); g.addColorStop(0.55, on ? '#d8caa4' : '#222226'); g.addColorStop(1, on ? '#9b8f74' : '#1a1a1e');
          x.fillStyle = g; x.fillRect(ox, hi, ow, lo - hi);
          /* the flight going up across it and its handrail */
          x.strokeStyle = on ? 'rgba(70,64,54,0.85)' : 'rgba(10,10,12,0.8)'; x.lineWidth = 7;
          x.beginPath(); x.moveTo(ox + 6, lo - 4); x.lineTo(ox + ow - 6, hi + 10); x.stroke();
          x.strokeStyle = on ? 'rgba(40,36,30,0.9)' : 'rgba(8,8,10,0.9)'; x.lineWidth = 2;
          x.beginPath(); x.moveTo(ox + 6, lo - 16); x.lineTo(ox + ow - 6, hi - 2); x.stroke();
          /* the breeze-block screen: a lattice of open rings in the wall's paint */
          const cell = 21, rows = Math.max(1, Math.round((lo - hi) / cell)), ch2 = (lo - hi) / rows;
          x.strokeStyle = P.body; x.lineWidth = 5;
          for (let r = 0; r < rows; r++) for (let i = 0; i < Math.round(ow / cell); i++) {
            const cx2 = ox + (i + 0.5) * ow / Math.round(ow / cell), cy2 = hi + (r + 0.5) * ch2;
            x.beginPath(); x.arc(cx2, cy2, Math.min(cell, ch2) * 0.36, 0, Math.PI * 2); x.stroke();
            x.strokeRect(cx2 - ow / Math.round(ow / cell) / 2, cy2 - ch2 / 2, ow / Math.round(ow / cell), ch2); }
          /* its ledge, catching the light, and the shadow under it */
          x.fillStyle = P.coping; x.fillRect(ox - 8, lo, ow + 16, 5);
          x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(ox - 8, lo + 5, ow + 16, 7);
          /* the light the tube throws out on the wall round the opening */
          if (on) { const gl = x.createRadialGradient(ox + ow / 2, hi + 4, 4, ox + ow / 2, hi + 4, ow * 0.8);
            gl.addColorStop(0, 'rgba(255,244,214,0.16)'); gl.addColorStop(1, 'rgba(255,244,214,0)'); x.fillStyle = gl; x.fillRect(0, hi - ow * 0.5, W, ow); }
        }
        x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(0, yOf(SH - 0.3), W, H - yOf(SH - 0.3));   // the void deck's shadow at its foot
        return c; })());
      const mStair = B({ map: stairTower(PAINT.across, NS, 7105), fog: true });
      for (const sx of [A.x0 + STAIR / 2, A.x1 - STAIR / 2]) {
        const hw = STAIR / 2;
        quadUV(mStair, [sx - hw, G, PO + 1.02], [sx + hw, G, PO + 1.02], [sx + hw, TOP + 1.4, PO + 1.02], [sx - hw, TOP + 1.4, PO + 1.02], 0, 0, 1, 1);
        box(mDark, sx, (G + TOP + 1.4) / 2, (WZ + PO + 1.0) / 2 - 3, STAIR, TOP + 1.4 - G, PO + 1.0 - WZ + 6);
      }
      /* the party walls standing out of the face as fins, ground to roof, between every two flats */
      for (let i = 0; i <= bays.length; i++) { const fx = (i < bays.length ? bays[i] : bays[bays.length - 1] + BAY);
        quadUV(mFin, [fx - 0.2, G, PO + 0.35], [fx + 0.2, G, PO + 0.35], [fx + 0.2, TOP + 0.6, PO + 0.35], [fx - 0.2, TOP + 0.6, PO + 0.35], 0, 0, 1, 1);
        quad(mDark, [fx - 0.2, G, WZ], [fx - 0.2, G, PO + 0.35], [fx - 0.2, TOP + 0.6, PO + 0.35], [fx - 0.2, TOP + 0.6, WZ]);
        quad(mDark, [fx + 0.2, G, PO + 0.35], [fx + 0.2, G, WZ], [fx + 0.2, TOP + 0.6, WZ], [fx + 0.2, TOP + 0.6, PO + 0.35]); }
      /* the block's body behind its corridor face, its roof slab and parapet against the sky */
      box(mDark, (A.x0 + A.x1) / 2, (G + SH + TOP) / 2, WZ - 0.02 - (A.d - 0.02) / 2, A.x1 - A.x0, TOP - G - SH, A.d - 0.02);
      quad(mDark, [A.x0, G, WZ - A.d], [A.x1, G, WZ - A.d], [A.x1, G + SH, WZ - A.d], [A.x0, G + SH, WZ - A.d]);   // the void deck's back
      { const zb = WZ - A.d - 0.2, zf = PO - 0.02;                                       // the roof's parapet round its slab
        box(mRoofEdge, (A.x0 + A.x1) / 2, TOP + 0.4, (zb + zf) / 2, A.x1 - A.x0 + 0.4, 1.4, zf - zb); }
      quadUV(mPara, [A.x0, TOP - 0.3, PO + 0.01], [A.x1, TOP - 0.3, PO + 0.01], [A.x1, TOP + 1.1, PO + 0.01], [A.x0, TOP + 1.1, PO + 0.01], 0, 0, (A.x1 - A.x0) / 5, 1);
      /* THE LIFT CORE: its shaft above the roof, the motor room, the block's number on it, the lobby's tubes brighter */
      const numT = lit((() => { const [c, x] = canvas(256, 512);
        x.fillStyle = '#3a3633'; x.fillRect(0, 0, 256, 512); x.fillStyle = '#6b3f31'; x.fillRect(0, 0, 256, 30);
        x.fillStyle = '#e9e2d0'; x.font = 'bold 132px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText('2', 128, 118); x.fillText('3', 128, 262); x.fillText('6', 128, 406);
        return c; })());
      const mNum = B({ map: numT, fog: true });
      quadUV(mNum, [LX - 2.4, TOP + 0.2, PO + 0.62], [LX + 2.4, TOP + 0.2, PO + 0.62], [LX + 2.4, TOP + 6.6, PO + 0.62], [LX - 2.4, TOP + 6.6, PO + 0.62], 0, 0, 1, 1);
      box(mDark, LX, TOP + 3.4, (WZ + PO + 0.6) / 2 - 1.5, 4.8, 6.4, PO + 0.6 - WZ + 3);
      box(mRoofEdge, LX, TOP + 6.75, (WZ + PO + 0.6) / 2 - 1.5, 5.4, 0.3, PO + 0.6 - WZ + 3.6);
      /* the roof's frame (the period's pitched concrete frames over the roof) and its water tanks and masts */
      for (const fx of [A.x0 + 12, A.x0 + 34, A.x1 - 30, A.x1 - 10]) {
        for (const dz of [-1, 1]) bar(mRoofEdge, [fx - 4, TOP + 1.1, WZ - A.d / 2 + dz * 4], [fx, TOP + 4.2, WZ - A.d / 2 + dz * 4], 0.18, 4);
        for (const dz of [-1, 1]) bar(mRoofEdge, [fx + 4, TOP + 1.1, WZ - A.d / 2 + dz * 4], [fx, TOP + 4.2, WZ - A.d / 2 + dz * 4], 0.18, 4);
        bar(mRoofEdge, [fx, TOP + 4.2, WZ - A.d / 2 - 4], [fx, TOP + 4.2, WZ - A.d / 2 + 4], 0.16, 4);
      }
      box(mDark, LX + 7, TOP + 2.2, WZ - A.d / 2, 6, 2.2, 4);
      for (const mx of [A.x0 + 22, A.x1 - 22, LX - 9]) post(mRoofEdge, mx, WZ - A.d / 2 + 2, 0.04, TOP + 1.1, TOP + 6.5, 5);
      /* THE VOID DECK: open under the block, its columns, the tubes on its ceiling and their light on the floor, the
         letter boxes' lit panel by the lift */
      const mVoidCeil = B({ map: lit(strip(512, 256, '#4a4842', 'rgba(255,250,236,0.75)', 'rgba(255,250,236,0.22)', 7106)), fog: true });
      const mVoidFloor = B({ map: lit(strip(512, 256, '#2e2d2a', 'rgba(255,248,230,0.45)', 'rgba(255,248,230,0.10)', 7107, true)), fog: true });
      quadUV(mVoidCeil, [A.x0, G + SH - 0.3, WZ - A.d], [A.x1, G + SH - 0.3, WZ - A.d], [A.x1, G + SH - 0.3, PO], [A.x0, G + SH - 0.3, PO], 0, 0, (A.x1 - A.x0) / 5.1, (PO - WZ + A.d) / 5);
      quadUV(mVoidFloor, [A.x0, G + 0.02, PO], [A.x1, G + 0.02, PO], [A.x1, G + 0.02, WZ - A.d], [A.x0, G + 0.02, WZ - A.d], 0, 0, (A.x1 - A.x0) / 5.1, (PO - WZ + A.d) / 5);
      for (let cx = A.x0 + 4.4; cx <= A.x1 - 4.3; cx += 5.1) for (const cz of [PO - 0.4, WZ - A.d + 0.5]) box(mParaIn, cx, G + SH / 2, cz, 0.6, SH, 0.6);
      for (let tx = A.x0 + 6.95; tx < A.x1 - 4; tx += 5.1) for (const tz of [WZ - 2, WZ - 7]) box(mBat, tx, G + SH - 0.34, tz, 1.2, 0.04, 0.1);
      { const [c, x] = canvas(256, 128); x.fillStyle = '#8c8a80'; x.fillRect(0, 0, 256, 128); x.fillStyle = '#5c5a52';
        for (let i = 0; i < 16; i++) for (let j = 0; j < 6; j++) x.fillRect(4 + i * 15.8, 6 + j * 20, 13, 17);
        quadUV(B({ map: lit(c), fog: true }), [LX - 2.2, G + 0.4, WZ - 0.9], [LX + 2.2, G + 0.4, WZ - 0.9], [LX + 2.2, G + 2.0, WZ - 0.9], [LX - 2.2, G + 2.0, WZ - 0.9], 0, 0, 1, 1); }

      /* ---------------------------------------------- THE GROUND between the blocks and round them */
      const mGrass = B({ fog: true, map: lit((() => { const [c, x] = canvas(256, 256), rr = rng(7108);
        x.fillStyle = '#16200f'; x.fillRect(0, 0, 256, 256);
        for (let s = 0; s < 3000; s++) { x.fillStyle = `rgba(${30 + rr() * 30},${50 + rr() * 40},${20 + rr() * 20},0.5)`; x.fillRect(rr() * 256, rr() * 256, 2, 2); }
        return c; })(), 6, 6) });
      const mRoad = B({ color: 0x1b1c1f, fog: true });
      const mPath = B({ color: 0x3c3a36, fog: true });
      const mLine = B({ color: 0x8c8a82, fog: true });
      const mKerb = B({ color: 0x55534d, fog: true });
      floor(mGrass, -160, -150, 160, 60, G);
      floor(mRoad, -160, -35.2, 160, -28.0, G + 0.02);                                    // the road along the block across
      for (let lx = -150; lx < 150; lx += 6) floor(mLine, lx, -31.68, lx + 3, -31.52, G + 0.03);
      floor(mPath, -160, -38.6, 160, -35.2, G + 0.025); floor(mPath, -160, -28.0, 160, -25.6, G + 0.025);   // its footpaths
      box(mKerb, 0, G + 0.08, -35.2, 320, 0.16, 0.18); box(mKerb, 0, G + 0.08, -28.0, 320, 0.16, 0.18);
      floor(mPath, -160, -6.0, 160, -3.2, G + 0.025);                                     // the path under her own block
      /* the covered walkway along her block's foot: its roof on posts, the tubes under it lit (seen over the parapet) */
      const WK = { z: -12.5, w: 3.0, h: 3.0 };
      const mWalkRoof = B({ color: 0x24242a, fog: true }), mWalkPost = B({ color: 0x6e695f, fog: true });      // (paints of their own since v35.0: the blocks' are laid aside with the drawn blocks)
      box(mWalkRoof, 0, G + WK.h + 0.08, WK.z, 120, 0.16, WK.w);
      quad(B({ color: 0xcfc9b8, fog: true }), [-60, G + WK.h, WK.z + WK.w / 2], [60, G + WK.h, WK.z + WK.w / 2], [60, G + WK.h, WK.z - WK.w / 2], [-60, G + WK.h, WK.z - WK.w / 2]);
      for (let px = -58; px <= 58; px += 6) for (const pz of [WK.z - 1.35, WK.z + 1.35]) post(mWalkPost, px, pz, 0.06, G, G + WK.h, 6);
      floor(mPath, -60, WK.z - WK.w / 2, 60, WK.z + WK.w / 2, G + 0.03);
      /* the street lamps' light on the ground (painted pools: their heads are the models') */
      const poolT = lit((() => { const [c, x] = canvas(128, 128); const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
        g.addColorStop(0, 'rgba(255,246,226,0.55)'); g.addColorStop(0.4, 'rgba(255,240,215,0.22)'); g.addColorStop(1, 'rgba(255,240,215,0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })());
      const mPool = new THREE.MeshBasicMaterial({ map: poolT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: true }); mats.push(mPool);
      /* each lamp's pole on a footpath 0.6 m from the kerb, its arm over the road (s: the way it reaches in z). The model
         (its photographs and its box, 18 Nov): 1.99 m long, the arm reaching -x at a turn of 0, the pole 0.75 m from the
         box's middle on its +x side, the head's middle 1.45 m out from the pole; turned a quarter to reach the road */
      const LAMPS = [];
      for (let lx = -96; lx <= 96; lx += 24) LAMPS.push({ x: lx, zp: -27.4, s: -1 });
      for (let lx = -84; lx <= 84; lx += 24) LAMPS.push({ x: lx, zp: -35.8, s: 1 });
      for (const L of LAMPS) { const pz = L.zp + L.s * 1.45;
        quadUV(mPool, [L.x - 7, G + 0.05, pz + 7], [L.x + 7, G + 0.05, pz + 7], [L.x + 7, G + 0.05, pz - 7], [L.x - 7, G + 0.05, pz - 7], 0, 0, 1, 1); }
      many('w4streetlamp', LAMPS.map(L => ({ x: L.x, y: G, z: L.zp + L.s * 0.75, ry: L.s < 0 ? -Math.PI / 2 : Math.PI / 2 })), world, 0.02);
      /* the estate's trees: angsanas along the road and the paths, foxtail palms in the gaps */
      const TREES = [], PALMS = [], tr = rng(7110);
      for (let tx = -84; tx <= 84; tx += 16) { if (tr() < 0.15) continue; TREES.push({ x: tx + (tr() - 0.5) * 4, y: G, z: -23.2 + (tr() - 0.5) * 2, ry: tr() * 6.28, s: 0.85 + tr() * 0.3 }); }
      for (const [tx, tz] of [[-68, -36], [-74, -50], [54, -33], [61, -47], [-30, -8.5], [-13, -9], [16, -8.5], [33, -9]]) TREES.push({ x: tx, y: G, z: tz, ry: tr() * 6.28, s: 0.8 + tr() * 0.3 });
      for (let tx = -90; tx <= 90; tx += 13) { if (tr() < 0.35) continue; PALMS.push({ x: tx + (tr() - 0.5) * 3, y: G, z: -17.5 + (tr() - 0.5) * 3, ry: tr() * 6.28, s: 0.9 + tr() * 0.2 }); }
      /* in bands 32 m wide, each its own instanced mesh, so the frame draws only the trees it looks at (an instanced mesh
         is culled whole by the sphere round all its copies: one mesh for the street was every tree in every frame) */
      const bands = (list) => { const byBand = new Map(); for (const it of list) { const band = Math.floor((it.x + 200) / 32); if (!byBand.has(band)) byBand.set(band, []); byBand.get(band).push(it); } return [...byBand.values()]; };
      for (const grp of bands(TREES)) many('w4angsana', grp, world, 0.03);
      for (const grp of bands(PALMS)) many('w4foxpalm', grp, world, 0.03);

      /* ---------------------------------------------- THE BLOCKS ROUND THEM, and the newer estate's taller ones beyond
         (R48, Chad, 18 Nov: "no basic HDB block left in its background". Each was one painted card, its corridors and
         windows drawn flat on it, and from her corridor at 50 to 200 m it read as a picture of a block. Each is built now as
         the block across is, storey by storey: the flats' wall behind each corridor (the same households' atlas, dealt
         again), the corridor's lit ceiling and its floor, the parapet standing 2 m out in front with its band of colour and
         the slab's edge, the party walls as fins every second flat, the void deck's lit ceiling under it, the body behind,
         its roof's parapet and a lift core over the roof; a storey 2.85 m, as hers. Turned any way, so laid in the block's
         own frame (along its face, up, and out toward her); in the block across's own materials, so no new draw call) */
      const deal2 = rng(4405);
      const SLAB_FAR = 152, SLAB_EYES = [[-6, 1.5, -1.3], [0, 1.6, 1]];
      const slab = (x0, z0, x1, z1, h, paint, seed, d = 12) => {
        /* (R103) each in its own paint: its parapets' band and its fins' (the block across's materials otherwise) */
        const sPara = paraMat(paint, seed), sFin = finMat(paint); farPaints.push(sPara, sFin);
        const L = Math.hypot(x1 - x0, z1 - z0), ax = (x1 - x0) / L, az = (z1 - z0) / L, bx = az, bz = -ax;   // along; into the block
        const P = (u, y, w) => [x0 + ax * u - bx * w, y, z0 + az * u - bz * w];                             // w: out toward her
        const NSf = Math.max(4, Math.round(h / SH)), top = G + NSf * SH, PIN = 1.9, POU = 2.05, ry = Math.atan2(-az, ax);
        const nb = Math.max(1, Math.floor((L - 2) / BAY)), ub = (L - nb * BAY) / 2;                        // its flats, the ends its stairs'
        /* (R103) slabFar: no block stands across the lens's far plane (160 m). Every corner of it (its face's fins, its
           back, its ground and its lift core's roof) measured from the two places the estate is seen from (the opening
           film's corridor, her doorway in play); one past SLAB_FAR is said in the console, which the probes read */
        { let far = 0;
          for (const u of [0, L]) for (const w of [POU + 0.4, -d]) for (const y of [G, top + 6.65]) { const q = P(u, y, w);
            for (const e of SLAB_EYES) far = Math.max(far, Math.hypot(q[0] - e[0], q[1] - e[1], q[2] - e[2])); }
          if (far > SLAB_FAR) console.error('e4c4: a block of the estate reaches ' + far.toFixed(1) + ' m out, past ' + SLAB_FAR + ' m (the far plane is 160): ' + [x0, z0, x1, z1].join(', ')); }
        for (let s2 = 1; s2 < NSf; s2++) {
          const fl = G + s2 * SH, ce = fl + SH - 0.25;
          quadUV(sPara, P(0, fl - 0.30, POU), P(L, fl - 0.30, POU), P(L, fl + 1.0, POU), P(0, fl + 1.0, POU), 0, 0, L / 5, 1);
          quad(mParaIn, P(0, fl + 1.0, POU), P(L, fl + 1.0, POU), P(L, fl + 1.0, PIN), P(0, fl + 1.0, PIN));
          quadUV(mFloor7, P(0, fl + 0.01, PIN), P(L, fl + 0.01, PIN), P(L, fl + 0.01, 0), P(0, fl + 0.01, 0), 0, 0, L / 7, 1);
          quadUV(mCeil7, P(0, ce, 0), P(L, ce, 0), P(L, ce, PIN), P(0, ce, PIN), 0, 0, L / 7, 1);
          for (let i = 0; i < nb; i++) { const u = ub + i * BAY, v = (deal2() * NV) | 0, flip = deal2() < 0.5;
            const v0 = 1 - (v + 1) / (NV + 1), v1 = 1 - v / (NV + 1);
            quadUV(mFlats, P(u, fl, 0), P(u + BAY, fl, 0), P(u + BAY, ce, 0), P(u, ce, 0), flip ? 1 : 0, v0 + 0.0004, flip ? 0 : 1, v1 - 0.0004); }
          quad(mDark, P(0, fl, 0), P(ub, fl, 0), P(ub, ce, 0), P(0, ce, 0));                                // the stairs' walls at its ends
          quad(mDark, P(L - ub, fl, 0), P(L, fl, 0), P(L, ce, 0), P(L - ub, ce, 0));
        }
        /* the void deck: its back wall in the dark, its lit ceiling, its columns */
        quad(mDark, P(0, G, -d * 0.6), P(L, G, -d * 0.6), P(L, G + SH - 0.3, -d * 0.6), P(0, G + SH - 0.3, -d * 0.6));
        quadUV(mVoidCeil, P(0, G + SH - 0.3, -d * 0.6), P(L, G + SH - 0.3, -d * 0.6), P(L, G + SH - 0.3, POU), P(0, G + SH - 0.3, POU), 0, 0, L / 5.1, (POU + d * 0.6) / 5);
        for (let cu = 2.5; cu <= L - 2.4; cu += 5.1) { const c = P(cu, 0, POU - 0.4); box(mParaIn, c[0], G + SH / 2, c[2], 0.6, SH, 0.6, ry); }
        /* the party walls out of the face as fins, every second flat, ground to roof */
        for (let i = 0; i <= nb; i += 2) { const u = ub + i * BAY;
          quadUV(sFin, P(u - 0.2, G, POU + 0.35), P(u + 0.2, G, POU + 0.35), P(u + 0.2, top + 0.6, POU + 0.35), P(u - 0.2, top + 0.6, POU + 0.35), 0, 0, 1, 1);
          quad(mDark, P(u - 0.2, G, 0), P(u - 0.2, G, POU + 0.35), P(u - 0.2, top + 0.6, POU + 0.35), P(u - 0.2, top + 0.6, 0));
          quad(mDark, P(u + 0.2, G, POU + 0.35), P(u + 0.2, G, 0), P(u + 0.2, top + 0.6, 0), P(u + 0.2, top + 0.6, POU + 0.35)); }
        /* its ends and its roof, its roof's parapet against the sky */
        quad(mDark, P(0, G, -d), P(0, G, POU), P(0, top, POU), P(0, top, -d));
        quad(mDark, P(L, G, POU), P(L, G, -d), P(L, top, -d), P(L, top, POU));
        quad(mRoofEdge, P(0, top, POU), P(L, top, POU), P(L, top, -d), P(0, top, -d));
        quadUV(sPara, P(0, top - 0.3, POU + 0.01), P(L, top - 0.3, POU + 0.01), P(L, top + 1.1, POU + 0.01), P(0, top + 1.1, POU + 0.01), 0, 0, L / 5, 1);
        /* its lift core over the roof, its motor room, and a tank */
        { const c = P(L / 2, 0, -1.2); box(mDark, c[0], top + 3.2, c[2], 4.8, 6.4, 4.6, ry); box(mRoofEdge, c[0], top + 6.5, c[2], 5.4, 0.3, 5.2, ry); }
        { const c = P(L * 0.22, 0, -d / 2); box(mDark, c[0], top + 1.6, c[2], 5, 2.2, 3.6, ry); }
      };
      slab(-128, -8, -74, -46, 37.05, PAINT.west, 7121);        // a block turned toward her, west of the one across
      slab(66, -52, 118, -20, 37.05, PAINT.east, 7122);         // and one east of it
      /* (R103, Chad, 19 Nov: "why is there a background basic hdb block that cuts into view at the back and cuts away
         again? why dont u just remove that basic looking hdb?") The next row behind (two slabs at 120 to 180 m) and the
         newer estate's four towers (150 to 207 m) are taken out: they stood across the lens's far plane (160 m, main.js),
         so as the opening film's lens turned from the sky down to the block across, their tops and ends were cut off and
         came back (a far plane is a flat wall square to the lens: a point at 170 m is behind it when looked at straight
         and in front of it near the frame's edge), and at that distance their storeys read as a plain slab. Every block
         left is checked against it (slabFar below) */
      /* her own block's corridor face below her storey (each storey's band, its lit line and the parapet) */
      for (let s = 1; s <= 7; s++) { const y = -s * 2.85;
        const zo = CORR.para - 0.075;
        quadUV(mParaHer, [CORR.x1, y - 0.3, zo], [CORR.x0, y - 0.3, zo], [CORR.x0, y + 1.0, zo], [CORR.x1, y + 1.0, zo], 0, 0, (CORR.x1 - CORR.x0) / 5, 1);
        box(mBatHer, 0, y + 2.5, CORR.para + 0.6, CORR.x1 - CORR.x0, 0.02, 0.02); }
      /* BLOCK 236 AND THE TWO BESIDE IT AS REAL ONES (v35.0, 31 Dec 2026; Chad's R363: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props", R344, R346): masters/up/e4c4/b236/b236.py, on these very lines and in these paints, every corridor one can look into, its tubes' light followed ray by ray. What
         is drawn above is laid aside once it has landed, and stays where it is if it never does; the ground, the road, the trees, the lamps, the covered walkway and her own block are as they were */
      if (ctx.props && ctx.props.place) {
        const old7 = new Set([mFlats, mCeil7, mFloor7, mBat, mPara, mParaIn, mFin, mDark, mRoofEdge, mStair, mNum, mVoidCeil, mVoidFloor, ...farPaints]);
        ctx.props.place(world, 'ph_b236', { light: ['ph_b236a', 'ph_b236b'], night: ['ph_b236an', 'ph_b236bn'], shade: 'ph_b236s', env: 'ph_b236env', sun: [0, 1, 0], power: 0.0005, top: 1.0, nightTop: 1.6,
          with: () => { const L = []; world.traverse(o => { if (o.isMesh && !o.isInstancedMesh && old7.has(o.material)) L.push(o); }); return L; }, then: (g, U) => { U.hour({ amb: [2.9, 2.45, 2.1], sun: 0, night: 5.6, lamps: 1.1 }); } });
      }
    }

    /* the glass of every window, drawn last (see-through: after the opaque) */
    function buildGlass() {
      for (const g of glass) quad(mGlassNight, [g.x0, g.y0, g.z], [g.x1, g.y0, g.z], [g.x1, g.y1, g.z], [g.x0, g.y1, g.z]);
    }

    /* ---------------------------------------------- the ground under him: her floor, the corridor 0.10 below it */
    function flatGround(x, z) { return z < FL.face * 0.5 ? FL.corr : 0; }

    const old9 = new Set([mFloor, mKitFloor, mCorrFloor, mCeil, mWall, mWallHers, mWallOut, mKitTile, mSkirt, mFrame, mGrille, mSoffit, mBatten]);      // (what the modelled flat stands in place of: laid aside when it lands, never taken out; the corridor adds its own)
    buildShell();
    buildCorridor();
    buildEstate();
    buildGlass();
    flush(world);
    /* HER FLAT AND THE CORRIDOR, AS SUCH A FLAT REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R344, R346, R363, R454): masters/up/e4c4/flat/mala.py, on these very numbers and in these paints: speckled tiles with their joints, rolled plaster with a cove under the slab, timber frames, sliding windows with their sashes and bars, curtains pushed to
       their ends, switches, the breaker box and the wires in their trunking; a kitchen one cooks in; outside a ground stone floor with its drain, the parapet under its coping, beams, battens, pipes. Its light was followed once for each lamp apart: the tubes', the flames' at her shrine, and the corridor's battens, which come in through the bars when the tube dies. The tube's own
       light says how much of it there is, on every frame (`tube9`: a flicker, the blessing). The furniture, the doors, the gate, the glass, the pictures and the plants stay his */
    const MALA9 = { tube: 1.15, altar: 1.15, batt: 1.3, out: 1.5 };      /* (held against his own pictures, tools/place/beside.sh) */ let tube9 = () => 1;
    if (ctx.props && ctx.props.place && ctx.props.has && ctx.props.has('ph_mala')) { const K9 = 'ph_mala', both = (c) => ['a', 'b'].map(q => K9 + q + c);
      ctx.props.place(world, K9, { paints: { wall: [1.15, 1.25, 1.02], ceil: [1.15, 1.22, 1.18], floor: [2.9, 3.4, 3.9], cfloor: [3.2, 3.2, 3.35], jamb: [7, 14.5, 28] }, /* (held against his own, paint by paint, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027; its light evened by tools/stage/evenlight.py) */ light: both(''), mix: both('m'), shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.6, film: 1.25, who: 0.62, lamp: 1, fog: false, boxes: [[[-0.8, -0.01, 0.18], [6.55, 2.55, 5.15], [1.0, 1.3, 2.4]], [[-26, -0.11, -1.75], [26, 2.65, 0], [-2.0, 1.4, -0.9]]],
        with: () => { const L = []; world.traverse(o => { if (o.isMesh && !o.isInstancedMesh && old9.has(o.material)) L.push(o); }); return L; },
        then: (g, U) => { let was = ''; const c = (k) => [k, k, k]; U.follow = () => { const F = MALA9, t = tube9(), sig = t.toFixed(3); if (sig === was) return; was = sig;
            U.lamps({ pages: [[c(t * F.tube), c(F.altar), c(F.batt)], [c(F.out), c(t * F.tube), c(F.altar)]], back: [[0.85 * t * F.tube + 0.15 * F.altar + 0.04, 0.85 * t * F.tube + 0.08 * F.altar + 0.045, 0.85 * t * F.tube + 0.03 * F.altar + 0.055], c(0.8 * F.out)], lit: { batt: c(1), tube: c(t), dine: c(t), altar: c(1) } }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } });
      solidBox(1.83, 1.2, 0.58, 5.635, 0.6, 9.81); solidBox(0.60, 1.2, 0.42, 6.25, 0.6, 9.31); }      // (her kitchen's counter: nobody walks through it)
    /* ================================================================ THE PEOPLE: chapter 3's machinery, copied whole
       (one skeleton and several skins a person, the takes at weights, the films' poses by the clock, the feet set down by
       their own lowest contact, the head's and the shoulders' restraint, the hands laid by numbers, the levels by the
       lens). Every one of its laws was learned on chapter 3's bodies and holds for these: see its own notes below. The
       one change (assemble.py EDITS): the bodies this chapter made are keyed p4, and the ground under them is the flat's
       (flatGround). */
    /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)
       Every body here was made for this chapter end to end (a reference on white in an A pose, Meshy at its highest
       settings, its rig with fingers, the library's takes and written ones: masters/v26.0/make.sh §1 to §3), prepped in
       real metres with its feet on the origin and its face along +z. Nobody is a block figure: a person is not drawn at
       all until its model has landed (v21.16).

       A PERSON is a group with the rig cloned into it and one mixer. Its takes all run, each at a weight; `take()` names
       the one that should be full and the rest ease out. A take may hold the body off its own origin (v25.5: measured
       per take, at its first moment), so each is brought back onto the person's spot as its weight rises. In a film a
       person is posed by the film's clock (`pose()`: the take and the moment, absolute, so a seek lands on the same
       picture: v6.4); in play the wall clock runs them.

       ONE SKELETON, SEVERAL SKINS (the tracker's §5 "The levels"). A person's file holds the body drawn from near by;
       `<key>m` and `<key>f` are the same body rebuilt lighter (Meshy's own remesh at 8,000 and 2,500 triangles, the
       rig laid on each by tools/riglod.mjs), and `<key>h` is the generator's own model with every triangle: for the two
       he speaks to face to face, and since v26.4 for the four seated masters and the woman lighting the candles (Chad, 13
       Nov 2026, of the brown hermit drawn from his 30,665-triangle body where he stood over him: "Why is the brown lersi
       so blocky here"; "30k triangles up close should never have been allowed"; and, told what a full body costs a
       phone: "Only the important people like ton, candle lighter female, seated masters, pho, and those that already are
       built this way can retain."). A crowd's driver takes none: its members never draw one.
       Each lighter or fuller skin is bound to the near body's own bones by name, so it
       wears every take and costs no skeleton; which one is drawn is chosen every frame from the lens (and so at a cut
       from the cut's own lens: v24.22), with a little slack so a person standing on a boundary does not flicker. */
    const people = [];
    /* NO SHRUNKEN COPIES OF A GENERATED BODY'S PAINT (v5.11's law, found again on 12 Nov: photographed on a phone's frame,
       every dark head on the turf was speckled white, a child's most of all). A generated body's sheet is hundreds of
       small patches packed edge to edge, each padded into its neighbours: black hair lies flush against white cloth.
       Every shrunken copy of the sheet averages one patch with the next, so a head drawn small is sampled from white
       and black mixed, along every seam of its hair. Plain sampling of the sheet itself never reaches past a texel,
       and the padding makes that texel the patch's own colour. Every body this chapter made (keys e4...), at every
       level; Chad's own models (Grandmaster Pho, the monk) are as he gave them and are not touched. */
    const NOMIP = /^p4/;
    /* v26.1 · A SHEET LAID OUT AGAIN WITH ROOM BETWEEN ITS CHARTS IS DRAWN WITH MIPMAPS (Chad, 12 Nov 2026: the faces
       "absolutely butchered", "really bad" on a 720p phone, "absolutely horrendous" on his own phone). Drawn without them, a
       face with more texels than the phone has pixels was SAMPLED: it sparkled and crawled as anything moved, and a still
       picture hides that. Every level of every body this chapter made is now baked into a sheet with a margin round each
       chart (masters/v26.0/people.sh REPAINT, tools/repaint.py), named `repainted`: such a sheet takes mipmaps and a
       little anisotropy, because averaging it can no longer bleed one chart into the next (v5.11's own answer). A sheet of
       any other name is drawn as it was. */
    /* (and A FACE BAKED ON A SHEET OF ITS OWN, `detail` (v26.3, Ton's: Chad, 13 Nov 2026, "the male character that the player
       keeps talking to, his face is too low res and compressed and blocky looking, improve it"). His full model kept the
       generator's flush charts (the repaint overlapped on its 310,000 triangles), so it was drawn without mipmaps, and from
       where he is talked to his face had three texels a pixel, sampled. His head's charts are baked by Blender into a 2048
       sheet of their own with a gutter round each (tools/rebake.py DETHANDS=0, masters/v26.3/make.sh), 1.6 times the
       texels, so it takes mipmaps as a repainted sheet does. Grandmaster Pho's own `detail` is his and is not touched) */
    /* A POSED VERTEX WITH EACH BONE'S MATRIX MADE ONCE A POSE (v26.11, FASTSKIN: the speed-ups' third, the load's own
       work). three's getVertexPosition multiplies a bone's world matrix by its inverse bind for every weight of every
       vertex it is asked for, and the chapter asks for every vertex of every body, at every moment it measures (the
       feet on the ground, the seats, the shins, the room round a body: several seconds of the load on this box). The
       product is the same sixteen numbers for every vertex of one pose, so it is made once a pose and a bone, by the
       same multiplyMatrices, and every vertex then takes three's own steps with it in the same order: the same base
       position (Mesh's, morphs and all), the same bind, the same weighted sum, the same inverse. `?opt=fastSkin:0` asks
       three every time; the proof reads every vertex of every body both ways (stage.skinProof) */
    const _svI = new THREE.Vector4(), _svW = new THREE.Vector4(), _svB = new THREE.Vector4(), _sv4 = new THREE.Vector4(), _svMats = new WeakMap();
    /* (25 Dec 2026, the older chapters' wait: THE POINT'S NUMBERS READ WHERE THEY LIE. Each of a point's eleven was fetched through three calls and written into a vector to be read out of it again: most of what a landing cost. They are read from the file's own lists now, by the library's own rule for each kind of
       number (skP a point's place, skI its bones, skW their weights), and every sum is the same sum in the same order: the same to the last bit (stage.skinProof; tools/probes/posesame.mjs). A body whose lists are of another kind is asked for as before) */
    const _svK = new WeakMap(); let _svQ = null, _svR = null;
    const skRow = (a, n) => { const D = a && a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a && a.array; if (!A || a.itemSize < n || a.isFloat16BufferAttribute) return null; const m = !a.normalized || A instanceof Float32Array ? 0 : A instanceof Uint8Array ? 255 : A instanceof Uint16Array ? 65535 : A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : -1; return m < 0 ? null : { A, st: D ? D.stride : a.itemSize, at: D ? a.offset : 0, m }; };
    function skRows(q) { const g = q.geometry, t = g.attributes, K = _svK.get(q); if (K && K.p === t.position && K.i === t.skinIndex && K.w === t.skinWeight) return K;
      const P = skRow(t.position, 3), I = skRow(t.skinIndex, 4), W = skRow(t.skinWeight, 4), N = { p: t.position, i: t.skinIndex, w: t.skinWeight, P, I, W, ok: !!(P && I && W && !I.m && W.m !== 32767 && W.m !== 127 && !(g.morphAttributes.position && q.morphTargetInfluences)) }; _svK.set(q, N); return N; }
    const skP = (K, i, c) => { if (!K.ok) return K.p.getComponent(i, c); const P = K.P, v = P.A[P.at + i * P.st + c]; return P.m ? Math.max(v / P.m, -1) : v; }, skI = (K, i, c) => K.ok ? K.I.A[K.I.at + i * K.I.st + c] : K.i.getComponent(i, c), skW = (K, i, c) => { if (!K.ok) return K.w.getComponent(i, c); const W = K.W, v = W.A[W.at + i * W.st + c]; return W.m ? v / W.m : v; };
    function skinMats(q) { _svQ = null;
      const S = q.skeleton, bones = S.bones, inv = S.boneInverses;
      let L = _svMats.get(q); if (!L || L.length !== bones.length) { L = bones.map(() => new THREE.Matrix4()); _svMats.set(q, L); }
      for (let b = 0; b < bones.length; b++) L[b].multiplyMatrices(bones[b].matrixWorld, inv[b]);
      return L;
    }
    function skinVertex(q, i, target, L) {
      if (_svQ !== q) { _svR = skRows(q); _svQ = q; } if (!_svR.ok) return skinAsked(q, i, target, L);
      const K = _svR, P = K.P, W = K.W, PA = P.A, WA = W.A, IA = K.I.A, p = P.at + i * P.st, a = W.at + i * W.st, b = K.I.at + i * K.I.st, B = q.bindMatrix.elements, V = q.bindMatrixInverse.elements; let x = PA[p], y = PA[p + 1], z = PA[p + 2]; if (P.m) { x = Math.max(x / P.m, -1); y = Math.max(y / P.m, -1); z = Math.max(z / P.m, -1); }
      const bx = B[0] * x + B[4] * y + B[8] * z + B[12], by = B[1] * x + B[5] * y + B[9] * z + B[13], bz = B[2] * x + B[6] * y + B[10] * z + B[14], bw = B[3] * x + B[7] * y + B[11] * z + B[15]; let tx = 0, ty = 0, tz = 0;
      for (let k = 0; k < 4; k++) { let w = WA[a + k]; if (w === 0) continue; if (W.m) w /= W.m; const M = L[IA[b + k]].elements; tx += (M[0] * bx + M[4] * by + M[8] * bz + M[12] * bw) * w; ty += (M[1] * bx + M[5] * by + M[9] * bz + M[13] * bw) * w; tz += (M[2] * bx + M[6] * by + M[10] * bz + M[14] * bw) * w; }
      const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); target.x = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d; target.y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d; target.z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d; return target;
    }
    function skinAsked(q, i, target, L) {
      THREE.Mesh.prototype.getVertexPosition.call(q, i, target);
      const g = q.geometry;
      _svI.fromBufferAttribute(g.attributes.skinIndex, i); _svW.fromBufferAttribute(g.attributes.skinWeight, i);
      _svB.set(target.x, target.y, target.z, 1); target.set(0, 0, 0);
      _svB.applyMatrix4(q.bindMatrix);
      for (let k = 0; k < 4; k++) { const w = _svW.getComponent(k); if (w !== 0) { const b = _svI.getComponent(k); target.addScaledVector(_sv4.copy(_svB).applyMatrix4(L[b]), w); } }
      return target.applyMatrix4(q.bindMatrixInverse);
    }
    /* (v26.11: ONCE. A body made for one film borrows the near body's sheet (addLevel), and setting it up again asked the
       chip for a second upload of the same picture with the same settings, at the film's start. A sheet this has already
       set, whose settings are still the ones it set, is left as it is: what is on the chip is what that upload would have
       put there. `?opt=sheetOnce:0` sets it again as before) */
    const SHEETED = new WeakSet();
    function sheetOf(key, t) {
      if (t.name === 'repainted' || (t.name === 'detail' && NOMIP.test(key))) {
        if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === true && t.minFilter === THREE.LinearMipmapLinearFilter && t.anisotropy === 4) return t;
        t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; SHEETED.add(t); return t; }
      if (!NOMIP.test(key)) return t;
      if (SHEETONCE && SHEETED.has(t) && t.generateMipmaps === false && t.minFilter === THREE.LinearFilter) return t;
      SHEETED.add(t);
      return noMip(THREE, t);
    }
    /* (the children's runs and their skip too: c_crowd.js) */
    const WALKS = /^(walkdance|Run_02|Run_03|Walking)$/;                                 // (the takes that travel: the dancers' walk-dance, the children's two runs)
    /* (the full model's reach was 2.7 m until 12 Nov. Photographed at 2.55 m at both levels, on a phone's frame and a
       desktop's, magnified: no difference to be seen at that distance, and the full model is 310,000 triangles. At
       2.2 m (taken up inside 2.05, let go past 2.35, measured from the lens) it is drawn where he has walked up to
       talk, which is what it was made for: the view from his place in the line, where the woman at the bench stood
       inside the old reach, went from 832,000 triangles to 563,000. It was NOT the spawn's weight, as I first wrote:
       from the spawn Ton was already outside the old reach's own taking-up (2.51 m from the lens). That was the
       sandals behind him: c_zfx.js) */
    /* (v26.1: the near body drawn to 7 m, where it was 5.4, and the mid to 14, where it was 11.5: Chad, 12 Nov 2026, "even on
       the phone, i want a higher rendering budget". Each body's paint is laid out with margins and drawn with mipmaps
       now (sheetOf, above), and the face has three times the robe's share of each sheet: where the near body hands over,
       its face is drawn at about the mid body's own detail, so nothing pops; measured on the brown hermit, 1,091 texels a
       metre on the near face and 186 on the mid's, against a phone's 166 pixels a metre of a face at 7 m) */
    const LEVELS = [['h', 2.2], ['', 7.0], ['m', 14], ['f', Infinity]];         // each skin's suffix and how far it is drawn to
    const _pv = new THREE.Vector3(), _pq = new THREE.Quaternion(), _lens = new THREE.Vector3();
    /* the soft dark under a body (a phone draws no shadows, so a contact shadow is painted: v9.3) */
    const blobTex = (() => { const [c, x] = cnv(64); const g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
      x.clearRect(0, 0, 64, 64);
      g.addColorStop(0, 'rgba(0,0,0,0.62)'); g.addColorStop(0.55, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const blobGeo = new THREE.PlaneGeometry(1, 1); blobGeo.rotateX(-Math.PI / 2);        // (dispose() finds it through the world, as it finds every geometry)
    const blobMat = B({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const blob = (parent, w = 0.85, d = 0.7) => { const m = new THREE.Mesh(blobGeo, blobMat); m.position.y = 0.014; m.scale.set(w, 1, d); m.renderOrder = 2; parent.add(m); return m; };

    /* A WALK THAT IS NOT A LOOP, MADE ONE (o.loops: { take: [from, to, blend] }). A written take (text-to-motion) starts
       from standing and stops in mid-stride: played round, it jumps at its end. So one whole cycle of it is cut out, from
       a heel's strike to the same heel's next (tools/probes/gait.mjs reads the strikes), where the pace has settled; the
       hips' travel over that cycle is taken out evenly (the group travels: WALKS, below), and over the last `blend`
       seconds every joint is eased onto what it was doing one cycle earlier, so the end IS the start. v5.20: what is
       missing is made from what the file has. */
    const _lqa = new THREE.Quaternion(), _lqb = new THREE.Quaternion();
    function loopOf(clip, t0, t1, blend) {
      const L = t1 - t0, N = Math.max(8, Math.round(L * 30)), times = new Float32Array(N + 1); let travel = null;
      for (let i = 0; i <= N; i++) times[i] = L * i / N;
      const tracks = clip.tracks.map(tr => { const n = tr.getValueSize(), it = tr.createInterpolant(new Float32Array(n)), isQ = /\.quaternion$/.test(tr.name), hip = /Hips\.position$/.test(tr.name);
        const at = (t) => Array.from(it.evaluate(Math.max(0, Math.min(clip.duration, t))));
        const a0 = hip ? at(t0) : null, a1 = hip ? at(t1) : null;
        if (hip) travel = [a1[0] - a0[0], a1[2] - a0[2]];
        const val = (t) => { const v = at(t); if (hip) { const k = (t - t0) / L; v[0] -= (a1[0] - a0[0]) * k; v[2] -= (a1[2] - a0[2]) * k; } return v; };
        const out = new Float32Array((N + 1) * n);
        for (let i = 0; i <= N; i++) { const a = val(t0 + times[i]), w = blend > 0 ? smo(c01((times[i] - (L - blend)) / blend)) : 0;
          if (w > 0) { const b = val(t0 + times[i] - L);
            if (isQ) { _lqa.fromArray(a).slerp(_lqb.fromArray(b), w).toArray(a); } else for (let k = 0; k < n; k++) a[k] += (b[k] - a[k]) * w; }
          out.set(a, i * n); }
        return new tr.constructor(tr.name, times, out); });
      const made = new THREE.AnimationClip(clip.name, L, tracks); made.travel = travel;
      return made;
    }
    /* THE CROSS-LEGGED SEAT (v26.18: Chad, 16 Nov 2026, the morning's meeting moved inside the main hall: "Grandmaster pho
       is seated inside the main hall, waiting for the player", its inside "exactly the same as the photos"; in his
       photographs 2 to 4 of it the master sits cross-legged on the dais, in white, his lower cloth smooth over both
       knees, his right hand over the front of his lap, his left in it). o.cross seats a body so, from what its own
       file has (v5.20), and it is asked for by one person only, the hall's Grandmaster Pho: the bench's is a person of
       his own and is exactly as he was. Every step was photographed in the pose lab before the next was built, and
       three first tries were refused by photograph (the tracker's log, docs/V26.18-E4C3-HALL.md):
       1. THE TAKES ARE MIXED (crossTakes). His own floor take cannot be drawn close: its robe below the waist is a
          slab with a torn notch (one tube of cloth cannot wrap two crossed legs: v24.47), and it leans back 23
          degrees. So his hips, his legs and the bones of his robe below the waist are HELD at one moment of it
          (K.low at K.at), and everything above comes from a bench take, as it moves. His spine is given the turn that
          keeps his trunk as the bench take has it IN THE WORLD (the two takes hold his hips 27 degrees apart), and
          then his trunk is stood upright and square: over the stretch named (t0 to t1) its own frame is read (his
          left, his spine's line, his front) and turned onto a trunk leaning `lean` degrees forward (measured: his
          bench rest leans 16.5 degrees forward, 5.5 to his left and is turned 8; his bench talk leans back 6).
       2. HIS ROBE IS ENDED IN A LEVEL HEM, K.hem over the cushion (crossHem): his robe below the waist is a skin of its
          own and is not drawn; of his main skin, his legs are not drawn, nor any triangle wholly under the hem (his
          arms aside); a low point of a triangle that crosses the hem is brought up onto it, where the pose has it,
          and set back through its own skinning (a point his robe's waist bone carried is given to his spine: the hem
          is of one piece with his trunk, and NO point of him is his hip bone's). An ARM is what an arm's bones carry
          AND stands within a hand's breadth of the arm's own line: the cloth that hangs from his left arm is carried
          by it too, and is cloth. Hidden by "any point the robe carries", icicles 8 cm long hung from him.
       3. THE CLOTH OVER HIS LEGS IS MADE (masters/v26.18/pho/lapcloth.py, in Blender, on his skin as the game poses
          it; K.lap its key): laid taut on a ring under the hem and on his legs, then let settle. Its top leans with
          his trunk: it is bound here to his spine and his hips, each point's share of his spine read off its height
          under the ring and its way out from his waist's middle (so nothing rides on an attribute a pack might
          drop). It takes his robe's own look (o.look, after this), so the two are one white.
       4. HIS HANDS REST ON THE CLOTH (crossHands), by numbers read off photograph 3: where each palm's middle lies,
          the way its fingers run, how far down the cloth's fall they may follow it, where its elbow stands.
       His hip joint rides K.hips over the cushion's top (the lowest of his legs 6 mm over it), and the person's
       group stands ON the cushion's top: put() him there with its height. */
    const CROSS_LOW = /^(mixamorig:?)?(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*)|(Left|Right)LegGraft\w*|Skirt\w*|Cloth\w*)\./;
    const _cxA = new THREE.Vector3(), _cxB = new THREE.Vector3();
    function crossTakes(P, animations, K) {
      const Lw = animations.find(c => c.name === K.low); if (!Lw) { console.warn(P.key + ': no take ' + K.low + ' to sit cross-legged in'); return; }
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const held = [], hipQ = new THREE.Quaternion();
      for (const t of Lw.tracks) { if (!CROSS_LOW.test(t.name)) continue; const v = Array.from(t.createInterpolant(new Float32Array(t.getValueSize())).evaluate(K.at)); held.push([t, v]); if (/Hips\.quaternion$/.test(t.name)) hipQ.fromArray(v); }
      const nk = bone('Neck'), sp = bone('Spine'), la = bone('LeftArm'), ra = bone('RightArm');
      P.group.updateWorldMatrix(true, false);
      for (const name in K.takes) { const U = animations.find(c => c.name === name), A0 = P.acts[name], F = K.takes[name];
        if (!U || !A0) { console.warn(P.key + ': no take ' + name + ' to sit cross-legged with'); continue; }
        const fix = new THREE.Quaternion();
        if (nk && sp && la && ra && P.hips && P.hips.parent) { const u = new THREE.Vector3(), s = new THREE.Vector3(), N = 9, t0 = F.t0 || 0, t1 = F.t1 != null ? F.t1 : U.duration;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          for (let i = 0; i < N; i++) { A0.time = t0 + (t1 - t0) * i / (N - 1); P.mixer.update(0); P.group.updateWorldMatrix(false, true);
            nk.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); sp.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); u.add(_cxA.sub(_cxB).normalize());
            la.getWorldPosition(_cxA); P.group.worldToLocal(_cxA); ra.getWorldPosition(_cxB); P.group.worldToLocal(_cxB); s.add(_cxA.sub(_cxB).normalize()); }
          A0.setEffectiveWeight(0);
          u.normalize(); s.addScaledVector(u, -s.dot(u)).normalize(); const f = new THREE.Vector3().crossVectors(s, u).normalize(), Ln = (F.lean || 0) * Math.PI / 180;
          const M0 = new THREE.Matrix4().makeBasis(s, u, f), M1 = new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, Math.cos(Ln), Math.sin(Ln)), new THREE.Vector3(0, -Math.sin(Ln), Math.cos(Ln)));
          const Rg = new THREE.Quaternion().setFromRotationMatrix(M1.multiply(M0.transpose())), aw = new THREE.Quaternion(), gw = new THREE.Quaternion();
          P.hips.parent.getWorldQuaternion(aw); P.group.getWorldQuaternion(gw); const c = aw.invert().multiply(gw); fix.copy(c).multiply(Rg).multiply(c.clone().invert()); }
        const tracks = U.tracks.filter(t => !CROSS_LOW.test(t.name)).map(t => t.clone());
        for (const [t, v] of held) tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v)));
        const hT = U.tracks.find(t => /Hips\.quaternion$/.test(t.name)), sT = tracks.find(t => /Spine\.quaternion$/.test(t.name));
        if (hT && sT) { const it = hT.createInterpolant(new Float32Array(4)), inv = hipQ.clone().invert(), a = new THREE.Quaternion(), b = new THREE.Quaternion(), vals = sT.values;
          /* (F.sway: on a bench his hips rock as he talks and all of him goes with them; cross-legged his seat is planted, and
             the whole of that rocking, given to his spine, swayed his trunk 15 degrees each way: so his hips' turn is taken
             only `sway` of the way from its middle over the take) */
          const mid = new THREE.Quaternion(), sway = F.sway != null ? F.sway : 1;
          if (sway < 1) { const acc = [0, 0, 0, 0], M = 24; for (let i = 0; i < M; i++) { a.fromArray(it.evaluate(U.duration * i / (M - 1))); if (i && a.x * acc[0] + a.y * acc[1] + a.z * acc[2] + a.w * acc[3] < 0) a.set(-a.x, -a.y, -a.z, -a.w); acc[0] += a.x; acc[1] += a.y; acc[2] += a.z; acc[3] += a.w; } mid.fromArray(acc).normalize(); }
          for (let i = 0; i < sT.times.length; i++) { a.fromArray(it.evaluate(sT.times[i])); if (sway < 1) a.copy(b.copy(mid).slerp(a, sway)); b.fromArray(vals, i * 4); a.multiply(b).premultiply(fix).premultiply(inv).normalize();
            if (i && (a.x * vals[i * 4 - 4] + a.y * vals[i * 4 - 3] + a.z * vals[i * 4 - 2] + a.w * vals[i * 4 - 1]) < 0) a.set(-a.x, -a.y, -a.z, -a.w);
            a.toArray(vals, i * 4); } }
        A0.stop(); P.mixer.uncacheAction(A0.getClip());
        const clip = new THREE.AnimationClip(name, U.duration, tracks), A = P.mixer.clipAction(clip); A.enabled = true; A.setEffectiveWeight(0); A.play(); P.acts[name] = A; P.w[name] = 0; }
    }
    /* (his hands on the cloth: `top` is the cloth's height under a point of his own frame) */
    function crossHands(P, spec, top) {
      const A = armsOf(P), R = {}, rep = {}; P.restHands = null; if (!A) return null;
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      for (const [sd, sg] of [['L', 1], ['R', -1]]) { const a = A[sd], sp = spec[sd]; if (!sp) continue;
        hingeOf(a, sg);
        const d = new THREE.Vector3(Math.sin(sp.yaw), 0, Math.cos(sp.yaw)), e = 0.03, x = sp.x, z = sp.z, y = top(x, z);
        if (!(y > -1)) { console.warn(P.key + ': no cloth under his ' + sd + ' hand at ' + x + ', ' + z); continue; }
        const sl = Math.max(-(sp.slope != null ? sp.slope : 0.4), Math.min(0.2, (top(x + d.x * e, z + d.z * e) - top(x - d.x * e, z - d.z * e)) / (2 * e)));
        const gx = (top(x + 0.03, z) - top(x - 0.03, z)) / 0.06, gz = (top(x, z + 0.03) - top(x, z - 0.03)) / 0.06;
        if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) { console.warn(P.key + ': the cloth ends under his ' + sd + ' hand'); continue; }
        const f = new THREE.Vector3(d.x, sl, d.z).normalize(), n = new THREE.Vector3(gx, -1, gz).normalize(); n.addScaledVector(f, -n.dot(f)).normalize();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = sp.palm != null ? sp.palm : (HM ? HM.len * 0.45 : a.palm), OFF = sp.off != null ? sp.off : (HM ? Math.max(0.015, HM.depth) : 0.022);
        const Cp = new THREE.Vector3(x, y + (sp.lift || 0), z), W = Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, -OFF);
        const Sh = loc(a.up, new THREE.Vector3()), lu = loc(a.fore, new THREE.Vector3()).distanceTo(Sh), lf = loc(a.hand, new THREE.Vector3()).distanceTo(loc(a.fore, new THREE.Vector3()));
        R[sd] = { W, pdir: new THREE.Vector3().fromArray(sp.pole).normalize(), f, n, fing: [] };
        if (sp.follow) { const fl = sp.follow.map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; }
        if (HM) { R[sd].fL = HM.fL; R[sd].nL = HM.nL; R[sd].aL = HM.aL; }
        rep[sd] = { palm: [x, +y.toFixed(3), z], wrist: W.toArray().map(q => +q.toFixed(3)), reach: +(W.distanceTo(Sh) / (lu + lf)).toFixed(3), slope: +sl.toFixed(2) }; }
      P.restHands = { how: 'lap', R, hold: spec.hold || null }; return rep;
    }
    /* (his robe's hem, cut in the pose he stands in now) */
    function crossHem(P, q, HEM) {
      const g = q.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index, n = pos.count, v = new THREE.Vector3(), bones = q.skeleton.bones;
      if (!pos || !si || !sw || !idx) return null;
      const sideB = bones.map(b => /^(mixamorig:?)?Left(Arm|ForeArm|Hand)/.test(b.name) ? 1 : (/^(mixamorig:?)?Right(Arm|ForeArm|Hand)/.test(b.name) ? 2 : 0));
      const legB = bones.map(b => /(UpLeg|Leg|Foot|Toe)/.test(b.name)), robeB = bones.map(b => /^(Skirt|Cloth)/.test(b.name)), spineI = bones.findIndex(b => /^(mixamorig:?)?Spine$/.test(b.name));
      P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const SM = skinMats(q), toG = new THREE.Matrix4().copy(P.group.matrixWorld).invert().multiply(q.matrixWorld), A = armsOf(P), w3 = new THREE.Vector3(), w4 = new THREE.Vector3(), w5 = new THREE.Vector3();
      const line = (sd) => { const a = A && A[sd]; if (!a) return null; const pts = [a.up, a.fore, a.hand].map(b => P.group.worldToLocal(b.getWorldPosition(new THREE.Vector3()))), tip = a.hand.children.find(c => c.isBone);
        if (tip) pts.push(P.group.worldToLocal(tip.getWorldPosition(new THREE.Vector3()))); return pts; };
      const LN = [null, line('L'), line('R')], RAD = [0.085, 0.085, 0.1];
      const near = (p, pts) => { if (!pts) return true; for (let k = 0; k < pts.length - 1; k++) { const a = pts[k], ab = w3.copy(pts[k + 1]).sub(a), t = c01(ab.dot(w4.copy(p).sub(a)) / ab.lengthSq()); if (w5.copy(a).addScaledVector(ab, t).distanceTo(p) < RAD[k]) return true; } return false; };
      const V = new Float32Array(n * 3), Y = new Float32Array(n), arm = new Uint8Array(n), leg = new Uint8Array(n), robe = new Uint8Array(n), below = new Uint8Array(n);
      for (let i = 0; i < n; i++) { skinVertex(q, i, v, SM); V[i * 3] = v.x; V[i * 3 + 1] = v.y; V[i * 3 + 2] = v.z; v.applyMatrix4(toG); Y[i] = v.y; const aw = [0, 0, 0]; let lw = 0, rw = 0;
        for (let c = 0; c < 4; c++) { const j = si.getComponent(i, c), w = sw.getComponent(i, c); if (sideB[j]) aw[sideB[j]] += w; else if (legB[j]) lw += w; else if (robeB[j]) rw += w; }
        const sd = aw[1] >= aw[2] ? 1 : 2; arm[i] = aw[sd] > 0.5 && near(v, LN[sd]) ? 1 : 0; leg[i] = lw > 0.5 ? 1 : 0; robe[i] = rw > 0.5 ? 1 : 0; below[i] = !arm[i] && (leg[i] || robe[i] || Y[i] < HEM) ? 1 : 0; }
      const a = idx.array, out = new a.constructor(a.length), acc = new Float64Array(n * 5); let m = 0, cut = 0;
      for (let i = 0; i < a.length; i += 3) { const T = [a[i], a[i + 1], a[i + 2]], nb = below[T[0]] + below[T[1]] + below[T[2]];
        if (nb === 3 || (leg[T[0]] && leg[T[1]] && leg[T[2]])) continue;
        out[m++] = T[0]; out[m++] = T[1]; out[m++] = T[2]; if (!nb) continue; cut++;
        for (const p of T) if (below[p]) for (const u of T) if (!below[u] && Y[u] >= HEM) { acc[p * 5] += V[u * 3]; acc[p * 5 + 1] += V[u * 3 + 1]; acc[p * 5 + 2] += V[u * 3 + 2]; acc[p * 5 + 3] += Y[u]; acc[p * 5 + 4] += 1; } }
      /* (a triangle with a low point that nothing it keeps can bring up is not drawn either: the cloth that ran from his sleeve to his robe below the waist) */
      let m2 = 0, dropped = 0; for (let i = 0; i < m; i += 3) { const T0 = out[i], T1 = out[i + 1], T2 = out[i + 2];
        if ((below[T0] && !acc[T0 * 5 + 4]) || (below[T1] && !acc[T1 * 5 + 4]) || (below[T2] && !acc[T2 * 5 + 4])) { dropped++; continue; } out[m2++] = T0; out[m2++] = T1; out[m2++] = T2; }
      const copyOf = (at) => { const c2 = new THREE.BufferAttribute(new at.array.constructor(n * at.itemSize), at.itemSize, at.normalized); for (let i = 0; i < n; i++) for (let k = 0; k < at.itemSize; k++) c2.setComponent(i, k, at.getComponent(i, k)); return c2; };
      const p2 = copyOf(pos), si2 = copyOf(si), sw2 = copyOf(sw), Mq = new THREE.Matrix4(), Mb = new THREE.Matrix4(), e = new Float64Array(16); let moved = 0, given = 0;
      for (let p = 0; p < n; p++) { const c = acc[p * 5 + 4]; if (!c) continue; const my = acc[p * 5 + 3] / c, k = c01((HEM - Y[p]) / Math.max(1e-6, my - Y[p]));
        v.set(V[p * 3] + (acc[p * 5] / c - V[p * 3]) * k, V[p * 3 + 1] + (acc[p * 5 + 1] / c - V[p * 3 + 1]) * k, V[p * 3 + 2] + (acc[p * 5 + 2] / c - V[p * 3 + 2]) * k);
        e.fill(0);
        if (robe[p] && spineI >= 0) { const E0 = SM[spineI].elements; for (let x = 0; x < 16; x++) e[x] = E0[x]; si2.setXYZW(p, spineI, 0, 0, 0); sw2.setXYZW(p, 1, 0, 0, 0); given++; }
        else for (let c2 = 0; c2 < 4; c2++) { const w = sw.getComponent(p, c2); if (!w) continue; const E0 = SM[si.getComponent(p, c2)].elements; for (let x = 0; x < 16; x++) e[x] += E0[x] * w; }
        Mb.fromArray(e); Mq.copy(q.bindMatrixInverse).multiply(Mb).multiply(q.bindMatrix).invert(); v.applyMatrix4(Mq); p2.setXYZ(p, v.x, v.y, v.z); moved++; }
      const g2 = new THREE.BufferGeometry(); for (const k in g.attributes) g2.setAttribute(k, k === 'position' ? p2 : (k === 'skinIndex' ? si2 : (k === 'skinWeight' ? sw2 : g.attributes[k])));
      g2.setIndex(new THREE.BufferAttribute(out.slice(0, m2), 1)); g2.boundingSphere = g.boundingSphere; g2.boundingBox = g.boundingBox; q.geometry = g2;
      return { drawn: m2 / 3, of: a.length / 3, crossing: cut, moved, given, dropped };
    }
    function crossDress(P, K, lap) {
      const skins = P.lv[1], bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const spine = bone('Spine'), rest = K.ref[0]; if (!skins || !spine || !P.hips || !P.acts[rest]) { console.warn(P.key + ': cannot be seated cross-legged (no skin, spine, hips or rest)'); return; }
      const rep = P.crossRep = {};
      /* (his rest, as he will sit in it) */
      for (const k in P.acts) { P.w[k] = k === rest ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); }
      P.acts[rest].time = K.ref[1]; personSettle(P); P.mixer.update(0); P.group.updateWorldMatrix(true, true); P.group.updateMatrixWorld(true);
      const robe = skins.find(q => /\(both sides\)$/.test([].concat(q.material)[0].name)), main = skins.find(q => !/\)$/.test([].concat(q.material)[0].name));
      if (robe) { if (robe.parent) robe.parent.remove(robe); skins.splice(skins.indexOf(robe), 1); }
      /* (the cloth: its points in his own frame, in metres, whatever the pack did to the file's numbers) */
      let top = () => -Infinity;
      /* (HIS BEADS: Chad, 16 Nov 2026, of this seat: "The beads get cut off". His two black strands close in a V on his
         robe below the waist, which is not drawn here: so the cloth's file carries them on again from the hem, his own
         beads laid over the cloth in a hanging loop (masters/v26.18/pho/beadtail.py: a mesh named 'beads', its points
         in his own frame, its coordinates his body sheet's). It is drawn with his body's own material and bound as the
         cloth is; a hand rests on the cloth, so the beads are not part of `top`.) */
      if (lap) { let src = null, beads = null; lap.scene.updateMatrixWorld(true);
        lap.scene.traverse(q => { if (!q.isMesh) return; if (/beads/i.test(q.name) || (q.parent && /beads/i.test(q.parent.name))) beads = beads || q; else src = src || q; });
        const C = 0.015, cells = new Map(), gI = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), inv = [spine, P.hips].map(b => new THREE.Matrix4().multiplyMatrices(gI, b.matrixWorld).invert());
        for (const [from, material, name] of [[src, src && src.material, 'lap'], [beads, main && [].concat(main.material)[0], 'beads']]) { if (!from || !material || (name === 'beads' && !P.lap)) continue;
          const g0 = from.geometry, p0 = g0.attributes.position, n0 = g0.attributes.normal, n = p0.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4);
          const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(from.matrixWorld);
          for (let i = 0; i < n; i++) { v.fromBufferAttribute(p0, i).applyMatrix4(from.matrixWorld); pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
            if (name === 'lap') { const ck = Math.round(v.x / C) * 4096 + Math.round(v.z / C), cy = cells.get(ck); if (cy === undefined || v.y > cy) cells.set(ck, v.y); }
            const w = smo(c01((v.y - (K.ringY - K.reach)) / K.reach)) * (1 - smo(c01((Math.hypot(v.x - K.middle[0], v.z - K.middle[1]) - 0.2) / 0.1)));
            si[i * 4 + 1] = 1; sw[i * 4] = w; sw[i * 4 + 1] = 1 - w;
            if (n0) { v.fromBufferAttribute(n0, i).applyMatrix3(nm).normalize(); nor[i * 3] = v.x; nor[i * 3 + 1] = v.y; nor[i * 3 + 2] = v.z; } }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); if (n0) g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
          if (g0.attributes.uv) g.setAttribute('uv', g0.attributes.uv); g.setIndex(g0.index); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
          if (!n0) g.computeVertexNormals();
          const mesh = new THREE.SkinnedMesh(g, material); mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.name = name;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton([spine, P.hips], inv.map(m4 => m4.clone())), new THREE.Matrix4()); skins.push(mesh); P[name] = mesh;
          rep[name] = { points: n, triangles: g0.index ? g0.index.count / 3 : n / 3 }; }
        if (P.lap) top = (x, z) => { const a = Math.round(x / C), b = Math.round(z / C); let best = -Infinity; for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const y = cells.get((a + dx) * 4096 + (b + dz)); if (y !== undefined && y > best) best = y; } return best; }; }
      else console.warn(P.key + ': the cloth over his legs has not landed: he is drawn without it');
      P.crossTop = top;
      if (K.hands && P.lap) { rep.hands = crossHands(P, K.hands, top); if (P.restHands) restHandsLay(P); P.group.updateWorldMatrix(true, true); }
      if (main && K.hem != null) rep.hem = crossHem(P, main, K.hem);
      armsBack(P); P.cross = K;
    }
    function mkPerson(key, x, z, ry, o = {}) {
      const P = { key, o, group: new THREE.Group(), ready: false, acts: {}, w: {}, off: {}, offY: {}, cur: o.take || 'Idle_3', fade: 0.4, win: o.win || null,
                  mixer: null, model: null, head: null, hips: null, bone: {}, lv: [null, null, null, null], lvNow: -1, force: null, members: [],
                  hidden: !!o.hidden, driver: !!o.driver, filmT: null, rate: o.rate || 1, phase: o.phase || 0, clock: (o.phase || 0) * 10, then: [],
                  span: null, gaze: null, gazeK: 0, rest: { take: o.take || 'Idle_3', win: o.win ? Object.assign({}, o.win) : null }, talkTake: o.talk || null, actN: 0 };
      P.group.position.set(x, o.y || 0, z); P.group.rotation.y = ry; P.group.visible = false; (o.parent || world).add(P.group);
      people.push(P);
      if (!have(key)) { waiting.add(key); return P; }
      if (o.cross && o.cross.lap && !have(o.cross.lap)) waiting.add(o.cross.lap);
      (o.cross && o.cross.lap && have(o.cross.lap) ? Promise.all([parseOnce(key), parseOnce(o.cross.lap)]).then(([body, lap]) => { P.lapSrc = lap; return body; }) : parseOnce(key)).then(({ scene: src, animations }) => {
        if (!alive) return;
        const m = cloneSkinned(src), skins = [];
        m.traverse(q => {
          if (q.isSkinnedMesh) { q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; skins.push(q); }
          if (q.isBone) { P.bone[q.name] = q; lazyRot(q); if (/^(mixamorig:?)?Head$/.test(q.name)) P.head = q; if (/^(mixamorig:?)?Hips$/.test(q.name)) P.hips = q; }
        });
        if (o.s) m.scale.multiplyScalar(o.s);
        for (const q of skins) for (const mm of [].concat(q.material)) if (mm && mm.map) sheetOf(key, mm.map);
        P.group.add(m); P.model = m; P.lv[1] = skins;
        P.mixer = new THREE.AnimationMixer(m);
        for (const clip0 of animations) {
          let clip = clip0;
          if (o.loops && o.loops[clip0.name]) clip = loopOf(clip0, o.loops[clip0.name][0], o.loops[clip0.name][1], o.loops[clip0.name][2]);
          /* a walk is walked ON THE SPOT here: the group is what travels (so a path is a path), and the take's own
             travel over the ground is taken out of its hips (their sway and their rise kept) */
          if (WALKS.test(clip.name)) { if (clip === clip0) clip = clip0.clone(); const tr0 = clip.tracks.find(t => /Hips\.position$/.test(t.name));
            if (tr0) { const v = tr0.values, n = v.length / 3, x0 = v[0], z0 = v[2], x1 = v[(n - 1) * 3], z1 = v[(n - 1) * 3 + 2];
              for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 0; v[i * 3] -= (x1 - x0) * k; v[i * 3 + 2] -= (z1 - z0) * k; }
              /* (what was taken out, over the take's length, in the hips' own frame: a loop cut from a longer take has
                 handed on its share. A take that really travels is paced by this, exactly: `pace`, below) */
              (P.travel = P.travel || {})[clip.name] = [(clip.travel ? clip.travel[0] : 0) + (x1 - x0), (clip.travel ? clip.travel[1] : 0) + (z1 - z0)]; } }
          const a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[clip.name] = a; P.w[clip.name] = 0;
        }
        /* A TAKE MADE FROM TWO (o.mix: [[name, upper, lower, at]]): the upper body of one take on the legs of another, held
           at one of its moments. Two of the written takes are right above the waist and wrong below it (the arms rising
           wide of photograph 12 kneel with the shins in the air: the tracker's §5), and a body's own grounded kneel is
           already in its file (v5.20: what is missing is made from what the file has). Hips and legs from `lower` at
           `at` seconds, held; everything above from `upper`, as it moves */
        if (o.mix) for (const [name, up, low, at] of o.mix) { const U = animations.find(c => c.name === up), L = animations.find(c => c.name === low);
          if (!U || !L) { console.warn(key + ': no take to mix ' + name + ' from (' + up + ', ' + low + ')'); continue; }
          const LOWER = /^(Hips|(Left|Right)(UpLeg|Leg|Foot|Toe\w*))\./, tracks = U.tracks.filter(t => !LOWER.test(t.name)).map(t => t.clone());
          for (const t of L.tracks) { if (!LOWER.test(t.name)) continue; const n = t.getValueSize(), T = t.times; let i = 0; while (i < T.length - 1 && T[i + 1] <= (at || 0)) i++;
            const v = Array.from(t.values.slice(i * n, i * n + n)); tracks.push(new t.constructor(t.name, [0, U.duration], v.concat(v))); }
          const clip = new THREE.AnimationClip(name, U.duration, tracks), a = P.mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(0); a.play(); P.acts[name] = a; P.w[name] = 0; }
        if (o.cross) crossTakes(P, animations, o.cross);
        /* where each take holds the hips at its first moment (or at its window's start), from the person's own spot */
        if (P.hips) { const base = {};
          for (const name in P.acts) { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.group.updateWorldMatrix(true, true);
            P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); base[name] = [_pv.x, _pv.z, _pv.y]; }
          const ref = o.centre ? [0, 0] : (base[o.ref || 'Idle_3'] || [0, 0]);    // centre: the hips themselves on the spot (a sitter on his seat)
          for (const name in base) P.off[name] = (o.keepOff && o.keepOff.test(name)) ? [0, 0] : [base[name][0] - ref[0], base[name][1] - ref[1]];
          /* A SITTER'S SEAT (o.seat: { y: the seat's top, over: how far the hips ride above it, takes: which takes sit }):
             every sitting take holds the hips at its own height (measured: Grandmaster Pho's talk sits 3 cm lower than
             his rest), so each is brought to the one height the seat asks for, and changing take never lifts him off
             it or sinks him through it (v16.8) */
          if (o.seat) for (const name in base) if (!o.seat.takes || o.seat.takes.test(name)) P.offY[name] = base[name][2] - (o.seat.y + (o.seat.over != null ? o.seat.over : 0.1)); }
        /* SEATED BY HIS OWN BODY (Chad, 12 Nov 2026, of the monks: "their body is clipping through the seats"; v16.8: a
           sitter is seated on his posed skin). A hip joint held a fixed way over a seat seats nobody: where a rig's hip
           joints ride in its body is the rig's own (Chad's monk's sit 17 cm over his knees in every seated take he
           has, Grandmaster Pho's 6: tools/probes/sitread.mjs), and so is how long its legs are. The three monks sat
           with their hips at the middle of a chair 0.93 m deep, their shins coming down through its seat and their
           soles a hand's length under the ground. Two ways, each read from the take posed at its window's start:
           o.seat.legs ({ edge, r, apron, sole }): a man on a CHAIR. He is set down by his SOLES (the lowest of what
             rides his feet stands `sole` from the ground: a seated man's feet reach the floor, whatever the seat),
             and brought forward until his SHINS (knee joint to ankle joint, read at the seat's top and at the foot of
             its apron) stand a calf's half-thickness `r` past the seat's front face, `edge` ahead of his spot. What
             is drawn of a robe below his thighs lies in the seat, as cloth does.
           o.seat.floor ({ sink }): a man sitting CROSS-LEGGED on a seat's top, in a take made for the floor: the
             lowest of all his skin (its second hundredth: the crossed ankles go under, as episode 3's cushion has
             them) is set `sink` into the seat's top.
           (updateMatrixWorld, not updateWorldMatrix: only the former is a skinned mesh's own, and it is there that
           the matrix a posed point is brought back through is made again. Without it every point came back in the
           world's frame and was moved by the group once more: a first build of this seated the monks metres from their
           chairs, caught by the boot check's printed numbers) */
        if (P.hips && o.seat && (o.seat.legs || o.seat.floor || o.seat.down) && skins[0] && skins[0].skeleton) for (const name in P.acts) { if (o.seat.takes && !o.seat.takes.test(name)) continue;
          for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
          P.acts[name].time = P.win && P.win[name] ? P.win[name][0] : 0; P.mixer.update(0); P.model.position.set(0, 0, 0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
          const ys = [], feet = []; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();      // (25 Dec 2026: his own place turned round once, not once a point: the same each time)
          for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
            const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name));
            const SM = FASTSKIN ? skinMats(q) : null;
            if (o.seat.down && !o.seat.floor) { ys.length += pos.count; continue; } const K9 = skRows(q);      // (set down on his seat by seatDown, who reads him himself: here only how many points he has is asked)
            for (let i = 0; i < pos.count; i++) { if (SM) skinVertex(q, i, _pv, SM); else q.getVertexPosition(i, _pv); _pv.applyMatrix4(q.matrixWorld).applyMatrix4(gInv); ys.push(_pv.y);
              let fw = 0; for (let c = 0; c < 4; c++) if (foot[skI(K9, i, c)]) fw += skW(K9, i, c); if (fw >= 0.5) feet.push(_pv.y); } }
          if (ys.length < 30) { console.warn(key + ': too little skin to seat him by'); continue; }
          /* (his spot in the model's own frame: what `centre` or `ref` set for this take) */
          const oz = P.off[name] ? P.off[name][1] : 0, rec = {}; let lift = 0, fwd = 0;
          if (o.seat.floor) { ys.sort((u, v2) => u - v2); const low = ys[Math.floor(ys.length * 0.02)]; lift = (o.seat.y - (o.seat.floor.sink != null ? o.seat.floor.sink : 0.01)) - low; rec.low = +low.toFixed(3); }
          else if (o.seat.down) { const keepLegs = P.restLegs, r = seatDown(P, name, o.seat, skins); if (!r) { P.restLegs = keepLegs; continue; }
            P.restLegs = keepLegs && name !== (o.take || 'Idle_3') ? keepLegs : r.legs; P.offY[name] = -r.lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - r.fwd];
            (P.seated = P.seated || {})[name] = r.rep; continue; }
          else { const K = o.seat.legs, bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
            if (!feet.length) { console.warn(key + ': nothing rides his feet to set him down by'); continue; }
            let sole = Infinity; for (const y of feet) if (y < sole) sole = y;
            lift = (K.sole != null ? K.sole : -0.005) - sole;
            let back = Infinity, thigh = Infinity;
            for (const sd of ['Left', 'Right']) { const kn = bone(sd + 'Leg'), an = bone(sd + 'Foot'); if (!kn || !an) continue;
              kn.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ky = _pv.y + lift, kz = _pv.z - oz;
              an.getWorldPosition(_pv); P.group.worldToLocal(_pv); const ay = _pv.y + lift, az = _pv.z - oz;
              P.hips.getWorldPosition(_pv); P.group.worldToLocal(_pv); thigh = Math.min(thigh, (ky + _pv.y + lift) / 2 - o.seat.y);
              for (const h of [o.seat.y, o.seat.y - (K.apron != null ? K.apron : 0.14)]) { const t = ky > ay ? Math.max(0, Math.min(1, (ky - h) / (ky - ay))) : 0; back = Math.min(back, kz + t * (az - kz)); } }
            if (!(back < Infinity)) { console.warn(key + ': no knees and ankles to seat him by'); continue; }
            fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
            rec.sole = +sole.toFixed(3); rec.back = +back.toFixed(3); rec.thigh = +thigh.toFixed(3);
            /* (a thigh's own half-thickness is some 8 cm: an axis nearer the seat than 4 is a body in the wood) */
            if (thigh < 0.04) console.warn(key + ': set down by his soles, his thighs lie in the seat (their axis ' + (thigh * 100).toFixed(0) + ' cm over it): this seat is too high for this take'); }
          if (!(Math.abs(lift) < 0.8) || fwd > 0.45) { console.warn(key + ': the seat read from his body is not a seat (up ' + lift.toFixed(2) + ' m, forward ' + fwd.toFixed(2) + ' m): left on his hips'); continue; }
          P.offY[name] = -lift; P.off[name] = [P.off[name] ? P.off[name][0] : 0, oz - fwd];
          rec.lift = +lift.toFixed(3); rec.fwd = +fwd.toFixed(3); (P.seated = P.seated || {})[name] = rec; }
        /* FEET ON THE GROUND (Chad, 13 Nov 2026: "You didn't notice many masters have their feet sunk clipping into the
           ground?"). A take holds a body at its own height, and a take made on another body (the library's, a written
           one) keeps that body's hips: on legs of another length the soles go under the ground. Measured by
           tools/probes/feetscan.mjs at the morning's start: 57 of 67 people had a foot more than a centimetre under
           the turf, the standing cast 3 to 6 cm, the crowd to 6. So every take that does not sit is set down by the
           body's own lowest contact over the part of it that is played (its window, or the whole take): a STANDING
           take by its soles (what rides the feet), a LOW one (a kneel, a bow to the ground: the hips at under 0.75 of
           their standing height, so a man kneeling upright counts) by the lowest of all its skin. It is set GROUND_SOLE into the ground under the
           person's spot (a body sinks a little into what it rests on, v9.3). This is the measure SINK and the dancers'
           o.sink took by hand, each once on one body, and it replaces them where it is made (groundTakes, below) */
        if (P.hips && o.seat && o.seat.rise && skins[0] && skins[0].skeleton) riseCurve(P, o.seat.rise, skins);
        if (P.hips && skins[0] && skins[0].skeleton) groundTakes(P, skins);
        if (o.headDamp) headDampInit(P);
        if (o.shoulders !== null) shouldersInit(P);
        if (o.upright) uprightInit(P);
        if (o.armRest) armRestInit(P);
        if (o.knees) kneesInit(P);
        if (o.armOut) armOutInit(P);
        /* THE GROUND A WALK OR A RUN COVERS IN A SECOND (o.pace: asked for by whoever moves the group, who drives the take's
           rate from the ground covered: v7.1). The library's walks and runs come on the spot (their hips travel nowhere:
           measured, a few millimetres a second), so the pace is read from the foot that is down: under a body that stays
           where it is, a planted foot goes back at the pace the body would go forward. Each foot at thirty-two moments of
           the take, in the person's own frame; a foot is down while it is within 3.5 cm of the lowest either reaches.
           A TAKE THAT TRAVELS (the dancers' written walk: nine tenths of a metre in the two seconds kept of it) is not read that way: its pace is the
           travel taken out of its hips over its length, exactly, and `heading` the way that travel went from the body's
           own front (this walk goes 21 degrees to her left). Moved at that pace along that line, the hips do over the
           ground just what the take had them do, and a planted foot stays where it was planted. Read from the foot
           that is down, this slow walk gave half its pace (0.21 m a second for 0.46: the foot is flat while the body
           waits over it, and the body's advance comes as the heel lifts), and the file crossed with every foot
           sliding back a hand's length a step: measured in the game on 12 Nov, a planted foot 17 cm in one stance */
        if (o.pace) { const LF = P.bone.LeftFoot || P.bone['mixamorig:LeftFoot'], RF = P.bone.RightFoot || P.bone['mixamorig:RightFoot'];
          if (LF && RF) for (const name in P.acts) { if (!WALKS.test(name)) continue;
            const A = P.acts[name], d = A.getClip().duration, N = 32, F = [[], []];
            const tv = P.travel && P.travel[name];
            if (tv && P.hips && P.hips.parent) { const par = P.hips.parent; P.group.updateWorldMatrix(true, true);
              _pv.set(tv[0], 0, tv[1]); par.localToWorld(_pv); P.group.worldToLocal(_pv); const ax = _pv.x, az = _pv.z;
              _pv.set(0, 0, 0); par.localToWorld(_pv); P.group.worldToLocal(_pv);
              const dx = ax - _pv.x, dz = az - _pv.z, sp = Math.hypot(dx, dz) / d;
              if (sp > 0.05) { (P.pace = P.pace || {})[name] = sp; (P.heading = P.heading || {})[name] = Math.atan2(dx, dz); continue; } }
            for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
            for (let i = 0; i <= N; i++) { A.time = Math.min(d - 1e-4, d * i / N); P.mixer.update(0); P.group.updateWorldMatrix(true, true);
              [LF, RF].forEach((b, j) => { b.getWorldPosition(_pv); P.group.worldToLocal(_pv); F[j].push([_pv.y, _pv.z]); }); }
            let lo = Infinity; for (const f of F) for (const q of f) lo = Math.min(lo, q[0]);
            let back = 0, n = 0; for (const f of F) for (let i = 0; i < N; i++) if (f[i][0] < lo + 0.035 && f[i + 1][0] < lo + 0.035) { back += f[i][1] - f[i + 1][1]; n++; }
            if (n > 2 && back > 0) (P.pace = P.pace || {})[name] = back / (n * d / N); } }
        if (!P.acts[P.cur]) { console.warn(key + ' has no take ' + P.cur + ' (it has: ' + Object.keys(P.acts).join(', ') + ')'); P.cur = Object.keys(P.acts)[0]; }
        for (const k in P.acts) { P.w[k] = k === P.cur ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); P.acts[k].time = (P.phase * P.acts[k].getClip().duration) % P.acts[k].getClip().duration; }
        /* (for a look: which way the face looks, from the head's BIND turn, never from the bone's own axes: v6.8. Every
           body here is prepped with its face along +z in its bind pose, so the head's turn since its bind, applied to
           +z, is the face's direction now) */
        if (P.head && skins[0] && skins[0].skeleton) { const sk = skins[0].skeleton, bi = sk.bones.indexOf(P.head);
          if (bi >= 0) { const bm = new THREE.Matrix4().copy(sk.boneInverses[bi]).invert().premultiply(skins[0].bindMatrix);
            P.headRest = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bm)).invert(); } }
        P.ready = true; P.group.visible = !P.hidden && !P.driver;
        if (!P.driver && !o.noBlob) P.blob = blob(P.group, o.blobW || 0.85, o.blobD || 0.7);
        personSettle(P); windowTime(P); P.mixer.update(0);
        if (o.cross) { crossDress(P, o.cross, P.lapSrc || null); personSettle(P); windowTime(P); P.mixer.update(0); }
        if (o.handsOn) restHands(P, o.handsOn);
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, 1);
        if (o.look) o.look(m);
        if (o.skins !== false) for (const i of [0, 2, 3]) if (i || (!P.driver && !o.fullFilm)) addLevel(P, i);
        if (o.fullFilm && have(P.key + LEVELS[0][0])) parseOnce(P.key + LEVELS[0][0]).catch(() => {});
        const L = P.then; P.then = []; for (const f of L) f(P);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      return P;
    }
    /* one more skin of a person, bound to the bones the near body already has */
    function addLevel(P, i) {
      const named = P.o.skins && P.o.skins[i], key = named || (P.o.skins ? null : P.key + LEVELS[i][0]);
      if (!key) return;
      if (!have(key)) { if (i !== 0 || named) waiting.add(key); return; }
      (i === 0 && FACES44 && /hf$/.test(key) ? FACES44.turn(P, () => parseOnce(key)) : parseOnce(key)).then((r) => (i === 0 && ctx.faces && ctx.faces.opened ? ctx.faces.opened(r, (d) => { parsePend += d; }) : r)).then(({ scene: src, kept = null }) => {
        if (!alive || !P.model) return;
        const made = [];
        src.traverse(sm => { if (!sm.isSkinnedMesh) return;
          const bones = sm.skeleton.bones.map(b => P.bone[b.name]);
          if (bones.some(b => !b)) { console.warn(key + ': a bone of it is not on ' + P.key); return; }
          let mat = sm.material;
          if (!mat.map) { let near = null; for (const q of P.lv[1]) for (const nm of [].concat(q.material)) if (nm.name === mat.name) near = nm; if (near) mat = near; }
          if (mat.map) sheetOf(P.key, mat.map);
          const mesh = P.o.twin && i === 0 ? ctx.faces.twin(THREE, sm, mat, (g, m) => { owned.push(g); mats.push(m); }) : new THREE.SkinnedMesh(sm.geometry, mat); if (sm.morphTargetDictionary) { mesh.morphTargetDictionary = { ...sm.morphTargetDictionary }; Object.assign(mesh.userData, sm.userData); }
          else if (kept && mat.name === 'face') { mesh.morphTargetDictionary = Object.fromEntries(kept.names.map((k, j) => [k, j])); mesh.morphTargetInfluences = kept.names.map(() => 0); Object.assign(mesh.userData, sm.userData); mesh.userData.fxL = kept.L; }
          mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; mesh.visible = false;
          P.model.add(mesh); mesh.bind(new THREE.Skeleton(bones, sm.skeleton.boneInverses), sm.bindMatrix); made.push(mesh); });
        if (!made.length) return;
        P.lv[i] = made; P.lvNow = -1;
        if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
        for (const M0 of P.members) memberSkin(M0, i);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }
    /* (v26.8, Chad, 13 Nov 2026, of the woman raising her bai sri to the brown hermit, with my picture of it: "look at how
       bad and blocky the arms look , are these the full res models?"; they were not, and his answer to the two who go up:
       "Yes, full models", for those close film shots only) A FULL BODY FOR ONE FILM (o.fullFilm): read with the chapter, so
       nothing is decoded while the world is on screen, but laid on the bones only when the film that brings it close
       begins, and given back when it ends (its buffers and its own sheets out of the phone's graphics memory: about 50 MB
       each, v26.5's measure). The film first shows it after a black (the festival's second half begins under the cut's
       black), so its upload is never on screen. A sheet the full body borrows from the near one is not given back */
    function fullOn(P) { if (P && P.o.fullFilm && !P.lv[0]) whenReady(P, () => { if (!P.lv[0]) addLevel(P, 0); }); }
    /* (v26.11: AND NOTHING ANOTHER BODY DRAWS. A full body is read once a file and shared (parseOnce), so the film's two
       share their shapes and sheets with whoever else wears the same body at full detail all chapter (a man of the
       waiting line wears the second one's, e4devc): given back as the film ended, they were taken off the chip under him
       too, and put back on it, on screen, the next time the player walked up to him. What any other body draws, at any
       level, is kept now, as the near body's own always was; what is this body's alone is given back as before. Nothing
       drawn changes. `?opt=keepShared:0` gives everything back as before) */
    function fullOff(P) {
      if (!P || !P.o.fullFilm || !P.lv[0]) return;
      const near = new Set(); for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) near.add(mt);
      const keep = new Set();
      if (KEEPSHARED) for (const Q of people) if (Q !== P) for (const L of Q.lv) if (L) for (const q of L) {
        keep.add(q.geometry); for (const mt of [].concat(q.material)) { keep.add(mt); for (const k in mt) { const v = mt[k]; if (v && v.isTexture) keep.add(v); } } }
      for (const m of P.lv[0]) { P.model.remove(m); if (!keep.has(m.geometry)) m.geometry.dispose();
        for (const mt of [].concat(m.material)) if (!near.has(mt) && !keep.has(mt)) for (const k in mt) { const v = mt[k]; if (v && v.isTexture && !keep.has(v)) v.dispose(); } }
      P.lv[0] = null; P.lvNow = -1;
      /* (and the cull's list of the body's meshes read again without them: v26.8, the engine gives a re-registered
         body its own masks back first) */
      if (ctx.cullBySphere && !P.driver) ctx.cullBySphere(P.group, 0, 0.9, 0, 1.9);
    }
    const whenReady = (P, fn) => { if (!P) return; if (P.ready) fn(P); else P.then.push(fn); };
    /* the model slid so the body stands on the person's spot whatever its takes' own offsets, by their weights */
    /* (and set down: two written takes hold the whole body a few centimetres over the ground, measured on a devotee) */
    const SINK = { prostrate: 0.046, offer: 0.049 };
    /* FEET ON THE GROUND, read (mkPerson, above). For each take a body has that does not sit: the lowest of what touches
       the ground over the part of it that is played, and the height that sets that GROUND_SOLE under the person's spot
       (P.offY, with P.grounded saying it was read; P.groundRep keeps what was read, for a probe: feet, all, hips as a
       share of their standing height, low, off). The skin is read where it stands furthest out: of each bone's share of
       it, the points furthest along 64 ways (the feet's) or 14 (the rest's), because the lowest point of a posed body is
       one of its outermost, so a body is read at a thousand points and not at its tens of thousands, each exactly posed
       (getVertexPosition), at GROUND_N moments of a window or GROUND_NW of a whole take. Bodies of one file wearing a
       take in one window share a reading (groundMemo): a crowd of drivers costs it once */
    const GROUND_SOLE = -0.003, GROUND_N = 8, GROUND_NW = 12, GROUND_LOW = 0.75, groundMemo = new Map(), groundPts = new Map();
    const _grV = new THREE.Vector3(), _grI = new THREE.Matrix4(), _grM = new THREE.Matrix4();
    function sphereDirs(n) { const out = [], g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = g * i; out.push([Math.cos(a) * r, y, Math.sin(a) * r]); } return out; }
    const DIRS_FOOT = sphereDirs(64), DIRS_BODY = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat([-1, 1].flatMap(x => [-1, 1].flatMap(y => [-1, 1].map(z => [x / Math.sqrt(3), y / Math.sqrt(3), z / Math.sqrt(3)])))), DIRS_F = Float64Array.from(DIRS_FOOT.flat()), DIRS_B = Float64Array.from(DIRS_BODY.flat());      // (the same ways, one number after another)
    function groundPoints(P, skins) {
      if (groundPts.has(P.key)) return groundPts.get(P.key);
      /* (each point is kept as WHICH skin and which of its vertices, never the skin itself: every person of one file shares
         this list, and read through the first one's mesh, a crowd's driver was read in somebody else's pose: v26.2) */
      const out = { foot: [], body: [] };
      for (let si0 = 0; si0 < skins.length; si0++) { const q = skins[si0], pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const foot = q.skeleton.bones.map(b => /^(mixamorig:?)?(Left|Right)(Foot|Toe\w*)$/.test(b.name)), best = new Map(), K = skRows(q); let lk = -9, B = null;
        for (let i = 0; i < pos.count; i++) { let bj = -1, bw = -1, fw = 0;
          for (let c = 0; c < 4; c++) { const w = skW(K, i, c), j = skI(K, i, c); if (w > bw) { bw = w; bj = j; } if (foot[j]) fw += w; }
          const isF = fw >= 0.5, key2 = bj * 2 + (isF ? 1 : 0), D = isF ? DIRS_F : DIRS_B;
          if (key2 !== lk) { lk = key2; B = best.get(key2); if (!B) best.set(key2, B = { f: isF, v: new Float64Array(D.length / 3).fill(-Infinity), i: new Int32Array(D.length / 3).fill(-1) }); }
          const x = skP(K, i, 0), y = skP(K, i, 1), z = skP(K, i, 2), Bv = B.v, Bi = B.i;
          for (let d = 0, e = 0; d < Bv.length; d++, e += 3) { const u = x * D[e] + y * D[e + 1] + z * D[e + 2]; if (u > Bv[d]) { Bv[d] = u; Bi[d] = i; } } }
        for (const B of best.values()) { const seen = new Set(); for (const i of B.i) if (i >= 0 && !seen.has(i)) { seen.add(i); (B.f ? out.foot : out.body).push([si0, i]); } } }
      groundPts.set(P.key, out); return out;
    }
    function groundTakes(P, skins) {
      const o = P.o, seatT = (nm) => !!o.seat && (!o.seat.takes || o.seat.takes.test(nm));
      const sk = skins[0].skeleton, hi = sk.bones.indexOf(P.hips); if (hi < 0) return;
      P.model.position.set(0, 0, 0);
      const poseAt = (A, t) => { A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true); _grI.copy(P.group.matrixWorld).invert(); };
      const only = (name) => { for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0); };
      const momentsOf = (name) => { const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], N = W ? GROUND_N : GROUND_NW, ts = [];
        for (let i = 0; i < N; i++) ts.push(W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : Math.min(d - 1e-3, d * i / (N - 1)));
        return ts; };
      /* (the hips' standing height: the highest they stand in any of this body's takes that do not sit. Read from the
         bind pose it came out at 2 to 15 cm on these files, and every take was left as it was: v26.2's first build) */
      let standH = groundPts.has(P.key + '|H') ? groundPts.get(P.key + '|H') : -Infinity;
      if (!(standH > -Infinity)) { for (const name in P.acts) { if (seatT(name)) continue; only(name);
          for (const t of momentsOf(name)) { poseAt(P.acts[name], t); standH = Math.max(standH, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); } }
        groundPts.set(P.key + '|H', standH); }
      if (!(standH > 0.3)) { if (standH > -Infinity) console.warn(P.key + ': no standing height to read its takes against (' + standH.toFixed(2) + ')'); return; }
      const PTS = groundPoints(P, skins);
      const lowOf = (list) => { let m = Infinity; const mats = new Map(), sms = new Map();
        for (const [k, i] of list) { const q = skins[k]; if (!q) continue; let M = mats.get(q); if (!M) { M = new THREE.Matrix4().multiplyMatrices(_grI, q.matrixWorld); mats.set(q, M); }
          if (FASTSKIN) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, i, _grV, SM); } else q.getVertexPosition(i, _grV);
          _grV.applyMatrix4(M); if (_grV.y < m) m = _grV.y; } return m; };
      for (const name in P.acts) { if (seatT(name)) continue;
        const A = P.acts[name], d = A.getClip().duration, W = P.win && P.win[name], memo = P.key + '|' + name + '|' + (W ? W[0] + ',' + W[1] : '');
        let R = groundMemo.get(memo);
        if (!R) { const ts = momentsOf(name); only(name);
          let hipsLo = Infinity; for (const t of ts) { poseAt(A, t); hipsLo = Math.min(hipsLo, P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); }
          const low = hipsLo < GROUND_LOW * standH; let feet = Infinity, all = Infinity;
          for (let n = 0; n < ts.length; n++) { poseAt(A, ts[n]); feet = Math.min(feet, lowOf(PTS.foot));
            if (low || n === 0) all = Math.min(all, feet, lowOf(PTS.body)); }
          const contact = low ? all : feet;
          R = { feet: +feet.toFixed(4), all: +all.toFixed(4), hips: +(hipsLo / standH).toFixed(2), low, off: +(contact - GROUND_SOLE).toFixed(4) };
          if (!(Math.abs(R.off) < 0.2)) { console.warn(P.key + ': ' + name + ' read as standing ' + R.off.toFixed(3) + ' m off the ground: left as it was'); R.skip = true; }
          groundMemo.set(memo, R); }
        (P.groundRep = P.groundRep || {})[name] = R;
        if (R.skip) continue;
        P.offY[name] = R.off; (P.grounded = P.grounded || {})[name] = true; }
    }
    /* A RISE FROM A SEAT, on the ground (o.seat.rise: the name of the take he stands up in). Seated he is set on his seat
       by his bottom and his legs are laid down to the ground (seatDown); stood up he is set down by his soles, as any
       standing take is. Between, the take's own hips say how far he has risen: at each of 25 moments of it the height his
       hips have climbed from where he sits to the highest they reach, eased, takes him from the one height to the other
       (P.rise[name], read in personSettle at the take's own moment). Grandmaster Pho rises from his bench in play and in
       the films: on his seat's height his soles stood 7 cm under the ground the whole way up */
    function riseCurve(P, name, skins) {
      const A = P.acts[name]; if (!A || !(P.offY[name] != null)) return;
      const PTS = groundPoints(P, skins), d = A.getClip().duration, N = 25, ts = [], hs = [], fs = [];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
      P.model.position.set(0, 0, 0);
      for (let i = 0; i < N; i++) { const t = Math.min(d - 1e-3, d * i / (N - 1)); A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
        _grI.copy(P.group.matrixWorld).invert(); let m = Infinity;
        const sms = FASTSKIN ? new Map() : null;
        for (const [k, j] of PTS.foot) { const q = skins[k]; if (!q) continue; _grM.multiplyMatrices(_grI, q.matrixWorld);
          if (sms) { let SM = sms.get(q); if (!SM) { SM = skinMats(q).map(x => x.clone()); sms.set(q, SM); } skinVertex(q, j, _grV, SM); } else q.getVertexPosition(j, _grV);
          _grV.applyMatrix4(_grM); if (_grV.y < m) m = _grV.y; }
        ts.push(t); hs.push(P.hips.getWorldPosition(_grV).applyMatrix4(_grI).y); fs.push(m); }
      const W = P.win && P.win[name], t0 = W ? W[0] : 0; let h0 = hs[0]; for (let i = 0; i < N; i++) if (ts[i] <= t0) h0 = hs[i];
      const h1 = Math.max(...hs), seat = P.offY[name], off = [];
      if (!(h1 - h0 > 0.15)) { console.warn(P.key + ': ' + name + ' does not rise (' + (h1 - h0).toFixed(2) + ' m): left on its seat'); return; }
      const ks = [];
      for (let i = 0; i < N; i++) { const u = Math.max(0, Math.min(1, ((hs[i] - h0) / (h1 - h0) - 0.15) / 0.7)), k = u * u * (3 - 2 * u);
        off.push(seat + k * ((fs[i] - GROUND_SOLE) - seat)); ks.push(k); }
      (P.rise = P.rise || {})[name] = { ts, off, k: ks };
      (P.groundRep = P.groundRep || {})[name] = { seat: +seat.toFixed(4), stood: +(fs[N - 1] - GROUND_SOLE).toFixed(4), rise: +(h1 - h0).toFixed(3) };
    }
    /* HEAD TURNS RESTRAINED (o.headDamp: { take: [k, reference take] }; Chad, 13 Nov 2026: "for the audience looking left
       and right, i think the angle to left and right is too extreme, and can be slightly restrained", and "When
       grandmaster pho talks, his head also moves too much to the right, i think the head movement can be greatly
       restrained"). Measured (tools/probes/headturn.mjs): the kneel's look round swept the face from 54 degrees to one
       side to 61 to the other, and Grandmaster Pho's talk turned his face up to 56 degrees to his right. So while a take
       named here is worn, the turns of the upper chest, the neck and the head are laid `k` of the way from a reference to
       where the take puts them: the reference is that take's own middle (the mean of those turns over its window: the look
       round about its centre) or another take's (his talk about his rest, which faces his front). The motion is the
       take's, smaller, and nothing else moves. Laid after the mixer has posed the body every frame (the mixer writes those
       turns again each frame), in play and in a film's pose alike, before a look (gaze) is laid over it */
    const _hdQ = new THREE.Quaternion();
    function headDampInit(P) {
      const D = P.o.headDamp, bones = [];
      for (const nm of ['Spine2', 'Neck', 'Head']) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) { bones.push(P.bone[n]); break; } }
      if (!D || !bones.length) return;
      const meanOf = (name) => { const A = P.acts[name]; if (!A) return null; const d = A.getClip().duration, W = P.win && P.win[name], N = 24, acc = bones.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          bones.forEach((b, j) => { const q = b.quaternion; if (i === 0) first[j] = q.clone();
            const s = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * s; acc[j][1] += q.y * s; acc[j][2] += q.z * s; acc[j][3] += q.w * s; }); }
        return acc.map(v => new THREE.Quaternion(v[0], v[1], v[2], v[3]).normalize()); };
      P.hd = { bones, take: {} };
      for (const name in D) { const spec = [].concat(D[name]), M = P.acts[name] ? meanOf(spec[1] || name) : null; if (M) P.hd.take[name] = { k: +spec[0], M }; }
    }
    function headDampLay(P) {
      const H = P.hd; if (!H) return;
      let best = null, bw = 0, cut = 0;
      let many = 0; for (const n in H.take) { const w = P.w[n] || 0; if (w > 0) { cut += w * (1 - H.take[n].k); many++; if (w > bw) { bw = w; best = n; } } }
      if (!best || !(cut > 1e-4)) return;
      const M = many > 1 ? H.bones.map((b, j) => midShare(P, H.take, (n) => H.take[n].M[j], H.take[best].M[j]).clone()) : H.take[best].M, kk = 1 - Math.min(1, cut);
      if (NOGARB) { const L = H.bones; for (let j = 0; j < L.length; j++) { const b = L[j]; _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); } }
      else H.bones.forEach((b, j) => { _hdQ.copy(b.quaternion); b.quaternion.copy(M[j]).slerp(_hdQ, kk); });
      H.bones[0].updateWorldMatrix(false, true);
    }
    /* THE SHOULDERS LET DOWN (o.shoulders: { take: k }; v26.8, Chad, 13 Nov 2026: "ton's natural resting posture while
       standing, has his shoulders very raised and tensed up, make it look more natural"). Measured (tools/probes/
       jointscan.mjs: the collar bone's rise from its root at the neck out to the shoulder joint, against the body's own A
       pose, its neutral): the library's stand, laid on these bodies, holds both collar bones 27 to 49 degrees over their
       neutral, a full shrug (Ton 37 and 49), on everyone who wears it: it was made on a body whose arms begin level, and
       its collar bones came over raised. So while a take named here is worn, each collar bone is laid `k` of the way from
       where the take holds it to its bind pose with the take's own motion about its middle kept (the mean of its turn over
       the take's window: a breath that lifts the shoulders still lifts them), and the upper arm is given back its turn
       against the collar bone's parent, so the arm hangs and swings exactly as the take has it and only the shoulder
       comes down. Laid after the mixer and before any hand is laid (a hand on a thing reaches from the shoulder as it now
       is), taken off by armsBack() before the mixer runs again (v11.5) */
    /* (v26.8, Chad, the same evening, when the same shrug had been measured on everyone else who stands and left for his
       word: "there are also many other standing audience models all with the same raised shoulder problem, fix all of
       them the way you fixed Ton. All of them." So it is every body's: the stand and the talk let down wherever a body has
       them, unless it says `shoulders: null`) */
    const STAND_SH = { Idle_3: 1, Stand_and_Chat: 1 };
    const _sdq = new THREE.Quaternion(), _sdq2 = new THREE.Quaternion();
    function shouldersInit(P) {
      const asked = P.o.shoulders !== undefined, D = asked ? P.o.shoulders : STAND_SH; if (!D) return;
      if (!Object.keys(D).some(n => P.acts[n])) return;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const S = [];
      for (const S0 of ['Left', 'Right']) { const cl = bone(S0 + 'Shoulder'), up = bone(S0 + 'Arm'); if (!cl || !up || up.parent !== cl) continue;
        const qb = bindLocal(P, cl); if (qb) S.push({ cl, up, qb, scl: new THREE.Quaternion(), sup: new THREE.Quaternion(), M: {}, fol: cl.children.filter(c => c.isBone && c !== up && /^Drape/.test(c.name)).map(b => ({ b, sv: new THREE.Quaternion() })) }); }
      if (!S.length) { if (asked) console.warn(P.key + ': o.shoulders asked, and no collar bone with its upper arm under it'); return; }
      /* (each take's middle turn of each collar bone, over the window the take is worn in: headDampInit's measure) */
      for (const name in D) { const A = P.acts[name]; if (!A) continue; const d = A.getClip().duration, W = (P.o.shWin && P.o.shWin[name]) || (P.win && P.win[name]), N = 24, acc = S.map(() => [0, 0, 0, 0]), first = [];
        for (const k in P.acts) P.acts[k].setEffectiveWeight(k === name ? 1 : 0);
        for (let i = 0; i < N; i++) { A.time = W ? ((W[0] + W[1] * i / (N - 1)) % d + d) % d : d * i / N; P.mixer.update(0);
          S.forEach((R, j) => { const q = R.cl.quaternion; if (i === 0) first[j] = q.clone();
            const sg = q.x * first[j].x + q.y * first[j].y + q.z * first[j].z + q.w * first[j].w < 0 ? -1 : 1; acc[j][0] += q.x * sg; acc[j][1] += q.y * sg; acc[j][2] += q.z * sg; acc[j][3] += q.w * sg; }); }
        S.forEach((R, j) => { R.M[name] = new THREE.Quaternion(acc[j][0], acc[j][1], acc[j][2], acc[j][3]).normalize(); }); }
      P.shd = { S, take: Object.assign({}, D), on: false };
    }
    const _mdq = new THREE.Quaternion();
    /* the middle of the takes worn now, each by its share (v35.0) */
    function midShare(P, T, of, B) { let x = 0, y = 0, z = 0, w = 0; for (const n in T) { const s = P.w[n] || 0, M = s > 0 ? of(n) : null; if (!M) continue; const g = M.x * B.x + M.y * B.y + M.z * B.z + M.w * B.w < 0 ? -s : s; x += M.x * g; y += M.y * g; z += M.z * g; w += M.w * g; } return _mdq.set(x, y, z, w).normalize(); }
    function shouldersLay(P) {
      const H = P.shd; if (!H) return;
      let best = null, bw = 0, k = 0, many = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (w > 0 && H.S[0].M[n]) { k += w * H.take[n]; many++; if (w > bw) { bw = w; best = n; } } }
      if (!best || !(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.S) {
        R.scl.copy(R.cl.quaternion); R.sup.copy(R.up.quaternion);
        /* the collar bone: its bind pose, with the take's motion about its middle laid on it; k of the way there */
        _sdq.copy(many > 1 ? midShare(P, H.take, (n) => R.M[n], R.M[best]) : R.M[best]).invert().premultiply(R.cl.quaternion); _sdq2.copy(R.qb).multiply(_sdq);
        R.cl.quaternion.slerp(_sdq2, k);
        /* the upper arm: the same turn against the collar bone's parent as before (old collar * old arm = new collar * new arm) */
        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);
        for (const F of R.fol || []) { F.sv.copy(F.b.quaternion); F.b.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(F.sv); }
        R.cl.updateWorldMatrix(false, true);
      }
      H.on = true;
    }
    function riseOff(R, t, which = 'off') {
      const ts = R.ts, V = R[which], n = ts.length; if (t <= ts[0]) return V[0]; if (t >= ts[n - 1]) return V[n - 1];
      let i = 1; while (i < n - 1 && ts[i] < t) i++; const u = (t - ts[i - 1]) / (ts[i] - ts[i - 1]); return V[i - 1] + (V[i] - V[i - 1]) * u;
    }
    function personSettle(P) {
      if (!P.model) return; let ox = 0, oz = 0, oy = 0, rk = 0;
      /* (o.sink: a body's own measure for a take: the same written walk lays one dancer's feet 2.5 cm under the turf and
         the other's 1 cm over it: gait.mjs, each ankle against where it stands at rest) */
      const SK = P.o.sink;
      for (const k in P.w) { const w = P.w[k], f = P.off[k]; if (w > 0 && f) { ox += f[0] * w; oz += f[1] * w; }
        const sk = P.grounded && P.grounded[k] ? 0 : (SK && SK[k] != null ? SK[k] : SINK[k]); if (w > 0 && sk) oy += sk * w;
        const oyk = P.rise && P.rise[k] ? riseOff(P.rise[k], P.acts[k].time) : P.offY[k]; if (w > 0 && oyk) oy += oyk * w;
        if (w > 0 && P.rise && P.rise[k]) rk += w * riseOff(P.rise[k], P.acts[k].time, 'k'); }
      P.riseK = rk;
      P.model.position.x = -ox; P.model.position.z = -oz; P.model.position.y = -oy;
    }
    /* A WINDOW of a take (o.win: { take: [from, length, seconds] }): a take that is right only for part of its length is
       played back and forth inside that part, eased at both ends (the seated idle leans far forward for five of its ten
       seconds: only its upright ends are a master's rest). The window may run past the take's end: it wraps.
       THERE AND BACK TAKES `seconds` (Chad, 12 Nov 2026: "grandmaster pho is bobbing and bouncing too much in his
       passive pose, slow down the bobbing significantly"). Unsaid, it is twice the window's own length, the take's own
       pace: and a SHORT window at the take's own pace is a bob (his rest was 0.3 s of a take there and back every
       0.6 s: his head at 15 cm a second, measured by tools/probes/windowread.mjs; held half risen on 0.28 s of the rise
       it went 16 cm there and back every 0.56 s). A window that is a REST says its seconds. */
    function windowTime(P) {
      if (!P.win) return;
      for (const name in P.win) { const A = P.acts[name]; if (!A || !(P.w[name] > 0)) continue;
        const W = P.win[name], [from, len] = W, d = A.getClip().duration, u = (P.clock / (W[2] > 0 ? W[2] : len * 2)) % 1, k = 0.5 - 0.5 * Math.cos(u * 2 * Math.PI);
        A.time = (((from + k * len) % d) + d) % d; A.timeScale = 0; }
    }
    /* which take a person wears from now on (eased over `fade` seconds); `restart` begins it at its start */
    function take(P, name, fade = 0.4, restart = false) {
      if (!P) return false;
      if (!P.ready) { P.cur = name; P.then.push(() => take(P, name, 0, restart)); return true; }
      if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return false; }
      if (restart || P.cur !== name) { if (restart || P.w[name] < 0.01) P.acts[name].time = 0; }
      if (P.span && P.span.name !== name) P.span = null;
      if (!(P.win && P.win[name]) && !(P.span && P.span.name === name)) P.acts[name].timeScale = 1;       // (a take once windowed runs again when its window is gone)
      P.cur = name; P.fade = fade; P.filmT = null;
      if (!(fade > 0)) { for (const k in P.acts) { P.w[k] = k === name ? 1 : 0; P.acts[k].setEffectiveWeight(P.w[k]); } personSettle(P); }
      return true;
    }
    /* a film's pose: this take at this moment of its own length (held at its end, or wrapped if `loop`), absolutely */
    /* (a take a body does not have fails silently and the man stands as he was: v11.2. A film that asks for one is
       told so once, in the console, where every probe of this chapter reads it) */
    const _noTake = new Set();
    function noTake(P, name) { const k = P.key + ':' + name; if (_noTake.has(k)) return; _noTake.add(k); console.warn(P.key + ' has no take ' + name + ' (a film asked for it; it has: ' + Object.keys(P.acts).join(', ') + ')'); }
    /* (v26.8: an optional THIRD take, name3 at k3 from t3, so a body blended between two takes can go on into a third
       from exactly where it stands: the brown hermit sits up at 0.42 of his laying-on take, and at the petals the
       film switched to the whole of it in one frame, his lean jumping from about ten degrees to twenty-five. Absent,
       every weight is what it was) */
    function pose(P, name, t, loop = false, name2 = null, k2 = 0, t2 = 0, name3 = null, k3 = 0, t3 = 0) {
      if (!P || !P.ready) return;
      if (!P.acts[name]) { noTake(P, name); return; }
      if (name2 && !P.acts[name2]) noTake(P, name2);
      if (name3 && !P.acts[name3]) noTake(P, name3);
      for (const k in P.acts) { const w = k === name ? 1 - (name2 ? k2 : 0) - (name3 ? k3 : 0) : (k === name2 ? k2 : (k === name3 ? k3 : 0)); P.w[k] = w; P.acts[k].setEffectiveWeight(w); }
      const A = P.acts[name], d = A.getClip().duration; A.time = loop ? ((t % d) + d) % d : Math.max(0, Math.min(d - 1e-3, t));
      if (name2 && P.acts[name2]) { const A2 = P.acts[name2], d2 = A2.getClip().duration; A2.time = Math.max(0, Math.min(d2 - 1e-3, t2)); }
      if (name3 && P.acts[name3]) { const A3 = P.acts[name3], d3 = A3.getClip().duration; A3.time = Math.max(0, Math.min(d3 - 1e-3, t3)); }
      P.cur = name; P.filmT = t; armsBack(P); personSettle(P); P.mixer.update(0);
      if (P.hd) headDampLay(P);
      if (P.upr) uprightLay(P);
      if (P.arst) armRestLay(P);
      if (P.upr) uprightArmsLay(P);
      if (P.knees) kneesLay(P);
      if (P.aout) armOutLay(P);
      if (P.shd) shouldersLay(P);
      if (P.restLegs) seatLegsLay(P);
      if (P.restHands && !(P.layK > 0)) restHandsLay(P);
      if (!P.htLate) handsTrue(P);
    }
    /* (v26.18: a person put somewhere stands on the floor that is there: the hall's is 0.48 m up, its steps between; on the
       ground of the Wai Kru that is 0, as it was) */
    function put(P, x, z, ry, y = flatGround(x, z)) { if (!P) return; P.group.position.set(x, y, z); if (ry != null) P.group.rotation.y = ry; }
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);                 // the turn that faces a +z-facing body at a point
    /* every frame of play: weights eased on the wall clock, takes run, bodies settled */
    function peopleTick(wdt, live) {
      for (const P of people) {
        if (!P.ready || (!P.group.visible && !P.driver) || (P.driver && P.idle)) continue;
        if (P.filmT != null && !live) continue;                                  // a film holds its people where it posed them
        if (P.filmT != null) { P.filmT = null; }
        let moved = false;
        for (const k in P.acts) { const to = k === P.cur ? 1 : 0, w = P.w[k];
          if (w !== to) { const st = P.fade > 0 ? wdt / P.fade : 1; P.w[k] = to > w ? Math.min(to, w + st) : Math.max(to, w - st); P.acts[k].setEffectiveWeight(P.w[k]); moved = true; } }
        if (moved) personSettle(P);
        P.clock += wdt * P.rate; windowTime(P);
        if (P.span) spanTick(P, wdt);
        if (P.rise) personSettle(P);
        armsBack(P);
        P.mixer.update(wdt * P.rate);
        if (P.hd) headDampLay(P);
        if (P.upr) uprightLay(P);
        if (P.arst) armRestLay(P);
        if (P.upr) uprightArmsLay(P);
        if (P.knees) kneesLay(P);
        if (P.aout) armOutLay(P);
        if (P.shd) shouldersLay(P);
        if (P.gaze || P.gazeK > 0) gazeTick(P, wdt);
        if (P.lay || P.layK > 0) layTick(P, wdt);
        if (P.restLegs) seatLegsLay(P);
        if (P.restHands && !(P.layK > 0)) restHandsLay(P);
        if (!P.htLate) handsTrue(P);
      }
    }
    /* A TAKE PLAYED ONCE between two of its own moments, over `secs` seconds, eased at both ends (t1 may be before t0:
       a rise played backwards is a sitting down), then HELD on a small window at its end (o.hold: seconds of the take,
       back and forth from where it stopped; negative runs back; o.holdSecs: how long that takes there and back, where
       the hold is a stillness and not a beat) or handed on (o.then). A rise from a seat, a throw, a
       bow. Its window and its end are the person's own state, so reset() need only name a take again. */
    function span(P, name, t0, t1, secs, o = {}) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) { console.warn(P.key + ' has no take ' + name); return; }
        if (P.win && P.win[name]) delete P.win[name];
        P.span = { name, t0, t1, secs: Math.max(0.05, secs), u: 0, hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, n: ++P.actN };
        take(P, name, o.fade != null ? o.fade : 0.4); P.acts[name].time = t0; P.acts[name].timeScale = 0; });
    }
    function spanTick(P, wdt) {
      const Sp = P.span, A = P.acts[Sp.name]; if (!A) { P.span = null; return; }
      Sp.u = Math.min(1, Sp.u + wdt / Sp.secs);                                 // (wall seconds, whatever the person's own rate: a bow is in time with the ground)
      const d = A.getClip().duration; A.time = Math.max(0, Math.min(d - 1e-3, Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;
      if (Sp.u < 1) return;
      P.span = null;
      if (Sp.hold) { (P.win = P.win || {})[Sp.name] = Sp.holdSecs > 0 ? [Sp.t1, Sp.hold, Sp.holdSecs] : [Sp.t1, Sp.hold]; P.clock = 0; }
      if (Sp.then) Sp.then(P);
    }
    /* a take with a window of its own from now on (a pose held: both hands laid forward), or with none (it runs whole);
       `secs`, where said, is how long the window takes there and back (windowTime) */
    function hold(P, name, from, len, fade = 0.5, secs = 0) {
      if (!P) return;
      whenReady(P, () => { if (!P.acts[name]) return; P.span = null; ++P.actN;
        if (len == null) { if (P.win) delete P.win[name]; } else { (P.win = P.win || {})[name] = secs > 0 ? [from, len, secs] : [from, len]; P.clock = 0; }
        take(P, name, fade); if (len == null) P.acts[name].timeScale = 1; });
    }
    /* back to the take a person was built in, and its window */
    function rest(P, fade = 0.6) {
      if (!P) return;
      whenReady(P, () => { P.span = null; ++P.actN; const R = P.rest;
        if (R.win && R.win[R.take]) { (P.win = P.win || {})[R.take] = R.win[R.take]; P.clock = 0; }
        take(P, R.take, fade); });
    }
    /* a person who speaks plays his talking take from the line's own start, and goes back to rest after it (v11.4);
       whatever he is given to do meanwhile wins (the act's number has moved on) */
    function talk(P, secs, name) {
      if (!P) return;
      whenReady(P, () => { const tk = name || P.talkTake; if (!tk || !P.acts[tk]) return;
        if (P.win && P.win[tk]) delete P.win[tk];
        P.span = null; const n = ++P.actN; take(P, tk, 0.35); P.acts[tk].timeScale = 1;
        after(Math.max(0.4, secs - 0.15), () => { if (P.actN === n) rest(P, 0.5); }); });
    }
    /* A LOOK (v6.9): the head eased onto a point (or the lens) within a neck's reach, laid on after the mixer has
       written the take and so never stacked (the take writes the head again before the next look is laid). The face's
       own direction is the head's turn since its bind (headRest), not the bone's axes. */
    const _lkq = new THREE.Quaternion(), _lkq2 = new THREE.Quaternion(), _lkq3 = new THREE.Quaternion(), _lkv = new THREE.Vector3(), _lkv2 = new THREE.Vector3(), _lkz = new THREE.Vector3();
    function gaze(P, target, o = {}) { if (!P) return; P.gaze = target ? { target, reach: o.reach != null ? o.reach : 0.75, secs: o.secs || 0.9, down: o.down != null ? o.down : 0.03 } : null; if (!target) P.gazeOut = o.secs || 0.9; }
    function gazeTick(P, wdt) {
      const G = P.gaze, secs = G ? G.secs : (P.gazeOut || 0.9);
      P.gazeK = G ? Math.min(1, P.gazeK + wdt / secs) : Math.max(0, P.gazeK - wdt / secs);
      const L = G || P.gazeLast; if (G) P.gazeLast = G;
      if (!L || !(P.gazeK > 0) || !P.head || !P.headRest) return;
      lookSave(P);
      const tg = L.target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(L.target[0], L.target[1], L.target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      /* the face's direction now, in the world: the head's turn since its bind, applied to +z */
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      _lkv2.sub(_lkv); _lkv2.y -= L.down * _lkv2.length(); _lkv2.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(_lkv2)))); if (ang < 1e-3) return;
      natLook(P, _lkz, _lkv2, smo(P.gazeK), L.reach, _lkq);
    }
    /* a film's look: the head turned onto a point (or the lens) by k, now, with no clock of its own (after pose()) */
    function lookNow(P, target, k = 1, reach = 0.75, down = 0.03) {
      if (!P || !P.ready || !P.head || !P.headRest || !(k > 0)) return;
      lookSave(P);
      const tg = target === 'lens' ? camera.getWorldPosition(_lkv2) : _lkv2.set(target[0], target[1], target[2]);
      P.group.updateWorldMatrix(true, true);
      P.head.getWorldPosition(_lkv); P.head.getWorldQuaternion(_lkq);
      _lkz.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(_lkq).normalize();
      tg.sub(_lkv); tg.y -= down * tg.length(); tg.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, _lkz.dot(tg)))); if (ang < 1e-3) return;
      natLook(P, _lkz, tg, smo(c01(k)), reach, _lkq);
    }
    /* HANDS LAID ON A THING (photograph 5: the kneeling man raises his bai sri in both hands and the seated master "has
       both his hands on it too": that is the empowerment, Chad's §0). A take holds a body's hands where that body's own
       motion puts them, and no two takes of two bodies put four hands on one bowl. So the BOWL is the truth and the
       hands go to it: each arm solved as two bones onto its wrist's place, the elbow down and out (v24.21's solver,
       below), and the hand turned so its palm lies on the thing with its fingers along it. Laid on after the take has
       posed the body, and UNDONE before the mixer runs again (the v11.5 law: the mixer writes a bone only when its
       take's value changes, so a turn left in a bone would be turned again from itself).
       A hand's own axes are MEASURED on the body, once (v25.3: "each hand's own surface and thumb side"), from its
       bind pose: armsOf. */
    const _ia = new THREE.Vector3(), _ib = new THREE.Vector3(), _ic = new THREE.Vector3(), _it = new THREE.Vector3(), _ie = new THREE.Vector3(),
          _ipo = new THREE.Vector3(), _iu = new THREE.Vector3(), _iv = new THREE.Vector3(), _ig = new THREE.Vector3(),
          _iqa = new THREE.Quaternion(), _iqb = new THREE.Quaternion(), _iqp = new THREE.Quaternion();
    function armTo(a, target, pole) {
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ia); a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      const la = _ia.distanceTo(_ib), lb = _ib.distanceTo(_ic);
      _it.copy(target).sub(_ia); let d = _it.length(); if (d < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _it.divideScalar(d); d = THREE.MathUtils.clamp(d, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ipo.copy(pole).sub(_ia); _ipo.addScaledVector(_it, -_ipo.dot(_it)); if (_ipo.lengthSq() < 1e-10) return; _ipo.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ie.copy(_ia).addScaledVector(_it, la * ca).addScaledVector(_ipo, la * sa);
      _iu.copy(_ib).sub(_ia).normalize(); _iv.copy(_ie).sub(_ia).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.up.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.up.parent.getWorldQuaternion(_iqp); a.up.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.getWorldPosition(_ib); a.hand.getWorldPosition(_ic);
      _iu.copy(_ic).sub(_ib).normalize(); _iv.copy(target).sub(_ib).normalize();
      _iqa.setFromUnitVectors(_iu, _iv); a.fore.getWorldQuaternion(_iqb); _iqa.multiply(_iqb);
      a.fore.parent.getWorldQuaternion(_iqp); a.fore.quaternion.copy(_iqa.premultiply(_iqp.invert()));
      a.fore.updateWorldMatrix(false, true);
    }
    const ARMS = { L: ['LeftArm', 'LeftForeArm', 'LeftHand'], R: ['RightArm', 'RightForeArm', 'RightHand'] };
    const _hb = new THREE.Vector3(), _hf = new THREE.Vector3(), _hn = new THREE.Vector3(), _ha = new THREE.Vector3(), _hW = new THREE.Vector3(), _hP = new THREE.Vector3(),
          _hL = new THREE.Vector3(), _hm = new THREE.Matrix4(), _hm2 = new THREE.Matrix4(), _hq = new THREE.Quaternion(), _hq2 = new THREE.Quaternion();
    function armsOf(P) {
      if (P.arms !== undefined) return P.arms;
      P.arms = null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const skins = P.lv[1]; if (!skins || !skins.length) return null;
      /* (a bone's place and turn in the bind pose, from whichever skin is bound to it) */
      const bindOf = (b) => { if (!b) return null; for (const sm of skins) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; };
      const at = (b) => { const m = bindOf(b); return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
      const out = {}, v = new THREE.Vector3();
      for (const sd of ['L', 'R']) {
        const S0 = sd === 'L' ? 'Left' : 'Right', side = sd === 'L' ? 1 : -1;
        const up = bone(S0 + 'Arm'), fore = bone(S0 + 'ForeArm'), hand = bone(S0 + 'Hand'); if (!up || !fore || !hand) return null;
        const mh = bindOf(hand), ph = at(hand), pf = at(fore); if (!mh || !ph || !pf) return null;
        let f, nrm, palm;
        const pMid = at(bone(S0 + 'HandMiddle1')), pOut = at(bone(S0 + 'HandPinky1')) || at(bone(S0 + 'HandRing1')), pIn = at(bone(S0 + 'HandIndex1')) || pMid;
        if (pMid && pOut && pIn) {
          /* A RIG WITH FINGERS: the fingers' line runs from the wrist to the middle finger's root; across the palm runs
             from the little finger's root to the first finger's; the palm faces their cross (a left hand held out flat,
             fingers along +x and thumb to +z, faces down: +x cross +z; a right hand is its mirror) */
          f = pMid.clone().sub(ph); palm = 0.55 * f.length(); f.normalize();
          const ac = pIn.clone().sub(pOut); ac.addScaledVector(f, -ac.dot(f)).normalize();
          nrm = new THREE.Vector3().crossVectors(f, ac).multiplyScalar(side).normalize();
        } else {
          /* A RIG WITH NONE: the forearm's line carried on; the palm's normal is the thin axis of the skin the hand bone
             carries, about that line, signed to face down and in (as an A pose or a T pose holds a palm) */
          f = ph.clone().sub(pf).normalize();
          const u = new THREE.Vector3(0, 1, 0); if (Math.abs(f.y) > 0.9) u.set(0, 0, 1); u.addScaledVector(f, -u.dot(f)).normalize(); const w = new THREE.Vector3().crossVectors(f, u);
          let n = 0, su = 0, sw = 0, suu = 0, sww = 0, suw = 0, len = 0;
          for (const sm of skins) { const hi = sm.skeleton.bones.indexOf(hand), g = sm.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sk = g.attributes.skinWeight; if (hi < 0 || !si || !sk) continue;
            for (let i = 0; i < pos.count; i++) { let wt = 0; for (let j = 0; j < 4; j++) if (si.getComponent(i, j) === hi) wt += sk.getComponent(i, j);
              if (wt < 0.6) continue;
              v.fromBufferAttribute(pos, i).applyMatrix4(sm.bindMatrix).sub(ph); const a = v.dot(u), b = v.dot(w); len = Math.max(len, v.dot(f));
              n++; su += a; sw += b; suu += a * a; sww += b * b; suw += a * b; } }
          if (n < 12) { console.warn(P.key + ': the ' + sd + ' hand has no fingers and no skin of its own to measure'); return null; }
          const cuu = suu / n - (su / n) * (su / n), cww = sww / n - (sw / n) * (sw / n), cuw = suw / n - (su / n) * (sw / n), th = 0.5 * Math.atan2(2 * cuw, cuu - cww) + Math.PI / 2;
          nrm = u.clone().multiplyScalar(Math.cos(th)).addScaledVector(w, Math.sin(th)).normalize();
          const ref = nrm.x * -side - nrm.y;                                     // (down and in: the left hand is at +x of a body that faces +z)
          if (Math.abs(ref) < 0.2) console.warn(P.key + ': the ' + sd + ' palm faces neither down nor in at rest (' + ref.toFixed(2) + '): its side is a guess');
          if (ref < 0) nrm.negate();
          palm = 0.3 * Math.max(0.12, Math.min(0.24, len));
        }
        const ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(mh)).invert();
        const fL = f.clone().applyQuaternion(ri), nL = nrm.clone().applyQuaternion(ri), aL = new THREE.Vector3().crossVectors(nL, fL);
        out[sd] = { up, fore, hand, fL, nL, aL, palm, side, fingers: !!(pMid && pOut && pIn), wrote: false, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qHand: new THREE.Quaternion() };
      }
      P.arms = out; return out;
    }
    /* (before a body's mixer runs: what was laid on its arms is taken off) */
    function armsBack(P) { lookBack(P); const HT0 = P.ht; if (HT0 && HT0.on) { for (const R of HT0.W) if (R.on) { R.fore.quaternion.copy(R.sf); R.hand.quaternion.copy(R.sh); R.on = false; }
        for (const R of HT0.J) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; }
        for (const R of HT0.K) if (R.on) { R.b.quaternion.copy(R.sv); R.on = false; } HT0.on = false; }
      const LG = P.restLegs; if (LG && LG.wrote) { for (const sd in LG.R) { const r = LG.R[sd]; r.up.quaternion.copy(r.qUp); r.fore.quaternion.copy(r.qFore); r.foot.quaternion.copy(r.qFoot);
        if (r.gUp) r.gUp.quaternion.copy(r.qGUp); if (r.gLow) r.gLow.quaternion.copy(r.qGLow); } LG.wrote = false; }
      const A = P.arms; if (A) for (const sd in A) { const a = A[sd];
      if (a.curled) { for (const F of a.fing) F.b.quaternion.copy(F.q); if (a.fingRest) { for (const F of a.fingRest) F.b.quaternion.copy(F.q); a.fingRest = null; } a.curled = false; }
      if (!a.wrote) continue; a.up.quaternion.copy(a.qUp); a.fore.quaternion.copy(a.qFore); a.hand.quaternion.copy(a.qHand); a.wrote = false; }
      const RH0 = P.restHands; if (RH0) for (const sd in RH0.R) { const fl = RH0.R[sd].fol; if (fl) for (const F of fl) if (F.on) { F.b.quaternion.copy(F.q); F.on = false; } }
      /* (the shoulders let down were laid first, under every hand: so they are taken off last) */
      const SH = P.shd; if (SH && SH.on) { for (const R of SH.S) { R.cl.quaternion.copy(R.scl); R.up.quaternion.copy(R.sup); if (R.fol) for (const F of R.fol) F.b.quaternion.copy(F.sv); } SH.on = false; }
      const AO = P.aout; if (AO && AO.on) { for (const R of AO.B) R.b.quaternion.copy(R.sv); AO.on = false; }
      const KN = P.knees; if (KN && KN.on) { KN.hips.position.copy(KN.hp); for (const R of KN.B) R.b.quaternion.copy(R.sv); KN.on = false; }
      const UP = P.upr; if (UP && UP.armsOn) { for (const A of UP.arms) A.b.quaternion.copy(A.sv); UP.armsOn = false; }
      const AR = P.arst; if (AR && AR.on) { for (const R of AR.B) R.b.quaternion.copy(R.sv); AR.on = false; }
      if (UP && UP.on) { for (const R of UP.B) R.b.quaternion.copy(R.sv); UP.on = false; } }
    /* A HAND CLOSED ROUND A THING (the woman with the taper): each finger's three joints turned by `th` radians toward
       the palm's own facing, about the hand's own measured across-axis as it lies in the world now. Laid on after
       handTo() and taken off by armsBack() before the mixer runs again, as every laid pose is (v11.5). A rig with no
       finger bones is left as it is. */
    function curlFingers(P, sd, th) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.curled = true; }
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, th * (F.i === 3 ? 0.7 : 1)); F.b.parent.getWorldQuaternion(_hq2);
        /* world' = turn * world, so local' = parentWorld^-1 * turn * parentWorld * local */
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); }
    }
    /* (v26.11, NOGARB) a hand's resting turns, kept before a pose is laid on them: ONE list a hand and a caller (`key`),
       its turns copied in again each time (the same numbers a new list held: q copied from the bone as clone() made it;
       `i` the joint's own, or the one given), where a new list and a new turn for each joint were made every frame */
    function restList(a, key, from, i1) {
      let L = a[key];
      if (!L || L.length !== from.length) { L = a[key] = from.map(F => ({ b: F.b, q: new THREE.Quaternion(), i: 0 })); }
      for (let j = 0; j < from.length; j++) { const F = from[j], R = L[j]; R.b = F.b; R.q.copy(F.b.quaternion); R.i = i1 > 0 ? i1 : F.i; }
      return L;
    }
    /* (v26.8) A HAND OPENED ROUND A THING HELD FROM BELOW (photograph 5: the kneeling man's fingers spread up the bowl's
       sides, straight and a little bent, where the woman's take left hers closed in fists against it, Chad: "the arms of
       the female ... dont look very natural and abit awkward while holding the bai sri"): each finger's and the thumb's
       joints laid at the body's own A pose (open, relaxed: the generated people were made in it), then the four fingers
       bent toward the palm by `curl` radians at their three joints (the bowl's curve), about the hand's own across-axis.
       Laid after handTo() and taken off by armsBack() before the mixer runs again (the same bookkeeping curlFingers
       keeps). A rig with no finger bones is left as it is */
    function fingersOpen(P, sd, k = 1, curl = [0.18, 0.22, 0.12]) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return;
      if (!a.fing) { a.fing = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'Hand' + f + i] || P.bone['mixamorig:' + S0 + 'Hand' + f + i]; if (b) a.fing.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.thumb) { a.thumb = []; const S0 = sd === 'L' ? 'Left' : 'Right';
        for (let i = 1; i <= 3; i++) { const b = P.bone[S0 + 'HandThumb' + i] || P.bone['mixamorig:' + S0 + 'HandThumb' + i]; if (b) a.thumb.push({ b, q: new THREE.Quaternion(), i }); } }
      if (!a.fing.length) return;
      if (!a.curled) { for (const F of a.fing) F.q.copy(F.b.quaternion); a.fingRest = NOGARB ? restList(a, 'frT', a.thumb, 0) : a.thumb.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: F.i })); a.curled = true; }
      if (NOGARB) { for (const F of a.fing) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
        for (const F of a.thumb) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); } }
      else for (const F of a.fing.concat(a.thumb)) { if (!F.qb) F.qb = bindLocal(P, F.b) || F.b.quaternion.clone(); F.b.quaternion.copy(F.qb); }
      a.hand.updateWorldMatrix(true, true);
      a.hand.getWorldQuaternion(_hq); _hf.copy(a.fL).applyQuaternion(_hq); _hn.copy(a.nL).applyQuaternion(_hq); _ha.crossVectors(_hf, _hn).normalize();
      for (const F of a.fing) { _hq.setFromAxisAngle(_ha, curl[F.i - 1] || 0); F.b.parent.getWorldQuaternion(_hq2);
        F.b.quaternion.premultiply(_hq2).premultiply(_hq).premultiply(_hq2.invert()); F.b.updateWorldMatrix(false, true); }
      /* (part of the way, while the hold begins or ends: each joint eased from the take's own) */
      if (k < 0.999) { for (const F of a.fing) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        for (const F of a.fingRest) { _hq.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_hq, k); }
        a.hand.updateWorldMatrix(false, true); }
    }
    /* ONE HAND onto a thing, by k: its palm's middle at `at` (a point of the thing's surface), its fingers along `f`,
       its palm facing `n` (into the thing). o: { back: how far behind the palm's middle the wrist is, in metres (the
       hand's own measure unless said); off: how far the wrist stands off the surface; out, down: the elbow's side,
       from the shoulder } */
    function handTo(P, sd, at, f, n, k = 1, o = {}) {
      const As = P && P.ready ? armsOf(P) : null, a = As && As[sd]; if (!a || !(k > 0)) return false;
      if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      P.group.updateWorldMatrix(true, true);
      const ks = smo(c01(k));
      _hf.set(f[0], f[1], f[2]).normalize(); _hn.set(n[0], n[1], n[2]); _hn.addScaledVector(_hf, -_hn.dot(_hf)).normalize();
      _hW.set(at[0], at[1], at[2]).addScaledVector(_hf, -(o.back != null ? o.back : a.palm)).addScaledVector(_hn, -(o.off != null ? o.off : 0.022));
      a.hand.getWorldPosition(_hb); _hW.set(lp(_hb.x, _hW.x, ks), lp(_hb.y, _hW.y, ks), lp(_hb.z, _hW.z, ks));
      a.up.getWorldPosition(_hP); P.group.getWorldQuaternion(_hq); _hL.set(1, 0, 0).applyQuaternion(_hq);
      _hP.addScaledVector(_hL, a.side * (o.out != null ? o.out : 0.3)); _hP.y -= (o.down != null ? o.down : 0.32);
      /* (o.aft: the elbow drawn behind the body too, for a hand held at the hip: the woman with the taper. Absent, nothing moves) */
      if (o.aft) { _hL.set(0, 0, 1).applyQuaternion(_hq); _hP.addScaledVector(_hL, -o.aft); }
      armTo(a, _hW, _hP);
      _ha.crossVectors(_hn, _hf); _hm.makeBasis(_ha, _hn, _hf); _hm2.makeBasis(a.aL, a.nL, a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
      a.hand.parent.getWorldQuaternion(_hq2); _hq.premultiply(_hq2.invert());
      if (ks < 0.999) a.hand.quaternion.slerp(_hq, ks); else a.hand.quaternion.copy(_hq);
      a.hand.updateWorldMatrix(false, true);
      return true;
    }
    /* both hands, from a grip (baiGrip below) */
    function handsTo(P, grip, k = 1) { if (!grip) return; for (const sd of ['L', 'R']) if (grip[sd]) handTo(P, sd, grip[sd].at, grip[sd].f, grip[sd].n, k, grip[sd]); }
    /* WHERE TWO HANDS LIE ON A BAI SRI that stands at `c` (the middle of its foot, in the world) drawn at size s, for a
       body at `from` (so "forward" is from the body to the bowl). ON it (a master's: the palms down and in on the tiers
       of marigold above the bowl's rim, the fingers forward and a little down) or UNDER it (the one who offers it: the
       palms up and in under the bowl's swell, the fingers forward and up). The bowl's measures are the model's own
       (tools/probes/bands.mjs: the foot 0.09 m wide, the swell 0.13 at 0.15 m, the rim 0.19 at 0.21, tiers above) */
    function baiGrip(c, s, from, how = 'on') {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]]) {
        if (how === 'on') { const r = 0.128 * s, y = 0.285 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.035, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.035],
                      f: [F[0] * 0.9 - Lf[0] * sg * 0.32, -0.3, F[1] * 0.9 - Lf[1] * sg * 0.32], n: [-Lf[0] * sg * 0.62, -0.78, -Lf[1] * sg * 0.62], out: 0.3, down: 0.3 }; }
        else { const r = 0.112 * s, y = 0.105 * s;
          out[sd] = { at: [c[0] + Lf[0] * sg * r - F[0] * 0.03, c[1] + y, c[2] + Lf[1] * sg * r - F[1] * 0.03],
                      f: [F[0] * 0.85 - Lf[0] * sg * 0.22, 0.48, F[1] * 0.85 - Lf[1] * sg * 0.22], n: [-Lf[0] * sg * 0.8, 0.55, -Lf[1] * sg * 0.8], out: 0.22, down: 0.4 }; }
      }
      return out;
    }
    /* WHERE TWO HANDS CARRY A TRAY that stands at `c` (the middle of its foot, in the world), its foot r in radius, for a
       body at `from`: the palms up under its foot at either side, the fingers forward and a little in */
    function trayGrip(c, r, from) {
      const fx = c[0] - from[0], fz = c[2] - from[1], d = Math.hypot(fx, fz) || 1, F = [fx / d, fz / d], Lf = [F[1], -F[0]], out = {};
      for (const [sd, sg] of [['L', 1], ['R', -1]])
        out[sd] = { at: [c[0] + Lf[0] * sg * r * 0.84 - F[0] * 0.03, c[1] - 0.004, c[2] + Lf[1] * sg * r * 0.84 - F[1] * 0.03],
                    f: [F[0] * 0.92 - Lf[0] * sg * 0.3, 0.1, F[1] * 0.92 - Lf[1] * sg * 0.3], n: [-Lf[0] * sg * 0.25, 0.95, -Lf[1] * sg * 0.25], out: 0.2, down: 0.42 };
      return out;
    }
    /* in play: a body's hands eased onto a grip and off it again (a grip may be a function, answering where the thing
       is now); in a film handsTo() is called by the film's own clock */
    function lay(P, grip, o = {}) { if (!P) return; if (grip) { P.lay = { grip, secs: o.secs || 0.8 }; P.layLast = P.lay; } else { P.lay = null; P.layOut = o.secs || 0.8; } }
    function layTick(P, wdt) {
      const G = P.lay, secs = G ? G.secs : (P.layOut || 0.8);
      P.layK = G ? Math.min(1, (P.layK || 0) + wdt / secs) : Math.max(0, (P.layK || 0) - wdt / secs);
      const L = G || P.layLast; if (!L || !(P.layK > 0)) return;
      handsTo(P, typeof L.grip === 'function' ? L.grip() : L.grip, P.layK);
    }
    /* HIS HANDS AT REST (o.handsOn; Chad, 12 Nov 2026, of the three monks as they first went live: "Look at the arms
       and hands of those monks, its completely unacceptable, how did that pass your review?"). MINE, both times: a
       seated take lays a body's hands where the body it was made on had its thighs, and on these robed bodies they went
       into the cloth; my first fix sent each palm flat onto the lap whatever the arm had to do (the wrists broke back,
       the elbows flared, the fingers stood stiff: claws), and my second moved the take's own arm as little as it could
       (the take's fingers closed into fists on the robe; Chad's monk's hands hung in the air before his knees). Both
       went past me in small pictures; and my third, the first laid as below, sent both elbows back and IN, inside his
       flank, the forearms out through the roll of his robe at the waist (an elbow bent toward a point behind the wrist,
       and by the shortest arc), seen only when the pictures were opened full size. So a rest is now DESIGNED as a body
       rests, and every one is photographed full size, high res, from before him, from each side and close on each
       hand, before it is built on (tracker §15.5).
       how 'lap': THE PALMS ON THE THIGHS, THE ELBOWS AT HIS SIDES. Each palm's middle on what is drawn of his lap (his
         body without his arms, read as heights up to 30 cm over his hip joints: `top`), wherever along the thigh leaves
         the reach from shoulder to wrist `ratio` of the arm's length (0.87, an elbow bent as an arm at rest bends it),
         the thigh's middle preferred where it cannot be had (or at `at`, if given); `out` to its outer side. The elbow
         behind the line from shoulder to wrist and below it, turned out from his side a step at a time until the upper
         arm and the forearm, each swept at its own thickness, clear what is drawn of him; the arm solved about its own
         elbow's hinge, read off his take (armHinge). The fingers carried on along the forearm's own line seen from
         above, a quarter of the way toward the thigh's, following the cloth's slope, the palm facing the cloth; the
         wrist `off` above it. Fingers with bones are his file's own at rest (the bind pose: a relaxed open hand), each
         joint curled by `curl` toward the palm, the little finger most. Measured once, on the take he rests in at its
         window's start, and reported (P.restRep: where, the reach, how far turned out, the wrist's bend).
       A HAND OF ONE PIECE (Chad's monk: no finger bones; each hand is his scan's, open, the fingers spread and a little
         cupped: tools/probes/handaxes.mjs, and photographed) is laid the same way by its own measured axes (handAxes).
         Palms joined before his chest were tried first, episode 3's solve and then one of mine, and refused by
         photograph: open spread fingers cannot press flat, and from in front the two hands showed as two open palms
         side by side.
       Laid every frame after the mixer has posed him, and taken off before it runs again (armsBack: the v11.5 law) */
    const _rhA = new THREE.Vector3(), _rhB = new THREE.Vector3(), _rhC = new THREE.Vector3(), _rhD = new THREE.Vector3(), _rhQ = new THREE.Quaternion(), _rhQ2 = new THREE.Quaternion();
    const FINGERS = ['Index', 'Middle', 'Ring', 'Pinky'];
    /* (a bone's turn in its parent in the bind pose, from the skin's own inverse binds) */
    function bindLocal(P, b) {
      for (const sm of P.lv[1] || []) { const sk = sm.skeleton, i = sk.bones.indexOf(b), ip = b.parent ? sk.bones.indexOf(b.parent) : -1; if (i < 0 || ip < 0) continue;
        const m = new THREE.Matrix4().copy(sk.boneInverses[ip]).multiply(new THREE.Matrix4().copy(sk.boneInverses[i]).invert());     // (the parent's bind inverted, times this bone's bind)
        const q = new THREE.Quaternion(); m.decompose(new THREE.Vector3(), q, new THREE.Vector3()); return q; }
      return null;
    }
    /* A MAN SITTING ON A CHAIR AS PHOTOGRAPH 2'S MONKS SIT (o.seat.down: { y, sink, edge, r, apron, sole }): his bottom
       on the seat, his feet flat on the ground below his knees, whatever take he sits in. Chad's monk's chair-sits
       perch, made for a seat some 8 cm higher than this chair's (his hip joints 17 cm over his knees, his thighs sloping
       thirty-three degrees: sitread.mjs), so set down by his soles his bottom hung over the seat, and set on the seat his
       feet went under the ground. So his bottom is set on the seat (the second hundredth of the skin his hips and
       thighs carry, `sink` into it), and each LEG is solved as two bones (armTo, the arms' own solver) from his hip
       joint to where the take puts that ankle, on the ground (its sole `sole` from it), the knee forward; each foot
       keeps the turn the take gives it in the world. Then he is brought forward until his shins, between the seat's
       top and the foot of its apron, stand `r` past its front face (`edge` ahead of his spot), feet and all. Laid every
       frame after the mixer has posed him and taken off before it runs again (armsBack), as a hand's grip is */
    function seatDown(P, name, SE, skins) {
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const v = new THREE.Vector3(), loc = (b) => { b.getWorldPosition(v); return P.group.worldToLocal(v.clone()); };
      const feet = { Left: [], Right: [] }; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const role = q.skeleton.bones.map(b => /^(mixamorig:?)?(Hips|(Left|Right)UpLeg)$/.test(b.name) ? 'U' : /^(mixamorig:?)?Left(Foot|Toe\w*)$/.test(b.name) ? 'Left' : /^(mixamorig:?)?Right(Foot|Toe\w*)$/.test(b.name) ? 'Right' : '');
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let wU = 0, wL = 0, wR = 0; for (let c = 0; c < 4; c++) { const r = role[skI(K9, i, c)]; if (r) { const w = skW(K9, i, c); if (r === 'U') wU += w; else if (r === 'Left') wL += w; else wR += w; } }
          if (wU >= 0.5 || wL < 0.5 && wR < 0.5) continue; if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);      // (his feet alone are asked for below; what hangs under his hips was read and used by nobody)
          feet[wL >= 0.5 ? 'Left' : 'Right'].push([v.x, v.y, v.z]); } }
      const H = loc(P.hips), K = SE.down, legs = { R: {}, wrote: false, keepKnee: K.knees === 'keep', tuck: K.tuck !== false };
      /* (his bottom: `hipOver` under his hip joints. Read from his skin it cannot be: his scan is his robe, and what
         hangs lowest under his hips in a seated take is the robe's skirt, 24 to 31 cm down (measured twice, and lifted
         off the chair both times: photographed). A seated man's hip joints stand some 12 to 15 cm over the seat
         (measured on the two new monks in the library's chair-sit: 15, in thick robes) */
      const bottom = H.y - (K.hipOver != null ? K.hipOver : 0.13), drop = bottom - (SE.y - (K.sink != null ? K.sink : 0.01));
      for (const S0 of ['Left', 'Right']) { const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'); if (!up || !fore || !foot || !feet[S0].length) { console.warn(P.key + ': no ' + S0 + ' leg to seat'); return null; }
        const A0 = loc(foot), K0 = loc(fore);
        let sole = Infinity; for (const q of feet[S0]) if (q[1] < sole) sole = q[1];
        let footQ = P.group.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foot.getWorldQuaternion(new THREE.Quaternion()));
        /* A FOOT LAID FLAT (K.flat: v26.2 debug, the masters' feet on the ground). A chair-sit made for a higher seat
           holds the foot toe down; set on the ground as the take has it, the foot stood on its toes. So the foot is turned
           about its own breadth until the lowest of its heel and the lowest of its toes are level (the sole flat on the
           ground), the turn taken at the ankle, and the ankle set by the sole so turned */
        if (K.flat) { const toe = bone(S0 + 'ToeBase'), T0 = toe ? loc(toe) : null;
          if (T0) { const fd = new THREE.Vector3(T0.x - A0.x, 0, T0.z - A0.z); if (fd.lengthSq() > 1e-6) { fd.normalize();
            let s0 = Infinity, s1 = -Infinity; for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z; if (u < s0) s0 = u; if (u > s1) s1 = u; }
            const span = s1 - s0, heel = [0, Infinity], toes = [0, Infinity];
            for (const q of feet[S0]) { const u = (q[0] - A0.x) * fd.x + (q[2] - A0.z) * fd.z;
              if (u < s0 + 0.3 * span && q[1] < heel[1]) { heel[0] = u; heel[1] = q[1]; } if (u > s1 - 0.3 * span && q[1] < toes[1]) { toes[0] = u; toes[1] = q[1]; } }
            if (span > 0.08 && heel[1] < Infinity && toes[1] < Infinity && toes[0] - heel[0] > 0.05) {
              const d3 = new THREE.Vector3().copy(fd).multiplyScalar(toes[0] - heel[0]); d3.y = toes[1] - heel[1]; d3.normalize();
              const qF = new THREE.Quaternion().setFromUnitVectors(d3, fd); footQ = qF.clone().multiply(footQ);
              sole = Infinity; const pv = new THREE.Vector3();
              for (const q of feet[S0]) { pv.set(q[0] - A0.x, q[1] - A0.y, q[2] - A0.z).applyQuaternion(qF); if (pv.y + A0.y < sole) sole = pv.y + A0.y; }
              (legs.flat = legs.flat || {})[S0] = +(Math.atan2(d3.y, Math.hypot(d3.x, d3.z)) * 180 / Math.PI).toFixed(1); } } } }
        /* (the ankle where the take has it across the ground, its sole on it; the knee's pole well ahead of the take's knee) */
        legs.R[S0] = { up, fore, foot, ank: new THREE.Vector3(A0.x, A0.y - sole + (K.sole != null ? K.sole : -0.005), A0.z), pole: new THREE.Vector3(K0.x * 1.15, K0.y + 0.1, K0.z + 0.6),
          footQ, qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(),
          /* (a body whose legs are a graft on bones of their own beside its own legs: Grandmaster Pho's, leggraft.mjs,
             thigh and shin hung from his hips. They are turned as his own legs are turned, or his shins would stay
             where the take has them while his feet went where the seat lays them) */
          gUp: bone(S0 + 'LegGraftUp'), gLow: bone(S0 + 'LegGraftLow'), qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() }; }
      /* lowered by `drop`: the targets in the group's frame are where the ground is, so they do not move with him */
      P.restLegs = legs; P.model.position.set(0, -drop, 0); P.group.updateMatrixWorld(true); seatLegsLay(P);
      /* forward until the shins clear the seat's front face */
      let back = Infinity; const apron = K.apron != null ? K.apron : 0.14;
      for (const S0 in legs.R) { const r = legs.R[S0], Kn = loc(r.fore), An = loc(r.foot);
        for (const h of [SE.y, SE.y - apron]) { const t = Kn.y > An.y ? Math.max(0, Math.min(1, (Kn.y - h) / (Kn.y - An.y))) : 0; back = Math.min(back, Kn.z + t * (An.z - Kn.z) - H.z); } }
      const fwd = Math.max(0, K.edge + (K.r != null ? K.r : 0.055) - back);
      /* (measured with his model at the group's origin; played, it stands where `centre` puts his hips, `off`, and
         `fwd` further forward: the feet go with him) */
      const off = P.off[name] || [0, 0];
      for (const S0 in legs.R) { const r = legs.R[S0]; r.ank.x -= off[0]; r.ank.z += fwd - off[1]; r.pole.x -= off[0]; r.pole.z += fwd - off[1]; }
      armsBack(P); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      return { legs, lift: -drop, fwd, rep: { bottom: +bottom.toFixed(3), drop: +drop.toFixed(3), fwd: +fwd.toFixed(3), shins: +back.toFixed(3), flat: legs.flat || null } };
    }
    /* A KNEEL LAID ON THE FLOOR (v26.18). The kneel the woman who serves him and Ton wear in the hall was made on
       another body, and on theirs it knelt with the shins in the air: measured in the lab, her knees 13 and 16 cm over
       the tile, her ankles 15 and 17, the whole body held up on the tips of her toes behind her (the lowest of her skin),
       and the same on Ton. A real kneel sits back on the heels: the knees on the floor in front, the shins flat along it,
       the tops of the feet flat behind, the hips a little over the heels. So the body is let down (`drop`), the take's
       thigh kept to its own heading in plan and brought down until the knee is on the floor, the shin laid flat back
       along its own heading, and the foot turned to point back along the floor: the legs laid by the seated legs' own
       layer (seatLegsLay, armTo), only while the kneel is worn (P.kneelTakes, seatShare). Measured at the window's middle
       of the take; its own legs barely move across the window (the knees 2 cm) */
    function kneelLegs(P, name = 'seiza', K = {}) {
      if (!P || !P.ready || !P.acts[name] || !P.hips || P.kneelTakes) return null;
      const drop = K.drop != null ? K.drop : 0.09, kneeY = K.knee != null ? K.knee : 0.065, ankY = K.ankle != null ? K.ankle : 0.065, toeY = K.toe != null ? K.toe : 0.055;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P);
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {};
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0);
      const m0 = P.model.position.clone(); P.model.position.set(0, 0, 0); P.group.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), gq = P.group.getWorldQuaternion(new THREE.Quaternion()).invert();
      const loc = (b) => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
      const legs = { R: {}, kneel: true }, rep = {};
      for (const S0 of ['Left', 'Right']) {
        const up = bone(S0 + 'UpLeg'), fore = bone(S0 + 'Leg'), foot = bone(S0 + 'Foot'), toe = bone(S0 + 'ToeBase');
        if (!up || !fore || !foot || !toe) { console.warn(P.key + ': no ' + S0 + ' leg to kneel'); legs.R = null; break; }
        const H = loc(up), Kn = loc(fore), An = loc(foot), Tn = loc(toe);
        const L1 = H.distanceTo(Kn), L2 = Kn.distanceTo(An), L3 = An.distanceTo(Tn);
        H.y -= drop;
        const th = new THREE.Vector2(Kn.x - H.x, Kn.z - H.z).normalize(), dy1 = H.y - kneeY, r1 = Math.sqrt(Math.max(0, L1 * L1 - dy1 * dy1));
        const knee = new THREE.Vector3(H.x + th.x * r1, kneeY, H.z + th.y * r1);
        const sh = new THREE.Vector2(An.x - Kn.x, An.z - Kn.z).normalize(), dy2 = kneeY - ankY, r2 = Math.sqrt(Math.max(0, L2 * L2 - dy2 * dy2));
        const ank = new THREE.Vector3(knee.x + sh.x * r2, ankY, knee.z + sh.y * r2);
        const ft = new THREE.Vector2(Tn.x - An.x, Tn.z - An.z).normalize(), dy3 = ankY - toeY, r3 = Math.sqrt(Math.max(0, L3 * L3 - dy3 * dy3));
        const vNow = new THREE.Vector3().subVectors(Tn, An).normalize(), vNew = new THREE.Vector3(ft.x * r3, toeY - ankY, ft.y * r3).normalize();
        const footQ = new THREE.Quaternion().setFromUnitVectors(vNow, vNew).multiply(gq.clone().multiply(foot.getWorldQuaternion(new THREE.Quaternion())));
        /* (the pole points out from the hip-to-ankle line through the knee wanted, so the solve puts the knee there and
           nowhere lower: a pole set under and before it drew the knees 2 cm into the tile, measured in the hall) */
        const ax = new THREE.Vector3().subVectors(ank, H).normalize(), foot0 = H.clone().addScaledVector(ax, new THREE.Vector3().subVectors(knee, H).dot(ax));
        const pole = knee.clone().addScaledVector(new THREE.Vector3().subVectors(knee, foot0).normalize(), 0.5);
        legs.R[S0] = { up, fore, foot, ank, pole, footQ,
          qUp: new THREE.Quaternion(), qFore: new THREE.Quaternion(), qFoot: new THREE.Quaternion(), gUp: null, gLow: null, qGUp: new THREE.Quaternion(), qGLow: new THREE.Quaternion() };
        rep[S0] = { kneeWas: +Kn.y.toFixed(3), ankleWas: +An.y.toFixed(3), toeWas: +Tn.y.toFixed(3), knee: [knee.x, knee.z].map(v => +v.toFixed(3)), ankle: [ank.x, ank.z].map(v => +v.toFixed(3)) };
      }
      A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]); P.model.position.copy(m0); P.mixer.update(0); P.group.updateMatrixWorld(true);
      if (!legs.R) return null;
      P.offY[name] = (P.offY[name] || 0) + drop; P.restLegs = legs; P.kneelTakes = new RegExp('^' + name + '$');
      personSettle(P); P.kneelRep = rep; return rep;
    }
    /* THE KNEELERS' HANDS ON THEIR THIGHS (v26.18). Laid on the floor, the kneel's own arms hung straight down past the
       thighs to the tile, photographed from her side and front in the hall: a woman kneeling to serve, and Ton kneeling
       beside the mat, rest their hands on their thighs. The seated people's own layer lays them (restHands, 'lap': the
       hands on what the body offers under them), solved in the kneel at its window's middle and drawn only while the
       kneel is worn (`only`), with the kneeling crowd's own options (c_crowd.js KNEEL_HANDS: the wrist solved against
       its forearm; the monks' options left her wrists 35 degrees toward the thumb, jointscan) */
    function kneelHands(P, name = 'seiza', K = { how: 'lap', out: 0.035, inner: 0, turn: 0.2 }) {
      if (!P || !P.ready || !P.acts[name] || !P.kneelTakes) return null;
      const W = P.win && P.win[name], A = P.acts[name], d = A.getClip().duration, w0 = {}, pw0 = Object.assign({}, P.w);
      for (const k in P.acts) { w0[k] = P.acts[k].getEffectiveWeight(); P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      for (const k in P.w) P.w[k] = 0; P.w[name] = 1;
      const t0 = A.time; A.time = W ? (((W[0] + W[1] / 2) % d) + d) % d : d / 2; P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      const r = restHands(P, K);
      if (P.restHands) P.restHands.only = new RegExp('^' + name + '$');
      armsBack(P); A.time = t0; for (const k in P.acts) P.acts[k].setEffectiveWeight(w0[k]);
      for (const k in P.w) delete P.w[k]; Object.assign(P.w, pw0); P.mixer.update(0); personSettle(P); P.group.updateMatrixWorld(true);
      return r;
    }
    const _slA = new THREE.Vector3(), _slB = new THREE.Vector3(), _slQ = new THREE.Quaternion();
    const _slQ1 = new THREE.Quaternion(), _slQ2 = new THREE.Quaternion(), _slQ3 = new THREE.Quaternion(), _slQ4 = new THREE.Quaternion(), _slQd = new THREE.Quaternion(), _slQp = new THREE.Quaternion();
    /* (how far he wears a take that SITS, by the takes' weights: a seated man's legs are laid only while he sits. In the
       late afternoon's photograph the masters stand in Idle_3, and laid there their feet were pinned to where they
       sit: v26.2 debug. A fade between a seat and a stand lays them that share of the way) */
    const _slT = new THREE.Quaternion();
    function seatShare(P) { if (P.kneelTakes) { let k = 0; for (const n in P.w) if (P.kneelTakes.test(n)) k += P.w[n]; return Math.min(1, k); }
      const so = P.o.seat; if (!so || !so.takes) return 1 - (P.riseK || 0); let k = 0; for (const n in P.w) if (so.takes.test(n)) k += P.w[n]; return Math.min(1, k) * (1 - (P.riseK || 0)); }
    /* THE SHIN SWUNG, THE KNEE KEPT (o.seat.down.knees 'keep': Grandmaster Pho). His robe below the waist is cloth baked
       round each take's own thighs (robesim, robeshell: v24.47), so legs laid from the hip (armTo) lifted his knees
       through it: skin through the white, photographed (v26.2 debug). So his thigh stays as the take has it and only the
       shin turns about the knee, the ankle brought to the height the seat lays it at, kept to the take's own reach
       aside, the rest of its reach forward or (`tuck`) back under the seat: a man sitting with his feet drawn in */
    const _skK = new THREE.Vector3(), _skA = new THREE.Vector3(), _skF = new THREE.Vector3(), _skL = new THREE.Vector3(), _skN = new THREE.Vector3(), _skQ = new THREE.Quaternion(), _skP = new THREE.Quaternion();
    function shinTo(r, yT, tuck) {
      r.fore.getWorldPosition(_skK); r.foot.getWorldPosition(_skA);
      const L = _skK.distanceTo(_skA); if (!(L > 1e-4)) return;
      const dy = Math.max(-L + 1e-4, Math.min(L - 1e-4, yT - _skK.y));
      _skF.set(0, 0, 1).applyQuaternion(_slQ); _skF.y = 0; _skF.normalize();            // (the body's front, flat)
      const ax = _skA.x - _skK.x, az = _skA.z - _skK.z, along = ax * _skF.x + az * _skF.z;
      _skL.set(ax - along * _skF.x, 0, az - along * _skF.z);                            // (the take's reach aside, kept)
      const room = L * L - dy * dy - _skL.lengthSq(), c = room > 0 ? Math.sqrt(room) * (tuck ? -1 : Math.sign(along) || 1) : 0;
      _skN.set(_skK.x + _skL.x + _skF.x * c, _skK.y + dy, _skK.z + _skL.z + _skF.z * c);
      _skA.sub(_skK).normalize(); _skN.sub(_skK).normalize();
      _skQ.setFromUnitVectors(_skA, _skN); r.fore.getWorldQuaternion(_skP); _skQ.multiply(_skP);
      r.fore.parent.getWorldQuaternion(_skP); r.fore.quaternion.copy(_skP.invert().multiply(_skQ)); r.fore.updateWorldMatrix(false, true);
    }
    function seatLegsLay(P) {
      const LG = P.restLegs; if (!LG) return;
      const share = seatShare(P); if (!(share > 0.001)) return;
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_slQ);
      for (const S0 in LG.R) { const r = LG.R[S0];
        if (!LG.wrote) { r.qUp.copy(r.up.quaternion); r.qFore.copy(r.fore.quaternion); r.qFoot.copy(r.foot.quaternion);
          if (r.gUp) r.qGUp.copy(r.gUp.quaternion); if (r.gLow) r.qGLow.copy(r.gLow.quaternion); }
        if (r.gUp) { r.up.getWorldQuaternion(_slQ1); r.fore.getWorldQuaternion(_slQ2); r.gUp.getWorldQuaternion(_slQ3); if (r.gLow) r.gLow.getWorldQuaternion(_slQ4); }
        _slA.copy(r.ank); P.group.localToWorld(_slA); _slB.copy(r.pole); P.group.localToWorld(_slB);
        if (LG.keepKnee) shinTo(r, _slA.y, LG.tuck); else armTo({ up: r.up, fore: r.fore, hand: r.foot }, _slA, _slB);
        r.foot.parent.getWorldQuaternion(_hq2); _hq.copy(_slQ).multiply(r.footQ); r.foot.quaternion.copy(_hq2.invert().multiply(_hq)); r.foot.updateWorldMatrix(false, true);
        /* (a graft's thigh turned in the world as his own thigh was, and its shin as his own shin: D = after x before^-1) */
        if (r.gUp) { r.up.getWorldQuaternion(_slQd).multiply(_slQ1.invert()); _slQ3.premultiply(_slQd);
          r.gUp.parent.getWorldQuaternion(_slQp); r.gUp.quaternion.copy(_slQp.invert().multiply(_slQ3)); r.gUp.updateWorldMatrix(false, true);
          if (r.gLow) { r.fore.getWorldQuaternion(_slQd).multiply(_slQ2.invert()); _slQ4.premultiply(_slQd);
            r.gLow.parent.getWorldQuaternion(_slQp); r.gLow.quaternion.copy(_slQp.invert().multiply(_slQ4)); r.gLow.updateWorldMatrix(false, true); } }
        /* (part of the way, while he goes from sitting to standing or back: each turn eased from the take's own) */
        if (share < 0.999) { for (const [b, q0] of [[r.up, r.qUp], [r.fore, r.qFore], [r.foot, r.qFoot], [r.gUp, r.qGUp], [r.gLow, r.qGLow]]) { if (!b) continue;
            _slT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_slT, share); }
          r.up.updateWorldMatrix(false, true); if (r.gUp) r.gUp.updateWorldMatrix(false, true); } }
      LG.wrote = true;
    }
    /* A HAND OF ONE PIECE, MEASURED (tools/probes/handaxes.mjs reads the same from the file): its skin in the hand bone's
       own bind frame, and its three axes (the longest is the fingers' line, signed toward the tip bone; the shortest, the
       palm's facing, signed toward his middle as his arms hang at his sides in the bind pose); how long the hand is
       along its fingers and how far the palm's skin stands from the bone. Chad's monk's tip bone lies 27 to 31 degrees
       off his fingers' line: laid by it, his two hands met only at the heels, in a V */
    function handAxes(P, A, sd) {
      const a = A[sd], hand = a.hand, tip = hand.children.find(ch => ch.isBone), pts = [], S0 = sd === 'L' ? 'Left' : 'Right', v = new THREE.Vector3(); let ri = null;
      for (const o of P.lv[1] || []) { if (!o.skeleton) continue; const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1, sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight; if (bi < 0 || !sI || !sW) continue;
        const bw = new THREE.Matrix4().copy(o.skeleton.boneInverses[bi]).invert(); if (!ri) ri = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(bw)).invert();
        const pos = o.geometry.attributes.position, bwI = o.skeleton.boneInverses[bi];
        for (let i = 0; i < pos.count; i++) { let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); } if (w < 0.6) continue;
          v.fromBufferAttribute(pos, i).applyMatrix4(o.bindMatrix).applyMatrix4(bwI); pts.push(v.clone()); } }
      if (pts.length < 30 || !ri) { console.warn(P.key + ': too little skin on his ' + S0 + ' hand to measure'); return null; }
      const mean = new THREE.Vector3(); for (const q of pts) mean.add(q); mean.multiplyScalar(1 / pts.length);
      const Cv = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (const q of pts) { const d = [q.x - mean.x, q.y - mean.y, q.z - mean.z]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] += d[r] * d[c]; }
      const axes = []; for (let e = 0; e < 3; e++) { let x = [0.3 + e, 0.7, 0.2 - e];
        for (let it = 0; it < 300; it++) { x = [0, 1, 2].map(r => Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]); const l = Math.hypot(x[0], x[1], x[2]) || 1; x = x.map(u => u / l); }
        const lam = [0, 1, 2].reduce((sm, r) => sm + (Cv[r][0] * x[0] + Cv[r][1] * x[1] + Cv[r][2] * x[2]) * x[r], 0); axes.push(new THREE.Vector3(x[0], x[1], x[2]));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Cv[r][c] -= lam * x[r] * x[c]; }
      const fL = axes[0].clone(); if (tip ? fL.dot(tip.position) < 0 : fL.dot(a.fL) < 0) fL.negate();
      let len = 0; for (const q of pts) len = Math.max(len, q.dot(fL));
      const nL = axes[2].clone().addScaledVector(fL, -axes[2].dot(fL)).normalize();
      { const bw = nL.clone().applyQuaternion(ri.clone().invert()); if (bw.x * (S0 === 'Left' ? 1 : -1) > 0) nL.negate(); }
      const ds = pts.map(q => q.dot(nL)).sort((x, y) => x - y);
      return { fL, nL, aL: new THREE.Vector3().crossVectors(nL, fL).normalize(), len, depth: ds[Math.floor(ds.length * 0.97)] };
    }
    function restHands(P, K = {}) {
      const A = P && P.ready ? armsOf(P) : null, skins = P.lv[1]; P.restHands = null; P.restRep = null;
      if (!A || !skins || !skins.length) return null;
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      armsBack(P); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true);
      if (P.upr) { uprightLay(P); P.group.updateMatrixWorld(true); }
      /* (his legs where his seat lays them: the lap the hands lie on is theirs) */
      if (P.restLegs) { seatLegsLay(P); P.group.updateMatrixWorld(true); }
      /* (the take's own turns kept, so that what is solved here is taken off again: armsBack) */
      for (const sd in A) { const a = A[sd]; a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
      const loc = (b, out) => { b.getWorldPosition(out); return P.group.worldToLocal(out); };
      const R = {}, rep = {};
      /* how 'lap': his body without his arms, as heights over the ground on a grid in his own frame */
      const CELL = 0.012, X0 = -0.6, Z0 = -0.6, NX = 100, NZ = 112, H = new Float32Array(NX * NZ).fill(-Infinity), v = new THREE.Vector3();
      /* (and the same points in cells of 3 cm, so an arm can be swept through him at its own thickness: clearSeg) */
      const VC = 0.03, near = [];
      /* (the heights are his LAP's: nothing over his hip joints by more than 30 cm is read into them. Sought nearer his
         hips, a palm's place came under his face, and the highest thing drawn there was his nose) */
      const hipB = bone('Hips'), LAPTOP = hipB ? loc(hipB, new THREE.Vector3()).y + 0.3 : Infinity; P.group.updateWorldMatrix(true, false); const gInv = new THREE.Matrix4().copy(P.group.matrixWorld).invert();
      for (const q of skins) { const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos || !si || !sw || !q.skeleton) continue;
        const arm = q.skeleton.bones.map(b => /(Shoulder|Arm|Hand)|^Drape/.test(b.name));
        const SM = FASTSKIN ? skinMats(q) : null;
        const K9 = skRows(q); for (let i = 0; i < pos.count; i++) { let a = 0; for (let c = 0; c < 4; c++) if (arm[skI(K9, i, c)]) a += skW(K9, i, c); if (a > 0.3) continue;
          if (SM) skinVertex(q, i, v, SM); else q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld).applyMatrix4(gInv);
          near.push(v.x, v.y, v.z);
          if (v.y > LAPTOP) continue;
          const cx = Math.round((v.x - X0) / CELL), cz = Math.round((v.z - Z0) / CELL); if (cx < 0 || cz < 0 || cx >= NX || cz >= NZ) continue; if (v.y > H[cz * NX + cx]) H[cz * NX + cx] = v.y; } }
      const H2 = new Float32Array(NX * NZ); for (let cz = 0; cz < NZ; cz++) for (let cx = 0; cx < NX; cx++) { let m = -Infinity; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const x = cx + dx, z = cz + dz; if (x >= 0 && z >= 0 && x < NX && z < NZ && H[z * NX + x] > m) m = H[z * NX + x]; } H2[cz * NX + cx] = m; }
      const top = (x, z) => { const cx = Math.round((x - X0) / CELL), cz = Math.round((z - Z0) / CELL); return cx < 0 || cz < 0 || cx >= NX || cz >= NZ ? -Infinity : H2[cz * NX + cx]; };
      const OUT = K.out != null ? K.out : 0.01, TURN = K.turn != null ? K.turn : 0.2, OFF0 = K.off != null ? K.off : 0.022, RATIO = K.ratio != null ? K.ratio : 0.87;
      const CURL = K.curl || [0.22, 0.38, 0.22], SPREAD = [1.0, 1.06, 1.14, 1.24];
      /* (is anything drawn of him within r of p? and is a segment clear of him at that thickness, from `from` of its
         length on, a ball of radius skipR about skipC aside: the cloth a palm lies on) */
      /* (25 Dec 2026: the cells laid out as one block and their points one cell after another, where each cell had been looked up by its number among thousands, at each of a hundred and twenty-five round every place tried; a cell no part of which is within r is not opened. The answer is the same: whether any point is nearer than r) */
      let GR = null; const cells = () => { const n = near.length / 3, C = new Int32Array(near.length), lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; for (let i = 0; i < near.length; i++) { const c = C[i] = Math.floor(near[i] / VC), a = i % 3; if (c < lo[a]) lo[a] = c; if (c > hi[a]) hi[a] = c; }
        if (!n) return { n: 0 }; const ny = hi[1] - lo[1] + 1, nz = hi[2] - lo[2] + 1, at = new Int32Array((hi[0] - lo[0] + 1) * ny * nz + 1), k = new Int32Array(n), P = new Float64Array(near.length);
        for (let i = 0; i < n; i++) { k[i] = ((C[i * 3] - lo[0]) * ny + C[i * 3 + 1] - lo[1]) * nz + C[i * 3 + 2] - lo[2]; at[k[i] + 1]++; } for (let i = 1; i < at.length; i++) at[i] += at[i - 1]; const to = at.slice(); for (let i = 0; i < n; i++) { const j = to[k[i]]++ * 3; P[j] = near[i * 3]; P[j + 1] = near[i * 3 + 1]; P[j + 2] = near[i * 3 + 2]; }
        return { n, lo, hi, ny, nz, at, P }; };
      const nearBody = (p, r) => { if (!GR) GR = cells(); if (!GR.n) return false; const { lo, hi, ny, nz, at, P } = GR, n = Math.ceil(r / VC), px = p.x, py = p.y, pz = p.z, cx = Math.floor(px / VC), cy = Math.floor(py / VC), cz = Math.floor(pz / VC), r2 = r * r, far = r2 + 1e-9, x1 = Math.min(hi[0], cx + n), y1 = Math.min(hi[1], cy + n), z1 = Math.min(hi[2], cz + n);
        for (let ix = Math.max(lo[0], cx - n); ix <= x1; ix++) { const gx = ix < cx ? px - (ix + 1) * VC : ix > cx ? ix * VC - px : 0, hx = gx * gx; if (hx > far) continue;
          for (let iy = Math.max(lo[1], cy - n); iy <= y1; iy++) { const gy = iy < cy ? py - (iy + 1) * VC : iy > cy ? iy * VC - py : 0, hy = hx + gy * gy; if (hy > far) continue;
            for (let iz = Math.max(lo[2], cz - n); iz <= z1; iz++) { const gz = iz < cz ? pz - (iz + 1) * VC : iz > cz ? iz * VC - pz : 0; if (hy + gz * gz > far) continue; const k = ((ix - lo[0]) * ny + iy - lo[1]) * nz + iz - lo[2];
              for (let i = at[k] * 3, e = at[k + 1] * 3; i < e; i += 3) { const x = P[i] - px, y = P[i + 1] - py, z = P[i + 2] - pz; if (x * x + y * y + z * z < r2) return true; } } } }
        return false; };
      const clearSeg = (A0, B0, r, from, skipC, skipR) => { const p = new THREE.Vector3();
        for (let s = 0; s <= 12; s++) { const u = from + (1 - from) * s / 12; p.lerpVectors(A0, B0, u); if (skipC && p.distanceTo(skipC) < skipR) continue; if (nearBody(p, r)) return false; }
        return true; };
      for (const [sd, S0, sg] of [['L', 'Left', 1], ['R', 'Right', -1]]) {
        const a = A[sd], bu = bone(S0 + 'UpLeg'), bk = bone(S0 + 'Leg'); if (!bu || !bk) continue;
        const U = loc(bu, new THREE.Vector3()), Kn = loc(bk, new THREE.Vector3()), Sh = loc(a.up, new THREE.Vector3()), E0 = loc(a.fore, new THREE.Vector3()), W0 = loc(a.hand, new THREE.Vector3());
        const la = Sh.distanceTo(E0), lb = E0.distanceTo(W0), th = new THREE.Vector3(Kn.x - U.x, 0, Kn.z - U.z).normalize(), across = new THREE.Vector3(th.z, 0, -th.x); if (across.x * sg < 0) across.negate();
        const HM = a.fingers ? null : handAxes(P, A, sd), PALM = HM ? HM.len * 0.45 : a.palm, OFF = HM ? Math.max(0.015, HM.depth) : OFF0;
        const phi = -sg * TURN, fh = new THREE.Vector3(th.x * Math.cos(phi) + th.z * Math.sin(phi), 0, -th.x * Math.sin(phi) + th.z * Math.cos(phi));
        let best = null;
        /* (WHERE ON THE THIGH. With `at`, the palm there or as near it as his arm reaches. Without, wherever along the
           thigh leaves his elbow bent as a resting arm is bent: the reach from his shoulder to his wrist `ratio` of the
           arm's whole length (0.87: about 120 degrees inside the elbow). At a fixed share of the thigh, the long arms of
           the two monks made here reached their knees all but straight: photographed full size, 12 Nov) */
        /* (the hand's frame with its palm's middle at Cp and its fingers toward d seen from above: the fingers following
           the cloth's slope along d, the palm facing the cloth. A hand at rest lies within twenty degrees of level along
           its fingers, and its palm within twenty-five of facing straight down: the cloth's slope is followed only that far) */
        const frameAt = (Cp, d) => { const e = 0.03, cx = Cp.x, cz = Cp.z, sl = (top(cx + d.x * e, cz + d.z * e) - top(cx - d.x * e, cz - d.z * e)) / (2 * e), gx = (top(cx + 0.025, cz) - top(cx - 0.025, cz)) / 0.05, gz = (top(cx, cz + 0.025) - top(cx, cz - 0.025)) / 0.05;
          if (!isFinite(sl) || !isFinite(gx) || !isFinite(gz)) return null;
          const f = new THREE.Vector3(d.x, Math.max(-0.36, Math.min(0.15, sl)), d.z).normalize(), nS = new THREE.Vector3(-gx, 1, -gz).normalize();
          if (nS.y < Math.cos(0.44)) { const hz = Math.hypot(nS.x, nS.z) || 1; nS.set(nS.x / hz * Math.sin(0.44), Math.cos(0.44), nS.z / hz * Math.sin(0.44)); }
          /* (K.palmUp, v26.6: THE PALM TURNED UP, the hand's back on the cloth, for a body whose take holds its forearms
             rolled palm up: the hermit in the pale yellow shawl's wrists stood wrung 56 to 77 degrees at every setting of
             a palm laid down. A seated sage's hands rest so on his knees as often as palm down. Absent, all as it was) */
          const n = K.palmUp ? nS.clone() : nS.clone().negate(); n.addScaledVector(f, -n.dot(f)).normalize();
          /* (K.palmTilt, v26.6: { L, R } radians, the palm turned about the fingers' line toward his middle, the hand on its
             little finger's edge that much: a resting hand lies so as often as flat, and the forearm turns that much less.
             Absent, flat as before) */
          const tilt = K.palmTilt && K.palmTilt[sd]; if (tilt) n.applyAxisAngle(f, sg * (K.palmUp ? -tilt : tilt)).normalize();
          return { f, n, W: Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF) }; };
        const ts = K.at != null ? Array.from({ length: 13 }, (_, k) => K.at - 0.04 * k) : Array.from({ length: 15 }, (_, k) => 0.28 + 0.04 * k);
        for (const t of ts) {
          /* (on the CREST of what is drawn over the thigh: the highest point across its line within six centimetres of
             `out`, the inner one where two are within 4 mm. Laid where the robe falls away down the thigh's outer side,
             a hand followed that slope and hung down it, fingers to the floor: photographed on monk B's left, 12 Nov) */
          /* (`inner`: how far toward his middle the crest may be sought. On a robe that drapes one lap over both knees the
             crest is between them, and both hands went to it, one on the other: photographed on Chad's monk) */
          let cx = 0, cz = 0, cy = -Infinity;
          for (let o = -(K.inner != null ? K.inner : 0.06); o <= 0.0601; o += 0.01) { const x = U.x + (Kn.x - U.x) * t + across.x * (OUT + o), z = U.z + (Kn.z - U.z) * t + across.z * (OUT + o), y = top(x, z); if (y > cy + 0.004) { cx = x; cz = z; cy = y; } }
          if (!(cy > 0.05)) continue;
          const Cp = new THREE.Vector3(cx, cy, cz), fr = frameAt(Cp, fh); if (!fr) continue;
          const { f, n, W } = fr, dS = W.distanceTo(Sh);
          if (dS > la + lb - 0.012 || dS < Math.abs(la - lb) + 0.03) continue;
          /* (and nearer the thigh's middle where the reach cannot be had: where every place on it left his arm straighter
             than that, the nearest to his shoulder was his hip crease, and his elbow went out to his side as a hand on a
             hip does: Chad's monk's right, photographed full size, 12 Nov) */
          const score = K.at != null ? 0 : Math.abs(dS / (la + lb) - RATIO) + 0.25 * Math.abs(t - 0.55);
          if (!best || score < best.score) best = { t, Cp, W, f, n, score, ratio: dS / (la + lb) };
          if (K.at != null) break; }
        if (!best) { console.warn(P.key + ': his ' + S0 + ' hand cannot reach his thigh: left as the take has it'); continue; }
        /* (his elbow's HINGE, read off the take he rests in. The takes on these rigs keep the forearm in one plane of the
           upper arm's frame, 0.0 degrees out of it at every key (masters/v25.3/measure/hinge.cjs, run on each monk's
           file: the tracker's §15.3), so one flexed moment names it; and the forearm's turn about its own line is kept as
           the take has it, as theirs never roll it) */
        if (!a.hinge) { const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
          const h = new THREE.Vector3().crossVectors(uL, dL); if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6); h.normalize();
          const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
          a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) }; }
        /* THE ELBOW (12 Nov, the first pictures of it seen full size: both elbows had gone back and IN, inside his flank,
           and each forearm came out through the roll of his robe at his waist). An arm at rest has its elbow behind the
           line from the shoulder to the wrist and below it, turned out from the side only as far as it must be: so it is
           turned out from straight behind a step at a time until the upper arm and the forearm, each swept at its own
           thickness, pass clear of what is drawn of him without his arms (the cloth under the palm aside). The arm is
           then solved as an arm, about its own elbow's hinge (armHinge) */
        const back = th.clone().negate();
        const findElbow = (Wt, Cpt) => { const T = Wt.clone().sub(Sh).normalize(), dW = Math.min(Sh.distanceTo(Wt), la + lb - 1e-3), ca = (la * la + dW * dW - lb * lb) / (2 * la * dW), sa = Math.sqrt(Math.max(0, 1 - ca * ca));
          let B = across.clone();
          for (let psi = 0.35; psi <= 1.56; psi += 0.087) {
            const Bp = back.clone().multiplyScalar(Math.cos(psi)).addScaledVector(across, Math.sin(psi)); Bp.y -= 0.4;
            Bp.addScaledVector(T, -Bp.dot(T)); if (Bp.lengthSq() < 1e-8) continue; B = Bp.normalize();
            const E = Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa);
            if (clearSeg(Sh, E, 0.045, 0.3) && clearSeg(E, Wt, 0.035, 0, Cpt, 0.12)) return { pdir: B, psi, E, clear: true }; }
          return { pdir: B, psi: 1.56, E: Sh.clone().addScaledVector(T, la * ca).addScaledVector(B, la * sa), clear: false }; };
        let el = findElbow(best.W, best.Cp);
        /* (THE HAND ALONG ITS FOREARM: its fingers carried on along the forearm's own line seen from above, a quarter of
           the way toward the thigh's, and the elbow found again for that wrist. Laid along the thigh while the forearm came
           in from his side, each wrist was bent sideways, by up to fifty degrees: photographed full size, 12 Nov) */
        /* (K.along, v26.7: the forearm's share of that line; K.alongIt, how many times the step is taken, the elbow
           found again for each new wrist; K.handYaw { L, R }, radians the line is then turned about the upright before
           the hand is laid along it. At a quarter toward the thigh, the hermit in the pale yellow shawl's left hand,
           palm up, stood bent 35 degrees toward its little finger, the end of a real wrist's range (jointscan, v26.7's
           build); the whole way along the forearm four times over, the elbow moved each time and left the wrist bent 38
           to 47 degrees toward the thumb and the forearm wrung 115 to 122. Absent, a share of 0.75 and one step, as before) */
        { const SH = K.along != null ? K.along : 0.75, IT = K.alongIt || 1, YW = K.handYaw && K.handYaw[sd];
          for (let it = 0; it < IT; it++) { const fa = best.W.clone().sub(el.E); fa.y = 0;
            if (!(fa.lengthSq() > 1e-6)) break; const d2 = fa.normalize().multiplyScalar(SH).addScaledVector(th, 1 - SH); d2.y = 0; d2.normalize();
            if (YW) d2.applyAxisAngle(new THREE.Vector3(0, 1, 0), YW); const fr = frameAt(best.Cp, d2);
            if (!(fr && fr.W.distanceTo(Sh) < la + lb - 0.012)) break; best.f = fr.f; best.n = fr.n; best.W = fr.W; el = findElbow(best.W, best.Cp); } }
        /* (K.flexMax, v26.3: THE WRIST KEPT NEAR STRAIGHT. The brown hermit's body is short from hip to shoulder, so his
           elbow hangs at the height of his knees and his forearm climbs to them; his hand, laid along the cloth where it
           falls away over the knee, was bent down at the wrist 40 degrees (measured, tools/probes/jointscan.mjs; a real
           man's palm rests on top of the knee with the wrist near straight and only the fingers curving down over it:
           masters/v26.3/make.sh). So the hand is turned up about its own across-axis, its palm's middle where it was,
           until it bends toward the palm no more than flexMax from the forearm's line, the elbow found again each time) */
        const flexHold = () => { for (let it = 0; it < 4; it++) {
          const e = best.W.clone().sub(el.E).normalize(), f = best.f, n = best.n, ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
          const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
          const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
          best.f = f.clone().applyQuaternion(q).normalize(); best.n = n.clone().applyQuaternion(q).normalize();
          best.W = best.Cp.clone().addScaledVector(best.f, -PALM).addScaledVector(best.n, K.palmUp ? OFF : -OFF);
          el = findElbow(best.W, best.Cp); } };
        if (K.flexMax != null) flexHold();
        /* (K.wristSolve, v26.7: THE HAND'S LINE SOLVED AGAINST ITS FOREARM. Laid along a line of fixed shares (above),
           the hermit in the pale yellow shawl's left wrist, palm up, stood 35 degrees toward its little finger; a whole
           share, 40 the same way; turned 26 degrees by hand either way, 35 toward the thumb or 50 toward the little
           finger, the forearm wrung past its range (jointscan, v26.7): each new wrist moves the elbow found for it. So
           the hand's line over the cloth is tried every four degrees within sixty either side of where it stands, the
           elbow found for each, and the one kept whose wrist is nearest straight with its forearm turned within a
           forearm's range and its elbow clear of him, each measured as tools/probes/jointscan.mjs measures it) */
        /* (K.flexAfter, v26.8: THE WRIST KEPT NEAR STRAIGHT WHILE ITS LINE IS SOLVED. wristSolve lays the hand again along the
           cloth's slope for each line it tries and lets the wrist bend toward the palm up to 25 degrees; on a body whose rest
           holds it to flexMax (the brown hermit's, v26.3) each line tried is held to flexMax first, its elbow found again,
           and only then measured. Held after the pick instead, the hold moved his elbow and undid the pick: his left wrist
           stood 25 to 34 degrees toward its little finger, worse than the 20 to 27 it was mended for (jointscan, v26.9's
           first build). holdOf is flexHold's own turn, on a line being tried. Absent, all as it was) */
        const holdOf = (fr, e0) => { let f = fr.f, n = fr.n, W = fr.W, e1 = e0;
          for (let it = 0; it < 4; it++) { const e = W.clone().sub(e1.E).normalize(), ne = n.clone().addScaledVector(e, -n.dot(e)); if (ne.lengthSq() < 1e-8) break; ne.normalize();
            const flex = Math.atan2(f.dot(ne), f.dot(e)); if (flex <= K.flexMax + 0.005) break;
            const ax = new THREE.Vector3().crossVectors(n, f).normalize(), q = new THREE.Quaternion().setFromAxisAngle(ax, flex - K.flexMax);
            f = f.clone().applyQuaternion(q).normalize(); n = n.clone().applyQuaternion(q).normalize();
            W = best.Cp.clone().addScaledVector(f, -PALM).addScaledVector(n, K.palmUp ? OFF : -OFF); e1 = findElbow(W, best.Cp); }
          return { fr: { f, n, W }, el: e1 }; };
        if (K.wristSolve) { const wsUp = new THREE.Vector3(0, 1, 0), wsD0 = new THREE.Vector3(best.f.x, 0, best.f.z), DG = 180 / Math.PI;
          if (wsD0.lengthSq() > 1e-8) { wsD0.normalize(); let wsPick = null;
            for (let wsK = -15; wsK <= 15; wsK++) { let wsFr = frameAt(best.Cp, wsD0.clone().applyAxisAngle(wsUp, wsK * 4 / DG)); if (!wsFr || wsFr.W.distanceTo(Sh) >= la + lb - 0.012) continue;
              let wsEl = findElbow(wsFr.W, best.Cp); if (!wsEl.clear) continue;
              if (K.flexAfter && K.flexMax != null) { const wsH = holdOf(wsFr, wsEl); wsFr = wsH.fr; wsEl = wsH.el; if (!wsEl.clear) continue; }
              const wsE = wsFr.W.clone().sub(wsEl.E).normalize(), wsU = wsEl.E.clone().sub(Sh).normalize(), wsRad = new THREE.Vector3().crossVectors(wsFr.n, wsFr.f).multiplyScalar(sg);
              const wsRe = wsRad.clone().addScaledVector(wsE, -wsRad.dot(wsE)).normalize(), wsNe = wsFr.n.clone().addScaledVector(wsE, -wsFr.n.dot(wsE)).normalize();
              const wsDev = Math.atan2(wsFr.f.dot(wsRe), wsFr.f.dot(wsE)) * DG, wsFlex = Math.atan2(wsFr.f.dot(wsNe), wsFr.f.dot(wsE)) * DG;
              const wsMed = new THREE.Vector3().crossVectors(wsU, wsE).normalize().multiplyScalar(sg), wsDn = wsU.clone().addScaledVector(wsE, -wsU.dot(wsE)).normalize();
              const wsTurn = Math.atan2(wsNe.dot(wsDn), wsNe.dot(wsMed)) * DG;
              const wsC = Math.max(0, Math.abs(wsDev) - 8) ** 2 + 2 * Math.max(0, Math.abs(wsTurn) - 85) ** 2 + Math.max(0, Math.abs(wsFlex) - 25) ** 2 + 0.01 * wsK * wsK;
              if (!wsPick || wsC < wsPick.c) wsPick = { c: wsC, fr: wsFr, el: wsEl, dev: wsDev, turn: wsTurn, flex: wsFlex, yaw: wsK * 4 }; }
            if (wsPick) { best.f = wsPick.fr.f; best.n = wsPick.fr.n; best.W = wsPick.fr.W; el = wsPick.el;
              best.solve = { yaw: wsPick.yaw, dev: +wsPick.dev.toFixed(1), turn: +wsPick.turn.toFixed(1), flex: +wsPick.flex.toFixed(1) }; } } }
        if (!el.clear) console.warn(P.key + ': his ' + S0 + ' arm finds no way clear of his body: laid turned out as far as was tried');
        const pdir = el.pdir, psiAt = el.psi;
        /* the fingers: his file's own at rest, each joint curled toward the palm about the hand's own across-axis,
           worked out once in the hand's own frame */
        /* (K.gather, v26.3: THE FINGERS TOGETHER. A hand at rest on a knee holds its fingers side by side; the brown
           hermit's file rests them apart, and laid from it his fingers stood 12 to 16 degrees apart, gaps a rake's:
           Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?". Each finger's first joint is turned
           about the palm's facing toward the middle finger's line, by `gather` of what it stands apart at rest) */
        let gat = null;
        if (K.gather) { const mh = bindWorldOf(P, a.hand); if (mh) { const rh = new THREE.Quaternion(); mh.decompose(new THREE.Vector3(), rh, new THREE.Vector3()); rh.invert();
          const dirOf = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), b2 = bone(S0 + 'Hand' + fn + '2'), m1 = b1 && bindWorldOf(P, b1), m2 = b2 && bindWorldOf(P, b2); if (!m1 || !m2) return null;
            const dd = new THREE.Vector3().setFromMatrixPosition(m2).sub(new THREE.Vector3().setFromMatrixPosition(m1)).applyQuaternion(rh); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)); };
          const tl = FINGERS.map(dirOf), tm = tl[1]; if (tm != null) gat = tl.map(t0 => t0 == null ? 0 : -K.gather * (t0 - tm));
          /* (K.converge: TOUCHING, NOT ONLY PARALLEL. Drawn together to his middle finger's line, his fingers lay side by
             side with a gap between each, being thinner than his knuckles are apart (photographed, v26.3, after the
             scan read them 0 to 2 degrees apart). A resting hand's fingers aim a little in, at a point some way before
             the middle knuckle, and touch: each finger's first joint is turned to aim at that point, K.converge metres
             before the middle knuckle along the middle finger's line) */
          if (K.converge && tm != null) { const kn = (fn) => { const b1 = bone(S0 + 'Hand' + fn + '1'), m1 = b1 && bindWorldOf(P, b1); return m1 ? new THREE.Vector3().setFromMatrixPosition(m1) : null; };
            const pm = kn('Middle'), ph0 = new THREE.Vector3().setFromMatrixPosition(mh); if (pm) {
              const toH = (w) => w.clone().sub(ph0).applyQuaternion(rh), pmH = toH(pm);
              const cH = pmH.clone().addScaledVector(a.fL, Math.cos(tm) * K.converge).addScaledVector(a.aL, Math.sin(tm) * K.converge);
              gat = FINGERS.map((fn, fi) => { const pk = kn(fn); if (!pk || tl[fi] == null) return 0; const dd = cH.clone().sub(toH(pk)); return Math.atan2(dd.dot(a.aL), dd.dot(a.fL)) - tl[fi]; }); } } } }
        /* (a finger's three turns at a curl of k times CURL: kept, so that K.drape can find each finger's own) */
        const fingerQs = (fi, k) => { const out = []; let rel = new THREE.Quaternion(); const ax = a.aL.clone();
          for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'Hand' + FINGERS[fi] + j); if (!b) break; const q0 = bindLocal(P, b); if (!q0) break;
            /* (this joint's parent turned in the hand's frame is `rel`; the across-axis in that parent's frame) */
            /* (toward the palm is a turn the other way about the across-axis: armsOf's aL is the palm's facing crossed
               with the fingers' line, and a finger turned about the fingers' line crossed with the palm's facing goes
               toward the palm) */
            const axP = ax.clone().applyQuaternion(rel.clone().invert()).normalize(), ang = CURL[j - 1] * SPREAD[fi] * k;
            const qj = new THREE.Quaternion().setFromAxisAngle(axP, -ang);
            if (j === 1 && gat) qj.multiply(new THREE.Quaternion().setFromAxisAngle(a.nL, gat[fi]));
            qj.multiply(q0);
            out.push({ b, q: qj, fi }); rel = rel.multiply(qj); }
          return out; };
        const fing = []; for (let fi = 0; fi < FINGERS.length; fi++) fing.push(...fingerQs(fi, 1));
        /* (K.thumb 'bind', v26.7: THE THUMB AS HIS FILE RESTS IT. A take's thumb is posed for the hand it was made with,
           and a palm turned up carries it with the palm: the hermit in the pale yellow shawl's thumbs stood lifted 42
           degrees off his palms and turned across them, toward his little fingers, pointing up (measured; the reference
           picture's lie out beside the palm, barely lifted). His file's own rest has each thumb 26 degrees out from his
           index finger and 11 to 18 off the palm: laid so, joint by joint, while the rest is laid. Absent, the take's) */
        if (K.thumb === 'bind') for (let j = 1; j <= 3; j++) { const b = bone(S0 + 'HandThumb' + j), q0 = b && bindLocal(P, b); if (q0) fing.push({ b, q: q0, fi: -1 }); }
        R[sd] = { W: best.W, pdir, f: best.f, n: best.n, fing, fingerQs };
        if (K.follow && K.follow[sd]) { const fl = K.follow[sd].map(nm => P.bone[nm]).filter(b => b && b.parent === a.up.parent).map(b => ({ b, q: new THREE.Quaternion(), on: false })); if (fl.length) R[sd].fol = fl; else console.warn(P.key + ': K.follow names no brother of his ' + sd + ' upper arm'); }
        /* (a hand of one piece is laid by its own measured axes: armsOf's, for a hand with no finger bones, is the
           forearm's line carried on) */
        if (!a.fingers) { const m = handAxes(P, A, sd); if (m) { R[sd].fL = m.fL; R[sd].nL = m.nL; R[sd].aL = m.aL; } }
        rep[sd] = { at: +best.t.toFixed(2), reach: +best.ratio.toFixed(3), turnedOut: +(psiAt * 180 / Math.PI).toFixed(0), palm: best.Cp.toArray().map(u => +u.toFixed(3)) }; if (best.solve) rep[sd].solve = best.solve; }
      P.restHands = { how: 'lap', R }; P.restRep = rep;
      /* (once laid, the elbow and the wrist's bend are read and reported: what a picture of it must agree with) */
      restHandsLay(P); P.group.updateMatrixWorld(true);
      /* (K.drape, v26.3: EACH FINGER CURLED UNTIL ITS TIP RESTS ON WHAT IS DRAWN OF HIS LAP, r over it: a palm on top of a
         knee has its fingers curving down over the kneecap's front, each as far as it reaches the cloth, no further and no
         less. Found finger by finger by halving, on the curl from 0.3 to `max` times CURL) */
      if (K.drape && !K.palmUp) { for (const sd in R) { const S0 = sd === 'L' ? 'Left' : 'Right', r = R[sd]; if (!r.fingerQs) continue; const kk = [];
          for (let fi = 0; fi < FINGERS.length; fi++) {
            const t4 = bone(S0 + 'Hand' + FINGERS[fi] + '4'), t3 = bone(S0 + 'Hand' + FINGERS[fi] + '3'); if (!t3) { kk.push(null); continue; }
            const tipAt = (out) => { if (t4) t4.getWorldPosition(out); else { t3.getWorldPosition(out); const e3 = t3.matrixWorld.elements; out.add(new THREE.Vector3(e3[4], e3[5], e3[6]).normalize().multiplyScalar(0.02)); } return P.group.worldToLocal(out); };
            const tryK = (kv) => { const qs = r.fingerQs(fi, kv); for (const F of qs) F.b.quaternion.copy(F.q); if (qs[0]) qs[0].b.updateWorldMatrix(false, true); const tp = tipAt(new THREE.Vector3()); return tp.y - top(tp.x, tp.z) - (K.drape.r != null ? K.drape.r : 0.008); };
            if (!isFinite(tryK(1))) { kk.push(null); for (const F of r.fing) if (F.fi === fi) F.b.quaternion.copy(F.q); continue; }
            let lo = K.drape.min != null ? K.drape.min : 0.3, hi = K.drape.max || 2, k = 1;
            for (let it = 0; it < 12; it++) { k = 0.5 * (lo + hi); const gk = tryK(k); if (!isFinite(gk)) break; if (gk > 0) lo = k; else hi = k; }
            kk.push(+k.toFixed(2)); r.fing = r.fing.filter(F => F.fi !== fi).concat(r.fingerQs(fi, k)); }
          rep[sd].drape = kk; }
        restHandsLay(P); P.group.updateMatrixWorld(true); }
      for (const sd in R) { const a = A[sd]; loc(a.up, _rhA); loc(a.fore, _rhB); loc(a.hand, _rhC);
        const fa = _rhC.clone().sub(_rhB).normalize(), bend = Math.acos(Math.max(-1, Math.min(1, fa.dot(R[sd].f)))) * 180 / Math.PI;
        rep[sd].elbow = _rhB.toArray().map(u => +u.toFixed(3)); rep[sd].elbowOut = +((Math.abs(_rhB.x) - Math.abs(_rhA.x))).toFixed(3); rep[sd].wristBend = +bend.toFixed(0); }
      armsBack(P); P.group.updateMatrixWorld(true); return rep;
    }
    /* AN ARM SOLVED AS AN ARM (v25.3's law; episode 4 chapter 2's armSolve, made for any rig whose hinge has been read):
       the elbow on the pole's side of the reach, the upper arm's line run to it with its hinge square to the arm's plane
       (so the shoulder rolls, as a shoulder does), and the forearm flexed about that hinge onto the wrist, its turn about
       its own line kept as the take has it. armTo (chapter 1's) turns each bone by the shortest arc, which bends an
       elbow sideways, out of its hinge: the monks' first rest */
    const _ahS = new THREE.Vector3(), _ahE = new THREE.Vector3(), _ahW = new THREE.Vector3(), _ahT = new THREE.Vector3(), _ahP = new THREE.Vector3(),
          _ahU = new THREE.Vector3(), _ahH = new THREE.Vector3(), _ahZ = new THREE.Vector3(), _ahV = new THREE.Vector3(), _ahZl = new THREE.Vector3(),
          _ahM = new THREE.Matrix4(), _ahM2 = new THREE.Matrix4(), _ahQ = new THREE.Quaternion(), _ahQp = new THREE.Quaternion();
    /* AN ELBOW'S HINGE read off the pose its arm stands in now (the takes on these rigs keep the forearm in one plane of the
       upper arm's frame: masters/v25.3/measure/hinge.cjs), as restHands reads it for the monks; kept on the arm. Read
       before anything is laid on the arm (v26.1, for the woman with the taper) */
    /* (v26.1: `hm`, a hinge MEASURED off another of the body's takes, in the upper arm's own frame. One who stands with her
       arms straight gives no hinge from her rest, and the guess put her elbow's crease 16 degrees off the one her own
       takes bend it about) */
    function hingeOf(a, sg, hm) {
      if (a.hinge) return a.hinge;
      const uL = a.fore.position.clone().normalize(), dL = a.hand.position.clone().normalize().applyQuaternion(a.fore.quaternion);
      const h = hm ? new THREE.Vector3().fromArray(hm) : new THREE.Vector3().crossVectors(uL, dL);
      if (hm) h.addScaledVector(uL, -h.dot(uL)); else if (h.length() < 0.08) h.set(0.8, 0, sg > 0 ? -0.6 : 0.6);
      h.normalize();
      const flex = Math.atan2(new THREE.Vector3().crossVectors(uL, dL).dot(h), uL.dot(dL));
      a.hinge = { uL, h, rest: new THREE.Quaternion().setFromAxisAngle(h, -flex).multiply(a.fore.quaternion) };
      return a.hinge;
    }
    /* (the class of v26.1's first taper: a point that is not a number never reaches a bone. Once NaN is written into an
       arm it stays there, for the take does not write it back, and the arm is not drawn; so it is refused, and said) */
    const armBad = new Set();
    function armHinge(a, target, pdir) {
      if (!(Number.isFinite(target.x + target.y + target.z) && Number.isFinite(pdir.x + pdir.y + pdir.z))) {
        if (!armBad.has(a)) { armBad.add(a); console.warn('armHinge: a target that is not a number, refused'); } return; }
      const G = a.hinge; if (!G) { armTo(a, target, _ahP.copy(target).add(pdir)); return; }
      a.up.updateWorldMatrix(true, true);
      a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW);
      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);
      _ahT.copy(target).sub(_ahS); const d0 = _ahT.length(); if (d0 < 1e-5 || la < 1e-5 || lb < 1e-5) return;
      _ahT.divideScalar(d0); const d = THREE.MathUtils.clamp(d0, Math.abs(la - lb) + 1e-3, la + lb - 1e-3);
      _ahP.copy(pdir).addScaledVector(_ahT, -pdir.dot(_ahT)); if (_ahP.lengthSq() < 1e-10) return; _ahP.normalize();
      const ca = THREE.MathUtils.clamp((la * la + d * d - lb * lb) / (2 * la * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
      _ahU.copy(_ahT).multiplyScalar(ca).addScaledVector(_ahP, sa);                       // the upper arm's line
      _ahH.crossVectors(_ahP, _ahT).normalize(); _ahZ.crossVectors(_ahU, _ahH);           // its hinge, flexion positive
      _ahV.copy(_ahT).multiplyScalar(d).addScaledVector(_ahU, -la).normalize();          // the forearm's line
      _ahZl.crossVectors(G.uL, G.h);
      _ahM.makeBasis(_ahU, _ahH, _ahZ); _ahM2.makeBasis(G.uL, G.h, _ahZl).transpose(); _ahM.multiply(_ahM2);
      _ahQ.setFromRotationMatrix(_ahM); a.up.parent.getWorldQuaternion(_ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));
      a.up.updateWorldMatrix(false, true);
      a.fore.quaternion.setFromAxisAngle(G.h, Math.acos(THREE.MathUtils.clamp(_ahU.dot(_ahV), -1, 1))).multiply(G.rest);
      a.fore.updateWorldMatrix(false, true);
    }
    /* (every frame, after the take has posed him) */
    /* (laid while he RESTS, by the rest take's weight: v26.3, the brown hermit, whose films bless with his hands (handson,
       petals, palmover) out of the same rest. A body with one take, the monks, rests in it always) */
    const _rhT = new THREE.Quaternion();
    function restHandsLay(P) {
      const RH = P.restHands, A = RH ? armsOf(P) : null; if (!A) return;
      const rt = P.rest && P.rest.take; let share = rt && P.w[rt] != null ? Math.min(1, P.w[rt]) : 1;
      /* (v26.18: the takes a rest's hands stay laid through too. The hall's Grandmaster Pho talks with his hands in his lap:
         his talk is a bench's, and its left hand, which lay on his thigh there, hung in the air over his crossed legs) */
      if (RH.hold) for (const k in P.w) if (k !== rt && RH.hold.test(k)) share = Math.min(1, share + P.w[k]);
      /* (v26.18: hands laid for one take only (a kneel), whatever the person's rest is: kneelHands) */
      if (RH.only) { share = 0; for (const k in P.w) if (RH.only.test(k)) share += P.w[k]; share = Math.min(1, share); }
      if (!(share > 0.001)) return;
      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);
      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];
        if (!a.wrote) { a.qUp.copy(a.up.quaternion); a.qFore.copy(a.fore.quaternion); a.qHand.copy(a.hand.quaternion); a.wrote = true; }
        _rhA.copy(r.W); P.group.localToWorld(_rhA); _rhB.copy(r.pdir).applyQuaternion(_rhQ);
        armHinge(a, _rhA, _rhB);
        _rhC.copy(r.f).applyQuaternion(_rhQ); _rhD.copy(r.n).applyQuaternion(_rhQ);
        _ha.crossVectors(_rhD, _rhC); _hm.makeBasis(_ha, _rhD, _rhC); _hm2.makeBasis(r.aL || a.aL, r.nL || a.nL, r.fL || a.fL).transpose(); _hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);
        a.hand.parent.getWorldQuaternion(_hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); a.hand.updateWorldMatrix(false, true);
        if (r.fing.length) { if (!a.fing) a.fing = []; if (!a.curled) { a.fingRest = NOGARB ? restList(a, 'frR', r.fing, 1) : r.fing.map(F => ({ b: F.b, q: F.b.quaternion.clone(), i: 1 })); a.curled = true; }
          for (const F of r.fing) F.b.quaternion.copy(F.q); }
        /* (part of the way, while a gesture fades in or out: each turn eased from the take's own) */
        if (share < 0.999) { if (NOGARB) { _rhT.copy(a.up.quaternion); a.up.quaternion.copy(a.qUp).slerp(_rhT, share);
            _rhT.copy(a.fore.quaternion); a.fore.quaternion.copy(a.qFore).slerp(_rhT, share);
            _rhT.copy(a.hand.quaternion); a.hand.quaternion.copy(a.qHand).slerp(_rhT, share); }
          else for (const [b, q0] of [[a.up, a.qUp], [a.fore, a.qFore], [a.hand, a.qHand]]) { _rhT.copy(b.quaternion); b.quaternion.copy(q0).slerp(_rhT, share); }
          if (a.fingRest) for (const F of a.fingRest) { _rhT.copy(F.b.quaternion); F.b.quaternion.copy(F.q).slerp(_rhT, share); }
          a.up.updateWorldMatrix(false, true); }
        /* (v26.18: bones that carry cloth hanging from this arm, and are its upper arm's brothers (his sleeve's drape), are
           given the turn the laying gave the upper arm: left as the take had them, the sleeve stood where the take's arm
           was and the laid arm came through it) */
        if (r.fol) { _rhT.copy(a.qUp).invert().premultiply(a.up.quaternion);
          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }
    }
    /* THE HANDS HELD TRUE (v26.3: Chad, 13 Nov 2026, "You dont see the problem with the hands and fingers?", and of my
       answer, "Stop pretending you know what is the problem"). MEASURED on every person (tools/probes/jointscan.mjs),
       two faults that no real hand makes:
       1. FINGERS BENT SIDEWAYS at their middle and end joints, which are hinges (the brown hermit's grip in v26.2: 54 to
          70 degrees; the hermit in white, the master in white and two of the crowd's bodies in their takes, 30 to 50):
          a take made on another body and carried over by turns puts a finger's bend into a joint whose rest stands
          differently. Each such joint keeps only its turn about its own hinge (the knuckles' line as the body stands at
          rest, in the joint's parent's frame), and never bends backward past HT.back.
       2. A HAND WRUNG ROUND ON ITS FOREARM (my lap rest for the brown hermit: 77 and 111 degrees; the seated takes, 50 to
          64): a rig with no twist bones carries the forearm's whole turn at the wrist, and the skin there twists like a
          sweet's wrapper (the taper woman's, v26.3's first fix of her arm). A forearm turns along its length, so HT.roll of
          the hand's turn about the forearm's line beyond HT.free is laid on the forearm, about its own line, and the hand
          turned back by as much: the hand stays exactly where and as it was.
       3. A FINGER ROLLED ON ITS OWN LINE at its knuckle, which no finger does more than a few degrees: what a take
          carried over by turns leaves there turns the whole finger's bend aside. Its knuckle keeps its bend and its
          spread, and loses the roll.
       Laid last of a body's lays, on every body drawn and on a crowd's drivers (whose bones its members wear; a first
       pass laid it on the near skins only, and the joint scan, which reads every body from wherever it stands, read the
       far ones unmended), and taken off before the mixer runs again (armsBack: the v11.5 law). A body whose
       arm is laid after the people's own tick (the taper woman's, taperTick) says so (P.htLate) and is held true there,
       after it: laid under that lay, the wrist's share would be saved as that lay's rest and laid again every frame */
    const HT = { free: 25 * Math.PI / 180, roll: 0.5, back: -5 * Math.PI / 180 };
    const _htQ = new THREE.Quaternion(), _htQ2 = new THREE.Quaternion();
    function bindWorldOf(P, b) { for (const sm of P.lv[1] || []) { const i = sm.skeleton.bones.indexOf(b); if (i >= 0) return new THREE.Matrix4().copy(sm.skeleton.boneInverses[i]).invert(); } return null; }
    function handsTrueInit(P) {
      P.ht = null; const out = { J: [], W: [], K: [], on: false };
      const bone = (nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      for (const [S0, side] of [['Left', 1], ['Right', -1]]) {
        const hand = bone(S0 + 'Hand'), fore = bone(S0 + 'ForeArm'); if (!hand || !fore) continue;
        /* (the wrist: the forearm's line in its own frame, and the hand's turn in it at rest) */
        const qh0 = bindLocal(P, hand);
        if (qh0 && hand.parent === fore && hand.position.lengthSq() > 1e-10) out.W.push({ fore, hand, qh0, ax: hand.position.clone().normalize(), sf: new THREE.Quaternion(), sh: new THREE.Quaternion(), on: false });
        /* (the fingers: the knuckles' line and the palm's facing at rest, in the bind's world) */
        const at = (n) => { const b = bone(S0 + 'Hand' + n), m = b ? bindWorldOf(P, b) : null; return m ? new THREE.Vector3().setFromMatrixPosition(m) : null; };
        const pI = at('Index1'), pM = at('Middle1'), pK = at('Pinky1') || at('Ring1'), mh = bindWorldOf(P, hand); if (!pI || !pM || !pK || !mh) continue;
        const ph = new THREE.Vector3().setFromMatrixPosition(mh), f = pM.clone().sub(ph).normalize(), kl = pI.clone().sub(pK); kl.addScaledVector(f, -kl.dot(f)).normalize();
        const nrm = new THREE.Vector3().crossVectors(f, kl).multiplyScalar(side).normalize();
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) {
          const k1 = bone(S0 + 'Hand' + fn + '1'), k2 = bone(S0 + 'Hand' + fn + '2'), q1 = k1 && bindLocal(P, k1);
          if (k1 && k2 && q1 && k2.parent === k1 && k2.position.lengthSq() > 1e-12) out.K.push({ b: k1, q0: q1, ax: k2.position.clone().normalize(), sv: new THREE.Quaternion(), on: false }); }
        for (const fn of ['Index', 'Middle', 'Ring', 'Pinky']) for (let j = 2; j <= 3; j++) {
          const b = bone(S0 + 'Hand' + fn + j); if (!b || !b.parent) continue;
          const q0 = bindLocal(P, b), mp = bindWorldOf(P, b.parent); if (!q0 || !mp) continue;
          const rp = new THREE.Quaternion(); mp.decompose(new THREE.Vector3(), rp, new THREE.Vector3()); rp.invert();
          const u = b.position.clone(); if (u.lengthSq() < 1e-12) continue; u.normalize();
          const ax = kl.clone().applyQuaternion(rp); ax.addScaledVector(u, -ax.dot(u)); if (ax.lengthSq() < 1e-8) continue; ax.normalize();
          /* (which way about it closes the finger: its next bone turned a little about it, against the palm's facing) */
          const ch = b.children.find(x => x.isBone), c = (ch && ch.position.lengthSq() > 1e-12 ? ch.position.clone() : new THREE.Vector3(0, 1, 0)).normalize().applyQuaternion(q0);
          const np = nrm.clone().applyQuaternion(rp), sg = Math.sign(new THREE.Vector3().crossVectors(ax, c).dot(np)) || 1;
          out.J.push({ b, q0, ax, sg, max: (j === 2 ? 115 : 95) * Math.PI / 180, sv: new THREE.Quaternion(), on: false }); }
      }
      if (out.J.length || out.W.length || out.K.length) P.ht = out;
    }
    function handsTrue(P) {
      if (P.ht === undefined) handsTrueInit(P);
      const H = P.ht; if (!H || H.on) return;
      H.on = true;
      /* 0. each knuckle: its turn from the rest with its roll about the finger's own line taken out (swing kept) */
      for (const R of H.K) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert().multiply(b.quaternion);                                         // (its turn from the rest, in its own frame)
        const d = _htQ.x * R.ax.x + _htQ.y * R.ax.y + _htQ.z * R.ax.z, tl = Math.hypot(d, _htQ.w); if (!(tl > 1e-9)) continue;
        _htQ2.set(R.ax.x * d / tl, R.ax.y * d / tl, R.ax.z * d / tl, _htQ.w / tl);                // (the roll)
        b.quaternion.copy(R.q0).multiply(_htQ.multiply(_htQ2.invert())); }
      /* 1. each finger's middle and end joint: only its turn about its own hinge, from the rest */
      for (const R of H.J) { const b = R.b; R.sv.copy(b.quaternion); R.on = true;
        _htQ.copy(R.q0).invert(); _htQ2.copy(b.quaternion).multiply(_htQ);                       // (its turn from the rest, in its parent's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let ang = 2 * Math.atan2(d, _htQ2.w); if (ang > Math.PI) ang -= 2 * Math.PI; if (ang < -Math.PI) ang += 2 * Math.PI;
        const fl = Math.max(HT.back, Math.min(R.max, ang * R.sg));
        b.quaternion.setFromAxisAngle(R.ax, fl * R.sg).multiply(R.q0); }
      /* 2. the hand's turn about the forearm's line, shared with the forearm */
      for (const R of H.W) { R.sf.copy(R.fore.quaternion); R.sh.copy(R.hand.quaternion); R.on = true;
        _htQ.copy(R.qh0).invert(); _htQ2.copy(R.hand.quaternion).multiply(_htQ);                // (the hand's turn from its rest, in the forearm's frame)
        const d = _htQ2.x * R.ax.x + _htQ2.y * R.ax.y + _htQ2.z * R.ax.z;
        let tw = 2 * Math.atan2(d, _htQ2.w); if (tw > Math.PI) tw -= 2 * Math.PI; if (tw < -Math.PI) tw += 2 * Math.PI;
        if (Math.abs(tw) <= HT.free) continue;
        const mv = HT.roll * tw;
        _htQ.setFromAxisAngle(R.ax, mv); R.fore.quaternion.multiply(_htQ);
        _htQ.setFromAxisAngle(R.ax, -mv); R.hand.quaternion.premultiply(_htQ); }
    }
    /* the middle of a person's two hands, in the world (what a raised bowl is stood on) */
    const HANDS = { L: /^(mixamorig:?)?LeftHand$/, R: /^(mixamorig:?)?RightHand$/ };
    function handsMid(P, out) {
      if (!P || !P.ready) return null;
      if (!P.handL) for (const n in P.bone) { if (HANDS.L.test(n)) P.handL = P.bone[n]; if (HANDS.R.test(n)) P.handR = P.bone[n]; }
      if (!P.handL || !P.handR) return null;
      P.group.updateWorldMatrix(true, true);
      P.handL.getWorldPosition(out); P.handR.getWorldPosition(_lkv); return out.add(_lkv).multiplyScalar(0.5);
    }
    /* where a take would hold a person's hands at one of its moments, in the person's own frame (measured, then the
       take the person wears is put back): a body is stood where two pairs of hands can meet on one bowl */
    function handsAt(P, name, t, out, sd) {
      if (!P || !P.ready || !P.acts[name]) return null;
      armsBack(P);
      const keep = {}; for (const k in P.acts) { keep[k] = [P.acts[k].getEffectiveWeight(), P.acts[k].time]; P.acts[k].setEffectiveWeight(k === name ? 1 : 0); }
      const w0 = Object.assign({}, P.w); for (const k in P.w) P.w[k] = k === name ? 1 : 0;
      P.acts[name].time = t; personSettle(P); P.mixer.update(0);
      const ok = handsMid(P, out); if (ok && sd) (sd === 'L' ? P.handL : P.handR).getWorldPosition(out);      // (sd: that one hand, not the middle of the two)
      if (ok) P.group.worldToLocal(out);
      for (const k in P.acts) { P.acts[k].setEffectiveWeight(keep[k][0]); P.acts[k].time = keep[k][1]; }
      Object.assign(P.w, w0); personSettle(P); P.mixer.update(0);
      return ok ? out : null;
    }

    /* THE CROWD (the tracker's §12). Forty-odd people cannot each have a skeleton on a phone. Each of the eight devotee
       bodies has a few DRIVERS instead: a person nobody sees, with its mixer, wearing one take at one phase. A MEMBER of
       the crowd is that body's skins drawn again from the driver's bones, wherever the member sits (three's detached
       bind mode: the pose comes from the bones, the place from the member's own group; episode 1 chapter 3's crowd,
       v5.21). So the whole crowd breathes, sways and bows on a score of mixers. A driver stands at the world's origin,
       unturned, or every member would be thrown by its place. */
    const crowd = [];
    function mkDriver(key, o = {}) { return mkPerson(key, 0, 0, 0, Object.assign({ driver: true }, o)); }
    function mkMember(D, x, z, ry, o = {}) {
      const s = o.s || 1, M0 = { D, group: new THREE.Group(), lv: [null, null, null, null], lvNow: -1, s, o };
      M0.group.position.set(x, o.y || 0, z); M0.group.rotation.y = ry; M0.group.scale.set(o.mirror ? -s : s, s, s); (o.parent || world).add(M0.group);
      if (!o.noBlob) M0.blob = blob(M0.group, (o.blobW || 0.95) / s, (o.blobD || 0.9) / s);
      crowd.push(M0); D.members.push(M0);
      for (let i = 1; i < 4; i++) if (D.lv[i]) memberSkin(M0, i);
      return M0;
    }
    function memberSkin(M0, i) {
      const src = M0.D.lv[i]; if (!src || M0.lv[i]) return;
      M0.lv[i] = src.map(sm => { const c = sm.clone(); c.bindMode = 'detached'; c.bindMatrix.identity(); c.bindMatrixInverse.identity();
        c.frustumCulled = false; c.visible = false; M0.group.add(c); return c; });
      M0.lvNow = -1;
      if (ctx.cullBySphere) ctx.cullBySphere(M0.group, 0, 0.75, 0, 1.6);         // a sitter or a stander, and room for a bow
    }

    /* WHICH SKIN IS DRAWN, every frame, from the lens. b: a boundary is crossed only 7 % past it (no flicker). A missing
       skin is stood in for by the next fuller one that is there. `force` (a film's close shot) names a level outright. */
    function levelFor(now, d, max) {
      let lv = 0;
      for (let i = 0; i < 3; i++) { const b = LEVELS[i][1]; if (now > i ? !(d < b * 0.93) : d > b * 1.07) lv++; }
      return Math.max(lv, max);
    }
    function showLevel(X, want) {
      let k = want; while (k > 1 && !X.lv[k]) k--;                                // the far skins fall back on the near one
      if (!X.lv[k]) k = 1;
      if (!X.lv[k]) return;
      if (k === X.lvShown && X.lvNow === want) return;
      for (let i = 0; i < 4; i++) if (X.lv[i]) for (const m of X.lv[i]) m.visible = i === k;
      X.lvShown = k; X.lvNow = want;
    }
    /* (v26.8: A LEVEL BY THE SIZE ON THE SCREEN. A level was chosen by the distance from the lens alone, so a film's narrow
       lens drew a man far off as big as one beside him and gave him the far man's body: the brown hermit, 2.3 m from the
       lens at the festival's bai sri through a 26 to 45 degree lens, as big on the screen as a man 0.7 to 1.3 m away in
       play's 72, drawn from his 30,000 triangles where his full model is made for that (Chad: "look at how bad and blocky
       the arms look , are these the full res models?"). The distance is now read through the lens: times the lens's
       half-height against play's. Play's own lens reads exactly as before) */
    const LENS0 = Math.tan(72 * Math.PI / 360);
    function peopleLevels(cam = camera) {
      cam.getWorldPosition(_lens);
      const lk = Math.tan((cam.fov || 72) * Math.PI / 360) / LENS0;
      for (const P of people) { if (!P.ready || P.driver) { if (P.driver && P.ready && P.lvShown !== -2) { for (let i = 0; i < 4; i++) if (P.lv[i]) for (const m of P.lv[i]) m.visible = false; P.lvShown = -2; } continue; }
        if (!P.group.visible) continue;
        /* (o.lodK: a child is two thirds of a grown body's height, and is drawn at each level two thirds as far) */
        const g = P.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 1.0 - _lens.y, g.z - _lens.z) / (P.o.lodK || 1);
        showLevel(P, P.force != null ? P.force : levelFor(P.lvNow < 0 ? 3 : P.lvNow, d, P.lv[0] ? 0 : 1)); }
      for (const M0 of crowd) { if (!M0.group.visible || !M0.D.ready) continue;
        const g = M0.group.position, d = lk * Math.hypot(g.x - _lens.x, g.y + 0.8 - _lens.y, g.z - _lens.z);
        showLevel(M0, levelFor(M0.lvNow < 0 ? 3 : M0.lvNow, d, 1)); }
    }

    /* THE CAST OF DAY ONE AND DAY TWO. Who they are is the plan's §3.3. Each stands or sits where the photographs put
       their kind: the masters under their tents on the west side, the monks under the east one, Grandmaster Pho under the
       gold. (The crowd, the dancers and those who go up are placed by the play and the films.) */
    /* A LOOK AS A NECK MAKES IT (R86, R87; Chad, 19 Nov: "neck is too bent", of Amma standing in ending A, and "yellow
       woman's head is too bent and unnatural", of Mala in ending B's floor shot). Two faults, both measured in the code:
       1. A look was laid on the head after the mixer and never taken off. The mixer writes a bone only when its take's
          value changes (the v11.5 law), so on a take run to its end and held (her rise; a kneel held), the head kept the
          last frame's look and the next was laid on top: in a few frames the head swung all the way onto its mark,
          whatever the reach (Amma's chin up into her son's face; Mala's head down onto her mother's). Now each look is
          kept with what it turned (lookSave) and taken off before the next pose is written (lookBack, from armsBack, the
          undo before the mixer), and laid again from the take's own pose.
       2. A look was the shortest turn of the head bone onto its mark, up to 0.9 rad at one joint: a look down and to one
          side is a turn about a slanted axis, which TIPS the head over (Mala's, nearly on its side). Now a look is a turn
          about the chest's own up and a nod over the face's own side axis, never a tip; the turn held within the
          caller's reach and 57 degrees of the chest, the nod within 19 up and 31 down of the chest's level (a real
          neck's comfortable range, inside its full one: flexion and extension about 45 each, rotation about 60 to 80;
          the AAOS's normal values, an elderly neck less); and the neck takes two fifths of it, the head the rest, so the
          bend is spread over the neck as a body's is, not folded at the skull. A reach over 1 rad is a spirit's (the
          one on her back looks at the lens): it keeps the shortest turn. */
    const LOOK_UP = 0.33, LOOK_DOWN = 0.55, LOOK_YAW = 1.0, LOOK_NECK = 0.4;
    const _nlA = new THREE.Vector3(), _nlB = new THREE.Vector3(), _nlU = new THREE.Vector3(), _nlF = new THREE.Vector3(), _nlR = new THREE.Vector3(),
          _nlq = new THREE.Quaternion(), _nlq2 = new THREE.Quaternion(), _nlq3 = new THREE.Quaternion(), _nlq4 = new THREE.Quaternion();
    function neckOf(P) { const p = P.head && P.head.parent; return p && p.isBone && /Neck$/.test(p.name) ? p : null; }
    function lookSave(P) {
      let L = P.lkSave;
      if (!L) { const nb = neckOf(P); L = P.lkSave = { on: false, h: new THREE.Quaternion(), nb, n: new THREE.Quaternion() }; }
      if (L.on) { P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); }     // (laid again with no pose between: from the same pose)
      else { L.h.copy(P.head.quaternion); if (L.nb) L.n.copy(L.nb.quaternion); L.on = true; }
    }
    function lookBack(P) { const L = P.lkSave; if (!L || !L.on) return; P.head.quaternion.copy(L.h); if (L.nb) L.nb.quaternion.copy(L.n); L.on = false; }
    /* a bone's bind turn, inverted (as headRest): its turn since its bind, applied to +z and +y, is where it faces and its up */
    function boneRest(P, b) {
      if (!b) return null; P.bRest = P.bRest || new Map(); if (P.bRest.has(b)) return P.bRest.get(b);
      let q = null;
      P.group.traverse((o) => { if (q || !o.isSkinnedMesh || !o.skeleton) return; const i = o.skeleton.bones.indexOf(b); if (i < 0) return;
        const m = new THREE.Matrix4().copy(o.skeleton.boneInverses[i]).invert().premultiply(o.bindMatrix);
        q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(m)).invert(); });
      P.bRest.set(b, q); return q;
    }
    /* f: where the face looks now (world), g: where it is asked to (world, unit), s: how far (0..1), hq: the head's world
       turn before this look */
    function natLook(P, f, g, s, reach, hq) {
      const head = P.head, neck = neckOf(P), chest = neck ? neck.parent : head.parent;
      if (reach > 1) {                                       // (a spirit's: the shortest turn, at the head)
        const a = Math.acos(Math.max(-1, Math.min(1, f.dot(g)))); if (a < 1e-3) return;
        _nlq3.setFromUnitVectors(f, g); _nlq2.identity().slerp(_nlq3, s * Math.min(1, reach / a));
        head.parent.getWorldQuaternion(_nlq3); head.quaternion.copy(_nlq3.invert().multiply(_nlq2).multiply(hq)); return;
      }
      const cr = boneRest(P, chest);
      if (cr && chest) { chest.getWorldQuaternion(_nlq); _nlq.multiply(cr); } else P.group.getWorldQuaternion(_nlq);
      _nlF.set(0, 0, 1).applyQuaternion(_nlq); _nlU.set(0, 1, 0).applyQuaternion(_nlq); _nlR.crossVectors(_nlU, _nlF).normalize();
      const yawOf = (v) => Math.atan2(v.dot(_nlR), v.dot(_nlF)), nodOf = (v) => Math.asin(Math.max(-1, Math.min(1, v.dot(_nlU))));
      const fy = yawOf(f), fn = nodOf(f), gy = yawOf(g), gn = nodOf(g), ym = Math.max(LOOK_YAW, reach);
      let dy = Math.atan2(Math.sin(gy - fy), Math.cos(gy - fy)); dy = Math.max(-reach, Math.min(reach, dy));
      dy = Math.max(-ym, Math.min(ym, fy + dy)) - fy;
      let dn = Math.max(-LOOK_DOWN, Math.min(LOOK_UP, gn)) - fn; dn = Math.max(-reach, Math.min(reach, dn));
      dy *= s; dn *= s; if (Math.abs(dy) < 1e-4 && Math.abs(dn) < 1e-4) return;
      _nlq2.setFromAxisAngle(_nlU, dy);                       // the turn, about the chest's up
      _nlA.copy(f).applyQuaternion(_nlq2); _nlB.crossVectors(_nlA, _nlU);
      if (_nlB.lengthSq() < 1e-8) _nlB.copy(_nlR); _nlB.normalize();
      _nlq3.setFromAxisAngle(_nlB, dn).multiply(_nlq2);       // then the nod, about the turned face's side: never a tip
      if (neck && neck.parent) {
        neck.getWorldQuaternion(_nlq4); _nlq.identity().slerp(_nlq3, LOOK_NECK); _nlq4.premultiply(_nlq);   // the neck's share
        neck.parent.getWorldQuaternion(_nlq2); neck.quaternion.copy(_nlq2.invert().multiply(_nlq4));
        _nlq2.copy(_nlq3).multiply(hq); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));          // the head: the whole, less the neck's
      } else {
        _nlq2.copy(_nlq3).multiply(hq); head.parent.getWorldQuaternion(_nlq4); head.quaternion.copy(_nlq4.invert().multiply(_nlq2));
      }
    }
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen
       during gameplay"). WRITTEN BY tools/phoflecks.py from assets/pho.glb (sha1 df95bef025b1958c22e20c8e05493e17b86461a8), never by hand:
       48 islands of skin colour lying inside the white of his robe in his body sheet (4096 x 4096), each on a piece of
       robe the game draws (never a piece of skin: build 21z), each grown by 4 texels, and 1350 patches of the empty
       texels beside the robe that hold skin colour (build 24), as runs [row, first cell, cells] of a 1024 x 1024 mask,
       each in the colour of the robe round it (sRGB).
       c_scast.js lookD paints them once and lays them over his sheet; his file is unchanged. */
    const PHO_FLECKS = { size: 1024, f: [
      [254, 253, 246, [21,156,3,22,155,5,23,155,5,24,156,4,25,156,4,26,156,4,27,156,3]],
      [252, 247, 238, [63,898,3,64,898,3,65,898,3,66,899,1]],
      [254, 253, 243, [74,246,4,75,245,6,76,245,6,77,245,7,78,245,7,79,246,6,80,246,6,81,245,7,82,245,7,83,244,8,84,244,9,85,244,9,86,244,9,87,246,7,88,246,7,89,246,8,90,247,6,91,249,4]],
      [254, 253, 241, [87,243,3,88,243,3,89,243,3,90,243,4,91,244,2]],
      [252, 252, 239, [87,891,2,88,890,3,89,890,4,90,890,4,91,890,4,92,891,2]],
      [254, 252, 243, [92,250,3,93,249,5,94,249,5,95,249,5,96,250,4,97,250,3]],
      [221, 219, 216, [94,750,2,95,748,5,96,747,5,97,746,7,98,745,8,99,745,8,100,745,8,101,744,9,102,745,8,103,746,1,103,751,2]],
      [251, 248, 243, [95,180,3,96,179,4,97,178,6,98,178,7,99,179,7,100,181,4,101,182,2]],
      [239, 237, 228, [105,736,3,106,735,5,106,742,1,107,735,9,108,735,10,109,735,10,110,735,9,111,735,8,112,736,6,113,737,5,114,738,4]],
      [252, 251, 243, [206,149,5,207,149,6,208,148,8,209,147,9,210,146,10,211,146,11,212,147,10,213,149,8,214,149,8,215,149,8,216,150,6,217,151,5,218,152,4,219,153,2]],
      [226, 225, 223, [237,955,2,238,954,4,239,953,5,240,952,6,241,952,6,242,952,6,243,953,5,244,953,5,245,954,2]],
      [223, 219, 217, [288,953,8,289,952,10,290,952,10,291,952,10,292,952,9,293,956,1]],
      [253, 251, 245, [309,335,1,310,334,4,311,334,5,312,333,6,313,333,5,314,333,4,315,334,1]],
      [254, 253, 248, [315,331,3,316,330,4,317,329,5,318,329,5,319,328,6,320,329,3]],
      [238, 236, 232, [350,967,3,351,967,6,352,967,6,353,967,6,354,967,7,355,968,5,356,970,2]],
      [251, 250, 244, [358,84,3,359,81,7,360,80,8,361,80,8,362,80,7,363,80,7,364,80,6,365,81,4]],
      [249, 246, 241, [371,1016,2,372,1016,3,373,1016,2]],
      [254, 251, 246, [410,4,3,411,3,6,412,3,7,413,3,7,414,4,6,415,5,5,416,6,3,417,6,3]],
      [255, 253, 247, [418,6,3,419,5,5,420,5,5,421,5,5,422,5,5,423,6,4,424,7,3,425,8,1]],
      [253, 251, 246, [522,925,5,523,924,7,524,924,6,525,924,5,526,924,5,527,926,1]],
      [253, 251, 246, [530,925,5,531,925,6,532,925,5,533,925,4,534,926,2]],
      [247, 246, 236, [568,922,4,569,922,5,570,921,6,571,922,5,572,922,5,573,918,3,573,922,6,574,917,11,575,918,10,576,918,9,577,918,9,578,918,9,579,918,9,580,918,8,581,917,10,582,917,10,583,917,6,583,924,3,584,917,10,585,917,10,586,917,10,587,918,9,588,918,10,589,920,8,590,920,7,591,919,8,592,919,8,593,920,7,594,920,7,595,920,7,596,920,7,597,920,6,598,920,5,599,921,4,600,920,4,601,920,5,602,920,5,603,921,4,604,922,2]],
      [229, 229, 227, [571,732,1,572,731,3,573,731,3,574,730,4,575,730,4,576,731,2]],
      [241, 237, 234, [594,718,2,595,717,4,596,717,4,597,718,2]],
      [212, 205, 202, [598,282,2,599,281,3,600,282,1]],
      [254, 252, 242, [599,918,3,600,917,3,601,917,3,602,917,3,603,917,3]],
      [254, 253, 245, [605,919,1,606,918,3,607,917,5,608,917,5,609,917,5,610,917,5,611,917,5,612,917,5,613,917,5,614,917,5,615,917,5,616,918,4,617,918,4,618,919,3]],
      [254, 253, 243, [607,922,3,608,922,4,609,922,4,610,922,4,611,922,4,612,922,4,613,922,4,614,922,3,615,922,2]],
      [254, 254, 244, [607,234,3,608,233,5,609,232,6,610,231,6,611,229,7,612,227,8,613,226,9,614,226,7,615,225,7,616,223,7,617,221,8,618,220,9,619,219,10,620,218,11,621,216,12,622,215,12,623,215,11,624,215,9,625,217,5,626,218,4,627,218,3]],
      [231, 227, 225, [610,717,5,611,716,6,612,716,6,613,717,1]],
      [253, 253, 242, [610,252,1,611,251,3,612,246,2,612,250,4,613,245,8,614,245,8,615,245,7,616,245,7,617,244,8,618,244,8,619,244,7,620,244,7,621,244,6,622,244,5,623,243,6,624,242,7,625,242,8,626,242,9,627,242,9,628,242,9,629,242,8,630,242,7,631,243,6,632,247,1]],
      [254, 254, 244, [612,235,1,613,235,2,614,233,4,615,233,3]],
      [253, 252, 243, [615,232,1,616,230,4,617,229,4,618,229,3,619,229,2,620,229,1]],
      [202, 196, 195, [619,266,5,620,266,6,621,266,6,622,265,7,623,264,9,624,263,10,625,261,12,626,260,13,627,260,14,628,259,14,629,260,13,630,261,12,631,262,11,632,261,12,633,262,2]],
      [254, 253, 244, [620,922,3,621,921,4,622,921,9,623,920,10,623,931,3,624,919,16,624,936,2,625,919,20,626,919,20,627,919,20,628,920,18,629,920,14,630,920,12,631,920,12,632,920,12,633,919,12,634,918,12,635,918,11,636,918,9,637,918,6,638,919,5,639,919,5,640,919,4,641,920,3]],
      [249, 249, 239, [626,205,1,626,208,3,627,203,9,628,203,9,629,202,10,630,203,8,631,204,6,632,205,3]],
      [250, 249, 239, [642,913,2,643,912,4,644,911,5,645,911,4,646,912,2]],
      [220, 222, 223, [675,925,2,676,924,4,677,925,3,678,925,2]],
      [236, 235, 233, [689,1006,2,690,1004,5,691,1003,6,692,1003,6,693,1003,6,694,1003,5,695,1006,2]],
      [215, 209, 210, [706,1007,3,707,1006,5,708,1007,3]],
      [207, 200, 204, [708,1006,1,709,1007,2]],
      [232, 235, 228, [886,204,2,887,203,4,888,204,3,889,205,1]],
      [232, 231, 227, [893,375,3,894,375,4,895,376,3,896,376,3,897,376,3]],
      [220, 222, 221, [896,402,1,897,401,3,898,401,3]],
      [233, 232, 230, [918,367,2,919,366,4,920,366,4,921,366,4,922,366,4,923,366,4,924,367,2]],
      [240, 239, 230, [933,391,1,934,390,5,935,388,8,936,388,8,937,388,8,938,387,8,939,385,10,940,384,11,941,384,11,942,385,9,943,385,10,944,385,11,945,385,11,946,385,12,947,385,12,948,386,11,949,385,10,950,385,10,951,385,10,952,385,10,953,385,10,954,385,10,955,385,10,956,385,10,957,385,8,958,386,7,959,387,7,960,387,6,961,391,1]],
      [237, 236, 227, [934,385,4,935,384,4,936,384,4,937,384,4,938,384,3]],
      [253, 251, 247, [956,485,3,957,485,5,958,485,6,959,485,6,960,486,5,961,486,4]],
      [255, 254, 255, [0,93,1,1,93,1]],
      [252, 255, 253, [0,171,2,1,171,2,2,172,2,3,172,2,4,172,2,5,173,1,6,173,1,7,173,1,8,173,1]],
      [255, 255, 253, [0,260,1,1,260,2]],
      [253, 254, 249, [1,246,2,2,245,2,3,245,3,4,246,2,5,246,2,6,246,2,7,246,2,8,246,2]],
      [253, 255, 255, [1,128,1,2,127,2,3,128,1,4,128,1]],
      [253, 255, 255, [1,167,2,2,167,2,3,167,2,4,167,2,5,167,2,6,168,1,7,168,1,8,168,2,9,168,2,10,168,1]],
      [255, 254, 253, [1,328,2,2,328,2,3,327,3,4,327,2,5,327,2,6,327,2,7,327,2,8,327,2,9,327,4,10,327,5]],
      [255, 253, 253, [1,435,1,2,435,1,3,435,1,4,435,2,5,435,2,6,435,3,7,435,3,8,435,2,9,435,3,10,436,2]],
      [255, 254, 249, [1,102,2,2,102,3,3,102,3,4,102,2,5,102,2,6,102,2,7,102,2,8,102,2,9,103,1]],
      [250, 253, 249, [1,12,1]],
      [254, 254, 253, [1,463,1,2,462,2,3,462,3,4,463,2,5,463,2,6,463,2,7,462,3,8,463,2,9,462,2]],
      [246, 244, 244, [2,295,1,3,294,2,4,294,2,5,294,2,6,294,2,7,294,2,8,294,2,9,294,2,10,294,1]],
      [251, 255, 252, [2,421,2,3,421,1]],
      [252, 252, 252, [2,431,1,3,431,1,4,431,2,5,431,2,6,431,2,7,431,2,8,431,2]],
      [251, 251, 251, [2,550,1,3,547,1,3,549,2,4,547,4,5,548,3,6,549,2,7,550,1,8,549,2,9,549,2]],
      [253, 253, 251, [2,612,1,3,612,2,4,612,2,5,612,2,6,612,2,7,612,2,8,612,2,9,612,2,10,611,2]],
      [255, 253, 246, [2,475,1,3,474,2]],
      [254, 254, 253, [2,483,1,3,482,2,4,482,4,5,482,3,6,482,2,7,482,2,8,482,2,9,482,2,10,481,3,11,481,2,12,481,3,13,482,2,14,482,2,15,480,4,16,480,4]],
      [254, 255, 253, [2,530,1,3,530,1,4,529,2,5,529,2,6,529,2,7,529,2,8,529,1]],
      [253, 253, 252, [2,617,2,3,615,4,4,615,5,5,615,2,5,618,2,6,615,5,7,615,5,8,615,2,8,618,2,9,615,6,10,615,4]],
      [255, 254, 254, [3,9,1]],
      [253, 254, 253, [3,372,3,4,372,3,5,372,3,6,372,3,7,372,2,8,372,1]],
      [254, 254, 254, [3,396,2]],
      [255, 255, 252, [3,467,1]],
      [253, 255, 255, [3,52,2,4,52,1,5,52,1]],
      [252, 255, 253, [3,57,2,4,57,1]],
      [254, 253, 252, [3,97,1,4,97,2,5,96,3,6,96,1,6,98,1]],
      [253, 254, 253, [3,290,2,4,290,3,5,290,3,6,290,3,7,290,3,8,290,3,9,290,3,10,289,2]],
      [229, 225, 225, [3,333,2,4,332,3]],
      [255, 255, 254, [3,362,1]],
      [253, 255, 255, [3,393,1]],
      [253, 255, 255, [3,634,1,4,634,1]],
      [253, 255, 255, [3,35,1,4,35,1]],
      [254, 255, 252, [3,112,2,4,112,3,5,112,3,6,112,3,7,112,3,8,111,4,9,111,1]],
      [254, 255, 254, [3,262,2,4,262,2,5,262,2,6,262,2,7,262,2,8,262,2,9,262,2,10,259,4]],
      [198, 198, 192, [3,411,1,4,411,1,5,411,1,6,410,2,7,410,2,8,410,2]],
      [254, 254, 254, [3,145,1,4,143,3,5,143,2,6,143,2,7,143,2,8,143,3,9,144,1]],
      [252, 252, 251, [3,182,1,4,182,2,5,182,3,6,183,2,7,183,2,8,183,2,9,183,2]],
      [250, 252, 248, [3,287,1,4,286,2]],
      [252, 255, 254, [3,323,1,4,323,3,5,324,2,6,324,3,7,325,2,8,325,2,9,325,2,10,324,2]],
      [255, 255, 255, [3,445,2,4,445,1]],
      [253, 255, 255, [3,505,1,4,505,1,5,505,1]],
      [252, 255, 254, [3,591,1,4,591,1]],
      [255, 252, 248, [3,780,1,4,780,3,5,780,3,6,781,2,7,781,1,8,780,2,9,781,1]],
      [251, 254, 254, [3,821,1,4,820,2,5,820,2,6,820,2,7,820,2,8,820,2,9,820,2]],
      [254, 254, 249, [3,969,1,4,967,5,5,967,5,6,967,2,6,970,2,7,967,2,7,970,2,8,967,2,8,970,2,9,967,2]],
      [251, 253, 253, [4,135,2,5,136,2,6,136,2]],
      [255, 255, 254, [4,219,1,5,218,2,6,218,2,7,218,2,8,218,2]],
      [214, 213, 217, [4,309,3,5,310,3,6,311,2,7,311,2,8,310,3,9,305,1,9,307,5,10,305,6]],
      [255, 255, 255, [4,345,1]],
      [218, 214, 214, [4,478,3,5,479,2,6,480,1]],
      [255, 254, 252, [4,526,2,5,526,2,6,526,2,7,526,2,8,526,2,9,526,3,10,526,3]],
      [255, 255, 255, [4,761,1]],
      [253, 255, 255, [4,866,1,5,867,1]],
      [252, 255, 252, [4,1008,2,5,1008,1]],
      [255, 255, 255, [4,19,1,5,19,1]],
      [254, 255, 253, [4,252,1,5,252,2,6,252,2,7,252,2,8,252,2,9,252,2]],
      [254, 254, 244, [4,401,2,5,401,2,6,401,3,7,402,2]],
      [233, 234, 230, [4,414,2,5,414,3,6,414,3,7,414,3,8,415,2,9,415,2,10,416,1]],
      [255, 254, 251, [4,514,2,5,514,2,6,514,2,7,513,3,8,513,3,9,513,3,10,514,2]],
      [253, 255, 253, [4,534,1,5,533,1]],
      [254, 254, 251, [4,539,2,5,539,2,6,539,3,7,539,4,8,539,4,9,540,1,9,542,1]],
      [255, 255, 255, [4,569,1]],
      [255, 255, 255, [4,607,1]],
      [255, 255, 255, [4,624,1,5,624,1]],
      [248, 253, 252, [4,700,1]],
      [255, 255, 255, [4,749,1]],
      [209, 207, 205, [4,769,4,5,769,3,6,771,1]],
      [251, 254, 247, [4,979,1,5,978,2,6,978,1]],
      [255, 254, 251, [4,991,3,5,992,2,6,992,2,7,992,2,8,992,2,9,989,5,10,989,4,11,989,2,12,989,2]],
      [254, 255, 251, [4,1013,1,5,1013,2,6,1013,4,7,1013,4,8,1015,4,9,1015,5]],
      [253, 254, 250, [4,14,3,5,14,3,6,14,3,7,14,3,8,14,2,9,14,2]],
      [254, 255, 254, [4,681,1,5,680,3,6,680,2,7,680,2,8,680,2]],
      [255, 255, 253, [4,805,1,5,805,3,6,805,3,7,805,3,8,805,3,9,806,1]],
      [253, 255, 255, [4,813,2,5,813,2,6,813,1,7,813,1,8,813,1]],
      [255, 254, 254, [4,832,1,5,832,2,6,832,2,7,832,2,8,830,4,9,830,4,10,832,2]],
      [253, 254, 253, [4,895,2,5,895,2,6,895,2,7,895,2,8,895,2]],
      [252, 254, 254, [4,929,3,5,929,3,6,930,1]],
      [255, 255, 252, [4,84,1,5,83,2]],
      [254, 254, 253, [4,658,1,5,658,2,6,657,3,7,659,1,8,659,1,9,659,3,10,659,3,11,660,2,12,660,2,13,660,3,14,660,3,15,661,4,16,662,3,17,663,2,18,663,2,19,663,2,20,663,2,21,663,2,22,663,2,23,663,2]],
      [241, 241, 241, [4,836,1,5,836,1]],
      [254, 254, 252, [4,925,1,5,924,2,6,924,2,7,925,1,8,924,2,9,924,4,10,925,3]],
      [253, 255, 253, [4,946,1,5,946,1]],
      [245, 235, 243, [5,517,2]],
      [254, 255, 253, [5,795,2,6,795,2,7,795,2,8,795,2,9,795,4,10,795,6,11,795,2,11,799,3,12,795,2,12,799,3,13,795,3,13,799,3,14,796,2,14,799,2,15,796,5,16,796,4]],
      [239, 238, 241, [5,879,2,6,879,2]],
      [254, 254, 254, [5,917,2,6,918,1,7,918,1,8,918,1]],
      [255, 255, 254, [5,982,2,6,982,2,7,983,1]],
      [254, 254, 254, [5,668,1]],
      [254, 255, 254, [5,710,2,6,709,3,7,709,3,8,710,2,9,710,2,10,710,2]],
      [255, 255, 255, [5,849,1]],
      [254, 254, 250, [5,883,2,6,883,2,7,883,2,8,883,2,9,883,3,10,884,2,11,883,3,12,884,2,13,883,3,14,883,3,15,883,2,16,883,3,17,883,3,18,884,2,19,884,2]],
      [248, 250, 249, [5,889,2,6,889,2]],
      [255, 255, 255, [5,622,1]],
      [253, 255, 254, [5,800,2,6,800,2,7,800,2,8,800,2,9,800,2]],
      [252, 253, 253, [5,823,2,6,823,2,7,823,2,8,823,2,9,823,3,10,823,2]],
      [254, 253, 252, [5,951,1,6,950,2,7,951,2,8,951,1]],
      [253, 255, 255, [5,965,1,6,965,1]],
      [255, 252, 250, [5,999,1]],
      [254, 255, 248, [6,976,1]],
      [255, 254, 254, [6,988,2,7,989,1,8,987,3,9,987,2]],
      [255, 255, 255, [6,830,1,7,830,1]],
      [252, 254, 254, [6,942,2,7,942,2]],
      [179, 169, 170, [6,197,1,7,197,2,8,197,1,9,197,2,10,197,2]],
      [255, 255, 255, [6,596,1,7,596,1]],
      [253, 252, 251, [6,357,1,7,356,3,8,356,3]],
      [253, 253, 253, [6,953,2,7,953,2,8,953,2]],
      [255, 255, 254, [7,500,2,8,500,2,9,500,2,10,501,1]],
      [255, 254, 251, [7,622,1]],
      [254, 254, 254, [7,667,3,8,667,3,9,667,4,10,668,1,11,668,1]],
      [254, 254, 252, [7,418,1,8,418,2,9,418,2,10,418,2]],
      [253, 255, 253, [7,83,2,8,82,3,9,82,1]],
      [199, 191, 183, [7,272,1,8,270,3,9,269,4,10,269,2]],
      [171, 167, 164, [7,467,1]],
      [251, 255, 250, [8,625,2]],
      [253, 254, 253, [8,771,1]],
      [253, 255, 255, [8,964,2]],
      [252, 254, 250, [8,4,1,9,3,2]],
      [252, 255, 254, [8,685,2,9,685,2,10,686,1]],
      [238, 241, 240, [8,835,1]],
      [242, 242, 241, [8,859,1,9,859,1]],
      [253, 254, 253, [8,8,2,9,6,4,10,6,4,11,6,3,12,6,6,13,6,1,13,8,3]],
      [255, 255, 253, [8,318,2,9,319,1]],
      [254, 255, 254, [8,596,2,9,597,2,10,597,2]],
      [255, 255, 254, [9,951,2]],
      [237, 233, 230, [8,478,1,9,477,2]],
      [254, 255, 252, [9,675,7,10,674,8]],
      [255, 255, 253, [9,65,5,10,65,5]],
      [252, 252, 252, [9,212,2,10,212,2]],
      [252, 255, 255, [9,635,2,10,635,2]],
      [226, 227, 229, [9,742,1,10,742,1]],
      [252, 250, 248, [9,749,1]],
      [243, 238, 235, [9,25,3,10,24,4]],
      [253, 255, 255, [9,43,1,10,43,2]],
      [255, 254, 253, [9,141,2,10,141,3]],
      [254, 255, 255, [9,313,4,10,311,5]],
      [255, 255, 253, [9,563,1,10,563,1]],
      [254, 254, 251, [9,580,2,10,580,2]],
      [255, 253, 254, [9,639,3,10,639,3]],
      [252, 255, 255, [9,647,2,10,647,2]],
      [253, 254, 254, [9,703,3,9,707,1,10,703,6,11,707,2,12,707,2,13,707,2,14,707,2,15,707,2,16,707,2,17,707,2,18,707,2,19,707,2,20,708,2,21,708,2,22,708,2]],
      [249, 248, 247, [9,898,5,10,898,6]],
      [255, 255, 255, [9,1013,2,10,1013,1]],
      [248, 248, 248, [9,87,4,10,87,4]],
      [254, 254, 252, [9,139,2,10,139,2]],
      [253, 255, 255, [9,151,2,10,151,3]],
      [254, 255, 253, [9,224,2,10,224,3,11,225,2,12,225,2,13,225,2,14,225,2,15,225,2,16,225,2,17,226,1,18,226,1,19,226,1,20,226,1,21,226,1,22,226,1]],
      [253, 255, 255, [9,346,1]],
      [252, 255, 255, [9,367,1]],
      [253, 255, 253, [9,503,2,10,503,2,10,508,1,11,503,2,11,507,2,12,504,2,12,507,2,13,504,2,13,507,2,14,504,5,15,505,4,16,507,2]],
      [254, 253, 255, [9,590,1,10,590,1]],
      [252, 255, 253, [9,914,2,10,913,3]],
      [254, 254, 252, [9,948,2,10,947,3]],
      [252, 254, 255, [9,12,1,10,12,1]],
      [254, 255, 254, [9,36,2,10,36,3,11,38,1,12,37,2,13,37,2,14,37,2,15,37,2,16,37,1,17,37,1]],
      [253, 255, 255, [9,45,1,10,45,1]],
      [254, 254, 254, [9,54,1]],
      [255, 255, 255, [9,99,1,10,99,4]],
      [254, 254, 252, [9,109,2]],
      [255, 253, 255, [9,115,1,10,115,1]],
      [255, 255, 255, [9,301,1]],
      [255, 255, 255, [9,317,1,10,316,1]],
      [198, 198, 200, [9,443,1]],
      [254, 254, 252, [9,481,1]],
      [255, 255, 253, [9,485,1]],
      [255, 255, 251, [9,559,1,10,559,1]],
      [254, 255, 253, [9,567,2,10,567,2,11,567,2,12,567,2,13,567,2,14,567,3,15,567,3,16,567,3,17,569,1]],
      [253, 255, 253, [9,701,1,10,698,4]],
      [255, 254, 253, [9,729,1,10,724,2,10,728,2,11,724,2,11,728,2,12,723,3,12,728,2,13,723,3,13,728,2,14,723,3,14,728,2,15,724,6,16,725,3]],
      [255, 253, 254, [9,759,2]],
      [253, 255, 254, [9,776,3,10,774,5]],
      [253, 255, 255, [9,792,1]],
      [253, 255, 252, [9,880,1,10,879,2,11,879,1]],
      [255, 255, 255, [9,922,1,10,921,2]],
      [253, 254, 254, [9,964,1,10,963,2,11,963,3,12,964,2,13,964,3,14,965,2]],
      [254, 254, 255, [9,999,1,10,999,1]],
      [246, 246, 234, [10,30,1]],
      [252, 249, 240, [10,33,1,11,33,2]],
      [255, 255, 255, [10,103,1]],
      [242, 243, 242, [10,180,5,11,182,2,12,182,2,13,182,2,14,182,1,15,182,1,16,182,1,17,182,1]],
      [251, 254, 250, [10,188,2]],
      [255, 255, 255, [10,240,1]],
      [255, 255, 252, [10,420,1]],
      [255, 255, 253, [10,424,1]],
      [255, 255, 253, [10,426,1]],
      [254, 254, 254, [10,571,3]],
      [255, 254, 253, [10,592,2,11,592,2,12,592,2,13,592,2,14,591,3,15,590,3,16,590,2,17,589,1]],
      [255, 255, 253, [10,621,1]],
      [252, 252, 249, [10,642,3,11,642,2,12,641,3,13,641,2,14,642,1]],
      [253, 255, 253, [10,657,2,11,657,3,12,658,2,13,658,2,14,658,2,15,658,2,16,658,2,17,658,2,18,658,2,19,658,2,20,658,2,21,658,3,22,659,2]],
      [250, 250, 251, [10,730,2,11,730,2,12,730,2,13,731,2,14,731,1]],
      [255, 253, 254, [10,759,1]],
      [255, 255, 255, [10,773,1]],
      [254, 254, 254, [10,875,1]],
      [252, 255, 254, [10,1004,6]],
      [255, 255, 253, [10,62,1]],
      [253, 255, 255, [10,104,2]],
      [249, 253, 253, [10,165,2,11,165,2,12,165,2,13,165,1]],
      [255, 255, 253, [10,387,1]],
      [255, 255, 253, [10,551,1]],
      [255, 255, 254, [10,565,1]],
      [252, 251, 254, [10,631,1]],
      [251, 253, 255, [10,720,1]],
      [254, 255, 250, [10,757,1]],
      [253, 246, 246, [10,783,1]],
      [255, 255, 253, [10,788,1]],
      [252, 255, 252, [10,841,2]],
      [251, 255, 254, [10,851,1]],
      [246, 246, 246, [10,888,5]],
      [253, 255, 253, [10,912,1]],
      [255, 255, 255, [10,958,1]],
      [255, 255, 254, [10,976,4,11,976,1,12,975,3,13,976,2,14,976,2,15,976,2,16,975,3,17,975,2]],
      [253, 255, 255, [10,985,1]],
      [255, 254, 255, [10,986,1]],
      [253, 255, 253, [10,11,1]],
      [253, 255, 255, [10,178,1]],
      [254, 255, 253, [11,310,1,12,309,2,13,309,2,14,309,2,15,310,1,16,310,2,17,310,2,18,310,2,19,310,2,20,310,2,21,310,2,22,310,2,23,311,2,24,311,4,25,312,3]],
      [253, 255, 254, [10,451,1,11,450,2,12,450,2,13,450,2,14,451,1,15,450,2,16,450,2,17,450,2,18,450,2,19,450,2,20,451,1]],
      [255, 255, 255, [10,538,1]],
      [252, 255, 253, [10,564,1]],
      [255, 253, 254, [10,758,1]],
      [254, 255, 253, [10,825,4,11,825,2,11,828,2,12,825,2,12,828,3,13,825,2,13,829,2,14,825,2,14,829,2,15,825,2,15,829,2,16,825,2,16,829,2,17,825,2,17,828,3,18,825,2,18,828,2,19,825,2]],
      [255, 255, 255, [10,886,2]],
      [253, 255, 254, [11,979,2,12,979,2,13,978,3,14,978,2,15,978,3,16,979,2,17,979,2,18,979,1]],
      [253, 255, 255, [10,984,1]],
      [253, 255, 255, [10,179,1]],
      [251, 255, 255, [10,204,2]],
      [252, 255, 254, [10,337,1,11,337,1]],
      [255, 255, 255, [10,493,1]],
      [253, 255, 253, [10,519,1]],
      [255, 255, 254, [11,864,1]],
      [253, 255, 255, [11,49,1]],
      [252, 255, 255, [11,62,1]],
      [255, 252, 249, [11,65,4,12,65,4,13,67,3,14,68,2]],
      [255, 255, 253, [11,255,1]],
      [253, 254, 254, [11,179,1,12,179,1,13,179,1,14,179,1,15,178,2,16,178,2,17,178,2,18,178,2,19,178,2,20,178,2,21,178,2,21,182,2,22,178,2,22,182,2,23,178,2,23,182,2,24,179,5,25,180,4,26,181,3,27,183,1]],
      [255, 255, 255, [11,486,1,12,486,1]],
      [252, 255, 254, [11,553,1,12,553,2,13,553,2,14,553,2,15,553,2,16,553,5,17,553,6,18,557,1]],
      [247, 243, 232, [11,26,1,12,25,2,13,25,3,14,25,2,15,25,3,16,26,2]],
      [255, 254, 255, [11,608,1]],
      [252, 255, 253, [11,669,1]],
      [200, 201, 196, [11,860,1]],
      [255, 254, 253, [12,149,2,13,149,3,14,149,3,15,150,2,16,150,1]],
      [254, 252, 251, [12,681,3,13,680,4,14,680,3,15,680,1]],
      [253, 255, 254, [12,945,2,13,946,1,14,946,1,15,945,2,16,945,2,17,945,2,18,945,2,19,945,3,20,946,3,21,947,3]],
      [253, 255, 255, [12,48,1]],
      [255, 254, 255, [12,61,1]],
      [252, 254, 255, [12,125,1]],
      [193, 196, 188, [12,425,1]],
      [252, 254, 255, [12,492,1]],
      [254, 255, 254, [12,206,1,13,205,2,14,205,2,15,205,2,16,205,2,17,205,2,18,205,2,19,205,2,20,205,2,21,205,2,22,205,2,23,205,2,24,204,3,25,204,4,26,205,8,27,207,2,27,211,2,28,211,2,29,212,1,30,212,1,31,212,1,32,212,1,33,212,1,34,212,1,35,212,1,36,212,1,37,212,1,38,212,1,39,212,1]],
      [217, 218, 220, [12,703,2,13,702,4,14,704,3,15,705,2,16,704,3,17,705,2,18,705,2,19,705,1]],
      [252, 255, 254, [12,879,1]],
      [252, 254, 252, [13,425,2,14,425,2,15,425,2,16,425,1,17,424,2,18,424,2,19,424,2,20,423,3,21,423,2,22,423,3,23,424,2,24,425,2,25,426,1]],
      [254, 254, 251, [12,436,2,13,436,2,14,436,2,15,435,3,16,435,3,17,435,3,18,436,2,19,436,2,20,436,2,21,434,4,22,434,4,23,433,3,24,433,2]],
      [254, 255, 253, [12,913,4,12,918,2,13,913,10,14,914,4,14,920,3,15,921,2,16,921,2,17,921,2,18,920,3,19,920,2,20,920,2,21,920,2,22,920,2,23,920,2,24,920,2,25,920,3,26,921,2,27,921,2,28,921,2,29,921,2,30,920,3,31,920,2,32,920,3,33,920,2,34,919,3,35,919,2,36,918,2]],
      [255, 255, 253, [13,81,1]],
      [253, 247, 228, [13,34,2,14,34,2]],
      [248, 249, 247, [13,430,2,14,430,4,15,430,5,16,430,3,17,431,2,18,431,1,19,431,1,20,431,1,21,431,2,22,431,2,23,431,2]],
      [252, 255, 254, [13,879,1]],
      [255, 255, 255, [13,959,1]],
      [252, 253, 251, [13,155,1,14,154,2,15,154,2,16,154,2,17,154,2,18,154,2,19,154,2,20,153,3,21,153,2,22,153,2,23,153,2,24,153,3,25,153,3,26,154,2,27,155,1]],
      [253, 255, 255, [13,366,1]],
      [229, 228, 227, [13,717,2,14,717,2]],
      [255, 255, 254, [14,111,2,15,110,3,16,110,2,17,110,2,18,110,2,19,110,2,20,110,2,21,109,3]],
      [255, 255, 255, [14,693,1]],
      [139, 138, 143, [14,186,1]],
      [254, 255, 253, [14,457,3,15,458,2,16,457,3,17,457,3,18,456,3,19,455,3,20,454,3]],
      [254, 254, 254, [14,126,2,15,127,1]],
      [254, 255, 252, [14,367,1]],
      [253, 255, 254, [14,614,2,15,614,3,16,613,3,17,614,2,18,614,1,19,614,1,20,614,2,21,614,2,22,614,2,23,614,3,24,614,3,25,614,2,26,614,2,27,614,2,28,614,2,29,614,2,30,614,2,31,614,2,32,614,2,33,614,1,34,614,1,35,614,1,36,614,1,37,614,1,38,614,1,39,614,1,40,614,2,41,614,2,42,614,2,43,614,2,44,614,2,45,614,2,46,614,1,47,614,1,48,614,1,49,614,1,50,614,1,51,614,2,52,615,1,53,615,1,54,615,1]],
      [253, 255, 255, [14,331,1,15,330,2,16,329,3,17,329,1]],
      [212, 206, 203, [14,782,1,15,780,3,16,781,1]],
      [253, 253, 249, [15,18,1]],
      [253, 255, 255, [15,250,1]],
      [255, 254, 253, [15,279,4,16,278,5,17,277,4,18,277,2]],
      [244, 241, 234, [15,75,2]],
      [254, 254, 252, [15,85,2,16,85,2,17,85,2,18,85,2,19,85,2,20,85,2,21,86,2,22,85,3,23,85,3,24,85,3,25,85,3,26,85,3,27,85,3,28,85,3,29,85,2,30,85,2,31,85,1,32,85,1,33,85,1,34,84,2,35,84,1,36,84,1]],
      [255, 255, 253, [15,183,1]],
      [255, 255, 254, [15,380,3,16,378,5,17,378,2,18,378,2,19,378,2,20,378,2,21,378,5,22,378,6,23,379,1,23,382,2,24,382,2]],
      [253, 255, 255, [15,909,1]],
      [252, 255, 252, [15,753,1]],
      [255, 253, 255, [15,908,1]],
      [255, 255, 255, [16,317,2,17,317,1]],
      [248, 253, 252, [16,472,1]],
      [253, 255, 253, [16,1015,2]],
      [246, 250, 253, [16,473,2,17,473,2]],
      [255, 255, 255, [16,693,1]],
      [251, 249, 247, [16,731,2,17,730,3,18,731,2]],
      [254, 252, 249, [16,757,3,16,761,4,17,757,8,18,757,2,18,760,5,19,756,3,19,764,1,20,756,2,20,764,1,21,756,2,21,764,1,22,756,1]],
      [255, 255, 255, [16,1006,3]],
      [252, 254, 252, [16,384,2,17,384,3,18,384,3,19,384,3,20,384,2,21,384,2,22,384,2,23,384,2]],
      [253, 255, 255, [16,574,1,17,573,1]],
      [255, 255, 253, [17,33,1]],
      [255, 255, 255, [17,807,1]],
      [252, 255, 254, [17,241,2]],
      [254, 255, 254, [17,258,5,18,257,7,19,257,1,19,263,1]],
      [253, 255, 255, [17,337,2,18,338,1]],
      [253, 255, 255, [17,570,1]],
      [253, 255, 253, [17,769,1]],
      [253, 254, 252, [17,838,3,18,838,2,19,837,3,20,837,3,21,838,2,22,838,2,23,838,3,24,838,3,25,838,2,26,838,2,27,838,2,28,838,1,29,838,1,30,838,1,31,838,2,32,839,1]],
      [253, 255, 255, [17,69,1,18,70,1]],
      [253, 255, 255, [17,236,1]],
      [253, 255, 255, [17,326,1]],
      [253, 255, 255, [17,571,1]],
      [253, 255, 255, [17,621,1]],
      [255, 255, 255, [17,833,2,18,833,2,19,833,2,20,833,1]],
      [253, 255, 253, [17,240,1]],
      [253, 254, 254, [17,252,2,18,250,4,19,251,2,20,251,1,21,251,1,22,251,2,23,251,2,24,252,2,25,252,2,26,252,2,27,252,2,28,252,2,29,252,2,30,252,2,31,252,2,32,252,2,33,252,2,34,252,2,35,253,1,36,253,1]],
      [254, 255, 254, [17,285,1,18,285,2,19,285,2,20,285,2,21,285,2,22,285,2,23,285,2,24,285,2,25,285,2,26,285,2,27,284,3,28,284,2,29,284,2,30,284,2,31,283,2,32,283,2,33,283,1]],
      [252, 255, 254, [17,477,1,18,477,1]],
      [248, 251, 248, [18,339,1]],
      [253, 255, 255, [18,420,1,19,420,1]],
      [253, 254, 254, [18,603,2,18,606,2,19,603,5,20,602,5,21,602,2,22,603,2,23,603,2,24,603,2,25,603,2,26,603,2,27,603,2,28,603,2,29,603,2,30,603,2,31,603,2,32,603,4,33,603,5,34,606,2,35,606,2,36,606,3,37,607,2,38,607,2,39,607,2,40,607,2,41,607,2,42,607,2,43,607,2,44,607,2,45,608,1,46,607,2,47,607,2,48,607,2,49,608,1,50,607,2,51,608,1,52,608,1,53,608,1,54,608,1,55,608,1]],
      [255, 255, 251, [18,801,1]],
      [255, 254, 255, [18,474,3,19,474,1]],
      [253, 255, 254, [18,927,1,19,927,1,20,926,2,21,926,1,22,926,1,23,925,2,24,925,2,25,926,2,26,926,2,27,926,2,28,926,1,29,926,1,30,926,2,31,926,1,32,926,1,33,926,2,34,926,2,35,926,2,36,926,2,37,926,1]],
      [255, 255, 253, [18,928,1]],
      [252, 255, 254, [18,907,1,19,907,1,20,907,2,21,907,2,22,907,1,23,907,2,24,907,2,25,907,2]],
      [255, 255, 253, [19,53,2,20,53,3]],
      [252, 251, 248, [19,188,2,20,188,2,21,188,2,22,188,2,23,188,2,24,188,3,25,187,3,26,186,3]],
      [242, 233, 228, [19,525,1]],
      [251, 252, 245, [19,730,2,20,729,2,21,729,1]],
      [253, 255, 255, [19,801,1]],
      [254, 254, 253, [19,941,2,20,939,5,21,938,6,22,942,2,23,943,2,24,944,1]],
      [253, 255, 255, [20,48,1,21,48,1,22,48,2,23,48,2]],
      [255, 254, 255, [20,474,1]],
      [246, 247, 248, [20,717,2,21,717,2,22,716,3,23,716,2,24,717,2,25,717,2,26,717,2,27,717,2,28,718,1]],
      [252, 255, 255, [20,973,1]],
      [254, 255, 255, [20,61,1]],
      [254, 255, 254, [20,290,2,21,289,3,22,289,2,23,289,2,24,289,2,25,289,2,26,289,2,27,289,2,28,288,3,29,288,3,30,288,3,31,289,2,32,289,2,33,289,2,34,289,2,35,289,2,36,289,2]],
      [255, 255, 250, [20,107,1]],
      [255, 255, 255, [20,950,1]],
      [254, 254, 253, [20,101,1,21,101,2,22,101,2,23,101,3,24,102,2,25,102,2,26,103,1,27,103,1,28,103,1]],
      [254, 254, 252, [20,106,1]],
      [253, 255, 255, [20,518,1,21,518,1]],
      [253, 255, 255, [21,121,1]],
      [252, 254, 249, [21,1016,1,22,1015,2,23,1015,2]],
      [253, 255, 255, [21,420,1]],
      [192, 189, 186, [21,734,1,22,733,2]],
      [254, 255, 252, [21,295,1,22,295,1,23,295,1,24,295,1,25,295,1,26,295,1,27,295,1,28,295,1,29,294,2,30,294,2,31,294,2,32,294,2,33,294,1,34,294,1,35,293,2,36,293,2,37,294,2]],
      [253, 255, 255, [22,764,1]],
      [239, 237, 236, [21,863,1,22,862,2]],
      [247, 247, 247, [22,343,1]],
      [253, 255, 255, [22,728,1]],
      [254, 255, 253, [22,771,1,23,771,2,24,771,2,25,771,2,26,771,2,27,771,3,28,772,2,29,771,3,30,771,3,31,771,3,32,771,3,33,771,3,34,771,3,35,771,3,36,771,3,37,771,3,38,771,3,39,771,2,40,771,2,41,771,2,42,771,2,43,771,2,44,771,2,45,771,1,46,771,1,47,770,2,48,770,1,49,770,1,50,770,1]],
      [253, 255, 255, [22,420,1]],
      [255, 255, 255, [22,221,2,23,221,2,24,221,3,25,221,2,26,221,2,27,221,2,28,221,1,29,221,1,30,220,2,31,221,2,32,221,2,33,221,2,34,221,2,35,221,2,36,221,2,37,222,1]],
      [254, 254, 253, [22,890,2,23,891,2,24,891,2,25,891,2,26,891,2,27,891,2,28,891,2,29,891,2,30,892,1,31,892,1,32,891,2,33,890,3,34,891,2,35,891,2,36,891,2,37,891,2,38,892,2,39,892,2,40,892,1,41,892,1,42,892,1]],
      [255, 255, 255, [22,257,1,23,257,2,24,258,2,25,258,2,26,258,3,27,259,2,28,260,1]],
      [255, 254, 255, [22,473,1]],
      [253, 255, 254, [23,198,2,24,198,2]],
      [254, 255, 254, [23,879,1]],
      [255, 255, 255, [23,132,2,24,132,2,25,132,2,26,132,2,27,132,2,28,132,2,29,133,1,30,133,1,31,133,1]],
      [252, 248, 250, [23,525,1,24,524,2]],
      [188, 185, 184, [23,343,2,24,343,2,25,343,2]],
      [255, 254, 255, [23,474,1]],
      [255, 255, 255, [23,833,1,24,833,2,25,833,2,26,833,2,27,832,3,28,832,2,29,832,2,30,832,2,31,833,1,32,833,2,33,833,3,34,834,3,35,835,3]],
      [255, 255, 255, [24,109,1]],
      [253, 255, 255, [24,48,1]],
      [254, 255, 255, [25,109,1,26,109,2,27,110,2,28,110,2,29,110,2,30,110,2,31,110,2,32,110,2,33,110,2,34,110,2,35,110,2,36,110,1]],
      [254, 255, 255, [24,217,2,25,217,2,26,217,2,27,216,3,28,216,3,29,216,2,30,216,2,31,216,2,32,216,2,33,216,2,34,216,2,35,217,1,36,217,1,37,217,1,38,217,1]],
      [253, 255, 253, [24,675,1,25,675,1]],
      [254, 255, 254, [24,935,1,25,934,2,26,934,2,27,935,2,28,935,2,29,935,2,30,935,2,31,935,2,32,935,2,33,936,1,34,935,2,35,935,2]],
      [253, 254, 251, [24,421,2,25,420,5,26,420,7]],
      [253, 255, 254, [24,856,2,25,854,4]],
      [253, 255, 255, [24,879,1]],
      [253, 255, 254, [25,529,4,26,528,6,27,528,2,28,528,2,29,528,2,30,528,1,31,528,2,32,528,3,33,528,3,34,529,3,35,530,2,36,531,1]],
      [194, 185, 181, [25,166,1,26,166,1]],
      [255, 254, 255, [25,858,1]],
      [253, 255, 255, [26,199,1]],
      [255, 254, 255, [26,859,1]],
      [253, 254, 253, [26,359,3,27,358,5,27,365,2,28,356,4,28,361,6,29,356,3,29,362,4,30,356,2,31,356,2,32,356,2,33,356,2,34,356,2,35,357,1,36,357,1,37,357,1,38,357,1,39,357,1]],
      [253, 255, 254, [26,688,1,27,687,3]],
      [253, 255, 255, [26,694,1]],
      [251, 255, 254, [27,185,1]],
      [253, 255, 255, [27,727,1,28,727,1,29,726,2,30,726,2,31,727,1,32,727,1,33,726,2,34,726,2,35,726,2,36,726,2]],
      [253, 255, 255, [27,447,1]],
      [252, 255, 252, [27,810,1,28,809,1]],
      [253, 254, 251, [27,56,1,28,56,1,29,56,1,30,55,2,31,55,2,32,55,2,33,55,3,34,57,2]],
      [255, 254, 255, [27,982,1]],
      [253, 255, 255, [27,879,1,28,879,1]],
      [253, 255, 255, [27,988,1]],
      [255, 255, 253, [28,199,1,29,199,1]],
      [253, 255, 255, [28,539,1]],
      [255, 255, 254, [28,808,1]],
      [254, 254, 254, [28,117,2,29,116,2,30,115,3,31,115,2,32,115,2,33,115,3,34,116,1,35,116,2,36,116,2,37,116,2,38,116,2,39,116,2,40,116,2,41,116,2,42,114,4,43,114,2]],
      [253, 255, 255, [28,988,1]],
      [253, 255, 255, [29,539,1]],
      [252, 255, 255, [29,818,1]],
      [253, 255, 255, [29,989,1]],
      [253, 255, 254, [29,121,1,30,119,3,31,120,1]],
      [253, 255, 253, [29,368,1,30,368,1,31,367,2,32,367,2,33,367,2,34,366,3,35,366,2,36,366,2,37,367,1,38,366,2,39,366,2,40,366,2]],
      [255, 255, 255, [29,200,1,30,200,1]],
      [254, 254, 252, [29,520,1,30,520,2,31,520,2,32,520,2,33,519,3,34,520,2,35,520,2,36,520,2,37,520,2,38,519,3,39,519,3,40,520,2,41,520,2,42,519,3,43,519,3,44,519,3,45,519,2,46,519,1,47,519,1,48,518,2,49,518,1,50,518,1]],
      [253, 254, 254, [29,578,4,30,577,1,30,579,5,31,580,5,32,584,1,33,584,1,34,584,1,35,584,1,36,584,1,37,583,2,38,583,2,39,584,1,40,584,1,41,584,1,42,584,2,43,585,1,44,585,1,45,585,1,46,585,1]],
      [253, 255, 255, [29,982,1,30,982,1]],
      [255, 255, 254, [30,183,1,31,183,2,32,183,2,33,183,2,34,183,2,35,183,2,36,183,2,37,183,2,38,183,2,39,183,2,40,183,2,41,183,2,42,183,2,43,183,2,44,183,2,45,183,2,46,183,2,47,184,1,48,184,1,49,184,1]],
      [254, 255, 254, [30,539,1,31,539,2,32,540,1,33,539,2,34,539,2,35,539,2,36,539,2,37,539,2,38,539,2,39,539,2,40,538,3,41,538,3,41,544,7,41,556,1,42,538,3,42,542,16,43,538,2,43,542,1,43,544,1,43,551,8,44,538,2,44,541,2,44,557,2,45,538,5,46,538,5,47,539,4,48,541,1]],
      [169, 157, 157, [30,1009,2]],
      [255, 255, 255, [30,787,1,31,787,1]],
      [252, 255, 255, [30,983,1]],
      [255, 255, 253, [31,576,1]],
      [255, 255, 255, [31,200,1,32,200,2,33,200,2]],
      [253, 255, 255, [31,562,1,32,562,1,33,562,1,34,562,1,35,562,1,36,562,1,37,562,1]],
      [254, 255, 254, [31,575,1]],
      [250, 248, 228, [31,849,1,32,849,1]],
      [255, 255, 255, [31,983,1,32,984,1]],
      [254, 254, 254, [33,48,1,34,48,1,35,48,1,36,48,2,37,48,2,38,48,2,39,49,4,40,49,8,41,52,4]],
      [255, 255, 253, [33,1011,1]],
      [253, 255, 255, [33,996,1,34,995,2]],
      [254, 255, 253, [34,91,6,35,90,9,36,90,2,36,97,2,37,98,2]],
      [253, 255, 255, [34,846,1,35,846,1]],
      [254, 249, 242, [34,1014,3,35,1014,3,36,1015,2]],
      [253, 255, 255, [34,879,1,35,879,1]],
      [254, 255, 255, [35,137,3,36,136,5,37,135,2,37,139,3,38,134,3,38,140,3,39,134,2,40,134,2,41,135,1,42,136,1]],
      [255, 255, 255, [36,572,1,37,572,1,38,571,2,39,571,1,40,571,1,41,571,1,42,571,1,43,571,1,44,571,1,45,571,1]],
      [255, 255, 255, [36,935,1]],
      [253, 252, 250, [36,86,3,37,85,2]],
      [254, 255, 251, [36,225,3,37,224,4,38,224,4]],
      [253, 255, 255, [36,879,1,37,879,1]],
      [252, 254, 254, [36,920,3,37,919,5,38,922,3,39,924,1]],
      [255, 255, 255, [36,69,1]],
      [255, 255, 253, [36,820,1]],
      [195, 191, 190, [37,995,1]],
      [252, 255, 255, [37,78,1]],
      [252, 255, 254, [37,757,1]],
      [255, 255, 255, [37,888,1]],
      [255, 255, 255, [37,820,1,38,820,1]],
      [253, 255, 255, [38,418,1]],
      [254, 255, 255, [38,789,1,39,789,1,40,789,1,41,789,1,42,789,1,43,789,1,44,789,1]],
      [253, 255, 255, [38,757,1]],
      [255, 255, 254, [38,1014,3,39,1014,3,40,1014,1]],
      [255, 255, 255, [38,888,1,39,888,1]],
      [255, 248, 234, [38,980,1,39,979,2]],
      [253, 255, 253, [39,757,2,40,757,2,41,757,2,42,757,2,43,757,2,44,757,2,45,757,2,46,757,2,47,758,1]],
      [222, 211, 208, [39,999,2]],
      [202, 193, 192, [39,149,1]],
      [253, 255, 255, [39,819,1]],
      [253, 255, 255, [40,356,1]],
      [252, 255, 255, [40,727,1]],
      [255, 255, 255, [40,860,1]],
      [253, 255, 255, [40,1000,1]],
      [253, 255, 255, [41,907,1,42,907,1,43,907,1,44,907,1]],
      [254, 255, 255, [41,943,1,42,942,2,43,942,1,44,942,1,45,941,2,46,941,2,47,941,2,48,941,2,49,941,2,50,941,2,51,941,2,52,942,1]],
      [252, 254, 251, [41,301,5,42,298,8,43,294,7,43,305,2,44,306,1]],
      [253, 255, 254, [41,718,1,42,718,1,43,718,1,44,717,3,45,717,2,46,716,3,47,716,2]],
      [255, 255, 255, [42,562,1]],
      [253, 255, 255, [42,998,2]],
      [253, 255, 254, [42,688,1,43,687,2]],
      [252, 255, 255, [43,84,1]],
      [249, 250, 251, [43,111,2,44,112,2,45,112,1]],
      [253, 255, 255, [43,135,1]],
      [253, 255, 255, [44,446,1]],
      [255, 255, 255, [44,418,1]],
      [255, 255, 255, [44,687,1,45,687,2]],
      [255, 254, 249, [44,47,2,45,47,2,46,47,3]],
      [254, 255, 254, [45,418,1]],
      [255, 255, 253, [45,121,1,46,121,1,47,121,1,48,120,2,49,120,2]],
      [253, 254, 254, [46,417,1]],
      [254, 254, 254, [46,307,3,47,308,7,48,310,9,49,315,4]],
      [253, 255, 255, [46,688,1,47,688,1]],
      [255, 255, 255, [47,200,1]],
      [253, 255, 255, [47,880,1]],
      [254, 255, 254, [47,643,1,48,643,1,49,643,1,50,642,2,51,642,2,52,642,2,53,642,2,54,642,2,55,642,2,56,642,2,57,642,2,58,641,3,59,641,2,60,641,2,61,641,3,62,641,3,63,641,2,64,641,2,65,641,2,66,641,2,67,641,2,68,641,1,69,641,1,70,641,1]],
      [254, 255, 254, [47,891,1,48,891,1]],
      [255, 254, 252, [48,687,2,49,687,2,50,687,2,51,687,2,52,687,2,53,688,1]],
      [255, 255, 253, [48,888,1,49,888,1]],
      [253, 255, 255, [49,621,1,50,621,1,51,621,1,52,621,1,53,620,2,54,620,2,55,620,1,56,620,1,57,620,1,58,620,1]],
      [252, 255, 252, [49,99,2]],
      [255, 255, 255, [50,1016,3,51,1016,2]],
      [255, 255, 255, [50,762,1,51,762,2,52,762,2,53,763,1]],
      [253, 254, 254, [50,773,2,51,770,5,52,771,3]],
      [254, 251, 236, [51,97,2,52,97,3,53,98,1]],
      [254, 252, 250, [51,777,2,52,777,2,53,777,2,54,777,2,55,776,3,56,776,3,57,777,2,58,778,1]],
      [255, 255, 255, [51,1014,2,52,1014,2,53,1013,3]],
      [253, 255, 255, [52,892,1,53,892,1]],
      [253, 255, 255, [53,943,1]],
      [253, 255, 255, [53,944,1]],
      [255, 254, 252, [53,48,2]],
      [253, 255, 254, [54,892,1]],
      [254, 252, 253, [53,1016,1,54,1015,2,55,1014,3]],
      [253, 255, 255, [54,46,1]],
      [254, 255, 254, [54,859,1,55,859,1]],
      [253, 255, 255, [54,887,1,55,887,1]],
      [255, 255, 255, [54,951,1,55,951,1]],
      [254, 253, 251, [55,782,3,56,781,3,57,781,2,58,781,1]],
      [255, 255, 255, [55,200,1]],
      [254, 255, 253, [55,46,1,56,45,2,57,45,1]],
      [255, 255, 255, [55,952,1]],
      [254, 255, 255, [56,608,4,57,609,4,58,610,4,59,612,2]],
      [255, 255, 252, [56,708,3,57,707,4]],
      [255, 254, 251, [57,291,1,58,290,3]],
      [255, 253, 249, [57,851,1,58,850,2,59,850,3,60,851,3]],
      [253, 255, 255, [58,808,1]],
      [253, 255, 255, [58,198,2,59,194,6,60,194,5]],
      [253, 255, 253, [59,576,5,60,575,5]],
      [252, 255, 253, [59,46,1,60,45,5,61,45,1,61,48,1]],
      [254, 255, 250, [60,1016,3,61,1016,3]],
      [255, 254, 233, [60,895,1]],
      [255, 255, 255, [61,193,1]],
      [251, 250, 239, [61,94,1,62,94,1]],
      [252, 254, 252, [62,324,3,63,321,5,64,321,5,65,321,3,66,322,1]],
      [253, 255, 255, [62,809,1]],
      [255, 254, 255, [63,1013,3,64,1014,3]],
      [253, 255, 255, [64,1013,1]],
      [253, 255, 255, [64,809,1]],
      [254, 255, 255, [64,509,1,65,508,2,66,508,2,67,508,1,68,508,2,69,508,2,70,508,2,71,508,2,72,508,2,73,508,2,74,508,2,75,508,2,76,508,2,77,508,2,78,508,2,79,508,2,80,508,2,81,509,1,82,509,1,83,509,1,84,509,1,85,509,1]],
      [254, 250, 231, [64,93,1]],
      [254, 251, 227, [64,905,1,65,905,1]],
      [253, 252, 249, [65,1013,5,66,1016,3,67,1016,3]],
      [252, 255, 254, [65,121,1,66,121,1]],
      [253, 255, 255, [68,136,1,69,135,2,70,135,2,71,134,3,72,134,2,73,134,1]],
      [253, 255, 255, [68,935,1]],
      [253, 254, 254, [70,431,1]],
      [253, 255, 255, [70,935,1]],
      [255, 255, 255, [70,430,1]],
      [255, 255, 255, [70,820,1,71,820,1]],
      [253, 255, 255, [71,935,1]],
      [253, 255, 255, [70,954,1]],
      [253, 255, 253, [71,954,1]],
      [253, 255, 255, [72,935,1]],
      [255, 255, 255, [72,820,1,73,820,1]],
      [253, 255, 255, [73,1016,1]],
      [253, 255, 255, [73,150,1]],
      [253, 255, 255, [73,636,1]],
      [255, 255, 255, [73,797,1]],
      [253, 255, 255, [74,138,2,75,136,3]],
      [253, 255, 255, [74,154,1]],
      [253, 255, 255, [74,1013,1,75,1013,1]],
      [253, 255, 255, [74,796,1]],
      [253, 255, 255, [74,155,1]],
      [253, 255, 255, [75,935,1]],
      [254, 255, 255, [76,80,1]],
      [255, 255, 255, [76,81,1]],
      [253, 255, 253, [76,1016,2]],
      [253, 255, 255, [76,935,1]],
      [253, 255, 255, [77,794,1]],
      [253, 255, 255, [78,422,1]],
      [253, 253, 250, [79,422,1,80,421,2,81,420,2,82,420,2]],
      [252, 255, 255, [81,211,1]],
      [252, 255, 255, [82,212,1]],
      [253, 255, 255, [82,935,1,83,935,2,84,935,2,85,935,2,86,935,1,87,935,1,88,934,2,89,934,2,90,934,2,91,934,2,92,934,1]],
      [252, 255, 255, [83,212,1]],
      [255, 255, 251, [82,121,1]],
      [253, 255, 255, [83,673,1]],
      [253, 255, 254, [83,664,3,84,663,2,85,663,1]],
      [253, 255, 255, [83,674,2]],
      [255, 254, 255, [83,1015,2,84,1013,4,85,1013,4]],
      [253, 255, 255, [85,211,1]],
      [253, 255, 255, [85,659,1]],
      [255, 255, 255, [85,679,1,86,679,2]],
      [253, 255, 255, [86,659,1]],
      [255, 255, 255, [86,115,1]],
      [255, 252, 250, [86,1013,2,87,1013,4,88,1014,3]],
      [253, 254, 253, [87,123,1,88,122,2,89,122,2,90,122,2,91,122,2,92,122,1,93,121,2,94,121,2,95,121,2,96,121,2,97,121,2,98,121,2,99,121,2,100,121,2,101,121,2,102,121,2,103,121,2,104,121,2,105,121,2,106,122,1,107,122,2,108,122,2,109,122,2,110,122,2,111,122,2,112,122,1]],
      [253, 255, 255, [87,211,1,88,211,1]],
      [255, 255, 255, [87,9,1]],
      [252, 255, 254, [87,116,2]],
      [253, 255, 255, [89,199,3]],
      [250, 248, 247, [89,709,1]],
      [254, 254, 253, [90,529,1,91,528,3,92,528,3,93,528,2]],
      [253, 255, 255, [90,189,1]],
      [255, 255, 253, [91,188,1]],
      [255, 254, 250, [92,1017,2]],
      [253, 255, 255, [93,934,1]],
      [254, 254, 251, [94,374,5,95,373,5,96,373,3]],
      [254, 255, 255, [94,775,4,95,774,5,96,774,2,97,774,2,98,774,2,99,774,2,100,774,2,101,774,2,102,774,2,103,774,2,104,774,2,105,774,2,106,774,2,107,774,2,108,774,2,109,768,2,109,775,2,110,768,3,110,774,2,111,768,8,112,770,4]],
      [253, 255, 255, [94,934,1]],
      [253, 255, 255, [96,934,1]],
      [254, 254, 254, [96,744,1,97,744,2]],
      [255, 252, 249, [97,413,1]],
      [250, 251, 248, [98,68,1]],
      [255, 254, 254, [98,743,1,99,743,1]],
      [255, 253, 250, [99,413,1]],
      [253, 255, 255, [99,1017,1]],
      [255, 250, 240, [99,414,1,100,413,1]],
      [254, 255, 252, [99,375,2,100,374,5,101,373,2,101,377,2]],
      [255, 254, 250, [100,742,2]],
      [254, 254, 254, [101,1010,1]],
      [255, 253, 251, [102,1015,2,103,1015,2]],
      [245, 235, 221, [102,414,2,103,413,3]],
      [253, 255, 255, [103,778,1]],
      [255, 255, 255, [103,993,5,104,994,2]],
      [255, 255, 254, [104,316,2,105,307,11,106,304,13,107,304,4]],
      [253, 255, 255, [104,944,1,105,945,2]],
      [255, 251, 247, [105,416,1,106,415,2]],
      [255, 255, 255, [106,374,1]],
      [254, 255, 254, [106,778,1,107,778,1,108,778,1,109,778,1,110,778,1,111,778,1,112,777,2,113,777,2,114,777,2,115,777,2,116,777,2,117,777,1]],
      [253, 255, 254, [106,1010,1,107,1010,2]],
      [255, 255, 255, [107,374,1]],
      [255, 250, 247, [106,417,1,107,417,1]],
      [255, 255, 255, [108,988,2,109,988,2,110,988,2,111,988,2,112,988,2,113,988,2,114,989,1]],
      [255, 255, 255, [109,373,1]],
      [255, 255, 254, [110,999,1,111,998,2,112,998,2,113,998,2,114,998,2,115,998,2,116,998,2,117,998,2,118,998,2,119,998,2,120,998,2,121,997,3,122,997,2,123,997,2,124,997,2,125,997,2,126,998,1]],
      [255, 255, 255, [114,582,2,115,582,1]],
      [255, 255, 253, [114,584,3]],
      [255, 255, 255, [114,580,2,115,580,2]],
      [244, 242, 240, [114,1015,2,115,1014,3,116,1014,3,117,1014,3,118,1014,1]],
      [253, 255, 255, [115,688,1]],
      [255, 255, 255, [115,588,2]],
      [245, 246, 243, [116,414,2,117,414,2]],
      [255, 255, 253, [116,590,2]],
      [255, 255, 255, [116,593,1]],
      [255, 255, 255, [116,592,1]],
      [255, 255, 255, [116,596,2]],
      [255, 255, 255, [117,373,1,118,373,1,119,373,1]],
      [253, 255, 253, [118,777,1]],
      [253, 255, 255, [118,304,1,119,304,1,120,304,1]],
      [248, 244, 229, [118,1015,2,119,1015,3,120,1015,2,121,1015,2]],
      [253, 255, 255, [119,787,1]],
      [252, 255, 250, [120,787,1]],
      [255, 255, 255, [120,374,1,121,374,1]],
      [253, 255, 254, [122,777,1,123,777,1,124,777,1,125,777,1,126,777,1,127,777,1,128,777,1,129,777,1,130,777,1,131,777,1,132,777,1,133,776,2,134,776,2,135,776,1,136,776,1,137,776,2,138,776,2,139,776,2,140,776,2,141,776,2,142,776,2,143,776,2,144,776,1]],
      [253, 255, 255, [123,60,1]],
      [255, 254, 252, [123,991,1,124,991,1,125,990,2,126,990,2,127,990,2,128,990,2,129,990,3,130,990,6,131,990,3,132,990,2]],
      [253, 255, 255, [124,60,1]],
      [255, 255, 255, [124,294,1]],
      [255, 255, 253, [124,1018,1]],
      [253, 255, 255, [125,850,1]],
      [255, 255, 255, [125,155,1]],
      [255, 255, 255, [125,294,1,126,294,1,127,294,1,128,294,1,129,294,2,130,294,2,131,294,2,132,295,1,133,295,1]],
      [252, 255, 253, [125,424,2]],
      [254, 255, 255, [129,59,1]],
      [255, 255, 255, [130,59,1]],
      [254, 250, 242, [130,863,1]],
      [254, 255, 251, [130,1009,3,131,1008,5,131,1014,3,132,1007,10,133,1007,3,133,1012,6,134,1007,7,134,1015,4,135,1008,6,135,1017,2]],
      [253, 255, 255, [130,509,1]],
      [253, 255, 255, [130,563,1,131,563,1]],
      [255, 255, 255, [131,59,1]],
      [255, 252, 251, [131,863,1,132,864,1,133,864,1,134,864,2]],
      [255, 255, 255, [131,374,1]],
      [255, 255, 255, [131,373,1,132,373,1,133,373,1,134,373,1,135,373,1,136,373,1,137,373,1,138,373,1,139,373,1,140,373,1,141,373,1,142,373,2,143,373,2,144,373,2,145,373,2,146,373,2,147,374,2,148,374,2,149,374,2,150,374,2,151,374,2,152,374,2,153,374,2,154,374,2,155,374,2,156,374,2]],
      [253, 255, 255, [131,788,1]],
      [255, 255, 255, [132,431,1]],
      [253, 255, 255, [132,789,1]],
      [252, 255, 255, [132,509,1]],
      [253, 255, 255, [132,563,1]],
      [251, 253, 253, [132,425,2]],
      [253, 255, 255, [132,432,1,133,432,1,134,431,2,135,431,1,136,431,2,137,431,2,138,431,1,139,431,1,140,430,2,141,430,1,142,430,1,143,430,1]],
      [253, 255, 255, [133,563,1]],
      [253, 255, 255, [134,60,1]],
      [255, 255, 255, [134,295,1,135,295,1]],
      [253, 255, 255, [134,563,1]],
      [255, 255, 255, [135,563,1]],
      [255, 247, 236, [135,865,1]],
      [251, 248, 247, [135,27,3,136,21,9,137,21,4,138,20,2,139,21,1,140,21,2,141,20,3,142,19,3,143,18,3,144,18,2,145,17,3,146,17,3,147,17,2,148,16,2,149,12,6,150,9,7,151,9,4,152,8,3,153,7,3,154,7,2]],
      [253, 255, 255, [136,562,2,137,562,2]],
      [252, 252, 251, [136,1016,2,137,1017,2]],
      [255, 254, 247, [136,865,1]],
      [255, 255, 255, [136,295,1,137,295,1]],
      [249, 243, 240, [137,865,1]],
      [250, 251, 237, [137,62,1,138,62,1]],
      [255, 255, 255, [138,563,1]],
      [255, 255, 255, [139,209,1]],
      [255, 255, 253, [139,295,1]],
      [254, 255, 255, [139,563,2,140,563,1,141,563,1]],
      [253, 255, 255, [139,689,1]],
      [255, 252, 237, [140,61,2]],
      [255, 255, 255, [140,209,1]],
      [240, 221, 212, [141,867,1]],
      [253, 255, 255, [142,563,1]],
      [253, 255, 253, [142,695,2]],
      [254, 255, 254, [142,1013,4,143,1013,4,144,1014,3,145,1014,3]],
      [253, 255, 255, [143,563,1]],
      [253, 255, 255, [143,493,1]],
      [253, 255, 255, [144,562,2,145,562,2,146,562,2,147,562,2]],
      [253, 255, 255, [144,492,1,145,492,1]],
      [254, 255, 254, [145,423,1,146,423,2,147,423,2,148,423,2,149,423,2,150,423,2,151,423,2,152,423,2,153,423,2,154,423,2,155,423,3,156,423,3,157,423,3,158,423,3,159,423,3,160,423,3,161,423,3,162,423,3,163,423,3,164,423,2,165,423,2,166,423,1]],
      [254, 255, 254, [145,776,1,146,776,1,147,775,2,148,775,1,149,775,1]],
      [254, 253, 226, [147,64,1]],
      [241, 224, 214, [147,870,1]],
      [253, 255, 253, [147,1017,2]],
      [253, 255, 255, [147,247,1,148,247,2,149,248,2,150,248,2,151,248,2,152,248,2,153,248,2,154,248,2,155,248,1]],
      [253, 255, 255, [147,430,1,148,430,2,149,430,2,150,430,1,151,430,2,152,430,2,153,430,2]],
      [253, 255, 253, [148,562,1,149,562,1]],
      [245, 237, 231, [149,870,1]],
      [252, 254, 252, [149,1017,2]],
      [253, 255, 254, [150,775,1]],
      [253, 255, 253, [150,562,1]],
      [254, 255, 254, [150,607,1,151,607,2,152,607,2,153,607,2,154,607,2,155,607,1,156,607,1]],
      [252, 255, 254, [151,562,1,152,562,1,153,562,2,154,562,2,155,562,2,156,563,2,157,563,2,158,563,2,159,563,1,160,563,1,161,563,1]],
      [252, 248, 227, [151,62,2]],
      [252, 255, 254, [151,492,1]],
      [253, 254, 253, [152,775,2,153,775,2,154,775,2,155,775,3,156,775,3,157,775,2,158,775,2,159,775,3,160,776,2,161,776,3,162,777,2]],
      [253, 255, 255, [152,736,1,153,735,2,154,735,1]],
      [255, 255, 255, [152,303,1,153,303,1]],
      [254, 248, 244, [152,871,1]],
      [255, 255, 251, [153,1014,3,154,1014,3]],
      [252, 255, 248, [153,51,1]],
      [252, 255, 248, [154,50,1]],
      [253, 255, 255, [154,430,1,155,430,2,156,430,2,157,430,1]],
      [255, 255, 252, [154,304,1,155,304,1]],
      [255, 255, 255, [155,735,1,156,734,2,157,735,1,158,735,1,159,735,1,160,734,2,161,734,2,162,734,1]],
      [253, 255, 255, [155,872,1]],
      [252, 252, 238, [156,52,2]],
      [255, 255, 255, [156,304,1,157,304,1,158,304,1,159,304,1]],
      [255, 255, 254, [159,1013,1,160,1013,1]],
      [255, 255, 250, [159,1015,2,160,1014,3,161,1014,3,162,1014,2]],
      [254, 255, 254, [159,651,1,160,651,1,161,651,1,162,651,1,163,651,1,164,650,2,165,650,2,166,650,2,167,650,2,168,650,2,169,650,1,170,649,2,171,649,2,172,649,2,173,649,2,174,649,2,175,649,1,176,649,1,177,649,1,178,649,1,179,649,1,180,649,1,181,649,1,182,649,1,183,649,1,184,649,1,185,649,1]],
      [253, 255, 255, [160,430,1,161,430,2,162,430,1,163,430,1,164,430,1]],
      [255, 255, 253, [160,1008,2]],
      [252, 255, 255, [161,379,1,162,379,1,163,379,1]],
      [253, 255, 255, [162,541,1,163,541,1]],
      [255, 255, 255, [162,299,1]],
      [253, 254, 251, [163,1016,3,164,1016,3]],
      [255, 255, 255, [164,708,1]],
      [255, 255, 255, [164,305,1]],
      [255, 255, 255, [165,306,1]],
      [255, 255, 253, [165,1007,1]],
      [251, 253, 253, [165,379,1]],
      [253, 255, 255, [165,541,1]],
      [255, 255, 255, [166,306,1]],
      [255, 255, 255, [167,306,1]],
      [255, 255, 255, [167,307,1]],
      [255, 255, 253, [167,1007,1]],
      [253, 255, 254, [168,1007,1,169,1007,1,170,1007,1,171,1007,1]],
      [252, 255, 255, [169,74,1]],
      [255, 255, 255, [169,1016,1]],
      [253, 255, 255, [169,75,1]],
      [253, 255, 255, [171,377,2]],
      [253, 255, 255, [173,541,1]],
      [255, 255, 255, [173,656,1]],
      [255, 255, 255, [173,709,1]],
      [255, 255, 255, [174,656,1]],
      [254, 254, 252, [174,1016,3,175,1016,3]],
      [255, 254, 251, [174,541,1,175,541,1,176,541,1]],
      [254, 255, 253, [176,543,3,177,543,4]],
      [255, 255, 255, [176,709,1]],
      [255, 253, 252, [177,878,1,178,878,1]],
      [255, 255, 255, [178,709,1]],
      [248, 255, 255, [178,71,1,179,71,1]],
      [254, 254, 251, [179,1015,2,180,1014,3,181,1014,3]],
      [248, 255, 255, [180,71,1]],
      [255, 255, 255, [181,299,1,182,299,1]],
      [240, 246, 244, [181,70,1,182,70,1]],
      [255, 255, 255, [183,299,1]],
      [255, 254, 254, [184,507,2,185,507,2]],
      [253, 255, 255, [184,655,1]],
      [253, 255, 253, [185,655,1]],
      [249, 255, 255, [186,71,1]],
      [254, 255, 255, [186,656,1,187,656,1]],
      [254, 254, 251, [187,1008,1,188,1008,1,189,1008,1,190,1007,3,191,1007,3,192,1007,2,193,1007,2,194,1007,5,195,1008,4,196,1011,2]],
      [236, 237, 236, [188,506,1]],
      [255, 255, 255, [188,656,1,189,656,1,190,656,1,191,656,1]],
      [255, 255, 253, [188,1013,1,189,1013,1,190,1013,3]],
      [255, 255, 247, [188,867,1]],
      [254, 255, 255, [189,509,1,190,509,1,191,509,1,192,509,1,193,509,1,194,509,1,195,509,1]],
      [251, 246, 228, [189,70,2,190,70,2]],
      [253, 255, 255, [189,919,1,190,920,1]],
      [255, 255, 254, [190,868,2,191,868,2,192,868,2,193,868,2,194,868,2,195,868,2,196,868,2,197,869,1]],
      [245, 241, 220, [191,69,3]],
      [255, 255, 253, [192,127,1]],
      [254, 255, 254, [192,393,5,193,392,4,194,392,2,195,392,2,196,392,2,197,392,2,198,393,2,199,393,2,200,393,2,201,393,2,202,393,2]],
      [255, 255, 255, [192,710,1]],
      [255, 255, 254, [192,398,4]],
      [255, 255, 253, [192,402,2,193,402,2]],
      [253, 254, 250, [192,404,3,193,404,2]],
      [255, 254, 252, [192,407,1,193,406,4,194,408,2]],
      [255, 255, 255, [193,127,2,194,127,2,195,128,2,196,128,2,197,128,2,198,128,2,199,128,2,200,128,2,201,128,2,202,128,2,203,128,2,204,128,2,205,128,2,206,128,2,207,128,2,208,128,1]],
      [255, 255, 255, [196,299,1]],
      [252, 255, 254, [197,915,1,198,914,2,199,914,2,200,914,1]],
      [253, 255, 255, [198,657,1]],
      [253, 255, 255, [199,656,1]],
      [253, 255, 255, [199,723,1]],
      [255, 255, 253, [199,732,1,200,732,1,201,732,1]],
      [253, 255, 254, [200,1014,1,201,1014,3,202,1014,3,203,1015,2]],
      [255, 255, 253, [201,731,1]],
      [255, 255, 255, [201,299,1,202,299,1,203,299,1]],
      [255, 255, 253, [202,730,1]],
      [252, 251, 250, [204,1016,3,205,1013,6,206,1013,5,207,1013,1,207,1016,1]],
      [253, 255, 252, [206,147,2,207,147,1]],
      [255, 255, 255, [209,128,2,210,128,2,211,128,2,212,128,2,213,128,2,214,128,2,215,128,1,216,128,1,217,128,1]],
      [255, 255, 255, [209,1013,1]],
      [255, 255, 255, [210,731,3,211,732,3,212,734,1]],
      [254, 255, 255, [213,735,1,214,735,1]],
      [249, 243, 238, [214,31,1]],
      [249, 243, 238, [214,30,1]],
      [254, 255, 254, [215,299,2,216,299,2,217,299,2,218,299,2,219,299,2,220,299,2,221,299,2,222,299,2,223,299,2,224,299,2,225,299,2,226,299,2,227,299,2,228,299,2,229,299,2,230,299,2,231,299,2,232,299,2,233,299,2,234,299,2,235,299,2,236,299,2]],
      [254, 254, 251, [216,289,6,217,292,4,218,294,2,219,293,3,220,293,2,221,293,2,222,293,2,223,293,2,224,293,3,225,294,2,226,294,2,227,294,2,228,294,3,229,295,3,230,296,2,231,297,1,232,297,2,233,297,2,234,297,2]],
      [254, 254, 252, [216,276,10,217,277,3]],
      [251, 255, 255, [216,286,1]],
      [254, 255, 255, [216,736,1,217,736,2,218,736,2,219,736,2,220,736,2,221,736,2,222,737,1,223,737,1,224,737,1,225,737,1,226,736,2,227,736,2,228,736,2,229,736,2,230,737,1,231,737,1,232,737,1,233,737,1]],
      [254, 253, 254, [217,1011,1]],
      [253, 255, 255, [217,1017,2]],
      [219, 218, 216, [217,59,2]],
      [255, 255, 255, [217,729,1]],
      [253, 255, 255, [217,649,1,218,649,1,219,649,1]],
      [231, 231, 232, [218,59,3,219,60,2,220,60,2,221,60,2]],
      [255, 255, 255, [218,729,1]],
      [253, 255, 254, [221,70,2,222,70,2,223,70,2,224,70,2,225,70,3,226,70,2,227,70,2]],
      [176, 173, 177, [222,61,2,223,61,1]],
      [253, 255, 255, [222,650,1,223,650,1]],
      [238, 236, 244, [223,23,1]],
      [254, 255, 255, [224,650,1,225,650,1]],
      [254, 255, 255, [227,650,1,228,650,1]],
      [242, 230, 223, [227,915,1]],
      [254, 255, 253, [231,1014,3,232,1014,3,233,1015,2]],
      [146, 144, 142, [233,966,2]],
      [234, 235, 236, [234,1012,2]],
      [161, 156, 154, [235,966,2]],
      [254, 254, 254, [235,1013,1]],
      [253, 255, 254, [235,1016,2,236,1016,3,237,1016,4]],
      [223, 222, 220, [236,1013,1]],
      [251, 255, 255, [239,934,1,240,933,2,241,932,2,242,932,2]],
      [254, 255, 254, [239,988,1,240,984,2,240,987,2,241,984,5,242,983,5,243,983,2,244,982,3,245,982,3,246,982,2,247,982,2,248,982,2,249,982,1]],
      [252, 255, 253, [240,1013,2,241,1013,2,242,1013,2,243,1013,2,244,1013,2,245,1013,2,246,1013,2,247,1013,2]],
      [185, 176, 176, [241,1010,3,242,1009,4]],
      [253, 255, 254, [244,988,2,245,988,2,246,988,2,247,989,2,248,984,7,249,983,8]],
      [253, 255, 253, [245,916,1]],
      [255, 255, 254, [247,536,4,248,534,7,249,534,3,249,539,2,250,540,1]],
      [253, 255, 255, [247,1009,1]],
      [252, 255, 254, [247,944,1,248,944,1,249,944,1]],
      [253, 255, 255, [248,430,1]],
      [253, 255, 255, [248,821,1,249,821,1]],
      [253, 255, 253, [248,1009,1]],
      [255, 255, 254, [249,429,1,250,429,1,251,429,1]],
      [255, 255, 253, [249,1009,1,250,1009,1]],
      [253, 255, 255, [251,821,1]],
      [253, 255, 255, [251,430,1,252,430,1]],
      [253, 255, 255, [252,821,1]],
      [254, 255, 253, [253,944,2,254,944,2,255,944,1,256,943,2,257,943,2,258,942,3,259,942,2,260,942,2,261,942,2]],
      [255, 255, 253, [253,1016,2,254,1016,2]],
      [253, 255, 255, [253,821,1]],
      [253, 255, 255, [254,821,1,255,821,1]],
      [255, 255, 254, [255,129,2,256,129,2,257,129,2,258,129,2,259,129,2]],
      [255, 255, 255, [256,474,1]],
      [253, 255, 255, [257,471,2]],
      [253, 255, 255, [257,1014,2,258,1014,2,259,1014,2,260,1014,2]],
      [253, 255, 255, [258,822,1]],
      [255, 255, 255, [260,526,1]],
      [255, 255, 255, [261,525,1]],
      [255, 255, 255, [262,525,1]],
      [251, 253, 252, [262,953,2,263,953,2,264,953,2]],
      [254, 252, 249, [266,517,2,267,515,5,268,515,6,269,519,2]],
      [255, 255, 255, [269,305,1]],
      [254, 255, 254, [269,1010,3,270,1010,1]],
      [255, 250, 243, [269,1013,1,270,1013,1,270,1015,2,271,1014,4,272,1016,1]],
      [251, 252, 252, [270,1017,3,271,1018,2]],
      [255, 255, 253, [270,305,1]],
      [255, 255, 254, [272,632,4,273,633,4,274,634,3,275,636,2]],
      [255, 255, 255, [273,848,1]],
      [253, 255, 254, [273,24,2,274,24,1]],
      [254, 253, 247, [274,1014,3,275,1015,2,276,1014,3]],
      [255, 255, 255, [274,1009,1]],
      [253, 255, 250, [275,15,2,276,15,2,277,15,1]],
      [255, 255, 252, [276,1009,2,277,1009,2]],
      [253, 255, 255, [279,56,1]],
      [254, 254, 252, [280,1017,1]],
      [255, 255, 255, [281,1017,1]],
      [252, 253, 250, [281,1018,1]],
      [254, 255, 255, [281,56,1,282,56,1]],
      [253, 255, 253, [282,1014,1,283,1014,1]],
      [255, 255, 253, [282,1015,2,283,1015,2,284,1015,2]],
      [252, 255, 253, [286,1010,1]],
      [255, 255, 255, [287,1010,1]],
      [254, 255, 255, [291,1010,1,292,1011,1]],
      [253, 255, 255, [294,432,1,295,432,1]],
      [253, 255, 255, [296,432,1]],
      [255, 254, 249, [296,1015,4,297,1016,3]],
      [253, 255, 255, [298,1014,1]],
      [254, 255, 252, [298,1015,5,299,1014,6,300,1014,2]],
      [254, 255, 252, [300,429,2,301,429,2,302,429,2,303,429,2,304,429,2,305,429,2,306,429,4,307,429,4]],
      [255, 255, 255, [300,848,1]],
      [255, 255, 255, [301,849,1,302,849,1,303,849,1]],
      [255, 243, 232, [304,331,1]],
      [255, 255, 255, [304,849,1,305,849,1,306,849,1,307,849,1]],
      [253, 255, 255, [305,822,1,306,822,2,307,822,2,308,822,1]],
      [252, 255, 252, [306,1014,1,307,1014,1]],
      [237, 237, 237, [307,1015,2]],
      [254, 255, 253, [308,1011,2,309,1011,1]],
      [255, 254, 249, [310,1011,1,311,1011,2,312,1011,4,313,1011,3,314,1011,2]],
      [255, 255, 253, [311,1018,2,312,1016,3,313,1016,3,314,1017,2]],
      [255, 255, 255, [313,849,1]],
      [254, 254, 252, [314,319,1,315,319,1]],
      [252, 255, 255, [315,56,1]],
      [253, 255, 255, [316,56,1]],
      [253, 255, 253, [317,304,1]],
      [253, 255, 255, [317,56,1]],
      [253, 255, 255, [318,57,1]],
      [253, 255, 255, [319,57,1]],
      [251, 255, 251, [320,316,2]],
      [252, 255, 252, [321,315,1]],
      [253, 254, 254, [321,314,1]],
      [253, 255, 255, [322,58,1]],
      [254, 253, 250, [327,1014,6,328,1014,6]],
      [253, 255, 255, [329,1014,1]],
      [253, 255, 254, [332,822,1,333,822,2,334,823,1]],
      [253, 255, 255, [333,1017,1]],
      [253, 255, 255, [334,1018,1]],
      [254, 255, 255, [334,1010,1,335,1009,2]],
      [254, 255, 254, [335,969,2,336,967,4,337,965,5,338,964,4]],
      [253, 255, 255, [336,823,1,337,823,1,338,823,1,339,823,1,340,823,1,341,823,1]],
      [255, 255, 255, [336,849,1,337,849,1]],
      [255, 255, 248, [336,1015,2,337,1015,3,338,1015,2]],
      [252, 255, 255, [337,55,1]],
      [255, 255, 255, [337,973,1,338,972,2,339,972,2,340,972,2,341,972,2,342,972,2]],
      [253, 255, 253, [338,54,2]],
      [248, 248, 248, [338,1017,1,339,1016,4]],
      [253, 255, 255, [342,823,1]],
      [254, 254, 252, [342,1010,1,343,1009,2,344,1009,3,345,1009,3,346,1009,2,347,1009,2,348,1009,2]],
      [254, 255, 254, [343,1006,1,344,1006,1,345,1006,1,346,1006,2,347,1006,2,348,1006,2,349,1006,2,350,1006,2,351,1006,2,352,1006,2,353,1006,2,354,1006,2,355,1006,2,356,1006,2,357,1006,2,358,1006,2,359,1006,2,360,1006,2,361,1006,2,362,1005,3,363,1005,3,364,1005,3,365,1006,2,366,1006,2,367,1006,3,367,1013,2,368,1006,9,369,1008,7,370,1008,2]],
      [255, 255, 255, [347,848,1]],
      [254, 255, 255, [347,972,2,348,971,3,349,970,3,350,970,2]],
      [253, 255, 255, [348,823,1,349,823,2]],
      [254, 255, 253, [350,848,1,351,847,2,352,847,1,353,847,1]],
      [253, 255, 255, [350,824,1]],
      [253, 255, 255, [351,824,1]],
      [253, 255, 255, [352,1019,1]],
      [255, 254, 255, [353,1016,2,354,1016,3,355,1017,1]],
      [255, 255, 253, [354,1014,1,355,1013,2,356,1013,2]],
      [255, 254, 251, [360,1016,1,361,1015,2,362,1015,2]],
      [253, 253, 254, [366,1015,1]],
      [252, 251, 252, [366,1017,2,367,1017,3,368,1017,3]],
      [254, 255, 253, [370,1015,2,371,1015,1]],
      [254, 255, 254, [374,1016,2,375,1016,3]],
      [254, 254, 252, [378,1010,4,379,1010,5,380,1010,2,381,1010,2,382,1010,2,383,1010,2,384,1011,4,385,1011,4,386,1013,2]],
      [255, 255, 254, [381,1015,2,382,1015,2,383,1015,2]],
      [246, 242, 243, [391,1014,2,392,1014,2,393,1014,1]],
      [251, 255, 252, [391,1016,1,392,1016,1]],
      [252, 255, 254, [393,1016,1]],
      [252, 255, 253, [400,515,1]],
      [254, 254, 253, [400,1018,1,401,1017,3]],
      [255, 252, 251, [405,1016,3,406,1015,5,407,1017,1]],
      [254, 255, 255, [405,516,1,406,516,1,407,516,1,408,516,1,409,516,1,410,516,1,411,516,1,412,516,1,413,516,1,414,516,1]],
      [253, 252, 250, [406,1012,1,407,1012,1,408,1011,2,409,1010,3,410,1010,3,411,1010,3,412,1010,3,413,1010,3,414,1011,4,415,1011,4,416,1012,3]],
      [249, 247, 245, [408,1015,4,409,1013,4,410,1013,3,411,1013,2,412,1013,2]],
      [241, 240, 240, [413,1014,3,414,1015,2]],
      [255, 250, 242, [421,560,2,422,560,1]],
      [253, 255, 255, [422,1019,1]],
      [251, 254, 252, [423,1016,3,424,1016,2]],
      [255, 255, 255, [426,1012,1]],
      [253, 254, 254, [426,1013,2,427,1013,2,428,1013,2,429,1013,2,430,1013,2,431,1013,2,432,1013,2,433,1013,2,434,1013,2,435,1013,2,436,1013,2,437,1013,2,438,1013,2,439,1013,2,440,1010,5,441,1012,5,442,1014,3]],
      [235, 241, 244, [427,1011,1,428,1010,2,429,1010,2]],
      [247, 245, 244, [427,20,1]],
      [242, 244, 245, [432,1010,2]],
      [255, 255, 249, [433,22,1]],
      [254, 254, 251, [436,868,1,437,867,2,438,867,2,439,867,3,440,867,3,441,867,3,442,868,2,443,868,2,444,869,1,445,869,1,446,869,1,447,869,1]],
      [253, 255, 253, [437,875,1]],
      [252, 255, 254, [437,883,2,438,883,2,439,884,2,440,885,1]],
      [253, 254, 253, [437,1016,4,438,1016,3,439,1016,2]],
      [253, 255, 255, [437,879,1,438,876,4,439,877,2]],
      [255, 255, 253, [437,946,2,438,942,7,439,942,5]],
      [253, 253, 252, [438,949,7,439,949,7]],
      [253, 255, 255, [439,960,1]],
      [255, 253, 246, [439,302,3,440,302,4,441,303,3]],
      [254, 255, 252, [441,885,2,442,884,3,443,884,2,444,884,2,445,884,2,446,885,1,447,885,1]],
      [255, 255, 255, [441,27,1]],
      [255, 255, 247, [443,1017,2,444,1016,3]],
      [253, 255, 255, [444,29,1,445,29,1,446,29,1]],
      [253, 255, 255, [445,942,1]],
      [253, 255, 255, [445,941,1]],
      [255, 255, 253, [446,1004,1]],
      [255, 255, 255, [446,958,2]],
      [253, 255, 254, [446,1014,2,447,1014,2,448,1014,2,449,1014,2]],
      [255, 255, 255, [448,869,1]],
      [255, 255, 255, [449,1004,1]],
      [254, 254, 251, [451,1014,3,452,1014,3,453,1014,3]],
      [254, 255, 252, [451,303,3,452,302,4,453,302,1]],
      [253, 255, 251, [454,1016,2,455,1016,3,456,1016,4]],
      [255, 255, 255, [454,867,1,455,867,1,456,866,2,457,866,1,458,866,1]],
      [255, 255, 255, [454,1004,1,455,1004,1]],
      [253, 255, 255, [457,903,5]],
      [254, 255, 254, [457,902,1,458,902,2,459,902,2,460,902,2,461,901,3,462,901,2,463,901,2,464,901,1]],
      [253, 255, 255, [458,886,2,459,885,2,460,884,3,461,884,2,462,870,5,462,879,8,463,870,17,464,875,4,464,883,4]],
      [254, 255, 251, [458,906,3,459,905,3,460,905,3,461,905,2,462,905,3,463,906,2,464,906,2,465,906,1]],
      [255, 254, 255, [458,1014,2,459,1014,3,460,1014,3,461,1014,3,462,1014,4,463,1016,2,464,1016,2]],
      [242, 239, 238, [461,1004,1,462,1004,1,463,1004,1,464,1004,1]],
      [255, 254, 255, [461,1019,1,462,1018,2]],
      [255, 255, 255, [465,1004,1]],
      [255, 255, 253, [466,1016,2,467,1017,1]],
      [254, 252, 252, [467,1018,1,468,1017,1]],
      [255, 255, 250, [478,996,1]],
      [253, 255, 255, [479,991,1]],
      [255, 254, 254, [479,1004,1]],
      [255, 254, 255, [480,1004,1]],
      [255, 255, 247, [480,1015,2,481,1015,2,482,1015,2,483,1015,2]],
      [250, 250, 243, [485,1015,2,486,1015,2,487,1015,2,488,1016,1]],
      [253, 255, 255, [488,991,2,489,991,2]],
      [253, 255, 255, [488,1004,1]],
      [253, 255, 255, [490,1004,1]],
      [254, 253, 251, [490,996,1,491,996,2,492,995,3,493,995,3,494,996,1,495,996,2,496,996,2,497,996,2,498,997,1]],
      [253, 255, 255, [494,1004,1]],
      [255, 255, 253, [495,1017,3,496,1017,3]],
      [254, 255, 254, [496,1014,2,497,1014,2,498,1014,3,499,1015,2]],
      [200, 197, 198, [503,1009,1,504,1009,1]],
      [250, 231, 221, [504,151,1]],
      [254, 254, 254, [504,1016,3,505,1016,3]],
      [254, 255, 254, [505,1013,2,506,1013,2,507,1012,3,508,1011,4,509,1012,3,510,1013,1]],
      [251, 251, 249, [506,1018,1,507,1017,2]],
      [255, 255, 255, [509,986,1,510,986,1,511,986,1,512,986,1,513,986,2,514,986,2,515,986,1,516,985,2,517,984,2,518,984,2]],
      [251, 242, 233, [510,145,2,511,145,2]],
      [248, 231, 225, [520,918,1]],
      [254, 255, 252, [521,918,1,522,918,1,523,918,1,524,918,2,525,919,1]],
      [254, 255, 254, [521,1013,2,522,1013,2,523,1013,2,524,1013,2,525,1013,2,526,1012,3,527,1011,4]],
      [214, 211, 217, [522,1011,2,523,1010,3,524,1011,2]],
      [253, 255, 255, [524,997,1,525,997,1,526,997,1,527,997,1,528,996,2,529,996,1]],
      [254, 253, 254, [524,1017,2,525,1017,2,526,1017,2]],
      [252, 255, 254, [525,1006,1]],
      [232, 221, 215, [527,1006,1,528,1006,1]],
      [254, 254, 253, [530,996,1,531,995,2,532,995,2,533,995,2,534,995,2,535,995,2,536,995,2,537,995,2,538,993,4,539,992,5,540,992,2,541,992,2]],
      [254, 254, 254, [534,1016,3,535,1016,4,536,1016,3]],
      [247, 250, 248, [539,1006,3,540,1006,3]],
      [250, 253, 250, [541,1011,1,542,1011,1]],
      [255, 254, 255, [541,996,1,542,996,1]],
      [252, 255, 253, [541,998,1]],
      [253, 255, 255, [543,1016,3,544,1016,4,545,1018,2]],
      [249, 249, 249, [548,1015,2,549,1016,1]],
      [253, 255, 255, [548,532,1]],
      [253, 255, 255, [550,1004,1]],
      [255, 255, 255, [551,1004,1]],
      [255, 255, 255, [551,1005,1]],
      [218, 216, 217, [552,569,1]],
      [255, 255, 255, [553,1005,1]],
      [218, 218, 218, [553,569,1]],
      [196, 198, 200, [554,570,1]],
      [253, 255, 255, [554,1017,1]],
      [255, 255, 249, [557,1015,2,558,1015,2,559,1015,2]],
      [255, 255, 250, [560,1015,2,561,1014,3]],
      [254, 253, 255, [561,931,2]],
      [255, 254, 247, [561,1017,3,562,1018,2]],
      [253, 254, 254, [561,887,3,562,886,7,563,885,4]],
      [253, 254, 253, [562,901,8,563,901,8,564,902,1]],
      [253, 255, 255, [563,936,1]],
      [248, 246, 245, [563,576,1]],
      [255, 254, 252, [564,927,1]],
      [252, 254, 253, [564,1017,3,565,1017,3]],
      [252, 251, 252, [565,927,1,566,927,1]],
      [253, 255, 255, [566,936,1,567,936,1]],
      [254, 255, 252, [567,902,1,568,901,2,569,901,2,570,901,2,571,901,2,572,901,2,573,901,2,574,901,2,575,900,3,576,900,1]],
      [254, 250, 233, [567,922,1]],
      [255, 255, 255, [568,997,1]],
      [254, 254, 252, [568,1017,1,569,1016,3,570,1016,2,571,1016,2,572,1017,1]],
      [253, 255, 255, [571,936,1,572,936,2,573,937,1,574,937,1,575,936,2,576,936,1]],
      [255, 255, 255, [572,997,1,573,997,1]],
      [255, 255, 253, [572,560,1]],
      [255, 255, 254, [574,1013,2,575,1013,2,576,1013,3,577,1014,5,578,1014,4]],
      [249, 255, 254, [575,928,1]],
      [253, 255, 255, [577,1011,1]],
      [253, 255, 254, [577,1010,1,578,1010,1,579,1009,2,580,1009,1]],
      [253, 255, 253, [578,560,1]],
      [254, 255, 253, [579,1017,2]],
      [255, 255, 253, [580,1018,1]],
      [248, 251, 251, [580,1014,2,581,1009,7,582,1009,6]],
      [252, 255, 252, [581,915,1,582,915,2,583,915,2]],
      [239, 238, 234, [583,1014,6,584,1014,6,585,1014,3,586,1016,1]],
      [255, 255, 249, [584,915,2]],
      [252, 255, 255, [585,560,1,586,560,1]],
      [253, 255, 254, [585,915,2,586,915,2,587,915,2,588,915,2,589,915,2,590,915,2,591,915,2,592,914,2,593,914,2,594,914,2,595,915,1,596,915,1]],
      [251, 254, 250, [587,1017,2,588,1017,2,589,1017,1]],
      [255, 253, 252, [592,1016,3]],
      [253, 255, 255, [592,996,1,593,996,1]],
      [253, 253, 251, [593,585,1]],
      [255, 253, 249, [593,1014,3,594,1014,3,595,1014,3]],
      [253, 255, 255, [593,564,1]],
      [253, 255, 255, [594,564,1,595,564,1,596,564,1,597,564,1,598,564,1,599,564,1]],
      [253, 255, 255, [597,915,1,598,915,2,599,915,2,600,915,2,601,915,2,602,915,2]],
      [253, 255, 253, [599,889,2,600,889,1]],
      [255, 255, 254, [601,1014,1]],
      [254, 255, 255, [602,893,1,603,893,1,604,892,2,605,892,2,606,891,2,607,891,2,608,891,2]],
      [254, 254, 253, [604,1009,4,605,1009,5,606,1009,1,606,1011,4,607,1009,1,607,1013,2,608,1009,1,608,1013,2,609,1013,2,610,1013,2,611,1013,2,612,1013,2,613,1014,1]],
      [253, 255, 255, [606,502,1]],
      [252, 252, 249, [607,276,1]],
      [251, 253, 255, [608,588,1]],
      [255, 255, 255, [608,883,2]],
      [255, 249, 249, [609,590,1]],
      [254, 255, 255, [609,1009,1,610,1009,1,611,1009,2,612,1010,1]],
      [254, 255, 254, [612,891,1,613,891,1,614,890,2,615,890,3,616,891,2,617,891,2,618,892,1,619,892,1,620,892,1,621,892,1]],
      [254, 255, 255, [612,1016,2,613,1016,4,614,1016,4]],
      [255, 254, 232, [613,733,1,614,733,2,615,734,1]],
      [255, 249, 236, [613,736,1,614,736,1]],
      [255, 249, 236, [614,737,1]],
      [254, 255, 254, [615,1010,1,616,1010,1,617,1010,1,618,1010,1,619,1010,2,620,1010,4,621,1010,4]],
      [254, 253, 248, [615,1015,2,616,1015,3,617,1015,3]],
      [253, 253, 252, [618,1017,2]],
      [253, 255, 255, [619,580,1]],
      [253, 255, 255, [620,1017,2]],
      [253, 255, 255, [620,1015,2]],
      [255, 255, 255, [623,893,1]],
      [252, 254, 251, [624,1014,1,625,1014,3,626,1014,4,627,1014,3,628,1014,2]],
      [255, 250, 245, [625,584,1]],
      [253, 255, 254, [628,1016,3,629,1016,3]],
      [250, 252, 255, [630,258,1,631,258,1]],
      [255, 253, 235, [630,902,2,631,902,2,632,902,1]],
      [254, 254, 252, [630,1015,2,631,1014,3,632,1014,3,633,1014,3]],
      [230, 224, 217, [633,213,1,634,213,2]],
      [253, 255, 253, [633,589,1]],
      [179, 173, 159, [633,212,1,634,212,1,635,212,1]],
      [253, 251, 247, [634,216,1]],
      [253, 255, 255, [635,1005,1]],
      [255, 255, 255, [636,1005,1]],
      [255, 255, 246, [636,199,1]],
      [252, 255, 250, [637,908,1]],
      [252, 254, 249, [638,908,2,639,908,2,640,907,3,641,906,2]],
      [253, 255, 255, [641,801,1]],
      [251, 254, 254, [641,771,1,642,771,1]],
      [254, 255, 253, [642,844,1,643,844,2,643,848,3,644,844,7,645,845,4]],
      [255, 254, 255, [642,1017,2,643,1017,2]],
      [254, 254, 249, [643,839,1,644,839,2,645,839,3,646,839,3,647,839,3,648,839,2,649,839,2,650,839,2,651,839,3,652,840,2,653,841,1]],
      [255, 255, 255, [645,808,1]],
      [250, 250, 250, [645,1014,4,646,1014,4,647,1015,3,648,1017,2]],
      [255, 255, 255, [648,798,2]],
      [253, 254, 251, [650,1016,3,651,1016,4,652,1018,2]],
      [253, 254, 254, [650,796,1,651,796,2,652,796,2,653,795,3,654,796,1,655,796,1,656,796,2,657,796,2,658,796,2]],
      [253, 255, 255, [652,788,1]],
      [253, 255, 255, [653,788,1]],
      [253, 255, 255, [654,788,2,655,788,2,656,788,1,657,788,1]],
      [254, 253, 252, [656,1017,2,657,1017,2]],
      [253, 255, 255, [658,788,2,659,789,1]],
      [253, 253, 249, [664,1015,2,665,1015,4,666,1016,2]],
      [255, 242, 230, [666,756,1]],
      [252, 252, 249, [666,1011,1]],
      [254, 253, 254, [668,1017,2,669,1016,4,670,1016,4]],
      [255, 255, 255, [671,753,1]],
      [254, 255, 253, [672,1016,4,673,1016,4,674,1018,1]],
      [254, 254, 253, [677,870,2,678,871,1,679,871,2,680,871,2,681,871,2]],
      [255, 254, 252, [684,1018,3,685,1018,3]],
      [244, 246, 244, [688,1015,2,689,1015,2,690,1015,2]],
      [253, 255, 255, [689,1018,1,689,1020,1,690,1018,3]],
      [253, 255, 255, [694,956,1]],
      [253, 255, 255, [694,955,1]],
      [255, 250, 239, [694,961,2,695,961,3,696,963,1]],
      [196, 195, 200, [694,1014,2,695,1014,2,696,1012,3,697,1012,1]],
      [255, 252, 245, [695,1018,3,696,1018,3]],
      [255, 255, 255, [696,936,1]],
      [253, 255, 255, [696,949,1]],
      [253, 255, 255, [696,939,2,697,940,2]],
      [249, 255, 255, [696,992,1,697,992,1]],
      [252, 255, 252, [697,1010,1]],
      [255, 255, 255, [697,767,1]],
      [253, 255, 255, [697,942,1]],
      [253, 255, 253, [697,1014,1,698,1013,2,699,1013,2,700,1013,2,701,1013,2,702,1013,2,703,1013,2]],
      [253, 255, 253, [698,1016,2]],
      [250, 249, 232, [698,963,1,699,963,1,700,963,2]],
      [255, 251, 248, [700,759,2,701,759,2,702,759,1]],
      [255, 255, 252, [700,1018,1,701,1016,3,702,1017,2,703,1017,2,704,1017,2]],
      [255, 250, 227, [701,951,1]],
      [255, 253, 252, [702,916,1]],
      [255, 250, 227, [702,952,1]],
      [252, 255, 252, [702,981,1]],
      [241, 240, 243, [702,1010,2,703,1010,2,704,1010,3,705,1011,2,706,1011,3,707,1011,4,708,1013,1]],
      [255, 255, 253, [703,916,1]],
      [255, 255, 253, [703,939,1]],
      [255, 255, 253, [703,915,1]],
      [218, 211, 202, [703,925,1,704,925,1]],
      [255, 252, 235, [703,963,1,704,963,1]],
      [253, 255, 253, [704,966,2]],
      [255, 255, 237, [704,961,2,705,961,1]],
      [255, 255, 255, [704,965,1,705,965,1]],
      [254, 255, 254, [705,696,1,706,688,2,706,693,6,707,686,11,708,685,2,708,690,2]],
      [249, 251, 249, [706,1018,3,707,1018,3]],
      [253, 253, 249, [707,992,3,708,992,3]],
      [255, 255, 253, [707,991,1]],
      [255, 255, 253, [708,989,2]],
      [192, 178, 177, [708,995,2,709,995,2]],
      [255, 255, 255, [709,989,1]],
      [255, 255, 255, [709,987,1]],
      [236, 239, 245, [710,1005,1,711,1006,1]],
      [254, 255, 254, [710,1014,2,711,1014,3,712,1014,3,713,1014,3]],
      [255, 255, 255, [711,985,1]],
      [255, 255, 255, [712,985,1]],
      [254, 253, 255, [712,1018,3]],
      [251, 255, 254, [713,977,1]],
      [251, 255, 254, [713,978,1]],
      [255, 255, 255, [713,985,1,714,985,1]],
      [255, 255, 255, [715,985,1]],
      [255, 254, 252, [715,1016,3,716,1016,3,717,1016,3]],
      [214, 213, 218, [719,1005,1]],
      [253, 253, 252, [719,1016,3,720,1016,3,721,1017,2,722,1017,1]],
      [255, 255, 253, [720,1009,1]],
      [252, 255, 250, [723,958,1]],
      [204, 196, 201, [723,1006,1]],
      [219, 214, 219, [725,1005,2,726,1005,2]],
      [254, 253, 248, [725,1016,3,726,1016,3,727,1016,3,728,1017,2]],
      [246, 252, 255, [727,1005,1,728,1005,1]],
      [252, 254, 250, [731,1015,2,732,1015,2,733,1015,2]],
      [209, 208, 201, [731,759,1]],
      [239, 239, 237, [734,757,1]],
      [254, 252, 253, [734,1018,1]],
      [197, 190, 188, [734,1007,1,735,1007,1]],
      [152, 139, 134, [734,1017,1]],
      [254, 255, 252, [736,1013,1,737,1013,4,738,1014,3,739,1015,2,740,1015,2,741,1014,3,742,1013,4]],
      [253, 252, 253, [736,1017,2]],
      [253, 254, 245, [736,954,2,737,954,2]],
      [255, 252, 234, [740,963,2]],
      [253, 255, 253, [743,1013,1]],
      [254, 250, 231, [745,965,1]],
      [251, 254, 252, [747,978,2,748,978,2,749,977,3,750,977,3,751,978,2]],
      [255, 254, 255, [748,1021,1]],
      [254, 255, 253, [749,1018,3,750,1018,3,751,1018,3,752,1020,1]],
      [255, 255, 255, [751,1013,1,752,1013,1,753,1013,1]],
      [255, 255, 255, [754,1013,1,755,1013,1]],
      [252, 253, 247, [753,1017,2,754,1016,3,755,1016,3,756,1016,3,757,1016,2]],
      [255, 254, 255, [756,1013,1]],
      [255, 255, 253, [757,1013,1]],
      [255, 255, 255, [758,1013,1,759,1013,1,760,1013,1,761,1013,1]],
      [250, 244, 223, [758,973,1,759,974,1]],
      [253, 254, 252, [759,1017,2,760,1016,3,761,1016,3,762,1016,3]],
      [255, 255, 255, [765,1016,1]],
      [254, 254, 254, [770,970,1]],
      [254, 254, 253, [773,1016,2,774,1016,3,775,1016,3]],
      [255, 255, 251, [776,1014,3,777,1013,4,778,1015,2]],
      [254, 254, 253, [779,1016,2,780,1016,3,781,1017,2]],
      [250, 253, 251, [779,1009,4,780,1008,6,781,1012,2,782,1011,3,783,1011,2,784,1011,2,785,1011,1,786,1011,2,787,1011,2]],
      [253, 255, 253, [782,1016,1,783,1016,2,784,1015,2]],
      [255, 255, 252, [783,1018,2,784,1018,3]],
      [255, 255, 255, [786,1015,1]],
      [255, 255, 254, [789,1016,1]],
      [252, 255, 254, [790,1018,1,791,1018,1]],
      [244, 243, 243, [792,968,2,793,968,2]],
      [255, 255, 255, [792,1017,2]],
      [254, 254, 254, [792,1007,1]],
      [255, 255, 255, [792,1019,1,793,1018,2,794,1018,2]],
      [254, 254, 254, [793,1008,1]],
      [255, 255, 255, [793,1007,1]],
      [201, 197, 193, [795,1012,1]],
      [253, 255, 255, [795,1013,1]],
      [255, 255, 255, [797,1019,2,798,1018,3,799,1018,2]],
      [251, 248, 251, [798,1016,2]],
      [233, 221, 213, [804,965,1]],
      [251, 255, 255, [804,1012,1]],
      [253, 255, 253, [805,1020,1,806,1018,3,807,1018,2]],
      [255, 255, 254, [808,1016,2,809,1016,3,810,1017,2]],
      [222, 224, 228, [811,962,3]],
      [253, 254, 252, [813,1016,2,814,1016,2,815,1016,2,816,1016,2,817,1016,1,818,1016,1,819,1016,1]],
      [236, 232, 239, [819,1010,1,820,1009,3,821,1009,3]],
      [254, 255, 255, [820,1007,1,821,1007,2,822,1007,2,823,1007,2,824,1008,2,825,1008,2,826,1008,2,827,1008,1,828,1008,1,829,1008,1,830,1007,2,831,1007,2,832,1007,2,833,1007,2,834,1007,2,835,1007,2,836,1007,2,837,1006,3,838,1006,3,839,1007,2,840,1007,2,841,1007,2,842,1007,1]],
      [254, 255, 254, [821,1013,1,822,1013,1]],
      [251, 252, 252, [823,1017,2,824,1017,2]],
      [254, 255, 255, [824,1013,1,825,1013,1,826,1013,1,827,1013,1]],
      [172, 168, 167, [826,962,1]],
      [253, 255, 255, [829,1013,1,830,1013,1,831,1013,1]],
      [149, 145, 142, [832,961,1]],
      [255, 252, 246, [832,1016,3,833,1016,3,834,1017,2]],
      [255, 254, 247, [841,1018,1,842,1016,3,843,1015,3,844,1015,2,845,1015,2,846,1015,2]],
      [252, 255, 255, [845,783,1,846,782,2,847,782,2,848,782,2,849,782,3,850,782,2,851,782,2,852,782,2,853,782,2]],
      [255, 255, 255, [846,1009,2]],
      [255, 255, 255, [846,876,2,847,873,4,848,874,2]],
      [254, 255, 253, [846,880,1,847,880,5,848,881,4]],
      [254, 254, 252, [847,1011,3,848,1011,4,849,1011,4,850,1011,4,851,1011,4,852,1011,4,853,1011,4,854,1011,4,855,1011,6,856,1010,7,857,1011,7,858,1014,5,859,1016,2]],
      [253, 255, 255, [847,866,1]],
      [253, 255, 255, [847,867,1]],
      [243, 239, 234, [848,955,1]],
      [253, 255, 255, [848,904,1]],
      [253, 255, 255, [848,1018,2]],
      [253, 255, 255, [848,905,1]],
      [255, 254, 250, [851,740,4,852,737,7,853,736,4,853,742,1]],
      [255, 250, 246, [851,765,2,852,764,4,853,764,5]],
      [246, 251, 248, [853,1018,3,854,1018,2]],
      [254, 255, 255, [854,778,3,855,780,1]],
      [255, 255, 255, [854,865,1]],
      [253, 255, 255, [857,870,1]],
      [255, 255, 255, [858,953,1]],
      [171, 164, 157, [859,958,2,860,958,2]],
      [255, 255, 255, [860,952,1]],
      [254, 254, 249, [861,1016,3,862,1016,4,863,1018,3]],
      [247, 247, 247, [865,953,1]],
      [255, 254, 249, [867,1017,1,868,1016,3,869,1016,3]],
      [253, 254, 250, [875,1016,2,876,1016,1]],
      [255, 252, 239, [876,1018,4,877,1018,3,878,1019,1]],
      [252, 252, 251, [879,1018,2,880,1018,3,881,1018,2]],
      [255, 255, 255, [880,918,1]],
      [255, 255, 255, [882,918,1]],
      [255, 255, 255, [883,918,1,884,918,1]],
      [255, 252, 248, [885,1018,3,886,1018,3]],
      [255, 255, 255, [888,919,1]],
      [255, 253, 248, [890,1018,3,891,1018,3]],
      [255, 255, 255, [890,919,1,891,919,1,892,919,1]],
      [253, 253, 251, [892,1017,2,893,1016,3,894,1016,2,895,1016,2]],
      [253, 255, 255, [894,920,1]],
      [254, 254, 254, [895,1018,1]],
      [253, 255, 255, [895,969,1]],
      [253, 255, 255, [896,969,1]],
      [253, 255, 255, [897,969,1]],
      [252, 255, 253, [897,1014,3,898,1014,3,899,1014,3,900,1014,3]],
      [253, 255, 255, [898,970,1]],
      [255, 255, 255, [899,970,1]],
      [255, 251, 249, [900,1018,3,901,1018,3,902,1018,3]],
      [254, 255, 254, [904,968,2,905,967,3,906,967,2,907,966,3,908,966,3,909,966,2,910,966,2,911,966,2,912,966,2,913,966,1,913,969,2,914,965,5,915,965,4]],
      [226, 226, 224, [905,408,1]],
      [253, 255, 251, [906,56,2]],
      [253, 254, 252, [906,1017,2,907,1017,2]],
      [255, 255, 251, [908,1010,2,909,1010,2,910,1010,1,911,1010,1]],
      [255, 255, 253, [909,1016,3,910,1016,3,911,1016,3]],
      [255, 255, 255, [913,1010,1]],
      [200, 202, 201, [913,410,2]],
      [255, 255, 253, [913,1018,1,914,1018,2,915,1017,3,916,1017,2]],
      [255, 255, 255, [914,1010,1,915,1010,1]],
      [252, 255, 255, [914,982,1]],
      [253, 255, 253, [917,1009,1]],
      [254, 254, 254, [918,1017,2,919,1017,2,920,1017,2]],
      [253, 255, 255, [919,1001,1]],
      [255, 255, 255, [920,919,1]],
      [253, 255, 253, [921,1019,1]],
      [253, 255, 253, [921,1020,1]],
      [253, 254, 254, [922,1001,1,923,1000,2,924,1000,2,925,1000,2,926,1000,2,927,999,3,928,999,2,929,999,1,930,999,2,931,999,2,932,999,1,933,998,2,934,999,1,935,999,2,936,998,2,937,999,2,938,999,3,939,999,3,940,999,2,941,999,1,942,999,1]],
      [249, 251, 250, [924,837,1]],
      [248, 246, 230, [924,833,3]],
      [252, 255, 254, [925,837,2]],
      [249, 254, 255, [926,839,1]],
      [254, 251, 247, [926,1016,3,927,1016,3]],
      [253, 255, 255, [927,1020,1]],
      [253, 255, 255, [927,1019,1]],
      [253, 255, 255, [927,1010,1]],
      [252, 255, 255, [928,1018,2,929,1018,3,930,1020,1]],
      [253, 255, 255, [928,1011,1,929,1011,1]],
      [254, 254, 252, [930,1013,1,931,1011,4,932,1011,4,933,1011,2,933,1014,1,934,1011,2,934,1014,1,935,1011,4,936,1011,4,937,1011,4,938,1011,4,939,1011,4,940,1011,6,940,1018,1,941,1012,2,941,1015,3,942,1012,7,943,1011,8,944,1011,4,945,1011,4,946,1012,1,946,1014,1]],
      [253, 255, 255, [931,907,2]],
      [255, 255, 255, [931,686,1]],
      [255, 250, 238, [934,187,1]],
      [255, 255, 251, [934,1018,3,935,1018,3,936,1019,1]],
      [255, 255, 252, [936,1017,2,937,1016,3,938,1016,3]],
      [248, 238, 228, [937,827,2]],
      [254, 252, 232, [942,827,1]],
      [255, 253, 235, [943,195,1]],
      [254, 253, 248, [944,1016,2,945,1016,2,946,1015,3,947,1015,3,948,1015,2,949,1015,2,950,1013,3]],
      [253, 255, 254, [947,1011,2,948,1011,1,949,1011,2,950,1011,2]],
      [254, 255, 253, [952,1015,2,953,1014,3,954,1014,3,955,1013,3,956,1012,3,957,1012,2]],
      [253, 255, 255, [958,864,1]],
      [253, 255, 255, [959,864,2]],
      [254, 254, 252, [959,1017,2,960,1017,2]],
      [253, 255, 255, [961,865,1]],
      [252, 255, 252, [961,1017,1,962,1017,2,963,1018,1]],
      [253, 254, 252, [962,1013,1,963,1011,4,964,1011,4,965,1011,4,966,1011,4,967,1011,4,968,1011,4,969,1011,4,970,1012,4,971,1014,2,972,1014,2,973,1014,1]],
      [253, 255, 255, [962,865,1]],
      [253, 255, 255, [963,1019,1,964,1019,2]],
      [253, 255, 255, [965,865,1]],
      [255, 255, 253, [967,866,1]],
      [255, 255, 250, [967,1018,1,968,1017,2,969,1017,2]],
      [253, 255, 255, [968,866,1]],
      [254, 255, 250, [971,1016,1,972,1016,1,973,1016,1]],
      [255, 255, 255, [971,1018,2,972,1018,3,973,1018,3]],
      [255, 255, 253, [974,866,1,975,866,1]],
      [255, 254, 251, [976,865,1,977,865,1]],
      [252, 255, 250, [978,1014,2,979,1014,3,980,1014,3,981,1014,2]],
      [253, 255, 255, [986,862,1]],
      [253, 255, 255, [986,863,1]],
      [255, 255, 253, [987,1019,1,988,1018,2]],
      [254, 253, 253, [989,1017,2,990,1016,3,991,1016,2,992,1016,3]],
      [236, 235, 233, [997,1014,3,998,1014,3,999,1014,3,1000,1014,3,1001,1014,3,1002,1013,4]],
      [252, 255, 251, [1001,1019,2,1002,1018,3,1003,1018,3]],
      [248, 250, 249, [1004,1017,1]],
      [255, 255, 254, [1005,1016,2,1006,1016,3,1007,1017,3,1008,1018,2]],
      [255, 255, 255, [1006,1009,1,1007,1009,1]],
      [253, 255, 255, [1008,1009,1]],
      [253, 255, 255, [1008,1010,1]],
      [169, 163, 158, [1009,352,1]],
      [255, 252, 248, [1011,1010,1]],
      [255, 255, 255, [1018,955,1]],
      [255, 255, 253, [1021,1014,1,1022,1013,2,1023,1013,2]]
    ] };
    /* ================================================================ HER FLAT'S THINGS (M5; the build sheet's 30 things)
       Every one a real model (a checked picture on white, Meshy at its highest and its own remesh, tools/prepmeshy.mjs:
       masters/v27.0/props/TABLE.txt), prepped in real metres with its origin on its base's middle and its front along +z,
       so a place here is a place and `ry` turns its front. A thing stands only once its file has landed (stand() leaves an
       empty group until then); its collision is a column from the floor, its FOOTPRINT the model's own extent as measured
       in its file (18 Nov: `w`, `d` below, before its turn), so the blockers stand before the model does (v24.0: they must
       be in the array before build() returns).
       The living room: her altar on the far wall facing the door; her chair before it, Grandmaster Pho's stool at her
       right and his bowl at its foot; the sofa under the corridor window looking into the room; the TV on the left wall;
       the coffee table, an armchair, a standing fan. Her room behind its folded partition: her bed with its rail, the
       commode. The dining room: the table with her hospital folder, the display cabinet. The kitchen: the fridge, the
       laundry out of the window. Outside: the gate, the shoe rack, a tulsi in its pot, the mango leaves over the door.
       A thing whose height a place depends on is placed by its measured size: a ceiling's fan and tube HANG from it (their
       origin is their lowest point, so each stands its own height under the ceiling), the dining table is drawn at a dining
       table's 0.75 m (its file's 0.571 is a squat generation: its height scaled, nothing else), and what lies on a table
       lies on that table's measured top. */
    const TOP = { coffee: 0.444, dintable: 0.75 };            // the coffee table's top (its file), the dining table's (drawn)
    /* HOW EACH THING TAKES THE LIGHT (18 Nov, photographed: the altar's shelves drew WHITE). A generator paints every
       model as a metal-roughness sheet whose roughness runs down to 0, and stand() lifts the reflections of anything
       with a metal sheet three-fold (bronzeLift: for brass and gold); a varnished shelf a little below the eye, seen at a
       grazing angle, then mirrors the room's light whole. So a thing that is not metal is drawn as what it is: its metal
       sheet dropped (a non-metal), its roughness one even finish (varnished timber 0.55, painted or plastic 0.5, cloth
       and paper 0.85), reflections at their plain strength (the house's way for a generated piece: chapter 3's hall,
       b_world2.js); the metal ones keep their sheets, the brass at the full lift, the painted steel at half.
       (Measured from the files' own sheets, 18 Nov: the brass lamp's and the bowls' metal 0.7 to 0.9; the wheelchair's,
       the tubes', the rack's and the gate's 0.16 to 0.46; every piece of furniture under 0.05.) */
    const MATTE = { wood: 0.55, paint: 0.5, cloth: 0.85 };
    const matte = (r) => (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) {
      mt.metalnessMap = null; mt.metalness = 0; mt.roughnessMap = null; mt.roughness = r; mt.envMapIntensity = 1; mt.needsUpdate = true; } });
    const LOOK = {
      /* (18 Nov, photographed: her shrine's shelves drew pale at the eye's grazing angle even matte at 0.55: its varnish
         is a softer one, its reflection halved) */
      w4prayershelf: { done: (m) => { matte(0.78)(m); m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) mt.envMapIntensity = 0.5; }); } }, w4frameport: { done: matte(MATTE.wood) }, w4sofa: { done: matte(MATTE.cloth) },
      w4armchair: { done: matte(MATTE.cloth) }, w4coffee: { done: matte(MATTE.wood) }, w4tvconsole: { done: matte(MATTE.wood) },
      w4cabinet: { done: matte(MATTE.wood) }, w4dintable: { done: matte(MATTE.wood) }, w4dinechair: { done: matte(MATTE.wood) },
      w4folder: { done: matte(MATTE.cloth) }, w4fridge: { done: matte(MATTE.paint) }, w4stool: { done: matte(MATTE.paint) },
      w4hugger: { done: matte(MATTE.paint) }, w4tulsi: { done: matte(MATTE.cloth) }, w4clock: { done: matte(MATTE.paint) },
      w4phonetable: { done: matte(MATTE.wood) }, w4bed: { done: matte(MATTE.cloth) }, w4commode: { done: matte(MATTE.paint) },
      w4garland: { done: matte(MATTE.cloth) }, w4thoranam: { done: matte(MATTE.cloth) }, w4poles: { done: matte(MATTE.cloth) },
      w4doorleaf: { done: matte(MATTE.wood) },
      w4wheelchair: { lift: 1.5 }, w4gate: { lift: 1.5 }, w4shoerack: { lift: 1.5 }, w4standfan: { lift: 1.5 },
      w4tubelight: { lift: 1.5 }, w4pilltray: { lift: 1.5 }
      /* (the brass: w4vilakku, w4bigbowl, w4waterbowl, w4altartray, at stand()'s own lift of 3) */
    };
    const DINE_SY = 0.75 / 0.571;                             // the dining table's height drawn: 0.75 m from its file's 0.571
    const PROPS = [
      // key            x       y      z      ry               foot [w, d] (the file's own extent)   (what)
      ['w4wheelchair', CHAIR.x, 0, CHAIR.z, CHAIR.ry,          [0.65, 1.00]],   // her chair, facing her altar
      ['w4stool',      STOOL.x, 0, STOOL.z, -0.4,             [0.40, 0.39]],   // Grandmaster Pho's, at her left (+x: she faces +z)
      ['w4bigbowl',    BOWL.x, 0, BOWL.z, 0,                  [0.33, 0.33]],   // his bowl on the floor (on his stool from the blessing: R53; nothing is filled from it since R141)
      // her altar: a wall-mounted cabinet (the research's "floating unit", [32]), its back on the wall, its base at 1.15
      ['w4prayershelf', ALTAR.x, 1.15, ROOMS.living.z1 - 0.226 - 0.004, Math.PI, null],
      /* (18 Nov, measured and photographed: the tray is a whole puja set on a plate, 0.25 m across and 0.15 high, its bell,
         its small lamp, its kalasam pot, its camphor holder and its incense: the tall kuthu vilakku stands beside it on the
         floor, not on it, where it was set sunk 11 cm into the pot) */
      ['w4altartray',  ALTAR.x - 0.30, 0, ALTAR.z - 0.36, Math.PI, null],      // her puja tray before the altar, on the floor
      ['w4vilakku',    VILAKKU.x, 0, VILAKKU.z, 0,             null],         // the kuthu vilakku at the shrine's right end (Mala kneels to light it)
      // Appa's photograph on the wall at the altar's right (its back on the wall), and its garland
      ['w4frameport',  0.62, 1.30, ROOMS.living.z1 - 0.011 - 0.004, Math.PI, null],
      /* (the garland is a V of jasmine and marigold 0.45 wide and 0.54 tall, its two ends at its top: hung at the frame's
         top corners, 1.71 up, before its glass, its tassel below the frame) */
      ['w4garland',    0.62, 1.71 - 0.542, ROOMS.living.z1 - 0.004 - 0.022 - 0.035 - 0.002, Math.PI, null],
      // the sofa under the corridor window, its back to the front wall; the coffee table before it; the armchair at the
      // room's right, facing the TV across it; a standing fan between them
      ['w4sofa',       1.72, 0, FL.face + 0.456 + 0.01, 0,     [1.90, 0.91]],
      ['w4coffee',     1.72, 0, 1.70, 0,                      [1.10, 0.77]],
      ['w4pilltray',   1.95, TOP.coffee, 1.70, 0.3,           null],           // her medicine tray on the coffee table
      ['w4armchair',   2.17, 0, 2.78, -Math.PI / 2,           [0.85, 1.26]],
      /* (R45, Chad, 18 Nov evening: "the indian man model when standing and speaking, clips into another object": Ravi
         stands at (2.62, 2.02) and the fan stood 0.49 m behind his left shoulder, its head at his own height, where his
         talk's hands and sway go; it stands 0.94 m from him now, still behind him by the window, clear of the right wall) */
      ['w4standfan',   2.45, 0, 1.10, -2.4,                   [0.57, 0.45]],
      // the TV on the left wall facing into the room, between the main door's open leaf and bedroom 3's door
      ['w4tvconsole',  ROOMS.living.x0 + 0.25 + 0.005, 0, 1.92, Math.PI / 2, [1.50, 0.50]],
      ['w4clock',      ROOMS.living.x0 + 0.02, 2.05, 1.92, Math.PI / 2, null],
      // the ceilings': a hugger fan over the living room and one in her room (turned in the frame), and the tubes
      ['w4hugger',     1.0, FL.ceil - 0.222 - 0.004, 2.40, 0, null],
      ['w4hugger',     4.7, FL.ceil - 0.222 - 0.004, 1.80, 0, null],
      ['w4tubelight',  0.2, FL.ceil - 0.109 - 0.003, 3.60, 0, null],           // the tube that dies in the blessing
      ['w4tubelight',  4.85, FL.ceil - 0.109 - 0.003, 6.65, Math.PI / 2, null], // the dining room's
      ['w4phonetable', 4.45, 0, ROOMS.passage.z0 + 0.12 + 0.20, 0, [0.50, 0.38]], // in the passage, against her room's back wall
      // her room
      ['w4bed',        5.95, 0, 1.75, -Math.PI / 2,           [1.00, 2.00]],
      ['w4commode',    4.95, 0, 0.75, 0.2,                    [0.55, 0.55]],
      // the dining room and the kitchen
      ['w4cabinet',    ROOMS.dining.x0 + 0.28 + 0.005, 0, 6.15, Math.PI / 2, [0.86, 0.56]],
      ['w4dintable',   4.85, 0, 6.65, Math.PI / 2,            [1.20, 0.85]],
      ['w4dinechair',  4.22, 0, 6.35, Math.PI / 2,            [0.48, 0.64]],
      ['w4dinechair',  4.22, 0, 6.95, Math.PI / 2,            [0.48, 0.64]],
      ['w4dinechair',  5.48, 0, 6.35, -Math.PI / 2,           [0.48, 0.64]],
      ['w4dinechair',  5.48, 0, 6.95, -Math.PI / 2,           [0.48, 0.64]],
      ['w4folder',     4.80, TOP.dintable + 0.001, 6.40, 0.25, null],          // her hospital letters, on the table
      ['w4fridge',     ROOMS.dining.x1 - 0.382 - 0.01, 0, 8.70, -Math.PI / 2, [0.76, 0.76]],
      ['w4poles',      5.55, 1.15, FL.z1 + 0.55, 0,           null],           // the laundry out of the kitchen window
      // outside her door: the gate on the facade's face, the mango leaves over the door, the shoe rack, the tulsi
      ['w4gate',       0, FL.corr, -0.051 - 0.006, 0,         null],
      /* (the thoranam's rope is 0.245 up its file, its leaves hanging from it: tied across the doorway's head, 2.09 up, at
         its outer edge inside the gate, the leaves over the top of the door) */
      ['w4thoranam',   0, 2.09 - 0.245, 0.05, 0,              null],
      ['w4shoerack',   -1.55, FL.corr, -0.193 - 0.012, Math.PI, null],
      ['w4tulsi',      1.35, FL.corr, -1.45, 0,               null]
    ];
    const things = {};
    /* (his teacher's large bowl's column, and the box blockers() makes of it: the bowl goes up onto the stool for the
       blessing, R53 in c_story.js, and its box on the floor goes with it) */
    let bigBowlSolid = null, bigBowlBox = null, bigBowlBox0 = null;
    for (const [key, x, y, z, ry, foot] of PROPS) {
      const g = stand(key, x, y, z, ry, LOOK[key] || {});
      if (key === 'w4dintable') g.scale.y = DINE_SY;
      (things[key] = things[key] || []).push(g);
      /* (the footprint as a column, turned with the thing: blockers() takes its box in the world, which holds it whole) */
      if (foot) { const sb = solidBox(foot[0], 1.2, foot[1], x, 0.6, z, ry); if (key === 'w4bigbowl') bigBowlSolid = sb; }
    }
    /* (R52) bedroom 3's bed, against its far wall: the flat's own bed model, its paint darkened as the room's is (its light
       is off; nothing is lit for it), seen only through the door's gap. (A colour multiplies in linear light: at 0.34 its white
       mattress read light grey through the gap on 21o, photographed; 0.12 sits it with the room's own floor and walls) */
    stand('w4bed', BED3_BED.x, 0, BED3_BED.z, -Math.PI / 2, { done: (m) => { matte(MATTE.cloth)(m);
      m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) { mt.color.multiplyScalar(0.12); mt.envMapIntensity = 0.15; } }); } });

    /* THE PICTURES IN THEIR FRAMES (masters/v27.0/SOURCES.md). The portrait frame's picture is a flat face 4.7 mm before its
       back with its opening's middle 0.20 m up, measured on the model (tools/probes/planez.mjs: its inner corners at z
       0.004 to 0.005); a picture is laid 1.2 mm before it, whole at its own aspect inside the opening's 0.295 m height.
       Lit as the room is (the lamp alone lights it in the dark), never unlit. Until a picture lands its plane is hidden:
       the frame shows its own blank mount */
    function picLoad(key) {
      if (!have(key)) { waiting.add(key); return Promise.resolve(null); }
      return loadImageTexture(key, 'image/jpeg').then(t => { if (!t || !alive) return null; madeTex.push(t);
        t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1, -1); t.offset.set(0, 1); t.needsUpdate = true; return t; }).catch(() => null);
    }
    /* (18 Nov, photographed: laid at 6.2 mm, the frame's own mount, which is not flat (its points 1.6 to 7.5 mm), stood
       over the top of the photograph in a pale band: laid at 8.5 mm, under the frame's lip at 9 to 10.6) */
    const PIC = { y: 0.20, z: 0.0085, h: 0.295 };
    const pics = {};
    function picIn(g, key, s = 1, P = PIC) {
      const m = M({ color: 0xffffff, roughness: 0.55, metalness: 0 });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); pl.visible = false; owned.push(pl.geometry);
      pl.position.set(0, P.y * s, P.z * s); if (P.rx) pl.rotation.x = P.rx; g.add(pl); pics[key] = pl;
      picLoad(key).then(t => { if (!t) return; const im = t.image, a = im && im.width ? im.width / im.height : 0.72;
        m.map = t; m.needsUpdate = true; pl.scale.set(P.h * s * a, P.h * s, 1); pl.visible = true; });
      return pl;
    }
    /* Appa's photograph in its frame on the wall */
    for (const g of things.w4frameport || []) picIn(g, 'w4t_appa');
    /* HER OLD PHOTOGRAPH (the plan's source 4: "a young woman in a yellow sari, eyes wide, a crowd round her, a temple's
       festival"): the small standing frame on the display cabinet's middle shelf, behind its glass, turned a little to
       the passage he comes in by; the picture laid in it (measured on the frame, tools/probes/planez.mjs: its card at z
       0.032 to 0.033, its opening 0.219 by 0.165 about 0.100 up; the picture 1.5 mm before the card, under the lip at 0.038).
       The cabinet's shelf is 1.06 m up its file (tools/probes/surfaces.mjs), its depth -0.20 to 0.24 */
    /* (18 Nov, photographed from where he stands: laid on the card the picture was under the frame's own glass, which the
       generator painted grey, and the cabinet's brass pot stood before the frame: the picture now lies before the glass,
       under the lip's edge, and the frame stands at the shelf's front, the pot behind it) */
    /* (18 Nov, photographed again on the live build: only the picture's top fifth showed. The glass is not upright: it
       leans back, its front at z 0.049 at the opening's foot and 0.035 at its head (tools/probes/frontz.mjs, the front-most
       surface over the opening; planez sees only points, and the glass is two big triangles), so an upright picture at
       0.040 stood behind it below 0.16 m. The picture is laid on the glass, 2 mm before it and leaning with it) */
    /* (18 Nov, photographed on build 21h: its left side ran a slant through the picture. The frame stood 4 cm into the
       cabinet's middle post (its local x -0.04 to 0.04, front at 0.26) and over the blue bowl in the right bay
       (tools/probes/propfit.mjs: 1,398 of its points inside the cabinet, 14 of 63 of the picture's inside the post). The
       right bay's middle shelf is clear from the bowl's edge (its x 0.19) to the stile (0.33), 14 cm: the frame drawn at
       0.6 (15 by 12 cm, a small standing frame; the picture 13 by 10) stands there, a little turned to the passage, its
       base on the shelf's top (1.068). Measured: nothing of it inside the cabinet but its base resting on the shelf,
       and the picture seen whole from the room) */
    const PIC_SMALL = { y: 0.100, z: 0.0442, h: 0.162, rx: -0.0848 }, FRAME_S = 0.6;
    const CAB = { x: ROOMS.dining.x0 + 0.28 + 0.005, z: 6.15 };
    const oldFrame = stand('w4framesmall', CAB.x + 0.17, 1.068, CAB.z - 0.259, Math.PI / 2 + 0.10, { lift: 1.5, s: FRAME_S });
    picIn(oldFrame, 'w4t_oldphoto', FRAME_S, PIC_SMALL);
    things.oldFrame = [oldFrame];
    /* HER SHRINE'S THREE: Kali in the middle, Ganesha at her left as one stands before it, Murugan at her right; each in
       the portrait frame drawn small, standing on the shrine's middle shelf and leaning back on its back panel (measured
       on the shrine: the shelf's top 0.335 up its file, the panel's face 0.19 behind its middle; the shrine is turned to
       the room, so its own +x is the room's -x: the right of one who faces it) */
    const SHRINE = { shelf: 0.337, back: -0.181, lean: 0.10 };
    if (things.w4prayershelf && things.w4prayershelf[0]) {
      const sh = things.w4prayershelf[0];
      for (const [key, x, s] of [['w4t_kali', 0, 0.62], ['w4t_ganesha', -0.19, 0.48], ['w4t_murugan', 0.19, 0.48]]) {
        const f = stand('w4frameport', x, SHRINE.shelf, SHRINE.back + 0.011 * s + 0.02, 0, { parent: sh, s, ...LOOK.w4frameport });
        f.rotation.x = -SHRINE.lean;
        picIn(f, key, s);
        (things.shrinePics = things.shrinePics || []).push(f);
      }
    }

    /* THE DOORS: every doorway's leaf is the one door model (a flush door of varnished timber, its lever and hinges),
       drawn to its doorway's width; her main door stands open into the room on its hinge, bedroom 3's a hand's width.
       Until the model lands (and if it never does) a plain veneer leaf stands in each doorway, so no shut room is ever
       seen through: hidden the moment the model is in (v4.7: a stand-in that hides on landing) */
    const DOOR_W = 0.938, DOOR_H = 2.10;                      // the model's own leaf (its file's extent)
    const doorLeaves = [], doorStandIns = [];
    function door(w, hinge, ry, open, at, flip = false) {
      /* `hinge` [x, z]: the leaf turns about it; `ry`: the leaf's turn when SHUT (its face along the wall); `open`: how far
         it is turned from shut (radians, into the room); `at`: the leaf's middle from its hinge when shut (-w/2 or +w/2 along
         its own x) */
      const pivot = new THREE.Group(); pivot.position.set(hinge[0], 0, hinge[1]); pivot.rotation.y = ry + open; world.add(pivot);
      /* (`flip`: the leaf turned about its own middle so the model's hinged edge, its +x, lies at the pivot when `at` is
         +w/2: 19 Nov, photographed through bedroom 3's door after its scare, its hinges were drawn on the edge that swings) */
      const leaf = stand('w4doorleaf', at, 0, 0, flip ? Math.PI : 0, { parent: pivot, ...LOOK.w4doorleaf });
      leaf.scale.set((w - 0.02) / DOOR_W, 2.06 / DOOR_H, 1);
      const si = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, 2.06, 0.04), mVeneer);
      si.position.set(at, 1.03, 0); si.visible = !have('w4doorleaf'); pivot.add(si); owned.push(si.geometry);
      doorLeaves.push({ pivot, leaf, shut: ry, open }); doorStandIns.push(si);
      return pivot;
    }
    const R2 = ROOMS;
    /* her main door: hinged at the doorway's right (x 0.50), standing open a quarter turn into the room; its middle to the
       -x of its hinge, so the model's own hinged edge (its +x) is the one on the pivot; and a column where it stands */
    /* (18 Nov, photographed from the corridor: the model's hinged edge is ragged, a strip the generator tore; its pivot
       stands inside the jamb and the wall's thickness, so that end of the leaf is in the wall and the leaf comes out of
       it at the wall's face) */
    door(1.0, [DOOR_MAIN.x1 + 0.03, FL.face - 0.08], 0, Math.PI / 2, -0.5);
    solidBox(0.06, 2.1, 1.0, DOOR_MAIN.x1 + 0.03, 1.05, FL.face - 0.08 + 0.5);
    /* her grille gate, shut behind them once the opening film has brought him in (it is drawn shut in play): a column
       across the doorway's outer face, or he walked through it into the corridor (18 Nov, walktest: 15.7 square metres
       reached outside her flat, out to -3.70, -1.60) */
    solidBox(DOOR_MAIN.x1 - DOOR_MAIN.x0 + 0.04, 2.1, 0.08, 0, 1.0, -0.06);
    door(DOOR_MASTER.x1 - DOOR_MASTER.x0, [DOOR_MASTER.x0, R2.living.z1 + 0.05], 0, 0, (DOOR_MASTER.x1 - DOOR_MASTER.x0) / 2);
    door(DOOR_BED2.x1 - DOOR_BED2.x0, [DOOR_BED2.x0, R2.nook.z1 + 0.05], 0, 0, (DOOR_BED2.x1 - DOOR_BED2.x0) / 2);
    door(DOOR_BATH2.x1 - DOOR_BATH2.x0, [DOOR_BATH2.x0, R2.bath2.z0 - 0.05], 0, 0, (DOOR_BATH2.x1 - DOOR_BATH2.x0) / 2);
    door(DOOR_STORE.z1 - DOOR_STORE.z0, [R2.nook.x0 - 0.05, DOOR_STORE.z0], -Math.PI / 2, 0, (DOOR_STORE.z1 - DOOR_STORE.z0) / 2);
    /* bedroom 3's, a hand's width open (its scare eases it further: d_play turns doorLeaves[5].pivot) */
    door(DOOR_BED3.z1 - DOOR_BED3.z0, [R2.living.x0 - 0.06, DOOR_BED3.z0], -Math.PI / 2, -0.12, (DOOR_BED3.z1 - DOOR_BED3.z0) / 2, true);
    /* her neighbours' doors and gates along the corridor: the same door, the same gate, shut */
    for (const nx of NEIGHBOURS) {
      door(0.92, [nx - 0.46, 0.02], 0, 0, 0.46);
      stand('w4gate', nx, FL.corr, -0.051 - 0.006, 0, LOOK.w4gate);
    }
    /* (R36, 18 Nov) her neighbours' lives along the corridor, against their walls inside SCDF's 1.2 m clear from the
       parapet (docs/research/V27.0-HDB.md §2.1): a shoe rack at each door, a bougainvillea, three pots, a bicycle, a
       clothes rack out to dry. Clear of the opening film's walk (x -6 to -2 by the parapet side) */
    for (const nx of NEIGHBOURS) stand('w4shoerack', nx - 1.55, FL.corr, -0.193 - 0.012, Math.PI, LOOK.w4shoerack);
    /* each against the wall (its face at z 0) by its own box, measured from its file (18 Nov): the bougainvillea 0.74 x
       0.63 (turned 0.4, 0.44 deep), the pots 1.0 x 0.49, the bicycle 1.70 x 0.71, the rack 1.35 x 0.75; 1.5 cm clear */
    stand('w4bougain', 12.6, FL.corr, -0.45, 0.4, { lift: 1.5 });
    stand('w4corrpots', 14.6, FL.corr, -0.262, Math.PI, { lift: 1.5 });
    stand('w4corrpots', -8.4, FL.corr, -0.262, Math.PI, { lift: 1.5 });
    stand('w4bicycle', 17.4, FL.corr, -0.37, Math.PI, { lift: 1.5 });
    stand('w4clothesrack', 23.0, FL.corr, -0.39, Math.PI, { lift: 1.5 });
    if (have('w4doorleaf')) parseOnce('w4doorleaf').then(() => { for (const s of doorStandIns) s.visible = false; },
      () => { for (const s of doorStandIns) s.visible = true; });
    /* ================================================================ THE CAST (the plan's §8; masters/v27.0/people.sh)
       Her family and her teacher's: AMMA in her wheelchair before her altar; RAVI, her son, by the standing fan toward
       her room's window; MALA, her daughter, by the sofa; GRANDMASTER PHO on his stool at her left (a body at a turn of 0
       faces +z, so +x is its left) and, a body of his own as chapter 3's hall had, STANDING BEHIND HER CHAIR for the
       blessing (the two are one model; the one not in the story is hidden, and the swap is made on a cut).
       And four who are not alive, each drawn ONLY through Spirit Vision (ctx.spirit: the vision's own layer, a glowing
       silhouette that the world's pass never draws): the one on her back (crimson), Appa by his photograph (pale blue),
       the hungry ones and the large one of the blessing (green). None of them casts a contact shadow (noBlob): nothing
       of them is in the world.
       Every place is a number the plan or a measure gave (the tracker's log, 18 Nov): the wheelchair's seat 0.44 m, its
       front edge 0.28 ahead of its middle, its footrest 0.10 up from 0.35 to 0.50 ahead; the stool's top 0.445. */
    /* A BODY SAT OR STOOD UP STRAIGHT (o.upright; R42, Chad, 18 Nov 2026: "From the very start of the intro cutscene to the
       gameplay and to the ending cutscene, grandmaster pho has some animations and poses that look unnatural and overly
       hunched with shoulders tightened upwards. Fix it so that he looks more natural."). MEASURED first (tools/probes/
       posture.mjs, on his own body in the takes this chapter has him wear): seated at rest, the first moment of his rise
       from a seat (his hands on his knees) leans his trunk 17.7 degrees forward of the vertical with his neck 27.6 forward,
       the stoop of a man about to push himself up, held as if it were his sitting; his seated talk lifts both collar bones
       25 to 28 degrees over his rest (7.8 and 8.4 cm). A man sitting upright on a stool with his hands on his knees holds
       his trunk within ten degrees of the vertical. So while a take named in o.upright is worn, its trunk is turned back
       about the body's own left-right line by that take's `trunk` degrees (shared out over the three spine bones, so the
       back stays a curve) and its neck by its `head` degrees, weighted by the take's weight (a take fading in or out
       takes its share): a CONSTANT turn per take, so every breath and gesture of the take moves as it did about the new
       stance. Laid after the mixer and the head's damping, before the shoulders and the hands (a hand laid on a knee
       reaches from the shoulder as it now stands: restHands lays it after), taken off by armsBack() before the mixer runs
       again (v11.5), and laid for restHands' own measure of the arms (assemble.py) */
    const _upA = new THREE.Vector3(), _upF = new THREE.Vector3(), _upQ = new THREE.Quaternion(), _upQp = new THREE.Quaternion(), _upV = new THREE.Vector3();
    /* (`hips`: the pelvis turned back about its own joint as a man sits up on his sit bones, each thigh given back the turn
       so his legs lie where they lay (the bow's own way, c_story.js); the whole trunk goes with it as one, so a lean of
       the hips is a lean of the trunk degree for degree. `trunk`: the spine's three bones, shared out. `head`: the neck) */
    function uprightInit(P) {
      const find = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const B = [find(/Spine$/), find(/Spine1$/), find(/Spine2$/)], neck = find(/Neck$/), hips = find(/Hips$/), legs = [find(/LeftUpLeg$/), find(/RightUpLeg$/)];
      if (B.some(b => !b) || !neck || !hips || legs.some(b => !b)) { console.warn(P.key + ': o.upright asked, and its spine is not all there'); return; }
      /* (R88: the head and the collar bones too, for a take that names `chest`, `nod` or `clav`) */
      const head = find(/Head$/), clL = find(/LeftShoulder$/), clR = find(/RightShoulder$/);
      P.upr = { hips, legs, spine: B, neck, head, clL, clR, B: [hips].concat(legs, B, [neck], [head, clL, clR].filter(Boolean)).map(b => ({ b, sv: new THREE.Quaternion() })), take: Object.assign({}, P.o.upright), on: false };
      /* (R88: the upper arms, and the drape that hangs beside the left one from the same collar bone, for a take that names `arms`) */
      const arms = [find(/^(mixamorig:?)?LeftArm$/), find(/^(mixamorig:?)?RightArm$/)].filter(Boolean);
      const drapes = clL ? clL.children.filter(c => c.isBone && /^Drape/.test(c.name)) : [];
      P.upr.arms = arms.concat(drapes).map(b => ({ b, sv: new THREE.Quaternion(), pw: new THREE.Quaternion() })); P.upr.ka = 0; P.upr.armsOn = false;
    }
    const _upW0 = new THREE.Quaternion(), _upW1 = new THREE.Quaternion(), _upD = new THREE.Quaternion();
    function uprightLay(P) {
      const U = P.upr; if (!U) return;
      let tr = 0, hd = 0, hp = 0, ch = 0, nd = 0, cl = 0, cr = 0, ka = 0, dl = 0, dr = 0;
      for (const n in U.take) { const w = P.w[n] || 0, T = U.take[n]; if (w > 0) { tr += w * (T.trunk || 0); hd += w * (T.head || 0); hp += w * (T.hips || 0);
        ch += w * (T.chest || 0); nd += w * (T.nod || 0); cl += w * (T.clavL || 0); cr += w * (T.clavR || 0); ka += w * (T.arms || 0); dl += w * (T.dropL || 0); dr += w * (T.dropR || 0); } }
      U.ka = Math.min(1, ka);
      if (Math.abs(tr) < 1e-3 && Math.abs(hd) < 1e-3 && Math.abs(hp) < 1e-3 && Math.abs(ch) < 1e-3 && Math.abs(nd) < 1e-3 && Math.abs(cl) < 1e-3 && Math.abs(cr) < 1e-3 && Math.abs(dl) < 1e-3 && Math.abs(dr) < 1e-3) return;
      for (const R of U.B) R.sv.copy(R.b.quaternion);
      U.on = true;
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_upQ);
      _upF.set(0, 0, 1).applyQuaternion(_upQ); _upF.y = 0; _upF.normalize();
      _upA.set(0, 1, 0).cross(_upF).normalize();                       // (a turn about it by a positive angle leans the body forward)
      /* (R88: where each upper arm hangs from before the back is turned: uprightArmsLay hangs it from there again) */
      if (U.ka > 1e-3) for (const A of U.arms) A.b.parent.getWorldQuaternion(A.pw);
      const turn = (b, deg) => { b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upA).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      if (Math.abs(hp) >= 1e-3) { U.hips.getWorldQuaternion(_upW0); turn(U.hips, hp); U.hips.getWorldQuaternion(_upW1);
        _upD.copy(_upW1).invert().multiply(_upW0);                      // (each thigh's turn given back: new hips^-1 * old hips)
        for (const L of U.legs) { L.quaternion.premultiply(_upD); L.updateWorldMatrix(false, true); } }
      if (Math.abs(tr) >= 1e-3) for (const b of U.spine) turn(b, tr / 3);
      /* (R88: the upper back opened: the last two spine bones turned back, two thirds and one third, so the curve between
         the lower back and the upper eases as a back straightening does, not at one joint) */
      if (Math.abs(ch) >= 1e-3) { turn(U.spine[1], ch / 3); turn(U.spine[2], ch * 2 / 3); }
      if (Math.abs(hd) >= 1e-3) turn(U.neck, hd);
      if (Math.abs(nd) >= 1e-3 && U.head) turn(U.head, nd);
      /* (R88: a collar bone drawn back: turned about the vertical, its arm's top carried back with it; a positive turn takes
         either side back) */
      const clav = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.set(0, 1, 0).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      clav(U.clL, cl, 1); clav(U.clR, cr, -1);
      /* (R93, Chad, 19 Nov 2026: "And relax his shoulders by moving it down very slightly": each collar bone turned down
         about the body's forward line by `dropL` and `dropR` degrees, its shoulder going down with it; the arms are hung
         again from where the collar bones stood before (uprightArmsLay), so they hang as they did) */
      const drop = (b, deg, sgn) => { if (!b || Math.abs(deg) < 1e-3) return; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(_upQp);
        _upV.copy(_upF).applyQuaternion(_upQp.invert()); _upQ.setFromAxisAngle(_upV, sgn * deg * Math.PI / 180); b.quaternion.premultiply(_upQ); b.updateWorldMatrix(false, true); };
      drop(U.clL, dl, -1); drop(U.clR, dr, 1);
    }
    /* THE ARMS LEFT HANGING WHERE THE TAKE HUNG THEM (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too
       bent forward, make it more natural"). A back straightened by the upright lay carries both upper arms with it, the
       hands swung forward of his thighs: photographed from his side on build 34 at the order to take the holy water, his
       left forearm out ahead of his leg and its hand open before it, as no man stands at ease (a hanging arm hangs by its
       weight, whatever his back does). So where a take names `arms` (by its weight), each upper arm, and the drape that
       hangs beside the left one from the same collar bone, is hung again from where its collar bone stood before the lay
       turned it: the arm keeps the turn it has now (the take's, or the rest the arm's hold gave it), only the turn the lay
       put on the back above it is taken away, so every gesture of the take keeps its aim in the room. Laid after the arm's
       hold and before the knees, the arm let out and the shoulders (which hold the upper arm where it then stands), and
       taken off by armsBack() before the arm's hold is (v11.5) */
    function uprightArmsLay(P) {
      const U = P.upr; if (!U || !U.on || !(U.ka > 1e-3) || !U.arms.length) return;
      for (const A of U.arms) { A.b.parent.getWorldQuaternion(_upQp);
        _upQ.copy(_upQp).invert().multiply(A.pw).multiply(A.b.quaternion);   // (the arm's own turn, hung from where its collar bone stood)
        A.sv.copy(A.b.quaternion); A.b.quaternion.slerp(_upQ, U.ka); }
      for (const A of U.arms) A.b.updateWorldMatrix(false, true);
      U.armsOn = true;
    }
    /* AN ARM HELD AT ITS REST under its cloth (o.armRest; R77, Chad, 18 Nov 2026: "his arms and hands keep clipping into
       his robes in many of his poses"). Grandmaster Pho's left arm is under the drape of his robe, and the drape hangs from
       his collar bone on two bones of its own (DrapeArm, DrapeHang: tools/robeskin.mjs's DRAPE family) baked to follow
       the arm in each take; in his standing talk the take's left hand comes up and in, and the drape, which follows it
       only part of the way, opens on his forearm (photographed: the close's word to the family, skin showing through the
       white at his left side). While a take named in o.armRest.takes is worn, the arm's bones and the drape's are laid at
       their turns in his rest (o.armRest.from: a take and its moment, where the drape covers the arm whole), by that take's
       weight: his left hand hangs at his side under the cloth and his right talks. Laid after the upright lay, taken off
       by armsBack() before the mixer runs again (v11.5). Measured once, from the rest take, when the body lands */
    function armRestInit(P) {
      const O = P.o.armRest, A = P.acts[O.from[0]]; if (!A) { console.warn(P.key + ': o.armRest asked, and no rest take ' + O.from[0]); return; }
      const B = []; for (const n in P.bone) if (O.re.test(n)) B.push({ b: P.bone[n], q: new THREE.Quaternion(), sv: new THREE.Quaternion() });
      if (!B.length) { console.warn(P.key + ': o.armRest asked, and no bone answers it'); return; }
      const keep = {}; for (const k in P.acts) keep[k] = [P.acts[k].time, P.acts[k].getEffectiveWeight()];
      for (const k in P.acts) P.acts[k].setEffectiveWeight(k === O.from[0] ? 1 : 0);
      A.time = Math.min(A.getClip().duration - 1e-3, O.from[1]); P.mixer.update(0);
      for (const R of B) R.q.copy(R.b.quaternion);
      for (const k in keep) { P.acts[k].time = keep[k][0]; P.acts[k].setEffectiveWeight(keep[k][1]); }
      P.mixer.update(0);
      const up = B.find(R => /LeftArm$/.test(R.b.name));
      P.arst = { B, top: up ? up.b.parent : B[0].b.parent, take: Object.assign({}, O.takes), on: false };
    }
    function armRestLay(P) {
      const H = P.arst; if (!H) return;
      let k = 0; for (const n in H.take) k += (P.w[n] || 0) * H.take[n];
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.slerp(R.q, k); }
      H.top.updateWorldMatrix(false, true);                // (the collar bone: the arm and the drape both hang from it)
      H.on = true;
    }
    /* HIS LEFT ARM LET HANG A LITTLE OUT FROM HIS SIDE, STANDING (o.armOut; R77, Chad, 18 Nov 2026: "his arms and hands
       keep clipping into his robes in many of his poses"). Photographed standing in the blessing (build 25, four sides,
       the robe's back faces in red, the pixels read back): his left hand hung through the folds of the robe at his hip,
       a strip of white across it seen from his left, and his own forearm showed in a gap of the drape at his waist. Not my
       upright lay (taken off, more of the forearm showed) nor the drape's hanging band (swung 8 and 15 degrees out, back
       and forward on the live build: the strip stayed, it is the robe at his hip). His whole left arm with the drape over
       it (DrapeArm, DrapeHang: the upper arm's brothers under his collar bone), turned out about his forward line, was
       tried at 4, 7 and 10 degrees: at 7 the hand hangs clear of the robe and nothing of it crosses it, the forearm bare
       from the sleeve to the hand, as a robed man's arm hangs at ease (at 4 a streak of the drape still lay on the forearm;
       10 bought nothing more). Laid while a take named in o.armOut.takes is worn (inside its window: the standing end of
       his rise), by its weight, after the knees and before the shoulders (which hold the upper arm where it then stands),
       and taken off by armsBack() before the mixer runs again (v11.5) */
    const _aoQ = new THREE.Quaternion(), _aoP = new THREE.Quaternion(), _aoV = new THREE.Vector3(), _aoR = new THREE.Quaternion();
    function armOutInit(P) {
      const O = P.o.armOut; let up = null;
      for (const n in P.bone) if (/^(mixamorig:?)?LeftArm$/.test(n)) up = P.bone[n];
      if (!up) { console.warn(P.key + ': o.armOut asked, and no left upper arm'); return; }
      const B = [up].concat((O.follow || []).map(n => P.bone[n]).filter(b => b && b.parent === up.parent)).map(b => ({ b, sv: new THREE.Quaternion() }));
      P.aout = { B, take: Object.assign({}, O.takes), win: O.win || {}, rad: (O.deg || 0) * Math.PI / 180, on: false };
    }
    function armOutLay(P) {
      const H = P.aout; if (!H) return;
      let k = 0;
      for (const n in H.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = H.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * H.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, false); P.group.getWorldQuaternion(_aoQ);
      _aoV.set(0, 0, 1).applyQuaternion(_aoQ);                    // (his forward: a turn about it by a positive angle takes his left arm out)
      const par = H.B[0].b.parent; par.updateWorldMatrix(true, false); par.getWorldQuaternion(_aoP);
      _aoV.applyQuaternion(_aoP.invert());                         // (in the collar bone's frame, which all of them hang from)
      _aoR.setFromAxisAngle(_aoV.normalize(), H.rad * k);
      for (const R of H.B) { R.sv.copy(R.b.quaternion); R.b.quaternion.premultiply(_aoR); }
      par.updateWorldMatrix(false, true);
      H.on = true;
    }
    /* KNEES STRAIGHT STANDING (o.knees; R76, Chad, 18 Nov 2026: "his knees seem bent even when standing"). MEASURED
       (tools/probes/posture.mjs, KNEE, on 21u): standing at rest the legs that are seen (the grafted ones,
       tools/leggraft.mjs) are bent 9.8 and 11.7 degrees, in his talk 12.7 and 12.2; a man standing at ease holds his knees
       within about 5 (the group photograph of the masters at the Wai Kru, masters/v26.0/ref/waikru-8: every one standing
       straight). Near straight a knee's bend is all in the last millimetres of the leg's reach (from 12 degrees to 4 the
       hip rises 4 mm), so while a take named in o.knees is worn (inside its window) his hips are lifted by what brings
       each grafted knee to `bend` degrees, by the take's weight, and both legs reach again to where his feet stood: his
       rig's (which carries his feet) and the grafted one (which is seen), each knee bending forward, each foot keeping
       its turn. Laid after the arm's hold, taken off by armsBack() before the mixer runs again (v11.5) */
    const _kA = new THREE.Vector3(), _kB = new THREE.Vector3(), _kC = new THREE.Vector3(), _kP = new THREE.Vector3(), _kF = new THREE.Vector3(), _kQ = new THREE.Quaternion();
    const _kD = new THREE.Vector3();
    function kneesInit(P) {
      const O = P.o.knees, bone = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
      const hips = bone(/^(mixamorig:?)?Hips$/), S = [];
      for (const sd of ['Left', 'Right']) {
        const up = bone(new RegExp('^(mixamorig:?)?' + sd + 'UpLeg$')), leg = bone(new RegExp('^(mixamorig:?)?' + sd + 'Leg$')), foot = bone(new RegExp('^(mixamorig:?)?' + sd + 'Foot$'));
        const gu = bone(new RegExp('^' + sd + 'LegGraftUp$')), gl = bone(new RegExp('^' + sd + 'LegGraftLow$'));
        if (!up || !leg || !foot || !gu || !gl) { console.warn(P.key + ': o.knees asked, and the ' + sd + ' legs are not all there'); return; }
        /* (the grafted shin's end, at the ankle it was solved to reach: his foot, measured in the shin's own frame) */
        P.group.updateWorldMatrix(true, true); foot.getWorldPosition(_kA); const gEnd = new THREE.Object3D(); gl.add(gEnd); gl.worldToLocal(gEnd.position.copy(_kA));
        S.push({ up, leg, foot, gu, gl, gEnd, T: new THREE.Vector3(), Q: new THREE.Quaternion() });
      }
      if (!hips) return;
      const B = []; for (const sd of S) for (const b of [sd.up, sd.leg, sd.foot, sd.gu, sd.gl]) B.push({ b, sv: new THREE.Quaternion() });
      P.knees = { hips, S, B, hp: new THREE.Vector3(), take: Object.assign({}, O.takes), win: O.win || {}, bend: (O.bend != null ? O.bend : 4) * Math.PI / 180, max: O.max || 0.012, on: false,
        own: O.own != null ? O.own * Math.PI / 180 : null };
    }
    function kneesLay(P) {
      const K = P.knees; if (!K) return;
      let k = 0;
      for (const n in K.take) { const w = P.w[n] || 0; if (!(w > 0)) continue; const W = K.win[n], A = P.acts[n];
        if (W && A && (A.time < W[0] || A.time > W[1])) continue; k += w * K.take[n]; }
      if (!(k > 1e-4)) return;
      k = Math.min(1, k);
      P.group.updateWorldMatrix(true, true);
      let lift = Infinity;
      for (const sd of K.S) {
        sd.foot.getWorldPosition(sd.T); sd.foot.getWorldQuaternion(sd.Q);
        sd.gu.getWorldPosition(_kA); sd.gl.getWorldPosition(_kB); sd.gEnd.getWorldPosition(_kC);
        const a = _kA.distanceTo(_kB), b = _kB.distanceTo(_kC), d = _kA.distanceTo(_kC);
        if (!(d > 0.2)) return;
        const bend = Math.PI - Math.acos(THREE.MathUtils.clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
        if (bend > 0.6) return;                                    // (not standing: a knee bent past 34 degrees is left as the take has it)
        const want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.bend)), up = (_kA.y - _kC.y) / d;
        lift = Math.min(lift, Math.max(0, (want - d) / Math.max(0.5, up)));
      }
      lift = Math.min(lift, K.max) * k;
      if (!(lift > 1e-5) && K.own == null) return;
      if (!(lift > 1e-5)) lift = 0;
      for (const R of K.B) R.sv.copy(R.b.quaternion); K.hp.copy(K.hips.position);
      K.on = true;
      K.hips.getWorldPosition(_kA); _kA.y += lift; K.hips.parent.worldToLocal(_kA); K.hips.position.copy(_kA); K.hips.updateWorldMatrix(false, true);
      const ry = P.group.rotation.y; _kF.set(Math.sin(ry), 0, Math.cos(ry));
      for (const sd of K.S) {
        sd.leg.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        /* (R92: his own legs, which his robe follows, are 3.6 to 4.5 cm longer than the grafted ones that are seen, so at
           the same hips and ankles they stood bent 21.6 and 31.1 degrees, the robe pushed forward at the knees, while the
           grafted legs stood at 5.9 and 7.4: measured at the order to take the holy water on build 37. The grafted legs
           cannot reach further, so his hips stay; his own legs reach their ankles on down along the leg until they stand
           at `own` degrees, the ankles the robe's hem hangs from going down with them) */
        let T = sd.T;
        if (K.own != null) { sd.up.getWorldPosition(_kA); const a = _kA.distanceTo(sd.leg.getWorldPosition(_kB)), b = _kB.distanceTo(sd.foot.getWorldPosition(_kC)),
            d = _kA.distanceTo(sd.T), want = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(K.own));
          if (d > 0.2 && d < want) T = _kD.copy(sd.T).sub(_kA).multiplyScalar(1 + (want / d - 1) * k).add(_kA); }
        armTo({ up: sd.up, fore: sd.leg, hand: sd.foot }, T, _kP);
        sd.foot.parent.getWorldQuaternion(_kQ); sd.foot.quaternion.copy(_kQ.invert().multiply(sd.Q)); sd.foot.updateWorldMatrix(false, true);
        sd.gl.getWorldPosition(_kP); _kP.addScaledVector(_kF, 0.5);
        armTo({ up: sd.gu, fore: sd.gl, hand: sd.gEnd }, sd.T, _kP);
      }
    }
    const cast = {};
    const WHEEL = { seat: 0.44, front: 0.28, foot: 0.10 };
    const STOOL_TOP = 0.445;
    /* chapter 3's numbers for a man set on a seat by his own body (its c_cast.js MASTER_DOWN, PHO_BREATH, PHO_TALK_HEAD,
       each with its reason there): the bottom on the seat, each leg solved down to the floor, the feet laid flat */
    const MASTER_DOWN = { hipOver: 0.11, sink: 0.01, sole: GROUND_SOLE, edge: -9, flat: true };
    const PHO_BREATH = 6;
    /* (R42: his seated rest sat up straight, his pelvis turned back 11 of its 17.7 degrees (to 6.7, a man sitting upright:
       turned at the spine instead, by the same 11 shared out, the trunk came back only 4, measured), his neck as the take
       holds it on the straightened trunk (27.6 less 11: 16.6 forward, his face level); his hands laid on
       his thighs where his arms reach them with the elbow bent (restHands 'lap'), since the trunk's turn carries his
       shoulders back off his knees; his seated talk's shrug let down whole) */
    const PHO_SIT_UPRIGHT = { Sit_to_Stand_Transition_M: { hips: -11, trunk: 0, head: 0 } };
    const PHO_SIT_SHOULDERS = { Sitting_Answering_Questions: 1 };
    /* (R77: the drape over his left arm goes with the arm as his hand is laid on his thigh: assemble.py's K.follow) */
    const PHO_SIT_HANDS = { how: 'lap', follow: { L: ['DrapeArm', 'DrapeHang'] } };
    const PHO_TALK_HEAD = { Sitting_Answering_Questions: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (standing, his talk's head held as his seated one is: Chad's word on chapter 3's, "greatly restrained", v26.3; its
       head swings 9 cm side to side in its own file: tools/probes/takepath.mjs) */
    const PHO_STAND_HEAD = { Talk_with_Hands_Open: [0.3, 'Sit_to_Stand_Transition_M'] };
    /* (R64, Chad, 18 Nov 2026: "not just pho's sitting posture, but also fix his standing posture, talking posture, and
       other postures he uses in this particular chapter". MEASURED first on his standing body in the takes it wears here
       (tools/probes/posture.mjs, the tracker's log): at rest on the end of his rise his head is held 15.1 degrees back
       of his bind pose's 2.5, in his talk 17.8, a chin raised as if looking down his nose at her (a face tilted up reads
       as disdain, v6.9); his talk lifts his right collar bone 5.3 degrees; his push (the cast's 0.50 to 0.95 s) lifts both
       collar bones 32 and 35 degrees, 9 and 13 cm, his shoulders at his ears. So his neck is turned forward 12 degrees in
       his rest and his talk (back to within a degree of his bind pose), his talk's shoulders let down whole, and his push's
       let down 0.6 of the way, measured over the part of the take he plays: a man who thrusts both hands out does lift
       and bring his shoulders forward, by a little, not to his ears) */
    /* (R76, Chad, 18 Nov 2026: "Grandmaster pho's standing pose and standing talking pose is still hunchbacked and not
       natural". Measured on 21u: his trunk leans 4.3 degrees forward at rest and 5.9 in his talk (8.7 at most); turned
       back by as much, his neck given it back so his face stays where R64 set it) */
    /* (R88, Chad, 19 Nov 2026: "grandmaster pho's shoulders are still too bent forward, make it more natural", with his
       photograph of play from his side. MEASURED on build 33 (tools/probes/posture.mjs LIVE, the blessing, his standing
       body with every lay): his trunk 2.6 degrees from the vertical and his head over his shoulders, but his back bent
       53 degrees between its lower and upper parts, the upper back 20.5 degrees further forward than his own scan's bind
       pose, and his right shoulder's top 10 cm further forward: the rounded back of the photograph. So the upper back is
       opened (`chest`: the last two spine bones turned back), the whole trunk given back the lean that takes away
       (`trunk`), the neck's forward turn eased and the skull's nod given the rest, so his head stays over his shoulders
       and his face where it was (`head`, `nod`), and his right collar bone drawn back (`clavR`). The numbers chosen by
       photographs from his side at several strengths, and measured again: the tracker's log) */
    /* (CHOSEN on build 35's code with the arms' lay (r88b, 19 Nov): photographed from his left at the order to take the holy
       water, four ways, each full size, and laid beside the people standing in line at the offering tables in Chad's own
       photograph 10 of the Wai Kru (upright, the head level over the shoulders, the arms hanging at the sides, the hands
       at the front of the thigh). R76's stance (trunk -4.5, head 16.5) dropped his chin to his chest over a rounded back;
       the opened back without `arms` swung his left forearm out ahead of his thigh, the hand spread (build 34); with
       `arms`, chest -15 and the rest below (V1a) stand as the photograph stands, his upper arm 3.8 degrees behind the
       vertical and his forearm 7.5 forward, the hand at his thigh; chest -20 (V2a) looked the same with his head a
       little further back, and the milder of the two was taken (v22.0: never overshoot). His talk takes the same,
       its own lean kept (its trunk and head one and a half degrees more, as R76 had them)) */
    /* (R93, 19 Nov: his collar bones let down 3 degrees each, "very slightly", standing and talking: chosen beside 5 by
       photographs from his side and from where his shot was taken) */
    const PHO_STAND_UPRIGHT = { Sit_to_Stand_Transition_M: { trunk: 0.5, chest: -15, head: 10, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 },
      Talk_with_Hands_Open: { trunk: -1, chest: -15, head: 11.5, nod: 9, clavR: 10, arms: 1, dropL: 3, dropR: 3 } };
    /* (R92, 19 Nov: and his own legs, which his robe follows, straightened to 5 degrees at the knee (kneesLay `own`)) */
    const PHO_KNEES = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] }, bend: 4, max: 0.012, own: 5 };
    const PHO_STAND_SHOULDERS = { Talk_with_Hands_Open: 1, mage_soell_cast_3: 0.6 };
    const PHO_STAND_SHWIN = { mage_soell_cast_3: [0.5, 0.45] };
    /* (R77: his left arm and the drape over it held at his rest's while he talks standing, so the cloth covers the arm) */
    const PHO_ARM_REST = { takes: { Talk_with_Hands_Open: 1 }, from: ['Sit_to_Stand_Transition_M', 6.0],
      re: /^(mixamorig:?)?Left(ForeArm|Hand|Hand(Thumb|Index|Middle|Ring|Pinky)\d)$|^(mixamorig:?)?LeftArm$|^Drape(Arm|Hang)$/ };
    /* (R77: standing, his left arm and the drape over it let hang 7 degrees out from his side, clear of the robe at his hip) */
    const PHO_ARM_OUT = { takes: { Sit_to_Stand_Transition_M: 1, Talk_with_Hands_Open: 1 }, win: { Sit_to_Stand_Transition_M: [5.2, 99] },
      deg: 7, follow: ['DrapeArm', 'DrapeHang'] };
    /* the shoulders let down in every standing and talking take (v26.8, every standing person) */
    const STAND_SHOULDERS = { Idle_3: 1, Stand_and_Chat: 1, Listening_Gesture: 1, Talk_with_Hands_Open: 1, Talk_with_Right_Hand_Open: 1, Walking: 1 };

    /* LOOK D on Grandmaster Pho (Chad's pick, v24.52: "unlit, except for the robe"), chapter 3's own (c_cast.js lookD,
       its reason there): his face, hands and beads laid back at their own colour after the tone mapping, the robe lit.
       `level` is the hour's: under the tube he is lit as the room is (1); by the lamp alone the laid colour is dimmed */
    const phoLook = { k: { value: 1 }, level: { value: 1 }, lift: { value: 0.55 } };
    const KINC = { lamp: [2.6, 1.72, 1.02], fill: 0.14, low: [0.25, 1.12] };      // (the altar's lamps on her family, and how much of a lamp the walls give back to the side turned from it: famLit, below)
    /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen during
       gameplay"): his body sheet holds small islands of skin colour lying inside the white of the robe, and look D draws
       whatever its test calls skin unlit, so each one stood out of the lit robe as an orange speck (in his file's own lit
       look they show too, fainter). His file is unchanged: the islands (PHO_FLECKS, c_phofleck.js, found in his sheet by
       tools/phoflecks.py) are painted once on a canvas in the colour of the robe round each, and laid over his sheet where
       its colour is read (premultiplied: a cell is the robe's colour, opaque, or nothing). */
    let phoFleckTex = null;
    function phoFleck() {
      if (phoFleckTex) return phoFleckTex;
      const N = PHO_FLECKS.size, cv = document.createElement('canvas'); cv.width = cv.height = N;
      const g = cv.getContext('2d');
      for (const [r, gr, b, R] of PHO_FLECKS.f) { g.fillStyle = `rgb(${r},${gr},${b})`; for (let i = 0; i < R.length; i += 3) g.fillRect(R[i + 1], R[i], R[i + 2], 1); }
      const t = tex(new THREE.CanvasTexture(cv)); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      return (phoFleckTex = t);
    }
    function lookD(model) {
      model.traverse(q => { if (!q.isMesh) return;
        const list = [].concat(q.material).map(m0 => { const mt = m0.clone(); mats.push(mt); const WHOLE = /\(face and hands\)$/.test(m0.name);
          mt.onBeforeCompile = (sh) => { sh.uniforms.uK = phoLook.k; sh.uniforms.uLevel = phoLook.level; sh.uniforms.uLift = phoLook.lift;
            if (!WHOLE && mt.map) { sh.uniforms.uFleck = { value: phoFleck() };
              sh.fragmentShader = 'uniform sampler2D uFleck;\n' + sh.fragmentShader.replace('#include <map_fragment>',
                '#include <map_fragment>\n{ vec4 fl = texture2D(uFleck, vMapUv); diffuseColor.rgb = diffuseColor.rgb * (1.0 - fl.a) + fl.rgb * diffuse; }'); }
            sh.fragmentShader = 'uniform float uLevel;\nuniform float uK;\nuniform float uLift;\n' + sh.fragmentShader.replace('#include <tonemapping_fragment>', '#include <tonemapping_fragment>\n'
              + (WHOLE ? 'float skn = 1.0;\n' : 'vec3 sc = pow(max(diffuseColor.rgb, vec3(1e-4)), vec3(1.0 / 2.2)); float mxc = max(sc.r, max(sc.g, sc.b)); float skn = smoothstep(0.12, 0.25, (mxc - min(sc.r, min(sc.g, sc.b))) / max(mxc, 1e-4));\n')
              + 'float kS = clamp(uK * skn, 0.0, 1.0); vec3 unl = diffuseColor.rgb * uLevel;\n'
              + 'gl_FragColor.rgb += (1.0 - kS) * uK * uLift * max(vec3(0.0), unl * 0.9 - gl_FragColor.rgb);\n'
              + 'gl_FragColor.rgb = mix(gl_FragColor.rgb, unl, kS);'); };
          mt.customProgramCacheKey = () => 'phoLookD' + (WHOLE ? ':whole' : ':fleck'); return mt; });
        q.material = Array.isArray(q.material) ? list : list[0]; });
    }

    /* ---------------------------------------------------------------- where each stands (the floor plan's numbers) */
    const AT = {
      ravi: { x: 2.62, z: 2.02 },                       // by the standing fan, her room's window behind him to his left
      mala: { x: 0.95, z: 2.40 },                       // by the sofa's end, beside her mother
      phoS: { x: STOOL.x, z: STOOL.z },                 // his stool at her left
      phoB: { x: CHAIR.x + 0.14, z: CHAIR.z - 0.72 },   // behind her chair, for the blessing: his hips here (18 Nov: his stand
                                                        // took his body 27 cm behind the mark, where his rise from a seat
                                                        // leaves him; `centre` now puts his hips on it, a hand behind her handles)
      appa: { x: 0.95, z: 4.72 }                        // by his own photograph on the altar's wall, turned to her
    };
    const HER_HEAD = () => { const P = cast.amma; if (P && P.ready && P.head) { P.head.getWorldPosition(_pv); return [_pv.x, _pv.y + 0.06, _pv.z]; } return [CHAIR.x, 1.18, CHAIR.z - 0.05]; };

    function buildCast() {
      /* AMMA, in her wheelchair, facing her altar. She sits as a woman sits in a wheelchair: her bottom on its seat (her
         hip joints `hipOver` above it), each leg solved down to the FOOTREST from there (its top, `sole`), and brought
         forward until her shins clear the seat's front. Her seated rest (`wsit`, written for her) back and forth over
         its own still middle; her talk the library's seated answer; her turn of the head to him (`wturn`) the opening
         film's and play's one beat of it. Within 2.2 m her full model is drawn (v26.5: the story turns on her) */
      cast.amma = mkPerson('p4amma', CHAIR.x, CHAIR.z, CHAIR.ry, { take: 'wsit', centre: true, phase: 0.2,
        win: { wsit: [2.0, 3.6, 12] }, talk: 'Sitting_Answering_Questions',
        seat: { y: WHEEL.seat, takes: /^(Sitting_Answering_Questions|wsit|wturn|trance)$/,
                down: { hipOver: 0.11, sink: 0.015, sole: WHEEL.foot + 0.004, edge: WHEEL.front, r: 0.055, apron: 0.14, flat: true } },
        headDamp: { Sitting_Answering_Questions: [0.45, 'wsit'] }, skins: { 0: 'p4ammah', 2: 'p4ammam' }, blobW: 0.8, blobD: 1.05 });   // (her shadow is her chair's too; no far body in a flat of ten metres)
      cast.amma.home = { x: CHAIR.x, z: CHAIR.z, ry: CHAIR.ry };
      /* RAVI and MALA, standing, turned to their mother; each talks in the library's chat (its head's turn measured
         before it is cast: tools/probes/headturn.mjs) and rests in its stand */
      cast.ravi = mkPerson('p4ravi', AT.ravi.x, AT.ravi.z, faceTo(AT.ravi.x, AT.ravi.z, CHAIR.x, CHAIR.z), { take: 'Idle_3', phase: 0.55,
        talk: 'Stand_and_Chat', shoulders: STAND_SHOULDERS, skins: { 0: have('p44ravihf') ? 'p44ravihf' : 'p4ravih', 2: 'p4ravim' }, blobW: 0.8, blobD: 0.6 });
      cast.ravi.home = { x: AT.ravi.x, z: AT.ravi.z, ry: faceTo(AT.ravi.x, AT.ravi.z, CHAIR.x, CHAIR.z) };
      cast.mala = mkPerson('p4mala', AT.mala.x, AT.mala.z, faceTo(AT.mala.x, AT.mala.z, CHAIR.x, CHAIR.z), { take: 'Idle_3', phase: 0.15,
        talk: 'Stand_and_Chat', shoulders: STAND_SHOULDERS, skins: { 0: have('p44malahf') ? 'p44malahf' : 'p4malah', 2: 'p4malam' }, blobW: 0.75, blobD: 0.6 });
      cast.mala.home = { x: AT.mala.x, z: AT.mala.z, ry: faceTo(AT.mala.x, AT.mala.z, CHAIR.x, CHAIR.z) };
      /* GRANDMASTER PHO ON HIS STOOL (Chad's own model in his look D, as chapter 3 cast him on his bench: the same
         numbers, the stool's top for the bench's), turned to her; his rest the start of his rise from a seat, both hands
         on his knees, there and back in a slow breath; his talk the seated answer, his head's turn restrained */
      const phoRy = faceTo(AT.phoS.x, AT.phoS.z, CHAIR.x, CHAIR.z + 0.15);
      cast.pho = mkPerson('pho', AT.phoS.x, AT.phoS.z, phoRy, { take: 'Sit_to_Stand_Transition_M', centre: true,
        win: { Sit_to_Stand_Transition_M: [0.02, 0.3, PHO_BREATH] },
        seat: { y: STOOL_TOP, takes: /^Sit/, down: Object.assign({}, MASTER_DOWN, { knees: 'keep', tuck: true }), rise: 'Sit_to_Stand_Transition_M' },
        twin: true, skins: have('phohf') ? { 0: 'phohf' } : false, look: lookD, blobW: 0.9, blobD: 0.9, talk: 'Sitting_Answering_Questions', headDamp: PHO_TALK_HEAD,
        upright: PHO_SIT_UPRIGHT, shoulders: PHO_SIT_SHOULDERS, handsOn: PHO_SIT_HANDS });
      cast.pho.home = { x: AT.phoS.x, z: AT.phoS.z, ry: phoRy };
      /* GRANDMASTER PHO STANDING BEHIND HER CHAIR (the blessing): the same body standing, at rest on the end of his rise
         (upright, both arms down), his right hand laid on her head (handOnHead, c_story.js) */
      const phoBRy = faceTo(AT.phoB.x, AT.phoB.z, CHAIR.x, CHAIR.z);
      cast.phoB = mkPerson('pho', AT.phoB.x, AT.phoB.z, phoBRy, { take: 'Sit_to_Stand_Transition_M', hidden: true,
        win: { Sit_to_Stand_Transition_M: [5.85, 0.25, PHO_BREATH] }, twin: true, skins: have('phohf') ? { 0: 'phohf' } : false, look: lookD, blobW: 0.9, blobD: 0.8,
        centre: true, talk: 'Talk_with_Hands_Open', headDamp: PHO_STAND_HEAD,
        upright: PHO_STAND_UPRIGHT, shoulders: PHO_STAND_SHOULDERS, shWin: PHO_STAND_SHWIN, armRest: PHO_ARM_REST, knees: PHO_KNEES,
        armOut: PHO_ARM_OUT });
      cast.phoB.home = { x: AT.phoB.x, z: AT.phoB.z, ry: phoBRy };
    }
    buildCast();
    /* HER SON AND HER DAUGHTER, IN THE FILMS, MOVE AS PEOPLE DO (v35.0, R238 to R242; src/people/index.mjs): one take, one turn, one place is gone into the next, never snapped to; they come round no faster than a body does, the head first; a foot that is down stays down. Laid over the takes and the ways of c_ufilm.js for the
       one picture and taken off again, and never in play */
    if (ctx.lib) { const OWN = { not: ['play'], pace: false, soft: false, ease: false }; ctx.lib.people(THREE, { who: { ravi: { ...OWN, P: () => cast.ravi }, mala: { ...OWN, P: () => cast.mala } } }); }
    /* THE ALTAR'S LAMPS ON HER FAMILY (v35.0, R240: "clearly superior and better to what currently exists"). Once the tube has died the room is lit by her altar alone, and nobody in it was lit by it: the look's own key is one even breath of warm light for the
       whole flat, so in all four endings Amma, Mala and Ravi stood almost black (22 of 255 in the middle of the picture) beside Grandmaster Pho, whom Chad had drawn unlit, at 52 and his robe at 197. HE IS NOT TOUCHED (look D is his). The three are brought up to him, by the lamps one can see:
       the altar's, taken where they burn (`at`), weaker with every step from them and below the shelf they stand on (its own edge keeps their light off knees and floor), on the side of a face that is turned to them, the other side in shade, with only what the walls give back. Only in the dark look (`k`, come and gone as the
       room's own light comes and goes), and never in what Spirit Vision has turned (`uFamR`, its wave from his eyes): the negative is his, to the pixel. No light is added to the scene (v15.1): it is laid in the three people's own programs */
    const KINL = { k: 0, to: 0, secs: 1.6, on: { value: new THREE.Vector4(-0.10, 1.85, 5.00, 0) }, r: { value: 0 }, lamp: { value: new THREE.Color(KINC.lamp[0], KINC.lamp[1], KINC.lamp[2]) }, fill: { value: KINC.fill }, low: { value: new THREE.Vector2(KINC.low[0], KINC.low[1]) } };
    function famLook(name, secs) { KINL.to = name === 'DARK' ? 1 : 0; KINL.secs = secs || 1.6; if (!secs) KINL.k = KINL.to; }
    function famTick(wdt) {
      const d = KINL.to - KINL.k; if (d) KINL.k += Math.sign(d) * Math.min(Math.abs(d), wdt / KINL.secs);
      const v = kit && kit.vision ? kit.vision() : null; KINL.on.value.w = KINL.k; KINL.r.value = v ? v.r : 0;
    }
    const KINDONE = new Set();
    function famLit(mt) {
      if (!mt || KINDONE.has(mt)) return; KINDONE.add(mt); const was = mt.onBeforeCompile;
      mt.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r);
        sh.uniforms.uFam = KINL.on; sh.uniforms.uFamR = KINL.r; sh.uniforms.uFamL = KINL.lamp; sh.uniforms.uFamF = KINL.fill; sh.uniforms.uFamY = KINL.low;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c4: her lamp\'s light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vFamW;'), '#include <project_vertex>', '#include <project_vertex>\nvFamW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying vec3 vFamW;\nuniform vec4 uFam;\nuniform float uFamR;\nuniform vec3 uFamL;\nuniform float uFamF;\nuniform vec2 uFamY;'),
          '#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n{ float fo = uFam.w * (uFamR > 0.01 ? smoothstep(uFamR - 0.35, uFamR + 0.35, distance(cameraPosition, vFamW)) : 1.0);\n'
            + '  if (fo > 0.001) { vec3 fv = uFam.xyz - vFamW, fn = inverseTransformDirection(normal, viewMatrix); float fd = length(fv); fv /= fd; float nl = dot(fn, fv);\n'
            + '    directLight.direction = normalize((viewMatrix * vec4(fv, 0.0)).xyz); directLight.color = uFamL * (fo * (0.12 + 0.88 * smoothstep(uFamY.x, uFamY.y, vFamW.y)) / (1.0 + 0.25 * fd * fd)); directLight.visible = true;\n'
            + '    vec3 fs = reflectedLight.directSpecular; RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);\n'
            + '    reflectedLight.directSpecular = fs + min(reflectedLight.directSpecular - fs, vec3(0.09));\n'      // (a lamp's shine on carved hair, never a white speck on one thread of it)
            + '    vec3 fw = vec3(0.26, 0.15, 0.10); reflectedLight.directDiffuse += directLight.color * (max(saturate((nl + fw) / (1.0 + fw)) - saturate(nl), vec3(0.0)) + uFamF * (0.75 + 0.25 * fn.y)) * BRDF_Lambert(material.diffuseColor);\n'      // (skin lets a little of a lamp round the edge of its shade, redder there)
            + '  } }'); };
      mt.customProgramCacheKey = () => 'famLit'; mt.needsUpdate = true;
    }
    /* AND ON THE ROOM IT BURNS IN (v35.0): a warm light lay on three people and on no wall beside them. The same lamps, by the same measure of how far and how turned away, on the walls, the ceiling and the floor about her altar and in its own cabinet, and gone three steps from it; and the three flames of her brass
       lamp, which burned on the floor and lit nothing, their small pool. Only while the room is dark, and never in what his sight has turned; no light is added to the scene */
    const ROOML = { a: { value: new THREE.Vector4(-0.15, 1.72, 4.80, 0.32) }, b: { value: new THREE.Vector4(VILAKKU.x, 0.50, VILAKKU.z, 0.08) } };
    function roomLit(mt) {
      if (!mt || KINDONE.has(mt) || !mt.isMeshStandardMaterial) return; KINDONE.add(mt); const was = mt.onBeforeCompile, key = mt.customProgramCacheKey ? mt.customProgramCacheKey() : '';
      mt.onBeforeCompile = function (sh, r) { if (was) was.call(this, sh, r);
        sh.uniforms.uRoo = KINL.on; sh.uniforms.uRooR = KINL.r; sh.uniforms.uRooL = KINL.lamp; sh.uniforms.uRoA = ROOML.a; sh.uniforms.uRoB = ROOML.b;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c4: the room\'s lamp light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vRooW;'), '#include <project_vertex>', '#include <project_vertex>\nvRooW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying vec3 vRooW;\nuniform vec4 uRoo;\nuniform float uRooR;\nuniform vec3 uRooL;\nuniform vec4 uRoA;\nuniform vec4 uRoB;'),
          '#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n{ float fo = uRoo.w * (uRooR > 0.01 ? smoothstep(uRooR - 0.35, uRooR + 0.35, distance(cameraPosition, vRooW)) : 1.0);\n'
            + '  if (fo > 0.001) { vec3 rn = inverseTransformDirection(normal, viewMatrix), rv = uRoA.xyz - vRooW; float rd = length(rv), ra = uRoA.w * saturate((dot(rn, rv / rd) + 0.25) / 1.25) / (0.5 + 1.5 * rd * rd);\n'
            + '    rv = uRoB.xyz - vRooW; rd = length(rv); ra += uRoB.w * saturate((dot(rn, rv / rd) + 0.15) / 1.15) / (0.06 + 2.2 * rd * rd);\n'
            + '    reflectedLight.directDiffuse += uRooL * (fo * ra) * BRDF_Lambert(material.diffuseColor); } }'); };
      mt.customProgramCacheKey = () => key + 'roomLit'; mt.needsUpdate = true;
    }
    for (const m of [mWall, mCeil, mFloor, mSkirt]) roomLit(m);
    if (have('w4prayershelf')) parseOnce('w4prayershelf').then(({ scene: sc }) => { if (alive) sc.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) roomLit(m); }); }).catch(() => {});
    /* (every skin of the three: the near one, the full one and the far one are three files, each with its own sheets) */
    for (const k of ['p4amma', 'p4ammah', 'p4ammam', 'p4mala', 'p4malah', 'p44malahf', 'p4malam', 'p4ravi', 'p4ravih', 'p44ravihf', 'p4ravim']) if (have(k)) parseOnce(k).then(({ scene: sc }) => { if (alive) sc.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) famLit(m); }); }).catch(() => {});
    /* WHERE A TAKE CARRIES A BODY: its hips over the floor from the take's first moment to `t`, in the person's own
       group's metres (its hips' track read through the fixed frame the armature stands in). Measured 18 Nov: her rise
       ends 0.35 m before the chair's middle and her steps carry her 0.29 m a second; Ravi's rush runs 2.94 m */
    const _htv = new THREE.Vector3();
    function hipsFrame(P) { if (!P._hm && P.hips) { P.group.updateWorldMatrix(true, true); P._hm = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().copy(P.group.matrixWorld).invert().multiply(P.hips.parent.matrixWorld)); } return P._hm; }
    function hipsTravel(P, name, t) {
      const A = P.acts && P.acts[name], M = hipsFrame(P); if (!A || !M) return [0, 0];
      const tr = A.getClip().tracks.find(q => /Hips\.position$/.test(q.name)); if (!tr) return [0, 0];
      const v = tr.values, T = tr.times, n = T.length; let i = 0; while (i < n - 2 && T[i + 1] <= t) i++;
      const u = n > 1 ? c01((t - T[i]) / Math.max(1e-6, T[i + 1] - T[i])) : 0, j = Math.min(n - 1, i + 1);
      _htv.set(lp(v[i * 3], v[j * 3], u) - v[0], lp(v[i * 3 + 1], v[j * 3 + 1], u) - v[1], lp(v[i * 3 + 2], v[j * 3 + 2], u) - v[2]).applyMatrix3(M);
      return [_htv.x, _htv.z];
    }
    /* RAVI'S RUSH CARRIES HIS GROUP (18 Nov: at his mark he was not drawn: the renderer tests a body's sphere round its
       group, and the rush had carried his body three metres from it). Its travel over the floor is taken out of his hips
       as he lands and kept (P.rushPath, in his group's metres, every key of the take); a film moves his group along it
       (c_ufilm.js rushAt), so his body goes exactly where the take took it and his sphere goes with him. Kept on the clip
       too, so a second build of the chapter (a replay) finds it already taken out and reads it back */
    whenReady(cast.ravi, (P) => {
      const A = P.acts.rush, M = hipsFrame(P); if (!A || !M) { console.warn('p4ravi: no rush to carry'); return; }
      const clip = A.getClip(), tr = clip.tracks.find(q => /Hips\.position$/.test(q.name)); if (!tr) return;
      clip.userData = clip.userData || {};
      if (!clip.userData.rushPath) {
        const v = tr.values, T = tr.times, n = T.length, D = new Float32Array(n * 2), Mi = M.clone().invert(), d = new THREE.Vector3();
        for (let i = 0; i < n; i++) { d.set(v[i * 3] - v[0], v[i * 3 + 1] - v[1], v[i * 3 + 2] - v[2]).applyMatrix3(M); D[i * 2] = d.x; D[i * 2 + 1] = d.z;
          d.y = 0; d.applyMatrix3(Mi); v[i * 3] -= d.x; v[i * 3 + 1] -= d.y; v[i * 3 + 2] -= d.z; }
        clip.userData.rushPath = { T: Float32Array.from(T), D };
      }
      P.rushPath = clip.userData.rushPath;
    });

    /* ---------------------------------------------------------------- THE ONES ONLY THE VISION SHOWS (the plan's §4.2, §4.3)
       Each is a body made for it and drawn as light: its meshes handed to the engine (ctx.spirit), which moves them onto
       the vision's own layer. Their colours keep their meaning all chapter: crimson the one on her back, pale blue Appa,
       green the hungry ones; her goddess is a DARK BLUE LIGHT round her altar and never a figure (the standing rule);
       GOLD is Grandmaster Pho's alone (Chad, v25.5). A spirit's glow is read and set through P.fx (uAlpha, uFill, uRim) */
    /* (18 Nov, photographed through the vision on a phone: a generated body is many layers deep (its clothes, its rags),
       and a spirit is drawn over everything with no test of its own depth, so its fill summed through every layer and the
       one on her back read as a red block that hid her. Each is now its RIM, with a breath of fill. A glow laid over a
       body the world draws (his gold, her altar's blue) is drawn on its front surface only (xray 0: its own back layers
       stand behind the world's depth and drop out), or his robe's folds summed into an orange sheet) */
    /* (18 Nov: once the glow's own front surface passed its depth test whole (src/vision.js), her altar's rim lit every
       grazing face of it (its inner walls, its shelf) solid blue, a paint and not a light: photographed at three strengths
       (`$S/e4c4/auralab`), the most even taken, a light ON it: fill 0.14, rim 0.22, where it was 0.03 and 1.1) */
    const SPIRIT = {
      oppress: { color: 0xff2238, fill: 0.025, rim: 2.3, flicker: 0.35, power: 2.0, xray: 0 },
      appa:    { color: 0xbfe2ff, fill: 0.04, rim: 1.6, flicker: 0.05, power: 2.4 },
      wander:  { color: 0x8cff5e, fill: 0.02, rim: 2.0, flicker: 0.3, power: 2.2 },
      large:   { color: 0x5cff7a, fill: 0.025, rim: 2.2, flicker: 0.25, power: 2.0 },
      altar:   { color: 0x2f4dff, fill: 0.14, rim: 0.22, flicker: 0.08, power: 2.0, xray: 0 },
      pho:     { color: 0xffc456, fill: 0.0, rim: 0.5, flicker: 0.04, power: 3.0, xray: 0 },
      /* (R62: his water bowl, found in gold from across the room, a little through what stands before it) */
      bowl:    { color: 0xffc456, fill: 0.16, rim: 1.8, flicker: 0.05, power: 2.0, xray: 0.5 }
    };
    function spiritOf(P, look) {
      whenReady(P, () => { P.fx = ctx.spirit ? ctx.spirit(P.model, look) : null; P.glow = 1; if (P.fx) P.fx.set('uAlpha', P.alpha != null ? P.alpha : 1); });
      return P;
    }
    /* THE ONE ON HER BACK: crouched on her shoulders, its arms round her chest, its weight on her (its `cling`, written
       for it). It rides her chair, turned as she is. (18 Nov: first set over her seat, its hips stood at 1.01 m over her
       head's base at 0.85, and it floated over her head in the photographs (tools/probes/bonesat.mjs); placed by
       photograph (tools/probes/spiritlab.mjs, variant A2): its chest against her upper back, tipped back 15 degrees so it
       hugs her rather than hunching over her, its head beside hers over her right shoulder, its arms over her shoulders
       and across her chest. Drawn only where she does not hide it (xray 0): through her, its folded legs read from her
       front as feet in her lap) */
    const OPP_AT = { x: CHAIR.x - 0.115, y: 0.075, z: CHAIR.z - 0.452 }, OPP_TILT = -0.262;
    const spirits = {};
    spirits.oppress = spiritOf(mkPerson('p4oppress', OPP_AT.x, OPP_AT.z, CHAIR.ry, { y: OPP_AT.y, take: 'cling', centre: true, noBlob: true, skins: false }), SPIRIT.oppress);
    whenReady(spirits.oppress, (P) => { P.group.rotation.x = OPP_TILT; });
    /* IT RIDES HER (18 Nov: in the trance she sits up and forward of the recline it was placed on, and in the film's
       photographs it hung in the air behind her chair, a hand's breadth and more off her back): it is carried by her
       upper back (her Spine02) as if it were one of her bones, from exactly where the photograph placed it against her
       seated rest (her `wsit` at OPP_REF_T, inside the window play holds her in). Read once, as both bodies land, her own
       pose put back after; laid every frame after she is posed (play, every film), so where she leans, it leans */
    const OPP_REF_T = 3.0, OPP_REF = { m: null };
    /* HER CROWN: the top of her head as her skin has it. Her head bone sits at the base of her skull: a palm laid 9.5 cm
       over it was inside her head, its fingertips out at her ears in the trance's first picture (18 Nov). Read once below,
       and carried by her head bone after (a fallback until she lands) */
    const CROWN_LOCAL = new THREE.Vector3(0, 0.19, 0), _crw = new THREE.Vector3();
    const HER_CROWN = () => { const A = cast.amma; if (A && A.ready && A.head) { A.head.updateWorldMatrix(true, false); _crw.copy(CROWN_LOCAL); A.head.localToWorld(_crw); return [_crw.x, _crw.y, _crw.z]; } return [CHAIR.x, 1.1, CHAIR.z - 0.15]; };
    /* HER BROW, read off her skin the same way (18 Nov: the ash put by a guess at the head bone's height reached her chin
       and then her nose): the most forward point of her head's skin in its top 9 cm, over her eyebrows, where the ash is
       drawn. She faces +z in the seated rest it is read from */
    const BROW_LOCAL = new THREE.Vector3(0, 0.11, 0.09);
    const HER_BROW = () => { const A = cast.amma; if (A && A.ready && A.head) { A.head.updateWorldMatrix(true, false); _crw.copy(BROW_LOCAL); A.head.localToWorld(_crw); return [_crw.x, _crw.y, _crw.z]; } return [CHAIR.x, 1.05, CHAIR.z]; };
    const _om = new THREE.Matrix4(), _om2 = new THREE.Matrix4(), _os = new THREE.Vector3();
    function herBack(A) { if (A._back === undefined) { A._back = null; for (const n in A.bone) if (/^(mixamorig:?)?Spine02$/.test(n)) { A._back = A.bone[n]; break; } } return A._back; }
    whenReady(cast.amma, (A) => whenReady(spirits.oppress, (P) => {
      const bk = herBack(A); if (!bk || OPP_REF.m) return;
      const keep = {}; for (const k in A.acts) keep[k] = [A.acts[k].time, A.w[k]];
      const cur = A.cur, ft = A.filmT;
      put(A, CHAIR.x, CHAIR.z, CHAIR.ry); pose(A, 'wsit', OPP_REF_T); bk.updateWorldMatrix(true, false);
      put(P, OPP_AT.x, OPP_AT.z, CHAIR.ry, OPP_AT.y); P.group.rotation.x = OPP_TILT; P.group.updateWorldMatrix(true, false);
      OPP_REF.m = new THREE.Matrix4().copy(bk.matrixWorld).invert().multiply(P.group.matrixWorld);
      /* (her crown, read off the same seated rest: the highest point of the skin her head bone carries, in that bone's
         own frame) */
      const hb = A.head; A.group.updateWorldMatrix(true, true);
      if (hb) { let best = null; const v = new THREE.Vector3();
        for (const m of (A.lv[1] || [])) { if (!m.isSkinnedMesh || !m.geometry.attributes.skinIndex) continue; const bi = m.skeleton.bones.indexOf(hb); if (bi < 0) continue;
          const SI = m.geometry.attributes.skinIndex, SW = m.geometry.attributes.skinWeight;
          for (let i = 0; i < SI.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (SI.getComponent(i, k) === bi) w += SW.getComponent(i, k); if (w < 0.5) continue;
            m.getVertexPosition(i, v); m.localToWorld(v); if (!best || v.y > best.y) best = v.clone(); } }
        if (best) CROWN_LOCAL.copy(hb.worldToLocal(best)); else console.warn('p4amma: no skin on her head bone to read her crown from');
        if (best) { let brow = null;
          for (const m of (A.lv[1] || [])) { if (!m.isSkinnedMesh || !m.geometry.attributes.skinIndex) continue; const bi = m.skeleton.bones.indexOf(hb); if (bi < 0) continue;
            const SI = m.geometry.attributes.skinIndex, SW = m.geometry.attributes.skinWeight;
            for (let i = 0; i < SI.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (SI.getComponent(i, k) === bi) w += SW.getComponent(i, k); if (w < 0.5) continue;
              m.getVertexPosition(i, v); m.localToWorld(v); if (v.y < best.y - 0.09) continue; if (!brow || v.z > brow.z) brow = v.clone(); } }
          if (brow) BROW_LOCAL.copy(hb.worldToLocal(brow)); } }
      for (const k in A.acts) { A.acts[k].time = keep[k][0]; A.w[k] = keep[k][1]; A.acts[k].setEffectiveWeight(keep[k][1]); }
      A.cur = cur; A.filmT = ft; A.mixer.update(0);
    }));
    /* in play, every frame after the people are posed (play never moves it: the water does not, c_story.js) */
    function oppRidePlay() { const P = spirits.oppress; if (P && P.ready && P.group.visible) oppRide(P); }
    /* lay it on her back where she is posed now (its own take is its own: only its place and its turn are hers) */
    function oppRide(P = spirits.oppress) {
      const A = cast.amma, bk = A && A.ready ? herBack(A) : null;
      if (!P || !P.ready) return;
      if (!OPP_REF.m || !bk) { put(P, OPP_AT.x, OPP_AT.z, CHAIR.ry, OPP_AT.y); P.group.rotation.set(OPP_TILT, CHAIR.ry, 0); return; }
      bk.updateWorldMatrix(true, false);
      _om.multiplyMatrices(bk.matrixWorld, OPP_REF.m);
      const par = P.group.parent; if (par) { par.updateWorldMatrix(true, false); _om2.copy(par.matrixWorld).invert(); _om.premultiply(_om2); }
      _om.decompose(P.group.position, P.group.quaternion, _os);
    }
    /* APPA, her late husband, standing by his photograph, looking at her; still (his stand, its window its calmest);
       his turn of the head is to her, and once, if water is thrown at him, to the student */
    spirits.appa = spiritOf(mkPerson('p4appa', AT.appa.x, AT.appa.z, faceTo(AT.appa.x, AT.appa.z, CHAIR.x, CHAIR.z), { take: 'Idle_3', phase: 0.3, noBlob: true, skins: false }), SPIRIT.appa);
    /* THE HUNGRY ONES: one body, many of them (each its own clone; mirrored and sized a little apart so no two are one
       shape twice). Two wait in the corners from the start (by the kitchen, under the dining table: §4.2); the rest
       are the blessing's waves, hidden until they come */
    /* (sixteen: Chad, 18 Nov, the end of the blessing: "the green entities should swarm in the screen in dramatic numbers,
       filling the screen with many of them"; each a 15,799-triangle clone of one body, drawn in the vision only. The
       fight never has more than sixteen in the room at once: c_story.js freeBody) */
    const WANDER_N = 16;
    spirits.wander = [];
    for (let i = 0; i < WANDER_N; i++) {
      const P = mkPerson('p4wander', 0, 0, 0, { take: i % 2 ? 'creep' : 'crawl', phase: 0.13 * i, hidden: true, noBlob: true, skins: false, s: 0.94 + 0.03 * (i % 4) });
      P.slot = i; spirits.wander.push(spiritOf(P, SPIRIT.wander));
    }
    const CORNERS = [{ x: 5.95, z: 9.55, ry: -2.6 }, { x: 4.85, z: 6.65, ry: Math.PI }];   // the kitchen's far corner; under the dining table
    spirits.large = spiritOf(mkPerson('p4large', 0, 0, 0, { take: 'lumber', hidden: true, noBlob: true, skins: false }), SPIRIT.large);
    /* (19 Nov, Chad, R95/R96: with his sight shut "they can possibly keep it off all the way and not know what is going on and
       miss the entire climax"): IN THE FIGHT, WITH HIS SIGHT SHUT, THE GREEN ONES ARE FAINT DARK SHAPES. A twin of each of
       their meshes (the same geometry, the same skeleton) in the world's own layer, unlit: near black, a dim green at its
       edges so it reads in the dark room, and faint; written into the depth so a body's own layers (its rags) do not sum
       into a block. Hidden until the fight asks for them (c_story.js shadeTick), and gone the moment his sight opens (the
       vision draws them then, as themselves). Compiled under the curtain with everything else (compileAsync takes the
       hidden too) */
    const SHADE = { a: 0.38, col: 0x020504, rim: 0x2c5236 };
    const SHADE_OUT = /gl_FragColor\s*=\s*vec4\(\s*normalize\(\s*normal\s*\)\s*\*\s*0\.5\s*\+\s*0\.5\s*,\s*diffuseColor\.a\s*\);/;
    function shadeOf(P) {
      whenReady(P, () => {
        if (P.shade || !ctx.visionLayer) return;
        const U = { uShA: { value: 0 }, uShCol: { value: new THREE.Color(SHADE.col) }, uShRim: { value: new THREE.Color(SHADE.rim) } };
        const m = new THREE.MeshNormalMaterial({ side: THREE.FrontSide });
        m.transparent = true; m.depthWrite = true; m.fog = false; m.toneMapped = false;
        m.onBeforeCompile = (sh) => {
          Object.assign(sh.uniforms, U);
          const out = sh.fragmentShader.replace(SHADE_OUT, 'float shF = pow(1.0 - abs(normalize(normal).z), 2.0);\n  gl_FragColor = vec4(mix(uShCol, uShRim, shF), uShA * (0.6 + 0.4 * shF));');
          if (out === sh.fragmentShader) console.warn('e4c4: the green ones\' shade found no colour line to write (three changed?)');
          sh.fragmentShader = 'uniform vec3 uShCol, uShRim;\nuniform float uShA;\n' + out;
        };
        m.customProgramCacheKey = () => 'e4c4shade';
        const twins = [], list = [];
        P.model.traverse(o => { if (o.isMesh && !o.userData.__shade && o.layers.mask === (1 << ctx.visionLayer)) list.push(o); });
        for (const o of list) {
          let t;
          if (o.isSkinnedMesh) { t = new THREE.SkinnedMesh(o.geometry, m); t.bind(o.skeleton, o.bindMatrix); }
          else t = new THREE.Mesh(o.geometry, m);
          t.userData.__shade = true; t.frustumCulled = false; t.castShadow = false; t.receiveShadow = false; t.visible = false;
          t.position.copy(o.position); t.quaternion.copy(o.quaternion); t.scale.copy(o.scale);
          o.parent.add(t); twins.push(t);
        }
        P.shade = { twins, u: U, on: false };
      });
      return P;
    }
    for (const P of spirits.wander) shadeOf(P);
    shadeOf(spirits.large);
    function spiritsHome() {
      whenReady(spirits.oppress, (P) => { oppRide(P); P.group.visible = true; P.alpha = 1; if (P.fx) P.fx.set('uAlpha', 1); rest(P, 0); });
      whenReady(spirits.appa, (P) => { put(P, AT.appa.x, AT.appa.z, faceTo(AT.appa.x, AT.appa.z, CHAIR.x, CHAIR.z)); P.group.visible = true; P.alpha = 1; if (P.fx) P.fx.set('uAlpha', 1); rest(P, 0); });
      spirits.wander.forEach((P, i) => whenReady(P, (Q) => {
        const C = CORNERS[i]; Q.alpha = 1; if (Q.fx) Q.fx.set('uAlpha', 1);
        /* (v35.0: the two that wait rock where they crouch, on a stretch of the crawl (P.win), until the fight wakes them (c_story.js shapeOf): their crawl went two metres across the floor and began again where it began, in one picture, every six seconds) */
        if (C) { put(Q, C.x, C.z, C.ry); Q.group.visible = true; Q.win = { crawl: [0.6 + 1.1 * i, 0.9, 3.4 - 0.5 * i] }; take(Q, 'crawl', 0); } else { Q.win = null; Q.group.visible = false; } }));
      whenReady(spirits.large, (P) => { P.group.visible = false; });
    }
    spiritsHome();
    /* HER GODDESS'S LIGHT: a dark blue glow laid over her altar (the shelf, its pictures, the lamp) in the vision only,
       twins of their own meshes (ctx.spiritAura): a light, never a figure. And GRANDMASTER PHO, in the vision, the one
       person in the room who stands in gold, faintly (gold is his alone: Chad, v25.5) */
    const auras = [], altarAuras = [];
    /* (a thing's twins are made once its model is in its group: stand() asked for the parse first, so its own handler,
       which puts the model in, has run before this one) */
    function auraOn(key, look) {
      const groups = things[key] || []; if (!groups.length || !have(key)) return;
      parseOnce(key).then(() => { if (!alive) return; for (const g of groups) { const a = ctx.spiritAura ? ctx.spiritAura(g, look) : null; if (a) { auras.push(a); altarAuras.push(a); } } }, () => {});
    }
    for (const k of ['w4prayershelf', 'w4vilakku']) auraOn(k, SPIRIT.altar);
    /* (R62, Chad, 18 Nov evening: "when spirit vision is turned on, make the holy water bowl silohuette in a golden glow too
       so player can more easily find it to reload the water"): Grandmaster Pho's large bowl, where the water is dipped
       again, in gold through the vision (gold is his alone, v25.5, and this is his bowl); its glow's twins ride the bowl
       wherever it is set (his stool, R53). Not one of the altar's lights (they follow her lamp). (R141, 21 Nov: the water
       never runs out now and nothing is filled there; the glow stays, his blessed water, and nothing says it refills) */
    { const groups = things.w4bigbowl || [];
      if (groups.length && have('w4bigbowl')) parseOnce('w4bigbowl').then(() => { if (!alive) return;
        for (const g of groups) { const a = ctx.spiritAura ? ctx.spiritAura(g, SPIRIT.bowl) : null; if (a) auras.push(a); } }, () => {}); }
    for (const P of [cast.pho, cast.phoB]) whenReady(P, (Q) => { const a = ctx.spiritAura ? ctx.spiritAura(Q.model, SPIRIT.pho) : null; if (a) { auras.push(a); Q.aura = a; } });

    /* WHAT THE WATER CAN REACH (the engine raycasts the lens's line into stage.shootables()): a sphere round each
       spirit's middle, drawn by nobody (its material is never drawn) and on the world's layer, where the ray looks.
       A skinned body is not raycast (its every point skinned on the processor, every shot) */
    const hitGeo = new THREE.SphereGeometry(1, 12, 8), hitMat = new THREE.MeshBasicMaterial({ visible: false });
    owned.push(hitGeo); mats.push(hitMat);
    function hitBall(P, r, up) { const m = new THREE.Mesh(hitGeo, hitMat); m.scale.setScalar(r); m.visible = false; m.userData.up = up; m.name = 'hit:' + P.key; world.add(m); P.hit = m; return m; }
    /* (18 Nov, Chad: "make the aoe of the water flicking bigger": the green ones' spheres 0.5 m where they were 0.36, the
       large one's 0.72 where it was 0.55, and every green one near the flick's line is reached too: c_story.js onShot.
       Appa's and the one on her back's stay as they were: a flick reaches him only when it is aimed at him) */
    hitBall(spirits.oppress, 0.32, 0.25); hitBall(spirits.appa, 0.36, 1.0); hitBall(spirits.large, 0.72, 1.05);
    for (const P of spirits.wander) hitBall(P, 0.5, 0.22);
    const _hp = new THREE.Vector3();
    function hitsTick() {
      for (const P of [spirits.oppress, spirits.appa, spirits.large].concat(spirits.wander)) { const m = P.hit; if (!m) continue;
        const on = !!(P.ready && P.group.visible && !(P.gone));
        m.visible = on; if (!on) continue;
        if (P.hips) { P.hips.getWorldPosition(_hp); m.position.set(_hp.x, _hp.y + (P === spirits.appa ? 0.2 : 0.05), _hp.z); }
        else m.position.set(P.group.position.x, P.group.position.y + m.userData.up, P.group.position.z); }
    }
    /* ================================================================ THE STORY IN PLAY (the plan's §4.1 to §4.3)
       Three phases, each its own receipt on the save (v7.3: the phase string is the only receipt):
         history  HISTORY FIRST: five sources (Ravi, Mala, the clinic's letters, the old photograph, Appa's), her one line
                  to him, and what he tells his teacher;
         sight    THE SIGHT: Spirit Vision opened at his teacher's word, the three presences looked at (aim and press),
                  closed again, and Grandmaster Pho's reading;
         bless    THE BLESSING: Mala lights her lamp, the room goes dark, he takes the holy water, and he KEEPS THE ROOM
                  through the chant (HOLD THE ROOM, the fifty-second seam) in three waves;
         kept     the room kept: the trance's film and the decision at the turning point.
       Nothing in it tests a finger's speed (Chad's rule of v24.12): the shapes are slow, the aim generous, and what is
       asked is discernment (not the husband, not the altar) and open and close (open to see, shut to breathe). */
    const W = DATA.words;
    const PHASES = ['history', 'sight', 'bless', 'kept'];
    const play = { run: 0, busy: false, learned: new Set(), spoke: false, told: false, peeked: false,
                   opened: false, looked: new Set(), closed: false, read: false,
                   water: false, why: false, briefed: false, fight: null, appaGone: false, nerveOut: false, held: 0, heat: 0, heatStep: 0,
                   lit: false, dark: 0, fanK: 1, fanTo: 1, scareAt: 0, scareSeed: 0, scared: new Set(), doorTo: -0.12, doorK: -0.12,
                   fogged: false, fogAt: 0, closeHold: 0, breathSaid: -99,
                   /* (R128, R129) the last shut and the strain it was made at; his teacher's two words on the strain, when last said */
                   sightWas: false, shutPeak: 0, restSaid: true, topArmed: true, topAt: -99, restAt: -99 };
    let decOpen = false;
    const live = (run) => alive && run === play.run;
    const HEAD_OF = (P, dy = 0.08, fb) => { if (P && P.ready && P.head && P.group.visible) { P.head.getWorldPosition(_pv); return { x: _pv.x, y: _pv.y + dy, z: _pv.z }; } return fb; };
    const AMMA_HEAD = () => HEAD_OF(cast.amma, 0.1, { x: CHAIR.x, y: 1.25, z: CHAIR.z });
    const PHO_HEAD = () => { const P = cast.phoB.group.visible ? cast.phoB : cast.pho; return HEAD_OF(P, 0.1, { x: P.group.position.x, y: P.group.visible && P === cast.phoB ? 1.8 : 1.3, z: P.group.position.z }); };
    const RAVI_HEAD = () => HEAD_OF(cast.ravi, 0.1, { x: cast.ravi.group.position.x, y: 1.75, z: cast.ravi.group.position.z });
    const MALA_HEAD = () => HEAD_OF(cast.mala, 0.1, { x: cast.mala.group.position.x, y: 1.62, z: cast.mala.group.position.z });
    /* the five sources' places, measured from the things themselves (c_props.js) */
    const FOLDER_AT = { x: 4.80, y: 0.80, z: 6.40 };
    const OLDPHOTO_AT = { x: ROOMS.dining.x0 + 0.481, y: 1.13, z: 5.89 };          // the picture's middle in its frame (c_props.js)
    const APPA_PHOTO_AT = { x: 0.62, y: 1.50, z: ROOMS.living.z1 - 0.03 };
    const SMALLBOWL_AT = { x: BOWL.x + 0.30, y: 0.04, z: BOWL.z - 0.12 };
    const LAMP_AT = { x: VILAKKU.x, y: 0.43, z: VILAKKU.z };
    /* Mala KNEELING at it (her kneel's right hand over its wick, measured: tools/probes/takepath.mjs ABS=1 kneelhold), and
       the stand she was built in, given back whenever the family goes home */
    const MALA_LAMP = { x: VILAKKU.x + 0.085, z: VILAKKU.z - 0.30 };
    const MALA_KNEEL = { take: 'kneelhold', win: { kneelhold: [2.5, 1.0, 6.0] } }, MALA_STAND = cast.mala.rest;

    /* ---------------------------------------------------------------- the receipts (§9 of the plan: the phase string)
       history: r m f o a (each source learned), k (her line heard), p (he opened his sight before he had listened);
       sight:   v (opened), l1 l2 l3 (each presence looked at);  bless: w (the water taken), x (the water thrown at Appa),
       y (R142: his teacher's why, heard to its end, before the water) */
    function mark() {
      const t = [...play.learned];
      if (play.spoke) t.push('k');
      if (play.peeked) t.push('p');
      if (play.opened) t.push('v');
      for (const c of play.looked) t.push('l' + c);
      if (play.water) t.push('w');
      if (play.appaGone) t.push('x');
      if (play.why) t.push('y');
      return t.join(',');
    }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'history', f = new Set(tag.split(',').filter(Boolean));
      return { p, learned: ['r', 'm', 'f', 'o', 'a'].filter(c => f.has(c)), spoke: f.has('k'), peeked: f.has('p'), opened: f.has('v'),
               looked: ['1', '2', '3'].filter(c => f.has('l' + c)), water: f.has('w'), appaGone: f.has('x'), why: f.has('y') };
    }
    /* (R137) where the one source not yet learned is: its anchor, as its tap is tested against */
    function HIST_LEFT() {
      const c = ['r', 'm', 'f', 'o', 'a'].find(k => !play.learned.has(k));
      return c === 'r' ? RAVI_HEAD() : c === 'm' ? MALA_HEAD() : c === 'f' ? FOLDER_AT : c === 'o' ? OLDPHOTO_AT : c === 'a' ? APPA_PHOTO_AT : null;
    }
    function setPhase(p, opts) { phase = p; if (kit) kit.setPhase(p + ':' + mark()); objectiveFor(p, opts); }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    function bank(note, s = 0, a = 0) {
      if (!kit || !note) return;
      const got = kit.getConduct ? kit.getConduct().notes : [];
      if (!got.includes(note)) kit.conduct({ note, s, a });
    }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7) */
    function objectiveFor(p, opts) {
      if (!kit) return;
      if (play.busy) return;                                   // a line is handing off: the order waits for it
      let o = null, wp = null;
      if (p === 'history') {
        /* (R137, Chad, 20 Nov: "it gets stuck on 4/5 and not able to trigger amma"): with one source left the order points
           at it, wherever it is (the waypoint, at the screen's edge when it is behind him: v19.2); the count says how many,
           the arrow says which (the others each wear their mark, but a mark is drawn only while its thing is on screen) */
        if (play.learned.size < 5) { o = W.objHistory.replace('{n}', String(play.learned.size)); if (play.learned.size === 4) wp = HIST_LEFT(); }
        else if (!play.spoke) { o = W.objAmma; wp = AMMA_HEAD(); }
        else if (!play.told) { o = W.objTell; wp = PHO_HEAD(); }
      } else if (p === 'sight') {
        if (!play.opened) o = W.objOpen;
        else if (play.looked.size < 3) o = W.objLook.replace('{n}', String(play.looked.size));
        else if (!play.closed) o = W.objClose;
      } else if (p === 'bless') {
        if (!play.water) { o = W.objWater; wp = SMALLBOWL_AT; }
        else if (play.fight && play.fight.on) o = play.fight.call === 'gold' ? W.objGold : W.objHold;
      }
      kit.objective(o, opts);
      kit.waypoint(wp);
      if (p === 'sight') urgeSight();
    }

    /* ---------------------------------------------------------------- a line said by one of them (v11.4: he talks
       from its own start and rests after it); `face`: the speaker turns his head to the lens while he says it */
    function say(name, P, face = true) {
      queueLine(name, () => { if (FACES44) FACES44.say(name); if (P) { talk(P, SECS[name] || 2.5); if (face) { gaze(P, 'lens', { reach: 0.6, secs: 0.8 }); after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null); }); } } });
    }
    /* (R101) his teacher's word to a peek in the history, "Not yet. First, we listen.": said at the NEXT PAUSE between
       lines, never behind the rest of what is queued (a source's lines run to twenty seconds and more; a word that late
       answers nothing), and a line already begun is never cut (one voice at a time, v5.30); the family's telling goes on
       after it. Never once he has begun telling his teacher what he heard: his teacher's answer (ph4h1) says it then */
    function peekLine() {
      if (heard.has('q4h3') || lineQ.some(q => q.name === 'q4h3')) return;
      say('ph4h2', cast.pho);
      lineQ.unshift(lineQ.pop(), { gap: 0.5 });
    }

    /* ---------------------------------------------------------------- THE LOOK (the flat lit by its tube; or dark)
       and every person at home: the family where they stand, Grandmaster Pho on his stool, his standing self hidden */
    let lookName = 'FLAT';
    function lookAt0(name, secs = 0) {
      lookName = name; if (kit) kit.daylight(PRESETS[name] || FLAT, secs);
      phoLook.level.value = name === 'DARK' ? 0.55 : 1; famLook(name, secs);
      tubeLevel(name === 'DARK' ? 0 : 1);
      if (name !== 'DARK') { play.fanTo = 1; }
    }
    function castHome() {
      cast.mala.rest = MALA_STAND;
      for (const k of ['amma', 'ravi', 'mala']) whenReady(cast[k], (P) => { put(P, P.home.x, P.home.z, P.home.ry); P.group.visible = true; gaze(P, null, { secs: 0.01 }); rest(P, 0); });
      whenReady(cast.pho, (P) => { put(P, P.home.x, P.home.z, P.home.ry); P.group.visible = true; gaze(P, null, { secs: 0.01 }); rest(P, 0); });
      whenReady(cast.phoB, (P) => { P.group.visible = false; });
      castSolid();
    }
    /* the people he cannot walk through: a column for each who stands (blockers() hands these boxes to the engine; they
       are moved in place, never replaced) */
    const castBlock = {};
    for (const k of ['ravi', 'mala', 'phoB']) castBlock[k] = new THREE.Box3(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0));
    function castSolid() { for (const k in castBlock) { const P = cast[k], b = castBlock[k], on = !!(P && P.group.visible), g = P.group.position, r = 0.32;
      b.min.set(g.x - r, on ? 0 : 60, g.z - r); b.max.set(g.x + r, on ? 1.5 : 61, g.z + r); } }
    for (const k in castBlock) whenReady(cast[k], castSolid);

    /* ================================================================ PLAY I · HISTORY FIRST (§4.1) */
    const WARM_HISTORY = ['ph4h0', 'rv4h1', 'rv4h2', 'ml4h1', 'q4h1', 'ml4h2', 'ml4h3', 'q4h2', 'am4h1', 'q4h3', 'ph4h1', 'ph4h2',
                          'u4tubetick', 'u4fanslow', 'u4doorease', 'u4breath', 'u4fog', 'u4sting', 'u4tile', 'u4tile2',
                          'u4os1', 'u4os2', 'u4os3', 'u4os4', 'u4os5', 'u4os6'];
    function historyBegin(R, fresh) {
      lookAt0('FLAT'); castHome(); spiritsHome();
      play.learned = new Set(R.learned); play.spoke = R.spoke; play.peeked = R.peeked; play.told = false;
      setPhase('history', { complete: false });
      if (warmSounds) warmSounds(WARM_HISTORY);
      const run = play.run;
      if (fresh || !play.learned.size) after(1.4, () => { if (!live(run) || phase !== 'history' || heard.has('ph4h0')) return;
        play.busy = true; say('ph4h0', cast.pho); queueFn(() => { play.busy = false; objectiveFor('history', { complete: false }); }); });
      scareArm();
    }
    /* one source: its lines, then the count goes up (and the order with it) */
    function learn(c, lines) {
      if (play.busy || play.learned.has(c) || phase !== 'history') return false;
      play.busy = true; if (kit) kit.waypoint(null);
      for (const [name, P, face] of lines) say(name, P, face !== false);
      queueFn(() => { play.learned.add(c); play.busy = false; saveMark(); objectiveFor('history');
        if (play.learned.size === 5) { const run = play.run; after(0.6, () => { if (live(run)) objectiveFor('history', { complete: false }); }); } });
      return true;
    }
    /* the clinic's letter, read: its words on the screen while he thinks his line */
    function readLetters() {
      if (!learn('f', [['q4h1', null]])) return false;
      if (kit && kit.captions) kit.captions([{ at: 0, end: 7.5, text: W.letter, sub: W.letterSub }]);
      return true;
    }
    /* the old photograph, looked at (R50, Chad, 18 Nov: "When looking at the old photo, i want the old photo to pop up in
       the middle of the screen in its full high resolution so that the player can actually see what it is, with a button
       to close it once the player is done seeing it."): the engine's window (kit.picture, the fifty-eighth seam) holds the
       photograph whole, drawn from its own file. Mala's first line ("That's Amma...") is begun as it opens and plays on
       under it; the window stands the chapter's clock still, so her second follows once he has closed it and her first is
       done. The count, the receipt and the order come after her lines, as they always did. Refused (no window), her two
       lines are said as they always were. `ar`: its shape until its bytes land (the file's own 1024 by 772) */
    function lookOld() {
      if (!learn('o', [['ml4h2', cast.mala], ['ml4h3', cast.mala]])) return false;
      runQueue();
      /* (R50: the picture at its master's own size, 1168 x 880, where the frame on the cabinet draws the 1024 copy) */
      if (kit && kit.picture) kit.picture('w4t_oldphotofull', { ar: 1168 / 880 });
      return true;
    }
    /* Amma, to him, quietly: her head turns to him, not to her teacher */
    function ammaSpeaks() {
      if (play.busy || play.spoke || play.learned.size < 5) return false;
      play.busy = true; if (kit) kit.waypoint(null);
      whenReady(cast.amma, (P) => gaze(P, 'lens', { reach: 0.9, secs: 1.4 }));
      queueGap(1.2);
      queueLine('am4h1', () => talk(cast.amma, SECS.am4h1 || 1.8));
      queueGap(0.8);
      queueFn(() => { play.spoke = true; play.busy = false; saveMark(); objectiveFor('history');
        const run = play.run; after(2.5, () => { if (live(run)) whenReady(cast.amma, (P) => gaze(P, null, { secs: 1.6 })); }); });
      return true;
    }
    /* what he tells his teacher, and his answer: the phase is complete */
    function tellPho() {
      if (play.busy || !play.spoke || play.told) return false;
      play.busy = true; if (kit) kit.waypoint(null);
      /* (he looked before he listened: no receipt for listening first; history before conclusions is the lesson) */
      say('q4h3', null);
      say('ph4h1', cast.pho);
      queueFn(() => { play.told = true; play.busy = false;
        if (!play.peeked) bank(W.noteHistory, 0, 3);
        if (kit) kit.objective(null);
        const run = play.run; after(1.6, () => { if (live(run)) sightBegin(readMark('sight:' + mark()), true); }); });
      return true;
    }

    /* ---------------------------------------------------------------- THE HOUSE WHILE HE LISTENS (§4.1: horror,
       never cheap; a seeded stream on the chapter clock, one at a time, never over a line; in the phases they fit) */
    const SCARE_SEED = 0x4c4d;
    function scareArm() { play.scareAt = dayClock.t + 9; }
    function scareRnd() { play.scareSeed = (play.scareSeed * 1103515245 + 12345) >>> 0; return (play.scareSeed >>> 8) / 16777216; }
    function scareTick() {
      if ((phase !== 'history' && phase !== 'sight') || play.busy || dayClock.t < play.scareAt || dayClock.t < speak.until) return;
      const near = Math.hypot(yaw.position.x - CHAIR.x, yaw.position.z - CHAIR.z) < 1.7;
      const pool = ['tube', 'fan', 'ecg'].concat(play.scared.has('door') ? [] : ['door']).concat(near ? ['breath', 'breath'] : []);
      const k = pool[Math.floor(scareRnd() * pool.length)];
      play.scareAt = dayClock.t + 10 + scareRnd() * 8;
      play.scared.add(k);
      if (k === 'tube') { fx('u4tubetick', 0.55, panOf(TUBE_AT)); tubeFlicker(); }
      else if (k === 'fan') { fx('u4fanslow', 0.6, panOf(FAN_AT)); play.fanTo = 0.25; const run = play.run; after(1.3, () => { if (live(run) && phase !== 'bless') play.fanTo = 1; }); }
      else if (k === 'door') { fx('u4doorease', 0.6, panOf(BED3_DOOR)); play.doorTo = -0.34; }
      else if (k === 'breath') { fx('u4breath', 0.7, 0); if (kit && kit.chill) { kit.chill(0.35, { secs: 0.5 }); const run = play.run; after(2.2, () => { if (live(run) && kit) kit.chill(0, { secs: 1.2 }); }); } }
      else if (k === 'ecg') { if (kit && kit.pulse && !visOpen()) { kit.pulse({ erratic: 0.8, secs: 0.3 }); const run = play.run; after(1.6, () => { if (live(run) && kit && !visOpen()) kit.pulse({ erratic: 0, secs: 1.2 }); }); } }
    }
    /* where the sounds come from (panned by the lens's own heading) */
    const TUBE_AT = { x: 0.2, z: 3.6 }, FAN_AT = { x: 1.0, z: 2.4 }, BED3_DOOR = { x: ROOMS.living.x0, z: (DOOR_BED3.z0 + DOOR_BED3.z1) / 2 };
    function panOf(p) { const a = Math.atan2(-(p.x - yaw.position.x), -(p.z - yaw.position.z)), d = angTo(yaw.rotation.y, a); return Math.max(-0.8, Math.min(0.8, -Math.sin(d))); }
    /* the tube's own light: its emissive tube, and the room's key dipped with it */
    const tubeMats = [];
    if (have('w4tubelight')) parseOnce('w4tubelight').then(() => { for (const g of (things.w4tubelight || []).slice(0, 1)) g.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) if (m.emissive) { tubeMats.push(m); m.userData.e0 = m.emissiveIntensity; if (m.emissive.getHex() === 0) { m.emissive.set(0xeaf2ff); m.emissiveIntensity = 0.0; m.userData.e0 = 0.0; } } }); }, () => {});
    let tubeK = 1; function tubeLevel(k) { tubeK = k; for (const m of tubeMats) m.emissiveIntensity = (m.userData.e0 || 0) * k; }
    tube9 = () => tubeK;      // (v35.0: the modelled flat's light goes by the tube itself: a flicker, the blessing)
    function tubeFlicker() {
      const run = play.run, base = PRESETS[lookName] || FLAT;
      const dip = Object.assign({}, base, { key: [base.key[0], base.key[1] * 0.45, base.key[2], base.key[3], base.key[4]], hemi: [base.hemi[0], base.hemi[1], base.hemi[2] * 0.6] });
      const step = (t, f) => after(t, () => { if (live(run) && phase !== 'bless' && phase !== 'kept') f(); });
      step(0, () => { if (kit) kit.daylight(dip, 0.03); tubeLevel(0.2); });
      step(0.09, () => { if (kit) kit.daylight(base, 0.03); tubeLevel(1); });
      step(0.21, () => { if (kit) kit.daylight(dip, 0.03); tubeLevel(0.2); });
      step(0.28, () => { if (kit) kit.daylight(base, 0.05); tubeLevel(1); });
    }
    /* THE FAN (the hugger over the living room turns; the dining room's too) */
    let fanSpin = 0;
    function fanTick(wdt) {
      play.fanK += (play.fanTo - play.fanK) * Math.min(1, wdt * (play.fanTo < play.fanK ? 1.6 : 0.8));
      fanSpin += wdt * 7.5 * play.fanK;
      for (const g of things.w4hugger || []) { const m = g.userData.model; if (m) m.rotation.y = fanSpin; }
    }
    /* bedroom 3's door, a hand's width further each time it is asked (its pivot is doorLeaves[5]) */
    function doorTick(wdt) { const D = doorLeaves[5]; if (!D) return; play.doorK += (play.doorTo - play.doorK) * Math.min(1, wdt * 0.6); D.pivot.rotation.y = D.shut + play.doorK; }
    /* APPA'S PHOTOGRAPH: stood before long, its glass fogs for a moment and clears (once; §4.1) */
    const fogMat = new THREE.MeshBasicMaterial({ color: 0xe8eef2, transparent: true, opacity: 0, depthWrite: false });
    const fogPane = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.36), fogMat);
    fogPane.position.set(0.62, 1.50, ROOMS.living.z1 - 0.004 - 0.023); fogPane.rotation.y = Math.PI; fogPane.renderOrder = 3; world.add(fogPane);
    owned.push(fogPane.geometry); mats.push(fogMat);
    let fogK = 0, fogTo = 0;
    function fogTick(wdt) {
      if (phase === 'history' && !play.fogged && !play.busy) {
        const d = Math.hypot(yaw.position.x - APPA_PHOTO_AT.x, yaw.position.z - APPA_PHOTO_AT.z);
        play.fogAt = d < 1.6 ? play.fogAt + wdt : 0;
        if (play.fogAt > 3.5) { play.fogged = true; fogTo = 0.55; fx('u4fog', 0.6, panOf(APPA_PHOTO_AT)); const run = play.run; after(1.8, () => { if (live(run)) fogTo = 0; }); }
      }
      fogK += (fogTo - fogK) * Math.min(1, wdt * (fogTo > fogK ? 1.4 : 0.7)); fogMat.opacity = fogK; fogPane.visible = fogK > 0.01;
    }

    /* ================================================================ SPIRIT VISION'S PRICE (§4.2, §4.3)
       His heart climbs while his sight is open and settles while it is shut: past its limit the picture throbs and his
       nerve (Sanity) drains. Open to see; shut to breathe (chapter 3's teaching, with a price). If his nerve runs low,
       his teacher closes his sight for him for a few seconds ("I am closing your Spirit Vision. Breathe."): every timed phase has a failure state
       that ends it, and nothing soft-locks (v7.4) */
    /* (19 Nov, Chad, R95/R96: "the game tells the player to close their spirit vision for no apparent reason", and once it is
       shut "the player does not know when to turn it back on": the strain is DRAWN, the ring on the eye (the fifty-ninth
       seam), and the eye asks again only once the ring is empty. Shut at the red mark, the ring empties in 2.4 s, as his
       teacher's "Now open it again" is said (ph4b6, 1.8 s in): at 1/9 a second it took 7.6 s, and the eye had asked him to
       open after 3 with the heart still half up: the two asks had no reason a player could see) */
    const HEAT = { up: 1 / 32, down: 1 / 2.8, drain: 1.4, floor: 15, low: 26 };
    const STRAIN_WARN = 0.85, STRAIN_EMPTY = 0.02;     // (the ring red from here, and the eye asking to close; the ring read empty)
    const sanityNow = () => { const v = kit && kit.stat ? kit.stat('sanity') : null; return Number.isFinite(v) ? v : 100; };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    /* (R131) THE CLIMAX: from the rush (the many green ones at once) through his call, the amulet's whole moment and the
       golden water, to the fight's end */
    const climaxNow = () => !!(play.fight && play.fight.on && play.fight.call);
    const CLIMAX = { cap: 0.7, wait: 2.5 };
    function heatTick(wdt) {
      if (!kit || !kit.vision) return;
      const v = kit.vision(); if (!v) return;
      const open = v.on && !play.closeHold;
      /* (R128, R129) the frame he shuts it, and the strain it was shut at (his teacher's "When you feel better" is for a shut
         with strain in it, once its ring has emptied); "You're losing control" said again only once the ring has left the red */
      if (play.sightWas && !open) { play.shutPeak = play.heat; play.restSaid = false; }
      if (!open || play.heat < STRAIN_WARN) play.topArmed = true;
      play.sightWas = open;
      const h0 = play.heat, climax = climaxNow();
      play.heat = Math.max(0, Math.min(1.3, play.heat + (open ? HEAT.up : -HEAT.down) * wdt));
      /* (empowered, his heart is steadied: it never passes 0.7 while the golden water is his, so the swarm is fought with his
         sight open and nothing shuts it for him: R26. R131: so through the whole climax, his sight held open to the fight's
         end; over the mark as the climax begins, it comes down to it as fast as a shut sight's would) */
      if (climax) play.heat = h0 > CLIMAX.cap ? Math.max(CLIMAX.cap, h0 - HEAT.down * wdt) : Math.min(play.heat, CLIMAX.cap);
      const step = play.heat >= 1 ? 3 : play.heat >= 0.75 ? 2 : play.heat >= 0.45 ? 1 : 0;
      if (open && step !== play.heatStep) {
        play.heatStep = step;
        if (kit.pulse) kit.pulse(step === 3 ? { bpm: 168, secs: 1.2, erratic: 0.5 } : step === 2 ? { bpm: 148, secs: 2 } : step === 1 ? { bpm: 132, secs: 2.5 } : { bpm: 118, secs: 2.4 });
        if (kit.smear) kit.smear(step === 3 ? 0.45 : 0, { secs: 0.6 });
      } else if (!open && play.heatStep) { play.heatStep = 0; if (kit.smear) kit.smear(0, { secs: 0.8 }); }
      if (open && play.heat >= 1 && !climax && getState() === 'play') {
        const room = sanityNow() - HEAT.floor;
        if (room > 0) kit.award('sanity', -Math.min(room, HEAT.drain * wdt), { minigame: true });
      }
      /* (shut for him only when his heart is PAST ITS LIMIT and his nerve low: 18 Nov, played by a finger, a fight that had
         cost him his nerve (the shapes that reach him take it too) shut his sight the instant he opened it, every time, and
         he could never see the room again. Held shut, his heart cools (5.5 s of HEAT.down), so he has some seconds of sight
         before it is past its limit again) */
      if (open && play.heat >= 1 && sanityNow() < HEAT.low && !play.closeHold && !play.busy && !climax && (phase === 'sight' || phase === 'bless')) nerveOut();
      if (play.closeHold && (play.closeHold -= wdt) <= 0) { play.closeHold = 0; kit.vision(null); }
      /* the ring on the eye: his heart's strain as it is (R96); gone once the fight is done */
      if (kit.visionStrain) kit.visionStrain(phase === 'kept' ? null : Math.min(1, play.heat), { warn: STRAIN_WARN });
    }
    /* "I am closing your Spirit Vision. Breathe." His sight shut for him and held shut for a few seconds; a price on the card (§4.3) */
    function nerveOut() {
      if (!kit || !kit.vision) return;
      kit.vision(false); kit.vision({ r: 0, moving: false }); play.closeHold = 5.5;
      play.nerveOut = true; bank(W.noteNerve, -4, 0);
      /* (his word the first time, and in the blessing at most once in 30 s: shut again later, the sight's own closing sound
         says it; 18 Nov) */
      const now = wallNow();
      if (!heard.has('ph4b1') || (phase === 'bless' && now - play.breathSaid > 30)) { play.breathSaid = now;
        phoSpeaks('ph4b1', () => talk(cast.phoB.group.visible ? cast.phoB : cast.pho, SECS.ph4b1 || 2)); }
    }

    /* ================================================================ PLAY II · THE SIGHT (§4.2) */
    const WARM_SIGHT = ['ph4s0', 'q4s1', 'q4s2', 'q4s3', 'ph4s1', 'ph4s2', 'ph4s3', 'ph4s4', 'u4sting', 'u4vison', 'u4visbed', 'u4heart',
                        'ph4b1', 'ph4b8', 'ph4b9'];                          // (his teacher on the strain, said in the sight too: R128, R129)
    function sightBegin(R, fresh) {
      lookAt0('FLAT'); castHome(); spiritsHome();
      play.learned = new Set(['r', 'm', 'f', 'o', 'a']); play.spoke = true; play.told = true; play.peeked = R.peeked;
      play.opened = R.opened; play.looked = new Set(R.looked); play.closed = false; play.read = false;
      setPhase('sight', { complete: false });
      if (warmSounds) warmSounds(WARM_SIGHT);
      const run = play.run;
      if (fresh || !play.opened) { play.busy = true;
        after(fresh ? 0.4 : 1.2, () => { if (!live(run)) return; say('ph4s0', cast.pho);
          queueFn(() => { play.busy = false;
            /* (opened while he was still speaking: "Now open your Spirit Vision" is pressed the moment it is heard, and
               onVision lets a switch pass under his line; left there, the order said "Open" over an open sight and the
               spirits could not be looked at until he shut it and opened it again. Build 21, found in the lab) */
            if (visOpen() && !play.opened) { play.opened = true; saveMark(); }
            objectiveFor('sight', { complete: false }); if (kit && kit.visionUrge && !visOpen()) kit.visionUrge(true); }); }); }
      else objectiveFor('sight', { complete: false });
    }
    /* the engine tells the stage every time he opens or shuts his sight (stage.onVision) */
    function onVision(on) {
      /* (in the fight the eye button's ask is worked out again on the next frame, from his sight as it now is: urgeTick) */
      if (play.fight && play.fight.on) { play.fight.urge = null;
        /* (R96) the first time he shuts it himself in the fight: "Good. Breathe. Now open it again. They are still coming." */
        if (!on && !play.fight.shutSaid && play.fight.call !== 'shown') play.fight.shutWant = true; }
      else if (kit && kit.visionUrge) kit.visionUrge(false);
      if (on && (phase === 'history' || phase === 'sight')) oppressLooks();
      /* (Chad, 19 Nov, R100/R101, "Do #3 only": opening his sight during the history cost him the card's note with nobody
         saying why; the first time, his teacher stops him once. Nothing is shut for him: the note stays the price. Once a
         run: the save's `p` mark keeps it from coming again after a Continue) */
      if (phase === 'history' && on && !play.peeked) { play.peeked = true; saveMark(); peekLine(); }
      if (phase === 'sight' && !play.busy) {
        if (on && !play.opened) { play.opened = true; saveMark(); const run = play.run; after(1.4, () => { if (live(run)) objectiveFor('sight'); }); }
        else if (!on && play.opened && play.looked.size >= 3 && !play.closed) { play.closed = true; readingBegin(); }
      }
      if (phase === 'sight' && !play.busy) urgeSight();
    }
    /* THE EYE BUTTON ASKS (Chad, 18 Nov: "When the game wants to prompt the user to enter or exit spirit vision, there also
       should be a different set of glow colour pulsating effect on the spirit vision icon so that the player clearly knows
       what to do"): in the sight, OPEN while there is something left to look at and his sight is shut, CLOSE once all three
       are seen and it is still open (the order says the same); nothing while a line hands off */
    function urgeSight() {
      if (!kit || !kit.visionUrge || phase !== 'sight') return;
      const open = visOpen();
      kit.visionUrge(!play.opened || play.looked.size < 3 ? (open ? false : 'open') : (!play.closed && open ? 'close' : false));
    }
    /* as the wave reaches it, the one on her back turns its head and looks at him: his heart kicks, a low sting
       (once a phase: the first time the wave finds it) */
    let oppLooked = '';
    function oppressLooks() {
      if (oppLooked === phase) return; oppLooked = phase;
      const run = play.run;
      after(0.55, () => { if (!live(run)) return;
        whenReady(spirits.oppress, (P) => { span(P, 'oturn', 0, 2.2, 1.4, { hold: 0.35, holdSecs: 3 }); gaze(P, 'lens', { reach: 1.1, secs: 0.6 }); });
        fx('u4sting', 0.8, panOf(CHAIR));
        if (kit && kit.pulse) kit.pulse({ bpm: 150, secs: 0.4, erratic: 0.3 });
        after(4.5, () => { if (!live(run)) return; whenReady(spirits.oppress, (P) => { gaze(P, null, { secs: 1.5 }); rest(P, 1.2); }); }); });
    }
    /* each presence, looked at by aiming at it and pressing (pressAim: the twenty-eighth seam) */
    function lookPresence(c, line) {
      if (play.busy || play.looked.has(c) || !visOpen()) return false;
      play.busy = true;
      say(line, null);
      queueFn(() => { play.looked.add(c); play.busy = false; saveMark(); objectiveFor('sight');
        if (play.looked.size >= 3) { play.busy = true; say('ph4s1', cast.pho); queueFn(() => { play.busy = false; objectiveFor('sight'); if (!visOpen() && !play.closed) { play.closed = true; readingBegin(); } }); } });
      return true;
    }
    /* his teacher's reading, in the case file's own words; then the blessing */
    function readingBegin() {
      if (play.read) return; play.read = true; play.busy = true;
      if (kit) kit.objective(null);
      const run = play.run;
      after(0.9, () => { if (!live(run)) return;
        say('ph4s2', cast.pho); say('ph4s3', cast.pho); say('ph4s4', cast.pho);
        queueFn(() => { play.busy = false; after(0.8, () => { if (live(run)) blessBegin(readMark('bless:' + mark()), true); }); }); });
    }

    /* ================================================================ PLAY III · THE BLESSING (§4.3) */
    const WARM_BLESS = ['ph4b0', 'ph4b1', 'ph4b2', 'u4match', 'u4tubedie', 'u4fanstop', 'u4tvdie', 'u4flick', 'u4patter', 'u4whisper',
                        'u4release', 'u4large', 'u4gaspf', 'u4gaspm', 'u4chill', 'u4husband', 'u4vison', 'u4visbed', 'u4heart',
                        /* (R142: why the green ones come for her, said in the dark before the holy water) */
                        'ph4k1', 'ph4k2', 'ph4k3', 'ph4k4',
                        'u4fightmus', 'u4fightloop', 'u4chant1', 'u4chant2',
                        /* (18 Nov: her cries, the surge, the call and the gold; every line of the fight's stakes) */
                        'u4ascream1', 'u4ascream2', 'u4ascream3', 'u4surge', 'u4goldcall', 'u4goldpower', 'u4goldflick', 'u4goldclear', 'u4sting',
                        'u4goldgather', 'u4goldhover', 'u4golddive', 'u4goldmerge',          /* (R110: the amulet's moment, every beat of it) */
                        'u4swglint', 'u4swbloom',                                            /* (R122: the swirl's own two) */
                        'ph4b3', 'ph4b4', 'ph4b5', 'ph4b6', 'ph4b7', 'ph4b8', 'ph4b9', 'q4f1', 'q4f2', 'ph4f1', 'q4f3', 'ph4f2', 'q4f4', 'ph4f3', 'rv4f1', 'ml4B2', 'rv4A2', 'u4visoff',
                        /* (18 Nov: the green ones' own voices) */
                        'u4sv1', 'u4sv2', 'u4sv3', 'u4sv4', 'u4sv5', 'u4svL'];
    function blessBegin(R, fresh) {
      play.learned = new Set(['r', 'm', 'f', 'o', 'a']); play.spoke = true; play.told = true; play.opened = true; play.looked = new Set(['1', '2', '3']);
      play.closed = true; play.read = true; play.peeked = R.peeked; play.water = R.water; play.appaGone = R.appaGone;
      play.why = R.why || R.water;                                         // (R142: the water is taken only after his why)
      if (warmSounds) warmSounds(WARM_BLESS);
      if (kit && kit.vision) kit.vision(false);
      const run = play.run;
      if (fresh) {
        /* the change of places in the black (v16.1: a scene change happens in the black): Grandmaster Pho up from his
           stool and behind her chair; the order waits for Mala's lamp, the room going dark and his teacher's why (R142) */
        play.busy = true; setPhase('bless', { complete: false }); if (kit) kit.fade(1, 0.5);
        after(0.6, () => { if (!live(run)) return; blessStage(); if (kit) kit.fade(0, 0.7);
          after(0.9, () => { if (!live(run)) return; say('ph4b0', cast.phoB);
            queueFn(() => { lightLamp(() => { if (!live(run)) return; roomDies(() => { if (!live(run)) return;
              whyLines(run, () => { play.busy = false; objectiveFor('bless'); }); }); }); }); }); });
      } else {
        /* (R142) a Continue before the water whose save never heard his teacher's why to its end hears it now, in the dark,
           and then the order; with the water taken (the fight's start, and every Retry of it) it is never said again */
        const why = !play.water && !play.why;
        if (why) play.busy = true;
        blessStage(); lampLit(true); roomDark(true); setPhase('bless', { complete: false });
        if (play.water) { giveWater(true); after(0.8, () => { if (live(run)) briefFight(); }); }
        else if (why) after(0.9, () => { if (!live(run)) return; whyLines(run, () => { play.busy = false; objectiveFor('bless'); }); });
      }
    }
    /* WHY THEY COME FOR HER (R142, Chad, 21 Nov: "I want grandmaster pho to give more context and explanation on why the green
       spirits are going after amma. It is because over the many years of serving as Kali medium, Amma has helped many people
       and involved herself in the karma of many people. After helping these people, sometimes their karmic creditors will go
       after amma instead, as there are still unresolved karmic debt. Pho should explain all this clearly, directly,
       straightforwardly through his voicelines. This should be explained at the most appropriate time before the holy water
       fight starts."): in the dark, her lamp lit and the room died, before the holy water is taken, his teacher says it in
       four lines, one at a time off the queue, looking at him; heard to its end it is the receipt y (a Continue before the
       water says it again only if it was not), and the order comes after it */
    function whyLines(run, done) {
      for (const k of ['ph4k1', 'ph4k2', 'ph4k3', 'ph4k4']) say(k, cast.phoB);
      queueFn(() => { if (!live(run)) return; play.why = true; saveMark(); done(); });
    }
    /* who stands where for the blessing */
    function blessStage() {
      lookAt0('FLAT');
      castHome();
      bowlsOnStool(true);                                                  // (R53: on his stool, in the black)
      whenReady(cast.pho, (P) => { P.group.visible = false; });
      whenReady(cast.phoB, (P) => { put(P, P.home.x, P.home.z, P.home.ry); P.group.visible = true; rest(P, 0); });
      /* Mala kneeling at her mother's lamp, to light it and to keep it through the night (18 Nov: she was sent to the lamp
         from the fan in full view and back again, and her lighting take, made for a lamp at head height, lit a floor lamp
         at 1.6 m); Ravi by the fan */
      whenReady(cast.mala, (P) => { put(P, MALA_LAMP.x, MALA_LAMP.z, 0); P.rest = MALA_KNEEL; rest(P, 0); });
      spiritsHome();
      /* Appa stands between his family and the dark (§4.3) */
      whenReady(spirits.appa, (P) => { if (play.appaGone) { P.group.visible = false; P.gone = true; return; } put(P, APPA_GUARD.x, APPA_GUARD.z, faceTo(APPA_GUARD.x, APPA_GUARD.z, CHAIR.x, CHAIR.z + 1.2)); });
      castSolid();
    }
    const APPA_GUARD = { x: 1.72, z: 2.85 };
    /* MALA LIGHTS HER MOTHER'S LAMP: she goes to it, lights its wick, and its flame takes; in the vision the altar's glow
       brightens a little */
    function lightLamp(done) {
      const run = play.run;
      /* (she kneels there already, placed in the black: the match, the flame taking under her hands, and the room goes) */
      after(0.6, () => { if (!live(run)) return; fx('u4match', 0.7, panOf(LAMP_AT)); });
      after(1.1, () => { if (!live(run)) return; lampLit(false); });
      after(2.8, () => { if (!live(run)) return; if (done) done(); });
    }
    /* the lamp's flame: three small flames on its top dish, additive, flickering on the chapter's clock */
    const flameTex = (() => { const [c, x] = cnv(64); const g = x.createRadialGradient(32, 40, 2, 32, 36, 30);
      g.addColorStop(0, 'rgba(255,248,210,1)'); g.addColorStop(0.35, 'rgba(255,190,80,0.85)'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    const flameMat = new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff });
    mats.push(flameMat);
    const flames = [0, 1, 2].map(i => { const s = new THREE.Sprite(flameMat); const a = i * 2.094; s.position.set(LAMP_AT.x + Math.cos(a) * 0.055, LAMP_AT.y + 0.03, LAMP_AT.z + Math.sin(a) * 0.055); s.scale.set(0.035, 0.06, 1); s.visible = false; world.add(s); return s; });
    let lampK = 0, lampTo = 0;
    function lampLit(now) { lampTo = 1; if (now) lampK = 1; }
    function lampTick(wdt, t) {
      famTick(wdt);
      lampK += (lampTo - lampK) * Math.min(1, wdt * 1.2);
      for (let i = 0; i < flames.length; i++) { const f = flames[i]; f.visible = lampK > 0.02; if (!f.visible) continue;
        const fl = 0.85 + 0.15 * Math.sin(t * 13 + i * 2) + 0.08 * Math.sin(t * 31 + i);
        f.scale.set(0.034 * lampK * fl, 0.062 * lampK * (0.9 + 0.2 * Math.sin(t * 9 + i * 3)), 1); }
      for (const a of altarAuras) if (a.set) a.set('uFill', SPIRIT.altar.fill + 0.05 * lampK);   // (her lamp lit: her goddess's light a little brighter)
    }
    /* THE ROOM TURNS: the tube light dies, the fan stops, the TV dies; the lamp and the estate through the grilles are
       all the light there is (the DARK look). A beat of near black first, where Mala goes back to her brother */
    function roomDies(done) {
      const run = play.run;
      fx('u4tubedie', 0.75, panOf(TUBE_AT)); tubeFlicker();
      after(0.5, () => { if (!live(run)) return; fx('u4fanstop', 0.6, panOf(FAN_AT)); play.fanTo = 0; });
      after(1.1, () => { if (!live(run)) return; fx('u4tvdie', 0.5, panOf({ x: ROOMS.living.x0 + 0.3, z: 1.92 })); roomDark(false); });
      after(3.2, () => { if (!live(run)) return; if (done) done(); });
    }
    function roomDark(now) {
      lookName = 'DARK'; if (kit) kit.daylight(DARK, now ? 0 : 1.6); tubeLevel(0);
      play.fanTo = 0; if (now) play.fanK = 0;
      phoLook.level.value = 0.55; famLook('DARK', now ? 0 : 1.6);
    }
    /* THE HOLY WATER: the small silver bowl by his teacher's large one; taken, it is his (ITEM UNLOCKED, rare) */
    const bowlOnFloor = stand('w4waterbowl', SMALLBOWL_AT.x, 0, SMALLBOWL_AT.z, 0.4, { lift: 3 });
    /* THE BOWLS ON HIS STOOL (Chad, 18 Nov evening, R53: "place the holy water bowl, and the water recharge bowl on top of the
       red chair, so it is easier to access for the player"): from the blessing on, when Grandmaster Pho has left his red
       stool for her chair, both bowls stand on it, its seat 0.445 m up, where they were on the floor at its foot: his large
       bowl on the seat's middle, and the small silver one resting in its water, its rim over the water (the seat is some
       0.29 m across, the large bowl 0.33 and the small 0.155: the two cannot stand side by side on it). Moved in the black
       (blessStage), put back on the floor for the history and the sight (storyReset); the order's mark and the press on the
       small bowl follow them, and the large bowl's column on the floor goes up with it. (R141: nothing is filled again from
       the large one now; it stands there as his bowl, gold through the vision: R62) */
    const SMALLBOWL_FLOOR = Object.assign({}, SMALLBOWL_AT);
    let waterLast = null;                                                // (R58: the water offered only in the blessing, once taken)
    const BOWLS_UP = { x: STOOL.x, z: STOOL.z, y: STOOL_TOP, small: { dx: 0.03, dz: -0.035, y: 0.097 } };
    function bowlsOnStool(up) {
      const big = (things.w4bigbowl || [])[0], hs = STORY_SPOTS.find(h => h.id === 'water');
      if (up) {
        Object.assign(SMALLBOWL_AT, { x: BOWLS_UP.x + BOWLS_UP.small.dx, y: BOWLS_UP.y + BOWLS_UP.small.y + 0.04, z: BOWLS_UP.z + BOWLS_UP.small.dz });
        if (big) big.position.set(BOWLS_UP.x, BOWLS_UP.y, BOWLS_UP.z);
        bowlOnFloor.position.set(BOWLS_UP.x + BOWLS_UP.small.dx, BOWLS_UP.y + BOWLS_UP.small.y, BOWLS_UP.z + BOWLS_UP.small.dz);
        if (bigBowlBox) bigBowlBox.set(new THREE.Vector3(0, 60, 0), new THREE.Vector3(0, 61, 0)); }
      else { Object.assign(SMALLBOWL_AT, SMALLBOWL_FLOOR);
        if (big) big.position.set(BOWL.x, 0, BOWL.z);
        bowlOnFloor.position.set(SMALLBOWL_FLOOR.x, 0, SMALLBOWL_FLOOR.z);
        if (bigBowlBox && bigBowlBox0) bigBowlBox.copy(bigBowlBox0); }
      if (hs) { hs.pos.x = SMALLBOWL_AT.x; hs.pos.z = SMALLBOWL_AT.z; hs.pos.y = up ? SMALLBOWL_AT.y + 0.12 : 0.3; }
    }
    const bowlHold = new THREE.Group();
    stand('w4waterbowl', 0, -0.035, 0, 0, { parent: bowlHold, lift: 3, near: true });
    bowlHold.scale.setScalar(0.62);
    if (kit && kit.weaponHold) kit.weaponHold(bowlHold, { pos: [-0.02, -0.075, -0.15], rot: [0.12, 0, 0] });
    function giveWater(now) {
      play.water = true; bowlOnFloor.visible = false;
      if (kit) { if (!kit.has('holywater') && !kit.equipped('holywater')) kit.give('holywater'); kit.equip('holywater'); kit.urge(null); }
      if (!now) saveMark();
    }
    function takeWater() {
      if (play.busy || play.water || phase !== 'bless') return false;
      /* (the order is done the moment the bowl is in his hands: 18 Nov, played by a finger, "Take the holy water" came back
         under the fight's brief after the splash, the order cleared nowhere: objectiveFor waits while play is busy) */
      play.busy = true; if (kit) { kit.waypoint(null); kit.objective(null); }
      giveWater(false);
      const run = play.run, go = () => { if (!live(run)) return; play.busy = false; briefFight(); };
      if (kit && kit.unlock && kit.unlock('holywater', { onClose: go })) return true;
      after(0.4, go); return true;
    }
    /* THE BRIEF (instructions first, a START, its own moving picture: Chad's rules of v8.7 and v18.2) */
    function briefFight() {
      if (!kit || play.briefed) return;
      play.briefed = true;
      const run = play.run;
      kit.event({ kind: 'guard', label: W.guardTitle, brief: TOUCHY ? W.guardBrief : W.guardBriefKey }).then((r) => {
        if (!live(run)) return;
        if (!r || r.aborted) { play.briefed = false; return; }
        fightBegin();
      });
    }

    /* ---------------------------------------------------------------- THE FIGHT: three waves over the chant
       Green shapes come out of the dark (the kitchen, the passage, the bedrooms, the door) toward the lamp and the
       blessing, to Amma, her teacher, her children and him: hungry ones come for a share of what is given (§2.10).
       A flick of water that reaches one sends it back, flaring and sighing (released, never destroyed: §2.9). One that
       reaches a family member chills them (Awareness falls); one that reaches him takes his nerve and throws the
       picture; one that reaches Grandmaster Pho or Amma slows the blessing. Appa stands between his family and the dark
       (the hungry ones are slowed near him); water thrown at him makes him turn, look at the student and fade for the
       night. The altar cannot be aimed at. Nothing ends it but the chant. */
    const FROM = { bed3: { x: ROOMS.living.x0 + 0.15, z: 3.15 }, master: { x: 1.95, z: ROOMS.living.z1 - 0.15 }, passage: { x: 3.25, z: 4.3 },
                   kitchen: { x: 5.6, z: 9.2 }, corner0: CORNERS[0], corner1: CORNERS[1], door: { x: 0.0, z: 0.45 }, store: { x: -1.3, z: 4.8 } };
    const FAMILY = { ravi: () => cast.ravi.group.position, mala: () => cast.mala.group.position, amma: () => cast.amma.group.position,
                     pho: () => cast.phoB.group.position, me: () => yaw.position };
    const FIGHT = { secs: 116, waves: [
      /* (18 Nov: Mala keeps her mother's lamp, kneeling at the shrine's right end, so what comes for her comes along the
         back wall from the master bedroom's door; the shape under the dining table goes for her brother by the fan: from
         there to her it crawled through the master bedroom's wall, and from bedroom 3 to her through her mother's chair) */
      { at: 2.5, list: [['corner0', 'amma', 0.30], ['corner1', 'ravi', 0.28], ['bed3', 'me', 0.30]] },
      { at: 38, list: [['master', 'ravi', 0.34], ['passage', 'pho', 0.33], ['door', 'me', 0.34], ['kitchen', 'amma', 0.32]] },
      { at: 76, list: [['master', 'mala', 0.37], ['store', 'me', 0.36], ['passage', 'amma', 0.34], ['kitchen', 'amma', 0.26, 'large']] } ],
      /* THE SURGE (Chad, 18 Nov: "when there are too many green entities coming towards the end"; "this dramatic sequence
         should happen only at the end when many green entities appear and it feels impossible for the player to clear. The
         player needs to feel desperate first"): at the blessing's 0.70, twelve at once from every door and corner, quick, most
         of them for her, and two more every 1.6 s while it lasts; the blessing held at 0.82 until the call is answered. He
         calls after 7 s of it (after 4 if her life is under 40) */
      surgeAt: 0.70, hold: 0.82, trickle: 1.6, callAfter: 7, callLow: { secs: 4, hp: 40 },
      surge: [['door', 'amma', 0.46], ['bed3', 'amma', 0.44], ['master', 'amma', 0.45], ['passage', 'amma', 0.47], ['kitchen', 'amma', 0.44],
              ['store', 'amma', 0.45], ['corner0', 'amma', 0.43], ['corner1', 'pho', 0.44], ['door', 'me', 0.45], ['bed3', 'ravi', 0.42],
              ['master', 'mala', 0.43], ['passage', 'me', 0.46]],
      /* EMPOWERED, to the blessing's end (R28, R29: "the green entities should swarm in the screen in dramatic numbers ... they
         keep spawning even after getting cleared ... until the whole timer is completed"): a batch of seven to nine every
         1.8 s, rising round HER, 1.7 to 2.8 m out on every side (through her walls and floor, as they do), so they come at
         her where he is looking; never more than sixteen in the room (freeBody). (18 Nov, photographed: from the room's
         doors, five to seven at a time, six were in the room and most of them out of his view) */
      batch: { every: 1.8, min: 7, max: 9, r0: 1.7, r1: 2.8 },
      /* (R109: after the gold's wave has cleared the room, MORE of them, twelve, rise round her 0.85 s later: the struck burn
         out in half a second, so every body is free again by then) */
      back: { at: 0.85, n: 12 } };
    const REACH = { me: 0.75, amma: 0.62, pho: 0.6, ravi: 0.55, mala: 0.55 };
    /* AMMA'S LIFE IN HIS KEEPING (Chad, 18 Nov: "There must be consequences if the spirit entities in green gets to the lady in
       wheelchair. Everytime the green spirits get to her, she screams one time, and her health bar drops. Put a health bar on
       the lady in wheelchair. If her health bar drops to 0, the player loses this game and chapter and has to restart
       again"): a green one that reaches her takes 9 of her 100 (the large one 16), and again every 4.5 s it stays; she cries
       out each time (her three cries in turn, never two within 0.6 s); from the surge until 4 s into the gold she is never
       taken under 15 (the call is the story's, and comes whatever he did), and at 0 the chapter is lost (ammaLost) */
    const LIFE = { wander: 9, large: 16, again: 4.5, floor: 15, grace: 4 };
    const CRIES = ['u4ascream1', 'u4ascream2', 'u4ascream3'];
    /* THE DART (Chad, 18 Nov evening: "add some green spirits that should fly immediately at fast speed to her once in a
       while to cause instant damage, as any player that keeps spamming the water at the bowl area can indefinitely prevent
       any green spirits from even reaching her. Its way too easy, there must be some green spirits that can immediately fly
       to her in an invulnerable state and cause immediate damage out of the player's control"): every so often one of them,
       from a door or a corner away from her and from him, gathers itself (0.35 s, rising off the floor and burning bright,
       its shriek heard from where it is) and flies straight at her, fast (5.2 m a second: under a second from any door), the
       water passing through it; it strikes her at once (10 of her 100, her cry, her bar) and then clings and feeds like any
       other until the water sends it back. The first 15 s in, then every 14 to 20 s, up to 4 s sooner as the blessing nears
       the surge; through the surge and the call too (her floor of 15 holds there); never under the amulet nor in his gold.
       Its own seeded stream (v6.15: the fight's other draws stay as they were) */
    const DART = { first: 15, gap: [14, 20], sooner: 4, wind: 0.35, speed: 5.2, lift: 0.7, land: 0.3, dmg: 10, away: 2.4, clear: 1.6 };
    /* GRANDMASTER PHO CALLS HIM BACK TO HIS SIGHT (Chad, 18 Nov: "If the player gets out of spirit vision for too long and is
       not doing anything to chase the green spirits away, grandmaster pho will have a voice line that tells him to go back
       into spirit vision to chase the entities away. This voiceline can keep repeating as long as the player is not in
       spirit vision"): six seconds shut with green ones in the room and none of them reached by his water in those six, then
       again eleven seconds after each; never while his sight is held shut for him, nor in the call; his three lines in turn */
    const NAG = { first: 6, again: 11, lines: ['ph4b3', 'ph4b4', 'ph4b5'] };
    function fightBegin() {
      const F = play.fight = { on: true, t: 0, k: 0, wave: 0, shapes: [], fed: 0, families: 0, famCost: 0, captions: 0, ended: false,
                               hp: 100, cries: 0, criedAt: -99, lost: false, call: null, callT: 0, trickleAt: 0, goldT: 0, batchAt: 0,
                               cleared: 0, chantHeld: false, shutFor: 0, nagNext: NAG.first, nags: 0, lastStrike: -99, urge: null,
                               saidMala: false, saidRavi: false, seed: 0x4c4f0d, dartAt: DART.first, darts: 0, dartHits: 0, dseed: 0x0da47e,
                               vseed: 0x5f1e0d, voxAt: 2.5, voxBigAt: 0, voxLast: '', voxUntil: [],
                               /* (R96) his teacher's word the first time he shuts it himself; the big moments he is called to */
                               shutWant: false, shutSaid: false, shutSaidAt: null, bigDone: new Set(), bigCall: null,
                               /* (R131) the climax: when it found his sight shut, when "Open it, now!" opens it, and whether it
                                  is held open (the engine's lock) */
                               climaxAt: null, climaxCall: null, locked: false };
      if (kit) { kit.bar(0); if (kit.health) kit.health({ label: W.ammaBar, k: 1, at: () => { const h = AMMA_HEAD(); return [h.x, h.y + 0.32, h.z]; } }); }
      /* (R139, Chad, 21 Nov: "if the player loses the holy water fight, instead of restarting the entire chapter again, have
         it restart at the start of the holy water fight"; R144: only a run that reached it): THE FIGHT'S START HELD (the
         sixty-sixth seam). While it holds, the save is this moment (a tab closed in the fight comes back here, with these
         numbers and nothing the fight took or banked); her life running out keeps it (ammaLost), and its Retry begins here;
         the fight's end lets it go. And (R140) the water's button glows and breathes while the fight is on (the
         sixty-seventh) */
      if (kit) { if (kit.losePoint) kit.losePoint(); if (kit.weaponGlow) kit.weaponGlow(true); }
      objectiveFor('bless');
      /* the two in the corners are the first wave's: they wake */
      whenReady(cast.phoB, (P) => handOnHead(P, true));
      fightMusOn();
    }
    function shapeOf(i, large) {
      const P = large ? spirits.large : spirits.wander[i]; if (!P || !P.ready) return null;
      P.group.visible = true; P.gone = false; P.alpha = 1; if (P.fx) { P.fx.set('uAlpha', 1); P.fx.set('uFill', large ? SPIRIT.large.fill : SPIRIT.wander.fill); }
      if (P.win) { P.win = null; for (const k in P.acts) P.acts[k].timeScale = 1; }      // (v35.0: awake: it crawls again)
      return P;
    }
    let wanderNext = 2;
    function waveStart(w) {
      const F = play.fight, run = play.run;
      for (const [from, to, v, kind] of w.list) {
        const large = kind === 'large';
        const P = large ? shapeOf(0, true) : from === 'corner0' ? shapeOf(0) : from === 'corner1' ? shapeOf(1) : freeBody();
        if (!P) continue;
        const at = FROM[from]; if (!/^corner/.test(from)) put(P, at.x, at.z, faceTo(at.x, at.z, FAMILY[to]().x, FAMILY[to]().z));
        take(P, large ? 'lumber' : (P.slot % 2 ? 'creep' : 'crawl'), 0.4);
        F.shapes.push({ P, to, v, need: large ? 3 : 1, hits: 0, state: 'come', t: 0, back: 0, fedAt: -99 });
      }
      if (w.list.some(r => r[3] === 'large')) fx('u4large', 0.8, panOf(FROM.kitchen));
      fx('u4whisper', 0.55, 0);
      /* (Chad, 18 Nov: "Have some dramatic voicelines along the way"): the second wave, his; the large one, his and his
         teacher's word on it */
      if (w === FIGHT.waves[1]) say('q4f1', null);                       // "More of them. From the doors."
      if (w.list.some(r => r[3] === 'large')) { say('q4f2', null); phoQueued('ph4f1'); }   // "What is that...?" / "That big one is strong. Keep flicking the holy water at it until it goes."
      void run;
    }
    /* a free body for one more of them: one no living shape in the fight is wearing (one still fading wears it too), taken in
       turn from where the last was taken; none, and nothing more comes (never more than sixteen in the room). The two that
       wait in the corners are the first wave's */
    function freeBody() {
      const F = play.fight, used = new Set();
      for (const S of F.shapes) if (S.state !== 'gone') used.add(S.P);
      for (let n = 0; n < WANDER_N; n++) {
        const i = (wanderNext + n) % WANDER_N, P = spirits.wander[i];
        if (used.has(P) || !P.ready || (i < 2 && F.wave < 1)) continue;
        wanderNext = i + 1; return shapeOf(i);
      }
      return null;
    }
    /* the fight's own seeded stream (v6.15: nothing random unseeded; begun again with every fight) */
    function fightRnd() { const F = play.fight; F.seed = (F.seed * 1103515245 + 12345) >>> 0; return (F.seed >>> 8) / 16777216; }
    /* THE GREEN ONES' OWN VOICES (Chad, 18 Nov: "Each entity should also make its own sounds and voices , like groaning
       sounds or angry sounds"): now and then one of them is heard from where it is, a groan, a snarl, a moan or a rasp
       (never the same twice running); the large one growls in its own deeper voice; one that reaches someone, or is struck
       and not yet sent, shrieks. Panned by where it stands, quieter further off and while anyone speaks, never more than
       two at once, closer together in the swarm. A cosmetic stream of its own (v6.15: the fight's own draws stay as they
       were), begun again with every fight */
    const VOX = ['u4sv1', 'u4sv2', 'u4sv3', 'u4sv4'], VOX_LEN = { u4sv1: 1.8, u4sv2: 1.4, u4sv3: 2.2, u4sv4: 1.4, u4sv5: 1.2, u4svL: 2.8 };
    function voxRnd() { const F = play.fight; F.vseed = (F.vseed * 1664525 + 1013904223) >>> 0; return F.vseed / 4294967296; }
    function voxPlay(name, at, vol) {
      const F = play.fight; if (!F || !at) return false;
      F.voxUntil = F.voxUntil.filter(u => u > F.t);
      if (F.voxUntil.length >= 2) return false;
      const d = Math.hypot(at.x - yaw.position.x, at.z - yaw.position.z), near = Math.max(0.4, Math.min(1, 2.4 / Math.max(1, d)));
      fx(name, vol * near * (dayClock.t < speak.until ? 0.6 : 1), panOf(at));
      F.voxUntil.push(F.t + VOX_LEN[name]); return true;
    }
    function voxTick() {
      const F = play.fight; if (!F || !F.on || F.t < F.voxAt) return;
      const live = F.shapes.filter(S => (S.state === 'come' || S.state === 'feed') && S.P.group.visible);
      if (!live.length) { F.voxAt = F.t + 0.8; return; }
      const big = live.find(S => S.P === spirits.large), small = live.filter(S => S !== big);
      let S = null, name = '';
      if (big && F.t >= F.voxBigAt) { S = big; name = 'u4svL'; F.voxBigAt = F.t + 3.6 + 2.2 * voxRnd(); }
      else if (small.length) {
        S = small[Math.floor(voxRnd() * small.length)];
        let k = Math.floor(voxRnd() * VOX.length); if (VOX[k] === F.voxLast) k = (k + 1 + Math.floor(voxRnd() * (VOX.length - 1))) % VOX.length;
        name = VOX[k];
      }
      if (S && voxPlay(name, S.P.group.position, name === 'u4svL' ? 0.9 : S.state === 'feed' ? 0.72 : 0.58) && name !== 'u4svL') F.voxLast = name;
      F.voxAt = F.t + (F.call === 'gold' || F.call === 'surge' || F.call === 'asking' ? 0.5 + 0.45 * voxRnd() : 1.0 + 1.2 * voxRnd());
    }
    /* one more of them, at a door or a corner (a hand's spread round it, so a batch never stands in one place), for one of
       the people in the room */
    function spawnAt(from, to, v) {
      const F = play.fight, P = freeBody(); if (!P) return null;
      const at = FROM[from], x = at.x + (fightRnd() - 0.5) * 0.5, z = at.z + (fightRnd() - 0.5) * 0.5, tg = FAMILY[to]();
      put(P, x, z, faceTo(x, z, tg.x, tg.z));
      take(P, P.slot % 2 ? 'creep' : 'crawl', 0.3);
      const S = { P, to, v, need: 1, hits: 0, state: 'come', t: 0, back: 0, fedAt: -99 };
      F.shapes.push(S); return S;
    }
    /* THE DART (R44, its constants by LIFE above) */
    function dartRnd() { const F = play.fight; F.dseed = (F.dseed * 1103515245 + 12345) >>> 0; return (F.dseed >>> 8) / 16777216; }
    function dartTick(wdt) {
      const F = play.fight; if (F.call === 'shown' || F.call === 'gold') return;
      if ((F.dartAt -= wdt) > 0) return;
      F.dartAt = DART.gap[0] + (DART.gap[1] - DART.gap[0]) * dartRnd() - DART.sooner * Math.min(1, F.k / FIGHT.surgeAt);
      dartLaunch();
    }
    /* from a door or a corner away from her and from him (none: none flies this time; and none when sixteen are in the room) */
    function dartLaunch() {
      const F = play.fight, me = yaw.position;
      const keys = Object.keys(FROM).filter(k => { const a = FROM[k]; return Math.hypot(a.x - CHAIR.x, a.z - CHAIR.z) > DART.away && Math.hypot(a.x - me.x, a.z - me.z) > DART.clear; });
      if (!keys.length) return null;
      const at = FROM[keys[Math.floor(dartRnd() * keys.length)]], jx = (dartRnd() - 0.5) * 0.4, jz = (dartRnd() - 0.5) * 0.4;
      const P = freeBody(); if (!P) return null;
      const x = at.x + jx, z = at.z + jz, tg = FAMILY.amma();
      put(P, x, z, faceTo(x, z, tg.x, tg.z));
      take(P, 'crawl', 0.15);
      const S = { P, to: 'amma', v: DART.speed, need: 1, hits: 0, state: 'wind', wind: 0, y0: P.group.position.y, t: 0, back: 0, fedAt: -99, dart: true, land: 0 };
      F.shapes.push(S); F.darts++;
      fx('u4sv5', 0.95, panOf(P.group.position));                       // (its shriek, from where it gathers itself)
      return S;
    }
    function dartStep(S, wdt, tg, dx, dz, d) {
      const P = S.P;
      P.group.rotation.y = faceTo(P.group.position.x, P.group.position.z, tg.x, tg.z);
      if (S.state === 'wind') {
        S.wind += wdt; const u = Math.min(1, S.wind / DART.wind);
        P.group.position.y = S.y0 + DART.lift * u * (2 - u);
        if (P.fx) P.fx.set('uFill', SPIRIT.wander.fill + (0.8 - SPIRIT.wander.fill) * u);
        if (u >= 1) S.state = 'dart';
        return;
      }
      if (d > REACH.amma) { const step = Math.min(d - REACH.amma, DART.speed * wdt); P.group.position.x += dx / d * step; P.group.position.z += dz / d * step; }
      if (Math.hypot(tg.x - P.group.position.x, tg.z - P.group.position.z) <= REACH.amma + 1e-3) dartStrike(S);
    }
    /* it reaches her: at once, and nothing he does could stop it */
    function dartStrike(S) {
      const F = play.fight, P = S.P;
      S.state = 'feed'; S.fedAt = S.t; S.land = DART.land; F.fed++; F.families++; F.dartHits++;
      if (P.fx) { P.fx.set('uFill', 1); const run = play.run; after(0.35, () => { if (live(run) && P.fx && S.state !== 'leave' && S.state !== 'gone') P.fx.set('uFill', SPIRIT.wander.fill); }); }
      voxPlay('u4sv5', P.group.position, 0.9);
      ammaHurt(S, DART.dmg);
    }
    function fightTick(wdt) {
      const F = play.fight; if (!F || !F.on) return;
      if (getState() !== 'play') return;
      F.t += wdt; fightMusTick();
      while (F.wave < FIGHT.waves.length && F.t >= FIGHT.waves[F.wave].at) waveStart(FIGHT.waves[F.wave++]);
      /* the blessing's own pace: slowed while anything crowds her or her teacher (empowered, at its full pace: R29) */
      let slow = 1; if (F.call !== 'gold') for (const S of F.shapes) if (S.state === 'feed' && (S.to === 'amma' || S.to === 'pho')) slow *= 0.5;
      /* (never under a third of its pace: crowded, the blessing slows, and a fight left alone still ends in about five
         minutes, not twelve: 18 Nov) */
      F.k = Math.min(1, F.k + wdt / FIGHT.secs * Math.max(0.35, slow));
      stakesTick(wdt); if (!F.on) return;
      voxTick();
      if (kit) kit.bar(F.k);
      if (!F.chantHeld) while (F.captions < CHANT.length && F.k > CHANT[F.captions].at) chantSing(CHANT[F.captions++]);
      const appa = spirits.appa, ag = appa.group.position;
      for (const S of F.shapes) {
        const P = S.P; if (S.state === 'gone') continue;
        S.t += wdt;
        if (S.state === 'leave') { S.leave += wdt; const u = Math.min(1, S.leave / (S.quick || 1.1)); P.alpha = 1 - u; if (P.fx) { P.fx.set('uAlpha', 1 - u); P.fx.set('uFill', 0.1 + 0.9 * (1 - u) * (1 - u) + (HIT_FILL - 1) * hitBoost(P) * (1 - u)); } P.group.position.y += wdt * 0.35;
          if (u >= 1) { S.state = 'gone'; P.group.visible = false; P.gone = true; } continue; }
        const tg = FAMILY[S.to](), dx = tg.x - P.group.position.x, dz = tg.z - P.group.position.z, d = Math.hypot(dx, dz);
        /* THE DART (R44): gathered, then flown at her out of the water's reach; and, struck, it comes down to feed */
        if (S.state === 'wind' || S.state === 'dart') { dartStep(S, wdt, tg, dx, dz, d); if (!F.on) return; continue; }
        if (S.land > 0) { S.land = Math.max(0, S.land - wdt); const u = S.land / DART.land; P.group.position.y = flatGround(P.group.position.x, P.group.position.z) + DART.lift * u * u; }
        if (S.back > 0) { S.back -= wdt; const k = Math.min(1, wdt * 1.6); P.group.position.x -= dx / Math.max(0.01, d) * 0.9 * k; P.group.position.z -= dz / Math.max(0.01, d) * 0.9 * k; continue; }
        if (S.state === 'come') {
          let v = S.v;
          /* Appa's watch: near him, the ones that come for his family are slowed */
          if (!play.appaGone && appa.group.visible && (S.to === 'ravi' || S.to === 'mala') && Math.hypot(ag.x - P.group.position.x, ag.z - P.group.position.z) < 1.3) v *= 0.3;
          if (d > REACH[S.to]) { P.group.position.x += dx / d * v * wdt; P.group.position.z += dz / d * v * wdt; P.group.rotation.y = faceTo(P.group.position.x, P.group.position.z, tg.x, tg.z); P.group.position.y = flatGround(P.group.position.x, P.group.position.z); }
          else { S.state = 'feed'; feed(S); if (!F.on) return; }
        } else if (S.state === 'feed') {
          if (S.to === 'me') { if (d > REACH.me + 0.5) S.state = 'come'; else if (S.t - S.fedAt > 4) feed(S); }
          else if (S.t - S.fedAt > (S.to === 'amma' ? LIFE.again : 6)) feed(S);
          if (!F.on) return;                                     // (her life ran out on this one: the loss has begun)
          P.group.rotation.y = faceTo(P.group.position.x, P.group.position.z, tg.x, tg.z);
        }
      }
      if (F.k >= 1 && !F.ended) fightEnd();
    }
    /* one reaches its mark: what it costs */
    function feed(S) {
      const F = play.fight; S.fedAt = S.t; F.fed++;
      if (S.to !== 'me') voxPlay(S.P === spirits.large ? 'u4svL' : 'u4sv5', S.P.group.position, 0.62);
      if (S.to === 'me') {
        fx('u4chill', 0.8, 0);
        const room = sanityNow() - HEAT.floor; if (room > 0) kit.award('sanity', -Math.min(room, 6), { minigame: true });
        if (kit.chill) { kit.chill(0.7, { secs: 0.25 }); const run = play.run; after(1.6, () => { if (live(run) && kit) kit.chill(0, { secs: 1.2 }); }); }
        if (kit.smear) { kit.smear(0.55, { secs: 0.2 }); const run = play.run; after(1.0, () => { if (live(run) && kit) kit.smear(0, { secs: 0.8 }); }); }
        if (kit.pulse) kit.pulse({ bpm: 160, secs: 0.5, erratic: 0.4 });
        S.back = 1.2; S.state = 'come';
      } else if (S.to === 'ravi' || S.to === 'mala') {
        F.families++;
        fx(S.to === 'ravi' ? 'u4gaspm' : 'u4gaspf', 0.75, panOf(FAMILY[S.to]()));
        /* (what reaches her children costs his awareness, up to 10 in the fight: 18 Nov, a slow finger let one reach them 78
           times, each a 2, and the stat was gone by the fight's middle; past the cap they still gasp, and still count) */
        if (F.famCost < 10) { F.famCost += 2; kit.award('awareness', -2, { minigame: true }); }
        /* (Mala kneeling at the lamp gasps where she kneels: her scream is a standing take, and it stood her up and knelt her
           down again in a second) */
        const P = cast[S.to]; if (P === cast.mala && P.rest !== MALA_KNEEL) whenReady(P, (Q) => { span(Q, 'scream', 0.4, 2.2, 1.0, { then: () => rest(Q, 0.8) }); });
      } else if (S.to === 'amma') { F.families++; ammaHurt(S); }
    }
    /* one reaches her: what it takes of her life, her cry, her children's, and the loss at 0 */
    function ammaHurt(S, amt = null) {
      const F = play.fight; if (!F || !F.on || F.lost) return;
      const floor = (F.call && F.call !== 'gold') || (F.call === 'gold' && F.goldT < LIFE.grace) ? LIFE.floor : 0;
      F.hp = Math.max(Math.min(F.hp, floor), F.hp - (amt != null ? amt : S.P === spirits.large ? LIFE.large : LIFE.wander));
      if (kit && kit.health) kit.health({ k: F.hp / 100 });
      const now = wallNow();
      if (now - F.criedAt > 0.6) { F.criedAt = now; fx(CRIES[F.cries++ % CRIES.length], 0.9, panOf(CHAIR)); }
      /* her children, the first times they see her hurt (Mala kneels at the lamp: her word without a standing take) */
      if (!F.saidMala && F.hp <= 80) { F.saidMala = true; say('ml4B2', null); }                 // "Amma!"
      else if (!F.saidRavi && F.hp <= 55) { F.saidRavi = true; say('rv4f1', cast.ravi, false); }   // "Amma! What's happening to her?"
      if (F.hp <= 0) ammaLost();
    }
    /* HER LIFE RUNS OUT: the fight is lost (the fifty-third seam, kit.lose): its own film (FILMS.lost) and its card's two
       lines; and (R139, the sixty-sixth seam's `resume`) the save stays the fight's start, the card's Retry begins the fight
       again there, and its Restart chapter begins the chapter (Chad, 18 Nov: "the player loses this game and chapter and
       has to restart again"; 21 Nov: "have it restart at the start of the holy water fight") */
    const LOSS = () => ({ film: 'lost', say: W.lostSay, teaching: W.lostTeach, resume: true });
    function ammaLost() {
      const F = play.fight; if (!F || F.lost) return;
      F.lost = true; F.on = false; F.chantHeld = true; shadesOff();
      fightMusOff(); chantStop(); chantNow = null; lineQ.length = 0;
      if (kit) { kit.bar(null); kit.captions(null); if (kit.health) kit.health(null); if (kit.visionUrge) kit.visionUrge(false);
        if (kit.edge) kit.edge(null); if (kit.sprayColor) kit.sprayColor(null); if (kit.weaponGlow) kit.weaponGlow(false); }
      if (!kit || !kit.lose || !kit.lose(LOSS())) play.loseWait = true;   // (refused: asked again on the next frame of play)
    }
    /* the water reaches one (stage.onShot): released, or staggered (the large one takes three) */
    const hitOwner = new Map();
    for (const P of [spirits.oppress, spirits.appa, spirits.large].concat(spirits.wander)) if (P.hit) hitOwner.set(P.hit, P);
    /* THE FLICK'S REACH (Chad, 18 Nov: "make the aoe of the water flicking bigger"): every green one whose middle is within
       0.42 m of the flick's line, and 0.11 m more for each metre out (a metre at most), out to 8 m, is reached with the one
       the line struck; Appa only when it is aimed at him (his sphere is the one the line must meet: "Not everything you see
       is against you"). AND THE GOLDEN WATER (R27: "every flick from it clears all green entities on the whole screen in a
       single flick"): every green one inside his view is sent back, and the bowl stays full */
    const FAN = { r0: 0.42, perM: 0.11, max: 1.0, far: 8 };
    const _fr = new THREE.Vector3(), _fq = new THREE.Vector3(), _frus = new THREE.Frustum(), _frm = new THREE.Matrix4(), _fsph = new THREE.Sphere();
    function onShot(r) {
      const F = play.fight;
      if (F && F.on && F.call === 'gold') { goldFlick(); return; }
      const P = r && r.object ? hitOwner.get(r.object) : null;
      if (r && r.point) fx('u4patter', 0.5, panOf(r.point));
      if (P === spirits.appa) { appaStruck(); return; }
      if (P === spirits.oppress) return;                     // (her teacher's work, not the water's: it does not move)
      if (!F || !F.on) return;
      const reached = [];
      /* (a dart in its flight is out of the water's reach: R44) */
      if (P) { const S = F.shapes.find(q => q.P === P && q.state !== 'gone' && q.state !== 'leave' && q.state !== 'wind' && q.state !== 'dart'); if (S) reached.push(S); }
      if (r && r.ray) for (const S of F.shapes) {
        if (S.state === 'gone' || S.state === 'leave' || S.state === 'wind' || S.state === 'dart' || reached.includes(S)) continue;
        const m = S.P.hit; if (!m || !m.visible) continue;
        _fr.copy(m.position).sub(r.ray.origin); const along = _fr.dot(r.ray.direction);
        if (along < 0.15 || along > FAN.far) continue;
        _fq.copy(r.ray.direction).multiplyScalar(along).add(r.ray.origin);
        if (_fq.distanceTo(m.position) <= Math.min(FAN.max, FAN.r0 + FAN.perM * along)) reached.push(S);
      }
      let sent = 0;
      for (const S of reached) if (strike(S)) sent++;
      if (reached.length) F.lastStrike = F.t;
      if (sent) fx('u4release', Math.min(0.95, 0.7 + 0.08 * (sent - 1)), panOf(reached[0].P.group.position));
    }
    /* the water on one of them: sent back (released), or staggered back (the large one takes three) */
    /* (R60, Chad, 18 Nov evening: "when the holy water hits the green spirit, can you add an effect to show that they got
       hit by it? For example, flashing the silohuette of the green spirits brighter for a short moment"): the whole
       silhouette burns near white for a moment and settles back to its green over a third of a second (it was its own
       green filled to 0.9 for a quarter second, and read as nothing on a phone), the one released as it begins to go,
       the large one each of the three times */
    /* (R81, Chad, 18 Nov: "the holy water spraying onto the green spirits effect that i wanted, is still not obvious enough,
       and is sometimes totally missing". Measured in the code: the flash was the spirit's own colour lifted for a third of
       a second, and the one RELEASED by the water, nearly every one, was already fading as it flashed, its fill written
       over every frame by its going; in the gold nothing flashed at all. Now the silhouette burns pure white and holds a
       tenth of a second before it settles over 0.4 s, the one released as brightly as it goes (hitBoost), and every
       strike bursts where it lands, through his sight: hitBurst below) */
    const _hitC = new THREE.Color(), HIT_HOLD = 0.1, HIT_FADE = 0.4, HIT_FILL = 3.0;
    /* (R81, build 30: photographed through his sight on a held clock, the white flash and the white burst were lost on the
       vision's light negative of the room, a white haze over a near-white floor, and the struck one went from green to
       nothing. The strike is the WATER's colour now, deep enough to read on that light room: the silhouette burns in it and
       the burst throws it; in his gold, gold) */
    /* (build 32: the gold is the chapter's own, WAVE_GOLD's; 0xffb424 read orange on the negative) */
    const HIT_HUE = { water: { body: 0x46cfff, flash: 0x9fe6ff, ring: 0x46cfff, spark: 0x7fdcff },
                      gold: { body: 0xffc94a, flash: 0xffe7a0, ring: 0xffc94a, spark: 0xffd76a } };
    const hitHue = () => (play.fight && play.fight.call === 'gold' ? HIT_HUE.gold : HIT_HUE.water);
    const hitBoost = (P) => { const d = P.hitT0 != null ? wallNow() - P.hitT0 : 99; return d < HIT_HOLD ? 1 : Math.max(0, 1 - (d - HIT_HOLD) / HIT_FADE); };
    function hitFlash(S, delay = 0) {
      const P = S.P; hitBurst(S, delay); if (!P.fx) return;
      const look = P === spirits.large ? SPIRIT.large : SPIRIT.wander, base = new THREE.Color(look.color), run = play.run, t0 = wallNow() + delay;
      const hc = new THREE.Color(hitHue().body);
      P.hitT0 = t0; if (delay <= 0) P.fx.set('uColor', hc);
      /* (one released goes out by its own fill, lifted by hitBoost; one staggered is filled bright here) */
      const fill = () => S.state !== 'leave' && S.state !== 'gone';
      if (fill() && delay <= 0) P.fx.set('uFill', HIT_FILL);
      const step = () => { if (!live(run) || !P.fx || P.hitT0 !== t0) return; const d = wallNow() - t0;
        if (d >= 0) { const u = Math.min(1, Math.max(0, d - HIT_HOLD) / HIT_FADE);
          P.fx.set('uColor', _hitC.copy(hc).lerp(base, u * u));
          if (fill()) P.fx.set('uFill', HIT_FILL + (look.fill - HIT_FILL) * u * u);
          if (u >= 1) return; }
        requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    /* THE BURST where the water lands (R81): a flash in the water's colour swelling out (gold in his gold: hitHue), a ring thrown wide, six sparks flung off and
       falling, half a second on the wall clock; drawn through his sight only, where the green ones are; sized by the one
       struck (its sphere); eight at once, the oldest given back first */
    const HITFX = { slots: 16, sparks: 6, flash: 0.24, ring: 0.5, spark: 0.46 };   // (R109: sixteen at once, so every one the gold's wave strikes bursts whole)
    const hitFx = { slots: null, next: 0 };
    /* the soft round glow every strike (hitFx, below) and the films' motes and drops (c_ufilm.js) are drawn with: made for the
       refill's motes (R63), kept here when the refill went (R141) */
    function dipTex() {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    function hitTex(ring) {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      if (ring) { r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.6, 'rgba(255,255,255,0)'); r.addColorStop(0.8, 'rgba(255,255,255,1)'); r.addColorStop(0.9, 'rgba(255,255,255,0.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
      else { r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.28, 'rgba(255,255,255,0.9)'); r.addColorStop(0.6, 'rgba(255,255,255,0.28)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
      g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    function hitSprite(tex, col) {
      const m = new THREE.SpriteMaterial({ map: tex, color: col, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false });
      mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 32;
      if (ctx.visionLayer != null) sp.layers.set(ctx.visionLayer); world.add(sp); return sp;
    }
    function hitBurst(S, delay = 0) {
      const m = S.P.hit; if (!m) return;
      if (!hitFx.slots) { const glow = dipTex(), ring = hitTex(true), core = hitTex(false); owned.push(glow, ring, core); hitFx.slots = [];
        for (let i = 0; i < HITFX.slots; i++) hitFx.slots.push({ flash: hitSprite(core, 0xffffff), ring: hitSprite(ring, 0xd8ffd2),
          sparks: Array.from({ length: HITFX.sparks }, () => hitSprite(glow, 0xeeffe8)), dirs: Array.from({ length: HITFX.sparks }, () => new THREE.Vector3()),
          at: new THREE.Vector3(), t0: -99, r: 0.4 }); }
      const B = hitFx.slots[hitFx.next]; hitFx.next = (hitFx.next + 1) % HITFX.slots;
      const hue = hitHue(); B.flash.material.color.set(hue.flash); B.ring.material.color.set(hue.ring); for (const sp of B.sparks) sp.material.color.set(hue.spark);
      B.t0 = wallNow() + delay; B.at.copy(m.position); B.r = Math.max(0.3, Math.min(0.9, m.scale.x || 0.4));
      const turn = hitFx.next * 1.7;
      B.dirs.forEach((v, i) => { const a = i * 2.39996 + turn, y = ((i * 0.618 + 0.25) % 1) - 0.3; v.set(Math.cos(a), y, Math.sin(a)).normalize(); });
    }
    function hitFxTick() {
      if (!hitFx.slots) return;
      const now = wallNow();
      for (const B of hitFx.slots) {
        const d = now - B.t0, uf = d / HITFX.flash, ur = d / HITFX.ring, us = d / HITFX.spark;
        if (d >= 0 && uf < 1) { B.flash.position.copy(B.at); B.flash.scale.setScalar(B.r * (0.9 + 1.3 * (1 - (1 - uf) * (1 - uf)))); B.flash.material.opacity = 1 - uf * uf; B.flash.visible = true; }
        else B.flash.visible = false;
        if (d >= 0 && ur < 1) { const e = 1 - (1 - ur) * (1 - ur); B.ring.position.copy(B.at); B.ring.scale.setScalar(B.r * (0.8 + 3.4 * e)); B.ring.material.opacity = 1 - ur; B.ring.visible = true; }
        else B.ring.visible = false;
        for (let i = 0; i < B.sparks.length; i++) { const sp = B.sparks[i];
          if (d >= 0 && us < 1) { const e = 1 - (1 - us) * (1 - us); sp.position.copy(B.at).addScaledVector(B.dirs[i], B.r * (0.3 + 2.6 * e)); sp.position.y -= 0.4 * us * us;
            sp.scale.setScalar(B.r * 0.34 * (1 - 0.6 * us)); sp.material.opacity = 1 - us; sp.visible = true; }
          else sp.visible = false; }
      }
    }
    function hitFxReset() { if (!hitFx.slots) return; for (const B of hitFx.slots) { B.t0 = -99; B.flash.visible = B.ring.visible = false; for (const sp of B.sparks) sp.visible = false; } }
    function strike(S) {
      const P = S.P; S.hits++;
      if (S.hits >= S.need) { S.state = 'leave'; S.leave = 0; hitFlash(S); return true; }
      S.back = 0.8; S.state = 'come'; hitFlash(S); voxPlay(P === spirits.large ? 'u4svL' : 'u4sv5', P.group.position, 0.8); return false;
    }
    function goldFlick() {
      const F = play.fight; let n = 0;
      camera.updateMatrixWorld(); _frm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); _frus.setFromProjectionMatrix(_frm);
      for (const S of F.shapes) {
        if (S.state === 'gone' || S.state === 'leave') continue;
        const m = S.P.hit; if (!m || !m.visible) continue;
        _fsph.center.copy(m.position); _fsph.radius = m.scale.x; if (!_frus.intersectsSphere(_fsph)) continue;
        S.state = 'leave'; S.leave = -0.25 * ((n * 0.6180339887) % 1); n++;       // (each on its own beat over a quarter second: v6.15)
        hitFlash(S, -S.leave);                                                      // (R81: each one seen struck, on its beat)
      }
      fx('u4goldflick', 0.9, 0);
      if (n) { fx('u4goldclear', Math.min(1, 0.78 + 0.03 * n), 0); F.lastStrike = F.t; F.cleared += n; }
    }
    /* WATER THROWN AT APPA: he turns, looks at the student, and fades for the rest of the night (a price on the card,
       and his teacher's word after) */
    function appaStruck() {
      if (play.appaGone) return;
      play.appaGone = true; saveMark(); bank(W.noteAppa, 0, -4);
      const P = spirits.appa, run = play.run;
      fx('u4husband', 0.8, panOf(P.group.position));
      whenReady(P, (Q) => { span(Q, 'aturn', 0, 2.4, 1.6, { hold: 0.2, holdSecs: 3 }); gaze(Q, 'lens', { reach: 1.0, secs: 0.9 }); });
      let u = 0; const fade = () => { if (!live(run)) return; u = Math.min(1, u + 1 / 50); P.alpha = 1 - u; if (P.fx) P.fx.set('uAlpha', 1 - u); if (u < 1) after(0.05, fade); else { P.group.visible = false; P.gone = true; } };
      after(1.6, fade);
      after(2.2, () => { if (live(run)) phoSoon('ph4b2'); });
    }
    /* the end of the chant: the shapes thin away; silence but for the lamp's flame and her breathing */
    /* HIS CHANT (the plan's D13; masters/v27.0/chant/build.py): each line sung by him while its words are on screen,
       twice with a breath between (its caption stands for both), from where he stands; four times through the blessing
       at its own pace (the bar), the two lines in turn. Only ever under its caption: a chant with words is captioned
       (v21.31) */
    const CHANT_GAP = 1.2;
    const CHANT = [{ at: 0.06, n: 'u4chant1', len: 5.98, cap: 'cap1' }, { at: 0.30, n: 'u4chant2', len: 8.94, cap: 'cap2' },
                   { at: 0.55, n: 'u4chant1', len: 5.98, cap: 'cap1' }, { at: 0.80, n: 'u4chant2', len: 8.94, cap: 'cap2' }];
    let chantNodes = [], chantNow = null, chantTok = 0;
    function chantStop() { chantTok++; for (const a of chantNodes) { try { a.stop(); } catch (e) { } } chantNodes = []; }
    function chantLine(C) {
      chantStop(); chantNow = C; if (!worldSfx || (soundOff && soundOff())) return;
      const tok = chantTok, g = cast.phoB.group.position, sing = () => { if (tok !== chantTok) return;
        const a = worldSfx(C.n, 0.95, 1, panAt(g.x, g.z)); if (!a) return;
        chantNodes.push(a); a.addEventListener('ended', () => { const i = chantNodes.indexOf(a); if (i >= 0) chantNodes.splice(i, 1); }); };
      sing(); const run = play.run; after(C.len + CHANT_GAP, () => { if (live(run) && play.fight && play.fight.on) sing(); });
    }
    /* a chant line sung, its caption with it (both of its times and the breath between) */
    function chantSing(C) {
      chantLine(C);
      if (kit && kit.captions) kit.captions([{ at: 0, end: 2 * C.len + CHANT_GAP + 0.4, text: W[C.cap], sub: W[C.cap + 'Sub'] }]);
    }
    /* HE BREAKS OFF HIS CHANT TO SPEAK (18 Nov: his "Close. Breathe." and his word after the water reached Appa were said over
       his own chant, one man chanting and talking at once): the line he is singing fades in a quarter of a second, he
       speaks, and then begins that line again from its start, under its caption. Between lines nothing is cut */
    /* (a line refused while another voice is live is never taken as said, and his chant is never broken off for a line
       that does not come: 18 Nov, sayLine's refusal is never ignored, v9.5) */
    function phoSpeaks(name, onStart) {
      if (dayClock.t < speak.until || speak.pending || lineQ.length) return false;
      chantBreak((SECS[name] || 2.5) + 0.9);
      return sayLine(name, 1, onStart);
    }
    /* the line he is singing faded in a quarter of a second; begun again from its start `resumeIn` seconds later, unless the
       chant has moved on or is held (the call) */
    function chantBreak(resumeIn) {
      const F = play.fight, singing = !!(F && F.on && chantNow && chantNodes.length);
      if (!singing) return;
      const tok = ++chantTok, nodes = chantNodes; chantNodes = [];
      for (const a of nodes) { try { const g = a.__g && a.__g.gain, t = a.context.currentTime;
        if (g) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0.0001, t + 0.25); }
        a.stop(t + 0.3); } catch (e) { } }
      if (kit && kit.captions) kit.captions(null);
      if (resumeIn == null) return;
      const C = chantNow, run = play.run;
      after(resumeIn, () => { if (live(run) && play.fight && play.fight.on && !play.fight.chantHeld && chantTok === tok) chantSing(C); });
    }
    /* his word in the order of the lines (the queue), his chant broken off as it begins */
    function phoQueued(name) { queueFn(() => chantBreak((SECS[name] || 2.5) + 0.9)); queueLine(name, () => talk(cast.phoB, SECS[name] || 2.5)); }
    /* his word as soon as the room is quiet for it (asked again every half second, a few seconds at most) */
    function phoSoon(name, tries = 12) {
      const run = play.run;
      const go = (n) => { if (!live(run)) return; if (!phoSpeaks(name, () => talk(cast.phoB, SECS[name] || 2.6)) && n > 0) after(0.5, () => go(n - 1)); };
      go(tries);
    }
    function fightEnd() {
      const F = play.fight; F.ended = true; F.on = false; fightMusOff(); chantStop(); chantNow = null; shadesOff();
      /* (each shape still in the room goes on its own beat: a golden-ratio spread over 0.4 s by its place in the list, the
         same on every run and every replay: v6.15, nothing random unseeded) */
      F.shapes.forEach((S, i) => { if (S.state !== 'gone' && S.state !== 'leave') { S.state = 'leave'; S.leave = -0.4 * ((i * 0.6180339887) % 1); } });
      if (kit) { kit.bar(null); kit.captions(null); if (kit.health) kit.health(null); if (kit.visionUrge) kit.visionUrge(false);
        if (kit.edge) kit.edge(null); if (kit.sprayColor) kit.sprayColor(null); if (kit.weaponGlow) kit.weaponGlow(false); }
      if (F.families <= 1) bank(W.noteKept, 0, 4);
      whenReady(cast.phoB, (P) => handOnHead(P, false));
      if (kit && kit.vision) kit.vision(false);
      setPhase('kept');
      /* (R139, R144) the fight is kept: its start is held no more, and the save is the room kept, at once (the sixty-sixth
         seam saves the live run as the hold is let go) */
      if (kit && kit.losePoint) kit.losePoint(null);
      const run = play.run;
      after(2.6, () => { if (live(run)) trance(); });
    }
    /* ---------------------------------------------------------------- THE STAKES AND THE CALL (Chad's two messages of
       18 Nov: plan §0 R16 to R29), every frame of the fight after the blessing's pace: the surge, the call, the golden
       swarm; his teacher calling him back to his sight; and what the eye button asks */
    function stakesTick(wdt) {
      const F = play.fight, open = visOpen();
      let live = 0; for (const S of F.shapes) if (S.state === 'come' || S.state === 'feed') live++;
      if (!open && !play.closeHold) F.shutFor += wdt; else F.shutFor = 0;
      if (!F.call && F.k >= FIGHT.surgeAt) surgeBegin();
      if (F.call === 'surge') { F.callT += wdt; if (F.callT >= FIGHT.callAfter || (F.callT >= FIGHT.callLow.secs && F.hp < FIGHT.callLow.hp)) callBegin(); }
      if ((F.call === 'surge' || F.call === 'asking') && (F.trickleAt -= wdt) <= 0) {
        F.trickleAt = FIGHT.trickle; const keys = Object.keys(FROM);
        for (let i = 0; i < 2; i++) spawnAt(keys[Math.floor(fightRnd() * keys.length)], fightRnd() < 0.75 ? 'amma' : 'me', 0.44 + 0.06 * fightRnd());
      }
      if (F.call && F.call !== 'gold') F.k = Math.min(F.k, FIGHT.hold);          // (the blessing stalls under the swarm until the call is answered)
      if (F.call === 'gold') { F.goldT += wdt; if ((F.batchAt -= wdt) <= 0) { F.batchAt = FIGHT.batch.every; goldBatch(F.backN || 0); F.backN = 0; } }
      dartTick(wdt);
      climaxTick();
      shutLineTick(open);
      bigTick(open);
      nagTick(open, live);
      urgeTick(open, live);
      if (F.shapes.length > 48) F.shapes = F.shapes.filter(S => S.state !== 'gone');      // (the gone, let go of)
    }
    /* THE SURGE: twelve at once from every door and corner, the room's whisper rising, his heart kicking */
    function surgeBegin() {
      const F = play.fight; F.call = 'surge'; F.callT = 0; F.trickleAt = FIGHT.trickle;
      if (kit && kit.itemWarm) kit.itemWarm('amulet');                          // (his amulet's model ready before it is called: R33)
      for (const [from, to, v] of FIGHT.surge) spawnAt(from, to, v);
      fx('u4surge', 0.95, 0); fx('u4whisper', 0.75, 0);
      if (kit && kit.pulse) kit.pulse({ bpm: 172, secs: 1.0, erratic: 0.5 });
    }
    /* THE CALL: he shouts to his teacher; his teacher breaks off his chant for his word; he calls out; the amulet answers */
    function callBegin() {
      const F = play.fight; F.call = 'asking';
      say('q4f3', null);                                                      // "Grandmaster, there are way too many of them!"
      queueFn(() => chantHush());                                              // (his chant broken off for his word, and held until the gold)
      queueLine('ph4f2', () => talk(cast.phoB, SECS.ph4f2 || 2.6));           // "Call out to Luang Phor Phiboon, now!"
      say('q4f4', null);                                                      // "Luang Phor Phiboon... please, help us."
      queueFn(() => showAmulet());
    }
    function chantHush() { const F = play.fight; if (F) F.chantHeld = true; chantBreak(null); }
    /* HIS AMULET (Chad: "the luang phor phiboon amulet in its full 3d rotating model suddenly and dramatically appears in the
       middle of the screen in a golden glow enveloping it, seemingly empowering the user, and then disappears away"; and,
       of build 19's: "there is no need for text at the top and bottom, and i want the effect to be different from the
       'item unlocked' effect. It should not totally obscure the whole screen"): the fifty-fifth seam's SHOWCASE, no words,
       nothing over the room but its light; the fight stands still under it. Its model was made ready under the chapter's
       curtain (`items`), and warmed again at the surge. Build 21 (Chad, 18 Nov: "design a new nicer effect ... The rays
       you showed come from the item unlocked effect"; "floating hovering slight subtle bobbing ... the screen shakes as it
       release its power, and a circular halo glow effect releases from the amulet outwards"): its own entrance, 5.2 s (the
       engine's showcase; at 4.2 the hover had one second, too short to read as a bob): born from gathered light, it turns
       and hovers (R113: 5.58 s since the gathering was slowed, the 0.38 s it waits longer added, so the hover
       keeps its length); 1.2 s before the end it RELEASES ITS POWER (the
       room shakes, halos go out, its sound), and the golden wave goes through the room from that moment; then it goes down
       into the holy water */
    const WAVE_GOLD = { color: 0xffc552, secs: 3.2, reach: 14, trail: 0.12 };
    /* (R122, Chad, 20 Nov: "Build the castlevania style, but save the current version first. I only want to see how the
       castlevania option will look like"): HOW ITS LIGHT GATHERS. 'swirl', the Castlevania way, remade from every frame of
       his video (R123 to R125): soft blue orbs all over the screen, each on its own way in with a train of copies behind it,
       resting in a cloud, winding into a whirlpool that closes into a pinwheel, a white ball and a white flash, the amulet
       born in the flash (the engine's scSwirl), with its own two sounds: a glitter of small bells through the whirlpool,
       and a run rising into one held chord that lands on the flash (u4swbloom lands 1.0 s in: bloomLead). It is born 1.89 s
       later than build 50's, so the showcase is 1.89 s longer and the hover keeps its length. 'lines' is build 50's
       gathering, kept whole (deploy 6aff6c8fd102a95fa284455d): one word puts it back */
    const SHOW_GATHER = 'swirl';
    function showAmulet() {
      const F = play.fight; if (!F || !F.on) return;
      F.call = 'shown'; F.urge = null; F.released = false; if (kit && kit.visionUrge) kit.visionUrge(false);
      const go = () => { if (play.fight === F && F.on) goldBegin(); };
      const release = () => { if (play.fight !== F) return; F.released = true; if (kit && kit.wave) kit.wave(WAVE_GOLD); };
      const how = SHOW_GATHER === 'swirl' ? { gather: 'swirl', auto: 7.47, gatherSound: 'u4swglint', bloomSound: 'u4swbloom', bloomLead: 1.0 }
                                          : { auto: 5.58, gatherSound: 'u4goldgather' };
      if (!(kit && kit.unlock && kit.unlock('amulet', Object.assign({ showcase: true, sound: 'u4goldcall', releaseSound: 'u4goldpower', onRelease: release, onClose: go,
                                                   hoverSound: 'u4goldhover', intoSound: 'u4golddive', mergeSound: 'u4goldmerge' }, how)))) go();
    }
    /* EMPOWERED (R26 to R29: "the entire screen seem to have a golden vignette to show the new empowered status, and now the
       water being flicked becomes golden glow instead"): the gold at the edges of his sight (the fifty-sixth seam), the water
       gold; the amulet's light strikes every one in the room at once (nova, below: R109); his heart steadied; his teacher's
       word, and his chant again; and the swarm, back at once */
    function goldBegin() {
      const F = play.fight; F.call = 'gold'; F.goldT = 0; F.batchAt = FIGHT.back.at; F.backN = FIGHT.back.n; F.urge = null;
      /* (its light went out through the room from him at the showcase's release, every thing and every outline it crossed
         burning gold, as his sight's own wave does: the fifty-seventh seam. Chad: "empowers with a golden glow that spreads
         throughout the scene, tracing every item and silhouette similar to how the spirit vision works". Build 21: 14 m in
         3.2 s with a slow trail, so the room stays traced in gold while it fades: at 26 m in 2.6 s it crossed the room in a
         fifth of a second and was gone. Here, as it merges into the water, its second wave: the nova's, R109) */
      /* (R141: the water never runs out, so there is no count for R56's infinity sign to stand in: the gold is in the
         edges of his sight, the water and its button) */
      if (kit) { if (kit.edge) kit.edge({ color: [255, 196, 84], k: 0.85, secs: 1.2 }); if (kit.sprayColor) kit.sprayColor(0xffc24a, { size: 1.6 }); }
      if (!F.released) fx('u4goldpower', 1, 0);
      /* (the amulet's light reaches her too: her life at least half back. 18 Nov, photographed: held at 15 through the surge,
         she came into the gold two touches from the loss, and the power he was given was spent guarding a last breath) */
      F.hp = Math.max(F.hp, 50); if (kit && kit.health) kit.health({ k: F.hp / 100 });
      nova();
      play.heat = Math.min(play.heat, 0.5);
      if (kit && kit.pulse) kit.pulse({ bpm: 124, secs: 2.2 });
      objectiveFor('bless');
      queueLine('ph4f3', () => talk(cast.phoB, SECS.ph4f3 || 3));            // "Luang Phor Phiboon is with you. Flick the golden water at the green spirits!"
      queueFn(() => { F.chantHeld = false; if (play.fight === F && F.on && chantNow) chantSing(chantNow); });
    }
    /* THE NOVA (R109, Chad, 19 Nov: "Also it should let out a wave of powerful AOE energy that immediately clears all green
       spirits in one shot. But of course, even after that one shot clear, many more green spirits appear again almost
       instantly after, and player has to spray the golden water at them to keep playing and clearing the green spirits.
       The moment of instant clearing is just to show the power of lp phiboon and not to end the play moment there"): as it
       merges into the water a second wave of its gold goes out from him through the room, quicker and brighter than the
       release's (the whole room in a third of a second, half as bright again: kit.wave's `k`), and every green one, seen or
       not, is struck the moment its front reaches it (kitWave's own curve: the front at reach (1 - (1 - u)^2.2)), bursting
       in gold and burning out in half a second; the sound of a room of them going at once. Twelve more rise round her 0.85 s
       later (FIGHT.back) and the swarm goes on: the golden water is his for the rest of the blessing */
    const WAVE_NOVA = { color: 0xffd36a, secs: 1.4, reach: 14, trail: 0.12, k: 1.5 };
    function nova() {
      const F = play.fight; if (!F) return 0;
      if (kit && kit.wave) kit.wave(WAVE_NOVA);
      let n = 0;
      for (const S of F.shapes) {
        if (S.state === 'gone' || S.state === 'leave') continue;
        const m = S.P.hit, at = m && m.visible ? m.position : S.P.group.position;
        const f = Math.min(0.999, Math.hypot(at.x - yaw.position.x, at.z - yaw.position.z) / WAVE_NOVA.reach);
        const delay = WAVE_NOVA.secs * (1 - Math.pow(1 - f, 1 / 2.2));
        S.state = 'leave'; S.leave = -delay; S.quick = 0.5; hitFlash(S, delay); n++;
      }
      fx('u4goldclear', 0.95, 0);
      if (n) F.lastStrike = F.t;
      return n;
    }
    /* a batch of five to seven from the room's edges, most of them for her (R28: "the green entities should swarm in the
       screen in dramatic numbers, filling the screen with many of them"); `many` asks for that many (the return: R109) */
    function goldBatch(many) {
      const B = FIGHT.batch, n = many > 0 ? many : B.min + Math.floor(fightRnd() * (B.max - B.min + 1)), a0 = fightRnd() * Math.PI * 2;
      let made = 0;
      for (let i = 0; i < n; i++) {
        const u = fightRnd(), to = u < 0.62 ? 'amma' : u < 0.80 ? 'me' : u < 0.88 ? 'pho' : u < 0.94 ? 'ravi' : 'mala';
        const a = a0 + (i + 0.5 * fightRnd()) * (Math.PI * 2 / n), r = B.r0 + (B.r1 - B.r0) * fightRnd();
        const x = CHAIR.x + Math.sin(a) * r, z = CHAIR.z + Math.cos(a) * r;
        if (Math.hypot(x - yaw.position.x, z - yaw.position.z) < 1.2) continue;      // (never risen on top of him)
        if (!spawnRound(x, z, to, 0.40 + 0.1 * fightRnd())) break; made++; }
      if (made) fx(made > 4 ? 'u4surge' : 'u4whisper', 0.55, 0);
    }
    /* one more of them where it is asked to rise (the gold's ring round her) */
    function spawnRound(x, z, to, v) {
      const F = play.fight, P = freeBody(); if (!P) return null;
      const tg = FAMILY[to](); put(P, x, z, faceTo(x, z, tg.x, tg.z));
      take(P, P.slot % 2 ? 'creep' : 'crawl', 0.3);
      const S = { P, to, v, need: 1, hits: 0, state: 'come', t: 0, back: 0, fedAt: -99 };
      F.shapes.push(S); return S;
    }
    /* (R96) THE GREEN ONES, FAINT AND DARK, while his sight is shut in the fight (c_scast.js shadeOf): eased in over a third of
       a second once his sight is home, each as faint as it is there (a released one fades with its glow), hidden the moment
       his sight opens and whenever the fight is not on (a film never runs this: the fight's end and the loss hide them first) */
    let shadeK = 0;
    const GREENS = () => spirits.wander.concat([spirits.large]);
    function shadesOff() {
      shadeK = 0;
      for (const P of GREENS()) if (P && P.shade && P.shade.on) { P.shade.on = false; P.shade.u.uShA.value = 0; for (const t of P.shade.twins) t.visible = false; }
    }
    function shadeTick(wdt) {
      const F = play.fight, v = kit && kit.vision ? kit.vision() : null;
      if (!F || !F.on || !v || v.on || v.r > 0.01 || F.call === 'shown' || getState() !== 'play') { if (shadeK > 0 || F) shadesOff(); return; }
      shadeK = Math.min(1, shadeK + wdt * 3);
      for (const P of GREENS()) {
        if (!P || !P.shade) continue;
        const a = SHADE.a * shadeK * (P.alpha != null ? P.alpha : 1), on = a > 0.004 && !P.gone;
        P.shade.u.uShA.value = a;
        if (on !== P.shade.on) { P.shade.on = on; for (const t of P.shade.twins) t.visible = on; }
      }
    }
    /* (R96) THE FIRST TIME HE SHUTS IT HIMSELF in the fight, his teacher says when to open it again: said as soon as a voice
       is free, while it is still shut (opened before it could be said, it waits for the next time he shuts it) */
    function shutLineTick(open) {
      const F = play.fight; if (!F.shutWant) return;
      if (open || play.closeHold || F.call === 'shown') { F.shutWant = false; return; }
      if (bigWaits(open)) return;                       // (R130: "Open it, now!" first; opened for him, this waits for his next shut)
      if (phoSpeaks('ph4b6', () => talk(cast.phoB, SECS.ph4b6 || 4.4))) { F.shutWant = false; F.shutSaid = true; F.shutSaidAt = F.t; play.restSaid = true; }
    }
    /* (R96: "You can't miss the climax") THE BIG MOMENTS: the rush (the surge, until his call), the big one (while it is in the
       room) and the golden water. Shut through one of them, once the ring on the eye is empty (and not straight after his
       teacher's ph4b6), his teacher calls "Open it, now!"; still shut three seconds after the call, his sight is opened for
       him. Each moment once: seen, by him or for him, it is not called again. Never under the showcase, nor while his
       teacher holds his sight shut */
    const BIG_GRACE = 3;
    /* (R131: the rush and the golden water are the climax now, climaxTick's from the rush to the fight's end: here, the big
       one alone) */
    function bigNow() {
      const F = play.fight;
      if (!F.call && F.shapes.some(S => S.P === spirits.large && (S.state === 'come' || S.state === 'feed'))) return 'large';
      return null;
    }
    function bigTick(open) {
      const F = play.fight, m = bigNow();
      if (!m || F.bigDone.has(m)) { F.bigCall = null; return; }
      if (open) { F.bigDone.add(m); F.bigCall = null; return; }
      if (play.closeHold) return;                      // (R130: no longer waits on the first-shut line; that line waits on this)
      if (!F.bigCall || F.bigCall.m !== m) {
        if (play.heat > STRAIN_EMPTY || (F.shutSaidAt !== null && F.t - F.shutSaidAt < 5)) return;
        if (phoSpeaks('ph4b7', () => talk(cast.phoB, SECS.ph4b7 || 1.5))) F.bigCall = { m, at: F.t + (SECS.ph4b7 || 1.5) + BIG_GRACE };
        return;
      }
      if (F.t >= F.bigCall.at && kit && kit.vision) { kit.vision(true); F.bigDone.add(m); F.bigCall = null; F.urge = null; F.shutFor = 0; }
    }
    function nagTick(open, live) {
      const F = play.fight;
      if (open) { F.nagNext = NAG.first; return; }
      if (play.closeHold || !live || F.call === 'asking' || F.call === 'shown' || F.shutFor < F.nagNext) return;
      if (bigWaits(open)) return;                                                     // (R130: "Open it, now!" first)
      if (F.t - F.lastStrike < NAG.first) { F.nagNext = F.shutFor + 1; return; }      // (his water is reaching them blind: he is doing something)
      const name = NAG.lines[F.nags % NAG.lines.length];
      if (phoSpeaks(name, () => talk(cast.phoB, SECS[name] || 2.6))) { F.nags++; F.nagNext = F.shutFor + (SECS[name] || 2.6) + NAG.again; }
      else F.nagNext = F.shutFor + 0.5;                                               // (a voice is live: asked again in half a second)
    }
    /* THE EYE BUTTON IN THE FIGHT: OPEN when his sight is shut with green ones in the room (straight away at the start and in
       the surge and the gold, once the ring on the eye is empty otherwise: R96); CLOSE when it is open and his heart is near
       its limit (the ring red, STRAIN_WARN: past 1 his nerve drains); nothing under the showcase or while his sight is held
       shut for him */
    function urgeTick(open, live) {
      const F = play.fight; let u = false;
      if (F.call === 'shown' || play.closeHold || F.locked) u = false;
      else if (open) u = play.heat >= STRAIN_WARN && F.call !== 'gold' ? 'close' : false;
      else if (live && (play.heat <= STRAIN_EMPTY || F.t < 8 || F.call)) u = 'open';      // (R96: once the ring is empty; at once at the start and at the big moments)
      if (u !== F.urge) { F.urge = u; if (kit && kit.visionUrge) kit.visionUrge(u); }
    }
    /* (R130, Chad, 20 Nov: "make sure that when the gameplay reaches climax, Grandmaster pho's voiceline of saying 'open
       now! ' takes priority") A CALL DUE: the climax not yet held open, or the big one in the room not yet seen, with his
       sight shut. "Open it, now!" is then the one word his teacher has about his sight: every other (the first-shut line,
       the nags, the strain's two) waits, and none of them is begun */
    function bigWaits(open) {
      const F = play.fight; if (!F || !F.on || open) return false;
      if (F.call) return !F.locked;
      const m = bigNow(); return !!m && !F.bigDone.has(m);
    }
    /* (R131, Chad, 20 Nov: "At climax, if player has spirit vision turned off, pho shouts to open it now, and spirit vision is
       automatically forced open. At climax, if player already has spirit vision turned on, then it is fine, but do not allow
       the player to turn off spirit vision at the climax all the way till the end ... no matter what, the player always is
       guaranteed to get to experience this whole experience from the very start to finish, without missing anything.")
       THE CLIMAX SEEN WHOLE. From the rush to the fight's end: open, it is held open (the engine's lock: a press of the eye
       is refused, and says why); shut, his teacher's own hold (if any) gives way, "Open it, now!" is shouted as soon as a
       voice is free, and his sight is opened for him as the line ends; if no voice comes free in 2.5 s it is opened anyway
       (the line, then late, is not said). His heart is held under the red the while (heatTick), so nothing of the strain
       shuts it or asks him to; the fight's end (fightEnd), a loss's film and a reset let it go */
    function climaxTick() {
      const F = play.fight;
      if (!F.call || F.locked || !kit || !kit.vision) return;
      if (play.closeHold) { play.closeHold = 0; kit.vision(null); }
      const v = kit.vision(); if (!v) return;
      if (v.on) { lockOpen(); return; }
      if (F.climaxCall == null) {
        /* (a call already made for the big one, its line said: kept, so it is never shouted twice) */
        if (F.bigCall) { F.climaxCall = F.bigCall.at - BIG_GRACE; F.bigCall = null; return; }
        if (F.climaxAt == null) F.climaxAt = F.t;
        if (phoSpeaks('ph4b7', () => talk(cast.phoB, SECS.ph4b7 || 1.5))) { F.climaxCall = F.t + (SECS.ph4b7 || 1.5); return; }
        if (F.t - F.climaxAt < CLIMAX.wait) return;
        F.climaxCall = F.t;
      }
      if (F.t >= F.climaxCall) { kit.vision(true); lockOpen(); }
    }
    function lockOpen() {
      const F = play.fight; F.locked = true; F.urge = null; F.shutWant = false; F.shutFor = 0; F.bigCall = null;
      kit.vision({ lock: true, why: W.visionLocked });
      if (kit.visionUrge) kit.visionUrge(false);
    }
    /* (R128, R129, Chad, 20 Nov: "add another grandmaster pho line that says 'when you feel better, open your spirit vision
       again' This is for when the player closes the spirit vision, and the strain has gone, and ready to open again"; "When the
       strain has gone red at the max strain level, have a grandmaster pho line that says 'you're losing control, close your
       spirit vision, and re open it again'") HIS TEACHER ON THE STRAIN. "You're losing control, close your Spirit Vision, and
       re-open it again." when the ring on the eye is full, red at its top (past it his nerve drains: HEAT); "When you feel
       better, open your Spirit Vision again." when, shut with the ring at least near half (his heart's first step, 0.45),
       the ring has emptied and the eye asks to be opened again: a shut his teacher made (the nerve) too, as his hold lets go;
       a shut whose first word was "Good. Breathe. Now open it again." (ph4b6) has had its word. In the sight while he still
       has spirits to look at, and in the blessing (the second in the fight); each once a climb or a shut, 20 s apart at
       least; never while a line plays (the queue, his word or another's), while his teacher holds it shut, under the
       showcase, nor before "Open it, now!" (R130); the climax holds his sight open and his heart under the red (R131), so
       neither is said there. The nags (the sight shut too long) come no sooner than 6 s after the second has ended */
    const STRAIN_LINE = { rest: 0.45, gap: 20 };
    function strainLinesTick() {
      if (!kit || !kit.vision || getState() !== 'play' || play.busy || play.closeHold) return;
      const v = kit.vision(); if (!v) return;
      const open = !!v.on, F = play.fight, fight = !!(F && F.on);
      if (fight && (F.call === 'shown' || F.locked || F.ended)) return;
      if (bigWaits(open)) return;
      const sight = phase === 'sight' && play.opened && play.looked.size < 3, now = wallNow();
      const P = cast.phoB && cast.phoB.group.visible ? cast.phoB : cast.pho;
      if (open) {
        if (play.heat >= 1 && play.topArmed && (sight || phase === 'bless') && now - play.topAt >= STRAIN_LINE.gap &&
            phoSpeaks('ph4b9', () => talk(P, SECS.ph4b9 || 5))) { play.topArmed = false; play.topAt = now; }
        return;
      }
      if (!play.restSaid && play.shutPeak >= STRAIN_LINE.rest && play.heat <= STRAIN_EMPTY && (sight || fight) &&
          now - play.restAt >= STRAIN_LINE.gap && phoSpeaks('ph4b8', () => talk(P, SECS.ph4b8 || 3.6))) {
        play.restSaid = true; play.restAt = now;
        if (fight) F.nagNext = Math.max(F.nagNext, F.shutFor + (SECS.ph4b8 || 3.6) + NAG.first);
      }
    }
    /* THE TURNING POINT: the trance's film, and the decision at its end (the plan's §4.4) */
    function trance() {
      if (!kit || !kit.film) { openDecision(); return; }
      const run = play.run;
      if (!kit.film('trance', { onDone: () => { if (live(run)) { atTurn(); openDecision(); } } })) openDecision();
    }
    /* THE PICTURE WHILE HE CHOOSES (build 21, found on a phone at its real size, 390 x 844: a film from play gives the
       player's look back as it was before it, so the decision opened over wherever he had last looked in the fight, and
       the window covers the lower 57 % of such a screen: the turning point it asks about was out of sight or behind it.
       Episode 4 chapter 2's law, v25.5: HE IS SEEN WHILE THE CHOICE IS MADE.) The decision finds him where the trance's
       last frame stood him, looking where it looked, through the play lens it ended on; while the window is open his look
       is eased (0.8 s, the wall clock) so her face stands in the clear band of THIS screen, from under the stats (where
       they lie over the screen's middle) to the window's top edge, low in the band so the thing on her back and his
       teacher's hand on her head have room over her; where the band is too short, her chin is put just over the window's
       edge. Every ending begins on this look (DEC_EYE, DEC_AT), so the window going is no jump. A Step back gives him
       the look as it stands: nothing is put back, so nothing snaps */
    const DEC = { on: false, t0: 0, p0: 0, y0: 0, p1: null, y1: 0, w: 0, h: 0, at: null, eye: null };
    const _dcE = new THREE.Vector3();
    function atTurn() { camAt(S_EYE, END_AIM()); fLens(PLAY_FOV); DEC.on = false; DEC.at = null; DEC.eye = null; }
    function decideSolve() {
      const P = document.querySelector('#decide .panel'); if (!P || !P.offsetHeight) return null;
      const H = window.innerHeight, W = window.innerWidth, S = document.getElementById('stats'), sr = S ? S.getBoundingClientRect() : null;
      const top = sr && sr.width > 0 && sr.left < W / 2 + 50 && sr.right > W / 2 - 50 ? sr.bottom + 8 : H * 0.07;
      const bot = P.offsetTop; if (bot - top < 48) return null;
      camera.getWorldPosition(_dcE);
      const fc = headOf(cast.amma, AMMA_FACE), tf = Math.tan(camera.fov * Math.PI / 360), hd = Math.hypot(fc[0] - _dcE.x, fc[2] - _dcE.z);
      const elev = (y) => Math.atan2(y - _dcE.y, hd);
      const solve = (y, sy) => elev(y) - Math.atan((H / 2 - sy) / (H / 2) * tf);
      let th = solve(fc[1], top + (bot - top) * 0.7);
      /* (the head's middle: her chin is 12 cm under it) */
      if (H / 2 - (H / 2) * Math.tan(elev(fc[1] - 0.12) - th) / tf > bot - 8) th = solve(fc[1] - 0.12, bot - 8);
      return { p: Math.max(-1.3, Math.min(0.6, th)), y: Math.atan2(-(fc[0] - _dcE.x), -(fc[2] - _dcE.z)) };
    }
    function decideLook(now, st) {
      if (st !== 'decide' || phase !== 'kept') { DEC.on = false; return; }
      if (!DEC.on || DEC.w !== window.innerWidth || DEC.h !== window.innerHeight) {
        DEC.on = true; DEC.t0 = now; DEC.p0 = pitch.rotation.x; DEC.y0 = yaw.rotation.y; DEC.p1 = null;
        DEC.w = window.innerWidth; DEC.h = window.innerHeight; }
      if (DEC.p1 == null) {
        const s = decideSolve(); if (!s) { DEC.t0 = now; return; }
        DEC.p1 = s.p; DEC.y1 = DEC.y0 + angTo(DEC.y0, s.y);
        camera.getWorldPosition(_dcE); const d = 1.2, cp = Math.cos(DEC.p1);
        DEC.eye = [_dcE.x, _dcE.y, _dcE.z];
        DEC.at = [_dcE.x - Math.sin(DEC.y1) * cp * d, _dcE.y + Math.sin(DEC.p1) * d, _dcE.z - Math.cos(DEC.y1) * cp * d];
      }
      const k = smo(c01((now - DEC.t0) / 0.8));
      pitch.rotation.x = lp(DEC.p0, DEC.p1, k);
      yaw.rotation.y = lp(DEC.y0, DEC.y1, k);
    }
    /* where every ending's first frame stands and looks: the decision's own look when it was solved from the place the
       trance left him (a Step back and a walk elsewhere starts the ending from the trance's own last frame instead) */
    const DEC_EYE = () => S_EYE;
    const DEC_AT = () => (DEC.at && DEC.eye && Math.hypot(DEC.eye[0] - S_EYE[0], DEC.eye[2] - S_EYE[2]) < 0.1 ? DEC.at : END_AIM());
    /* every sound the four endings and their close play, warmed as the decision opens (the scenes cue the close's from a
       helper, which the engine's own reading of a scene cannot see) */
    function openDecision() {
      decOpen = true;
      if (warmSounds) warmSounds(['u4scuffle', 'rv4A1', 'u4cry', 'ml4A1', 'u4torn', 'u4endA', 'u4stand', 'am4A1', 'rv4A2', 'ph4A1', 'q4A1',
                      'u4flick', 'u4hiss', 'u4nooo', 'u4patter', 'ml4B1', 'u4chill', 'u4heart', 'u4fall', 'ph4B0', 'ml4B2', 'u4endB', 'ml4B3', 'ph4B1', 'q4B1',
                      'u4tile', 'q4C0', 'u4tile2', 'rv4C1', 'u4endC', 'am4C1', 'ph4C1', 'q4C1', 'u4visoff', 'u4vison', 'u4goldpower', 'u4goldclear', 'ph4D0', 'rv4D1', 'u4endD', 'q4R1', 'rv4R1', 'ml4R1',
                      'ph4D1', 'q4D1', 'u4closemus', 'ph4z0', 'u4release', 'u4steps', 'ml4z1', 'am4z1', 'u4bell', 'ph4z1']);
      if (getState() === 'play') startDecision();
    }
    function keptBegin() { blessStage(); lampLit(true); roomDark(true); setPhase('kept', { complete: false }); const run = play.run; after(1.0, () => { if (live(run)) trance(); }); }

    /* ---------------------------------------------------------------- HIS HAND ON HER HEAD (the blessing): the right
       palm laid on the crown of her head, the fingers forward, the elbow out and down; eased on and off. The point is
       read from her own head each frame (her body breathes) */
    let crownK = 0, crownTo = 0;
    function handOnHead(P, on) { crownTo = on ? 1 : 0; }
    /* (laid after the people's frame has posed him, and taken off by armsBack before the mixer runs again: v11.5. Run
       wherever the people are posed live, play and the decision alike: updateNotes. Her head moves (the trance sits her
       up and forward), so his bow is read from it each frame: bowFor) */
    function crownTick(wdt) {
      crownK += (crownTo - crownK) * Math.min(1, wdt * 1.5);
      const P = cast.phoB; if (!P.ready || !P.group.visible) return;
      const h = HER_CROWN();
      bowSet(P, crownK > 0.01 ? crownK * bowFor(P, h) : 0);         // (the mixer lays it on at his next frame)
      if (crownK > 0.01) crownHand(P, h, crownK);
    }
    /* the palm on the crown (h: the top of her head, HER_CROWN), the fingers forward and a little down, the elbow out and down;
       and, while he bows, his other arm let hang straight from its shoulder (a bow tips the arms with the trunk) */
    function crownHand(P, h, k) {
      const g = P.group.position, fx0 = h[0] - g.x, fz0 = h[2] - g.z, fl = Math.hypot(fx0, fz0) || 1;
      handTo(P, 'R', [h[0] - fx0 / fl * 0.02, h[1] + 0.012, h[2] - fz0 / fl * 0.02], [fx0 / fl, -0.25, fz0 / fl], [0, -1, 0], k, { out: 0.32, down: 0.3 });
      const B = P.bow, bw = B ? B.a.getEffectiveWeight() * B.max : 0;
      if (bw > 2 && B.lsh) { B.lsh.getWorldPosition(_bwv); P.group.getWorldQuaternion(_bwq); _bwx.set(1, 0, 0).applyQuaternion(_bwq);
        handTo(P, 'L', [_bwv.x + _bwx.x * 0.04, _bwv.y - 0.6, _bwv.z + _bwx.z * 0.04], [0, -1, 0], [-_bwx.x, 0, -_bwx.z], k * Math.min(1, (bw - 2) / 8), { out: 0.12, down: 0.7 }); }
    }
    /* HIS BOW FROM THE WAIST (18 Nov: in the trance she sits up and forward, and her crown stood 0.6 to 0.8 m out from the
       right shoulder of a man upright behind her chair's handles; his arm reaches about 0.6: in the film's photographs his
       arm pointed at her head across the air). His trunk is turned forward about his own left-right line at his hip
       joints, as far as the reach asks and no further (bowFor), by an ADDITIVE take in his own mixer (bowSet): a turn
       laid on a bone after the mixer would be laid on itself again wherever the take holds that bone still (the v11.5
       law), and a take of the mixer's own is undone by the mixer. Its numbers are read once off his stand as he lands */
    const BOW_MAX = 38, _bwv = new THREE.Vector3(), _bwq = new THREE.Quaternion(), _bwx = new THREE.Vector3(), _bwp = new THREE.Vector3(), _bws = new THREE.Vector3();
    const boneOfP = (P, nm) => { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
    whenReady(cast.phoB, (P) => {
      const hp = boneOfP(P, 'Hips'), lu = boneOfP(P, 'LeftUpLeg'), ru = boneOfP(P, 'RightUpLeg'), sh = boneOfP(P, 'RightArm'), el = boneOfP(P, 'RightForeArm'), wr = boneOfP(P, 'RightHand'), lsh = boneOfP(P, 'LeftArm');
      if (!hp || !lu || !ru || !sh || !el || !wr || !P.mixer) { console.warn('phoB: no bones to bow with'); P.bow = null; return; }
      put(P, P.home.x, P.home.z, P.home.ry); pose(P, 'Sit_to_Stand_Transition_M', 5.85); P.group.updateWorldMatrix(true, true);
      const inv = new THREE.Matrix4().copy(P.group.matrixWorld).invert(), at = (b) => b.getWorldPosition(new THREE.Vector3()).applyMatrix4(inv);
      const piv = at(hp), s0 = at(sh), e0 = at(el), w0 = at(wr), reach = s0.distanceTo(e0) + e0.distanceTo(w0) + 0.07;
      /* (the bow is at his hip joints, as a body bows: his hips turned about his own left-right line, read in the hips'
         frame as he stands, and each thigh turned back by the same turn seen from it, so his legs stand where they stood:
         a thigh's back-turn is its own turn's conjugate of the hips', exact at any share of the bow) */
      const qg = P.group.getWorldQuaternion(new THREE.Quaternion()), qh = hp.getWorldQuaternion(new THREE.Quaternion());
      const ax = new THREE.Vector3(1, 0, 0).applyQuaternion(qg).applyQuaternion(qh.invert()).normalize();
      const dH = new THREE.Quaternion().setFromAxisAngle(ax, BOW_MAX * Math.PI / 180), dHi = dH.clone().invert();
      const dL = lu.quaternion.clone().invert().multiply(dHi).multiply(lu.quaternion), dR = ru.quaternion.clone().invert().multiply(dHi).multiply(ru.quaternion);
      const tr = (b, q) => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', [0, 1], [q.x, q.y, q.z, q.w, q.x, q.y, q.z, q.w]);
      const clip = new THREE.AnimationClip('bow', 1, [tr(hp, dH), tr(lu, dL), tr(ru, dR)], THREE.AdditiveAnimationBlendMode);
      const a = P.mixer.clipAction(clip); a.blendMode = THREE.AdditiveAnimationBlendMode; a.setEffectiveWeight(0); a.play();
      P.bow = { a, max: BOW_MAX, piv, sh: s0, reach, lsh };
    });
    /* the bow, in degrees, that brings the crown `h` within nine tenths of his reach (his shoulder turned with his trunk
       about the spine's joint, in his own frame) */
    function bowFor(P, h) {
      const B = P.bow; if (!B) return 0;
      P.group.updateWorldMatrix(true, false); _bwp.set(h[0], h[1] + 0.012, h[2]);
      const y = B.sh.y - B.piv.y, z = B.sh.z - B.piv.z;
      let was = 0;      // (v35.0: the bow between two of these half degrees, by how far short each falls: it went from one to the next, and as she bent forward his head went after her half a centimetre at a time, a tremble)
      for (let d = 0; d <= B.max; d += 0.5) { const th = d * Math.PI / 180;
        _bws.set(B.sh.x, B.piv.y + y * Math.cos(th) - z * Math.sin(th), B.piv.z + y * Math.sin(th) + z * Math.cos(th)).applyMatrix4(P.group.matrixWorld);
        const far = _bws.distanceTo(_bwp) - B.reach * 0.9; if (far <= 0) return d > 0 ? d - 0.5 + 0.5 * was / (was - far) : 0; was = far; }
      return B.max;
    }
    function bowSet(P, deg) { const B = P.bow; if (!B) return; B.a.setEffectiveWeight(Math.max(0, Math.min(1, deg / B.max))); }

    /* ================================================================ WHAT HE CAN PRESS (stage.hotspots)
       Each a press (tap, click or E: Chad's rule of v21.9), each with its mark on the thing, each offered only while it
       is live and no line is handing off (v12.5, v21.21). A mark rides the person it is on (spotsTick). */
    const _hv = new THREE.Vector3();
    /* (R137) a tap is told in the screen's own points (the engine's hotspotTap hands on the finger's clientX and clientY):
       this test once measured them against the thing's place from -1 to 1 across the screen, so no tap on a person or a
       thing here ever pressed it, and only the badge at the foot of the screen did (the same slip episode 4 chapter 1
       found and mended at its CP8). A tap within `frac` of the screen's narrower side of the thing, or of the mark drawn
       over it (the spot's own pos and markY: `this` is the spot), presses it */
    const markHit = (posF, frac = 0.1) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      const pts = [[p.x, p.y, p.z]];
      if (this && this.pos) pts.push([this.pos.x, (this.pos.y ?? 1.0) + (this.markY ?? 0.55), this.pos.z]);
      return pts.some(([px, py, pz]) => { _hv.set(px, py, pz).project(camera);
        return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r; });
    };
    const hsRavi = { id: 'ravi', pos: { x: 0, y: 1.6, z: 0 }, radius: 2.4, prompt: W.hotRavi, hits: markHit(RAVI_HEAD, 0.13),
      enabled: () => phase === 'history' && !play.busy && !play.learned.has('r'), onInteract() { return learn('r', [['rv4h1', cast.ravi], ['rv4h2', cast.ravi]]); } };
    const hsMala = { id: 'mala', pos: { x: 0, y: 1.5, z: 0 }, radius: 2.4, prompt: W.hotMala, hits: markHit(MALA_HEAD, 0.13),
      enabled: () => phase === 'history' && !play.busy && !play.learned.has('m'), onInteract() { return learn('m', [['ml4h1', cast.mala]]); } };
    const hsAmma = { id: 'amma', pos: { x: CHAIR.x, y: 1.2, z: CHAIR.z }, radius: 1.9, prompt: W.hotAmma, hits: markHit(AMMA_HEAD, 0.13),
      enabled: () => phase === 'history' && !play.busy && play.learned.size === 5 && !play.spoke, onInteract() { return ammaSpeaks(); } };
    const hsTell = { id: 'tell', pos: { x: STOOL.x, y: 1.3, z: STOOL.z }, radius: 2.4, prompt: W.hotTell, hits: markHit(PHO_HEAD, 0.13),
      enabled: () => phase === 'history' && !play.busy && play.spoke && !play.told, onInteract() { return tellPho(); } };
    /* the three presences, looked at through the vision: aim, and press (the mark grows when it is aimed at) */
    const lookSpot = (c, P, line, frac) => ({ id: 'look' + c, pos: { x: 0, y: 1.0, z: 0 }, radius: 9, aim: 0.24, pressAim: true, markFar: 9, markY: 0.15, prompt: W.hotLook,
      hits: markHit(() => { const h = P().hit; return h ? h.position : { x: 0, y: -9, z: 0 }; }, frac),
      enabled: () => phase === 'sight' && !play.busy && play.opened && visOpen() && !play.looked.has(c), onInteract() { return lookPresence(c, line); } });
    const hsLook1 = lookSpot('1', () => spirits.oppress, 'q4s1', 0.12), hsLook2 = lookSpot('2', () => spirits.appa, 'q4s2', 0.12), hsLook3 = lookSpot('3', () => spirits.wander[1], 'q4s3', 0.14);
    const STORY_SPOTS = [hsRavi, hsMala,
      { id: 'folder', pos: { x: FOLDER_AT.x, y: FOLDER_AT.y, z: FOLDER_AT.z }, radius: 1.8, prompt: W.hotFolder, markY: 0.25, hits: markHit(() => FOLDER_AT, 0.1),
        enabled: () => phase === 'history' && !play.busy && !play.learned.has('f'), onInteract() { return readLetters(); } },
      { id: 'old', pos: { x: OLDPHOTO_AT.x, y: OLDPHOTO_AT.y, z: OLDPHOTO_AT.z }, radius: 1.9, prompt: W.hotOld, markY: 0.3, hits: markHit(() => OLDPHOTO_AT, 0.1),
        enabled: () => phase === 'history' && !play.busy && !play.learned.has('o'), onInteract() { return lookOld(); } },
      { id: 'appa', pos: { x: APPA_PHOTO_AT.x, y: APPA_PHOTO_AT.y, z: APPA_PHOTO_AT.z }, radius: 1.9, prompt: W.hotAppa, markY: 0.3, hits: markHit(() => APPA_PHOTO_AT, 0.1),
        enabled: () => phase === 'history' && !play.busy && !play.learned.has('a'), onInteract() { return learn('a', [['q4h2', null]]); } },
      hsAmma, hsTell, hsLook1, hsLook2, hsLook3,
      { id: 'water', pos: { x: SMALLBOWL_AT.x, y: 0.3, z: SMALLBOWL_AT.z }, radius: 1.8, prompt: W.hotWater, markY: 0.3, hits: markHit(() => SMALLBOWL_AT, 0.1),
        enabled: () => phase === 'bless' && !play.busy && !play.water, onInteract() { return takeWater(); } }];
    function spotsTick() {
      const r = RAVI_HEAD(); Object.assign(hsRavi.pos, r); hsRavi.pos.y -= 0.35;
      const m = MALA_HEAD(); Object.assign(hsMala.pos, m); hsMala.pos.y -= 0.35;
      const p = PHO_HEAD(); hsTell.pos.x = p.x; hsTell.pos.z = p.z; hsTell.pos.y = p.y - 0.4;
      for (const [hs, P] of [[hsLook1, spirits.oppress], [hsLook2, spirits.appa], [hsLook3, spirits.wander[1]]]) { const h = P.hit; if (h) { hs.pos.x = h.position.x; hs.pos.y = h.position.y - 0.15; hs.pos.z = h.position.z; } }
    }

    /* ---------------------------------------------------------------- WHERE THE WATER GOES (the engine's shot path)
       stage.shootables: what the lens's line may reach. Nothing is refused at her altar (R134, Chad, 20 Nov: "allow flicking
       water at the altar, instead of showing the 'not at her altar' warning": the refusal and its words are gone). The
       water never runs out (R141, 21 Nov: "completely and cleanly and safely remove the reload water mechanism"): the
       weapon is the engine's `unlimited` (a_head.js), so the sign over his teacher's bowl (R127), its tap (R133), R (R136)
       and the motes of a refill (R63) are gone with it */
    function shootables() { const out = []; for (const P of [spirits.appa, spirits.large].concat(spirits.wander)) if (P.hit && P.hit.visible) out.push(P.hit); return out; }
    /* ---------------------------------------------------------------- the story's frame, its start and its reset */
    function storyTick(wdt, t) {
      spotsTick(); hitsTick(); scareTick(); doorTick(wdt); heatTick(wdt);   // (the fan, the lamp and the glass: updateNotes, film or play; his hand on her head: updateNotes, play and the decision)
      fightTick(wdt);
      strainLinesTick();                                                  // (R128, R129: after the fight's frame, so a call due is made first)
      shadeTick(wdt);                                                     // (R96: the green ones as faint dark shapes while his sight is shut)
      hitFxTick();                                                        // (R81: every strike seen)
      /* (R58, Chad, 18 Nov evening: "why reloading and continuing game allows me to flick water even before that part of
         the gameplay begins"): the bag keeps the water from a run that reached the blessing (a Continue, a loss's start
         again), and the engine has the water out whenever the bowl is in his hand. So it is offered only in the blessing,
         once he has taken it: derived on the frame (v11.1), written only when it changes, asked again after a reset */
      const waterUp = phase === 'bless' && !!play.water;
      if (kit && kit.weaponOut && waterLast !== waterUp) { waterLast = waterUp; kit.weaponOut(waterUp ? null : false); }
      if (play.loseWait && getState() === 'play' && kit && kit.lose && kit.lose(LOSS())) play.loseWait = false;
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      /* (a jump from one phase to another drops what the last one had queued: its lines, its timers, its busy hand-off:
         the v21.25 law, a phase jump leaves the line queue full) */
      phase = R.p; play.run++; play.busy = false; lineQ.length = 0; speakReset();
      if (R.p === 'history') historyBegin(R, !saved || !R.learned.length);
      else if (R.p === 'sight') sightBegin(R, false);
      else if (R.p === 'bless') blessBegin(R, false);
      else keptBegin();
    }
    function storyReset() {
      play.run++; play.busy = false; play.learned = new Set(); play.spoke = false; play.told = false; play.peeked = false;
      play.opened = false; play.looked = new Set(); play.closed = false; play.read = false; play.water = false; play.briefed = false;
      play.fight = null; play.appaGone = false; play.nerveOut = false; play.heat = 0; play.heatStep = 0; play.closeHold = 0; play.breathSaid = -99; play.loseWait = false; play.why = false;
      play.sightWas = false; play.shutPeak = 0; play.restSaid = true; play.topArmed = true; play.topAt = -99; play.restAt = -99;
      shadesOff();
      play.fanK = 1; play.fanTo = 1; play.scareSeed = SCARE_SEED; play.scareAt = 0; play.scared = new Set(); play.doorTo = -0.12; play.doorK = -0.12;
      play.fogged = false; play.fogAt = 0; fogK = 0; fogTo = 0; lampK = 0; lampTo = 0; crownK = 0; crownTo = 0; oppLooked = ''; wanderNext = 2;
      decOpen = false; bowlOnFloor.visible = true; chantNow = null; stoolTo(0); bowlsOnStool(false); waterLast = null; hitFxReset();
      DEC.on = false; DEC.p1 = null; DEC.at = null; DEC.eye = null;
      for (const P of spirits.wander.concat([spirits.large, spirits.appa, spirits.oppress])) { P.gone = false; P.alpha = 1; }
      if (kit) { kit.bar(null); if (kit.weaponBlock) kit.weaponBlock(null); if (kit.visionUrge) kit.visionUrge(false);
        if (kit.health) kit.health(null); if (kit.edge) kit.edge(null); if (kit.sprayColor) kit.sprayColor(null); if (kit.weaponGlow) kit.weaponGlow(false); }
      lookAt0('FLAT'); castHome(); spiritsHome(); soundReset(); whenReady(cast.phoB, (P) => bowSet(P, 0));
    }
    function storySnap() { return { phase, learned: [...play.learned], looked: [...play.looked], water: play.water, fight: play.fight ? +play.fight.k.toFixed(3) : null, heat: +play.heat.toFixed(2),
      hp: play.fight ? play.fight.hp : null, call: play.fight ? play.fight.call : null, why: play.why }; }

    /* ====================================================== THE FLAT'S SOUND (M8; masters/v27.0/sound.sh made every file)
       THE BEDS, each eased toward what the beat wants (chapter 3's mixBeds; the engine ducks every bed 8 dB under a voice):
       the living room's own tone (its fan and fridge and the building round it) and the estate's night at the windows
       while the lights are on, and history's quiet music under them; once the room dies (the blessing), the dark room,
       and the wanderers' whispers while any of them is on the floor. Spirit Vision's own bed and music are the engine's
       (DATA.vision.sound), brought up with its wave while the world's beds are drawn back under it (its duck).
       THE LEVELS: every bed file is at -30 dBFS by its average (sound.sh), so a volume here says where it stands with
       nobody speaking: the room at -35 (the house's quiet place), the windows at -38 under it, the dark room at -34, the
       whispers at -35 and round him; history's music (a loop at its own -3 dBFS peak, -29 by its average) at -36 under the room.
       In a film the beds are the film's (filmBed: a film writes it from its own clock; every film cues the rest itself) */
    const BED = { flat: 0.56, estate: 0.4, hist: 0.45, dark: 0.63, whisper: 0.56, corr: 0.56 };
    const bedMix = { flat: 0, estate: 0, hist: 0, dark: 0, whisper: 0, corr: 0 };
    const filmBed = { on: false, flat: 0, estate: 0, hist: 0, dark: 0, whisper: 0, corr: 0 };
    const BED_EASE = { flat: 1.0, estate: 1.0, hist: 1.8, dark: 1.2, whisper: 0.8, corr: 0.8 };
    function mixBeds(wdt, st) {
      if (!(wdt > 0)) return;
      const want = { flat: 0, estate: 0, hist: 0, dark: 0, whisper: 0, corr: 0 };
      if (st === 'cine') { if (filmBed.on) for (const k in want) want[k] = filmBed[k]; }
      else if (st === 'title' || st === 'chapter') { /* all at 0: the title and the card hear nothing of the flat */ }
      else {
        const dark = lookName === 'DARK';
        want.flat = dark ? 0 : BED.flat; want.estate = BED.estate * (dark ? 0 : 1);
        want.dark = dark ? BED.dark : 0;
        want.hist = phase === 'history' && !dark ? BED.hist : 0;
        const F = play.fight; want.whisper = F && F.on ? BED.whisper * Math.min(1, F.shapes.filter(S => S.state !== 'gone').length / 2) : 0;
      }
      for (const k in bedMix) bedMix[k] += (want[k] - bedMix[k]) * (1 - Math.exp(-wdt / BED_EASE[k]));
      const B = DATA.ambience.beds; B[0][1] = bedMix.flat; B[1][1] = bedMix.estate; B[2][1] = bedMix.hist; B[3][1] = bedMix.dark; B[4][1] = bedMix.whisper; B[5][1] = bedMix.corr;
    }
    /* THE FIGHT'S MUSIC, one pass from the fight's first second (a bed runs from the chapter's start, so a piece that builds
       in three waves is begun where the fight begins): a one-shot, held so the fight's end, a bookmark and a reset can stop
       it; at 0.35 its average stands about 11 dB under a voice. A film is never under it (a scene stops the world's sounds) */
    /* (18 Nov: the blessing runs 116 s at its own pace and slows while the shapes crowd her or her teacher, so a fight may
       outlast the one pass, 150 s, and was silent after it. Its body, looped (sound.sh u4fightloop: the flattest 48 s of
       the same take, its join crossfaded, padded for the insets), comes in under the pass's last 3 s and holds to the
       end: fightMusTick, on the fight's frames) */
    let fightMus = null, fightLoop = null;
    const FIGHT_VOL = 0.35;
    function fightMusOn() { fightMusOff(); if (worldSfx && !(soundOff && soundOff())) { fightMus = worldSfx('u4fightmus', FIGHT_VOL, 1, 0) || null; if (fightMus && fightMus.context) fightMus.__t0 = fightMus.context.currentTime; } }
    function fightMusOff() { for (const a of [fightMus, fightLoop]) if (a) { try { a.stop(); } catch (e) { } } fightMus = null; fightLoop = null; }
    function fightMusTick() {
      if (!fightMus || fightLoop || !fightMus.buffer || !fightMus.context || fightMus.__t0 == null) return;
      const ac = fightMus.context, now = ac.currentTime, left = fightMus.buffer.duration - (now - fightMus.__t0);
      if (left > 3.2 || !worldSfx) return;
      const L = worldSfx('u4fightloop', FIGHT_VOL, 1, 0); if (!L || !L.buffer) return;
      fightLoop = L; L.loop = true; L.loopStart = 0.06; L.loopEnd = Math.max(0.2, L.buffer.duration - 0.06);
      if (L.__g) { L.__g.gain.cancelScheduledValues(now); L.__g.gain.setValueAtTime(0, now); L.__g.gain.linearRampToValueAtTime(FIGHT_VOL, now + 3); }
      if (fightMus.__g) { fightMus.__g.gain.cancelScheduledValues(now); fightMus.__g.gain.setValueAtTime(FIGHT_VOL, now); fightMus.__g.gain.linearRampToValueAtTime(0, now + Math.max(0.2, left - 0.1)); }
    }
    /* THE ESTATE'S OWN NOISES, one at a time on the chapter's clock from their own seeded stream (e3c3's shape, v21.13): a
       lift's chime far down the corridor, slippers passing outside the gate, the rubbish chute, a dog far off, a gecko on
       the wall, a motorbike far below. Each panned to where it comes from, a third quieter while a line is said, never two
       at once; in history and the sight only (the blessing has its own sound); in play only; reset() rewinds the stream.
       Each file's loudest twentieth of a second is at -14 dBFS (sound.sh), so these stand at -27 to -30, under the room */
    const AMB_SEED = 0x2704;
    let ambSeed = AMB_SEED, ambAt = 0, ambBusy = 0, ambLast = '', ambN = 0;
    function ambRand() {
      ambSeed = (ambSeed + 0x6D2B79F5) | 0; let t = ambSeed;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function panAt(x, z) {
      const dx = x - yaw.position.x, dz = z - yaw.position.z, a = Math.atan2(dx, -dz) + yaw.rotation.y;
      return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75);
    }
    const AMB = [
      { n: 'u4os1', v: 0.2, len: 4.0, at: () => ({ x: 6, z: -2.5 }) },                                    // the lift, down the corridor
      { n: 'u4os2', v: 0.24, len: 4.0, at: () => ({ x: 0.4 + ambRand() * 2, z: -1.4 }) },                 // slippers, past the gate
      { n: 'u4os3', v: 0.2, len: 3.0, at: () => ({ x: 4, z: -2.0 }) },                                    // the rubbish chute
      { n: 'u4os4', v: 0.16, len: 3.0, at: () => ({ x: -8, z: 2 + ambRand() * 4 }) },                     // a dog, far off, out of the windows
      { n: 'u4os5', v: 0.2, len: 2.0, at: () => ({ x: ambRand() < 0.5 ? ROOMS.living.x0 : ROOMS.living.x1, z: 1 + ambRand() * 3 }) },   // a gecko, on a wall
      { n: 'u4os6', v: 0.16, len: 5.0, at: () => ({ x: -12, z: ambRand() * 6 }) },                        // a motorbike, far below
    ];
    function ambTick() {
      if (!worldSfx || (soundOff && soundOff())) return;
      if (!(phase === 'history' || phase === 'sight') || play.busy) { ambAt = 0; return; }
      if (!ambAt) { ambAt = dayClock.t + 4 + ambRand() * 6; return; }
      if (dayClock.t < ambAt || dayClock.t < ambBusy) return;
      let k = Math.floor(ambRand() * AMB.length);
      if (AMB[k].n === ambLast) k = (k + 1 + Math.floor(ambRand() * (AMB.length - 1))) % AMB.length;
      const sd = AMB[k], at = sd.at();
      const vol = sd.v * (dayClock.t < speak.until ? 0.66 : 1) * (0.85 + 0.3 * ambRand());
      if (worldSfx(sd.n, vol, 0.95 + 0.1 * ambRand(), panAt(at.x, at.z))) {
        ambN++; ambLast = sd.n; ambBusy = dayClock.t + sd.len + 0.8;
        ambAt = dayClock.t + 10 + ambRand() * 12;
      } else ambAt = dayClock.t + 1.5;
    }
    /* HIS BARE FEET ON HER TILES (his shoes are at the rack outside, as a guest's are): the two takes a phone plays, dealt
       from a seeded stream so no fall comes twice running (the engine asks every footfall, stage.stepSound, v16.0) */
    const STEPS_TILE = ['u4tile', 'u4tile2'];
    const TILE_SEED = 0x2705;
    let tileSeed = TILE_SEED, tileLast = -1;
    function stepNext() {
      tileSeed = (tileSeed * 1664525 + 1013904223) >>> 0;
      let j = Math.floor(tileSeed / 4294967296 * (STEPS_TILE.length - (tileLast < 0 ? 0 : 1)));
      if (tileLast >= 0 && j >= tileLast) j++;
      tileLast = j; return STEPS_TILE[j];
    }
    function soundReset() {
      ambSeed = AMB_SEED; ambAt = 0; ambBusy = 0; ambLast = ''; ambN = 0; for (const k in bedMix) bedMix[k] = 0; filmBed.on = false;
      tileSeed = TILE_SEED; tileLast = -1; fightMusOff(); chantStop();
    }
    /* ================================================================ THE FILMS' PICTURES (M7; the plan's §4.4 to §4.5)
       Every film is HIS EYES (the grown Master Zavier is never seen: CLAUDE.md, v24.56): the lens stands where he
       stands, turns and narrows, and never moves through the people. Every picture is a pure function of the film's
       clock (v6.4): people are POSED at the moment the clock asks for (pose), a look laid on at once (lookNow), the
       vision's wave held at the radius the clock gives it (kit.vision({ r })), so a seek, a skip and a slow phone land on
       the same picture. A shot is a track of keys (track): a key's eye, its aim and its lens for a phone and a desk; a
       move between two keys is eased (a smooth function of the clock, v25.5), a key marked `cut` is a cut. A phone's
       frame is a third of a desk's width, so a group a desk holds is a phone's pan from one face to the next. */
    const FM = { key: '', once: new Set(), lit: '', must: null, endK: 0, onA: 0, onO: 0 };
    const PLAY_FOV = camera.fov;                                              // the lens play is seen through (a film that ends in the clear ends on it)
    const _ffv = new THREE.Vector3();
    function fLook(name, secs = 0) { if (FM.lit !== name) { FM.lit = name; lookAt0(name, secs); } }
    function onceAt(id, t, at, fn, span = 1.5) { if (t >= at && t < at + span && !FM.once.has(id)) { FM.once.add(id); fn(); } }
    function fLens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    function camAt(p, q, roll = 0) {
      yaw.position.set(p[0], p[1], p[2]);
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(dy, Math.hypot(dx, dz));
      camera.rotation.z = roll;
      stockLod();                                  // (the levels of detail for THIS frame's lens, never the last one's: v24.22)
      /* THE PEOPLE'S LEVELS TOO (v35.0): until then every film drew Amma, Mala and Ravi from their lighter bodies, however near the lens came (0.67 m), their full ones loaded and hidden, against Chad's v26.5 ("30k triangles up close should never have been allowed"). Where Spirit Vision's wave has reached them they are the lighter ones as they were:
         the negative is drawn from a body's own folds, and the full one's break it into patches. An ending is entered from play, where he stands beside them, and kept their full bodies to its last picture: so it does still (FM.whole) */
      { const v = kit && kit.vision ? kit.vision() : null, r = v ? v.r : 0, keep = []; camera.getWorldPosition(_ffv);
        for (const P of [cast.amma, cast.mala, cast.ravi]) if (P) { keep.push([P, P.force]); if (FM.whole) P.force = P.lv[0] ? 0 : 1; else if (r > 0.01 && r > Math.hypot(P.group.position.x - _ffv.x, P.group.position.z - _ffv.z) - 0.35) P.force = 1; }
        peopleLevels(); for (const [P, f] of keep) P.force = f; }
    }
    function headOf(P, fb) { if (P && P.ready && P.head && P.group.visible) { P.head.getWorldPosition(_ffv); return [_ffv.x, _ffv.y, _ffv.z]; } return fb; }
    function shot(eye, at, fPhone, fDesk, roll = 0) { fLens(isNarrow() ? fPhone : fDesk); camAt(eye, at, roll); }
    const v3 = (o) => (typeof o === 'function' ? o() : o);
    /* a track of keys: { t, eye, at, fp, fd, roll, cut }. Between two keys the lens eases from one to the next; a key
       marked `cut` is jumped to at its time (the one before it held until then) */
    /* (a shot's keys must run forward in time: the close's family shot ran 21.6 then 21.3 and never held, and nothing
       said so (18 Nov). Said now, once for each pair, as a console error every probe counts) */
    const keysBad = new Set();
    function track(t, K) {
      for (let j = 1; j < K.length; j++) if (K[j].t < K[j - 1].t) { const w = (K[j - 1].name || '') + '@' + K[j - 1].t.toFixed(2) + ' > ' + (K[j].name || '') + '@' + K[j].t.toFixed(2);
        if (!keysBad.has(w)) { keysBad.add(w); console.error('e4c4: a film\'s camera keys run backwards in time: ' + w); } }
      let i = 0; while (i < K.length - 1 && t >= K[i + 1].t) i++;
      { let c = i; while (c > 0 && !K[c].cut) c--; FM.seg = Math.round(K[c].t * 1000) + K.length * 1e6; FM.segT = K[c].t; }      // (which picture stands, and since when: c_zface.js)
      const A = K[i], B = K[i + 1];
      if (!B || B.cut) { shot(v3(A.eye), v3(A.at), A.fp, A.fd, A.roll || 0); FM.shot = A.name || ''; return; }
      const v = c01((t - A.t) / Math.max(1e-3, B.t - A.t)), u = B.turn === 'quick' ? (v < 0.5 ? 2 * v * v : 1 - 2 * (1 - v) * (1 - v)) : smo(v);      // (v35.0: 'quick': a head thrown round, gathering as evenly as it is spent: the most of a turn that a head makes in the time)
      const fl = lp(isNarrow() ? A.fp : A.fd, isNarrow() ? B.fp : B.fd, u);
      const e = lp3(v3(A.eye), v3(B.eye), u); if (B.steps && Array.isArray(e)) e[1] -= 0.018 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * B.steps * u)) * Math.sin(Math.PI * u);      // (v35.0: `steps`: he walks this stretch, so many steps of it: a dip of his eyes with each, none at its two ends)
      fLens(fl); camAt(e, lp3(v3(A.at), v3(B.at), u), lp(A.roll || 0, B.roll || 0, u));
      FM.shot = (A.name || '') + '>' + (B.name || '');
    }
    /* a take run between two of its own moments over a stretch of the film's clock (eased at both ends) */
    const runOf = (t, t0, t1, a, b) => lp(a, b, smo(c01((t - t0) / (t1 - t0))));
    /* a take held on a small stretch of itself, there and back on the film's clock (a stillness that breathes) */
    const pingOf = (t, from, len, secs) => from + len * (0.5 - 0.5 * Math.cos(Math.PI * 2 * t / secs));
    /* (v35.0) a take running at its own pace until `t0` (its moment then `a`), slowed to a stand at `top`, and from there held on the stretch between `from` and `top`, there and back in `secs` */
    const heldAt = (t, t0, a, top, from, secs) => { const T = 2 * (top - a), u = (t - t0) / T; return u <= 0 ? a + (t - t0) : u < 1 ? a + T * (u - u * u / 2) : pingOf(t - t0 - T + secs / 2, from, top - from, secs); };

    /* WHERE EVERYONE IS AT THE TURNING POINT (the trance's last frame is where every ending begins) */
    /* (18 Nov: from 1.12, 4.45 her face was a profile in every close shot of the trance; here she is three quarters to him,
       a pace from her left knee, clear of the lamp at the altar's foot and of Appa by his photograph) */
    const S_EYE = [0.55, 1.62, 4.42];                                         // he stands at her front left, by her goddess's wall
    /* where he watches the close from: her front left, before Appa's photograph and the master bedroom's door (18 Nov,
       photographed twice: from 1.12, 4.45 Ravi stood on the line from his eyes to her, his back filling every shot, and
       his teacher's word was a dark doorway and an arm; from 1.30, 4.93, against the wall, her altar's cabinet stood
       across the line to Mala and Appa stood a step from the lens). Here he is in front of the cabinet's face, Mala is
       seen at her right beyond her, Ravi kneels at her left below her face, and his teacher stands clear behind her */
    const CLOSE_EYE = [1.30, 1.62, 4.55];
    /* (ending B: where the thing comes to, a hand's breadth from his eyes, on the line from her back to him; and that line) */
    const TOWARD = (() => { const dx = CHAIR.x - S_EYE[0], dz = CHAIR.z - 0.3 - S_EYE[2], l = Math.hypot(dx, dz); return [dx / l, dz / l]; })();
    const COMES = [S_EYE[0] + TOWARD[0] * 0.36, 1.1, S_EYE[2] + TOWARD[1] * 0.36];
    /* RAVI'S RUSH IS THE TAKE'S OWN (its travel, 2.94 m, measured: tools/probes/takepath.mjs). His group stands where the
       take begins, at the room's edge in the passage to the kitchen, turned so the take's own line (8.5 degrees to his
       right of his front) ends a step from her chair, R1, clear of the armchair's back. (18 Nov: he was moved from the
       sofa's end to R1 while the take travelled too, so his body ran five metres and through the wall, and the armchair
       stood across that line; every hold of the take's end at R1 put him three metres past it) */
    const RS = { x: 3.70, z: 4.00, ry: -1.621 }, R1 = { x: 0.82, z: 3.42 };
    /* THE STOOL SET ASIDE FOR HIM (v35.0, read in the pictures and measured on his skin): his rush ends where his teacher's stool stands, with the blessed bowl on it since the blessing (R53): he stood through its seat with his hand in the bowl all the time the question waited and all through ending B, and walked
       through both to his mother in C and D. It has stood back between him and his teacher since the trance (moved while the lens is on her daughter: neither place is in the picture from 2.6 to 7.4 s), and each ending begins with it there and sets it, while no lens sees it go or come, where nobody's skin comes over it for the rest of that ending (every body's, five pictures a second, 4 cm of floor by 4 cm):
       A at the wall (its bowl is in no picture of A after the first second); B before her son's knees, where he sees its bowl from the floor at the picture's right as ever; D, once her son is down beside her, a hand to the altar's side of its own place; C the same, and at the wall till then: that lens goes round by it after him while his sight is open, and holy things shine through a body in it. Back at her left with the history (storyReset) */
    const STOOL_AT = [STOOL, { x: 0.46, z: 3.12 }, { x: 1.45, z: 4.85 }, { x: 0.62, z: 3.80 }, { x: 0.80, z: 3.28 }];
    function stoolTo(k) { const g = (things.w4stool || [])[0], b = (things.w4bigbowl || [])[0], q = STOOL_AT[k]; if (!g || g.position.x === q.x) return; g.position.x = q.x; g.position.z = q.z;
      if (b && b.position.y > 0.2) { b.position.x = q.x; b.position.z = q.z; bowlOnFloor.position.x = q.x + BOWLS_UP.small.dx; bowlOnFloor.position.z = q.z + BOWLS_UP.small.dz; } }
    /* ENDING C'S LENSES (18 Nov, re-staged from its photographs: aimed at R1, his face came to a phone's edge; and once
       he knelt, from over his shoulder, his head hid her face through the cry, the light and her eyes opening). His head
       where the decision holds him, measured (tools/probes/e4c4who.mjs: 0.88, 1.44, 3.45); the eye he speaks to him from;
       and the two of them from her front left a step back, his head (where he kneels, KNEEL_R) and her face 16 degrees
       apart from there, inside a phone's 31 at 62 degrees of lens (to be read in the photographs) */
    const CR_HEAD = [0.88, 1.44, 3.45], CR_EYE = [0.57, 1.6, 4.04], CK_EYE = [0.95, 1.55, 4.75], CK_AT = [0.045, 0.97, 3.87];
    /* where Ravi kneels at her side in C and D: a little behind her left hand, so from her front left (C's two-shot) and
       from where he keeps his place (D) the kneeling son's head stands clear of her face (it hid it when he knelt level
       with her); and Grandmaster Pho's head as he bows over her with his hand on her head (measured: e4c4who.mjs) */
    const KNEEL_R = { x: CHAIR.x + 0.45, z: CHAIR.z - 0.05 }, CLEAR_R = 0.12, UP_AT = 3.2, PHO_BOW = [-0.13, 1.40, 3.51];
    /* (v35.0: UP_AT: so long after she begins to rise he begins to get up off his knee, and takes 1.2 s over it: he was up in half a second, on his feet from one picture to the next as a strip shows it) */
    /* (R80, Chad, 18 Nov: "in some outcome ending cutscenes, ravi's head blocks grandmaster pho when the camera tries to
       show pho talking with his voicelines". Stood where he had knelt, KNEEL_R, Ravi's head was 0.02 m from the line from
       ending D's lens to his teacher's face and 0.07 m from ending C's: mine, from builds 21p and 21q. Build 21t moved HIM
       to her side, and as he rose his head went through her waist (photographed, C at 18.5): a family round her chair
       leaves no standing place clear of both lenses and of her, the chair, the stool and the altar (searched on a 1 cm
       grid). So the LENS moves: each ending cuts, for his teacher's words, to a place that sees him past all three of
       them by 0.32 m, from his front right as he speaks to her (C_PHO_EYE, D_PHO_EYE)) */
    const C_PHO_EYE = [1.35, 1.55, 4.25], D_PHO_EYE = [1.01, 1.58, 3.97], D_ALL = [[1.30, 1.58, 4.05], [1.20, 1.58, 4.35]], A_BACK = [1.72, 1.62, 3.15], A_SIDE = [1.52, 1.61, 4.0], A_TWO = [-0.18, 1.23, 4.295], A_CHAIR = [-0.18, 1.27, 3.98];
    /* (the rush take's hips over the floor, its own metres, every quarter second: tools/probes/takepath.mjs, 18 Nov) */
    const RUSH_HIPS = [[-0.01, -0.03], [-0.01, 0.0], [-0.02, 0.06], [-0.03, 0.22], [-0.08, 0.61], [-0.21, 1.22], [-0.35, 1.82], [-0.43, 2.24], [-0.43, 2.63], [-0.43, 2.82], [-0.44, 2.86], [-0.45, 2.89]];
    const RUSH_AT = (tk) => { const f = Math.max(0, Math.min(RUSH_HIPS.length - 1.001, tk / 0.25)), i = Math.floor(f), u = f - i, A = RUSH_HIPS[i], B = RUSH_HIPS[i + 1];
      return [lp(A[0], B[0], u) - RUSH_HIPS[0][0], lp(A[1], B[1], u) - RUSH_HIPS[0][1]]; };
    /* Ravi where his rush has carried him at the take's moment tk: his group moved along the travel taken out of his
       hips (c_scast.js, P.rushPath), turned with him; the take posed by the caller */
    function rushXZ(P, tk) {
      const R = P.rushPath; let ax = 0, az = 0;
      if (R) { const T = R.T, n = T.length; let i = 0; while (i < n - 2 && T[i + 1] <= tk) i++; const u = c01((tk - T[i]) / Math.max(1e-6, T[i + 1] - T[i])), k = Math.min(n - 1, i + 1);
        ax = lp(R.D[i * 2], R.D[k * 2], u); az = lp(R.D[i * 2 + 1], R.D[k * 2 + 1], u); }
      const c = Math.cos(RS.ry), sn = Math.sin(RS.ry);
      return { x: RS.x + ax * c + az * sn, z: RS.z - ax * sn + az * c };
    }
    function rushAt(P, tk, dx = 0, dz = 0) { const q = rushXZ(P, tk); put(P, q.x + dx, q.z + dz, RS.ry); }
    /* HELD WHERE HIS RUSH STOPPED (18 Nov, read through ending C by tools/probes/e4c4who.mjs): the decision holds him at
       the take's 2.5 s, straining (its 2.45 to 2.57 there and back in 1.4 s, c_ufilm.js trance end); the endings that
       hold him go on from exactly that, his group where the decision left it and only the strain in the take */
    function rushHeld(P, t) { rushAt(P, 2.5); pose(P, 'rush', pingOf(t, 2.45, 0.12, 1.4)); }
    const lpA = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
    /* TO HER SIDE AND DOWN ONTO THE KNEES (18 Nov, read through ending C: the kneel take is kneeling from its first
       frame, so at the beat Ravi's head dropped half a metre in one frame and he then slid 0.8 m over the floor on his
       knees to her side; Mala the same, 0.4 m; ending D's Ravi the same). Now: from where he stands at t0 a walk paced
       by the ground it covers (1.29 m a second of the walking take: ending A's measure) at a slow 0.62 m a second,
       turned out of his stance along the way and to her at its end, eased into a standing breath as he arrives; at
       `kneelAt` (or on arrival) down onto his knees, the stand eased into the kneel over `down` seconds while the kneel
       take runs from its start; `kt(td)` the kneel take's moment once down (its first 4.2 s by default). `from` is the
       take and moment he stands in before he goes, so the walk begins out of it */
    function walkKneel(P, t, t0, A, B, ryEnd, from, o = {}) {
      const L = Math.hypot(B.x - A.x, B.z - A.z), T = L > 0.02 ? Math.max(0.9, L / 0.62) : 0;
      const h = L > 0.02 ? faceTo(A.x, A.z, B.x, B.z) : ryEnd, tw = t - t0, down = o.down || 1.1;
      const kAt = o.kneelAt != null ? Math.max(o.kneelAt, t0 + T) : t0 + T, stood = from[0] === 'Idle_3', idleT = (q) => (stood ? from[1] : 3) + q * 0.4;
      if (tw < T) {
        const s = L * smo(c01(tw / T)), u = s / L, a0 = o.ry0 != null ? o.ry0 : h;
        put(P, lp(A.x, B.x, u), lp(A.z, B.z, u), lpA(lpA(a0, h, smo(c01(tw / 0.35))), ryEnd, smo(c01((tw - T + 0.35) / 0.35))));
        const into = smo(c01(tw / 0.4)), outOf = smo(c01((tw - T + 0.4) / 0.4));
        if (outOf <= 0) pose(P, 'Walking', s / 1.29, true, from[0], 1 - into, from[1]);
        /* (v35.0: a way of a step or two is still being gone into as it ends, so all three are worn, each by its share: what he had stood in was let go of in the one picture in which the stand began to come in, and a hand jumped 20 cm. And no step is made in less than 0.9 s) */
        else if (stood) pose(P, 'Idle_3', idleT(tw), true, 'Walking', (1 - outOf) * into, s / 1.29);
        else pose(P, 'Idle_3', idleT(tw), true, 'Walking', (1 - outOf) * into, s / 1.29, from[0], (1 - outOf) * (1 - into), from[1]);
        return;
      }
      put(P, B.x, B.z, ryEnd);
      if (t < kAt) { pose(P, 'Idle_3', idleT(tw), true); return; }
      const td = t - kAt, k = smo(c01(td / down));
      pose(P, 'kneelhold', o.kt ? o.kt(td) : Math.min(4.2, td), false, 'Idle_3', 1 - k, idleT(kAt - t0));
    }
    /* A WAY ROUND ITS CORNERS (v35.0): the line through `pts` with each corner of it rounded within `r` metres; `at(s)`: the place `s` metres along it, and the way it goes there */
    function wayOf(pts, r) {
      const Q = [pts[0]], S = [0];
      for (let i = 1; i < pts.length - 1; i++) { const A = pts[i - 1], B = pts[i], C = pts[i + 1], a = Math.hypot(A[0] - B[0], A[1] - B[1]), c = Math.hypot(C[0] - B[0], C[1] - B[1]), ka = Math.min(r, a * 0.5) / a, kc = Math.min(r, c * 0.5) / c;
        const p = [lp(B[0], A[0], ka), lp(B[1], A[1], ka)], q = [lp(B[0], C[0], kc), lp(B[1], C[1], kc)];
        for (let k = 0; k <= 16; k++) { const u = k / 16, v = 1 - u; Q.push([v * v * p[0] + 2 * v * u * B[0] + u * u * q[0], v * v * p[1] + 2 * v * u * B[1] + u * u * q[1]]); } }
      Q.push(pts[pts.length - 1]); for (let i = 1; i < Q.length; i++) S.push(S[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      const L = S[S.length - 1], on = (s) => { s = Math.max(0, Math.min(L, s)); let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = (s - S[i - 1]) / Math.max(1e-6, S[i] - S[i - 1]); return [lp(Q[i - 1][0], Q[i][0], u), lp(Q[i - 1][1], Q[i][1], u)]; };
      return { L, at: (s) => { const p = on(s), a = on(s - 0.06), b = on(s + 0.06); return [p[0], p[1], faceTo(a[0], a[1], b[0], b[1])]; } };
    }
    const MALA_T = { x: -0.55, z: 4.42 };                                     // Mala at her mother's right hand, before her
    const MALA_RY = faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z);             // (v35.0: and how she stands there, as the trance and the question have her: endings A and B began with her turned to the wall, in one picture)
    const MALA_STOOD = { x: -0.53, z: 4.39, ry: 1.76 };                          // (v35.0: and beside her as she stands, in ending C: past the end of the wall, a hand's breadth clear of her, of the chair, of the altar and of the tray before it)
    const MALA_TO_HER = faceTo(MALA_LAMP.x, MALA_LAMP.z, CHAIR.x, CHAIR.z);   // (R46: from her lamp, turned to her mother)
    const AMMA_FACE = [CHAIR.x, 1.02, CHAIR.z + 0.08];
    const RAVI_RY = RS.ry;
    /* (v35.0) her face to whoever looks at her: where she sits, and from the moment she rises her live head, the look going from the one to the other as a look does (it was on the other in one picture, 9 degrees) */
    const herFace = (t, rise) => { const k = smo(c01((t - rise) / 0.8)); return k <= 0 ? AMMA_FACE : k >= 1 ? HER_HEAD() : lp3(AMMA_FACE, HER_HEAD(), k); };
    /* the picture the decision opens over (the trance's last, every ending's first). A phone's frame is a third of a desk's
       width: from where he stands, Ravi at R1 is 67 degrees round from her face and cannot share it, so a phone holds
       her, the thing on her back and his teacher's bowed head over her (what he must choose about); a desk holds them all */
    const END_AIM = () => (isNarrow() ? [CHAIR.x - 0.05, 1.2, CHAIR.z - 0.13] : [lp(R1.x, CHAIR.x, 0.55), 1.15, lp(R1.z, CHAIR.z, 0.55)]);
    /* her goddess's light in her (§4.4: a light, never a figure): a dark blue glow laid over her own body in the vision,
       made once at the build so it is never compiled on screen, unseen (alpha 0) until a film raises it */
    let ammaAura = null;
    whenReady(cast.amma, (P) => { ammaAura = ctx.spiritAura ? ctx.spiritAura(P.model, { color: 0x2f4dff, fill: 0.0, rim: 1.3, flicker: 0.06, power: 2.0, xray: 0 }) : null;
      if (ammaAura) { ammaAura.set('uAlpha', 0); auras.push(ammaAura); } });
    function goddess(k) { if (ammaAura) { ammaAura.set('uAlpha', k > 0.001 ? 1 : 0); ammaAura.set('uFill', 0.16 * k); ammaAura.set('uRim', 0.4 + 1.1 * k); } }
    /* the vision held by a film's clock: out from his eyes over `secs` from `t0` (the engine's own curve), full after */
    const VR = 70;
    function visionAt(t, t0, secs = 1.6, t1 = Infinity, back = 1.0) {
      if (!kit || !kit.vision) return;
      if (t < t0) { kit.vision({ r: 0, moving: false }); return; }
      if (t < t0 + secs) { const u = (t - t0) / secs; kit.vision({ r: VR * (0.30 * u + 0.70 * u * u * u), moving: true }); return; }
      if (t < t1) { kit.vision({ r: VR, moving: false }); return; }
      if (t < t1 + back) { const u = 1 - (t - t1) / back; kit.vision({ r: VR * (0.30 * u + 0.70 * u * u * u), moving: true }); return; }
      kit.vision({ r: 0, moving: false });
    }
    /* Grandmaster Pho behind her chair with his right palm on the crown of her head (crownTick's own hand and bow,
       c_story.js), stood and posed by the film each frame: the bow is set before his pose (the mixer lays it on), the
       hand after; k eases both on and off */
    function phoBless(t, k) {
      const P = cast.phoB; if (!P.ready) return; P.group.visible = true; put(P, P.home.x, P.home.z, P.home.ry);
      const h = HER_CROWN();
      bowSet(P, k > 0.01 ? k * bowFor(P, h) : 0);
      pose(P, 'Sit_to_Stand_Transition_M', pingOf(t, 5.85, 0.25, PHO_BREATH));
      if (k > 0.01) crownHand(P, h, k);
    }

    const _obq = new THREE.Quaternion(), _ofq = new THREE.Quaternion(), _ofe = new THREE.Euler();
    /* (v35.0) A HELD TAKE GOES ON OVER A JOINT. Play holds a person on a stretch of a take, there and back, from the stretch's beginning; the film before it leaves them somewhere on it, and an ending began it again at its beginning whenever he chose: the thing on her back stood a metre off from one picture to the next, twice.
       holdOn: play's hold begun where the film left the take, going the way it went; leftAt: how far into that swing play is as an ending begins (seconds); goOn: that much added to the film's clock and given back over its first three seconds, so from there on every ending is the one film it is */
    function holdOn(P, name, from, len, fade, secs, up = true) { const A = P.acts[name], T = A ? A.time : from; hold(P, name, from, len, fade, secs); const u = Math.acos(1 - 2 * c01((T - from) / len)) / (2 * Math.PI); P.clock = (up ? u : 1 - u) * secs; }
    const leftAt = (P, name, secs) => (P && P.ready && P.cur === name && P.win && P.win[name] ? P.clock % secs : 0);
    const goOn = (t, left) => t + left * (1 - smo(c01(t / 3)));
    const FILMS = {};
    /* ---------------------------------------------------------------- THE TRANCE (§4.4; its clock: TR)
       From his place at her front left: her deep breath, her back straightening, her eyes opening wide, her hands lifting
       open; Mala, at her right hand, knowing it before anyone ("It's Amman."); then his sight forced open, the wave out
       from him: the crimson thing on her back clawing at her shoulders and a dark blue light rising in her; its cry; and
       Ravi breaking from the sofa toward his mother, his eyes turned to him by the shout, and back to her. It ends on
       the live room: the decision opens over it */
    /* (its clock, TR, is the chapter's own, z_tail.js: chaptertest reads a film's length from it) */
    FILMS.trance = {
      begin(api) {
        FM.whole = false;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        FM.once = new Set();
        whenReady(cast.pho, (P) => { P.group.visible = false; });
        whenReady(cast.mala, (P) => { put(P, MALA_T.x, MALA_T.z, faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z)); });
        whenReady(cast.ravi, (P) => { rushAt(P, 0); });
        spiritsHome(); castSolid();
        filmBed.on = true; for (const k in filmBed) if (k !== 'on') filmBed[k] = 0; filmBed.dark = BED.dark;      // the dark room under every silence
      },
      frame(t) {
        fLook('DARK'); stoolTo(t > 4.5 ? 1 : 0);
        /* her: the breath, the back straightening, the hands lifting; held trembling on the take's last stretch */
        /* (v35.0: a take slowed into the stretch it is held on, `heldAt`: it had jumped back 1.7 s in one picture) */
        whenReady(cast.amma, (P) => pose(P, 'trance', heldAt(t, 8.9, 8.9, 9.7, 8.2, 3.2)));
        phoBless(t, 1);
        /* Mala: still, watching her mother; at her second line her palms meet before her chest (the end of her lamp's
           take: its own pressing of the palms and the small bow) */
        whenReady(cast.mala, (P) => { const k = smo(c01((t - TR.ml2 + 0.6) / 0.8));      // (v35.0: her hands come up from her sides to it, over 0.8 s: they were there in one picture)
          if (k <= 0) pose(P, 'Idle_3', 2 + t * 0.4, true); else pose(P, 'lightlamp', runOf(t, TR.ml2 - 0.4, TR.ml2 + 1.4, 4.4, 5.6), false, 'Idle_3', 1 - k, 2 + t * 0.4);
          lookNow(P, AMMA_FACE, 1, 0.9); });
        /* Ravi: still at the room's edge until the cry, then his rush (the take carries him, from its standing start, eased
           out of his rest over its first 0.3 s): three quick steps to a step from her chair; his eyes to him at his
           shout, and back to her */
        whenReady(cast.ravi, (P) => {
          if (t < TR.rush) { rushAt(P, 0); pose(P, 'Idle_3', 3 + t * 0.35, true); lookNow(P, AMMA_FACE, 1, 0.9); }
          else { const b = smo(c01((t - TR.rush) / 0.3)), kL = smo(c01((t - TR.rush - 0.2) / 0.35)) * (1 - smo(c01((t - TR.back) / 0.9))), tk = Math.min(2.6, (t - TR.rush) * 1.05);
            rushAt(P, tk); pose(P, 'rush', tk, false, 'Idle_3', 1 - b, 3 + TR.rush * 0.35);
            lookNow(P, lp3(AMMA_FACE, S_EYE, kL), 1, 0.9); }
        });
        /* the one on her back: its cling, its claws at her shoulders as the light rises in her, then its cry */
        whenReady(spirits.oppress, (P) => { oppRide(P);
          if (t < TR.claw) pose(P, 'cling', 2 + t * 0.3);
          else if (t < TR.cry - 0.15) pose(P, 'claw', (t - TR.claw) * 0.9);
          else pose(P, 'cry', Math.max(0, heldAt(t - TR.cry, 4.2, 4.2, 5.0, 3.6, 2.4)), false, 'claw', 1 - smo(c01((t - TR.cry + 0.15) / 0.3)), (t - TR.claw) * 0.9); });      // (v35.0: over her, its arms round her, as his eyes come back to them)
        visionAt(t, TR.open, 1.6);
        goddess(smo(c01((t - TR.open - 0.6) / 6)));
        /* THE LENS: her face (three quarters, a pace off); a turn to Mala for her two lines; back to her as the vision
           opens, wide enough for the thing on her back and his teacher's bowed head behind; drawn to the shout, Ravi
           caught at the room's edge and followed in to her chair; then all of them. (Ravi's marks are where the rush take
           puts his body at those moments: RS turned by RS.ry, its hips' own travel) */
        const RV = (tk, y) => { const h = RUSH_AT(tk); return [RS.x - 0.05 * h[0] - 0.9987 * h[1], y, RS.z + 0.9987 * h[0] - 0.05 * h[1]]; };
        track(t, [
          { t: 0, name: 'her', eye: S_EYE, at: [CHAIR.x - 0.01, 0.99, CHAIR.z - 0.05], fp: 46, fd: 40 },
          { t: TR.ml1 - 0.5, name: 'her', eye: S_EYE, at: [CHAIR.x - 0.015, 0.99, CHAIR.z], fp: 46, fd: 40 },
          { t: TR.ml1 + 0.3, name: 'mala', eye: S_EYE, at: [MALA_T.x + 0.01, 1.36, MALA_T.z + 0.09], fp: 46, fd: 42 },
          { t: TR.ml2 + 1.6, name: 'mala', eye: S_EYE, at: [MALA_T.x + 0.05, 1.37, MALA_T.z + 0.08], fp: 46, fd: 42 },
          { t: TR.open + 0.3, name: 'vision', eye: S_EYE, at: [CHAIR.x - 0.1, 1.04, CHAIR.z + 0.13], fp: 56, fd: 48 },
          { t: TR.cry + 0.4, name: 'vision', eye: S_EYE, at: [CHAIR.x - 0.1, 1.06, CHAIR.z + 0.11], fp: 58, fd: 50 },
          { t: TR.cry + 1.8, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.32, CHAIR.z - 0.1], fp: 66, fd: 56 },
          { t: TR.rv - 0.1, name: 'cry', eye: S_EYE, at: [CHAIR.x - 0.13, 1.34, CHAIR.z - 0.13], fp: 66, fd: 56 },
          { t: TR.rv + 0.55, name: 'ravi', eye: S_EYE, at: RV(0.95, 1.32), fp: 60, fd: 54 },
          { t: TR.rush + 1.6, name: 'ravi', eye: S_EYE, at: RV(1.68, 1.25), fp: 60, fd: 54 },
          { t: TR.back, name: 'ravi', eye: S_EYE, at: [R1.x, 1.32, R1.z], fp: 60, fd: 56 },
          { t: TR.back + 1.0, name: 'end', eye: S_EYE, at: END_AIM, fp: 64, fd: 58 },
          { t: TR.end, name: 'end', eye: S_EYE, at: END_AIM, fp: PLAY_FOV, fd: PLAY_FOV }
        ]);
      },
      /* the room as the decision finds it, held still while he chooses: Ravi a step from her, the cry, the light in her,
         his teacher's hand on her head, the vision open (the endings take it from here) */
      end() {
        fLens(PLAY_FOV); filmBed.on = false;
        whenReady(cast.ravi, (P) => { rushAt(P, 2.5); holdOn(P, 'rush', 2.45, 0.12, 0.2, 1.4); });
        whenReady(cast.amma, (P) => holdOn(P, 'trance', 8.2, 1.5, 0.3, 3.2, false));
        whenReady(cast.mala, (P) => holdOn(P, 'lightlamp', 5.4, 0.2, 0.3, 2.5));
        whenReady(spirits.oppress, (P) => holdOn(P, 'cry', 2.6, 1.6, 0.3, 2.4));
        if (kit && kit.vision) kit.vision({ r: VR, moving: false });
        handOnHead(cast.phoB, true); crownK = 1;
      }
    };

    /* ---------------------------------------------------------------- HER LIFE RUNS OUT (its clock: LO, z_tail.js)
       Chad, 18 Nov: "If her health bar drops to 0, the player loses this game and chapter and has to restart again". The
       film the loss plays before its card (the fifty-third seam, kit.lose: c_story.js ammaLost). From his place at her front
       left, his sight forced open: the green ones on her, round her chair; her last cry; his teacher's hand lifted from her
       head, his chant already broken off; Mala's gasp at the lamp; Ravi's "Amma..."; her eyes turned to him; his sight shut,
       the wave home; the dark room; black. Every place a function of the film's clock (seven of them round her chair, each
       a fixed spot by its slot: v6.4) */
    const LOST_RING = [[0.36, -0.24], [-0.64, 0.04], [0.06, 0.42], [-0.36, 0.62], [0.54, -0.44], [0.10, -0.46], [-0.20, 0.50]];      // (v35.0: the sixth at her other shoulder: behind her at the left it crawled in bedroom 3's door, and held there it was drawn over her face from the first second to the last; the first, third and seventh, between his eyes and her, closer in: they stay where they are now, and stood under the picture's foot)
    FILMS.lost = {
      begin(api) {
        FM.whole = false;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        FM.once = new Set();
        whenReady(cast.pho, (P) => { P.group.visible = false; });
        whenReady(cast.mala, (P) => { put(P, MALA_LAMP.x, MALA_LAMP.z, 0); });
        whenReady(cast.ravi, (P) => { put(P, AT.ravi.x, AT.ravi.z, faceTo(AT.ravi.x, AT.ravi.z, CHAIR.x, CHAIR.z)); });
        spirits.wander.forEach((P, i) => whenReady(P, (Q) => {
          const R = LOST_RING[i]; Q.group.visible = !!R; Q.gone = !R; if (!R) return;
          const x = CHAIR.x + R[0], z = CHAIR.z + R[1]; put(Q, x, z, faceTo(x, z, CHAIR.x, CHAIR.z));
          Q.alpha = 1; if (Q.fx) { Q.fx.set('uAlpha', 1); Q.fx.set('uFill', SPIRIT.wander.fill); } }));
        whenReady(spirits.large, (P) => { P.group.visible = false; P.gone = true; });
        castSolid();
        filmBed.on = true; for (const k in filmBed) if (k !== 'on') filmBed[k] = 0; filmBed.dark = BED.dark;
      },
      frame(t) {
        fLook('DARK');
        whenReady(cast.amma, (P) => { put(P, CHAIR.x, CHAIR.z, CHAIR.ry); pose(P, 'wsit', pingOf(t, 2.0, 3.6, 12));
          if (t > LO.turn) lookNow(P, 'lens', smo(c01((t - LO.turn) / 1.6)), 0.85, 0.05); });                // (R82: a neck's reach)
        phoBless(t, 1 - smo(c01((t - LO.lift) / 0.8)));
        whenReady(cast.mala, (P) => { pose(P, 'kneelhold', pingOf(t, 2.5, 1.0, 6.0)); lookNow(P, AMMA_FACE, 1, 0.9); });
        whenReady(cast.ravi, (P) => { pose(P, 'Idle_3', 3 + t * 0.35, true); lookNow(P, AMMA_FACE, 1, 0.9); });
        whenReady(spirits.oppress, (P) => { oppRide(P); pose(P, 'cling', 2 + t * 0.3); });
        /* (v35.0: each held to its spot round her, hauling itself in to her and back over a stretch of its own take, its knees and hands on the floor both ways: the take carried it two metres off, and in one picture it was back) */
        spirits.wander.forEach((P, i) => { const R = LOST_RING[i]; if (R) whenReady(P, (Q) => { const nm = i % 2 ? 'creep' : 'crawl', a = 0.5 + 0.55 * i, x = CHAIR.x + R[0], z = CHAIR.z + R[1], ry = faceTo(x, z, CHAIR.x, CHAIR.z), h = hipsTravel(Q, nm, a + 0.45), c = Math.cos(ry), sn = Math.sin(ry);
          put(Q, x - h[0] * c - h[1] * sn, z + h[0] * sn - h[1] * c, ry); pose(Q, nm, pingOf(t + 0.7 * i, a, 0.9, 2.6 + 0.2 * (i % 3))); }); });
        goddess(0);
        visionAt(t, 0.05, 0.9, LO.shut, 1.0);
        /* (18 Nov, photographed on build 19: from S_EYE, 0.9 m off, the lens looked 10 to 17 cm past her face and a phone
           saw her chin and the green ones' backs; from CLOSE_EYE, as the close's own shots of her, at her head as it sits
           in the loss's take, the ring of them round her and her face both held) */
        track(t, [
          { t: 0, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x - 0.04, 0.92, CHAIR.z - 0.02], fp: 60, fd: 50 },
          { t: LO.turn, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x - 0.02, 0.97, CHAIR.z - 0.04], fp: 50, fd: 44 },
          { t: LO.shut + 1.0, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x - 0.01, 0.99, CHAIR.z - 0.05], fp: 40, fd: 36 },
          { t: LO.end, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x - 0.01, 0.99, CHAIR.z - 0.05], fp: 40, fd: 36 }
        ]);
      },
      end() {
        fLens(PLAY_FOV); filmBed.on = false;
        if (kit && kit.vision) kit.vision({ r: 0, moving: false });
        whenReady(cast.phoB, (P) => bowSet(P, 0));
      }
    };

    /* ---------------------------------------------------------------- THE FOUR ENDINGS (§4.5) AND THE CLOSE
       Each ending begins on the trance's last frame (Ravi a step from her chair, the thing crying on her back, his
       teacher's hand on her head) and is a whole story: what he did, how it was answered, what it cost him, what he was
       told; then THE CLOSE, the same for all four: the release dedicated to all beings, the green shapes easing out of
       the room, her first steps to her altar, the sacred ash on her forehead, her palms together, his sight closing,
       and his teacher's word to the family. Every picture here is his eyes */
    const STAND = { x: CHAIR.x, z: CHAIR.z + 0.62 };                         // where her first steps take her, before her altar
    /* ending A: his eyes as he holds Ravi from behind (pulled back with him as the struggle drags them both), and
       Ravi's way to her afterwards, round the stool's far side to her left */
    /* (18 Nov: from her side of him Ravi was 29 degrees out of a phone's frame, the struggle never seen: the eye is now
       behind his shoulder on the line from him to her, and is pulled back with him, against the armchair's end) */
    const A_EYE = [[R1.x + 0.58, 1.62, R1.z - 0.28], [R1.x + 0.68, 1.62, R1.z - 0.36]];
    const A_WALK = [{ x: R1.x + 0.32, z: R1.z + 0.42 }, { x: R1.x - 0.02, z: R1.z + 0.56 }];
    const STEPS_TK = 0.9;                                                     // her steps take run to here: 0.28 m by its own travel
    /* (R79, 18 Nov: at CHAIR + (-0.42, 0.82) her right shoulder stood 3 cm inside the end of her mother's altar, the cabinet
       that spans x -0.525 to 0.225 and z 4.69 to 5.15 from 1.15 m up (its file's own extent, placed): she stands 0.15 m
       back from it and a little to the wall, her right shoulder 8 cm clear of its end) */
    const MALA_C = { x: CHAIR.x - 0.47, z: CHAIR.z + 0.67 };                 // Mala at her right in the close
    /* Ravi KNEELS at her left in the close (his kneel's own take), looking up at her: on his knees his head is a third of
       a metre under her face from every place the close looks from, and clear of the chair, the lamp and her steps */
    /* (a step behind her left since 18 Nov: at her side he knelt on the line from the merit's eye to her palms, and the
       lamp's shot was the back of his head, photographed) */
    const RAVI_C = { x: CHAIR.x + 0.47, z: CHAIR.z + 0.40 };
    /* the last green shapes in the close (his sight opened again for the merit, every ending: R65): two of the night's wanderers going out by the
       room's open door as his teacher gives them a share of the merit, each crawling its own take's travel toward the
       doorway (its hips go 0.9 m in the 2.3 s it is seen, clear of the bowl, the TV and the sofa) and fading */
    const CLOSE_WANDER = [{ x: 0.60, z: 2.50 }, { x: 0.25, z: 0.72 }].map(W => ({ ...W, ry: faceTo(W.x, W.z, 0, -0.4) }));
    /* Appa in the close (seen while his sight is open for the merit, every ending: R65): standing in the room between the shapes' way out and her
       chair, turned to her, while the merit is given; he does not go with them. (18 Nov, photographed: by his photograph,
       his own place, he stood a step from the close's lens and laid himself over his teacher's shoulder) */
    const APPA_C = { x: 0.10, z: 1.64 };
    /* (the endings' clocks, EN, and the close's, CL, are the chapter's own, z_tail.js: chaptertest reads each scene's length
       from them) */
    /* her rise from the chair (§4.5: "she stands up out of the chair"), standing still after: the rise take run over its
       own five seconds, then held breathing on its end */
    /* (out of her trance's held breath over its first 0.4 s, so her body does not jump the 5 cm between the two takes'
       first moments) */
    /* HER RISE, FOLLOWED (19 Nov, photographed on build 28: the rise take leans her 0.6 m forward before she is up, her
       head sitting back 0.23 m first, and three endings' lenses held still on the chair lost her: from the floor in B her
       head left a phone's frame at 13.6 to 14.4 s, in D the frame held her back with her head at its edge, in C she
       went to its edge). Her head's path through the rise, measured where the films draw it (tools/probes/filmshots.mjs
       WHO, ending B, a tenth of a second at a time) and eased over a second (each point the mean of the half second
       either side, so the sit-back does not jerk the lens), every quarter second from the rise's start, from her chair;
       a lens that follows it holds her head inside a phone's frame through the whole of it (risefix/cam.py, the films'
       own track() carried through each lens: the head's edge at most 0.88 of the half-width in B, 0.78 in C, 0.68 in D,
       where it was 1.56, 0.97 and 1.34) */
    const RISE_HEAD = [[-0.011, 0.877, 0.038], [0.001, 0.899, -0.017], [0.014, 0.925, -0.05], [0.031, 0.939, -0.029], [0.042, 0.933, 0.073], [0.049, 0.925, 0.19], [0.053, 0.918, 0.298], [0.05, 0.928, 0.379], [0.042, 0.979, 0.415], [0.031, 1.065, 0.414], [0.02, 1.161, 0.391], [0.013, 1.246, 0.355], [0.012, 1.299, 0.322], [0.016, 1.319, 0.304], [0.023, 1.32, 0.299], [0.029, 1.318, 0.299], [0.032, 1.317, 0.297], [0.034, 1.316, 0.295], [0.035, 1.316, 0.291]];
    /* (where each ending's lens aims from her eased head: B's from the floor keeps her left of his teacher, C's and D's
       below and beside her face) */
    /* (build 32: B's aim chosen on her face as the frame DRAWS it (filmshots WHO `@Head`, WHODRAW): the head's bone is the
       back of her skull, and her face, 0.15 to 0.25 m in front of it, left a phone's frame at 13.1 to 13.5 s; now within
       0.77 of the half-width through the rise) */
    /* (build 35: C's and D's on build 33's drawn face, with each look laid once (R86): C's left a phone's frame at 16.7 to
       17.9 s (to -1.19), D's at 14.8 to 16.1 (to -1.20) where her head, leaning toward his place, is 1.4 of the half-width
       wide: D's lens widened through the rise to hold it, C's a little; both within 0.81 now) */
    const RISE_OFF = { B: [0.20, -0.20, 0.15], C: [0.05, -0.10, 0.10], D: [0.15, 0.10, 0.10] };
    function riseAim(tau, off) {
      const n = RISE_HEAD.length - 1, f = Math.max(0, Math.min(n - 0.001, tau / 0.25)), i = Math.floor(f), u = f - i, A = RISE_HEAD[i], B = RISE_HEAD[i + 1], A0 = RISE_HEAD[Math.max(0, i - 1)], B1 = RISE_HEAD[Math.min(n, i + 2)];
      /* (v35.0: a curve through her head's measured places: straight lines from one to the next turned the lens at each of them, four times a second) */
      const go = (k) => A[k] + 0.5 * u * (B[k] - A0[k] + u * (2 * A0[k] - 5 * A[k] + 4 * B[k] - B1[k] + u * (3 * (A[k] - B[k]) + B1[k] - A0[k])));
      return [CHAIR.x + go(0) + off[0], go(1) + off[1], CHAIR.z + go(2) + off[2]];
    }
    function ammaRise(t, t0) { whenReady(cast.amma, (P) => { put(P, CHAIR.x, CHAIR.z, CHAIR.ry);
      pose(P, 'rise', t - t0 < 4.9 ? Math.max(0, t - t0) : pingOf(t - t0 - 4.9, 4.6, 0.3, 3.0), false, 'trance', 1 - smo(c01((t - t0) / 0.4)), pingOf(goOn(t, FM.onA), 8.2, 1.5, 3.2)); }); }
    /* (R82) a look past a neck's reach: she turns on the spot about her own hips by all but AMMA_NECK of it, eased by k
       (called after ammaRise has posed and placed her this frame, so nothing stacks) */
    const AMMA_NECK = 0.7, _atv = new THREE.Vector3();
    function ammaTurnTo(P, tg, k) {
      if (!P || !P.ready || !P.hips || !(k > 0)) return;
      P.group.updateWorldMatrix(true, true); P.hips.getWorldPosition(_atv); const hx = _atv.x, hz = _atv.z;
      const want = faceTo(hx, hz, tg[0], tg[2]), ry0 = P.group.rotation.y, d = Math.atan2(Math.sin(want - ry0), Math.cos(want - ry0));
      P.group.rotation.y = ry0 + Math.sign(d) * Math.max(0, Math.abs(d) - AMMA_NECK) * k;
      pinHips(P, hx, hz);
    }
    function ammaTrance(t) { whenReady(cast.amma, (P) => { put(P, CHAIR.x, CHAIR.z, CHAIR.ry); pose(P, 'trance', pingOf(goOn(t, FM.onA), 8.2, 1.5, 3.2)); }); }
    /* the one on her back: its cry, then torn from her (thrown back and gone in the light) */
    function oppressAt(t, cry, torn) {
      whenReady(spirits.oppress, (P) => {
        if (t >= torn + 1.2) { P.group.visible = false; return; }
        P.group.visible = true; oppRide(P);
        /* (v35.0: its new cry, and the tearing, are come to through its claws at her shoulders, four tenths of a second each way: it had been at another moment of the same take from one picture to the next, its head 70 cm off; and its cry goes on until it is torn, where it had stood still for a second and a half) */
        const kc = t < torn - 0.35 ? (t < cry ? smo(c01((t - cry + 0.4) / 0.4)) : 1 - smo(c01((t - cry) / 0.4))) : t < torn ? smo(c01((t - torn + 0.35) / 0.35)) : 1 - smo(c01((t - torn) / 0.35)), tc = pingOf(t, 0.4, 1.0, 3.0);
        if (t < cry) pose(P, 'cry', pingOf(goOn(t, FM.onO), 2.6, 1.6, 2.4), false, 'claw', kc, tc);
        else if (t < torn) pose(P, 'cry', heldAt(0.4 + (t - cry) * 1.1, 3.6, 3.6, 4.2, 2.6, 2.4), false, 'claw', kc, tc);
        /* (torn away: its cry's own arch, the head thrown back and the arms flung wide, thrown back off her and up, and
           gone in the light. Its written `torn` begins three metres in the air and falls to the floor: measured 18 Nov,
           tools/probes/takepath.mjs, and not used) */
        else { const k = smo(c01((t - torn) / 1.1)); pose(P, 'cry', lp(1.0, 1.9, k), false, 'claw', kc, tc); P.group.position.z -= 0.6 * k; P.group.position.y += 0.25 * k; }
        if (P.fx) P.fx.set('uAlpha', t < torn ? 1 : 1 - smo(c01((t - torn - 0.3) / 0.9))); });
    }
    /* the green shapes still in the room ease and go as the merit is dedicated */
    function wanderersAt(t, go) {
      spirits.wander.forEach((P, i) => { if (!P.ready || !P.group.visible) return; const k = 1 - smo(c01((t - go - i * 0.6) / 2.2)); P.alpha = k; if (P.fx) P.fx.set('uAlpha', k); });
    }
    FILMS.ending = {
      begin(k, api) {
        if (api && api.handsRoot) api.handsRoot.visible = false;
        FM.once = new Set(); FM.key = k; FM.whole = true; FM.onA = leftAt(cast.amma, 'trance', 3.2); FM.onO = leftAt(spirits.oppress, 'cry', 2.4);
        whenReady(cast.pho, (P) => { P.group.visible = false; });
        whenReady(cast.mala, (P) => { put(P, MALA_T.x, MALA_T.z, faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z)); });
        whenReady(cast.ravi, (P) => { put(P, R1.x, R1.z, RAVI_RY); });
        spiritsHome(); castSolid(); goHide(); stoolTo(1);
        filmBed.on = true; for (const q in filmBed) if (q !== 'on') filmBed[q] = 0; filmBed.dark = BED.dark;      // the dark room under every silence
      },
      frame(k, t, api) {
        fLook('DARK');
        const E = EN[k], c = t - E.close;
        if (c < 0) ENDS[k](t, E, api); else closeFrame(k, c, t);
      },
      end() { fLens(PLAY_FOV); goddess(0); goHide(); sprayHide(); filmBed.on = false; if (kit && kit.vision) kit.vision(null);
        if (spirits.oppress && spirits.oppress.group) spirits.oppress.group.scale.setScalar(1); }
    };
    /* (R67, Chad, 18 Nov evening: "for option b cutscene, when grandmaster pho suddenly shouts go! , there should be some
       special power effect coming out from him that hits the red spirit, along with a screen shake effect. Just make that
       moment more dramatic"). On "Go." his gold (his alone: v25.5) leaves his thrust hands as a stream of light and
       strikes the thing at his student's eyes (E.hit): a burst where it lands, the thing burned near white and flung back
       off him ON the hit (it had begun back at the word, before anything reached it), and the picture shaken by it. The
       stream and the halo are its hue laid over (a bright wall, or the sight's pale world, would sum an added gold to
       white: v8.8), the burst's core added. Every part a function of the film's clock, so a seek and a skip land on the
       same frame (v6.4) */
    const GOB = { fire: 0.14, n: 16, burst: 0.6, shake: 0.75, amp: 0.045, roll: 0.035, col: 0xffc860 };
    const goFx = { motes: null, burst: null };
    const _gbH = new THREE.Vector3(), _gbL = new THREE.Vector3(), _gbT = new THREE.Vector3();
    function goHide() { if (goFx.motes) for (const sp of goFx.motes.concat(goFx.burst)) sp.visible = false; }
    function goBlast(t, E) {
      if (!goFx.motes) { const tex = dipTex(); owned.push(tex);
        const mk = (add) => { const m = new THREE.SpriteMaterial({ map: tex, color: add ? 0xfff0c8 : GOB.col, transparent: true, depthWrite: false, depthTest: false,
            blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false });
          mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 31; if (ctx.visionLayer != null) sp.layers.enable(ctx.visionLayer); world.add(sp); return sp; };
        goFx.motes = Array.from({ length: GOB.n }, () => mk(false)); goFx.burst = [mk(true), mk(false)]; }
      goHide();
      const t0 = E.fire != null ? E.fire : E.go + GOB.fire, travel = E.hit - t0;      // (R112: B's leaves as his words end)
      if (t < t0 - 0.02 || t > E.hit + GOB.burst) return;
      /* from between his two hands as the thrust holds them out (his hand bones as this frame draws them); to the thing's
         chest (its head, less a hand's span) */
      const P = cast.phoB, rh = P.ready ? boneOfP(P, 'RightHand') : null, lh = P.ready ? boneOfP(P, 'LeftHand') : null;
      if (rh && lh) { P.group.updateWorldMatrix(true, true); rh.getWorldPosition(_gbH); lh.getWorldPosition(_gbL); _gbH.lerp(_gbL, 0.5); }
      else _gbH.set(P.home.x, 1.3, P.home.z);
      const O = spirits.oppress;
      if (O && O.ready && O.head && O.group.visible) { O.group.updateWorldMatrix(true, true); O.head.getWorldPosition(_gbT); _gbT.y -= 0.2; }
      else _gbT.set(COMES[0], 0.95, COMES[2]);
      /* the stream: motes leaving his hands one after another, each crossing in the bolt's time, the first the largest */
      if (t < E.hit + 0.1) goFx.motes.forEach((sp, i) => {
        const s = (t - t0 - i * 0.011) / travel; if (s < 0 || s > 1.2) return;
        const e = Math.min(1, s), j = ((i * 0.618) % 1) - 0.5;
        sp.position.copy(_gbH).lerp(_gbT, e); sp.position.y += j * 0.05 * (1 - e); sp.position.x += j * 0.04 * Math.sin(e * 3.1);
        sp.scale.setScalar((i === 0 ? 0.15 : 0.07) + 0.06 * Math.sin(Math.PI * e));
        sp.material.opacity = Math.min(1, s * 5) * (s > 1 ? Math.max(0, 1 - (s - 1) / 0.2) : 1) * (i === 0 ? 1 : 0.85); sp.visible = true; });
      /* the burst where it lands: a hot core and a wider halo of his gold, out fast and gone */
      const b = (t - E.hit) / GOB.burst;
      if (b >= 0 && b < 1) { const [core, halo] = goFx.burst, f = 1 - b;
        core.position.copy(_gbT); core.scale.setScalar(0.14 + 0.45 * Math.sqrt(b)); core.material.opacity = f * f; core.visible = true;
        halo.position.copy(_gbT); halo.scale.setScalar(0.3 + 1.1 * b); halo.material.opacity = 0.6 * f; halo.visible = true; }
    }
    /* the picture shaken by the hit: the lens knocked off its line and back, fast and dying away; laid on after the track
       has placed it this frame, so the shot itself never moves */
    function goShake(t, E) {
      const u = t - E.hit; if (u < 0 || u > GOB.shake) return;
      const k = Math.pow(1 - u / GOB.shake, 2), a = GOB.amp * k;
      yaw.position.x += a * (0.6 * Math.sin(u * 71) + 0.4 * Math.sin(u * 43 + 1.7));
      yaw.position.y += a * 0.7 * (0.6 * Math.sin(u * 83 + 0.4) + 0.4 * Math.sin(u * 37 + 2.1));
      camera.rotation.z += GOB.roll * k * Math.sin(u * 59 + 0.9);
    }
    /* the thing burned near white on the hit, settling back to its red over half a second (R60's flash, its own colours) */
    const GO_WHITE = new THREE.Color(0xfff1d8), _goC = new THREE.Color();
    function goFlash(P, t, E) { if (!P.fx) return; const u = t - E.hit;
      const k = u < 0 ? 0 : u < 0.05 ? u / 0.05 : Math.max(0, 1 - (u - 0.05) / 0.45);
      P.fx.set('uColor', _goC.set(SPIRIT.oppress.color).lerp(GO_WHITE, k)); P.fx.set('uFill', SPIRIT.oppress.fill + 2.0 * k); }
    /* (R112, Chad, 19 Nov: "You should show the holy water being sprayed on to the entity, the entity going crazy with
       wailing sounds like 'nooooo', which is why it prompted grandmaster pho to do the special effect power with a burst of
       energy and should shout 'go away, now!' before the energy hits the spirit and cause the spirit to fly away").
       THE SPRAY: the water thrown from his hands (just under the lens) flies in a spread of drops, each on its own line and
       a little arc, to the thing on her back, and bursts on it: a flash and a ring in the water's colour, R81's (deep
       enough to read on his sight's pale room; the fight's own), the thing burning in it (bFlash). Every drop a function of
       the film's clock (v6.4), so a seek and a skip land on the same frame */
    /* (build 50: build 49's 22 drops 5 cm wide, from 0.3 m before the lens, read on a phone as a column of blue blobs;
       now thirty small ones from 0.55 m out, fanning wider as they fly, a spray) */
    const SPRAYB = { n: 30, stagger: 0.007, arc: 0.07, spread: 0.2, size: 0.026, burst: 0.6 };
    const sprayFx = { drops: null, burst: null };
    const _sbA = new THREE.Vector3(), _sbT = new THREE.Vector3(), _sbP = new THREE.Vector3();
    function sprayHide() { if (sprayFx.drops) for (const sp of sprayFx.drops.concat(sprayFx.burst)) sp.visible = false; }
    function sprayB(t, E, from) {
      if (!sprayFx.drops) { const tex = dipTex(), ringT = hitTex(true); owned.push(tex, ringT);
        const mk = (col, add, map) => { const m = new THREE.SpriteMaterial({ map, color: col, transparent: true, depthWrite: false, depthTest: false,
            blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false });
          mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = 31; if (ctx.visionLayer != null) sp.layers.enable(ctx.visionLayer); world.add(sp); return sp; };
        sprayFx.drops = Array.from({ length: SPRAYB.n * 2 }, (_, i) => mk(i % 2 ? HIT_HUE.water.flash : HIT_HUE.water.body, i % 2 === 1, tex));
        sprayFx.burst = [mk(HIT_HUE.water.body, false, tex), mk(HIT_HUE.water.flash, true, tex), mk(HIT_HUE.water.ring, false, ringT)]; }
      sprayHide();
      if (t < E.throw - 0.02 || t > E.splash + SPRAYB.burst) return;
      /* from his hands under the lens (the throw's own line), to the thing's chest (its head, less a hand's span) */
      if (from) _sbA.set(from[0], from[1], from[2]); else _sbA.set(S_EYE[0] + TOWARD[0] * 0.3, 1.3, S_EYE[2] + TOWARD[1] * 0.3);
      const O = spirits.oppress;
      if (O && O.ready && O.head && O.group.visible) { O.group.updateWorldMatrix(true, true); O.head.getWorldPosition(_sbT); _sbT.y -= 0.18; }
      else _sbT.set(CHAIR.x - 0.12, 1.2, CHAIR.z - 0.4);
      const travel = E.splash - E.throw;
      for (let i = 0; i < SPRAYB.n; i++) {
        const e = (t - E.throw - i * SPRAYB.stagger) / travel; if (e < 0 || e > 1) continue;
        const jx = (((i * 0.618) % 1) - 0.5) * 2 * SPRAYB.spread, jy = (((i * 0.437) % 1) - 0.5) * 1.6 * SPRAYB.spread, jz = (((i * 0.271) % 1) - 0.5) * 2 * SPRAYB.spread;
        _sbP.copy(_sbA).lerp(_sbT, e); _sbP.x += jx * e; _sbP.y += jy * e + SPRAYB.arc * Math.sin(Math.PI * e); _sbP.z += jz * e;
        const body = sprayFx.drops[i * 2], core = sprayFx.drops[i * 2 + 1], sz = SPRAYB.size * (0.7 + 0.6 * ((i * 0.53) % 1));
        body.position.copy(_sbP); body.scale.setScalar(sz * 1.6); body.material.opacity = 0.9; body.visible = true;
        core.position.copy(_sbP); core.scale.setScalar(sz * 0.7); core.material.opacity = 0.9; core.visible = true;
      }
      /* the burst where it lands, out fast and gone */
      const b = (t - E.splash) / SPRAYB.burst;
      if (b >= 0 && b < 1) { const [hue, flash, ring] = sprayFx.burst, f = 1 - b;
        hue.position.copy(_sbT); hue.scale.setScalar(0.15 + 0.4 * Math.sqrt(b)); hue.material.opacity = 0.8 * f; hue.visible = true;
        flash.position.copy(_sbT); flash.scale.setScalar(0.1 + 0.25 * b); flash.material.opacity = f * f; flash.visible = true;
        ring.position.copy(_sbT); ring.scale.setScalar(0.25 + 0.9 * b); ring.material.opacity = 0.6 * f; ring.visible = true; }
    }
    /* (R112) the thing burning in the water's colour as the drops strike it (R81's hold and fade), and near white on his
       teacher's hit (goFlash's) */
    const _bwC = new THREE.Color(HIT_HUE.water.body);
    function bFlash(P, t, E) { if (!P.fx) return;
      const w = t - E.splash, kw = w < 0 ? 0 : w < 0.1 ? 1 : Math.max(0, 1 - (w - 0.1) / 0.6);
      const u = t - E.hit, kh = u < 0 ? 0 : u < 0.05 ? u / 0.05 : Math.max(0, 1 - (u - 0.05) / 0.45);
      P.fx.set('uColor', _goC.set(SPIRIT.oppress.color).lerp(_bwC, 0.55 * kw).lerp(GO_WHITE, kh));
      P.fx.set('uFill', SPIRIT.oppress.fill + 2.2 * kw + 2.0 * kh); }

    /* NO BODY HELD ON ONE FRAME THROUGH A FILM (R66 and R68, Chad, 18 Nov evening: "for option a cutscene, the yellow
       female model is stuck in an awkward unnatural pose when she says 'stop it you two' , and continues getting stuck in
       that pose after saying it"; "for option d cutscene, the yellow female model is also stuck in a pose when the auntie
       stands up from the wheelchair"). Mala at her lamp breathes (a slow there-and-back over the take's still end, never its
       frame 5.4 held); her calls are her own talking takes for each line's measured length (the written scream that held a
       hand up beside her face is not used); after a line she eases into her stand, alive, and turns to her mother */
    const MALA_LAMPT = (t) => pingOf(t, 5.3, 0.15, 3.6);
    /* her talking take for a line: `into` and `out` 0..1 as it begins and ends, over her stand (or her lamp before it) */
    function malaCall(P, t, at, L, take, under, underT, rate = 1.05) {
      const into = smo(c01((t - at + 0.15) / 0.35)), out = smo(c01((t - at - L - 0.15) / 0.9)), k = into * (1 - out);
      if (k <= 0.001) return false;
      const uA = P.acts && P.acts[under], uD = uA ? uA.getClip().duration : 0;
      pose(P, take, Math.max(0, t - at + 0.15) * rate, true, under, 1 - k, uD > 0 ? underT % uD : underT);      // (v35.0: the stand under it goes round as it does alone: past its own length it stood still, and was somewhere else in one picture as the words ended)
      return true;
    }

    const ENDS = {
      /* A · HE GRABS HIM AND HOLDS HIM BACK (worst). His arms round Ravi from the side, Ravi fighting him toward his
         mother, Mala screaming at them both; the cry peaks and the thing is torn from her in the light; she opens her
         eyes on a room of people struggling and stands, and her son is not beside her. Ravi goes still; then goes to her.
         His teacher, after; his own thought */
      A(t, E) {
        const RG = { x: R1.x + 0.05, z: R1.z - 0.05 };                       // Ravi, held
        stoolTo(t < 1.4 ? 1 : 2);
        ammaRise(t, E.rise); if (t < E.rise) ammaTrance(t);
        /* standing, she looks back over her shoulder for her son: held back, behind her (her face turned to him and to
           us; a neck's reach, the rest of the turn is his to see), and calls him ("Ravi?" at E.call: 18 Nov, photographed,
           said at 10.7 it fell while she was still pushing up out of the chair, her face down; he goes still on her voice) */
        /* (R82, Chad, 18 Nov: "when amma turns her head, it looks unnatural as it is impossible for a neck to turn 90 degrees
           like that", with his photograph of this moment: her head alone turned 1.25 rad on top of her take's own turn.
           Now she turns on the spot to her son, about her own hips, by all of the turn but a neck's, and her head does
           the last of it) */
        if (t > E.call - 0.6) whenReady(cast.amma, (P) => { const tg = headOf(cast.ravi, [RG.x, 1.4, RG.z]), k = smo(c01((t - E.call + 0.6) / 1.4));
          ammaTurnTo(P, tg, k); lookNow(P, tg, k, AMMA_NECK, 0.04); });
        phoBless(t, 1 - smo(c01((t - E.rise + 0.4) / 0.8)));
        oppressAt(t, E.cry, E.torn); goddess(t < E.torn ? 1 : 1 - smo(c01((t - E.torn) / 1.5)));
        /* Ravi: fighting his hold until she rises (the take run to its end by then: it ran out and froze 3 s early);
           going still where the struggle has pulled him (his group drawn under him as the stand takes over, so his body
           stays put: the hips blend in a straight line between the two takes); then to her, round his teacher's stool by
           its far side, the walk paced by the ground it covers (1.29 m a second at its own rate, measured), and turned to
           her at the end */
        whenReady(cast.ravi, (P) => {
          const ds = hipsTravel(P, 'struggle', 5.9), c = Math.cos(RAVI_RY), sn = Math.sin(RAVI_RY);
          const DS = [ds[0] * c + ds[1] * sn, -ds[0] * sn + ds[1] * c], B0 = { x: RG.x + DS[0], z: RG.z + DS[1] };
          if (t < E.still) { put(P, RG.x, RG.z, RAVI_RY); pose(P, 'struggle', Math.min(5.9, t * 5.9 / E.still)); }
          else if (t < E.go) { const w = smo(c01((t - E.still) / 0.6)); put(P, RG.x + DS[0] * w, RG.z + DS[1] * w, RAVI_RY);
            pose(P, 'Idle_3', 3 + (t - E.still) * 0.4, true, 'struggle', 1 - w, 5.9); }
          else { const W1 = A_WALK[0], W2 = A_WALK[1], WY = P.wayA44 || (P.wayA44 = wayOf([[B0.x, B0.z], [W1.x, W1.z], [W2.x, W2.z]], 0.3)), L = WY.L, T = L / 0.62;
            /* (v35.0: the corner is walked round, not turned at: `wayOf`; his front along the way he goes, coming out of his stand as he sets off and to his mother as he arrives, never faster than a man turns) */
            const sA = L * smo(c01((t - E.go) / T)), q = WY.at(sA), h3 = faceTo(W2.x, W2.z, CHAIR.x, CHAIR.z);
            put(P, q[0], q[1], lpA(lpA(RAVI_RY, q[2], smo(c01((t - E.go) / 0.9))), h3, smo(c01((t - E.go - T + 0.8) / 1.0))));
            const into = smo(c01((t - E.go) / 0.4)), outOf = smo(c01((t - E.go - T + 0.3) / 0.5));
            if (outOf <= 0) pose(P, 'Walking', sA / 1.29, true, 'Idle_3', 1 - into, 3 + (E.go - E.still) * 0.4);
            else pose(P, 'Idle_3', 3 + (t - E.go) * 0.4, true, 'Walking', 1 - outOf, sA / 1.29);
            lookNow(P, AMMA_FACE, smo(c01((t - E.go - 0.6) / 1)), 0.9); } });
        /* (R46, Chad, 18 Nov evening: "when the daughter model at the end tries to gesture with her hand to block the auntie,
           her hand clips into the altar": knelt at the lamp she faces the shrine's wall, and her scream's hand went out into
           her mother's altar. She turns on her knees to her mother as she cries out, so the hand goes out toward her) */
        /* (R66: at her lamp, breathing; on her cry turned to the two men, calling to them with her talking take, its right hand
           opened to them, for the line's length; then into her stand, turned back to her mother, her eyes on her as she rises) */
        whenReady(cast.mala, (P) => {
          const L = SECS.ml4A1 || 2.3, s1 = E.scream + L + 0.15, back = smo(c01((t - s1) / 1.2)), turn = smo(c01((t - E.scream + 0.25) / 0.9));
          const stand = smo(c01((t - E.scream + 0.15) / 0.35));
          if (!malaCall(P, t, E.scream, L, 'Talk_with_Right_Hand_Open', t < s1 ? 'lightlamp' : 'Idle_3', t < s1 ? MALA_LAMPT(t) : 2 + (t - s1) * 0.35)
              && !malaCall(P, t, E.Rm, SECS.ml4R1 || 3.5, 'Stand_and_Chat', 'Idle_3', 2 + Math.max(0, t - s1) * 0.35)) {
            if (stand <= 0.001) pose(P, 'lightlamp', MALA_LAMPT(t)); else pose(P, 'Idle_3', 2 + Math.max(0, t - s1) * 0.35, true); }
          P.group.rotation.y = lpA(lpA(MALA_RY, faceTo(MALA_T.x, MALA_T.z, RG.x, RG.z), turn), MALA_TO_HER, back);
          { const w = t >= E.white + 0.19 ? 1 : 0; P.group.position.x = MALA_T.x + 0.167 * w; P.group.position.z = MALA_T.z + 0.143 * w; }      // (v35.0: from where he stands her face was behind her mother's ear all through "You're on your feet!": a hand's breadth aside, taken while the light has everything white; and 6 cm nearer the lens along its own line, the same picture: her shoulder and her hair stood 5 cm in the end of her mother's altar)
          { const k = smo(c01((t - s1) / 1.0)), men = [RG.x, 1.5, RG.z]; lookNow(P, k <= 0 ? men : lp3(men, herFace(t, E.rise), k), 0.8 + 0.1 * k, 0.9); } });
        visionAt(t, -1, 0.1, E.sight, E.sightFor);                       // (R55, R65: his sight home to him before she stands)
        /* THE LENS: in on Ravi's shoulder as he is caught (his mother beyond him); held through the cry; the light; out
           to her standing; on his teacher for his word */
        track(t, [
          { t: 0, name: 'S', eye: DEC_EYE, at: DEC_AT, fp: PLAY_FOV, fd: PLAY_FOV },
          { t: 0.55, name: 'held', eye: A_EYE[0], at: [CHAIR.x + 0.1, 1.15, CHAIR.z - 0.05], fp: 64, fd: 56 },
          { t: E.open, name: 'held', eye: A_EYE[1], at: [CHAIR.x + 0.08, 1.1, CHAIR.z], fp: 62, fd: 56 },
          { t: E.rise + 1.9, name: 'her', eye: A_EYE[1], at: [CHAIR.x + 0.02, 1.28, CHAIR.z + 0.24], fp: 58, fd: 53 },
          /* (v35.0: her daughter leans to her as she says it, and from where he had stood the two faces were laid one on the other. He steps round as she begins, has them face to face with a hand between (on a phone from above her wrist up, for her own take rests that hand in the folds of her sari; on a desktop the empty chair beside them and his teacher beyond it, whole), and is behind her brother again as their mother looks round for him) */
          { t: E.Rm + 0.6, name: 'two', eye: A_SIDE, at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 45, fd: 47, steps: 2 },
          { t: E.call - 0.95, name: 'two', eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 44.5, fd: 46 },
          { t: E.call + 0.95, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x, isNarrow() ? 1.33 : 1.4, CHAIR.z + 0.32], fp: 42.5, fd: 50, steps: 2 },
          { t: E.ph - 0.6, name: 'her', eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x + 0.02, isNarrow() ? 1.34 : 1.42, CHAIR.z + 0.32], fp: 42, fd: 50 },
          { t: E.ph + 0.4, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 },
          { t: E.close, name: 'pho', eye: A_EYE[1], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 46, fd: 42 }
        ]);
        phoTurn(t, E.ph, false, 'ph4A1');
      },
      /* B · HE THROWS THE WATER AT THE THING ON HER BACK (bad). (R112, Chad, 19 Nov: "the whole flow of storytelling needs to
         be improved. The current flow is very confusing on whats actually happening".) Told in order, each beat framed to be
         seen: the water flies from his hands and strikes the thing on her back, and it burns (sprayB, bFlash); it tears up
         off her back thrashing and shaking and wails "NOOOOO!"; it comes at him, filling his eyes, and he goes down; from
         the floor it is over him and his teacher beyond it turns from her (his hand off her head: her trance falters), says
         "Go away, now!", and as the words end his light leaves his hands and strikes it; it is flung up and away out of
         the room, burning white, shrinking, its cry going with it; his teacher's hand goes back to her head. No white-out
         and no second tearing: what is seen is what happened. She opens her eyes and stands; he is on the floor. His
         teacher; his own thought */
      B(t, E) {
        const B_FLOOR = [S_EYE[0] + 0.1, 0.42, S_EYE[2] + 0.2];        // his eyes, on the floor
        stoolTo(t < 1.6 ? 1 : isNarrow() ? 2 : 3);      // (on a phone at the wall: from the floor it stood cut at the edge of so narrow a picture)
        /* where it is when it is struck (over him on the floor), and where it is flung to: straight up from there and a
           little back, out through the ceiling, clear of her, of his teacher and of her son */
        /* (R112, build 50: build 49, photographed on a phone, held his teacher while the thing at her side sat 27 to 36
           degrees left of him, off a phone's edge; and brought it to 0.2 m from his eyes, where it read as red smears.
           Now the lens is on IT as the water strikes and it thrashes; its lunge stops 0.65 m from his eyes; over him on the
           floor it hovers 0.85 m off, beside his teacher, so a phone holds both. Its places are given for its HEAD, its body
           set from the head by the clawing pose's own measure: the head 0.9 m over its root, leant 0.26 m toward what it
           faces (build 49, measured) */
        const B_DIR = (() => { const dx = -0.45 - S_EYE[0], dz = 3.92 - S_EYE[2], l = Math.hypot(dx, dz); return [dx / l, dz / l]; })();
        const B_SPC = [-0.45, 1.4, 3.92];                                // its chest where it rides her (build 49: hips -0.46 1.43 3.97)
        const B_LURCH = [S_EYE[0] + B_DIR[0] * 0.1, 1.6, S_EYE[2] + B_DIR[1] * 0.1];
        const B_SPRAY0 = [B_LURCH[0] + B_DIR[0] * 0.55, 1.36, B_LURCH[2] + B_DIR[1] * 0.55];   // the water, out of his hands
        const B_LUNGE = [S_EYE[0] + B_DIR[0] * 0.65, 1.45, S_EYE[2] + B_DIR[1] * 0.65];   // its head, at him
        const B_HOVER = [B_FLOOR[0] - 0.353, 1.02, B_FLOOR[2] - 0.485];    // its head over him on the floor (0.6 m out, beside his teacher)
        const B_FLYH = [B_HOVER[0] - 0.35, 2.95, B_HOVER[2] - 0.45];        // its head flung up, out through the ceiling
        const bOrigin = (h, ex, ez) => { const dx = ex - h[0], dz = ez - h[2], l = Math.hypot(dx, dz) || 1; return [h[0] - 0.26 * dx / l, h[1] - 0.9, h[2] - 0.26 * dz / l]; };
        const bBob = (q) => 0.035 * Math.sin(q * 2.3) * smo(c01((q - E.floor) / 0.6));   // its hover over him, breathing
        /* its scream held to the take's upright first moments (2.6 to 2.95 s: past them the take doubles it over, out of a
           phone's frame: build 50, photographed at 0.55 and 0.75), shuddering through them, slowly until the water
           strikes and three times as fast after; its phase carried on so the change of pace never snaps the pose */
        const bCry = (q) => { const ph = q < E.splash ? q / 1.2 : E.splash / 1.2 + (q - E.splash) / 0.45; return 2.6 + 0.35 * (0.5 - 0.5 * Math.cos(Math.PI * 2 * ph)); };
        ammaRise(t, E.rise);
        /* her trance falters while his hand is off her head (Mala's "Amma!"): her raised hands sink and her body gives
           toward her chair's rest, and comes back up as his hand returns */
        if (t < E.rise) { const f = smo(c01((t - E.falter) / 0.5)) * (1 - smo(c01((t - E.back) / 0.9)));
          if (f > 0.001) whenReady(cast.amma, (P) => { put(P, CHAIR.x, CHAIR.z, CHAIR.ry); pose(P, 'trance', pingOf(goOn(t, FM.onA), 8.2, 1.5, 3.2), false, 'wsit', 0.7 * f, 2.8); });
          else ammaTrance(t); }
        const off = t >= E.push && t < E.back;
        phoBless(t, off ? 1 - smo(c01((t - E.push) / 0.5)) : (t < E.push ? 1 : smo(c01((t - E.back) / 0.8))) * (1 - smo(c01((t - E.rise + 0.4) / 0.8))));
        sprayB(t, E, B_SPRAY0);
        whenReady(spirits.oppress, (P) => {
          if (t >= E.hit + 1.35) { P.group.visible = false; P.group.scale.setScalar(1); return; }
          P.group.visible = true; P.group.scale.setScalar(1);
          oppRide(P);                                                   // where it rides her, this frame
          if (t < E.splash) pose(P, 'cry', bCry(t));
          else if (t < E.hit) {
            /* BURNED: it tears up off her, thrashing hard (a function of the clock: there and back, never a held frame),
               the thrashing easing as it comes at him */
            const g = P.group.position, up = smo(c01((t - E.wild) / 0.7)), sh = 1 - 0.7 * smo(c01((t - E.comes) / 0.6));
            g.y += 0.28 * up + sh * 0.05 * Math.sin(t * 61 + 2.1);
            g.x += sh * (0.06 * Math.sin(t * 47) + 0.03 * Math.sin(t * 83 + 1.3)); g.z += sh * 0.05 * Math.sin(t * 53 + 0.7);
            P.group.rotation.y += sh * 0.24 * Math.sin(t * 31 + 0.4);
            /* (build 50, photographed: its crawl lies low and a metre and more across, under a phone's frame; while it
               burns and wails it keeps its scream upright, arms up (bCry), its body thrashing, and goes down into the crawl
               only as it comes at him) */
            const kd = smo(c01((t - E.comes) / 0.35)), rc = Math.sin(Math.PI * c01((t - E.splash) / 0.5)) * 0.07;
            if (t < E.comes + 0.35) pose(P, 'cry', bCry(t), false, 'claw', kd, pingOf(t, 0.4, 1.0, 0.5));
            g.x += B_DIR[0] * rc; g.z += B_DIR[1] * rc;                   // struck: it recoils from the water, and back
            if (t < E.comes) { /* (the scream and its thrash, above) */ }
            else {
              /* AT HIM: its head to 0.65 m from his eyes, turned to him; then, as he goes down, over him on the floor,
                 0.6 m out and beside his teacher, turned down to him, hovering */
              const u = smo(c01((t - E.comes) / 0.6)), dn = smo(c01((t - E.floor) / 0.55));
              const ex = lp(S_EYE[0], B_FLOOR[0], dn), ez = lp(S_EYE[2], B_FLOOR[2], dn), o = bOrigin(lp3(B_LUNGE, B_HOVER, dn), ex, ez);
              _obq.copy(P.group.quaternion);
              _ofq.setFromEuler(_ofe.set(0, faceTo(o[0], o[2], ex, ez), 0));
              P.group.position.set(lp(g.x, o[0], u), lp(g.y, o[1] + bBob(t), u), lp(g.z, o[2], u)); P.group.quaternion.slerpQuaternions(_obq, _ofq, u);
              if (t >= E.comes + 0.35) pose(P, 'claw', (t - E.comes) * 1.2); }
          } else {
            /* STRUCK: flung from over him up and away out through the ceiling, turning, shrinking, gone (its clawing
               carried on through the hit, so its body never jumps on that frame) */
            const k = 1 - Math.pow(1 - c01((t - E.hit) / 1.3), 2.2), o0 = bOrigin(B_HOVER, B_FLOOR[0], B_FLOOR[2]), o1 = bOrigin(B_FLYH, B_FLOOR[0], B_FLOOR[2]);
            P.group.position.set(lp(o0[0], o1[0], k), lp(o0[1] + bBob(E.hit), o1[1], k), lp(o0[2], o1[2], k));
            P.group.rotation.set(0, faceTo(o0[0], o0[2], B_FLOOR[0], B_FLOOR[2]) + 0.9 * k, 0);
            P.group.scale.setScalar(1 - 0.6 * k); pose(P, 'claw', (t - E.comes) * 1.2); }
          if (P.fx) P.fx.set('uAlpha', t < E.hit + 0.25 ? 1 : 1 - smo(c01((t - E.hit - 0.25) / 1.0)));
          bFlash(P, t, E); });
        goddess(t < E.falter ? 1 : t < E.back ? 0.35 : lp(0.35, 1, smo(c01((t - E.back) / 1.2))) * (1 - smo(c01((t - E.open + 1.6) / 1.5))));
        whenReady(cast.ravi, (P) => { rushHeld(P, t); lookNow(P, herFace(t, E.rise), 1, 0.9); });
        /* Mala: crying out as the water goes at her mother ("What are you doing?"), and at the falter ("Amma!"); her scream
           let go once her mother is up, and her eyes down to him on the floor ("Are you alright?") */
        /* (R68's law here too: her three lines each her talking take for its length, over her stand between them, alive;
           never the written scream held for eight seconds) */
        whenReady(cast.mala, (P) => {
          const st = smo(c01((t - E.ml1 + 0.15) / 0.35)), idle = 2 + Math.max(0, t - E.ml1) * 0.35;
          if (!malaCall(P, t, E.ml1, SECS.ml4B1 || 1.7, 'Talk_with_Right_Hand_Open', st < 1 ? 'lightlamp' : 'Idle_3', st < 1 ? MALA_LAMPT(t) : idle)
              && !malaCall(P, t, E.ml2, SECS.ml4B2 || 1.0, 'Talk_with_Right_Hand_Open', 'Idle_3', idle)
              && !malaCall(P, t, E.Rm, SECS.ml4R1 || 3.5, 'Stand_and_Chat', 'Idle_3', idle)
              && !malaCall(P, t, E.ok, SECS.ml4B3 || 1.6, 'Stand_and_Chat', 'Idle_3', idle)) {
            if (st <= 0.001) pose(P, 'lightlamp', MALA_LAMPT(t)); else pose(P, 'Idle_3', idle, true); }
          P.group.rotation.y = lpA(MALA_RY, MALA_TO_HER, smo(c01((t - E.ml1 + 0.1) / 1.0)));           // (R46: to her mother, not into the altar)
          lookNow(P, lp3(herFace(t, E.rise), B_FLOOR, smo(c01((t - E.ok + 0.5) / 0.6))), 0.8, 0.9); });
        visionAt(t, -1, 0.1, E.sight, E.sightFor);                       // (R55, R65: his sight home to him before she stands)
        /* THE LENS: the throw (a lurch at her), on the thing as the water strikes it; held on it as it tears up and wails;
           it fills his eyes; down on the floor, looking up at it over him with his teacher beyond; up after it as it is
           flung out; then her, standing, and his teacher. (No cut: the fall is the lens going down) */
        const B_AB = lp3(B_HOVER, [cast.phoB.home.x, 1.5, cast.phoB.home.z], 0.4);   // the thing over him, and his teacher beyond
        track(t, [
          { t: 0, name: 'S', eye: DEC_EYE, at: DEC_AT, fp: PLAY_FOV, fd: PLAY_FOV },
          { t: E.throw + 0.2, name: 'throw', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.62, B_SPC[2]], fp: 60, fd: 54 },
          { t: E.splash + 0.2, name: 'burn', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.76, B_SPC[2]], fp: 60, fd: 54 },
          { t: E.wail, name: 'wild', eye: B_LURCH, at: [B_SPC[0] - 0.05, 1.95, B_SPC[2]], fp: 60, fd: 54 },
          { t: E.comes + 0.55, name: 'it', eye: [S_EYE[0] - B_DIR[0] * 0.06, 1.62, S_EYE[2] - B_DIR[1] * 0.06], at: [B_LUNGE[0], B_LUNGE[1] - 0.15, B_LUNGE[2]], fp: 72, fd: 66 },
          { t: E.floor + 0.4, name: 'floor', eye: B_FLOOR, at: B_AB, fp: 66, fd: 58, roll: 0.12 },
          { t: E.hit + 0.1, name: 'floor', eye: B_FLOOR, at: B_AB, fp: 66, fd: 58, roll: 0.1 },
          { t: E.hit + 1.1, name: 'fly', eye: B_FLOOR, at: lp3(B_HOVER, B_FLYH, 0.7), fp: 66, fd: 58, roll: 0.08 },
          { t: E.back + 0.6, name: 'floor', eye: B_FLOOR, at: [CHAIR.x + 0.2, 0.95, CHAIR.z], fp: 66, fd: 58, roll: 0.1 },
          /* (19 Nov: her rise followed, RISE_HEAD: from the floor her head went off a phone's left edge as she leaned) */
          { t: E.rise, name: 'floor', eye: B_FLOOR, at: [CHAIR.x + 0.14, 1.10, CHAIR.z + 0.06], fp: 66, fd: 58, roll: 0.08 },
          { t: E.rise + 0.8, name: 'rise', eye: B_FLOOR, at: () => riseAim(t - E.rise, RISE_OFF.B), fp: 66, fd: 58, roll: 0.07 },
          { t: E.rise + 3.4, name: 'rise', eye: B_FLOOR, at: () => riseAim(t - E.rise, RISE_OFF.B), fp: 66, fd: 58, roll: 0.06 },
          { t: E.rise + 4.5, name: 'floor', eye: B_FLOOR, at: [CHAIR.x + 0.1, 1.2, CHAIR.z + 0.1], fp: 62, fd: 56, roll: 0.05 },
          { t: E.ph + 0.3, name: 'pho', eye: [S_EYE[0] + 0.1, 0.45, S_EYE[2] + 0.2], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 52, fd: 46 },
          { t: E.close, name: 'pho', eye: [S_EYE[0] + 0.1, 0.45, S_EYE[2] + 0.2], at: [cast.phoB.home.x, 1.55, cast.phoB.home.z], fp: 52, fd: 46 }
        ]);
        phoTurn(t, E.ph, true, 'ph4B1');
        /* his teacher's push: turned toward the thing that went for his student, ready while he says it (the cast's start,
           breathing, never a held frame) and both hands thrust out at it as the light leaves them at his words' end, held,
           then back to his stand as his hand goes back to her head (18 Nov, photographed: the cast that raises both arms
           threw his head back behind its own raised robe, and from the floor he read headless; this cast's thrust keeps his
           head up and forward, 1.34 m, over his hands: tools/probes/takepath.mjs) */
        if (t >= E.push - 0.05 && t < E.back) whenReady(cast.phoB, (P) => {
          const w = smo(c01((t - E.push) / 0.5)) * (1 - smo(c01((t - E.back + 0.75) / 0.75)));      // (v35.0: half a second to turn from her, three quarters back: it was three tenths)
          const d0 = faceTo(P.home.x, P.home.z, S_EYE[0], S_EYE[2]) - P.home.ry, d = Math.atan2(Math.sin(d0), Math.cos(d0));
          P.group.rotation.y = P.home.ry + d * w;
          /* (held at the take's 0.95: from 1.0 on it crosses both arms over his face, and from the floor, at its 1.32, he read
             headless again: build 13, photographed at 4.0) */
          const ready = (q) => pingOf(q, 0.46, 0.05, 1.1), t1 = E.fire - 0.6;
          const ph = t < t1 ? ready(t) : runOf(t, t1, E.fire + 0.2, ready(t1), 0.95);
          pose(P, 'mage_soell_cast_3', ph, false, 'Sit_to_Stand_Transition_M', 1 - w, pingOf(t, 5.85, 0.25, PHO_BREATH));
          /* (v35.0: his palm was off her crown and at his side in the picture before he moved, 83 cm in a thirtieth of a second: the cast's pose was laid over the hand's. It is lifted from her now while his body turns) */
          const off = 1 - smo(c01((t - E.push) / 0.5)); if (off > 0.01) crownHand(P, HER_CROWN(), off); });
        goBlast(t, E); goShake(t, E);                                     // (R67: his light at the thing, and the hit felt)
      },
      /* C · HE GOES TO HIM (best). Between Ravi and the chair, his hands open, low: "She's not being hurt. It's leaving
         her. Stay with her. Hold her hand." Ravi kneels by the chair and takes her hand; Mala comes to the other side.
         The cry; the thing forced from her back; she opens her eyes, looks at her son, and stands, holding his hand */
      C(t, E) {
        const KR = KNEEL_R, KM = { x: CHAIR.x - 0.46, z: CHAIR.z + 0.26 }; stoolTo(t < 2 ? 1 : t < E.kneel + 1.0 ? 2 : 4);
        if (t < E.rise) ammaTrance(t); else ammaRise(t, E.rise);
        phoBless(t, 1 - smo(c01((t - E.rise + 0.4) / 0.8)));
        oppressAt(t, E.cry, E.torn); goddess(t < E.torn ? 1 : 1 - smo(c01((t - E.torn) / 1.5)));
        /* (Ravi held where his rush stopped, his eyes on the one who stops him; on "Hold her hand" he goes to her side and
           kneels, his eyes turning from him to her; Mala comes round to her other side and kneels too: walkKneel) */
        whenReady(cast.ravi, (P) => {
          if (t < E.kneel) { rushHeld(P, t); lookNow(P, CR_EYE, smo(c01((t - 0.5) / 0.8)), 0.8); }
          else if (t > E.rise + UP_AT) { put(P, KR.x + CLEAR_R * smo(c01((t - E.rise - UP_AT) / 1.3)) * (t > 29.262 && t < 38.657 ? 0.15 : 1), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));        // (R68: stood again, alive; v35.0: a hand's breadth clear of the wheel he knelt at)
            const it = 2 + (t - E.rise - 3.6) * 0.35;
            if (!malaCall(P, t, E.Rv, SECS.rv4R1 || 4.6, 'Stand_and_Chat', 'Idle_3', it))
              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - UP_AT) / 1.2)), runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));
            lookNow(P, HER_HEAD(), 1, 0.9); }
          else { walkKneel(P, t, E.kneel, rushXZ(P, 2.5), KR, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2), ['rush', pingOf(E.kneel, 2.45, 0.12, 1.4)],
              { ry0: RAVI_RY, kt: (td) => (t < E.rise ? (td < 4.2 ? td : pingOf(td - 4.2, 4.05, 0.15, 3.4)) : runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2)) });
            { const k = smo(c01((t - E.kneel) / 0.7)); lookNow(P, lp3(CR_EYE, herFace(t, E.rise), k), 1, 0.8 + 0.1 * k); } } });      // (v35.0: and he looks up with her as she rises: his eyes had stayed on the empty chair, and were on her face in one picture)
        whenReady(cast.mala, (P) => {
          if (t < E.mala) { pose(P, 'lightlamp', MALA_LAMPT(t)); lookNow(P, AMMA_FACE, 1, 0.9); }
          else if (t > E.rise + 3.8) {        // (R68: stood again, alive)
            /* (v35.0, measured on her skin and read in the pictures: between the chair and the wall there are 35 cm. Kneeling she has room; stood up there she was up to 12 cm in the wall for nineteen seconds, her face behind her mother's head as she spoke. She gets up and comes round to her mother's side, MALA_STOOD, where nothing of her touches anything, standing or speaking (her own taking of words with an open hand: the other one steps and reaches half a metre, into her mother and the altar)) */
            const k = smo(c01((t - E.rise - 3.8) / 1.3)); put(P, lp(KM.x, MALA_STOOD.x, k), lp(KM.z, MALA_STOOD.z, k), lpA(faceTo(KM.x, KM.z, CHAIR.x, CHAIR.z + 0.2), MALA_STOOD.ry, k));
            /* (from her knees by way of her own stance at the lamp, her hands together before her, and out of it as she comes to a stand: straight into the take in which her arms hang, her hand went through her skirt for a third of a second) */
            const up = smo(c01((t - E.rise - 3.8) / 1.2)), down = smo(c01((t - E.rise - 4.5) / 1.3)), it = 0.2 + (t - E.rise - 3.8) * 0.35;        // (the standing take's first seconds, her weight to her mother's side)
            if (!malaCall(P, t, E.Rm, SECS.ml4R1 || 3.5, 'Talk_with_Right_Hand_Open', 'Idle_3', it, 0.79))
              pose(P, 'Idle_3', it, true, 'lightlamp', up * (1 - down), pingOf(t, 4.7, 1.0, 7.5), 'kneelhold', 1 - up, 0.2);
            lookNow(P, HER_HEAD(), 1, 0.9); }
          else { walkKneel(P, t, E.mala, MALA_T, KM, faceTo(KM.x, KM.z, CHAIR.x, CHAIR.z + 0.2), ['lightlamp', 5.4],
              { ry0: faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z), kt: (td) => (t < E.rise ? (td < 4.2 ? td : pingOf(td - 4.2, 4.05, 0.15, 3.4)) : runOf(t, E.rise + 0.8, E.rise + 3.8, 4.2, 0.2)) });
            lookNow(P, herFace(t, E.rise), 1, 0.9); } });
        /* she looks at her son before she stands */
        /* (19 Nov, photographed on build 28 at 17.0 s: held on her kneeling son's head through her rise, the look turned
           her head down and sideways into her lap as she leaned forward to stand, a neck's reach on a body bent double.
           Now it eases off as she gathers herself, she looks where she is going through the lean, and back to him as she
           straightens, up to his standing face: R82's reach kept) */
        if (t >= E.look) whenReady(cast.amma, (P) => { const away = smo(c01((t - E.rise) / 0.5)) * (1 - smo(c01((t - E.rise - 2.6) / 0.9)));
          lookNow(P, headOf(cast.ravi, [KR.x, 0.9, KR.z]), smo(c01((t - E.look) / 0.8)) * (1 - away), 0.85); });   // (R82: a neck's reach)
        visionAt(t, -1, 0.1, E.sight, E.sightFor);                       // (R55, R65: his sight home to him before she stands)
        track(t, [
          { t: 0, name: 'S', eye: DEC_EYE, at: DEC_AT, fp: PLAY_FOV, fd: PLAY_FOV },
          { t: 0.65, name: 'ravi', eye: CR_EYE, at: CR_HEAD, fp: 58, fd: 50 },
          /* (19 Nov, build 29 at 5.8 s: followed, his head was 0.72 m from the lens as he set off, the edge of his face past a
             phone's: his eyes now step back from half a second before he moves, over 1.6 s, so he passes at 0.91 m. The eye
             is the same function of the clock in both keys it spans, so the look's timing is the walk's and the step's its own) */
          { t: E.kneel, name: 'ravi', eye: () => lp3(CR_EYE, CK_EYE, smo(c01((t - E.kneel + 0.5) / 1.6))), at: CR_HEAD, fp: 58, fd: 50 },
          /* (19 Nov, photographed on build 28 at 6.0 s: the lens turned from his face to the two of them over 1.9 s while he
             walked to her in 1.04 (walkKneel: 0.64 m at 0.62 m a second), so it trailed him, his shoulder a blur at a
             phone's left edge, 16 degrees out where its half-width is 18.5, and the sofa held the frame. Now he is followed
             to her side: the look rides the line his head walks, over the walk's own time and ease (its head at his
             kneeling place, KNEEL_R), while his eyes step back out of his way; then down to the two of them as he kneels) */
          { t: E.kneel + 1.05, name: 'follow', eye: () => lp3(CR_EYE, CK_EYE, smo(c01((t - E.kneel + 0.5) / 1.6))), at: [KNEEL_R.x, 1.42, KNEEL_R.z], fp: 60, fd: 52 },
          { t: E.kneel + 2.2, name: 'kneel', eye: CK_EYE, at: CK_AT, fp: 62, fd: 54 },
          { t: E.rise, name: 'kneel', eye: CK_EYE, at: CK_AT, fp: 62, fd: 54 },
          /* (19 Nov: her rise followed, RISE_HEAD; and once she stands the lens a few centimetres to its left, so the edge of
             her son's face is not sliced by a phone's right edge through his line, build 28 at 21.0 s) */
          { t: E.rise + 0.8, name: 'rise', eye: CK_EYE, at: () => riseAim(t - E.rise, RISE_OFF.C), fp: 66, fd: 58 },
          { t: E.rise + 3.4, name: 'rise', eye: CK_EYE, at: () => riseAim(t - E.rise, RISE_OFF.C), fp: 66, fd: 58 },
          { t: E.rise + 4.5, name: 'stand', eye: CK_EYE, at: [CHAIR.x, 1.22, CHAIR.z + 0.30], fp: 58, fd: 52 },
          { t: E.ph - 0.4, name: 'stand', eye: CK_EYE, at: [CHAIR.x, 1.28, CHAIR.z + 0.34], fp: 58, fd: 52 },
          { t: E.ph + 0.5, name: 'pho', eye: C_PHO_EYE, at: [cast.phoB.home.x, 1.58, cast.phoB.home.z], fp: 46, fd: 42, cut: true },   // (R80)
          { t: E.close, name: 'pho', eye: C_PHO_EYE, at: [cast.phoB.home.x, 1.58, cast.phoB.home.z], fp: 46, fd: 42 }
        ]);
        phoTurn(t, E.ph, false, 'ph4C1');
      },
      /* D · HE KEEPS HIS PLACE (good). The bowl steady, his sight shut, his eyes on his teacher. Ravi reaches the chair;
         his teacher, without looking up: "Ravi. Hold her hand." He does. The cry is heard; the light; she opens her eyes
         and stands. His teacher; his own thought */
      D(t, E) {
        const KR = KNEEL_R; stoolTo(t < 5.4 ? 1 : 4);
        if (t < E.rise) ammaTrance(t); else ammaRise(t, E.rise);
        phoBless(t, 1 - smo(c01((t - E.rise + 0.4) / 0.8)));
        oppressAt(t, E.cry, E.torn); goddess(t < E.torn ? 1 : 1 - smo(c01((t - E.torn) / 1.5)));
        /* (Ravi reaches the chair: a step out of his rush toward her, standing there while his teacher speaks to him; on
           "Hold her hand" round to her side and down onto his knees: walkKneel, its two legs) */
        whenReady(cast.ravi, (P) => {
          const RX = rushXZ(P, 2.5), R2 = { x: RX.x - 0.12, z: RX.z + 0.18 }, r2 = faceTo(R2.x, R2.z, CHAIR.x, CHAIR.z);
          if (t > E.rise + UP_AT + 0.25) { const up = t - E.rise - UP_AT - 0.25; put(P, KR.x + CLEAR_R * smo(c01((up - 0.35) / 0.7)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: up as the lens steps back from them, on his feet for his own word, clear of the wheel as he straightens: begun sooner, and with the lens still near, he came up at the picture's edge and hid his teacher)
            const it = 2 + (t - E.rise - 3.6) * 0.35;
            if (!malaCall(P, t, E.Rv, SECS.rv4R1 || 4.6, 'Stand_and_Chat', 'Idle_3', it))
              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01(up)), runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2));
            lookNow(P, HER_HEAD(), 1, 0.9 - 0.5 * smo(c01(up / 0.35)) * (1 - smo(c01((up - 0.75) / 0.6)))); return; }      // (his face comes up with him: held on hers from below it was thrown back)
          if (t < E.reach) rushHeld(P, t);
          else if (t < E.kneel) walkKneel(P, t, E.reach, RX, R2, r2, ['rush', pingOf(E.reach, 2.45, 0.12, 1.4)], { ry0: RAVI_RY, kneelAt: Infinity });
          else walkKneel(P, t, E.kneel, R2, KR, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2), ['Idle_3', 3 + (E.kneel - E.reach) * 0.4],
            { ry0: r2, kt: (td) => (t < E.rise ? Math.min(4.2, td) : runOf(t, E.rise + 0.6, E.rise + 3.6, 4.2, 0.2)) });
          lookNow(P, herFace(t, E.rise), 1, 0.9); });
        /* (R68: at her lamp, breathing, through the cry and the light; as her mother's eyes open, into her stand and turned to
           her; her "Unbelievable... Amma, you're on your feet!" (R55) her talking take for its length; her eyes on her mother's face as it rises) */
        whenReady(cast.mala, (P) => {
          const k = smo(c01((t - E.open) / 0.9)), idle = 2 + Math.max(0, t - E.open) * 0.35;
          if (!malaCall(P, t, E.ml, SECS.ml4R1 || 3.5, 'Stand_and_Chat', 'Idle_3', idle)) {
            if (k <= 0.001) pose(P, 'lightlamp', MALA_LAMPT(t)); else pose(P, 'Idle_3', idle, true, 'lightlamp', 1 - k, MALA_LAMPT(E.open)); }
          if (k > 0) P.group.rotation.y = lpA(faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z), MALA_TO_HER, k);
          lookNow(P, herFace(t, E.rise), 1, 0.9); });
        /* his sight held open through the cry and the light, as in every ending (R59, Chad, 18 Nov evening: "i think
           option D outcome cutscene turns off spirit vision prematurely?": it closed at 0.2 s, and the thing torn from her
           back and the light were never seen), and home to him before she stands (R55, R65: "when auntie is about to stand
           up from her wheelchair, the vision should be turned off for that special moment") */
        visionAt(t, -10, 0.1, E.sight, E.sightFor);
        /* (v35.0: her son says "Amma... you're standing" to her, and she stood with her back to him. She turns to him on his words, on the spot, as she does in ending A (R82: all of the turn but a neck's), half of the way back as her daughter speaks at her other side, and to her altar again while the picture is on his teacher) */
        if (t > E.Rv + 0.25 && t < E.ph + 2.2) whenReady(cast.amma, (P) => { const k = smo(c01((t - E.Rv - 0.25) / 1.4)) * (1 - 0.45 * smo(c01((t - E.ml + 0.1) / 1.6))) * (1 - smo(c01((t - E.ph - 0.8) / 1.2))); if (!(k > 0.001)) return; const tg = headOf(cast.ravi, [KR.x, 1.4, KR.z]); ammaTurnTo(P, tg, k); lookNow(P, tg, k, AMMA_NECK, 0.04); });
        track(t, [
          { t: 0, name: 'S', eye: DEC_EYE, at: DEC_AT, fp: PLAY_FOV, fd: PLAY_FOV },
          { t: 1.2, name: 'pho', eye: S_EYE, at: PHO_BOW, fp: 52, fd: 48 },
          { t: E.kneel + 0.6, name: 'pho', eye: S_EYE, at: PHO_BOW, fp: 52, fd: 48 },
          { t: E.kneel + 2.0, name: 'her', eye: S_EYE, at: [CHAIR.x + 0.09, 0.92, CHAIR.z + 0.08], fp: 60, fd: 52 },
          { t: E.rise, name: 'her', eye: S_EYE, at: [CHAIR.x + 0.09, 0.92, CHAIR.z + 0.08], fp: 60, fd: 52 },
          /* (19 Nov: her rise followed, RISE_HEAD: from his place the frame held her back as she leaned, her head at its edge) */
          { t: E.rise + 0.8, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.10]), fp: 70, fd: 58 },
          { t: E.rise + 3.4, name: 'rise', eye: S_EYE, at: () => riseAim(t - E.rise, isNarrow() ? RISE_OFF.D : [RISE_OFF.D[0], RISE_OFF.D[1], RISE_OFF.D[2] + 0.12]), fp: 70, fd: 57 },
          /* (v35.0: from S they stood one behind the other: his teacher's arm came out of her son's face, and on a phone both her children spoke to her unseen. He steps back from them as she stands, and has mother and son, the daughter beyond her and his teacher clear at the side; then, as her daughter speaks, round toward the altar until the
             two women's faces stand apart. On a phone: her face past her son's shoulder, then the two women) */
          { t: E.rise + 5.4, name: 'stand', eye: D_ALL[0], at: () => (isNarrow() ? [-0.09, 1.20, 4.02] : [-0.06, 1.31, 3.735]), fp: 44, fd: 50, steps: 2 },
          { t: E.ml - 0.6, name: 'stand', eye: [D_ALL[0][0] - 0.03, D_ALL[0][1], D_ALL[0][2] + 0.02], at: () => (isNarrow() ? [-0.10, 1.20, 4.03] : [-0.07, 1.31, 3.745]), fp: 44, fd: 49 },
          { t: E.ml + 1.3, name: 'stand', eye: D_ALL[1], at: () => (isNarrow() ? [-0.19, 1.27, 4.19] : [-0.146, 1.31, 3.96]), fp: 55, fd: 47 },
          { t: E.ph - 0.4, name: 'stand', eye: [D_ALL[1][0] - 0.04, D_ALL[1][1], D_ALL[1][2]], at: () => (isNarrow() ? [-0.19, 1.27, 4.20] : [-0.15, 1.31, 3.97]), fp: 54, fd: 46 },
          { t: E.ph + 0.5, name: 'pho', eye: D_PHO_EYE, at: [cast.phoB.home.x, 1.62, cast.phoB.home.z], fp: 46, fd: 42, cut: true },   // (R80)
          { t: E.close, name: 'pho', eye: D_PHO_EYE, at: [cast.phoB.home.x, 1.62, cast.phoB.home.z], fp: 46, fd: 42 }
        ]);
        phoTurn(t, E.ph, false, 'ph4D1');
        whenReady(cast.phoB, (P) => { P.group.position.z = P.home.z - (t < E.ph + 0.5 ? 0.04 * smo(c01((t - E.ph + 0.7) / 0.7)) : 0); });      // (v35.0: turned to where he stands now, his sleeve went into the wheelchair for a third of a second)
      }
    };
    /* Grandmaster Pho turns his face to him for his word (and talks: his own talking take, the line's length) */
    /* (a man who talks to him turns his BODY to him, the head doing only the last of the turn, a neck's easy 26 degrees:
       the rule of v14.5. 18 Nov, photographed: ending A's eye is at his left, 93 degrees round; the head alone at its
       reach, over a talking take that turns his shoulders 15 degrees the other way, left him in profile looking away) */
    const _ptv = new THREE.Vector3();
    function phoTurn(t, ph, low = false, line = null) {
      phoTalk(t, ph, line);
      whenReady(cast.phoB, (P) => { if (t < ph - 0.6) return;
        const k = smo(c01((t - ph + 0.6) / 0.8)), to = low ? [S_EYE[0] + 0.1, 0.5, S_EYE[2] + 0.2] : null;
        if (to) _ptv.set(to[0], to[1], to[2]); else camera.getWorldPosition(_ptv);
        const h = P.home, d0 = faceTo(h.x, h.z, _ptv.x, _ptv.z) - h.ry, d = Math.atan2(Math.sin(d0), Math.cos(d0));
        P.group.rotation.y = h.ry + Math.sign(d) * Math.max(0, Math.abs(d) - 0.45) * k;
        lookNow(P, to || 'lens', k, 0.8, low ? 0 : 0.03); });
    }
    /* his talking take on the line's own start, eased in and out of his stand, for the line's measured length (the v11.4
       law: he talks while he speaks, and goes back to rest after); its head held (PHO_STAND_HEAD) */
    function phoTalk(t, at, line) {
      const L = line && SECS[line]; if (!L || t < at - 0.25 || t > at + L + 0.7) return;
      whenReady(cast.phoB, (P) => { const k = smo(c01((t - at + 0.25) / 0.4)) * (1 - smo(c01((t - at - L - 0.1) / 0.6)));
        pose(P, 'Talk_with_Hands_Open', Math.max(0, t - at), true, 'Sit_to_Stand_Transition_M', 1 - k, pingOf(t, 5.85, 0.25, PHO_BREATH)); });
    }
    /* THE CLOSE (§4.5, every ending): from his place at her front left again */
    /* her hips' place when the rise leaves her standing at her chair (its held end), measured once on her own body; and her
       group moved so her hips stand where a moment of her walk says (a function of the film's clock: seek-safe) */
    const _phv = new THREE.Vector3();
    /* (R79) MALA'S HANDS IN THE CLOSE, on her words "Slowly, Amma. Slowly." (CL.slow, its own length): up before her, palms
       up; onto her mother's right arm as her mother reaches her altar (the steps end at CL.steps + STEPS_TK / 0.55); off
       before her mother's palms join (CL.palms). Her mother's arm is read from her own bones on the frame, after she is
       posed */
    const _msS = new THREE.Vector3(), _msE = new THREE.Vector3(), _msW = new THREE.Vector3();
    function malaSteady(P, c) {
      const k = smo(c01((c - CL.slow + 0.25) / 0.45)) * (1 - smo(c01((c - CL.palms + 0.9) / 0.6)));
      if (!(k > 0)) return;
      const ry = P.group.rotation.y, F = [Math.sin(ry), Math.cos(ry)], R = [-F[1], F[0]], M = P.group.position;
      const A = cast.amma && cast.amma.ready ? armsOf(cast.amma) : null, a = A && A.R;
      let on = smo(c01((c - (CL.steps + STEPS_TK / 0.55) + 0.35) / 0.7));
      if (!a) on = 0;
      for (const sd of ['L', 'R']) {
        const sg = sd === 'R' ? 1 : -1;
        /* before her: palms up and a little in, at her waist */
        let at = [M.x + F[0] * 0.30 + R[0] * 0.12 * sg, 1.02, M.z + F[1] * 0.30 + R[1] * 0.12 * sg],
            f = [F[0], -0.12, F[1]], n = [-R[0] * 0.3 * sg, 0.95, -R[1] * 0.3 * sg];
        if (on > 0) {
          a.up.getWorldPosition(_msS); a.fore.getWorldPosition(_msE); a.hand.getWorldPosition(_msW);
          const ar = cast.amma.group.rotation.y, AF = [Math.sin(ar), Math.cos(ar)];
          /* her left hand behind her mother's arm just above the elbow, its palm to the arm; her right on the front of her
             forearm below it: each hand's fingers along its reach, from her side */
          const p = sd === 'L' ? [lp(_msE.x, _msS.x, 0.25) - AF[0] * 0.04, lp(_msE.y, _msS.y, 0.25), lp(_msE.z, _msS.z, 0.25) - AF[1] * 0.04]
                               : [lp(_msE.x, _msW.x, 0.30) + AF[0] * 0.04, lp(_msE.y, _msW.y, 0.30), lp(_msE.z, _msW.z, 0.30) + AF[1] * 0.04];
          const sh = [M.x + R[0] * 0.17 * sg, M.z + R[1] * 0.17 * sg], rx = p[0] - sh[0], rz = p[2] - sh[1], rl = Math.hypot(rx, rz) || 1;
          const nn = sd === 'L' ? [AF[0], 0, AF[1]] : [-AF[0], 0, -AF[1]];
          at = lp3(at, p, on); f = lp3(f, [rx / rl, -0.1, rz / rl], on); n = lp3(n, nn, on);
        }
        handTo(P, sd, at, f, n, k, { out: 0.12, down: 0.40 });
      }
    }
    function standA(P) { if (!P._standA) { put(P, CHAIR.x, CHAIR.z, CHAIR.ry); pose(P, 'rise', 4.75); P.group.updateWorldMatrix(true, true); P.hips.getWorldPosition(_phv); P._standA = [_phv.x, _phv.z]; } return P._standA; }
    function pinHips(P, x, z) { if (!P.hips) return; P.group.updateWorldMatrix(true, true); P.hips.getWorldPosition(_phv); P.group.position.x += x - _phv.x; P.group.position.z += z - _phv.z; }
    function closeFrame(k, c, tAll) {
      void EN;
      /* she stands (in every ending she has risen by now) and walks to her altar; the ash; her palms together */
      whenReady(cast.amma, (P) => {
        /* (each take carries her body from its own first moment: the rise left her standing RISEN before the chair's
           middle, the steps take the rest of the way to the altar by its own travel, so her mark moves only between
           takes. 18 Nov: her mark slid to the altar under a walking take that also walked: she ended in its wall) */
        /* (R106: where she stands risen at her chair, measured once before her son's look needs it, so a seek straight into
           her steps finds it; her own pose for this frame is laid after it) */
        if (c >= CL.steps - 0.7) standA(P);
        const sk = Math.min(STEPS_TK, (c - CL.steps) * 0.55), stepEnd = CL.steps + STEPS_TK / 0.55;
        if (c < CL.steps) { put(P, CHAIR.x, CHAIR.z, CHAIR.ry); pose(P, 'rise', pingOf(c, 4.6, 0.3, 3.0)); }
        else {
          /* (her HIPS held where her own takes carry them: where the rise leaves them standing at her chair (measured once
             on the rise's held end, standA), then on by the steps' own travel, then still, the lamp's own small sway kept.
             18 Nov, measured from the close's photographs: her mark moved for the steps while the rise was still blended in
             carried her 0.31 m forward in half a second as she began to walk, out of the shot; and the lamp take's own
             offset carried her 0.48 m back toward her chair as her palms joined, out of the lamp's shot) */
          const A = standA(P); let hx = A[0], hz = A[1];
          put(P, CHAIR.x, CHAIR.z, CHAIR.ry);
          if (c < stepEnd) { const S = hipsTravel(P, 'steps', sk); hx += S[0]; hz += S[1];
            pose(P, 'steps', sk, false, 'rise', 1 - smo(c01((c - CL.steps) / 0.5)), 4.75); }
          else { const S = hipsTravel(P, 'steps', STEPS_TK); hx += S[0]; hz += S[1];
            if (c < CL.palms) pose(P, 'rise', pingOf(c - stepEnd, 4.6, 0.3, 3.0), false, 'steps', 1 - smo(c01((c - stepEnd) / 0.6)), STEPS_TK);
            /* (her palms joined at her chest and held there, upright: the take's last half-second is a deep bow, 0.31 m from
               hips to head, and held for ten seconds she stood folded over: 18 Nov, photographed) */
            else { const lt = runOf(c, CL.palms, CL.palms + 2.2, 3.4, 4.8), wl = smo(c01((c - CL.palms) / 0.5)), L = hipsTravel(P, 'lamp', lt), L0 = hipsTravel(P, 'lamp', 3.4);
              hx += (L[0] - L0[0]) * wl; hz += (L[1] - L0[1]) * wl;
              pose(P, 'lamp', lt, false, 'rise', 1 - wl, 4.75); } }
          pinHips(P, hx, hz); }
        /* (R86, measured on build 36 in the close (`neckA`): her look on her altar lifts her face 6.5 degrees over the level,
           a woman looking at her altar; but once her palms join the lamp's take lifts it 10 degrees by A's 52.0 and 19 by
           53.0, the chin raised that he called too bent, and no look held it. So her look stays on her altar through the
           lamp, its weight eased from 0.6 to 0.8 and its mark eased down to her own eyes' height as her palms join: her
           face level over her joined hands, a little lowered) */
        const jk = smo(c01((c - CL.palms + 0.5) / 1.0)), ay = 1.45 + (P.head.getWorldPosition(_atv).y + 0.06 - 1.45) * jk;
        lookNow(P, [ALTAR.x, ay, ALTAR.z], (c < CL.palms ? smo(c01((c - CL.steps) / 1.5)) : 1) * (0.6 + 0.2 * jk), 0.6); });
      phoBless(tAll, 0);
      phoTalk(c, CL.z1, 'ph4z1');
      /* (his dedication said with his eyes on her and a little lowered; his word to the family to her son. 18 Nov: every
         look in the close went to AMMA_FACE, her face SEATED, a chest's height once she stands) */
      whenReady(cast.phoB, (P) => { const h = HER_HEAD(), k = smo(c01((c - CL.z1 + 1.4) / 1.2)); lookNow(P, lp3([h[0], h[1] - 0.25, h[2]], headOf(cast.ravi, [RAVI_C.x, 1.6, RAVI_C.z]), k), 0.8, 0.8); });
      /* the family about her: Mala at her right hand (the ash), Ravi at her left */
      whenReady(cast.mala, (P) => { put(P, MALA_C.x, MALA_C.z, faceTo(MALA_C.x, MALA_C.z, STAND.x, STAND.z));
        pose(P, 'Idle_3', 3 + c * 0.3, true); lookNow(P, HER_HEAD(), 1, 0.9);
        /* (the ash on her FOREHEAD, her daughter's fingers drawn across her brow from her right side: 18 Nov, photographed
           at her chin and then at her nose, the point guessed from the head bone; now her brow as her skin has it,
           HER_BROW (c_scast.js), and from the side the wrist is 0.11 m nearer her daughter) */
        /* (R79, Chad, 18 Nov: "the yellow woman model, when she tells the auntie slowly and her hands come up to stop the
           auntie, it clips into the altar, and also she should do that earlier so it syncs with her voiceline timing". Her
           right hand went up to her mother's brow three seconds after her words, its elbow out under her mother's altar.
           Now both hands come up WITH "Slowly", before her at her waist, palms up, ready for her; as her mother reaches her
           altar they go to her right arm, behind her elbow and on her forearm, and hold her until her palms join; every
           point below the altar's base, 1.15 m, and before its front) */
        malaSteady(P, c); });
      /* (Ravi's eyes stay on his mother to the end, his head never turned to his teacher. R78, Chad, 18 Nov: "In all the
         ending cutscenes, ravi's head spins in an unnatural way just before the camera pans back to grandmaster pho"; its
         fix turned his look's direction from her to his teacher over 1.2 s, and his teacher stands behind his right
         shoulder, 99 degrees off the way he kneels, so his head still went round 84 degrees in the family's shot. R106,
         Chad, 19 Nov: "ravi still does a weird head spin at the end before pho says 'see a doctor', just dont make ravi
         turn his head") */
      /* (R106, measured on build 46 by tools/probes/e4c4ravi.mjs: with his look on her live head, as she began her steps
         from her chair, the rise's last pose blending into the walk carried her head past him 0.6 m away and his face
         turned 45 degrees in half a second, the close's one quick turn. His look follows her steps now along an eased
         path from where she stands at her chair to her altar (2.4 s, her own height read live), so his head goes round
         at a neck's pace while she walks; before and after, his eyes are on her as they were) */
      whenReady(cast.ravi, (P) => { put(P, RAVI_C.x, RAVI_C.z, faceTo(RAVI_C.x, RAVI_C.z, STAND.x, STAND.z)); pose(P, 'kneelhold', pingOf(c, 2.6, 0.8, 6.0));
        const h = HER_HEAD(), A = cast.amma._standA, w = A ? smo(c01((c - CL.steps + 0.6) / 0.5)) : 0;
        if (w <= 0) lookNow(P, h, 1, 0.85);
        else { const k = smo(c01((c - CL.steps + 0.1) / 2.4)), sx = lp(A[0], STAND.x, k), sz = lp(A[1], STAND.z, k);
          lookNow(P, [lp(h[0], sx, w), h[1], lp(h[2], sz, w)], 1, 0.85); } });
      whenReady(spirits.oppress, (P) => { P.group.visible = false; });
      whenReady(spirits.appa, (P) => { if (P.gone) return; put(P, APPA_C.x, APPA_C.z, faceTo(APPA_C.x, APPA_C.z, CHAIR.x, CHAIR.z + 0.3)); pose(P, 'Idle_3', 2 + c * 0.3, true); });
      spirits.wander.forEach((P, i) => whenReady(P, (Q) => { const W = CLOSE_WANDER[i]; if (!W) return;
        put(Q, W.x, W.z, W.ry); Q.group.visible = true; pose(Q, 'crawl', Math.max(0, c - CL.go + 1.0) * 0.6); }));
      wanderersAt(c, CL.go);
      /* his sight (R65, Chad, 18 Nov evening: "when grandmaster pho chants for the lingering spirits for them to get
         merits, the spirit vision needs to be turned on again to show them leaving the scene. Then turned off again once
         that is done"): shut since before her rise; opened again as his teacher begins the dedication, so the last green
         shapes are seen going out by the open door and her husband seen standing where he stood; home to him once they are
         gone, before the lens turns to her */
      visionAt(c, CL.see, CL.seeFor, CL.unsee, CL.unseeFor);
      /* THE LENS (18 Nov, re-staged): his teacher whole as he dedicates the merit, the last green shapes going out low
         past him; to her, risen at her chair; her steps to her altar; in on the ash between her and her daughter; her
         palms and her lamp; out to her family about her in the room's own colours; and over her
         son's shoulder to his teacher for his word. Every aim is where its subject stands (a phone's frame is 35 degrees:
         his teacher and the shapes share it, her family shares it, but not both) */
      /* (THE FAMILY, 18 Nov, re-staged: from the merit's eye they stood in one line from the lens, her son's head under her
         and her daughter behind the altar's post, and the shot's two keys ran backwards in time, so it never held. Now from
         behind and to their left, by his teacher's stool: the three before her altar, her lamp lit between them, her
         chair empty in the corner of the frame. Cut to and cut away: its own eye) */
      const ph = cast.phoB.home, FAM_EYE = [0.80, 1.55, 3.40], FAM = [-0.12, 1.12, 4.75];
      track(c, [
        { t: 0, name: 'merit', eye: CLOSE_EYE, at: [0.05, 1.09, 2.39], fp: 58, fd: 52, cut: true },
        { t: 6.6, name: 'merit', eye: CLOSE_EYE, at: [0.02, 1.13, 2.47], fp: 58, fd: 52 },
        { t: 9.8, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x + 0.05, 1.30, CHAIR.z + 0.30], fp: 56, fd: 50 },
        { t: CL.steps + 0.2, name: 'her', eye: CLOSE_EYE, at: [CHAIR.x + 0.05, 1.30, CHAIR.z + 0.30], fp: 56, fd: 50 },
        { t: CL.steps + 1.6, name: 'her', eye: CLOSE_EYE, at: [STAND.x + 0.02, 1.34, STAND.z], fp: 54, fd: 50 },
        { t: CL.ash - 0.5, name: 'ash', eye: CLOSE_EYE, at: [lp(STAND.x, MALA_C.x, 0.4), 1.45, lp(STAND.z, MALA_C.z, 0.4)], fp: 48, fd: 44 },
        { t: CL.ash + 1.5, name: 'ash', eye: CLOSE_EYE, at: [lp(STAND.x, MALA_C.x, 0.4), 1.45, lp(STAND.z, MALA_C.z, 0.4)], fp: 48, fd: 44 },
        { t: CL.palms + 0.4, name: 'lamp', eye: CLOSE_EYE, at: [STAND.x + 0.02, 1.22, STAND.z + 0.16], fp: 54, fd: 50 },
        { t: CL.shut + 0.2, name: 'lamp', eye: CLOSE_EYE, at: [STAND.x + 0.02, 1.22, STAND.z + 0.16], fp: 54, fd: 50 },
        { t: CL.fam, name: 'family', eye: FAM_EYE, at: FAM, fp: 62, fd: 54, cut: true },
        { t: CL.z1 - 0.35, name: 'family', eye: FAM_EYE, at: [FAM[0] + 0.03, FAM[1] + 0.02, FAM[2]], fp: 60, fd: 52 },
        { t: CL.z1 - 0.3, name: 'pho', eye: CLOSE_EYE, at: [ph.x + 0.05, 1.5, ph.z + 0.05], fp: 50, fd: 46, cut: true },
        { t: CL.end, name: 'pho', eye: CLOSE_EYE, at: [ph.x + 0.05, 1.5, ph.z + 0.05], fp: 50, fd: 46 }
      ]);
    }
    /* what a scene reaches of the films (stage.films): the clocks, and each film's three hands */
    const filmsApi = {
      trance: FILMS.trance,
      lost: FILMS.lost,
      begin: (k, c, api) => FILMS.ending.begin(k, api),
      frame: (k, t, api) => FILMS.ending.frame(k, t, api),
      end: () => FILMS.ending.end()
    };

    /* ---------------------------------------------------------------- THE OPENING FILM (§4.0; its clock: OP, z_tail.js)
       Black, and his voice; the estate from her corridor at night; a lift's chime far off and the walk along the corridor
       to her gate, his teacher in white waiting at it, the kolam on the floor, the mango leaves over the door; Ravi at the
       grille, the latch; in the black the gate swung back; Ravi in her doorway, his welcome; in the black his teacher
       goes in before him; the room as he crosses it to her left side: the tube, the fan, her goddess on the wall, Amma in
       her wheelchair facing it, Mala beside her; the room's sound drops, his heart twice, and her head turns, slowly,
       not to his teacher, to HIM; and for a held breath his sight opens by itself (no training yet holds it shut): the
       crimson shape on her back, its face turned to him too. Black: the title.
       (The plan's §4.0 has the shape seen in a dark window's reflection; a reflection of the vision's own layer would need
       a mirror pass the engine does not have, so the same beat is his sight flickering open on its own: the tracker, D-list) */
    const KOLAM = (() => {
      const [c, x] = cnv(512); x.clearRect(0, 0, 512, 512);
      x.strokeStyle = '#ffffff'; x.fillStyle = '#ffffff'; x.lineCap = 'round'; x.lineJoin = 'round';
      const C = 256, n = 8;
      /* a lotus of eight petals round a ring of dots, and a square of loops round it: rice flour, drawn by a hand */
      x.lineWidth = 7;
      for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n;
        x.save(); x.translate(C, C); x.rotate(a); x.beginPath(); x.moveTo(0, -40); x.quadraticCurveTo(52, -112, 0, -178); x.quadraticCurveTo(-52, -112, 0, -40); x.stroke(); x.restore(); }
      x.lineWidth = 6; x.beginPath(); x.arc(C, C, 34, 0, Math.PI * 2); x.stroke();
      for (let i = 0; i < n; i++) { const a = (i + 0.5) * Math.PI * 2 / n; x.beginPath(); x.arc(C + Math.sin(a) * 120, C - Math.cos(a) * 120, 9, 0, Math.PI * 2); x.fill(); }
      x.lineWidth = 5;
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4;
        x.save(); x.translate(C, C); x.rotate(a); x.beginPath(); x.moveTo(-150, -150); x.quadraticCurveTo(0, -250, 150, -150); x.stroke();
        x.beginPath(); x.arc(0, -214, 16, 0, Math.PI * 2); x.stroke(); x.restore(); }
      x.lineWidth = 4; x.strokeRect(40, 40, 432, 432);
      for (let i = 0; i < 9; i++) for (const [px, py] of [[40 + i * 54, 20], [40 + i * 54, 492], [20, 40 + i * 54], [492, 40 + i * 54]]) { x.beginPath(); x.arc(px, py, 5, 0, Math.PI * 2); x.fill(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: 0xd8d4c8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      const g = new THREE.PlaneGeometry(0.86, 0.86), me = new THREE.Mesh(g, m);
      me.rotation.x = -Math.PI / 2; me.position.set(0, FL.corr + 0.003, -0.78); me.renderOrder = 1;
      world.add(me); owned.push(g, t); mats.push(m);
      return me;
    })();
    void KOLAM;
    const PHO_GATE = { x: -0.42, z: -0.74 }, RAVI_DOOR = { x: 0.06, z: 0.26 }, PHO_IN = { x: 0.3, z: 4.18 }, RAVI_IN = { x: AT.ravi.x, z: AT.ravi.z };      // (v35.0: by the fan, where play has him; it was between the sofa and the low table, with no room there for a man's legs)
    const O_EYE = [0.98, 1.62, 3.32];                                         // where he stops, at her left side
    FILMS.open = {
      begin(api) {
        FM.whole = false;
        if (api && api.handsRoot) api.handsRoot.visible = false;
        FM.once = new Set(); FM.visHeld = false; castHome(); spiritsHome(); whenReady(cast.phoB, (P) => bowSet(P, 0));
        whenReady(cast.pho, (P) => { P.group.visible = false; });
        filmBed.on = true; for (const k in filmBed) if (k !== 'on') filmBed[k] = 0;
      },
      frame(t) {
        const T = OP, inside = t >= T.cut2;
        fLook('FLAT');
        /* the beds by place: the estate and the corridor outside, the room inside, and the room's sound dropping as she
           turns to him */
        filmBed.estate = t < T.cut1 ? BED.estate * (t < T.turn ? 1.2 : 0.8) : (inside ? BED.estate * 0.6 : BED.estate * 0.8);
        filmBed.corr = t < T.cut2 ? BED.corr : 0;
        filmBed.flat = inside ? BED.flat * (1 - 0.75 * smo(c01((t - T.drop) / 0.8))) : 0;
        /* her gate: shut until the first black, swung back (out of sight) after it */
        for (const g of (things.w4gate || []).slice(0, 1)) g.visible = t < T.blk1;
        /* his teacher: at her gate, then (in the second black) in the room before her, at her left */
        whenReady(cast.phoB, (P) => { P.group.visible = true;
          if (!inside) put(P, PHO_GATE.x, PHO_GATE.z, 0); else put(P, PHO_IN.x, PHO_IN.z, faceTo(PHO_IN.x, PHO_IN.z, CHAIR.x, CHAIR.z));
          pose(P, 'Sit_to_Stand_Transition_M', pingOf(t, 5.85, 0.25, PHO_BREATH));
          if (inside) lookNow(P, AMMA_FACE, 1, 0.8); });
        /* Ravi: behind the grille, then in her doorway, his welcome; then aside, in the room */
        whenReady(cast.ravi, (P) => {
          if (!inside) { put(P, RAVI_DOOR.x, t < T.blk1 ? RAVI_DOOR.z + 0.25 : RAVI_DOOR.z, Math.PI);
            { const it = (2 + t * 0.35) % 9.97; if (!malaCall(P, t, T.rv, 2.7, 'Talk_with_Hands_Open', 'Idle_3', it)) pose(P, 'Idle_3', it, true); }      // (v35.0: gone into and out of; it was there, and gone, in one picture)
            lookNow(P, t < T.blk1 ? [PHO_GATE.x, 1.7, PHO_GATE.z] : 'lens', 1, 0.8); }
          else { put(P, RAVI_IN.x, RAVI_IN.z, faceTo(RAVI_IN.x, RAVI_IN.z, CHAIR.x, CHAIR.z)); pose(P, 'Idle_3', 4 + t * 0.35, true); lookNow(P, AMMA_FACE, 1, 0.8); } });
        whenReady(cast.mala, (P) => { put(P, MALA_T.x, MALA_T.z, faceTo(MALA_T.x, MALA_T.z, CHAIR.x, CHAIR.z)); pose(P, 'Idle_3', 1 + t * 0.35, true); const k = inside ? smo(c01((t - T.inside) / 1.2)) : 0; lookNow(P, k > 0 ? lp3(AMMA_FACE, [yaw.position.x, yaw.position.y, yaw.position.z], k) : AMMA_FACE, 1 - 0.4 * k, 0.8); });      // (v35.0: from her mother to him, gone over: her look had fallen away and come up again from nothing)
        /* her: in her chair before her goddess; her head turning to him (past his teacher) as the room's sound drops */
        whenReady(cast.amma, (P) => { pose(P, 'wsit', pingOf(t, 2.0, 3.6, 12)); if (t > T.look) lookNow(P, 'lens', smo(c01((t - T.look) / 2.0)), 0.85, 0.05); });   // (R82: a neck's reach)
        /* the one on her back, seen only in the flicker; its face turned to him with hers */
        whenReady(spirits.oppress, (P) => { oppRide(P); pose(P, 'cling', 2 + t * 0.3); if (t > T.look) lookNow(P, 'lens', smo(c01((t - T.look - 0.4) / 1.6)), 1.3); });
        /* his sight, open for a held breath by itself. (R51: held ONLY round the flick. Held from the film's first frame at a
           radius of 0, it sent every frame of the film through the vision's own pass, the world drawn into its targets for
           nothing the picture showed: the heavier way to draw, and the way the curtain had not warmed) */
        if (kit && kit.vision) {
          const u = c01((t - T.flick) / (T.flickEnd - T.flick)), r = t < T.flick || t > T.flickEnd ? 0 : 7 * Math.sin(Math.PI * u);
          if (t >= T.flick - 0.3 && t <= T.flickEnd + 0.3) { kit.vision({ r, moving: r > 0.01 }); FM.visHeld = true; }
          else if (FM.visHeld) { kit.vision(null); FM.visHeld = false; }
        }
        /* THE LENS */
        track(t, [
          /* (R36, 18 Nov: the picture comes up after 2.6 s of black, not 7.6 (v7.7: no long black), on the sky over the
             estate, the block across's roof and the newer towers beyond; and comes down across the block's lit storeys
             while he speaks, to its middle, before he turns to the corridor) */
          { t: 0, name: 'sky', eye: [-6.0, 1.52, -1.35], at: [-20, 26, -60], fp: 54, fd: 48 },
          { t: T.est + 0.4, name: 'sky', eye: [-6.0, 1.52, -1.35], at: [-20, 26, -60], fp: 54, fd: 48 },
          { t: T.turn, name: 'estate', eye: [-6.0, 1.5, -1.3], at: [-2, 3.5, -42], fp: 52, fd: 46 },
          { t: T.walk, name: 'corridor', eye: [-6.0, 1.5, -1.05], at: [2, 1.35, -0.85], fp: 60, fd: 54 },
          /* (18 Nov, photographed on build 19: from behind his teacher's shoulder the gate and Ravi behind it were his
             back; from here, nearer the parapet and further back, his teacher stands at the right in profile and Ravi's
             face is behind the grille in the middle) */
          { t: T.at, name: 'gate', eye: [-2.0, 1.55, -1.6], at: [-0.15, 1.55, 0.0], fp: 58, fd: 52 },
          { t: T.blk1, name: 'door', eye: [0.48, 1.5, -1.05], at: [RAVI_DOOR.x, 1.6, RAVI_DOOR.z], fp: 50, fd: 46, cut: true },
          { t: T.cut2, name: 'door', eye: [0.48, 1.5, -1.05], at: [RAVI_DOOR.x, 1.6, RAVI_DOOR.z], fp: 50, fd: 46 },
          { t: T.blk2, name: 'in', eye: [0.1, 1.6, 0.45], at: [CHAIR.x, 1.1, CHAIR.z], fp: 62, fd: 56, cut: true },
          { t: T.inside, name: 'in', eye: [0.45, 1.62, 1.7], at: [CHAIR.x + 0.1, 1.05, CHAIR.z], fp: 62, fd: 56 },
          /* (18 Nov, photographed on build 19: aimed at 1.0 m over a point 10 cm before the chair's middle, a phone had her
             face at its right edge and Mala's head cut away above; her head as it sits in her chair is 5 cm behind the
             chair's middle: the loss's measure) */
          { t: T.look, name: 'her', eye: O_EYE, at: [CHAIR.x - 0.01, 0.99, CHAIR.z - 0.05], fp: 52, fd: 46 },
          { t: T.end, name: 'her', eye: O_EYE, at: [CHAIR.x - 0.01, 0.99, CHAIR.z - 0.05], fp: 47, fd: 43 }
        ]);
      },
      /* play begins in the history (historyBegin stages everyone again): her gate shut behind them, the beds play's */
      end() { fLens(PLAY_FOV); filmBed.on = false; for (const g of (things.w4gate || []).slice(0, 1)) g.visible = true; if (kit && kit.vision) kit.vision(null); FM.visHeld = false; }
    };
    filmsApi.open = FILMS.open;
    /* ================================================================ THE FACES OF THIS CHAPTER (masters/v27.0/parts/c_zface.js; v35.0, 29 Dec 2026, Chad's R307: "facial animations", inside his own shots). Grandmaster Pho on his stool and standing: one moving face laid on either body of his, unlit as he is; Ravi and Mala, their
       full bodies with faces that move, at rest the same to the point (Ravi's lips do not: his moustache hides their line from the tools; he looks, blinks and feels). Whose face moves at a moment, whom the eyes go to, the lips on every sound, the blinks: the engine's (src/faces/folk.mjs). What each feels on a line: masters/v34.0/faces/notes/e4c4.txt. Where a file is not in the build that person is drawn as before */
    const FACED44 = [...(have('phohf') ? ['pho', 'phoB'] : []), ...(have('p44ravihf') ? ['ravi'] : []), ...(have('p44malahf') ? ['mala'] : [])];
    /* (its clocks name a line by its place; the faces ask for it by its own name: the very moments z_tail.js says them at) */
    const T44 = {}, named44 = (k, A, L) => T44[k] || (T44[k] = Object.assign({}, A, L)), TIMES44 = { open: () => { const T = OP; return named44('open', T, { rv4o1: T.rv }); }, trance: () => { const T = TR; return named44('trance', T, { ml4t1: T.ml1, ml4t2: T.ml2, rv4t1: T.rv }); }, lost: () => { const T = LO; return named44('lost', T, { rv4A2: T.rv }); } },
      ends44 = (k) => { const E = EN[k], C = CL; if (!E) return {}; const t0 = E.close, L = k === 'A' ? { rv4A1: E.rv, ml4A1: E.scream, ml4R1: E.Rm, am4A1: E.call, rv4R1: E.rv2, ph4A1: E.ph } : k === 'B' ? { ml4B1: E.ml1, ph4B0: E.go, ml4B2: E.ml2, ml4R1: E.Rm, rv4R1: E.Rv, ml4B3: E.ok, ph4B1: E.ph } : k === 'C' ? { rv4C1: E.rv, am4C1: E.my, rv4R1: E.Rv, ml4R1: E.Rm, ph4C1: E.ph } : { ph4D0: E.ph0, rv4D1: E.rv, rv4R1: E.Rv, ml4R1: E.ml, ph4D1: E.ph }; return named44('end' + k, E, Object.assign(L, { ph4z0: t0 + C.z0, ml4z1: t0 + C.slow, am4z1: t0 + C.thank, ph4z1: t0 + C.z1 })); };
    const LINES44 = Object.fromEntries(Object.keys(SECS).map((k) => [k, [k.slice(0, 2)]]));      // (of a line, whose it is: its first two letters)
    const NONE44 = ['cheekPuff', 'jawLeft', 'jawRight', 'mouthLeft', 'mouthRight', 'foldNaso', 'foldCrow', 'foldNose', 'foldUnder', 'foldChin'];
    const MUTE44 = [...NONE44, 'cheekSquint', 'jawOpen', 'jawForward', 'mouthClose', 'mouthFunnel', 'mouthPucker', 'mouthShrugLower', 'mouthShrugUpper', 'mouthUpperUp', 'mouthDimple', 'mouthSmile'];      // (what Ravi's file, made for one who only listens, carries nothing of)
    const PHO44 = { lead: 'left', shows: 0.6, hold: 0.5, smile: 0.35, frown: 0.25, knit: 0.2, lift: 0.4, blink: 5.6, apart: 2.3, bed: 0.15, low: 0.28, side: 0.7, head: 0.4 };
    /* WHO IS NOT NEAR ENOUGH FOR A FACE STANDS IN THE BODY THIS CHAPTER ALWAYS CHOSE (camAt, c_ufilm.js, by this frame's lens): in an ending, entered from play, the full one to its last picture (FM.whole); where Spirit Vision's wave has reached a body the lighter one, a near face too; else by the distance */
    function levels44() { const v = kit && kit.vision ? kit.vision() : null, r = v ? v.r : 0, keep = []; camera.getWorldPosition(_ffv);
      for (const P of [cast.amma, cast.mala, cast.ravi]) if (P) { keep.push([P, P.force]); if (FM.whole) P.force = P.lv[0] ? 0 : 1; else if (r > 0.01 && r > Math.hypot(P.group.position.x - _ffv.x, P.group.position.z - _ffv.z) - 0.35) P.force = 1; else if (!P.faceNear) P.force = null; }
      peopleLevels(); for (const [P, f] of keep) if (!P.faceNear) P.force = f; }
    const SEG44 = ['open', 'trance', 'lost'];      // (this chapter's films by their names, the endings beside them by their letters)
    const FACES44 = ctx.faces && ctx.faces.folk && FACED44.length ? ctx.faces.folk(THREE, {
      names: FACED44, person: (n) => cast[n], code: { pho: 'ph', mala: 'ml' }, num: '4', load: have('p44faces') ? 'p44faces' : null, lines: LINES44, secs: SECS, who: { pho: { re: /^ph4/ }, phoB: { re: /^ph4/ } }, same: { phoB: ['pho', [...SEG44, 'A', 'B', 'C', 'D']] },
      beside: { pho: /\(face and hands\)$/, phoB: /\(face and hands\)$/ }, unlit: { pho: phoLook, phoB: phoLook },
      films: [FILMS, SEG44, null, [[FILMS.ending, (a) => a[0], (a) => ends44(a[0]), (a) => a[1]]]], times: TIMES44, on: () => getState() === 'cine', track: () => [FM.seg, FM.segT],
      camera, lookSave: (P) => lookSave(P), levels: () => levels44(), wait: (d) => { parsePend += d; }, made: (t) => madeTex.push(t), held: (g) => owned.push(g), nod: 0, gaze: (who) => (/^pho/.test(who) ? 0 : 0.6), glint: () => 0.35, glintWide: true,
      self: { pho: { seed: 3, ...PHO44 }, phoB: { seed: 3, ...PHO44 }, ravi: { without: MUTE44, seed: 61, lead: 'right', shows: 0.7, frown: 0.4, blink: 4.6, apart: 1.9, low: 0.3 }, mala: { seed: 62, lead: 'left', shows: 0.75, frown: 0.35, blink: 4.2, apart: 1.8, low: 0.3 } },
      moods: (() => { const calm = [['calm', 0.3]], him = { pho: calm, phoB: calm }, end = { ...him, ravi: [['frightened', 0.5], ['close', 0, 'relieved', 0.5]], mala: [['frightened', 0.55], ['close', 0, 'relieved', 0.6]] }; return { open: { ...him, ravi: [['tired', 0.5]], mala: [['tired', 0.5]] }, trance: { ...him, ravi: [['frightened', 0.45]], mala: [['frightened', 0.5]] }, lost: { ...him, ravi: [['frightened', 0.55]], mala: [['frightened', 0.55]] }, A: end, B: end, C: end, D: end,
        play: (n) => (/^pho/.test(n) ? ['calm', 0.3] : ['concerned', 0.45]) }; })()
    }) : null;
    /* (by this name the standing motion check reads every face of a chapter, tools/filmcheck/page.js `facesAt`) */
    const faceOf = FACES44 ? (P) => FACES44.of(P) : () => null;
    /* ================================================================ PLAY (M6: the phases of the plan's §4.1 to §4.3)
       FIRST LIGHT (M5): the flat stands, walked, and nothing in it plays yet. The phase string is the save's receipt
       (v7.3); every later phase will be applied from it here. */
    let phase = null, booted = false;
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;
    /* THE CHAPTER'S CLOCK (chapter 3's dayClock): it runs in play only, on wall time, so a panel stands it still while a
       voice plays on; the line queue and every timer of the play run on it (chapter 3's, copied) */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0 };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, a line whose bytes
       have not landed is held a moment (v8.0) and then spoken silently, so a beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 1.6 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(gap) { lineQ.push({ gap }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    /* a line said by someone: he talks from its own start and rests after it (v11.4) */
    function line(name, who, onStart) { queueLine(name, () => { if (who) talk(who, SECS[name] || 2.5); if (onStart) onStart(); }); }
    /* a sound of the place, if its file is in the build (M7 makes them; until one lands its cue is simply silent) */
    function fx(name, vol = 1, pan = 0) { if (worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, pan); }
    /* the things he can press (c_story.js: the five sources, her, his teacher, the three presences, the water) */
    const hotspots = STORY_SPOTS;

    /* the decision's anchor (the engine's pile): her chair. The decision is opened by the trance's film at the turning
       point (M7), never by walking up to her; until then the pile is never live */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(CHAIR.x, 0, CHAIR.z);
    const pile = new THREE.Group(); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'kept';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.0, PILE_POS.z).project(camera); }
    function pileInView() { if (!pileLive()) return false; const n = pileScreen(); return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1; }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() { if (!pileLive()) return false; startDecision(); return true; }

    /* THE FRAME: the people's clocks, their levels from the lens, the two-level things' levels */
    function updateNotes(dt, t) {
      const st = getState();
      const now = wallNow(), raw = lastWall0 ? Math.max(0, now - lastWall0) : 0, wdt = Math.min(0.25, raw); lastWall0 = now;
      wallClock.t += wdt;
      if (FACES44) FACES44.before(); peopleTick(wdt, st !== 'cine');                // (their faces: c_zface.js)
      if (st !== 'cine') { crownTick(wdt); oppRidePlay(); if (FACES44) FACES44.near(); peopleLevels(); if (FACES44) FACES44.mid(); lodTick(); }
      if (FACES44) FACES44.play(wdt, st);
      decideLook(now, st);
      /* the room's own motion runs under a film too (the fan, the lamp's flames, the photograph's glass) */
      fanTick(wdt); lampTick(wdt, wallClock.t); fogTick(wdt);
      mixBeds(wdt, st);
      const liveSt = st === 'play';
      if (!liveSt) { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      /* a voice plays on under a panel while the chapter's clock stands still: its booking comes forward by the time the
         panel was up, as far as the voice's own end (e3c3's v21.21 law) */
      if (pausedAt) { const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; } }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue();
      storyTick(wdt, wallClock.t); ambTick();
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    function snap() { return { phase, story: storySnap() }; }
    function restore() {}
    function reset() { phase = null; booted = false; dropTodo(); speakReset(); lineQ.length = 0; heard.clear(); dayClock.t = 0; lastWall = 0; pausedAt = 0; storyReset(); }

    /* what he cannot walk through: every solid of the shell and the furniture, a column from the floor (v5.03) */
    function blockers() {
      const out = [];
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      /* (v35.0, 25 Dec 2026, H-OWED: HE WAS SHUT IN AS PLAY BEGINS. Between Mala, who stands by the sofa's end, and the brass bowl on the floor the walls left two and a half centimetres: he had 2.3 square metres to walk in, and the photograph, Appa's place and the folder were on the other 23; of a hundred
         who made for the folder seventy were there in half a minute, the middle one after 24 seconds of pressing on. The bowl is knee low: it stops him at its own edge now, not fourteen centimetres before it: 25.3 square metres, 90 of a hundred, 13 seconds: tools/exam/slits.js) */
      for (const s of solids) { solid(s, s === bigBowlSolid ? 0 : 0.14); if (s === bigBowlSolid) { bigBowlBox = out[out.length - 1]; bigBowlBox0 = bigBowlBox.clone(); } }
      for (const k in castBlock) out.push(castBlock[k]);            // (moved in place by castSolid: never replaced)
      /* (and three cracks between things that all but touch, half a centimetre to five and a half, each into a place with no other way out: her wheelchair and the wall at its left; her wheelchair and Grandmaster Pho's stool; two chairs at the dining table) */
      for (const [x0, x1, z0, z1] of [[-0.70, -0.60, 3.21, 4.45], [0.30, 0.33, 3.21, 3.95], [3.75, 3.765, 6.57, 6.72]]) out.push(new THREE.Box3(new THREE.Vector3(x0, 0, z0), new THREE.Vector3(x1, 1.4, z1)));
      return out;
    }

    function dispose() {
      alive = false;
      const geos = new Set(), ms = new Set(), skels = new Set();
      world.traverse(o => {
        if (o.isSkinnedMesh && o.skeleton) skels.add(o.skeleton);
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
      for (const k of skels) k.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    onePassCheck();
    /* the ground he is kept on (stage.keepIn): the living room and the nook, her room, the passage, the dining room and
       the kitchen. The bedrooms and the baths are behind shut doors; the corridor is the opening film's */
    const KEEP_BOXES = [
      { minX: ROOMS.living.x0, maxX: ROOMS.living.x1, minZ: FL.face, maxZ: ROOMS.living.z1 },
      { minX: ROOMS.nook.x0, maxX: ROOMS.nook.x1, minZ: ROOMS.nook.z0, maxZ: ROOMS.nook.z1 },
      { minX: ROOMS.hers.x0, maxX: ROOMS.hers.x1, minZ: FL.face, maxZ: ROOMS.passage.z1 },
      { minX: ROOMS.dining.x0, maxX: ROOMS.dining.x1, minZ: ROOMS.dining.z0, maxZ: ROOMS.dining.z1 },
      /* (18 Nov, walktest on the live build: he stood 4 cm into the main door's opening, 0.0 m2 "outside" a flat drawn to
         the wall's inner face. The opening is hers up to her shut grille gate, whose column (c_props.js) stands across
         its outer face from z -0.10 to -0.02: the doorway is in, the corridor is still out) */
      { minX: DOOR_MAIN.x0, maxX: DOOR_MAIN.x1, minZ: -0.02, maxZ: FL.face }];
    const KEEP = { what: 'her flat', boxes: KEEP_BOXES,
      minX: Math.min(...KEEP_BOXES.map(q => q.minX)), maxX: Math.max(...KEEP_BOXES.map(q => q.maxX)),
      minZ: Math.min(...KEEP_BOXES.map(q => q.minZ)), maxZ: Math.max(...KEEP_BOXES.map(q => q.maxZ)) };
    return (S = {
      world, noteTex, blockers: blockers(),
      /* (R51, Chad, 18 Nov 2026: "in the intro cutscene, when the camera pans across the hdb towards the corridor and
         door of the flat, there is a huge long stutter that happens. How to fix that issue or improve it?". The curtain
         was told the world was ready at once, so every body and every thing of the flat and the estate was unpacked
         (parsed, cloned, its takes grounded) and its programs compiled while the opening film played, under its pan
         across the estate. The world is ready now only when every body is and no model is still being unpacked, so all
         of it is done under the curtain and warmed with the rest before the black lifts (v14.15: nothing heavy while the
         world is on screen). A model that never lands holds it six quiet seconds at most (the engine's own rule)) */
      ready: () => parsePend === 0 && people.every(P => P.ready) && (!FACES44 || FACES44.stand()),
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => null,
      arrivals: [],
      keepIn: KEEP,
      groundAt: flatGround,
      get phase() { return phase; },
      setPhase, applyPhase,
      presets: PRESETS,
      plan: { FL, ROOMS, CORR, ALTAR, CHAIR, STOOL, BOWL },
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, waiting: [...waiting].sort(), mends: twinMends }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      who: () => people.filter(P => !P.driver).map(P => ({ key: P.key, ready: P.ready, take: P.cur })),
      /* (a probe's handle on one person: tools/probes/bonesat.mjs reads its bones where the world draws them) */
      person: (key, i) => people.filter(P => P.key === key)[i || 0] || null,
      /* (tools/probes/headturn.mjs reads a talking head through these) */
      /* (tools/probes/e4c4drive.mjs reads the play's own state and the spirits through these: the fight's shapes, what is
         learned and looked at) */
      dbg: { cast, headDampLay, play, spirits, pose },
      census: () => {
        let meshes = 0, tris = 0; const texs = new Set();
        world.traverse(o => { if (!o.isMesh && !o.isLine && !o.isLineSegments) return; let v = true; for (let q = o; q; q = q.parent) if (!q.visible) { v = false; break; }
          if (!v) return; meshes++;
          const g = o.geometry, n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
          tris += n * (o.isInstancedMesh ? o.count : 1);
          for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) if (m && m[k] && m[k].image) texs.add(m[k].source || m[k]); });
        let mb = 0; for (const s of texs) { const im = s.data || s.image; if (im && im.width) mb += im.width * im.height * 4 * 1.33 / 1048576; }
        return { meshes, tris: Math.round(tris), textures: texs.size, texMB: +mb.toFixed(1) };
      },
      hotspots,
      /* the fiftieth and fifty-first seams: his sight opened or shut; what the water may reach and what it reached (R141:
         nothing to fill again: the water never runs out) */
      onVision, shootables, onShot,
      films: filmsApi,                                                          // the films' pictures (c_ufilm.js), for the scenes
      stepSound: stepNext,                                                      // his bare feet on her tiles (c_tsound.js)
      amb: () => ({ n: ambN, last: ambLast, next: +ambAt.toFixed(2), beds: Object.assign({}, bedMix) }),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
  /* ====================================================== THIS CHAPTER'S DRAWN SURFACES' HELPERS (chapter 3's own) */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function noMip(THREE, t) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; }

  /* THE FILMS' CLOCKS (c_ufilm.js draws to them): the trance's, each ending's, and the close's, every one from its start */
  const TR = { ml1: 2.6, ml2: 5.7, open: 7.6, claw: 7.6, cry: 10.6, rush: 12.7, rv: 13.05, back: 15.2, end: 17.6 };
  /* the loss's (her life run out: c_ufilm.js FILMS.lost): her cry, his teacher's hand lifted, Mala's gasp, Ravi's word, her
     eyes to him, his sight shut, black */
  const LO = { cry: 0.35, lift: 1.4, gasp: 2.2, rv: 3.0, turn: 3.1, shut: 5.0, black: 6.1, end: 7.0 };
  /* the close's own clock, from its start: Pho's dedication; the green shapes go; she rises (if she has not), walks;
     the ash; her palms; his sight closing; her family before her altar (fam); Pho's word; black */
  const CL = { z0: 0.6, see: 0.25, seeFor: 1.4, go: 2.0, unsee: 5.4, unseeFor: 1.0, steps: 11.6, slow: 12.0, ash: 15.0, palms: 17.2, thank: 17.3, bell: 18.7, shut: 20.2, fam: 21.3, z1: 23.0, black: 30.4, end: 32.6 };
  /* each ending's clock: its lines and beats, and where its close begins. `sight` and `sightFor` (R65, Chad, 18 Nov
     evening: "when auntie is about to stand up from her wheelchair, the vision should be turned off for that special
     moment"): his sight going home to him once the light has cleared, shut before her rise begins */
  /* (R55, Chad, 18 Nov 2026: at her rise, in every ending, he says "Oh my god, she's standing!" (R1) and her son (Rv)
     and her daughter (Rm; D's is its old `ml`) each say a line of amazement, one voice at a time; everything after them
     moved on by the time they take, each ending's own order of who speaks first kept to its story) */
  const EN = {
    A: { grab: 0.0, rv: 0.3, cry: 0.9, scream: 2.95, torn: 6.1, white: 6.3, open: 7.6, sight: 7.75, sightFor: 1.0, rise: 9.0, R1: 9.7, Rm: 12.2, call: 16.05, still: 13.2, go: 17.85, rv2: 18.15, ph: 23.25, q: 30.41, close: 34.41 },
    /* (R112, Chad, 19 Nov: ending B told plainly: the water seen striking the thing; its frenzy and its wail; his teacher's
       "Go away, now!" BEFORE his light strikes it; it flung away and gone. No white-out, no second tearing: 2.5 s shorter) */
    B: { throw: 0.15, ml1: 0.25, splash: 0.62, wild: 0.65, wail: 1.95, comes: 2.35, floor: 3.05, push: 3.55, falter: 3.55, go: 3.9, fire: 4.95, hit: 5.35, ml2: 5.85, back: 6.6, open: 8.9, sight: 8.7, sightFor: 0.65, rise: 9.5, R1: 10.2, Rm: 12.7, Rv: 16.55, ok: 21.45, ph: 23.05, q: 32.77, close: 36.57 },
    C: { step: 0.0, say: 0.7, kneel: 5.4, mala: 6.4, rv: 7.3, cry: 8.6, torn: 12.2, white: 12.4, open: 13.8, look: 14.6, my: 14.9, sight: 14.1, sightFor: 1.0, rise: 15.4, R1: 16.45, Rv: 20.0, Rm: 24.9, ph: 28.75, q: 34.55, close: 38.65 },
    D: { reach: 1.0, ph0: 1.9, kneel: 4.6, rv: 4.7, cry: 7.8, torn: 11.2, white: 11.4, open: 12.8, sight: 12.8, sightFor: 0.6, rise: 13.6, R1: 15.1, Rv: 18.2, ml: 23.1, ph: 26.95, q: 38.79, close: 43.39 }
  };

  /* THE OPENING FILM's clock (c_ufilm.js FILMS.open draws to it) */
  const OP = { q1: 0.8, est: 2.6, q2: 8.4, turn: 13.6, walk: 14.6, at: 20.2, latch: 20.6, cut1: 21.3, rv: 22.2, cut2: 25.0, inside: 27.4, drop: 28.6, look: 29.0, flick: 31.6, flickEnd: 32.9, black: 33.4, end: 34.6 };
  /* (R104, Chad, 19 Nov: "when the camera switches to ravi for him to say come in, it is not a smooth transition, it sorts
     of jumps") the middle of each dip's WHOLE black, where everything that changes across it changes: the lens, Ravi's
     step and look, the gate, the room. The first is whole from cut1 + 0.25 to cut1 + 0.35, the second from cut2 to
     cut2 + 0.1 (intro below). The lens had been switched at cut1 + 0.6 and cut2 + 0.5, after each black had lifted: the
     old shot seen again with the gate gone and Ravi a step on, then the new one in a single frame */
  OP.blk1 = OP.cut1 + 0.3; OP.blk2 = OP.cut2 + 0.05;
  /* THE OPENING FILM (the plan's §4.0): its pictures are the stage's; here its clock's one track, its fades and its cues.
     It begins on black (v4.6) and ends on black, the title over it */
  function intro(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films.open, T = OP;
    step(0, () => F.begin(api));
    tr(0, T.end, (k, t) => F.frame(t), rawK);
    sfx(0.3, 'u4openmus', 0.55);                        // the opening's own music, from the black
    sfx(T.q1, 'q4o1', 1);                               // "Training began the next morning. Open. Close. Every day, for months."
    fade(T.est, T.est + 1.4, 1, 0);
    sfx(T.q2, 'q4o2', 1);                               // "When Grandmaster Pho came to Singapore, a family asked him to see their mother."
    sfx(T.turn + 0.1, 'u4os1', 0.45);                   // a lift's chime, far down the corridor
    sfx(T.walk + 0.2, 'u4sandals', 0.6);                // his own steps along it
    sfx(T.latch, 'u4gate', 0.7);                        // Ravi at the grille: the latch
    fade(T.cut1, T.cut1 + 0.25, 0, 1); fade(T.cut1 + 0.35, T.cut1 + 0.65, 1, 0);
    sfx(T.rv, 'rv4o1', 1);                              // "Grandmaster. Thank you for coming. Please, come in."
    fade(T.cut2 - 0.25, T.cut2, 0, 1); fade(T.cut2 + 0.1, T.cut2 + 0.45, 1, 0);
    sfx(T.cut2 + 0.6, 'u4tile', 0.45); sfx(T.cut2 + 1.25, 'u4tile2', 0.45); sfx(T.cut2 + 1.9, 'u4tile', 0.45); sfx(T.cut2 + 2.6, 'u4tile2', 0.4);   // his bare feet on her tiles
    sfx(T.drop + 0.4, 'u4heart', 0.7); sfx(T.drop + 1.2, 'u4heart', 0.8);         // the room's sound drops; his heart, twice
    sfx(T.flick, 'u4vison', 0.45); sfx(T.flickEnd - 0.5, 'u4visoff', 0.45);       // his sight, open for a held breath by itself
    fade(T.black, T.black + 0.6, 0, 1);
    sfxFade(T.black - 0.6, T.end - 0.05, 'u4openmus');
    step(T.end, () => F.end());
    c.keepFade = true; c.endFade = 1;
  }

  /* THE TRANCE (the plan's §4.4), a film from play at the turning point; the decision opens where it ends (c_story.js
     trance()). Its pictures are the stage's (c_ufilm.js FILMS.trance); here are its clock's one track and its cues */
  function filmTrance(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, T = TR;
    step(0, () => F.trance.begin(api));
    tr(0, T.end, (k, t) => F.trance.frame(t), rawK);
    fade(0, 0.7, 1, 0);
    sfx(0.2, 'u4trancemus', 0.6);                       // her goddess's drums and her bell: hers and her people's, never the spirit's
    sfx(T.ml1, 'ml4t1', 1);                             // "Amma?"
    sfx(T.ml2, 'ml4t2', 1);                             // "It's Amman."
    sfx(T.open, 'u4vison', 0.85);                       // his sight forced open: the wave out from him
    sfx(T.open + 0.35, 'u4heart', 0.7); sfx(T.open + 0.95, 'u4heart', 0.75); sfx(T.open + 1.5, 'u4heart', 0.8);
    sfx(T.cry, 'u4cry', 0.8);                           // the thing on her back cries out, and holds on
    sfx(T.rush + 0.15, 'u4tile', 0.5); sfx(T.rush + 0.6, 'u4tile2', 0.55); sfx(T.rush + 1.05, 'u4tile', 0.6);   // Ravi's bare feet
    sfx(T.rv, 'rv4t1', 1);                              // "Stop it! You're hurting her!"
    sfxFade(T.end - 1.5, T.end - 0.05, 'u4trancemus');
    step(T.end, () => F.trance.end());
  }

  /* HER LIFE RUNS OUT (Chad, 18 Nov): the film the loss plays before its card (c_story.js ammaLost, kit.lose). Its pictures
     are the stage's (c_ufilm.js FILMS.lost); here its clock's one track, its fades and its cues. It ends on its black (the
     card lies over it) */
  function filmLost(c, s, api) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, T = LO;
    step(0, () => F.lost.begin(api));
    tr(0, T.end, (k, t) => F.lost.frame(t), rawK);
    fade(0, 0.5, 1, 0);
    sfx(0.05, 'u4vison', 0.8);                          // his sight forced open: the wave out from him
    sfx(0.25, 'u4sting', 0.8);                          // the low sting under what he sees
    sfx(T.cry, 'u4ascream2', 1);                        // her last cry
    sfx(T.gasp, 'u4gaspf', 0.75);                       // Mala at the lamp
    sfx(T.rv, 'rv4A2', 1);                              // Ravi: "Amma..."
    sfx(T.rv + 0.95, 'u4heart', 0.75); sfx(T.rv + 1.55, 'u4heart', 0.7);   // his own heart, under her eyes on him
    sfx(T.shut, 'u4visoff', 0.85);                      // his sight shut: the wave home to him
    sfx(T.shut + 0.6, 'u4whisper', 0.45);               // and in the dark, theirs
    fade(T.black, T.end - 0.1, 0, 1);
    sfxFade(T.black, T.end - 0.05, 'u4whisper');
    c.keepFade = true; c.endFade = 1;
    step(T.end, () => F.lost.end());
  }

  /* THE FOUR ENDINGS (the plan's §4.5), each a whole story, each with THE CLOSE: their pictures are the stage's
     (c_ufilm.js FILMS.ending, ENDS and closeFrame); here are each one's clock's track, its fades and its cues. Each ends
     on its black (the card lies over it) */
  function endingScene(c, s, api, k, cues) {
    const { tr, step, fade, sfx, sfxFade, rawK, stage } = api, F = stage.films, E = EN[k], C = CL, t0 = E.close, total = t0 + C.end;
    step(0, () => F.begin(k, c, api));
    tr(0, total, (kk, t) => F.frame(k, t, api), rawK);
    cues(E, { sfx, sfxFade, fade });
    /* THE CLOSE: the merit dedicated, his sight opened again to see the lingering shapes go and shut once they are gone
       (R65); her first steps; the bell at her altar; his teacher's word to the family; black */
    sfx(t0 - 1.6, 'u4closemus', 0.5);
    sfx(t0 + C.see, 'u4vison', 0.8);                    // his sight opened again for the merit: the wave out from him
    sfx(t0 + C.z0, 'ph4z0', 1);                         // "May all beings, without limit, without end, have a share in the merit just now made..."
    sfx(t0 + C.go, 'u4release', 0.45); sfx(t0 + C.go + 1.5, 'u4release', 0.35);
    sfx(t0 + C.unsee, 'u4visoff', 0.8);                 // they are gone: his sight home to him
    sfx(t0 + C.steps + 0.1, 'u4steps', 0.75);           // her first steps, to her altar
    sfx(t0 + C.slow, 'ml4z1', 1);                       // her daughter beside her: "Slowly, Amma. Slowly."
    sfx(t0 + C.thank, 'am4z1', 1);                      // her palms joined at her lamp: "Thank you, Mother."
    sfx(t0 + C.bell, 'u4bell', 0.55);                   // at her altar
    sfx(t0 + C.z1, 'ph4z1', 1);                         // "Keep seeing her doctors. What happened tonight is what happened tonight. It is not a promise."
    fade(t0 + C.black, t0 + C.end - 0.2, 0, 1);
    sfxFade(t0 + C.black - 0.5, t0 + C.end - 0.05, 'u4closemus');
    step(total, () => F.end());
    c.endFade = 1; c.keepFade = true;
  }
  const flash = (a, t, d = 1.2, top = 1) => { a.fade(t, t + 0.18, 0, top, '#ffffff'); a.fade(t + 0.18, t + 0.18 + d, top, 0, '#ffffff'); };
  /* A · GRAB HIM AND HOLD HIM BACK (worst) */
  function scHold(c, s, api) { endingScene(c, s, api, 'A', (E, a) => {
    a.sfx(0.05, 'u4scuffle', 0.85);                     // his arms round him; Ravi fighting toward his mother
    a.sfx(E.rv, 'rv4A1', 1);                            // "Let go of me! Amma! Amma!"
    a.sfx(E.cry, 'u4cry', 0.85);                        // the cry peaks
    a.sfx(E.scream, 'ml4A1', 1);                        // Mala, at them both: "Stop it! Both of you, stop!"
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);                // torn from her
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.4, 'u4endA', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);               // she stands, and her son is not beside her
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.call, 'am4A1', 1);                          // she looks back for him: "Ravi?"
    a.sfx(E.rv2, 'rv4R1', 1);                           // let go, he goes to her: "Amma... you're standing. After all these years!"
    a.sfx(E.ph, 'ph4A1', 1);                            // "You protected the blessing. You forgot her son. His fear was only love."
    a.sfx(E.q, 'q4A1', 1);                              // "I saw a man in the way. He was her son."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endA');
  }); }
  /* B · THROW THE HOLY WATER AT THE SPIRIT ON HER BACK (bad). (R112: in this order, each seen: the water flies and strikes
     the thing, it burns; it tears up off her back thrashing and wails "NOOOOO!"; it comes at him and he goes down; his
     teacher turns from her, "Go away, now!", and as the words end his light leaves his hands and strikes it; it is flung
     away up out of the room, its cry going with it; her trance falters without his hand, and settles as it returns) */
  function scThrow(c, s, api) { endingScene(c, s, api, 'B', (E, a) => {
    a.sfx(E.throw, 'u4flick', 1);                       // the water thrown from his hands, a spray of drops
    a.sfx(E.ml1, 'ml4B1', 1);                           // Mala, as it goes at her mother: "What are you doing?"
    a.sfx(E.splash, 'u4hiss', 1); a.sfx(E.splash + 0.05, 'u4patter', 0.6);   // the drops strike it: it burns (R112)
    a.sfx(E.wail, 'u4nooo', 1);                         // it tears up off her back and wails: "NOOOOO!" (R112)
    a.sfx(E.comes, 'u4chill', 0.95);                    // it comes at him
    a.sfx(E.comes + 0.35, 'u4heart', 0.9); a.sfx(E.comes + 0.95, 'u4heart', 0.7);   // his heart, and then it stalls
    a.sfx(E.floor + 0.15, 'u4fall', 0.85);              // he is on the floor, it over him
    a.sfx(E.go, 'ph4B0', 1);                            // his teacher: "Go away, now!" (R112)
    a.sfx(E.fire, 'u4goldpower', 0.9);                  // his gold leaves his hands as the words end (R67, R112)
    a.sfx(E.hit, 'u4goldclear', 0.95);                  // and strikes it (R67)
    a.sfx(E.hit + 0.05, 'u4torn', 0.85);                // flung up and away out of the room (R112)
    a.sfx(E.hit + 0.1, 'u4cry', 0.75); a.sfxFade(E.hit + 0.4, E.hit + 1.9, 'u4cry');   // its cry going with it
    a.sfx(E.ml2, 'ml4B2', 1);                           // his hand off her head, her trance falters: "Amma!"
    a.sfx(E.open - 0.6, 'u4endB', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);
    a.sfx(E.R1, 'q4R1', 1);                             // from the floor: "Oh my god, she's standing!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.ok, 'ml4B3', 1);                            // Mala, down to him on the floor: "Are you alright?"
    a.sfx(E.ph, 'ph4B1', 1);                            // "Your part was the holy water, and keeping the spirits away from her. The work was mine..."
    a.sfx(E.q, 'q4B1', 1);                              // "I saw it, and thought it was mine to fight."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endB');
  }); }
  /* C · GO TO HIM: TELL HIM SHE IS SAFE, AND STAY WITH HIM (best) */
  function scGo(c, s, api) { endingScene(c, s, api, 'C', (E, a) => {
    a.sfx(0.05, 'u4tile', 0.6);                         // he steps between them
    a.sfx(E.say, 'q4C0', 1);                            // "She's not being hurt. It's leaving her. Stay with her. Hold her hand."
    a.sfx(E.kneel + 0.5, 'u4tile2', 0.5);               // Ravi kneels by her
    a.sfx(E.rv, 'rv4C1', 1);                            // her hand in his: "I'm here, Amma. I'm right here."
    a.sfx(E.cry, 'u4cry', 0.85);
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.8, 'u4endC', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.my, 'am4C1', 1);                            // her eyes open on her son: "My boy."
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);               // she stands, holding his hand
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi, up beside her: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.Rm, 'ml4R1', 1);                            // Mala: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.ph, 'ph4C1', 1);                            // "You saw what was there, and you told him only what you knew. Nothing more."
    a.sfx(E.q, 'q4C1', 1);                              // "I didn't promise him anything. I told him what I saw."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endC');
  }); }
  /* D · KEEP YOUR PLACE: HOLD THE HOLY WATER, TRUST YOUR TEACHER (good). His sight open through the cry and the light
     since R59 (it shut at 0.2 s, and the thing torn from her back was never seen): the cry, the tearing and the light at
     the others' strength, seen now; home to him before she stands, as in every ending (R65) */
  function scKeep(c, s, api) { endingScene(c, s, api, 'D', (E, a) => {
    a.sfx(E.ph0, 'ph4D0', 1);                           // "Ravi. Hold her hand."
    a.sfx(E.kneel + 0.5, 'u4tile2', 0.5);
    a.sfx(E.rv, 'rv4D1', 1);                            // he does: "Okay. Okay. I've got you, Amma."
    a.sfx(E.cry, 'u4cry', 0.85);
    a.sfx(E.torn - 0.1, 'u4torn', 0.85);
    flash(a, E.white); a.sfxFade(E.white, E.white + 1.2, 'u4cry');
    a.sfx(E.open - 0.8, 'u4endD', 0.5);
    a.sfx(E.sight, 'u4visoff', 0.85);                   // his sight home to him, before she stands (R65)
    a.sfx(E.rise + 0.2, 'u4stand', 0.75);
    a.sfx(E.R1, 'q4R1', 1);                             // "Oh my god, she's standing!" (R55)
    a.sfx(E.Rv, 'rv4R1', 1);                            // Ravi, up with her: "Amma... you're standing. After all these years!" (R55)
    a.sfx(E.ml, 'ml4R1', 1);                            // Mala, at the lamp: "Unbelievable... Amma, you're on your feet!" (R55)
    a.sfx(E.ph, 'ph4D1', 1);                            // "You kept your place. That is where it starts. But there were two people afraid in this room..."
    a.sfx(E.q, 'q4D1', 1);                              // "I kept to my part. Next time I'll see the people too."
    a.sfxFade(E.close - 2.0, E.close + 0.5, 'u4endD');
  }); }

  /* (28 Dec 2026, Chad's R299: "For the scenes where zavier is thrown back or anyone is thrown back, you should apply motion blur") ending B: he is knocked to the floor (his own eyes go down), and what knocked him is flung up and away by his teacher's light */
  const THROWN4 = [[EN.B.floor - 0.1, EN.B.push + 0.25, { k: 1.6, far: 1.8 }], [EN.B.hit - 0.02, EN.B.hit + 1.1, { k: 1.6, who: [s => { const P = s && s.dbg && s.dbg.spirits.oppress; return P && P.group; }] }]];

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).e4c4 = Object.assign(DATA, {
    build,
    intro,
    films: { trance: filmTrance, lost: filmLost },
    filmLife: { endB: { blur: THROWN4 } },
    scenes: [scHold, scThrow, scGo, scKeep]
  });
})();
