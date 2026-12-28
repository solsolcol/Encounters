    /* ================================================================ DARREN'S FACE (masters/v30.0/parts/c_zface.js; begun 24 Dec 2026, R170 of episode 5 chapter 5: "How do you ensure this can be applied across the entire game across all chapters and episodes?"; taken up again 28 Dec 2026, R291: "Faces that animate across
       all characters like how it was done in ep 5 chp 5"). HIS FACE IS TWO PEOPLE (docs/V35.0-E5C2.md, 2). HIMSELF: a big easy face that hides things, that looks down before it says what hurts and asks to be believed. THE OTHER, while the Phi has him: the brow quite still, the lids half down and level, the eyes gone up; his mouth on every phrase
       of it a breath behind its words, and on the murmur that never stops (u52pee); it never sneers and it never smiles. And between them one breath where nobody is there: his lids come down on the one and open on the other, and the changes of his eyes' sheet (his whites: darrenEyes) are made behind them, never in view.
       Whose face moves at a moment, which body stands under it, his hair without shine, his head going part of the way to what he looks at: the engine's (src/faces/folk.mjs). What he feels on each line, and what his eyes go to: his lines' notes (masters/v34.0/faces/notes/e5c2.txt). What is said here is this chapter's own.
       A body whose file with a moving face is not in the build is drawn as it always was, and nothing here is asked of it */
    const FACED52 = [...(/hf$/.test(FULL52) ? ['darren'] : []), ...(have('phohf') ? ['pho'] : [])], MOODP52 = { close: ['tired', 0.4], taken: ['taken', 0.5], after: ['tired', 0.7] }, GLINT52 = { CAFE: 0.24, STREET: 0.24, LANE: 0.2 };
    /* where the things his notes name stand (none named: his friend, who is the lens) */
    const _pcV = new THREE.Vector3(), whereIs = (o, dy = 0) => { if (!o) return null; o.getWorldPosition(_pcV); return [_pcV.x, _pcV.y + dy, _pcV.z]; };
    const PLACE52 = {
      'his cup': () => whereIs(things.cupDarren, 0.05), 'the cups': () => [SPOT.coffee.x, SPOT.coffee.y, SPOT.coffee.z], 'the glass': () => whereIs(things.glassT, 0.05), 'the amulet': () => whereIs(things.amulet, 0.02),
      'the table': () => [TABLE.x + 0.12, TABLE.top, TABLE.z - 0.1], 'the counter': () => [-1.2, COUNTER.top, -4.6], 'the café': () => [-0.6, 1.1, -3.0], 'the shelf': () => [SHELF.x + 0.05, 1.83, -4.8],
      'the phone': () => [TABLE.x + 0.1, 0.77, TABLE.z - 0.12], 'the bin': () => whereIs(things.binLid, 0) || [0.35, 0.9, LANE.z1 - 0.5], 'the ground': () => { const g = cast.darren.group.position; return [g.x - 0.2, g.y, g.z - 0.5]; },
      'his hands': () => { const P = cast.darren, b = P.bone && (P.bone.LeftHand || P.bone.RightHand); return whereIs(b, 0.02); }, 'the ceiling': () => { const g = cast.darren.group.position; return [g.x + 0.2, 3.1, g.z + 0.5]; }
    };
    const FACES52 = ctx.faces && ctx.faces.folk && FACED52.length ? ctx.faces.folk(THREE, {
      names: FACED52, person: (n) => cast[n], code: { darren: 'dr', pho: 'ph' }, num: '52', beside: { pho: /\(face and hands\)$/ }, unlit: { pho: phoLook }, load: have('p52faces') ? 'p52faces' : null, lines: LINES, secs: SECS, thinks: /^zv52(o1|o2|o6|k1|k2|k7|k8|c1|c2|ea2|eb2|ec1|ed1|A|B|C|D)$/,
      /* (his second line at the end of D comes down a telephone: nobody's lips there) */
      who: { darren: { re: /^(dr52(?!ed2)|u52(phi|grn|grl|moan|retch))/, murmur: 'u52pee' } },
      films: [FILMSAPI.films, ['open', 'turn', 'call', 'teach'], FILMSAPI], times: { open: () => OP52, turn: () => TN52, call: () => CL52, teach: () => TC52 }, on: () => !!F1.film, track: () => [F1.seg, F1.segT],
      cuts: (n) => { const L = LIFE52[n === 'open' ? 'intro' : /^[A-D]$/.test(n) ? 'end' + n : n]; return L && L.shots ? L.shots.filter(q => !q.only || (q.only === 'phone') === isNarrow()).map(q => q.t) : null; },
      camera, lookSave: (P) => lookSave(P), levels: () => f1Levels(), wait: (d) => { parsePend += d; }, made: (t) => madeTex.push(t), held: (g) => owned.push(g), startle: { darren: 0.9 }, place: (what) => { const f = PLACE52[what]; return f ? f() : null; }, nod: { pho: 0 }, gaze: (who) => (who === 'pho' ? 0 : 0.85), glint: () => GLINT52[F1.film ? F1.lit : 'CAFE'] || 0.24, glintWide: true, teeth: 0.72,
      self: { darren: { seed: 13, lead: 'right', shows: 0.85, hold: 0.4, smile: 0.7, blink: 3.9, apart: 1.8, bed: 0.3, low: 0.4, side: 0.75, lift: 0.7, head: 0.6, rest: { eyeWideLeft: 0.38, eyeWideRight: 0.38 } },
        /* GRANDMASTER PHO: still, awake, kind; his brows hardly go (28 Dec 2026, R307: his own model as he sent it, a face that moves laid over it: masters/v35.0/people/pho.sh) */
        pho: { seed: 3, lead: 'left', shows: 0.6, hold: 0.5, smile: 0.35, frown: 0.25, knit: 0.2, lift: 0.4, blink: 5.6, apart: 2.3, bed: 0.15, low: 0.25, side: 0.7, head: 0.4 } }, hair: { own: { darren: 0.0200 }, ball: { darren: 0.19 } }, jaw: { darren: [0.010, 0.6] },
      /* the seconds in which nobody blinks: as it takes him, and as he comes back to himself, his lids are the scene's own */
      awake: { turn: { darren: [['turn', 0.4, 3.6]] } },
      says: { turn: [['turn', 0.2, 'u52grn1'], ['phi', 0, 'u52phi1']], call: [['phiA', 0, 'u52phi1'], ['phiB', 0, 'u52phi2'], ['phiC', 0, 'u52phi6']], C: [['press', 0.25, 'u52retch', 'dr52ec2']] },
      moods: { open: { darren: [['tired', 0.35]] }, turn: { darren: [['tired', 0.3], ['dr52o3', 1.2, 'uneasy', 0.4], ['turn', 0.2, 'taken', 0.6]] }, call: { darren: [['taken', 0.6], ['phoC', 0, 'taken', 0.3, 2.5], ['lift', 0.6, 'tired', 0.7, 1.4]] }, teach: { darren: [['tired', 0.6]] },
        A: { darren: [['ashamed', 0.25], ['dr52ea2', 1.6, 'tired', 0.5]] }, B: { darren: [['polite', 0.4], ['am52eb2', 0.5, 'relieved', 0.45]] }, C: { darren: [['uneasy', 0.5], ['press', 0.5, 'sick', 0.6], ['bench', -0.2, 'tired', 0.75]] }, D: { darren: [['uneasy', 0.45], ['glass', -1, 'taken', 0.6], ['free', 0.6, 'tired', 0.7, 1.4]] },
        play: () => MOODP52[phase === 'close' ? 'close' : phase === 'safe' || phase === 'tug' ? 'taken' : 'after'] }
    }) : null;
    /* (by this name the standing motion check reads every face of a chapter, tools/filmcheck/page.js `facesAt`) */
    const faceOf = FACES52 ? FACES52.of : () => null, faceSay = (name) => { if (FACES52) FACES52.say(name); };
    /* THE PHI HAS HIM: `k` how far it has him (his eyes going up), `shut` his lids closed over the change of his eyes. Said every frame by whatever poses him. His whites' sheet has his eyes painted rolled up, the lower edge of each iris a thin dark crescent under the lid (Chad, R19 of docs/V30.0-E5C2-PLAN.md: rolled up, never painted blank): the
       lids hang over it now, so while that sheet is on him his eyes stand lower by as much, and the crescent is seen under the lid's own edge */
    const ROLL52 = [-0.9, 0.75];
    function faceTaken(k, shut = 0) { const P = cast.darren; if (P) { P.faceTaken = k; P.faceShut = shut; P.faceRoll = EYES.want ? ROLL52 : null; } }
    /* closed from a to b of a clock, coming down over `d` before and up over `u` after */
    const lidsShut = (t, a, b, d = 0.14, u = 0.4) => t < a ? smo(c01((t - a + d) / d)) : t < b ? 1 : 1 - smo(c01((t - b) / u));
    /* in play it has him from the turn until Grandmaster Pho has sent it off, every change of it in a black: eased only so that nothing can be seen to jump */
    const FTK = { k: 0 };
    function faceTick(wdt, st) { if (!FACES52) return;
      if (st !== 'cine') { const w = Math.min(0.1, wdt || 0), on = EYES.want ? 1 : 0; FTK.k += (on - FTK.k) * (1 - Math.exp(-w / 0.25)); if (Math.abs(FTK.k - on) < 0.004) FTK.k = on; faceTaken(FTK.k); }
      FACES52.play(wdt, st); }
