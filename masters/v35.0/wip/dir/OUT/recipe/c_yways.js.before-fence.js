    /* ================================================================ WHAT THEY DO WITH THEIR ARMS WHILE THEY STAND (masters/v32.0/parts/c_yways.js; 28 Dec 2026. Ten strangers of ten, of every wide picture of the supper: "shop-dummy bodies, arms out, fingers flat". Nobody who waits for a friend to finish a joke stands with both arms hanging).
       TWO WAYS EACH, laid on their own bodies (tools/armset.mjs, masters/v32.0/people/moves.sh): Fold, the arms folded; Elbow, one hand at the other elbow; Front, the hands together before the belly; Hip, one hand on the hip; Phone, a telephone looked at. The two arms alone, over whatever stand the rest of the body has: the feet, the weight, the breath stay as they are; no hand, wrist or finger is
       bent (R20, R35), each arm was laid by measure against the clothes it lies on. The hands come up in a second and a bit and are let go in a second, before their own line begins: then their own talking take has them. `WAY54`: each one's own way, where a film says nothing else */
    const WAY54 = { ryan: 'Elbow', jason: 'Fold', meiling: 'Fold', desmond: 'Fold', ravi: 'Hip', mala: 'Elbow', lily: 'Front', benny: 'Hip', rose: 'Front' }, WAYUP = 1.15, WAYDN = 0.95;
    /* n's rows from `from` to `to` ([from which second, to which it is held, the way, how]), let go while they speak themselves (`said`: the film's lines; their hands talk), not taken up again for less than two and a half seconds. how: 1 it is there with the cut, 2 it goes with the cut */
    function wayRows(n, said, T, from, to, way, how = 0) {
      const L = said.filter(k => T[k] != null && LINES[k] && WHO_KEY[LINES[k][0]] === n && !TALKNOT[k]).map(k => [T[k] - WAYDN - 0.05, T[k] + (SECS[k] || 2.5) + 0.3]).filter(q => q[1] > from && q[0] < to).sort((p, q) => p[0] - q[0]), R = []; let a = from;
      for (const [s, e] of L) { if (s - a > 2.5) R.push([a, s, way, a === from ? how & 1 : 0]); a = Math.max(a, e); } if (to - a > 2.5) R.push([a, to, way, (a === from ? how & 1 : 0) | (how & 2)]); return R;
    }
    const ARMS54W = {
      /* THE SUPPER. Jason laughs with his arms folded; while Auntie Lily tells him what one does not do at night he stands like a schoolboy, his hands together before him, till he has found his way out ("Auntie, Brother is here what."), and folds them again. Mei Ling holds her elbow, and after "Then you want to do what?" she folds them and waits for the answer. Desmond reads his telephone till somebody says
         "hospital", and after his three No's his arms are shut; he goes and stands in the middle with them shut. Ravi with a hand on his belt, his wife with a hand at her elbow; Auntie Lily's hands together wherever she does not talk with them, till the lens is near her. And the boy, whom the lens is near to all evening (a hand that floats at the edge of a face is read as a fault): from the one picture that has him whole his hands are together before him, and he lets go when he has said "Nothing, Auntie." */
      open: (T) => { const S = SAID.open, X = ringCross(T), at = (k, d) => (T[k] == null ? 1e9 : T[k] + d);
        return { jason: wayRows('jason', S, T, -9, at('ly54o3', 0.9), 'Fold').concat(wayRows('jason', S, T, at('ly54o3', 1.5), at('js54o4', 0), 'Front'), wayRows('jason', S, T, at('js54o4', 0), 1e6, 'Fold')),
          meiling: wayRows('meiling', S, T, 5.0, at('ml54o1', 0), 'Elbow').concat(wayRows('meiling', S, T, at('ml54o1', 0), 1e6, 'Fold')),
          desmond: wayRows('desmond', S, T, -9, at('ds54o1', -0.55), 'Phone').concat(wayRows('desmond', S, T, at('ds54o1', 0), at('ds54o2', -RMIDDLE.before - WAYDN), 'Fold'), [[at('ds54o2', 2.2), 1e6, 'Fold', 0]]),
          ravi: [[-9, 1e6, 'Hip', 0]], mala: [[-9, X, 'Elbow', 2], [X, 1e6, 'Front', 1]], lily: wayRows('lily', S, T, -9, at('ds54o2', -0.45), 'Front', 2), benny: [[X, 1e6, 'Hip', 1]], rose: [[X, 1e6, 'Front', 1]],
          ryan: [[at('zv54o3', -0.15), at('ry54o2', 0.9), 'Front', 1]] }; },
      /* THE FENCE: who has no telephone in the hand, till they go home; and where they have stopped and wait for him, let go again before play has them */
      fence: (T) => { const W = {}, t0 = T.zv54f4, cut = T.vision != null ? T.vision : T.end; for (const n of FENCE.order) { if (FPHONE.includes(n)) continue; W[n] = [[-9, t0 + FGO[n].go - WAYDN - 0.1, WAY54[n], 0]]; if (T.end - cut > 4) W[n].push([cut - 9, T.end - WAYDN - 0.35, WAY54[n], 1].map((q, i) => (i === 0 ? cut : q))); } return W; },
      /* BACK UNDER THE VILLAGE'S LAST LAMP: once they have come and stand */
      village: (T, k) => { const W = {}, V = villageWays(k, T); for (const n of NINE) { const b = V[n] && V[n].stops54 != null ? V[n].stops54 : T.village + 1.6; W[n] = [[Math.max(b, T.village - 0.4) + 0.5, 1e6, WAY54[n], 0]]; } return W; }
    };
    const WAYOF = new WeakMap(), PHR = { on: false, mat: null, was: new Map() };
    /* laid once the bodies stand as they will in the picture (their looks move only the neck): `film` a name of ARMS54W, T its clock, k an ending's letter */
    function waysLay(film, t, T, k = '') {
      let M = WAYOF.get(T); if (!M) WAYOF.set(T, M = {}); const W = M[film + k] || (M[film + k] = ARMS54W[film](T, k)); let held = false;
      for (const n in W) { const P = cast[n]; if (!P || !P.ready || !P.group || !P.group.visible) continue;
        for (const [a, b, way, how] of W[n]) { const u = (how & 1 ? (t >= a ? 1 : 0) : rtEase(c01((t - a) / WAYUP))) * (how & 2 ? (t < b ? 1 : 0) : 1 - rtEase(c01((t - b) / WAYDN))); if (u < 0.002 || !armOver(P, 'Wait_' + way, u, 0)) continue; if (way === 'Phone' && phoneRead(n, u)) held = true; } }
      if (held || PHR.on) { if (!held) phoneReadOff(); phonesUpLay(); } PHR.on = held;
    }
    /* A TELEPHONE LOOKED AT: it lies on the palm, its foot at the heel of the hand, its screen to the face; when the arm goes down it is put away (at the thigh, where a pocket is). [the palm's middle, the way it looks, how far before it the telephone lies]: a right hand's in PALM54, Ravi's left here */
    const PALML = { ravi: [[0.016, 0.132, -0.017], [0.345, -0.245, -0.906], 0.034] };
    function phoneRead(n, k) {
      const P = cast[n], H = PALML[n] || PALM54[n]; if (!P || !H || k < 0.2) return false; phonesUpMake(); const side = PALML[n] ? 'handL' : 'handR', re = PALML[n] ? /^(mixamorig:?)?LeftHand$/ : /^(mixamorig:?)?RightHand$/, b = P[side] || (() => { for (const q in P.bone) if (re.test(q)) return (P[side] = P.bone[q]); return null; })(), O = PH54.of[n]; if (!b || !O) return false;
      if (!PHR.mat) { const [c, x] = wCanvas(72, 152); x.fillStyle = '#e4e8ee'; x.fillRect(0, 0, 72, 152); x.fillStyle = '#35506a'; x.fillRect(0, 0, 72, 21); x.fillStyle = '#dfe8f2'; x.fillRect(8, 11, 34, 4); x.fillStyle = '#9fb1a4'; x.fillRect(6, 27, 60, 38); x.fillStyle = '#c9a77c'; x.fillRect(6, 49, 60, 16); x.fillStyle = '#6c7682'; for (const [y, w] of [[73, 52], [81, 58], [89, 41], [101, 56], [109, 49], [117, 58], [125, 27]]) x.fillRect(7, y, w, 3); x.fillStyle = '#3d7bbd'; x.fillRect(7, 136, 58, 11); PHR.mat = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), color: 0xa9b4c2 }); mats.push(PHR.mat); }
      const f = O.ph.children[2]; if (!PHR.was.has(f)) { PHR.was.set(f, f.material); f.material = PHR.mat; }
      const w0 = new THREE.Vector3().setFromMatrixPosition(b.matrixWorld), h = new THREE.Vector3(...H[0]).applyMatrix4(b.matrixWorld), pn = new THREE.Vector3(...H[1]).transformDirection(b.matrixWorld), u = h.clone().sub(w0); u.addScaledVector(pn, -u.dot(pn)).normalize();
      const c = h.addScaledVector(u, 0.028).addScaledVector(pn, H[2] - 0.004), z = pn.clone().negate(), r = new THREE.Vector3().crossVectors(u, z).normalize();
      PH54.who[n] = { M: new THREE.Matrix4().makeBasis(r, u, z).setPosition(c), led: c.clone(), z, k, on: 0, c, ground: null, seen: 1 }; return true;
    }
    function phoneReadOff() { for (const [f, m] of PHR.was) f.material = m; PHR.was.clear(); for (const n in PH54.who) if (PH54.who[n].on === 0 && n !== 'fallen') delete PH54.who[n]; }
    function waysOff() { armsGiven(); if (PHR.on) { phoneReadOff(); PHR.on = false; phonesUpOff(); } }
