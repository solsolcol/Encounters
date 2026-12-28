    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v31.0/parts/c_cast.js)
       Three people made here end to end his way (the plan's 4; R35 to R55 of episode 5 chapter 1: a reference in his A pose,
       measured; Meshy's model with no pose setting; rigged at Meshy with NO finger bones; Meshy's own takes on each one's
       own rig, played as they come; no code pass on their hands, `P.ht = null`): ONE BODY EACH, so nothing is cast twice.
         cast.desmond  DESMOND, the devotee (Singaporean Chinese, mid forties, glasses, a plain T-shirt, shorts, the hotel's
                       slippers): at his door, in the lift, on the fifth floor, at the lift through BACK AWAY, in the lobby
         cast.pim      PIM, the night receptionist (Thai, late forties, the hotel's pale blouse and its name badge): at her
                       counter
         cast.lily     AUNTIE LILY, a devotee in her sixties (ending B's night, ending D's breakfast)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock
       (take, hold, rest, talk). Their story's importance gives each the full body within 2.2 m (v26.5: `skins`). Nobody is
       a block figure: a body is not drawn at all until its model has landed (v21.16). */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    const at0 = (p, k) => (STATION[p] && STATION[p][k]) || null;
    /* THEIR TAKES, Meshy's own on each one's own rig (masters/v31.0/people/people.sh): standing rest Idle_3, the rig's own
       Walking, a standing chat (Stand_and_Chat), talking (Desmond's Talk_with_Hands_Open; Pim's and Lily's
       Talk_with_Right_Hand_Open), listening (Desmond's Listening_Gesture), seated (Chair_Sit_Idle_M, played only in its
       upright stretch, c_yfilm.js SITWIN, and never shown below the chest: its hands lie in the thighs (R7, R17); Lily's
       talk while seated Sitting_Answering_Questions) */
    const TAKES = {
      desmond: { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Hands_Open', chat: 'Stand_and_Chat', listen: 'Listening_Gesture', sit: 'Chair_Sit_Idle_M' },
      pim:     { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat' },
      lily:    { rest: 'Idle_3', walk: 'Walking', talk: 'Talk_with_Right_Hand_Open', chat: 'Stand_and_Chat', sit: 'Chair_Sit_Idle_M', sittalk: 'Sitting_Answering_Questions' }
    };
    /* (v35.0, R291) WHO HAS A FACE THAT MOVES WEARS IT IN THE PLACE OF THE FULL BODY: the same body, `<key>hf` (c_zzface.js); where its file is not in the build, the full body as it was */
    const FULL53 = (n) => (have('p53' + n + 'hf') ? 'p53' + n + 'hf' : 'p53' + n + 'h');
    function castOne(name, key, st) {
      const S0 = st || { x: 0, z: 0, ry: 0 }, T = TAKES[name];
      /* (R15: "The guy in glasses walks way too slowly". Their Walking is Meshy's own, ON THE SPOT: its hips travel nowhere
         (measured: 0.002 mm over its 1.067 s), so the play's pace, read from that travel, fell to its floor of 0.6 m a second,
         and to 0.48 on the fifth floor, where it was slowed again: a fifth of his own pace and under half a walk's. `pace`
         asks the people's machinery to read the pace from the foot that is down, as it does for the library's walks: under
         a body that stays where it is, a planted foot goes back at the pace the body would go forward) */
      const P = mkPerson(key, S0.x, S0.z, S0.ry, { y: 0, take: T.rest, talk: T.talk, skins: { 0: FULL53(name) }, blobW: 0.7, blobD: 0.5,
        headDamp: { [T.talk]: [0.5] }, hdBones: ['Spine', 'neck', 'Head'], pace: true,
        /* (v35.0) Meshy's Walking begins with the same picture twice: once a cycle the whole body stood dead still for a thirtieth of a second. The cycle is cut from its second picture to its last, which is its first again */
        loops: { Walking: [1 / 30, 32 / 30, 0] } });
      P.home = { x: S0.x, z: S0.z, ry: S0.ry, y: 0 };
      P.ht = null;                                                 // (R45 to R55: no code pass on a hand made here)
      /* (R7: in PLAY he can be seen from anywhere, so a person speaks there without the talking take's gesture: Desmond's
         Talk_with_Hands_Open presses an elbow 5 to 6 cm into his side, Pim's and Lily's sink a hand in a thigh, measured on
         their own skins (tools/probes/e5c3arms.mjs RUN=lab); the films show the gesture only from the chest up) */
      P.stillTalk = true;
      P.hidden = !st; P.group.visible = false;
      return P;
    }
    cast.desmond = castOne('desmond', 'p53desmond', at0('knock', 'desmond'));
    /* (v35.0) THE HOLLOWS OF HIS NOSE ARE DARK. The model's own nostrils are painted the colour of his cheeks to their very back, so near him in the lift each held a pale bead, like a stud. The points that lie in the two hollows (along two lines into each, measured on his near body's file from the tip of his nose at `k`,
       in the file's own units: a unit is 0.85 m) are darkened, 380 of its 196,000, and nothing else of him; a file made again with its nostrils dark (the faces' own tool darkens them) needs none of it */
    function noseDark(q, k) {
      const g = q.geometry, p = g.attributes.position, n = g.attributes.normal; if (!p || !n || g.attributes.color) return;
      const N = p.count, c = new Uint8Array(N * 3).fill(255), P = new THREE.Vector3(), U = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), D = new THREE.Vector3(), cl = (v) => Math.max(0, Math.min(1, v)); let did = 0;
      for (let i = 0; i < N; i++) { P.fromBufferAttribute(p, i); P.x -= k[0]; P.y -= k[1]; P.z -= k[2]; if (Math.abs(P.x) > 0.024 || P.y > 0.016 || P.y < -0.023 || P.z > -0.008 || P.z < -0.052) continue;
        const s = P.x < 0 ? -1 : 1; let w = 0; U.fromBufferAttribute(n, i).normalize(); A.set(s * 0.014, -0.012, -0.0185);
        for (const back of [false, true]) { if (back) B.set(s * 0.0134, -0.0092, -0.037); else B.set(s * 0.0122, 0.006, -0.04);
          B.sub(A); const t = cl(D.copy(P).sub(A).dot(B) / B.lengthSq()); D.copy(A).addScaledVector(B, t).sub(P); const r = D.length(), f = U.dot(D) / (r + 1e-9);
          w = Math.max(w, back ? cl((0.0066 - r) / 0.0018) * cl((-0.0215 - P.z) / 0.004) : Math.max(cl((0.0088 - r) / 0.003) * cl((f - 0.15) / 0.35), cl((0.006 - r) / 0.0016))); }
        if (w > 0.004) { did++; c[i * 3] = 255 * (1 - 0.895 * w); c[i * 3 + 1] = 255 * (1 - 0.934 * w); c[i * 3 + 2] = 255 * (1 - 0.944 * w); } }
      if (did < 100 || did > 2000) { console.warn('p53desmondh: his nostrils are not where they were measured (' + did + ' points): left as they are'); return; }
      g.setAttribute('color', new THREE.BufferAttribute(c, 3, true)); for (const m of [].concat(q.material)) { m.vertexColors = true; m.needsUpdate = true; }
    }
    if (FULL53('desmond') === 'p53desmondh' && have('p53desmondh')) parseOnce('p53desmondh').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) noseDark(q, [-0.000244, 0.796625, 0.143437]); }); }).catch(() => {});      // (its own failure is told where the body is landed)
    cast.pim = castOne('pim', 'p53pim', at0('lobby', 'pim'));
    /* (v35.0, R240 to R242) HER BADGE SAYS HER NAME. The model's own is a white plate with nothing on it. The letters are laid on it, eight points measured on her body's file (where each lies as the body is bound, and how much of each bone it goes with, the badge's own share), so they go with her chest as the badge does, on her near body
       and her far one */
    whenReady(cast.pim, (P) => {
      const near = P.lv && P.lv[1] && P.lv[1][0]; if (!near || !near.skeleton) return;
      const BN = ['Spine01', 'LeftShoulder', 'Spine02', 'LeftArm'], ix = BN.map(n => near.skeleton.bones.findIndex(b => b.name === n)); if (ix.some(i => i < 0)) { console.warn('p53pim: a bone her badge goes with is not there: it stays blank'); return; }
      const AT = [[0.07384, 0.53065, 0.12174, 0.39, 0.38, 0.23, 0], [0.10014, 0.52929, 0.11609, 0.36, 0.41, 0.22, 0.01], [0.12469, 0.52951, 0.10833, 0.31, 0.39, 0.22, 0.08], [0.14876, 0.52977, 0.1001, 0.28, 0.38, 0.2, 0.14], [0.07497, 0.50807, 0.13676, 0.42, 0.32, 0.26, 0], [0.09986, 0.50719, 0.1309, 0.4, 0.35, 0.25, 0], [0.12535, 0.508, 0.12256, 0.34, 0.35, 0.24, 0.08], [0.14915, 0.5074, 0.11462, 0.32, 0.37, 0.23, 0.08]];
      const g = new THREE.BufferGeometry(), p = [], n = [], u = [], si = [], sw = []; AT.forEach((a, i) => { const s = a[3] + a[4] + a[5] + a[6]; p.push(a[0], a[1], a[2]); n.push(0.247, 0.536, 0.807); u.push((i % 4) / 3, i < 4 ? 1 : 0); si.push(...ix); sw.push(a[3] / s, a[4] / s, a[5] / s, a[6] / s); });
      g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex([4, 5, 1, 4, 1, 0, 5, 6, 2, 5, 2, 1, 6, 7, 3, 6, 3, 2]); owned.push(g);
      const [c, x] = wCanvas(320, 108); x.clearRect(0, 0, 320, 108); x.fillStyle = '#182c5c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 72px Arial, Helvetica, sans-serif'; x.fillText('PIM', 160, 44); x.font = '22px Arial, Helvetica, sans-serif'; x.fillText('Reception', 160, 92);
      const m = new THREE.MeshStandardMaterial({ map: tex(done(THREE, c, false)), roughness: 0.6, metalness: 0, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }); mats.push(m);
      const q = new THREE.SkinnedMesh(g, m); q.name = 'the name on her badge'; q.frustumCulled = false; q.castShadow = q.receiveShadow = false; q.renderOrder = 1; near.parent.add(q); q.bind(near.skeleton, near.bindMatrix);
    });
    cast.lily = castOne('lily', 'p53lily', null);
    /* v35.0 (R238 to R242): THE THREE STAND AS PEOPLE STAND, in the films alone: what is laid is laid over their takes and the ways above for the one picture and taken off again (src/people/index.mjs). Their standing takes rock from foot to foot without stopping, the head 12 cm to and fro (two judges of this chapter, of both versions alike: "everybody rocks, by up to a third of the
       picture, while the lens stays put"): a fifth of that is left, and now and then a change of leg. Their walks, starts, stops and turns are gathered here already, so those are let be */
    if (ctx.lib) { const OWN = { not: ['play'], pace: false, soft: false, ease: false, turns: 520, rock: true }; ctx.lib.people(THREE, { who: {
      desmond: { ...OWN, P: () => cast.desmond, seed: 41, leg: 0.5 }, pim: { ...OWN, P: () => cast.pim, seed: 37, leg: 0.6 }, lily: { ...OWN, P: () => cast.lily, seed: 61, leg: 0.6, slow: 1.2 } } }); }
    /* (v35.0, R240 to R242) THE FOLDS UNDER THEIR ARMS ARE CLOTH. As an arm moves in, the web of cloth at the armpit folds over and its inner side shows: drawn as an inner side is, lit from behind, it stood as a dark (on Desmond a pale) scrap with hard edges, a hole in the blouse. There, and only there (within 9 to 13 cm of the two
       places, measured in each body's file over every take they stand and sit in), the inner side takes its light as the cloth beside it does, the face it turns mirrored toward the lens, so the light runs on over the fold. Sleeves' and collars' insides stay as dark as they were */
    function foldLit(mt, a, b) {
      if (!mt || mt.userData.foldLit) return; mt.userData.foldLit = true; const was = Object.prototype.hasOwnProperty.call(mt, 'onBeforeCompile') ? mt.onBeforeCompile : null, A = { value: new THREE.Vector3(...a) }, B2 = { value: new THREE.Vector3(...b) };
      mt.onBeforeCompile = (sh, r) => { if (was) was.call(mt, sh, r); sh.uniforms.uPitA = A; sh.uniforms.uPitB = B2;
        const put = (s, at, add) => { if (!s.includes(at)) console.warn('e5c3: a fold\'s light has no place in this shader', at); return s.replace(at, add); };
        sh.vertexShader = put(put(sh.vertexShader, '#include <common>', '#include <common>\nuniform vec3 uPitA, uPitB; varying float vPit;'), '#include <begin_vertex>', '#include <begin_vertex>\nvPit = smoothstep(0.130, 0.090, min(distance(position, uPitA), distance(position, uPitB)));');
        sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', '#include <common>\nvarying float vPit;'), '#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (!gl_FrontFacing && vPit > 0.0) { vec3 fv = normalize(vViewPosition), fo = -normal; normal = normalize(mix(normal, fo - 2.0 * min(dot(fo, fv), 0.0) * fv, vPit)); }'); };
      mt.needsUpdate = true;
    }
    const PITS53 = { lily: [[0.206, 0.393, 0.071], [-0.210, 0.389, 0.066]], desmond: [[0.191, 0.393, 0.075], [-0.226, 0.360, 0.016]] };
    for (const [P0, [a, b]] of [[cast.lily, PITS53.lily], [cast.desmond, PITS53.desmond]]) {
      whenReady(P0, (P) => { for (const q of P.lv[1] || []) for (const mt of [].concat(q.material)) foldLit(mt, a, b); });
      if (P0 && have(P0.key + 'h') && FULL53(P0.key.slice(3)) === P0.key + 'h') parseOnce(P0.key + 'h').then(({ scene: s }) => { if (alive) s.traverse(q => { if (q.isSkinnedMesh) for (const mt of [].concat(q.material)) foldLit(mt, a, b); }); }).catch(() => {});      // (its own failure is told where the body is landed)
    }

    /* ================================================================ WHAT SPIRIT VISION SEES (the plan's 4 and 6): nothing on
       the people; the force through 508's door is the play's and the films' own (c_play.js, c_yfilm.js) */

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase (null: not in the place) */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.room; worldAt = p;
      standAt(cast.desmond, st.desmond || null);
      standAt(cast.pim, st.pim || null);
      standAt(cast.lily, st.lily || null);
      if (place && st.at) { yaw.position.set(st.at.x, EYE, st.at.z); yaw.rotation.y = st.at.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      if (FACES53) FACES53.before(); peopleTick(wdt, st !== 'cine');                // (their faces: c_zzface.js)
      if (st !== 'cine') { if (FACES53) FACES53.near(); peopleLevels(); if (FACES53) FACES53.mid(); lodTick(); }
      if (FACES53) FACES53.play(wdt, st);
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('room', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)) && (!FACES53 || FACES53.stand()); }
