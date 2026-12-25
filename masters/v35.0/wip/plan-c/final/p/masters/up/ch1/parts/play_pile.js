  /* ------------------------------------------- the pile: an interactable ---
     The one thing in this scene you can act on, so it is built as a real
     object rather than scattered instances: a heap you can look at, walk up
     to and touch. It carries its own highlight — a ring on the floor and a
     soft shell around the heap — which comes up as you get near, so it reads
     as interactable without a word of UI. The notes are thin boxes, not
     planes, so the heap has volume from every angle.                        */

  const PILE_POS = new THREE.Vector3(SHRINE.x + 1.15, 0, SHRINE.z + 1.55);
  const PILE_R = 0.40;                       // footprint of the heap
  const INTERACT_R = 5.0;                    // close enough to act on it
  const HIGHLIGHT_R = 8.0;                   // close enough to notice it glowing

  const pile = new THREE.Group();
  pile.position.copy(PILE_POS);
  world.add(pile);

  const pileMat = new THREE.MeshStandardMaterial({ map: noteTex, roughness: 0.86 });
  const pileNoteGeo = new THREE.BoxGeometry(0.30, 0.009, 0.18);
  const pileNotes = [];
  for (let i = 0; i < 30; i++) {
    const r = Math.sqrt(Math.random()) * PILE_R;
    const a = Math.random() * Math.PI * 2;
    const n = new THREE.Mesh(pileNoteGeo, pileMat);
    n.position.set(Math.cos(a) * r,
                   0.008 + (1 - r / PILE_R) * 0.20 * Math.random(),   // a mound
                   Math.sin(a) * r * 0.88);
    n.rotation.set((Math.random() - 0.5) * 0.55,
                   Math.random() * Math.PI * 2,
                   (Math.random() - 0.5) * 0.55);
    n.castShadow = true; n.receiveShadow = true;
    pile.add(n);
    pileNotes.push(n);
  }

  // the highlight: a ring on the floor and a soft shell over the heap, both
  // additive so they read as light rather than as paint
  const pileRing = new THREE.Mesh(
    new THREE.RingGeometry(PILE_R + 0.10, PILE_R + 0.24, 44),
    new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      depthWrite: false, fog: false }));
  pileRing.rotation.x = -Math.PI / 2;
  pileRing.position.y = 0.032;
  pileRing.visible = false;
  pile.add(pileRing);

  /* The border itself is drawn the way outlines have always been drawn: each
     note again, a little larger and inside out. Only the parts that poke out
     past the real note are ever seen, which is exactly a rim of light around
     the heap's silhouette. A glow volume was tried first and was worse — it
     sat over the paper and turned the whole heap milky grey.                */
  const pileOutlineMat = new THREE.MeshBasicMaterial({
    color: 0x63d6c8, transparent: true, opacity: 0, side: THREE.BackSide,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const pileOutline = new THREE.Group();
  pileOutline.visible = false;
  pile.add(pileOutline);
  for (const n of pileNotes) {
    const o = new THREE.Mesh(pileNoteGeo, pileOutlineMat);
    o.position.copy(n.position);
    o.rotation.copy(n.rotation);
    o.scale.set(1.09, 2.6, 1.14);        // the notes are thin: the edge needs the height
    pileOutline.add(o);
  }

  /* The mark. A ring on the floor says "this is a thing"; the exclamation says
     "and it is waiting for you". It carries further than the ring does — you
     should be able to pick it out from the deck entrance — and it bobs, so it
     reads as a marker rather than as part of the scene. A sprite, so it faces
     you from every angle without any work.                                    */
  const MARK_R = 15.0;                       // you can see it from this far out

  /* The glyph is drawn as shapes, not as text. A web font is still loading when
     this canvas is painted, so ctx.fillText('!') would silently come out in
     whatever the fallback happens to be — which is how you end up with a pale
     bar and no dot. A stem and a dot are three lines of geometry and always
     look like an exclamation mark.                                            */
  function makeMark() {
    const s = 256, [c, ctx] = cnv(s);
    const glyph = (fill, w) => {
      ctx.fillStyle = fill;
      ctx.beginPath();                       // tapered stem
      ctx.moveTo(s / 2 - w, 34);
      ctx.lineTo(s / 2 + w, 34);
      ctx.lineTo(s / 2 + w * 0.52, 156);
      ctx.lineTo(s / 2 - w * 0.52, 156);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();                       // and the dot
      ctx.arc(s / 2, 205, w * 0.95, 0, Math.PI * 2);
      ctx.fill();
    };
    ctx.shadowColor = 'rgba(99,214,200,0.95)';
    ctx.shadowBlur = 26;
    glyph('#06201C', 32);                    // dark rim, so it survives firelight
    ctx.shadowBlur = 0;
    glyph('#EFFFFB', 23);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  // sizeAttenuation off: a marker should be the same size on screen whether you
  // are across the deck or standing on it
  const pileMarkGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeSoftDot('rgba(99,214,200,0.50)', 'rgba(99,214,200,0)'),
    transparent: true, depthWrite: false, fog: false, sizeAttenuation: false,
    blending: THREE.AdditiveBlending }));
  pileMarkGlow.scale.setScalar(0.34);
  const pileMark = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeMark(), transparent: true, depthWrite: false, fog: false,
    sizeAttenuation: false }));
  pileMark.scale.setScalar(0.115);

  const pileMarkRoot = new THREE.Group();
  pileMarkRoot.position.y = 1.15;
  pileMarkRoot.visible = false;
  pileMarkRoot.add(pileMarkGlow, pileMark);
  pile.add(pileMarkRoot);

  const _pileNdc = new THREE.Vector3();
  const _ray = new THREE.Raycaster();
  const _ptr = new THREE.Vector2();

  function pileDist() {
    return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z);
  }
  // The camera's world matrix is refreshed by the renderer, so anything asking
  // where a thing is on screen mid-frame would be answering for the previous
  // frame's orientation — one frame stale is enough to leave a prompt up after
  // you have turned away from what it refers to.
  function syncCamera() {
    camera.updateWorldMatrix(true, false);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  }
  function pileScreen() {                     // normalised device coords of the heap
    syncCamera();
    return _pileNdc.set(PILE_POS.x, 0.15, PILE_POS.z).project(camera);
  }
  function pileInView() {
    const n = pileScreen();
    return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
  }

  // Is this screen point on the heap? A heap of paper is a small target on a
  // phone, so a tap that lands near it counts too — missing by ten pixels
  // should not mean nothing happens.
  function pointerHitsPile(cx, cy) {
    if (pileDist() > INTERACT_R) return false;
    syncCamera();
    _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
    _ray.setFromCamera(_ptr, camera);
    if (_ray.intersectObjects(pileNotes, false).length) return true;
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
    // game furniture, not part of a film — everything off while a scene plays
    if (getState() === 'cine') {
      pileMarkRoot.visible = pileRing.visible = pileOutline.visible = false;
      pileMat.emissive.setRGB(0, 0, 0);
      return;
    }
    const dist = pileDist();

    // the mark carries further than the highlight, and keeps moving so it never
    // reads as a bit of scenery
    const mark = THREE.MathUtils.clamp(
      (MARK_R - dist) / (MARK_R - INTERACT_R) * 1.9, 0, 1);   // fully on well before you arrive
    pileMarkRoot.visible = mark > 0.01;
    if (pileMarkRoot.visible) {
      const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
      pileMarkRoot.position.y = 1.22 + Math.sin(t * 1.9) * 0.10;
      pileMark.material.opacity = mark;
      pileMark.scale.setScalar(0.115 * (0.93 + beat * 0.11));
      pileMarkGlow.material.opacity = mark * beat * 0.55;
    }

    const near = THREE.MathUtils.clamp(
      (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
    const g = near * (0.62 + 0.38 * Math.sin(t * 2.6));
    const on = near > 0.01;
    pileRing.visible = pileOutline.visible = on;
    if (!on) { pileMat.emissive.setRGB(0, 0, 0); return; }
    // additive light goes white long before it goes bright, so these stay low
    // enough for the jade to survive against the fire
    pileRing.material.opacity = g * 0.58;
    pileOutlineMat.opacity = g * 0.44;
    pileMat.emissive.setRGB(0.015 * g, 0.055 * g, 0.05 * g);   // a hint, not a wash
  }

