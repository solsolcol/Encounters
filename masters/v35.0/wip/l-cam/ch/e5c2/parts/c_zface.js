    /* ================================================================ DARREN'S FACE, PLAYED BY THE EXPRESSION ENGINE (R170 of episode 5 chapter 5, 23 Dec 2026: "i want you to greatly improve the level of sophistication and
       refinement and reactivity and expressiveness of all the facial animations ... How do you ensure this can be applied across the entire game across all chapters and episodes?"; docs/V34.0-FACES-PLAN.md, wave 1). Everything a
       face does is the engine's (src/faces/cast.mjs): his lips from his own voice, his brows and lids and cheeks from his lines' notes (masters/v34.0/faces/notes/e5c2.txt) and a real person's under them, how he listens, his eyes that
       rest and go once. What is said here is this chapter's own: who he is, what each scene is to him, the things he looks at, and what speaks through him while the Phi has him: his own mouth on every phrase of it, and on the murmur
       that never stops (u52pee); his eyes gone up under lids that hang and tremble. The changes of his eyes' sheet (his whites: darrenEyes) are made behind his shut lids, never in view */
    const FC52 = FACE.cast(THREE, { camera, lookSave: (P) => lookSave(P), book: () => FB52, clock: () => dayClock.t, film: () => ({ on: F1.film, seg: F1.seg }), startle: { darren: 0.9 },
      who: { darren: { P: () => cast.darren, self: FACE.person({ seed: 13, lead: 'right', shows: 0.9, blink: 3.2, head: 0.8 }), re: /^(dr52|u52(phi|grn|grl|moan|retch))/, murmur: 'u52pee', play: true } },
      times: { open: () => OP52, turn: () => TN52, call: () => CL52, teach: () => TC52 },
      moods: { open: { darren: ['tired', 0.5] }, turn: { darren: [['uneasy', 0.4], ['turn', 0.2, 'taken', 0.55]] }, call: { darren: [['taken', 0.5], ['phoC', 0, 'taken', 0.25, 2.5], ['lift', 0.6, 'tired', 0.75, 1.4]] }, teach: { darren: ['tired', 0.75] },
        A: { darren: ['tired', 0.6] }, B: { darren: ['uneasy', 0.45] }, C: { darren: [['uneasy', 0.5], ['press', 0.5, 'sick', 0.6], ['bench', -0.2, 'tired', 0.85]] }, D: { darren: [['uneasy', 0.45], ['glass', -1, 'taken', 0.5], ['free', 0.6, 'tired', 0.8, 1.4]] },
        play: () => MOODP52[phase === 'close' ? 'close' : phase === 'safe' || phase === 'tug' ? 'taken' : 'after'] },
      says: { turn: [['turn', 0.2, 'u52grn1'], ['phi', 0, 'u52phi1']], call: [['phiA', 0, 'u52phi1'], ['phiB', 0, 'u52phi2'], ['phiC', 0, 'u52phi6']], C: [['press', 0.25, 'u52retch']] },
      place: (what) => { const f = PLACE52[what]; return f ? f() : null; }, glint: () => GLINT52[F1.film ? F1.lit : 'CAFE'] || 1, onFilm: (X) => { F1.curFilm = X; } });      // (`curFilm`: for the checks, tools/lab/door.mjs)
    const MOODP52 = { close: ['tired', 0.45], taken: ['taken', 0.5], after: ['tired', 0.8] }, GLINT52 = { STREET: 0.8, LANE: 0.7 };
    /* where the things his notes name stand (none named: his friend, who is the lens) */
    const _pcV = new THREE.Vector3(), whereIs = (o, dy = 0) => { if (!o) return null; o.getWorldPosition(_pcV); return [_pcV.x, _pcV.y + dy, _pcV.z]; };
    const PLACE52 = {
      'his cup': () => whereIs(things.cupDarren, 0.05), 'the cups': () => [SPOT.coffee.x, SPOT.coffee.y, SPOT.coffee.z], 'the glass': () => whereIs(things.glassT, 0.05), 'the amulet': () => whereIs(things.amulet, 0.02),
      'the table': () => [TABLE.x + 0.12, TABLE.top, TABLE.z - 0.1], 'the counter': () => [-1.2, COUNTER.top, -4.6], 'the café': () => [-0.6, 1.1, -3.0], 'the shelf': () => [SHELF.x + 0.05, 1.83, -4.8],
      'the phone': () => [TABLE.x + 0.1, 0.77, TABLE.z - 0.12], 'the bin': () => whereIs(things.binLid, 0) || [0.35, 0.9, LANE.z1 - 0.5], 'the ground': () => { const g = cast.darren.group.position; return [g.x - 0.2, g.y, g.z - 0.5]; },
      'his hands': () => { const P = cast.darren, b = P.bone && (P.bone.LeftHand || P.bone.RightHand); return whereIs(b, 0.02); }, 'the ceiling': () => { const g = cast.darren.group.position; return [g.x + 0.2, 3.1, g.z + 0.5]; }
    };
    const faceFull = FC52.full;
    /* THE PHI HAS HIM: `k` how far it has him (his eyes going up), `shut` his lids closed over the change of his eyes. Said every frame by whatever poses him */
    function faceTaken(k, shut = 0) { const P = cast.darren; if (P) { P.faceTaken = k; P.faceShut = shut; } }
    /* closed from a to b of a clock, coming down over `d` before and up over `u` after */
    const lidsShut = (t, a, b, d = 0.14, u = 0.4) => t < a ? smo(c01((t - a + d) / d)) : t < b ? 1 : 1 - smo(c01((t - b) / u));
    /* in play it has him from the turn until Grandmaster Pho has sent it off, every change of it in a black: eased only so that nothing can be seen to jump */
    const FTK = { k: 0 };
    function faceTick(wdt, st) {
      FC52.clock(wdt); if (st === 'cine') return; const w = Math.min(0.1, wdt || 0); FTK.k += ((EYES.want ? 1 : 0) - FTK.k) * (1 - Math.exp(-w / 0.25)); if (Math.abs(FTK.k - (EYES.want ? 1 : 0)) < 0.004) FTK.k = EYES.want ? 1 : 0;
      faceTaken(FTK.k); FC52.play(wdt);
    }
    function faceJoin() { FC52.join(cast.darren, (t) => madeTex.push(t)); }
    FC52.wrap(FILMSAPI.films, ['open', 'turn', 'call', 'teach'], FILMSAPI);      /* FILMS-DOOR */
