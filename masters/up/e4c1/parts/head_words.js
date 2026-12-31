  const DATA = {
    id: 1,
    episode: 4,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Master I Did Not Know',
    cardLabel: 'Chapter 1',
    cardTitle: 'The Master I Did Not Know',
    brief: 'Your own shop, and a question about its future. A dealer says he knows a master in Thailand. Nobody knows anything else about him.',
    prompt: 'The rain has stopped. He is waiting for you.',
    /* Master Z's own trial, 5.1, verbatim (docs/source/mztrial-episodes.md): the four options, their verdicts and their
       lessons; the deltas are the trial's ×3, as in episode 3 (§2.2 9) */
    choices: [
      { k: 'A', text: 'Observe quietly before reacting',
        d: { sanity: -3, awareness: 9, wisdom: 12 }, verdict: 'good',
        say: 'I kept what I saw as what I saw, and didn\'t decide what it meant.',
        teach: 'Observe before concluding. Unusual does not automatically mean understood. Careful observation gave you more detail without forcing an interpretation.' },
      { k: 'B', text: 'Ask directly about what you notice',
        d: { sanity: -3, awareness: 6, wisdom: 6 }, verdict: 'bad',
        say: 'I asked to understand. I showed more than I learned.',
        teach: 'Questions can gather context, but reveal only what is necessary. The answer gave you context — and you showed a stranger what you can perceive.' },
      { k: 'C', text: 'Assume the master is dangerous',
        d: { sanity: -6, awareness: 3, wisdom: -9 }, verdict: 'worst', critical: true,
        say: 'Fear made up my mind before I knew anything at all.',
        teach: 'Suspicion can justify caution, but it is not proof. Your certainty moved ahead of the evidence.' },
      { k: 'D', text: 'Leave without getting more involved',
        d: { sanity: 3, awareness: 6, wisdom: 15 }, verdict: 'best',
        say: 'I knew when to leave. Understanding could wait.',
        teach: 'Knowing when to leave can be wisdom. You avoided unnecessary exposure, and kept what you saw for later.' }
    ],
    /* S1·11's own lesson, its first half (the choosing; the "be especially careful" half is chapter 2's) — the case
       file's words, trimmed (§2.3 Q7); no Pali tag */
    /* (v30.0, R91: the Pali line under the card his pick; SN 3.11 read at its source, docs/V30.0-E5C2-PLAN.md §9.2) */
    core: 'Do not choose a spiritual master simply because somebody calls them a master. Ask the ordinary questions you would ask about anyone you are about to trust: who are they, what is their character, and who can genuinely vouch for them? Spiritual knowledge and good character are not automatically the same thing, and the title alone tells you nothing about the second one.<br><i>Na vissase ittaradassanena — "do not trust at first sight" (SN 3.11).</i>',

    /* units metres, y up. WORLD C (x 0): the yard x −16…14, z −13…8, the gate at z 8 on the lane (x 0), the road
       across the paddies at z 21. WORLD R (x +250): the room x −2.5…2.5, z −2…2 (local). WORLD S (x −250) and WORLD T
       (x −500) are seen only in films. Play begins beside the pickup outside the gate, facing in. */
    spawn:     { x: -0.6, y: 1.62, z: 12.6, rot: 0 },
    shrine:    { x: 7.9, z: -6.2 },           // the engine's anchor (ghost: null): the receiving room's door
    ghostHome: { x: 7.9, z: -6.2 },
    bounds:    { minX: -62, maxX: 262, minZ: -22, maxZ: 30 },

    /* NO HAUNTING (the eleventh leak): the chapter frightens with stillness, and nothing hunts him */
    ghost: null,
    fireLight: null,
    daylight: YARD0,

    /* the first master is his own (§2.1 2); every other person was a PLACEHOLDER until Chad's model landed
       (docs/E4-MODELS.md), declared in `reuse` and `placeholders` so the FRESH check named it on every run */
    /* (v24.9, Chad's call: the yard is straight in — Khun Joy, Uncle Lim and Ta Sombat left the chapter with the queue,
       and with them `e4lim`, `sitwomantalk` and `encik`) */
    /* (v24.15, Chad's models: Pong, Pa Noi, the woman at the stall and the presence are his own — `e4pong` and `e4noi`
       are his files under the stand-ins' keys, `e4stall` replaces `e4joy`, and `e4ghost`, his old woman, replaces episode
       1's `granny`; nothing in the chapter is a stand-in for a person any more) */
    assets: ['firstmaster', 'ponghf', 'e4c1faces', 'fmshadow', 'e4sky', 'e4pong', 'e4noi', 'e4stall', 'e4ghost', 'e4dog', 'e4palm1', 'e4palm2', 'e4palm1far', 'e4palm2far', 'e4banana', 'e4buddha', 'e4ghostjar', 'e4pickup', 'e4nangkwak', 'e4phrangan', 'e4takrut', 'e4phayant',
             'e4bamboo', 'e4takhian', 'e4raintree', 'e4mango', 'e4raintreehd', 'e4mangohd', 'e4buffalo', 'e4sandalsa', 'e4sandalsb', 'e4rahu', 'e4sedan', 'e4truck', 'e4suv', 'e4sedanfar', 'e4truckfar', 'e4suvfar', 'e4moto',
             'e4seat', 'owner', 'sitman', 'sitclap', 'sitshout',
             'e4somdej', 'e4khunpaen', 'e4rian', 'e4pidta', 'e4jatukham', 'e4kring', 'e4meedmor', 'e4bucha', 'e4takrutsm', 'filmlaptop',
             'e4kuman', 'e4ngang', 'e4tani', 'e4phraioil', 'e4phraitab', 'e4praicase', 'e4tanitab',
             'staffman', 'sitwoman', 'wifewalk', 'sitangry', 'fatherwalk'],
    /* (v24.21) the taxi uncle at the wheel stands in until Chad's model (docs/E4-MODELS.md) */
    /* (v24.22) his laptop is HIS: the one his dashcam orders climbed on in episode 3 chapter 1's film (Chad's model), now
       keeping his shop's sales (Chad: "why he is recording sales on paper? It makes no sense. It should be on laptop") */
    reuse: { owner: "the taxi uncle at the wheel in the coda — chapter 3's amulet-shop owner, an older Chinese man, wearing the role until Chad's model (docs/E4-MODELS.md)",
             filmlaptop: "his own laptop — the one his dashcam business's orders climbed on in episode 3 chapter 1's film — on his shop's counter now, keeping its sales",
             /* (v24.35) people at the coffee shops' tables the taxi passes in the coda, each a still a few metres off through the
                rain, never close (seatSitters) */
             sitman: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man from the tentage, at rest",
             sitclap: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man, at rest",
             sitshout: "a man at a coffee shop's table, seen from the taxi in the coda — episode 1 chapter 3's seated man, at the first frame of his take",
             /* (v24.37) the mall open round his shop (Chad: "Why are other stores also closed. Why not show real people walking
                past the shop etc."): the people walking past it and the goldsmith's man across the corridor, each a few metres
                off and seen for a few seconds */
             staffman: "the goldsmith's man behind his counter across the corridor from his shop, seen through its open front in the opening film — episode 3 chapter 3's staff man, in a red shop shirt",
             sitwoman: "a woman walking past his shop as he opens it in the opening film, and back the other way while nothing sells — episode 3 chapter 3's wife, on her own walk",
             wifewalk: "her walk, the clip alone (episode 3 chapter 3's)",
             sitangry: "a man walking past his shop, seen from behind his counter in the opening film, and again as he opens it in the coda — episode 3 chapter 3's father, on his own walk" },
    placeholders: {},
    items: [],

    musicVol: 0,
    /* the beds (§9.3), every one at 0 here: mixBeds sets each by the world he is in, the hour and the storm (masters/
       v24.0/make.sh: looped by hand, levelled by RMS) */
    /* (CP13: the taxi's bed went — nothing ever raised it, and its 28.5 s of stereo was decoded at the start of play for
       nothing; the coda cues the taxi as a one-shot) */
    /* (v24.34, Chad: "a serious lack of background music, ambient music, mood music, not just in gameplay, but all the
       cutscenes") and the two pieces of music play has now, looped by hand: the yard's (khaen and phin) and the room's
       (a reed and violas, close and uneasy) — mixBeds sets them by the world and the phase like every other bed */
    /* (v29.1, R112, Chad: "replace the thai background music with something creepier even before entering the house. From
       the outside the creepy music should already start.") the yard's music is a dark one now (`w4yardmus`, its khaen and
       phin let go: masters/v29.1/make.sh), and the stilt house's luk thung radio is no longer heard in the yard (its bed
       went; Pong's pickup radio in the opening film is the same file, and stays) */
    ambience: { beds: [['w4yard', 0], ['w4paddy', 0], ['w4roomtone', 0], ['w4rainl', 0], ['w4rainh', 0], ['w4after', 0],
                       ['w4yardmus', 0], ['w4roommus', 0]] },
    voiceLine: null,

    words: {
      approach: '',                          // no floating label (v12.5): the orders name what to do
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'E to choose what you do',
      interactTouch: 'Tap to choose what you do',
      actLine: 'Press E to choose what you do',
      actLineTouch: 'Tap to choose what you do',
      // PLAY I · the yard (§4.2; v24.9 — straight in, Chad's call): the orders, and the one question at the door
      objFollow: 'Follow Pong into the samnak',
      objGoIn: 'Go in',
      hotPong: 'Ask Pong',
      hotTree: 'The dresses on the tree',
      hotDoor: 'The receiving room',
      // THE STOCK BOOK in endings A and D: what he found, in his own hand (v24.9: no page is written in play — the
      // book is built from what he did, bookEntries)
      ledWho: 'Who is he?',
      ledSaw: 'What I saw',
      ledPongF: 'Pong had never been here either. His cousin knows him.',
      ledSmokeF: 'The smoke leaned toward the covered jar, against the fan.',
      ledClothF: 'The cloth over the jar moved.',
      ledShadowF: 'His shadow moved after he did.',
      ledHerF: 'I glimpsed someone behind him. When I looked, no one was there.',
      // PLAY II · the reading (§4.3)
      objKneel: 'Kneel on the mat',
      hotMat: 'Kneel',
      chooseLabel: 'Take one',
      chooseTitle: 'For your shop',
      objOffer: 'Set your offering on the tray',
      hotOffer: 'Set down your offering',
      // v24.24 · THE MASTER'S WORDS, SUBTITLED: what he says in Thai, in English at the foot of the screen while he says it
      // (Chad, 1 Nov 2026: "subtitles for everything that the black ajahn says, subtitles in english while he speaks thai")
      subHello: 'Hello... sit, sit. Make yourself comfortable.',
      subShop: 'What kind of shop do you have?',
      subGood: 'Good, good... an amulet shop. You make merit and earn a living at the same time.',
      subHm: 'Mm...',
      subRead1: 'His shop is a good place... but it is still new.',
      subRead2: 'People don\'t know it yet, so money comes slowly —',
      subRead3: 'like a new well: you wait for the water to seep in.',
      subRead4: 'If he wants it to come faster, I can help...',
      subRead5: '...but he must make merit often too, and keep his mind calm.',
      subItems: 'Choose whichever piece you like. Please, don\'t be shy.',
      subAnu: 'Thank you.',             // (v24.25, Chad: not anumodana — "that can only be said by a monk")
      subEyes: 'You may close your eyes. Relax.',
      subBlessA: 'May your trade go well. May you prosper.',
      subAbye: 'Go well, come back well.',
      subB1: 'That one has been in this house longer than me... not many people see them.',
      subB2: 'Who taught him?',
      subB3: 'If he wants to learn, come back. I can teach him to use it.',
      subC1: 'Oh... it\'s all right, it\'s all right.',
      subC2: 'It\'s still slippery outside. Go carefully.',
      subD1: 'Of course, of course. No problem. As you like.',
      // PLAY III · the work (§4.4): the four signs (v24.24: the chant is whispered, and has no words on screen — Chad:
      // "Except for his creepy chanting, that part will not have any subtitles")
      objWatch: 'Watch closely · {n}/4',
      lookSmoke: 'The smoke',
      lookCloth: 'The red cloth',
      lookShadow: 'His shadow on the wall',
      lookHer: 'The doorway',
      // (PLAY IV · the storm is watched since v24.12 — its game, WHAT CHANGED?, its two words and its three card notes are gone)
      // the card's What you did (§4.9)
      noteAsked: 'You asked who he was. Nobody knew.',
      noteNeverAsked: 'You never asked who he was.',
      // (v29.1, R112) the piece is a Phra Ngan; its id stays 'nangkwak', so a save carrying it keeps it
      note_nangkwak: 'You took a Phra Ngan for the shop.',
      note_takrut: 'You took a takrut for the shop.',
      note_phayant: 'You took a pha yant for the shop.',
      // the opening film's message (§4.0 O4): the chat over the picture, and his phone's lock screen
      phonePong: 'Pong',
      phonePongSub: 'Amulets · Bangkok',
      phoneTyping: 'typing…',
      phoneNow: 'now',
      chat1: 'Brother!! Come Thailand. I bring you see one Ajahn. Very strong for business 🙏',
      chat2: 'Who is he?',
      chat3: 'Very famous. Trust me.',
      // the coda's last image in ending B (§4.8 K3): the master's message on his phone
      phoneAjahn: 'Ajahn',
      phoneAjahnMsg: 'Sawasdee krap',
      phoneAjahnMsg2: 'May your shop do well.',
      // the endings (§4.7): the line he writes in the back of his book (A, D)
      endAline: 'I don\'t know what I saw.',
      endDline: 'Some things I don\'t need to understand today.'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'q1'
  };

  /* every line's length — MEASURED from its recorded take (CP11; ten re-said at CP13), the registry carrying the same
     numbers; the line queue books its window by it, so a voice never starts over another. The names are QUOTED on
     purpose: build.py gives a sound to a chapter's own pack only when the chapter names it in quotes (v21.1). Written
     from the registry by masters/v24.0/script/secs.py. */
  /* SECS BEGIN */
