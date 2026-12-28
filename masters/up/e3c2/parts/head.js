/* Episode 3 · Chapter 2 · "The Hands That Moved"
   ---------------------------------------------------------------------------
   THE SECOND CHAPTER OF CASE FILE 3, "How It All Began" — S1·07, "How It All
   Began · Part Two". After his first Sak Yant he kept going back; business
   got better, life got smoother, and he became "extremely sensitive in
   spiritual settings. Something in me was waking up." When he heard chanting
   his hands began to move on their own — "slow and graceful, almost like the
   traditional movements of a Thevada" — and then it happened in temples:
   "I would kneel to pray like everyone else, and sometimes before I could
   properly begin, my body would start moving." He was frightened, and most
   of all of being seen.

   THE EPISODE'S AXIS IS CONTROL. Chapter 1 was ASKING (full control); this
   is HANDS — he loses his body's smallest part. The player keeps the camera
   and the legs; the hands are taken, and the play is the fight to keep them.

   A DIFFERENT TEMPLE (Chad, 2 Oct 2026: "chp 2 temple should be a different
   temple to look fresh for the player"). Chapter 1 is a white-and-gold Lanna
   wat seen from OUTSIDE at DAWN; this is the INSIDE of a central-Thai
   ordination hall at DUSK going into night — black-lacquer columns stencilled
   in gold, a polished dark stone floor, a deep blue-and-gold back wall behind
   a great gilded Buddha, rows of laypeople in white, the monks on a raised
   platform along the side wall chanting the evening service.

   PLAY: take a chant book from the shelf by the door, press gold leaf onto
   the small Buddha image (on its back, where nobody sees — the Thai saying),
   find the free mat in the third row and kneel; bow three times with the
   hall; chant. Then the chant swells and his hands rise out of the añjali on
   their own (the engine's `kit.hands`, the twenty-fourth seam) and the
   player fights them by TAPPING (the `resist` event, the twenty-fifth —
   since v18.1 a rapid-tap fight: the rate it takes climbs from 5 to 6.5 taps
   a second over twelve seconds of chant, and one second too slow in all
   loses). Held: the peak is small, one face glances. Lost: the hands go all
   the way, his shadow on the floor has a crown, the hall turns to look. The
   decision opens by itself either way.

   The four options are the approved plan's (docs/V16.0-EPISODE3-PLAN.md §3,
   chapter 2): force it down (bad), rise and step outside (good), let it run
   (worst), stay still and resolve to ask someone who truly knows (best — what
   he did). The teaching is S1·07's own lesson, verbatim.

   docs/V18.0-E3C2-PLAN.md is the build's memory.                          */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 2,
    episode: 3,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Hands That Moved',
    cardLabel: 'Chapter 2',
    cardTitle: 'The Hands That Moved',
    brief: 'A temple hall in Thailand at dusk, the evening chant already begun. Take a chant book, join the chanting at the front, and kneel with everyone else.',
    prompt: 'The chant is at its height. Your hands have moved on their own, and the people around you have seen it.',   // v18.4: true whether he held them or lost them
    choices: [
      { k: 'A', text: 'Press your hands together hard and force it to stop.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'I forced it down. It did not go away.',
        teach: 'What you suppress without understanding has not gone. It is only waiting.' },
      { k: 'B', text: 'Rise quietly, bow, and step outside.',
        d: { sanity: 9, awareness: 12, wisdom: 15 }, verdict: 'good',
        say: 'I stepped outside, and let it pass.',
        teach: 'Stepping away quietly harms no one. The real work is understanding it afterwards.' },
      { k: 'C', text: 'Let it run, and see what it becomes.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I let it run, to see what it was.',
        teach: 'Do not chase these states out of curiosity.' },
      { k: 'D', text: 'Stay still, breathe, and resolve to ask someone who truly knows.',
        d: { sanity: 15, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I kept still, and went looking for someone who knew.',
        teach: 'Seek to understand it properly, from people who know far more than you.' }
    ],
    core: 'If something like this ever happens to you, the important thing is what you do next. Do not imitate these states, do not provoke them, and do not chase them out of curiosity.',

    /* units metres, y up; -z is toward the Buddha. THE HALL: its inner faces
       x -6.5…6.5, z -22 (the Buddha's wall) … 2 (the door wall); the doors in
       the middle of the front wall; two rows of seven black columns at x ±3.7;
       the monks' platform along the EAST wall (the side wall, never beside
       the Buddha — Chad's ruling at v16.9); the laypeople in four rows of six
       across the nave with an aisle down the middle; his mat the WEST end of
       the third row, reached from the west aisle between two columns. */
    spawn:     { x: 0, y: 1.62, z: 0.9, rot: 0 },
    shrine:    { x: -2.9, z: -7.8 },         // the engine's anchor: his own mat (ghost: null)
    ghostHome: { x: -2.9, z: -7.8 },
    bounds:    { minX: -6.2, maxX: 6.2, minZ: -21.0, maxZ: 1.7 },

    /* NO HAUNTING (the eleventh leak). Nothing comes for him here; something
       comes THROUGH him. The presence the HUD reports is the people looking. */
    ghost: null,

    /* DUSK INTO NIGHT. The windows are the last deep blue of the evening,
       the hall is warm lamplight and candles, and the great Buddha is the
       brightest thing in it. */
    daylight: {
      stops: [[0.00, '#3a2a3e'], [0.10, '#3d3550'], [0.30, '#26305a'],
              [0.60, '#151d3e'], [1.00, '#0a0f24']],
      bg: 0x141a33,
      fog: [0x1b1620, 0.010],
      hemi: [0xffd7a6, 0x2a1a12, 0.62],
      key: [0xffc98a, 1.05, -2, 9, 8],
      fill: [0x7f92c8, 0.20],
      stars: 0.35, moon: 0,
      sun: 0, clouds: 0,
      vmHemi: [0xffe2bd, 0x5a4232, 0.86],
      vmKey: [0xffcf98, 0.78]
    },

    /* the stand-in cast (docs/E3-MODELS.md, chapter 2): the laypeople are
       existing characters re-posed sitting cross-legged on the floor (the
       monk's own floor take, retargeted; masters/v18.0/crowd) and dressed in
       white; the monks are Chad's monk at crowd detail; the Thevada is seen
       only as a crowned shadow and a gold glimpse at the edge of the frame */
    assets: ['cg_woman2', 'cg_man2', 'cg_woman2hd', 'cg_man2hd', 'cg_man2cross', 'monkrow',   // v19.6: Chad's congregation (v20.0: the two who pray with their palms together)
             'thaikit', 'slipper', 'tree1', 'tree2', 'tree3', 'tree4', 'buddhahd', 'buddhalod', 'naga',
             'filmlaptop', 'actioncam', 'hdb', 'altar'],   // v19.5: the film's table (chapter 1's), Ma's flat (episode 1's), the stair's naga

    /* THE SOUND. The evening chant (`e3vesper`) is the chapter's music; the
       hall's room tone under it; the dusk outside near the doors; and the
       tension bed (`e3pull`) comes up only while the hands are fighting him.
       mixBeds() writes all four every frame. */
    musicVol: 0,
    ambience: { beds: [['hallamb', 0.40], ['e3vesper', 0.30], ['e3pull', 0.0], ['templedusk', 0.20]] },
    voiceLine: 'z2arrive',

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      /* v18.5: the line Step back leaves on screen — without it the engine's
         fallback said "Tap the glowing pile of notes to look again" here */
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      objBook: 'Take a chant book from the shelf',
      objPlace: 'Find the free mat at the end of the third row from the front',
      objChant: 'Chant with the hall',
      objHands: 'Tap fast to keep your hands down',
      hotBook: 'Take a chant book',
      hotPlace: 'Kneel on your mat',
      evHands: 'Keep your hands still',
      evHandsBrief: 'Your hands are starting to move on their own again. Tap the screen or click the button rapidly, in order to keep your hands under your control.',
      presence: 'The people around you have noticed.',
      presenceWarn: 'Sanity drops while they stare.',
      /* v18.5: the notes on the card are the chapter's words, so the sheet carries them */
      noteBook: 'Took a chant book, like everyone else.',
      noteHeld: 'Kept your hands down through the chant.',
      noteLost: 'Lost your hands to the chant, in front of everyone.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'z2'
  };

  /* the measured length of every line said OUTSIDE a cutscene
     (masters/v18.0: the installed files, ffprobe) */
