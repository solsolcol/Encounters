/* Chapter 3 · The Gathering
   ---------------------------------------------------------------------------
   The night after the bedroom. Down in the car park at the foot of his own
   block, where the seventh-month tentage has been up since Monday: red and
   white canvas on a scaffold frame, fluorescent tubes wired to the poles,
   six rows of red plastic chairs, an altar at the front, and a man on a
   stool who has stopped being himself.

   THE DESIGN, IN ONE LINE. Chapter 1's terror was DISTANCE — she was over
   there, and then she was closer. Chapter 2's was SMALLNESS — a room you
   could cross in four steps and nowhere in it to go. This one's is COMPANY:
   you are standing in a crowd of forty people, she is sitting in row four
   facing the wrong way, and not one of them turns round.

   Everything below serves that. The crowd all faces front. The medium at
   the altar is not the threat and the staging never once says he is — he is
   a competent man doing a job he has done for thirty years, and the whole
   teaching of the best answer is that the frightening thing in this tent is
   not the unfamiliar one.

   Written against the same contract as chapters 1 and 2 and the fixture:
     build(ctx) -> stage        this chapter's world, and the handle the
                                engine drives it through
     intro(c, s, api)           the opening film, run before the chapter card
     scenes[i](c, s, api)       the cutscene for choice i

   The source is Master Z's own: docs/source/trial-game-chapters.md, episode
   one, chapter three. The four choices, their ranking and their teachings are
   his, verbatim. Only the delta MAGNITUDES are rescaled, by the same factor
   chapter 2 used, so one rank formula serves all three.

   docs/V4.1-CHAPTER3-PLAN.md is this build's memory — read it first.       */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    /* v14.15: the items this chapter can hand out (kit.give), so the engine prepares
       their models behind the entry curtain rather than in play. chaptertest checks it. */
    items: ['amulet'],
    id: 3,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Gathering',

    cardLabel: 'Chapter 3',
    cardTitle: 'The Gathering<br>Nobody Else Turned Round',

    brief: 'The tentage has been up all week in the car park under his block. This morning there is a drum, a crowd on red plastic chairs, and a man at the altar who has stopped being himself. Everyone is watching the front. Nobody is watching row four.',
    prompt: 'The medium has gone into trance at the altar. What do you do?',

    /* Source order — OBSERVE, JOIN, QUESTION, LEAVE — kept as Master Z wrote
       it. Ranked by wisdom that is C best, A good, D bad, B worst; A and D
       are one point apart in the trial and stay close here, because that is
       his judgement and not ours to widen. */
    choices: [
      {
        k: 'A', text: 'Stay at the back and watch.',
        d: { sanity: 4, awareness: 28, wisdom: 22 },
        verdict: 'good',
        say: 'You stay at the back and watch it unfold. You\'ve never seen anything like this before.',
        teach: 'Observation before interpretation strengthens awareness.'
      },
      {
        k: 'B', text: 'Join the trance.',
        d: { sanity: -22, awareness: 8, wisdom: -16 },
        verdict: 'worst',
        say: 'You go up with the others. The drum is inside your chest, the air goes thin, and someone takes your arm and walks you out of it.',
        teach: 'Participation increases exposure. Do not enter practices you do not yet understand.'
      },
      {
        k: 'C', text: 'Ask the auntie what is happening.',
        d: { sanity: 6, awareness: 22, wisdom: 30 },
        verdict: 'best',
        say: 'She does not laugh at you. She tells you what the man is doing, and what he is not. Then she tells you where not to sit.',
        teach: 'Questioning respectfully is part of discernment.'
      },
      {
        k: 'D', text: 'Leave while you still can.',
        d: { sanity: 10, awareness: 12, wisdom: 19 },
        verdict: 'bad',
        say: 'You are out before the drum stops. It is quieter out here, and that turns out to be worse.',
        teach: 'Leaving can be appropriate when you lack the knowledge to engage safely.'
      }
    ],
    core: 'Some things lie beyond understanding. Keep an open mind, and observe before you judge.',

    /* --- the stage ------------------------------------------------------
       The tent runs along z, altar at -z, entrance at +z, and the player
       walks in out of the dark car park exactly as chapter 1 walks in off
       the grass. Interior is x -6..6, z -9..9; eave at 2.9, ridge at 4.3.

       `bounds` is the backstop, wider than anywhere the player should get:
       the chairs and the tables are what actually stop them. It has to
       contain every point this chapter names, which is why maxZ is out in
       the car park where the film starts.                                 */
    spawn:     { x: 0.8, y: 1.62, z: 12.4 },    // out in the dark, facing the tent
    /* `shrine` is the engine's anchor for HER — chapter 1's burner, chapter
       2's gap, and here the MIDDLE OF THE SEATING. Not the altar: putting
       it there would say the ritual is the haunting, which is the exact
       opposite of this chapter's teaching, and would leave the entrance as
       the only ground she could not reach. In the crowd, her radius makes
       the altar pressure and the car park relief — so walking out is real
       relief and walking up to look is a real cost. */
    shrine:    { x: 0.0,  z: -0.9 },            // the middle of the seating
    ghostHome: { x: 2.7,  z: 2.6 },             // the back row, far side
    bounds:    { minX: -8.4, maxX: 8.4, minZ: -8.6, maxZ: 14.0 },

    /* NO HAUNTING. Chad's call at v4.3, and the chapter's thesis now: "it
       should not have the ghost at all, the focus is on the medium event."
       She appears exactly once, in the opening film, far out on the open
       tarmac in full sun, facing the tent — and she does not come in. The
       engine's play machinery (appearances, drain, the banner, her loops,
       the scare reactions) is off wholesale; the film drives her mesh
       directly, which the seam deliberately leaves alone. */
    ghost: null,

    /* MORNING. Chad's call, 31 Aug 2026: "the medium event should be in the
       morning instead of a night scene" — and he is right about the practice
       as well as the shot. A seventh-month tentage ceremony is a daytime
       event; the tang-ki goes into trance under a tent in the sun, with the
       traffic going past and half the block watching in slippers.

       It is also the better horror, which is the part worth writing down.
       Chapters 1 and 2 hide her in the dark because that is what the dark is
       for. There is nowhere to hide at ten in the morning: she is simply
       sitting in row four in broad daylight, in front of forty people, and
       not one of them turns round. Take the darkness away and the thing that
       is wrong has to be wrong in the open.

       Declared, not hard-coded, because the sky is the engine's — the tenth
       leak, fixed the same way as the other nine. Chapters 1 and 2 declare
       nothing and stay at midnight. */
    daylight: {
      // a hazy tropical morning: white at the horizon, thin blue overhead
      stops: [[0.00, '#d8dcd6'], [0.18, '#c3cfd4'], [0.45, '#a2bcd2'],
              [0.74, '#7fa5c9'], [1.00, '#6b95c4']],
      bg: 0xb9c6cc,
      fog: [0xc2cdd0, 0.0085],       // thinner than the night's, and pale
      hemi: [0xcfe0f2, 0x8a8272, 1.15],
      key: [0xfff2df, 1.85, 16, 26, 12],   // the sun, and it is already up
      fill: [0xa8bed8, 0.34],
      stars: 0, moon: 0,
      sun: 1, clouds: 0.6,
      /* the hands live under their own little rig, and until v4.3 it was
         hard-coded to midnight — which is why they read near-black against
         this chapter's bright sky. Neutral warm daylight, roughly doubled. */
      vmHemi: [0xdfe9f5, 0x8f8878, 1.10],
      vmKey: [0xfff2df, 0.85]
    },

    /* hdb is the block itself, standing over the car park — the third use of
       one already-downloaded file, and the thing that makes chapter 1's void
       deck, chapter 2's bedroom and this car park one place. hellnote is the
       note, which is on the altar table tonight where it should have been
       all along. */
    assets: ['hdb', 'hellnote', 'seat', 'cars', 'guangong', 'encik', 'tree1', 'tree2', 'tree3', 'tree4',
             'tangki', 'tangkianim', 'boy', 'shrine', 'sitclap', 'sitangry',
             'standman', 'granny',
             /* v5.29 — the three new seated kinds and the scolding granny */
             'sitman', 'sitwoman', 'sitshout', 'scold',
             /* v14.7 — Chad's LP Phiboon amulet, on the auntie's table
                (v14.14: and its full-detail self, for close up) */
             'phiboon', 'phiboonhd'],
    noteArt: 'hellnote',

    /* The tent's own sound, in FOUR beds since v4.3 — and the loudest is
       the point. Chad asked for "a constant tangki/medium taoist ceremonial
       music ongoing throughout the event", and `ceremony` is that: a
       thirty-second ensemble loop — dagu drum, gong cycle, cymbals, suona —
       under the whole chapter. `tentamb` stays the place (canvas, traffic),
       `crowdmur` is the forty people in it, `ritual` the priest's chant
       keeping time underneath. Scenes duck them as one band.

       No `atShrine` — the warm light in this chapter is the altar's. */
    ambience: { beds: [['tentamb', 0.30], ['crowdmur', 0.26],
                       ['ritual', 0.26], ['ceremony', 0.78],
                       /* v4.5, all Chad's asks: the ritual horns and the
                          qiang-qiang cymbals as their own looping layers,
                          and an audience that gasps, wows and softly
                          cheers at the performance */
                       ['hornloop', 0.30], ['cymloop', 0.26],
                       ['crowdreact', 0.30]],
                atShrine: null },
    /* the engine's explore music is the void deck's dark wash — someone
       else's soundtrack here. OFF for this chapter: the tang-ki band above
       IS the chapter's music (Chad: "That music should be the focus"). */
    musicVol: 0,
    voiceLine: 'v3play',   // "I feel better here... but why?" — a few seconds in

    /* The words that name the thing you can act on. Chapter 1's are about a
       heap of hell notes, chapter 2's about a slot of dark; these are about
       the front of a tent you have to walk up an aisle to see properly. */
    words: {
      approach: 'The whole tent is watching the front...',
      /* v14.7: the boot hint along the bottom names no place any more — the
         altar is LOCKED until the amulet is worn, and a hint that points at
         a locked thing lies (v14.2's law). Episode 2's neutral words. */
      act: 'E to act',
      actTouch: 'Tap to act',
      interact: 'Watch the ritual at the altar',
      interactTouch: 'the altar',
      /* v14.7 — THE AMULET (Chad): the auntie's table first, then the altar.
         The press over it, and the two orders the HUD gives. */
      hotAmulet: 'E to take the amulet',
      hotAmuletTouch: 'Tap to take the amulet',
      objAmulet: 'Take the amulet on the auntie\'s table',
      objEquip: 'Open your bag and equip the amulet'
    },
    lines: { close: 'v3altar' },
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v3'
    /* No `voiceLine`: the opening film gives him four lines, and a fifth the
       moment the black lifts would be crowding them — chapter 2's reasoning,
       and it holds twice as hard for a film this long. */
  };

  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeGround, makeConcrete, makeLacquer,
            makeHellNote, getState, startDecision, HEAD_RE, plantTrees,
            kit, worldSfx, warmSounds, cullBySphere, unifySkeletons } = ctx;   // v14.7: the amulet — the bag, her line, and its decode; v15.2: one exact skeleton per model

    /* SHRINE is her anchor — the middle of the seating. The ALTAR is a
       different thing entirely, nine metres away at the front, and keeping
       them apart is the whole point (see the note in DATA). */
    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const ALTAR = { x: 0, z: -7.4 };
    const MEDIUM = { x: 0, z: -5.6 };
    const BRAZ = { x: 5.2, z: -4.6 };
    const PAPER = { x: 5.0, z: -1.0 };

    /* v4.7: the bought models' orientation corrections, tuned by eye from
       screenshots — a bought file's forward axis is a fact about its
       exporter, not about this tent. */
    const SEAT_YAW = Math.PI;         // backrest at -z in the file, so identity faces +z: flip it
    const GG_YAW = 0;                 // Guan Gong faces the crowd
    const ENCIK_Z = -0.05;            // hips just behind the pan centre, in his facing frame
    /* v5.07: the tang-ki's height is measured to his HEAD JOINT, because
       that is the topmost bone his rig has (no HeadTop_End), and 1.68
       there put the top of his skull at ~1.81 and the hairpin at 2.09 —
       a 2.1 m man, "more than 1.5x a normal person" (Chad). 1.50 puts the
       skull at ~1.63 and the pin at ~1.88: a slightly short old man whose
       topknot clears the player's 1.62 m eye line. Measured, in ch5. */
    const PRAY_H = 1.50;              // the tang-ki STANDS: floor to head joint
    const BOY_YAW = 0;                // which way the boy scan faces at identity
    /* v5.16 · the standing man. His toes measure +z of his feet, so he
       faces +z at identity like the boy, and the stander wrapper's own
       Math.PI is what turns him to the altar. STAND_H is the primitive
       standers' floor-to-crown: head centre (0.86 + 0.775) * h plus the
       hair cap's 0.11, at the h = 1.00 the right-edge stander is built
       with — so the model lands at the height of the men beside him. */
    const STAND_YAW = 0;
    const STAND_H = 1.74;
    const SHRINE_YAW = -0.12;         // the second figure angles toward the principal

    const owned = [];         // parented to the SCENE, so dispose() needs a list
    let alive = true;         // a GLB landing after dispose() must not build

    /* --------------------------------------------------------- the tent */
    const T = { x: 6.0, z: 9.0, eave: 2.9, ridge: 4.3, pole: 0.055 };

    // the seating, laid out once and read by everything that needs it
    /* FOUR rows since v4.5 (Chad: down from six, with more space between
       them "so it is easier to walk through"). The pitch is 2.0 m against
       chair blockers 1.2 m deep, which leaves an 0.8 m walkway between any
       two rows — the engine collides a POINT, so that is a generous lane.
       Everything below (chairs, blockers, crowd fill, the odd chair's
       index) derives from this array and moves with it. */
    const ROW_Z = [-4.4, -2.4, -0.4, 1.6];
    const COL_X = [-3.6, -2.7, -1.8, -0.9, 0.9, 1.8, 2.7, 3.6];
    const ODD = { row: 3, col: 2 };     // row four — now also the back row
    const BACK = { row: 3, col: 5 };    // the far side of that same back row
    /* v5.05: two seats belong to somebody else. Chad's note was that the
       crowd reads as too many copies of one man, and it did — every sitter
       was Encik Lim tinted and half of them mirrored. These two are their
       own characters with their own clips: one clapping along with the
       ceremony, one sitting through it unimpressed. Chosen for where they
       are seen from: both are aisle-side in the two middle rows, on
       opposite sides, and both survive the LOW thinning. */
    /* v5.21 — THE SEATED AUDIENCE IS THREE PEOPLE, SHUFFLED. Chad: "randomize
       and redistribute the encik, and the other 2 sitting figures ... so
       that the whole seated audience is a mix of these 3 models and don't
       look so repetitive as now the encik forms the large majority."
       Every taken seat is dealt one of the three KINDS below, a third each,
       shuffled with a FIXED seed so the tent is the same on every load.
       Each kind arrives through the same shared-skeleton loader the encik
       has used since v4.8, and hides only ITS OWN seats' placeholders when
       it lands — so a kind that never downloads costs its faces, never its
       chairs. */
    /* v5.29 — SIX kinds, not three. Chad's three new Meshy sitters join the
       three that were there: "Mix it up and redistribute randomly ... so
       that there is maximum diversity in the audience ... You must make
       sure every model is represented at least once ... Mathematically."
       Both halves of that are guaranteed below rather than hoped for. */
    const KINDS = ['encik', 'sitclap', 'sitangry', 'sitman', 'sitwoman', 'sitshout'];
    /* v5.22: no SPECIALS any more. gracy_lee — the one seated character
       with a skeleton of her own, on a retargeted take — is deleted at
       Chad's ask ("unfixable"), and her seat goes back into the shuffle. */

    /* ------------------------------------------------------------ textures */
    const gTex = makeGround();
    const cTex = makeConcrete();
    const lacquerTex = makeLacquer();
    const noteTex = makeHellNote();
    const dotTex = makeSoftDot('rgba(255,236,206,0.9)', 'rgba(255,236,206,0)');
    const canvasTex = makeStripe(cnv);
    const floralTex = makeFloral(cnv);
    const goldTex = makeGoldPaper(cnv);

    /* CONCRETE, not chapter 1's ground texture. That map is 38-72 out of
       255 — it was built for a void deck at midnight, and no amount of
       tinting makes a 0.2 albedo look like a car park at ten in the morning.
       Concrete's base is 112-158 and this is a multi-storey deck anyway.
       Cloned so the repeat can be its own, and disposed in dispose() for the
       same reason. */
    const parkMap = cTex.map.clone(); parkMap.needsUpdate = true;
    parkMap.repeat.set(30, 30);
    const parkRough = cTex.rough.clone(); parkRough.needsUpdate = true;
    parkRough.repeat.set(30, 30);
    const matTarmac = new THREE.MeshStandardMaterial({
      map: parkMap, roughnessMap: parkRough, roughness: 0.95, metalness: 0.01,
      color: 0x9c9a94 });
    const matKerb = new THREE.MeshStandardMaterial({
      map: cTex.map, roughnessMap: cTex.rough, roughness: 0.95, metalness: 0 });
    /* Slightly emissive, and that is the whole trick of a tent in daylight:
       canvas is thin, so its underside is not a shadowed surface — it GLOWS,
       with the sun coming through from the other side. Lit as a plain
       shadowed material the tent reads as a dark box under a bright sky,
       which is exactly what it is not. */
    const matCanvas = new THREE.MeshStandardMaterial({
      map: canvasTex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide,
      emissive: 0xffffff, emissiveMap: canvasTex, emissiveIntensity: 0.22 });
    const matPole = new THREE.MeshStandardMaterial({
      color: 0x9aa1a8, roughness: 0.45, metalness: 0.75 });
    const matPlastic = new THREE.MeshStandardMaterial({
      color: 0xa3211d, roughness: 0.42, metalness: 0.03 });
    const matChairLeg = new THREE.MeshStandardMaterial({
      color: 0x8c9298, roughness: 0.5, metalness: 0.6 });
    const matCloth = new THREE.MeshStandardMaterial({
      color: 0x8c1410, roughness: 0.86, metalness: 0.02 });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xc79a3d, roughness: 0.32, metalness: 0.9 });
    const matWood = new THREE.MeshStandardMaterial({
      color: 0x3d2a19, roughness: 0.78, metalness: 0.04 });
    const matLacquer = new THREE.MeshStandardMaterial({
      map: lacquerTex, roughness: 0.42, metalness: 0.18 });
    const matMetal = new THREE.MeshStandardMaterial({
      color: 0x3b3f45, roughness: 0.55, metalness: 0.8 });
    const matPaper = new THREE.MeshStandardMaterial({
      map: goldTex, roughness: 0.9, metalness: 0.05 });
    const matFloral = new THREE.MeshStandardMaterial({
      map: floralTex, roughness: 0.86, metalness: 0.02 });
    const matSkin = new THREE.MeshStandardMaterial({
      color: 0x8a6247, roughness: 0.78, metalness: 0 });
    const matHair = new THREE.MeshStandardMaterial({
      color: 0x241c17, roughness: 0.72, metalness: 0.05 });
    const matDark = new THREE.MeshStandardMaterial({
      color: 0x232830, roughness: 0.85, metalness: 0.03 });
    const matSash = new THREE.MeshStandardMaterial({
      color: 0xd0a11c, roughness: 0.6, metalness: 0.12 });
    // the tube's own glass, which is a light source and takes none
    const matTube = new THREE.MeshBasicMaterial({ color: 0xdfe9ff, fog: false });

    const world = new THREE.Group();
    scene.add(world);

    /* ------------------------------------------------------- the car park */
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), matTarmac);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    world.add(ground);

    /* Parking lot lines. Four white strokes either side of the tent is the
       cheapest possible way to say "this is a car park and the tent is
       standing where the cars usually are". */
    /* The DIVIDERS between bays, so they run across the bay and repeat along
       it. The first pass had them 4.6 m long and 2.6 m apart down the same
       axis, which overlaps into one continuous stripe — a smear on the
       tarmac rather than a car park. */
    const matLine = new THREE.MeshBasicMaterial({ color: 0xb9b6a8, fog: true });
    const lineGeo = new THREE.PlaneGeometry(4.8, 0.10);
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const l = new THREE.Mesh(lineGeo, matLine);
        l.rotation.x = -Math.PI / 2;
        l.position.set(sx * (T.x + 3.2), 0.012, -6.0 + i * 2.4);
        world.add(l);
      }
    }
    // and a kerb along the far side, because a car park has an edge
    // (1 Jan 2027, Chad's R402: "Why is there this row of kerb here? It is unnecessary": once its bays ran on past it, it lay across the middle of the car park and out over the grass. Laid only where the estate round it is not)
    if (!(ctx.props && ctx.props.told.on && ctx.makeGrass)) { const kerb = new THREE.Mesh(new THREE.BoxGeometry(46, 0.13, 0.30), matKerb);
    kerb.position.set(0, 0.065, 16.5);
    kerb.receiveShadow = true;
    world.add(kerb); }
    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") AN ESTATE, NOT A PLAIN. The tarmac ran a hundred metres every way to a line of sky, its thirty-four trees standing in it. The car park has its edge now: a kerb, grass that the trees stand in, street lamps along it, and past the trees the blocks of the estate, near and far in the morning's haze. Beyond where he can walk, clear of the way out to her mark (x 2.3, z 23.5) and of every shot's subject */
    if (ctx.props && ctx.props.told.on && ctx.makeGrass) { const PR = ctx.props, H = Math.PI / 2, gT = ctx.makeGrass(), LX = 11.8, LZ = 36.4, face = (x, z) => Math.atan2(-x, 10 - z);
      const matVerge = new THREE.MeshStandardMaterial({ map: gT.map, roughnessMap: gT.rough, color: new THREE.Color(1.55, 1.62, 1.05), roughness: 1 }), rep = gT.map.repeat.x || 40;
      const lawn = (x0, x1, z0, z1) => { const w = x1 - x0, d = z1 - z0, g = new THREE.PlaneGeometry(w, d), U = g.attributes.uv, P = g.attributes.position; for (let i = 0; i < U.count; i++) U.setXY(i, (P.getX(i) + (x0 + x1) / 2) / 220, (P.getY(i) - (z0 + z1) / 2) / 220); const m = new THREE.Mesh(g, matVerge); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.09, (z0 + z1) / 2); m.receiveShadow = true; world.add(m); };
      lawn(-110, -LX, -12, 110); lawn(LX, 110, -12, 110); lawn(-LX, LX, LZ, 110);
      const edge = (w, d, x, z) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, d), matKerb); k.position.set(x, 0.055, z); k.receiveShadow = true; world.add(k); }; edge(0.16, LZ + 12, -LX, (LZ - 12) / 2); edge(0.16, LZ + 12, LX, (LZ - 12) / 2); edge(LX * 2 + 0.16, 0.16, 0, LZ);
      /* THE SUN ON THE CAR PARK (Chad's R319, of episode 2's square: "too bare and flat"; it was as true of this one): every chair, pole, lantern and guy rope throws its shade on the tarmac, the tent its own, its cloth letting a little of the light through */
      if (PR.sun) PR.sun(world, { way: [16, 26, 12], dark: 0.38, thin: (o, m) => (m === matCanvas ? 0.30 : o.isInstancedMesh ? 0.62 : 1), trees: [[15.0, 19.0, 7.4, 4.6], [-9.0, 24.5, 7.8, 5.0]], on: [{ at: [-22, 0, -7], u: [44, 0, 0], v: [0, 0, 35], px: 2048, edge: 0.03, soft: 0.18 }] });
      PR.far(world, { seed: 61, gain: 1.0, at: [0, 6], blocks: [[-98, 8, face(-98, 8), { w: 84, h: 31 }], [-84, 92, face(-84, 92), { w: 84, h: 34, rear: true }], [100, 26, face(100, 26), { w: 84, h: 31, rear: true }], [70, 104, face(70, 104), { w: 84, h: 31 }], [-70, -84, 0.7, { w: 84, h: 34, rear: true }], [76, -92, -0.6, { w: 84, h: 36 }]],
        rows: [{ from: [-52, -14], to: [-46, 42], n: 9, h: [9, 13], deep: 8 }, { from: [48, -14], to: [46, 46], n: 9, h: [9, 13], deep: 8 }, { from: [-44, 56], to: [44, 60], n: 13, h: [9, 14], deep: 9 }] });
      PR.put(world, [0.24, 7.2, 0.24], [[-12.45, 3.69, 4.2, 0], [-12.45, 3.69, 26, 0], [12.45, 3.69, 12.4, Math.PI], [12.45, 3.69, 32.5, Math.PI]], 'lamppost', { arm: 1.5 });
      /* A CAR PARK AS THE ESTATE'S OWN ARE (Chad's R363, 30 Dec 2026: "it must be a total upgrade, even in ... floor, wall, environments"): lots down both sides in worn white paint with their numbers, the way through them told by arrows, cars standing in some of them. All past the tent and to the sides: the middle, where she stands, is as empty as it was */
      { const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); let s = 97; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w * h / 210; i++) { g.globalAlpha = 0.25 + 0.6 * r(); g.beginPath(); g.ellipse(r() * w, r() * h, 0.6 + 3.2 * r() * r(), 0.5 + 1.6 * r(), r() * 3, 0, 7); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
        const paint = (t, n) => { const m = new THREE.MeshStandardMaterial({ map: t, color: 0xb9b7ac, roughness: 0.82, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.name = n; return m; }, flat = (w, d, m, x, z, r = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.set(-H, 0, r); q.position.set(x, 0.008, z); q.receiveShadow = true; q.name = 'lot paint'; world.add(q); return q; };
        const mL = paint(cv(512, 16, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 1, w, h - 2); }), 'lotLine'), mA = paint(cv(96, 256, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); for (const [x, y] of [[48, 6], [84, 92], [59, 92], [59, 250], [37, 250], [37, 92], [12, 92]]) g.lineTo(x, y); g.fill(); }), 'lotArrow');
        for (const s of [-1, 1]) { for (let i = 0; i <= 11; i++) flat(4.8, 0.10, mL, s * 9.24, 9.0 + i * 2.4); for (let i = 0; i < 11; i++) { if (i % 2) continue; const n = String((s < 0 ? 101 : 141) + i); flat(0.92, 0.40, paint(cv(128, 56, (g, w, h) => { g.fillStyle = '#fff'; g.font = 'bold 50px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, w / 2, h / 2 + 2); }), 'lotNo'), s * 7.05, 10.2 + i * 2.4, s * -H); } }
        flat(0.62, 1.9, mA, -3.4, 18.0, 0); flat(0.62, 1.9, mA, 4.9, 31.0, Math.PI);
        PR.dress(world, [['ph_carhatch', -9.4, 0, 22.2, -H + 0.015, {}], ['ph_carwagon', 9.4, 0, 31.8, -H, {}]]); }      /* (1 Jan 2027, Chad's R402: "i think there are too many cars in this chapter ... Remove some of the cars": two of my six are left) */
      /* and the tent has what a seventh-month tent has: lanterns down both slopes, a table of offerings, the crew's crates and stools at its edge */
      const paper = (c, e) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, emissive: e, emissiveIntensity: 1 }); m.name = 'paperLamp'; return m; }, hang = (x, k) => Array.from({ length: 12 }, (_, i) => [x, 3.12, -8.1 + i * 1.47]).filter((_, i) => i % 2 === k); PR.put(world, [0.34, 0.66, 0.34], [...hang(-3, 0), ...hang(3, 1)], 'lantern', { paint: { lamp: paper(0xc22a1c, 0x3a0703) } }); PR.put(world, [0.34, 0.66, 0.34], [...hang(-3, 1), ...hang(3, 0)], 'lantern', { paint: { lamp: paper(0xe0a631, 0x4a2c04) } });
      PR.put(world, [2.3, 0.74, 0.72], [[-5.35, 0.37, -3.7, H]], 'table', { paint: { top: 0x9c2018 } });
      PR.dress(world, [['ph_bananas', -5.32, 0.745, -4.45, 0.6, {}], ['ph_food_pears_asian_01', -5.42, 0.745, -4.02, 0, { w: 0.34 }], ['ph_brass_pot_01', -5.30, 0.745, -3.56, 0.4, { h: 0.26 }], ['ph_brass_vase_01', -5.52, 0.745, -3.24, 0, { h: 0.32 }], ['ph_plastic_thermos', -5.42, 0.745, -2.92, 0.8, { h: 0.34 }], ['ph_wooden_bowl_01', -5.18, 0.745, -3.12, 0, { w: 0.24 }],
        ['ph_plastic_crate_03', -5.55, 0, -1.86, H, {}], ['ph_plastic_crate_03', -5.53, 0.30, -1.88, H + 0.06, {}], ['ph_plastic_crate_01', -5.50, 0, -1.28, H, {}], ['ph_cardboard_box_01', -5.45, 0, -0.62, 0.2, { h: 0.36 }], ['ph_folding_wooden_stool', -5.05, 0, -5.45, 0.7, {}], ['ph_cardboard_box_01', 5.55, 0, 2.55, 1.3, { h: 0.40 }], ['ph_plastic_crate_02', 5.52, 0, 3.12, H, {}], ['ph_small_lpg_tank', 5.62, 0, -5.9, 0.4, { h: 0.58 }], ['ph_hand_truck', 5.72, 0, 6.6, -2.2, { h: 1.15 }]]); }

    /* Two cars parked out at the edge of the light — boxes, seen at night
       from twenty metres, which is all they ever have to be. */
    const matCar = new THREE.MeshStandardMaterial({
      color: 0x2b3038, roughness: 0.35, metalness: 0.55 });
    const matWindscreen = new THREE.MeshStandardMaterial({
      color: 0x0d1218, roughness: 0.14, metalness: 0.2 });
    const boxCars = [];
    for (const [cx, cz, ry] of [[-9.6, 3.2, 0.06], [9.9, 6.4, -0.09]]) {
      const car = new THREE.Group();
      car.position.set(cx, 0, cz);
      car.rotation.y = ry;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.62, 4.3), matCar);
      body.position.y = 0.60; body.castShadow = true;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.52, 2.1), matWindscreen);
      cab.position.set(0, 1.14, -0.15);
      car.add(body, cab);
      world.add(car);
      boxCars.push(car);      // v4.7: hidden when the real cars land
    }

    /* TREES — rain trees at the edge of the car park, because a Singapore
       car park without trees reads as a render, and this one read as empty
       (Chad's note). Built the way the chairs are: one trunk geometry and
       one canopy geometry, instanced — fourteen trees, two draw calls.
       Every spot is hand-picked OUTSIDE the play bounds, clear of the two
       parked cars, and clear of the corridor out to the middle of the car
       park, which the opening film needs empty for a reason.             */
    /* v6.17: twenty more (Chad: more trees everywhere). Every one is still
       outside the play bounds and clear of the corridor the opening film
       tracks down — a second rank behind the first and a far line that
       closes the car park's edge off. */
    const TREE_AT = [
      [-13, -2], [-16, 6], [-14, 14], [-19, 22], [-12, 30],
      [13, 0], [16, 9], [14, 18], [19, 27], [12.5, 36],
      [-4, 40], [6, 44], [-9, 38], [16, 44],
      [-21, -6], [-24, 3], [-22, 12], [-26, 20], [-20, 34], [-25, 42],
      [21, -5], [24, 4], [22, 14], [26, 23], [20, 33], [25, 41],
      [-15, 48], [-5, 50], [5, 49], [14, 50], [-30, 12], [29, 12],
      [-31, 30], [30, 31]
    ];
    /* v6.15: CHAD'S TREES. The fourteen spots are unchanged — every one was
       picked outside the play bounds, clear of the two parked cars and clear
       of the corridor the opening film needs empty — but a puffed
       icosahedron on a cylinder is not a rain tree, and these are the real
       thing now, dealt from the engine's four kinds. Ten in the morning, so
       they are barely tinted; the tent is what the eye must hold, so they
       stay a fraction under the tarmac's brightness. */
    const treeStands = [plantTrees(world, TREE_AT.map(([x, z], i) => ({ x, z, h: 7.2 + ((i * 37) % 10) * 0.22 })),
      { seed: 41, tint: new THREE.Color(0.94, 0.98, 0.90), roughness: 0.94, lowKeep: 0.55 })];

    /* ------------------------------------------------------------ the block
       The same model chapter 1 stands under and chapter 2 sees through a
       window, put behind the altar end so the tent has something to be
       small underneath. Its ground floor stays solid this time — the player
       can never get within nine metres of it, and a painted void deck at
       that range, at night, past an altar, reads perfectly. */
    let hdbReady = false;
    assetBytes('hdb').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;                  // disposed while the bytes flew
      rescueTextures(gltf, BUF);
      const blk = gltf.scene;
      blk.scale.setScalar(0.001);          // the model is in millimetres
      blk.position.set(-1.7, 0, -15.8);    // face at about z = -11.5, off centre
      blk.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;              // nothing up there lights this tent
        o.receiveShadow = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          m.roughness = 0.94; m.metalness = 0;
          /* And DARK. The model's own textures are daylight-bright, and at
             twenty-five metres under the engine's moon the block was reading
             as a lit shopping mall behind the altar instead of the black
             cliff the whole shot is composed against. */
          /* Knocked back, not blacked out: the model is textured bright and
             a touch garish, and it stands twelve metres behind the altar in
             most of this chapter's shots. At 0.34 — the value the night
             version needed — it was a silhouette; a morning wants the
             building back. */
          m.color?.multiplyScalar(0.72);
          m.emissive?.setScalar(0);
        }
      });
      world.add(blk);
      /* TWO MORE BLOCKS, far off and hazy, because one building does not make
         an estate. Chad: "add more trees or duplicate hdb blocks in the far
         background to make the scene feel more alive. It's rather empty now."
         Clones SHARE the original's geometry and its already-darkened
         materials — placed after the traverse above on purpose, so nothing
         is darkened twice — which makes them almost free on the GPU and
         means dispose() cannot double-free anything the Set in dispose()
         would not have deduplicated anyway. One stands past the left edge of
         the car park, one off to the right, one behind the player's whole
         walk so turning round no longer faces an empty horizon. All three
         are far outside BOUNDS and deep in the morning haze.             */
      const FARS = [];
      for (const [bx, bz, ry] of [[-54, -34, 0.95], [46, -48, -0.60], [20, 64, 2.75]]) {
        const far = blk.clone();
        far.position.set(bx, 0, bz);
        far.rotation.y = ry;
        world.add(far); FARS.push(far);
      }
      /* No fake lit windows. There were fourteen and they were wrong twice —
         first hand-placed into the sky above the roofline, then placed off
         the model's BOUNDING BOX, which spans x -21..27 and z -41..-3 because
         the export includes its podium, so they landed on a plane in front of
         the tent. The chapter is a morning now and a lit window at ten in the
         morning is not a thing. The block has its own facade. */
      /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [-1.7, 0, -15.8], hour: { gain: 0.56 } /* (31 Dec 2026, Chad's R386, held against his own: his end wall is a light grey behind the altar, and in the full sun it stood white and pulled the eye off the medium) */, more: [[-54, -34, 0.95], [46, -48, -0.60], [20, 64, 2.75]], old: () => [blk, ...FARS] }); if (nb && nb.then) nb.then(done, done); else done();
    }, (err) => console.warn('HDB failed to load', err)))
      .catch(err => console.warn('HDB failed to load', err));


    /* ================================================================== */
    /* THE TENTAGE                                                        */
    /* ================================================================== */
    const tent = new THREE.Group();
    world.add(tent);

    /* The frame. Uprights every four and a half metres down both sides, an
       eave beam along each, and a ridge beam down the middle — which is
       also what the canvas hangs off and what the tubes are wired to. */
    const poleGeo = new THREE.CylinderGeometry(T.pole, T.pole, T.eave, 8);
    const POLE_Z = [-T.z, -4.5, 0, 4.5, T.z];
    const poles = [];
    for (const sx of [-1, 1]) {
      for (const pz of POLE_Z) {
        const p = new THREE.Mesh(poleGeo, matPole);
        p.position.set(sx * T.x, T.eave / 2, pz);
        p.castShadow = !LOW;
        tent.add(p); poles.push(p);
      }
    }
    // the two centre uprights, at the ends only, holding the ridge up
    const ridgePoleGeo = new THREE.CylinderGeometry(T.pole, T.pole, T.ridge, 8);
    for (const pz of [-T.z, T.z]) {
      const p = new THREE.Mesh(ridgePoleGeo, matPole);
      p.position.set(0, T.ridge / 2, pz);
      tent.add(p); poles.push(p);
    }
    const beamGeo = new THREE.BoxGeometry(0.08, 0.08, T.z * 2);
    for (const [bx, by] of [[-T.x, T.eave], [T.x, T.eave], [0, T.ridge]]) {
      const b = new THREE.Mesh(beamGeo, matPole);
      b.position.set(bx, by, 0);
      tent.add(b);
    }
    /* The rafters: eave up to ridge, one at every bay. The sign is worth a
       word — a box lying along +X and rotated by +theta about Z lifts its
       +X end, and the LEFT rafter is the one that rises with x. */
    const braceGeo = new THREE.BoxGeometry(T.x, 0.055, 0.055);
    const pitch = Math.atan2(T.ridge - T.eave, T.x);
    for (const sx of [-1, 1]) {
      for (const pz of POLE_Z) {
        const b = new THREE.Mesh(braceGeo, matPole);
        b.position.set(sx * T.x / 2, T.eave + (T.ridge - T.eave) / 2, pz);
        b.rotation.z = -sx * pitch;
        tent.add(b);
      }
    }

    /* The canvas. ONE plane laid flat and folded along its own middle, not
       two panels rotated into place: a PlaneGeometry turned by -90° about X
       maps its local z straight onto world Y, so the ridge is a line of
       vertices pushed up and the whole roof — pitch, sag and the breathing
       in updateNotes — is one array of heights. Both ends are left open,
       which is how these actually go up and is also what lets you see the
       block rising behind the altar from anywhere in the aisle.          */
    const canvasGeo = new THREE.PlaneGeometry(T.x * 2, T.z * 2, 12, 10);
    {
      const p = canvasGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) {
        p[i + 2] = T.ridge - (Math.abs(p[i]) / T.x) * (T.ridge - T.eave);
      }
      canvasGeo.attributes.position.needsUpdate = true;
      canvasGeo.computeVertexNormals();
    }
    const canvasBase = canvasGeo.attributes.position.array.slice();
    const roof = new THREE.Mesh(canvasGeo, matCanvas);
    roof.rotation.x = -Math.PI / 2;
    roof.receiveShadow = true;
    tent.add(roof);

    /* The side skirts — a metre of canvas hanging off each eave, so the tent
       has walls that stop at chest height and the dark outside shows under
       them. It frames every shot in here. One geometry, both sides: they
       breathe together, which at opposite ends of a twelve metre tent reads
       as one breeze rather than as a copy. */
    const skirtGeo = new THREE.PlaneGeometry(T.z * 2, 1.0, 10, 1);
    const skirtBase = skirtGeo.attributes.position.array.slice();
    const skirtL = new THREE.Mesh(skirtGeo, matCanvas);
    skirtL.rotation.y = Math.PI / 2;
    skirtL.position.set(-T.x, T.eave - 0.5, 0);
    tent.add(skirtL);
    const skirtR = new THREE.Mesh(skirtGeo, matCanvas);
    skirtR.rotation.y = -Math.PI / 2;
    skirtR.position.set(T.x, T.eave - 0.5, 0);
    tent.add(skirtR);

    /* The fluorescent tubes. Twelve of them wired along the three beams —
       and four point lights, because twelve would be twelve, and four spread
       down the ridge give the same flat cold wash for a third of the cost.
       This is the chapter's key light and its whole signature: a white box
       standing in a blue night.                                           */
    const tubeGeo = new THREE.BoxGeometry(0.055, 0.055, 1.22);
    const tubes = [];
    for (const [tx, ty] of [[-T.x + 0.12, T.eave - 0.10],
                            [T.x - 0.12, T.eave - 0.10],
                            [0, T.ridge - 0.14]]) {
      for (const tz of [-6.4, -2.1, 2.1, 6.4]) {
        const tb = new THREE.Mesh(tubeGeo, matTube);
        tb.position.set(tx, ty, tz);
        tent.add(tb); tubes.push(tb);
      }
    }
    const tentLights = [];
    const LIT_Z = LOW ? [-4.2, 4.2] : [-6.4, -2.1, 2.1, 6.4];
    for (const lz of LIT_Z) {
      /* Tuned DOWN from the first pass, which lit the tent like a school
         fête: from outside it was the box of light it should be, but from
         inside everything was flat and washed and the canvas read as a
         circus. A cheap tube is not white either — the tint is the faint
         warm green every one of these has. */
      const l = new THREE.PointLight(0xdde6d8, LOW ? 6 : 3.6, 15, 1.55);
      l.position.set(0, T.ridge - 0.30, lz);
      tent.add(l); tentLights.push(l);
    }
    /* One of them casts, and only one. Shadows here are frozen after the
       first few frames (the engine redraws them on demand), so a static
       crowd under a static light costs one map and then nothing. */
    const key = new THREE.SpotLight(0xdfe8e2, LOW ? 0 : 9, 22, Math.PI / 3.1, 0.62, 1.5);
    key.position.set(0.4, T.ridge + 0.6, -1.0);
    key.target.position.set(0, 0, -3.0);
    key.castShadow = !LOW;
    if (!LOW) {
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.bias = -0.0012;
      key.shadow.camera.near = 1; key.shadow.camera.far = 26;
    }
    tent.add(key, key.target);
    /* Into `owned` as well, exactly as chapter 1 does its sodium lamps:
       Light.dispose() is what frees a 1024x1024 shadow map, and
       world.traverse() never reaches a light, because a light has neither
       geometry nor material. renderer.info does not count render targets,
       so leaktest would not have caught this one. */
    owned.push(key, key.target);

    /* A little bounce off the canvas. A tent lit from inside is not a room
       with one lamp in it — the roof throws most of the light back down, and
       without this the crowd is a field of black silhouettes. */
    /* The light under the canvas, and in a morning it is most of what lights
       the crowd: sky above, hot tarmac below. */
    const bounce = new THREE.HemisphereLight(0xcadcf0, 0x9a9384, 0.72);
    bounce.position.set(0, T.eave, 0);
    tent.add(bounce);

    /* ================================================================== */
    /* THE ALTAR                                                          */
    /* ================================================================== */
    const altar = new THREE.Group();
    altar.position.set(ALTAR.x, 0, ALTAR.z);
    world.add(altar);

    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.08, 0.95), matWood);
    tableTop.position.y = 0.90;
    tableTop.castShadow = true; tableTop.receiveShadow = true;
    altar.add(tableTop);
    // the red cloth over it, hanging to the ground at the front
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.90, 1.02), matCloth);
    cloth.position.y = 0.45;
    cloth.receiveShadow = true;
    altar.add(cloth);
    const clothTrim = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.10, 1.04), matGold);
    clothTrim.position.y = 0.14;
    altar.add(clothTrim);

    /* What is on it. Three urns of joss, two pairs of candles, three plates
       of fruit and a stack of paper — the standard setting, and every one of
       them is a cylinder or a box because at this light level that is all
       any of them needs to be. */
    const urnGeo = new THREE.CylinderGeometry(0.13, 0.15, 0.20, 12);
    const jossTips = [];
    const jossGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.42, 4);
    const tipGeo = new THREE.SphereGeometry(0.012, 6, 5);
    const matTip = new THREE.MeshBasicMaterial({ color: 0xff7a1e, fog: false });
    for (const ux of [-0.85, 0, 0.85]) {
      const urn = new THREE.Mesh(urnGeo, matLacquer);
      urn.position.set(ux, 1.04, 0);
      urn.castShadow = true;
      altar.add(urn);
      for (let i = 0; i < 7; i++) {
        const st = new THREE.Mesh(jossGeo, matWood);
        const a = (i / 7) * Math.PI * 2;
        st.position.set(ux + Math.cos(a) * 0.055, 1.30, Math.sin(a) * 0.055);
        st.rotation.z = Math.cos(a) * 0.10;
        st.rotation.x = -Math.sin(a) * 0.10;
        altar.add(st);
        const tip = new THREE.Mesh(tipGeo, matTip);
        tip.position.set(st.position.x * 1.02, 1.51, st.position.z * 1.02);
        altar.add(tip); jossTips.push(tip);
      }
    }
    const candleGeo = new THREE.CylinderGeometry(0.045, 0.05, 0.34, 10);
    const flameGeo = new THREE.ConeGeometry(0.028, 0.10, 6);
    const matFlame = new THREE.MeshBasicMaterial({ color: 0xffc247, fog: false });
    const flames = [];
    for (const cx of [-1.28, 1.28]) {
      const cd = new THREE.Mesh(candleGeo, matCloth);
      cd.position.set(cx, 1.11, 0.06);
      cd.castShadow = true;
      altar.add(cd);
      const fl = new THREE.Mesh(flameGeo, matFlame);
      fl.position.set(cx, 1.33, 0.06);
      altar.add(fl); flames.push(fl);
    }
    const plateGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.05, 12);
    const fruitGeo = new THREE.SphereGeometry(0.055, 8, 6);
    const matFruit = new THREE.MeshStandardMaterial({ color: 0xc4761f, roughness: 0.66 });
    for (const px of [-0.45, 0.45]) {
      const pl = new THREE.Mesh(plateGeo, matGold);
      pl.position.set(px, 0.965, 0.30);
      altar.add(pl);
      for (let i = 0; i < 4; i++) {
        const fr = new THREE.Mesh(fruitGeo, matFruit);
        fr.position.set(px + (i % 2 ? 0.06 : -0.06), 1.03,
                        0.30 + (i < 2 ? 0.05 : -0.05));
        altar.add(fr);
      }
    }

    /* THE NOTE. The thread out of chapter one, lying on the corner of the
       altar table where it should have been put back a week ago — and also
       what the engine textures the player's in-hand note from. */
    const noteMat = new THREE.MeshStandardMaterial({
      map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
    const heroNote = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), noteMat);
    heroNote.rotation.x = -Math.PI / 2;
    heroNote.rotation.z = 0.24;
    heroNote.position.set(1.02, 0.945, 0.34);
    heroNote.receiveShadow = true;
    altar.add(heroNote);
    // and a loose stack of them beside it, because someone has been folding
    const stackGeo = new THREE.BoxGeometry(0.20, 0.035, 0.11);
    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(stackGeo, matPaper);
      st.position.set(-1.02, 0.955 + i * 0.033, 0.30);
      st.rotation.y = (Math.random() - 0.5) * 0.22;
      altar.add(st);
    }

    /* The effigy behind the altar. Da Shi Ye — the paper figure that stands
       over every seventh-month altar in Singapore. Stylised on purpose:
       tall, red and gold, mostly in silhouette against the block. Making it
       detailed would make it the subject of the shot, and it is not. */
    const effigy = new THREE.Group();
    effigy.position.set(0, 0, -0.75);
    /* (v21.16: never drawn — a figure of cylinders and boxes that stood only until the Guan Gong scan landed in its
       place; Chad's rule is no block figures anywhere, so a failed download leaves the plinth bare) */
    effigy.visible = false;
    altar.add(effigy);
    const eBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.62, 1.85, 10), matCloth);
    eBody.position.y = 0.93;
    eBody.castShadow = true;
    effigy.add(eBody);
    /* The face is painted paper, not gold leaf: a flat pale mask with a gold
       crown over it. In the first pass the head was matGold, which caught the
       altar's flame at full strength and read as a lamp on a cone. */
    const matEffigyFace = new THREE.MeshStandardMaterial({
      color: 0x9c8f7a, roughness: 0.92, metalness: 0.02 });
    const eHead = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.40, 0.28), matEffigyFace);
    eHead.position.y = 2.06;
    eHead.castShadow = true;
    effigy.add(eHead);
    // the eyes and mouth, three dark slots, which is all a face needs at this range
    const matSlot = new THREE.MeshBasicMaterial({ color: 0x140f0c, fog: true });
    for (const [ex, ey, ew, eh] of [[-0.08, 2.12, 0.08, 0.035],
                                    [0.08, 2.12, 0.08, 0.035],
                                    [0, 1.96, 0.13, 0.03]]) {
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(ew, eh), matSlot);
      sl.position.set(ex, ey, 0.145);
      effigy.add(sl);
    }
    const eCrown = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.30, 6), matGold);
    eCrown.position.y = 2.40;
    effigy.add(eCrown);
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.10), matCloth);
      arm.position.set(sx * 0.42, 1.30, 0.06);
      arm.rotation.z = sx * 0.30;
      effigy.add(arm);
    }

    /* The two giant joss sticks, one either side of the altar. They are a
       metre taller than anyone here and their tips are the only orange in
       the front of the tent. */
    const bigJossGeo = new THREE.CylinderGeometry(0.055, 0.075, 2.6, 10);
    const bigTipGeo = new THREE.SphereGeometry(0.075, 8, 6);
    const bigTips = [];
    for (const bx of [-2.0, 2.0]) {
      const bj = new THREE.Mesh(bigJossGeo, matCloth);
      bj.position.set(bx, 1.30, 0.10);
      bj.castShadow = true;
      altar.add(bj);
      const bt = new THREE.Mesh(bigTipGeo, matTip);
      bt.position.set(bx, 2.62, 0.10);
      altar.add(bt); bigTips.push(bt); jossTips.push(bt);
    }

    /* The altar's own light — and the one the CONTRACT names `fireLight`,
       which is what the engine warms the player's hands from as they come up
       the aisle. Candles, joss and the paper on the table: it flickers,
       because all three of those do.                                      */
    // a candle in daylight is a candle, not a bonfire
    const fireLight = new THREE.PointLight(0xff8b33, 3.4, 9, 1.7);
    fireLight.position.set(ALTAR.x, 1.35, ALTAR.z + 0.30);
    scene.add(fireLight);
    owned.push(fireLight);

    /* ================================================================== */
    /* THE BRAZIER                                                        */
    /* ================================================================== */
    /* Out at the tent's edge, where it has to be. Chapter 1's burner idiom
       exactly: a drum, a hot mouth, embers going up. */
    const brazier = new THREE.Group();
    brazier.position.set(BRAZ.x, 0, BRAZ.z);
    world.add(brazier);
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.40, 0.86, 14, 1, true), matMetal);
    drum.position.y = 0.43;
    drum.material.side = THREE.DoubleSide;
    drum.castShadow = true; drum.receiveShadow = true;
    brazier.add(drum);
    const ash = new THREE.Mesh(
      new THREE.CylinderGeometry(0.40, 0.40, 0.05, 14),
      new THREE.MeshStandardMaterial({ color: 0x1b1512, roughness: 1 }));
    ash.position.y = 0.70;
    brazier.add(ash);
    const mouth = new THREE.Mesh(
      new THREE.CircleGeometry(0.38, 14),
      new THREE.MeshBasicMaterial({ color: 0xff6a12, fog: false }));
    mouth.rotation.x = -Math.PI / 2;
    mouth.position.y = 0.73;
    brazier.add(mouth);
    const brazLight = new THREE.PointLight(0xff7220, 2.8, 7, 1.8);
    brazLight.position.set(BRAZ.x, 1.05, BRAZ.z);
    scene.add(brazLight);
    owned.push(brazLight);
    /* "Chapter 1's burner idiom exactly": so it is chapter 1's burner as that chapter has it now (1 Jan 2027, Chad's R396), by day (masters/up/ch1/deck, BURNER=1 DAY=1): the steel drum with its hatch and its holes, and a fire that is fire, as bright as its lamp is; the old drum, its ash and its mouth are laid aside under it */
    let BRAZFIRE = null;
    if (ctx.props && ctx.props.told.on && ctx.props.place) { const PR = ctx.props, pot = new THREE.Group(); pot.name = 'burner'; pot.rotation.y = -1.15; brazier.add(pot); let U1 = null;
      PR.place(pot, 'ph_burnday', { sun: [16, 26, 12], gain: 0.95, power: 1.7, top: 1.0, nightTop: [8.0], light: ['ph_burndaya'], night: ['ph_burndayan'], shade: 'ph_burndays', env: 'ph_burndayenv', with: () => [{ traverse: (f) => [drum, ash, mouth].forEach(f) }], then: (g, U) => { U.hour({ amb: [2.5, 2.45, 2.35], sun: 0, night: 0.9, lamps: 1 }); U1 = U; U.full = U.nk.value; } });
      if (PR.fire) BRAZFIRE = PR.fire(pot, { at: [0, 0.72, 0], h: 1.8, gain: 0.5, halo: 0.25, light: brazLight, full: 2.8, follow: (k) => { if (U1) U1.nk.value = U1.full * k; } }); }

    /* ================================================================== */
    /* THE PAPER TABLE, AND THE AUNTIE AT IT                              */
    /* ================================================================== */
    const paperTable = new THREE.Group();
    paperTable.position.set(PAPER.x, 0, PAPER.z);
    world.add(paperTable);
    const ptTop = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.06, 1.80), matWood);
    ptTop.position.y = 0.76;
    ptTop.castShadow = true; ptTop.receiveShadow = true;
    paperTable.add(ptTop);
    for (const [lx, lz] of [[-0.36, -0.78], [0.36, -0.78], [-0.36, 0.78], [0.36, 0.78]]) {
      const lg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), matWood);
      lg.position.set(lx, 0.37, lz);
      paperTable.add(lg);
    }
    // the stacks she is working through
    for (let i = 0; i < 9; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.20), matPaper);
      st.position.set(-0.14 + (i % 3) * 0.16, 0.835,
                      -0.62 + Math.floor(i / 3) * 0.60);
      st.rotation.y = (Math.random() - 0.5) * 0.3;
      st.castShadow = true;
      paperTable.add(st);
    }

    /* ================================================================== */
    /* v14.7 · THE AMULET ON HER TABLE                                    */
    /* ================================================================== */
    /* Chad: "On the table where the auntie model is, there should be an
       amulet placed on the table, that has exclamation mark and the glowing
       effect to obviously show it can be interacted." It stands on a small
       red cushion against a little wooden easel at the table's NEAR end —
       the end the player walks up to from the back of the tent, clear of her
       stacks — face to him, leaning back so it looks up at a standing eye.
       The `!` is the engine's hotspot mark; the glow is this chapter's: a
       warm halo behind it that breathes, a ring of light on the wood, motes
       rising, and the amulet's own colours lit from within. All of that is
       shown in PLAY only — the film and the scenes see a thing on a table,
       not a game's marker. It is larger than the real thing (a small Rian is
       about three centimetres) because it has to read from the aisle. The
       table copy is shown exactly while the player does not hold the amulet
       (updateAmulet), so a resume, a replay and a pickup all agree. */
    const AM = { x: PAPER.x, z: PAPER.z + 0.78 };
    const AM_TOP = 0.79;                              // the table's top surface
    const AM_H = 0.105;                               // the model's height on the table, m (photographed from the aisle)
    const AM_TILT = -0.22;                            // leaning back, face up to the eye
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.12), matCloth);
    cushion.position.set(AM.x, AM_TOP + 0.013, AM.z);
    cushion.castShadow = !LOW; cushion.receiveShadow = true;
    world.add(cushion);
    /* smaller than the amulet and right behind it, so from the front it is
       hidden and it only explains, from above, why the thing stands up */
    const easel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.055, 0.006), matWood);
    easel.position.set(AM.x, AM_TOP + 0.026 + 0.026, AM.z - 0.02);
    easel.rotation.x = AM_TILT;
    world.add(easel);
    const amuletRoot = new THREE.Group();             // what she gives: hidden while he holds it
    amuletRoot.position.set(AM.x, AM_TOP, AM.z);
    world.add(amuletRoot);
    const amTilt = new THREE.Group();                 // pivots at the amulet's foot, on the cushion
    amTilt.position.y = 0.026;
    amTilt.rotation.x = AM_TILT;
    amuletRoot.add(amTilt);
    /* v14.14: TWO LEVELS OF ONE AMULET. Chad: "ALL amulets must always show
       full quality." The full scan is 957k triangles, and the table is in
       view from most of the tent — drawn all the time it would be a
       phone-heating cost for a thing a few pixels wide. So the light
       `phiboon` is what stands there from afar and the full `phiboonhd` takes
       over inside AM_NEAR, where the amulet is big enough on screen for the
       difference to be seen. three's LOD picks by distance to whatever camera
       is drawing, so a cutscene close-up gets the full one too. */
    const AM_NEAR = 1.6;
    const amLod = new THREE.LOD();
    amTilt.add(amLod);
    // the stand-in until the model lands: a gold oval the same size
    const amStandIn = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.008, 24), matGold);
    amStandIn.rotation.x = Math.PI / 2;
    amStandIn.scale.set(1, 1, 1.55);
    amStandIn.position.y = AM_H / 2;
    amTilt.add(amStandIn);
    const amMats = [];                                 // the model's own, lit from within while it waits
    /* the model lands through loadGLB, which is declared with the bought
       models below — called from there (a const this early is still in its
       temporal dead zone while build() runs down to it) */
    function amuletModelLanded(gltf, near) {
      const m = gltf.scene;
      m.scale.setScalar(AM_H);                        // baked to a unit height (tools/prepamulet.mjs)
      m.position.y = AM_H / 2;                        // and centred: its foot on the cushion
      m.traverse(o => {
        if (!o.isMesh) return;
        /* v14.16: BOTH levels cast. The shadow map is drawn on demand, in
           whatever frame comes next, and LOD shows only one level in it — so
           a redraw taken while the camera stood inside AM_NEAR (a Continue
           saved at the table) used to leave the amulet with no shadow for
           the rest of the chapter. Only one level is ever visible, and an
           on-demand map costs nothing per frame. */
        o.castShadow = !LOW;
        for (const mt of (Array.isArray(o.material) ? o.material : [o.material])) {
          if (mt && mt.emissive) { mt.emissive.set(0xffffff); mt.emissiveIntensity = 0; amMats.push(mt); }
        }
      });
      amLod.addLevel(m, near ? 0 : AM_NEAR);          // v14.14: the near level is the full scan
      amStandIn.visible = false;
    }
    /* small and warm: additive light over her cream paper stacks sums to
       white, so the first, 40 cm halo blew the stack behind it out (seen in
       the photograph from the aisle); this one is a glow ROUND the amulet */
    const amHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(255,190,92,0.75)', 'rgba(255,150,40,0)'),
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    amHalo.position.set(0, 0.026 + AM_H * 0.5, -0.012);
    amHalo.scale.setScalar(0.22);
    amuletRoot.add(amHalo);
    const amRing = new THREE.Mesh(new THREE.RingGeometry(0.105, 0.15, 40), new THREE.MeshBasicMaterial({
      color: 0xffc65a, transparent: true, opacity: 0, side: THREE.DoubleSide,
      depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    amRing.rotation.x = -Math.PI / 2;
    amRing.position.y = 0.004;
    amuletRoot.add(amRing);
    const moteMat = new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(255,236,178,1)', 'rgba(255,200,90,0)'), color: 0xffffff,
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
    const amMotes = [];
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Sprite(moteMat);
      s.userData.ph = i / 7; s.userData.a = i * 2.39;
      amuletRoot.add(s); amMotes.push(s);
    }
    /* what a tap or an unlocked click lands on: a ball round the amulet a
       little bigger than it, because at arm's length on a phone the thing
       itself is a thumbnail. Never drawn; a raycast still finds it. */
    const amProxy = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false }));
    amProxy.position.y = 0.026 + AM_H * 0.5;
    amuletRoot.add(amProxy);
    function updateAmulet(t) {
      amuletRoot.visible = !(kit && kit.has && kit.has('amulet'));
      const show = amuletRoot.visible && getState() === 'play';
      amHalo.visible = amRing.visible = show;
      for (const s of amMotes) s.visible = show;
      for (const mt of amMats) {
        // under the strict CSP the sheet arrives after the parse (rescueTextures)
        if (!mt.emissiveMap && mt.map) { mt.emissiveMap = mt.map; mt.needsUpdate = true; }
      }
      if (!show) { for (const mt of amMats) mt.emissiveIntensity = 0; return; }
      const beat = 0.5 + 0.5 * Math.sin(t * 2.6);
      amHalo.material.opacity = 0.38 + 0.32 * beat;
      amHalo.scale.setScalar(0.19 + 0.05 * beat);
      amRing.material.opacity = 0.12 + 0.24 * beat;
      for (const mt of amMats) mt.emissiveIntensity = 0.16 + 0.30 * beat;
      for (const s of amMotes) {
        const k = (t * 0.26 + s.userData.ph) % 1, a = s.userData.a + t * 0.6;
        const r = 0.05 + 0.03 * Math.sin(s.userData.a * 3 + t);
        s.position.set(Math.cos(a) * r, 0.03 + k * 0.36, Math.sin(a) * r * 0.6);
        s.scale.setScalar(0.024 * Math.sin(Math.PI * k));
      }
    }

    /* ================================================================== */
    /* PEOPLE                                                             */
    /* ================================================================== */
    /* A figure is five boxes and a sphere. At this light level, under a
       fluorescent tube, at four metres and up, that is genuinely enough —
       and it means the named ones can be posed by a cutscene, which a
       bought model would not have let us do without a rig.               */
    function figure({ shirt, seated = false, h = 1.0 }) {
      const g = new THREE.Group();
      const hipY = seated ? 0.46 : 0.86;
      /* Slightly tapered and shallower than the first pass, which from three
         metres behind read as a row of filing cabinets with heads on. A
         cylinder with six sides is the same cost as a box and has corners
         that catch the light differently, which is most of the difference. */
      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.155, 0.185, 0.56, 6), shirt);
      torso.position.y = (hipY + 0.30) * h;
      torso.scale.set(1.14, 1, 0.78);
      torso.rotation.y = Math.PI / 6;
      torso.castShadow = !LOW;
      const shoulders = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.13, 0.20), shirt);
      shoulders.position.y = (hipY + 0.55) * h;
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.06, 0.09, 6), matSkin);
      neck.position.y = (hipY + 0.66) * h;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), matSkin);
      head.position.y = (hipY + 0.775) * h;
      head.castShadow = !LOW;
      /* A cap of hair, TILTED BACK. A sphere-cap sitting flat on top of a
         head is a mushroom from behind and a bowl cut from the front; tipping
         it puts the coverage where hair actually is — the crown and the back
         of the skull — and leaves the face clear. */
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.113, 10, 8,
        0, Math.PI * 2, 0, Math.PI * 0.60), matHair);
      hair.position.y = (hipY + 0.775) * h;
      hair.position.z = -0.012;
      hair.rotation.x = -0.34;
      g.add(torso, shoulders, neck, head, hair);
      if (seated) {
        const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.13, 0.38), matDark);
        thigh.position.set(0, 0.44 * h, 0.16);
        const shin = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.14), matDark);
        shin.position.set(0, 0.23 * h, 0.35);
        g.add(thigh, shin);
      } else {
        const legs = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.86, 0.20), matDark);
        legs.position.y = 0.43 * h;
        legs.castShadow = !LOW;
        g.add(legs);
      }
      /* v21.16: NEVER DRAWN. These were the tent's people before Chad's models were, and since v4.7 each has stood
         only until its model landed (or for good if the download failed). Chad's rule since v21.16 is no block figures
         anywhere: every part is hidden from the start, and the group stays — an invisible handle the seat deal, the
         scenes (the medium's head) and the colliders still read — so a model that never arrives leaves an empty seat,
         never a box with a ball on it. */
      for (const c of g.children) c.visible = false;
      g.userData.head = head;
      g.userData.hair = hair;
      g.userData.torso = torso;
      return g;
    }

    /* ------------------------------------------------------ the seating ---
       Forty-eight red plastic chairs in six rows of eight, split by a metre
       of aisle down the middle — instanced, so the whole audience's
       furniture is one draw call.

       The chair is four pieces so it can be four InstancedMeshes sharing one
       set of per-instance matrices. Merging them into a single geometry
       would be one call instead of four and would need BufferGeometryUtils,
       which the chapter contract does not hand a chapter. Four is fine. */
    const N_CHAIR = ROW_Z.length * COL_X.length;
    const seatIM = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.44, 0.045, 0.42), matPlastic, N_CHAIR);
    const backIM = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.44, 0.42, 0.045), matPlastic, N_CHAIR);
    const legIM = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.40, 0.42, 0.36), matChairLeg, N_CHAIR);
    for (const im of [seatIM, backIM, legIM]) {
      im.castShadow = !LOW;
      im.receiveShadow = true;
      im.frustumCulled = false;
      world.add(im);
    }

    const _m = new THREE.Matrix4(), _q = new THREE.Quaternion();
    const _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
    const chairRot = new Float32Array(N_CHAIR);      // so scenes can turn one
    const chairAt = [];                              // and know where it is

    function placeChair(i) {
      const at = chairAt[i];
      _e.set(0, chairRot[i], 0); _q.setFromEuler(_e);
      _p.set(at.x, 0.465, at.z);
      seatIM.setMatrixAt(i, _m.compose(_p, _q, _s));
      _p.set(at.x - Math.sin(chairRot[i]) * -0.19, 0.70,
             at.z - Math.cos(chairRot[i]) * -0.19);
      backIM.setMatrixAt(i, _m.compose(_p, _q, _s));
      _p.set(at.x, 0.23, at.z);
      legIM.setMatrixAt(i, _m.compose(_p, _q, _s));
      if (chairIM) {                 // the bought chair stands on its origin,
        _p.set(at.x, 0, at.z);       // orientation baked into its geometry
        chairIM.setMatrixAt(i, _m.compose(_p, _q, _s));
        if (chairShade) chairShade.setMatrixAt(i, _m);
      }
    }
    let chairIM = null;                    // v4.7: set when the real chair lands
    let chairShade = null;                 // v35.0: the soft dark under each: on a phone nothing here cast a shadow, and forty-eight chairs floated over the ground
    let medMixer = null, medHead = null;   // the tang-ki model (v4.8, remade v5.06)
    /* v5.07: his takes, by name, and the switch between them. `fade` 0 is a
       HARD CUT that also bakes the new pose immediately — used where a
       scene CUTS to him (the face-to-face) rather than easing, so no blend
       is visible on the first frame of the new shot. */
    let medActs = null, medCur = '';
    /* v5.19: the mixer's own rate, and the reason it needs one. Until now
       it was `drumBeat` itself, and drumBeat is the RITUAL's tempo, which
       every scene drives to 0 to still the tent — which also stopped HIS
       clips dead. So his idle froze mid-breath through the long hold that
       is the whole point of scene A, the face-to-face in scene B was a
       statue, and the magic take he is asked for ran at up to 3.4x and then
       stuck. Chad found it: "why is the tangki animation always frozen in
       the cutscenes". A named take is a PERFORMANCE and plays at its own
       speed; only the idle takes the ritual's tempo, and never below a
       floor, because a man at rest still breathes. A scene that wants him
       genuinely motionless sets `medRate = 0` and says so. */
    let medRate = null;              // null = follow the ritual
    const medPlay = (name, ts = 1, fade = 0.34) => {
      if (!medMixer || !medActs || !medActs[name] || medCur === name) return;
      const nx = medActs[name], old = medCur && medActs[medCur];
      nx.reset(); nx.setEffectiveTimeScale(ts); nx.setEffectiveWeight(1);
      if (fade > 0) {
        nx.fadeIn(fade).play();
        if (old) old.fadeOut(fade);
      } else {
        nx.play();
        for (const a of Object.values(medActs)) if (a !== nx) a.stop();   // a hard cut is hard
        medMixer.update(0.0001);
      }
      medCur = name;
    };
    let encikMixers = [];                  // the audience's shared skeletons (v4.8)
    const specialMixers = [];              // characters with a skeleton of their own (v5.05)
    /* v5.21 — the auntie's clock is her own; v5.22 — she is Chad's GRANNY
       (kana moved to the brazier, below) and she brings two takes of her
       own, so idle and talking are two different things: `Stand_and_Chat`
       loops in play, and `Talk_Passionately` crossfades in while a scene
       holds `stage.auntTalk`, then fades back out. The two takes were
       authored half a metre apart — each take's foot centre is measured at
       load (`auntRoot`) and `auntSlide` moves the model by the blend
       weight, so what the mixer blends in pose the slide undoes in place
       and her feet stay on her spot through a fade. `auntIdle` is the hard
       cut restore()/reset() need: a skipped scene leaves her idle. */
    let auntMixer = null, auntIdleAct = null, auntTalkAct = null, auntModel = null;
    let auntTalk = false;
    const auntRoot = { idle: new THREE.Vector3(), talk: new THREE.Vector3() };
    const auntSlide = (w) => {
      if (!auntModel) return;
      w = Math.min(1, Math.max(0, w));
      auntModel.position.x = -(auntRoot.idle.x + (auntRoot.talk.x - auntRoot.idle.x) * w);
      auntModel.position.z = -(auntRoot.idle.z + (auntRoot.talk.z - auntRoot.idle.z) * w);
    };
    const auntIdle = () => {
      auntTalk = false;
      if (!auntMixer) return;
      auntMixer.stopAllAction();
      /* a stopped action keeps its last effective weight, and the slide
         reads that weight every frame — so it is zeroed by hand */
      auntTalkAct.setEffectiveWeight(0);
      auntIdleAct.reset().setEffectiveWeight(1).play();
      auntMixer.update(0.001);
      auntSlide(0);
    };
    const auntSet = (v) => {
      v = !!v;
      if (v === auntTalk) return;
      auntTalk = v;
      if (!auntMixer) return;
      const from = v ? auntIdleAct : auntTalkAct, to = v ? auntTalkAct : auntIdleAct;
      to.reset().setEffectiveWeight(1).play();
      from.crossFadeTo(to, 0.5, false);
    };

    let ci = 0;
    for (let r = 0; r < ROW_Z.length; r++) {
      for (let c = 0; c < COL_X.length; c++) {
        chairAt.push({ x: COL_X[c], z: ROW_Z[r], row: r, col: c });
        /* Everyone faces the altar. Everyone except one: row four, third
           seat in, is turned right round — which is the chapter, in a
           single line of data. */
        chairRot[ci] = (r === ODD.row && c === ODD.col) ? Math.PI : 0;
        chairRot[ci] += (Math.random() - 0.5) * 0.16;   // nobody lines up neatly
        placeChair(ci);
        ci++;
      }
    }
    const ODD_I = ODD.row * COL_X.length + ODD.col;
    const BACK_I = BACK.row * COL_X.length + BACK.col;
    /* every place that says "the chair matrices moved" says it to THIS list,
       because v4.7 adds a fourth instanced mesh (the bought chair) to it at
       load time and none of those places should have to know */
    const chairIMs = [seatIM, backIM, legIM];
    for (const im of chairIMs) im.instanceMatrix.needsUpdate = true;

    /* ------------------------------------------------------- the audience
       Thirty-one of the forty-eight seats taken, scattered rather than
       filled front to back, because nobody sits in the front row until they
       have to. The odd chair is EMPTY, and so are the two either side of it.

       Individual groups rather than instances: thirty-one figures of six
       small meshes each is under two hundred objects, they need per-person
       colours and a per-person breathing offset anyway, and it keeps
       dispose() to one traverse. */
    const SHIRTS = [0x37424e, 0x4a443b, 0x2c343d, 0x554a40, 0x333c45,
                    0x453b34, 0x3b434f, 0x4b433a, 0x2f3843, 0x50483d];
    const shirtMats = SHIRTS.map(c => new THREE.MeshStandardMaterial({
      color: c, roughness: 0.86, metalness: 0.02 }));
    const crowd = [];
    const crowdRoot = new THREE.Group();
    world.add(crowdRoot);
    const TAKEN = new Set();
    {
      // a deterministic-ish scatter: skip the odd chair and its neighbours,
      // thin the front row out, and leave a few gaps everywhere else
      let n = 0;
      for (let i = 0; i < N_CHAIR; i++) {
        const at = chairAt[i];
        if (i === ODD_I || i === ODD_I - 1 || i === ODD_I + 1) continue;
        if (i === BACK_I) continue;
        if (at.row === 0 && at.col % 2 === 0) continue;
        if ((i * 7 + 3) % 5 === 0) continue;
        if (LOW && (i % 2)) continue;
        TAKEN.add(i);
        const f = figure({ shirt: shirtMats[n % shirtMats.length], seated: true,
                           h: 0.94 + (i % 5) * 0.022 });
        f.position.set(at.x, 0, at.z);
        f.rotation.y = chairRot[i] + Math.PI;   // facing the altar, like the chair
        f.userData.ph = (i * 1.37) % 6.28;
        f.userData.baseY = 0;
        f.userData.seat = i;                  // so the model loaders can find it
        crowdRoot.add(f);
        crowd.push(f);
        n++;
      }
    }
    /* WHICH OF THE SIX KINDS SITS WHERE — v5.29, and the two guarantees
       Chad asked for are both structural.

       ONE · every model is represented. The deal is BALANCED before it is
       anything else: seat k starts on kind k % 6, so each kind gets
       floor(n/6) or ceil(n/6) seats and the counts can never drift. At the
       full crowd that is 19 seats as 4/3/3/3/3/3; at LOW's thinned 10 it is
       2/2/2/2/1/1. Every kind appears in BOTH, which is the requirement,
       and it holds for any n >= 6 rather than for these numbers only.

       TWO · maximum diversity, and this is the part a shuffle cannot do. A
       balanced shuffle fixes the counts and says nothing about the
       arrangement — it will happily seat three of the same man shoulder to
       shoulder, which is the repetition Chad keeps seeing. So the shuffle
       is only the starting point for a LOCAL SEARCH over the seating grid.
       Two seats are neighbours when they are within 2.30 m of each other,
       which is measured in the car park rather than in grid indices, so it
       picks up the row (0.9 m), the row behind (2.0 m) and the diagonals
       (2.19 m) and correctly does NOT bridge the 1.8 m aisle as though it
       were a normal gap. Each pair is weighted 1/distance, because the
       closer two identical faces are the more they read as a copy. Cost is
       the weighted count of neighbour pairs sharing a kind; a swap only
       changes the cost around its two seats, so each step is O(1).

       Measured, both densities: the shuffle alone leaves cost 3.08 (full)
       and 0.50 (LOW), and the search drives BOTH to exactly 0.00 — zero
       adjacent pairs out of 39 and 9 respectively. Not "fewer": none. That
       is the optimum, and it is reached in well under the iteration cap.

       Deterministic throughout — one seeded LCG for the shuffle and the
       search — so the tent is identical on every load, every device and
       every test run. */
    const SEAT_KIND = {};
    {
      const seats = [...TAKEN].sort((a, b) => a - b);
      const n = seats.length;
      const bag = seats.map((_, k) => k % KINDS.length);
      let seed = 0x9E3779B1 >>> 0;
      const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      for (let k = n - 1; k > 0; k--) {
        const j = Math.floor(rnd() * (k + 1));
        [bag[k], bag[j]] = [bag[j], bag[k]];
      }
      const nbr = seats.map(() => []);
      for (let a = 0; a < n; a++) {
        const A = chairAt[seats[a]];
        for (let b = a + 1; b < n; b++) {
          const B = chairAt[seats[b]];
          const d = Math.hypot(A.x - B.x, A.z - B.z);
          if (d > 2.30) continue;
          const w = 1 / d;
          nbr[a].push([b, w]); nbr[b].push([a, w]);
        }
      }
      const cost = a => { let c = 0; for (const [b, w] of nbr[a]) if (bag[b] === bag[a]) c += w; return c; };
      for (let it = 0; it < 4000; it++) {
        const a = Math.floor(rnd() * n), b = Math.floor(rnd() * n);
        if (bag[a] === bag[b]) continue;
        const before = cost(a) + cost(b);
        [bag[a], bag[b]] = [bag[b], bag[a]];
        if (cost(a) + cost(b) > before) [bag[a], bag[b]] = [bag[b], bag[a]];
      }
      seats.forEach((i, k) => { SEAT_KIND[i] = KINDS[bag[k]]; });
      /* the probe reads this: counts per kind, and how many neighbour pairs
         still share one. A number that is not 0 is a regression. */
      SEAT_KIND.__stats = () => {
        let same = 0, pairs = 0;
        for (let a = 0; a < n; a++) for (const [b] of nbr[a]) if (b > a) {
          pairs++; if (bag[a] === bag[b]) same++;
        }
        const c = {}; for (const k of KINDS) c[k] = 0;
        seats.forEach((i, k) => { c[KINDS[bag[k]]]++; });
        return { seats: n, counts: c, samePairs: same, pairs };
      };
    }

    /* Four standing at the edges — the ones who came late and the ones who
       never sit. Two of them are down by the brazier feeding it. */
    const standers = [];
    /* v5.21: THREE, not four. The second brazier figure ([3.9, -4.6]) is
       removed at Chad's ask — one woman takes the brazier alone (the
       fearful woman for one build; kana at v5.22; since v5.29 the scolding
       granny, below) — so nothing
       here is dropped by LOW any more either. */
    for (const [sx, sz, ry] of [[-4.9, 1.4, 0.15], [4.9, 2.2, -0.2],
                                [4.6, -3.9, -1.3]]) {
      const f = figure({ shirt: shirtMats[(standers.length * 3) % shirtMats.length],
                         h: 0.97 + (standers.length % 3) * 0.03 });
      f.position.set(sx, 0, sz);
      f.rotation.y = Math.PI + ry;
      f.userData.ph = standers.length * 1.9;
      crowdRoot.add(f);
      standers.push(f);
    }

    /* ------------------------------------------------------- the medium ---
       The tang-ki, on a stool in front of the altar, facing the crowd. Bare
       shoulders, a yellow sash, a flag in each hand. He is the unfamiliar
       thing in this tent and he is NOT the frightening one — the whole best
       answer turns on that, and nothing about how he is built or lit is
       allowed to argue otherwise. */
    const medium = figure({ shirt: matSkin, seated: true, h: 1.03 });
    medium.position.set(MEDIUM.x, 0, MEDIUM.z);
    medium.rotation.y = 0;                       // facing +z, at the crowd
    world.add(medium);
    // read off the figure rather than recomputed, so reset() puts his head
    // back where build() put it however the proportions are later tuned
    const MED_HEAD_Y = medium.userData.head.position.y;
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.13, 0.26), matSash);
    sash.position.set(0, 0.90, 0);
    sash.rotation.z = 0.42;
    sash.visible = false;                        // (v21.16: a part of the stand-in, never drawn — see figure())
    medium.add(sash);
    const stool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.22, 0.44, 10), matWood);
    stool.position.set(MEDIUM.x, 0.22, MEDIUM.z);
    stool.castShadow = true; stool.receiveShadow = true;
    stool.visible = false;                       // (v21.16: the stand-in's seat — he STANDS once he lands, and it was hidden then)
    world.add(stool);
    // the two flags, on short sticks, one in each hand
    const flags = [];
    for (const sx of [-1, 1]) {
      const fg = new THREE.Group();
      fg.position.set(sx * 0.40, 0.92, 0.16);
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.52, 6), matWood);
      stick.position.y = 0.10;
      const cloth2 = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.24), matCloth);
      cloth2.material = matCloth;
      cloth2.position.set(sx * 0.16, 0.28, 0);
      cloth2.rotation.y = sx * 0.4;
      fg.add(stick, cloth2);
      fg.rotation.z = -sx * 0.5;
      fg.visible = false;                        // (v21.16: held by the stand-in, never drawn — see figure())
      medium.add(fg);
      flags.push(fg);
    }

    /* ------------------------------------------------------- the priest ---
       Beside the altar with a hand drum and a stick. Older, in a dark robe,
       entirely unbothered. */
    const priest = figure({ shirt: matDark, h: 0.99 });
    priest.position.set(-1.75, 0, -6.5);
    priest.rotation.y = 0.25;
    world.add(priest);
    /* v5.21: the generated drummer is REMOVED at Chad's ask — hidden, not
       deleted, because the drum's own rhythm loop (`ritual`), the handDrum
       swing in updateNotes and the `priest` handle the scenes are given all
       keep working against an invisible man. His collision box further
       down stays too: an invisible wall where a man stood is a smaller
       risk than opening an untested path beside the altar. */
    priest.visible = false;
    const robe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.40, 0.92, 10), matDark);
    robe.position.y = 0.46;
    priest.add(robe);
    const handDrum = new THREE.Group();
    handDrum.position.set(0.30, 1.20, 0.20);
    const drumBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.07, 12), matCloth);
    drumBody.rotation.x = Math.PI / 2;
    const drumStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.010, 0.010, 0.30, 6), matWood);
    drumStick.position.set(0.10, 0.14, 0.06);
    drumStick.rotation.z = 0.6;
    handDrum.add(drumBody, drumStick);
    priest.add(handDrum);

    /* -------------------------------------------------------- the auntie --
       At the paper table, folding, with her back three-quarters to the
       ritual because she has seen it a hundred times. She is the experienced
       practitioner the source names, and the reason the best answer is the
       best answer. */
    /* Her floor-to-crown, DERIVED from the primitive rather than guessed,
       because v5.20's kana is scaled to it: figure() puts the head centre at
       (hipY + 0.775) * h with hipY 0.86 standing, and the head is a 0.105
       sphere — (0.86 + 0.775) * 0.95 + 0.105. */
    const AUNT_H = (0.86 + 0.775) * 0.95 + 0.105;      // 1.658 m
    const auntie = figure({ shirt: matFloral, h: 0.95 });
    auntie.position.set(PAPER.x - 0.86, 0, PAPER.z - 0.10);
    /* facing the table — which is at +x of her, and a figure's forward is
       +z at yaw 0, so +PI/2 faces +x. This read -PI/2 + 0.25 from v4.1 to
       v5.21, which faces -x: the primitive stood with its back to the table
       and nobody could tell, and the first real face (v5.20's kana) stood
       the same way and it showed. +PI/2 - 0.25 is the mirror: the table in
       front of her and her back three-quarters to the ritual, which is what
       the paragraph above has always said. */
    auntie.rotation.y = Math.PI / 2 - 0.25;
    world.add(auntie);
    /* v35.0 (R238 to R242): THE AUNTIE STANDS AND TURNS AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. She was swung round on the spot in one picture as the last ending begins, and went from foot to foot as she spoke */
    if (ctx.lib) { const her3 = { group: auntie, get mixer() { return auntMixer; }, get ready() { return !!auntMixer; } };
      ctx.lib.people(THREE, { who: { auntie: { P: () => her3, not: ['play'], rock: true, seed: 47, leg: 0.6, slow: 1.2 } } }); }
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), matHair);
    bun.position.set(0, 1.60, -0.10);
    bun.visible = false;                         // (v21.16: a part of the stand-in, never drawn — see figure())
    auntie.add(bun);

    /* ================================================================== */
    /* v4.7 · THE BOUGHT MODELS                                            */
    /* ================================================================== */
    /* Chad's uploads, all Sketchfab (the credits panel carries the four
       attributions): the plastic chair, the low-poly cars, the EinScan
       Guan Gong, and Encik Lim Cheng Teck sitting, who is the audience now.

       All four load the way the block model always has — async, with the
       primitives standing in until the bytes land, so nothing here is ever
       on the first frame's critical path and a failed download costs a
       nicer prop, never the chapter. Each loader HIDES what it replaces
       rather than removing it: the primitives stay in `world`, so the one
       dispose() traverse still frees everything however far the downloads
       got, which is the contract leaktest holds this chapter to.

       Sizing is never trusted from the file (the arms rig's lesson): every
       model is measured and scaled to the real-world size of the thing it
       is, and orientation corrections are baked into GEOMETRY so that the
       code that places things keeps thinking in position + yaw only.     */
    const loadGLB = (key, fn) => {
      assetBytes(key).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
        if (!alive) return;                    // disposed while the bytes flew
        rescueTextures(gltf, BUF);
        if (unifySkeletons) unifySkeletons(gltf.scene);   // v15.2: before any clone or draw (main.js)
        fn(gltf);
        redoShadows();
      }, (err) => console.warn(key + ' failed to load', err)))
        .catch(err => console.warn(key + ' failed to load', err));
    };

    /* v14.7: Chad's amulet on the auntie's table (built with the table, above) */
    loadGLB('phiboon', g => amuletModelLanded(g, false));
    loadGLB('phiboonhd', g => amuletModelLanded(g, true));   // v14.14: full detail, close up

    /* THE CHAIR — one 710-triangle mesh, instanced over every seat, and the
       three primitive instanced-meshes go dark. placeChair() already drives
       the fourth matrix set, so the odd chair, the turned chair and every
       scene that touches one keep working unchanged. */
    loadGLB('seat', (gltf) => {
      let src = null;
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
      if (!src) return;
      const geo = src.geometry.clone();
      geo.applyMatrix4(src.matrixWorld);       // the FBX wrapper's Z-up fix etc.
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const s = 0.88 / (bb.max.y - bb.min.y);  // a real plastic chair's height
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, 0);
      geo.scale(s, s, s);
      /* centre z on the SEAT PAN, not the bounding box: the pan is where a
         sitter goes, so the instance point keeps meaning "where you sit"
         whichever way the shell leans over it */
      { const pp = geo.attributes.position; let cz = 0, pn = 0;
        for (let i = 0; i < pp.count; i++) {
          const py = pp.getY(i);
          if (py > 0.32 && py < 0.48) { cz += pp.getZ(i); pn++; }
        }
        if (pn) geo.translate(0, 0, -cz / pn); }
      geo.rotateY(SEAT_YAW);                   // face -z at rotation 0, like the old ones
      chairIM = new THREE.InstancedMesh(geo, src.material, N_CHAIR);
      chairIM.castShadow = !LOW;
      chairIM.receiveShadow = true;
      chairIM.frustumCulled = false;
      world.add(chairIM);
      chairIMs.push(chairIM);
      { const N = 96, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N), W = 0.86;
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = ((i + 0.5) / N - 0.5) * W, v = ((j + 0.5) / N - 0.5) * W, dx = Math.max(0, Math.abs(u) - 0.13), dz = Math.max(0, Math.abs(v) - 0.13), r = Math.min(1, Math.hypot(dx, dz) / 0.28), a = 0.46 * (1 - r) * (1 - r) * (1 + 2 * r), q = Math.hypot(Math.abs(u) - 0.21, Math.abs(v) - 0.2); im.data[(j * N + i) * 4 + 3] = 255 * Math.min(0.72, a + 0.4 * Math.exp(-(q * q) / 0.0016)); }
        x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c), g = new THREE.PlaneGeometry(W, W); g.rotateX(-Math.PI / 2); g.translate(0, 0.016, 0);
        chairShade = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ map: t, color: 0x0a0c10, transparent: true, depthWrite: false }), N_CHAIR); chairShade.frustumCulled = false; chairShade.renderOrder = -1; chairShade.name = 'chairShade'; world.add(chairShade); chairIMs.push(chairShade); }
      for (let i = 0; i < N_CHAIR; i++) placeChair(i);
      chairIM.instanceMatrix.needsUpdate = true; chairShade.instanceMatrix.needsUpdate = true;
      for (const im of [seatIM, backIM, legIM]) im.visible = false;
    });

    /* THE CARS — four in the file; each is re-centred onto its own origin,
       scaled to a sedan's length, and parked where the boxes were plus two
       more spots, nose-in and nose-out so the row reads parked rather than
       placed. All outside the player's bounds, same as the boxes.        */
    loadGLB('cars', (gltf) => {
      gltf.scene.updateMatrixWorld(true);
      const bodies = [];
      gltf.scene.traverse(o => { if (o.isMesh) bodies.push(o); });
      const spots = [[-9.6, 3.2, 0.10], [9.9, 6.4, 3.05],
                     [-10.4, 9.8, -0.06], [10.3, -1.6, 3.18]];
      bodies.slice(0, spots.length).forEach((m, i) => {
        const geo = m.geometry.clone();
        geo.applyMatrix4(m.matrixWorld);
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        const s = 4.35 / Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
        geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        geo.scale(s, s, s);
        const car = new THREE.Mesh(geo, m.material);
        car.castShadow = !LOW;
        car.receiveShadow = true;
        car.position.set(spots[i][0], 0, spots[i][1]);
        car.rotation.y = spots[i][2];
        world.add(car);
      });
      for (const c of boxCars) c.visible = false;
    });

    /* GUAN GONG — the scan, standing where the paper effigy stood, behind
       the altar and over it, facing the crowd. The effigy goes dark the
       moment he lands. */
    loadGLB('guangong', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b1 = new THREE.Box3().setFromObject(g);
      if ((b1.max.z - b1.min.z) > (b1.max.y - b1.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b1 = new THREE.Box3().setFromObject(g);
      }
      const s = 2.05 / (b1.max.y - b1.min.y);  // effigy height, statue's dignity
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      const holder = new THREE.Group();
      holder.rotation.y = GG_YAW;              // face the crowd; tuned by eye
      holder.position.set(0, 0, -0.75);        // exactly the effigy's spot
      holder.add(g);
      altar.add(holder);
      /* On a plinth, the way a deity statue stands at one of these events —
         and for the same reason here as there: the altar table is 0.94 m of
         occlusion, and a floor-standing figure is legs-first furniture from
         every seat. 0.72 m of red box puts his head above the old effigy's
         shoulders and the whole statue above the tabletop. */
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.72, 0.85), matCloth);
      plinth.position.y = 0.36;
      plinth.castShadow = !LOW; plinth.receiveShadow = true;
      holder.add(plinth);
      const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.09, 0.89), matGold);
      plinthTrim.position.y = 0.045;
      holder.add(plinthTrim);
      g.position.y += 0.72;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; } });
      effigy.visible = false;
    });

    /* THE AUDIENCE — since v4.8 ALIVE, and since v5.21 THREE PEOPLE. One
       skeleton per person would be thirty; instead N_POSE skeletons per
       KIND run that kind's own clip offstage at staggered phases, and every
       sitter's mesh POINTS AT one of them. In 'detached' bind mode a clone
       renders  its own transform · (pose in world) — the live clip, seated
       wherever its group is, one draw call per person and no skeleton of
       his own. Tints, mirroring, the seating plan (TAKEN + SEAT_KIND),
       `userData.head` and the crowdLife freeze all carry over exactly.

       Each kind hides ONLY ITS OWN seats' placeholders when it lands, so
       whichever order the three downloads arrive in — or if one never does
       — no chair is ever empty. */
    function seatKind(key) {
      loadGLB(key, (gltf) => {
        let src = null;
        gltf.scene.traverse(o => { if (o.isSkinnedMesh && !src) src = o; });
        if (!src || !gltf.animations.length) return;
        const clip = gltf.animations[0];
        const N_POSE = LOW ? 2 : 4;
        /* poseMeshes[j] is EVERY skinned mesh of pose clone j, not the first.
           The encik is one mesh, so v4.8 could take the first and be done;
           sitclap and sitangry are several (body, head, hair, eyes), and a
           clone of the first alone seats a floating head with no body under
           it — which is exactly what the first v5.21 render showed. */
        const poseMeshes = [], poseRoots = [], mixers = [];
        for (let j = 0; j < N_POSE; j++) {
          const sc = cloneSkinned(gltf.scene);
          sc.visible = false;                  // bones update; nothing draws
          world.add(sc);
          const mx = new THREE.AnimationMixer(sc);
          const act = mx.clipAction(clip);
          act.play();
          act.time = (clip.duration * j) / N_POSE;
          mx.update(0);
          const sms = [];
          sc.traverse(o => { if (o.isSkinnedMesh) sms.push(o); });
          poseMeshes.push(sms);
          poseRoots.push(sc);
          mixers.push(mx);
          sc.updateMatrixWorld(true);          // matrixWorld is copied below
        }
        /* size and seat from POSED BONES — the rule with two notches in
           it. Named feet and crown when the rig names them; the full bone
           span as the fallback when it does not. The loose /Head/ is the
           crowd's own measure (v5.05): on a Mixamo rig it catches
           HeadTop_End, the top of the skull.
           Over the WHOLE clone (v5.22). v5.21 walked down from the first
           skin's first bone's parent — on the encik's one-skin file that is
           the rig root; on the two Mixamo sitters, whose first skin starts
           at Spine2, it is the spine: no feet, no hips, `lo` a hand's
           height off the floor, and every one of them scaled up and sunk a
           metre into the tarmac. */
        const v = new THREE.Vector3();
        const hip = new THREE.Vector3();
        let footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
        let hipN = 0;
        poseRoots[0].traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v);
          loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
          if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
          if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
          if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
        });
        const lo = isFinite(footY) ? footY : loA;
        const hi = crownY > -Infinity ? crownY : hiA;
        if (!isFinite(lo) || hi <= lo) return;
        if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
        const s2 = 1.30 / (hi - lo);           // a seated person, floor to crown
        for (const i of TAKEN) {
          if (SEAT_KIND[i] !== key) continue;  // and this seat was dealt to another kind
          const at = chairAt[i];
          const srcMeshes = poseMeshes[(i * 7) % N_POSE];  // neighbours differ
          const inner = new THREE.Group();
          for (const srcMesh of srcMeshes) {
          const body = srcMesh.clone();        // shares geometry AND skeleton
          /* the encik is one scan tinted per seat, or thirty of him read as
             thirty of him; the other two have faces and a tint would muddy
             them, so they keep the file's material */
          if (key === 'encik') {
            const mat = src.material.clone();
            const k = 0.74 + ((i * 37) % 7) * 0.045;       // per-person light
            mat.color.setRGB(k, k * (0.95 + ((i * 13) % 3) * 0.028), k * (0.97 + ((i * 5) % 2) * 0.03));
            body.material = mat;
          }
          body.castShadow = !LOW;
          body.frustumCulled = false;          // its bounds live at the source
          /* In the default 'attached' bind mode the renderer rewrites
             bindMatrixInverse from the mesh's own matrixWorld every update —
             which is exactly why "moving a skinned mesh does nothing": the
             node transform cancels out and every clone drew the pose at the
             armature's origin, stacked into one giant. 'detached' keeps the
             node transform, so the clone renders
                 group · inner · bindMatrixInverse · (pose) · bindMatrix · v
             and with BOTH bind matrices identity that is  group · inner ·
             (pose in world)  — the live take, seated wherever the group is.
             Identity is right for EVERY file, not only the encik's: the
             pose Σ B·v is built from the BONES' world matrices, which
             already carry the whole node chain above them, so the mesh
             node's own transform M has no business in it. v5.21 believed
             otherwise and folded M in (bindMatrix = M) — and on the encik,
             whose M is a Sketchfab root scaled 0.018, that multiplied every
             bone translation by 55 and put six men in the sky over the car
             park. Derived and measured; LEARNINGS has the write-up. */
          body.bindMode = 'detached';
          body.bindMatrix.identity();
          body.bindMatrixInverse.identity();
          inner.add(body);
          }
          const hs = s2 * (0.96 + ((i * 11) % 5) * 0.02);
          // every other one mirrored: the pose's asymmetry flips, which does
          // more against a crowd of copies than any tint can (the materials
          // are double-sided in the files, so the flipped winding costs nothing)
          const mir = (i * 7) % 3 === 0 ? -1 : 1;
          inner.scale.set(mir * hs, hs, hs);
          inner.position.set(-mir * hip.x * hs, -lo * hs, -hip.z * hs + ENCIK_Z);
          const f = new THREE.Group();
          f.add(inner);
          f.position.set(at.x, 0, at.z);
          f.rotation.y = chairRot[i] + Math.PI;  // facing the altar, like the chair
          f.userData.ph = (i * 1.37) % 6.28;
          f.userData.head = inner;             // the sway loop turns this
          f.userData.seat = i;
          f.userData.kind = key;
          crowdRoot.add(f);
          /* v15: a sitter is drawn only while a generous sphere round him is
             in view — floor to crown is 1.30 m and a clap reaches ~0.6 m, so
             1.6 m about his middle is twice what he can fill (SPHERE CULLING
             in main.js; he is posed from a skeleton elsewhere, so three
             cannot cull him itself) */
          if (cullBySphere) cullBySphere(f, 0, 0.75, 0, 1.6);
          /* only now does THIS seat's placeholder go: the chair is never empty */
          for (let k = crowd.length - 1; k >= 0; k--) {
            if (crowd[k].userData.seat === i) { crowd[k].visible = false; crowd.splice(k, 1); }
          }
          crowd.push(f);
        }
        encikMixers.push(...mixers);
      });
    }
    for (const key of KINDS) seatKind(key);

    /* THE TANG-KI — Chad's rigged Taoist master (v5.06, replacing the
       praying man), animated; the clip is the whole point ("his animations
       must be preserved and shown"). He
       joins the `medium` group, so every scene that leans, stills or
       borrows the medium keeps working; the primitive body stays as the
       invisible control proxy those scenes drive, and updateNotes re-lays
       the proxy head's motion onto the model's head bone every frame. */
    loadGLB('tangki', (gltf) => {
      const g = gltf.scene;
      let headB = null;
      g.traverse(o => {
        if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; }
      });
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let lo = Infinity, hi = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
        if (HEAD_RE.test(o.name) && !headB) headB = o;
      });
      if (isFinite(lo) && hi > lo) {
        const s = PRAY_H / (hi - lo);
        g.scale.setScalar(s);
        g.position.y = -lo * s;
      }
      medHead = headB;
      for (const c of [...medium.children]) c.visible = false;
      stool.visible = false;                   // he STANDS; a stool under nobody floats the eye
      medium.add(g);

      /* His clips arrive in a SEPARATE file, because the model ships none of
         its own — `tangkianim` is two Mixamo takes retargeted onto this
         skeleton offline, the v5.02 bake pointed at a second rig. Until they
         land he stands in his bind pose, arms out, which is exactly why the
         mixer's rate stays tied to `drumBeat` below: what the ceremony
         quickens has to be a real clip, not a pose. */
      loadGLB('tangkianim', (an) => {
        if (!an.animations.length) return;
        medMixer = new THREE.AnimationMixer(g);
        medActs = {};
        for (const clip of an.animations) medActs[clip.name] = medMixer.clipAction(clip);
        /* v5.07: his rest state is Chad's Standing Idle 03 — "idle for at
           the medium event before pressing options" — and the two-handed
           magic take is the scenes' to call (v5.06 ran the talking take
           here for its 99 degrees of swing; that job is the magic take's
           now). The drum still sets his rate. */
        const rest = medActs.idle3 ? 'idle3' : (medActs.talk ? 'talk' : Object.keys(medActs)[0]);
        medPlay(rest, 1, 0);
        medMixer.update(0.001);
        /* RE-GROUND: the pose just changed under him, and the law is to
           ground from the POSED bones, so the measurement is taken again. */
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let lo2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          lo2 = Math.min(lo2, v2.y);
        });
        if (isFinite(lo2)) g.position.y -= lo2;
      });
    });

    /* THE BOY — Chad's chinese boy, standing in for the front-left
       stander, where the walkable lane passes closest. A static scan; the
       wrapper keeps the stander's sway contract, so the crowd loop drives
       him like everyone else. */
    loadGLB('boy', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      if ((b.max.z - b.min.z) > (b.max.y - b.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b = new THREE.Box3().setFromObject(g);
      }
      const s = 1.24 / (b.max.y - b.min.y);    // a boy, not a man
      g.scale.setScalar(s);
      g.rotation.y = BOY_YAW;
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      g.traverse(o => { if (o.isMesh) o.castShadow = !LOW; });
      const old = standers[0];
      if (!old) return;
      const inner = new THREE.Group();
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      f.rotation.y = old.rotation.y;
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;                 // the sway loop turns this
      crowdRoot.add(f);
      old.visible = false;
      standers[0] = f;
    });

    /* THE AUNTIE — v5.22, Chad's granny: "Use this granny animated rigged
       glb file to become the woman who talks in option 3." She replaces
       kana at the paper table, and by the v5.20 rule — reach for a
       character's OWN clips first — she is the better fit, because she
       brings two, authored against her own rest pose: `Stand_and_Chat`, a
       calm standing idle that turns the body slowly, and
       `Talk_Passionately`, ten seconds of gesturing. Idle and talking are
       two takes, not one take frozen and unfrozen. 597k triangles and a
       4.7 MB sheet shrunk to 17.9k and a 1024 JPEG by tools/prepwoman.mjs
       (which learned two things from her; its header says what).

       She joins the `auntie` group as kana did, so scene C's turn to the
       boy and snap/restore/reset carry her. MEASURED, never trusted: her
       height from posed bones to AUNT_H (the loose /Head/ catches
       `head_end`, her crown), with `lo` the lowest the feet go ACROSS the
       idle take rather than on one frame of it — the take lifts her a
       hand's width and settles, and grounding on the high frame would sink
       her on the low ones; and the ROOT of each take, because the two were
       authored half a metre apart (feet at 0.54, -0.42 in one, at the
       origin in the other) and a plain crossfade would walk her through
       the table. */
    loadGLB('granny', (gltf) => {
      const g = gltf.scene;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      const idleClip = gltf.animations.find(a => a.name === 'Stand_and_Chat') || gltf.animations[0];
      const talkClip = gltf.animations.find(a => a.name === 'Talk_Passionately') || gltf.animations[1] || idleClip;
      if (!idleClip) return;
      const mx = new THREE.AnimationMixer(g);
      const v = new THREE.Vector3();
      /* the foot centre of a take at its first frame, in the model's own
         space — the feet do not travel within either take, so one frame is
         the whole answer */
      const footOf = (clip) => {
        const a = mx.clipAction(clip);
        a.reset().setEffectiveWeight(1).play(); mx.update(0); g.updateMatrixWorld(true);
        const c = new THREE.Vector3(); let n = 0;
        g.traverse(o => { if (o.isBone && /Foot$/i.test(o.name)) { o.getWorldPosition(v); c.add(v); n++; } });
        a.stop();
        return n ? c.divideScalar(n) : c;
      };
      auntRoot.idle.copy(footOf(idleClip));
      auntRoot.talk.copy(footOf(talkClip));
      /* floor and crown from POSED BONES, sampled across the idle take */
      let lo = Infinity, hi = -Infinity;
      {
        const a = mx.clipAction(idleClip);
        a.reset().setEffectiveWeight(1).play();
        for (let k = 0; k < 8; k++) {
          mx.setTime((idleClip.duration * k) / 8); g.updateMatrixWorld(true);
          let footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
          g.traverse(o => {
            if (!o.isBone) return;
            o.getWorldPosition(v);
            loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
            if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
            if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
          });
          lo = Math.min(lo, isFinite(footY) ? footY : loA);
          hi = Math.max(hi, crownY > -Infinity ? crownY : hiA);
        }
        a.stop();
      }
      if (!(hi > lo)) return;                  // a collapsed rig gets no chance to explode
      auntMixer = mx;
      auntIdleAct = mx.clipAction(idleClip);
      auntTalkAct = mx.clipAction(talkClip);
      auntModel = g;
      const hs = AUNT_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.y = -lo * hs;
      inner.add(g);
      auntIdle();                              // idle, weight 1, feet on her spot
      for (const c of [...auntie.children]) c.visible = false;
      auntie.add(inner);
    });

    /* THE WOMAN AT THE BRAZIER — v5.29: the SCOLDING GRANNY. Chad: "The
       file 'granny scolding' is to replace kana model, as the woman who
       tells you to not go up there in one of the options."

       She is the right casting and kana never was: kana's one take is a
       pleasant talking loop, and the line delivered here is a shout at a
       boy who has walked somewhere he should not have. This model's single
       clip is literally `Stand_Talking_Angry`.

       Everything about the contract is kana's, unchanged, because it was
       right: she takes standers[2] — the one at [4.6, -3.9] feeding the
       fire — the primitive stays until her bytes land, and then the model
       takes its place, facing and sway phase. One take, so idle is its
       first frame held (a woman standing, hands down) and the take runs
       only while a scene sets `stage.brazierTalk`. Scene B does: the shout
       at 15.0 is delivered with the camera on the brazier, so it is hers.
       Her line was re-voiced with her (v5.29) — the take that was the
       auntie's is now an old woman's. */
    let brazMixer = null, brazAct = null, brazTalk = false;
    const brazIdle = () => {
      brazTalk = false;
      if (brazAct) { brazAct.reset(); brazAct.play(); brazMixer.update(0.001); }
    };
    loadGLB('scold', (gltf) => {
      const old = standers[2];
      if (!old) return;
      const g = gltf.scene;
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      if (gltf.animations.length) {
        brazMixer = new THREE.AnimationMixer(g);
        brazAct = brazMixer.clipAction(gltf.animations[0]);
        brazIdle();                            // frame 0, held — and posed for measuring
      }
      g.updateMatrixWorld(true);
      /* POSED BONES, to a woman's height beside the standers' 1.74, with
         the crowd's loose /Head/ — on her Mixamo rig it catches
         HeadTop_End, the crown — and hips centred over the spot */
      const BRAZ_H = 1.66;
      const v = new THREE.Vector3();
      const hip = new THREE.Vector3();
      let hipN = 0, footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
        if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
        if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
        if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
      });
      const lo = isFinite(footY) ? footY : loA;
      const hi = crownY > -Infinity ? crownY : hiA;
      if (!(hi > lo)) return;                  // a collapsed rig gets no chance to explode
      if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
      const hs = BRAZ_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.set(-hip.x * hs, -lo * hs, -hip.z * hs);
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      /* facing the FIRE, computed from where it is rather than inherited:
         the primitive's yaw looked past the drum at the car park, which a
         featureless figure got away with and a face does not */
      f.rotation.y = Math.atan2(BRAZ.x - f.position.x, BRAZ.z - f.position.z);
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;
      crowdRoot.add(f);
      /* only now does the primitive go: a download that never finishes
         costs a nicer woman and never an empty patch of tarmac */
      old.visible = false;
      standers[2] = f;
    });

    /* THE STANDING MAN — v5.16, Chad's Sketchfab standing man, taking the
       RIGHT-edge stander opposite the boy: the two ends of the back of the
       tent, which is where the walkable lane brings you closest to a face.
       He is a whole character with his own 3 s idle, so unlike the boy he
       gets a skeleton and a mixer, joining the two sitters of v5.05 in
       `specialMixers` — three mixers is three, and the shared-pose trick the
       encik crowd needs buys nothing at this count.

       standers[1] and not [2]: that one is down at the brazier feeding it
       (the woman at the burner: kana at v5.22, the scolding granny
       since v5.29). [1] is the one you walk past
       on the way in.                                                      */
    loadGLB('standman', (gltf) => {
      const old = standers[1];
      if (!old) return;
      const g = gltf.scene;
      g.traverse(o => {
        if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; }
      });
      if (gltf.animations.length) {
        const mx = new THREE.AnimationMixer(g);
        mx.clipAction(gltf.animations[0]).play();
        mx.update(0.001);                      // pose him before measuring
        specialMixers.push(mx);
      }
      g.rotation.y = STAND_YAW;
      g.updateMatrixWorld(true);
      /* Sized and grounded from POSED BONES, never a box — and with the
         crowd's own loose /Head/ rather than HEAD_RE, which on a Mixamo rig
         catches HeadTop_End and so measures the top of the skull. That is
         the v5.05 lesson: among existing things, the measure that matters is
         the one the existing things used. STAND_H is the primitive
         standers' own floor-to-crown, so he is the height of the men he is
         standing between.                                                */
      const v = new THREE.Vector3();
      const hip = new THREE.Vector3();
      let hipN = 0, footY = Infinity, crownY = -Infinity, loA = Infinity, hiA = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        loA = Math.min(loA, v.y); hiA = Math.max(hiA, v.y);
        if (/Toe|Foot/i.test(o.name)) footY = Math.min(footY, v.y);
        if (/Head/i.test(o.name)) crownY = Math.max(crownY, v.y);
        if (/Hips|Pelvis/i.test(o.name)) { hip.add(v); hipN++; }
      });
      const lo = isFinite(footY) ? footY : loA;
      const hi = crownY > -Infinity ? crownY : hiA;
      if (!isFinite(lo) || hi <= lo) return;
      if (hipN) hip.divideScalar(hipN); else hip.set(0, 0, 0);
      const hs = STAND_H / (hi - lo);
      const inner = new THREE.Group();
      inner.scale.setScalar(hs);
      inner.position.set(-hip.x * hs, -lo * hs, -hip.z * hs);
      inner.add(g);
      const f = new THREE.Group();
      f.add(inner);
      f.position.copy(old.position);
      f.rotation.y = old.rotation.y;
      f.userData.ph = old.userData.ph;
      f.userData.head = inner;                 // the sway loop turns this
      crowdRoot.add(f);
      /* only now does the primitive go: a download that never finishes
         costs a nicer man and never an empty patch of tarmac */
      old.visible = false;
      standers[1] = f;
    });

    /* THE SHRINE FIGURES — the seated Thai figure with the sword, one on
       EACH side of Guan Gong on his own lower plinth (v4.81, Chad's call),
       the way attendant deities flank the principal one — and a pair reads
       as an arrangement where a single one read as a spare. A 770k-triangle
       scan cut to 27k; it ships
       WITHOUT normals (flat ones would triple the vertex count), so
       smooth ones are grown here, and the flat-shading flag the loader
       sets for a normal-less mesh is cleared with them. */
    loadGLB('shrine', (gltf) => {
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      g.traverse(o => {
        if (!o.isMesh) return;
        if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
        if (o.material) { o.material.flatShading = false; o.material.needsUpdate = true; }
        o.castShadow = !LOW;
      });
      let b = new THREE.Box3().setFromObject(g);
      if ((b.max.z - b.min.z) > (b.max.y - b.min.y) * 1.4) {
        g.rotation.x = -Math.PI / 2;           // a scan that arrived Z-up
        g.updateMatrixWorld(true);
        b = new THREE.Box3().setFromObject(g);
      }
      const s = 1.12 / (b.max.y - b.min.y);    // subordinate to the 2.05 m principal
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      g.position.y += 0.60;
      /* One each side, mirrored about the principal: the second is a plain
         clone (static scan — geometry and material are shared, so it costs
         a draw call and nothing else), and each angles its own way inward,
         which is what makes them read as a pair attending him rather than
         two copies of one prop. */
      for (const side of [1, -1]) {
        const holder = new THREE.Group();
        holder.rotation.y = SHRINE_YAW * side;
        holder.position.set(0.98 * side, 0, -0.72);   // beside the principal's plinth
        altar.add(holder);
        const pl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.60, 0.55), matCloth);
        pl.position.y = 0.30;
        pl.castShadow = !LOW; pl.receiveShadow = true;
        holder.add(pl);
        const plTrim = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.59), matGold);
        plTrim.position.y = 0.04;
        holder.add(plTrim);
        holder.add(side === 1 ? g : g.clone());
      }
    });

    /* ================================================================== */
    /* WEATHER — smoke, embers, and the haze this tent is full of          */
    /* ================================================================== */
    /* `flying` is the contract's name for a chapter's InstancedMesh of
       small drifting things. Chapter 1's is a hundred hell notes; this one's
       is embers off the brazier and ash out of the joss. */
    const emberMat = new THREE.MeshBasicMaterial({
      color: 0xff9a3c, transparent: true, opacity: 0.85, fog: false,
      blending: THREE.AdditiveBlending, depthWrite: false });
    const FLY_N = LOW ? 26 : 58;
    const flying = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.022, 0.022), emberMat, FLY_N);
    flying.frustumCulled = false;
    world.add(flying);
    const sparks = [];
    for (let i = 0; i < FLY_N; i++) {
      const fromBraz = i % 3 !== 0;
      sparks.push({
        ox: fromBraz ? BRAZ.x : ALTAR.x + (Math.random() - 0.5) * 3.4,
        oz: fromBraz ? BRAZ.z : ALTAR.z + 0.1,
        x: 0, y: Math.random() * 2.2, z: 0,
        rise: 0.5 + Math.random() * 1.1,
        ph: Math.random() * 10, spread: fromBraz ? 0.30 : 0.10
      });
    }

    /* The haze. A tent with three urns and two giant joss sticks burning in
       it is not clear air, and the shafts under the tubes are most of why
       this place looks like anywhere. */
    const HAZE_N = LOW ? 90 : 220;
    const hazeGeo = new THREE.BufferGeometry();
    const hazePos = new Float32Array(HAZE_N * 3);
    const hazeSeed = new Float32Array(HAZE_N);
    for (let i = 0; i < HAZE_N; i++) {
      hazePos[i * 3] = (Math.random() - 0.5) * T.x * 1.95;
      hazePos[i * 3 + 1] = 0.3 + Math.random() * 3.4;
      hazePos[i * 3 + 2] = (Math.random() - 0.5) * T.z * 1.95;
      hazeSeed[i] = Math.random() * 100;
    }
    hazeGeo.setAttribute('position', new THREE.BufferAttribute(hazePos, 3));
    const haze = new THREE.Points(hazeGeo, new THREE.PointsMaterial({
      map: dotTex, size: 0.030, transparent: true, opacity: 0.34,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    world.add(haze);

    /* A column of smoke standing over the brazier, and one over the altar.
       Chapter 1's trick and it is still the cheapest good smoke there is:
       a stack of soft sprites that turn and never quite line up. */
    const smokeMat = new THREE.SpriteMaterial({
      map: dotTex, color: 0x9aa4b2, transparent: true, opacity: 0.10,
      depthWrite: false, fog: false });
    const smoke = new THREE.Group();
    world.add(smoke);
    const puffs = [];
    for (let i = 0; i < (LOW ? 8 : 16); i++) {
      const sp = new THREE.Sprite(smokeMat);
      const atBraz = i % 2 === 0;
      sp.position.set(atBraz ? BRAZ.x : ALTAR.x, 0.9 + i * 0.17,
                      atBraz ? BRAZ.z : ALTAR.z);
      const size = 0.6 + i * 0.13;
      sp.scale.setScalar(size);
      smoke.add(sp);
      puffs.push({ sp, ph: Math.random() * 10, atBraz, size,
                   base: 0.9 + i * 0.17 });
    }
    const embers = flying;      // the contract's other name for the same cloud

    /* ================================================================== */
    /* THE THING YOU CAN ACT ON                                           */
    /* ================================================================== */
    /* The altar, at the front, which you have to walk the whole aisle to get
       a proper look at. The radius stops you short of the ritual space — the
       medium's stool is a blocker — so the decision opens from the head of
       the aisle, which is exactly where a fifteen-year-old would actually
       be standing. */
    const PILE_POS = new THREE.Vector3(ALTAR.x, 0, ALTAR.z);
    /* Wide, because the RITUAL SPACE is walled off (see blockers) and the
       player is stopped at the head of the aisle, three and a half metres
       short of the altar. The first pass let them walk to within half a
       metre of the medium's back, which is both wrong about how anyone
       behaves at one of these and a bad shot: at that range he is an
       anonymous dark shape filling the frame. */
    const INTERACT_R = 4.0;
    const HIGHLIGHT_R = 6.6;
    const MARK_R = 13.0;

    const ringGeo = new THREE.RingGeometry(1.35, 1.85, 40);
    const altarRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
      color: 0x63d6c8, transparent: true, opacity: 0, side: THREE.DoubleSide,
      depthWrite: false, fog: false }));
    altarRing.rotation.x = -Math.PI / 2;
    altarRing.position.set(0, 0.03, 0.55);
    altarRing.visible = false;
    altar.add(altarRing);

    /* v14.7 (Chad: "The exclamation mark on the tangki altar is way too
       small, and not very visible"): the mark is the SAME jade diamond with
       a "!" that the engine puts over the amulet and every hotspot, so the
       player reads the next place to go in the language the last one used;
       it is drawn OVER the tent (no depth test, a late render order),
       because from the back of the aisle forty-eight chairs and thirty
       heads stand between him and the altar; and updatePile keeps its SIZE
       ON SCREEN steady by growing it with distance. */
    const markGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(99,214,200,0.85)', 'rgba(99,214,200,0)'),
      transparent: true, depthWrite: false, depthTest: false, fog: false,
      blending: THREE.AdditiveBlending }));
    markGlow.scale.setScalar(0.9);
    markGlow.renderOrder = 20;
    const mark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeMark(cnv), transparent: true, depthWrite: false, depthTest: false, fog: false,
      sizeAttenuation: true }));
    mark.scale.setScalar(0.30);
    mark.renderOrder = 21;
    const markRoot = new THREE.Group();
    markRoot.position.set(0, 2.05, 0.30);
    markRoot.visible = false;
    markRoot.add(markGlow, mark);
    altar.add(markRoot);

    const _ndc = new THREE.Vector3(), _ray = new THREE.Raycaster(), _ptr = new THREE.Vector2();
    const syncCamera = () => {
      camera.updateWorldMatrix(true, false);
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    };
    function pileDist() {
      return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z);
    }
    function pileScreen() {
      syncCamera();
      return _ndc.set(PILE_POS.x, 1.10, PILE_POS.z).project(camera);
    }
    function pileInView() {
      if (!amuletWorn()) return false;        // v14.7: locked until the amulet is worn (v12.5: inView says LIVE)
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (!amuletWorn() || pileDist() > INTERACT_R) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObjects([tableTop, cloth, eBody], false).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.11;
    }
    function canInteract() { return getState() === 'play' && pileDist() < INTERACT_R && amuletWorn(); }
    function interactPile() {
      if (!canInteract()) return false;
      startDecision();
      return true;
    }

    /* ================================================================== */
    /* v14.7 · THE AMULET FLOW                                            */
    /* ================================================================== */
    /* Chad: "the player must go through this amulet flow completely, before
       the player can talk to the tangki to proceed." So the altar is LOCKED
       — no mark, no ring, no badge, no tap, no decision — until the amulet
       is worn, and the HUD walks him through it: take it off her table (E,
       the badge, or a tap on the amulet itself), the Item Unlocked splash
       (the engine's), her line, the bag pulsing (kit.give), equip it in the
       AMULET box, OBJECTIVE COMPLETE — and the chapter is its own again.
       The step is DERIVED from the bag every frame (e2c3's torch rule,
       v11.6), never stored: a Continue lands on the right order whatever
       was saved, a player who takes it off before the altar is asked again
       without a COMPLETE for going backwards (v8.7: a HUD that congratulates
       a step undone is lying), and one who already wears it on arrival has
       no flow at all. A fresh run of this chapter (reset) puts it back on
       her table — the auntie gives it every time the chapter is played, the
       way e2c3's torch lies on the ground every time. */
    const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const amuletWorn = () => !kit || !kit.equipped || kit.equipped('amulet');
    let amStep = -2;                  // -2 not begun, 0 take it, 1 equip it, 2 worn
    function amuletStep() {
      if (!kit || !kit.objective || getState() !== 'play') return;
      const has = kit.has('amulet'), worn = kit.equipped('amulet');
      const want = !has ? 0 : !worn ? 1 : 2;
      if (want === amStep) return;
      const first = amStep === -2, back = !first && want < amStep;
      if (first && want === 2) { amStep = 2; return; }          // worn on arrival: no flow at all
      amStep = want;
      const opts = (first || back) ? { complete: false } : undefined;
      if (want === 0) {
        kit.objective(DATA.words.objAmulet, opts);
        if (kit.itemWarm) kit.itemWarm('amulet');               // the splash opens on the model, not its stand-in
      } else if (want === 1) {
        kit.objective(DATA.words.objEquip, opts);
        if (kit.urge) kit.urge('amulet');                       // the bag pulses until it is worn
      } else kit.objective(null, opts);                         // OBJECTIVE COMPLETE, and the altar is open
    }
    function takeAmulet() {
      if (!kit || !kit.give || getState() !== 'play' || kit.has('amulet')) return false;
      if (!kit.give('amulet')) return false;
      amuletRoot.visible = false;
      if (kit.unlock) kit.unlock('amulet');
      giftBegin();
      return true;
    }
    function pointerHitsAmulet(cx, cy) {
      if (!amuletRoot.visible) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      return _ray.intersectObject(amProxy, false).length > 0;
    }
    /* the press: inside 1.8 m from any view (a thing on a table at arm's
       length is under the lens — e2c3's torch reason), its anchor above the
       amulet so the engine's `!` stands over it */
    const amuletSpot = { id: 'amulet', pos: { x: AM.x, y: 0.95, z: AM.z }, radius: 1.8, anyView: true,
      markY: 0.14, prompt: TOUCH ? DATA.words.hotAmuletTouch : DATA.words.hotAmulet,
      enabled: () => amuletRoot.visible && getState() === 'play',
      hits: pointerHitsAmulet, onInteract() { return takeAmulet(); } };

    /* HER LINE. "Ah boy, you like this one? Auntie give it to you, keep it
       well!" — a beat after the pickup (under the splash, which is see-
       through), on her talking take, turned from her table to the boy, and
       back to her papers when she is done. On WALL time: the chapter's dt
       is clamped and this is a sentence, not an animation. The turn and the
       talking take are timed from the moment the LINE STARTS, not from the
       pickup: the first splash of a session builds the item renderer, and a
       long frame there (measured: six seconds on a software-rendered box)
       used to spend the whole beat before her voice had begun, so she
       turned back and fell silent-bodied under her own sentence. The audio
       and the wall clock both run through a stall, so from the line's start
       they stay together. If the decision or a scene opens while she is
       still turned to him (a player who equips it and reaches the altar in
       under seven seconds), she is put back at her table on that frame and
       the beat ends: the story is the chapter's again, and a scene's snap()
       must not record her mid-turn and hand that back at its end. */
    const GIFT_AT = 0.9, GIFT_LINE = 4.99, GIFT_TURN = 0.6, GIFT_BACK = 0.8;
    let gift = null;
    const turnTo = (a, b, k) => {
      let d = (b - a) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return a + d * k;
    };
    const ease = k => k * k * (3 - 2 * k);
    function giftBegin() { gift = { t0: performance.now(), tLine: 0, from: auntie.rotation.y, to: auntie.rotation.y }; }
    function updateGift() {
      if (!gift) return;
      const st = getState();
      if (st === 'cine' || st === 'decide') {
        auntie.rotation.y = gift.from;
        if (auntTalk) auntSet(false);
        gift = null;
        return;
      }
      const now = performance.now();
      if (!gift.tLine) {
        if ((now - gift.t0) / 1000 < GIFT_AT) return;
        gift.tLine = now;
        gift.to = Math.atan2(yaw.position.x - auntie.position.x, yaw.position.z - auntie.position.z);
        auntSet(true);
        if (worldSfx) worldSfx('v3aunt6', 1.0); if (kit && kit.said) kit.said('v3aunt6');
      }
      const u = (now - gift.tLine) / 1000;
      if (u < GIFT_LINE) { auntie.rotation.y = turnTo(gift.from, gift.to, ease(Math.min(1, u / GIFT_TURN))); return; }
      if (auntTalk) auntSet(false);
      const k = Math.min(1, (u - GIFT_LINE) / GIFT_BACK);
      auntie.rotation.y = turnTo(gift.to, gift.from, ease(k));
      if (k >= 1) { auntie.rotation.y = gift.from; gift = null; }
    }

    function updatePile(t) {
      if (getState() === 'cine' || !amuletWorn()) {   // v14.7: no mark, no ring, while the altar is locked
        markRoot.visible = altarRing.visible = false;
        return;
      }
      /* v14.7 (Chad: "the blue glowing colour ring around the altar/tangki
         does not appear until player is near to it. It should always be
         visible ... so that player knows where to go next. But it should
         only appear after the entire amulet flow is completed."). Since
         v4.1 both faded in by distance — the mark from MARK_R 13 m, the ring
         from HIGHLIGHT_R 6.6 m — the rule every episode-1 chapter shares,
         written for a walk toward one thing from where you stand. Chapter 3
         now sends the player away first, to the auntie's table 8.75 m off
         (and he starts 19.8 m out), so the rule hid the next place to go at
         the one moment he needs it. Once the amulet is worn both are ON at
         any distance: the mark at full strength and a steady size on screen
         (about 0.09 of its distance, never under 0.5 m), the ring pulsing,
         brighter as he closes in. The return above is the gate: nothing at
         all until the flow is done. */
      const dist = pileDist();
      markRoot.visible = true;
      const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
      const size = Math.max(0.5, dist * 0.09);
      markRoot.position.y = 2.75 + size * 0.5 + Math.sin(t * 1.9) * 0.06 * size;   // clear of Guan Gong's head behind him
      mark.material.opacity = 1;
      mark.scale.setScalar(size * (0.93 + beat * 0.11));
      markGlow.scale.setScalar(size * 2.2);
      markGlow.material.opacity = 0.35 + 0.35 * beat;
      const near = THREE.MathUtils.clamp(
        (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
      altarRing.visible = true;
      altarRing.material.opacity = (0.55 + 0.30 * Math.sin(t * 2.6)) * (0.75 + 0.25 * near);
    }

    /* ================================================================== */
    /* WHAT MOVES                                                         */
    /* ================================================================== */
    let noteStorm = 1;              // the contract's name for "how much air"
    let drumBeat = 1;               // scenes slow the ritual and stop it
    let crowdLife = 1;              // and can freeze the audience dead

    const _m4 = new THREE.Matrix4();
    function updateNotes(dt, t) {
      /* The canvas, breathing. A tentage in still air still moves, and it is
         the only thing above your head in this whole chapter. The panels
         nearest the eave move most, because that is the edge that is only
         tied down every four metres. */
      const cp = canvasGeo.attributes.position.array;
      for (let i = 0; i < cp.length; i += 3) {
        const u = canvasBase[i], v = canvasBase[i + 1];
        const edge = Math.abs(u) / T.x;                 // 0 at the ridge, 1 at the eave
        cp[i + 2] = canvasBase[i + 2]
          + (Math.sin(t * 0.9 + v * 0.42 + u * 0.3) * 0.055
           + Math.sin(t * 0.4 + v * 0.2) * 0.035) * noteStorm * (0.15 + edge);
      }
      canvasGeo.attributes.position.needsUpdate = true;
      const sp2 = skirtGeo.attributes.position.array;
      for (let i = 0; i < sp2.length; i += 3) {
        sp2[i + 2] = skirtBase[i + 2]
          + Math.sin(t * 1.3 + skirtBase[i] * 0.5) * 0.05 * noteStorm;
      }
      skirtGeo.attributes.position.needsUpdate = true;

      /* THE CAST'S OWN CLIPS RUN IN EVERY STATE — v5.19, and this is the
         line that was missing. Everything below the early return is an
         AMBIENT POSE WRITE, and a cutscene must own those or its staging is
         overwritten on the same frame. A MIXER is not a pose write: it
         plays the take a scene has explicitly asked for. Running them
         together meant that from the first frame of every cutscene the
         tang-ki stopped dead — the long hold that is the whole of scene A,
         the face-to-face that is the whole of scene B, and the magic take
         Chad asked for in all three — and thirty seated people stopped with
         him. Chad found it: "why is the tangki animation always frozen in
         the cutscenes". So the mixers move ABOVE the return; only the poses
         stay below it.
            The crowd still answers `crowdLife`, because a scene that drives
         it to 0 ("everything stops at once") means that, and only that. */
      if (medMixer) medMixer.update(dt * (medRate !== null ? medRate
        : medCur === 'idle3' ? Math.min(Math.max(drumBeat, 0.45), 2.4)
        : 1));
      for (const em of encikMixers) em.update(dt * crowdLife);
      for (const sm of specialMixers) sm.update(dt * crowdLife);
      /* v5.22: the auntie's idle runs with the tent (a scene that stills
         everyone stills her), her talking take at full speed; and the
         slide undoes the two takes' root offset as the mixer blends them */
      if (auntMixer) {
        auntMixer.update(auntTalk ? dt : dt * crowdLife);
        auntSlide(auntTalkAct.getEffectiveWeight());
      }
      if (brazMixer) brazMixer.update(brazTalk ? dt : 0);   // frame 0 held until a scene asks

      /* v14.7: the amulet — its table copy and glow, the HUD's order, and
         her line — before the return, because the copy's visibility and the
         end of her beat must be settled in every state */
      updateAmulet(t);
      amuletStep();
      updateGift();

      /* THE RITUAL, and a cutscene owns it outright while one is running.
         Without this, a scene that poses the medium or throws his flags up
         is overwritten by this function on the very same frame — the head
         survived only because nothing here writes head.rotation. */
      if (getState() === 'cine') return;

      // the priest keeps the beat, and the drum is the tent's pulse
      const swing = Math.sin(t * 2.4 * drumBeat);
      handDrum.rotation.z = swing * 0.16 * drumBeat;
      handDrum.children[1].rotation.z = 0.6 + Math.max(0, swing) * 0.5 * drumBeat;

      /* The medium. A slow tremor, and the flags turning over — enough that
         he is clearly not sitting still, never so much that he reads as a
         puppet. A cutscene takes this over by setting drumBeat to 0. */
      const md = medium.userData;
      md.head.position.x = Math.sin(t * 5.7) * 0.012 * drumBeat;
      md.torso.rotation.z = Math.sin(t * 1.7) * 0.05 * drumBeat;
      medium.rotation.z = Math.sin(t * 0.9) * 0.02 * drumBeat;
      /* v4.8: the proxy head's tremor is re-laid onto his head bone, so the
         scenes' drives reach the model without knowing it exists. It stays
         BELOW the return with the other pose writes — `+=` on top of the
         value the mixer just wrote is only safe while the mixer and this
         line run on the same frame, which they do here and only here.
         (The mixers themselves moved above the return at v5.19.) */
      if (medHead) medHead.rotation.z += md.head.position.x * 7;
      for (let i = 0; i < flags.length; i++) {
        flags[i].rotation.z = (i ? 1 : -1) * (0.5 + Math.sin(t * 2.1 + i) * 0.35 * drumBeat);
      }

      // and the crowd, which breathes and does nothing else at all
      for (const f of crowd) {
        const ph = f.userData.ph;
        f.position.y = Math.sin(t * 1.1 + ph) * 0.008 * crowdLife;
        f.userData.head.rotation.y = Math.sin(t * 0.37 + ph) * 0.09 * crowdLife;
      }
      for (const f of standers) {
        const ph = f.userData.ph;
        f.position.y = Math.sin(t * 0.9 + ph) * 0.010 * crowdLife;
      }

      // embers, going up out of the brazier and the joss
      for (let i = 0; i < sparks.length; i++) {
        const s2 = sparks[i];
        s2.y += dt * s2.rise * noteStorm;
        if (s2.y > 3.6) { s2.y = 0.75; s2.ph = Math.random() * 10; }
        _m4.makeRotationY(t * 1.4 + s2.ph);
        _m4.setPosition(
          s2.ox + Math.sin(t * 1.1 + s2.ph) * s2.spread * (0.4 + s2.y * 0.3),
          s2.y,
          s2.oz + Math.cos(t * 0.9 + s2.ph) * s2.spread * (0.4 + s2.y * 0.3));
        flying.setMatrixAt(i, _m4);
      }
      flying.instanceMatrix.needsUpdate = true;

      /* The smoke columns. One shared material, so a puff cannot fade on its
         own — it grows instead, which at this opacity reads the same and
         costs one material rather than sixteen. */
      for (const p of puffs) {
        const rise = (t * 0.22 + p.ph) % 2.4;
        p.sp.position.y = p.base + rise;
        p.sp.position.x = (p.atBraz ? BRAZ.x : ALTAR.x)
          + Math.sin(t * 0.5 + p.ph) * 0.16 * (0.3 + rise / 2.4);
        p.sp.scale.setScalar(p.size * (0.55 + rise * 0.42));
      }
    }

    function updateFire(t) {
      const fl = 0.86 + Math.sin(t * 7.3) * 0.09 + Math.sin(t * 19.1) * 0.05;
      if (getState() !== 'cine') {
        fireLight.intensity = 3.4 * fl;
        brazLight.intensity = 2.8 * (BRAZFIRE ? 0.84 * BRAZFIRE.level(t) : 0.82 + Math.sin(t * 5.1) * 0.14 + Math.random() * 0.05);
        mouth.material.color.setHSL(0.045, 1, 0.40 + fl * 0.13);
        for (const f of flames) f.scale.y = 0.86 + fl * 0.3;
      }
    }

    function updateSlow(sdt, t) {
      const p = haze.geometry.attributes.position.array;
      for (let i = 0; i < HAZE_N; i++) {
        p[i * 3 + 1] += sdt * (0.02 + (hazeSeed[i] % 1) * 0.035) * noteStorm;
        p[i * 3] += Math.sin(t * 0.24 + hazeSeed[i]) * sdt * 0.05;
        if (p[i * 3 + 1] > 3.9) {
          p[i * 3 + 1] = 0.2;
          p[i * 3] = (Math.random() - 0.5) * T.x * 1.95;
          p[i * 3 + 2] = (Math.random() - 0.5) * T.z * 1.95;
        }
      }
      haze.geometry.attributes.position.needsUpdate = true;
    }

    /* ------------------------------------------------------ cutscene state */
    function snap() {
      return {
        storm: noteStorm, beat: drumBeat, life: crowdLife, medR: medRate,
        tent: tentLights.map(l => l.intensity),
        keyI: key.intensity, fire: fireLight.intensity, braz: brazLight.intensity,
        mediumRot: medium.rotation.clone(),
        mediumPos: medium.position.clone(),   // scene B borrows his body
        headRot: medium.userData.head.rotation.clone(),
        headPos: medium.userData.head.position.clone(),
        oddRot: chairRot[ODD_I], backRot: chairRot[BACK_I],
        auntieRot: auntie.rotation.y,
        brazRot: standers[2].rotation.y,     // v5.22: she turns to him in scene B
        hero: heroNote.visible, hazeOp: haze.material.opacity
      };
    }
    function restore(s) {
      noteStorm = s.storm; drumBeat = s.beat; crowdLife = s.life;
      medRate = s.medR === undefined ? null : s.medR;
      auntIdle();                        // v5.21: a skipped scene leaves her idle
      brazIdle();                        // v5.22: and the woman at the brazier too
      /* v5.19: and put him back on the rest take. A scene that is SKIPPED
         never reaches its own `medPlay('idle3')`, so he was left casting.
         Invisible until this build, because he was frozen anyway; now the
         mixer runs and he would spell-cast through the rest of the chapter.
         (ch5 learned the same lesson at v5.07 with the walk take.) */
      medPlay('idle3', 1, 0);
      tentLights.forEach((l, i) => { l.intensity = s.tent[i]; });
      key.intensity = s.keyI;
      fireLight.intensity = s.fire;
      brazLight.intensity = s.braz;
      medium.rotation.copy(s.mediumRot);
      medium.position.copy(s.mediumPos);
      medium.userData.head.rotation.copy(s.headRot);
      medium.userData.head.position.copy(s.headPos);
      chairRot[ODD_I] = s.oddRot; placeChair(ODD_I);
      chairRot[BACK_I] = s.backRot; placeChair(BACK_I);
      for (const im of chairIMs) im.instanceMatrix.needsUpdate = true;
      auntie.rotation.y = s.auntieRot;
      if (s.brazRot !== undefined) standers[2].rotation.y = s.brazRot;
      heroNote.visible = s.hero;
      haze.material.opacity = s.hazeOp;
    }

    // taken before a frame has run, so a restart gets the pristine values
    // however many times you go round
    const REST = {
      tent: tentLights.map(l => l.intensity),
      keyI: key.intensity,
      oddRot: chairRot[ODD_I], backRot: chairRot[BACK_I],
      auntieRot: auntie.rotation.y,
      brazRot: standers[2].rotation.y
    };
    function reset() {
      noteStorm = 1; drumBeat = 1; crowdLife = 1; medRate = null;
      /* v14.7: a fresh run of the chapter puts the amulet back on her table,
         and the order back to its start (the v8.1 law: whatever a run
         changed, the reset changes back — here in the bag's form, as e2c3
         takes its torch back) */
      if (kit && kit.take && kit.has && kit.has('amulet')) kit.take('amulet');
      amStep = -2; gift = null;
      auntIdle();
      brazIdle();
      medPlay('idle3', 1, 0);        // v5.19: never restart him mid-spell
      tentLights.forEach((l, i) => { l.intensity = REST.tent[i]; });
      key.intensity = REST.keyI;
      medium.rotation.set(0, 0, 0);
      medium.position.set(MEDIUM.x, 0, MEDIUM.z);
      medium.userData.head.rotation.set(0, 0, 0);
      medium.userData.head.position.set(0, MED_HEAD_Y, 0);
      chairRot[ODD_I] = REST.oddRot; placeChair(ODD_I);
      chairRot[BACK_I] = REST.backRot; placeChair(BACK_I);
      for (const im of chairIMs) im.instanceMatrix.needsUpdate = true;
      auntie.rotation.y = REST.auntieRot;
      standers[2].rotation.y = REST.brazRot;
      heroNote.visible = true;
      haze.material.opacity = 0.34;
    }

    /* ------------------------------------------------------------ collision
       There are no walls here, so the furniture is the level. The six
       seating blocks are built BY HAND rather than through
       Box3.setFromObject().expandByScalar(), and that is load-bearing:

         collide()   tests the player at y = 1.0
         lineClear() marches HER sightline at y = 1.4

       A box that tops out at 1.20 therefore stops you walking through the
       chairs and does NOT block her being seen over them — which is the
       entire staging of this chapter. An expanded box would reach 1.17+ from
       a 0.95 chair and start eating her appearances at random. */
    function blockers() {
      const out = [];
      const box = (x0, x1, y1, z0, z1) => out.push(new THREE.Box3(
        new THREE.Vector3(Math.min(x0, x1), -0.2, Math.min(z0, z1)),
        new THREE.Vector3(Math.max(x0, x1), y1, Math.max(z0, z1))));

      // the seating: two blocks a row, low enough to see over
      for (const rz of ROW_Z) {
        box(-4.10, -0.45, 1.20, rz - 0.60, rz + 0.60);
        box(0.45, 4.10, 1.20, rz - 0.60, rz + 0.60);
      }
      // and the things that are actually solid
      box(ALTAR.x - 1.75, ALTAR.x + 1.75, 2.60, ALTAR.z - 1.30, ALTAR.z + 0.75);
      /* THE RITUAL SPACE, not the man: the whole floor between the front row
         and the altar, which is the part of a tentage nobody walks into. It
         is what stops the player at the head of the aisle. */
      box(-1.35, 1.35, 1.60, -6.40, -4.05);
      box(-2.35, -1.15, 1.90, -7.10, -5.90);                       // the priest
      box(BRAZ.x - 0.75, BRAZ.x + 0.75, 1.20, BRAZ.z - 0.75, BRAZ.z + 0.75);
      box(PAPER.x - 1.35, PAPER.x + 0.75, 1.20, PAPER.z - 1.20, PAPER.z + 1.20);
      // the giant joss, which stands OUTSIDE the altar's own box
      for (const bx of [-2.0, 2.0]) {
        box(ALTAR.x + bx - 0.22, ALTAR.x + bx + 0.22, 2.60,
            ALTAR.z + 0.10 - 0.22, ALTAR.z + 0.10 + 0.22);
      }
      // the poles, so you cannot walk out through the frame — including the
      // two CENTRE uprights, one of which stands in the entrance itself
      for (const sx of [-1, 1]) {
        for (const pz of POLE_Z) {
          box(sx * T.x - 0.22, sx * T.x + 0.22, 2.90, pz - 0.22, pz + 0.22);
        }
      }
      for (const pz of [-T.z, T.z]) box(-0.22, 0.22, 2.90, pz - 0.22, pz + 0.22);
      // and the people standing at the edges, who were walk-through
      for (const f of standers) {
        box(f.position.x - 0.28, f.position.x + 0.28, 1.20,
            f.position.z - 0.24, f.position.z + 0.24);
      }
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(-6.0, 0, -5.8), new THREE.Vector3(-4.85, 1.2, -0.3)), new THREE.Box3(new THREE.Vector3(5.2, 0, 2.2), new THREE.Vector3(6.0, 1.2, 3.5)), new THREE.Box3(new THREE.Vector3(5.3, 0, 6.2), new THREE.Vector3(6.1, 1.2, 7.0)));      // (v35.0, R316: the table of offerings, the crew's things)
      return out;
    }

    /* ------------------------------------------------------------ teardown
       Advancing a chapter is dispose() then build(), never a page reload.
       This gives the GPU back everything build() took — geometries,
       materials, and the textures hanging off them, which removing objects
       from the scene does NOT free. Copied from chapter 2 exactly, plus the
       three InstancedMesh geometries, which world.traverse() does reach but
       which are worth naming here so nobody removes them by accident.
       leaktest builds and disposes many times over and watches
       renderer.info; this discipline is the only thing that passes it. */
    function dispose() {
      alive = false;
      // v6.15: the tree stands first — their geometry and sheets are the
      // engine's shared kit, and the sweep below frees everything it reaches
      for (const g of treeStands) g.userData.disposeTrees?.();
      treeStands.length = 0;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const im of [...chairIMs, flying]) im.dispose?.();   // v6.15: the trees' own InstancedMeshes went with the stand, above
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      // the procedural sources, which no mesh points at directly
      for (const t of [gTex.map, gTex.rough, cTex.map, cTex.rough,
                       parkMap, parkRough, lacquerTex,
                       noteTex, dotTex, canvasTex, floralTex, goldTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    /* v14.7: her line decodes ahead of the pickup (v8.0: a sample that has
       not decoded plays nothing), and the splash's sting with it */
    if (warmSounds) warmSounds(['v3aunt6', 'itemunlock']);

    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => hdbReady,
      hotspots: [amuletSpot],                    // v14.7: the amulet on her table
      /* v14.7, for probes: the flow's step and the table copy */
      amulet: { root: amuletRoot, proxy: amProxy, pos: AM, cushion,
                get step() { return amStep; }, get gift() { return !!gift; } },
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: altar,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => altarRing.material.opacity
      },

      /* The contract's own prop names first — chapter 1 called them drum,
         ash, smoke and embers, and here the brazier really is a drum with
         ash in it — and then this chapter's cast, which its scenes direct. */
      drum, ash, embers, heroNote, smoke, flying, jossTips, fireLight,
      tent, tentLights, key, bounce, tubes, canvasGeo, roof, skirtL, skirtR,
      altar, tableTop, effigy, bigTips, flames, altarRing,
      medium, stool, flags, priest, handDrum, auntie, paperTable,
      brazier, brazLight, mouth, crowd, standers, crowdRoot, haze,
      seatIM, backIM, legIM, chairAt, chairRot, ODD_I, BACK_I,
      ALTAR, MEDIUM, BRAZ, PAPER, T, ROW_Z, COL_X,
      turnChair(i, ry) { chairRot[i] = ry; placeChair(i);
        for (const im of [seatIM, backIM, legIM]) im.instanceMatrix.needsUpdate = true; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      get drumBeat() { return drumBeat; },
      set drumBeat(v) { drumBeat = v; },
      /* v5.19: null hands his mixer back to the rule above (idle follows
         the ritual, a named take runs at its own speed); a number forces it,
         and 0 is the only honest way to say "he does not move". */
      get medRate() { return medRate; },
      set medRate(v) { medRate = v; },
      /* v5.21: the auntie talks only while a scene says so; v5.22: the
         setter crossfades her two takes, the woman at the brazier (kana at
         v5.22, the scolding granny since v5.29) has the same switch, and a handle so a scene can turn her */
      /* v5.29: the seating plan, for the probe — counts per kind and how
         many neighbouring pairs still share one. It must read 0. */
      seatStats: () => SEAT_KIND.__stats(),
      get auntTalk() { return auntTalk; },
      set auntTalk(v) { auntSet(v); },
      get brazierTalk() { return brazTalk; },
      set brazierTalk(v) { brazTalk = !!v; },
      get brazierWoman() { return standers[2]; },
      medPlay,                                   // v5.07: the medium's takes
      get medClip() { return medCur || null; },
      get crowdLife() { return crowdLife; },
      set crowdLife(v) { crowdLife = v; },

      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture(tex) {
        if (!tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      },
      snap, restore, reset, dispose
    });
  }

  /* ---------------------------------------------------------- textures ----
     Four the engine does not carry, because only this chapter is a tent.   */

  // The canvas: the red-and-white vertical stripe every tentage in Singapore
  // is made of, dirtied down so it does not read as a circus.
  function makeStripe(cnv) {
    const s = 256, [c, ctx] = cnv(s);
    /* Dingy on purpose. The first pass used a clean near-white and a bright
       red at three stripes across, and from inside it read as a circus: this
       canvas has been up since Monday in the rain. */
    ctx.fillStyle = '#b0a99b'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#8c2a25';
    for (let i = 0; i < 4; i++) ctx.fillRect(i * (s / 4) + s / 8, 0, s / 8, s);
    // grime, and the weave
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? '#000' : '#5a5348';
      ctx.fillRect(Math.random() * s, Math.random() * s, 2 + Math.random() * 7, 1.5);
    }
    // and the streaks that run down a canvas panel between its ties
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = '#2a2620';
    for (let i = 0; i < 40; i++) {
      ctx.fillRect(Math.random() * s, 0, 1 + Math.random() * 3, s);
    }
    ctx.globalAlpha = 0.20;
    ctx.fillStyle = '#22211d';
    for (let y = 0; y < s; y += 3) ctx.fillRect(0, y, s, 1);
    ctx.globalAlpha = 1;
    const t = finishTex(c);
    t.repeat.set(4, 7);
    return t;
  }

  // Her top. A small floral print is the whole characterisation of an auntie
  // at a temple event, and it costs one canvas.
  function makeFloral(cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.fillStyle = '#2f4a4f'; ctx.fillRect(0, 0, s, s);
    const petals = ['#c98a9b', '#e0c07a', '#8fae92', '#d6d0c0'];
    for (let i = 0; i < 34; i++) {
      const x = Math.random() * s, y = Math.random() * s, r = 3 + Math.random() * 4;
      ctx.fillStyle = petals[(Math.random() * petals.length) | 0];
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7,
                    r * 0.5, r * 0.34, a, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const t = finishTex(c);
    t.repeat.set(2, 2);
    return t;
  }

  // Joss paper: gold leaf squared onto rough yellow stock.
  function makeGoldPaper(cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.fillStyle = '#d8bd6e'; ctx.fillRect(0, 0, s, s);
    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = Math.random() < 0.5 ? '#c4a556' : '#e8d792';
      ctx.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#b8912f';
    ctx.fillRect(s * 0.30, s * 0.30, s * 0.40, s * 0.40);
    ctx.fillStyle = '#e8d792';
    ctx.fillRect(s * 0.34, s * 0.34, s * 0.32, s * 0.32);
    return finishTex(c);
  }

  // the interact mark, the same exclamation the other two chapters float
  /* v14.7: the altar's mark is drawn as the engine's own hotspot mark (the
     jade diamond with a "!" — shell.html's .hmark), which is what the
     player has just followed to the amulet; the thin bare "!" before it
     read as a speck from the aisle. */
  function makeMark(cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    const h = s * 0.34;                                   // half the diamond's diagonal
    const diamond = () => {
      ctx.beginPath();
      ctx.moveTo(s / 2, s / 2 - h); ctx.lineTo(s / 2 + h, s / 2);
      ctx.lineTo(s / 2, s / 2 + h); ctx.lineTo(s / 2 - h, s / 2);
      ctx.closePath();
    };
    ctx.shadowColor = 'rgba(99,214,200,0.95)';
    ctx.shadowBlur = 22;
    diamond();
    ctx.fillStyle = 'rgba(8,22,24,0.72)';
    ctx.fill();
    ctx.lineWidth = s * 0.035;
    ctx.strokeStyle = '#8FE6DB';
    ctx.stroke();
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#e8fffa';
    ctx.beginPath();
    ctx.moveTo(s * 0.5 - s * 0.045, s * 0.33);
    ctx.lineTo(s * 0.5 + s * 0.045, s * 0.33);
    ctx.lineTo(s * 0.5 + s * 0.027, s * 0.57);
    ctx.lineTo(s * 0.5 - s * 0.027, s * 0.57);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.645, s * 0.036, 0, Math.PI * 2);
    ctx.fill();
    return finishTex(c);
  }

  /* All four hand their canvas here rather than reaching for THREE
     themselves: build() has it from ctx, this scope does not. The reference
     is set on the first build and the makers are only ever called from
     inside one.                                                            */
  let _THREE = null;
  function finishTex(canvas) {
    const t = new _THREE.CanvasTexture(canvas);
    t.colorSpace = _THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = _THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }

  /* ====================================================================== */
  /* THE SCENES — appended below                                            */
  /* ====================================================================== */
  /* Written in the engine's cutscene language. Every TRACK is a description
     of where things ARE at time t — never a nudge — because the engine
     re-derives them from absolute values each frame, which is the only
     reason skipping and seeking work at all (see LEARNINGS).

     Where the camera lives in this tent, in one place, so five scenes agree: */
  const EYE = 1.62;
  const OUTSIDE  = { x: 0.90, y: EYE, z: 20.5 };   // out in the dark car park
  const GATE     = { x: 0.60, y: EYE, z: 9.60 };   // the tent's open back end
  const BACKROW  = { x: 0.30, y: EYE, z: 6.00 };   // behind the last row
  const WATCH    = { x: 0.00, y: EYE, z: 3.00 };   // in the aisle, watching
  const FRONT    = { x: 0.00, y: EYE, z: -4.75 };  // the head of the aisle
  const INSIDE   = { x: 0.00, y: EYE, z: -5.00 };  // in the ritual space itself
  const TABLE    = { x: 2.90, y: EYE, z: -0.55 };  // stood at the paper table
  const AWAY     = { x: 1.20, y: EYE, z: 15.5 };   // back out in the car park
  const FAR      = { x: 1.20, y: EYE, z: 19.5 };   // and still going

  /* --------------------------------------------------------- THE OPENING --
     Runs before the chapter card, on a screen that is already black. It is
     the first thing anyone sees of chapter 3 and it has three jobs: get him
     down from the flat to the car park, show him the tent from outside so
     the tent means something, and leave him looking at the one chair that
     is facing the wrong way.

     A MORNING, since Chad's note. The night version opened on a box of light
     in a black car park, which is a shot you simply cannot have at ten in
     the morning — so the equivalent is the other way up: fade in on the
     glare and the top of the block, then tilt DOWN and find the tent
     underneath, already full. Same job, opposite gesture.

     The sound is the spine of it either way. The tent's loops are already
     running when the film starts — the engine plays a chapter's beds through
     a cutscene — so the film DUCKS them to almost nothing while the camera
     is twenty metres out, brings them up on the same track as the walk in,
     and then kills the drum outright at twenty-two seconds. That silence is
     the shot, and it is the one beat daylight cannot touch.

     It ends on black and KEEPS it, so the chapter card comes up over the
     dark rather than over the tent.                                       */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom,
            rawK, smoothK, duck, stage, ghost, ghostOpacity, ghostLight,
            handsRoot, armR } = api;

    const ODDC = stage.chairAt[stage.ODD_I];
    /* HER mark: far out on the open tarmac, in the corridor the trees were
       deliberately kept out of, framed dead centre by the tent's open back.
       Not at the chair. Not in the tent. That is the entire revision. */
    const HER = { x: 2.3, z: 23.5 };

    step(0, () => {
      armR.visible = false;               // the hands have no business in this
      stage.drumBeat = 1;
      stage.crowdLife = 1;
      stage.noteStorm = 1;
      ghostOpacity(0);
      stage.turnChair(stage.ODD_I, Math.PI);   // one empty chair, facing out
    });

    /* 0-2.8  black, and the tent heard from a long way off. The loops are
       already running, so this is a duck and not a cue. */
    tr(0, 0.4, () => { duck('tentamb', 0.16); duck('ritual', 0.11);
                       duck('ceremony', 0.09); duck('crowdmur', 0.12);
                       duck('hornloop', 0.08); duck('cymloop', 0.08);
                       duck('crowdreact', 0.10); }, rawK);
    sfx(0.55, 'drum', 0.55);
    sfx(1.00, 'v3wake1');                 // "They put the tent up on Monday."
    camTo(0, 0.1, OUTSIDE, OUTSIDE);
    yawTo(0, 0.1, 0, 0);                  // yaw 0 is -z, which is the tent
    pitchTo(0, 0.1, 0.40, 0.40);          // positive is UP: the sky, and glare

    /* 2.6-5.4  fade up, and it is BRIGHT — the hazy top of the block, the sun
       somewhere off to the left, and nothing else in frame at all. */
    fade(2.6, 5.4, 1, 0);
    sfx(3.4, 'drum', 0.5);
    sfx(4.6, 'cymbal', 0.30);

    /* 4.4-9.6  and then the camera comes down off the sky, and the tent is
       underneath it, and it is already full of people. */
    pitchTo(4.4, 9.6, 0.40, -0.02, smoothK);

    /* 5.2-13.0  he walks in. The dolly and the sound come up on one track,
       which is the only way this ever sounds right. */
    camTo(5.2, 13.0, OUTSIDE, GATE, smoothK);
    bob(5.2, 13.0, 0.82, 0.030, EYE);
    tr(5.2, 13.0, k => {
      duck('tentamb', 0.16 + 0.84 * k);
      duck('ritual', 0.11 + 0.89 * k);
      duck('ceremony', 0.09 + 0.91 * k);   // the band arrives with the walk
      duck('crowdmur', 0.12 + 0.88 * k);
      duck('hornloop', 0.08 + 0.92 * k);
      duck('cymloop', 0.08 + 0.92 * k);
      duck('crowdreact', 0.10 + 0.90 * k);
    }, rawK);
    sfx(6.0, 'step', 0.30); sfx(6.9, 'step', 0.32);
    sfx(7.8, 'drum', 0.6);
    sfx(8.6, 'step', 0.30); sfx(9.5, 'step', 0.32);
    sfx(11.6, 'v3wake2');                 // "My mother told me not to come down."
    sfx(12.0, 'drum', 0.7);

    /* 13.0-17.4  inside the back of it now, and the detail goes past him: the
       brazier taking a bundle of paper, the auntie's table, the stacks. */
    camTo(13.0, 17.4, GATE, BACKROW, smoothK);
    bob(13.0, 17.4, 0.78, 0.026, EYE);
    yawTo(13.0, 16.0, 0, faceFrom(BACKROW.x, BACKROW.z, stage.PAPER.x, stage.PAPER.z),
          smoothK);
    pitchTo(13.0, 16.0, -0.02, -0.07, smoothK);
    // the brazier's smoke going straight up in the still morning air
    tr(13.0, 17.4, k => { stage.noteStorm = 1 + 0.5 * k; }, rawK);
    sfx(13.9, 'burn', 0.65);
    sfx(14.4, 'step', 0.30);
    sfx(15.4, 'drum', 0.7);
    sfx(16.2, 'step', 0.30);

    // 16.0-21.5  and back to the front, because that is where everyone is looking
    yawTo(16.0, 19.4, faceFrom(BACKROW.x, BACKROW.z, stage.PAPER.x, stage.PAPER.z),
          0, smoothK);
    pitchTo(16.0, 19.4, -0.07, -0.01, smoothK);
    camTo(17.4, 21.5, BACKROW, { x: 0.05, y: EYE, z: 4.60 }, smoothK);
    bob(17.4, 21.5, 0.70, 0.020, EYE);
    sfx(18.4, 'drum', 0.8);
    sfx(19.8, 'cymbal', 0.55);
    sfx(20.6, 'drum', 0.8);

    /* 21.9-22.6  THE DRUM STOPS. Forty people and nothing. This is the whole
       reason a cutscene can hold a chapter's loops down. */
    tr(21.9, 22.6, k => {
      duck('ritual', 1 - k);
      duck('ceremony', 1 - k);             // the whole band, not just the drum
      duck('hornloop', 1 - k);
      duck('cymloop', 1 - k);
      duck('crowdreact', 1 - 0.9 * k);     // and the audience holds its breath
      stage.drumBeat = 1 - k;
    }, rawK);

    /* 22.4-26.0  he leans in — and at the front the medium's head goes back,
       one hard wrong movement, and not one person in the tent reacts. */
    camTo(22.4, 26.0, { x: 0.05, y: EYE, z: 4.60 }, WATCH, smoothK);
    sfx(23.3, 'gong', 0.85);
    tr(23.3, 24.1, k => {
      stage.medium.userData.head.rotation.x = -0.85 * k;
      stage.medium.rotation.x = -0.20 * k;
      stage.flags[0].rotation.z = 0.5 + 1.3 * k;
      stage.flags[1].rotation.z = -0.5 - 1.3 * k;
    }, smoothK);
    sfx(23.9, 'cymbal', 0.9);
    step(24.2, () => { stage.crowdLife = 0.12; });   // nobody moves. nobody.
    sfx(24.6, 'breath', 0.55);
    sfx(25.0, 'v3wake3');                 // "Everyone seems fascinated by the performance..."

    /* 26.8-30.2  the camera comes off the front — slowly, the way you look
       when you do not want to — and finds the one chair that is facing the
       wrong way. It is EMPTY. Forty people watch the man at the altar; one
       red plastic chair in row four has been turned to face the open back
       of the tent and the car park beyond it, and nobody sits in it, and
       nobody looks at it. */
    /* the camera CRANES — up half a metre and over the back rows — because
       at eye height the crowd's heads swallow the one empty seat; from just
       above them a single unoccupied red chair, turned the wrong way in a
       full tent, reads instantly */
    const CRANE = { x: -0.35, y: 2.20, z: 4.60 };
    const LOOKCHAIR = faceFrom(CRANE.x, CRANE.z, ODDC.x, ODDC.z);
    camTo(26.8, 29.8, WATCH, CRANE, smoothK);
    yawTo(26.8, 29.8, 0, LOOKCHAIR, smoothK);
    pitchTo(26.8, 29.8, -0.01, -0.34, smoothK);
    sfx(27.4, 'chair', 0.5);
    /* ONE line at a time, everywhere in this film: wake3 ends at 28.97,
       this starts at 29.4, and everything after moves down to keep it so.
       Two James lines talking over each other was the first thing Chad
       heard in the shipped version, because of course it was. */
    sfx(29.7, 'v3chair');       // "There's one chair facing the wrong way. Just one." (v5.30: 29.4 -> 29.7, the line before it grew)

    /* 30.4-34.2  and the camera LIFTS along the line the chair faces — out
       through the open back of the tent, into the glare — AND SHE IS OUT
       THERE. Twenty metres of empty tarmac, full sun, facing the tent.
       Utterly still. Not coming closer. NOT COMING IN.

       No sting under her, and no ghost sound anywhere in this chapter —
       the ceremony stopped its own drum a beat ago, so what plays under
       the reveal is a tent's worth of silence. In three chapters nothing
       has frightened her. The tent does. That is the shot. */
    step(34.2, () => {
      ghost.position.set(HER.x, 0, HER.z);
      ghost.rotation.y = Math.PI;        // facing the tent: forward is +z at 0
    });
    yawTo(34.4, 37.2, LOOKCHAIR, Math.PI + 0.094, smoothK);  // her, dead centre
    pitchTo(34.4, 37.2, -0.34, -0.005, smoothK);
    camTo(34.4, 37.2, CRANE, { x: 0.30, y: EYE, z: 2.30 }, smoothK);
    /* she RESOLVES out of the glare rather than fading in — full daylight,
       so she carries herself, and the light on her is nearly nothing */
    tr(35.6, 37.6, k => {
      ghostOpacity(0.88 * k);
      ghostLight.intensity = 0.12 * k;
    }, rawK);
    sfx(35.0, 'breath', 0.5);
    sfx(38.0, 'v3out1');        // "She's out there! Standing outside..."
    sfx(42.6, 'heart', 0.45);

    // 43.7  four words, and they change what the whole game has been about
    sfx(43.7, 'v3out2');        // "She's not coming in."
    fade(45.6, 47.6, 0, 1);
    // the drum starts again, alone, in the black — the tent does not care
    tr(46.2, 47.6, k => { duck('ritual', 0.55 * k); }, rawK);
    sfx(46.6, 'drum', 0.7);

    step(47.6, () => {
      armR.visible = true;
      stage.crowdLife = 1;
      stage.drumBeat = 1;
      stage.medium.userData.head.rotation.x = 0;
      stage.medium.rotation.x = 0;
    });
    c.keep.ghostGone = true;      // she is not standing there when play starts
    c.endFade = 1;
    c.keepFade = true;            // the chapter card comes up over this black
  }

  /* ------------------------------------------------- A · OBSERVE QUIETLY --
     The good answer, and the scene about NOT acting — so the camera barely
     moves and the RITUAL does all of the work. He backs off to the aisle
     and watches, and the trance climbs: the drum doubles, the bell, the
     flags, the horn over the top of it. And then the payoff of watching
     carefully, which is that something watches back: the medium's head
     comes up — not thrown back at the sky, LEVEL — and out of forty people
     he finds the one who is looking, and holds him, and lets him go.

     No scream and no chase. The good answer is paid in information and
     costs almost nothing, and a man looking at you with a god behind his
     face is worse than a jump.                                          */
  /* (v35.0) His own hand comes down, out of the picture, as he stops walking. It is the hand that swings in play: a scene that gave it nothing to do left it standing in the lens, one
     still thing, to the end, over whoever was speaking. (Its place is given back unseen; the engine gives its switch back when the scene is over.) */
  function handDown(api, t0, t1) {
    const { tr, step, smoothK, armR } = api, y = armR.position.y;
    tr(t0, t1, k => { armR.position.y = y - 0.42 * k; }, smoothK);
    step(t1, () => { armR.visible = false; });
    tr(t1 + 0.05, t1 + 0.1, k => { armR.position.y = y - 0.42 * (1 - k); });
  }
  function scWatch(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, rawK, smoothK,
            duck, stage, camera } = api;

    // he goes back rather than forward, which is the choice, told as a move
    camTo(0, 2.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, WATCH, smoothK);
    yawTo(0, 2.0, s.yawRot, 0, smoothK);
    pitchTo(0, 2.0, s.pitchX, -0.02, smoothK);
    sfx(0.4, 'step', 0.3); sfx(1.2, 'step', 0.3); handDown(api, 1.0, 1.9);

    /* 2.0-7.4  the trance climbs, one instrument at a time. Nothing here is
       a jump: it is five seconds of a ceremony finding a higher gear. */
    /* v5.07: the climb is HIS — the two-handed magic take (2.83 s) lands
       its peak inside the ceremony's, and he is back at rest by the time
       everything stops at 7.4. Chad: "magic attack for when user press
       option 1, 2, and 3 at the medium event." */
    step(2.4, () => { stage.medPlay('magic'); });
    step(6.6, () => { stage.medPlay('idle3'); });
    tr(2.0, 7.4, k => {
      stage.drumBeat = 1 + 1.9 * k;
      stage.noteStorm = 1 + 1.6 * k;
      duck('ceremony', 1 + 0.45 * k);          // the band leans IN
      duck('hornloop', 1 + 0.35 * k);
      duck('cymloop', 1 + 0.5 * k);
    }, rawK);
    sfx(2.3, 'drumroll', 0.8);
    sfx(3.6, 'bellring', 0.7);
    tr(3.2, 7.0, (k, t2) => {
      stage.flags[0].rotation.z = 0.5 + 0.9 * k * Math.sin(t2 * 6.4);
      stage.flags[1].rotation.z = -0.5 - 0.9 * k * Math.sin(t2 * 5.7);
    }, rawK);
    sfx(5.0, 'cymbal', 0.7);
    sfx(6.2, 'suona', 0.85);                   // the horn over the top of it

    /* 7.4-8.2  and everything stops AT ONCE — band, drum, forty paper fans —
       because the medium's head has come up. Not back. LEVEL. */
    tr(7.4, 8.2, k => {
      duck('ceremony', 1.45 * (1 - k));
      duck('ritual', 1 - k);
      duck('crowdmur', 1 - 0.85 * k);
      duck('hornloop', 1.35 * (1 - k));
      duck('cymloop', 1.5 * (1 - k));
      duck('crowdreact', 1 - k);
      stage.drumBeat = 2.9 * (1 - k);
      stage.crowdLife = 1 - 0.9 * k;
    }, rawK);
    tr(7.6, 8.4, k => {
      stage.medium.userData.head.rotation.x = 0.16 * k;   // tipped at the aisle
    }, smoothK);
    sfx(8.0, 'gongdeep', 0.55);

    /* 8.4-12.6  he is being looked at, from the front of the tent, by a man
       whose eyes the distance keeps him from seeing — and the shot just
       HOLDS, with one slow push-in, which is the scene. */
    camTo(8.4, 12.6, WATCH, { x: WATCH.x, y: EYE, z: WATCH.z - 0.55 }, smoothK);
    tr(8.4, 12.6, k => { camera.rotation.z = 0.014 * Math.sin(k * Math.PI); }, rawK);
    sfx(8.8, 'trancehum', 0.6);
    sfx(9.6, 'v3seen');       // "He looked at me. Out of all of them... he looked at me."

    /* 12.6-14.0  the head goes back to the altar as if nothing happened,
       and the band picks up mid-phrase, and not one person reacts. */
    tr(12.6, 13.4, k => {
      stage.medium.userData.head.rotation.x = 0.16 * (1 - k);
    }, smoothK);
    tr(12.8, 14.2, k => {
      duck('ceremony', k);
      duck('ritual', k);
      duck('crowdmur', 0.15 + 0.85 * k);
      duck('hornloop', k);
      duck('cymloop', k);
      duck('crowdreact', k);
      stage.drumBeat = k;
      stage.crowdLife = 0.1 + 0.9 * k;
    }, rawK);
    sfx(13.2, 'drum', 0.6);
    sfx(14.0, 'bellring', 0.4);

    // 15.2-19.6  and out, with the ceremony refusing to be interesting
    // again. v3seen's take runs 8.4 seconds; the fade waits for it.
    sfx(15.2, 'breath', 0.5);
    fade(17.6, 19.6, 0, 1);

    c.endFade = 1;
  }

  /* ---------------------------------------------------- B · JOIN THE RITUAL
     The worst answer, and the loudest scene in the game. He goes up with the
     others and puts his hands together, and the tent takes it badly: the
     drum crowds in, the tubes start to strobe, the chant doubles into
     something that is not language. Then one frame of nothing — and the
     MEDIUM is on the lens. The man from the altar, face to face, head
     tilted the wrong amount, eyes shut. Nothing in this tent is hers; what
     lives here answers to nobody's grief, and joining uninvited is how you
     meet it.

     It ends the way the source says it ends — an experienced practitioner
     notices and hauls him out of it. The last thing in the scene is a
     woman's hand on his arm.                                             */
  function scJoin(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom,
            rawK, smoothK, duck, stage, camera,
            handsRoot, armR, PRAYER_R, PRAYER_L, setHandPrayer, handWidth,
            buildPrayerArm, rightHand, vmKey, vmHemi, vmFire, THREE } = api;

    // the mirrored left arm is built on the fly, and the tracks after that
    // read it, so the scene holds its own reference
    let prayerArmL = null;

    /* (v35.0) HE STOPS IN FRONT OF THE OLD MAN, NOT IN HIS HAIR. INSIDE was measured for the stand-in that sat there; since v5.06 a man STANDS on that spot, his face 40 cm
       from it, so the lens went up into his head, and his topknot swung through the picture of the god. A pace back, the boy sees him whole before the altar. */
    const BEFORE = { x: 0.00, y: 1.50, z: -3.86 }, FACE = { x: -0.29, y: 1.43, z: -5.55 }, HOME = new THREE.Vector3();
    camTo(0, 2.6, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, BEFORE, smoothK);
    yawTo(0, 2.6, s.yawRot, 0, smoothK);
    pitchTo(0, 2.6, s.pitchX, -0.04, smoothK);
    /* the viewmodel's rest levels are the CHAPTER's now (daylight reaches
       the hands since v4.3), so the brighten below starts from wherever
       this chapter put them rather than from midnight's constants */
    let H0 = 1.0, K0 = 0.8;
    step(0, () => { H0 = vmHemi.intensity; K0 = vmKey.intensity; armR.visible = true; });
    sfx(0.5, 'step', 0.34); sfx(1.3, 'step', 0.34); sfx(2.1, 'step', 0.34);
    sfx(0.9, 'drum', 0.7);

    /* 1.6-3.4  the hands go up into anjali, the same clasp chapter 1 uses to
       excuse itself politely — and here it is the wrong thing to do. */
    step(1.6, () => {
      prayerArmL = buildPrayerArm();
      if (prayerArmL) prayerArmL.visible = true;
    });
    const half = handWidth() * 0.085;
    /* How high the clasp is held, and the one number every height in this
       scene is derived from. Chapter 1 holds its añjali at -0.235; this one
       hangs 3 cm lower, and the reason is the THUMBS. In this pose they
       splay wide off the base of each hand, and at chapter 1's height their
       flesh sits within about 20 px of the bottom letterbox — close enough
       that the tremble below (which used to lift the hands 5 cm above this)
       swung two pale wedges up into shot that read as stray fingers rather
       than as hands.

       Measured, not guessed, and in fractions of frame height so it holds on
       a phone as well as a laptop (the viewmodel camera's 52° is a VERTICAL
       fov, so the visible band at this depth does not change with the shape
       of the screen). At the worst frame the topmost thumb BONE now sits at
       102% of frame height and its flesh reaches about 7% above that — a
       clear 6% below the 89% line where the letterbox starts. Push the clasp
       any lower and the trough of the tremble takes the fingertips out of
       shot with it; that is the other wall this number is between.       */
    const PRAY_Y = -0.265;
    const startR = armR.quaternion.clone();
    const startL = new THREE.Quaternion();
    let gotStartL = false;
    tr(1.6, 3.4, k => {
      const y = -0.46 + (PRAY_Y + 0.46) * k;
      armR.position.set(half, y, -0.375);
      armR.quaternion.slerpQuaternions(startR, PRAYER_R, k);
      if (prayerArmL) {
        if (!gotStartL) { startL.copy(prayerArmL.quaternion); gotStartL = true; }
        prayerArmL.position.set(-half, y, -0.375);
        prayerArmL.quaternion.slerpQuaternions(startL, PRAYER_L, k);
      }
      if (rightHand()) setHandPrayer(rightHand(), k);
      if (prayerArmL) setHandPrayer(prayerArmL.userData.model, k);
      handsRoot.position.set(0, Math.sin(k * Math.PI) * 0.008, 0);
    });
    tr(1.6, 3.2, k => {
      vmHemi.intensity = H0 + 0.40 * k;
      vmKey.intensity = K0 + 0.40 * k;
      vmFire.intensity = 2.4;
    }, rawK);
    sfx(2.4, 'bowl', 0.7);
    sfx(3.0, 'breath', 0.6);

    /* 3.4-8.4  and it goes wrong. The drum crowds in, the tubes lose their
       nerve, the air thickens, and the whole shot leans over. Nothing here
       is a jump: it is four seconds of getting steadily worse. */
    step(3.6, () => { stage.medPlay('magic'); });     // v5.07: his spell, as it goes wrong
    tr(3.4, 8.4, k => {
      duck('ritual', 1 + 1.6 * k);
      duck('ceremony', 1 + 1.1 * k);       // the band crowds in with the drum
      duck('hornloop', 1 + 0.8 * k);
      duck('cymloop', 1 + 1.5 * k);        // the cymbals most of all
      stage.drumBeat = 1 + 2.4 * k;
      stage.noteStorm = 1 + 4.5 * k;
      stage.haze.material.opacity = 0.34 + 0.34 * k;
    }, rawK);
    // the tubes: a bad ballast, then a worse one
    tr(4.2, 9.0, (k, t2) => {
      const fl = 1 - Math.pow(k, 1.4) * (0.55 + 0.45 * Math.sin(t2 * 31.0));
      for (const l of stage.tentLights) l.intensity = REST_TENT * Math.max(0.05, fl);
      stage.key.intensity = REST_KEY * Math.max(0.05, fl);
    }, rawK);
    /* (v35.0) HE SHUTS HIS EYES as his hands meet. When they open he is in the ritual space itself and there is only the god; the old man is behind him, out of his sight
       (he stood on this very spot), until he is on the lens at 8.9. */
    camTo(2.6, 3.66, BEFORE, { x: 0.00, y: 1.50, z: -4.00 }, smoothK);
    fade(3.36, 3.60, 0, 1);
    step(3.66, () => { HOME.copy(stage.medium.position); stage.medium.position.set(0, 0, -2.6); });
    camTo(3.70, 8.4, { x: -0.01, y: 1.615, z: -5.03 }, { x: -0.18, y: 1.54, z: -5.55 }, rawK);
    pitchTo(3.70, 8.4, -0.034, 0.06, rawK);
    fade(3.76, 4.20, 1, 0);
    step(8.9, () => { stage.medium.position.copy(HOME); });      // (back on his spot, for the step below that borrows him)
    tr(3.4, 8.4, k => { camera.rotation.z = 0.11 * Math.sin(k * Math.PI * 1.3); }, rawK);
    /* The hands shake as it goes wrong — but only half as far as they used
       to, and centred on the clasp's height rather than swinging 5 cm above
       it. The old amplitude put the thumbs in frame at every peak and took
       the clasp nearly out of it at every trough; this reads as a tremble
       instead of a bounce, and never leaves the safe band. */
    tr(4.0, 8.4, k => {
      const y = PRAY_Y + 0.020 * Math.sin(k * Math.PI * 4);
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
    }, rawK);
    sfx(4.4, 'drum', 0.9);
    sfx(5.2, 'gong', 0.8);
    sfx(5.9, 'cymbal', 0.9);
    sfx(6.4, 'suona', 0.6);              // the horn, not her — nothing here is hers
    sfx(7.0, 'drum', 1);
    sfx(8.1, 'cymbal', 1);

    /* 8.4-8.9  everything stops. Half a second of a tent with nothing in it. */
    tr(8.4, 8.9, k => {
      duck('ritual', 2.6 * (1 - k) * (1 - k));
      duck('ceremony', 2.1 * (1 - k) * (1 - k));
      duck('hornloop', 1.8 * (1 - k) * (1 - k));
      duck('cymloop', 2.5 * (1 - k) * (1 - k));
      duck('tentamb', 1 - 0.9 * k);
      duck('crowdmur', 1 - 0.9 * k);
      duck('crowdreact', 1 - k);
      stage.drumBeat = 3.4 * (1 - k);
      stage.crowdLife = 1 - k;
      for (const l of stage.tentLights) l.intensity = REST_TENT * (0.05 + 0.35 * k);
      stage.key.intensity = REST_KEY * (0.05 + 0.35 * k);
    }, rawK);
    tr(8.4, 8.9, k => { camera.rotation.z = 0.11 * (1 - k); }, rawK);

    /* 8.9  and the MEDIUM is on the lens. Not her — nothing in this tent is
       hers. The man from the altar, face to face, close enough to touch,
       head tilted the way no one tilts a head, and his eyes are SHUT. The
       scene borrows his body: snap()/restore()/reset() carry his position
       since v4.3, so a skip cannot leave him standing in the aisle. */
    const MED0 = new THREE.Vector3();
    step(8.9, () => {
      MED0.copy(stage.medium.position);
      /* at rest for the face-to-face, CUT not faded — the shot cuts to him,
         so a blend would be visible on its first frame. Since v5.19 the
         idle then keeps running at the floor rate: he is a man in trance
         with his face on the lens, and a man breathes. A statue was the
         old behaviour and it was the bug. */
      stage.medPlay('idle3', 1, 0);
      stage.medium.position.set(-0.18, 0, -6.42);   // right in front of the lens
      stage.medium.userData.head.rotation.x = 0.10;
      stage.medium.userData.head.rotation.z = 0.42;  // tilted, the wrong amount
    });
    sfx(8.92, 'boom');
    sfx(9.0, 'gongdeep', 0.9);
    sfx(9.1, 'trancehum', 0.8);
    sfx(9.25, 'suona', 0.9);

    /* 9.0-11.6  he goes over backwards, and the room goes with him — and the
       man's face does not follow him down. It stays exactly where it was. */
    /* (v35.0: in the half second when everything stops he comes level, so that on the frame the old man is there his face is in the middle of the picture and over the hands;
       and he goes over from rest and comes to rest, two tenths of a second each: the lens set off and stopped dead) */
    camTo(8.4, 8.9, { x: -0.18, y: 1.54, z: -5.55 }, FACE, smoothK); pitchTo(8.4, 8.9, 0.06, -0.05, smoothK);
    const overK = k => k < 0.1 ? k * k / 0.18 : k > 0.9 ? 1 - (1 - k) * (1 - k) / 0.18 : (k - 0.05) / 0.9;
    camTo(9.0, 10.8, FACE,
                     { x: 0.42, y: 1.06, z: -3.90 }, overK);
    pitchTo(9.0, 10.8, -0.05, 0.46, overK);
    /* Ends on sin(1.4*PI) = -0.95, so it would hold sixteen degrees of roll
       for as long as the scene runs. The settle below is pushed later and
       therefore wins. */
    tr(9.0, 11.6, k => { camera.rotation.z = 0.30 * Math.sin(k * Math.PI * 1.4); }, rawK);
    tr(11.6, 13.4, k => { camera.rotation.z = -0.285 * (1 - k); }, smoothK);
    tr(9.0, 10.4, k => {
      const y = PRAY_Y - 0.42 * k;
      armR.position.y = y;
      if (prayerArmL) prayerArmL.position.y = y;
      handsRoot.position.set(0.10 * k, -0.06 * k, 0);
    }, rawK);
    sfx(9.6, 'v3grip');     // "His eyes were shut. He was looking at me with
                            //  his eyes shut."
    tr(9.4, 12.4, k => {
      duck('tentamb', 0.1 + 0.9 * k);
      for (const l of stage.tentLights) l.intensity = REST_TENT * (0.4 + 0.6 * k);
      stage.key.intensity = REST_KEY * (0.4 + 0.6 * k);
      stage.crowdLife = k;
      stage.drumBeat = k;
      duck('ritual', k);
      duck('ceremony', k);
      duck('crowdmur', k);
      duck('hornloop', k);
      duck('cymloop', k);
      duck('crowdreact', k);
    }, rawK);

    /* 11.5-14.4  a hand on his arm, and the tent from a long way off. The
       camera is yanked toward the paper table — which is when the medium is
       put back at the altar, off-frame, as if he never moved. Because he
       never moved. Ask anyone in the tent. */
    camTo(11.5, 14.2, { x: 0.42, y: 1.06, z: -3.90 },
                      { x: 2.30, y: 1.48 + 0.19 * Math.min(1, Math.max(0, (1 - camera.aspect) / 0.35)), z: -2.20 }, smoothK);      // (v35.0: on an upright phone from over the sitter's head, which filled its corner)
    yawTo(11.5, 14.2, 0, -0.95, smoothK);
    pitchTo(11.5, 14.2, 0.46, -0.02, smoothK);
    step(12.4, () => {
      stage.medium.position.copy(MED0);
      stage.medium.userData.head.rotation.x = 0;
      stage.medium.userData.head.rotation.z = 0;
    });
    /* v5.15: everything from here +0.4 s — the boy's take grew to 5.15 s
       and the auntie's shout at 14.6 landed on his last syllable */
    /* v5.30: +0.8 s from here — his line grew to 5.72 s (re-said slower,
       with feeling) and the shout at 15.0 landed on its last words */
    sfx(15.8, 'v3aunt5');   // "Boy, come out of there now. You cannot stand there!"
    /* v5.22: the shout is HERS — the woman at the brazier (kana then; the
       SCOLDING GRANNY since v5.29, who is what the line always wanted). The
       camera has been on the brazier since 14.2 (the camTo above lands at
       2.30, -2.20 looking straight at it), so she turns from the fire to
       the boy and her talking take runs under the line; restore() puts her
       facing back and stops the take. Read through the stage on every
       frame rather than captured once: her model may land mid-scene. */
    const BOY_AT = { x: 2.30, z: -2.20 };
    const bwRest = { y: null };
    tr(15.1, 15.7, k => {
      const w = stage.brazierWoman;
      if (bwRest.y === null) bwRest.y = w.rotation.y;
      let d = Math.atan2(BOY_AT.x - w.position.x, BOY_AT.z - w.position.z) - bwRest.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));          // the short way round
      w.rotation.y = bwRest.y + d * k;
    }, smoothK);
    step(15.7, () => { stage.brazierTalk = true; });
    step(19.2, () => { stage.brazierTalk = false; });
    sfx(16.4, 'step', 0.4); sfx(17.0, 'step', 0.4);
    /* ONE voice at a time: the panting take runs 2.2 seconds, so it waits
       for the auntie to finish (18.3) and then trails into the black —
       breathing under a fade-out is the one thing allowed to be cut off */
    sfx(19.4, 'vpant', 0.7);
    sfx(20.6, 'gongdeep', 0.35);      // far off, the ceremony not caring
    fade(19.8, 21.8, 0, 1);

    c.endFade = 1;
  }

  /* --------------------------------------------- C · QUESTION WHAT YOU SEE
     The best answer, the longest scene, and the only conversation in the
     game. He turns AWAY from the ritual — the first time in the whole
     chapter the camera comes off the front — and goes to the paper table.

     The ritual ducks as he turns his back on it, which is what actually
     happens when you walk twelve metres away from a drum, and it is why the
     scene sounds like a different chapter for twenty seconds.

     She tells him two things. The first is that the man at the front is a
     man: unusual is not the same as supernatural, which is half the
     teaching. The second is that she can tell there is something in this
     tent, and where it is sitting — which is the other half, and the reason
     the best answer is paid in information rather than in safety.        */
  function scAsk(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, faceFrom,
            rawK, smoothK, duck, stage, camera, armR } = api;

    const AUNT = { x: stage.auntie.position.x, z: stage.auntie.position.z };
    const BACKC = stage.chairAt[stage.BACK_I];
    const TO_AUNT = faceFrom(TABLE.x, TABLE.z, AUNT.x, AUNT.z);
    const TO_MED = faceFrom(TABLE.x, TABLE.z, stage.MEDIUM.x, stage.MEDIUM.z);
    const TO_BACK = faceFrom(TABLE.x, TABLE.z, BACKC.x, BACKC.z);
    const AUNT_REST = stage.auntie.rotation.y;

    // he walks out of the aisle and over to her, and the tent gets quieter
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, TABLE, smoothK);
    bob(0, 2.2, 0.80, 0.024, EYE);
    yawTo(0, 2.2, s.yawRot, TO_AUNT, smoothK);
    pitchTo(0, 2.2, s.pitchX, -0.05, smoothK);
    tr(0, 2.2, k => {
      duck('ritual', 1 - 0.60 * k);
      duck('ceremony', 1 - 0.55 * k);   // twelve metres from a drum is quieter
      duck('crowdmur', 1 - 0.30 * k);
      duck('hornloop', 1 - 0.55 * k);
      duck('cymloop', 1 - 0.60 * k);
      duck('crowdreact', 1 - 0.45 * k);
    }, rawK);
    sfx(0.4, 'step', 0.32); sfx(1.2, 'step', 0.32); sfx(1.9, 'step', 0.30); handDown(api, 1.9, 2.9);

    // she looks up from the folding
    /* TO_AUNT is a CAMERA yaw (0 = -z). A figure's forward is +z at 0, so
       the two conventions are half a turn apart — and for her to look back
       along the line the camera is looking down, her yaw is TO_AUNT exactly.
       Adding PI, as this first did, faced her away from him for the whole
       conversation. */
    tr(2.2, 2.9, k => { stage.auntie.rotation.y = AUNT_REST + (TO_AUNT - AUNT_REST) * k; }, smoothK);
    /* v5.21: her talking take runs from the moment she has turned to him
       until the fade; every other moment of the chapter she is idle */
    step(2.9, () => { stage.auntTalk = true; });
    step(27.4, () => { stage.auntTalk = false; });
    sfx(2.4, 'take', 0.4);

    /* THE TIMINGS ARE THE LINE LENGTHS. The first pass had three of these
       starting before the previous one had finished — aunt1 runs 4.96 s,
       aunt2 4.96, ask 1.49, aunt3 6.35, aunt4 3.87 (measured, in the plan
       doc) — and two people talking over each other is the one thing a
       conversation scene cannot survive. Every gap below is about 0.4 s. */
    sfx(3.1, 'v3aunt1');   // "That one? He is the tang kee. The god borrows his body."
    sfx(8.5, 'v3aunt2');   // "He has done this for thirty years. Watch his hands, not his face."

    // and he does look, because she told him to — and the hands she told
    // him to watch are mid-gesture when he does (v5.07)
    step(8.7, () => { stage.medPlay('magic', 1, 1.1); });      // (v35.0: gone into and out of by a body, not in a third of a second)
    step(12.2, () => { stage.medPlay('idle3', 1, 2.6); });
    const softK = (k) => { const a = k * k * (3 - 2 * k), b = k * k * k * (k * (k * 6 - 15) + 10); return a + (b - a) * 0.16; };      // (v35.0: his own look and back in his own time, each begun and ended a little rounder: under a degree beside it anywhere)
    yawTo(9.1, 10.5, TO_AUNT, TO_MED, softK);
    pitchTo(9.1, 10.5, -0.05, -0.03, smoothK);
    yawTo(10.5, 11.9, TO_MED, TO_AUNT, softK);
    sfx(9.8, 'drum', 0.45);

    sfx(13.9, 'v3ask');    // "Is it real, auntie?"
    /* v5.30: +0.7 s from here — his question grew to 2.12 s and her answer
       at 15.8 came in over it */
    sfx(16.5, 'v3aunt3');  // "Real, not real, I do not know. He drives a lorry."

    /* 22.6  and then she stops folding. Half a second, and the whole scene
       changes register without a single sound effect in it. */
    /* (v35.0) a TRACK, and a little of it: as a step it threw her round for one picture (thirty-five degrees), and her turn to him above, which a film lays
       again on every picture, had her back on the next. She stirs, and stays with him: it is him she warns */
    tr(23.3, 24.3, k => { stage.auntie.rotation.y = TO_AUNT + 0.2 * k; }, smoothK);
    sfx(23.4, 'trancehum', 0.45);
    tr(23.3, 23.8, () => {}, rawK);
    sfx(23.8, 'v3aunt4');  // "Listen to me, boy. Do not sit in the back row tonight."

    /* 24.4-26.6  the camera turns, slowly, all the way round to the back of
       the tent — away from the ritual, which is where it has been pointing
       since the film started. */
    yawTo(25.1, 27.3, TO_AUNT, TO_BACK, smoothK);
    pitchTo(25.1, 27.3, -0.03, -0.10, smoothK);      // (from where his look rests: it began a degree off, in one picture)
    camTo(25.1, 27.7, TABLE, { x: TABLE.x - 0.30, y: EYE, z: TABLE.z + 0.20 }, smoothK);

    /* The back row, empty, in the sun — and beyond it, through the open
       back of the tent, the stretch of tarmac the opening film taught the
       player to be afraid of. NOTHING MOVES. The rattling chair the first
       version put here is gone, and it is gone on principle: nothing of
       hers is inside this tent. The wrongness of the shot is a warning
       about a chair, an exit, and what the player knows is out there. */
    sfx(27.1, 'bellring', 0.3);       // the ceremony carrying on regardless
    sfx(27.7, 'chime', 0.5);
    sfx(28.3, 'gongdeep', 0.35);
    fade(28.1, 30.1, 0, 1);
    step(30.1, () => { stage.auntie.rotation.y = AUNT_REST; });

    c.endFade = 1;
  }

  /* ------------------------------------------------ D · LEAVE THE GATHERING
     The bad answer, and the emptiest shot in the game. He walks out, and
     the ceremony falls away behind him exactly as far as he walks — and
     when he stops for one last look, THE DRUM STOPS MID-PATTERN. Forty
     people under a tent at ten in the morning, in total silence, and not
     one of them turns round, and nothing else happens at all.

     That nothing is the scene. He leaves with the question instead of the
     answer, and the band starts again behind him, quiet and complete and
     not for him. The teaching priced this choice, and this is what minus
     wisdom sounds like.                                                  */
  function scGo(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, bob, rawK, smoothK,
            duck, stage, camera } = api;

    // turn his back on it
    yawTo(0, 1.4, s.yawRot, Math.PI, smoothK);
    pitchTo(0, 1.4, s.pitchX, -0.01, smoothK);
    sfx(0.6, 'breath', 0.5); handDown(api, 0.3, 1.3);

    /* 1.4-9.4  out. The tent goes quiet behind him on the same track that
       carries him away from it, which is the only honest way to do this. */
    camTo(1.4, 9.4, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AWAY, smoothK);
    bob(1.4, 9.4, 0.88, 0.034, EYE);
    tr(1.4, 9.4, k => {
      duck('ritual', 1 - 0.86 * k);
      duck('ceremony', 1 - 0.80 * k);
      duck('crowdmur', 1 - 0.72 * k);
      duck('tentamb', 1 - 0.55 * k);
      duck('hornloop', 1 - 0.80 * k);
      duck('cymloop', 1 - 0.84 * k);
      duck('crowdreact', 1 - 0.78 * k);
    }, rawK);
    for (let i = 0; i < 7; i++) sfx(2.0 + i * 0.86, 'step', 0.32 - i * 0.02);
    sfx(4.4, 'drum', 0.4);
    sfx(7.2, 'bellring', 0.2);

    // 9.4-10.9  he stops, and turns round, and it is the opening shot again
    yawTo(9.4, 10.9, Math.PI, 0, smoothK);
    pitchTo(9.4, 10.9, -0.01, -0.02, smoothK);
    sfx(9.8, 'vrelief', 0.75);

    /* 10.9-11.5  and the drum stops. Mid-pattern. Not a decrescendo — a
       CUT, the way a room goes quiet about you, from fifteen metres. */
    tr(10.9, 11.5, k => {
      duck('ritual', 0.14 * (1 - k));
      duck('ceremony', 0.20 * (1 - k));
      duck('crowdmur', 0.28 * (1 - 0.7 * k));
      duck('hornloop', 0.20 * (1 - k));
      duck('cymloop', 0.16 * (1 - k));
      duck('crowdreact', 0.22 * (1 - k));
      stage.drumBeat = 1 - k;
      stage.crowdLife = 1 - 0.92 * k;
    }, rawK);
    sfx(11.3, 'breath', 0.55);

    /* 11.5-13.6  HOLD. The tent, tiny and bright and silent, forty people
       facing the front. Nothing else happens. Nothing else needs to. */
    tr(11.5, 13.6, k => { camera.rotation.z = 0.012 * Math.sin(k * Math.PI * 2); }, rawK);
    sfx(12.6, 'heart', 0.45);

    /* 13.6-14.4  he turns his back on it, and the band starts again behind
       him — quiet, complete, and not for him. */
    yawTo(13.6, 14.6, 0, Math.PI, smoothK);
    tr(13.8, 14.8, k => {
      duck('ceremony', 0.45 * k);
      duck('ritual', 0.35 * k);
      duck('crowdmur', 0.20 + 0.35 * k);
      duck('hornloop', 0.35 * k);
      duck('cymloop', 0.40 * k);
      duck('crowdreact', 0.30 * k);
      stage.drumBeat = 0.7 * k;
      stage.crowdLife = 0.08 + 0.92 * k;
    }, rawK);
    sfx(13.9, 'drum', 0.5);
    sfx(14.5, 'bellring', 0.25);

    /* 14.4-18.0  and away, toward the block, with the drum keeping its own
       time behind him all the way to the lift. Which is the line. */
    camTo(14.4, 17.6, AWAY, FAR, smoothK);
    bob(14.4, 17.6, 0.86, 0.030, EYE);
    sfx(14.3, 'v3left');    // "I could still hear the drum from the lift.
                            //  I told myself that was normal." (v5.30: 6.92 s; 14.8 -> 14.3)
    sfx(15.2, 'step', 0.3); sfx(16.1, 'step', 0.28); sfx(17.0, 'step', 0.26);
    sfx(15.4, 'trancehum', 0.5);
    fade(20.2, 22.2, 0, 1);           // v3left ends at 21.2; the cut waits (v5.30)
    sfx(21.0, 'gongdeep', 0.3);       // the last thing: far off, behind him

    c.endFade = 1;
  }

  /* The values scenes dim FROM, read off the world once it is built rather
     than written twice — so re-tuning the tent's lights or nudging the back
     chair cannot leave a cutscene brightening to a number that no longer
     exists. */
  let REST_TENT = 9;
  let REST_KEY = 26;
  let REST_BACK = 0;

  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH3.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. Two ways to look: near and held at the altar, and out into the white, where nothing holds it. */
  const LIFE = {
    intro: { hand: 0.5, look: 'film', focus: [[0, null], [28.0, { on: [-1.8, 0.6, 1.6], k: 0.85, blur: 2.5 }], [34.6, null]], at: [[34.3, { hand: 0.2 }], [37.4, {}]] },
    endA: { hand: 0.45, walk: 1, focus: true, look: 'film' },
    endB: { hand: 0.8, walk: 1, focus: true, look: 'film', blur: [[9.0, 10.9, { k: 2, far: 1.8 }]], at: [[9.0, { hand: 1.4 }], [14.4, { hand: 0.7 }]] },      // (blur: Chad's R299: he goes over backwards, and the room runs out from him)
    endC: { hand: 0.6, focus: [[0, null], [2.0, { on: 'face', k: 0.9, blur: 2.5 }]], look: 'film', at: [[25.0, { focus: null  }]] },
    endD: { hand: 1.0, look: 'film', at: [[1.4, { hand: 1.4 }], [9.4, { hand: 0.5 }], [17.6, { hand: 0.5 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch3 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      const st = build(ctx);
      REST_TENT = st.tentLights[0] ? st.tentLights[0].intensity : 9;
      REST_KEY = st.key.intensity;
      REST_BACK = st.chairRot[st.BACK_I];
      return st;
    },
    intro,
    filmLife: LIFE,
    scenes: [scWatch, scJoin, scAsk, scGo]
  });
})();
