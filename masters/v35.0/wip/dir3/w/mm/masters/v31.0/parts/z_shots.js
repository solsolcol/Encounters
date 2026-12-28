  /* ================================================================ THE FILMS SHOT AGAIN (masters/v31.0/parts/z_shots.js; 28 Dec 2026, Chad's R291: "a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder"; R295: "The shots
     must all make cinematic and storytelling sense ... trying to bring the story to life"). Each film as a cut list over the film itself, which runs on underneath untouched (src/films/shots.mjs has the language). THE STORY COMES FIRST: docs/V35.0-E5C3.md 7 has the chapter's grammar, each film's page and every picture's reason; `why` is that reason in a line.
     THE CHAPTER'S WORD IS HIS OWN, "welcome": a house lets one in or it does not. ONE PICTURE COMES BACK ALL THROUGH IT, the same to the centimetre (DOORIN): from inside a room, square to its door, dead still, the door opens and somebody stands in it. And she at the desk has one picture, the same in all four answers (HER).
     Two kinds of lens: with people it breathes as they do; the house's own does not (`hand: 0`). Beside the language's words a shot may say `light` (LIGHT53, below: this chapter carries no lamp to stand as a key, so a near picture turns the place's own three lights). */
  const SHOTS53 = (() => {
    const X = 0, LZ = 60, Z5 = -60, H0 = { hand: 0, float: 0 };
    /* THE PICTURE OF A WELCOME: room 304's corner (z0 0), 508's the same 68 metres on; `at` its door */
    const DOORIN = (z0) => Object.assign({ wide: [5.2, 1.3, -4.7 + z0], at: [1.0, 1.15, -5.5 + z0], fov: [62, 46], focus: null }, H0);
    /* FROM ACROSS THE ROAD: the lit hall behind its glass */
    const ACROSS = Object.assign({ wide: [X - 0.9, 1.55, LZ + 13.2], at: [X - 0.9, 1.75, LZ - 2.0], fov: [60, 44], focus: null }, H0);

    const SHOTS = {
      /* ---------------------------------------------------------------- EVERYBODY IS LET IN. A tired man at the end of a long day, door after door, in a house that asks nothing of him */
      open: (O) => [
        { t: 0, wide: [X - 16.0, 5.6, LZ + 9.6], at: [[X + 1.6, 6.0, LZ + 5.6], [X + 1.0, 6.0, LZ + 2.8]], fov: [66, 50], to: { eye: [X - 5.2, 2.4, LZ + 10.2], at: [[X + 2.9, 1.5, LZ + 4.5], [X + 2.3, 1.7, LZ + 4.0]], fov: [58, 46] }, focus: null, hand: 0.5, why: 'the sleeping street from high up, coming down (his crane, R10); and one man walks over the road to the lit front, all that moves' },
        { t: 5.2, wide: [X + 6.0, 0.45, LZ + 9.2], at: [[X + 3.09, 2.06, LZ + 3.95], [X + 2.73, 1.84, LZ + 4.17]], fov: [64, 58], push: 1.05, focus: null, why: 'he does not go in yet. A man from behind before a small lit house; behind it the big one, dark over its lit door: he greets whoever lives here first' },
        { t: 7.9, wide: [X + 3.0, 1.5, LZ + 5.55], at: [X + 3.41, 1.47, LZ + 3.95], fov: [48, 41], push: 1.07, out: ['zavier'], focus: [X + 3.42, 1.55, LZ + 3.95], why: 'what he sees: a house of its own for what cannot be seen, with food and a light in it' },
        { t: 10.6, wide: [X + 6.3, 1.52, LZ + 4.6], at: [[X + 3.3, 1.5, LZ + 4.57], [X + 3.3, 1.47, LZ + 4.28]], fov: [42, 30], push: 1.04, focus: 'zavier', light: 'BULBS', why: 'guest and host, eye to eye, from the side: his face for the first time, warm in its lights, the lit hotel soft behind the two; his head goes down to it, and up' },
        { t: 13.1, wide: ACROSS.wide, at: [[X + 0.9, 11.9, LZ + 2.6], [X + 0.6, 11.3, LZ + 2.6]], fov: [56, 44], to: { at: ACROSS.at, fov: ACROSS.fov }, starts: 2.35, ends: 4.9, light: 'LOBBY', focus: null, hand: 0, float: 0,
          why: 'he has looked up: from over the road, dead still, a tall cheap house full of strangers. Behind a curtain on the fifth floor the light sinks, and holds. Then all the way down its face, floor by floor, to the lit hall: one woman at a counter, one man going over to the lift, right under it. The house takes him in' },
        { t: O.lift, only: 'phone', wide: [X + 0.30, 1.78, 4.85], at: [X + 0.02, 2.06, 3.4], fov: 58, push: 1.04, focus: [X, 2.2, 3.3], light: 'CAR', why: 'past the back of his head, the number: how one is told here where one is' },
        { t: O.lift, only: 'desktop', wide: [X + 0.52, 1.64, 4.76], at: [X - 0.32, 1.80, 3.52], fov: 60, push: 1.03, focus: [X, 2.2, 3.3], light: 'CAR', stand: { zavier: [-0.42, 0.03, 0] }, why: 'past his shoulder, the number: how one is told here where one is' },
        Object.assign({ t: O.lift + 2.8, wide: [X, 1.35, -15.8], at: [X, 1.45, 3.2], fov: [40, 30], focus: null, why: 'from the far end, dead still: black; a blade of light; a man in it; then tube after tube wakes, toward him' }, H0),
        Object.assign({ t: O.room - 0.54, light: 'WELCOME', why: 'THE PICTURE OF A WELCOME: the lamp is on; the door opens; he stands in it; he comes in; it closes behind him. This is how a room takes a man in' }, DOORIN(0)),
        { t: O.window, eyes: true, why: 'tomorrow\'s temple on its hill: what he came for' }
      ]
    };

    /* a film's list as this screen shows it, and which picture stands at t (the chapter's own films ask, c_yfilm.js: what presses on his sight belongs to his own eyes alone) */
    const CLOCK = () => ({ open: OP53, door: DR53, lift: LF53, endA: END53.A, endB: END53.B, endC: END53.C, endD: END53.D }), kept = {};
    const listOf = (name) => { const T = CLOCK()[name]; return SHOTS[name] && T ? SHOTS[name](T) : null; };
    function at(name, t, narrow) { const k = name + (narrow ? ':p' : ':d'); let L = kept[k]; if (L === undefined) { L = listOf(name); L = kept[k] = L ? L.filter(q => !q.only || (q.only === 'phone') === !!narrow).sort((a, b) => a.t - b.t) : null; } if (!L) return null; let c = null; for (const q of L) { if (q.t > t + 1e-6) break; c = q; } return c; }
    return { of: listOf, at, eyes: (name, t, narrow) => { const q = at(name, t, narrow); return !q || !!q.eyes; } };
  })();

  /* THE LIGHT OF A NEAR PICTURE: the place's own preset with its three lights turned (nothing added: v15.1), so a face is lit by where it is going. Its background's colour stays the place's own, by which the world knows where the lens is (b_world.js worldTick) */
  const LIGHT53 = (() => { const of = (base, o) => Object.assign({}, PRESETS[base], o), mix = (a, b, k) => Object.assign({}, k < 0.5 ? a : b, { hemi: [b.hemi[0], b.hemi[1], a.hemi[2] + (b.hemi[2] - a.hemi[2]) * k], key: [b.key[0], a.key[1] + (b.key[1] - a.key[1]) * k, b.key[2], b.key[3], b.key[4]], fill: [b.fill[0], a.fill[1] + (b.fill[1] - a.fill[1]) * k] });
    const OUT = of('HALLOUT', { hemi: [0xc8d4e8, 0x1c1c1e, 0.055], key: [0xf0f6ff, 0.03, 0.2, 3.0, 0.1], fill: [0x6a7884, 0.02] });
    const L = {
      /* the small bulbs under the little house's eaves and along its rail, before him and a little below his eyes; the street round him left dark */
      BULBS: of('STREET', { hemi: [0xe8b480, 0x5a3e20, 0.34], key: [0xffc27a, 1.15, 0.55, 0.05, -1.0], fill: [0x5a6aa0, 0.26] }),
      /* the lift's own ceiling, a hand's breadth over their heads and a little before them */
      CAR: of('HALL', { hemi: [0xe6ecf4, 0x4a4a4c, 0.5], key: [0xf4f6f4, 0.95, 0.25, 2.2, -0.9], fill: [0x90a0a8, 0.2] }),
      /* the lamp between the beds, from the right of whoever stands in the door and low */
      WELCOME: of('ROOM', { hemi: [0xffd0a0, 0x4a3426, 0.42], key: [0xffc082, 1.05, 2.4, 0.75, -0.7], fill: [0x8088a8, 0.1] })
    };
    /* (a corridor whose tubes wake one by one: from none of eight to all) */
    for (let i = 0; i <= 8; i++) L['WAKE' + i] = i < 8 ? mix(OUT, PRESETS.HALL, 0.75 * i / 8) : PRESETS.HALL;
    return L; })();
