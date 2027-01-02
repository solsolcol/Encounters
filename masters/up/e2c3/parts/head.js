/* EPISODE 2 · CHAPTER 3 · THE PRESSURE — v11.0
   Outfield, night one. The section resting by the shell scrapes they dug,
   and him at the rear one, closest to the jungle, with a torch and nothing to
   do but look. Then the weight on his leg.

   Chad's shape (docs/V11.0-E2C3-PLAN.md): narration and storytelling first
   in the film; play is the harbour at night with an objective to look around
   and shine the torch at spots in the jungle for curiosity; the camera shakes
   with a sting and the eerie laugh; "Something was pressing against my leg";
   the objective turns to shining the torch down; "nothing around... no
   one..."; "But I still feel the pressure on my leg..."; the four options;
   and option A turns the view 180 degrees onto a transparent soldier already
   running away on leaf-litter footsteps. Every mechanic here is LOOKING.

   One engine seam (the eighteenth): a hotspot with `dwell` fires when the
   reticle has rested on it — a thing you can only look at has no button.
   Everything else is the kit as it stood at v10.8.                        */
(() => {
  const DATA = {
    /* v14.15: the items this chapter can hand out (kit.give), so the engine prepares
       their models behind the entry curtain rather than in play. chaptertest checks it. */
    items: ['torch'],
    id: 3,
    episode: 2,
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Pressure',
    cardLabel: 'Chapter 3',
    cardTitle: 'The Pressure',
    brief: 'Infantry. The first night of the outfield exercise, in a harbour dug into the jungle. You have the rear scrape, the one facing out into the dark. Nothing to do but wait for morning — so look around.',
    prompt: 'Something is pressing on your leg. Not a feeling: weight. The torch is on the ground at your feet and there is nothing there. What do you do?',
    choices: [
      { k: 'A', text: 'Shine the torch on the source of the pressure',
        d: { sanity: 9, awareness: 18, wisdom: 21 }, verdict: 'good',
        say: 'I put the light on it before I moved. It ran. Light was the one thing it wouldn\'t stay for.',
        teach: 'Courage does not require deliberately removing your own safety advantages.' },
      { k: 'B', text: 'Reach down into the dark',
        d: { sanity: -12, awareness: 9, wisdom: -9 }, verdict: 'bad',
        say: 'I reached into the dark before I looked. My hand still remembers what moved.',
        teach: 'Making observation harder is not bravery.' },
      { k: 'C', text: 'Ask your buddy if he felt it',
        d: { sanity: 6, awareness: 21, wisdom: 24 }, verdict: 'best',
        say: 'I asked him. He felt nothing. Two of us, one night, two different nights.',
        teach: 'Independent context can narrow possibilities without forcing a conclusion.' },
      { k: 'D', text: '"Who\'s there?"',
        d: { sanity: -6, awareness: 6, wisdom: -12 }, verdict: 'worst',
        say: 'I called out to it. It stopped the moment I did. I gave it my voice.',
        teach: 'Provocation and investigation are not the same thing.' }
    ],
    core: 'A feeling is not proof. The weight on your leg is vedanā, a sensation. The fear that follows it is saṅkhāra, the story your mind builds on top. Look for the ordinary first, and do not feed the story.<br><i>Vedanā-khandha · Saṅkhāra-khandha — the feeling, and what the mind makes of it. Do not engage. Do not provoke. Observe.</i>',

    /* units metres, y up. The harbour is a clearing about 12 m across at
       the end of a track; the ring of scrapes sits round (0, 4) and HIS is
       the rear one at the origin, facing −z into the trees. The track leaves
       the clearing at +z. The film's road pocket stands 150 m off at −z,
       inside its own painted dusk. */
    spawn:     { x: 0, y: 1.62, z: 0, rot: 0 },        // his scrape, facing the jungle
    shrine:    { x: 7.0, z: 10.4 },                        // the engine's anchor for HER; unused (ghost: null) and out of prompt range
    ghostHome: { x: 7.0, z: 10.4 },
    bounds:    { minX: -7.2, maxX: 7.2, minZ: -4.6, maxZ: 10.6 },

    ghost: null,

    /* NIGHT in secondary jungle: no moon, a cold blue hemisphere barely
       there, a light fog so the trees three metres out are the last thing
       with edges. The torch is what you see by. */
    daylight: {
      stops: [[0.00, '#05070a'], [0.30, '#04060a'], [1.00, '#020305']],
      bg: 0x04060a,
      fog: [0x060a0d, 0.055],
      hemi: [0x24304a, 0x0a0e0a, 0.32],
      key: [0x5a6a8a, 0.08, 10, 20, -6],
      fill: [0x2a3448, 0.06],
      stars: 0.35, moon: 0,
      sun: 0, clouds: 0,
      vmHemi: [0x262f44, 0x0a0c10, 0.35],
      vmKey: [0x8ea3cc, 0.25]
    },

    /* the play kit's one data declaration: a torch, ON, white — this
       chapter is about curiosity, so the player gets the whole beam */
    torch: { on: false, item: 'torch', angle: 0.40, intensity: 24, distance: 26, penumbra: 0.6,
             falls: 1.0, even: 6.5,      // (2 Jan 2027, Chad's R355, faces "totally white and bright": falling by 1.6 it burned whoever stood three metres off and left the trees behind him in the dark. It falls more gently, as strong as ever where the fig stands, six and a half metres off: seam 144)
             shadow: 1024, at: [0.26, -0.25, -0.22],      // (2 Jan 2027: what stands in its beam throws a shadow, from the hand that holds it: seam 144)
             model: 'flashlight', click: 'torchclick' },   // v11.1: Chad's flashlight in the hand while it is on; F or the button, with its switch. v11.6: OFF and an ITEM — it lies on the ground until he picks it up and equips it

    assets: ['fbosling', 'kamaz', 'forest', 'tree1', 'tree2', 'tree3', 'tree4', 'flashlight', 'ph_wood', 'ph_fig', 'ph_woodkit'],   // v11.6: the flashlight is a world prop too   // v11.2: Chad's truck and forest for the film; the sleeper statue is gone (the rig sleeps on its own take)

    musicVol: 0,
    /* the jungle, all night, keyed to nothing; the episode's dread under it
       at chapter 1's level (v10.7); `tonner` is the film's and starts at 0 */
    ambience: { beds: [['junglenight', 0.34], ['junglelife', 0.30], ['e2dread', 1.0], ['tonner', 0]] },   // v11.3: the wildlife bed beside the insects

    words: {
      approach: 'the ground at your feet',
      act: 'E to look down',
      actTouch: 'Tap to look down',
      interact: 'E to look down',
      interactTouch: 'Tap to look down',
      actLine: 'Press E to look down',          // v18.5: Step back's hint (the fallback named chapter 1's pile of notes)
      actLineTouch: 'Tap to look down',
      presence: 'Something is pressing on your leg.',
      objLook: 'Look around. Shine the torch into the jungle · {n}/6',
      objDown: 'Shine the torch down. On the ground.',
      hotSpot: 'Hold the torch on it',
      hotBuddy: 'Hold the torch on him',
      hotFeet: 'Look down at your boots',
      /* v11.6 (Chad): the torch is picked up, equipped and switched on
         before the night begins — three orders, one line each */
      objPick: 'Pick up the torch on the ground',
      objEquip: 'Picked up Torch. Equip now to use.',
      objSwitch: 'Turn on the torch · press F',
      objSwitchTouch: 'Turn on the torch · tap the torch icon',
      hotTorch: 'E to pick up the torch',
      hotTorchTouch: 'Tap to pick up the torch'
    },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'n3'
  };

  /* the last light, painted for the film's road pocket, and what the world
     tweens down to over the walk in */
  const DUSK = {
    stops: [[0.00, '#3b4a6b'], [0.35, '#6b5a5c'], [0.70, '#b06a4a'], [1.00, '#e8b27a']],
    bg: 0x8a6a5a,
    fog: [0x6a5a58, 0.006],
    hemi: [0xffd0a0, 0x3a3a2a, 0.85],
    key: [0xffb070, 0.55, -20, 6, 10],
    fill: [0x6a70a0, 0.25],
    stars: 0, moon: 0,
    sun: 0.35, clouds: 0.3,
    vmHemi: [0xffd8b0, 0x3a3a2a, 0.8],
    vmKey: [0xffb070, 0.5]
  };

  /* the measured length of every line said outside a cutscene (masters/v11.0) */
