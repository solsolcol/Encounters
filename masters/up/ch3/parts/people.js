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

