  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, makeSoftDot, loadImageTexture, redoShadows,
            assetBytes, rescueTextures, getState, startDecision, worldSfx, warmSounds, soundOff, HEAD_RE, unifySkeletons, plantTrees,
            makeHellNote } = ctx;
    const treeStands = [];                                // (CP5: World M's, chapter 4's — freed before the sweep, v6.15)

    /* (the v21.1 TDZ law: everything a builder or a frame asks for is declared up here, before anything is built) */
    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };
    const noteTex = tex(makeHellNote());                  // the contract wants one (the engine's note prop reads it at boot)
    const mats = [];
    const M = (o) => { const m = new THREE.MeshStandardMaterial(o); mats.push(m); return m; };
    const B = (o) => { const m = new THREE.MeshBasicMaterial(o); mats.push(m); return m; };   // unlit: a screen, a glow, a painted view
    /* the room's live parts, read and moved by the frame and the films (declared here, before anything is built: the
       v21.1 dead-zone law) */
    const roomLive = { glow: [], bulb: null, screen: null, monitor: null, drawer: null, clockC: null, clockX: null, clockTex: null, clockShown: '',
                       fan: null, fanK: 1, fanA: 0, louvre: null, louvreT: 0, view: null, viewTex: {}, viewState: '', floorGlow: null,
                       embers: [], door: null, corridor: null, tvGlow: null, box: null, boxLid: null, boxKey: null, boxDrum: null, card: null,
                       cups: [], bowls: [], toys: [], drinkAt: [], jug: null, mat: null, yantPrint: null, yantDone: false, receipts: [], kids: null,
                       screenGlow: [], ceilLamp: null, ceilGlow: [], viewSky: null, viewGround: null, pinwheel: null, yantBoard: null,
                       look: null, lookName: 'NIGHT', lookK: { lamp: 1, screens: 1, ceil: 0 } };
    const wallNow = () => performance.now() / 1000;
    let DESK_DRAWER_Z = -1.49;                            // (the drawer's shut place, set where it is built)

    /* ------------------------------------------------------------- the map */
    const SX = 250, MX = -250;                            // WORLD S's and WORLD M's x
    const ROOM  = { x0: -1.6, x1: 1.6, z0: -1.8, z1: 1.8, H: 2.7 };
    const WIN   = { z0: -0.2, z1: 1.0, y0: 0.9, y1: 2.1 };            // on the right wall (x 1.6)
    const ALTAR = { x0: 1.12, x1: 1.60, z0: -0.30, z1: 1.10, top: 0.70, riser: 0.10 };
    /* (CP4, by photograph: the cabinet is 0.48 deep, so the riser stands clear of the window's sill — the first one, at the
       wall, put the sill through the three's legs — and the offerings lie in three rows on the runner in front of each,
       §4.1 1: the cup and the drink at the back, the bowl of sand in the middle, the sweets and the toy at the front) */
    const RISER = { x: 1.47, d: 0.14, z0: -0.14, z1: 0.94 };
    const ROW = { back: 1.345, mid: 1.262, front: 1.175 };
    const MAT   = { x: 0.62, z: 0.40 };                   // where he sits, before the altar, facing it (+x)
    const DESK  = { x0: -1.0, x1: 0.3, z0: -1.8, z1: -1.22, top: 0.74 };
    const BED   = { x0: -1.6, x1: -0.64, z0: -0.6, z1: 1.4, top: 0.48 };   // chapter 4's bed, its head to the back (the films sit on it)
    const DOOR  = { x: 0.9, w: 0.84, h: 2.05 };           // on the front wall (z 1.8)
    const R_ARRIVE = { x: 0.9, z: 1.25 };                 // just inside the door, facing into the room
    const SHOP  = { x0: -4.5, x1: 4.5, z0: -7.0, z1: 0.0, H: 2.9 };   // WORLD S, local (chapter 4's World H numbers)
    const MALL  = { x0: -14, x1: 14, z0: 0.0, z1: 5.0, H: 3.6 };
    const RCNT  = { x0: 2.9, x1: 3.5, z0: -1.0, z1: -3.9, top: 1.0 };   // the owner's counter, its face to −x
    const OWN   = { x: 3.98, z: -2.45 };                  // the owner, behind it, facing −x
    const S_SPAWN = { x: SX + 2.30, z: -2.45 };           // the counter's front, facing him (DATA.spawn)
    /* the three, LEFT to RIGHT as he faces them (he faces +x at both, so left is −z): the red one, the shy one, the
       little one — heights in metres with their bases (§4.1 1) */
    const KIDS = [
      { key: 'red',    asset: 'kumanred',    h: 0.26, slot: 0, preset: 'RED',   lens: 84, motif: 'k5red',    toy: 'car',      capTurns: 1.5, yieldSecs: 4.0 },
      { key: 'shy',    asset: 'kumanshy',    h: 0.20, slot: 1, preset: 'AMBER', lens: 90, motif: 'k5shy',    toy: 'ball',     capTurns: 1.5, yieldSecs: 2.0 },
      { key: 'little', asset: 'kumanlittle', h: 0.24, slot: 2, preset: 'BLUE',  lens: 62, motif: 'k5lonely', toy: 'pinwheel', capTurns: 2.0, yieldSecs: 0.6, auto: true }
    ];
    const ALTAR_Z = [0.05, 0.40, 0.75];                   // each one's place along the riser
    /* where the three stand: on the riser's gilt cap (its top 0.808), 2 mm over it (v24.2, L5-11: at the riser's own top,
       0.806, their bases were 2 mm INSIDE the gilt and their soft shadows, 1 mm under each base, under it — never drawn) */
    const KID_BASE = ALTAR.top + ALTAR.riser + 0.010;
    /* WORLD S · the owner's glass (local numbers): the red cloth's middle on its top face (the 16 mm sheet is centred on
       the counter's top, 1.0) and the three on it, left to right as he faces them (−z is his left); the music box past
       the little one, short of the empty stand; his card on the cloth's front, before the shy one, where the three are in
       a phone's frame (by photograph: laid past the red one, as first built, a phone's narrow view held neither it nor
       its mark when the order said to read it); his pen at his working end (by the counter's own measures: the stand at
       z −2.0, its wood from −3.08) */
    const CNT = { x: 3.22, y: 1.009, z: -2.62, w: 0.34, l: 0.66 };
    const CNT_Z = [-2.83, -2.62, -2.41];
    const CNT_BOX = { x: 3.24, z: -2.20 }, CNT_CARD = { x: 3.10, z: -2.62 }, CNT_PEN = { x: 3.14, z: -3.115 };
    const CARD_HX = 0.049, CARD_HZ = 0.035;               // his card's half-size: 98 mm away from him (its lines' length), 70 across
    const KID_LOD = 0.55;                                 // the near level inside this (§6: only for a figure in macro — the mat is 0.88 m off)
    const KID_DIST = 1.25;                                // and the lightest past this (the door, the bed: §6, CP4's measure)

    /* ----------------------------------------------------------- materials */
    const matProxy  = M({ color: 0x8d7a66, roughness: 0.9 });
    /* THE MUSIC BOX's (§4.1 1, §4.0b) and HIS CARD's: one in his room and one on the owner's glass — the same box and
       the same card, before he gives them (CP5: built by one function, the card's sheet drawn once) */
    const mBoxW = M({ color: 0x5a3a22, roughness: 0.45 }), mBoxBrass = M({ color: 0xc8a050, roughness: 0.3, metalness: 0.85 }),
          mBoxFelt = M({ color: 0x8a1e22, roughness: 0.95 });
    let tInlayT = null, tCardT = null;
    const tCard = () => tCardT || (tCardT = tex(makeOwnerCardT(THREE, cnv, cardLines())));
    /* the counter's live parts (World S, §4.0b), declared here with the room's (the v21.1 dead-zone law): the things he
       sets down on the glass (`sets`), the three on their cloth, the box, the card, the pen and the bag; the lens leaning
       over the glass to the little one (`lean`); the owner's look into a film's lens (`ownerLook`) */
    const cntLive = { sets: [], kidSet: [null, null, null], bundleSet: null, clothSet: null, boxSet: null, cardSet: null, penSet: null,
                      bagSet: null, box: null, bag: null, lean: null, owner: null, ownerLook: 0, lookPt: null, opened: false,
                      helloOn: false, lull: false, boxOpen: 0, boxOpenTo: 0, windT: 0, view: null, boxSrc: null };   // (v24.5: boxSrc, the box's own loop)

    const world = new THREE.Group();
    scene.add(world);
    const worldR = new THREE.Group(); world.add(worldR);
    const worldS = new THREE.Group(); worldS.position.x = SX; world.add(worldS);   // its own numbers, offset
    const worldM = new THREE.Group(); worldM.position.x = MX; worldM.visible = false; world.add(worldM);

    const walls = [], solids = [];
    const box = (w, h, d, x, y, z, mat, parent = world, cast = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = cast && !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };

    /* ------------------------------------------------- one parse per asset */
    function parseOnce(key) {
      if (!parsedGlb.has(key)) {
        parsedGlb.set(key, assetBytes(key).then(BUF => new Promise((res, rej) =>
          new GLTFLoader().parse(BUF, '', (gltf) => {
            rescueTextures(gltf, BUF);
            if (unifySkeletons) unifySkeletons(gltf.scene);
            res({ scene: gltf.scene, animations: gltf.animations });
          }, rej))));
      }
      return parsedGlb.get(key);
    }

