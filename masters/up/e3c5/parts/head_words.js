  const DATA = {
    id: 5,
    episode: 3,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Children On My Altar',
    cardLabel: 'Chapter 5',
    cardTitle: 'The Children On My Altar',
    brief: 'Months into your search, the amulet shop owner at Golden Mile asks you to come by after closing. He has three Kumanthong he wants you to meet, and taking them in would be a promise for life.',
    prompt: 'Almost three in the morning. The three are quiet again. You know now what each of them never had, and you promised to look after them for life. What do you do?',
    /* four different KINDS of answer (v21.30; §4.7): to stay inside them, to tell the world, to keep them for what
       they give, to keep caring with his own door shut */
    choices: [
      { k: 'A', text: 'Open yourself to them again — and stay as long as they want.',
        d: { sanity: -18, awareness: -9, wisdom: -27 }, verdict: 'worst', critical: true,
        say: 'I promised to look after them. In the end, there was no one left to do it.',
        /* (CP13, §2.3 14: the case file's balance, said of every spirit and as the old belief — "Kumanthong are regarded
           as Yin" read as the very misconception the chapter clears, and the Yin of chapter 4's shop) */
        teach: 'Loving them is not becoming them. The old belief holds that a spirit is Yin and a living person Yang: even with no ill intent on either side, immersing yourself in them again and again wears away your own balance. Once you are lost, the care and the merit you promised them stop.' },
      { k: 'B', text: 'Post it all on the amulet forum — let everyone know it\'s real.',
        d: { sanity: -9, awareness: 6, wisdom: -12 }, verdict: 'bad',
        say: 'They were children, not a horror story. I showed strangers the way in.',
        /* (CP13, the words lens: its first sentence was the card line's own, and "take one in" had no noun) */
        teach: 'You do not need possession, trance or dramatic manifestations to prove a spiritual connection. Told as a thrill, a dangerous experiment becomes an invitation: strangers try it, or take a Kumanthong home, without knowing what caring for one asks of them.' },
      { k: 'C', text: 'Talk to them every day — and wish for everything you want.',
        d: { sanity: -15, awareness: -6, wisdom: -18 }, verdict: 'bad',
        say: 'Every gift came with a wish. I only kept asking.',   // (v24.3, L6-9: re-said — he gave MORE each night, a wish under each)
        teach: 'Do not be driven by greed. Kumanthong taken in with compassion are kept first for their sake; whatever help they give is a gift, not a wage, and the ones from a temple are believed never to help with anything wrong. If you keep them for wealth, care turns into a bargain in which the wanting never stops.' },
      { k: 'D', text: 'Keep caring for them — but never open yourself to them again.',
        d: { sanity: 15, awareness: 24, wisdom: 30 }, verdict: 'best',
        say: 'I kept my promise every day, and I kept my own door shut.',
        teach: 'This is loving kindness: you care for them every day, you make merit in their names, and you ask for nothing back, for as long as you live. That merit, it is believed, is what helps them on toward a better birth. Treat the tradition with respect, and stay in control of yourself.' }
    ],
    /* Chad's purpose first, then S1·10's own lesson; the second person; no Pali tag (§2.3 9); its beliefs said as
       beliefs (§2.7) */
    /* (CP13, the words lens: "Kept well, they are kept" said kept twice, and a child was "it") */
    /* (v30.0, R91: the Pali line under the card his pick, the verse ending D already chants; docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'Kumanthong given a home at a temple are not the trapped, blood-fed spirits of frightening stories. They are kept out of compassion: children with nowhere to go, believed to help a kind keeper a little and to be carried toward a better birth by the merit made for them. Never keep one for greed or ask one for anything wrong. Take one in only if you can care for him, and make merit for him, for life — and never invite one to enter or take control of you.<br><i>Mettā — "bhūtā vā sambhavesī vā, sabbe sattā bhavantu sukhitattā": born or still seeking birth, may all beings be happy at heart (Karaṇīya Mettā Sutta, Sn 1.8).</i>',

    /* units metres, y up. WORLD R (x 0): the room x −1.6…1.6, z −1.8 (the desk wall) … 1.8 (the door wall), the
       window and the altar on the right wall (x 1.6). WORLD S (x +250): chapter 4's World H by its own numbers under
       a group offset — the shop x −4.5…4.5, z −7…0, the corridor z 0…5, the owner's counter along x 2.9…3.5.
       WORLD M (x −250): seen only in films. Play begins at the counter's front, facing the owner (rev 4). */
    spawn:     { x: 250 + 2.30, y: 1.62, z: -2.45, rot: -Math.PI / 2 },
    shrine:    { x: 1.41, z: 0.40 },          // the engine's anchor (ghost: null): the altar under the window
    ghostHome: { x: 1.41, z: 0.40 },
    bounds:    { minX: -262, maxX: 262, minZ: -10, maxZ: 8 },

    /* NO HAUNTING (the eleventh leak): nothing hunts him — he opens the door himself */
    ghost: null,
    fireLight: null,
    daylight: SHOP_EVE,                      // the world the chapter begins in; the room's NIGHT is a tween away

    /* the three kumanthong (CP1: one file each, a near and a far level over the same vertices); CP4 and CP5 add the
       room's and the shop's, and the temple's */
    assets: ['kumanred', 'kumanshy', 'kumanlittle', 'thaikit', 'buddhahd', 'buddhalod', 'slipper',   // (the room: the kit's fan, rug, fern and garlands; the shelf's small Buddha; his slippers)
             /* World S (CP5): chapter 3's shop by its own models (chapter 4's World H), its owner, and the old masters */
             'altarrow', 'altarrowfar', 'amushelf', 'traynear', 'trayfar', 'lersimask', 'owner', 'ownerhf', 'e3c5faces',
             'mstr_lpthuad', 'mstr_lptimpray', 'mstr_somdejtoh', 'mstr_lptimbench', 'mstr_achanmun', 'mstr_lpphiboon',
             /* World M (CP5): chapter 4's temple by its own models — Chad's monk and the estate's block beyond its wall */
             'monkshop', 'hdb'],
    items: [],

    musicVol: 0,
    /* the beds (CP11, §9.3), mixed every frame by mixBeds: World S's air and the corridor after hours; World R's night,
       its fan (the fourth value its rate, the fan's own speed), 3 a.m., the morning at the window and the little one's
       water; and the two pieces of music that loop under play — the offerings' khim and the question's held tone.
       v24.3 (the sound buff, masters/v24.2/make.sh): the shop after closing under the counter's air; the counter's own music
       (v24.5: the music box playing on at the counter is the chapter's own loop now, loopAt — begun on the lid); the offerings' second loop
       from the incense on; the decision's; COME BACK's climb; the heartbeat under a yield; World M at night (film M) and
       at first light (ending D); the grey afternoon (A and C) */
    ambience: { beds: [['k5shopair', 0], ['k5mall', 0], ['k5nightbed', 0], ['k5fan', 0, 0, 1], ['k5deep', 0], ['k5dawnbed', 0],
                       ['k5under', 0], ['k5care', 0], ['k5night', 0],
                       ['k5shopnight', 0], ['k5counter', 0], ['k5care2', 0], ['k5decide', 0],
                       ['k5climbloop', 0], ['k5heart', 0], ['k5templenight', 0], ['k5court', 0], ['k5day', 0]] },
    voiceLine: null,


    words: {
      approach: '',                          // no floating label (v12.5): the orders name what to do
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      /* ENDING D's verse, as the water is poured (v24.7: the Karaṇīya Mettā Sutta's — for beings seen and unseen, near and
         far, born and seeking birth, which is what the three are; Thanissaro Bhikkhu's words, A Chanting Guide) */
      metta1: 'Diṭṭhā vā ye ca adiṭṭhā,',
      metta1en: 'Seen & unseen,',
      metta2: 'Ye ca dūre vasanti avidūre,',
      metta2en: 'living near & far,',
      metta3: 'Bhūtā vā sambhavesī vā,',
      metta3en: 'born & seeking birth:',
      metta4: 'Sabbe sattā bhavantu sukhitattā.',
      metta4en: 'May all beings be happy at heart.',
      // THE COUNTER (rev 4)
      objLookBundle: 'Look at what he has brought out',
      objMeet: 'Meet each of them · {n}/3',
      objCard: 'Read his card',
      objPromise: 'Give him your promise',
      objTake: 'Take them home',
      hotBundle: 'What he has brought out',
      hotRed: 'The red one',
      hotShy: 'The shy one',
      hotLittle: 'The little one',
      hotCard: 'His card',
      hotPromise: 'I promise',
      hotBag: 'Take them home',
      /* his card (§2.5 3), line by line as he wrote it — the card is DRAWN from these (CARD_LAYOUT), so a change here is
         a change on the card in his room and on his glass alike */
      card1: 'AS THEIR LUANG PHOR TAUGHT.',
      card2: 'EVERY NIGHT —',
      card3: 'fresh water, never let it run dry',
      card4: 'a sweet drink each',
      card5: 'one stick each',
      card6: 'wind the box',
      card7: 'talk to them kindly',
      card8: 'EVERY BUDDHA DAY —',
      card9: 'make merit in their names',
      card10: 'NEVER for greed.',
      card11: 'NEVER ask them for anything wrong.',
      card12: 'FOR AS LONG AS YOU LIVE —',
      card13: 'and if one day you truly cannot,',
      card14: 'bring them back. Never leave them.',
      // THE ROOM
      objSit: 'Sit with them',
      hotMat: 'Sit with them',
      /* PLAY I · the offerings (CP6, §4.2) */
      /* (v24.2, L6-1: one order for the water and one for the drinks — "Give them water, then drinks · 0/3" came back
         unchanged once the water was poured, after an OBJECTIVE COMPLETE, and read as the water not having counted:
         Chad, "stuck at the water offering") */
      objWater: 'Give them their water',
      /* (v24.7, Chad: "it is not very clear that the player must turn his back to face the computer table" — the two orders
         done at the desk name it, and a waypoint stands on the thing there: deskMark) */
      /* (v29.1, R112, Chad: "Streamline it so that each action is only clicked or done once, and each action once done will
         show the player doing it for all three kumans anyway. So one click = 3 kumans all done, but still show the player
         doing it one by one for all 3.") one order for the three drinks, one to give them, one for the sticks: no counts */
      objDrinks: 'Make their drinks at the desk',
      objGiveDrinks: 'Give them their drinks',
      objIncense: 'Light their incense at the desk',
      objSticks: 'Give each one his stick',                  // (v24.2, L6-5: "stick", as the badge, his line and the card say; v29.1: no count)
      hotJug: 'Their water',
      hotDrinks: 'Their drinks',
      hotPlace: 'Give them their drinks',
      hotPacket: 'Their incense',
      hotBowl: 'Their sticks',
      briefCapTitle: 'His drink',
      briefCap: 'Twist the cap off gently: circle your finger slowly around it. Then slide the straw in, and bend it to him.',
      briefCapKey: 'Twist the cap off gently: hold the mouse button and drag slowly in a circle around it, or hold E. Then slide the straw in, and bend it to him.',
      craftCap: 'Twist the cap off',
      craftStraw: 'Slide the straw in',
      craftBend: 'Bend the straw to him',
      craftWater: 'Hold to pour their water',
      craftWind: 'Wind the box',
      titleBox: 'The music box',
      noteCare: 'You prepared their drinks with care.',
      /* PLAY II · the question and the openings (CP7, §4.3–§4.6) */
      objOpenRed: 'Open yourself to the red one',
      objOpenShy: 'Open yourself to the shy one',
      objOpenLittle: 'Open yourself to the little one',
      objSitAgain: 'Sit with them',
      hotOpen: 'Open yourself',
      briefYield: 'Press and hold. Let your mind loosen.',
      briefYieldKey: 'Hold the mouse button, E or Space. Let your mind loosen.',
      craftStamp: 'Stamp!',
      titleStamp: 'Stamp with him'
      /* (v24.7: the incense's three steps, PEEK-A-BOO's and COME BACK's words went with their minigames — Chad: "no need to
         have that minigame", three times; the lighting, the peek and the climb play by themselves) */
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'z5'
  };

  /* every line's length, measured off its shipped take (CP11; the registry carries the same numbers); the line
     queue books its window by it, so a voice never starts over another. The names are QUOTED on purpose: build.py
     gives a sound to a chapter's own pack only when the chapter names it in quotes (v21.1) */
