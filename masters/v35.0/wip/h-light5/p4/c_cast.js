    /* ================================================================ THE CHAPTER'S SHARED CAST (masters/v32.0/parts/c_cast.js;
       the plan's 5.3 and 7). NINE PEOPLE WALK BEHIND HIM, each ONE BODY (nothing is cast twice):
         cast.ryan     RYAN (NEW, the tracker's CP3.2): Auntie Lily's quiet nephew, about 23, on his first outing; the one who
                       sees it without wanting to. The story turns on him: his full body within 2.2 m and in every close shot
         cast.jason    JASON (NEW, CP3.3): about 32, his phone always out; wants a ghost and sees nothing all night
         cast.lily     AUNTIE LILY, cast.desmond DESMOND: the last chapter's two, the same two people (declared)
         cast.benny    UNCLE BENNY, cast.rose AUNTIE ROSE, cast.meiling MEI LING (CP3.5: three of the Wai Kru's crowd of
                       episode 4 chapter 3, people the player has never been told a name for, each given Meshy's own Walking
                       and talk on its own rig and its clothes' colours changed; never one of the three he has retired)
         cast.ravi, cast.mala  RAVI and MALA of episode 4 chapter 4, the family of his first case, on the outing as themselves
                       (the "two more" of the plan's 7: no lines, the back of the line; declared)
       Each a person of chapter 3's machinery (mkPerson), posed by the films' clock (pose) and by the play's wall clock (take,
       rest, talk). Made here his way (R35 to R55 of episode 5 chapter 1): Meshy's model, rig (no finger bones) and takes,
       played as they come; no code pass on their hands (`P.ht = null`). Nobody is a block figure: a body is not drawn at all
       until its model has landed (v21.16).
       UNTIL A ROLE'S OWN BODY LANDS, ONE OF THE GAME'S OWN PEOPLE WEARS IT (the tracker's M1; CAST_STANDINS, declared in the
       head's `placeholders`): the build is not deployed with a stand-in in it (the tracker's rule 1; checked at M9) */

    /* ---------------------------------------------------------------- THE COPIED LAWS THE PEOPLE'S MACHINERY READS
       (episode 5 chapter 1's, as it stands: assemble.py pins its sha1): Grandmaster Pho's posture numbers and looks (he is
       not in this chapter; the machinery names them), chapter 3's numbers for a body seated cross-legged */
//@@COPY 5075-6852 :: /* R43 (Chad, 18 Nov 2026: "There are also some skin colour bits on the back of his robe that can be easily seen

    /* ---------------------------------------------------------------- A BODY'S ELBOW LIFT (episode 5 chapter 1's R104, copied
       with the people: laid only on a body given `P.lift5`: nobody here) */
