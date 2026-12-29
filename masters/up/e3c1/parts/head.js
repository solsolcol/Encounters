/* Episode 3 · Chapter 1 · "The Luck I Went Looking For"
   ---------------------------------------------------------------------------
   THE FIRST CHAPTER OF CASE FILE 3, "How It All Began" — S1·06 "How It All
   Began · Part One", kept SHORT at Chad's word: the natural step after NS,
   and then straight on. After National Service he got a job (software), then
   a side business (in-car cameras) that grew until he left engineering to
   run it, and like every businessman he wanted it to do better — which led
   him to amulets, to blessings, and to a temple in Thailand at five in the
   morning for something more permanent: his first Sak Yant.

   THE EPISODE'S AXIS IS CONTROL, and this is the chapter of ASKING: the one
   time he reaches for the unseen entirely on purpose and is fully in charge
   of it. The one thing that must happen: THE FIRST STIRRING. As the last line
   of the yant is struck, it WARMS. Nothing more. (Chapter 2 is when his hands
   move on their own.)

   PLAY is the wat at dawn, in order: buy the offering set at the stall, take
   your shoes off at the steps, pay respect at the altar, present the offering
   to the MONK on the dais and kneel for his blessing (v16.1), then walk the
   covered walkway to the PRIVATE ROOM where the Ajarn works (v16.1: Chad,
   "Sakyants performed by ajarns are typically done in a private room ... and
   definitely not at the temple area where monks sit"), wait your turn, sit
   with your back to him, and hold still through the rod (a heartbeat event
   whose tick is the rod's own tap — the one engine seam). THE AJARN IS THE
   PILE: when the yant is done he asks what you ask of it, and the decision
   opens by itself.

   The four options are the plan's (docs/V16.0-E3C1-PLAN.md §3.3): luck,
   protection, the strongest, and "what does it ask of me?". The Ajarn answers
   all four; then he wais, puts his shoes on, and walks out into the sunrise.

   Built against the contract every chapter shares:
   build(ctx) -> stage, scenes[i](c, s, api), intro(c, s, api).

   ENGINE SEAMS TOUCHED: the heartbeat's `tick` may name a sound; a stage may
   name its own footstep (`stepSound`, barefoot on the sala's floor); his
   voice is the ADULT set (ADULT_TAKES), on his bus; and (v16.1) the door into
   the private room is a scene change warmed under the black (`kit.warm`).
   docs/V16.1-THE-PRIVATE-ROOM.md is the revision's memory.                */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 1,
    episode: 3,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Luck I Went Looking For',
    cardLabel: 'Chapter 1',
    cardTitle: 'The Luck I Went Looking For',
    brief: 'A temple in Thailand, before the sun is up. Buy a Sangkathan set, take off your shoes, pay your respects, receive the monk\'s blessing, and find the Ajarn in his private room.',
    prompt: 'The yant is finished, and it is warm on your back. The Ajarn has put his hand on it. He is waiting for an answer.',
    choices: [
      { k: 'A', text: '"Luck. For my business."',
        d: { sanity: 12, awareness: 15, wisdom: 18 }, verdict: 'good',
        say: 'I asked for luck. He told me what it would cost.',
        teach: 'Luck is a fine reason to begin. It is a poor reason to stay.' },
      { k: 'B', text: '"Protection. From whatever\'s out there."',
        d: { sanity: -6, awareness: 9, wisdom: -12 }, verdict: 'bad',
        say: 'I asked for protection. He pointed at my own chest.',
        teach: 'Protection from outside begins with what you carry inside.' },
      { k: 'C', text: '"Next time, give me the strongest one you have."',
        d: { sanity: -15, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I asked for more. He showed me I hadn\'t understood the first.',
        teach: 'Wanting the strongest is wanting a power you have not yet earned the understanding of.' },
      { k: 'D', text: '"What does it ask of me?"',
        d: { sanity: 18, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I asked what it wanted from me. That was the right question.',
        teach: 'Before you ask what a practice will give you, ask what it will ask of you.' }
    ],
    core: 'Almost nobody arrives at a spiritual path by deciding to. There is no shame in starting from self-interest; that is where most of us start. What matters is what you do once the path opens.',

    /* units metres, y up; -z is NORTH. THE WAT: the gate in the south wall
       (z 15), the courtyard, the offering stall on the west side, the bodhi
       tree and the spirit house on the east, the ubosot's long white flank
       across the east wall, and the SALA at the north end (x -7…7,
       z -11…-1.6) with the altar against its back wall and the MONK's dais
       in its north-east corner (v16.1; it was the Ajarn's). A covered
       walkway leaves the sala's west side for the kuti against the west wall,
       whose door is the way into the PRIVATE ROOM — a pocket at x -250 (see
       ROOM in build()). The spawn is just inside the gate, looking up the
       courtyard at the sala's gables. */
    spawn:     { x: 0, y: 1.62, z: 12.4, rot: 0 },
    shrine:    { x: 4.1, z: -10.2 },         // the engine's anchor: the monk's dais (v16.9: on the temple's east wall)
    ghostHome: { x: 4.1, z: -10.2 },         // unused (ghost: null)
    /* minX reaches the room (v16.1). In the wat the west compound wall at
       x -15 still stops the player, a metre past the old bound of -13.6. */
    bounds:    { minX: -262, maxX: 9.8, minZ: -22.9, maxZ: 13.8 },     // v16.9: round the temple to the moved north wall

    /* NO HAUNTING (the eleventh leak, v4.3). This is the chapter where he
       goes looking, and nothing comes looking for him — yet. */
    ghost: null,

    /* DAWN. The sun is just up in the south-east, behind the gate, so the
       courtyard is long gold shadows and the sala's gables catch the first
       light; the sky runs peach at the horizon to a clean blue overhead. */
    /* v16.4: the sun LOWER and warmer (14 degrees, not 21), the fill and the
       sky's bounce cut, so the dawn has long gold shadows instead of the flat
       midday it photographed as; a pinker horizon and a warm haze. */
    daylight: {
      stops: [[0.00, '#f6b58a'], [0.08, '#f4c49c'], [0.22, '#e6cdb6'],
              [0.50, '#a8bfd6'], [1.00, '#6690c2']],
      bg: 0xefc6a0,
      fog: [0xefcdab, 0.0085],
      hemi: [0xffd9b8, 0x6c5a48, 0.82],
      key: [0xffb46e, 2.05, 16, 6.5, 18],
      fill: [0xaec4e0, 0.30],
      stars: 0, moon: 0,
      sun: 1.0, clouds: 0.5,
      vmHemi: [0xfff0dc, 0x94836e, 0.95],
      vmKey: [0xffd8a8, 0.85]
    },

    /* the stand-in cast (docs/E3-MODELS.md: Chad is finding the real ones):
       the Ajarn is the admin tee in a white shirt, seated; the MONK (v16.1)
       is the botak recruit in saffron, seated; the stall auntie
       (v17.4) is the pink-shirt woman from the tang-ki's audience, seated,
       talking on the monk's take retargeted onto her; the man under the
       needle (v18.7) is Chad's Sak Yant customer, and the Ajarn Chad's Ajahn
       Krukai; the man by the walkway is the standing
       man; the
       amulet in the film is episode 1's Phiboon (the auntie gave it to him
       when he was a boy, a callback nobody has to notice). */
    /* v17.6: the three Sak Yant the Ajarn offers — one of them goes on his
       back at the stirring (the engine prepares an item's model at the
       curtain; these have none, they are drawings, but they are declared) */
    items: ['yantgaoyord', 'yanthahtaew', 'yantsroi'],
    assets: ['customer', 'sitwoman', 'sitwomantalk', 'standman', 'phiboon', 'tree1', 'tree2', 'tree3', 'tree4', 'thaikit', 'wessred', 'wessgreen', 'naga', 'monkhf', 'e3c1faces', 'monk', 'ajarn', 'temple', 'slipper', 'lersimask', 'altarrow', 'buddhahd', 'buddhalod', 'sangkathan',
             'filmoffice', 'filmlaptop', 'actioncam', 'planecabin', 'sitman', 'sitshout', 'sitclap', 'sitangry'],   // v19.0: the film's four models, and the plane's passengers

    /* THE SOUND. `watamb` is the dawn temple (birds, a far road, a broom on
       stone, wind chimes); `e3chant` is the monks' morning chanting from the
       ubosot, louder toward the east wall; `e3wait` is the only music in
       play, and it only comes up under the waiting and the rod. `mixBeds()`
       writes all three every frame. */
    musicVol: 0,
    ambience: { beds: [['watamb', 0.34], ['e3chant', 0.0], ['e3wait', 0.0], ['roomamb', 0.0]] },
    voiceLine: 'z1arrive',

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to answer the Ajarn',
      interactTouch: 'Tap to answer the Ajarn',
      actLine: 'Press E to answer the Ajarn',          // v18.5: Step back's hint (the fallback named chapter 1's pile of notes)
      actLineTouch: 'Tap to answer the Ajarn',
      objStall: 'Buy a Sangkathan set at the stall',
      objShoes: 'Take off your shoes at the steps',
      objWai: 'Pay your respects at the altar',
      objPresent: 'Present your offering to the monk',
      objBless: 'Kneel before the monk for his blessing',
      objGo: 'Go to the private room at the end of the walkway',
      objWait: 'Sit on the mat and wait your turn',
      objSeat: 'Sit with your back to the Ajarn',
      objStill: 'Hold still',
      hotStall: 'Buy a Sangkathan set',
      hotShoes: 'Take off your shoes',
      hotWai: 'Kneel and wai',
      hotPresent: 'Present your offering',
      hotBless: 'Kneel for the blessing',
      hotDoor: 'Open the door',
      noShoes: 'Shoes off before the sala.',
      evYant: 'Hold still',
      evYantBrief: 'The Ajarn works with a long steel rod, one strike at a time. Breathe out as each strike lands — tap on the strike. A flinch costs you.',
      /* v17.6: the choice of design */
      yantLabel: 'Choose your Sak Yant',
      yantTitle: 'Which design will the Ajarn give you?',
      yantConfirm: 'Receive this yant',
      yantSub: 'Inked on your back · worn in your Sak Yant slot',
      /* v17.7: said once on the window, not in each design's words */
      yantHint: 'A Sak Yant is for life and cannot be taken off. Pick one, then confirm.',
      /* v21.31: the chants' captions (Chad: "subtitles with original pali words and the translated meaning, the same way
         it is done in episode 3 chapter 3"), each Pali line over what it means. The monk's blessing and the Ajarn's
         homage are the chanting guide's Pali; the Itipiso is Chad's own (v19.9), in his three lines; every English line
         is Thanissaro Bhikkhu's, A Chanting Guide (dhammatalks.org), as e3c3's last two lines are */
      bless1: 'Sabbītiyo vivajjantu',
      bless1en: 'May all distresses be averted.',
      bless2: 'Sabba-rogo vinassatu',
      bless2en: 'May every disease be destroyed.',
      bless3: 'Mā te bhavatvantarāyo',
      bless3en: 'May there be no dangers for you.',
      bless4: 'Sukhī dīgh’āyuko bhava.',
      bless4en: 'May you be happy & live long.',
      iti1: 'Iti pi so bhagavā arahaṁ sammā-sambuddho,',
      iti1en: 'He is a Blessed One, a Worthy One, a Rightly Self-awakened One,',
      iti2: 'Vijjā-caraṇa-sampanno sugato lokavidū,',
      iti2en: 'consummate in knowledge & conduct, one who has gone the good way, knower of the cosmos,',
      iti3: 'Anuttaro purisa-damma-sārathi satthā deva-manussānaṁ buddho bhagavā \'ti.',
      iti3en: 'unexcelled trainer of those who can be taught, teacher of human & divine beings; awakened; blessed.',
      namo: 'Namo tassa bhagavato arahato sammā-sambuddhassa.',
      namoen: 'Homage to the Blessed One, the Worthy One, the Rightly Self-awakened One.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'z1'
  };

  /* the measured length of every line said OUTSIDE a cutscene (CP6 fills
     the real numbers; chaptertest fails a line spoken with none) */
  /* v16.9 · THE TEMPLE'S COLLISION, derived from its mesh (masters/v16.9/
     blockgrid.mjs over assets/temple.glb): a 10 cm grid over its floor, a
     cell solid where the temple is within 0.2 m of it at knee or chest height
     or less than 2.3 m over it, merged into [x0, z0, x1, z1] rectangles in
     world metres. Rebuild it whenever the temple file changes. */
  const TEMPLE_BLOCK = [
    [-2.8,-18.1,-2.4,-15.7],[2.6,-18.1,2.9,-15.7],[2.5,-18,2.6,-15.7],[2.9,-18,3,-15.7],[-2.9,-17.9,-2.8,-15.7],[-2.4,-17.9,-2.3,-15.7],
    [3,-17.9,3.1,-15.7],[-3,-17.8,-2.9,-15.7],[-2.3,-17.8,-2.2,-15.7],[2.4,-17.8,2.5,-15.7],[3.1,-17.8,3.2,-15.7],[-2.2,-17.7,-2.1,-15.6],
    [2.3,-17.7,2.4,-15.6],[-3.1,-17.6,-3,-15.7],[3.2,-17.5,3.3,-15.7],[-6.3,-16.3,-5.8,-9],[-4.5,-16.3,-3.9,-15.5],[-2.1,-16.3,-1.5,-15.5],
    [1.7,-16.3,2.3,-15.5],[4.1,-16.3,4.6,-15.5],[5.9,-16.3,6.4,-15.5],[-6.4,-16.2,-6.3,-15.6],[-5.8,-16.2,-4.5,-15.7],[-3.9,-16.2,-3.1,-15.7],
    [-1.5,-16.2,-1.4,-15.6],[1.6,-16.2,1.7,-15.6],[3.3,-16.2,4.1,-15.7],[4.6,-16.2,5.9,-15.7],[6.4,-16.2,6.5,-15.6],[-6.5,-16.1,-6.4,-15.7],
    [6.5,-16.1,6.6,-15.8],[-1.4,-16,-1.3,-15.8],[1.5,-15.9,1.6,-15.8],[-5.8,-15.7,-5.7,-15.6],[-4.6,-15.7,-4.5,-15.6],[-3.9,-15.7,-3.8,-15.6],
    [4,-15.7,4.1,-15.6],[4.6,-15.7,4.7,-15.6],[5.8,-15.7,5.9,-0.9],[-2,-15.5,-1.6,-15.4],[1.9,-15.5,2.2,-15.4],[5.9,-15.5,6.3,-0.9],
    [-1.3,-15.2,-0.7,-13.9],[0.9,-15.2,1.4,-13.9],[-3.9,-15.1,-2.1,-14.9],[-1.5,-15.1,-1.3,-14.7],[-0.7,-15.1,-0.6,-13.9],[0.7,-15.1,0.9,-14.7],
    [1.4,-15.1,1.6,-14.7],[2.3,-15.1,4.1,-14.9],[-0.6,-15,-0.5,-14.8],[-1.4,-14.7,-1.3,-13.9],[0.8,-14.7,0.9,-13.9],[1.4,-14.7,1.5,-13.9],
    [-5.8,-14.6,-1.4,-13.9],[1.5,-14.6,5.6,-13.9],[0.7,-14.5,0.8,-14],[5.6,-14.5,5.7,-2.4],[-0.6,-14.4,-0.5,-14.1],[-5.8,-13.9,-5.2,-9],
    [5,-13.9,5.6,-2.3],[5.7,-13.1,5.8,-10.9],[5.7,-9.5,5.8,-7.4],[-6,-9,-5.9,-8.9],[-5.5,-9,-5.4,-8.9],[-6.2,-7.9,-5.9,-0.9],[-5.5,-7.9,-5.4,-2.3],
    [-5.9,-7.8,-5.5,-2.3],[-5.4,-7.8,-5.2,-2.3],[-6.3,-7.6,-6.2,-0.9],[5.7,-5.9,5.8,-3.7],[-5.2,-3,-0.7,-2.3],[0.9,-3,5,-2.3],[-0.7,-2.9,-0.6,-2.1],
    [0.7,-2.9,0.9,-2.2],[-0.6,-2.8,-0.5,-2.3],[-5.9,-2.3,-5.8,-0.9],[-3.9,-2.3,-2.1,-2.1],[-1.5,-2.3,-0.7,-2.2],[0.9,-2.3,1.6,-2.2],
    [2.3,-2.3,4.1,-2.1],[-1.4,-2.2,-0.7,-2.1],[0.8,-2.2,1.5,-2.1],[-1.9,-1.8,-1.7,-0.8],[1.9,-1.8,2.1,-0.8],[-4.5,-1.7,-4,-0.9],[-2.1,-1.7,-1.9,-0.9],
    [-1.7,-1.7,-1.5,-0.9],[1.7,-1.7,1.9,-0.9],[2.1,-1.7,2.3,-0.9],[4.1,-1.7,4.6,-0.9],[6.3,-1.7,6.4,-0.9],[-6.4,-1.6,-6.3,-1],[-5.8,-1.6,-5.7,-0.9],
    [-4.6,-1.6,-4.5,-1],[-4,-1.6,-3.9,-0.9],[-2.2,-1.6,-2.1,0],[-1.5,-1.6,-1.4,-1],[1.6,-1.6,1.7,-1],[2.3,-1.6,2.4,-1],[4,-1.6,4.1,-1],
    [4.6,-1.6,4.7,-0.9],[6.4,-1.6,6.5,-1],[-5.7,-1.5,-5.5,-1],[-5.4,-1.5,-5.2,-1],[-5.1,-1.5,-4.9,-1],[-4.7,-1.5,-4.6,-1],[-3.9,-1.5,-3.7,-1],
    [-3.5,-1.5,-3.4,-1],[-3.2,-1.5,-3.1,-1],[-2.9,-1.5,-2.8,-1],[-2.6,-1.5,-2.5,-1],[-2.3,-1.5,-2.2,0],[2.5,-1.5,2.6,-1],[2.8,-1.5,2.9,-1],
    [3.1,-1.5,3.2,-1],[3.4,-1.5,3.5,-1],[3.7,-1.5,3.8,-1],[3.9,-1.5,4,-1],[4.7,-1.5,4.8,-1],[4.9,-1.5,5.1,-1],[5.2,-1.5,5.4,-1],[5.5,-1.5,5.8,-1],
    [-6.5,-1.4,-6.4,-1.1],[-5.5,-1.4,-5.4,-1],[-5.2,-1.4,-5.1,-1],[-4.9,-1.4,-4.7,-1],[-3.7,-1.4,-3.5,-1],[-3.4,-1.4,-3.2,-1],[-3.1,-1.4,-2.9,-1],
    [-2.8,-1.4,-2.6,-1],[-2.5,-1.4,-2.3,0],[-1.4,-1.4,-1.3,-1.2],[1.5,-1.4,1.6,-1.2],[2.4,-1.4,2.5,-1],[2.6,-1.4,2.8,-1],[2.9,-1.4,3.1,-1],
    [3.2,-1.4,3.4,-1],[3.5,-1.4,3.7,-1],[3.8,-1.4,3.9,-1],[4.8,-1.4,4.9,-1],[5.1,-1.4,5.2,-1],[5.4,-1.4,5.5,-1],[6.5,-1.4,6.6,-1.1],
    [-6.1,-0.9,-5.9,-0.8],[-4.3,-0.9,-4.1,-0.8],[4.3,-0.9,4.5,-0.8],[6,-0.9,6.2,-0.8]
  ];
