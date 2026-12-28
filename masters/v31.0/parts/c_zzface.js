    /* ================================================================ THE THREE'S FACES (masters/v31.0/parts/c_zzface.js; v35.0, 28 Dec 2026, Chad's R291: "Faces that animate across all characters like how it was done in ep 5 chp 5"). Desmond, Auntie Lily and Pim at her desk, each with the finale's head of 73 movements, real teeth and a tongue, and at rest the person who was here
       before (R200; the heads: masters/v31.0/people/heads.sh; Desmond's and Lily's are the next chapter's own, masters/v32.0/people/heads.sh). Whose face moves at a moment, which body stands under it, whom their eyes go to, their hair without shine: the engine's (src/faces/folk.mjs). What is said here is this chapter's own.
       A body whose file with a moving face is not in the build is drawn as it always was, and nothing here is asked of it */
    const FACED53 = ['desmond', 'lily', 'pim'].filter(n => have(FULL53(n)) && /hf$/.test(FULL53(n)));
    /* a place that goes with somebody: metres to their left, over the floor, and before them */
    const by53 = (n, l, u, f) => { const v = new THREE.Vector3(); return () => { const P = cast[n]; if (!P) return null; P.group.updateWorldMatrix(true, false); v.set(l, u, f).applyMatrix4(P.group.matrixWorld); return [v.x, v.y, v.z]; }; };
    /* SHE AT THE DESK: ONLY HER EYES ACT, AND WHAT THEY SAY IS ABOUT THE ROOM (docs/V35.0-E5C3.md 7.1, 5; one picture, the same in every answer: whoever plays a second ending sees that she has done this before, and nothing is ever said about it). At "five oh eight" they stop where they are, half a second too long; they go to the board by her head, where that room's hook hangs
       empty, and come back; and she speaks as if nothing were. (508 said: T is when his line begins) */
    const HOOK53 = by53('pim', 0.60, 1.62, 0.72), LEDGER53 = by53('pim', 0.02, 1.00, 0.46), ROOM508 = (t) => [[t - 0.1, t + 3.30, 'pim', 'me'], [t + 3.30, t + 3.92, 'pim', HOOK53, 'hook'], [t + 3.92, t + 7.6, 'pim', 'me']];
    const FACES53 = ctx.faces && ctx.faces.folk && FACED53.length ? ctx.faces.folk(THREE, {
      names: FACED53, person: (n) => cast[n], code: { desmond: 'ds', lily: 'ly', pim: 'pm' }, num: '53', load: DATA.assets.includes('p53faces') ? 'p53faces' : null, lines: LINES, secs: SECS, thinks: /^zv53(o1|o2|o3|e1|d1|d2|l1|A4|B2|C4|C6|C7|D3|D6|D7|D8)$/,
      films: [FILMSAPI.films, ['open', 'door', 'lift'], FILMSAPI], on: () => !!F1.film, seg: (n) => { F1.seg = n; }, cuts: (n) => { const L = LIFE53[n === 'open' ? 'intro' : /^[A-D]$/.test(n) ? 'end' + n : n]; return L && L.shots ? L.shots.filter(q => !q.only || (q.only === 'phone') === isNarrow()).map(q => q.t) : null; },
      nod: 0.45, camera, lookSave: (P) => lookSave(P), levels: () => f1Levels(), wait: (d) => { parsePend += d; }, made: (t) => madeTex.push(t), held: (g) => owned.push(g),
      land: (P, n) => { if (n === 'desmond' && P.lv[0]) for (const q of P.lv[0]) if (([].concat(q.material)[0] || {}).name === 'face') noseDark(q, [-0.000244, 0.796625, 0.143437]);      /* (the hollow of his nostrils, dark as it is on the body he had: c_cast.js) */
        const F = PITS53[n]; if (F) for (const L of P.lv) if (L) for (const q of L) for (const m of [].concat(q.material)) if (m && m.name !== 'lid' && m.name !== 'mouth') foldLit(m, F[0], F[1]); },
      self: { desmond: { seed: 27, lead: 'left', frown: 0.25, knit: 0.3, blink: 4.8, low: 0.28, side: 0.78, rest: { eyeWideLeft: 0.28, eyeWideRight: 0.28 }, made: { browInnerUpLeft: 1.4, browInnerUpRight: 1.4, browOuterUpLeft: -0.9, browOuterUpRight: -0.9 }, leaves: { frightened: 1.6, uneasy: 1.2, concerned: 1.1, ashamed: 0.8, puzzled: 0.4 } },      /* (he was modelled with his brows drawn up in the middle, "one frozen face from midnight to dawn", ten silent readers said of him: the worry is his while the night frightens him, and gone when it is over) */
        lily: { seed: 22, lead: 'right', frown: 0.24, blink: 5.2, low: 0.2, side: 0.7, rest: { eyeWideLeft: 0.36, eyeWideRight: 0.36 } }, pim: { seed: 33, lead: 'right', shows: 0.5, smile: 0.4, frown: 0.1, knit: 0, bed: 0.15, hold: 0.3, blink: 5.6, apart: 2.4, side: 1, low: 0.6, voice: 1 } },      /* (28 Dec 2026, R307: his own films as he decided them, and she in them as she was made, her small polite smile her own: nothing of it taken back; her lips open as far as anybody's: at 0.62 of it, for one who speaks low, a viewer could not see that it was she who was speaking) */
      hair: { ball: { lily: 0.20 }, asis: ['pim'] }, glint: () => 0.45, glintWide: true,      /* (a point of light in every eye, small and soft: an eye with none is a hole in a night's face) */
      awake: { A: { pim: [['zv53A1', 1.6, 4.2]] }, B: { pim: [['zv53A1', 1.6, 4.2]] }, C: { pim: [['lobby', 0, 1.4]] } },
      /* WHAT A FACE IS HELD AT OVER SECONDS OF A FILM, whatever it says or feels meanwhile: [{ t, to, a, b, v, h }], from `t` coming on over `a` seconds, from `to` going again over `b`; `v` the movements, 0 to 1; `h` the head's own [nod, turn, tilt], degrees (as `deeds` is Master Zavier's: c_zzahim.js). "I'm not looking. I'm not looking!": his eyes are pressed shut from a quarter of a
         second before the first word until half a second after the last */
      keeps: (film, who, T) => who === 'desmond' && film === 'door' && Number.isFinite(T.ds53d3) ? [{ t: T.ds53d3 - 0.45, to: T.ds53d3 + (SECS.ds53d3 || 2.62) + 0.5, a: 0.2, b: 0.5, v: { eyeBlinkLeft: 1, eyeBlinkRight: 1, eyeSquintLeft: 1, eyeSquintRight: 1, cheekSquintLeft: 0.85, cheekSquintRight: 0.85, browDownLeft: 1, browDownRight: 1, browInnerUpLeft: 0.1, browInnerUpRight: 0.1, browOuterUpLeft: 0, browOuterUpRight: 0, noseSneerLeft: 0.5, noseSneerRight: 0.5 }, h: [6, 0, 0] }] : [],
      /* WHERE THE WORDS DO NOT SAY IT. Hers, above; "Five oh eight I close tonight": down to her ledger, and up for the bag. He whom the room has frightened looks back at what is behind him before he can say it */
      looks: {
        /* (her book, until he has come through the glass door; then up to him) */
        open: (T) => [[T.glass - 1.0, T.lift - 2.4, 'pim', LEDGER53, 'ledger'], [T.lift - 2.4, T.lift + 0.8, 'pim', 'me']],
        A: (T) => [...ROOM508(T.zv53A1), [T.pm53A2 + 0.2, T.pm53A2 + 2.15, 'pim', LEDGER53, 'ledger'], [T.pm53A2 + 2.15, T.ds53A1 + 0.4, 'pim', 'me']],
        B: (T) => ROOM508(T.zv53A1),
        C: (T) => [[T.lobby - 0.2, T.after, 'pim', 'me']],
        D: (T) => [[T.lobby - 0.2, T.pm53D1 + 2.9, 'pim', 'me'], [T.pm53D1 + 2.9, T.pm53D1 + 4.6, 'pim', 'desmond'], [T.pm53D1 + 4.6, T.morning, 'pim', 'me']] },
      moods: (() => { const none = ['calm', 0]; return {
        open: { pim: none }, door: { desmond: ['frightened', 0.8] }, lift: { desmond: [['frightened', 0.6], ['ds53l1', -0.6, 'frightened', 0.8], ['zv53l2', 2.0, 'uneasy', 0.9]], pim: none },
        A: { pim: none, desmond: [['uneasy', 0.8], ['r214', 0, 'relieved', 0.45], ['dawn', 0, 'tired', 0.55], ['ds53A4', 2.0, 'puzzled', 0.5]] },
        B: { pim: [['calm', 0], ['lobby', 0, 'polite', 0.3]], desmond: [['uneasy', 0.7], ['blow', 0.8, 'relieved', 0.5], ['dawn', 0, 'polite', 0.35]], lily: [['uneasy', 0.75], ['lobby', 0.4, 'uneasy', 0.5], ['blow', 0.6, 'relieved', 0.6], ['dawn', 0, 'concerned', 0.4]] },
        C: { pim: none, desmond: ['frightened', 0.7] },
        D: { pim: [['calm', 0], ['lobby', 0, 'amused', 0.12]], desmond: [['frightened', 0.8], ['lobby', 0, 'concerned', 0.8], ['morning', 0, 'concerned', 0.6]] },
        play: (n) => (n === 'desmond' ? [phase === 'knock' ? 'uneasy' : 'frightened', phase === 'retreat' ? 0.9 : 0.6] : n === 'pim' ? none : ['calm', 0.3]) }; })()
    }) : null;
    /* (by this name the standing motion check reads every face of a chapter, tools/filmcheck/page.js `facesAt`) */
    const faceOf = FACES53 ? (P) => FACES53.of(P) : () => null;
