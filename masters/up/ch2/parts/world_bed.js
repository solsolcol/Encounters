    /* ---------------------------------------------------------- the bed */
    /* Against the left wall but NOT against it: the 20 cm the frame stands
       off the plaster is the whole chapter. */
    /* v5.17 · the bed is Chad's model now, and its LENGTH follows from his
       geometry rather than the other way round. The model is 0.786 wide by
       1.756 long; scaled so its width is BED.w — which is what keeps the
       twenty-centimetre gap between it and the wall exactly where five
       scenes and the whole premise expect it — its length comes out at
       2.12. The primitive placeholder is built to the same figures, so the
       gap planes, the blockers and the headboard end agree whether or not
       the download ever lands.                                          */
    const BED = { x: -1.22, z: -0.45, w: 0.95, len: 2.12, top: 0.50 };
    const bed = new THREE.Group();
    bed.position.set(BED.x, 0, BED.z);
    world.add(bed);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(BED.w, 0.30, BED.len), matWoodDark);
    frame.position.y = 0.20;
    frame.castShadow = true; frame.receiveShadow = true;
    bed.add(frame);
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(BED.w - 0.04, 0.18, BED.len - 0.06), matSheet);
    mattress.position.y = 0.44;
    mattress.castShadow = true; mattress.receiveShadow = true;
    bed.add(mattress);
    const blanket = new THREE.Mesh(
      new THREE.BoxGeometry(BED.w - 0.02, 0.07, BED.len * 0.62), matBlanket);
    blanket.position.set(0, 0.55, BED.len * 0.16);
    blanket.castShadow = true; blanket.receiveShadow = true;
    bed.add(blanket);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(BED.w - 0.22, 0.11, 0.34), matSheet);
    pillow.position.set(0, 0.585, -BED.len / 2 + 0.26);
    pillow.castShadow = true;
    bed.add(pillow);
    // headboard, at the window end
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(BED.w, 0.62, 0.05), matWoodDark);
    headboard.position.set(0, 0.55, -BED.len / 2 - 0.02);
    headboard.castShadow = true;
    bed.add(headboard);

    /* -------------------------------------------------------- THE GAP ----
       The interactable, and the engine reaches it through the same
       `stage.pile.*` handle chapter 1's heap of notes uses. Fictionally it is
       a slot of darkness twenty centimetres wide; mechanically it is the one
       thing in this chapter you can act on.

       It is built as an unlit black plane standing in the slot, because a
       shadow is not dark enough — the streetlight rakes right along that wall
       and would light the floor of a real gap. This one takes no light at
       all, which is why your eye keeps going back to it.                  */
    const GAP = { x: -R.x + 0.10, z: -0.10 };
    const gap = new THREE.Group();
    gap.position.set(GAP.x, 0, GAP.z);
    world.add(gap);

    const gapDark = new THREE.Mesh(new THREE.PlaneGeometry(0.20, BED.len + 0.1), matVoid);
    gapDark.rotation.x = -Math.PI / 2;
    gapDark.position.set(0, 0.012, BED.z - GAP.z);
    gap.add(gapDark);
    /* (2 Jan 2027, Chad's R457, "Why zavier's room in ep 1 has surfaces that are totally black?": its dark stood 0.62 high, a hand's breadth over the mattress, and ended there in a ruled line: seen over the bed it was a black board on the wall. The slot is as dark as ever down where nothing reaches; it takes the wall's light away by degrees, from the blanket's edge down, and is all black a hand below it) */
    const gapSoft = new THREE.PlaneGeometry(BED.len + 0.1, 0.62, 24, 31), gapVeil = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, transparent: true, depthWrite: false, vertexColors: true });
    { const at = gapSoft.attributes.position, n = at.count, c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const k = Math.max(0, Math.min(1, (0.56 - (at.getY(i) + 0.31)) / 0.24)), e = Math.max(0, Math.min(1, (BED.len / 2 + 0.05 - Math.abs(at.getX(i))) / 0.16)); c[i * 4 + 3] = k * k * (3 - 2 * k) * (0.35 + 0.65 * e); } gapSoft.setAttribute('color', new THREE.BufferAttribute(c, 4)); }
    const gapBack = new THREE.Mesh(gapSoft, gapVeil);
    gapBack.rotation.y = Math.PI / 2;
    gapBack.position.set(-0.09, 0.31, BED.z - GAP.z);
    gap.add(gapBack);

    /* the highlight, exactly as chapter 1 marks its heap: a ring on the
       floor for "this is a thing", and a mark above it that carries further
       and keeps moving, for "and it is waiting for you" */
    const gapRing = new THREE.Mesh(
      new THREE.RingGeometry(0.30, 0.44, 40),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        depthWrite: false, fog: false }));
    gapRing.rotation.x = -Math.PI / 2;
    gapRing.position.y = 0.03;
    gapRing.visible = false;
    gap.add(gapRing);

    const markGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(99,214,200,0.50)', 'rgba(99,214,200,0)'),
      transparent: true, depthWrite: false, fog: false, sizeAttenuation: false,
      blending: THREE.AdditiveBlending }));
    markGlow.scale.setScalar(0.34);
    const mark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeMark(cnv), transparent: true, depthWrite: false, fog: false,
      sizeAttenuation: false }));
    mark.scale.setScalar(0.115);
    const markRoot = new THREE.Group();
    markRoot.position.y = 1.05;
    markRoot.visible = false;
    markRoot.add(markGlow, mark);
    gap.add(markRoot);

    /* ------------------------------------------------------- the wardrobe */
    const WARD = { x: R.x - 0.31, z: -0.95, w: 0.60, len: 1.24, h: 2.05 };
    const wardrobe = new THREE.Group();
    wardrobe.position.set(WARD.x, 0, WARD.z);
    world.add(wardrobe);
    const wardBody = new THREE.Mesh(
      new THREE.BoxGeometry(WARD.w, WARD.h, WARD.len), matWood);
    wardBody.position.y = WARD.h / 2;
    wardBody.castShadow = true; wardBody.receiveShadow = true;
    wardrobe.add(wardBody);
    // the doors, and the left one is not quite shut
    const wardDoorGeo = new THREE.BoxGeometry(0.035, WARD.h - 0.14, WARD.len / 2 - 0.02);
    const wardDoorL = new THREE.Mesh(wardDoorGeo, matWoodDark);
    wardDoorL.position.set(-WARD.w / 2 - 0.018, WARD.h / 2, -WARD.len / 4);
    wardDoorL.castShadow = true;
    wardrobe.add(wardDoorL);
    const wardDoorR = new THREE.Mesh(wardDoorGeo, matWoodDark);
    wardDoorR.position.set(-WARD.w / 2 - 0.018, WARD.h / 2, WARD.len / 4);
    wardDoorR.castShadow = true;
    wardrobe.add(wardDoorR);
    // the slot of black where it stands open
    const wardGapMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(WARD.len / 2 - 0.06, WARD.h - 0.2), matVoid);
    wardGapMesh.rotation.y = -Math.PI / 2;
    wardGapMesh.position.set(-WARD.w / 2 + 0.005, WARD.h / 2, -WARD.len / 4);
    wardrobe.add(wardGapMesh);
    wardDoorL.rotation.y = -0.34;
    wardDoorL.position.z -= 0.10;
    wardDoorL.position.x += 0.05;

    /* ------------------------------------------------- desk, chair, books */
    /* v5.17 · likewise the desk: Chad's study table is 1.40 by 0.91 at the
       0.74 top a desk has, so the footprint here is his, and it moved left
       and back to take it — against the far wall, clear of the wardrobe's
       corner (which starts at x 1.29), still under the window. The
       primitive is built to the same box, so blockers() fences the real
       desk and the hell note lands on the real wood.                    */
    const DESK = { x: 0.40, z: -1.705, w: 1.40, d: 0.91, top: 0.74 };
    const desk = new THREE.Group();
    desk.position.set(DESK.x, 0, DESK.z);
    world.add(desk);
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(DESK.w, 0.04, DESK.d), matWood);
    deskTop.position.y = DESK.top;
    deskTop.castShadow = true; deskTop.receiveShadow = true;
    desk.add(deskTop);
    const legGeo = new THREE.BoxGeometry(0.05, DESK.top, 0.05);
    const legX = DESK.w / 2 - 0.06, legZ = DESK.d / 2 - 0.06;
    const deskLegs = [];
    for (const [lx, lz] of [[-legX, -legZ], [legX, -legZ], [-legX, legZ], [legX, legZ]]) {
      const l = new THREE.Mesh(legGeo, matWoodDark);
      l.position.set(lx, DESK.top / 2, lz);
      l.castShadow = true;
      desk.add(l);
      deskLegs.push(l);
    }
    // schoolbooks, stacked and slightly out of true
    const bookMats = [0x7a2f2a, 0x2c4a63, 0x6a5a2c].map(c =>
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }));
    const books = [];
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.028, 0.29), bookMats[i]);
      b.position.set(-0.30 + i * 0.012, DESK.top + 0.035 + i * 0.029, 0.02 + i * 0.008);
      b.rotation.y = (i - 1) * 0.07;
      b.castShadow = true;
      desk.add(b);
      books.push(b);
    }
    // and the hell note, flat on the desk where he left it
    const noteMat = new THREE.MeshStandardMaterial({
      map: noteTex, roughness: 0.88, side: THREE.DoubleSide });
    const heroNote = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.144), noteMat);
    heroNote.rotation.set(-Math.PI / 2, 0, 0.34);
    /* v5.17: the front edge of the desk, not the middle. Chad's table comes
       with its own lamp, notebook, pen and water bottle, and the middle —
       where the primitive's bare top let the note lie — is where they are. */
    heroNote.position.set(-0.10, DESK.top + 0.024, 0.30);
    desk.add(heroNote);

    // the desk lamp, off — a shape in the dark, not a light
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 12), matMetal);
    lampBase.position.set(0.44, DESK.top + 0.03, -0.12);
    desk.add(lampBase);
    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.34, 8), matMetal);
    lampArm.position.set(0.44, DESK.top + 0.20, -0.12);
    lampArm.rotation.z = 0.22;
    desk.add(lampArm);
    const lampHead = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.11, 14, 1, true), matMetal);
    lampHead.material.side = THREE.DoubleSide;
    lampHead.position.set(0.36, DESK.top + 0.36, -0.12);
    lampHead.rotation.set(2.5, 0, 0.5);
    desk.add(lampHead);

    const chair = new THREE.Group();
    chair.position.set(DESK.x + 0.10, 0, DESK.z + DESK.d / 2 + 0.30);
    chair.rotation.y = 0.24;
    world.add(chair);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.04, 0.40), matWood);
    seat.position.y = 0.45; seat.castShadow = true;
    chair.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.46, 0.035), matWood);
    back.position.set(0, 0.68, -0.18); back.castShadow = true;
    chair.add(back);
    for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.45, 0.035), matWoodDark);
      l.position.set(lx, 0.225, lz);
      chair.add(l);
    }

    /* ------------------------------------------------------------ the door */
    const door = new THREE.Group();
    /* Hinged on the jamb at the low-x side, and it opens OUTWARD, into the
       corridor. That sign is the whole contract every scene here works to,
       so it is written down rather than left to be re-derived:

         rotation.y  0     shut, flush in the frame
                    -0.62  ajar, which is how the night starts
                    -1.38  wide open, the leaf flat against the corridor wall

       Positive would swing it into the bedroom, through the wardrobe. Both
       scenes that touch this door used to open it by adding a POSITIVE
       number to the ajar angle, which drove it toward shut — the mother
       arrived by closing the door in your face, and leaving the room meant
       walking into the leaf.                                             */
    door.position.set(DOOR.x - DOOR.w / 2, 0, R.z);
    world.add(door);
    const doorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(DOOR.w, DOOR.h, 0.04), matPaint);
    doorLeaf.position.set(DOOR.w / 2, DOOR.h / 2, 0);
    doorLeaf.castShadow = true; doorLeaf.receiveShadow = true;
    door.add(doorLeaf);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), matMetal);
    knob.position.set(DOOR.w - 0.08, 1.02, -0.05);
    door.add(knob); if (ctx.props) ctx.props.swap(doorLeaf, 'leaf', { kind: 'panel', knob: 1, at: 1.02, with: knob, paint: { leaf: matPaint } });      // (v35.0, seam 128: rails, stiles and sunk panels, its knob on both sides)
    const DOOR_AJAR = -0.62;                   // how far open the night starts
    const DOOR_OPEN = -1.38;                   // and how far it goes when it goes
    door.rotation.y = DOOR_AJAR;

    // the architrave, so the opening is a doorway and not a hole cut in a wall
    const jambMat = new THREE.MeshStandardMaterial({ color: 0xc8c2b4, roughness: 0.8 });
    /* Trim sits 6-8 mm CLEAR of the wall's cut faces. A jamb face in the
       same plane as the cut it wraps is two surfaces at one depth value,
       and that flickers as the camera moves; the sliver of reveal that
       shows plaster instead is invisible and stable. */
    for (const [w, h, x, y] of [[0.044, DOOR.h + 0.06, DOOR.x - DOOR.w / 2 - 0.028, (DOOR.h + 0.06) / 2],
                                [0.044, DOOR.h + 0.06, DOOR.x + DOOR.w / 2 + 0.028, (DOOR.h + 0.06) / 2],
                                [DOOR.w + 0.14, 0.052, DOOR.x, DOOR.h + 0.034]]) {
      const j = new THREE.Mesh(new THREE.BoxGeometry(w, h, R.wall + 0.02), jambMat);
      j.position.set(x, y, R.z + R.wall / 2);
      world.add(j);
    }

    /* ------------------------------------------------------ the corridor --
       What is on the other side of that door. It used to be a 2.6 m square of
       floor and one blank wall — enough while nobody ever went out there, and
       then scene C walked into it, turned the wrong way and spent four
       seconds looking at grey plaster. So it is a passage now: the one every
       flat of this age has, bedrooms off one side, the living room glowing at
       the far end, and a batten light nobody switches on at night.

       All of it is set dressing. `bounds` stop the player at z = 2.0, twenty
       centimetres short of the doorway, so nothing out here is ever walked on
       except by a cutscene — which is also why none of it is a blocker.   */
    /* `hz0` is the OUTSIDE face of this room's near wall — the plaster
       somebody standing in the corridor can put a hand on. The room's own
       wall is a box of depth R.wall CENTRED on R.z + R.wall/2, so it runs
       from R.z to R.z + R.wall, and the corridor starts where it stops.
       Half a wall out and everything hung on this face ends up buried in
       it, which is how the light switch spent its first draft inside the
       plaster with 8 mm of it poking into the bedroom.                   */
    const hz0 = R.z + R.wall;                   // the corridor's near face
    const HALL = { d: 1.56, x0: -3.4, x1: 3.6, z0: hz0, z1: hz0 + 1.56 };
    const hz1 = HALL.z1;                        // the inner face of its far wall
    const hallW = HALL.x1 - HALL.x0, hallMidX = (HALL.x0 + HALL.x1) / 2;

    const hallFloor = new THREE.Mesh(laid(hallW, HALL.d + 0.1), matFloor);
    hallFloor.rotation.x = -Math.PI / 2;
    hallFloor.position.set(hallMidX, 0.004, (hz0 + hz1) / 2);
    hallFloor.receiveShadow = true;
    world.add(hallFloor);
    const hallCeil = new THREE.Mesh(new THREE.PlaneGeometry(hallW, HALL.d + 0.1), matCeil);
    hallCeil.rotation.x = Math.PI / 2;
    hallCeil.position.set(hallMidX, R.h, (hz0 + hz1) / 2);
    world.add(hallCeil);

    function hallWall(w, h, d, x, y, z) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matWall);
      m.position.set(x, y, z);
      m.receiveShadow = true;
      world.add(m);
      return m;
    }
    // the far side of the passage, and the two stretches of near wall either
    // side of this room — the room's own near wall closes the middle
    hallWall(hallW, R.h, R.wall, hallMidX, R.h / 2, hz1 + R.wall / 2);
    hallWall(-R.x - HALL.x0, R.h, R.wall, (HALL.x0 - R.x) / 2, R.h / 2, hz0 - R.wall / 2);
    hallWall(HALL.x1 - R.x, R.h, R.wall, (R.x + HALL.x1) / 2, R.h / 2, hz0 - R.wall / 2);
    // the far end is closed; the near end keeps going, to the living room
    hallWall(R.wall, R.h, HALL.d, HALL.x1 + R.wall / 2, R.h / 2, (hz0 + hz1) / 2);

    // skirting, the same 9 cm the room has, so the two floors read as one flat
    for (const [w, x, z] of [[hallW, hallMidX, hz1 - 0.015],
                             [-R.x - HALL.x0, (HALL.x0 - R.x) / 2, hz0 + 0.015],
                             [HALL.x1 - R.x, (R.x + HALL.x1) / 2, hz0 + 0.015]]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, 0.03), skirtMat);
      s.position.set(x, 0.045, z);
      world.add(s);
    }

    /* Her door, shut, in the near wall past this room — which is the door
       heard opening in scene B, four seconds before she is. */
    const mumDoor = new THREE.Mesh(new THREE.BoxGeometry(0.80, 2.02, 0.04), matPaint);
    mumDoor.position.set(2.55, 1.01, hz0 + 0.0225); // back face just off the wall plane
    world.add(mumDoor);
    const mumKnob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), matMetal);
    mumKnob.position.set(2.22, 1.02, hz0 + 0.06);
    world.add(mumKnob); if (ctx.props) ctx.props.swap(mumDoor, 'leaf', { kind: 'panel', knob: 1, at: 1.02, hand: -1, with: mumKnob, paint: { leaf: matPaint } });

    /* The batten light on the corridor ceiling. It is not a light — the hall
       light already is — it is what a lit corridor looks like it comes from,
       so its brightness is driven off hallLight every frame in updateFire. */
    const hallTube = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.10),
      new THREE.MeshBasicMaterial({ color: 0x1a1c20, fog: false }));
    hallTube.position.set(DOOR.x + 0.30, R.h - 0.05, hz0 + HALL.d * 0.5);
    world.add(hallTube);

    // the switch by the door, and the family photograph opposite it: two
    // small things at eye height that say somebody lives here
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.012), jambMat);
    plate.position.set(DOOR.x - DOOR.w / 2 - 0.20, 1.28, hz0 + 0.008);
    world.add(plate);
    /* A calendar, the free kind from a provision shop. It is here for a
       composition reason as much as a decorating one: the shot at the end of
       scene C looks straight down this stretch of wall, and a metre of
       unbroken plaster in the corner of frame reads as an unfinished set. */
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xbfae90, roughness: 0.92 }));
    cal.position.set(0.06, 1.44, hz0 + 0.006);
    world.add(cal);
    const calTop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.045, 0.014),
      new THREE.MeshStandardMaterial({ color: 0x8c2118, roughness: 0.85 }));
    calTop.position.set(0.06, 1.635, hz0 + 0.010);
    world.add(calTop);
    const photoFrame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.02), matWoodDark);
    photoFrame.position.set(DOOR.x + 0.90, 1.52, hz1 - 0.012);
    world.add(photoFrame);
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.19),
      new THREE.MeshStandardMaterial({ color: 0x6b6257, roughness: 0.9 }));
    photo.position.set(DOOR.x + 0.90, 1.52, hz1 - 0.0245); // proud of the frame face, or the print flickers against it
    photo.rotation.y = Math.PI;
    world.add(photo);

    /* The living room, off the near end of the passage and around a corner:
       a lamp somebody left on, four metres away and out of sight. It reaches
       the far end of the corridor and nothing else — the room's own night is
       a streetlight through louvres and stays that way.                   */
    const livingGlow = new THREE.PointLight(0xffc98e, LOW ? 0.5 : 0.8, 4.2, 1.8);
    livingGlow.position.set(HALL.x0 - 0.6, 1.55, hz0 + 0.9);
    scene.add(livingGlow); owned.push(livingGlow);