//@@COPY 6991-7020 :: const _lfA = new THREE.Vector3(), _lfB = new THREE.Vector3()

    /* ---------------------------------------------------------------- THE CAST */
    const cast = {};
    /* (the roles, who wears each until its body lands, and what is declared: a_roles.js, read before build()) */
    function castOne(name) {
      const R = ROLES[name].use, sk = {}; if (R.full) sk[0] = R.full; if (R.mid) sk[2] = R.mid;
      const o = { y: 0, take: R.rest, talk: R.talk || null, skins: sk, blobW: 0.75, blobD: 0.55, pace: true };
      if (R.meshy) { o.hdBones = ['Spine', 'neck', 'Head']; if (R.talk) o.headDamp = { [R.talk]: [0.5] }; }
      const P = mkPerson(R.key, 0, 0, 0, o);
      P.name54 = name; P.takes54 = R;
      P.ht = null;                                                 // (R45 to R55 of episode 5 chapter 1: no code pass on a hand made here)
      /* (R7 of the last chapter: in PLAY a person can be seen from anywhere, so one speaks there without the talking take's
         gesture, which presses an elbow or a hand into its own body on some of these rigs; the films show the gesture only
         where its arms have been measured clear: tools/probes/armclip.js, the tracker's CP3.4) */
      P.stillTalk = true;
      P.hidden = true; P.group.visible = false;
      return P;
    }
    const NINE = ['ryan', 'jason', 'lily', 'desmond', 'benny', 'rose', 'meiling', 'ravi', 'mala'];
    for (const n of NINE) cast[n] = castOne(n);

    /* ---------------------------------------------------------------- SLIPPERS FOR THE TWO WHO CAME BAREFOOT (15 Dec 2026: Ravi
       and Mala wear episode 4 chapter 4's bodies, made barefoot at home; on a night road a bare foot is what his R56 refused
       on the uncle). A pair of rubber slippers made here for each, fitted to that person's own feet as the near body is bound
       (every skin of a person is bound to the same bones: addLevel): each sole cut to the foot's own outline in the bind pose,
       a heel piece riding the foot's bone and a toe piece the toe's, so it bends with the step; one wide band over the instep
       along the foot's own top, 3 mm off it. A part's points are laid in the skin's bind space and the part is carried by its
       bone with that bone's inverse bind matrix, as the skin's own points are */
    const _slv = new THREE.Vector3();
    function slipperBone(P, nm) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const k in P.bone) if (re.test(k)) return P.bone[k]; return null; }
    function slippersOn(P, colour) {
      if (P.slip54) return; const sm = P.lv && P.lv[1] && P.lv[1][0]; if (!sm || !sm.skeleton) return;
      const geo = sm.geometry, pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight; if (!pos || !si || !sw) return;
      const bones = sm.skeleton.bones, inv = sm.skeleton.boneInverses, mat = new THREE.MeshStandardMaterial({ color: colour, roughness: 0.88, metalness: 0 });
      mats.push(mat); P.slip54 = [];
      for (const S of ['Left', 'Right']) {
        const foot = slipperBone(P, S + 'Foot'), toe = slipperBone(P, S + 'ToeBase'); if (!foot) continue;
        const iF = bones.indexOf(foot), iT = toe ? bones.indexOf(toe) : -1; if (iF < 0) continue;
        const pts = [];
        for (let k = 0; k < pos.count; k++) { let w = 0; for (let j = 0; j < 4; j++) { const bi = si.getComponent(k, j); if (bi === iF || (iT >= 0 && bi === iT)) w += sw.getComponent(k, j); }
          if (w < 0.5) continue; _slv.fromBufferAttribute(pos, k).applyMatrix4(sm.bindMatrix); pts.push([_slv.x, _slv.y, _slv.z]); }
        if (pts.length < 30) continue;
        let y0 = Infinity; for (const q of pts) y0 = Math.min(y0, q[1]);
        /* the foot's length axis: from its bone's joint (the ankle) toward the toe's joint, laid flat */
        const jF = new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(inv[iF]).invert());
        const jT = iT >= 0 ? new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(inv[iT]).invert()) : null;
        let ax = jT ? [jT.x - jF.x, jT.z - jF.z] : [0, 1]; { const l = Math.hypot(ax[0], ax[1]) || 1; ax = [ax[0] / l, ax[1] / l]; }
        const lat = [ax[1], -ax[0]], low = pts.filter(q => q[1] < y0 + 0.035);
        const U = (q) => (q[0] - jF.x) * ax[0] + (q[2] - jF.z) * ax[1], V = (q) => (q[0] - jF.x) * lat[0] + (q[2] - jF.z) * lat[1];
        let u0 = Infinity, u1 = -Infinity; for (const q of low) { const u = U(q); u0 = Math.min(u0, u); u1 = Math.max(u1, u); }
        if (!(u1 - u0 > 0.12)) continue;
        u0 -= 0.008; u1 += 0.012;
        /* the outline: at 14 steps along the foot, the sole as wide as the foot's own bottom there (and 5 mm more), smoothed */
        const N = 14, side = [];
        for (let i = 0; i <= N; i++) { const u = u0 + (u1 - u0) * i / N, band = low.filter(q => Math.abs(U(q) - u) < (u1 - u0) / N);
          let a = 0, b = 0; for (const q of band) { const v = V(q); a = Math.min(a, v); b = Math.max(b, v); }
          side.push([a - 0.005, b + 0.005]); }
        for (let r = 0; r < 2; r++) for (let i = 1; i < N; i++) { side[i][0] = (side[i - 1][0] + side[i][0] * 2 + side[i + 1][0]) / 4; side[i][1] = (side[i - 1][1] + side[i][1] * 2 + side[i + 1][1]) / 4; }
        /* the tip and the heel rounded: their widths drawn in toward the middle */
        for (const [i, k] of [[0, 0.55], [1, 0.85], [N, 0.6], [N - 1, 0.88]]) { const m = (side[i][0] + side[i][1]) / 2; side[i] = [m + (side[i][0] - m) * k, m + (side[i][1] - m) * k]; }
        const W = (u, v, y) => [jF.x + ax[0] * u + lat[0] * v, y, jF.z + ax[1] * u + lat[1] * v];
        const uT = jT ? U([jT.x, jT.y, jT.z]) : Infinity, yb = y0 - 0.013, yt = y0 + 0.004;
        /* the sole in two pieces at the toe's joint: each a ring of side walls and a top and a bottom face */
        const piece = (i0, i1, bone, binv) => {
          const P3 = [], ring = (y, ins) => { const L = [], R = []; for (let i = i0; i <= i1; i++) { const u = u0 + (u1 - u0) * i / N; L.push(W(u, side[i][0] + ins, y)); R.push(W(u, side[i][1] - ins, y)); } return L.concat(R.reverse()); };
          const bot = ring(yb, 0), top = ring(yt, 0.003), n = bot.length, tri = (a, c, d) => P3.push(...a, ...c, ...d);
          for (let k = 0; k < n; k++) { const k2 = (k + 1) % n; tri(bot[k], bot[k2], top[k2]); tri(bot[k], top[k2], top[k]); }
          const cT = top.reduce((m, q) => [m[0] + q[0] / n, m[1] + q[1] / n, m[2] + q[2] / n], [0, 0, 0]), cB = bot.reduce((m, q) => [m[0] + q[0] / n, m[1] + q[1] / n, m[2] + q[2] / n], [0, 0, 0]);
          for (let k = 0; k < n; k++) { const k2 = (k + 1) % n; tri(cT, top[k2], top[k]); tri(cB, bot[k], bot[k2]); }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P3, 3)); g.computeVertexNormals();
          const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.matrix.copy(binv); m.frustumCulled = false; bone.add(m); P.slip54.push(m); };
        let iCut = N; for (let i = 0; i <= N; i++) if (u0 + (u1 - u0) * i / N > uT) { iCut = Math.max(1, i - 1); break; }
        piece(0, iCut, foot, inv[iF]);
        if (iCut < N && toe) piece(iCut, N, toe, inv[iT]);
        /* the band over the instep, 4.5 cm wide, ending just behind the toes' joint (build 86's first band stood at 44 to 60 %
           of the sole, at the ankle, and took the ankle's own front for the foot's top: a strap up the shin): across it, the
           foot's own top below 7.5 cm from the sole 3 mm off, at 9 points side to side; its two ends down into the sole's top */
        { const B = [], ub = Math.min(u0 + (u1 - u0) * 0.74, uT - 0.006), ua = ub - 0.045, mid = pts.filter(q => U(q) > ua && U(q) < ub && q[1] < y0 + 0.075);
          const fA = (ua - u0) / (u1 - u0), fB = (ub - u0) / (u1 - u0);
          const iA = Math.max(0, Math.min(N, Math.round(N * fA))), iB = Math.max(0, Math.min(N, Math.round(N * fB))), va = Math.min(side[iA][0], side[iB][0]), vb = Math.max(side[iA][1], side[iB][1]), M = 9, top = [];
          for (let j = 0; j <= M; j++) { const v = va + (vb - va) * j / M; let h = yt; for (const q of mid) if (Math.abs(V(q) - v) < (vb - va) / M) h = Math.max(h, q[1]);
            top.push(j === 0 || j === M ? yt : h + 0.003); }
          for (let j = 0; j < M; j++) { const v0 = va + (vb - va) * j / M, v1 = va + (vb - va) * (j + 1) / M;
            const a = W(ua, v0, top[j]), c = W(ub, v0, top[j]), d = W(ub, v1, top[j + 1]), e = W(ua, v1, top[j + 1]);
            B.push(...a, ...c, ...d, ...a, ...d, ...e, ...a, ...d, ...c, ...a, ...e, ...d); }
          const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B, 3)); g.computeVertexNormals();
          const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.matrix.copy(inv[iF]); m.frustumCulled = false; foot.add(m); P.slip54.push(m); }
      }
    }
    for (const n of NINE) if (ROLES[n].use.slippers) whenReady(cast[n], () => slippersOn(cast[n], ROLES[n].use.slippers));

    /* ================================================================ THE NIGHT ON THE LIVING (seen in the game's own pictures,
       15 Dec 2026, his R41: beside the cold ghosts the nine looked lit by a flash; a white tee was white in the dark
       between two lamps). The road's lamps are painted light (v9.4: no light is added), and painted light falls on the
       ground only: the people were lit by the sky's two lights alone, the same at every step. Now each of the nine
       carries THE LAMPS' LIGHT ON ITS OWN PAINT: one colour its picture is multiplied by after its lights are summed
       (a patch on its standard materials, its own copies: a clone shares its paint, v9.1), set before every drawing
       from where it stands: warm sodium under a lamp, falling off to a cool dark between two, stuttering with a lamp
       that stutters, nothing from a dead one. In the village (the hawker centre's tubes, the car park's lamps) and in
       his flat the next morning the colour is exactly 1: nothing there changes by a bit. */
    const NIGHT54 = { dark: [0.30, 0.33, 0.43], hill: [0.42, 0.44, 0.53], lit: [1.0, 0.86, 0.63], reach: 12.5, pow: 1.3, village: [22, 44] };
    function nightOwn(P) { if (!P.nt54) P.nt54 = { uNt54: { value: new THREE.Color(1, 1, 1) } };
      P.group.traverse(q => { if (!q.isMesh || q.userData.nt54) return; q.userData.nt54 = 1;
        q.material = Array.isArray(q.material) ? q.material.map(m => m.clone()) : q.material.clone();
        for (const m of [].concat(q.material)) { mats.push(m); if (!m.isMeshStandardMaterial) continue;
          const prev = m.onBeforeCompile, pk = m.customProgramCacheKey, U = P.nt54;
          m.onBeforeCompile = function (sh, r) { if (prev) prev.call(this, sh, r); const at = '#include <opaque_fragment>'; if (sh.fragmentShader.indexOf(at) < 0) return;
            sh.uniforms.uNt54 = U.uNt54; sh.fragmentShader = 'uniform vec3 uNt54;\n' + sh.fragmentShader.replace(at, 'outgoingLight *= uNt54;\n' + at); };
          m.customProgramCacheKey = function () { return (pk ? pk.call(this) : '') + ':nt54'; }; m.needsUpdate = true; } }); }
    for (const n of NINE) whenReady(cast[n], () => nightOwn(cast[n]));
    let nightN54 = 0;
    /* THE LAMPS ONE SEES ON THE NINE (25 Dec 2026, v35.0, R238 to R242; docs/V35.0-E5C4.md 2.3: "The people are lit by the one street lamp and what their torches throw back, dark on the other side"). The one colour above gave each of them the lamps' strength and none of their side: lit as by a flash. The finale's light
       (ctx.lib.light, src/light/index.mjs) gives them a side: the road's sodium lamps where they hang (dead, stuttering or low as they burn), the food centre's pendants behind them and the lamps of its forecourt, his torch from his hand, his balcony's sun. `LIGHT54.on` 0 gives today's back, and `today` one film's or one shot's */
    const LAMPS54 = [...LAMPS.map(l => ({ name: 'road' + l.s, at: [l.x, 6.5, l.z], c: 0xffa24a, k: () => 85 * (l.st === 'dead' ? 0 : l.st === 'flick' ? l.fk : 1) * (l.k == null ? 1 : l.k), reach: 30 })),
      { name: 'hall', at: [(HALL54.xf + HALL54.x1) / 2, 3.3, HALL54.z0 + 2.6], along: [(HALL54.x1 - HALL54.xf) / 2 - 1, 0, 0], c: 0xfff0dc, k: 26, reach: 34 }, { name: 'sign', at: [-2.7, 5.9, HALL54.z0 - 2.95], along: [2.2, 0, 0], c: 0xfff2dc, k: 16, reach: 26 },
      { name: 'fore1', at: [-11, 5.3, 97.5], c: 0xfff0d8, k: 40, reach: 30 }, { name: 'fore2', at: [-33.6, 5.3, 98], c: 0xfff0d8, k: 40, reach: 30 },
      ...[roadPos(14, 24.18), [roadPos(0, 24.18)[0], VZ0 + 12]].map(([x, z], i) => ({ name: 'park' + i, at: [x, 6.7, z], c: 0xffa24a, k: 85, reach: 34 }))];
    const LIGHT54 = ctx.lib && ctx.lib.light ? ctx.lib.light(THREE, { who: Object.fromEntries(NINE.map(n => [n, { P: () => cast[n], hair: n === 'meiling' || n === 'mala' ? 0.30 : 0.24 }])), lamps: LAMPS54, own: (x) => mats.push(x),
      place: (x, z) => { if (x > 150) return 'flat'; const s = roadNear(x, z).s, v = (s - 20) / 24; return v <= 0 ? 'village' : v < 1 ? ['road', 'village', v * v * (3 - 2 * v)] : s < RS.bend + 4 ? 'road' : s > RS.bend + 20 ? 'hill' : ['hill', 'road', (s - RS.bend - 4) / 16]; },
      places: { road: { lit: 0.85, follow: 0.6, low: 0.4, high: 10, fill: 0.9, round: 0.33, key: 0, floor: 0.2, colour: 0.35 }, hill: { lit: 0.85, follow: 0.6, low: 0.4, high: 10, fill: 0.9, round: 0.45, key: 0, floor: 0.2, colour: 0.35 }, village: { lit: 1, follow: 0.35, fill: 0.9, key: 0 }, flat: { lit: 1.05 } } }) : null;
    window.LT = LIGHT54; window.T3 = THREE; window.CAST54 = cast; window.__LAMPS = LAMPS54;
    /* (run by the world's tick before every drawing, in play and in a film alike: b_world.js worldTick) */
    function nightTick() {
      const N = NIGHT54, morning = lookNameW === 'MORNING'; nightN54++;
      for (const n of NINE) { const P = cast[n]; if (!P || !P.nt54 || !P.ready) continue; const seen = LIGHT54 && LIGHT54.of(n), lamplit = !!(seen && seen.lit);      // (v35.0: whoever is drawn by the lamps one sees needs none of this colour, and is given it again the frame they are not)
        /* (a lighter or a fuller body of his that landed later: laid on it the frame it lands, not some frames after:
           build 50's first pictures had the nine as bright as before, their middle bodies having landed after the patch) */
        { const nl = (P.lv[0] ? 1 : 0) + (P.lv[1] ? 2 : 0) + (P.lv[2] ? 4 : 0) + (P.lv[3] ? 8 : 0) + (P.model ? P.model.children.length * 16 : 0); if (!lamplit && (nl !== P.ntL54 || (nightN54 & 63) === 0)) { P.ntL54 = nl; nightOwn(P); } }
        const c = P.nt54.uNt54.value, x = P.group.position.x, z = P.group.position.z;
        if (morning || x > 150 || !P.group.visible) { c.setRGB(1, 1, 1); continue; }
        let k = 0;
        for (const Lp of LAMPS) { if (Lp.st === 'dead') continue; const d = Math.hypot(x - Lp.x, z - Lp.z); if (d >= N.reach) continue;
          const q = Math.pow(1 - d / N.reach, N.pow) * (Lp.st === 'flick' ? Lp.fk : 1) * (Lp.k == null ? 1 : Lp.k); if (q > k) k = q; }
        /* (the road's own metres under him, looked for near where he was last frame; one who has been PUT elsewhere,
           a phase's placing or a film's, reads far off the road there and is looked for along its whole length) */
        let R = roadNear(x, z, P.ns54); if (Math.abs(R.d) > 16) R = roadNear(x, z); P.ns54 = R.s;
        const v0 = (R.s - N.village[0]) / (N.village[1] - N.village[0]), v1 = v0 < 0 ? 0 : v0 > 1 ? 1 : v0, v = v1 * v1 * (3 - 2 * v1);
        /* (at the hill's foot no lamp stands and the sky over the hill is lit from below: its dark is a little lighter) */
        const h0 = (R.s - (RS.bend + 4)) / 16, h1 = h0 < 0 ? 0 : h0 > 1 ? 1 : h0, hf = h1 * h1 * (3 - 2 * h1);
        const d0 = N.dark[0] + (N.hill[0] - N.dark[0]) * hf, d1 = N.dark[1] + (N.hill[1] - N.dark[1]) * hf, d2 = N.dark[2] + (N.hill[2] - N.dark[2]) * hf;
        if (lamplit) c.setRGB(1, 1, 1); else c.setRGB(1 + (d0 + (N.lit[0] - d0) * k - 1) * v, 1 + (d1 + (N.lit[1] - d1) * k - 1) * v, 1 + (d2 + (N.lit[2] - d2) * k - 1) * v);
        /* (his R52: ITS HOLD ON RYAN SHOWN ON RYAN: his colour drained toward a cold blue by `cold54`, 0 to 1, set by the fight and
           the films that hold him (c_zgame.js); nobody else is touched, and 0 changes nothing) */
        if (P.cold54 > 0.001) { const q = Math.min(1, P.cold54), L = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b, w = 0.65 * q, d = 1 - 0.28 * q;   // (R57's lesson, build 70's pictures: made bluer, his pale shirt went bright: drained now, toward a cold grey and darker)
        c.setRGB((c.r + (L * 0.9 - c.r) * w) * d, (c.g + (L * 0.95 - c.g) * w) * d, (c.b + (L * 1.05 - c.b) * w) * d); } } }

    /* ================================================================ THE LINE BEHIND HIM (the plan's 9.1: two by two, at his
       pace, never overtaking). Who walks where: on the way IN Auntie Lily keeps her nephew right behind the Brother, and
       Desmond walks in the middle, as he said; on the way BACK Ryan is last, alone, Auntie Lily just ahead of him.
       A place in the line is a row and a side: row r stands ROW metres behind the row before it, the two of a row 0.55 m
       either side of the footway's middle; a last one alone walks its middle */
    const LINE = {
      in:   ['lily', 'ryan', 'jason', 'meiling', 'desmond', 'rose', 'benny', 'ravi', 'mala'],
      /* (M9, the taste gate's rows 9 and 13: the four whose resting faces smile, Jason (the leaf-print shirt: the tracker's
         row 9 named him Ravi, wrongly), Mei Ling, Rose and Benny, stood in the walk back's front rows, nearest his eyes
         whenever he looks at the line: in ending A's walk out, as his eyes are pulled up, Jason grinned in the middle of the
         frame, and in front of Desmond as Desmond spoke (endA96 06, 07). Build 97 put all four behind the still faces, and
         then the ones who SPEAK at the turn stood small behind Ravi in their own shots (endC97 04, endD97 05): a speaker is
         held in a lens of his own. So the front row is the two the endings turn to first, Desmond (on his left, where the
         lens looks as his eyes are pulled up: endA97 06) and Jason; Ravi and Benny behind them; Mei Ling and Rose, who smile
         and only speak at the village, further back; Lily beside her nephew at the tail) */
      back: ['desmond', 'jason', 'ravi', 'benny', 'mala', 'meiling', 'rose', 'lily', 'ryan']
    };
    const ROW = 1.55, SIDE = 0.55;
    /* where the i-th of a line of n stands when the line's head is at s and it runs `dir` along the road (-1: toward the
       village, the walk in; 1: toward the hospital, the walk back): its s, its d, and the turn that faces it along the walk */
    function lineSpot(i, n, s, dir) {
      const row = Math.floor(i / 2), alone = (i === n - 1) && (n % 2 === 1);
      const sp = s + dir * row * ROW, d = alone ? 0 : (i % 2 === 0 ? -SIDE : SIDE);
      return { s: sp, d, ry: dir < 0 ? faceIn(sp) : faceOut(sp) };
    }
    function lineStand(order, s, dir, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) return; const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standAt(cast[n], { x, z, ry: q.ry }); });
    }

    /* ================================================================ THE WORLD'S PHASES (the hooks: c_play.js book() and
       applyPhase() call worldPhase, d_play.js's frame calls worldFrame, its reset worldReset). Each person at the station of
       the phase */
    let worldAt = null;
    function standAt(P, st) {
      if (!P) return;
      if (!st) { P.hidden = true; P.group.visible = false; return; }
      P.hidden = false;
      put(P, st.x, st.z, st.ry, st.y != null ? st.y : 0);
      if (P.ready) P.group.visible = true;
    }
    function worldPhase(p, place = true) {
      const st = STATION[p] || STATION.in; worldAt = p;
      if (p === 'turn') {
        /* the eight ahead of him toward the village, turned back; Ryan alone at the lamp's edge, his body to the tree */
        lineStand(LINE.back.filter(n => n !== 'ryan'), st.line.s, st.line.dir);
        const [rx, rz] = roadPos(st.ryan.s, st.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
        standAt(cast.ryan, { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) });
      } else lineStand(p === 'in' ? LINE.in : LINE.back, st.line.s, st.line.dir);
      if (place && st.at) { const A = stationAt(st.at); yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.05; }
    }
    function worldFrame(wdt, st) {
      peopleTick(wdt, st !== 'cine');
      if (st !== 'cine') { peopleLevels(); lodTick(); }
    }
    function worldReset() { worldAt = null; worldRest(); worldPhase('in', false); }
    /* ready only once every model is unpacked and every body that has landed is set up: all of it under the curtain
       (episode 4 chapter 4's R51; v14.15) */
    function worldReady() { return parsePend === 0 && people.every(P => P.ready || !have(P.key)); }
