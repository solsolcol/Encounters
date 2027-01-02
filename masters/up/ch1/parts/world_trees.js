  /* ---------------------------------------- parked: cased amulet (.glb) ----
     Built and verified, kept out of this chapter. Flip SHOW_AMULET to true and
     the build step re-embeds amulet.glb; the loading code below is unchanged.   */
  const SHOW_AMULET = false;

  if (SHOW_AMULET) {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.028, 0.075), matDarkWood);
    stand.position.set(0.86, 0.055, 0.52);
    stand.castShadow = stand.receiveShadow = true;
    offering.add(stand);

    assetBytes('amulet').then(buf => new GLTFLoader().parse(buf, '', (gltf) => {
      const amulet = gltf.scene;
      amulet.scale.setScalar(2.2);
      amulet.position.set(0.86, 0.069, 0.52);
      amulet.rotation.set(-0.14, 0, 0);
      amulet.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      offering.add(amulet);
      redoShadows();
    }, (err) => console.warn('amulet failed to load', err)))
      .catch(err => console.warn('amulet failed to load', err));
  }

  /* ---------------------------------------------------------- the tree line */
  /* v6.15: CHAD'S TREES, mixed. Twelve stands of low-poly blobs on a
     cylinder used to be here; the engine's kit deals the four real kinds
     across the same twelve spots, which were picked to stay out of the
     corridor between the spawn point and the void deck. Dark, because this
     is midnight under one moon and the models are lit for daylight. */
  const treeStands = [];
  treeStands.push(plantTrees(world, [
    [-13.5, 7.5, 1.00],    // the original, where it always was
    [-21.5, 12.5, 1.14],
    [-9.5, 18.5, 0.92],
    [-24.5, 3.5, 1.06],
    [11.5, 15.5, 1.04],
    [17.5, 6.0, 0.94],
    [23.5, 17.5, 1.18],
    [-15.0, 26.0, 1.10],
    [8.5, 26.5, 1.00],
    [-27.0, 20.5, 0.98],
    [26.0, 27.5, 1.12],
    [-4.5, 31.0, 0.90],
    /* v6.17 — Chad asked for more of them everywhere. Twenty more, all of
       them OUTSIDE the corridor the twelve were picked to leave open
       (|x| < 7 between the spawn at z = 17 and the void deck at z = 0):
       a second rank behind the first, then an outer ring that closes the
       skyline off at the fog's edge. */
    [-18.5, 4.0, 0.96],  [-11.0, 12.0, 1.08],  [-19.0, 19.0, 0.90],
    [-9.0, 28.5, 1.04],  [-22.0, 30.0, 1.16],  [-30.0, 11.0, 1.02],
    [-31.5, 25.0, 1.10],  [-26.0, 35.5, 0.94],
    [15.5, 10.5, 0.98],  [20.0, 22.0, 1.06],  [10.0, 33.5, 1.12],
    [17.0, 31.0, 0.92],  [29.5, 8.5, 1.08],  [31.0, 20.0, 1.00],
    [24.5, 36.0, 1.14],  [13.0, 41.5, 0.96],
    [-13.0, 40.0, 1.06],  [-2.0, 43.0, 1.10],  [4.0, 37.5, 0.94],
    [-33.0, 3.0, 1.04],
  ].map(([x, z, s]) => ({ x, z, h: 7.6 * s })),
    { seed: 11, tint: new THREE.Color(0.30, 0.34, 0.30), shadow: true, roughness: 0.95, lowKeep: 0.55 }));

  /* ---------------------------------------------------------- atmosphere */
  // drifting smoke from the burner
  const smokeTex = makeSoftDot('rgba(190,190,190,0.55)', 'rgba(190,190,190,0)');
  const SMOKE_N = LOW ? 70 : 130;
  const smokeGeo = new THREE.BufferGeometry();
  const sPos = new Float32Array(SMOKE_N * 3), sSeed = new Float32Array(SMOKE_N);
  for (let i = 0; i < SMOKE_N; i++) {
    sPos[i * 3] = SHRINE.x - 0.2 + (Math.random() - 0.5) * 0.9;
    sPos[i * 3 + 1] = 0.9 + Math.random() * 3.4;
    sPos[i * 3 + 2] = SHRINE.z + (Math.random() - 0.5) * 0.5;
    sSeed[i] = Math.random() * 100;
  }
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const smoke = new THREE.Points(smokeGeo, new THREE.PointsMaterial({
    map: smokeTex, size: 2.4, transparent: true, opacity: 0.038,
    depthWrite: false, blending: THREE.NormalBlending, sizeAttenuation: true
  }));
  world.add(smoke);

  // embers rising from the drum
  const emberTex = makeSoftDot('rgba(255,170,60,1)', 'rgba(255,90,0,0)');
  const EM_N = LOW ? 26 : 48;
  const emGeo = new THREE.BufferGeometry();
  const ePos = new Float32Array(EM_N * 3);
  for (let i = 0; i < EM_N; i++) {
    ePos[i * 3] = SHRINE.x - 0.2 + (Math.random() - 0.5) * 0.4;
    ePos[i * 3 + 1] = 0.8 + Math.random() * 2.5;
    ePos[i * 3 + 2] = SHRINE.z + (Math.random() - 0.5) * 0.4;
  }
  emGeo.setAttribute('position', new THREE.BufferAttribute(ePos, 3));
  const embers = new THREE.Points(emGeo, new THREE.PointsMaterial({
    map: emberTex, size: 0.075, transparent: true, opacity: 0.6,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  world.add(embers);

  /* THE VOID DECK, THE BURNER AND WHAT IS LAID ROUND IT, AS THEY REALLY ARE (1 Jan 2027, Chad's R396: "improve the void deck and the overall environment better. The fire in the incense burner also needs to be improved, along with the offerings near the burner needs to be replaced with real models"). Modelled from photographs of our older blocks
     (masters/up/ch1/deck): the tiles, the two-tone pillars, the beams, two lifts, the stone tables; a steel drum burnt in for years, its hatch, its holes; mandarins, huat kueh, ang ku kueh, tea, candles, gold paper, his own nine joss sticks now standing in tins of ash. Every wall and pillar is where his is; what stood for each is laid aside, never taken out, and is still what the player walks against.
     The light of the fire was followed once over all of it, and goes up and down with the flames (fire.mjs), which are fire: whoever turns `fireLight` down, a scene or an ending, turns all of it down */
  let FIRE = null, DECKLIT = null, BURNLIT = null; const emberBed = [], FIRE_T = { t: 0 }, FULL = 14;
  if (ctx.props && ctx.props.told.on && ctx.props.place) { const PR = ctx.props, OLD = /^props:(stonetable|letterbox|batten|conduit|pipe):/, was = () => { const L = [deckFloor, deckCeil, deckBack]; for (const o of world.children) if (o.isMesh && (o.geometry === deckPillar || OLD.test(o.name))) L.push(o); offering.traverse(o => { if (o.isMesh && o !== drum && o !== ash && !jossTips.includes(o) && !/^place:|^props:/.test(o.name) && (o.parent !== offering || o === mat)) L.push(o); }); return L; };
    const how = { sun: [0, 1, 0], gain: 0.95, power: 0, top: 1.0 }, lit = (U) => { U.hour({ amb: [0.38, 0.39, 0.42], sun: 0, night: 1.1, lamps: 1 }); U.fireFull = U.nk.value; }; PR.place(world, 'ph_deck', { ...how, paints: { floor: [2.10, 2.10, 2.30], dado: [2.40, 1.90, 1.90], wall: [1.80, 1.95, 2.10], soffit: [1.05, 0.72, 0.45], beam: [0.93, 0.84, 0.70] }      /* (held against his own, paint by paint, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027) */, glint: { at: [SHRINE.x - 0.2, 1.05, SHRINE.z], col: [1, 0.26, 0.04] }, nightTop: [0.38, 2.8], nightTint: [1.06, 0.94, 0.62], light: ['ph_decka', 'ph_deckb'], night: ['ph_deckan', 'ph_deckbn'], shade: 'ph_decks', env: 'ph_deckenv', with: was, then: (g, U) => { g.position.y = -0.008; g.updateMatrixWorld(true); lit(U); DECKLIT = U; grounded.position.y = 0.008; grounded.updateMatrixWorld(true); } });
    const B = new THREE.Group(); B.name = 'burner'; B.position.y = -0.45; drum.add(B); PR.place(B, 'ph_burner', { ...how, nightTop: [8.0], still: false, light: ['ph_burnera'], night: ['ph_burneran'], shade: 'ph_burners', env: 'ph_burnerenv', with: () => [{ traverse: (f) => f(drum) }, ash], then: (g, U) => { lit(U); BURNLIT = U; g.traverse(o => { if (/^place:ember/.test(o.name)) emberBed.push(o); }); } });
    if (PR.fire) { FIRE = PR.fire(drum, { at: [0, 0.27, 0], h: 1.9, gain: 0.66, light: fireLight, full: FULL, clock: () => FIRE_T.t, burst: () => Math.max(0, Math.min(1, ((embers.material.size || 0.075) - 0.075) / 0.38)) }); if (FIRE) embers.material.visible = false; } }

