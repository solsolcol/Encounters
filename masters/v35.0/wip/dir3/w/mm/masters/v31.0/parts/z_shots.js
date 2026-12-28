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
        { t: 0, wide: [X - 16.0, 5.6, LZ + 9.6], at: [[X + 1.6, 7.2, LZ + 2.9], [X + 1.0, 7.2, LZ + 2.6]], fov: [66, 50], to: { eye: [X - 5.2, 2.4, LZ + 10.2], at: [[X + 2.9, 1.9, LZ + 4.6], [X + 2.3, 2.2, LZ + 4.0]], fov: [58, 46] }, focus: null, hand: 0.5, why: 'the sleeping street from high up, coming down (his crane, R10); and one man walks over the road to the lit front, all that moves' },
        { t: 5.2, wide: [X + 4.5, 0.85, LZ + 9.2], at: [[X + 2.9, 3.4, LZ + 2.6], [X + 2.6, 3.3, LZ + 2.6]], fov: [62, 46], push: 1.06, focus: null, why: 'he does not go in yet. His back; a small lit house; over it, dark, the big one: he greets whoever lives here first' },
        { t: 7.9, eyes: true, why: 'what he sees: a house of its own for what cannot be seen, with food and a light in it' },
        { t: 10.6, wide: [X + 2.45, 1.62, LZ + 3.2], at: [X + 3.12, 1.60, LZ + 4.9], fov: [40, 28], focus: 'zavier', light: 'BULBS', blur: 2.4, why: 'out past the little house at its guest: his face, the first of him, warm in its lights; his head goes down to it' },
        { t: 13.1, wide: [X + 2.0, 1.6, LZ + 13.4], at: [[X + 1.4, 10.6, LZ + 2.6], [X + 1.0, 10.2, LZ + 2.6]], fov: [54, 40], push: 1.05, focus: null, why: 'he looks up, and it is answered: a tall cheap house full of strangers. Behind a curtain on the fifth floor the light sinks, and holds' },
        Object.assign({ t: O.glass, why: 'from over the road, dead still: a lit hall behind glass, a lamp in a dark street. One woman at a counter; one man goes over to the lift. The house takes him in' }, ACROSS),
        { t: O.lift, wide: [X + 0.30, 1.78, 4.85], at: [X + 0.02, 2.06, 3.4], fov: [58, 44], push: 1.04, focus: [X, 2.2, 3.3], why: 'past the back of his head, the number: how one is told here where one is' },
        Object.assign({ t: O.lift + 2.8, wide: [X, 1.35, -15.8], at: [X, 1.45, 3.2], fov: [40, 30], focus: null, why: 'from the far end, dead still: black; a blade of light; a man in it; then tube after tube wakes, toward him' }, H0),
        Object.assign({ t: O.room - 0.54, why: 'THE PICTURE OF A WELCOME: the lamp is on; the door opens; he stands in it; he comes in; it closes behind him. This is how a room takes a man in' }, DOORIN(0)),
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
  const LIGHT53 = (() => { const of = (base, o) => Object.assign({}, PRESETS[base], o); return {
    /* the small bulbs under the little house's eaves, from below and before him; the street behind him left dark */
    BULBS: of('STREET', { hemi: [0xe8b480, 0x4a3420, 0.42], key: [0xffc27a, 1.25, 0.25, -0.18, -1.0], fill: [0x5a6aa0, 0.30] })
  }; })();
