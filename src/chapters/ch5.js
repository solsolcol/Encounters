/* Chapter 5 · The Lesson
   ---------------------------------------------------------------------------
   The morning after the phone call. The SAME flat as chapter 4 — its room
   recipe copied here whole, because a chapter owns its world — but in full
   morning sun: Ma is home, the tea is poured, and the tang-ki from the
   tentage is standing in the living room reading the flat like a letter.
   In the opening film he finds what four chapters were built around: the
   hell note, taped under the seat of the dining chair.

   THE AXIS (the escalation contract): ch1 DISTANCE, ch2 SMALLNESS, ch3
   INVERSION, ch4 INTRUSION — and this is RELEASE. The debt is finally
   named, faced and paid; the episode ends with the note burned at the
   home altar and the daylight swelling. She is NEVER SEEN (the v4.91
   law), and `strings` is never cued: the tang-ki shows where she is by
   where HE looks. With him in the room, the flat HOLDS ITS BREATH — no
   poltergeist clock; the stillness after four chapters of wrongness is
   itself the tell.

   Same contract as every chapter: build(ctx) -> stage, intro(c,s,api),
   scenes[i](c,s,api). Source: docs/source/trial-game-chapters.md, episode
   one, chapter five (THE LESSON) — choices and teachings verbatim, deltas
   rescaled by the same ×2.73 as chapters 2-4.                            */

