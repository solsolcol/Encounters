/* Chapter 4 · Back Home
   ---------------------------------------------------------------------------
   The evening after the tentage. He walked around outside until the sun went
   down, because the flat was the one place he did not want to be — and then
   there was nowhere else left to go. A living room at dusk: dining table,
   sofa, a CRT that is off, a 90s house phone, and a corridor with two doors
   deeper into the flat. Ma is working late. The flat is empty. The chapter
   is him at the dining table with three nights laid out in front of him.

   THE AXIS (the escalation contract): ch1 was DISTANCE, ch2 SMALLNESS, ch3
   INVERSION — she would not come into the tent. This is INTRUSION: he walked
   past her to get home, and home is no longer neutral ground. The haunting
   is ON again, gentle interior numbers, her ground the kitchen doorway and
   the corridor mouth — the dark parts of his own flat.

   Chad's direction, verbatim constraints: evening; 'connect the patterns'
   is a FLASHBACK montage; 'ask for help' is a call to Ma on the old house
   phone and she promises the tang-ki will come TOMORROW (chapter 5's
   setup); the interactable is a dining chair — sit down and think; and the
   hell note is NOWHERE in this chapter. The tang-ki finds it in chapter 5.

   Same contract as every chapter: build(ctx) -> stage, intro(c,s,api),
   scenes[i](c,s,api). Source: docs/source/trial-game-chapters.md, episode
   one, chapter four — choices and teachings verbatim, deltas rescaled to
   the game's thirty-scale like chapters 2 and 3 before it.               */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 4,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'Back Home',

    cardLabel: 'Chapter 4',
    cardTitle: 'Back Home<br>It Knows Where I Live',

    brief: 'The evening after the tentage. You stayed out all day, and now the sun is down and there is nowhere left to go but home. Ma is working late. The flat is empty, the lights are on, and none of that helps.',
    prompt: 'You know something is following you. What do you do about it, tonight?',

    choices: [
      {
        k: 'A', text: 'Connect the dots.',
        d: { sanity: 3, awareness: 30, wisdom: 27 },
        verdict: 'good',
        say: 'You review the sequence. A pattern begins to emerge. The events no longer feel random.',
        teach: 'Look for patterns before jumping to conclusions. Context matters.'
      },
      {
        k: 'B', text: 'Ignore it and sleep.',
        d: { sanity: -20, awareness: -6, wisdom: -11 },
        verdict: 'bad',
        say: 'You convince yourself nothing is wrong and try to sleep. You wake later to the same unsettling atmosphere.',
        teach: 'Dismissal is not discernment. Repeated warning signs deserve careful assessment.'
      },
      {
        k: 'C', text: 'Provoke the presence.',
        d: { sanity: -30, awareness: 3, wisdom: -30 },
        verdict: 'worst',
        say: 'The environment reacts violently. Provocation added danger without giving understanding.',
        teach: 'Never provoke what you do not understand merely to prove that it exists.'
      },
      {
        k: 'D', text: 'Ask for help again.',
        d: { sanity: 16, awareness: 16, wisdom: 30 },
        verdict: 'best',
        say: 'You stop trying to handle this alone. Help is coming tomorrow. Tonight, mom\'s voice is enough.',
        teach: 'Knowing when to seek qualified guidance is a form of wisdom.'
      }
    ],
    core: 'A pattern seen clearly is half the answer.<br><i>Yoniso manasikāra — wise attention to how things arise.</i>',

    /* --- the stage ------------------------------------------------------
       The living/dining room is x -3.2..3.2, z -2.6 (the window wall) to
       +2.8 (the corridor wall), ceiling 2.6. The corridor stub runs on
       past +z, and the flashback sets live forty metres off at -x where
       the fog and the dark keep them until scene A raises their lights. */
    spawn:     { x: -1.1, y: 1.62, z: 1.6 },     // just in from the front door
    /* `shrine` is the engine's anchor for HER territory. Here it is the
       dining chair — the place the chapter asks you to sit, which is also
       the middle of her ground: thinking it through means staying inside
       the flat with her. */
    shrine:    { x: 1.3, z: 0.25 },              // the chair he thinks on
    ghostHome: { x: -2.7, z: -1.4 },             // the dark kitchen doorway
    bounds:    { minX: -3.05, maxX: 3.05, minZ: -2.45, maxZ: 3.55 },

    /* v4.91, Chad's call: she is NEVER SEEN in this chapter — not in play,
       not in a scene, and her string leitmotif is never cued. The haunting
       is the flat itself: footsteps in the kitchen, a light that dips, a
       chair dragged in an empty room (the poltergeist timer in build()).
       That is creepier, and it loads chapter 5: whatever followed him home
       does not need to be visible to be HERE. */
    ghost: null,

    /* dusk: amber dying at the horizon, violet over it, the first stars.
       The sun is below the roofline, so the key is a last low ember and
       the room's own lights carry the interior. */
    daylight: {
      stops: [[0.00, '#e08a4e'], [0.16, '#b45f4c'], [0.34, '#7e4a5e'],
              [0.58, '#453360'], [0.80, '#2a2547'], [1.00, '#191c33']],
      bg: 0x2a2547,
      fog: [0x372f4e, 0.010],
      hemi: [0x8a7bb0, 0x3a3226, 0.50],
      key: [0xff9a5e, 0.50, -20, 3, -8],   // the west, going out
      fill: [0x5a6a9c, 0.20],
      stars: 0.35, moon: 0,
      sun: 0, clouds: 0.35,
      vmHemi: [0xc9b8d8, 0x4a4034, 0.60],
      vmKey: [0xffd9a8, 0.55]              // the hands live in lamp light
    },

    /* hdb is the block opposite, out the living room window — the fourth
       chapter to reuse it, which is the point: all of this happens at one
       block. seat is chapter 3's red plastic chair, back for one shot in
       the flashback. hellnote and bed are for the FLASHBACK only — the
       chapter's own present has neither (the note is not seen in this
       chapter; chapter 5's tang-ki finds it), but scene A's memories are
       chapter 1's void deck and chapter 2's bedroom, and since v5.25 they
       are those rooms' real note art and real bed rather than a drawn
       placeholder and five boxes.                                        */
    assets: ['hdb', 'seat', 'altar', 'sofa', 'hellnote', 'bed'],

    /* The room's own sound: an evening, not a night — crickets and traffic
       far down, the clock, the fan. The explore music sits a little lower
       than midnight's; the room is meant to feel almost safe.            */
    musicVol: 0.8,
    ambience: { beds: [['v4room', 0.22], ['clock', 0.10], ['fan', 0.16]],
                atShrine: null },
    words: {
      approach: 'The flat is too quiet tonight...',
      act: 'E at the dining chair',
      actTouch: 'tap the dining chair',
      interact: 'Sit down and think it through',
      interactTouch: 'the dining chair'
    },
    /* v5.30: 'Start from the beginning' is the ACT line — said when the
       decision opens on the chair — not the close line, which fired on
       merely walking up to it (Chad: "that line should only be played
       when interacting with the chair"). */
    lines: { near: 'v4near', act: 'v4sit', nearAt: 3.2 },
    voiceLine: 'v4voice',
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v4'
  };

  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows, loadImageTexture,
            cnv, makeSoftDot, makeConcrete, makeLacquer,
            makeHellNote, getState, startDecision, worldSfx } = ctx;

    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);

    const owned = [];
    let alive = true;

    const R = { x: 3.2, z: 2.6, zNear: 2.8, h: 2.6, wall: 0.12 };

    /* ------------------------------------------------------------ textures */
    const cTex = makeConcrete();
    const lacquerTex = makeLacquer();
    const noteTex = makeHellNote();      // the contract wants one; no mesh uses it
    const dotTex = makeSoftDot('rgba(255,240,214,0.9)', 'rgba(255,240,214,0)');

    const wallMap = cTex.map.clone(); wallMap.needsUpdate = true;
    wallMap.repeat.set(3.0, 1.6);
    const matWall = new THREE.MeshStandardMaterial({
      map: wallMap, color: 0xb0a693, roughness: 0.96, metalness: 0 });
    const matCeil = new THREE.MeshStandardMaterial({ color: 0xcac4b6, roughness: 0.99 });
    const floorTex = makeTerrazzo4(cnv);
    const matFloor = new THREE.MeshStandardMaterial({
      map: floorTex, roughness: 0.6, metalness: 0.02 });
    /* (v35.0) ITS CHIPS ARE THE SIZE OF CHIPS. One picture of the stone was stretched over each whole floor, so in here a chip was as wide as a plate, and another size again in
       every other room. Every floor of it is laid at one scale now, 1.6 m to the picture: chips of 1 to 3 cm. The colours and the draw are as they were. */
    const laid = (w, d) => { const g = new THREE.PlaneGeometry(w, d), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.6, uv.getY(i) * d / 1.6); return g; };

    const matWood = new THREE.MeshStandardMaterial({ color: 0x5d4023, roughness: 0.7, metalness: 0.03 });
    const matWoodDark = new THREE.MeshStandardMaterial({ color: 0x33241a, roughness: 0.8 });
    const matFabric = new THREE.MeshStandardMaterial({ color: 0x4f6156, roughness: 0.96 });
    const matCushion = new THREE.MeshStandardMaterial({ color: 0x5d7266, roughness: 0.95 });
    const matMetal = new THREE.MeshStandardMaterial({ color: 0x4a4f57, roughness: 0.5, metalness: 0.8 });
    const matPaint = new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.7 });
    const matCream = new THREE.MeshStandardMaterial({ color: 0xe4ddcb, roughness: 0.65 });
    const matLacquer = new THREE.MeshStandardMaterial({ map: lacquerTex, roughness: 0.42, metalness: 0.18 });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x2a3040, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.30 });
    const matVoid = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false });
    const matScreen = new THREE.MeshBasicMaterial({ color: 0x0a0c0e, fog: false });

    const world = new THREE.Group();
    scene.add(world);

    /* ---------------------------------------------------------- the shell */
    const floor = new THREE.Mesh(
      laid(R.x * 2, R.z + R.zNear), matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = (R.zNear - R.z) / 2;
    floor.receiveShadow = true;
    world.add(floor);
    const ceil = new THREE.Mesh(
      new THREE.PlaneGeometry(R.x * 2, R.z + R.zNear), matCeil);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, R.h, (R.zNear - R.z) / 2);
    world.add(ceil);

    const walls = [];
    function wall(w, h, d, x, y, z, mat = matWall) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = true; m.receiveShadow = true;
      world.add(m); walls.push(m);
      return m;
    }

    // window wall (-z): a wide living room window with a low sill
    const WIN = { x: -0.4, w: 3.6, sill: 0.90, top: 2.20 };
    const zFar = -R.z - R.wall / 2;
    wall(R.x * 2, WIN.sill, R.wall, 0, WIN.sill / 2, zFar);
    wall(R.x * 2, R.h - WIN.top, R.wall, 0, (R.h + WIN.top) / 2, zFar);
    const winL = WIN.x - WIN.w / 2, winR = WIN.x + WIN.w / 2;
    const lwRun = winL - (-R.x), rwRun = R.x - winR;
    wall(lwRun, WIN.top - WIN.sill, R.wall, -R.x + lwRun / 2, (WIN.sill + WIN.top) / 2, zFar);
    wall(rwRun, WIN.top - WIN.sill, R.wall, R.x - rwRun / 2, (WIN.sill + WIN.top) / 2, zFar);

    /* kitchen wall (-x), with the dark doorway near the window corner —
       her mouth of the flat. The stub behind it is four surfaces and a
       fridge shape in blackness. */
    const KDOOR = { z: -1.4, w: 1.0, h: 2.05 };
    const xKit = -R.x - R.wall / 2;
    wall(R.wall, R.h, (KDOOR.z - KDOOR.w / 2) - (-R.z),
         xKit, R.h / 2, ((KDOOR.z - KDOOR.w / 2) + (-R.z)) / 2);
    wall(R.wall, R.h, R.zNear - (KDOOR.z + KDOOR.w / 2),
         xKit, R.h / 2, (R.zNear + KDOOR.z + KDOOR.w / 2) / 2);
    wall(R.wall, R.h - KDOOR.h, KDOOR.w, xKit, (R.h + KDOOR.h) / 2, KDOOR.z);
    // the stub: floor, walls, and a fridge you can barely make out
    const kit = new THREE.Group();
    kit.position.set(-R.x - 1.0, 0, KDOOR.z);
    world.add(kit);
    const kitFloor = new THREE.Mesh(laid(2.0, 2.2), matFloor);
    kitFloor.rotation.x = -Math.PI / 2;
    kit.add(kitFloor);
    const kitBack = new THREE.Mesh(new THREE.PlaneGeometry(2.2, R.h), matWall);
    kitBack.rotation.y = Math.PI / 2;
    kitBack.position.set(-1.0, R.h / 2, 0);
    kit.add(kitBack);
    const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.5, 0.55), matCream);
    fridge.position.set(-0.6, 0.75, 0.6);
    kit.add(fridge);
    /* the stub is ENCLOSED — sides and ceiling — because an open box forty
       degrees of violet dusk pours through is not a dark kitchen, it is a
       hole in the set. Lightless and walled, it goes black on its own. */
    for (const kz of [-1.1, 1.1]) {
      const kw = new THREE.Mesh(new THREE.BoxGeometry(2.0, R.h, 0.1), matWall);
      kw.position.set(0, R.h / 2, kz);           // flush: back wall to main wall
      kit.add(kw);
    }
    const kitCeil = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.3), matCeil);
    kitCeil.rotation.x = Math.PI / 2;
    kitCeil.position.set(0, R.h - 0.02, 0);
    kit.add(kitCeil);
    const kitDark = kit;                       // the cast name the scenes use

    // right wall (+x), solid — the sofa's wall
    wall(R.wall, R.h, R.z + R.zNear, R.x + R.wall / 2, R.h / 2, (R.zNear - R.z) / 2);

    /* corridor wall (+z): the mouth of the corridor at x 1.6..2.5, and the
       front door at x -2.2. Everything between is plaster. */
    const CORR = { x0: 1.6, x1: 2.5, h: 2.05 };
    const DOORM = { x: -2.2, w: 0.90, h: 2.05 };
    const zNear2 = R.zNear + R.wall / 2;
    wall(R.x * 2, R.h - CORR.h, R.wall, 0, (R.h + CORR.h) / 2, zNear2);
    wall((DOORM.x - DOORM.w / 2) - (-R.x), CORR.h, R.wall,
         (-R.x + DOORM.x - DOORM.w / 2) / 2, CORR.h / 2, zNear2);
    wall(CORR.x0 - (DOORM.x + DOORM.w / 2), CORR.h, R.wall,
         (DOORM.x + DOORM.w / 2 + CORR.x0) / 2, CORR.h / 2, zNear2);
    wall(R.x - CORR.x1, CORR.h, R.wall, (CORR.x1 + R.x) / 2, CORR.h / 2, zNear2);

    // skirting all round
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x7d7466, roughness: 0.85 });
    for (const [w, d, x, z] of [[R.x * 2, 0.03, 0, -R.z + 0.015],
                                [R.x * 2, 0.03, 0, R.zNear - 0.015],
                                [0.03, R.z + R.zNear, -R.x + 0.015, (R.zNear - R.z) / 2],
                                [0.03, R.z + R.zNear, R.x - 0.015, (R.zNear - R.z) / 2]]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, d), skirtMat);
      s.position.set(x, 0.045, z);
      world.add(s);
    }

    /* ------------------------------------------------ the corridor beyond */
    const hall = new THREE.Group();
    world.add(hall);
    const hz0 = R.zNear + R.wall, hz1 = hz0 + 3.0;
    /* the floor runs 25 cm back INTO the doorway so the wall-thickness strip
       between the flat's floor and the hall's is covered — without the overlap
       the skydome shines up through that seam as a pink line at the threshold */
    const hallFloor = new THREE.Mesh(laid(CORR.x1 - CORR.x0 + 1.4, 3.25), matFloor);
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.set((CORR.x0 + CORR.x1) / 2, 0.001, hz0 + 1.375);
    hall.add(hallFloor);
    const hallCeil = new THREE.Mesh(new THREE.PlaneGeometry(CORR.x1 - CORR.x0 + 1.4, 3.0), matCeil);
    hallCeil.rotation.x = Math.PI / 2;
    hallCeil.position.set((CORR.x0 + CORR.x1) / 2, R.h - 0.15, hz0 + 1.5);
    hall.add(hallCeil);
    const hallWallL = new THREE.Mesh(new THREE.BoxGeometry(R.wall, R.h, 3.0), matWall);
    hallWallL.position.set(CORR.x0 - 0.35, R.h / 2, hz0 + 1.5);
    hall.add(hallWallL); walls.push(hallWallL);
    const hallWallR = new THREE.Mesh(new THREE.BoxGeometry(R.wall, R.h, 3.0), matWall);
    hallWallR.position.set(CORR.x1 + 0.35, R.h / 2, hz0 + 1.5);
    hall.add(hallWallR); walls.push(hallWallR);
    const hallEnd = new THREE.Mesh(new THREE.BoxGeometry(CORR.x1 - CORR.x0 + 1.4, R.h, R.wall), matWall);
    hallEnd.position.set((CORR.x0 + CORR.x1) / 2, R.h / 2, hz1);
    hall.add(hallEnd); walls.push(hallEnd);
    /* his bedroom door in the left corridor wall, AJAR at chapter 2's own
       angle — the same door seen from the other side of the flat — and
       Ma's, shut, further down. Set dressing; the corridor is bounded. */
    const bedDoor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.96, 0.80), matPaint);
    bedDoor.position.set(CORR.x0 - 0.28, 0.98, hz0 + 0.85);
    bedDoor.rotation.y = 0.62;                    // ajar, hinged upstream
    hall.add(bedDoor);
    const maDoor = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.96, 0.80), matPaint);
    maDoor.position.set(CORR.x0 - 0.285, 0.98, hz0 + 2.3);
    hall.add(maDoor); if (ctx.props) { ctx.props.swap(bedDoor, 'leaf', { face: '+x', kind: 'panel', knob: 1, paint: { leaf: matPaint } }); ctx.props.swap(maDoor, 'leaf', { face: '+x', kind: 'panel', knob: 1, paint: { leaf: matPaint } }); }      // (v35.0, seam 128)
    const calendar = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.42),
      new THREE.MeshStandardMaterial({ color: 0xd9d2bf, roughness: 0.9 }));
    calendar.rotation.y = -Math.PI / 2;
    calendar.position.set(CORR.x1 + 0.285, 1.5, hz0 + 1.2);
    hall.add(calendar);
    const calBar = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x8c1f18, roughness: 0.8 }));
    calBar.rotation.y = -Math.PI / 2;
    calBar.position.set(CORR.x1 + 0.282, 1.68, hz0 + 1.2);
    hall.add(calBar);
    /* (v35.0) A DOOR HAS A FRAME AND A KNOB, AND A CALENDAR HAS ITS MONTH. Lit, the two doors and the calendar were flush pale boards and nothing said what they were:
       in the morning's light, four sheets of blank paper. The frame and the knob are chapter 2's own (these are its doors, seen from the other side), his own stands
       ajar on a dark room, and the free calendar from the provision shop has its days on it. All of it added; the doors themselves are as they were. */
    {
      const matJamb = new THREE.MeshStandardMaterial({ color: 0xa79f8f, roughness: 0.8 }), face = CORR.x0 - 0.35 + R.wall / 2;
      const bit = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.userData.frame9 = 1; hall.add(o); return o; };
      for (const z of [hz0 + 0.85, hz0 + 2.3]) {
        for (const s of [-1, 1]) bit(0.05, 2.03, 0.05, face + 0.02, 1.015, z + s * 0.432, matJamb);
        bit(0.05, 0.052, 0.914, face + 0.02, 2.01, z, matJamb);
      }
      bit(0.004, 1.97, 0.81, face + 0.002, 0.985, hz0 + 0.85, new THREE.MeshStandardMaterial({ color: 0x0b0a0c, roughness: 1 }));      // the dark of his room, behind the leaf
      const knob = (door, z) => { const k = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 9), matMetal), r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 14), matMetal); r.rotation.z = Math.PI / 2; k.position.set(0.062, 0.04, z); r.position.set(0.03, 0.04, z); door.add(k, r); };
      knob(bedDoor, 0.33); knob(maDoor, -0.33);
      const cv = document.createElement('canvas'); cv.width = 300; cv.height = 420;
      const x = cv.getContext('2d'); x.fillStyle = '#d9d2bf'; x.fillRect(0, 0, 300, 420); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#8c1f18'; x.font = 'bold 40px Arial, Helvetica, sans-serif'; x.fillText('AUGUST', 150, 112);
      'SMTWTFS'.split('').forEach((d, i) => { x.fillStyle = i ? '#4a443c' : '#8c1f18'; x.font = 'bold 19px Arial, Helvetica, sans-serif'; x.fillText(d, 36 + i * 38, 156); });
      for (let n = 1; n <= 31; n++) { const i = (n + 3) % 7, w = Math.floor((n + 3) / 7); x.fillStyle = i ? '#38332c' : '#a02a20'; x.font = '23px Arial, Helvetica, sans-serif'; x.fillText(String(n), 36 + i * 38, 194 + w * 40); }
      x.strokeStyle = 'rgba(60,50,40,0.35)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(18, 172); x.lineTo(282, 172); x.stroke();
      const month = new THREE.CanvasTexture(cv); month.colorSpace = THREE.SRGBColorSpace; month.anisotropy = 4;
      calendar.material.map = month; calendar.material.color.set(0xffffff); calendar.material.needsUpdate = true;
    }

    /* ------------------------------------------------------ the front door */
    /* Hinged at its low-x jamb and it opens INWARD, into the flat. The sign
       contract, written down (chapter 2's lesson, twice over):
         rotation.y   0     shut, flush in the frame
                     -1.45  wide open, the leaf along the inside wall
       Positive would swing it through the corridor outside.              */
    const doorMain = new THREE.Group();
    doorMain.position.set(DOORM.x - DOORM.w / 2, 0, R.zNear);
    world.add(doorMain);
    const DOORM_OPEN = -1.45;
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(DOORM.w, DOORM.h - 0.04, 0.05), matWoodDark);
    doorLeaf.geometry.translate(DOORM.w / 2, 0, 0);
    doorLeaf.position.set(0, (DOORM.h - 0.04) / 2, 0);
    doorLeaf.castShadow = true;
    doorMain.add(doorLeaf); if (ctx.props) ctx.props.swap(doorLeaf, 'leaf', { kind: 'panel', rows: 3, paint: { leaf: matWoodDark } });      // (v35.0, seam 128)
    const knobM = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), matMetal);
    knobM.position.set(DOORM.w - 0.09, 1.02, -0.06);
    doorMain.add(knobM);
    // the gate every flat has, folded open against the outside wall: bars
    const gate = new THREE.Group();
    gate.position.set(DOORM.x + DOORM.w / 2 + 0.06, 0, R.zNear + 0.10);
    world.add(gate);
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.016, DOORM.h - 0.1, 0.016), matMetal);
      b.position.set(0.02, (DOORM.h - 0.1) / 2, i * 0.05);
      gate.add(b);
    }
    // mat and shoe rack, inside
    const doorMat = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x5d4a35, roughness: 1 }));
    doorMat.rotation.x = -Math.PI / 2;
    doorMat.position.set(DOORM.x, 0.005, R.zNear - 0.45);
    world.add(doorMat);
    const shoeRack = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.26), matWoodDark);
    shoeRack.position.set(DOORM.x + 1.0, 0.17, R.zNear - 0.22);
    shoeRack.castShadow = true;
    world.add(shoeRack);

    /* -------------------------------- outside the front door (film set) --
       A sliver of common corridor: floor, parapet, and the dusk over it.
       Only the opening film stands out here. */
    const outCorr = new THREE.Group();
    world.add(outCorr);
    const ocFloor = new THREE.Mesh(laid(6.0, 2.15), matFloor);
    ocFloor.rotation.x = -Math.PI / 2;
    ocFloor.position.set(DOORM.x + 1.0, 0.0005, R.zNear + 0.925);
    outCorr.add(ocFloor);
    /* (v35.0) the parapet ends at the flat's own wall: it went on through it and stood half a metre into the corridor inside, a brown box between the two doors */
    const parX0 = DOORM.x - 2.0, parX1 = CORR.x0 - 0.35 - R.wall / 2;
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(parX1 - parX0, 1.05, 0.14), matWall);
    parapet.position.set((parX0 + parX1) / 2, 0.525, R.zNear + 1.95);
    outCorr.add(parapet); walls.push(parapet);
    const ocCeil = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 1.9), matCeil);
    ocCeil.rotation.x = Math.PI / 2;
    ocCeil.position.set(DOORM.x + 1.0, R.h - 0.05, R.zNear + 1.05);
    outCorr.add(ocCeil);
    /* the corridor keeps going past the flat's west edge — without this the
       film's opening shot has open dusk sky a metre left of the door */
    const facadeExt = new THREE.Mesh(new THREE.PlaneGeometry(4.4, R.h), matWall);
    facadeExt.position.set(-R.x - 2.2, R.h / 2, R.zNear + 0.001);
    outCorr.add(facadeExt);
    const ocFloorW = new THREE.Mesh(laid(4.4, 2.15), matFloor);
    ocFloorW.rotation.x = -Math.PI / 2;
    ocFloorW.position.set(-R.x - 2.2, 0.0005, R.zNear + 0.925);
    outCorr.add(ocFloorW);
    const parapetW = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.05, 0.14), matWall);
    parapetW.position.set(-R.x - 2.2, 0.525, R.zNear + 1.95);
    outCorr.add(parapetW);
    const ocCeilW = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.9), matCeil);
    ocCeilW.rotation.x = Math.PI / 2;
    ocCeilW.position.set(-R.x - 2.2, R.h - 0.05, R.zNear + 1.05);
    outCorr.add(ocCeilW);

    /* -------------------------------------------------- window and outside */
    const winGroup = new THREE.Group();
    winGroup.position.set(WIN.x, 0, -R.z - 0.02);
    world.add(winGroup);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.top - WIN.sill), matGlass);
    glass.position.set(0, (WIN.sill + WIN.top) / 2, 0);
    winGroup.add(glass);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x8a8578, roughness: 0.6, metalness: 0.4 });
    for (const fx of [-WIN.w / 2, -WIN.w / 6, WIN.w / 6, WIN.w / 2]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.035, WIN.top - WIN.sill, 0.04), frameMat);
      f.position.set(fx, (WIN.sill + WIN.top) / 2, 0.01);
      winGroup.add(f);
    }
    const barGeo = new THREE.BoxGeometry(0.02, WIN.top - WIN.sill, 0.02);
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Mesh(barGeo, matMetal);
      b.position.set(-WIN.w / 2 + 0.2 + i * ((WIN.w - 0.4) / 8),
                     (WIN.sill + WIN.top) / 2, 0.05);
      winGroup.add(b);
    }
    if (ctx.props) ctx.props.put(winGroup, [WIN.w + 0.05, WIN.top - WIN.sill + 0.04, 0.07], [[0, (WIN.sill + WIN.top) / 2, 0.02]], 'sash', { panes: 4, grille: 0.21, with: winGroup.children.filter(o => o !== glass), paint: { frame: 0xa3a7a6, bar: matMetal } });      // (v35.0, seam 128: an aluminium sliding window and its grille; no curtains, v5.24)
    /* v5.24: NO CURTAINS. Chad's call — "remove all curtains from the
       living room windows" — so the window is glass, frame and grille, and
       the evening comes through it unfiltered. What went with them: their
       billow, which nothing else drove, and the `billow` seam that only
       ever moved them (scene C's cloth moment is now carried by the fan,
       the dim and the boom that always ran beside it).                  */

    // the block opposite, and its windows coming on for the evening
    let hdbReady = false;
    assetBytes('hdb').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const blk = gltf.scene;
      blk.scale.setScalar(0.001);
      blk.position.set(-3.5, -4.0, -21.0);
      blk.rotation.y = -0.14;
      blk.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false; o.receiveShadow = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) { m.roughness = 0.95; m.metalness = 0; }
      });
      world.add(blk);
      /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [-3.5, -4.0, -21.0], turn: -0.14, hour: 'dusk', garden: true, old: () => [blk, world.getObjectByName('window grass')] }); if (nb && nb.then) nb.then(done, done); else done();
    }, (err) => console.warn('HDB failed to load', err)))
      .catch(err => console.warn('HDB failed to load', err));


    /* v5.30 — GRASS under the block (Chad: "add some grass to the ground for
       the HDB flat outside the window"). Until now nothing stood under the
       block at all: it rose out of the fog gradient with no ground, which
       reads as floating the moment the eye drops below the sill. A field
       from just past the outer wall to well beyond the block, drawn in
       code — thousands of short strokes in three greens over a base — so
       it costs no download and passes the strict CSP (a canvas, never a
       blob or a data URL). Its top sits a hair under the block's own
       ground slab so the two never fight for the same pixels.           */
    {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 256;
      const g2 = cv.getContext('2d');
      g2.fillStyle = '#3d6a2c';
      g2.fillRect(0, 0, 256, 256);
      let gs = 0x7F4A7C15 >>> 0;
      const gr = () => { gs = (Math.imul(gs, 1664525) + 1013904223) >>> 0; return gs / 4294967296; };
      const greens = ['#527d33', '#2e5122', '#6a8e3a', '#446d2a'];
      for (let i = 0; i < 4200; i++) {
        const x = gr() * 256, y = gr() * 256, a = (gr() - 0.5) * 1.2, len = 2 + gr() * 5;
        g2.strokeStyle = greens[(gr() * greens.length) | 0];
        g2.lineWidth = 0.6 + gr() * 0.9;
        g2.beginPath(); g2.moveTo(x, y); g2.lineTo(x + Math.sin(a) * len, y - Math.cos(a) * len); g2.stroke();
      }
      const grassTex = new THREE.CanvasTexture(cv);
      grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping;
      grassTex.repeat.set(34, 30);
      grassTex.colorSpace = THREE.SRGBColorSpace;
      grassTex.anisotropy = 4;
      const grass = new THREE.Mesh(new THREE.PlaneGeometry(140, 120),
        new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1, metalness: 0 }));
      grass.rotation.x = -Math.PI / 2;
      grass.name = 'window grass';
      grass.position.set(-3.5, -4.125, -66);    // the block's base is at -4.118
      grass.receiveShadow = false;
      world.add(grass);
    }

    /* v5.30 — THE LIT WINDOWS ARE NOT ADDED TO THE WORLD ANY MORE. Chad:
       "the HDB flat outside the window has some glitchy white boxes". They
       were these: flat pale planes at one depth (z -20.4) in front of a
       block whose facade is not at that depth, so some hung in the air
       ahead of the wall and some poked through it, none on its window
       grid — and the block's own texture already carries lit windows, so
       they were never needed. The meshes, the material and the handles
       stay (the snapshot, the restore and the film's raise of `lateMat`
       all still touch them, harmlessly); they simply never enter the scene.
       Rendered and checked from the sill, the table and the film's window
       shot before this was written. */
    const litMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0, fog: false });
    const litGeo = new THREE.PlaneGeometry(0.9, 0.7);
    const litWins = [];
    for (const [lx, ly] of [[-5.2, 3.4], [-1.6, 6.1], [2.4, 2.2], [-7.8, 9.0],
                            [1.1, 11.6], [4.3, 7.4], [-3.3, 13.2]]) {
      const w2 = new THREE.Mesh(litGeo, litMat);
      w2.position.set(lx - 2.0, ly - 2.0, -20.4);
      litWins.push(w2);                        // v5.30: never added to the world (above)
    }
    /* a few more that come on DURING the opening film — evening is other
       people getting home too. Off (invisible) until the film raises them. */
    const lateMat = new THREE.MeshBasicMaterial({
      color: 0xffd9a0, fog: false, transparent: true, opacity: 0 });
    const lateWins = [];
    for (const [lx, ly] of [[-6.4, 5.2], [0.2, 8.8], [3.2, 4.6]]) {
      const w2 = new THREE.Mesh(litGeo, lateMat);
      w2.position.set(lx - 2.0, ly - 2.0, -20.4);
      lateWins.push(w2);                       // v5.30: never added to the world (above)
    }

    /* ------------------------------------------------------------ lighting */
    /* The room's own lights carry this chapter: a warm ceiling centre, the
       standing lamp by the sofa, the altar's red point. Evening comes in
       the window as a cool fill so the glass reads as outside.           */
    const ceilLight = new THREE.PointLight(0xffe2b8, LOW ? 2.4 : 3.2, 9.5, 1.35);
    ceilLight.position.set(0.5, R.h - 0.28, 0.2);
    ceilLight.castShadow = !LOW;
    if (ceilLight.shadow) {
      ceilLight.shadow.mapSize.set(LOW ? 256 : 512, LOW ? 256 : 512);
      ceilLight.shadow.bias = -0.0022;
    }
    scene.add(ceilLight); owned.push(ceilLight);
    // its fixture: a shallow dome and a tube that reads as the source
    const ceilFix = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.20, 0.09, 16),
      new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.6 }));
    ceilFix.position.set(0.5, R.h - 0.06, 0.2);
    world.add(ceilFix);
    const ceilTube = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.185, 0.03, 16),
      new THREE.MeshBasicMaterial({ color: 0xfff2d8, fog: false }));
    ceilTube.position.set(0.5, R.h - 0.105, 0.2);
    world.add(ceilTube);

    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE FLAT IS FURNISHED. Seen as he plays, it was eight simple things in an empty room: bare walls, a bare ceiling, a window with nothing at it. It is a family's flat now, with real, scanned things (Poly Haven, CC0; src/props `dress`) and what every such flat has made properly (src/props/home.mjs): curtains, plaster coving, switches and sockets and the
       trunking that feeds them, a rug, a scroll, the day's page on the calendar. NOTHING OF HIS IS MOVED OR GONE: every thing he walks to, sits on or sees move stands where it stood; what is new stands against the walls, on tables, on the floor's edges, off every way he walks and out of every lens. `DRESSED`: what of it is solid */
    const DRESSED = [], COVE = [];
    if (ctx.props) { const PR = ctx.props, H = Math.PI / 2, N = -R.z, P2 = PR.picture, wallAt = (x, z, w, d) => DRESSED.push(new THREE.Box3(new THREE.Vector3(x - w / 2, 0, z - d / 2), new THREE.Vector3(x + w / 2, 1.4, z + d / 2)));
      /* (the floor stays his own terrazzo, poured in one piece, as chapter 5 has it in this same flat: for two builds a scan of square tiles lay here) */
      /* (30 Dec 2026, Chad's R360, "Some chapters look completely off from what i intended": here his wall had been given a paint of mine, two to four times as light as his, and the room was another room. His wall is his again, its colour to the point; the scan gives it its grain and nothing else: skins.json) */
      const damask = P2('ph_damask', { repeat: [1.75, 3.1], both: true, rough: 0.95, wait: 0x7a5a2c, tint: 0xd9cdb8 }), rodM = { color: 0 };
      PR.put(world, [0.62, 2.28, 0.13], [[-2.36, 1.27, N + 0.15]], 'drape', { seed: 3, paint: { drape: damask, rod: 0x3a2417 }, rail: [-0.32, 4.22] });
      PR.put(world, [0.5, 2.28, 0.13], [[1.32, 1.27, N + 0.15]], 'drape', { seed: 8, folds: 5, paint: { drape: damask, rod: 0x3a2417 } });
      /* (Chad's R361, 30 Dec 2026: "The lights you add just appear out of nowhere like this. Might as well install it as cove lights in the ceiling?") A STEPPED CEILING RUNS ROUND THE ROOM AND DOWN THE PASSAGE, ITS LIGHT HIDDEN BEHIND ITS LIP: what light lies on the ceiling and at the head of the walls comes from it, and dips with the room's own lamp */
      const coveM = new THREE.MeshBasicMaterial({ color: 0xffd9a6 }); coveM.name = 'cove light strip'; const CV = { wall: matCeil, led: coveM }, cd = 0.40, ch = 0.135; COVE.push(coveM);
      PR.put(world, [R.x * 2, ch, cd], [[0, R.h - ch / 2, N + cd / 2, 0], [0, R.h - ch / 2, R.zNear - cd / 2, Math.PI]], 'lbox', { paint: CV });
      PR.put(world, [R.z + R.zNear - cd * 2, ch, cd], [[-R.x + cd / 2, R.h - ch / 2, 0.1, H], [R.x - cd / 2, R.h - ch / 2, 0.1, -H]], 'lbox', { paint: CV });
      { const hy = R.h - 0.15, w = 0.24, z0 = R.zNear + R.wall, xl = 1.6 - 0.35 + R.wall / 2, xr = 2.5 + 0.35 - R.wall / 2; PR.put(world, [3.0, 0.12, w], [[xl + w / 2, hy - 0.06, z0 + 1.5, H], [xr - w / 2, hy - 0.06, z0 + 1.5, -H]], 'lbox', { trough: 0.13, paint: CV }); }
      PR.put(world, [0.40, 0.10, 0.40], [[0.5, R.h - 0.052, 0.2]], 'dome', { with: [ceilFix, ceilTube], paint: { glow: ceilTube.material, rim: 0xb9b4a6 } });
      PR.dress(world, [
        ['ph_chinese_console_table', -0.42, 0, N + 0.21, 0], ['ph_boombox', -0.02, 0.63, N + 0.22, -0.12, { w: 0.46 }], ['ph_potted_plant_04', -1.12, 0.63, N + 0.2, 0.5, { h: 0.25 }], ['ph_standing_picture_frame_01', -0.78, 0.63, N + 0.2, -H + 0.25], ['ph_standing_picture_frame_02', -0.52, 0.63, N + 0.17, -H - 0.12], ['ph_alarm_clock_01', 0.34, 0.63, N + 0.2, 0.3],
        ['ph_vintage_cabinet_01', 2.42, 0, N + 0.265, 0, { w: 1.48 }], ['ph_cardboard_box_01', 2.12, 1.63, N + 0.27, 1.4, { h: 0.26 }], ['ph_cardboard_box_01', 2.74, 1.63, N + 0.26, 1.75, { h: 0.31 }],
        ['ph_potted_plant_02', 0.86, 0, N + 0.36, 0.7, { h: 0.86 }],
        ['ph_chinese_cabinet', -R.x + 0.2, 0, 1.78, H, { h: 1.92 }], ['ph_book_encyclopedia_set_01', -R.x + 0.19, 1.0, 1.70, H, { w: 0.5 }], ['ph_ceramic_vase_02', -R.x + 0.19, 1.0, 2.07, 0, { h: 0.24 }], ['ph_modified_thermos', -R.x + 0.19, 1.44, 1.56, 1.2, { h: 0.27 }], ['ph_brass_vase_01', -R.x + 0.19, 1.44, 1.95, 0, { h: 0.33 }], ['ph_cardboard_box_01', -R.x + 0.2, 1.92, 1.78, 0.1, { h: 0.24 }],
        ['ph_fancy_picture_frame_01', R.x - 0.012, 1.36, 1.15, -H, { w: 0.86 }], ['ph_hanging_picture_frame_03', R.x - 0.016, 1.42, 0.30, -H], ['ph_hanging_picture_frame_03', R.x - 0.016, 1.42, 2.02, -H],
        ['ph_plastic_thermos', 0.76, 0.77, -0.86, 0.9, { h: 0.29 }], ['ph_wooden_bowl_01', 1.70, 0.77, -0.62, 0.4], ['ph_food_pears_asian_01', 1.69, 0.795, -0.62, 0.2, { w: 0.2 }], ['ph_binder_notebook', 0.86, 0.77, -0.27, 1.9, { w: 0.4 }],
        ['ph_gaming_console', -2.42, 0, 0.66, H + 0.22], ['ph_gamepad', -2.12, 0, 0.34, 0.5], ['ph_dirty_football', 2.90, 0, -0.62, 0.8],
        ['ph_plastic_broom', -R.x + 0.30, 0, -0.66, -H, { h: 1.25 }],
        ['ph_electric_stove', -4.86, 0, -1.92, H], ['ph_pot_enamel_01', -4.93, 0.86, -2.05, 0.4, { w: 0.27 }], ['ph_vintage_electric_kettle', -4.86, 0.86, -1.78, 1.9, { h: 0.27 }], ['ph_painted_wooden_cabinet_02', -4.05, 0, -2.13, 0, { h: 1.9 }], ['ph_brass_pot_01', -4.05, 0.665, -2.0, 0, { h: 0.2 }], ['ph_plastic_crate_02', -3.52, 0, -2.16, 0.2]
      ]);
      PR.put(world, [1.22, 0.012, 1.86], [[1.52, 0.006, 1.2]], 'rug', { paint: { face: P2('ph_rug', { wait: 0x4a1f1c, rough: 0.96 }), edge: 0x3a1c18, cover: 0xb9a98a } });
      PR.put(world, [0.44, 0.62, 0.03], [[-R.x + 0.016, 1.62, -0.42, H]], 'sheet', { rod: 0.022, curl: 0.006, paint: { face: P2('ph_scroll', { wait: 0x9a8a62 }), rod: 0x2c1a10 } });
      PR.put(world, [0.30, 0.266, 0.02], [[-1.16, 1.56, R.zNear - 0.011, Math.PI]], 'sheet', { curl: 0.01, paint: { face: P2('ph_calendar', { wait: 0xb8b0a0 }) } });
      PR.put(world, [0.146, 0.086, 0.02], [[-1.58, 1.28, R.zNear - 0.011, Math.PI]], 'plate', { n: 3 }); PR.put(world, [0.086, 0.086, 0.02], [[-1.46, 1.28, R.zNear - 0.011, Math.PI], [1.52, 1.28, R.zNear - 0.011, Math.PI]], 'plate', { kind: 'fan' });
      PR.put(world, [0.086, 0.086, 0.03], [[-R.x + 0.016, 0.34, 1.10, H], [0.62, 0.34, N + 0.016, 0], [0.12, 0.34, R.zNear - 0.016, Math.PI], [R.x - 0.016, 0.34, -0.34, -H]], 'plate', { kind: 'socket' });
      PR.put(world, [0.024, 1.17, 0.014], [[-1.56, 1.91, R.zNear - 0.008, Math.PI]], 'trunk', {}); PR.put(world, [0.02, 2.1, 0.013], [[-R.x + 0.007, 1.43, 1.10, H]], 'trunk', {}); PR.put(world, [0.02, 0.21, 0.013], [[0.62, 0.195, N + 0.007, 0], [0.12, 0.195, R.zNear - 0.007, Math.PI], [R.x - 0.007, 0.195, -0.34, -H]], 'trunk', {}); PR.put(world, [2.02, 0.014, 0.024], [[-0.55, R.h - 0.007, 0.2, 0]], 'trunk', {}); PR.put(world, [2.6, 0.014, 0.024], [[-1.56, R.h - 0.007, 1.49, H]], 'trunk', {});
      wallAt(-0.42, N + 0.21, 1.76, 0.42); wallAt(2.42, N + 0.265, 1.56, 0.58); wallAt(0.86, N + 0.36, 0.5, 0.5); wallAt(-R.x + 0.2, 1.78, 0.42, 0.9); wallAt(-4.86, -1.92, 0.7, 0.6); wallAt(-4.05, -2.13, 0.8, 0.6); }

    const lampLight = new THREE.PointLight(0xffc98a, 1.7, 5.0, 1.6);
    lampLight.position.set(2.55, 1.42, 2.15);
    scene.add(lampLight); owned.push(lampLight);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.34, 8), matMetal);
    lampPole.position.set(2.55, 0.67, 2.15);
    world.add(lampPole);
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.2, 14, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xd9b98a, roughness: 0.8, side: THREE.DoubleSide }));
    lampShade.position.set(2.55, 1.44, 2.15);
    world.add(lampShade);

    // the home altar's red bulb, high in the kitchen corner
    const altLight = new THREE.PointLight(0xff5a30, 2.2, 3.4, 1.7);
    altLight.position.set(-2.85, 1.85, -2.15);
    scene.add(altLight); owned.push(altLight);

    // the evening through the window: a broad cool fill that owns the glass
    const duskFill = new THREE.DirectionalLight(0x7a6ba8, 0.5);
    duskFill.position.set(-2, 4, -10);
    scene.add(duskFill); owned.push(duskFill);

    // the corridor outside the front door, for the film: dusk on concrete
    const outLight = new THREE.PointLight(0xc9a8ff, 0.9, 6.5, 1.6);
    outLight.position.set(DOORM.x + 0.8, 2.1, R.zNear + 1.0);
    scene.add(outLight); owned.push(outLight);

    /* THE FLAT, MODELLED WHOLE (2 Jan 2027, Chad's R391, R392, R344, R346): masters/up/ch4/flat/flat4.py. His walls, ceiling, floor, skirting, window, kitchen, passage and the corridor outside the door were flat boxes with one picture of concrete on all of them; the same flat stands in their place as such a flat is: terrazzo poured in one piece and polished, plaster, the plaster
       box round the ceiling with its strip of light, aluminium casements with their bars, the trunking painted over with the wall, a cream fridge in a tiled kitchen, cement and a plastered parapet outside. Every wall, opening and lamp where his stood; his doors, glass, furniture, altar, fan, television, telephone and the blocks across are his, and what stood for the rest is
       laid aside, never taken out. Its light was followed once for each of its five lamps apart; the chapter's own numbers turn them, every frame, right before the drawing (`U.follow`), so a dip, a switch, a burning altar is the same dip, switch and flame on the walls. The television's stays a lamp of the chapter's that falls on it (`fire`) */
    const FLAT9 = { ceil: 0.6, lamp: 1, alt: 1.9, sky: [0.62, 0.58, 0.72], out: [0.62, 0.58, 0.72], low: 0.5, corr: 0, paints: { walln: 0.24, walll: [0.26, 0.28, 0.26], wallw: [0.82, 1.1, 1.05], box: 0.6, wallr: 0.6, ceilm: [0.92, 0.88, 0.70], terr: [3.6, 3.6, 3.9], skirt: 0.5 }, was: { ceil: 3.2, lamp: 1.7, alt: 2.2, dusk: 0.5, out: 0.9 } };      // (lamp by lamp from his own pictures of 26 December, eighteen moments, tools/place/flatfit.js: the ceiling's lamp half of what it was, the altar's red six tenths) (how strong each of them lies on the walls where the chapter has its lamp at `was`; `low`: what is left of the sky when his scenes take the evening's fill away)
    function flatReal() {
      const P = ctx.props, K = 'ph_flat4'; if (!P || !P.place || !(P.has && P.has(K))) return; const both = (c) => ['a', 'b'].map(q => K + q + c);
      const his = new Set([floor, ceil, hallFloor, hallCeil, lampPole, lampShade, ...walls, ...kit.children, ...outCorr.children, ...gate.children, ...winGroup.children.filter(o => o !== glass)]), v9 = new THREE.Vector3();
      P.place(world, K, { light: both(''), mix: both('m'), night: both('n'), nightTop: [1.2, 0.6], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, paints: FLAT9.paints, fire: () => tvLight, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.zNear], [0.3, 1.25, 0.1]], [[1.31, -0.01, R.zNear + R.wall], [2.79, 2.45, 5.86], [2.05, 1.3, 4.4]]],
        with: () => { const L = [...his]; scene.traverse(o => { if (!o.isMesh || his.has(o)) return; if (o.material === skirtMat || o.userData.frame9) { L.push(o); return; } if (!/^props:(lbox|dome|plate|trunk|sash)\b/.test(o.name)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (Math.abs(v9.x) < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < 6.1 && v9.y > -0.2 && v9.y < 2.8) L.push(o); }); return L; },
        then: (g, U) => { U.follow = () => { const F = FLAT9, W = F.was, c = ceilLight.intensity / W.ceil * F.ceil, l = lampLight.intensity / W.lamp * F.lamp, a = altLight.intensity / W.alt * F.alt, d = F.low + (1 - F.low) * duskFill.intensity / W.dusk, o = F.low + (1 - F.low) * outLight.intensity / W.out, S = F.sky.map(v => v * d), O = F.out.map(v => v * o), k = F.corr, m = (S[0] + S[1] + S[2]) / 3;
            U.lamps({ pages: [[[c, c, c], [l, l, l], S], [[k, k, k], [c, c, c], O]], back: [[c * 0.5 + l * 0.2 + S[0] * 0.35, c * 0.48 + l * 0.18 + S[1] * 0.35, c * 0.44 + l * 0.15 + S[2] * 0.35], [c * 0.4 + k * 0.6 + m * 0.1, c * 0.38 + k * 0.58 + m * 0.1, c * 0.35 + k * 0.55 + m * 0.1]], lit: { ceil: [0.011, 0.024, 0.077].map(v => Math.min(1, c) + v * Math.max(0, 1 - c)), lamp: Math.max(0.03, Math.min(1.3, l)), corr: Math.max(0.03, Math.min(1, k)) } }); U.hour({ amb: [1, 1, 1], sun: 0, night: a }); }; U.follow(); } });
    }
    flatReal();

    /* ------------------------------------------------------ dining set --- */
    const TABLE = { x: 1.3, z: -0.6, w: 1.5, d: 0.9, top: 0.75 };
    const table = new THREE.Group();
    table.position.set(TABLE.x, 0, TABLE.z);
    world.add(table);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(TABLE.w, 0.045, TABLE.d), matWood);
    tableTop.position.y = TABLE.top;
    tableTop.castShadow = true; tableTop.receiveShadow = true;
    table.add(tableTop);
    for (const [lx, lz] of [[-0.66, -0.36], [0.66, -0.36], [-0.66, 0.36], [0.66, 0.36]]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, TABLE.top, 0.06), matWoodDark);
      l.position.set(lx, TABLE.top / 2, lz);
      l.castShadow = true;
      table.add(l);
    }
    /* (v35.0) THE TABLE, THE CHAIRS, THE TELEVISION AND THE REST ARE MADE (mkTable and the others, below): the same things in the same places and the same sizes, with a grain, rounded
       edges and their parts. The plain boxes stay where they stood, not drawn: they are what a hand presses and a walk stops at. */
    const woodM = woodOf(THREE, 0x5d4023, 0.62), woodD = woodOf(THREE, 0x33241a, 0.62, 5), brassM = new THREE.MeshStandardMaterial({ color: 0x9a7a3c, roughness: 0.35, metalness: 0.4 });
    for (const o of table.children) o.visible = false;
    mkTable(THREE, table, woodM, woodD);
    // a teapot and two cups: somebody lives here
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), matCream);
    pot.scale.y = 0.8;
    pot.position.set(-0.3, TABLE.top + 0.085, 0.1);
    pot.castShadow = true;
    table.add(pot);
    for (const cx of [-0.08, 0.10]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.05, 10), matCream);
      cup.position.set(cx, TABLE.top + 0.048, 0.16);
      table.add(cup);
      cup.visible = false;                         // (v35.0: the peg that stood for it stays, not drawn; the cup is mkTeacup's, below)
      const tea = mkTeacup(THREE, 0); tea.position.set(cx, TABLE.top + 0.0225, 0.16); tea.rotation.y = cx * 8; table.add(tea);
    }
    pot.visible = false;                           // (v35.0: and the ball; the pot is mkTeapot's)
    { const made = mkTeapot(THREE); made.position.set(-0.3, TABLE.top + 0.0225, 0.1); made.rotation.y = 0.6; table.add(made); }

    function diningChair(x, z, ry) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.42), matWood);
      seat.position.y = 0.46; seat.castShadow = true;
      g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.04), matWood);
      back.position.set(0, 0.73, -0.19); back.castShadow = true;
      g.add(back);
      for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.46, 0.04), matWoodDark);
        l.position.set(lx, 0.23, lz);
        g.add(l);
      }
      for (const o of g.children) o.visible = false;
      mkChair(THREE, g, woodM, woodD);
      world.add(g);
      return g;
    }
    /* THE CHAIR — the interactable — pulled a little out from the table on
       its window side, facing the window: he sits facing the block where
       all three nights happened. The other three tucked in. */
    const CHAIR = { x: DATA.shrine.x, z: DATA.shrine.z };
    const chairTh = diningChair(CHAIR.x, CHAIR.z, Math.PI);   // back to +z
    const chairs = [chairTh,
      diningChair(TABLE.x - 0.45, TABLE.z - 0.62, 0),
      diningChair(TABLE.x + 0.45, TABLE.z - 0.62, 0),
      diningChair(TABLE.x + 0.62, TABLE.z + 0.55, Math.PI + 0.14)];

    /* ------------------------------------------------------------- sofa -- */
    const sofa = new THREE.Group();
    sofa.position.set(2.62, 0, 1.15);
    sofa.rotation.y = -Math.PI / 2;             // facing -x, at the TV
    world.add(sofa);
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.85), matFabric);
    sofaBase.position.y = 0.21;
    sofaBase.castShadow = true; sofaBase.receiveShadow = true;
    sofa.add(sofaBase);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 0.24), matFabric);
    sofaBack.position.set(0, 0.66, -0.30);
    sofaBack.castShadow = true;
    sofa.add(sofaBack);
    for (const ax of [-0.95, 0.95]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.30, 0.85), matFabric);
      arm.position.set(ax, 0.55, 0);
      arm.castShadow = true;
      sofa.add(arm);
    }
    for (const cx of [-0.62, 0, 0.62]) {
      const cu = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.6), matCushion);
      cu.position.set(cx, 0.47, 0.05);
      sofa.add(cu);
    }

    /* CHAD'S SOFA — v5.24, Sketchfab, replacing the boxes above. 3.4 MB and
       13,984 triangles down to 331 KB and 6,292, with every map but base
       colour dropped (the CSP-safe rescueTextures only ever restores base
       colour, so a normal or AO map is pure download).

       It needs no fitting numbers of its own, which is the nice part: the
       file is 80 x 39 x 38 in its own units, and scaled uniformly so its
       LENGTH is the primitive's 1.9 m it comes out 0.93 deep and 0.90 high
       against the boxes' 0.85 and 0.92. So one scalar, measured from the
       file rather than guessed, and no per-axis squashing.

       Its length runs along its own z and the group's runs along local x
       (the group is turned a quarter about Y to face the TV), so it is
       turned a quarter the other way inside the group. That also puts its
       BACK where the primitive's back is: the model's backrest is at +x of
       its own centre, which a quarter turn sends to local -z, exactly where
       sofaBack sat.

       The primitive stays in the group, hidden: `sofaBase` is what
       `blockers()` boxes for the collision column, and a download that
       never lands must still leave something to sit on.                */
    assetBytes('sofa').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      const sz = new THREE.Vector3(); b.getSize(sz);
      if (!(sz.x > 0 && sz.y > 0 && sz.z > 0)) return;
      const s = 1.90 / Math.max(sz.x, sz.z);     // its longest floor axis IS its length
      g.scale.setScalar(s);
      g.rotation.y = Math.PI / 2;                // length onto the group's local x
      g.updateMatrixWorld(true);
      b = new THREE.Box3().setFromObject(g);
      g.position.set(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      for (const c of [...sofa.children]) c.visible = false;
      sofa.add(g);
      redoShadows();
    }, () => {})).catch(() => {});

    /* ------------------------------------------------------ TV and console */
    const tvConsole = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 1.1), matWoodDark);
    tvConsole.position.set(-2.85, 0.21, 0.4);
    tvConsole.castShadow = true; tvConsole.receiveShadow = true;
    world.add(tvConsole);
    const tv = new THREE.Group();
    tv.position.set(-2.82, 0.42, 0.4);
    tv.rotation.y = Math.PI / 2;                // facing +x, at the sofa
    world.add(tv);
    const tvBody = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.52, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.55 }));
    tvBody.position.set(0, 0.26, -0.12);
    tvBody.castShadow = true;
    tv.add(tvBody);
    const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.40), matScreen);
    tvScreen.position.set(0, 0.27, 0.132);
    tv.add(tvScreen);
    for (const o of [tvConsole, tvBody, tvScreen]) o.visible = false;
    const tvSnow = mkTelevision(THREE, tv, matScreen);                 // (its glass is the scenes' own screen, matScreen: snow when it is lit)
    { const con = new THREE.Group(); con.position.set(-2.85, 0, 0.4); world.add(con); mkConsole(THREE, con, woodM, woodD, brassM); }
    // the static's own light, so the burst strobes the room; off until C
    const tvLight = new THREE.PointLight(0xcfd8e8, 0, 5.0, 1.5);
    tvLight.position.set(-2.4, 0.8, 0.4);
    scene.add(tvLight); owned.push(tvLight);

    /* ----------------------------------------------- the 90s house phone -- */
    const phoneTable = new THREE.Group();
    phoneTable.position.set(-0.4, 0, R.zNear - 0.24);
    world.add(phoneTable);
    const ptTop = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.36), matWood);
    ptTop.position.y = 0.78;
    ptTop.castShadow = true; ptTop.receiveShadow = true;
    phoneTable.add(ptTop);
    for (const [lx, lz] of [[-0.24, -0.14], [0.24, -0.14], [-0.24, 0.14], [0.24, 0.14]]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.78, 0.04), matWoodDark);
      l.position.set(lx, 0.39, lz);
      phoneTable.add(l);
    }
    for (const o of phoneTable.children) o.visible = false;
    mkPhoneTable(THREE, phoneTable, woodM, woodD, brassM);
    { shoeRack.visible = false; const rack = new THREE.Group(); rack.position.set(DOORM.x + 1.0, 0, R.zNear - 0.22); world.add(rack); mkRack(THREE, rack, woodM, woodD); }
    const phone = new THREE.Group();
    phone.position.set(0, 0.7975, 0.02);
    phoneTable.add(phone);
    const matPhone = new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 0.5 });
    const phoneBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.075, 0.24), matPhone);
    phoneBase.geometry.translate(0, 0.0375, 0);
    phoneBase.castShadow = true;
    phone.add(phoneBase);
    // twelve buttons in a keypad
    const keyMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.6 });
    for (let r2 = 0; r2 < 4; r2++) for (let cc = 0; cc < 3; cc++) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.012, 0.02), keyMat);
      k.position.set(-0.032 + cc * 0.032, 0.078, -0.02 + r2 * 0.032);
      k.rotation.x = -0.16;
      phone.add(k);
    }
    /* the HANDSET, its own group so scene C can leave it hanging: home
       transform written down, because a prop a scene moves must have a
       truth to be put back to. */
    const handset = new THREE.Group();
    const HANDSET_HOME = { pos: new THREE.Vector3(0, 0.115, -0.084), rot: new THREE.Euler(0, 0, 0) };
    handset.position.copy(HANDSET_HOME.pos);
    phone.add(handset);
    const hsBar = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.03, 0.19), matPhone);
    hsBar.castShadow = true;
    handset.add(hsBar);
    for (const hz of [-0.082, 0.082]) {
      const cupHS = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.026, 0.035, 10), matPhone);
      cupHS.position.set(0, -0.012, hz);
      handset.add(cupHS);
    }
    // the coiled cord: a helix from the handset's end to the base
    const coilPts = [];
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      coilPts.push(new THREE.Vector3(
        0.055 + Math.cos(u * Math.PI * 14) * 0.012,
        0.1 - u * 0.06,
        -0.06 + u * 0.1 + Math.sin(u * Math.PI * 14) * 0.012));
    }
    const cord = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 90, 0.004, 6),
      new THREE.MeshStandardMaterial({ color: 0x6b201c, roughness: 0.6 }));
    phone.add(cord);
    // the notepad and pencil beside it
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.15),
      new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: 0.9 }));
    pad.position.set(0.16, 0.802 - 0.7975, 0.04);
    phone.add(pad);
    /* (v35.0) THE TELEPHONE, MADE (mkTelephone, below). A red box with a bar across it stood for it; the same red, the same twelve keys, in the same place, and the boxes stay,
       not drawn. The receiver is still `handset`, lying on its hook at HANDSET_HOME, and its cord follows it wherever a scene puts it. */
    for (const o of phone.children) if (o !== handset && o !== pad) o.visible = false;
    for (const o of handset.children) o.visible = false;
    const TEL = mkTelephone(THREE, phone, handset); HANDSET_HOME.pos.copy(TEL.home); handset.position.copy(TEL.home);
    const cordTick = cordFor(THREE, phone, handset, TEL, camera, LOW ? 34 : 44); cordTick();

    // the wall clock over the phone table
    const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 20),
      new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.7 }));
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(-0.4, 1.95, R.zNear - 0.03);
    world.add(clockFace);
    const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 24), matWoodDark);
    clockRim.position.copy(clockFace.position);
    world.add(clockRim);
    const handM = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.11, 0.006), matWoodDark);
    handM.geometry.translate(0, 0.05, 0);
    handM.position.set(-0.4, 1.95, R.zNear - 0.048);
    world.add(handM);
    const handH = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.075, 0.006), matWoodDark);
    handH.geometry.translate(0, 0.033, 0);
    handH.position.set(-0.4, 1.95, R.zNear - 0.046);
    handH.rotation.z = -2.1;                     // just past seven, evening
    world.add(handH);
    if (ctx.props) ctx.props.put(world, [0.31, 0.31, 0.035], [[-0.4, 1.95, R.zNear - 0.018, Math.PI]], 'clock', { with: [clockFace, clockRim], paint: { face: ctx.props.picture('ph_clock', { wait: 0xcfc4a8, rough: 0.55 }), rim: matWoodDark } });      // (v35.0, R316: hours, minutes, a turned rim; its two hands as they were)

    /* -------------------------------------------------- the home altar ---- */
    const homeAltar = new THREE.Group();
    homeAltar.position.set(-2.98, 0, -2.15);
    world.add(homeAltar);
    const altShelf = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.4), matLacquer);
    altShelf.position.y = 1.7;
    altShelf.castShadow = true;
    homeAltar.add(altShelf);
    const altBody = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.12, 10),
      new THREE.MeshStandardMaterial({ color: 0x8c1f18, roughness: 0.6 }));
    altBody.position.set(0, 1.78, 0.05);
    homeAltar.add(altBody);
    const altTip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xff6a2a, fog: false }));
    altTip.position.set(0, 1.855, 0.05);
    homeAltar.add(altTip);
    const jossTips = [altTip];
    const fruitMat4 = new THREE.MeshStandardMaterial({ color: 0xd8791c, roughness: 0.72 });
    const altFruit = [];
    for (const fz of [-0.1, -0.02]) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), fruitMat4);
      f.position.set(0.02, 1.755, fz);
      f.scale.y = 0.88;
      homeAltar.add(f);
      altFruit.push(f);
    }

    /* v5.08: CHAD'S VIETNAMESE ALTAR (Sketchfab) replaces the shelf — both
       tiers: the cabinet on the floor against the kitchen-corner wall, the
       shrine hung above it. It loads over the primitives; on arrival the
       slab hides, and the lamp, its flame and the oranges are RE-SEATED on
       the lower tier's top surface, measured from the model rather than
       assumed. Which mesh is which tier is measured too: the one whose
       centre sits lower is the cabinet. Its box joins the blockers, by
       reference, so the player cannot walk through a piece of furniture
       that arrived after the walls were counted. */
    const ALT_H = 2.15;                          // floor to the top of the shrine
    const ALT_YAW = Math.PI / 2;                 // the file's +z front turned to +x, into the room
    assetBytes('altar').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      const meshes = [];
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; meshes.push(o); } });
      g.rotation.y = ALT_YAW;
      g.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(g);
      const size = box.getSize(new THREE.Vector3());
      if (!(size.y > 0)) return;
      const s = ALT_H / size.y;
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      /* ground it, back it to the wall, centre it on the old shelf's z —
         all in WORLD terms, then into the group's own frame */
      const wall = -R.x + R.wall * 0.5;
      g.position.set(wall - b2.min.x - homeAltar.position.x, -b2.min.y,
                     -2.15 - (b2.min.z + b2.max.z) / 2 - homeAltar.position.z);
      homeAltar.add(g);
      g.updateMatrixWorld(true);
      // the tiers, by height
      const tiers = meshes.map(m => ({ m, box: new THREE.Box3().setFromObject(m) }))
        .sort((a, b) => (a.box.min.y + a.box.max.y) - (b.box.min.y + b.box.max.y));
      const lower = tiers[0].box;
      const topY = lower.max.y;                  // the cabinet's top, world
      const fx = lower.max.x - 0.14 - homeAltar.position.x;   // near the front edge
      const fz = (lower.min.z + lower.max.z) / 2 - homeAltar.position.z;
      altShelf.visible = false;
      altBody.position.set(fx, topY + 0.06, fz + 0.06);
      altTip.position.set(fx, topY + 0.135, fz + 0.06);
      altFruit[0].position.set(fx + 0.02, topY + 0.03, fz - 0.10);
      altFruit[1].position.set(fx + 0.02, topY + 0.03, fz - 0.02);
      // the cabinet is furniture: a column the walk cannot enter
      const bb = new THREE.Box3(
        new THREE.Vector3(lower.min.x - 0.10, 0, lower.min.z - 0.10),
        new THREE.Vector3(lower.max.x + 0.14, 1.40, lower.max.z + 0.10));
      BLK.push(bb);
      redoShadows();
    }, () => {})).catch(() => {});

    /* ------------------------------------------------------ the ceiling fan */
    const fan = new THREE.Group();
    fan.position.set(1.2, R.h - 0.24, -0.5);
    world.add(fan);
    const fanRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), matMetal);
    fanRod.position.y = 0.13;
    fan.add(fanRod);
    const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.07, 14), matMetal);
    fan.add(fanHub);
    const bladeGeo = new THREE.BoxGeometry(0.72, 0.012, 0.17);
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(bladeGeo, matWoodDark);
      const a = (i / 3) * Math.PI * 2;
      b.position.set(Math.cos(a) * 0.42, -0.015, Math.sin(a) * 0.42);
      b.rotation.y = -a;
      b.rotation.z = 0.09;
      b.castShadow = !LOW;
      fan.add(b);
    }
    if (ctx.props) ctx.props.put(fan, [1.56, 0.29, 1.56], [[0, 0.065, 0]], 'fan', { chord: 0.19, root: 0.1, with: fan.children.slice(), paint: { blade3: matWoodDark, hub: matMetal } });      // (v35.0, seam 128: a fan as they hang in every flat here, its blades as dark as they were)

    /* ================================================================== */
    /* THE MEMORY SETS — scene A's flashbacks, offstage at x -40           */
    /* Three small dressed stages in the dark: a patch of the void deck, a
       corner of the bedroom, one red chair from the tent. Each owns its
       lights, all at zero until the montage raises them; between films
       they are forty metres of night and fog away and never seen.       */
    /* ================================================================== */
    const memRoot = new THREE.Group();
    memRoot.position.set(-40, 0, 0);
    memRoot.visible = false;   // only scene A's flashbacks may show these —
                               // at any liveable fog the sets read from the flat
    world.add(memRoot);
    /* each memory floats inside its own black-box theatre: a dark bubble
       that swallows the dusk skydome, the flat forty metres off, and the
       NEIGHBOURING memories — without these, every flashback frame has a
       purple horizon and someone else's set floating in it */
    for (const bz of [0, -14, -28]) {
      const bubble = new THREE.Mesh(
        new THREE.SphereGeometry(6.5, 20, 12),
        new THREE.MeshBasicMaterial({ color: 0x0d0b16, side: THREE.BackSide, fog: false }));
      bubble.position.set(0, 0, bz);
      memRoot.add(bubble);
    }

    /* MEM1 · CHAPTER 1's shrine, rebuilt to its own recipe (v4.91 — Chad:
       the flashbacks "must look exactly like back in chapter 1, 2 and 3").
       The metal drum, the glowing ash, the lacquer plate of oranges, the
       joss sticks with lit tips, the drifted hell notes, the void deck
       pillars: every dimension and colour is chapter 1's own. */
    const mem1 = new THREE.Group();
    memRoot.add(mem1);
    const m1Floor = new THREE.Mesh(laid(7, 7), matFloor);
    m1Floor.rotation.x = -Math.PI / 2;
    mem1.add(m1Floor);
    const m1Ceil = new THREE.Mesh(new THREE.PlaneGeometry(7, 7),
      new THREE.MeshStandardMaterial({ color: 0x4e4a42, roughness: 0.95 }));
    m1Ceil.rotation.x = Math.PI / 2;
    m1Ceil.position.y = 2.9;
    mem1.add(m1Ceil);
    for (const [px, pz] of [[-1.5, -0.9], [1.8, -1.1]]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.9, 0.55), matWall);
      p.position.set(px, 1.45, pz);
      mem1.add(p);
    }
    const m1MatMetal = new THREE.MeshStandardMaterial({
      color: 0x39332c, roughness: 0.62, metalness: 0.85, side: THREE.DoubleSide });
    const m1Mat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.04, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.9 }));
    m1Mat.position.set(0.2, 0.02, 0.2);
    mem1.add(m1Mat);
    const m1Drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.9, 16, 1, true), m1MatMetal);
    m1Drum.position.set(0.0, 0.45, 0.2);
    mem1.add(m1Drum);
    const m1Ash = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5a12, fog: false }));
    m1Ash.rotation.x = -Math.PI / 2;
    m1Ash.position.set(0.0, 0.72, 0.2);
    mem1.add(m1Ash);
    {  // one of chapter 1's offering sets, to its own recipe
      const set = new THREE.Group();
      set.position.set(0.85, 0, 0.55);
      set.rotation.y = 0.6;
      mem1.add(set);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.05, 18), matLacquer);
      plate.position.y = 0.045;
      set.add(plate);
      const orangeMat = new THREE.MeshStandardMaterial({ color: 0xd06a12, roughness: 0.72 });
      for (const [ox, oz] of [[-0.07, -0.06], [0.07, 0.02], [0.0, 0.10]]) {
        const o = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), orangeMat);
        o.position.set(ox, 0.15, oz);
        set.add(o);
      }
      const m1Stick = new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.78 });
      for (let i = 0; i < 3; i++) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.52, 5), m1Stick);
        st.position.set(-0.17 + i * 0.09, 0.3, -0.30);
        st.rotation.z = (i - 1) * 0.06;
        set.add(st);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5),
          new THREE.MeshBasicMaterial({ color: 0xff6a1f, fog: false }));
        tip.position.set(st.position.x + (i - 1) * 0.015, 0.56, -0.30);
        set.add(tip);
      }
    }
    {  /* the drifted notes. v5.25: the REAL photographed art, the same
          file chapter 1 puts under your feet — this memory is chapter 1,
          and a drawn placeholder in it is the one thing in the frame that
          was never in that room. It builds with the drawn note and swaps
          when the bytes land, so a slow download costs the photograph and
          never the notes. The brightening is chapter 1's own (v3.8): a
          saturated print at this light collapses into a dark tile unless
          the paper is lifted and given a little glow of its own.       */
      const noteMat = new THREE.MeshStandardMaterial({
        map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
      loadImageTexture('hellnote').then(tex => {
        if (!alive || !tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      }).catch(() => {});
      /* v5.30 — MORE OF THEM, to chapter 1's own recipe (Chad: "the
         flashback should have more hellnotes scattered in that flashback,
         just like the pile of hell notes back in chapter 1"). Five notes at
         half size was a memory of a tidier void deck than the one he was
         in. Now: chapter 1's full-size note (0.30 x 0.18), sixty of them
         settled on the floor thickest at the drum and thinning outward
         (its ground scatter, clustered by the same r^1.7), and its HEAP —
         two dozen thin boxes mounded at the drum's side, where the one he
         took came from. Seeded, so the memory is the same memory on every
         replay. */
      const noteGeo = new THREE.PlaneGeometry(0.30, 0.18);
      let seed = 0x2545F491 >>> 0;
      const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      const N_SCATTER = LOW ? 36 : 60;
      const xf = [];
      const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _one = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < N_SCATTER; i++) {
        const r = 0.55 + 2.6 * Math.pow(rnd(), 1.7);       // clustered at the drum
        const a = rnd() * Math.PI * 2;
        const px = THREE.MathUtils.clamp(Math.cos(a) * r, -3.2, 3.2);
        const pz = THREE.MathUtils.clamp(0.2 + Math.sin(a) * r * 0.9, -3.0, 3.2);
        _e.set(-Math.PI / 2 + (rnd() - 0.5) * 0.16, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.2);
        xf.push(new THREE.Matrix4().compose(
          new THREE.Vector3(px, 0.006 + rnd() * 0.012, pz), _q.setFromEuler(_e), _one));
      }
      const scatter = new THREE.InstancedMesh(noteGeo, noteMat, xf.length);
      scatter.frustumCulled = false;
      xf.forEach((m, i) => scatter.setMatrixAt(i, m));
      mem1.add(scatter); scatter.userData.stays = 1;
      // the heap: chapter 1 puts it a step to the burner's side
      const heap = new THREE.Group();
      heap.position.set(0.95, 0, 1.25);
      mem1.add(heap); heap.userData.stays = 1;
      const heapGeo = new THREE.BoxGeometry(0.30, 0.009, 0.18);
      const HEAP_R = 0.40;
      for (let i = 0; i < 24; i++) {
        const r = Math.sqrt(rnd()) * HEAP_R, a = rnd() * Math.PI * 2;
        const n = new THREE.Mesh(heapGeo, noteMat);
        n.position.set(Math.cos(a) * r, 0.008 + (1 - r / HEAP_R) * 0.20 * rnd(), Math.sin(a) * r * 0.88);
        n.rotation.set((rnd() - 0.5) * 0.55, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.55);
        heap.add(n);
      }
    }
    const mem1Light = new THREE.PointLight(0xff7a26, 0, 7.5, 1.5);
    mem1Light.position.set(0.0, 1.1, 0.2);
    mem1.add(mem1Light);
    /* THE SAME NIGHT AS CHAPTER 1 HAS IT NOW (1 Jan 2027, Chad's R396: "During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well, for the burner and the offerings"): what stands within seven metres of the burner there (masters/up/ch1/deck, NEAR=1), the same drum, the same fire, where the drum of this memory stands; the notes on the floor and their heap are his.
       All of it lives by the light the film turns up and down; what stood for it is laid aside, and drawn again if a file does not come */
    if (ctx.props && ctx.props.told.on && ctx.props.place) { const PR = ctx.props, deck = new THREE.Group(), pot = new THREE.Group(), LIT = [], was = mem1.children.filter(o => !o.isLight && !o.userData.stays); deck.position.set(1.2, -0.008, 7.7); pot.position.set(0, 0, 0.2); mem1.add(deck, pot);
      const how = { sun: [0, 1, 0], gain: 0.95, power: 0, top: 1.0, fog: false }, lit = (U) => { U.hour({ amb: [0.30, 0.31, 0.34], sun: 0, night: NIGHT1, lamps: 1 }); U.full = U.nk.value; U.nk.value = 0; LIT.push(U); }, NIGHT1 = 0.9;
      PR.place(deck, 'ph_mem1', { ...how, glint: { at: [-40, 1.05, 0.2], col: [1, 0.26, 0.04] }, dark: { at: [-40, 0.8, 0.0], from: 3.4, to: 6.2, col: 0x0d0b16 }, nightTop: [0.38, 2.8], nightTint: [1.06, 0.94, 0.62], light: ['ph_mem1a', 'ph_mem1b'], night: ['ph_mem1an', 'ph_mem1bn'], shade: 'ph_mem1s', env: 'ph_mem1env', with: () => was, then: (g, U) => { lit(U); for (const o of mem1.children) if (o.userData.stays) { o.position.y += 0.008; o.updateMatrixWorld(true); } } });
      PR.place(pot, 'ph_burner', { ...how, nightTop: [8.0], light: ['ph_burnera'], night: ['ph_burneran'], shade: 'ph_burners', env: 'ph_burnerenv', then: (g, U) => lit(U) });
      if (PR.fire) PR.fire(pot, { at: [0, 0.72, 0], h: 1.9, gain: 0.66, light: mem1Light, full: 3.0, follow: (k) => { for (const U of LIT) { U.nk.value = U.full * k; if (U.glint) U.glint.p.value.w = 1.0 * k; } } }); }

    /* MEM2 · CHAPTER 2's bedroom, rebuilt to its own recipe: the bed with
       its dark frame, pale mattress, slate blanket and pillow; the wall a
       hand-span away with THE GAP between; the louvred window glowing the
       streetlight's amber; the ceiling fan overhead. */
    const mem2 = new THREE.Group();
    mem2.position.set(0, 0, -14);
    memRoot.add(mem2);
    const m2MatWood = new THREE.MeshStandardMaterial({ color: 0x2e1f13, roughness: 0.8, metalness: 0.03 });
    const m2MatSheet = new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.94 });
    const m2MatBlanket = new THREE.MeshStandardMaterial({ color: 0x4a5a6b, roughness: 0.95 });
    const m2Floor = new THREE.Mesh(laid(5, 5), matFloor);
    m2Floor.rotation.x = -Math.PI / 2;
    mem2.add(m2Floor);
    const m2Wall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 4.2), matWall);
    m2Wall.position.set(-1.0, 1.3, 0);
    mem2.add(m2Wall);
    const m2Bed = new THREE.Group();
    m2Bed.position.set(-0.42, 0, 0);
    mem2.add(m2Bed);
    const m2Frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.30, 1.90), m2MatWood);
    m2Frame.position.y = 0.20;
    m2Bed.add(m2Frame);
    const m2Mattress = new THREE.Mesh(new THREE.BoxGeometry(0.91, 0.18, 1.84), m2MatSheet);
    m2Mattress.position.y = 0.44;
    m2Bed.add(m2Mattress);
    const m2Blanket = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.07, 1.18), m2MatBlanket);
    m2Blanket.position.set(0, 0.56, 0.30);
    m2Bed.add(m2Blanket);
    const m2Pillow = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.11, 0.34), m2MatSheet);
    m2Pillow.position.set(0, 0.58, -0.68);
    m2Bed.add(m2Pillow);
    const m2Head = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.05), m2MatWood);
    m2Head.position.set(0, 0.55, -0.93);
    m2Bed.add(m2Head);
    /* v5.25 — and it is CHAD'S BED, the one chapter 2 actually has. The
       memory is that bedroom; five boxes standing in for the bed was the
       last thing in this set that did not match the room it remembers.
       Scaled by WIDTH to 0.95, which is ch2's own BED.w and the width of
       the boxes above — never by length, because the bed's left edge is
       one wall of the GAP, and the gap is what this memory is about (the
       dark strip at x -0.87 is right beside it). The primitives go only
       when the bytes land. */
    assetBytes('bed').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      const w = b.max.x - b.min.x;
      if (!(w > 0)) return;
      g.scale.setScalar(0.95 / w);
      g.updateMatrixWorld(true);
      b = new THREE.Box3().setFromObject(g);
      g.position.set(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      for (const o of [m2Frame, m2Mattress, m2Blanket, m2Pillow, m2Head]) o.visible = false;
      m2Bed.add(g);
      redoShadows();
    }, () => {})).catch(() => {});
    const m2GapDark = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 2.0), matVoid);
    m2GapDark.rotation.x = -Math.PI / 2;
    m2GapDark.position.set(-0.87, 0.012, 0);
    mem2.add(m2GapDark);
    {  // the louvred window, glowing the streetlight's amber (ch2's louvres)
      const wFrame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.25, 0.06), m2MatWood);
      wFrame.position.set(0.7, 1.55, -2.05);
      mem2.add(wFrame);
      const louvreMat = new THREE.MeshStandardMaterial({
        color: 0x8a6a3a, roughness: 0.3, metalness: 0.1,
        emissive: 0xffb267, emissiveIntensity: 0.55 });
      const louvreGeo = new THREE.BoxGeometry(1.18, 0.075, 0.02);
      for (let i = 0; i < 9; i++) {
        const l = new THREE.Mesh(louvreGeo, louvreMat);
        l.position.set(0.7, 1.02 + 0.09 + i * 0.125, -2.01);
        l.rotation.x = -0.42;
        mem2.add(l);
      }
    }
    {  // chapter 2's ceiling fan, to its own recipe
      const m2Fan = new THREE.Group();
      m2Fan.position.set(0.3, 2.36, -0.2);
      mem2.add(m2Fan);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), m1MatMetal);
      rod.position.y = 0.13;
      m2Fan.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.07, 14), m1MatMetal);
      m2Fan.add(hub);
      const bladeGeo = new THREE.BoxGeometry(0.72, 0.012, 0.17);
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(bladeGeo, m2MatWood);
        const a = (i / 3) * Math.PI * 2;
        b.position.set(Math.cos(a) * 0.42, -0.015, Math.sin(a) * 0.42);
        b.rotation.y = -a;
        b.rotation.z = 0.09;
        m2Fan.add(b);
      }
      mem2.userData.fan = m2Fan;      // scene A spins it while the memory holds
    }
    // the streetlight: chapter 2's amber, low and sideways through the window
    const mem2Light = new THREE.SpotLight(0xffb267, 0, 9, 0.5, 0.55, 1.2);
    mem2Light.position.set(2.4, 2.1, -2.6);
    mem2Light.target.position.set(-0.6, 0.4, 0.2);
    mem2.add(mem2Light); mem2.add(mem2Light.target);
    // the fan's sweep: a slow shadow bar that crosses the light
    const m2Blade = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.02, 0.24),
      new THREE.MeshBasicMaterial({ color: 0x000000, fog: false }));
    m2Blade.position.set(0.6, 2.25, 0.5);
    m2Blade.visible = false;
    mem2.add(m2Blade);

    /* MEM3 · CHAPTER 3's tentage: a ROW of the real red plastic chairs
       under the white canvas glow, three of them facing the altar the way
       everyone sat — and ONE turned the wrong way, facing you. That single
       image is the whole of chapter 3's dread, replayed. */
    const mem3 = new THREE.Group();
    mem3.position.set(0, 0, -28);
    memRoot.add(mem3);
    const m3Floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6),
      new THREE.MeshStandardMaterial({ color: 0x6b6f74, roughness: 0.9 }));
    m3Floor.rotation.x = -Math.PI / 2;
    mem3.add(m3Floor);
    const m3Canvas = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshStandardMaterial({
        color: 0xf3efe6, roughness: 0.95, side: THREE.DoubleSide,
        emissive: 0xfff6e2, emissiveIntensity: 0.28 }));
    m3Canvas.rotation.x = Math.PI / 2;
    m3Canvas.position.y = 2.7;
    mem3.add(m3Canvas);
    /* (v35.0) AND IT IS CHAPTER 3'S OWN CANVAS (Chad, v4.91: the flashbacks "must look exactly like back in chapter 1, 2 and 3"): the red and white stripe drawn to
       makeStripe's own recipe there, a skirt hanging off each side, four steel poles and one of its tubes. It was one plain white sheet over the chairs in the dark. */
    {
      const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
      let seed = 0x1f3a77 >>> 0; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      x.fillStyle = '#b0a99b'; x.fillRect(0, 0, s, s); x.fillStyle = '#8c2a25'; for (let i = 0; i < 4; i++) x.fillRect(i * (s / 4) + s / 8, 0, s / 8, s);
      x.globalAlpha = 0.16; for (let i = 0; i < 1600; i++) { x.fillStyle = rnd() < 0.5 ? '#000' : '#5a5348'; x.fillRect(rnd() * s, rnd() * s, 2 + rnd() * 7, 1.5); }
      x.globalAlpha = 0.13; x.fillStyle = '#2a2620'; for (let i = 0; i < 40; i++) x.fillRect(rnd() * s, 0, 1 + rnd() * 3, s);
      x.globalAlpha = 0.20; x.fillStyle = '#22211d'; for (let y = 0; y < s; y += 3) x.fillRect(0, y, s, 1);
      const stripe = new THREE.CanvasTexture(c); stripe.colorSpace = THREE.SRGBColorSpace; stripe.wrapS = stripe.wrapT = THREE.RepeatWrapping; stripe.anisotropy = 4; stripe.repeat.set(1.53, 1.79);
      const m = m3Canvas.material; m.color.set(0xffffff); m.map = stripe; m.emissive.set(0xffffff); m.emissiveMap = stripe; m.emissiveIntensity = 0.5; m.needsUpdate = true;
      const hem = stripe.clone(); hem.repeat.set(1.53, 0.35); hem.needsUpdate = true;
      const matHem = m.clone(); matHem.map = matHem.emissiveMap = hem; matHem.emissiveIntensity = 0.32;
      const matPole = new THREE.MeshStandardMaterial({ color: 0x8b9096, roughness: 0.45, metalness: 0.6 });
      for (const sx of [-1, 1]) {
        const skirt = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.9), matHem); skirt.rotation.y = Math.PI / 2; skirt.position.set(sx * 2.3, 2.25, 0); mem3.add(skirt);
        for (const sz of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.7, 10), matPole); p.position.set(sx * 2.24, 1.35, sz * 2.24); mem3.add(p); }
      }
      const tube = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.055, 0.055), new THREE.MeshBasicMaterial({ color: 0xeef3f6, fog: false })); tube.position.set(0, 2.6, 1.5); mem3.add(tube);
    }
    const matRed = new THREE.MeshStandardMaterial({ color: 0xb01a12, roughness: 0.5 });
    /* four chair anchors in one row; index 2 is the wrong-way one. The
       geometry faces -z at rotation 0, chapter 3's own convention. */
    const m3Chairs = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      g.position.set(-0.95 + i * 0.62, 0, 0);
      g.rotation.y = (i === 2) ? 0 : Math.PI;    // 2 faces the camera; the rest, the altar
      mem3.add(g);
      m3Chairs.push(g);
      const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.4), matRed);
      cSeat.position.y = 0.44;
      g.add(cSeat);
      const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.05), matRed);
      cBack.position.set(0, 0.68, 0.19);
      g.add(cBack);
      for (const [lx, lz] of [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.04), matRed);
        l.position.set(lx, 0.22, lz);
        g.add(l);
      }
    }
    const m3Chair = m3Chairs[2];                 // the cast name the scene aims at
    assetBytes('seat').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      let src = null;
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
      if (!src) return;
      const geo = src.geometry.clone();
      geo.applyMatrix4(src.matrixWorld);
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const sc = 0.88 / (bb.max.y - bb.min.y);
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
      geo.scale(sc, sc, sc);
      geo.rotateY(Math.PI);                      // face -z, like chapter 3's
      for (const g of m3Chairs) {
        for (const c of [...g.children]) c.visible = false;
        g.add(new THREE.Mesh(geo, src.material));
      }
    }, () => {})).catch(() => {});
    const mem3Light = new THREE.SpotLight(0xffffff, 0, 8, 0.62, 0.5, 1.1);
    mem3Light.position.set(0, 4.4, -1.2);
    mem3Light.target.position.set(0, 0.4, 0);
    mem3.add(mem3Light); mem3.add(mem3Light.target);
    const mem3Wash = new THREE.PointLight(0xd23a28, 0, 6, 1.8);
    mem3Wash.position.set(0, 0.4, 1.6);
    mem3.add(mem3Wash);

    /* ------------------------------------------------------- dust and motes */
    const DUST_N = LOW ? 50 : 110;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(DUST_N * 3);
    const dustSeed = new Float32Array(DUST_N);
    for (let i = 0; i < DUST_N; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * R.x * 1.8;
      dustPos[i * 3 + 1] = 0.3 + Math.random() * 2.0;
      dustPos[i * 3 + 2] = -R.z + Math.random() * (R.z + R.zNear) * 0.92;
      dustSeed[i] = Math.random() * 100;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      map: dotTex, size: 0.015, transparent: true, opacity: 0.28,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    world.add(dust);

    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xffe7c2, transparent: true, opacity: 0.45, fog: false,
      blending: THREE.AdditiveBlending, depthWrite: false });
    const FLY_N = LOW ? 12 : 26;
    const flying = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.012, 0.012), moteMat, FLY_N);
    flying.frustumCulled = false;
    world.add(flying);
    const motes = [];
    for (let i = 0; i < FLY_N; i++) {
      motes.push({ x: 2.0 + (Math.random() - 0.5) * 1.6,
                   y: 0.4 + Math.random() * 1.6,
                   z: 1.6 + (Math.random() - 0.5) * 1.6,
                   rise: 0.03 + Math.random() * 0.05,
                   ph: Math.random() * 10 });
    }
    const smoke = dust, embers = dust;

    /* ================================================================== */
    /* THE THING YOU CAN ACT ON — the chair                                */
    /* ================================================================== */
    const PILE_POS = new THREE.Vector3(CHAIR.x, 0, CHAIR.z);
    const INTERACT_R = 1.5;
    const HIGHLIGHT_R = 2.6;
    const MARK_R = 4.4;

    const chairRing = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.48, 40),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        depthWrite: false, fog: false }));
    chairRing.rotation.x = -Math.PI / 2;
    chairRing.position.set(CHAIR.x, 0.03, CHAIR.z);
    chairRing.visible = false;
    world.add(chairRing);

    const markGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(99,214,200,0.50)', 'rgba(99,214,200,0)'),
      transparent: true, depthWrite: false, fog: false, sizeAttenuation: false,
      blending: THREE.AdditiveBlending }));
    markGlow.scale.setScalar(0.34);
    const mark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeMark4(cnv), transparent: true, depthWrite: false, fog: false,
      sizeAttenuation: false }));
    mark.scale.setScalar(0.115);
    const markRoot = new THREE.Group();
    markRoot.position.set(CHAIR.x, 1.35, CHAIR.z);
    markRoot.visible = false;
    markRoot.add(markGlow, mark);
    world.add(markRoot);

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
      return _ndc.set(PILE_POS.x, 0.6, PILE_POS.z).project(camera);
    }
    function pileInView() {
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (pileDist() > INTERACT_R) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObject(chairTh, true).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.11;
    }
    function canInteract() { return getState() === 'play' && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!canInteract()) return false;
      startDecision();
      return true;
    }

    function updatePile(t) {
      if (getState() === 'cine') {
        markRoot.visible = chairRing.visible = false;
        return;
      }
      const dist = pileDist();
      const m = THREE.MathUtils.clamp(
        (MARK_R - dist) / (MARK_R - INTERACT_R) * 1.9, 0, 1);
      markRoot.visible = m > 0.01;
      if (markRoot.visible) {
        const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
        markRoot.position.y = 1.35 + Math.sin(t * 1.9) * 0.08;
        mark.material.opacity = m;
        mark.scale.setScalar(0.115 * (0.93 + beat * 0.11));
        markGlow.material.opacity = m * beat * 0.55;
      }
      const near = THREE.MathUtils.clamp(
        (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
      const on = near > 0.01;
      chairRing.visible = on;
      if (on) chairRing.material.opacity = near * (0.62 + 0.38 * Math.sin(t * 2.6)) * 0.55;
    }

    /* ================================================================== */
    /* WHAT MOVES                                                         */
    /* ================================================================== */
    let fanSpeed = 1;
    let noteStorm = 1;              // the contract's word for "how much air"

    const _m4 = new THREE.Matrix4();
    /* ------------------------------------------- the unseen haunting ----
       v4.91, Chad's call: she is never shown in this chapter. What the flat
       has instead is a poltergeist clock — every half minute or so of PLAY,
       one thing happens that should not: slippered footsteps cross a room
       nobody is in, the ceiling light dips and steadies, a chair is dragged
       a hand-span, the front door is tried. The sounds are the other
       chapters' own (her slippers are ch2's, the chair is ch3's), because
       what followed him home brought its rooms with it. */
    let polterClock = 0;
    let polterNext = 26 + Math.random() * 12;    // the room settles first
    let dipT = -1, dipBase = 3.2;
    function polterUpdate(dt) {
      if (getState() !== 'play') return;
      if (dipT >= 0) {                           // a light-dip in progress
        dipT += dt;
        const k = Math.min(1, dipT / 1.7);
        const flick = 0.28 + Math.abs(Math.sin(dipT * 21)) * 0.22;
        ceilLight.intensity = dipBase * (k < 0.65 ? flick : flick + (k - 0.65) / 0.35 * (1 - flick));
        if (k >= 1) { ceilLight.intensity = dipBase; dipT = -1; }
      }
      polterClock += dt;
      if (polterClock < polterNext) return;
      polterClock = 0;
      polterNext = 24 + Math.random() * 20;
      const pan = Math.random() < 0.5 ? -0.7 : 0.6;
      const r = Math.random();
      if (!worldSfx) return;                     // older engine: quietly nothing
      if (r < 0.34) worldSfx('hallsteps', 0.42, 1, pan);
      else if (r < 0.60) { dipT = 0; dipBase = ceilLight.intensity || 3.2; worldSfx('lightbuzz', 0.28); }
      else if (r < 0.84) worldSfx('chair', 0.38, 1, pan);
      else worldSfx('doorcreak', 0.28, 1.12, -0.4);
    }

    function updateNotes(dt, t) {
      polterUpdate(dt);
      if (matScreen.color.r > 0.1) tvSnow.offset.set(Math.random(), Math.random());      // (v35.0: the snow, while a scene has the glass lit)
      cordTick();                                  // (v35.0: the receiver's cord, wherever the receiver is)
      fan.rotation.y += dt * 2.0 * fanSpeed;

      for (let i = 0; i < motes.length; i++) {
        const f = motes[i];
        f.y += dt * f.rise * noteStorm;
        if (f.y > 2.2) { f.y = 0.3; }
        _m4.makeRotationY(t * 0.6 + f.ph);
        _m4.setPosition(f.x + Math.sin(t * 0.5 + f.ph) * 0.08, f.y,
                        f.z + Math.cos(t * 0.4 + f.ph) * 0.06);
        flying.setMatrixAt(i, _m4);
      }
      flying.instanceMatrix.needsUpdate = true;
    }

    function updateFire(t) {
      // the ceiling tube glows exactly as bright as its light says it is —
      // which is what makes the film's switch-on beat land with no extra code
      ceilTube.material.color.setScalar(Math.min(1, 0.05 + ceilLight.intensity * 0.30));
      { const k = Math.min(1, 0.06 + ceilLight.intensity * 0.36); for (const m of COVE) m.color.setRGB(k, 0.70 * k, 0.385 * k); }      // (the cove is on the same switch)
      const fl = 0.88 + Math.sin(t * 2.3) * 0.07 + Math.sin(t * 7.1) * 0.03;
      if (getState() !== 'cine') {
        altLight.intensity = 2.2 * fl;
        altTip.material.color.setHSL(0.045, 1, 0.42 + fl * 0.1);
      }
    }

    function updateSlow(sdt, t) {
      const p = dust.geometry.attributes.position.array;
      for (let i = 0; i < DUST_N; i++) {
        p[i * 3 + 1] += sdt * (0.012 + (dustSeed[i] % 1) * 0.02) * noteStorm;
        p[i * 3] += Math.sin(t * 0.3 + dustSeed[i]) * sdt * 0.02;
        if (p[i * 3 + 1] > 2.45) {
          p[i * 3 + 1] = 0.15;
          p[i * 3] = (Math.random() - 0.5) * R.x * 1.8;
          p[i * 3 + 2] = -R.z + Math.random() * (R.z + R.zNear) * 0.92;
        }
      }
      dust.geometry.attributes.position.needsUpdate = true;
    }

    /* ------------------------------------------------------ cutscene state */
    function snap() {
      return {
        fanSpeed, storm: noteStorm,
        ceil: ceilLight.intensity, lamp: lampLight.intensity,
        alt: altLight.intensity, tvL: tvLight.intensity,
        tvCol: tvScreen.material.color.getHex(),
        doorRot: doorMain.rotation.y,
        hsPos: handset.position.clone(), hsRot: handset.rotation.clone(),
        hsParent: handset.parent,
        m1: mem1Light.intensity, m2: mem2Light.intensity,
        m3: mem3Light.intensity, m3w: mem3Wash.intensity,
        dusk: duskFill.intensity, out: outLight.intensity,
        lateOp: lateMat.opacity,
        fog: scene.fog ? scene.fog.density : null
      };
    }
    function restore(s) {
      fanSpeed = s.fanSpeed; noteStorm = s.storm;
      ceilLight.intensity = s.ceil; lampLight.intensity = s.lamp;
      altLight.intensity = s.alt; tvLight.intensity = s.tvL;
      tvScreen.material.color.setHex(s.tvCol);
      doorMain.rotation.y = s.doorRot;
      if (s.hsParent && handset.parent !== s.hsParent) s.hsParent.add(handset);
      handset.visible = true;
      handset.position.copy(s.hsPos);
      handset.rotation.copy(s.hsRot);
      mem1Light.intensity = s.m1; mem2Light.intensity = s.m2;
      mem3Light.intensity = s.m3; mem3Wash.intensity = s.m3w;
      m2Blade.visible = false;
      memRoot.visible = false;
      if (s.dusk !== undefined) { duskFill.intensity = s.dusk; outLight.intensity = s.out; }
      lateMat.opacity = s.lateOp;
      if (scene.fog && s.fog !== null) scene.fog.density = s.fog;
    }

    const REST = {
      ceil: ceilLight.intensity, lamp: lampLight.intensity,
      alt: altLight.intensity
    };
    function reset() {
      fanSpeed = 1; noteStorm = 1;
      ceilLight.intensity = REST.ceil;
      lampLight.intensity = REST.lamp;
      altLight.intensity = REST.alt;
      tvLight.intensity = 0;
      tvScreen.material.color.setHex(0x0a0c0e);
      doorMain.rotation.y = 0;
      phone.add(handset);
      handset.visible = true;
      handset.position.copy(HANDSET_HOME.pos);
      handset.rotation.set(0, 0, 0);
      mem1Light.intensity = mem2Light.intensity = 0;
      mem3Light.intensity = mem3Wash.intensity = 0;
      m2Blade.visible = false;
      memRoot.visible = false;
      duskFill.intensity = 0.5; outLight.intensity = 0.9;
      lateMat.opacity = 0;
    }

    /* ------------------------------------------------------------ collision */
    function blockers() {
      const out = [];
      const box = o => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.20);
        out.push(b);
      };
      /* FURNITURE IS A COLUMN, and that needs saying out loud, because the
         reason it was walk-through is a two-centimetre miss. `collide()`
         samples ONE point, at y = 1.0. A tabletop sits at 0.75 and is thin,
         so even with the wall padding its box tops out at 0.98 — just under
         the probe. The sofa (0.62) and the chair seats (0.68) miss by more.
         Every one of them was solid in the list and solid nowhere else.
         A piece of furniture obstructs you at whatever height you meet it,
         so its blocker runs FLOOR TO ABOVE THE PROBE. The padding is
         smaller than a wall's: you brush past a chair, never past a wall. */
      const solid = o => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.14);
        b.min.y = 0;
        b.max.y = Math.max(b.max.y, 1.40);
        out.push(b);
      };
      for (const w of walls) box(w);
      for (const b of DRESSED) out.push(b);      // (v35.0: the cabinets and the tables against the walls, light.js)
      solid(tableTop); solid(sofaBase); solid(tvConsole); solid(tvBody);
      solid(ptTop); solid(shoeRack); box(doorLeaf);
      for (const c of chairs) solid(c);          // the whole chair, not the seat slab
      return out;
    }

    /* ------------------------------------------------------------ teardown */
    function dispose() {
      alive = false;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      for (const t of [cTex.map, cTex.rough, wallMap, lacquerTex, noteTex,
                       floorTex, dotTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    const BLK = blockers();                    // by reference: the altar adds its box on arrival
    return (S = {
      world, noteTex, blockers: BLK,
      ready: () => hdbReady,
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: chairTh,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => chairRing.material.opacity
      },

      /* the contract's own names first, then this chapter's cast.
         fireLight is the home altar's oil-lamp glow — the chapter's one
         flame; the engine reads its position to warm the hands near it. */
      drum: doorMain, ash: altTip, embers, heroNote: null, smoke, flying,
      jossTips, fireLight: altLight,
      table, chairTh, chairs, sofa, tv, tvScreen, tvLight, tvConsole,
      phone, phoneTable, handset, HANDSET_HOME, cord,
      doorMain, doorLeaf, DOORM, DOORM_OPEN, gate,
      winGroup, kitDark, homeAltar, altTip, altLight,
      ceilLight, lampLight, duskFill, outLight, fan,
      hall, bedDoor, maDoor, lateMat, litWins,
      mem1, mem2, mem3, mem1Light, mem2Light, mem3Light, mem3Wash,
      m2Blade, m3Chair, memRoot,
      CHAIR, TABLE, R, WIN, KDOOR, CORR,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      updateNotes, updatePile, updateFire, updateSlow,
      /* scene A thins the fog so the memory sets forty metres out are
         not washed to the fog colour; the engine's api does not hand a
         scene reference to cutscenes, so the fog crosses this seam */
      setFogDensity(d) { if (scene.fog) scene.fog.density = d; },
      getFogDensity() { return scene.fog ? scene.fog.density : null; },
      setNoteTexture() {},          // no hell note in this chapter — chapter 5's
      snap, restore, reset, dispose
    });
  }

  /* ---------------------------------------------------------- textures ---- */
  /* (v35.0) THE HOME'S SMALL THINGS, MADE. They stood as a white ball, white pegs and a red box since chapter 4 was built; these are the same things in the same places with
     a shape of their own. All of it is turned, swept and drawn here: nothing is downloaded. Chapters 4 and 5 carry the same words (one flat, two days). */
  // a tube along a curve, as thick at each place as `r(u)` says and `flat` times as deep as it is wide; its two ends closed
  function sweep(THREE, pts, r, n, m, flat = 1, up = new THREE.Vector3(0, 0, 1)) {
    const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal'), P = [], U = [], I = [], a = new THREE.Vector3(), t = new THREE.Vector3(), s = new THREE.Vector3(), b = new THREE.Vector3();
    for (let i = 0; i <= n; i++) {
      const u = i / n; c.getPointAt(u, a); c.getTangentAt(u, t); s.crossVectors(up, t).normalize(); b.crossVectors(t, s).normalize(); const q = r(u);
      for (let j = 0; j <= m; j++) { const w = j / m * Math.PI * 2, x = Math.cos(w) * q, y = Math.sin(w) * q * flat; P.push(a.x + s.x * x + b.x * y, a.y + s.y * x + b.y * y, a.z + s.z * x + b.z * y); U.push(u, j / m); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; I.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2); }
    for (const [i, turn] of [[0, 1], [n, -1]]) { const o = P.length / 3; c.getPointAt(i / n, a); P.push(a.x, a.y, a.z); U.push(0, 0); for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; if (turn > 0) I.push(o, k, k + 1); else I.push(o, k + 1, k); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    // the seam's two rows share one normal, or a line runs down it
    const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const k = i * (m + 1), l = k + m, x = N.getX(k) + N.getX(l), y = N.getY(k) + N.getY(l), z = N.getZ(k) + N.getZ(l), L = Math.hypot(x, y, z) || 1; N.setXYZ(k, x / L, y / L, z / L); N.setXYZ(l, x / L, y / L, z / L); }
    return g;
  }
  /* ALL OF A THING'S PIECES OF ONE MATERIAL BECOME ONE: a chair is seventeen sticks and boards to make and two draws to show. What is hidden, instanced or named in `keep` is left as it is */
  function fuse(THREE, g, keep = []) {
    g.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), by = new Map(), v = new THREE.Vector3(), N = new THREE.Matrix3(), gone = [];
    const walk = (o) => { if (keep.includes(o) || !o.visible) return; if (o.isMesh && !o.isInstancedMesh && !Array.isArray(o.material)) { if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(o); gone.push(o); } for (const c of o.children) walk(c); }; for (const c of g.children) walk(c);
    for (const [mat, list] of by) { let nv = 0, ni = 0; for (const o of list) { nv += o.geometry.attributes.position.count; ni += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; }
      const P = new Float32Array(nv * 3), M = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let a = 0, b = 0;
      for (const o of list) { const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), q = o.geometry, p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv, x = q.index, flip = m.determinant() < 0; N.getNormalMatrix(m);
        for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, (a + i) * 3); v.fromBufferAttribute(n, i).applyMatrix3(N).normalize().toArray(M, (a + i) * 3); if (u) { U[(a + i) * 2] = u.getX(i); U[(a + i) * 2 + 1] = u.getY(i); } }
        const c = x ? x.count : p.count; for (let i = 0; i < c; i += 3) { const e = [i, flip ? i + 2 : i + 1, flip ? i + 1 : i + 2]; for (let k = 0; k < 3; k++) I[b + i + k] = a + (x ? x.getX(e[k]) : e[k]); } a += p.count; b += c; }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(M, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setIndex(new THREE.BufferAttribute(I, 1)); const one = new THREE.Mesh(G, mat); one.castShadow = list[0].castShadow; one.receiveShadow = list[0].receiveShadow; g.add(one); }
    for (const o of gone) { o.parent.remove(o); } for (const o of new Set(gone.map(o => o.geometry))) o.dispose(); return g;
  }
  // a turned thing from its outline, [radius, height] up the outside: a smooth curve through the points, broken only at a corner given twice
  function turned(THREE, line, n, k = 3) {
    const out = [], run = [[]]; line.forEach((p, i) => { run[run.length - 1].push(new THREE.Vector2(Math.max(p[0], 0.00001), p[1])); if (line[i + 1] && line[i + 1][0] === p[0] && line[i + 1][1] === p[1]) run.push([]); });
    for (const r of run) { const q = r.length > 2 ? new THREE.SplineCurve(r).getPoints((r.length - 1) * k) : r; for (const p of q) out.push(new THREE.Vector2(Math.max(p.x, 0.00001), p.y)); }
    return new THREE.LatheGeometry(out, n);
  }
  /* the glaze: warm white, two blue lines round it and a spray of plum blossom on each side, drawn with a brush that is never quite even (its own numbers, the same every time) */
  function blueWhite(THREE, w, h, lines, spray) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); let sd = 7; const rnd = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; };
    x.fillStyle = '#ece7db'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${150 + rnd() * 40},${140 + rnd() * 30},${110 + rnd() * 30},${0.02 + rnd() * 0.05})`; x.beginPath(); x.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 1.6, 0, 7); x.fill(); }
    const ink = (a) => `rgba(${34 + rnd() * 14},${58 + rnd() * 16},${120 + rnd() * 22},${a})`;
    for (const [v, t] of lines) for (let i = 0, d = 0, e = 1; i < w; i += 2) { d += (rnd() - 0.5) * 0.16 - d * 0.04; e += (rnd() - 0.5) * 0.05 - (e - 1) * 0.05; x.fillStyle = `rgba(40,66,132,${0.78 + 0.12 * Math.sin(i * 0.031)})`; x.fillRect(i, h * v - t / 2 + d, 2.4, t * e); }
    if (spray) {
      const ox = w * 0.5, oy = h * spray.y, k = h * spray.k, bez = (P, e) => { const f = 1 - e, a = f * f * f, b = 3 * f * f * e, d = 3 * f * e * e, g = e * e * e; return [ox + k * (P[0] * a + P[2] * b + P[4] * d + P[6] * g), oy + k * (P[1] * a + P[3] * b + P[5] * d + P[7] * g)]; };
      /* one stroke of a loaded brush: `P` its four points, `a` and `z` how thick it begins and ends. Its hairs run side by side; where it goes fast some of them lift and leave the glaze bare; where it is set down
         and taken up the blue stands in a pool */
      const stroke = (P, a, z, dry = 0.35) => {
        const n = 150, hairs = 11, off = [], q0 = bez(P, 0), q1 = bez(P, 1); for (let i = 0; i < hairs; i++) off.push([rnd() * 6.3, 3 + rnd() * 5, rnd()]);
        for (let i = 0; i < n; i++) {
          const u = i / n, [x0, y0] = bez(P, u), [x1, y1] = bez(P, u + 1.4 / n), L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L, wd = k * (a + (z - a) * Math.pow(u, 0.8)) * (1 + 0.16 * Math.sin(u * 9 + a * 90) + 0.10 * Math.sin(u * 23));
          for (let j = 0; j < hairs; j++) { const o = (j / (hairs - 1) - 0.5), lift = dry * Math.max(0, Math.sin(u * off[j][1] * 2.4 + off[j][0])) * (0.35 + 0.65 * u) + (off[j][2] < dry * 0.5 && u > 0.35 && u < 0.85 ? 0.75 : 0); if (lift > 0.62) continue; const edge = Math.abs(o) * 2; x.strokeStyle = `rgba(${Math.round(30 + 34 * (1 - edge) * u)},${Math.round(50 + 40 * (1 - edge) * u)},${Math.round(116 + 34 * (1 - edge) * u)},${(0.86 - 0.5 * lift) * (0.72 + 0.28 * edge)})`; x.lineWidth = wd / hairs * 1.7; x.beginPath(); x.moveTo(x0 + nx * o * wd, y0 + ny * o * wd); x.lineTo(x1 + nx * o * wd, y1 + ny * o * wd); x.stroke(); }
        }
        for (const [q, r] of [[q0, a * 0.62], [q1, z * 0.75]]) { const R = k * r, g = x.createRadialGradient(q[0], q[1], 0, q[0], q[1], R); g.addColorStop(0, 'rgba(18,32,88,0.95)'); g.addColorStop(0.7, 'rgba(26,44,106,0.8)'); g.addColorStop(1, 'rgba(34,56,120,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(q[0], q[1], R, R * 0.86, 0.6, 0, 7); x.fill(); }
      };
      // a leaf: two sides of the brush pressed and lifted, dark where it was pressed, a line of bare glaze for its vein
      const leaf = (px, py, ang, len, fat) => { x.save(); x.translate(ox + k * px, oy + k * py); x.rotate(ang); const l = k * len, f = l * fat, g = x.createLinearGradient(0, 0, l, 0); g.addColorStop(0, 'rgba(24,42,102,0.95)'); g.addColorStop(0.5, 'rgba(46,76,146,0.8)'); g.addColorStop(1, 'rgba(70,104,168,0.55)'); x.fillStyle = g;
        for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, s * l * 0.012); x.bezierCurveTo(l * 0.25, s * f * (1 + 0.1 * s), l * 0.72, s * f * 0.82, l, 0); x.bezierCurveTo(l * 0.7, s * f * 0.12, l * 0.3, s * f * 0.1, 0, s * l * 0.012); x.fill(); } x.restore(); };
      stroke([-1.05, 0.60, -0.62, 0.62, -0.30, 0.34, 0.06, 0.14], 0.085, 0.052, 0.22); stroke([0.04, 0.15, 0.36, -0.02, 0.62, -0.20, 1.02, -0.52], 0.055, 0.016, 0.5);
      stroke([-0.34, 0.33, -0.36, 0.02, -0.20, -0.26, 0.08, -0.66], 0.05, 0.014, 0.45); stroke([0.40, -0.05, 0.60, 0.10, 0.74, 0.24, 1.0, 0.30], 0.038, 0.012, 0.4); stroke([-0.72, 0.60, -0.80, 0.42, -0.84, 0.30, -0.94, 0.16], 0.034, 0.012, 0.3);
      leaf(-0.16, 0.24, 1.05, 0.40, 0.17); leaf(0.52, 0.02, 1.25, 0.30, 0.19); leaf(-0.60, 0.50, -2.05, 0.30, 0.18);
      // the blossom: five petals, a wash that pools at their edge, one drawn line round each, the threads at the heart
      for (const [fx, fy, s] of [[-0.30, -0.02, 0.20], [0.10, -0.52, 0.23], [0.55, -0.24, 0.18], [0.84, 0.22, 0.15], [-0.93, 0.12, 0.13]]) {
        const px = ox + k * fx, py = oy + k * fy, R = k * s, turn = rnd() * 6; x.fillStyle = '#ece7db'; x.beginPath(); x.arc(px, py, R * 0.7, 0, 7); x.fill();
        for (let p = 0; p < 5; p++) { const a = turn + p * 1.2566, m = 0.9 + rnd() * 0.2, qx = px + Math.cos(a) * R * 0.55, qy = py + Math.sin(a) * R * 0.55, g = x.createRadialGradient(px, py, R * 0.12, qx, qy, R * 0.6); g.addColorStop(0, 'rgba(96,128,186,0.10)'); g.addColorStop(0.6, 'rgba(78,110,174,0.30)'); g.addColorStop(1, 'rgba(48,78,148,0.62)');
          x.fillStyle = g; x.beginPath(); x.ellipse(qx, qy, R * 0.47 * m, R * 0.42 * m, a, 0, 7); x.fill(); x.strokeStyle = 'rgba(30,50,114,0.82)'; x.lineCap = 'round'; for (let v = 0, l = null; v <= 30; v++) { const b = v / 30 * 6.283, ex = Math.cos(b) * R * 0.47 * m, ey = Math.sin(b) * R * 0.42 * m, at = [qx + ex * Math.cos(a) - ey * Math.sin(a), qy + ex * Math.sin(a) + ey * Math.cos(a)]; if (l) { x.lineWidth = R * (0.030 + 0.050 * Math.max(0, Math.cos(b))); x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(at[0], at[1]); x.stroke(); } l = at; } }
        x.lineCap = 'round'; for (let p = 0; p < 9; p++) { const a = turn + 0.3 + p * 0.698, r = R * (0.24 + rnd() * 0.12); x.strokeStyle = 'rgba(26,44,106,0.8)'; x.lineWidth = R * 0.028; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * r, py + Math.sin(a) * r); x.stroke(); x.fillStyle = 'rgba(20,36,96,0.95)'; x.beginPath(); x.arc(px + Math.cos(a) * r, py + Math.sin(a) * r, R * 0.045, 0, 7); x.fill(); }
      }
      for (const [bx, by, r] of [[1.03, -0.53, 0.05], [0.93, -0.40, 0.036], [0.09, -0.80, 0.045], [1.03, 0.36, 0.034], [-1.0, 0.03, 0.036]]) { const g = x.createRadialGradient(ox + k * bx, oy + k * by, 0, ox + k * bx, oy + k * by, k * r); g.addColorStop(0, 'rgba(66,98,164,0.75)'); g.addColorStop(1, 'rgba(28,48,112,0.9)'); x.fillStyle = g; x.beginPath(); x.ellipse(ox + k * bx, oy + k * by, k * r, k * r * 0.8, 0.8, 0, 7); x.fill(); }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); t.anisotropy = 4; return t;      // (the picture goes round twice: one spray to the front, one to the back, each as sharp as the whole sheet)
  }
  /* the teapot: 15 cm across as the ball was, on its own foot, a lid with a knob, a spout with a mouth, a handle a finger goes through. Its foot stands on y = 0 */
  function mkTeapot(THREE) {
    const g = new THREE.Group(), glaze = new THREE.MeshStandardMaterial({ map: blueWhite(THREE, 1024, 1024, [[0.235, 9], [0.262, 4], [0.885, 9]], { y: 0.50, k: 0.235 }), roughness: 0.2, metalness: 0 });
    const plain = new THREE.MeshStandardMaterial({ color: 0xece7db, roughness: 0.2 }), blue = new THREE.MeshStandardMaterial({ color: 0x2f4d8c, roughness: 0.22 }), dark = new THREE.MeshStandardMaterial({ color: 0x1b1712, roughness: 0.9 });
    const add = (geo, m, y = 0) => { const o = new THREE.Mesh(geo, m); o.position.y = y; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const outline = [[0, 0.004], [0.036, 0.004], [0.0365, 0], [0.041, 0], [0.041, 0], [0.0405, 0.006], [0.046, 0.0105], [0.058, 0.0185], [0.0685, 0.031], [0.0742, 0.0465], [0.075, 0.058], [0.0722, 0.072], [0.0648, 0.0845], [0.053, 0.0935], [0.0425, 0.0978], [0.0405, 0.0995], [0.0405, 0.0995], [0.0385, 0.1005], [0.0365, 0.099], [0.0365, 0.094]];
    add(turned(THREE, outline, 56, 2), glaze).rotation.y = Math.PI / 2;      // (the blossom to the front and the back, the handle and the spout between them)
    add(turned(THREE, [[0.0362, 0.097], [0.0382, 0.1005], [0.039, 0.1022], [0.0385, 0.104], [0.034, 0.1068], [0.024, 0.1105], [0.0125, 0.1128], [0.0075, 0.1134], [0.0062, 0.1152], [0.0068, 0.1178], [0.0112, 0.1205], [0.0128, 0.124], [0.0116, 0.1278], [0.0072, 0.1302], [0, 0.1308]], 44), plain);
    add(new THREE.TorusGeometry(0.0305, 0.0009, 6, 48).rotateX(Math.PI / 2), blue, 0.1085);
    const SP = [[0.058, 0.034, 0], [0.083, 0.046, 0], [0.1, 0.066, 0], [0.112, 0.088, 0], [0.1235, 0.1015, 0]], out = new THREE.Vector3(0.0115, 0.0135, 0).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), out);
    add(sweep(THREE, SP, u => 0.0165 - 0.0098 * Math.pow(u, 0.75) + 0.0011 * Math.max(0, (u - 0.9) / 0.1), 24, 20, 0.92), plain);
    { const mouth = add(new THREE.CircleGeometry(0.0058, 20), dark); mouth.quaternion.copy(q); mouth.position.set(0.1235, 0.1015, 0).addScaledVector(out, 0.0004); }
    { const ring = add(new THREE.TorusGeometry(0.0072, 0.0009, 6, 24), blue); ring.quaternion.copy(q); ring.position.set(0.1235, 0.1015, 0).addScaledVector(out, -0.0035); }
    add(sweep(THREE, [[-0.048, 0.083, 0], [-0.072, 0.0925, 0], [-0.1025, 0.0895, 0], [-0.1135, 0.068, 0], [-0.1045, 0.0455, 0], [-0.085, 0.034, 0], [-0.058, 0.0315, 0]], u => 0.0047 + 0.0016 * Math.pow(Math.abs(u - 0.5) * 2, 3), 40, 14, 1.45), plain);
    return fuse(THREE, g);
  }
  /* a tea cup: 6.4 cm across the lip as the peg was, 5 cm high, thin, on a foot; `tea` how full (0 empty) */
  function mkTeacup(THREE, tea = 0) {
    const g = new THREE.Group(), M = mkTeacup.m || (mkTeacup.m = [new THREE.MeshStandardMaterial({ map: blueWhite(THREE, 512, 512, [[0.79, 7], [0.29, 5]], { y: 0.53, k: 0.145 }), roughness: 0.2 }), new THREE.MeshStandardMaterial({ color: 0x8a4f1c, roughness: 0.12 })]);
    const cup = new THREE.Mesh(turned(THREE, [[0, 0.004], [0.0148, 0.004], [0.0152, 0], [0.0178, 0], [0.0178, 0], [0.0182, 0.0052], [0.0225, 0.0095], [0.0268, 0.0175], [0.0292, 0.0285], [0.0306, 0.0405], [0.0321, 0.0495], [0.0317, 0.0504], [0.0308, 0.0496], [0.0293, 0.0405], [0.0278, 0.0285], [0.0254, 0.0185], [0.0205, 0.0108], [0.012, 0.0078], [0, 0.0072]], 36), M[0]); cup.castShadow = cup.receiveShadow = true; g.add(cup);
    if (tea) { const t = new THREE.Mesh(new THREE.CircleGeometry(0.0262 + 0.0035 * (tea - 0.6), 30), M[1]); t.rotation.x = -Math.PI / 2; t.position.y = 0.0075 + 0.041 * tea; g.add(t); }
    return g;
  }

  /* THE TELEPHONE: red, push-button, the receiver lying along its left. Its plug and its hook are where the scenes put the receiver down; `phone` gets the body, `handset` the
     receiver (its long axis its own z, its cups toward -y, as the hand holds it) */
  function mkTelephone(THREE, phone, handset) {
    const red = new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 0.32 }), black = new THREE.MeshStandardMaterial({ color: 0x1d1a1a, roughness: 0.5 }), ivory = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.46 }), seam = new THREE.MeshStandardMaterial({ color: 0x43120f, roughness: 0.7 });
    const put = (to, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
    const pull = (S, w, b, n = 4, c = 10) => new THREE.ExtrudeGeometry(S, { depth: w - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: n, curveSegments: c });
    const slab = (w, d, r) => { const s = new THREE.Shape(), a = w / 2, b = d / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
    const flat = (S, h, b) => pull(S, h, b, 2, 4).rotateX(-Math.PI / 2).translate(0, b, 0);                     // a slab lying on y 0, `h` high
    const body = new THREE.Group(); phone.add(body);
    // the body: its side, drawn once and pulled out to the width, every edge round
    const S = new THREE.Shape(); S.moveTo(-0.112, 0); S.lineTo(-0.1155, 0.018); S.quadraticCurveTo(-0.1185, 0.034, -0.104, 0.0385); S.lineTo(0.03, 0.0575); S.quadraticCurveTo(0.042, 0.0592, 0.054, 0.0592); S.lineTo(0.093, 0.0592); S.quadraticCurveTo(0.112, 0.0592, 0.1135, 0.041); S.lineTo(0.1135, 0); S.closePath();
    put(body, pull(S, 0.205, 0.006).rotateY(-Math.PI / 2).translate(0.1025 - 0.006, 0, 0), red);
    { const rim = new THREE.Shape(); rim.moveTo(-0.1147, 0.0125); rim.lineTo(0.1141, 0.0125); rim.lineTo(0.1141, 0.0137); rim.lineTo(-0.1149, 0.0137); rim.closePath(); put(body, new THREE.ExtrudeGeometry(rim, { depth: 0.2056, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(0.1028, 0, 0), seam); }
    // the keys on their black plate, on the slope to the player's right
    const pad = new THREE.Group(); pad.position.set(-0.0435, 0.0477, -0.034); pad.rotation.x = -0.1408; body.add(pad);
    put(pad, flat(slab(0.098, 0.128, 0.006), 0.0024, 0.0008), black, 0, -0.0008, 0);
    const key = flat(slab(0.0192, 0.0142, 0.003), 0.0062, 0.0013), keys = new THREE.InstancedMesh(key, ivory, 12), M4 = new THREE.Matrix4(); keys.castShadow = keys.receiveShadow = true; pad.add(keys);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.setMatrixAt(r * 3 + c, M4.makeTranslation((1 - c) * 0.0278, 0.0016, 0.044 - r * 0.0235));
    for (let c = 0; c < 3; c++) put(pad, flat(slab(0.0182, 0.0072, 0.0018), 0.0044, 0.0009), c === 2 ? red : new THREE.MeshStandardMaterial({ color: 0x8d8a82, roughness: 0.5 }), (1 - c) * 0.0278, 0.0016, -0.0522);
    { const c = document.createElement('canvas'); c.width = 384; c.height = 432; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#2b2622';
      '1,2,3,4,5,6,7,8,9,*,0,#'.split(',').forEach((d, i) => { const cx = 64 + (i % 3) * 128, cy = 54 + Math.floor(i / 3) * 108, l = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PRS', 'TUV', 'WXY', '', 'OPER', ''][i]; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(d, l ? cx - 14 : cx, cy + (d === '*' ? 9 : 2)); if (l) { x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.fillText(l, cx + 24, cy - 6); } });
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const n = put(pad, new THREE.PlaneGeometry(0.0834, 0.094), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0, 0.00785, 0.00875); n.castShadow = false; n.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0))); }
    // the cradle: two wells the receiver lies in, their horns, and the hook it holds down
    for (const z of [-0.082, 0.082]) {
      put(body, turned(THREE, [[0.0335, 0.030], [0.0335, 0.057], [0.0326, 0.0602], [0.0306, 0.0608], [0.0286, 0.0598], [0.0274, 0.057], [0, 0.0566]], 36, 2), red, 0.054, 0, z);
      for (const s of [-1, 1]) { const h = put(body, flat(slab(0.0052, 0.022, 0.0022), 0.014, 0.0016), red, 0.054 + s * 0.0355, 0.0565, z); h.rotation.z = -s * 0.10; }
    }
    for (const s of [-1, 1]) put(body, new THREE.CylinderGeometry(0.0036, 0.0036, 0.012, 12), ivory, 0.054 + s * 0.009, 0.0615, 0.040);
    put(body, flat(slab(0.034, 0.012, 0.003), 0.006, 0.0014), red, 0.054, 0.0575, 0.040);
    // the receiver
    put(handset, sweep(THREE, [[0, -0.003, 0.094], [0, 0.0078, 0.068], [0, 0.0132, 0.032], [0, 0.0145, 0], [0, 0.0132, -0.032], [0, 0.0078, -0.068], [0, -0.003, -0.094]], u => 0.0192 + 0.0068 * Math.pow(Math.abs(u - 0.5) * 2, 2.2), 30, 20, 0.56, new THREE.Vector3(0, 1, 0)), red);
    const holes = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#7d2925'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#120808'; for (const [n, r] of [[1, 0], [7, 19], [13, 38]]) for (let i = 0; i < n; i++) { x.beginPath(); x.arc(64 + Math.cos(i / n * 6.2832) * r, 64 + Math.sin(i / n * 6.2832) * r, 4.4, 0, 7); x.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.42 }); })();
    for (const z of [-0.082, 0.082]) {
      put(handset, turned(THREE, [[0, -0.0272], [0.0235, -0.0272], [0.0235, -0.0272], [0.0276, -0.0262], [0.03, -0.0232], [0.0306, -0.018], [0.03, -0.006], [0.0272, 0.0035], [0.0195, 0.0098], [0, 0.0125]], 36, 2), red, 0, 0, z);
      put(handset, new THREE.TorusGeometry(0.0304, 0.0006, 6, 40).rotateX(Math.PI / 2), seam, 0, -0.0168, z);
      const f = put(handset, new THREE.CircleGeometry(0.0225, 32), holes, 0, -0.0275, z); f.rotation.x = Math.PI / 2;
    }
    put(handset, new THREE.CylinderGeometry(0.0044, 0.0038, 0.016, 12).rotateX(Math.PI / 2), black, 0, -0.008, -0.116);
    put(body, new THREE.CylinderGeometry(0.0046, 0.0046, 0.01, 12).rotateZ(Math.PI / 2), black, 0.1055, 0.017, -0.062);
    fuse(THREE, body); fuse(THREE, handset);
    return { home: new THREE.Vector3(0.054, 0.0880, 0), plug: new THREE.Vector3(0.110, 0.017, -0.062), end: new THREE.Vector3(0, -0.008, -0.124), cordMat: new THREE.MeshStandardMaterial({ color: 0x6b201c, roughness: 0.45 }) };
  }
  /* A COILED CORD, laid along any path: `lay(points, drop)` winds it again. One buffer, written in place */
  function mkCoil(THREE, mat, turns = 44, wire = 0.0017, coil = 0.0056) {
    const n = turns * 9, m = 5, V = (n + 1) * (m + 1), pos = new Float32Array(V * 3), nor = new Float32Array(V * 3), I = [], g = new THREE.BufferGeometry();
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = i * (m + 1) + j; I.push(k, k + 1, k + m + 1, k + 1, k + m + 2, k + m + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(I);
    const mesh = new THREE.Mesh(g, mat); mesh.castShadow = true; mesh.frustumCulled = false; const a = new THREE.Vector3(), t = new THREE.Vector3(), x = new THREE.Vector3(), y = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3(), p = new THREE.Vector3(), q = new THREE.Vector3();
    mesh.lay = (points) => {
      const path = new THREE.CatmullRomCurve3(points, false, 'centripetal'); path.arcLengthDivisions = 60; path.getTangentAt(0, t); x.set(t.y, -t.x, 0.2).cross(t).normalize();
      for (let i = 0; i <= n; i++) {
        const u = i / n, w = u * turns * Math.PI * 2, e = coil * Math.min(1, u * 14, (1 - u) * 14); path.getPointAt(u, a); path.getTangentAt(u, t); x.addScaledVector(t, -x.dot(t)).normalize(); y.crossVectors(t, x);
        d.copy(x).multiplyScalar(Math.cos(w)).addScaledVector(y, Math.sin(w)); c.copy(a).addScaledVector(d, e);                                     // the wire's own middle, and the way out from the coil's
        p.copy(x).multiplyScalar(-Math.sin(w)).addScaledVector(y, Math.cos(w)).multiplyScalar(e * turns * 6.2832 / Math.max(0.05, path.getLength())).add(t).normalize(); q.crossVectors(p, d).normalize();      // along the wire, and across it
        for (let j = 0; j <= m; j++) { const v = j / m * Math.PI * 2, co = Math.cos(v), si = Math.sin(v), k = (i * (m + 1) + j) * 3; for (let h = 0; h < 3; h++) { const o = d.getComponent(h) * co + q.getComponent(h) * si; nor[k + h] = o; pos[k + h] = c.getComponent(h) + o * wire; } }
      }
      g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; return mesh;
    };
    return mesh;
  }
  /* THE CORD FOLLOWS THE RECEIVER, wherever a scene has put it: on its hook it lies in a loop on the table; hanging, it goes over the table's front edge; in his hand (the hands'
     own scene, whose lens is 52 degrees) it rises to where the receiver is seen. Wound again only when the receiver has moved. Gives the frame's own call. */
  function cordFor(THREE, phone, handset, T, camera, turns) {
    const V = (x, y, z) => new THREE.Vector3(x, y, z), cord = mkCoil(THREE, T.cordMat, turns), end = V(0, 0, 0), last = V(9, 9, 9); phone.add(cord);
    const home = [T.plug, V(0.132, 0.012, -0.070), V(0.152, 0.0085, -0.105), V(0.142, 0.0085, -0.150), V(0.105, 0.0085, -0.168), V(0.068, 0.016, -0.160), V(0.054, 0.052, -0.142), T.end.clone().add(T.home)];
    return () => {
      const here = handset.parent === phone, rest = here && handset.position.distanceToSquared(T.home) < 1e-6;
      if (rest) end.copy(home[7]);
      else if (here) { handset.updateMatrix(); end.copy(T.end).applyMatrix4(handset.matrix); }
      else { handset.updateWorldMatrix(true, false); camera.updateWorldMatrix(true, false); phone.updateWorldMatrix(true, false); end.copy(T.end).applyMatrix4(handset.matrixWorld); end.z *= Math.tan(Math.PI * 26 / 180) / Math.tan(camera.fov * Math.PI / 360); camera.localToWorld(end); phone.worldToLocal(end); }
      if (end.distanceToSquared(last) < 1e-7) return; last.copy(end);
      if (rest) cord.lay(home);
      else if (here) cord.lay([T.plug, V(0.128, 0.012, -0.085), V(0.122, 0.0095, -0.150), V(0.112, 0.006, -0.199), V(0.104, -0.028, -0.214), V(0.1 + (end.x - 0.1) * 0.35, -0.12, -0.226), end]);
      else { const a = V(0.134, 0.02, -0.120), at = (k, d) => a.clone().lerp(end, k).add(V(0, -d, 0)); cord.lay([T.plug, V(0.128, 0.015, -0.080), a, at(0.33, 0.05), at(0.66, 0.045), end]); }
    };
  }
  /* ---- the home's furniture (v35.0): the same table, chairs, console, rack and television in the same places and the same sizes, with the edges, the grain and the parts such things have */
  // a flat board lying on y 0: `w` along x, `d` along z, `h` high, its corners round by `r` and its edges by `b`; its picture runs along x at one scale (metres)
  function board(THREE, w, d, h, r = 0.01, b = 0.004, n = 2) {
    const s = new THREE.Shape(), a = w / 2, e = d / 2; r = Math.min(r, a, e); s.moveTo(-a + r, -e); s.lineTo(a - r, -e); s.quadraticCurveTo(a, -e, a, -e + r); s.lineTo(a, e - r); s.quadraticCurveTo(a, e, a - r, e); s.lineTo(-a + r, e); s.quadraticCurveTo(-a, e, -a, e - r); s.lineTo(-a, -e + r); s.quadraticCurveTo(-a, -e, -a + r, -e);
    return new THREE.ExtrudeGeometry(s, { depth: Math.max(0.0005, h - 2 * b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: n, curveSegments: 3 }).rotateX(-Math.PI / 2).translate(0, b, 0);
  }
  // a stick between two points, `w` across and `d` deep at its foot, `w2` and `d2` at its head, its four long edges cut
  function stick(THREE, a, z, w, d, w2 = w, d2 = d, face = new THREE.Vector3(0, 0, 1)) {
    const A = new THREE.Vector3(...a), Z = new THREE.Vector3(...z), t = Z.clone().sub(A), L = t.length(); t.normalize(); const x = new THREE.Vector3().crossVectors(face, t).normalize(), y = new THREE.Vector3().crossVectors(t, x).normalize(), P = [], U = [], N = [], I = [];
    const ring = (w, d) => { const c = Math.min(w, d) * 0.16, p = w / 2, q = d / 2; return [[p, -q + c], [p, q - c], [p - c, q], [-p + c, q], [-p, q - c], [-p, -q + c], [-p + c, -q], [p - c, -q]]; }, R0 = ring(w, d), R1 = ring(w2, d2); let v = 0;
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, e = Math.hypot(R0[j][0] - R0[i][0], R0[j][1] - R0[i][1]), n = x.clone().multiplyScalar(R0[j][1] - R0[i][1]).addScaledVector(y, -(R0[j][0] - R0[i][0])).normalize(), k = P.length / 3;
      for (const [C, R, m, u, l] of [[A, R0, i, 0, 0], [A, R0, j, e, 0], [Z, R1, j, e, L], [Z, R1, i, 0, L]]) { P.push(C.x + x.x * R[m][0] + y.x * R[m][1], C.y + x.y * R[m][0] + y.y * R[m][1], C.z + x.z * R[m][0] + y.z * R[m][1]); N.push(n.x, n.y, n.z); U.push(l, v + u); } v += e; I.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    for (const [C, R, s] of [[A, R0, -1], [Z, R1, 1]]) { const k = P.length / 3; for (let i = 0; i < 8; i++) { P.push(C.x + x.x * R[i][0] + y.x * R[i][1], C.y + x.y * R[i][0] + y.y * R[i][1], C.z + x.z * R[i][0] + y.z * R[i][1]); N.push(t.x * s, t.y * s, t.z * s); U.push(R[i][0], R[i][1]); } for (let i = 1; i < 7; i++) if (s > 0) I.push(k, k + i, k + i + 1); else I.push(k, k + i + 1, k + i); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
  }
  /* the wood: stained and varnished, its grain along the picture's length, 0.9 m of it, 0.45 across; `tone` the colour the flat ones had, kept as its middle */
  function woodOf(THREE, tone, rough, seed = 3) {
    const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), col = new THREE.Color(tone); let sd = seed * 7919 + 1; const rnd = () => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return sd / 4294967296; }, hex = (k) => '#' + col.clone().multiplyScalar(k).getHexString();
    x.fillStyle = hex(1.06); x.fillRect(0, 0, W, H); const wave = (y, u, a) => y + Math.sin(u * 6.283 + a) * 5 + Math.sin(u * 12.566 + a * 2.1) * 2.4;      // (whole waves, so its two ends meet)
    for (let i = 0; i < 34; i++) { const y = rnd() * H, a = rnd() * 6, t = 6 + rnd() * 26; x.strokeStyle = hex(rnd() < 0.5 ? 0.82 : 1.24); x.globalAlpha = 0.10 + rnd() * 0.14; x.lineWidth = t; x.beginPath(); for (let u = 0; u <= 32; u++) x.lineTo(u / 32 * W, wave(y, u / 32, a)); x.stroke(); }
    for (let i = 0; i < 420; i++) { const y = rnd() * H, a = Math.floor(y / 40) * 0.9, u0 = rnd(), l = 0.08 + rnd() * 0.6; x.strokeStyle = hex(rnd() < 0.72 ? 0.52 : 1.42); x.globalAlpha = 0.08 + rnd() * 0.24; x.lineWidth = 0.6 + rnd() * 1.5; x.beginPath(); for (let k = 0; k <= 14; k++) { const u = u0 + l * k / 14; x.lineTo(u * W, wave(y, u, a)); } x.stroke(); if (u0 + l > 1) { x.beginPath(); for (let k = 0; k <= 14; k++) { const u = u0 + l * k / 14 - 1; x.lineTo(u * W, wave(y, u, a)); } x.stroke(); } }
    for (let i = 0; i < 1500; i++) { x.fillStyle = hex(0.42); x.globalAlpha = 0.12 + rnd() * 0.2; x.fillRect(rnd() * W, rnd() * H, 3 + rnd() * 9, 0.8); }
    x.globalAlpha = 1; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 0.9, 1 / 0.45); t.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0.02 });
  }
  const putIn = (THREE, to) => (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; };
  /* the dining table: 1.5 by 0.9, its top's face at y 0.7725 as it was, a rail under it, legs that taper */
  function mkTable(THREE, g, wood, dark, w = 1.5, d = 0.9, top = 0.7725, lx = 0.66, lz = 0.36) {
    const put = putIn(THREE, g); put(board(THREE, w, d, 0.030, 0.045, 0.007, 3), wood, 0, top - 0.030, 0);
    for (const s of [-1, 1]) { put(stick(THREE, [-lx, top - 0.066, s * (lz - 0.004)], [lx, top - 0.066, s * (lz - 0.004)], 0.072, 0.02, 0.072, 0.02), dark); put(stick(THREE, [s * (lx - 0.004), top - 0.066, -lz], [s * (lx - 0.004), top - 0.066, lz], 0.02, 0.072, 0.02, 0.072, new THREE.Vector3(0, 1, 0)), dark); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) put(stick(THREE, [a * lx, 0, b * lz], [a * lx, top - 0.031, b * lz], 0.040, 0.040, 0.062, 0.062), dark);
    fuse(THREE, g);
  }
  /* a dining chair, its back toward -z: the seat's underside at y 0.4375 and its back's place and height as they were; two posts that lean, a rail, four slats */
  function mkChair(THREE, g, wood, dark) {
    const put = putIn(THREE, g); put(board(THREE, 0.425, 0.42, 0.036, 0.035, 0.010, 3), wood, 0, 0.4375, 0.004);
    for (const s of [-1, 1]) {
      put(stick(THREE, [s * 0.178, 0, -0.205], [s * 0.186, 0.47, -0.188], 0.030, 0.034, 0.034, 0.038), dark); put(stick(THREE, [s * 0.186, 0.468, -0.188], [s * 0.190, 0.985, -0.232], 0.034, 0.038, 0.028, 0.026), dark);
      put(stick(THREE, [s * 0.176, 0, 0.180], [s * 0.178, 0.440, 0.176], 0.026, 0.026, 0.038, 0.038), dark); put(stick(THREE, [s * 0.180, 0.205, -0.192], [s * 0.177, 0.205, 0.176], 0.016, 0.026, 0.016, 0.026, new THREE.Vector3(0, 1, 0)), dark);
      put(stick(THREE, [s * 0.176, 0.417, -0.17], [s * 0.176, 0.417, 0.16], 0.016, 0.042, 0.016, 0.042, new THREE.Vector3(0, 1, 0)), dark);
    }
    put(stick(THREE, [-0.179, 0.205, 0.0], [0.179, 0.205, 0.0], 0.026, 0.016, 0.026, 0.016), dark);
    put(stick(THREE, [-0.196, 0.945, -0.2285], [0.196, 0.945, -0.2285], 0.078, 0.022, 0.078, 0.022, new THREE.Vector3(0, 0.085, 1).normalize()), wood); put(stick(THREE, [-0.178, 0.585, -0.198], [0.178, 0.585, -0.198], 0.036, 0.018, 0.036, 0.018, new THREE.Vector3(0, 0.085, 1).normalize()), wood);
    for (let i = 0; i < 4; i++) put(stick(THREE, [-0.111 + i * 0.074, 0.598, -0.199], [-0.114 + i * 0.076, 0.912, -0.226], 0.036, 0.009, 0.036, 0.009), wood);
    fuse(THREE, g);
  }
  /* the telephone's table: its face at y 0.7975 as it was; a drawer toward the room with a small knob, and a shelf under it with two years of directories */
  function mkPhoneTable(THREE, g, wood, dark, brass) {
    const put = putIn(THREE, g); put(board(THREE, 0.55, 0.36, 0.022, 0.02, 0.006, 3), wood, 0, 0.7755, 0);
    for (const a of [-1, 1]) for (const b of [-1, 1]) put(stick(THREE, [a * 0.24, 0, b * 0.14], [a * 0.24, 0.776, b * 0.14], 0.026, 0.026, 0.040, 0.040), dark);
    for (const s of [-1, 1]) put(stick(THREE, [s * 0.24, 0.728, -0.14], [s * 0.24, 0.728, 0.14], 0.016, 0.092, 0.016, 0.092, new THREE.Vector3(0, 1, 0)), dark); put(stick(THREE, [-0.24, 0.728, 0.142], [0.24, 0.728, 0.142], 0.092, 0.016, 0.092, 0.016), dark);
    put(stick(THREE, [-0.232, 0.728, -0.124], [0.232, 0.728, -0.124], 0.090, 0.014, 0.090, 0.014), dark);
    put(stick(THREE, [-0.216, 0.728, -0.142], [0.216, 0.728, -0.142], 0.078, 0.020, 0.078, 0.020), wood); put(new THREE.SphereGeometry(0.0115, 14, 10), brass, 0, 0.728, -0.160); put(new THREE.CylinderGeometry(0.006, 0.008, 0.012, 12).rotateX(Math.PI / 2), brass, 0, 0.728, -0.152);
    put(board(THREE, 0.46, 0.262, 0.014, 0.006, 0.003), wood, 0, 0.235, 0);
    const page = new THREE.MeshStandardMaterial({ color: 0xb9ad86, roughness: 0.95 }), y1 = new THREE.MeshStandardMaterial({ color: 0xb58f2a, roughness: 0.7 }), wh = new THREE.MeshStandardMaterial({ color: 0x9fa6a3, roughness: 0.7 });
    const book = (m, y, h, x, r) => { const b = new THREE.Group(); b.position.set(x, y, 0.004); b.rotation.y = r; g.add(b); const p = putIn(THREE, b); p(new THREE.BoxGeometry(0.292, h - 0.004, 0.206), page, 0.002, h / 2, 0); p(board(THREE, 0.300, 0.212, 0.002, 0.003, 0.0006, 1), m, 0, h - 0.002, 0); p(board(THREE, 0.300, 0.212, 0.002, 0.003, 0.0006, 1), m, 0, 0, 0); p(new THREE.CylinderGeometry(h / 2, h / 2, 0.212, 14, 1, false, Math.PI, Math.PI).rotateX(Math.PI / 2), m, -0.147, h / 2, 0).scale.x = 0.25; };
    book(y1, 0.249, 0.052, -0.05, 0.05); book(wh, 0.301, 0.040, -0.03, -0.09);
    fuse(THREE, g);
  }
  /* THE TELEVISION, a picture tube of those years: 0.66 across, 0.52 high, its glass where the flat plane was (0.54 by 0.40), the same dark plastic. `glass` is the chapter's own screen, so
     what a scene does to it shows here; snow when it is lit (`snow` is moved a frame at a time), and the window's light in it when it is not */
  function mkTelevision(THREE, g, glass) {
    const put = putIn(THREE, g), shell = new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.5 }), trim = new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: 0.38 }), grey = new THREE.MeshStandardMaterial({ color: 0x55565c, roughness: 0.5 }), rod = new THREE.MeshStandardMaterial({ color: 0xb4b8bc, roughness: 0.3, metalness: 0.5 });
    const box = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, e = h / 2; s.moveTo(-a + r, -e); s.lineTo(a - r, -e); s.quadraticCurveTo(a, -e, a, -e + r); s.lineTo(a, e - r); s.quadraticCurveTo(a, e, a - r, e); s.lineTo(-a + r, e); s.quadraticCurveTo(-a, e, -a, e - r); s.lineTo(-a, -e + r); s.quadraticCurveTo(-a, -e, -a + r, -e); return s; };
    const hole = new THREE.Path(); { const a = 0.268, e = 0.198, r = 0.03, y = 0.036; hole.moveTo(-a + r, y - e); hole.lineTo(a - r, y - e); hole.quadraticCurveTo(a + 0.004, y - e, a, y - e + r); hole.lineTo(a, y + e - r); hole.quadraticCurveTo(a + 0.004, y + e, a - r, y + e); hole.lineTo(-a + r, y + e); hole.quadraticCurveTo(-a - 0.004, y + e, -a, y + e - r); hole.lineTo(-a, y - e + r); hole.quadraticCurveTo(-a - 0.004, y - e, -a + r, y - e); }
    const face = box(0.66, 0.508, 0.022); face.holes.push(hole); put(new THREE.ExtrudeGeometry(face, { depth: 0.150, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelOffset: -0.008, bevelSegments: 3, curveSegments: 6 }), shell, 0, 0.262, -0.022);      // the front frame, standing on two feet
    // the back of the tube: narrower and lower with each step
    { const R = [[-0.022, 0.648, 0.496, 0.262], [-0.10, 0.640, 0.482, 0.262], [-0.20, 0.52, 0.40, 0.245], [-0.29, 0.40, 0.31, 0.225], [-0.368, 0.34, 0.26, 0.215]], P = [], I = [], m = 28; for (const [z, w, h, y] of R) for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 7) + Math.pow(Math.abs(s), 7), -1 / 7); P.push(c * k * w / 2, y + s * k * h / 2, z); }
      for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < m; i++) { const a = r * m + i, b = r * m + (i + 1) % m; I.push(a, b, a + m, b, b + m, a + m); } const e = P.length / 3; P.push(0, 0.215, -0.368); for (let i = 0; i < m; i++) I.push(e, (R.length - 1) * m + i, (R.length - 1) * m + (i + 1) % m); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); const f = q.toNonIndexed(); f.computeVertexNormals(); f.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(f.attributes.position.count * 2), 2)); put(f, shell); }
    for (const s of [-1, 1]) put(board(THREE, 0.05, 0.14, 0.012, 0.006, 0.002), trim, s * 0.24, 0, 0.02);
    // the funnel down to the glass, and the glass: round in both ways, its corners behind the frame
    { const n = 24, q = new THREE.PlaneGeometry(0.556, 0.416, n, n), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 0.278, y = p.getY(i) / 0.208; p.setZ(i, 0.019 * (1 - x * x * 0.55) * (1 - y * y * 0.55) - 0.019); } q.computeVertexNormals(); const o = put(q, glass, 0, 0.298, 0.122); o.castShadow = false;
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), a = x.createLinearGradient(20, 10, 92, 100); a.addColorStop(0, 'rgba(200,214,232,0.55)'); a.addColorStop(0.5, 'rgba(170,186,208,0.16)'); a.addColorStop(1, 'rgba(160,176,200,0)'); x.fillStyle = a; x.beginPath(); x.moveTo(18, 14); x.quadraticCurveTo(40, 9, 60, 12); x.quadraticCurveTo(56, 46, 50, 82); x.quadraticCurveTo(34, 88, 20, 92); x.quadraticCurveTo(14, 50, 18, 14); x.fill(); x.clearRect(37, 6, 3, 92); x.clearRect(10, 46, 56, 2); const r = x.createRadialGradient(64, 64, 50, 64, 64, 92); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(120,136,160,0.16)'); x.fillStyle = r; x.fillRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const sh = put(q.clone(), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.34, depthWrite: false, fog: false }), 0, 0.298, 0.1235); sh.castShadow = sh.receiveShadow = false; }
    // the strip under it: the speaker's slots, five buttons, the lamp
    for (let i = 0; i < 15; i++) put(new THREE.BoxGeometry(0.0085, 0.022, 0.003), trim, -0.272 + i * 0.0145, 0.043, 0.1362); for (let i = 0; i < 5; i++) put(board(THREE, 0.017, 0.007, 0.004, 0.002, 0.0012, 1).rotateX(Math.PI / 2), grey, 0.062 + i * 0.026, 0.043, 0.1355); put(new THREE.CylinderGeometry(0.0115, 0.0115, 0.006, 20).rotateX(Math.PI / 2), grey, 0.236, 0.043, 0.138);
    put(new THREE.SphereGeometry(0.0028, 8, 6), new THREE.MeshBasicMaterial({ color: 0x5a1410 }), 0.262, 0.043, 0.1375);
    // the aerial on top: a weighted foot, two rods pulled out unevenly
    put(turned(THREE, [[0, 0], [0.052, 0], [0.052, 0], [0.054, 0.008], [0.046, 0.022], [0.022, 0.030], [0, 0.031]], 26, 2), trim, -0.05, 0.522, -0.03);
    for (const [x, y, z] of [[-0.31, 0.92, -0.06], [0.16, 0.97, -0.05]]) { const a = [-0.05 + (x + 0.05) * 0.03, 0.545, -0.03], m = [-0.05 + (x + 0.05) * 0.52, 0.545 + (y - 0.545) * 0.52, -0.03 + (z + 0.03) * 0.52]; put(stick(THREE, a, m, 0.0062, 0.0062), rod); put(stick(THREE, m, [x, y, z], 0.0040, 0.0040), rod); put(new THREE.SphereGeometry(0.005, 8, 6), rod, x, y, z); }
    // snow, for when a scene lights it
    const c = document.createElement('canvas'); c.width = 192; c.height = 144; const x = c.getContext('2d'), d = x.createImageData(192, 144); let sd = 5; for (let i = 0; i < d.data.length; i += 4) { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; const row = Math.floor(i / 4 / 192), v = Math.pow(sd / 4294967296, 0.75) * 255 * (row % 2 ? 1 : 0.74); d.data[i] = v * 0.96; d.data[i + 1] = v; d.data[i + 2] = Math.min(255, v * 1.06); d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    const snow = new THREE.CanvasTexture(c); snow.colorSpace = THREE.SRGBColorSpace; snow.wrapS = snow.wrapT = THREE.RepeatWrapping; snow.magFilter = THREE.LinearFilter; glass.map = snow; glass.needsUpdate = true; fuse(THREE, g); return snow;
  }
  /* what the television stands on: 1.1 long, 0.42 high, 0.5 deep, its doors to the room (+x here): a top that stands out, two sliding doors with their finger holes, an open place for the tape player */
  function mkConsole(THREE, g, wood, dark, brass) {
    const put = putIn(THREE, g), V = new THREE.Vector3(0, 1, 0); put(board(THREE, 1.12, 0.51, 0.024, 0.008, 0.005, 3).rotateY(Math.PI / 2), wood, 0, 0.396, 0); put(new THREE.BoxGeometry(0.44, 0.045, 1.02), dark, -0.012, 0.0225, 0);
    put(board(THREE, 1.08, 0.48, 0.018, 0.004, 0.002).rotateY(Math.PI / 2), dark, -0.004, 0.045, 0); put(new THREE.BoxGeometry(0.012, 0.335, 1.08), dark, -0.238, 0.2305, 0); for (const z of [-0.531, 0.531, 0.13]) put(new THREE.BoxGeometry(0.474, 0.334, 0.018), z === 0.13 ? dark : wood, -0.004, 0.2295, z);
    for (const [z, x] of [[-0.372, 0.226], [-0.040, 0.212]]) { put(board(THREE, 0.330, 0.322, 0.014, 0.004, 0.002).rotateX(Math.PI / 2).rotateY(Math.PI / 2), wood, x - 0.007, 0.2295, z); put(new THREE.TorusGeometry(0.014, 0.0028, 8, 22).rotateY(Math.PI / 2), brass, x + 0.0075, 0.235, z + (z < -0.2 ? 0.125 : -0.105)); put(new THREE.CircleGeometry(0.0135, 20).rotateY(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0d0906, roughness: 1 }), x + 0.0076, 0.235, z + (z < -0.2 ? 0.125 : -0.105)); }
    put(board(THREE, 0.385, 0.45, 0.014, 0.003, 0.002).rotateY(Math.PI / 2), wood, -0.008, 0.222, 0.3305); const blk = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.42 }); put(board(THREE, 0.345, 0.30, 0.078, 0.006, 0.004).rotateY(Math.PI / 2), blk, 0.03, 0.236, 0.3305); put(new THREE.BoxGeometry(0.002, 0.024, 0.165), new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.25 }), 0.1812, 0.288, 0.286); put(new THREE.PlaneGeometry(0.042, 0.012).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0d3a2c }), 0.1815, 0.256, 0.418);
    for (let i = 0; i < 5; i++) put(new THREE.BoxGeometry(0.19, 0.103 - (i % 3) * 0.002, 0.0245), new THREE.MeshStandardMaterial({ color: [0x2a2a2e, 0x3b2b2a, 0x26313a, 0x2a2a2e, 0x4a4438][i], roughness: 0.7 }), 0.08, 0.1155, 0.182 + i * 0.026);
    fuse(THREE, g);
  }
  /* A PAIR OF SLIPPERS, and a pair of white canvas school shoes: what stands by every door */
  function mkSlippers(THREE, g, col, strap) {
    const sole = new THREE.Shape(); sole.moveTo(-0.030, -0.110); sole.bezierCurveTo(-0.041, -0.06, -0.030, 0.0, -0.041, 0.052); sole.bezierCurveTo(-0.046, 0.092, -0.026, 0.126, 0.010, 0.127); sole.bezierCurveTo(0.040, 0.125, 0.047, 0.086, 0.042, 0.046); sole.bezierCurveTo(0.036, 0.0, 0.034, -0.05, 0.031, -0.106); sole.bezierCurveTo(0.024, -0.134, -0.022, -0.135, -0.030, -0.110);
    const mS = new THREE.MeshStandardMaterial({ color: col, roughness: 0.86 }), mT = new THREE.MeshStandardMaterial({ color: strap, roughness: 0.6 }), S = new THREE.ExtrudeGeometry(sole, { depth: 0.009, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelOffset: -0.003, bevelSegments: 2, curveSegments: 8 }).rotateX(-Math.PI / 2).translate(0, 0.003, 0);
    for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.set(s * 0.058, 0, s * 0.012); f.scale.x = s; f.rotation.y = s * 0.05; g.add(f); const put = putIn(THREE, f); put(S, mS); for (const [x, m] of [[-0.040, -0.030], [0.040, 0.034]]) put(sweep(THREE, [[-0.004, 0.012, -0.074], [m * 0.42, 0.036, -0.045], [m * 1.02, 0.036, -0.004], [x, 0.012, 0.030]], u => 0.0032 + 0.0042 * u, 12, 8, 0.42, new THREE.Vector3(0, 1, 0)), mT); }
  }
  function mkShoes(THREE, g) {
    const cloth = new THREE.MeshStandardMaterial({ color: 0xcfccc2, roughness: 0.92 }), rub = new THREE.MeshStandardMaterial({ color: 0xb9b5aa, roughness: 0.6 }), dark = new THREE.MeshStandardMaterial({ color: 0x2a2824, roughness: 1 }), lace = new THREE.MeshStandardMaterial({ color: 0xe2dfd6, roughness: 0.8 });
    const K = [[-0.118, 0.012, 0.046], [-0.112, 0.026, 0.062], [-0.09, 0.033, 0.068], [-0.05, 0.034, 0.066], [-0.018, 0.035, 0.068], [0.012, 0.038, 0.060], [0.045, 0.042, 0.048], [0.078, 0.042, 0.038], [0.104, 0.034, 0.030], [0.119, 0.019, 0.022], [0.124, 0.006, 0.016]], m = 14, P = [], I = [];
    K.forEach(([z, w, h]) => { for (let i = 0; i <= m; i++) { const a = Math.PI * i / m, c = Math.cos(a), s = Math.sin(a); P.push(w * Math.sign(c) * Math.pow(Math.abs(c), 0.62), 0.010 + (h - 0.010) * Math.pow(s, 0.72), z); } }); for (let r = 0; r < K.length - 1; r++) for (let i = 0; i < m; i++) { const a = r * (m + 1) + i; I.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); }
    const up = new THREE.BufferGeometry(); up.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); up.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); up.setIndex(I); up.computeVertexNormals();
    const o = new THREE.Shape(); K.forEach(([z, w], i) => (i ? o.lineTo(w + 0.002, z) : o.moveTo(w + 0.002, z))); [...K].reverse().forEach(([z, w]) => o.lineTo(-w - 0.002, z)); o.closePath(); const sole = new THREE.ExtrudeGeometry(o, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelOffset: 0, bevelSegments: 1 }).rotateX(-Math.PI / 2).translate(0, 0.002, 0).scale(1, 1, -1); { const x = sole.index; const q = sole.attributes.position; if (!x) { const a = q.array; for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t; } } sole.computeVertexNormals(); }
    for (const s of [-1, 1]) { const f = new THREE.Group(); f.position.set(s * 0.055, 0, s * 0.01); f.rotation.y = s * 0.06; g.add(f); const put = putIn(THREE, f); put(up, cloth); put(sole, rub); const mouth = put(new THREE.SphereGeometry(1, 20, 10), dark, 0, 0.0635, -0.062); mouth.scale.set(0.0225, 0.0075, 0.043); const rim = put(new THREE.TorusGeometry(1, 0.10, 6, 28).rotateX(Math.PI / 2), cloth, 0, 0.0655, -0.062); rim.scale.set(0.0245, 0.020, 0.0455); const cap = put(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), rub, 0, 0.012, 0.093); cap.scale.set(0.0385, 0.0225, 0.032);
      for (let i = 0; i < 4; i++) put(stick(THREE, [-0.017, 0.0655 - i * 0.0052, -0.004 + i * 0.0145], [0.017, 0.0655 - i * 0.0052, 0.002 + i * 0.0145], 0.0046, 0.0016, 0.0046, 0.0016, new THREE.Vector3(0, 1, 0)), lace); }
  }
  /* the rack by the door: 0.7 long, 0.34 high, 0.26 deep as the block was: two sides, two shelves of slats, and what a boy and his mother take off when they come in */
  function mkRack(THREE, g, wood, dark) {
    const put = putIn(THREE, g), V = new THREE.Vector3(0, 1, 0); for (const s of [-1, 1]) { put(board(THREE, 0.34, 0.26, 0.018, 0.012, 0.003).rotateZ(Math.PI / 2), dark, s * 0.35 - (s > 0 ? 0 : -0.018), 0.17, 0); }
    for (const y of [0.075, 0.262]) for (let i = 0; i < 5; i++) put(stick(THREE, [-0.334, y, -0.102 + i * 0.051], [0.334, y, -0.102 + i * 0.051], 0.012, 0.034, 0.012, 0.034), wood);
    const at = (x, y, z, r, f) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = r; g.add(q); f(q); };
    at(-0.205, 0.268, -0.004, Math.PI + 0.04, q => mkShoes(THREE, q)); at(0.02, 0.268, 0.002, Math.PI - 0.06, q => mkSlippers(THREE, q, 0x3a4658, 0x1f2a3c)); at(0.235, 0.268, -0.004, Math.PI + 0.08, q => mkSlippers(THREE, q, 0x8a4a44, 0x5c2b2a));
    at(-0.16, 0.081, 0.0, Math.PI - 0.05, q => mkSlippers(THREE, q, 0x6b6a5e, 0x33322c)); at(0.12, 0.081, 0.004, Math.PI + 0.07, q => mkShoes(THREE, q));
    fuse(THREE, g);
  }
  function makeTerrazzo4(cnv) {
    const s = 512, [c, ctx] = cnv(s);
    ctx.fillStyle = '#7d766b'; ctx.fillRect(0, 0, s, s);
    const chips = ['#a49c8e', '#cdc5b4', '#57524a', '#b8a890', '#8d9188'];
    for (let i = 0; i < 3600; i++) {
      ctx.fillStyle = chips[(Math.random() * chips.length) | 0];
      ctx.globalAlpha = 0.5 + Math.random() * 0.5;
      const r = 1 + Math.random() * 3.4;
      ctx.beginPath();
      ctx.ellipse(Math.random() * s, Math.random() * s, r, r * (0.5 + Math.random()),
                  Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return finishTex(c);
  }
  function makeMark4(cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    ctx.fillStyle = '#dffaf4';
    ctx.shadowColor = 'rgba(99,214,200,0.95)';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.moveTo(s * 0.5 - s * 0.075, s * 0.16);
    ctx.lineTo(s * 0.5 + s * 0.075, s * 0.16);
    ctx.lineTo(s * 0.5 + s * 0.045, s * 0.60);
    ctx.lineTo(s * 0.5 - s * 0.045, s * 0.60);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.arc(s * 0.5, s * 0.76, s * 0.072, 0, Math.PI * 2);
    ctx.fill();
    return finishTex(c);
  }
  let _THREE = null;
  function finishTex(canvas) {
    const t = new _THREE.CanvasTexture(canvas);
    t.colorSpace = _THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = _THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }

  /* ====================================================================== */
  /* THE SCENES                                                             */
  /* ====================================================================== */
  /* (v35.0) How far a page is from a wide one: nothing at all where it is wider than it is tall (every shot there is what it was, to the bit), all of it on a phone held
     upright, which sees the middle third of a shot: what a shot needs and a phone loses at its sides is brought in by this much. */
  const narrowOf = api => { const k = Math.min(1, Math.max(0, (1 - api.camera.aspect) / 0.35)); return k * k * (3 - 2 * k); };
  /* Where the camera lives in this flat, in one place, so six scenes agree: */
  const EYE = 1.62;                                  // standing
  const SEATED = 1.18;                               // on the dining chair
  const ATTABLE = { x: 1.3, y: SEATED, z: 0.55 };    // seated, facing the window
  const MIDROOM = { x: 0.1, y: EYE, z: 0.9 };
  const SOFAPT = { x: 2.35, y: EYE, z: 1.15 };      // standing at the sofa
  const LYING = { x: 2.55, y: 0.72, z: 1.15 };      // head on the sofa arm
  const PHONEPT = { x: -0.4, y: EYE, z: 1.55 };     // a step off the phone table —
                                                    // close enough to hold the
                                                    // handset, far enough that the
                                                    // phone can actually be SEEN
  /* the sit-down, shared by every scene that begins at the chair: the same
     two seconds, so the player always sees themselves sit before the
     thinking goes wherever it goes */
  function sitDown(api, s) {
    const { tr, camTo, yawTo, pitchTo, sfx, faceFrom, smoothK } = api;
    const start = { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z };
    camTo(0, 1.8, start, ATTABLE, smoothK);
    yawTo(0, 1.8, s.yawRot, 0, smoothK);          // facing -z: the window
    pitchTo(0, 1.8, s.pitchX, -0.06, smoothK);
    sfx(1.1, 'sitdown', 0.8);
    tr(1.8, 2.4, () => {}, api.rawK);             // the settle
  }

  /* --------------------------------------------------------- THE OPENING --
     Keys in a lock at dusk. The door opens on a dark flat, the lights come
     on, and the room is fine — which is the point. The film's one job is to
     make "home, lit, ordinary" feel like held breath.                     */
  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot, armR } = api;

    const OUTSIDE = { x: stage.DOORM.x + 0.55, y: EYE, z: stage.R.zNear + 1.15 };
    const INDOOR = { x: stage.DOORM.x + 0.35, y: EYE, z: stage.R.zNear - 0.75 };
    const BYTABLE = { x: 0.15, y: EYE, z: 0.75 };

    step(0, () => {
      armR.visible = false;
      ghostOpacity(0);
      stage.ceilLight.intensity = 0;        // the flat is dark; he is not home yet
      stage.lampLight.intensity = 0;
      stage.doorMain.rotation.y = 0;
      duck('v4room', 0.4); duck('clock', 0); duck('fan', 0);
    });

    // the door from outside, the room and window from inside — every yaw
    // below is faceFrom'd at a named thing (the v4.6 law: derived, never
    // guessed; the first draft faced the parapet and filmed the sky)
    const DOORAT = { x: stage.DOORM.x, z: stage.R.zNear };
    const Y_OUT = faceFrom(OUTSIDE.x, OUTSIDE.z, DOORAT.x, DOORAT.z);
    const Y_ROOM = faceFrom(INDOOR.x, INDOOR.z, 0.6, 0.2);       // the room's middle
    const Y_TABLE = faceFrom(BYTABLE.x, BYTABLE.z, stage.TABLE.x, stage.TABLE.z);
    const Y_WIN = faceFrom(BYTABLE.x, BYTABLE.z, stage.WIN.x, -stage.R.z);

    // 0–4.5 black. Keys, and the day's last light when it lifts.
    sfx(0.5, 'doorkeys', 0.85);
    sfx(1.2, 'v4wake1');
    camTo(0, 0.1, OUTSIDE, OUTSIDE);
    yawTo(0, 0.1, Y_OUT, Y_OUT);
    pitchTo(0, 0.1, 0.02, 0.02);
    fade(4.2, 6.4, 1, 0);

    // 6–9.5 the common corridor at dusk: the door, the last light behind him
    camTo(6.0, 9.0, OUTSIDE, { x: OUTSIDE.x, y: EYE, z: OUTSIDE.z - 0.35 }, smoothK);
    sfx(7.8, 'doorcreak', 0.7);
    tr(7.8, 9.6, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * k; }, smoothK);

    // 9.5–13 through the door into the dark flat
    camTo(9.4, 12.4, { x: OUTSIDE.x, y: EYE, z: OUTSIDE.z - 0.35 }, INDOOR, smoothK);
    yawTo(9.4, 12.4, Y_OUT, Y_ROOM, smoothK);
    sfx(11.6, 'doorcreak', 0.4);
    tr(11.6, 13.0, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * (1 - k); }, smoothK);

    // 13–16 the switch. The room arrives all at once, warm.
    sfx(13.3, 'switch4', 0.9);
    tr(13.3, 14.1, k => {
      stage.ceilLight.intensity = 3.2 * k;
      stage.lampLight.intensity = 1.7 * k;
    }, rawK);
    step(13.4, () => { duck('v4room', 1); duck('clock', 1); duck('fan', 1); });
    sfx(14.6, 'v4wake2');

    // 16–23 a slow look across his own living room, ending on the table
    yawTo(16.0, 22.6, Y_ROOM, Y_TABLE, smoothK);
    camTo(16.0, 22.6, INDOOR, BYTABLE, smoothK);
    pitchTo(16.0, 22.6, 0.02, -0.02, smoothK);

    // 23–29 the window: the block opposite, its windows coming on
    yawTo(23.0, 26.0, Y_TABLE, Y_WIN, smoothK);
    tr(23.5, 28.0, k => { stage.lateMat.opacity = k; }, smoothK);
    sfx(24.0, 'v4wake3');
    tr(26.0, 29.4, () => {}, rawK);               // the held beat

    // 29.5–32 down, and out
    fade(29.6, 32.0, 0, 1);
    step(32.0, () => { armR.visible = true; });

    c.endFade = 1;
    c.keepFade = true;
  }

  /* ----------------------------------------------- A · CONNECT THE LOCATIONS
     The flashbacks. He sits, closes his eyes, and the film goes where he
     goes: three memories on three black stages, each lit its own wrong
     colour, each ending a beat before he is ready to leave it. The realise
     line lands on the third, and the drum stops mid-strike.              */
  function scThink(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    const M1 = { x: -41.6, y: 1.28, z: 1.9 };     // in the void deck memory
    const M2 = { x: -38.6, y: 1.05, z: -12.6 };   // at the foot of the bed
    const M3 = { x: -39.71, y: 1.30, z: -30.4 };  // before the wrong-way chair

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    sitDown(api, s);

    // 2.5–5.5 stillness at the table; the room hushes around him
    sfx(3.0, 'v4sit', 0.95);
    tr(3.0, 5.5, k => {
      duck('v4room', 1 - 0.85 * k); duck('clock', 1 - 0.9 * k);
      duck('fan', 1 - 0.9 * k);
    }, rawK);
    step(5.2, () => { stage.setFogDensity(0.0016); stage.memRoot.visible = true; });

    // 5.5–14 MEMORY ONE · the void deck. Ember light, the burner, the dark.
    sfx(5.5, 'memwash', 0.8);
    fade(5.5, 6.1, 0, 1);
    step(6.1, () => { stage.mem1Light.intensity = 3.0; });
    fade(6.2, 7.0, 1, 0);
    sfx(6.3, 'mem1', 0.9);
    const M1A = { x: M1.x - 0.9, y: M1.y, z: M1.z + 1.4 };
    const M1B = { x: M1.x + 0.5, y: M1.y - 0.1, z: M1.z - 1.2 };
    camTo(6.2, 13.6, M1A, M1B, smoothK);
    // the drum sits at world (-40.0, 0.2); both ends of the push face it
    yawTo(6.2, 13.6, faceFrom(M1A.x, M1A.z, -40.0, 0.2),
                     faceFrom(M1B.x, M1B.z, -40.0, 0.2), smoothK);
    pitchTo(6.2, 13.6, -0.05, -0.16, smoothK);
    tr(6.2, 13.6, (k, t2) => {
      stage.mem1Light.intensity = 3.0 * (0.85 + Math.sin(t2 * 7.1) * 0.1 + Math.sin(t2 * 2.3) * 0.08);
    }, rawK);
    sfx(8.0, 'v4thinkA1');

    // 14–23 MEMORY TWO · the bedroom. Cold blue, the fan's sweep, the gap.
    sfx(13.6, 'memwash', 0.8);
    fade(13.6, 14.2, 0, 1);
    step(14.2, () => {
      stage.mem1Light.intensity = 0;
      stage.mem2Light.intensity = 5.5;
      stage.m2Blade.visible = true;
    });
    fade(14.3, 15.1, 1, 0);
    sfx(14.4, 'mem2', 0.9);
    const M2A = { x: M2.x + 1.1, y: M2.y, z: M2.z + 0.4 };
    const M2B = { x: M2.x - 0.3, y: M2.y - 0.15, z: M2.z - 1.1 };
    camTo(14.3, 22.6, M2A, M2B, smoothK);
    // the GAP is at world (-40.87, -14); the slide keeps it framed
    yawTo(14.3, 22.6, faceFrom(M2A.x, M2A.z, -40.87, -14),
                      faceFrom(M2B.x, M2B.z, -40.87, -14), smoothK);
    pitchTo(14.3, 22.6, -0.10, -0.34, smoothK);
    tr(14.3, 22.6, (k, t2) => {
      stage.m2Blade.rotation.y = t2 * 2.2;        // the sweep across the light
      const f = stage.mem2.userData.fan;          // and the fan itself, turning
      if (f) f.rotation.y = t2 * 5.0;
    }, rawK);
    sfx(17.0, 'v4thinkA2');

    // 23–33.5 MEMORY THREE · one red chair in white light, facing him.
    sfx(22.6, 'memwash', 0.8);
    fade(22.6, 23.2, 0, 1);
    step(23.2, () => {
      stage.mem2Light.intensity = 0;
      stage.m2Blade.visible = false;
      stage.mem3Light.intensity = 6.5;
      stage.mem3Wash.intensity = 1.6;
    });
    fade(23.3, 24.0, 1, 0);
    sfx(23.4, 'mem3', 0.95);
    camTo(23.3, 34.9, { x: M3.x, y: M3.y, z: M3.z + 0.2 },
                      { x: M3.x, y: M3.y - 0.08, z: M3.z + 1.55 }, smoothK);
    // dead on: the wrong-way chair at world (-39.71, -28), facing him out
    // of the row that faces the altar — chapter 3's whole image, replayed
    yawTo(23.3, 34.9, faceFrom(M3.x, M3.z + 0.2, -39.71, -28),
                      faceFrom(M3.x, M3.z + 1.55, -39.71, -28), smoothK);
    pitchTo(23.3, 34.9, -0.08, -0.14, smoothK);
    sfx(25.0, 'v4thinkA3');           // 9.87 s measured: it OWNS the shot

    // 35 the drum stops MID-STRIKE, and the memory goes with it
    step(35.0, () => {
      stage.mem3Light.intensity = 0;
      stage.mem3Wash.intensity = 0;
    });
    fade(34.9, 35.4, 0, 1);
    sfx(35.05, 'boom');

    // 36.4–41.4 back at the table, evening, his own hands. The room returns.
    step(36.4, () => { stage.setFogDensity(0.010); stage.memRoot.visible = false; });
    fade(36.4, 37.6, 1, 0);
    camTo(36.4, 41.4, ATTABLE, ATTABLE);
    yawTo(36.4, 41.4, 0, 0);
    pitchTo(36.4, 39.4, -0.06, -0.18, smoothK);   // down, at the table edge
    tr(36.4, 39.9, k => {
      duck('v4room', 0.15 + 0.85 * k); duck('clock', 0.1 + 0.9 * k);
      duck('fan', 0.1 + 0.9 * k);
    }, rawK);
    sfx(38.6, 'chime', 0.5);
    tr(41.4, 43.0, () => {}, rawK);
    fade(43.0, 46.5, 0, 1);
    step(46.4, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- B · IGNORE AND SLEEP
     He gives up on thinking, takes the sofa, and the flat lets him drift
     off — then hands him back at three in the morning with the clock gone
     and the kitchen doorway open. Nothing touches him. Nothing needs to. */
  function scSleep(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // 0–3.5 he pushes off toward the sofa
    camTo(0, 2.6, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, SOFAPT, smoothK);
    yawTo(0, 2.6, s.yawRot, Math.PI / 2, smoothK);
    pitchTo(0, 2.6, s.pitchX, 0, smoothK);
    sfx(1.0, 'v4tired');

    // 3.5–7 down onto it, on his back, the fan overhead
    sfx(4.6, 'sofacreak', 0.85);
    camTo(4.4, 6.4, SOFAPT, LYING, smoothK);
    /* (v35.0) on a phone he lies with his face turned a little into the room: straight up, the lamp was cut by the edge and the fan was not there */
    const N = narrowOf(api), UP = 0.95 - 0.15 * N, Y_LIE = Math.PI / 2 - 0.65 * N;
    pitchTo(4.4, 6.4, 0, UP, smoothK);            // face up
    yawTo(4.4, 6.4, Math.PI / 2, Y_LIE, smoothK);

    // 7–12 the lights go, one by one, and the clock walks him down into sleep
    tr(7.0, 9.0, k => { stage.lampLight.intensity = 1.7 * (1 - k); }, smoothK);
    tr(8.5, 10.5, k => { stage.ceilLight.intensity = 3.2 * (1 - k); }, smoothK);
    // the dusk itself has died while he slept: by 3 a.m. the window gives
    // almost nothing, and the doorway needs every bit of that dark
    tr(8.5, 12.0, k => {
      stage.duskFill.intensity = 0.5 * (1 - 0.85 * k);
      stage.outLight.intensity = 0.9 * (1 - 0.85 * k);
    }, smoothK);
    tr(8.0, 12.0, k => {
      duck('v4room', 1 - 0.9 * k); duck('fan', 1 - 0.8 * k);
    }, rawK);
    fade(9.5, 12.5, 0, 1);

    // 12.5–16.5 black, the clock alone, and then not even that
    step(14.6, () => { duck('clock', 0); });
    sfx(15.2, 'nightsilence', 0.9);

    // 16.5–21 three a.m. Same ceiling, wrong light, no clock.
    fade(16.5, 18.5, 1, 0);
    sfx(18.0, 'v4wake3am', 1);
    camTo(16.5, 21.0, LYING, LYING);
    pitchTo(16.5, 21.0, UP, UP);
    yawTo(16.5, 21.0, Y_LIE, Y_LIE);

    /* 21–29.5 the head turns. The kitchen doorway is a black he can feel —
       and NOTHING shows in it. What there is instead (v4.91, Chad's call:
       she is never seen): slippered footsteps crossing the kitchen tiles,
       and a chair leg dragged one hand-span over terrazzo, in a flat with
       one person in it. He watches an empty doorway while the sounds move. */
    const TO_KITCH = faceFrom(LYING.x, LYING.z, -stage.R.x, stage.KDOOR.z);
    pitchTo(21.0, 24.5, UP, 0.10, smoothK);
    yawTo(21.0, 24.5, Y_LIE, TO_KITCH, smoothK);
    sfx(24.0, 'heart', 0.55);
    sfx(24.6, 'hallsteps', 0.75);              // in the kitchen. Slippers. Hers.
    sfx(27.6, 'chair', 0.8);                   // a chair moves where no one is

    // 29.5–33 he sits up hard; the lamp crawls back on; the room is empty
    sfx(29.5, 'boom');
    camTo(29.5, 30.6, LYING, { x: SOFAPT.x, y: 1.25, z: SOFAPT.z }, rawK);
    pitchTo(29.5, 30.6, 0.10, -0.05, rawK);
    tr(29.7, 31.2, (k, t2) => {
      stage.lampLight.intensity = 1.7 * k * (0.6 + Math.abs(Math.sin(t2 * 23)) * 0.4);
    }, rawK);
    sfx(29.9, 'lightbuzz', 0.6);
    sfx(31.4, 'breath', 0.8);
    tr(31.5, 34.0, () => {}, rawK);
    fade(34.0, 37.5, 0, 1);
    step(37.5, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- C · PROVOKE THE PRESENCE
     He stands up and dares it — and the flat answers with everything it
     has, in order, and then stops all at once, which is worse. The phone
     rings by itself; when the silence comes, the handset is off the hook.
     He never sees her. He is not given even that much.                   */
  function scProvoke(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot } = api;
    const CENTRE = { x: 0.2, y: EYE, z: 0.5 };
    const TO_PHONE = faceFrom(CENTRE.x, CENTRE.z, -0.4, stage.R.zNear - 0.3);
    const TO_TV = faceFrom(CENTRE.x, CENTRE.z, -2.8, 0.4);
    const nz = t2 => Math.abs(Math.sin(t2 * 91.7) * 43758.5) % 1;   // deterministic static

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // 0–3 up from the chair, hard — the chair legs bark on the terrazzo
    sfx(0.4, 'sitdown', 1);
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, CENTRE, smoothK);
    yawTo(0, 2.2, s.yawRot, 0.2, smoothK);
    pitchTo(0, 2.2, s.pitchX, 0.02, smoothK);

    // 3–8 the shout, thrown at the whole flat
    sfx(2.6, 'v4taunt');
    tr(2.6, 3.4, k => { camera.rotation.z = 0.02 * Math.sin(k * Math.PI); }, rawK);

    // 8–11 the answer is silence: everything ducks to nothing at once
    tr(8.0, 8.6, k => {
      duck('v4room', 1 - k); duck('clock', 1 - k); duck('fan', 1 - k);
    }, rawK);
    tr(8.6, 11.0, () => {}, rawK);                // three seconds of nothing

    // 11–13.5 the ceiling light stutters
    sfx(11.0, 'lightbuzz', 0.9);
    tr(11.0, 13.4, (k, t2) => {
      stage.ceilLight.intensity = 3.2 * (nz(t2 * 3.1) > 0.42 ? 1 : 0.22);
    }, rawK);

    // 13.5–17 the TV snaps itself on to static, strobing the room
    sfx(13.5, 'tvstatic', 0.95);
    tr(13.5, 24.0, (k, t2) => {
      const n = nz(t2);
      stage.tvScreen.material.color.setScalar(0.25 + n * 0.6);
      stage.tvLight.intensity = 2.2 + n * 2.4;
    }, rawK);
    yawTo(13.6, 15.0, 0.2, TO_TV, smoothK);       // he whips to the screen

    // 17–21.5 the phone rings by itself, and he whips the other way
    sfx(17.0, 'phonebell', 1);
    yawTo(17.2, 18.4, TO_TV, TO_PHONE, smoothK);
    pitchTo(17.2, 18.4, 0.02, -0.30, smoothK);    // down: the phone, not the clock
    camTo(17.2, 19.4, CENTRE, { x: 0.0, y: EYE, z: 1.1 }, smoothK);
    /* v5.24: the cloth beat is gone with the curtains (Chad removed them
       from this window). The BOOM was always the punctuation under it and
       it still lands here on its own. */
    sfx(22.5, 'boom');

    // 24–28 everything at once: heart, strobe, the room pushing him —
    // and her leitmotif NEVER plays in this chapter (v4.91)
    sfx(24.8, 'heart', 0.8);
    tr(24.0, 28.0, (k, t2) => {
      camera.rotation.z = 0.05 * Math.sin(t2 * 9) * k;
    }, rawK);
    camTo(24.0, 28.0, { x: 0.0, y: EYE, z: 1.1 }, { x: 1.6, y: EYE - 0.1, z: 1.0 }, smoothK);
    /* (v35.0) on a phone he keeps his eyes on it as he goes: a look that never turned left the telephone behind and held a bare wall for seven seconds */
    const N = narrowOf(api), TO_PHONE2 = TO_PHONE + (faceFrom(1.6, 1.0, -0.4, stage.R.zNear - 0.3) + 0.10 - TO_PHONE) * N;
    if (N) yawTo(24.0, 28.0, TO_PHONE, TO_PHONE2, smoothK);

    // 28 IT ALL STOPS. Dead. The cut is the scare.
    step(28.0, () => {
      stage.tvLight.intensity = 0;
      stage.tvScreen.material.color.setHex(0x0a0c0e);
      stage.ceilLight.intensity = 0.9;            // dim, steady, wrong
    });
    tr(28.0, 30.0, () => { camera.rotation.z = 0; }, rawK);

    // 30–35 in the silence, a dial tone: the handset hangs off its cord
    step(30.0, () => {
      stage.handset.position.set(0.10, -0.36, -0.235);      // (v35.0: hanging, from its own cord, over the table's front edge)
      stage.handset.rotation.set(Math.PI / 2 - 0.05, 0, 0.5);
    });
    tr(30.0, 38.0, (k, t2) => {
      stage.handset.position.x = 0.10 + Math.sin(t2 * 1.7) * 0.025;
      stage.handset.rotation.y = Math.sin(t2 * 1.7) * 0.07; stage.handset.rotation.z = 0.5 + Math.sin(t2 * 0.9) * 0.3;
    }, rawK);
    sfx(30.2, 'dialtone', 0.55);
    camTo(30.2, 33.0, { x: 1.6, y: EYE - 0.1, z: 1.0 }, { x: 0.3, y: 1.3, z: 1.6 }, smoothK);
    yawTo(30.2, 33.0, TO_PHONE2, faceFrom(0.3, 1.6, -0.4, stage.R.zNear - 0.3), smoothK);
    pitchTo(30.2, 33.0, -0.30, -0.42, smoothK);   // on the hanging handset
    sfx(33.5, 'v4regret', 1);
    tr(36.0, 38.0, () => {}, rawK);
    fade(38.0, 43.0, 0, 1);
    step(42.9, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------------- D · ASK FOR HELP AGAIN
     The best answer is a boy dialing a number he has known his whole life.
     Ma answers on the second ring. The scene is her voice in a quiet room,
     and the promise that carries chapter 5: tomorrow, the tang-ki comes to
     the house. He hangs up and the flat is 10 percent warmer.            */
  /* (v35.0) the receiver between its cradle and where he holds it, `k` of the way, in the hands' own scene (its lens 52 degrees where the world's is wider: the same place in the picture,
     so nothing jumps as it leaves the cradle or lies down on it). It comes straight at the lens and turns on the way: it never stands over the telephone. */
  function receiverTaken(api, ear) {
    const { THREE, camera, stage } = api, H = stage.handset, held = ear ? api.handsRoot : api.armR, wide = Math.tan(camera.fov * Math.PI / 360) / Math.tan(Math.PI * 26 / 180);
    const up = new THREE.Vector3(0.35, 0.80, 0.48).normalize(), face = new THREE.Vector3(-0.45, 0.1, 0.9); face.addScaledVector(up, -face.dot(up)).normalize().negate();
    const atEar = new THREE.Vector3(0.062, -0.082, -0.33).addScaledVector(up, 0.082), qEar = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(face.clone().cross(up), face, up));
    const inHand = new THREE.Vector3(0.02, -0.03, -0.12), qHand = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.85, 0, 0.85)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI));
    const p0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), p1 = new THREE.Vector3(), q1 = new THREE.Quaternion(), qc = new THREE.Quaternion();
    return (k) => {
      if (H.parent !== held) return;             // (on its cradle: a track that is over is still run every frame)
      camera.updateWorldMatrix(true, false); stage.phone.updateWorldMatrix(true, false); held.updateWorldMatrix(true, false);
      p0.copy(stage.HANDSET_HOME.pos); stage.phone.localToWorld(p0); camera.worldToLocal(p0); p0.z *= wide;
      stage.phone.getWorldQuaternion(q0); q0.premultiply(camera.getWorldQuaternion(qc).invert()); held.getWorldQuaternion(qc);
      if (ear) { p1.copy(atEar); q1.copy(qEar); } else { held.localToWorld(p1.copy(inHand)); q1.copy(qc).multiply(qHand); }
      H.position.lerpVectors(p0, p1, k); H.quaternion.slerpQuaternions(q0, q1, k * k * (3 - 2 * k));
      held.worldToLocal(H.position); H.quaternion.premultiply(qc.invert());      // (his hands' own sway taken off it: it leaves the cradle where the cradle is)
    };
  }
  function scCall(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot, armR, setHandCurl, rightHand } = api;
    const TO_PHONE = faceFrom(PHONEPT.x, PHONEPT.z, -0.4, stage.R.zNear - 0.24);
    const TO_WIN = faceFrom(PHONEPT.x, PHONEPT.z, -0.4, -stage.R.z);
    const TO_HALL = faceFrom(PHONEPT.x, PHONEPT.z, 2.05, stage.R.zNear + 0.8);

    step(0, () => { ghostOpacity(0); });
    // 0–3.5 up, and across the room to the phone table
    camTo(0, 3.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, PHONEPT, smoothK);
    yawTo(0, 3.0, s.yawRot, TO_PHONE, smoothK);
    pitchTo(0, 3.0, s.pitchX, -0.62, smoothK);    // down at the phone — from a
                                                  // metre back it sits low

    // 3.5–12.5 pickup, dial tone, seven beeps, and the ring
    sfx(3.6, 'phonepick', 0.9);
    /* v5.30 — THE HANDSET IS IN HIS HAND. Chad: "the phone is not held
       properly in his hand". It was not held at all: v4.91 parented it to
       handsRoot at a fixed offset, which put it near where a raised hand
       would be while the hand itself stayed on the phone base — rendered,
       the receiver hung at the edge of frame on its own. Now it is a child
       of the RIGHT ARM at a palm offset (chapter 1's note prop is the
       precedent — armR.add(noteProp) at (0.012, -0.052, -0.148)), so it
       goes wherever the hand goes, and the hand goes UP: the arm lifts to
       his ear over 0.9 s and stays there for the call. restoreWorld()'s
       layoutHands() puts the arm back; stage.restore() re-seats the
       receiver on the cradle whatever happens. */
    const ARM0 = { p: null, e: null };
    /* (v35.0) ON AN UPRIGHT PHONE THE RECEIVER RESTS AT HIS EAR, INSIDE THE PICTURE. That picture is a hand and a half wide: his hand goes up past its edge, as it always did, and took the
       receiver with it: the call was a telephone with no receiver, and one fingertip. The hand goes on as it did, wholly out of the picture; the receiver stays at the edge, where one held
       to the ear is seen from. AND ON EVERY PAGE IT IS TAKEN: off its cradle and to where he holds it in one movement, `take`; it was in his hand from one frame to the next. */
    const ear = api.camera.aspect < 0.8, take = receiverTaken(api, ear);
    step(3.7, () => {
      ARM0.p = armR.position.clone(); ARM0.e = armR.rotation.clone();
      if (ear) { handsRoot.add(stage.handset); return; }
      armR.add(stage.handset);
      /* the receiver's long axis is its local z (22.6 cm, measured). v5.30
         laid it diagonally along the fingers (1.57, 0, 0.30); v6.1 stands it
         UP in the palm — Chad: "tilted left in its place, so that the phone
         fills the gap between his thumb and index finger, in the space of
         his palm area" — the mouthpiece low in the palm, the earpiece up
         in the V of thumb and index finger. Chosen from fourteen rendered
         candidates over two rounds, not reasoned out. */
      stage.handset.position.set(0.02, -0.03, -0.12);
      stage.handset.rotation.set(0.85, 0.0, 0.85);
      stage.handset.rotateY(Math.PI);              // (v35.0: it has two ends now: the mouthpiece, where its cord goes in, low in the palm, as v6.1 chose)
    });
    tr(3.7, 4.3, k => take(k), smoothK);
    // the fingers close round it (the walking curl is a relaxed fist)
    tr(3.7, 4.3, k => { if (rightHand()) setHandCurl(rightHand(), 0.85 * k); }, smoothK);
    /* the hand at the lower right of frame, lifted toward the ear — a
       first-person hand on a call lives at the edge of the eye, not in the
       middle of it (the first pose filled the centre of frame) */
    const ARM_UP = { x: 0.22, y: -0.08, z: -0.30, rx: 1.22, ry: 0.30, rz: -0.90 };
    tr(3.7, 4.6, k => {
      if (!ARM0.p) return;
      armR.position.set(ARM0.p.x + (ARM_UP.x - ARM0.p.x) * k, ARM0.p.y + (ARM_UP.y - ARM0.p.y) * k, ARM0.p.z + (ARM_UP.z - ARM0.p.z) * k);
      armR.rotation.set(ARM0.e.x + (ARM_UP.rx - ARM0.e.x) * k, ARM0.e.y + (ARM_UP.ry - ARM0.e.y) * k, ARM0.e.z + (ARM_UP.rz - ARM0.e.z) * k);
    }, smoothK);
    if (ear) tr(3.75, 4.9, k => { armR.position.x += 0.34 * k; }, smoothK);      // (v35.0) with the receiver to the edge and past it, all of it (laid on the lift above, which sets the place anew every frame)
    pitchTo(3.7, 4.6, -0.62, -0.40, smoothK);     // lifts a shade as the handset does
    sfx(4.3, 'dialtone', 0.5);
    sfx(5.6, 'dialbeep', 0.8);
    sfx(8.4, 'ringtone', 0.75);
    tr(8.4, 12.4, k => { duck('v4room', 1 - 0.5 * k); }, rawK);

    // 12.9–17.7 click. Her voice, small and filtered and enough. (4.75 s)
    sfx(12.9, 'v4ma1', 1);
    pitchTo(12.9, 14.0, -0.40, -0.50, smoothK);   // head bows into her voice
    tr(12.9, 17.7, () => {}, rawK);

    /* 18.6–28.4 his side of it — shaky, honest (5.96 s, then 3.08 s). The
       gaps between turns are REAL phone gaps (v4.91: 0.35 s cuts read as
       people talking over each other; ~1 s reads as listening). */
    sfx(18.6, 'v4call1', 1);
    pitchTo(18.6, 20.1, -0.50, -0.32, smoothK);   // lifts as he finds the words
    sfx(25.3, 'v4call2', 1);

    // 29.3–38.3 the promise (8.99 s). While she talks he drifts to the
    // window: the block opposite, floor after floor of other evenings.
    sfx(29.3, 'v4ma2', 1);
    yawTo(30.5, 36.0, TO_PHONE, TO_WIN, smoothK);
    camTo(30.5, 36.0, PHONEPT, { x: -0.2, y: EYE, z: 1.0 }, smoothK);
    pitchTo(30.5, 36.0, -0.32, 0.02, smoothK);

    // 39.2–43.3 lock the door. Leave the light on. I'm coming home. (4.05 s)
    sfx(39.2, 'v4ma3', 1);
    tr(39.2, 43.2, () => {}, rawK);

    // 43.3–49.5 hang up; the exhale; the lamp comes up a shade warmer
    yawTo(43.3, 44.6, TO_WIN, TO_PHONE, smoothK);
    camTo(43.3, 44.6, { x: -0.2, y: EYE, z: 1.0 }, PHONEPT, smoothK);
    pitchTo(43.3, 44.6, 0.02, -0.55, smoothK);    // down, to cradle it
    // and the arm comes down with the receiver (v5.30)
    tr(43.3, 44.7, k => {
      if (!ARM0.p) return;
      armR.position.set(ARM_UP.x + (ARM0.p.x - ARM_UP.x) * k, ARM_UP.y + (ARM0.p.y - ARM_UP.y) * k, ARM_UP.z + (ARM0.p.z - ARM_UP.z) * k);
      armR.rotation.set(ARM_UP.rx + (ARM0.e.x - ARM_UP.rx) * k, ARM_UP.ry + (ARM0.e.y - ARM_UP.ry) * k, ARM_UP.rz + (ARM0.e.z - ARM_UP.rz) * k);
    }, smoothK);
    if (ear) tr(43.3, 44.75, k => { const q = Math.max(0, (k * 1.45 - 0.3) / 1.15); armR.position.x += 0.34 * (1 - q * q * (3 - 2 * q)); }, rawK);      // (v35.0) the hand comes in with it from the edge it went out by
    tr(44.3, 44.8, k => take(1 - k), smoothK);      // and the receiver goes down the same way, as the telephone comes before him
    sfx(44.7, 'phonedown', 0.85);
    tr(44.2, 44.8, k => { if (rightHand()) setHandCurl(rightHand(), 0.85 * (1 - k)); }, smoothK);
    step(44.8, () => {
      stage.phone.add(stage.handset);             // back on the cradle
      stage.handset.visible = true;
      stage.handset.position.copy(stage.HANDSET_HOME.pos);
      stage.handset.rotation.set(0, 0, 0);
    });
    sfx(45.6, 'vrelief', 0.85);
    tr(45.6, 48.0, k => {
      stage.lampLight.intensity = 1.7 + 0.5 * k;
      duck('v4room', 0.5 + 0.5 * k);
    }, smoothK);

    // 48.2–51.2 he looks down the corridor: the two doors. Home, with help coming.
    yawTo(48.2, 50.0, TO_PHONE, TO_HALL, smoothK);
    pitchTo(48.2, 50.0, -0.55, 0.0, smoothK);
    tr(50.0, 51.0, () => {}, rawK);
    fade(49.7, 51.2, 0, 1);

    c.endFade = 1;
  }

  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH4.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. Home at dusk: a tired boy's own hand; almost none while he lies there; in C the worst of it when it answers. */
  const LIFE = {
    intro: { hand: 0.6, breath: 0.5, walk: 1, look: { name: 'room', k: 0.4 }, focus: [[0, { on: 0.9, k: 1, blur: 2.4 }], [8.4, null]] },
    endA: { hand: 0.3, breath: 0.5, look: { name: 'room', k: 0.4 } },
    endB: { hand: 0.18, breath: 0.8, look: { name: 'room', k: 0.4 } },
    endC: { hand: 0.6, breath: 0.5, walk: 1, look: { name: 'room', k: 0.4 }, at: [[2.4, { hand: 0.9 }], [13.4, { hand: 1.4 }], [19.6, { hand: 0.9 }], [33.0, { hand: 0.3 }]] },
    endD: { hand: 0.4, breath: 0.4, look: { name: 'room', k: 0.4 }, at: [[44.8, { hand: 0.25 }]] }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch4 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      return build(ctx);
    },
    intro,
    filmLife: LIFE,
    scenes: [scThink, scSleep, scProvoke, scCall]
  });
})();
