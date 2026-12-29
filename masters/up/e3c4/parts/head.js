/* Episode 3 · Chapter 4 · "The Pieces That Answered"
   ---------------------------------------------------------------------------
   THE FOURTH CHAPTER OF CASE FILE 3, "How It All Began" — S1·09, "When I
   Started Seeking Answers". A period of trying to understand what was
   happening to him: a Yin amulet of a young woman who died tragically —
   numbness up the arm, then an intense cold — put down with "I will not
   bring you home, but I will make merits under your name", and merit made
   for her at a temple; a Hanuman amulet at another shop — a roar in the
   mind, an urge for something to come in — let go at once, and the shop
   left in a hurry; and a shop owner he visited often, who noticed the
   sensitivity and handed him pieces to hold, "Lersi, Hanuman, all sorts",
   and every time he let his mind open, something seemed to respond.

   THE EPISODE'S AXIS IS CONTROL. Chapter 1 was ASKING, chapter 2 HANDS,
   chapter 3 VOICE. This is OPENING: he learns he can open the door himself,
   and does — once without choosing, once he lets go in time, and then three
   times on purpose, each answer staying behind him.

   THREE SHOPS (Chad, 23 Oct 2026: "Every amulet should be in a different
   shop, but the hanuman one can be the same shop that was in ep 3 chp 3. The
   other amulets should be totally different shops with totally different
   interior. The yin one should be an eerie looking shop with eerie sounding
   music, and the whole experience needs to be scary, haunting, eerie and
   dramatic"):
   - WORLD Y, x 0: the Yin shop, at the far end of an old mall's top floor.
   - WORLD H, x +250: chapter 3's shop at Golden Mile, an ordinary afternoon.
   - WORLD T, x −250: an old Chinatown shophouse of antiques and amulets.
   The far plane is 160 m (v8.9): none is ever drawn from another. Between Y
   and H, a film (`kit.film('merit')`): the temple, the envelope, kruat nam.
   Between H and T, the run out of the mall (`kit.film('runout')`).

   docs/V22.0-E3C4-PLAN.md is the build's memory, checkpoint by checkpoint. */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 4,
    episode: 3,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Pieces That Answered',
    cardLabel: 'Chapter 4',
    cardTitle: 'The Pieces That Answered',
    brief: 'You go looking for answers in amulet shops. Look around, listen to the people who keep them, and notice what you are doing each time you pick one up.',
    prompt: 'The owner has unwrapped one more piece — one even he cannot name. What do you do?',
    /* four different KINDS of answer (v21.30): surrender, possession alone, withdrawal, guidance */
    choices: [
      { k: 'A', text: 'Take it, and open yourself — see what comes.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I opened the door to prove it was there. It came in.',
        teach: 'Opening yourself to an unknown piece is the one experiment you cannot take back. Curiosity is not a reason to surrender control.' },
      { k: 'B', text: 'Buy it, and try it at home on your own.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'I brought it home, and broke the promise I made to her.',
        teach: 'Testing in private is still testing — and buying it carried something no one could name into your own home.' },
      { k: 'C', text: 'Put it down, thank him, and go.',
        d: { sanity: 9, awareness: 12, wisdom: 15 }, verdict: 'good',
        say: 'I put it down. I still didn\'t understand.',
        teach: 'Stopping is wise. But putting it down is only half of it: what you were doing still needs a proper answer.' },
      { k: 'D', text: 'Refuse to test it, and ask him who could teach you properly.',
        d: { sanity: 15, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I stopped testing, and asked for a teacher.',
        teach: 'Discernment, respect and proper guidance. You do not need to invite something in just to prove that something is there.' }
    ],
    /* S1·09's own lesson, in the second person and short (the v21.8 shape); no Pali tag (THE LESSON LINE) */
    core: 'Never deliberately test spiritual items by opening yourself up to see what comes in. Without proper knowledge and guidance you cannot be certain what you are experiencing — the danger is not the object, but surrendering control to something you cannot identify. You do not need to invite something in just to prove that something is there.',

    /* units metres, y up. WORLD Y (x 0): the Yin shop's inner faces x −2.4…2.4,
       z −8 (its back) … 0 (its door onto the corridor); the corridor z 0…5.
       WORLD H (x +250): chapter 3's shop, its own numbers under a group offset.
       WORLD T (x −250): the shophouse, z −9 … 0, the five-foot way z 0…2.2. */
    spawn:     { x: 0.25, y: 1.62, z: -0.95, rot: 0 },
    shrine:    { x: 1.3, z: -2.4 },          // the engine's anchor: the Yin shop's counter (ghost: null)
    ghostHome: { x: 1.3, z: -2.4 },
    bounds:    { minX: -262, maxX: 266, minZ: -11, maxZ: 6 },

    /* NO HAUNTING (the eleventh leak): nothing hunts him here — the pieces answer */
    ghost: null,

    /* WORLD Y's light: an ordinary shop on an old mall's top floor one
       afternoon — the ceiling's tubes on, the warmth of the wood and the
       altar's red bulb. CP5a, Chad: "No shop will deliberately make itself
       dark and rundown, it makes no sense" and "it doesn't have to be
       rundown ... This world is not binary": not a showroom either. What is
       eerie here is what the shop SELLS. The cold, the Hanuman's gold and
       the tray's presences are tweens away from the three worlds' own
       (kit.daylight) */
    daylight: {
      stops: [[0.00, '#3c3a37'], [0.30, '#34322f'], [0.60, '#2c2a28'], [1.00, '#242220']],
      bg: 0x242220,
      fog: [0x2c2926, 0.010],
      hemi: [0xf6f2ea, 0x4a3e34, 0.78],
      key: [0xfff4e4, 0.58, 1, 6, 2],
      fill: [0xffd6c0, 0.24],
      stars: 0, moon: 0,
      sun: 0, clouds: 0,
      vmHemi: [0xf6f2ea, 0x4a3e34, 0.9],
      vmKey: [0xfff4e4, 0.66]
    },

    assets: ['yinkeeper', 'yinghost', 'yinptg', 'yingirl', 'yinamulet', 'yinamuletlod', 'yinshelf', 'yinshelflod', 'yinskull',
             /* the merit film's temple (CP6): chapter 3's monk, Chad's Buddha, the Thai kit, the estate's block */
             'monkshop', 'buddhahd', 'buddhalod', 'thaikit', 'hdb',
             /* World H (CP7): chapter 3's shop by its own models (an asset is shared by key; its code is copied), CHAD'S
                Hanuman amulet on the owner's stand, the shop's people and the corridor's shopper, and the Hanuman he sees */
             'altarrow', 'altarrowfar', 'amushelf', 'traynear', 'trayfar', 'lersimask', 'hanuamulet', 'hanuamuletlod',
             'mstr_lpthuad', 'mstr_lptimpray', 'mstr_somdejtoh', 'mstr_lptimbench', 'mstr_achanmun', 'mstr_lpphiboon',
             'ownerhf', 'e3c4faces', 'owner', 'staffman', 'granny', 'botak', 'admintee', 'hanuman',
             /* World T (CP8): the street's parked cars, CHAD'S lersi amulet, his Thao Wessuwan as the tray's second piece,
                his naga coiled inside the third, the crystal ball (v22.1) — and the presences they call — the towkay */
             'cars', 'lersiamulet', 'lersiamuletlod', 'wessred', 'naga', 'towkay',
             /* the opening film (CP10): his desk at night in e3c1's office, Chad's Mersus Office */
             'filmoffice'],
    items: [],

    musicVol: 0,
    /* the beds, mixed every frame by where he is (mixBedsY): the cassette on the counter's shelf playing HER (its
       volume by distance, its pan by bearing, its RATE — the fourth value, main.js's loopRate — sagging with the
       cold and running down to a stop when he sets her down), the drone under the shop, the dead floor outside */
    ambience: { beds: [['y4song', 0, 0, 1], ['y4dread', 0], ['y4mall', 0], ['m4dusk', 0],   // m4dusk: the merit film's evening (mixBedsM)
                       /* CP7 · the Hanuman shop (mixBedsH): chapter 3's air, corridor, mall and radio, its own copies (h4*, the
                          v4.2 split) — the radio's third value its pan */
                       ['h4air', 0], ['h4walla', 0], ['h4mall', 0], ['h4radio', 0, 0],
                       /* CP8 · the tray shop (mixBedsT): the street through the open front (its third value its pan), the ceiling
                          fans, the forest under the Lersi, the water under the naga, and the music under the pieces */
                       ['x4street', 0, 0], ['x4fan', 0], ['x4forest', 0], ['x4water', 0], ['x4tension', 0],
                       /* CP9 · the endings (mixBedsE): the street at dusk and in the evening, his room at night */
                       ['x4dusk', 0], ['x4room', 0]] },
    voiceLine: null,

    words: {
      approach: '',
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      // THE YIN SHOP
      objLook: 'Look around the shop · {n}/3',
      objKeeper: 'Talk to the shopkeeper',
      objPick: 'Pick up the amulet',
      objLeave: 'Leave the shop',
      lookBottles: 'The bottles of oil',
      lookPhotos: 'The paintings on the wall',
      lookAltar: 'The small altar',
      hotKeeper: 'Talk to the shopkeeper',
      hotLocket: 'Pick up the amulet',
      evSteady: 'Steady',
      evSteadyBrief: 'Your hand is shaking. Keep her steady, and set her down gently: drag to hold the amulet inside the ring.',
      presenceCold: 'It is so cold.',
      presenceWarn: 'Sanity drops while the cold holds you.',     // (v22.3, L7-1: the engine's fallback ordered action he cannot take)
      noteSteady: 'Knew your energy was not compatible with hers, and set her down gently, with respect.',
      noteSlip: 'Let her slip from your hand.',
      noteMerit: 'Promised to make merit in her name, and did.',
      // THE MERIT FILM — the Yathā vārivahā verse in its four lines as the monk chants them, each over what it means
      // (Thanissaro Bhikkhu, A Chanting Guide, the Anumodanā: dhammatalks.org/books/ChantingGuide/Section0077.html)
      yatha1: 'Yathā vārivahā pūrā',
      yatha1en: 'Just as rivers full of water',
      yatha2: 'Paripūrenti sāgaraṁ,',
      yatha2en: 'fill the ocean full,',
      yatha3: 'Evam-eva ito dinnaṁ',
      yatha3en: 'even so does that here given',
      yatha4: 'Petānaṁ upakappati.',
      yatha4en: 'benefit the dead (the hungry ghosts).',
      // THE HANUMAN SHOP
      objOwner: 'See what the owner has for you',
      objHanuman: 'Pick up the Hanuman',
      hotOwner: 'Talk to the owner',
      hotHanuman: 'Pick up the Hanuman',
      evLetGo: 'Let go',
      evLetGoBrief: 'Something wants to come in. When the roar breaks, let go of it at once: wait for LET GO, then tap it (or click it).',
      evLetGoWait: 'Hold…',
      evLetGoGo: 'LET GO',
      noteLetGo: 'Let go of the Hanuman piece at once.',
      noteLetGoLater: 'Let go of the Hanuman piece, in the end.',
      noteLate: 'Held on to the Hanuman piece too long.',
      noteEarly: 'Tried to let go of the Hanuman piece too soon.',
      // THE TRAY SHOP
      objSit: 'Sit at the counter',
      objPieces: 'Hold the pieces · {n}/3',
      hotStool: 'Sit at the counter',
      hotLersi: 'Hold the Lersi',
      hotWess: 'Hold the Thao Wessuwan',
      hotNaga: 'Hold the naga crystal ball',
      notePieces: 'Let your mind open to three pieces, one after another.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'z4'
  };

  /* every line's measured length (ffprobe of the shipped take, masters/v22.0/secs.json) — the line queue books its
     window by it, so a voice never starts over another. The names are QUOTED on purpose: build.py gives a sound to a
     chapter's own pack only when the chapter names it in quotes, and a line it cannot attribute goes to the SHARED
     pack every player downloads at boot (measured: unquoted, the shared Opus pack grew 5.35 -> 7.29 MB) */