(() => {
  'use strict';

  let S = null;

  const DATA = {
    id: 5,
    episode: 1,            // v6.0: the case file this chapter belongs to — docs/EPISODES-PLAN.md
    playUnder: true,       // (v35.0, seam 118: play has begun under the card a Continue shows, and the card goes over it: docs/SEAMS.md)
    title: 'The Lesson',

    cardLabel: 'Chapter 5',
    cardTitle: 'The Lesson<br>What It Was All For',

    brief: 'Morning. Ma is home, the tea is poured, and the tang-ki from the tentage is standing in the living room reading the flat like a letter. On the table: the hell note. It was here all along.',
    prompt: 'The tang-ki has read every room, and the hellnote lies on the table. What do you ask of him?',

    choices: [
      {
        k: 'A', text: 'Seek his guidance.',
        d: { sanity: 16, awareness: 22, wisdom: 30 },
        verdict: 'good',
        say: 'You sit down with him and ask what you should learn from everything that happened. Fear has given way to wisdom.',
        teach: 'Do not assume. Do not provoke. Observe, understand the situation and seek guidance before acting.'
      },
      {
        k: 'B', text: 'Ignore him and trust your fear alone.',
        d: { sanity: -16, awareness: -14, wisdom: -22 },
        verdict: 'bad',
        say: 'Fear begins filling in the missing information before you verify what is actually there.',
        teach: 'Always verify before deciding what something means.'
      },
      {
        k: 'C', text: 'Dismiss everything.',
        d: { sanity: 5, awareness: -19, wisdom: -19 },
        verdict: 'worst',
        say: 'You decide it must have been imagination and refuse to examine further. You lose what it was trying to teach.',
        teach: 'Blind disbelief can be as unhelpful as blind belief. Discernment requires real observation and an open mind.'
      },
      {
        k: 'D', text: 'Ask him to settle the presence.',
        d: { sanity: 19, awareness: 27, wisdom: 30 },
        verdict: 'best',
        say: 'You accept that you do not understand everything yet, and commit to learning without recklessness. The note is returned to the fire. The case becomes your first lesson.',
        teach: 'Wisdom grows when experience is combined with humility, observation and proper guidance.'
      }
    ],
    core: 'Do not dismiss. Do not provoke. Observe, and seek knowledge before acting.<br><i>The first case is closed. The lesson is yours to keep.</i>',

    /* --- the stage ------------------------------------------------------
       The same room as chapter 4: x -3.2..3.2, z -2.6 (the window wall)
       to +2.8 (the corridor wall), ceiling 2.6 — in MORNING sun. */
    spawn:     { x: -1.8, y: 1.62, z: 2.0 },     // in from the front door
    /* `shrine` is the engine's interactable anchor. Here it is THE
       TANG-KI's stand, at the HEAD of the dining table: the chapter's one
       act is to go to him and ask. (0.9,-0.4) was inside the table's own
       footprint — the 1.5 x 0.9 top is centred at (1.3,-0.6) — so he
       stood in the furniture and his robe hid the note from every scene
       camera. The head of the table is his, and it is clear floor.      */
    shrine:    { x: 0.35, z: -0.55 },
    ghostHome: { x: -2.7, z: -1.4 },             // unused: ghost is null
    bounds:    { minX: -3.05, maxX: 3.05, minZ: -2.45, maxZ: 3.55 },

    /* The v4.91 law holds: she is never seen and `strings` never plays.
       With the tang-ki in the room there is no poltergeist clock either —
       the flat HOLDS ITS BREATH, and the stillness is the tell. */
    ghost: null,

    /* Morning: high white-gold sky, the sun well up, thin haze. The room
       needs no lamps — the first daytime interior of the whole game.    */
    daylight: {
      stops: [[0.00, '#f6e7c8'], [0.20, '#dcebf2'], [0.45, '#a8cfe8'],
              [0.75, '#7fb6de'], [1.00, '#6aa8d8']],
      bg: 0xa8cfe8,
      fog: [0xd8e4ea, 0.008],
      hemi: [0xeaf2f8, 0x8a8272, 0.85],
      key: [0xfff2d8, 0.95, 14, 20, -6],   // the morning sun, high east
      fill: [0xbcd4e6, 0.30],
      stars: 0, moon: 0,
      sun: 1, clouds: 0.5,
      vmHemi: [0xf2f6fa, 0x9a9284, 0.85],
      vmKey: [0xfff4dc, 0.7]               // the hands live in daylight
    },

    /* hdb is the block opposite — the fifth chapter at the same block,
       which is the point. seat is the red chair (a hall prop continuity).
       tangki is the tang-ki (+ his clips), mother is Ma, hellnote is the note art
       the engine hands back through setNoteTexture: the found note on the
       table carries the photograph, not the drawn card.                 */
    assets: ['hdb', 'seat', 'tangki', 'tangkianim', 'e1mum', 'e1mumn', 'e1mumhf', 'ch5faces', 'mother', 'motheranim', 'hellnote', 'altar', 'sofa'],
    standby: ['mother', 'motheranim'],            // v35.0 (R356): what the new mother stands in the place of: not fetched ahead, only if she does not come
    noteArt: 'hellnote',

    /* Morning sound: the estate awake, far off. The dread bed is all but
       silent — this chapter is the exhale.                              */
    musicVol: 0.15,
    ambience: { beds: [['v5room', 0.3], ['clock', 0.08]], atShrine: null },
    words: {
      approach: 'He walks the flat like he is reading it...',
      act: 'E — speak to the tang-ki',
      actTouch: 'tap the tang-ki',
      interact: 'Ask him what he saw',
      interactTouch: 'the tang-ki'
    },
    lines: { near: 'v5near', close: 'v5sit', nearAt: 2.6 },
    voiceLine: 'v5voice',
    captions: 'films',        // (v35.0: every line's words under it in the films, who says them in italics)
    sayPrefix: 'v5'
  };

  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeConcrete, makeLacquer,
            makeHellNote, getState, startDecision, worldSfx, HEAD_RE, warmSounds, unifySkeletons } = ctx;

    const SHRINE = new THREE.Vector3(DATA.shrine.x - 0.17, 0, DATA.shrine.z);      // (v35.0) where he stands, his ring and his mark with him: 17 cm further from the table, whose end went into his robe
    /* v14.16: scene A's chair scrape is fired from sitDown(), a helper, and
       the engine finds a scene's sounds by reading the scene's own source —
       so it was never decoded for this chapter, and after any reload (or a
       Continue that skipped chapter 4's decision) scene A sat down in
       silence. Warmed here the way chapter 3 warms its amulet line. */
    if (warmSounds) warmSounds(['sitdown']);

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
    /* deeper than ch4's sheet: in full morning hemi a pale flat plane reads
       as a glowing white board, not a curtain */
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
    hall.add(maDoor);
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
    doorMain.add(doorLeaf);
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
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [-3.5, -4.0, -21.0], turn: -0.14, hour: 'shade', garden: true, gardenSun: [14, 20, -6], old: () => [blk, world.getObjectByName('window grass')] }); if (nb && nb.then) nb.then(done, done); else done();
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
    /* morning: nobody's window is lit — the evening quads stay dark */
    for (const w2 of litWins) w2.visible = false;

    /* ------------------------------------------------------------ lighting */
    /* Morning: the interior lights are OFF — the declared daylight does the
       work. The fixtures stay (the same flat), the altar's oil lamp still
       burns low, and scene D is the one that raises a light: the burn.  */
    const ceilLight = new THREE.PointLight(0xffe2b8, 0, 9.5, 1.35);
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
    /* 0.9, not ch4's 2.2: at ten in the morning the altar lamp is an ember
       in a bright room, not the room's light source — 2.2 washed the whole
       ceiling corner sunset-orange. Scene D still takes it to 4.5.       */
    const altLight = new THREE.PointLight(0xff5a30, 0.9, 3.4, 1.7);
    altLight.position.set(-2.85, 1.85, -2.15);
    scene.add(altLight); owned.push(altLight);

    // the evening through the window: a broad cool fill that owns the glass
    const duskFill = new THREE.DirectionalLight(0xcfe0ee, 0.15);
    duskFill.position.set(-2, 4, -10);
    scene.add(duskFill); owned.push(duskFill);

    // the corridor outside the front door, for the film: dusk on concrete
    /* lit from build: the film opens this door on a MORNING corridor, and in
       play the door is shut, so a lit corridor costs nothing              */
    const outLight = new THREE.PointLight(0xdfe9f2, 0.85, 6.5, 1.6);
    outLight.position.set(DOORM.x + 0.8, 2.1, R.zNear + 1.0);
    scene.add(outLight); owned.push(outLight);

    /* the internal corridor gets its share of the morning: without this it
       reads as a black mouth in a bright flat, and scene A's line about
       "the sun in it" plays over darkness */
    const corrLight = new THREE.PointLight(0xfff1dc, 1.4, 5.0, 1.5);
    corrLight.position.set(2.05, 1.9, R.zNear + 1.1);
    scene.add(corrLight); owned.push(corrLight);

    /* THE FLAT, MODELLED WHOLE (2 Jan 2027, Chad's R391, R392, R344, R346): masters/up/ch4/flat/flat4.py. His walls, ceiling, floor, skirting, window, kitchen, passage and the corridor outside the door were flat boxes with one picture of concrete on all of them; the same flat stands in their place as such a flat is: terrazzo poured in one piece and polished, plaster, the plaster
       box round the ceiling with its strip of light, aluminium casements with their bars, the trunking painted over with the wall, a cream fridge in a tiled kitchen, cement and a plastered parapet outside. Every wall, opening and lamp where his stood; his doors, glass, furniture, altar, fan, television, telephone and the blocks across are his, and what stood for the rest is
       laid aside, never taken out. Its light was followed once for each of its five lamps apart; the chapter's own numbers turn them, every frame, right before the drawing (`U.follow`), so a dip, a switch, a burning altar is the same dip, switch and flame on the walls. The television's stays a lamp of the chapter's that falls on it (`fire`) */
    const FLAT9 = { ceil: 1, lamp: 0.42, alt: 3.3, sky: [1.2, 1.45, 1.5], out: [1.65, 1.68, 1.68], low: 0.42, corr: [5.6, 6.1, 7.2], paints: { wallw: [0.48, 0.66, 0.70], walll: [0.82, 0.84, 0.74], wallr: [0.32, 0.34, 0.31], walln: [0.20, 0.20, 0.17], wallp: [0.20, 0.20, 0.16], ceilm: [0.66, 0.60, 0.53], box: [0.92, 0.70, 0.62], terr: [2.3, 2.6, 2.9] }, was: { ceil: 3.2, lamp: 1.7, alt: 2.2, dusk: 0.15, out: 0.85 } };      // (lamp by lamp and paint by paint from his own pictures of 26 December: tools/place/flatfit.js, paintfit.py) (how strong each of them lies on the walls where the chapter has its lamp at `was`; `low`: what is left of the sky when his scenes take the evening's fill away)
    function flatReal() {
      const P = ctx.props, K = 'ph_flat4'; if (!P || !P.place || !(P.has && P.has(K))) return; const both = (c) => ['a', 'b'].map(q => K + q + c);
      const his = new Set([floor, ceil, hallFloor, hallCeil, lampPole, lampShade, ...walls, ...kit.children, ...outCorr.children, ...gate.children, ...winGroup.children.filter(o => o !== glass)]), v9 = new THREE.Vector3();
      P.place(world, K, { light: both(''), mix: both('m'), night: both('n'), nightTop: [1.2, 0.6], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, paints: FLAT9.paints, fire: () => tvLight, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.zNear], [0.3, 1.25, 0.1]], [[1.31, -0.01, R.zNear + R.wall], [2.79, 2.45, 5.86], [2.05, 1.3, 4.4]]],
        with: () => { const L = [...his]; scene.traverse(o => { if (!o.isMesh || his.has(o)) return; if (o.material === skirtMat || o.userData.frame9) { L.push(o); return; } if (!/^props:(lbox|dome|plate|trunk|sash)\b/.test(o.name)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (Math.abs(v9.x) < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < 6.1 && v9.y > -0.2 && v9.y < 2.8) L.push(o); }); return L; },
        then: (g, U) => { U.follow = () => { const F = FLAT9, W = F.was, c = ceilLight.intensity / W.ceil * F.ceil, l = lampLight.intensity / W.lamp * F.lamp, a = altLight.intensity / W.alt * F.alt * (1 + 0.6 * Math.max(0, Math.min(1, altLight.intensity / W.alt - 0.6)))      /* (when his altar flares, in the last ending, the whole room goes red: as his own) */, d = Math.min(1.6, F.low + (1 - F.low) * duskFill.intensity / W.dusk)      /* (when his evening is filled in for the altar's burning, the walls are not) */, o = F.low + (1 - F.low) * outLight.intensity / W.out, S = F.sky.map(v => v * d), O = F.out.map(v => v * o), k = F.corr.map(v => v * corrLight.intensity / 1.4), m = (S[0] + S[1] + S[2]) / 3;
            U.lamps({ pages: [[[c, c, c], [l, l, l], S], [k, [c, c, c], O]], back: [[c * 0.5 + l * 0.2 + S[0] * 0.35, c * 0.48 + l * 0.18 + S[1] * 0.35, c * 0.44 + l * 0.15 + S[2] * 0.35], [c * 0.4 + k[0] * 0.6 + m * 0.1, c * 0.38 + k[1] * 0.58 + m * 0.1, c * 0.35 + k[2] * 0.55 + m * 0.1]], lit: { ceil: [0.011, 0.024, 0.077].map(v => Math.min(1, c) + v * Math.max(0, 1 - c)), lamp: Math.max(0.03, Math.min(1.3, l)), corr: Math.max(0.03, Math.min(1, k[1])) } }); U.hour({ amb: [1, 1, 1], sun: 0, night: a }); }; U.follow(); } });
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
      const tea = mkTeacup(THREE, cx < 0 ? 0.62 : 0.7); tea.position.set(cx, TABLE.top + 0.0225, 0.16); tea.rotation.y = cx * 8; table.add(tea);
    }
    pot.visible = false;                           // (v35.0: and the ball; the pot is mkTeapot's)
    { const made = mkTeapot(THREE); made.position.set(-0.3, TABLE.top + 0.0225, 0.1); made.rotation.y = 0.6; table.add(made); }
    // the third cup, poured for the tang-ki — v5voice: he hasn't touched his
    const cup3 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.05, 10), matCream);
    cup3.position.set(0.42, TABLE.top + 0.048, -0.22);
    table.add(cup3);
    cup3.visible = false;                          // (v35.0: his is full: he hasn't touched it)
    { const tea = mkTeacup(THREE, 0.8); tea.position.set(0.42, TABLE.top + 0.0225, -0.22); tea.rotation.y = 2.2; table.add(tea); }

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
    /* THE CHAIR — chapter 4's thinking chair, in its exact spot: the film
       finds the note taped under THIS seat. Furniture now, not the
       interactable — the tang-ki is the thing you speak to.             */
    const CHAIR = { x: 1.3, z: 0.25 };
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

    /* ================================================================== */
    /* THE MEMORY SETS — scene A's flashbacks, offstage at x -40           */
    /* Three small dressed stages in the dark: a patch of the void deck, a
       corner of the bedroom, one red chair from the tent. Each owns its
       lights, all at zero until the montage raises them; between films
       they are forty metres of night and fog away and never seen.       */
    /* ================================================================== */
    /* ------------------------------------------------ the morning's cast --
       THE TANG-KI (Chad's rigged Taoist master — ch3's load recipe
       verbatim: size and ground from POSED BONES, never a box; his clips
       come in a second file and the grounding is taken again) stands
       mid-room at the interact anchor; his clip runs at half rate — a
       quiet standing sway, a man listening to a house. MA (ch2's mother
       recipe verbatim: the idle cut past its 1.6 s lead-in) waits by the
       kitchen doorway. Both are the film's actors; scenes glide the
       groups. Invisible proxies stand in while the GLBs fly and give the
       interact raycast something to hit.                                */
    /* v5.07: floor to HEAD JOINT (his topmost bone); 1.68 there made a
       2.09 m man once the topknot was counted — measured, with Ma's mesh
       top at 1.585 beside him. 1.50 lands his skull at ~1.63 and the
       hairpin at ~1.88. The same number as ch3's PRAY_H, on purpose. */
    const TANG_H = 1.50;
    const tangki = new THREE.Group();
    tangki.position.set(SHRINE.x, 0, SHRINE.z);
    /* the models are +z-forward: visual front = (sin ry, cos ry). -0.85
       faces him at the spawn/door corner — he greets the player's approach.
       (`faceFrom` is CAMERA-convention (-z forward); a model facing set
       from it needs + Math.PI. Every scene below does this.)            */
    tangki.rotation.y = -0.85;
    world.add(tangki);
    const tangProxy = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 1.66, 10),
      new THREE.MeshStandardMaterial({ color: 0x6a5c4a, roughness: 0.9 }));
    tangProxy.position.y = 0.83;
    /* (v21.16: invisible from the start, as the comment above has always said it was — it was drawn, a grey column
       for a man, until his model landed; Chad's rule is no block figures anywhere. It stays for the interact ray and
       the blocker, both of which read a hidden mesh exactly as a drawn one) */
    tangProxy.visible = false;
    tangki.add(tangProxy);
    let tangMixer = null, tangHead = null;
    let tangBow = 0;                             // scenes add this to the head, post-mixer
    let tangActs = null, tangCur = '';
    let tangHand = null;                         // v5.07: his right hand bone, for the note
    /* the model carries its own props — a signboard and paper talismans on
       a second material — skinned to the same hands. The insert holds the
       NOTE up in that hand, so the props step out of it for the shot. */
    const tangProps = [];
    const setTangProps = (v) => { for (const m of tangProps) m.visible = v; };
    /* `fade` 0 is a HARD CUT that bakes the pose at once (the ch3 precedent);
       `once` plays a take through and holds its last frame — the torch grab
       ends on the hand raised, and that is the pose the burning holds. */
    const tangPlay = (name, ts = 1, fade = 0.34, once = false, at) => {
      if (!tangMixer || !tangActs || !tangActs[name]) return;
      if (tangCur === name && at === undefined) return;
      const nx = tangActs[name], old = tangCur && tangCur !== name && tangActs[tangCur];
      nx.reset(); nx.setEffectiveTimeScale(ts); nx.setEffectiveWeight(1);
      nx.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
      nx.clampWhenFinished = once;
      if (at !== undefined) {
        /* a FROZEN FRAME: the take parked at a fraction of its length and
           held there — the insert holds the note up on one frame of the
           magic take, where the hand is exactly where the shot wants it */
        nx.play(); nx.time = nx.getClip().duration * at; nx.paused = true;
        for (const a of Object.values(tangActs)) if (a !== nx) a.stop();
        tangMixer.update(0);
      } else if (fade > 0) {
        nx.paused = false;
        nx.fadeIn(fade).play();
        if (old) old.fadeOut(fade);
      } else {
        nx.paused = false;
        nx.play();
        /* a HARD cut stops every other take, not only the current one: a
           crossfade still running from two steps ago would otherwise keep
           its weight through the cut, and a pose read on the same frame
           (the insert aims the note from the hand) would be a blend */
        for (const a of Object.values(tangActs)) if (a !== nx) a.stop();
        tangMixer.update(0.0001);
      }
      tangCur = name;
    };
    assetBytes('tangki').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      if (unifySkeletons) unifySkeletons(gltf.scene);   // v15.2: three skeletons -> one, exactly (main.js)
      const g = gltf.scene;
      g.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = !LOW; o.frustumCulled = false;
        /* the prop material is the file's second one ('df397071'); the
           mesh name is the fallback if a re-export renames it */
        const mat = Array.isArray(o.material) ? o.material[0] : o.material;
        if ((mat && mat.name === 'df397071') || /1bbfac30/.test(o.name)) tangProps.push(o);
      });
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let lo = Infinity, hi = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        lo = Math.min(lo, v.y); hi = Math.max(hi, v.y);
        if (HEAD_RE.test(o.name) && !tangHead) tangHead = o;
        if (/RightHand$/.test(o.name) && !tangHand) tangHand = o;
      });
      if (isFinite(lo) && hi > lo) {
        const s = TANG_H / (hi - lo);
        g.scale.setScalar(s);
        g.position.y = -lo * s;
      }
      tangProxy.visible = false;
      tangki.add(g);
      redoShadows();

      /* His clips arrive in a SEPARATE file — the model ships none, so
         without them he stands in his bind pose with his arms out. Same
         two-file dance as the mother, re-grounding included: the law is to
         ground from the POSED bones, and the pose changes when they land. */
      assetBytes('tangkianim').then(AB => new GLTFLoader().parse(AB, '', (an) => {
        if (!alive || !an.animations.length) return;
        tangMixer = new THREE.AnimationMixer(g);
        const acts = {};
        for (const clip of an.animations) acts[clip.name] = tangMixer.clipAction(clip);
        if (!acts.idle) return;
        tangActs = acts;
        tangPlay('idle');
        tangMixer.update(0.001);
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let lo2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          lo2 = Math.min(lo2, v2.y);
        });
        if (isFinite(lo2)) g.position.y -= lo2;
      }, () => {})).catch(() => {});
    }, () => {})).catch(() => {});

    const ma = new THREE.Group();
    ma.position.set(-2.45, 0, -0.85);            // by the kitchen doorway
    ma.rotation.y = 1.2;                         // half toward the room
    world.add(ma);
    const maProxy = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 1.5, 10),
      new THREE.MeshStandardMaterial({ color: 0x7a5c50, roughness: 0.9 }));
    maProxy.position.y = 0.75;
    maProxy.visible = false;                     // (v21.16: never drawn — the same as his)
    ma.add(maProxy);
    let maMixer = null;
    /* v35.0 (R238 to R242): THE TANG-KI AND MA STAND, WALK AND TURN AS PEOPLE DO, laid over the takes and the ways of the chapter for the one picture and taken off again (src/people/index.mjs), in the films alone; every arm its own take's. He set off, stopped and came round in one picture, eight times in the four endings and the opening */
    if (ctx.lib) { const him = { group: tangki, get mixer() { return tangMixer; }, get ready() { return !!tangMixer; } }, her1 = { group: ma, get mixer() { return maMixer; }, get ready() { return !!maMixer; } };
      ctx.lib.people(THREE, { who: { tangki: { P: () => him, not: ['play'], rock: true, seed: 31, leg: 0.5 }, mother: { P: () => (maNew ? null : her1), /* (the new mother walks, stops and looks by herself: src/people/mum.mjs) */ not: ['play'], rock: true, seed: 53, leg: 0.6 } } }); }
    /* her four retargeted clips (see ch2 for the bake). Same tiny interface:
       a scene names a clip, a negative rate runs it backwards. */
    let maActs = null, maCur = null, maIdleBuiltin = null, maHead = null, maNew = null;      // (maNew: v35.0, Chad's R356: src/people/mum.mjs)
    function maPlay(name, ts = 1) {
      if (maNew) return maNew.play(name, 0.28);
      const nx = maActs && maActs[name];
      if (!nx || (nx === maCur && nx.timeScale === ts)) return;
      nx.reset();
      nx.timeScale = ts;
      if (ts < 0) nx.time = nx.getClip().duration;
      nx.play();
      if (maCur && maCur !== nx) maCur.crossFadeTo(nx, 0.28, false);
      else nx.setEffectiveWeight(1);
      maCur = nx;
    }
    const herOld = () => assetBytes('mother').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      const box = new THREE.Box3().setFromObject(g);
      const s = 1.60 / (box.max.y - box.min.y);  // first guess; bones correct it
      g.scale.setScalar(s);
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.frustumCulled = false; } });
      if (gltf.animations && gltf.animations.length) {
        const fps = 30;                          // the ch2 lesson: cut past the lead-in
        const clip = THREE.AnimationUtils.subclip(
          gltf.animations[0], 'idle', Math.round(1.6 * fps), Math.floor(8.2 * fps), fps);
        maMixer = new THREE.AnimationMixer(g);
        maIdleBuiltin = maMixer.clipAction(clip);
        maIdleBuiltin.play();
        maMixer.update(0.001);                   // pose her before measuring
      }
      g.updateMatrixWorld(true);
      const v = new THREE.Vector3();
      let toeY = Infinity, headY = -Infinity;
      g.traverse(o => {
        if (!o.isBone) return;
        o.getWorldPosition(v);
        if (/Toe|Foot/.test(o.name)) toeY = Math.min(toeY, v.y);
        if (/Head/.test(o.name)) headY = Math.max(headY, v.y);
      });
      if (isFinite(toeY) && headY > toeY) {
        const s2 = s * (1.56 / (headY - toeY));
        g.scale.setScalar(s2);
        g.position.y = -toeY * (s2 / s);
      }
      maProxy.visible = false;
      ma.add(g);
      redoShadows();

      /* v5.02: her four retargeted clips, same as ch2 — and the same
         RE-GROUNDING with them, because the model's built-in idle rides
         ~0.8 m above bind and the offset just measured is tuned to it.
         Skip that and she is buried to the neck (ch2 measured -0.79 m). */
      assetBytes('motheranim').then(AB => new GLTFLoader().parse(AB, '', (an) => {
        if (!alive || !maMixer) return;
        const acts = {};
        for (const clip of an.animations) acts[clip.name] = maMixer.clipAction(clip);
        if (!acts.idle) return;
        maActs = acts;
        if (maIdleBuiltin) maIdleBuiltin.stop();
        maPlay('idle');
        maMixer.update(0.001);
        g.updateMatrixWorld(true);
        const v2 = new THREE.Vector3();
        let toe2 = Infinity;
        g.traverse(o => {
          if (!o.isBone) return;
          o.getWorldPosition(v2);
          if (/Toe|Foot/.test(o.name)) toe2 = Math.min(toe2, v2.y);
        });
        if (isFinite(toe2)) g.position.y -= toe2;
        g.traverse(o => { if (o.isBone && HEAD_RE.test(o.name) && !maHead) maHead = o; });
      }, () => {})).catch(() => {});
    }, () => {})).catch(() => {});
    /* (R356) the new mother, in the same group, on the same marks; where her files are not, or do not come, the one that stood here */
    if (ctx.lib && ctx.lib.mum && ctx.lib.mum.ready) ctx.lib.mum.make(THREE, { host: ma, tall: 1.56, shadows: redoShadows, alive: () => alive }).then(M => { if (!M) return; maNew = M; maMixer = M.mixer; maActs = M.acts; maHead = M.head; maProxy.visible = false; maPlay('idle'); }).catch(err => { console.warn('the new mother did not come', err); herOld(); });
    else herOld();

    /* THE NOTE — the found thing itself. build() puts it ON THE TABLE
       (play state = after the film's discovery; the film starts it under
       the chair seat and the engine's restore reseats it here). The drawn
       texture ships immediately; the photographed art arrives through
       setNoteTexture and swaps in brightened — the v3.8 lesson.         */
    const noteMat = new THREE.MeshStandardMaterial({
      map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
    const note = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.09), noteMat);
    const NOTE_HOME = {
      parent: table,
      /* -0.28, not 0.18: the note sits at the tang-ki's END of the table.
         He stands at the head of it, and at the old spot he had to WALK to
         the note — a walk with no clean lane, because the dining set is
         ringed by its own four chairs and every route clipped one. Moving
         the paper 46 cm is the fix that removes the problem instead of
         steering around it: he reaches it from where he already stands. */
      /* local (-0.32, +0.33) = world (0.98, -0.27): his end of the table AND
         its room-facing edge. Both matter. West so he reaches it from the
         head of the table without a walk the chairs leave no lane for;
         room-side so the player can SEE it — parked deeper in it sat behind
         the teapot from every angle anyone approaches from. Clear of the
         pot (0.23) and both cups (0.29). */
      /* +0.026, not +0.004. TABLE.top is the slab's CENTRE and the slab is
         45 mm thick, so its surface is at TABLE.top + 0.0225 — the note has
         been sitting 19 mm INSIDE the wood since this chapter shipped, which
         is why "the note lies on the table between you" was a line about an
         object nobody could see. The cups (+0.048) and the pot (+0.085)
         cleared it by luck of being taller things. */
      pos: new THREE.Vector3(-0.32, TABLE.top + 0.026, 0.33),
      rot: new THREE.Euler(-Math.PI / 2, 0, 0.5)
    };
    note.position.copy(NOTE_HOME.pos);
    note.rotation.copy(NOTE_HOME.rot);
    table.add(note);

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
    const PILE_POS = new THREE.Vector3(SHRINE.x, 0, SHRINE.z);
    const INTERACT_R = 1.6;
    const HIGHLIGHT_R = 2.6;
    const MARK_R = 4.4;

    const chairRing = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.48, 40),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        depthWrite: false, fog: false }));
    chairRing.rotation.x = -Math.PI / 2;
    chairRing.position.set(SHRINE.x, 0.03, SHRINE.z);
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
    markRoot.position.set(SHRINE.x, 1.95, SHRINE.z);   // over his head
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
      if (_ray.intersectObject(tangki, true).length) return true;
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
    /* the cast breathes: his clip at half rate (a man standing quietly,
       listening to a house), hers at a domestic idle. tangBow is a scene's
       own addition, laid on the head bone AFTER the mixer each frame so it
       survives the clip — the ch3/v4.8 re-lay law.                      */
    /* THE LOOK (v5.03). A person whose head never moves is the deadest
       thing in a room, and both of these stand still for minutes at a time.
       In PLAY the camera IS the boy, so they track it: yaw and pitch on the
       head, clamped to what a neck actually does, eased so it follows
       instead of snapping, and laid on AFTER the mixer like every other
       additive here. Past the clamp plus a margin — the player behind her —
       it returns to neutral rather than craning, because a head screwed
       round backwards is worse than a still one.
       CUTSCENES DEFAULT TO OFF and opt in per scene: a film cuts to cameras
       that are not a person, and this chapter's own hard cut goes UNDER the
       dining table. A head that snapped to look at that would be a horror
       of a different kind.                                              */
    const _lookP = new THREE.Vector3(), _lookH = new THREE.Vector3();
    let lookOverride = null;            // a scene may force it on (1) or off (0)
    const lookWeight = () =>
      lookOverride !== null ? lookOverride : (getState() === 'play' ? 1 : 0);
    function headLook(head, group, st, dt, w) {
      if (!head) return;
      camera.getWorldPosition(_lookP);
      head.getWorldPosition(_lookH);
      const dx = _lookP.x - _lookH.x, dz = _lookP.z - _lookH.z;
      const flat = Math.hypot(dx, dz);
      let dy = Math.atan2(dx, dz) - group.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));        // wrap to +-PI
      /* AIM FROM THE EYES, AND SET PITCH ABSOLUTELY. Two errors compounded
         here and the result was a chin pointed at the player. The Mixamo
         head BONE sits at the base of the skull, ~11 cm under the eyes, so
         aiming it at a 1.62 m camera asks for far more lift than a look
         needs. And the clips carry their own head pitch — measured at
         -0.16 rad of chin-up — which an ADDITIVE offset piles onto instead
         of replacing: the total came to -0.247.
         So the origin rises to eye level, and pitch is driven to an
         ABSOLUTE target (yaw stays additive — the clips barely turn the
         head, 0.07 at rest). The small downward bias is deliberate: a face
         angled a few degrees down reads as attention, a face angled up
         reads as disdain, and she is shorter than him either way. */
      const YAW = 0.75, PIT = 0.34, EYE_UP = 0.11, DOWN_BIAS = 0.14;
      const wy = Math.abs(dy) > YAW + 0.9 ? 0 : Math.max(-YAW, Math.min(YAW, dy));
      const wx = flat < 0.05 ? 0 : Math.max(-PIT, Math.min(PIT,
        Math.atan2(_lookP.y - (_lookH.y + EYE_UP), flat) - DOWN_BIAS));
      const k = Math.min(1, dt * 3.5);
      st.y += (wy * w - st.y) * k;
      st.x += (wx * w - st.x) * k;
      head.rotation.y += st.y;
      head.rotation.x += (-st.x - head.rotation.x) * 0.88 * w;
    }
    const tangLook = { x: 0, y: 0 }, maLook = { x: 0, y: 0 };

    function castUpdate(dt) {
      const w = lookWeight();
      if (tangMixer) {
        /* full rate since v5.06. The half rate was tuned for the praying
           man's slow, wide prayer loop; a Mixamo standing idle is already
           small (measured: 1.8 mm of hand travel over two seconds at 0.5x),
           and halving it again left him reading as a photograph. */
        tangMixer.update(dt);
        if (tangHead && tangBow) tangHead.rotation.x += tangBow;
        headLook(tangHead, tangki, tangLook, dt, w);
      }
      if (maMixer) {
        if (maNew) maNew.update(dt, w); else { maMixer.update(dt * 0.9); headLook(maHead, ma, maLook, dt, w); }
      }
      if (!LOW) shadesGo();
    }
    /* (v35.0) A SHADOW GOES WITH WHOEVER CASTS IT. The shadow maps are drawn on demand (v15.0, when nothing that casts one moved), and nobody asked for them as these two walk: on a desktop he came to the table and his
       stood by the door, five metres behind him. While one of them is on the move, comes or goes, they are drawn again; standing still they cost nothing, and a phone draws none and never comes here. */
    const SHADES = [{ g: tangki, x: 99, z: 99 }, { g: ma, x: 99, z: 99 }]; let signWas = null;
    function shadesGo() {
      const sign = tangProps.some(m => m.visible); if (sign !== signWas) { signWas = sign; redoShadows(); }       // (his signboard, when it leaves his hand and when it comes back)
      for (const a of SHADES) { const x = a.g.visible ? a.g.position.x : 99, z = a.g.visible ? a.g.position.z : 99; if (Math.abs(x - a.x) + Math.abs(z - a.z) > 0.02) { a.x = x; a.z = z; redoShadows(); } }
    }

    function updateNotes(dt, t) {
      castUpdate(dt);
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
      const fl = 0.88 + Math.sin(t * 2.3) * 0.07 + Math.sin(t * 7.1) * 0.03;
      if (getState() !== 'cine') {
        altLight.intensity = 0.9 * fl;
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
        tangPos: tangki.position.clone(), tangRot: tangki.rotation.y,
        maPos: ma.position.clone(), maRot: ma.rotation.y,
        notePos: note.position.clone(), noteRot: note.rotation.clone(),
        noteParent: note.parent,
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
      tangki.position.copy(s.tangPos); tangki.rotation.y = s.tangRot;
      ma.position.copy(s.maPos); ma.rotation.y = s.maRot;
      maPlay('idle');
      tangPlay('idle', 1, 0);                    // v5.07: a skipped scene leaves no walk running
      setTangProps(true);
      lookOverride = null;
      if (s.noteParent && note.parent !== s.noteParent) s.noteParent.add(note);
      note.position.copy(s.notePos);
      note.rotation.copy(s.noteRot);
      note.visible = true;
      tangBow = 0;
      if (s.dusk !== undefined) { duskFill.intensity = s.dusk; outLight.intensity = s.out; }
      lateMat.opacity = s.lateOp;
      if (scene.fog && s.fog !== null) scene.fog.density = s.fog;
    }

    const REST = {
      ceil: ceilLight.intensity, lamp: lampLight.intensity,
      alt: altLight.intensity,
      dusk: duskFill.intensity, out: outLight.intensity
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
      tangki.position.set(SHRINE.x, 0, SHRINE.z);
      tangki.rotation.y = -0.85;
      tangPlay('idle', 1, 0);
      setTangProps(true);
      ma.position.set(-2.45, 0, -0.85);
      ma.rotation.y = 1.2;
      maPlay('idle');
      lookOverride = null;
      tangLook.x = tangLook.y = maLook.x = maLook.y = 0;
      table.add(note);
      note.position.copy(NOTE_HOME.pos);
      note.rotation.copy(NOTE_HOME.rot);
      note.visible = true;
      tangBow = 0;
      duskFill.intensity = REST.dusk; outLight.intensity = REST.out;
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
      solid(tableTop); solid(sofaBase); solid(tvConsole); solid(tvBody);
      solid(ptTop); solid(shoeRack); box(doorLeaf);
      box(tangProxy); box(maProxy);              // two people are solid
      for (const c of chairs) solid(c);          // the whole chair, not the seat slab
      /* (v35.0, 25 Dec 2026, H-OWED: 1.8 cm of open floor stood between Ma, where she stands, and the wall, 77 cm long: he could slip in behind it. Closed: tools/exam/slits.js) */
      out.push(new THREE.Box3(new THREE.Vector3(-3.02, 0, -1.12), new THREE.Vector3(-2.96, 1.4, -0.325)));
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
      /* v35.0 (Chad's R356 and R307): the new mother's own face moves (src/faces/plain.mjs), laid on the whole of her; what she feels on each line: masters/v34.0/faces/notes/ch5.txt */
      ...(ctx.lib && ctx.lib.mum && ctx.lib.mum.ready ? { faced: { load: 'ch5faces', secs: { v5ma1: 2.19, v5ma2: 2.12 }, people: { mother: { person: () => maNew && maNew.face, stands: (on) => maNew && maNew.close(on), file: 'e1mumhf', code: 'v5ma', body: /Material_0/, self: { seed: 43, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.4, knit: 0.35, lift: 0.7, blink: 4.4, apart: 2.0, low: 0.2 }, mood: ['concerned', 0.25] } } } } : {}),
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
      tangki, tangProxy, ma, note, NOTE_HOME, cup3, maPlay,
      get maClip() { return maCur ? maCur.getClip().name : null; },
      tangPlay,                                  // v5.07: his takes, by name
      get tangClip() { return tangCur || null; },
      get tangActs() { return tangActs; },       // read-only: probes seek a take by .time
      get tangHand() { return tangHand; },       // the bone the note rides in
      setTangProps,                              // his signboard and talismans, on or off
      set castLook(v) { lookOverride = v; },
      get castLook() { return lookOverride; },
      get tangBow() { return tangBow; },
      set tangBow(v) { tangBow = v; },
      CHAIR, TABLE, R, WIN, KDOOR, CORR,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      updateNotes, updatePile, updateFire, updateSlow,
      /* scene B closes the fog a little — the fear in his head — and
         not washed to the fog colour; the engine's api does not hand a
         scene reference to cutscenes, so the fog crosses this seam */
      setFogDensity(d) { if (scene.fog) scene.fog.density = d; },
      getFogDensity() { return scene.fog ? scene.fog.density : null; },
      /* the engine downloads the photographed note and hands it here;
         brightened as it goes in — the v3.8 lesson: a saturated print at
         interior light collapses into a dark tile.                      */
      setNoteTexture(tex) {
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive = new THREE.Color(0x1a1408);
        noteMat.needsUpdate = true;
      },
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
     Three knocks on a bright morning. Ma opens the door and the tang-ki
     from the tentage steps in — and reads the flat like a letter: the
     threshold, the kitchen doorway (a small bow to the empty dark), and
     then the dining chair, where his hand goes UNDER the seat and comes
     out with the hell note. His first words in the whole game land on the
     note held up in the morning light. Title card on that image.
     Every timing here is measured take length + gap, per the plan doc.  */
  /* v5.07: A REAL TURN. Chad's catwalk take (Walk Start Turn 180 Right)
     rotates his HIPS a half turn to the right over TURN_DUR seconds while
     the group holds still — so the group's yaw is walked from ry0 to
     (ry1 + PI) across the take, and when it ends the take is cut for `then`
     (whose hips carry no yaw) with the group snapped to ry1. The visible
     facing is continuous through the cut: (ry1+PI) + (-PI) before it, ry1 + 0
     after. The group's share is wrapped to the short way round, so a turn
     that is not exactly a half turn absorbs the difference as a slow drift
     under the take rather than a second spin. `ts` speeds the take up for
     turns that happen at the start of a walk (the glides are eased, so the
     first second of one barely moves him).

     A TRACK HOLDS: the cutscene engine re-applies every `tr` at k = 1 on
     every frame after its end (there is no cut-off past t1, and later
     tracks win), so a track that writes rotation.y would pin the yaw
     forever and every later `step` on it would lose. `yawTr` below is the
     one-shot form: it writes until it has delivered k = 1 once, then goes
     inert and leaves the property to whoever writes it next. Found by
     measurement — he walked to the altar facing backwards. */
  const TURN_DUR = 2.92;                          // measured on the baked clip
  const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  const yawTr = (tr, ease, t0, t1, fn) => {
    let done = false;
    tr(t0, t1, k => { if (done) return; fn(k); if (k >= 0.999) done = true; }, ease);
  };
  function mkTurn(api) {
    const { tr, step, stage, smoothK } = api;
    return (t0, ry0, ry1, ts = 1, then = 'walk', thenTs = 1) => {
      const dur = TURN_DUR / ts;
      const share = wrapA(ry1 + Math.PI - ry0);
      step(t0, () => { stage.tangki.rotation.y = ry0; stage.tangPlay('turn', ts, 0.12, true); });
      yawTr(tr, smoothK, t0, t0 + dur, k => { stage.tangki.rotation.y = ry0 + share * k; });
      /* v5.30: a HARD cut into `then`, not a 0.15 s crossfade. The group
         snaps by -PI on this frame; the take's hips carry -PI and the next
         take's carry 0, so the two cancel only if the hips change on the
         SAME frame. A crossfade let the group snap first and the hips
         blend after, and for 0.15 s he faced the wrong way and whipped
         round — Chad: "a double spin after he turns around". The law was
         already in LEARNINGS (v5.07: a fade of 0 is a hard cut that bakes
         the pose); this is the one place that had not been held to it. */
      step(t0 + dur, () => { stage.tangki.rotation.y = ry1; stage.tangPlay(then, thenTs, 0); });
    };
  }

  function intro(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;

    const SOFA_END = { x: 2.3, y: EYE, z: 1.05 };
    const MIDPUSH = { x: 0.8, y: EYE, z: 1.7 };
    const DOORAT = { x: stage.DOORM.x, z: stage.R.zNear };
    const KD = { x: -stage.R.x, z: stage.KDOOR.z };
    const Y_DOOR = faceFrom(SOFA_END.x, SOFA_END.z, DOORAT.x, DOORAT.z);
    const Y_DOOR2 = faceFrom(MIDPUSH.x, MIDPUSH.z, DOORAT.x, DOORAT.z);
    const Y_KD = faceFrom(MIDPUSH.x, MIDPUSH.z, KD.x, KD.z);
    const CHX = 1.3, CHZ = 0.25;                 // the chair (the note's spot)
    const LOWCAM = { x: CHX - 0.95, y: 0.52, z: CHZ + 0.95 };
    const Y_LOW = faceFrom(LOWCAM.x, LOWCAM.z, CHX, CHZ);
    /* THE REVEAL geometry — v5.25, Chad's call: "i want the tangki to walk
       to the table and the next shot immediately zooms in on the table
       surface with the hellnote placed on it, instead of showing the
       tangki trying to hold it up in his hand."

       So the note is not held up any more. He takes it from under the
       seat, carries it the short step to the table, SETS IT DOWN, and the
       film cuts to the wood.

       Where it lands is not a new number: it is NOTE_HOME, the spot the
       chapter's play state already puts the note in — his end of the
       table, on the room-facing edge, clear of the pot and both cups. So
       the film now ends with the note exactly where the chapter begins
       with it, instead of somewhere the engine has to move it from.

       Where he STANDS to reach it is measured against the furniture the
       v5.03 audit boxed: (0.72, 0.28) is 0.37 m off the table's near edge,
       0.11 m clear of the thinking chair's box, and 0.61 m from the note —
       a reach with a lean, not a walk through the dining set.           */
    const PLACE = { x: 0.72, z: 0.28 };            // where he sets it down from
    /* 1.6 m back, not 0.9: at 0.9 his robe was most of the frame and the
       table he is walking to was not in it. */
    const MIDCAM = { x: -0.25, y: 1.50, z: 1.55 };  // the room-side view of that
    const Y_MID = faceFrom(MIDCAM.x, MIDCAM.z, PLACE.x, PLACE.z);
    /* the insert: over the table's far side looking back across the note,
       so the wood fills the frame and his robe stands beyond it. 0.54 m
       from a 15 cm note is a third of frame. */
    const TBL_NOTE = { x: stage.TABLE.x - 0.32,
                       y: stage.TABLE.top + 0.026,
                       z: stage.TABLE.z + 0.33 };  // = NOTE_HOME, in the world
    const TBL_CAM = { x: 1.28, y: 1.00, z: -0.66 };
    const Y_TBL = faceFrom(TBL_CAM.x, TBL_CAM.z, TBL_NOTE.x, TBL_NOTE.z);
    const turnTo = mkTurn(api);
    /* seat the note in the palm: along the finger axis of the hand bone
       (measured as (-0.69, 0.72, 0) in bone space), a centimetre off the
       palm, its face turned out; scaled back to world size because the
       bone carries the model's ~95x scale */
    const noteToHand = () => {
      const h = stage.tangHand;
      if (!h) return false;
      const ws = h.getWorldScale(new stage.note.position.constructor());
      stage.note.parent?.remove(stage.note);
      h.add(stage.note);
      stage.note.visible = true;
      stage.note.scale.setScalar(1 / ws.x);
      stage.note.position.set(-0.69 * 0.11 / ws.x, 0.72 * 0.11 / ws.x, 0.05 / ws.x);
      stage.note.rotation.set(0, 0, 0.76);
      return true;
    };
    /* v5.25: the solver that aimed the note at the lens INSIDE his hand is
       gone with the shot it existed for. `noteToHand` stays — he still
       carries the note from the chair to the table — but nothing has to
       make a plane in a bone's frame face a camera any more, because the
       camera now looks at a table.                                      */
    /* the note comes back off the hand at full size: noteToHand divides it
       down by the bone's ~95x world scale to survive being parented there */
    const noteToTable = () => {
      stage.note.parent?.remove(stage.note);
      stage.NOTE_HOME.parent.add(stage.note);
      stage.note.scale.setScalar(1);
      stage.note.position.copy(stage.NOTE_HOME.pos);
      stage.note.rotation.copy(stage.NOTE_HOME.rot);
      stage.note.visible = true;
    };

    step(0, () => {
      handsRoot.visible = false;
      ghostOpacity(0);
      stage.doorMain.rotation.y = 0;
      duck('v5room', 0.5); duck('clock', 0.4);
      /* the note starts where four chapters left it: under the chair seat */
      stage.tangki.position.set(stage.DOORM.x, 0, stage.R.zNear + 0.85);
      stage.tangki.rotation.y = Math.PI;         // facing the door from outside
      /* she answered during the black and stands ASIDE, clear of the leaf's
         swing and of his entry line - (-1.7,2.1) was exactly where his
         threshold stop lands, and the two meshes stood inside each other */
      stage.ma.position.set(-1.45, 0, 1.55);
      stage.ma.rotation.y = faceFrom(-1.45, 1.55, DOORAT.x, DOORAT.z) + Math.PI;
      const ch = stage.chairs[0];
      ch.add(stage.note);
      stage.note.position.set(0, 0.42, 0.02);
      stage.note.rotation.set(Math.PI / 2, 0, 0.4);
    });

    // 0-6.5 black: the morning, three knocks, Ma crossing, his line
    sfx(0.8, 'doorknock', 0.9);
    sfx(2.2, 'hallsteps', 0.5);
    sfx(3.5, 'v5wake1');                          // 1.72 s
    fade(6.5, 7.4, 1, 0);
    camTo(6.5, 16.0, SOFA_END, MIDPUSH, smoothK);
    yawTo(6.5, 16.0, Y_DOOR, Y_DOOR2, smoothK);
    pitchTo(6.5, 16.0, -0.02, -0.03, smoothK);

    // 7.2-10.2 the door opens on the morning corridor; Ma lets him in
    sfx(7.2, 'doorcreak', 0.7);
    tr(7.2, 9.0, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * k; }, smoothK);
    sfx(8.0, 'v5ma1');                            // 2.19 s
    // 10.5-13.5 he steps in and STOPS AT THE THRESHOLD; the house is read
    step(10.5, () => { stage.tangPlay('walk', 0.45); });    // v5.07: on real feet
    step(13.5, () => { stage.tangPlay('idle'); });
    tr(10.5, 13.5, k => {
      stage.tangki.position.set(
        stage.DOORM.x + 0.35 * k, 0, stage.R.zNear + 0.85 - 1.55 * k);
    }, smoothK);
    // a slow look into the flat's heart: the table, the room he was called for
    step(13.5, () => { stage.tangki.rotation.y = faceFrom(-1.85, 1.9, 0.9, 0.0) + Math.PI; });
    // the door swings shut behind him while every eye is on his stillness
    sfx(13.9, 'doorcreak', 0.4);
    tr(13.8, 15.2, k => { stage.doorMain.rotation.y = stage.DOORM_OPEN * (1 - k); }, smoothK);

    // 16-22 he crosses to the KITCHEN DOORWAY and BOWS to the empty dark
    yawTo(16.0, 19.0, Y_DOOR2, Y_KD, smoothK);
    step(16.0, () => {
      stage.tangki.rotation.y = faceFrom(-1.85, 1.9, -2.15, -0.8) + Math.PI;
      stage.tangPlay('walk', 0.65);              // 2.7 m in 3.6 s
    });
    step(19.6, () => { stage.tangPlay('idle'); });
    tr(16.0, 19.6, k => {
      stage.tangki.position.set(
        stage.DOORM.x + 0.35 + (-2.15 - (stage.DOORM.x + 0.35)) * k, 0,
        stage.R.zNear - 0.7 + (stage.KDOOR.z + 0.6 - (stage.R.zNear - 0.7)) * k);
    }, smoothK);
    step(19.6, () => { stage.tangki.rotation.y = faceFrom(-2.15, stage.KDOOR.z + 0.6, KD.x, KD.z) + Math.PI; });
    tr(20.0, 22.2, k => { stage.tangBow = 0.5 * Math.sin(Math.PI * k); }, rawK);
    sfx(18.5, 'v5wake2');                         // 2.19 s: "Why is he bowing..."

    // 22.5-27 he turns to the dining table; the camera pans with him, then
    // HARD CUTS low, under it. Only now, with his path clear, does Ma
    // withdraw to her place by the kitchen - off-frame, behind the pan.
    /* the one true turnaround of the film: from the kitchen dark, 177
       degrees round to the chair — the catwalk take, quickened, under the
       eased start of the walk */
    turnTo(22.5, faceFrom(-2.15, stage.KDOOR.z + 0.6, KD.x, KD.z) + Math.PI,
           faceFrom(-2.15, -0.8, CHX - 0.55, CHZ + 0.4) + Math.PI, 1.6, 'walk', 0.85);
    step(25.8, () => { stage.tangPlay('idle'); });
    tr(22.5, 25.8, k => {
      stage.tangki.position.set(
        -2.15 + (CHX - 0.55 - -2.15) * k, 0,
        stage.KDOOR.z + 0.6 + (CHZ + 0.4 - (stage.KDOOR.z + 0.6)) * k);
    }, smoothK);
    yawTo(22.3, 24.2, Y_KD, faceFrom(MIDPUSH.x, MIDPUSH.z, CHX - 0.55, CHZ + 0.4), smoothK);
    step(23.0, () => {
      /* she turns the way she is about to travel, and WALKS it: 2.6 m over
         4 s is 0.65 m/s, a shade brisker than the take's own 0.48, which
         at this distance and behind the pan reads as unhurried. */
      stage.ma.rotation.y = faceFrom(-1.45, 1.55, -2.45, -0.85) + Math.PI;
      stage.maPlay('walkstart');
    });
    tr(23.0, 27.0, k => {
      stage.ma.position.set(-1.45 + (-2.45 - -1.45) * k, 0, 1.55 + (-0.85 - 1.55) * k);
    }, smoothK);
    step(26.0, () => { stage.maPlay('walkstop'); });   // she arrives, she stops
    step(27.4, () => { stage.ma.rotation.y = 1.2; stage.maPlay('idle'); });
    step(25.8, () => { stage.tangki.rotation.y = faceFrom(CHX - 0.55, CHZ + 0.4, CHX, CHZ) + Math.PI; });
    camTo(24.2, 24.2, LOWCAM, LOWCAM);            // a hard cut down
    yawTo(24.2, 24.2, Y_LOW, Y_LOW);
    pitchTo(24.2, 26.0, 0.14, 0.10, smoothK);     // up, at the seat's underside

    // 26.5-28.5 the hand goes under the seat: the pull
    sfx(26.5, 'notepull', 0.9);
    step(27.3, () => {
      stage.chairs[0].remove?.(stage.note);
      stage.setTangProps(false);                  // the signboard leaves the hand the note takes
      if (!noteToHand()) {                        // no bone yet: the old fixed spot
        stage.tangki.add(stage.note);
        stage.note.position.set(0.2, 1.05, 0.2);
        stage.note.rotation.set(0.3, 0.4, 0.2);
      }
    });

    /* 28.4-30.2 HE STANDS AND TAKES IT TO THE TABLE. The camera comes up
       off the floor with him — the low shot was for the hand under the
       seat, and holding it while he walks away would be a shot of his
       ankles. He crosses the 0.37 m to the table's edge on real feet.  */
    camTo(28.4, 30.2, LOWCAM, MIDCAM, smoothK);
    yawTo(28.4, 30.2, Y_LOW, Y_MID, smoothK);
    pitchTo(28.4, 30.2, 0.10, -0.274, smoothK);
    step(28.4, () => { stage.tangPlay('walk', 0.5); });
    tr(28.4, 29.9, k => {
      stage.tangki.position.set(CHX - 0.55 + (PLACE.x - (CHX - 0.55)) * k, 0,
                                CHZ + 0.4 + (PLACE.z - (CHZ + 0.4)) * k);
    }, smoothK);
    tr(28.4, 29.9, k => {
      const a = faceFrom(CHX - 0.55, CHZ + 0.4, CHX, CHZ) + Math.PI;
      const b = faceFrom(PLACE.x, PLACE.z, TBL_NOTE.x, TBL_NOTE.z) + Math.PI;
      let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d));   // the short way
      stage.tangki.rotation.y = a + d * k;
    }, smoothK);
    step(29.9, () => { stage.tangPlay('idle'); });
    // he leans over the table to set it down, and straightens after
    tr(29.9, 30.3, k => { stage.tangBow = 0.22 * k; }, smoothK);
    tr(30.5, 31.4, k => { stage.tangBow = 0.22 * (1 - k); }, smoothK);

    /* 30.2 THE PLACEMENT — the note leaves his hand for the wood, at
       NOTE_HOME, and the sound is the reveal (Chad: "a sound effect to
       show that the hellnote was placed on the table"). */
    step(30.2, () => { noteToTable(); });
    sfx(30.2, 'noteset', 0.95);

    /* 30.4-41.5 THE INSERT: the TABLE SURFACE, the note lying on it in the
       morning light — the real photographed art, a third of the frame, and
       his robe beyond the near edge. A hard cut, then the slowest push in
       the film. His first words in five chapters of game land here, and
       then the boy names what he is looking at.                        */
    camTo(30.4, 30.4, TBL_CAM, TBL_CAM);          // the hard cut across
    yawTo(30.4, 30.4, Y_TBL, Y_TBL);
    pitchTo(30.4, 30.4, -0.427, -0.427);
    camTo(30.4, 41.5, TBL_CAM,
      { x: TBL_CAM.x - 0.05, y: TBL_CAM.y - 0.04, z: TBL_CAM.z + 0.08 }, smoothK);
    yawTo(30.4, 41.5, Y_TBL, Y_TBL);
    pitchTo(30.4, 41.5, -0.427, -0.427);
    // the black takes him back to his idle; restore() re-homes the note
    step(41.8, () => { stage.tangPlay('idle', 1, 0); stage.setTangProps(true); });
    sfx(31.2, 't5note');                          // 3.55 s: "Here. Under where you sit."
    sfx(35.4, 'v5wake3');                         // 5.15 s: "That's the hell note..."

    tr(40.3, 40.8, () => {}, rawK);
    fade(40.6, 42.6, 0, 1);
    step(42.5, () => { handsRoot.visible = true; });

    c.endFade = 1;
    c.keepFade = true;
  }

  /* ------------------------------------------- A · SEEK EXPERIENCED GUIDANCE
     The sit-down: chapter 4's chair, same framing, opposite light. His
     teaching lands slow across the table, and then the HALLWAY of every
     night scene is examined calmly, in daylight, exactly as the source
     says. Fear gives way to observation.                                */
  function scGuide(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    const Y_TANG = faceFrom(ATTABLE.x, ATTABLE.z, stage.tangki.position.x, stage.tangki.position.z);
    const RISEN = { x: 1.25, y: EYE, z: 1.3 };
    /* (v35.0) on a phone the lens goes straight to the corridor's mouth, clear of him, stops there and widens: half a metre in, all a phone saw of the corridor was
       its bare end wall, for ten seconds of what he says about it */
    const N = narrowOf(api);
    const HALLCAM = { x: 1.15 + 0.95 * N, y: EYE, z: 2.2 - 0.2 * N };
    const HALLIN = { x: 2.05 + 0.05 * N, y: EYE, z: 3.4 - 0.95 * N };   // corridor CENTRE, half a metre in
    if (N) { api.lens(18.0, 23.0, 72, 72 + 16 * N, smoothK); api.lens(30.0, 32.5, 72 + 16 * N, 72, smoothK); }
    const Y_HALL = faceFrom(HALLCAM.x, HALLCAM.z, 2.05, stage.R.zNear + 2.2);

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    sitDown(api, s);
    // he turns to the boy who just sat down at his table
    step(2.6, () => {
      handsRoot.visible = true;                       // his hands on the table
      stage.tangki.rotation.y = faceFrom(
        stage.tangki.position.x, stage.tangki.position.z,
        ATTABLE.x, ATTABLE.z) + Math.PI;
    });
    yawTo(2.8, 4.0, 0, Y_TANG, smoothK);
    pitchTo(2.8, 4.0, -0.06, -0.03, smoothK);
    sfx(2.2, 'teaset', 0.6);
    tr(3.0, 5.0, k => { duck('v5room', 1 - 0.5 * k); }, rawK);

    /* 5.0-15.1 the teaching (10.11 s since v5.15), the tang-ki stepping a
       half-pace in. v5.30: everything after it moved 4.5 s EARLIER — the
       tail was authored for the 14.76 s take this line used to be, so
       since v5.15 the room sat in silence for five seconds after "that is
       why this morning is quiet" (Chad: "a big gap of silence"). One
       breath of air is what the moment wants, not five. */
    sfx(5.0, 't5teachA');
    camTo(6.0, 15.0, ATTABLE,
      { x: ATTABLE.x - 0.08, y: ATTABLE.y + 0.02, z: ATTABLE.z - 0.10 }, smoothK);

    // 16-21.5 he turns for the corridor; the boy rises and follows
    step(16.0, () => { handsRoot.visible = false; });
    /* two legs, because the straight line from the head of the table to the
       corridor mouth clips the table's corner */
    const Y_L1 = faceFrom(0.18, -0.55, 0.3, 0.6) + Math.PI;
    const Y_L2 = faceFrom(0.3, 0.6, 1.55, 2.35) + Math.PI;
    step(16.5, () => { stage.tangki.rotation.y = Y_L1; stage.tangPlay('walk', 0.45); });
    tr(16.5, 18.7, k => {
      stage.tangki.position.set(0.18 + (0.3 - 0.18) * k, 0, -0.55 + (0.6 - -0.55) * k);
    }, smoothK);
    /* v5.07: the corner is WALKED — 38 degrees of yaw eased over the first
       stride of the second leg, feet still going. The turnaround take is
       for turnarounds; on a corner it would spin him past and back. */
    step(18.7, () => { stage.tangPlay('walk', 0.8); });
    yawTr(tr, smoothK, 18.7, 19.4, k => { stage.tangki.rotation.y = Y_L1 + wrapA(Y_L2 - Y_L1) * k; });
    tr(18.7, 21.0, k => {
      stage.tangki.position.set(0.3 + (1.55 - 0.3) * k, 0, 0.6 + (2.35 - 0.6) * k);
    }, smoothK);
    // beside the corridor mouth, looking down the hall
    step(21.0, () => {
      stage.tangki.rotation.y = faceFrom(1.55, 2.35, 2.05, stage.R.zNear + 2.2) + Math.PI;
      stage.tangPlay('idle');
    });
    camTo(17.0, 22.0, ATTABLE, HALLCAM, smoothK);
    yawTo(17.0, 22.0, Y_TANG, Y_HALL, smoothK);
    pitchTo(17.0, 22.0, -0.03, 0.0, smoothK);

    /* 22-28.7 the hallway, calmly (6.69 s): the same corridor as every
       night, with the sun in it. The camera drifts INTO the mouth.      */
    sfx(22.0, 't5hallA');
    /* enter EARLY - by 30 the camera stands inside the mouth, so most of the
       6.7 s line plays over the down-hall view, not over the approach wall.
       The aim also straightens as it enters: Y_HALL was computed from
       HALLCAM and, held from inside, turned half the frame into the
       corridor's right wall at grazing angle.                            */
    camTo(22.5, 25.5, HALLCAM, HALLIN, smoothK);
    const Y_HALLIN = faceFrom(HALLIN.x, HALLIN.z, 2.05, stage.R.zNear + 2.2) - 0.10 * N;
    yawTo(22.5, 25.5, Y_HALL, Y_HALLIN, smoothK);

    // 30-33.5 back to the room; a soft close
    yawTo(30.0, 32.5, Y_HALLIN, faceFrom(2.05, 3.4, 1.3, -0.6), smoothK);
    if (N) camTo(30.0, 33.0, HALLIN, { x: 2.05, y: EYE, z: 3.4 }, smoothK);      // (he turns round into the corridor and ends where he always ended: the old man, and the room behind him)
    sfx(32.7, 'chime', 0.45);
    sfx(34.1, 'breath', 0.5);
    tr(34.0, 35.8, k => { duck('v5room', 0.5 + 0.5 * k); }, rawK);
    fade(36.0, 39.0, 0, 1);
    step(38.9, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* ------------------------------------------------- B · TRUST FEAR ALONE
     The room in his head. He stares at the note and the morning drains:
     the day sounds die, the fog closes, and the poltergeist of chapter 4
     REPLAYS around him, loud and circling — while the bright room stands
     perfectly still. The tang-ki's voice cuts it, and everything releases
     at once. The scare is a lie told by fear, staged honestly.          */
  function scFear(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot } = api;
    /* from the SOFA side: the old spot (0.55, 0.85) had the tang-ki dead on
       the line to the note, and his robe hid the scene's whole subject */
    const AT_TABLE = { x: 1.85, y: EYE, z: 0.75 };
    const Y_NOTE = faceFrom(AT_TABLE.x, AT_TABLE.z, 0.98, -0.27) + 0.04 * narrowOf(api);      // (v35.0) a phone holds the two of them, him and the note

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // he was already watching before you decided anything
    step(0.4, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, AT_TABLE.x, AT_TABLE.z) + Math.PI;
    });
    camTo(0, 2.2, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AT_TABLE, smoothK);
    yawTo(0, 2.2, s.yawRot, Y_NOTE, smoothK);
    /* (v35.0) -0.31, from -0.54: tilted that far down at the note, the upper bar cut his head off at the eyes on a phone and at the mouth on a desktop, and he
       speaks here. The note lies in the lower half of the picture still. */
    pitchTo(0, 2.2, s.pitchX, -0.31, smoothK);

    /* 3-6 the morning drains: the world outside whites into the fog, the
       room's fill dies, the altar ember goes out. Sound first, then light. */
    tr(3.0, 6.0, k => {
      duck('v5room', 1 - 0.95 * k); duck('clock', 1 - k);
      stage.setFogDensity(0.008 + 0.042 * k);
      stage.duskFill.intensity = 0.15 - 0.11 * k;
      stage.altLight.intensity = 0.9 - 0.75 * k;
    }, rawK);
    sfx(5.8, 'heart', 0.5);

    /* 7-15.5 chapter 4's night, replayed by his own head, circling.
       v5.30 (Chad: "make the camera shake more and footsteps louder"):
       the steps come up 3 dB and closer, the chair with them, and the roll
       is two and a half times what it was with a faster tremor riding on
       it — a head that cannot hold still, not a boat. */
    sfx(7.0, 'hallsteps', 1.2);
    sfx(10.0, 'chair', 1.0);
    sfx(12.5, 'hallsteps', 1.1);
    /* (his own shake, to the number: R307. Another of mine stood here from 28 to 30 December 2026) */
    tr(7.0, 15.5, (k, t2) => {
      camera.rotation.z = (Math.sin(t2 * 8.5) * 0.022 + Math.sin(t2 * 23.0) * 0.006) * k;
    }, rawK);
    sfx(15.3, 'boom', 0.6);

    /* 16.5-23.0 his voice cuts through (6.53 s since v5.15). The first
       half lands in the fear; at 19.5 EVERYTHING releases at once and the
       second half lands in a bright, still, unchanged room.             */
    sfx(16.5, 't5fearB');
    /* (v35.0) a TRACK, half a second long: as a step it let go for one frame (the window flashed) and the drain and the shake above, which a film applies again on
       every frame, wrote themselves back on the next, so the bright, still, unchanged room never came, nor its clock */
    tr(19.5, 20.0, (k, t2) => {
      duck('v5room', 0.05 + 0.95 * k); duck('clock', k);
      stage.setFogDensity(0.05 - 0.042 * k);
      stage.duskFill.intensity = 0.04 + 0.11 * k;
      stage.altLight.intensity = 0.15 + 0.75 * k;
    }, smoothK);
    step(19.5, () => { camera.rotation.z = 0; });
    pitchTo(19.5, 22.0, -0.31, -0.10, smoothK);

    /* 24.3-29.9 the boy, shaky (5.64 s). v5.30: 27.0 -> 24.3 — the old cue
       waited on a 9.33 s take that has been 6.53 s since v5.15, so four
       seconds of nothing sat between "you did wrong" and his answer
       (Chad: "a gap of silence"). 1.3 s of air is a person taking that in. */
    sfx(24.3, 'v5fearB1');
    tr(30.2, 32.6, () => {}, rawK);
    fade(32.9, 35.9, 0, 1);
    step(35.8, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* ------------------------------------------------ C · DISMISS EVERYTHING
     A short laugh, a turned back — and the flat declines to be dismissed:
     the room itself dims and the fan stops mid-turn. No ghost, no strings.
     He stops mid-step and does not turn around. (Until v5.24 the curtains
     billowed with no wind as well; Chad took the curtains out of this
     window, so the dim, the stopped fan and his own flinch are the whole
     answer now.)                                                        */
  function scDismiss(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, camera, ghostOpacity, handsRoot, yaw, pitch, mixAngle } = api;
    const AT_TABLE = { x: 1.7, y: EYE, z: 0.6 };  // sofa side: the note in the clear
    const Y_NOTE = faceFrom(AT_TABLE.x, AT_TABLE.z, 0.98, -0.27) + 0.04 * narrowOf(api);
    const TO_WIN = faceFrom(0.2, -0.9, stage.WIN.x, -stage.R.z);

    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    // he watches the dismissal without a word
    step(0.4, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, AT_TABLE.x, AT_TABLE.z) + Math.PI;
    });
    camTo(0, 2.0, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, AT_TABLE, smoothK);
    yawTo(0, 2.0, s.yawRot, Y_NOTE, smoothK);
    pitchTo(0, 2.0, s.pitchX, -0.50, smoothK);

    // 2.8-5.3 "Paper. It's just paper." (2.43 s)
    sfx(2.8, 'v5disC1');

    // 6.2-10 he turns his back on it and walks for the window
    yawTo(6.2, 8.2, Y_NOTE, TO_WIN, smoothK);
    pitchTo(6.2, 8.2, -0.50, -0.02, smoothK);
    camTo(6.2, 10.0, AT_TABLE, { x: 0.2, y: EYE, z: -0.9 }, smoothK);

    // 9.4-15.4 the tang-ki, quiet, behind him (5.96 s since v5.15)
    sfx(9.4, 't5disC');

    /* 15.5-21.8 THE ANSWER — v5.30, to Chad's spec: "after the tangki says
       'caught in its fire', i want the single hellnote to fly off from
       the table with wind physics/movement, and cinematically fly out of
       the window by its own as the camera tracks the hellnote, to end
       that scene, instead of a big gap of nothing right now."

       He has his back to the table, facing the window. The note lifts off
       the wood behind him, trembles up to shoulder height, sails past his
       RIGHT shoulder into frame, and goes out through the window into the
       morning while the camera turns to catch it and follows it out. The
       fan still stops mid-turn and the room still dims for the length of
       it (the v5.15 answer) — the flat answers "just paper" by sending the
       paper away. The path is authored in WORLD space and written into the
       note's table-local frame (the table sits unrotated at TABLE.x/z);
       stage.restore() puts the note back at NOTE_HOME, so nothing here has
       to be undone. `noteflight` is a new sound: one sheet lifting,
       flapping and a low gust, 6.5 s, made for this shot.
       v6.1 (Chad: "reduce the delay after the tangki says 'in its fire'
       and between the hellnote starts flying"): the whole tail 0.8 s
       earlier — his line ends at 15.36 and the paper lifts at 15.6, a
       quarter-second, where it used to wait a full second.              */
    const NW = { x: stage.TABLE.x, z: stage.TABLE.z };     // world -> table-local
    const CAM_C = { x: 0.2, y: EYE, z: -0.9 };             // where he stands, facing the window
    const CAM_D = { x: -0.05, y: EYE, z: -1.55 };          // the step after it
    const FLY0 = 15.6, FLY1 = 21.8;
    const flyAt = (t) => {                                  // the note's world position at cine time t
      const u = Math.max(0, Math.min(1, (t - FLY0) / (FLY1 - FLY0)));
      const e = u * u * (3 - 2 * u);
      // three legs: lift off the table, past the shoulder to the glass, out and away
      let x, y, z;
      if (u < 0.22) { const k = u / 0.22, kk = k * k;
        x = 0.98 - 0.18 * k; y = 0.776 + 0.57 * kk; z = -0.27 - 0.18 * k; }
      else if (u < 0.62) { const k = (u - 0.22) / 0.40;
        x = 0.80 - 1.00 * k; y = 1.35 + 0.20 * Math.sin(Math.PI * k) + 0.10 * k; z = -0.45 - 2.15 * k; }
      else { const k = (u - 0.62) / 0.38;
        x = -0.20 - 0.70 * k; y = 1.55 + 0.55 * k * k; z = -2.60 - 4.90 * k; }
      const s2 = t - FLY0;                                  // the flutter riding on the path
      x += Math.sin(s2 * 7.3) * 0.045 * (1 - 0.5 * e);
      y += Math.sin(s2 * 11.0) * 0.03;
      return { x, y, z, s2 };
    };
    sfx(15.5, 'noteflight', 0.75);
    tr(FLY0, FLY1, (k, t) => {
      const f = flyAt(t);
      stage.note.position.set(f.x - NW.x, f.y, f.z - NW.z);
      // tumbling: a sheet never flies flat
      stage.note.rotation.set(-Math.PI / 2 + Math.sin(f.s2 * 5.1) * 0.9,
                              f.s2 * 2.3,
                              0.5 + Math.sin(f.s2 * 3.7) * 0.8);
    }, rawK);
    // the fan and the dim, as before — the room's answer is now visible too
    tr(15.7, 16.3, k => { stage.fanSpeed = 1 - k; }, rawK);
    tr(20.2, 21.2, k => { stage.fanSpeed = k; }, rawK);
    tr(15.7, 19.2, k => {
      duck('v5room', 1 - 0.7 * Math.sin(Math.PI * k));
      stage.duskFill.intensity = 0.15 - 0.12 * Math.sin(Math.PI * k);
    }, rawK);
    /* the camera: on the window until the paper is in the air behind him,
       then it turns to catch it as it comes past the shoulder and follows
       it out — yaw and pitch aimed at the note every frame, blended in
       from the window heading over the first second so the turn reads as
       a head turn, not a cut. Then a step toward the window after it.   */
    const aimAt = (cam, n) => ({
      yaw: faceFrom(cam.x, cam.z, n.x, n.z),
      pitch: Math.atan2(n.y - cam.y, Math.hypot(n.x - cam.x, n.z - cam.z)) });
    camTo(18.8, 21.8, CAM_C, CAM_D, smoothK);
    tr(16.6, 21.8, (k, t) => {
      const kc = Math.max(0, Math.min(1, (t - 18.8) / 3.0)), ec = kc * kc * (3 - 2 * kc);
      const cam = { x: CAM_C.x + (CAM_D.x - CAM_C.x) * ec, y: EYE, z: CAM_C.z + (CAM_D.z - CAM_C.z) * ec };
      const a = aimAt(cam, flyAt(t));
      const kb = Math.max(0, Math.min(1, (t - 16.6) / 1.0)), eb = kb * kb * (3 - 2 * kb);
      yaw.rotation.y = mixAngle(TO_WIN, a.yaw, eb);
      pitch.rotation.x = -0.02 + (a.pitch - -0.02) * eb;
    }, rawK);
    // the kicked horizon lands as the paper passes his shoulder
    tr(17.5, 18.8, k => { camera.rotation.z = 0.035 * (1 - k); }, rawK);
    step(18.9, () => { camera.rotation.z = 0; });

    // 21.8-23.6 it is gone; he is left looking at the window it went out of
    yawTo(21.8, 23.4, faceFrom(CAM_D.x, CAM_D.z, -0.90, -7.5), TO_WIN, smoothK);
    pitchTo(21.8, 23.4, Math.atan2(2.1 - EYE, Math.hypot(-0.90 - CAM_D.x, -7.5 - CAM_D.z)), 0.02, smoothK);
    tr(23.4, 23.7, () => {}, rawK);
    fade(23.7, 26.7, 0, 1);
    step(26.6, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* --------------------------------------------- D · LEARN AND MOVE FORWARD
     The burning. He takes the note to the home altar, strikes a match,
     and returns what was kept — one bell, the note curling to nothing,
     and the room lifting as if the flat had been holding its breath for
     five chapters. Ma says thank you. The episode ends here.            */
  function scLearn(c, s, api) {
    const { tr, step, sfx, fade, camTo, yawTo, pitchTo, faceFrom, rawK, smoothK,
            duck, stage, ghostOpacity, handsRoot } = api;
    /* (v35.0) on a phone he watches from a step further back, turned between the two of them: from here he stood 39 degrees off the note and a phone sees 18 to a
       side, so he spoke and took it outside the picture of an empty table. The same at the altar: she gave her thanks as an arm at the edge. */
    const N = narrowOf(api);
    const WATCH = { x: 0.18 + 0.27 * N, y: EYE, z: 0.5 + 1.05 * N };      // (v35.0) straight before him, as it was: he stands 17 cm further from the table now
    const Y_TBL = faceFrom(WATCH.x, WATCH.z, 0.98, -0.27) + 0.195 * N + 0.075 * (1 - N);      // (v35.0) a hand's breadth to his side on a wide page: his arm was cut by the edge
    const ALTCAM = { x: -1.45 + 0.55 * N, y: EYE, z: -0.55 + 0.60 * N };
    const Y_ALT = faceFrom(ALTCAM.x, ALTCAM.z, -2.85, -2.15) + 0.078 * N;

    const turnTo = mkTurn(api);
    step(0, () => { ghostOpacity(0); handsRoot.visible = false; });
    camTo(0, 2.4 + 1.1 * N, { x: s.yawPos.x, y: s.yawPos.y, z: s.yawPos.z }, WATCH, smoothK);      // (a phone's place is a step further off: at the same walk)
    yawTo(0, 2.4, s.yawRot, Y_TBL, smoothK);
    pitchTo(0, 2.4, s.pitchX, -0.18, smoothK);

    /* 2-5.3 he takes the note from where he stands. There is no walk here
       and there must not be: the dining set is ringed by its own four
       chairs, and every lane to the old note spot went through one of them
       or through the tabletop. The note lies at his end (NOTE_HOME), 0.68 m
       away — a lean, which is what taking something off a table is.
       v5.07 (Chad): the note is GONE from the table at the bottom of the
       lean and is never seen again — not in his hand, not at the altar.
       "Just show the hell note disappearing from the table when the medium
       approaches the table ... there is no need to show the hell note
       being burnt at the altar because it looks very fake." */
    step(2.0, () => {
      stage.tangki.rotation.y = faceFrom(0.18, -0.55, 0.98, -0.27) + Math.PI;
    });
    tr(2.0, 4.6, k => { stage.tangBow = 0.20 * Math.sin(Math.PI * k); }, rawK);
    sfx(4.8, 'notepull', 0.5);
    step(5.2, () => {
      stage.tangBow = 0;
      stage.note.visible = false;                 // taken; the table is bare
    });
    sfx(5.8, 't5learnD1');                        // 2.59 s: "We return what was kept."

    /* 8.5-13 to the altar, round the near side of the table - the straight
       line runs THROUGH the tabletop. Ma steps up to the edge of the rite,
       frame-left of the altar camera, where her thank-you can land on
       someone the player can see.                                       */
    const Y_D1 = faceFrom(0.18, -0.55, 0.2, 0.15) + Math.PI;
    const Y_D2 = faceFrom(0.2, 0.15, -2.35, -1.75) + Math.PI;
    step(8.5, () => { stage.tangki.rotation.y = Y_D1; stage.tangPlay('walk', 0.3); });
    tr(8.5, 10.6, k => {
      stage.tangki.position.set(0.18 + (0.2 - 0.18) * k, 0, -0.55 + (0.15 - -0.55) * k);
    }, smoothK);
    /* the corner at the table's near end is 115 degrees — a turnaround by
       any honest measure, so the catwalk take carries it, quickened under
       the eased start of the second leg (3.2 m in 2.4 s) */
    turnTo(10.6, Y_D1, Y_D2, 1.6, 'walk', 1.1);
    tr(10.6, 13.0, k => {
      stage.tangki.position.set(0.2 + (-2.35 - 0.2) * k, 0, 0.15 + (-1.75 - 0.15) * k);
    }, smoothK);
    step(13.0, () => {
      stage.tangki.rotation.y = faceFrom(-2.35, -1.75, -2.85, -2.15) + Math.PI;
      stage.tangPlay('idle');
    });
    step(9.0, () => { stage.maPlay('walkstart'); });
    tr(9.0, 13.0, k => {
      stage.ma.position.set(-2.45 + (-2.5 - -2.45) * k, 0, -0.85 + (-1.15 - -0.85) * k);
    }, smoothK);
    step(13.0, () => {
      stage.ma.rotation.y = faceFrom(-2.5, -1.15, -2.85, -2.15) + Math.PI;
      stage.maPlay('idle');                      // she settles to watch the rite
    });
    // and she says her thank-you on the talking take, not standing frozen
    step(24.8, () => { stage.maPlay('talk'); });
    step(27.6, () => { stage.maPlay('idle'); });
    /* (v35.0) HE STEPS BACK TO LET THE OLD MAN BY, AND GOES AFTER HIM. The lens went straight to the altar while the medium came round the table's end, both of them over the
       same metre of floor: at 10 s it stood inside his head, an empty collar at the edge of the picture. He is whole in it now the whole way. */
    const BACK = { x: -0.3 + 0.2 * N, y: EYE, z: 1.35 + 0.05 * N }, Y_BACK = -0.07 - 0.14 * N;
    camTo(8.5, 10.2, WATCH, BACK, smoothK); camTo(10.2, 14.1, BACK, ALTCAM, smoothK);
    yawTo(8.5, 10.2, Y_TBL, Y_BACK, smoothK); yawTo(10.2, 14.1, Y_BACK, Y_ALT, smoothK);
    pitchTo(8.5, 14.1, -0.18, 0.05, smoothK);

    /* 13.6-27 THE RITE AT THE ALTAR — v5.07, to Chad's spec. He reaches
       up to the altar with the torch take (Unarmed Grab Torch From Wall,
       4.58 s, played once and HELD on its last frame: the hand up, holding
       the flame), the match strikes into the reach, the fire takes with a
       12-second crackle (`noteburn` is exactly that sound), and the altar
       light lives with it. No paper is shown burning: "it looks very
       fake". The bell, the room lifting, and Ma's thank-you are as before. */
    step(13.6, () => { stage.tangPlay('torch', 1, 0.25, true); });
    sfx(13.8, 'matchstrike', 0.85);
    tr(14.0, 15.0, k => { stage.altLight.intensity = 0.9 + 3.6 * k; }, rawK);
    sfx(15.2, 'noteburn', 0.85);                  // 12.04 s of fire, the whole hold
    pitchTo(15.0, 16.5, 0.05, 0.12, smoothK);     // the eye rises with the flame
    tr(15.2, 24.0, (k, t2) => {
      stage.altLight.intensity = 4.5 * (0.85 + Math.sin(t2 * 9.5) * 0.15) * (1 - 0.35 * k);
    }, rawK);
    // the hand comes down once the fire has taken
    step(21.5, () => { stage.tangPlay('idle', 1, 0.6); });
    sfx(17.5, 'bellring', 0.7);
    /* the flat exhales: the room's fill light lifts through the burn */
    tr(16.0, 24.0, k => { stage.duskFill.intensity = 0.15 + 0.55 * k; }, smoothK);
    // the blaze settles to an ember once the paper is gone
    tr(24.0, 26.5, k => { stage.altLight.intensity = 2.9 + (1.1 - 2.9) * k; }, smoothK);
    pitchTo(26.0, 29.0, 0.12, 0.05, smoothK);

    /* 25-41 the three goodbyes, in turn, with real air between them. He
       turns from the altar to the boy for the lesson, and the camera leans
       slowly in for the length of it - twenty static seconds was a wall. */
    sfx(25.0, 'v5ma2');                           // 2.12 s
    // he turns from the altar to the boy — the whole way round, on the take
    turnTo(27.5, faceFrom(-2.35, -1.75, -2.85, -2.15) + Math.PI,
           faceFrom(-2.35, -1.75, ALTCAM.x, ALTCAM.z) + Math.PI, 1, 'idle');
    if (N) {      // (v35.0: a phone's lens stood further back for the two of them: it comes in to him as he turns round to speak, and from there goes on as it always did)
      const IN = { x: ALTCAM.x + (-1.45 - ALTCAM.x) * N, y: EYE, z: ALTCAM.z + (-0.55 - ALTCAM.z) * N }, Y_HIM = faceFrom(-1.53, -0.64, -2.35, -1.75) + 0.024;
      camTo(28.0, 31.6, ALTCAM, IN, smoothK); yawTo(28.0, 31.6, Y_ALT, Y_ALT + (Y_HIM - Y_ALT) * N, smoothK);
      camTo(31.6, 44.5, IN, { x: -1.62, y: EYE - 0.02, z: -0.74 }, smoothK);
    } else camTo(28.0, 44.5, ALTCAM, { x: -1.62, y: EYE - 0.02, z: -0.74 }, smoothK);
    sfx(28.2, 't5learnD2');                       // 5.56 s
    sfx(35.0, 'v5learnD');                        // 5.15 s
    sfx(41.0, 'chime', 0.5);

    tr(41.5, 44.5, () => {}, rawK);
    fade(44.5, 47.5, 0, 1);
    step(47.4, () => { handsRoot.visible = true; });

    c.endFade = 1;
  }

  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-CH5.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. The lens sits down at a table: hardly a hand on it there, a person's own when he stands up and walks. */
  const LIFE = {
    intro: { hand: 0.5, breath: 0.4, float: 1, soft: 1, look: 'film', focus: [[0, null], [30.4, { on: [0.98, 0.78, -0.27], k: 0.9 }]] },      // the note on the table sharp, the man who set it down soft behind it
    endA: { hand: 0.25, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film', at: [[16.9, { hand: 0.45, focus: null, place: 0 }], [29.9, { hand: 0.3 }]] },
    endB: 0,      // (a blind judge, 25 Dec 2026: no difference that matters; a tie keeps the film as it is)
    endC: { hand: 0.35, breath: 0.4, walk: 1, soft: 1, look: 'film' },
    endD: { hand: 0.18, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film' }
  };

  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).ch5 = Object.assign(DATA, {
    build(ctx) {
      _THREE = ctx.THREE;
      return build(ctx);
    },
    intro,
    filmLife: LIFE,
    scenes: [scGuide, scFear, scDismiss, scLearn]
  });
})();
