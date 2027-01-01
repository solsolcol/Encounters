  /* ============================================================ THE FILM
     Context only (Chad: "The opening film should not already have him
     trancing. It should only set the stage and context for what is about to
     happen"). SHOT AGAIN AT HIS WORD, 1 Jan 2027 (R398: "the cutscene camera
     movements on both mobile and desktop is pretty clunky, abrupt, awkward.
     Can you improve it or revamp it, so that it better shows off all the work
     we've done? The entire street, surroundings, buildings, bus, bus interior,
     and everything. But it should still have a proper cinematic and
     storytelling flow and purpose"). It went to black five times in 46
     seconds, each move set off and stopped by itself, and nobody was ever
     seen whose journey it was. The words, the sounds and the story are his,
     as they were; the lens is new: ONE JOURNEY, one line through every second
     of it (journeyOf: place, speed and the change of speed all run on), and
     one cut, on the same step of the same man:
       0–9        ON THE BUS, down its aisle from the back row, past the rails
                  and the riders to his shoulder; he looks out of his window,
                  and there it comes ("On my days off, I'd take the bus down
                  to Beach Road.")
       9–16.5     HIS EYES GET THERE BEFORE HE DOES: as the bus stops the lens
                  goes where he looks, out through the glass beside him, over
                  the road, along the star, the name and the round windows,
                  and up ("Back home, the closest thing to Thailand was Golden
                  Mile Complex.")
       16.5–24    HOW BIG IT IS: past the office bands and the golden columns
                  it swings back over Beach Road until all of it stands there,
                  his bus going, the cars waiting, and him, small, on the zebra
       24–33.4    AND HE WALKS IN: it comes down to him, and is behind him when
                  he is under the canopy among the shops ("There was an amulet
                  shop I often visited. The owner knew me well.")
       33.4–43.4  the same walk, the same step: the corridor inside, behind him
                  to the shop's glass ("Every Buddha Day, he held a small
                  chanting...")
       43.4–53.4  and past him through the glass, as it left the bus: the
                  owner looks up and nods; and in the line's pause it goes on
                  to where the story waits, the altar ("I only meant to stay
                  for the chanting... but something else happened...")
     Everything in it is a function of the film's clock (his walk, the bus, the
     cars, the lens), so a seek, a skip and a slow phone find the same picture.
     The older film's own notes: git, and docs/V21.0-E3C3-PLAN.md. */
  /* a line drawn through every key, [second, [numbers]]: a cubic whose slope and bend both run on from key to key; `s0`, `s1`: how fast it goes at its two ends (none said: it stands) */
  function journeyOf(K, s0, s1) {
    const n = K.length, D = K[0][1].length, T = K.map(k => k[0]), h = T.slice(1).map((t, i) => t - T[i]), M = [];
    for (let d = 0; d < D; d++) {
      const y = K.map(k => k[1][d]), a = new Array(n).fill(0), b = new Array(n).fill(0), c = new Array(n).fill(0), r = new Array(n).fill(0), e0 = s0 ? s0[d] : 0, e1 = s1 ? s1[d] : 0;
      b[0] = 2 * h[0]; c[0] = h[0]; r[0] = 6 * ((y[1] - y[0]) / h[0] - e0);
      for (let i = 1; i < n - 1; i++) { a[i] = h[i - 1]; b[i] = 2 * (h[i - 1] + h[i]); c[i] = h[i]; r[i] = 6 * ((y[i + 1] - y[i]) / h[i] - (y[i] - y[i - 1]) / h[i - 1]); }
      a[n - 1] = h[n - 2]; b[n - 1] = 2 * h[n - 2]; r[n - 1] = 6 * (e1 - (y[n - 1] - y[n - 2]) / h[n - 2]);
      for (let i = 1; i < n; i++) { const w = a[i] / b[i - 1]; b[i] -= w * c[i - 1]; r[i] -= w * r[i - 1]; }
      const m = new Array(n); m[n - 1] = r[n - 1] / b[n - 1]; for (let i = n - 2; i >= 0; i--) m[i] = (r[i] - c[i] * m[i + 1]) / b[i];
      M.push(m);
    }
    return (t) => {
      t = Math.max(T[0], Math.min(T[n - 1], t)); let i = 1; while (i < n - 1 && t > T[i]) i++;
      const g = h[i - 1], u = (T[i] - t) / g, v = 1 - u, out = new Array(D);
      for (let d = 0; d < D; d++) out[d] = u * K[i - 1][1][d] + v * K[i][1][d] + ((u * u * u - u) * M[d][i - 1] + (v * v * v - v) * M[d][i]) * g * g / 6;
      return out;
    };
  }
  function intro(c, s, api) {
    const { step, tr, sfx, sfxFade, fade, faceFrom, rawK, stage, handsRoot, duck, yaw, pitch, camera } = api;
    const F = stage.film, FM = F.FM, IM = F.HALLAT, CUT = F.HIMT.cut, END = 87.5, FOV0 = api.CAM_FOV || camera.fov;
    const daylight = (d) => { if (api.kit && api.kit.daylight) api.kit.daylight(d, 0); };
    /* an upright phone sees a third of a wide screen's width: its own keys, and a wide screen's beside them, and every screen between the two stands between them */
    const wide = cl01((camera.aspect - 0.6) / 1.0), keys = (L) => L.map(([t, a, b]) => [t, b ? a.map((v, i) => v + (b[i] - v) * wide) : a]);

    step(0, () => { handsRoot.visible = false; daylight(F.FILM_MORN); });
    tr(0, END, (k, t) => F.pockets(t < CUT), rawK);              // a track: a seek always answers the clock
    tr(0, END, (k, t) => duck('mallamb', t < 57.9 ? 0 : t < 60.6 ? 0.3 * sm((t - 57.9) / 2.7) : t < 62.6 ? 0.3 + 0.7 * sm((t - 60.6) / 2.0) : t < 85.4 ? 1 : Math.max(0, 1 - (t - 85.4) / 1.6)), rawK);      // the building's murmur: it comes out to meet him as its doors slide, and goes down with the picture
    tr(0, CUT, (k, t) => { F.busRide(t); F.mallLife(t); F.hallDoors(t); F.hourIn(0, t < 60 ? 0 : sm(cl01((t - 60.7) / 0.9))); F.riders(t >= 12.6); }, rawK);  // his bus, the cars both ways and the two walking, on the film's clock
    tr(0, END, (k, t) => F.him(t, !!shotOf(t).eyes), rawK);
    tr(CUT, 74.0, (k, t) => { if (t <= 74.0) F.passerTo(-7.0 + 1.3 * (t - 70.0), 3.95, Math.PI / 2); }, rawK);

    /* THE SHOTS (1 Jan 2027, his R428 to R433: "The environment, streets, buildings, interior should be shown off more, with occassional shots of his face , and more wide shots of him walking around from different angles"; "Cinematography with storytelling"). What each is for, beside the line it stands under, and his own list they are held against: docs/telling/e3c3-opening.md. His walk goes on across every cut, and nothing goes black between.
       `f`: whose metres the lens is given in: 'bus' (x from the bus's middle, z the street's), 'seat' (from his head in it: to his left, up, before him), 'him' (from where he stands, turned as `ry` says for the whole of the shot), 'street' (x along the road, z from the building's front; from `CUT` on the same metres in the hall and the corridor).
       `k`: [second, a phone's (where it is, what it looks at, how wide), a wide screen's], one even move; `on`: what is sharp: how high on him, how deep, how soft the rest */
    const PI = Math.PI, SHOTS = [
      // THE BUS. Nobody tells anything. Down the bus from the back, the sun going over its seats, the shops of Beach Road going by; he is one head among them. Somewhere behind him somebody's phone plays a chant
      { a: 0, f: 'bus', k: [[0, [4.75, 2.24, 15.86, -0.4, 1.52, 15.16, 62], [4.75, 2.20, 15.90, -0.6, 1.56, 15.20, 50]], [4.8, [3.35, 2.12, 15.80, -1.0, 1.58, 15.10, 58], [3.35, 2.10, 15.84, -1.2, 1.60, 15.14, 47]]] },
      // his own eyes: out of his window; and his hand comes up before it, by itself, slow and beautiful
      { a: 4.8, f: 'seat', eyes: 1, k: [[4.8, [0, 0.18, 0.10, -1.30, 0.20, 1.12, 62], [0, 0.18, 0.10, -1.30, 0.20, 1.12, 52]], [8.6, [0, 0.18, 0.10, -1.14, 0.06, 1.18, 59], [0, 0.18, 0.10, -1.14, 0.08, 1.18, 49]]] },
      // his face: he sees it
      { a: 8.6, f: 'seat', k: [[8.6, [-1.34, 0.07, 0.58, 0.03, -0.02, 0.0, 38], [-1.42, 0.06, 0.56, 0.12, -0.02, 0.05, 30]], [10.4, [-1.24, 0.06, 0.50, 0.03, -0.01, 0.0, 36], [-1.32, 0.05, 0.48, 0.12, -0.01, 0.05, 29]]], on: [1.84, 0.35, 2.4] },
      // his eyes: he makes it go down ("Stop it.")
      { a: 10.4, f: 'seat', eyes: 1, k: [[10.4, [0, 0.18, 0.10, -1.10, 0.02, 1.18, 57], [0, 0.18, 0.10, -1.10, 0.05, 1.18, 47]], [12.6, [0, 0.17, 0.10, -1.04, -0.10, 1.18, 55], [0, 0.17, 0.10, -1.04, -0.06, 1.18, 46]]] },
      // "Not here... please." From before him; and behind him two people are looking
      { a: 12.6, f: 'bus', k: [[12.6, [-0.44, 2.14, 15.30, 2.4, 1.77, 15.02, 61], [-0.34, 2.12, 15.32, 2.4, 1.78, 15.16, 47]], [15.8, [-0.28, 2.12, 15.30, 2.4, 1.79, 15.01, 58], [-0.16, 2.10, 15.31, 2.4, 1.80, 15.15, 45]]], on: [1.84, 0.5, 1.5] },
      // THE STREET. Low at the kerb, under the signs of the shops across the road: the bus comes in and lets go its air
      { a: 15.8, f: 'street', k: [[15.8, [2.2, 1.00, 19.75, 13.6, 2.5, 13.4, 64], [2.2, 1.00, 19.75, 11.6, 2.5, 13.4, 50]], [18.8, [2.8, 1.04, 19.70, 13.0, 2.7, 13.4, 62], [2.8, 1.04, 19.70, 11.2, 2.7, 13.4, 48]]] },
      // THE WHOLE OF IT (R400, R434): up from the roof of his bus and away from it in one breath, the shops, the round windows, the terraces, until all of it stands in the picture from end to end, the estate and the towers round it. (1 Jan 2027: it went along the front first and then turned a hundred degrees, the picture running by its own width in a second: the "clunky, abrupt" of his R398. Now it looks one way the whole time)
      { a: 18.8, f: 'street', run: [0.6, 0.6], k: [[18.8, [11.0, 5.0, 19.6, -14.0, 9.5, 0.0, 64], [11.0, 5.0, 19.6, -14.0, 8.5, 0.0, 48]], [22.0, [33.0, 15.0, 34.0, -12.5, 15.5, -3.0, 71], [32.0, 14.0, 34.0, -13.5, 15.0, -3.0, 54]], [26.2, [72.0, 39.0, 64.0, -8.2, 22.0, -6.5, 80], [70.0, 36.0, 47.0, 3.0, 27.5, -9.0, 62]]] },
      // him, small, along the pavement, and a telephone rings that he does not take; his bus goes off behind him as a curtain goes, and there is the building over him
      { a: 26.2, f: 'street', k: [[26.2, [7.4, 1.22, 25.6, 7.8, 2.7, 12.0, 60], [7.9, 1.22, 25.6, 7.9, 2.4, 12.0, 46]], [31.8, [1.0, 1.22, 25.3, 1.2, 3.6, 12.0, 62], [1.5, 1.22, 25.3, 1.5, 3.0, 12.0, 47]]] },
      // "Boy ah, where are you? Everybody's here already!" He has stopped at the crossing. Down the road with a long lens, his bus going away, the traffic coming between him and us, and slowly closer
      { a: 31.8, f: 'street', k: [[31.8, [30.0, 1.70, 11.2, 0.35, 1.95, 17.6, 17], [30.0, 1.70, 11.2, 0.9, 1.75, 17.2, 13.5]], [34.4, [29.0, 1.70, 11.3, 0.25, 1.72, 17.6, 13], [29.0, 1.70, 11.3, 0.7, 1.62, 17.3, 11.5]]], on: [1.3, 6.0, 1.5] },
      // "Uncle... maybe I'll come after the chanting." From high by the footbridge: how small he is, and how alone with it, before the stripes
      { a: 34.4, f: 'street', k: [[34.4, [17.5, 7.4, 11.4, 0.5, 0.7, 16.7, 27], [17.5, 7.4, 11.4, 0.0, 0.5, 15.8, 21]], [38.0, [16.5, 7.0, 11.7, 0.3, 0.9, 17.0, 23], [16.5, 7.0, 11.7, 0.0, 0.7, 16.1, 18.5]]] },
      // "After? Buddha Day, how can come after! Come, come. Got something here waiting for you." From behind him, the building over him, and past his shoulder, slowly, all the way to its doors
      { a: 38.0, f: 'street', k: [[38.0, [0.85, 2.05, 22.7, 0.15, 3.3, 0, 56], [1.25, 2.05, 23.0, 0.4, 3.0, 0, 45]], [45.0, [0.62, 1.86, 19.0, 0.05, 1.86, 0, 25], [0.66, 1.86, 19.0, 0.25, 1.80, 0, 19.5]]] },
      // his face, the second time: he looks at his hand, and it is quiet. "Okay, Uncle. I'm coming."
      { a: 45.0, f: 'him', ry: PI, k: [[45.0, [0.66, 1.60, 1.40, 0.02, 1.51, 0, 37], [0.72, 1.60, 1.46, -0.10, 1.51, 0, 28]], [49.6, [0.58, 1.60, 1.26, 0.02, 1.52, 0, 35], [0.64, 1.60, 1.32, -0.10, 1.52, 0, 27]]], on: [1.58, 0.4, 2.6] },
      // and he walks over the road toward it: from high by the footbridge, one man, the stripes, the cars that stand for him, the shops, the name over the doors
      { a: 49.6, f: 'street', k: [[49.6, [13.2, 12.6, 29.4, 0.6, 1.0, 14.6, 50], [14.0, 12.8, 30.0, 0.2, 1.2, 13.0, 42]], [55.4, [7.4, 7.2, 20.6, 0.3, 1.9, 6.4, 55], [8.0, 7.2, 21.0, 0.2, 2.0, 5.6, 44]]] },
      // INSIDE. "There was an amulet shop I often visited. The owner knew me well." Down the length of the arcade, under the lanterns, past shop after shop: he comes in out of the sun, far off, and the doors slide open for him
      { a: 55.4, f: 'street', k: [[55.4, [-23.0, 1.74, 2.00, -4.0, 2.06, 2.0, 50], [-23.0, 1.74, 2.00, -4.0, 1.92, 2.0, 38]], [60.6, [-12.6, 1.62, 2.45, 0.0, 1.72, 1.35, 43], [-12.6, 1.62, 2.45, 0.0, 1.64, 1.35, 33]]] },
      // the hall from its far end: the kitchen, the coach counter, people who do not look up, the street bright behind the glass, and he walks in from it
      { a: 60.6, f: 'street', k: [[60.6, [1.30, 1.26, -14.3, -0.25, 1.62, 0.0, 53], [1.30, 1.26, -14.3, -0.1, 1.55, 0.0, 39]], [65.0, [1.18, 1.30, -14.0, -0.15, 1.50, -4.0, 51], [1.18, 1.30, -14.0, 0.0, 1.45, -4.0, 38]]] },
      // "Every Buddha Day, he held a small chanting..." The corridor from its far end, the amulet shop beside us, its sign and its light: him coming round the corner, small, toward it; and the sound of it
      { a: 65.0, f: 'street', k: [[65.0, [-14.75, 1.42, -11.85, -6.0, 2.02, -13.75, 51], [-14.75, 1.42, -11.85, -5.0, 1.90, -13.5, 39]], [70.8, [-13.9, 1.46, -11.95, -5.6, 1.94, -13.75, 49], [-14.1, 1.46, -11.95, -4.8, 1.84, -13.5, 37]]] },
      // from behind the altar: the lotus lamps, the people before the Buddhas, and through the glass beyond, him: he has stopped
      { a: 70.8, f: 'street', k: [[70.8, [-7.25, 1.98, -22.1, -7.6, 1.34, -14.0, 55], [-7.25, 1.98, -22.1, -7.2, 1.36, -14.0, 42]], [74.6, [-7.35, 1.88, -21.7, -8.25, 1.34, -14.0, 52], [-7.35, 1.88, -21.7, -8.1, 1.36, -14.0, 40]]] },
      // his own eyes, through the glass: the hand again. The owner looks up, and is glad, and nods: come
      { a: 74.6, f: 'him', ry: PI, eyes: 1, run: [1, 0], k: [[74.6, [0, 1.62, 0.08, 0.0, 1.16, 7.0, 62], [0, 1.62, 0.08, 0.0, 1.20, 7.0, 50]], [76.3, [0, 1.62, 0.08, -0.25, 1.05, 7.0, 60], [0, 1.62, 0.08, -0.25, 1.10, 7.0, 49]], [78.7, [-0.34, 1.61, 0.08, -5.5, 1.24, 3.95, 47], [-0.34, 1.61, 0.08, -5.3, 1.27, 4.1, 39]], [79.9, [-0.37, 1.61, 0.10, -5.6, 1.26, 3.85, 45], [-0.37, 1.61, 0.10, -5.4, 1.28, 4.0, 38]]] },
      // "I only meant to stay for the chanting... but something else happened..." The room from the floor, among the people, slowly on to the altar, where it will happen (his own words' end, v21.7)
      { a: 79.9, f: 'street', run: [1, 0], k: [[79.9, [-9.35, 0.72, -16.4, -7.9, 1.28, -21.6, 60], [-9.35, 0.74, -16.3, -7.9, 1.20, -21.6, 46]], [83.8, [-8.95, 0.92, -17.1, -7.94, 1.36, -21.6, 56], [-8.95, 0.92, -17.0, -7.94, 1.30, -21.6, 43]], [END, [-8.30, 1.22, -18.2, -7.95, 1.42, -21.69, 52], [-8.30, 1.22, -18.1, -7.95, 1.40, -21.69, 40]]] }
    ];
    /* every move is under way when the picture comes and still is when it goes: a lens that sets off and stops inside each shot is what made it clunky (R398). `run`: how fast at its two ends, by the speed of its first and its last piece; 0: it comes to rest */
    for (const S of SHOTS) { const K = keys(S.k), n = K.length, way = (i, f) => K[i][1].map((v, d) => f * (K[i + 1][1][d] - v) / (K[i + 1][0] - K[i][0])), r = S.run || [1, 1]; S.at = journeyOf(K, way(0, r[0]), way(n - 2, r[1])); }
    const shotOf = (t) => { let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1].a) i++; return SHOTS[i]; }, HEAD = [0.19, 1.82, -0.46];      // (HEAD: where his head is, seated, from the place he is put on)
    const at = (t) => {                                // the lens at t, in the world's metres
      const S = shotOf(t), q = S.at(t), H = S.f === 'street' || S.f === 'bus' ? null : F.himAt(t); let p, l;
      if (H) { const ry = S.f === 'seat' ? -PI / 2 : S.ry, c = Math.cos(ry), n = Math.sin(ry), o = S.f === 'seat' ? HEAD : [0, 0, 0], put = (x, y, z) => [H.x + (x + o[0]) * c + (z + o[2]) * n, y + o[1], H.z - (x + o[0]) * n + (z + o[2]) * c]; p = put(q[0], q[1], q[2]); l = put(q[3], q[4], q[5]); }
      else { const o = S.f === 'bus' ? [FM.x + F.busAt(t), 0, FM.z] : t < CUT ? [FM.x, 0, FM.z] : [-IM.x, -IM.y, -IM.z]; p = [q[0] + o[0], q[1] + o[1], q[2] + o[2]]; l = [q[3] + o[0], q[4] + o[1], q[5] + o[2]]; }
      return { S, p, yaw: faceFrom(p[0], p[2], l[0], l[2]), pitch: Math.atan2(l[1] - p[1], Math.hypot(l[0] - p[0], l[2] - p[2])), fov: q[6] };
    };
    const sharp = (t, A) => { const S = A.S; const K = api.kit; if (!K || !K.focus) return; if (!S.on) { K.focus(null, { secs: 0 }); return; } const H = F.himAt(t), d = Math.hypot(H.x - A.p[0], S.on[0] - A.p[1], H.z - A.p[2]); K.focus({ dist: d, range: S.on[1], blur: S.on[2], edge: true }, { secs: 0 }); };
    tr(0, END, (k, t) => {
      t = Math.min(END, t); const A = at(t), bus = A.S.f === 'bus' || A.S.f === 'seat' ? 1 : 0, foot = A.S.f === 'him' && t < 55 ? 1 : 0, far = A.fov < 20, hand = far ? 0.25 : bus ? 0.5 : t < 26.2 ? 0.3 : 0.9;      // the bus shakes it while it is aboard; then somebody holds it
      yaw.position.set(A.p[0], A.p[1] + bus * (0.0022 * Math.sin(t * 37) + 0.0014 * Math.sin(t * 23.1)) + foot * 0.006 * Math.sin(t * 2 * PI / 0.526), A.p[2]);
      yaw.rotation.y = A.yaw + hand * (0.0036 * Math.sin(t * 0.83) + 0.0021 * Math.sin(t * 1.97 + 1.3));
      pitch.rotation.x = A.pitch + hand * (0.0030 * Math.sin(t * 1.07 + 0.4) + 0.0016 * Math.sin(t * 2.31));
      if (Math.abs(camera.fov - A.fov) > 1e-3) { camera.fov = A.fov; camera.updateProjectionMatrix(); } sharp(t, A);
    }, rawK);
    /* HIS HAND (the thread of the whole film: docs/telling/e3c3-opening.md). Where the picture is his own eyes it is his own right hand, and what it does is the gesture it took in the chapter before (the twenty-fourth seam): no finger of it is moved by anything made for here. It stirs; it rises and turns; he makes it go down. And once more before the shop's glass */
    const stir = (t, a, b, top) => { const u = cl01((t - a) / (b - a)); return u <= 0 ? 0 : top * (0.16 * sm(cl01(u / 0.24)) + 0.84 * sm(cl01((u - 0.26) / 0.74))); };
    const handAt = (t) => (t < 40 ? [stir(t, 5.1, 8.6, 0.92) * (1 - sm(cl01((t - 11.3) / 1.2))), sm(cl01((t - 11.9) / 0.9))] : [stir(t, 75.0, 76.7, 0.78) * (1 - sm(cl01((t - 76.9) / 0.9))), sm(cl01((t - 77.3) / 0.8))]);
    tr(0, END, (k, t) => { const on = !!shotOf(t).eyes; if (t >= END - 0.1) return; handsRoot.visible = on; api.armR.visible = on; if (!on) return; const [g, down] = handAt(t), shake = t > 10.4 && t < 12.6 ? 0.004 * Math.sin(t * 41) * (1 - down) : 0; api.handsPose(g, 1.2 + t * 0.9, { from: 'rest', relax: 0.8 }); api.armR.position.y += -0.20 * down + shake - 0.05 * (1 - sm(cl01(g * 4))); }, rawK);
    step(END, () => { if (api.kit && api.kit.focus) api.kit.focus(null, { secs: 0 }); camera.rotation.z = 0; if (camera.fov !== FOV0) { camera.fov = FOV0; camera.updateProjectionMatrix(); } });      // (under the black)

    fade(0, 0, 1, 1); fade(0.3, 1.7, 1, 0);
    sfx(0, 'e3film4', 1);                            // the score: one piece, made to these seconds (masters/up/e3c3/opening/score.py); R438: the shop's own music comes in after it where it always has
    // the bus, and a small telephone somewhere at its back
    sfx(0.0, 'busride', 0.62); sfx(10.03, 'busride', 0.62); sfxFade(17.6, 19.0, 'busride');
    sfx(1.3, 'busphone', 0.52);                        // 12.8 → 14.1
    sfx(11.5, 'z3bus1');                               // 2.33 → 13.8: "Stop it." on his hand; "Not here... please." on his face
    sfx(14.7, 'busbell', 0.55);                        // his for the stop
    sfx(15.5, 'busbrake', 0.5); sfx(18.0, 'busdoor', 0.55);
    sfx(19.1, 'cardtap', 0.3);                         // his card on the reader, stepping down: behind us now
    // the street: its bed is a loop of 20.04 s, and its next time begins where the last one ends
    sfx(16.0, 'estatemorn', 0.9); sfx(36.04, 'estatemorn', 0.9); sfx(56.08, 'estatemorn', 0.9); sfxFade(60.6, 64.4, 'estatemorn');      // (left behind him)
    sfx(24.9, 'busdoorshut', 0.35); sfx(25.6, 'busaway', 0.5);
    sfx(26.9, 'phonebuzz', 0.55); sfx(28.5, 'phonebuzz', 0.55); sfx(30.1, 'phonebuzz', 0.5);
    sfx(30.9, 'ow3ring1');                        // 3.13 → 34.0
    sfx(34.2, 'z3call1', 0.82);                            // 3.77 → 38.0
    sfx(38.2, 'ow3ring2');                        // 6.97 → 45.2: on "here", its doors
    sfx(46.2, 'z3call2');                              // 3.29 → 49.5
    sfx(32.9, 'buspass', 0.24); sfx(35.4, 'buspass', 0.16);      // (what goes by between him and us)
    sfx(56.0, 'z3pro3');                               // 4.0 → 60.0
    sfx(57.9, 'gmslide', 0.24);                        // the doors, down the arcade
    { const FEET = [[26.2, 0.14, 0.26], [31.8, 0.05, 0.05], [33.5]], FEET2 = [[49.9, 0.10, 0.26], [55.4]], FEET3 = [[55.4, 0.14, 0.26], [60.6]], FEET4 = [[60.6, 0.24, 0.46], [65.0]], FEET5 = [[65.0, 0.14, 0.32], [70.8, 0.24, 0.30], [73.0]];      // his feet, each step as his own walk puts it down (0.526 s apart)
      for (const [L, o] of [[FEET, 0.382], [FEET2, 0.368], [FEET3, 0.111], [FEET4, 0.219], [FEET5, 0.064]]      /* (worked out from the way's metres and his own stride: a foot is heard as it comes down) */) for (let i = 0; i < L.length - 1; i++) { const [a, v0, v1] = L[i], b = L[i + 1][0]; for (let n = Math.ceil((a + 0.04 - o) / 0.526), t = o + n * 0.526; t < b - 0.04; t += 0.526) sfx(+t.toFixed(3), 'step', v0 + (v1 - v0) * (t - a) / (b - a)); } }
    step(CUT, () => { daylight(null); });
    sfx(65.3, 'z3pro4');                               // 6.84 → 72.1
    sfx(68.6, 'chantglass', 0.8); sfxFade(79.4, 81.6, 'chantglass');      // through the shop's glass
    // the shop
    step(CUT, () => { const O = F.cast.owner; if (O.filmX === undefined) { O.filmX = O.group.position.x; O.group.position.x -= 0.06; } });      // (a hand's breadth off the cabinet behind him, which he stood 5 cm into)
    step(END - 0.15, () => { const O = F.cast.owner; if (O.filmX !== undefined) { O.group.position.x = O.filmX; O.filmX = undefined; } });
    step(77.6, () => { const O = F.cast.owner; O.look = 1; O.lookAt = null; });
    step(78.4, () => { F.cast.owner.nod = 1.6; });    // he knows him: a nod, no word (his hello is play's first line)
    sfx(79.7, 'shopbell', 0.8);
    step(74.0, () => { F.passerOut(); });
    step(END - 0.2, () => { F.passerFree(); });         // (under the black)
    /* (v21.7: the last line is Chad's own words: its first half in the room, in its pause the lens goes on to the altar at the back, where it will happen, and arrives on "...something else happened...") */
    sfx(80.7, 'z3pro5');                               // 4.80 → 85.5
    fade(85.6, 87.1, 0, 1);
    sfxFade(85.4, 87.2, 'e3film4');
    tr(87.2, END, () => {}, rawK);                     // the film's length (its last steps run inside it)
    step(END - 0.1, () => { handsRoot.visible = true; F.himOff(); });
    c.keepFade = true;
    c.endFade = 1;
  }

  /* ============================================================ THE TRANCE
     A film FROM PLAY (the twenty-sixth seam, kit.film), from his eyes: the
     dance carries on with the melody nobody else hears; the owner and the
     staff man come at him and cannot hold him; the room watches, the girl
     films, the auntie prays fast, a passer-by stops at the glass; fifteen
     minutes go by on the wall clock in three jumps; the music STOPS, he goes
     down on his knees, and the faces come over him — "Tonight, you go and
     see a medium." It ends on a black that stays: its onDone takes him to
     the shrine that night (toShrine). Every move is a TRACK of the film's own
     clock (a seek or a skip lands on the same picture — v5.30), pushed in
     time order per person so the latest one wins. */
  function tranceFilm(c, s, api) {
    const { tr, step, sfx, fade, camTo, lens, smoothK, rawK, mixAngle, faceFrom, stage, camera, yaw, pitch, handsRoot } = api;
    const F = stage.film, C = F.cast, B = F.BUDDHA_FACE;
    const P = { x: s.yawPos.x, z: s.yawPos.z };
    const H0 = api.handsFrom(), hk = H0.k > 0 ? H0.k : 1, ht = H0.t || 0;
    const TAU = Math.PI * 2;
    const mFace = (ax, az, bx, bz) => Math.atan2(bx - ax, bz - az);   // a MODEL at a facing b (faceFrom + PI, v5.0)
    const at = (dx, dz) => ({ x: P.x + dx, z: P.z + dz });
    const camYaw = (q) => faceFrom(P.x, P.z, q.x, q.z);
    const up = (a, ref) => { while (a < ref) a += TAU; while (a > ref + TAU) a -= TAU; return a; };   // turning LEFT from ref
    const near = (a, ref) => { while (a < ref - Math.PI) a += TAU; while (a > ref + Math.PI) a -= TAU; return a; };
    // a walk along straight legs at the pace the ground asks, then a turn to `face`
    const walk = (r, pts, t0, t1, face) => {
      /* v21.1: a move UNDER THE BLACK is a put, never a walk — the two 0.05 s
         "walks" at the time-lapse cut ran Walking at ×18.6 and ×4.4, three's
         fadeOut put that take back at full weight, and the owner came out of
         the black with his legs churning and whipping 145° round on the spot
         (the v21.1 review: FK, and a simulation of the film) */
      if (t1 - t0 < 0.2) {
        const q = pts[pts.length - 1], m = pts[pts.length - 2];
        const f = face !== undefined ? face : mFace(m.x, m.z, q.x, q.z);
        step(t0, () => { F.take(r, 'Idle_9', 1, 0); F.look(r, 1); });
        tr(t0, t1, () => F.put(r, q.x, q.z, f), rawK);
        return;
      }
      let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
      const v = L / Math.max(0.1, t1 - t0);
      step(t0, () => { F.take(r, 'Walking', F.walkRate(r, v), 0.25); F.look(r, 0); });
      tr(t0, t1, (k) => {
        let d = k * L;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i], l = Math.hypot(b.x - a.x, b.z - a.z);
          if (d <= l || i === pts.length - 1) { const u = Math.min(1, d / Math.max(1e-4, l)); F.put(r, a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, mFace(a.x, a.z, b.x, b.z)); return; }
          d -= l;
        }
      }, rawK);
      const n = pts.length, dir = mFace(pts[n - 2].x, pts[n - 2].z, pts[n - 1].x, pts[n - 1].z);
      step(t1, () => { F.take(r, 'Idle_9', 1, 0.35); F.look(r, 1); });
      if (face !== undefined) tr(t1, t1 + 0.55, (k) => { r.group.rotation.y = mixAngle(dir, face, k); }, smoothK);
    };

    /* WHERE EVERYONE GOES (P is where he stood when the film took over).
       Every spot is a metre or more off the lens: the owner is a scan whose
       face will not stand a close-up (photographed at 0.75 m), and on a
       phone a man a metre away already fills the frame. Every route below
       keeps clear of the two still kneeling and was walked in the photos. */
    /* (the staff man at his right shoulder, not behind him: from behind, the man saying "Hold him! Hold him!" and "I
       cannot!" was never once on screen, and the struggle did not read — VT-4. The lens turns to him for his line) */
    const A_OWN = at(0.85, -0.6), A_STAFF = at(0.8, 0.15);             // hands on him: the owner in front, the staff man at his right
    const B_OWN = at(1.75, 0.05), B_STAFF = at(-1.35, 0.95);           // stepped back
    const C_OWN = { x: 2.05, z: -4.35 + F.ROWS_BACK }, C_STAFF = { x: -2.25, z: -3.35 + F.ROWS_BACK };   // the minutes go by (v21.8: the room further back, with the rows)
    /* (the girl a little further off: at 0.84 m her face filled a phone's frame and the scan's mouth did not stand
       it — VT-3) */
    const E_OWN = at(-0.1, -1.35), E_STAFF = at(0.95, 0.45), E_GIRL = at(-0.85, -0.65);   // over him: the owner before him, the girl at his left
    const AUNTIE = { x: -2.45, z: -4.85 }, GIRL0 = F.GIRL_AT;
    const YOUTH = { x: 2.42, z: -4.85 };
    const SHOUT = F.SHOUT, CLAP = F.CLAP;

    /* the room as the film finds it: the girl turned round to him on her
       knees, hands together (play's rise turned her; a seek lands the same) */
    step(0, () => {
      F.put(C.girl, GIRL0.x, GIRL0.z, mFace(GIRL0.x, GIRL0.z, P.x, P.z));
      F.take(C.girl, 'pray', 1, 0.2); F.look(C.girl, 0.8);
    });

    /* ---------------- A · 0–10.2 · THE DANCE, AND THE HANDS THAT CANNOT HOLD HIM */
    const yA = near(camYaw(A_OWN) + 0.12, s.yawRot);      // he sits a little right of the middle
    const pA = Math.atan2(1.3 - 1.62, Math.hypot(A_OWN.x - P.x, A_OWN.z - P.z));   // on his chest, the face high in the frame
    tr(0, 4.2, (k) => { yaw.rotation.y = mixAngle(s.yawRot, yA, k); }, smoothK);
    tr(0, 4.2, (k) => { pitch.rotation.x = s.pitchX + (pA - s.pitchX) * k; }, smoothK);
    // the owner jumps up — his stool goes over — and comes at him; the staff man from behind
    step(1.0, () => { F.stand(C.owner); F.look(C.owner, 1); });
    tr(1.05, 1.55, (k) => F.stoolTip(k), smoothK);
    sfx(1.15, 'stoolfall', 0.8);
    sfx(1.4, 'ow3eh');                                   // 2.93 → 4.33
    /* (v21.8: round the man in white on the front row, now 0.7 m further back, by the gap between the rows) */
    walk(C.owner, [F.OWN_SIT, { x: 1.25, z: -4.3 }, { x: 0.5, z: -4.25 }, A_OWN], 2.2, 5.0, mFace(A_OWN.x, A_OWN.z, P.x, P.z));
    walk(C.staff, [F.STAFF_AT, A_STAFF], 3.3, 4.6, mFace(A_STAFF.x, A_STAFF.z, P.x, P.z));
    // they take hold of him: hands out, quick, the take at a struggle's pace
    step(5.0, () => { F.take(C.owner, 'Talk_with_Hands_Open', 1.55, 0.25); F.take(C.staff, 'Talk_with_Hands_Open', 1.7, 0.25); });
    sfx(5.0, 'rushgrab', 0.85);
    // the eyes go to the man at his arm for "Hold him!", and back to the owner for "I cannot..."
    const yS = near(camYaw(A_STAFF), yA), pS = Math.atan2(1.42 - 1.62, Math.hypot(A_STAFF.x - P.x, A_STAFF.z - P.z));
    tr(5.05, 5.6, (k) => { yaw.rotation.y = yA + (yS - yA) * k; pitch.rotation.x = pA + (pS - pA) * k; }, smoothK);
    tr(7.25, 7.95, (k) => { yaw.rotation.y = yS + (yA - yS) * k; pitch.rotation.x = pS + (pA - pS) * k; }, smoothK);
    sfx(5.3, 'sm3hold');                                 // 2.38 → 7.68
    sfx(8.0, 'sm3cannot');                               // 2.32 → 10.32
    sfx(8.6, 'crowdgasp', 0.55);
    // the young man on the stool: his hands go up to his head, and stay
    step(8.6, () => F.look(C.youth, 1));
    tr(8.6, 9.6, (k) => F.take(C.youth, SHOUT, 1, 0, 0.25 * k), rawK);   // his own take, run to the frame his hands are up (0.25, measured)
    const youthR0 = C.youth.group.rotation.y, auntieR0 = C.auntie.group.rotation.y;
    tr(8.6, 9.8, (k) => { C.youth.group.rotation.y = mixAngle(youthR0, mFace(YOUTH.x, YOUTH.z, P.x, P.z), k); }, smoothK);
    // they let go and step back
    walk(C.owner, [A_OWN, B_OWN], 9.7, 11.0, mFace(B_OWN.x, B_OWN.z, P.x, P.z));
    walk(C.staff, [A_STAFF, B_STAFF], 9.8, 11.0, mFace(B_STAFF.x, B_STAFF.z, P.x, P.z));

    /* ---------------- B · 10.2–19.4 · THE ROOM WATCHES (the turn goes left) */
    const yB0 = yA, yB1 = near(camYaw(GIRL0), yB0), yB2 = up(camYaw(AUNTIE), yB1), yB3 = up(camYaw({ x: -0.75, z: 0.6 }), yB2);
    const pB1 = Math.atan2(1.05 - 1.62, Math.hypot(GIRL0.x - P.x, GIRL0.z - P.z));
    tr(10.2, 12.8, (k) => { yaw.rotation.y = yB0 + (yB1 - yB0) * k; }, smoothK);
    tr(12.8, 15.8, (k) => { yaw.rotation.y = yB1 + (yB2 - yB1) * k; }, smoothK);
    tr(15.8, 19.0, (k) => { yaw.rotation.y = yB2 + (yB3 - yB2) * k; }, smoothK);
    tr(10.2, 12.8, (k) => { pitch.rotation.x = pA + (pB1 - pA) * k; }, smoothK);    // down to the girl on her knees, her phone up
    tr(12.8, 15.8, (k) => { pitch.rotation.x = pB1 + (-0.16 - pB1) * k; }, smoothK);
    tr(15.8, 19.0, (k) => { pitch.rotation.x = -0.16 + 0.16 * k; }, smoothK);
    sfx(11.0, 'st3uncle');                               // 2.35 → 13.35
    step(11.4, () => F.phone(true));
    sfx(12.5, 'phonerec', 0.6);
    // the auntie turns to him and prays fast, palms beating together
    tr(12.6, 13.8, (k) => { C.auntie.group.rotation.y = mixAngle(auntieR0, mFace(AUNTIE.x, AUNTIE.z, P.x, P.z), k); }, smoothK);
    step(13.6, () => { F.look(C.auntie, 1); F.take(C.auntie, CLAP, 2.1, 0.3); });
    /* v21.8 (Chad: "The girl should not say 'amituofo'. change it to 'sadhu, sadhu, sadhu!'"): the line the camera
       reaches her on is the Thai Buddhist's exclamation of approval and awe, said by the auntie as she prays */
    sfx(14.0, 'cu3sadhu');                               // 3.01 → 17.01
    step(17.8, () => F.take(C.auntie, CLAP, 1, 0.35, F.CLAP_AT));   // and her hands come down to her lap, and stay
    step(16.4, () => F.passerStop(true));

    /* ---------------- C · 19.4–29.8 · FIFTEEN MINUTES, IN THREE JUMPS
       The clock is far and small over the door, so the lens closes on it
       (the sixteenth seam; cineEnd hands the lens back however it ends) */
    const CLK = F.CLOCK, yC = near(camYaw(CLK), yB3), pC = Math.atan2(CLK.y - 1.62, Math.hypot(CLK.x - P.x, CLK.z - P.z));
    const ZOOM = 38;
    tr(19.0, 20.4, (k) => { yaw.rotation.y = yB3 + (yC - yB3) * k; }, smoothK);
    tr(19.0, 20.4, (k) => { pitch.rotation.x = 0 + (pC - 0) * k; }, smoothK);
    lens(19.4, 21.4, 72, ZOOM, smoothK);
    tr(19.4, 29.6, (k) => F.clockTo(12, 10 + 15 * k), rawK);
    sfx(19.6, 'timelapse', 0.8);
    // cut one: the room from the altar's side — the owner back by his counter, the staff at the glass
    fade(21.95, 22.1, 0, 1); fade(22.25, 22.4, 1, 0);
    lens(22.1, 22.12, ZOOM, 72, rawK);
    walk(C.owner, [B_OWN, C_OWN], 22.1, 22.15, mFace(C_OWN.x, C_OWN.z, P.x, P.z));
    walk(C.staff, [B_STAFF, C_STAFF], 22.1, 22.15, mFace(C_STAFF.x, C_STAFF.z, P.x, P.z));
    const yC1 = near(camYaw(C_OWN), yC);
    tr(22.1, 22.12, () => { yaw.rotation.y = yC1 - 0.25; pitch.rotation.x = 0.0; }, rawK);
    tr(22.12, 26.0, (k) => { yaw.rotation.y = yC1 - 0.25 + 0.3 * k; }, rawK);
    sfx(22.6, 'timelapse', 0.55);
    sfx(23.0, 'ow3let');                                 // 2.43 → 25.43
    step(23.0, () => F.take(C.owner, 'Talk_with_Hands_Open', 0.9, 0.3));
    step(25.45, () => F.take(C.owner, 'Idle_9', 1, 0.4));
    // cut two: the clock again, ten minutes on
    fade(25.85, 26.0, 0, 1); fade(26.15, 26.3, 1, 0);
    lens(26.0, 26.02, 72, ZOOM + 4, rawK);
    tr(26.0, 26.02, () => { yaw.rotation.y = yC + 0.06; pitch.rotation.x = pC; }, rawK);
    tr(26.02, 29.6, (k) => { yaw.rotation.y = yC + 0.06 - 0.1 * k; }, rawK);
    sfx(26.2, 'timelapse', 0.45);

    /* ---------------- D · 29.6–35.6 · IT STOPS. HE GOES DOWN. */
    fade(29.45, 29.6, 0, 1); fade(29.75, 29.9, 1, 0);
    lens(29.6, 29.62, ZOOM + 4, 72, rawK);
    // under that black: the girl kneels at his side, the others turn to him
    step(29.6, () => {
      F.put(C.girl, E_GIRL.x, E_GIRL.z, mFace(E_GIRL.x, E_GIRL.z, P.x, P.z));
      F.take(C.girl, 'kneel', 1, 0.3);
      C.auntie.group.rotation.y = mFace(AUNTIE.x, AUNTIE.z, P.x, P.z);
      C.youth.group.rotation.y = mFace(YOUTH.x, YOUTH.z, P.x, P.z);
      C.manW.group.rotation.y = mFace(C.manW.group.position.x, C.manW.group.position.z, P.x, P.z);
      F.look(C.girl, 1); F.look(C.manW, 1); F.look(C.youth, 1); F.look(C.auntie, 1);
      F.monkLook(0.6);
    });
    tr(29.6, 29.62, () => F.take(C.youth, SHOUT, 1, 0, 0.0), rawK);   // his hands down again (a track, pushed after his raise, so it wins)
    const yD = near(camYaw(B), yC);
    tr(29.6, 29.62, () => { yaw.rotation.y = yD; pitch.rotation.x = 0.02; }, rawK);   // (0.12 put the statue behind the right hand: lower, it stands over them — VT-2)
    step(30.5, () => { F.danceStop(true); F.phone(false); });
    tr(30.9, 31.35, () => {}, rawK);
    camTo(30.9, 31.35, { x: P.x, y: 1.62, z: P.z }, { x: P.x, y: 0.98, z: P.z }, (k) => k * k);
    tr(30.9, 31.6, (k) => { pitch.rotation.x = 0.02 - 0.4 * k; }, smoothK);
    sfx(31.3, 'kneethud', 0.9);
    sfx(31.32, 'matkneel3', 0.6);
    sfx(31.9, 'z3breath');                               // 3.0 → 34.9
    // the people come in while he breathes (the owner round the far side of the two still kneeling)
    walk(C.owner, [C_OWN, { x: 0.7, z: -3.6 }, { x: -0.1, z: -4.35 }, E_OWN], 31.6, 34.6, mFace(E_OWN.x, E_OWN.z, P.x, P.z));
    walk(C.staff, [C_STAFF, E_STAFF], 31.9, 34.9, mFace(E_STAFF.x, E_STAFF.z, P.x, P.z));

    /* ---------------- E · 34.9–60 · THE FACES OVER HIM */
    const dO = Math.hypot(E_OWN.x - P.x, E_OWN.z - P.z);
    const yE = near(camYaw(E_OWN), yD), pE = Math.atan2(1.55 - 0.98, dO);
    tr(34.9, 36.2, (k) => { yaw.rotation.y = yD + (yE - yD) * k; }, smoothK);
    tr(34.9, 36.2, (k) => { pitch.rotation.x = -0.38 + (pE + 0.38) * k; }, smoothK);
    sfx(36.2, 'ow3know');                                // 2.04 → 38.24
    step(36.2, () => F.take(C.owner, 'Talk_with_Hands_Open', 0.85, 0.3));
    step(38.3, () => F.take(C.owner, 'Idle_9', 1, 0.45));
    sfx(38.7, 'z3knew');                                 // 5.64 → 44.34
    /* (to the mat by his own knees: at −0.5 the look stopped on the standing owner's trousers and shoes for four
       seconds under "I knew... I knew everything" — VT-7) */
    tr(39.4, 41.0, (k) => { pitch.rotation.x = pE + (-1.0 - pE) * k; }, smoothK);   // his eyes go down to the mat
    tr(42.6, 44.2, (k) => { pitch.rotation.x = -1.0 + (pE + 1.0) * k; }, smoothK);  // and back up to him
    const yG = near(camYaw(E_GIRL), yE), yN = near(camYaw(AUNTIE), yG);
    const pG = Math.atan2(1.12 - 0.98, Math.hypot(E_GIRL.x - P.x, E_GIRL.z - P.z)), pN = Math.atan2(1.1 - 0.98, Math.hypot(AUNTIE.x - P.x, AUNTIE.z - P.z));
    tr(44.5, 45.6, (k) => { yaw.rotation.y = yE + (yG - yE) * k; pitch.rotation.x = pE + (pG - pE) * k; }, smoothK);
    sfx(44.8, 'st3trance');                              // 2.59 → 47.39
    step(44.8, () => { C.girl.nod = 2.6; });
    tr(47.5, 48.7, (k) => { yaw.rotation.y = yG + (yN - yG) * k; pitch.rotation.x = pG + (pN - pG) * k; }, smoothK);
    sfx(47.9, 'cu3unclean');                             // 4.26 → 52.16
    step(47.9, () => { C.auntie.nod = 4.2; });
    tr(51.5, 52.7, (k) => { yaw.rotation.y = yN + (near(yE, yN) - yN) * k; pitch.rotation.x = pN + (pE - pN) * k; }, smoothK);   // (it landed 0.8 s into his line, him half off the frame — VT-13)
    sfx(52.6, 'ow3medium');                              // 5.56 → 58.16
    step(52.6, () => F.take(C.owner, 'Talk_with_Hands_Open', 0.85, 0.3));
    // a slow push toward him while he says it
    /* (a gentler push: the owner is a stand-in scan whose face shows its facets up close — VT-1, until Chad's model) */
    camTo(53.4, 58.4, { x: P.x, y: 0.98, z: P.z }, { x: P.x + (E_OWN.x - P.x) * 0.06, y: 0.98, z: P.z + (E_OWN.z - P.z) * 0.06 }, smoothK);
    fade(58.4, 60.0, 0, 1);

    /* ---------------- the body, laid on top of every camera track above
       (pushed LAST, so it rides whatever the latest base track wrote): the
       dance's sway and nod, the shake while they hold him, the roll of the
       body, and the hands in the dance until the stop */
    const alive = (t) => t < 30.5 ? 1 : Math.max(0, 1 - (t - 30.5) / 0.25);
    const grip = (t) => (t > 5.0 && t < 9.7) ? Math.sin(Math.PI * (t - 5.0) / 4.7) : 0;
    /* (eased in over the film's first half second, the roll from where play's dance left it: added at full from
       t 0 on top of play's own sway, the first frame jolted 4.5° of roll — the v21.1 review) */
    tr(0, 31.0, (k, t) => {
      const a = alive(t) * (camera.fov / 72), g = grip(t), e = sm(cl01(t / 0.5));   // a closed lens magnifies a sway: it is scaled with it
      yaw.rotation.y += e * (a * (0.09 * Math.sin(t * 1.25) + 0.035 * Math.sin(t * 2.9 + 0.7)) + g * 0.035 * Math.sin(t * 17.0));
      pitch.rotation.x += e * (a * 0.05 * Math.sin(t * 1.7 + 1.1) + g * 0.02 * Math.sin(t * 13.0 + 1));
      camera.rotation.z = (H0.roll || 0) * (1 - e) + e * (a * (0.055 * Math.sin(t * 1.25 + 0.4)) + g * 0.03 * Math.sin(t * 11.0));
    }, rawK);
    /* the breath: two of them, ending on a zero crossing (a track is re-applied with the RAW time on every frame
       after it starts, so this kept bobbing the lens to the film's end at 60 s — the v21.0 law) */
    tr(31.9, 35.0, (k, t) => { pitch.rotation.x += 0.025 * Math.sin(Math.min(t - 31.9, 40 / 11) * Math.PI * 1.1); }, rawK);
    /* the hands quicken while they hold him (1 → 2.5 → 1 times their pace): the RATE integrated, a pure function of
       t so a seek lands where a watch does. (t × (1 + 1.5 grip) multiplied the time instead: the gesture lurched
       forward at ×6, ran BACKWARDS at −8.7 and stopped dead at 9.7 — the v21.1 review) */
    const flowAt = (t) => ht + t + 1.5 * (4.7 / Math.PI) * (1 - Math.cos(Math.PI * cl01((t - 5.0) / 4.7)));
    /* and while the room is watched the dance sinks a little: on a phone the raised hands filled the middle two
       thirds of the frame and stood exactly over each beat's subject — the girl filming, the auntie's fast prayer,
       the owner's "let him", the Buddha (VT-2, the v21.1 photographs). Out of the way, the subject over the
       fingertips; at both ends it moves under the black or in a pan */
    const dip = (t) => 0.13 * (sm(cl01((t - 10.4) / 0.9)) - sm(cl01((t - 18.4) / 0.9))) + 0.15 * (t >= 22.1 && t < 25.85 ? 1 : 0)
                     + 0.11 * sm(cl01((t - 29.6) / 0.5))
                     + 0.12 * (sm(cl01((t - 5.0) / 0.35)) - sm(cl01((t - 7.4) / 0.6)));   // pulled down by the hands on his arms (VT-4)
    tr(0, 30.6, (k, t) => {
      api.handsPose(hk, flowAt(Math.min(t, 30.6)));
      const d = dip(Math.min(t, 30.6)); if (d > 0) { api.armR.position.y -= d; const L = api.prayerArm(); if (L) L.position.y -= d; }
    }, rawK);
    tr(30.6, 31.3, (k, t) => {
      const u = Math.min(1, (t - 30.6) / 0.7), d = dip(30.6) + 0.16 * u;
      api.handsPose(hk * (1 - u), flowAt(30.6));
      api.armR.position.y -= d; const L = api.prayerArm(); if (L) L.position.y -= d;
    }, rawK);
    step(31.35, () => { handsRoot.visible = false; });
    /* the hands back for play, pushed AFTER the hide above: a skip runs every
       step it has not yet run in the order they were PUSHED, not in time
       order, so a show pushed before the 31.35 hide ran first and the hide
       last — and a skipped trance film left the hands, and the joss sticks
       held in the clasp, invisible through the whole shrine (the v21.1
       review) */
    step(59.9, () => { handsRoot.visible = true; api.armR.visible = true; camera.rotation.z = 0; });
    c.keepFade = true;
    c.endFade = 1;
  }

  /* ============================================================ THE ROAR
     The reading has landed ("It is a ghost possessing you") and on that word
     the nature of the thing changes (the case file). From his eyes: a gold
     flash, the lens lunges at the medium, the room shakes, and a ROAR comes
     out of him that is not his voice. v21.8 (Chad: "When the player roars, and
     the hanuman appears, i want the camera to pan to show the entire panning
     perspective of the hanuman looking like it lunged out towards the medium,
     with special glowing effects, and some sting or sound effects to increase
     the dramatic effect of that moment. This moment needs to feel cinematic
     and powerful and impressive. The medium upon seeing it, should appear
     shocked and taken aback, before he stands up to respond with his deity
     tongue."): CUT, and we are out of him — Chad's Hanuman in gold light
     standing where the young man stood, coming up out of the flash on a swell,
     a halo breathing behind it and embers coming off it; and IT GOES FOR HIM:
     it flies the line to the medium's face, rising, pitched into the lunge, a
     streak of gold behind it, while the camera swings with it from its side
     round to over its shoulder — the whole of the flight in the frame, ending
     on the medium's face beyond it — on a rush. It reaches him: a white-gold
     flash, a ring going out of him, the hit and the crash, the room shaken,
     the lanterns swinging. CUT to him: thrown back in his chair, his hands up,
     his eyes on it, a gasp, the gold going out of the air between them — and
     only then does he stand, with the sword and the bell. From his eyes again:
     the medium on his feet, the whispered tongue, the bells, the assistant
     pulling the room back, the drum. It ends on his eyes, and the decision
     opens over the rites (afterRoar). Every move a track; every light unlit
     and additive (roarFx), nothing a real light. */
  function roarFilm(c, s, api) {
    const { tr, step, sfx, sfxFade, camTo, smoothK, rawK, mixAngle, stage, camera, yaw, pitch, handsRoot } = api;
    const F = stage.film, R = F.roar, E = F.MED_EYE, M = F.shrineCast.medium, RM = F.SHR_ROOM;
    const P = { x: s.yawPos.x, z: s.yawPos.z };
    const dx = E.x - P.x, dz = E.z - P.z, dl = Math.hypot(dx, dz), ux = dx / dl, uz = dz / dl;
    const nx = uz, nz = -ux;                      // across the line, to its −x side: the open floor before the waiting stools
    const yP = Math.atan2(-dx, -dz), pP = Math.atan2(E.y - 1.62, dl);
    const at = (a, b, y) => ({ x: P.x + ux * a + nx * b, y, z: P.z + uz * a + nz * b });   // a metres along the line, b across it
    const mix = (p, q, k) => ({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k, z: p.z + (q.z - p.z) * k });
    const put = (cp, tg) => {
      yaw.position.set(cp.x, cp.y, cp.z);
      const ex = tg.x - cp.x, ez = tg.z - cp.z;
      yaw.rotation.y = Math.atan2(-ex, -ez); pitch.rotation.x = Math.atan2(tg.y - cp.y, Math.hypot(ex, ez));
    };
    /* v21.8 · FRAMED FOR THE SCREEN IT PLAYS ON. Photographed, the first lunge (an orbit 1.2–1.6 m off the figure)
       showed a phone a gold torso with no head and no medium: a portrait phone sees a third of a desktop's width at
       the same 72° height. So a shot names what must be in it — the figure's own box where it stands, raised arm and
       tail, and the medium's hat and chair — and the lens stands as far back along its line of sight as THIS screen
       needs: the letterbox's 22 % off the height, the aspect's own width, a margin each way */
    const VT = Math.tan(camera.fov * Math.PI / 360), HX = VT * camera.aspect * 0.86, HY = VT * 0.78 * 0.9;
    const fitD = (T, f, pts) => {                 // how far back from T along f every point is in the frame
      const h = Math.hypot(f.x, f.z) || 1, r = { x: -f.z / h, z: f.x / h };      // right = f × up, up = right × f
      const v = { x: -r.z * f.y, y: r.z * f.x - r.x * f.z, z: r.x * f.y };
      let D = 0;
      for (const p of pts) {
        const qx = p.x - T.x, qy = p.y - T.y, qz = p.z - T.z;
        const x = qx * r.x + qz * r.z, y = qx * v.x + qy * v.y + qz * v.z, z = qx * f.x + qy * f.y + qz * f.z;
        D = Math.max(D, Math.abs(x) / HX - z, Math.abs(y) / HY - z);
      }
      return D;
    };
    const cen = (pts) => {
      const lo = { x: Infinity, y: Infinity, z: Infinity }, hi = { x: -Infinity, y: -Infinity, z: -Infinity };
      for (const p of pts) for (const a of ['x', 'y', 'z']) { lo[a] = Math.min(lo[a], p[a]); hi[a] = Math.max(hi[a], p[a]); }
      return { x: (lo.x + hi.x) / 2, y: (lo.y + hi.y) / 2, z: (lo.z + hi.z) / 2 };
    };
    const unit = (x, y, z) => { const l = Math.hypot(x, y, z) || 1; return { x: x / l, y: y / l, z: z / l }; };
    const back = (T, f, d) => ({ x: Math.min(RM.x1 - 0.3, Math.max(RM.x0 + 0.3, T.x - f.x * d)), y: Math.min(RM.h - 0.3, Math.max(0.35, T.y - f.y * d)),
                                 z: Math.min(RM.z1 - 0.3, Math.max(RM.z0 + 0.3, T.z - f.z * d)) });   // (and never through a wall)
    /* v21.9 · A DISPLAY OF POWER, NOT A BLOW (Chad: "the hanuman lunge should not look like it is attacking the
       medium, that was not the point, the point was only to show aggression. Make the hanuman start the lunge
       further behind, so that its ending position is not so close to the medium. The medium should be taken aback a
       little, but not look like he entirely collapsed backwards"). Until v21.9 it rose where the young man stood and
       flew over the medium's table to a forearm from his face, and the ring went out of the MEDIUM's chest: a blow.
       Now it stands up A0 behind where the young man stood, charges, and LANDS with its feet 1.85 m short of the
       medium's eyes — on the young man's side of the table, never over it — and rears and roars there; the ring,
       the flash and the room shaking go out of IT, and the medium is taken aback in his chair */
    const LIFT = 0.3, TILT = 0.24, REAR = -0.07, GAP = 1.5, RUN = 1.6;
    /* where it stops is solved from its OWN body, never its feet: its arm and the spear in it reach 1.1–1.3 m ahead
       of its feet (measured on the shipped figure — stopped by its feet 1.85 m short, its front still came within
       0.64 m of his eyes, over his table), so its feet land where its foremost point, leaning into the landing,
       stays GAP short of his eyes along the line; it stands up RUN further back */
    const reachAt = (tilt) => { let m = -Infinity; for (const q of R.corners(P, E, 0, 0, tilt)) m = Math.max(m, (q.x - P.x) * ux + (q.z - P.z) * uz); return m; };
    const A1 = Math.min(0.4, dl - GAP - Math.max(reachAt(TILT), reachAt(REAR))), A0 = A1 - RUN;
    /* v21.12 · THE HANUMAN REVEALED (Chad: "When the hanuman appears, i want the hanuman to fade zoom glow into view
       with a sound effect, stands in place for about a second with the glowing appearance, before starting the lunge
       sequence. So that player has more time to look at the hanuman. When the hanuman appears in place with the glow
       effect, have the camera pan in a slow 360 around the hanuman, so that the player can see a good view of the
       hanuman from various angles, before locking into the camera view where the hanuman is about to lunge out. The
       roar sound should only play at the very moment the lunge begins"): it comes into view 0.55–ARRIVE, stands there
       glowing ARRIVE–ORB0, the lens goes all the way round it ORB0–ORB1 (the whole circle and on to the lunge's own
       angle), locks onto the lunge's first frame ORB1–L0, and the charge — and the roar — begin at L0. Everything from
       the charge on keeps its v21.9 distance from it: DT is how much later that now is.
       v21.30 · THE CIRCLE, QUICKER, AND HIS LINE IN IT (Chad: "the 360 orbit around the hanuman takes way too long,
       shorten the duration, and speed up the 360 orbit. And during the orbit duration, add a player voiceline saying,
       'i feel something roaring through me...' then the lunge and roar happens"): the circle is 5.4 s where it was 10 —
       the same sweep, nearly twice as fast at its even pace — and "I feel something... roaring through me..." (z3roar,
       4.28 s) is said inside it, ending a second before the lunge; everything from the charge on is 4.6 s earlier */
    const ARRIVE = 2.35, ORB0 = 3.35, ORB1 = 8.75, L0 = 9.35, DT = L0 - 1.4;
    const LAND = 2.62 + DT, STAMP = 2.68 + DT;     // it lands; the stamp — its roar's weight — goes out of it
    const F0 = at(A0, 0, 0), F1 = at(A1, 0, 0);
    const CHEST = at(A1 + 0.12, 0, 1.25);           // where the ring goes out of it: its chest, reared
    const gather = (k) => 0.35 * k * k * (3 - 2 * k) + 0.65 * k * k;          // it gathers, then goes
    /* 1 · 0–0.55 · his eyes: the flash, the jolt at the medium — and the medium stops his reading and goes still (his
       rest take: his reading take tipped his head back into his chair's crest, measured). v21.12: no roar here any
       more (it is the lunge's, at L0); the sound of its coming rises from 0.3 — a riser, a held breath, and its bloom
       on ARRIVE, the moment it is wholly there (hanuappear, picked for that shape — masters/v21.12/make.sh) */
    step(0.05, () => F.medPose(F.MED_SIT, 0.3));
    sfx(0.04, 'goldsting', 0.8);
    sfx(0.3, 'hanuappear', 1);
    /* (the reading's music sinks under it, for the whole of the reveal and the circle; a scene's duck is cleared at both
       ends of the cutscene, and the bed itself goes at the rites) */
    tr(0.2, 1.4, (k) => api.duck('e3shrine', 1 - 0.7 * k), smoothK);
    tr(0, 0.12, (k) => R.flash(k), rawK);
    tr(0.12, 0.85, (k) => R.flash(1 - k), smoothK);
    tr(0, 0.02, () => { yaw.rotation.y = yP; pitch.rotation.x = pP; }, rawK);
    camTo(0, 0.26, { x: P.x, y: 1.62, z: P.z }, { x: P.x + ux * 0.34, y: 1.7, z: P.z + uz * 0.34 }, smoothK);
    /* the medium as a frame must hold him: his hat's crown, his chair's back, his knees under the table */
    const MED_PTS = [{ x: E.x, y: 2.02, z: E.z }, { x: E.x + ux * 0.42, y: 1.25, z: E.z + uz * 0.42 }, { x: E.x - ux * 0.3, y: 0.55, z: E.z - uz * 0.3 }];
    /* 2 · 0.55–1.4 · CUT, and we are out of him: gold light standing up behind where he stood, coming up out of the
       flash on a swell — the lens low on the line's −x side and before it (55° round toward the medium), looking up
       at the whole of it from as far back as this screen needs, easing in. (The medium's eyes go to it — to its
       chest, never up at its crown: looking up the 23° his neck allows tipped his hat 7 cm into his chair's crest,
       measured at v21.9) */
    step(0.55, () => { handsRoot.visible = false; api.armR.visible = false; M.look = 1; M.lookAt = { x: F0.x, y: 1.5, z: F0.z }; });
    /* (v21.9: on a NARROW screen the frame holds the figure's body and head — its points within `r` of its own axis —
       and lets the spear and the tail run past the edges: they make it 2.5 m across, and no angle inside this room
       holds that and the medium in a portrait frame (measured, every candidate wanted the lens 7.1–9.0 m back). Its
       head juts forward of its feet: at 0.7 m the first shot cut its face at the frame's edge, photographed, so the
       shot of it alone takes 1.05 m, the two-shot 0.7) */
    const NARROW = camera.aspect < 1;
    const coreOf = (pts, push, r) => !NARROW ? pts : pts.filter(q => Math.hypot(q.x - (P.x + ux * push), q.z - (P.z + uz * push)) < r);
    const box0 = coreOf(R.corners(P, E, A0, 0, 0), A0, 1.05), T0 = cen(box0);
    /* (v21.9: and never in the furniture — with the figure further back, 55° round put the lens 0.24 m from the red
       stool at its own height, so the next angle round that stands clear of every stool, the urn, the joss table and
       the medium's table is taken) */
    const KEEP = F.SHR_KEEP || [];
    const clearAt = (C) => KEEP.every(o => C.y > o.h + 0.15 || Math.hypot(C.x - o.x, C.z - o.z) > o.r);
    /* (and never looking THROUGH them: photographed, a lens clear of the joss table looked at the figure through it) */
    const seen = (C, T) => { for (let i = 1; i < 10; i++) { const q = mix(C, T, i / 10);
      if (!KEEP.every(o => q.y > o.h + 0.05 || Math.hypot(q.x - o.x, q.z - o.z) > o.r * 0.8)) return false; } return true; };
    /* (on a portrait screen the widest a figure can be is a third of a desktop's: of the angles that stand clear, the
       one that brings the lens nearest, and less low — at the desktop's 0.17 rad up and that distance it sat on the
       floor in the corner, photographed) */
    const tA = NARROW ? 0.09 : 0.17;
    let aA = 0.96, fA = null, DA = 0, okA = false;
    for (const a of [0.96, 0.82, 1.1, 0.7, 1.24]) {
      const f = unit(-(ux * Math.cos(a) + nx * Math.sin(a)) * Math.cos(tA), Math.sin(tA), -(uz * Math.cos(a) + nz * Math.sin(a)) * Math.cos(tA)), D = fitD(T0, f, box0);
      const ok = clearAt(back(T0, f, D * 1.14)) && clearAt(back(T0, f, D)) && seen(back(T0, f, D * 1.14), T0) && seen(back(T0, f, D), T0);
      if (!fA || (ok && (!okA || (NARROW && D < DA)))) { aA = a; fA = f; DA = D; okA = ok; }
      if (ok && !NARROW) break;
    }
    /* 3 · 1.4–LAND · IT CHARGES, and the lens goes with it (Chad's pan, v21.8): from the line's −x side the camera
       tracks it down the line and pulls back as it comes, so that it lands with the medium in the same frame — the
       whole figure, his hat, his chair and the table between them, the GAP between them being the point of the
       shot. Square to the line where this screen's width allows it; on a narrower one turned toward the medium,
       behind the figure's shoulder, until the frame fits inside the room (a portrait phone sees a third of a
       desktop's width at the same 72° height) — on a phone, round until the lens is over the figure's shoulder looking
       down the line at the medium, the only way a portrait frame holds them both (photographed: square-on, the lens
       was pinned to the wall with the stools across the foreground, and the medium was out of the frame). Two gold
       echoes trail it down the line it charges along; it leaves the floor and comes down onto it */
    sfx(L0 - 0.1, 'hanulunge', 1);
    sfx(L0, 'hanumanroar', 1);                     // v21.12: the roar, at the very moment the lunge begins
    const lungeAt = (q) => ({ push: A0 + (A1 - A0) * q, lift: LIFT * Math.sin(Math.PI * Math.min(1, Math.max(0, (q - 0.08) / 0.92))),
                              tilt: TILT * Math.min(1, q * 1.6) });
    const box1 = coreOf(R.corners(P, E, A1, 0, REAR), A1, 0.7).concat(MED_PTS), T1 = cen(box1);
    const dirAt = (th) => { const tB = NARROW || th > 0.9 ? -0.1 : 0.07;   // (a phone's lens at a man's eye, over the low furniture, looking a little down)
      return unit((-nx * Math.cos(th) + ux * Math.sin(th)) * Math.cos(tB), Math.sin(tB), (-nz * Math.cos(th) + uz * Math.sin(th)) * Math.cos(tB)); };
    let fB = null, DB = 0, thB = 0, best = -1;
    const cands = [];
    for (let th = 0; th <= 1.451; th += 0.075) {
      const f = dirAt(th), D = fitD(T1, f, box1) * 1.06, C = back(T1, f, D), Cs = back(T0, f, fitD(T0, f, box0) * 1.12);
      const fits = Math.hypot(C.x - (T1.x - f.x * D), C.y - (T1.y - f.y * D), C.z - (T1.z - f.z * D)) < 0.02;   // (it stands inside the room)
      let clear = seen(Cs, T0) && seen(C, T1);                                                                    // (it sees them,
      for (let i = 0; i <= 8; i++) clear = clear && clearAt(mix(Cs, C, i / 8)) && seen(mix(Cs, C, i / 8), mix(T0, T1, i / 8));   //  and its whole track is clear)
      const score = (fits ? 2 : 0) + (clear ? 1 : 0);
      cands.push({ th: +th.toFixed(3), D: +D.toFixed(2), fits, clear, C: [+(C.x - F.LX(0)).toFixed(2), +C.y.toFixed(2), +C.z.toFixed(2)],
                   want: [+(T1.x - f.x * D - F.LX(0)).toFixed(2), +(T1.y - f.y * D).toFixed(2), +(T1.z - f.z * D).toFixed(2)] });
      if (score > best) { best = score; fB = f; DB = D; thB = th; }
      if (fits && clear) break;
    }
    const C1 = back(T1, fB, DB), D0 = fitD(T0, fB, box0) * 1.12, C0 = back(T0, fB, D0);
    F.roarFrame = { DA, DB, D0, aA, thB, A0, A1, T0, T1, C0, C1, fA, fB, box0, box1, cands };   // (what the framing measured: probes read it)
    /* 2 · 0.55–ARRIVE–ORB0 · THE REVEAL (v21.12): CUT, and we are out of him, where the circle will begin — a
       three-quarter front of it on the line's −x side — and it COMES INTO VIEW: out of nothing at the height of its
       chest, growing to its own size (the zoom) and settling onto its feet, its shell burning bright, two larger copies
       of it closing in on it, the embers drawn in to it out of the dark; at ARRIVE it is wholly there — the bloom of
       its sound, a short flash, a ring off its chest and one across the floor, the medium starting in his chair — and
       it STANDS there glowing for a second, the lens easing in */
    const appearK = (t) => cl01((t - 0.55) / (ARRIVE - 0.55));
    const zoomSc = (k) => { const u = k - 1; return 0.42 + 0.58 * (1 + 2.2 * u * u * u + 1.2 * u * u); };   // (a little past its size, and back)
    const zoomLift = (sc) => Math.max(0, (1 - sc) * 1.05);                                                  // (it grows about its chest)
    const glowHold = (t) => 1.35 + 0.15 * Math.sin(t * 3.1);
    /* THE CIRCLE: about its core where it stands (T0 — on a phone its body and head, box0), at a man's eye height,
       from AL0 (0 is in front of it, between it and the medium; +π/2 the line's −x side) all the way round and on to
       the lunge's own angle, so the lens arrives where the charge begins. The distance at each angle is what THIS
       screen needs to hold its core (fitD), smoothed so the lens glides rather than breathes; the lens stays inside
       the room and above the stools, the urn, the joss table and the medium's table where it passes over them, and
       never looks at it through them */
    const AL0 = 0.44, ORB_Y = 1.62, ORB_N = 144;
    const offs = (al) => ({ x: ux * Math.cos(al) + nx * Math.sin(al), z: uz * Math.cos(al) + nz * Math.sin(al) });
    const lensAt = (al, Rh, y) => { const o = offs(al); return { x: T0.x + o.x * Rh, y, z: T0.z + o.z * Rh }; };
    const inRoom = (L) => L.x > RM.x0 + 0.3 && L.x < RM.x1 - 0.3 && L.z > RM.z0 + 0.3 && L.z < RM.z1 - 0.3;
    const needR = (al, y) => {      // the horizontal distance at which its core fills no more than this screen's frame
      let Rh = 2.4;
      for (let it = 0; it < 6; it++) {
        const L = lensAt(al, Rh, y), f = unit(T0.x - L.x, T0.y - L.y, T0.z - L.z);
        Rh = Math.max(1.2, fitD(T0, f, box0) * 1.08 * (Math.hypot(f.x, f.z) || 1));
      }
      return Rh;
    };
    const c0o = { x: C0.x - T0.x, z: C0.z - T0.z };
    let ALL = Math.atan2(c0o.x * nx + c0o.z * nz, c0o.x * ux + c0o.z * uz);   // the lunge's own angle
    while (ALL < AL0 + 0.2) ALL += Math.PI * 2;
    while (ALL > AL0 + 0.2 + Math.PI * 2) ALL -= Math.PI * 2;
    const SWEEP = Math.PI * 2 + (ALL - AL0);
    const orbR = [], orbY = [];
    let orbShort = 0;
    for (let i = 0; i <= ORB_N; i++) {
      const al = AL0 + SWEEP * i / ORB_N;
      let y = ORB_Y, Rh = needR(al, y);
      for (let g = 0; g < 8 && !inRoom(lensAt(al, Rh, y)); g++) Rh -= 0.12;          // (a wall pulls it in)
      orbShort = Math.max(orbShort, needR(al, y) - Rh);
      for (let g = 0; g < 8 && (!clearAt(lensAt(al, Rh, y)) || !seen(lensAt(al, Rh, y), T0)); g++) y += 0.1;   // (over the furniture)
      orbR.push(Rh); orbY.push(y);
    }
    /* (smoothed: the nearest the walls allow is a ceiling; the widest the figure needs nearby is a floor — so a
       max over ±20° under the ceiling, then a mean over ±20°) */
    const W = Math.round(ORB_N * (0.35 / SWEEP)), sm1 = (arr, fn) => arr.map((_, i) => fn(arr.slice(Math.max(0, i - W), Math.min(arr.length, i + W + 1))));
    const cap = orbR.slice();
    const orbRs = sm1(sm1(orbR, a => Math.max(...a)).map((v, i) => Math.min(v, cap[i])), a => a.reduce((x, y) => x + y, 0) / a.length);
    const orbYs = sm1(sm1(orbY, a => Math.max(...a)), a => a.reduce((x, y) => x + y, 0) / a.length);
    const orbAt = (p) => { const f = cl01(p) * ORB_N, i = Math.min(ORB_N - 1, Math.floor(f)), w = f - i;
      return lensAt(AL0 + SWEEP * cl01(p), orbRs[i] + (orbRs[i + 1] - orbRs[i]) * w, orbYs[i] + (orbYs[i + 1] - orbYs[i]) * w); };
    /* the speed: gathering over its first 1.0 s, the circle at an even pace, settling over its last 1.4 s (v21.30: 1.6
       and 2.2 of a ten-second circle) */
    const ORB_T = ORB1 - ORB0, TA = 1.0, TD = 1.4, VMAX = 1 / (ORB_T - (TA + TD) / 2);
    const orbP = (t) => { const u = Math.max(0, Math.min(ORB_T, t - ORB0));
      if (u < TA) return 0.5 * VMAX * u * u / TA;
      if (u < ORB_T - TD) return VMAX * (TA / 2 + (u - TA));
      const r = ORB_T - u; return 1 - 0.5 * VMAX * r * r / TD; };
    F.roarFrame.orbit = { AL0, ALL, SWEEP, short: +orbShort.toFixed(2), Rmin: +Math.min(...orbRs).toFixed(2), Rmax: +Math.max(...orbRs).toFixed(2),
                          ymin: +Math.min(...orbYs).toFixed(2), ymax: +Math.max(...orbYs).toFixed(2), start: orbAt(0), end: orbAt(1) };
    // the reveal's lens: at the circle's start, easing in on it
    const L0p = orbAt(0), pushIn = (k) => mix(mix(T0, L0p, 1.1), L0p, k);
    tr(0.55, ORB0, (k, t) => put(pushIn(sm(cl01((t - 0.55) / (ORB0 - 0.55)))), T0), rawK);
    // the figure coming into view: the fade, the zoom, the shell burning bright, then glowing where it stands
    tr(0.55, ARRIVE, (k, t) => { const a = appearK(t), sc = zoomSc(a);
      R.hanu(sm(Math.min(1, a * 1.3)), P, E, A0, zoomLift(sc), 0, sc, 1 + 2.2 * (1 - a)); }, rawK);
    tr(ARRIVE, ORB1, (k, t) => R.hanu(1, P, E, A0, 0, 0, 1, glowHold(t)), rawK);
    // two larger copies of it closing in on it, gone as it arrives
    tr(0.55, ARRIVE + 0.05, (k, t) => { const a = appearK(t), cy = 1.0;
      const e1 = 1 + 1.4 * Math.pow(1 - a, 1.2), e2 = 1 + 2.4 * Math.pow(1 - a, 1.2);
      R.echoes(P, E, a >= 1 ? null : [{ push: A0, lift: cy - e1, tilt: 0, k: 0.9 * (1 - a) * Math.min(1, a * 4), sc: e1 },
                                      { push: A0, lift: cy - e2, tilt: 0, k: 0.55 * (1 - a) * Math.min(1, a * 3), sc: e2 }]); }, rawK);
    // its halo and its embers: drawn in as it forms, flaring as it arrives, breathing while it stands and we circle it
    tr(0.55, ARRIVE, (k, t) => { const a = appearK(t); R.aura(sm(a), t, 1.6 * a, 1 - a); }, rawK);
    tr(ARRIVE, L0, (k, t) => R.aura(1, t, 0.25 + 0.9 * Math.exp(-(t - ARRIVE) * 2.4) + 0.08 * Math.sin(t * 2.3)), rawK);
    // ARRIVE: the bloom — a short flash, a ring off its chest and one across the floor
    const CH0 = at(A0 + 0.1, 0, 1.15);
    tr(ARRIVE - 0.06, ARRIVE, (k) => R.flash(0.32 * k), rawK);
    tr(ARRIVE, ARRIVE + 0.42, (k) => R.flash(0.32 * (1 - k)), smoothK);
    tr(ARRIVE, ARRIVE + 0.7, (k) => R.ring(k, CH0), rawK);
    tr(ARRIVE, ARRIVE + 0.85, (k) => R.floorRing(k, { x: F0.x, z: F0.z }, 1.6), rawK);
    // the medium starts in his chair as it arrives — a little; his full startle is for the lunge
    tr(ARRIVE - 0.1, ARRIVE + 0.35, (k) => { M.recoil = 0.35 * k; }, smoothK);
    // its glow under the hold and the circle (a hum, an octave laid over it), gone under the lunge's roar
    sfx(ARRIVE - 0.4, 'hanuhold', 1);
    sfxFade(L0 - 0.45, L0 + 0.25, 'hanuhold');
    /* 3' · ORB0–ORB1 · THE CIRCLE, and ORB1–L0 THE LOCK: the lens goes all the way round it at a man's eye height,
       looking at its core, and on to the lunge's own angle; then it settles onto the lunge's first frame (C0, T0) */
    tr(ORB0, ORB1, (k, t) => put(orbAt(orbP(t)), T0), rawK);
    tr(ORB1, L0, (k) => put(mix(orbAt(1), C0, sm(k)), T0), rawK);
    /* v21.30: his line, inside the circle — the hum under it ducks while he speaks (every voice does that) and comes
       back for the second before the lunge takes it */
    sfx(ORB0 + 0.5, 'z3roar');                         // 4.28 s → 8.13; the lunge's rush at 9.25
    tr(L0, LAND, (k) => {
      const q = gather(k), L = lungeAt(q);
      R.hanu(1, P, E, L.push, L.lift, L.tilt);
      const ek = Math.min(1, q * 5) * (1 - Math.max(0, (k - 0.82) / 0.18));
      R.echoes(P, E, [{ ...lungeAt(Math.max(0, q - 0.13)), k: ek }, { ...lungeAt(Math.max(0, q - 0.28)), k: ek * 0.55 }]);
      const fx = P.x + ux * L.push, fz = P.z + uz * L.push;
      R.streak(q > 0.04 ? Math.min(1, q * 4) : 0, F0, { x: fx, z: fz }, 1.2 + L.lift);
      if (k < 1) M.lookAt = { x: fx + ux * 0.3, y: 1.5 + L.lift, z: fz + uz * 0.3 };   // (a track past its end still runs: only while it comes)
      put(mix(C0, C1, q), mix(T0, T1, q));
    }, rawK);
    tr(L0, 3.0 + DT, (k, t) => R.aura(1, t, t < STAMP ? 0 : Math.exp(-(t - STAMP) * 3.5)), rawK);
    /* 4 · LAND–3.0 · it lands short of him and REARS — up off its forward lean to a little back of upright, a small
       lift under it — and the stamp goes out of IT: the low boom and the gong, a gold ring off its own chest, a short
       hard flash, the room shaken and the lanterns swinging, its halo swelling; the lens eases in on the two of them */
    step(LAND, () => { M.lookAt = { x: F1.x + ux * 0.3, y: 1.55, z: F1.z + uz * 0.3 }; });
    tr(LAND, 3.0 + DT, (k) => R.hanu(1, P, E, A1, 0.06 * Math.sin(Math.PI * Math.min(1, k * 1.5)), TILT + (REAR - TILT) * sm(Math.min(1, k * 1.3))), rawK);
    tr(LAND, 3.1 + DT, (k) => put(mix(C1, T1, 0.06 * sm(k)), T1), rawK);
    sfx(STAMP, 'hanuhit', 1);
    sfx(STAMP + 0.04, 'hanucrash', 0.85);
    tr(STAMP, STAMP + 0.05, (k) => R.flash(0.62 * k), rawK);
    tr(STAMP + 0.05, STAMP + 0.32, (k) => R.flash(0.62 * (1 - k)), smoothK);
    tr(STAMP + 0.02, STAMP + 0.62, (k) => R.ring(k, CHEST), rawK);
    tr(STAMP, STAMP + 0.75, (k) => R.floorRing(k, { x: F1.x + ux * 0.2, z: F1.z + uz * 0.2 }, Math.min(2.2, dl - A1 - 0.6)), rawK);
    tr(STAMP + 0.04, 3.2 + DT, (k) => F.gust(k), smoothK);
    tr(3.2 + DT, 4.6 + DT, (k) => F.gust(1 - k), smoothK);
    tr(LAND + 0.1, LAND + 0.6, (k) => R.streak(1 - k, F0, F1, 1.2), smoothK);
    /* 5 · and the medium, TAKEN ABACK — a little (Chad: "taken aback a little, but not look like he entirely
       collapsed backwards ... his collapse backwards made him collide into the seat. That should not happen"): as
       it comes at him his shoulders jump, his hands come up before his chest, palms out, and he presses back into
       his chair — never through it (RECOIL: his back sits a centimetre off the chair's at rest, measured, so his
       trunk may lean back 2.6° at most and the rest of the startle is his hands and his shoulders) — and his gasp
       after the gong's first blow (a voice ducks every other sound 8 dB: on the blow it took the gong's weight) */
    tr(2.3 + DT, 2.85 + DT, (k) => { M.recoil = 0.35 + 0.65 * k; }, smoothK);   // (v21.12: from the little start he gave as it arrived)
    tr(3.9 + DT, 4.4 + DT, (k) => { M.recoil = 1 - k; }, smoothK);
    sfx(3.0 + DT, 'md3gasp');                         // 1.41 s
    /* 6 · 3.1–4.1 · CUT to him: the medium in his chair, taken aback, the gold going out of the air before him (the
       figure, its halo, its embers fading where it reared), his eyes going from where it was to the young man */
    tr(3.0 + DT, 3.55 + DT, (k) => R.hanu(1 - k, P, E, A1, 0, REAR), smoothK);
    tr(3.0 + DT, 3.7 + DT, (k, t) => R.aura(1 - k, t), rawK);
    tr(3.1 + DT, 4.1 + DT, (k) => put(mix(at(dl - 1.08, 0.8, E.y + 0.1), at(dl - 0.98, 0.7, E.y + 0.13), k), { x: E.x, y: E.y - 0.02, z: E.z }), smoothK);
    step(3.6 + DT, () => { M.lookAt = { x: P.x, y: 1.62, z: P.z }; });
    /* 7 · 4.1– · his eyes again: the medium still in his chair, staring at him — and THEN he stands (v21.8: he stood
       inside the close shot, into the lens, photographed at 4.4), out of his chair over 0.6 s with the sword and the
       bell coming up with him, the lens lifting with his face; the rites */
    step(4.1 + DT, () => { handsRoot.visible = true; api.armR.visible = true; });
    camTo(4.1 + DT, 5.2 + DT, { x: P.x + ux * 0.18, y: 1.64, z: P.z + uz * 0.18 }, { x: P.x - ux * 0.05, y: 1.62, z: P.z - uz * 0.05 }, smoothK);
    tr(4.1 + DT, 4.45 + DT, () => { yaw.rotation.y = yP; pitch.rotation.x = pP; }, rawK);
    tr(4.45 + DT, 5.2 + DT, (k) => { yaw.rotation.y = yP; pitch.rotation.x = pP + (0.08 - pP) * k; }, smoothK);
    step(4.45 + DT, () => { F.medStand(true); F.rite(true); F.asstLook(1); });
    sfx(4.45 + DT, 'stoolscrape', 0.5);
    step(5.0 + DT, () => { M.lookAt = null; });
    /* and the last second eases onto the decision's own framing — afterRoar puts the view there in one frame, and
       from the film's end that was a 22° drop and 0.15 m back as the letterbox left (the v21.1 review) */
    const D = F.DECIDE_AT, yD = Math.atan2(-(E.x - D.x), -(E.z - D.z));
    camTo(11.6 + DT, 12.6 + DT, { x: P.x - ux * 0.05, y: 1.62, z: P.z - uz * 0.05 }, { x: D.x, y: 1.62, z: D.z }, smoothK);
    tr(11.6 + DT, 12.6 + DT, (k) => { yaw.rotation.y = mixAngle(yP, yD, k); pitch.rotation.x = 0.08 + (F.DECIDE_PITCH - 0.08) * k; }, smoothK);
    /* the tongue (v21.4–v21.6: a whisper in no language, 4.27 s) on the cut back to his eyes — v21.8: 2.1 s later than
       it was, the lunge and the medium's shock before it — and everything after it moved with it, each the same
       distance from its end: the bells and the sword inside it, the drumroll under its last breath, the assistant, the
       drum, the gong damped with the drum's tail at the end (the v21.1 review: cut at the end, the gong CHOKED) */
    sfx(5.0 + DT, 'md3chant');                            // 4.27 s
    sfx(5.5 + DT, 'taobell', 0.8);
    sfx(6.4 + DT, 'swordswish', 0.7);
    sfx(7.8 + DT, 'taobell', 0.7);
    sfx(8.3 + DT, 'swordswish', 0.75);
    sfx(9.0 + DT, 'drumroll3', 0.75);                     // (under its last breath)
    sfx(9.5 + DT, 'as3back');                             // 2.51 s
    sfx(10.2 + DT, 'drum3', 0.8); sfx(10.8 + DT, 'drum3', 0.7); sfx(11.4 + DT, 'gong3', 0.55);
    sfxFade(12.0 + DT, 12.7 + DT, 'gong3'); sfxFade(12.2 + DT, 12.7 + DT, 'drum3');
    /* the body over every camera track: the jolt in his eyes, a tremor as it comes into view and its bloom on ARRIVE,
       stillness while it stands and we circle it (v21.12), the charge's, the stamp's (the hardest), the rites'
       (lighter), settling */
    const shake = (t) => t < 0.55 ? 1 - 0.4 * t / 0.55
                       : t < ARRIVE - 0.1 ? 0.05
                       : t < ARRIVE + 0.6 ? 0.42 * (1 - (t - (ARRIVE - 0.1)) / 0.7)
                       : t < L0 ? 0
                       : t < STAMP ? 0.12
                       : t < STAMP + 1.25 ? 1.1 * (1 - (t - STAMP) / 1.25)
                       : t < 4.45 + DT ? 0
                       : Math.max(0, 0.3 * (1 - (t - 4.45 - DT) / 2.6));
    tr(0, 12.7 + DT, (k, t) => {
      const a = shake(t);
      yaw.rotation.y += a * 0.02 * Math.sin(t * 31.0);
      pitch.rotation.x += a * 0.016 * Math.sin(t * 27.0 + 1.3);
      camera.rotation.z = a * 0.025 * Math.sin(t * 23.0 + 0.4);
    }, rawK);
    step(12.6 + DT, () => { camera.rotation.z = 0; R.flash(0); R.hanu(0, P, E); R.off(); M.recoil = 0; M.lookAt = null; handsRoot.visible = true; api.armR.visible = true; });
  }

