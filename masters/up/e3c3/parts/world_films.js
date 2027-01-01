    /* ================================================== THE FILM'S POCKET
       Context only (Chad: "The opening film should not already have him
       trancing. It should only set the stage and context for what is about to
       happen."). One set out past the far plane from both worlds, under its
       own painted sky: Golden Mile Complex across Beach Road in the morning.
       (v21.2, Chad: "it is buddha day, meaning uposatha day, not actual vesak
       day. There is no need to start the intro cutscene at the chinese
       buddhist temple. Start at the outside of the mall complex instead" —
       the temple gate at dawn, its bunting, lanterns and people in white, is
       gone, and the film opens on the mall.) The corridor and the shop's door
       are World A's own. Drawn only while the film runs. */
    const FM = { x: 300, z: 240 };
    /* the pocket's light, swapped in by the film's first step (a whole preset: kit.daylight lays it over the
       chapter's own noon). Nothing out here casts a shadow, so the key is free to come from the painted sun */
    const FILM_MORN = {
      stops: [[0.00, '#2a5aac'], [0.50, '#5a8ed0'], [1.00, '#d6e4ee']],
      bg: 0xd6e4ee, fog: [0xd2dee8, 0.005],
      hemi: [0xeaf2ff, 0x5a5048, 1.0], key: [0xfff0d8, 1.15, -6, 10, 9], fill: [0xc8dcff, 0.38],
      stars: 0, moon: 0, sun: 0, clouds: 0,
      vmHemi: [0xeaf2ff, 0x5a5048, 0.95], vmKey: [0xfff0d8, 0.8] };
    const filmG = new THREE.Group(); filmG.visible = false; world.add(filmG);
    const fBasic = (o) => { const m = new THREE.MeshBasicMaterial(o); owned.push({ dispose: () => m.dispose() }); return m; };
    const fStd = (o) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.85, ...o }); owned.push({ dispose: () => m.dispose() }); return m; };
    const matWhiteF = fStd({ color: 0xece6da, roughness: 0.9 }), matGreenF = fStd({ color: 0x2c6a4a, roughness: 0.45 });
    const matIronF = fStd({ color: 0x1e2a24, roughness: 0.6, metalness: 0.3 }), matConcF = fStd({ color: 0xb4aea2, roughness: 0.92 });


    /* ---- GOLDEN MILE COMPLEX across Beach Road, in the morning (v21.2: Chad names the mall, and the film opens
       here, outside it). The real building — 1973, Design Partnership — is a sixteen-storey slab on a three-storey
       podium of shops, Singapore's "Little Thailand", where the coaches leave for Hat Yai; its long face STEPS BACK
       a floor at a time, every floor a terrace open to the sky, so that from its end the whole slab leans like a
       typewriter's keys, two solid end walls holding it up. Weathered cream concrete, dark glass behind the
       terraces, planters and air-conditioners on them, the name over the podium, Thai signs under it. Every floor
       of the tower is the same piece, so each part is ONE instanced mesh — a draw a part, not a draw a floor. */
    let streetTidy = () => { }; const DAYT = ctx.props && ctx.props.place ? 0xeaf4d2 : 0x8a9a7a; const GREEN = (i) => ctx.props && ctx.props.place ? { kind: [2, 0, 3][i % 3] } : {};      // (the trees' green: in the sun of the modelled street)
    const MALLX = new THREE.Group(); MALLX.position.set(FM.x, 0, FM.z); filmG.add(MALLX);
    /* v21.19 · the bus he comes in on: the day bus, his row (the right-hand side, its −z, a row behind the middle door)
       kept empty of the passengers the builder seats. He rides INSIDE it, so its glass is drawn from both sides (from
       within, a one-sided pane is no pane at all — the first photographs read as standing in the road) */
    const mallBusG = makeBus(MALLX, true, s => Math.abs(s.x - 0.64) < 0.4 && s.z < 0);      // (his: R398 sits him in it)
    { const gm = mallBusG.userData.glass; if (gm) { gm.side = THREE.DoubleSide; gm.needsUpdate = true; } }
    /* THE TWO BEHIND HIM (1 Jan 2027, R437): two people on the bus, who look before them like everybody, and then at him (`riders(true)`, from the second the picture turns to his face). Each is one of the chapter's own seated people, still, once with the head straight and once turned to him */
    const WATCH = [{ x: 2.42, z: -0.46, who: 0, turn: -0.22 }, { x: 3.24, z: 0.46, who: 2, turn: -0.5 }], watchers = [];
    for (const W of WATCH) for (const turn of [0, W.turn]) sitterStill(PASSENGERS[W.who], turn).then(st => {
      if (!alive || !st) return; const p = new THREE.Group(); p.userData.stay = 1; p.userData.turned = !!turn; p.visible = !turn; p.position.set(W.x, mallBusG.userData.pan - st.seatDy - 0.012, W.z); p.rotation.y = -Math.PI / 2;
      for (const part of st.parts) { const lit = (q) => { const c = q.clone(); if (c.map && c.emissive) { c.emissive.set(0xffffff); c.emissiveMap = c.map; c.emissiveIntensity = 0.26; } owned.push({ dispose: () => c.dispose() }); return c; }, m = new THREE.Mesh(part.geo, Array.isArray(part.day) ? part.day.map(lit) : lit(part.day)); m.castShadow = false; m.receiveShadow = false; p.add(m); } mallBusG.add(p); watchers.push(p);      // (the cabin's own light on their faces: they are there to be seen looking)
    });
    const riders = (look) => { for (const p of watchers) p.visible = p.userData.turned === !!look; };
    /* where it is at the film's time t: westbound in the kerb lane at 9 m/s, braking at 1.6 m/s² to stand at the stop
       with its front door at the pole (x 13: the door 5.2 m ahead of its middle) at 7.0, its doors open; at 10.0 it
       pulls away at 1.4 m/s² to 11 m/s. A function of t — a seek and a skip find it where it was */
    const busPanes = [];
    const RIDE = { at: 13.0, z: 15.68, v0: 4.6, a: 1.3, stop: 18.0, go: 25.6, ag: 1.4, vmax: 11.0 };      // (1 Jan 2027: it stands three seconds longer, and goes while the lens is up over the road, where it is seen going)
    /* the zebra's HOLD: from when he comes to its kerb to when he is across; a waiting car's middle stands `line`
       from the zebra's middle (its stripes reach 1.7 m, then a 1.5 m gap, then half a car), the next `gap` behind.
       (v21.20: across = the cut that puts him on the far kerb, 18.2, and the cars go a beat after it, as the lens
       starts to rise — 25.6 when he walked all of it. Every car that waits has stopped before it goes: the last to
       stop, second in its lane's queue, stops at 18.74; a car that would stop after 18.9 drives on) */
    const ZEB = { line: 5.35, gap: 6.25, h0: 48.6, h1: 59.6 }, CAR_A = 3.0;      // (1 Jan 2027: he walks all of it, 23.4 to 32.6)
    function carX(c, t) {
      if (c.wait === null) return c.x0 + c.dir * c.v * t;
      const db = c.v * c.v / (2 * CAR_A), tb = c.v / CAR_A;
      const t1 = (c.wait - c.dir * db - c.x0) / (c.dir * c.v);          // its braking begins
      if (t < t1) return c.x0 + c.dir * c.v * t;
      if (t < t1 + tb) { const u = t - t1; return c.wait - c.dir * db + c.dir * (c.v * u - 0.5 * CAR_A * u * u); }
      if (t < c.go) return c.wait;
      const u = t - c.go; return c.wait + c.dir * (u < tb ? 0.5 * CAR_A * u * u : 0.5 * CAR_A * tb * tb + c.v * (u - tb));
    }
    /* WHERE HE IS in that film at its second t (1 Jan 2027, R398), from his seat in the bus to the shop's glass: one walk at the pace his own recorded walk was walked at (1.306 m/s), his stride where the ground behind him puts it, so a seek and a skip find him where he was. Off at the stop behind the bus's back, along the pavement to the zebra, over it, and straight on through the glass doors of the building's own hall (the street's model and the inside's stand one behind the other: HALLAT), left at its end, along the corridor to the glass. At `cut`, in the middle of that hall, with nothing round him but the hall, the picture goes over from the street's pocket to the place the chapter is played in: the same hall, the same light, the same step (his R399: no cut) */
    let hourWas = -1; const slideLeaf = []; function hallDoors(t) { const k = sm(cl01((t - 57.9) / 1.1)); for (const g of slideLeaf) g.position.x = 8 + g.userData.side * 0.84 * k; }
    const HALLAT = { x: -8, y: 0.03, z: -15 };      // (where the inside stands behind the street's front, in the street's metres: the hall's middle, its x 8, on the crossing's line; its doors, its z 15, at the front's z 0)
    const HIMT = { sit: 18.8, seen: 26.2, off: 22.6, over: 49.2, arcade: 55.4, hall: 60.6, cut: 65.0, end: 87.2, v: 1.306, loop: 4.21053 };      // (end: the picture is black by then: from there on he is nobody's to see, whatever lays the film's tracks again after its last step)
    function wayBy(P) {      // a walk through these points, [x, z, how round the corner], by the metre
      const Q = [], add = (x, z) => { const l = Q[Q.length - 1]; if (!l || Math.hypot(x - l[0], z - l[1]) > 1e-4) Q.push([x, z]); };
      P.forEach((p, i) => { if (!i || i === P.length - 1) { add(p[0], p[1]); return; } const a = P[i - 1], b = P[i + 1], la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(p[0] - b[0], p[1] - b[1]), r = Math.min(p[2], la * 0.48, lb * 0.48), A = [p[0] + (a[0] - p[0]) * r / la, p[1] + (a[1] - p[1]) * r / la], B = [p[0] + (b[0] - p[0]) * r / lb, p[1] + (b[1] - p[1]) * r / lb]; for (let k = 0; k <= 32; k++) { const u = k / 32, v = 1 - u; add(v * v * A[0] + 2 * u * v * p[0] + u * u * B[0], v * v * A[1] + 2 * u * v * p[1] + u * u * B[1]); } });
      const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const len = L[L.length - 1];
      const at = (d) => { d = Math.max(0, Math.min(len, d)); let i = 1; while (i < L.length - 1 && d > L[i]) i++; const u = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [Q[i - 1][0] + (Q[i][0] - Q[i - 1][0]) * u, Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * u]; };
      return { len, at, ry: (d) => { const a = at(Math.max(0, Math.min(len - 0.6, d - 0.3))), b = at(Math.min(len, Math.max(0.6, d + 0.3))); return Math.atan2(b[0] - a[0], b[1] - a[1]); } };
    }
    const WAY = wayBy([[12.75, 18.75], [0.1, 18.75, 1.2], [0.1, 1.95 + HALLAT.z, 1.8], [0.05 + HALLAT.x, 1.95 + HALLAT.z, 0.7], [-0.45 + HALLAT.x, 1.45 + HALLAT.z, 0.3], [-0.45 + HALLAT.x, 0.86 + HALLAT.z]]);
    /* HIS WALK IN THREE PIECES, with a stand between the first two: off at the stop and along to the crossing; there he takes the telephone; over the road, in through the doors and down the hall; and, past the film's one cut to another place, round the corridor's corner to the shop's glass. `leg`: how far along the way he is at `t`, and how much of a walk it is: he sets off and stops over 0.7 s, or walks already (`run`) */
    let HIM_KERB = 0, HIM_EDGE = 0, HIM_DOOR = 0, HIM_TURN = 0; for (let d = 0; d < WAY.len; d += 0.01) { const z = WAY.at(d)[1]; if (!HIM_KERB && z < 17.5) HIM_KERB = d; if (!HIM_EDGE && z < 5.4) HIM_EDGE = d; if (!HIM_DOOR && z < 1.5) HIM_DOOR = d; if (z < -12.0) { HIM_TURN = d; break; } }      // (where each picture of his walk finds him: at the kerb; at the far one, going up into the arcade; before the doors; before the corridor's corner)
    function leg(t, t0, d0, d1, run) { const V = HIMT.v, E = 0.7, T = (d1 - d0) / V + (run ? E / 2 : E), u = t - t0; if (u <= 0) return [d0, run ? 1 : 0]; if (u >= T) return [d1, 0]; if (!run && u < E) return [d0 + V * u * u / (2 * E), u / E]; const r = T - u; return r < E ? [d1 - V * r * r / (2 * E), r / E] : [d0 + V * (run ? u : u - E / 2), 1]; }
    function himWay(t) {      // (the world's metres; `d`: how far he has walked; `go`: how much of a walk it is, 0 standing)
      if (t < HIMT.sit) return { sit: 1, x: FM.x + busRideX(t) + 0.64, z: FM.z + RIDE.z - 0.88, ry: -Math.PI / 2, d: 0, go: 0 };
      const ins = t >= HIMT.cut, [d, go] = ins ? leg(t, HIMT.cut, HIM_TURN, WAY.len, true) : t < HIMT.over ? leg(t, HIMT.off, 0, HIM_KERB) : t < HIMT.arcade ? leg(t, HIMT.over, HIM_KERB, WAY.len) : t < HIMT.hall ? leg(t, HIMT.arcade, HIM_EDGE, WAY.len, true) : leg(t, HIMT.hall, HIM_DOOR, WAY.len, true), p = WAY.at(d);
      return { x: p[0] + (ins ? -HALLAT.x : FM.x), z: p[1] + (ins ? -HALLAT.z : FM.z), ry: WAY.ry(d), d, go, sz: p[1] };
    }
    /* THE EARPHONE he takes the owner's call with (1 Jan 2027, R437): in his left ear, on his head's own bone; a bud and its stem, in the model's own unit (88 cm), seen only while he is on the telephone. His hands stay as he walks: no hand of his is bent round a telephone (docs/rules/people.md) */
    const BUD = [0.0868, 0.0925, -0.004]; function earphone(r) {
      if (!r.head || r.bud) return; const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0xf1f0ec, roughness: 0.38, metalness: 0 }), cm = 1 / 88.25, a = new THREE.Mesh(new THREE.SphereGeometry(0.52 * cm, 18, 12), m), b = new THREE.Mesh(new THREE.CapsuleGeometry(0.27 * cm, 2.1 * cm, 6, 14), m);
      a.scale.set(0.8, 1, 1.05); b.position.set(0.12 * cm, -1.35 * cm, 0.28 * cm); b.rotation.set(-0.16, 0, 0.05); for (const q of [a, b]) { q.castShadow = false; g.add(q); owned.push({ dispose: () => q.geometry.dispose() }); } owned.push({ dispose: () => m.dispose() }); g.position.set(...BUD); g.name = 'earphone'; g.visible = false; r.head.add(g); r.bud = g;
    }
    const _hv = new THREE.Vector3();
    function himFilm(t, eyes) {      // (`eyes`: the picture is his own eyes)
      const R = HIM3.r; if (!R || !R.acts || !R.acts.Sit_Up || !R.ready) return; const H = himWay(t), G = R.group, A = R.acts; G.visible = !eyes && (t < HIMT.sit || t >= HIMT.seen) && t < HIMT.end; if (R.bud) R.bud.visible = t >= 30.0 && t < HIMT.over + 0.4; G.position.set(H.x, 0, H.z); G.rotation.y = H.ry;      // (from his seat to the kerb nobody sees him: the lens is on the star)
      const lay = { Sit_Up: H.sit ? 1 : 0, Walk_Even: H.sit ? 0 : H.go, Rest: H.sit ? 0 : 1 - H.go };
      for (const n in A) { const a = A[n], w = lay[n] || 0; if (!w) { if (a.isRunning() || a.getEffectiveWeight() > 0) a.stop(); continue; } if (!a.isScheduled()) a.reset().play(); a.enabled = true; a.paused = true; a.setEffectiveWeight(w); a.time = n === 'Sit_Up' ? 0.8 + 0.65 * (1 - Math.cos(t * 0.9)) : n === 'Rest' ? 1.0 : (H.d / HIMT.v) % HIMT.loop; }
      R.cur = H.sit ? 'Sit_Up' : 'Walk_Even';
      if (H.sit) { if (HIM3.sitY === undefined && R.hips) { R.mixer.update(0); G.updateMatrixWorld(true); R.hips.getWorldPosition(_hv); HIM3.sitY = mallBusG.userData.pan + 0.10 - _hv.y; } G.position.y = HIM3.sitY || 0; R.look = 1; R.lookAt = R.lookAt || new THREE.Vector3(); { const k = sm(cl01((t - 9.3) / 0.7)) * (1 - 0.55 * sm(cl01((t - 13.7) / 0.9))); R.lookAt.set(H.x - 2.2 + 1.5 * k, G.position.y + 1.72 - 0.95 * k, H.z - 1.9 + 1.2 * k); } }      /* (before him as he rides; then out of the window, and up) */ else { const a = H.sz; G.position.y = t < HIMT.cut ? 0.02 * (1 - sm(cl01((a - 4.55) / 0.6)) + sm(cl01((a - 16.8) / 0.6))) + 0.01 * sm(cl01((0.3 - a) / 0.6)) : 0;      /* (up the kerb in two steps, not in one picture) */ if (t >= 31.8 && t < 49.6) { const k = t < 45 ? 1 - 0.8 * (sm(cl01((t - 34.0) / 0.8)) - sm(cl01((t - 36.4) / 0.8))) : sm(cl01((t - 46.6) / 0.9)); R.look = 1; R.lookAt = R.lookAt || new THREE.Vector3(); R.lookAt.set(H.x + Math.sin(H.ry) * 1.6, 0.55 + 1.0 * k, H.z + Math.cos(H.ry) * 1.6); } else { R.look = 0; R.lookAt = null; } }      /* (over the crossing: from his hand, up) */
    }
    function busRideX(t) {
      const R = RIDE, db = R.v0 * R.v0 / (2 * R.a), tb = R.stop - R.v0 / R.a;
      if (t < tb) return R.at + db + R.v0 * (tb - t);
      if (t < R.stop) return R.at + 0.5 * R.a * (R.stop - t) ** 2;
      if (t < R.go) return R.at;
      const u = t - R.go, tv = R.vmax / R.ag;
      return R.at - (u < tv ? 0.5 * R.ag * u * u : 0.5 * R.ag * tv * tv + R.vmax * (u - tv));
    }
    /* (v21.3, Chad: "just show the bottom 2 rows of shopfronts will do, instead of the current 3 rows. Then move the
       golden mile complex signboard lower after removing the third row" — the podium is two rows of shops, 8.9 m
       where it was 13.2, and the sign, the slab and its roof all stand on it, so they come down with it) */
    const GM = { x0: -64, x1: 30, pod: 8.9, fh: 3.4, floors: 13, step: 1.45, z0: -3.0, depth: 15 };
    GM.len = GM.x1 - GM.x0; GM.cx = (GM.x0 + GM.x1) / 2;
    const gmZ = (i) => GM.z0 - i * GM.step;            // floor i's front edge, where its terrace's parapet stands
    { const sky = new THREE.Mesh(new THREE.SphereGeometry(118, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2 + 0.22), fBasic({ map: tex(makeMorningSky(THREE, cnv)), side: THREE.BackSide, depthWrite: false, fog: false }));
      sky.position.set(0, -6, 0); sky.renderOrder = -1; MALLX.add(sky);
      /* v21.15 · BEACH ROAD (CP6, N7 — Chad: "the exterior of golden mile complex, the surrounding areas and road and
         the hdb behind are too sparse and have too much empty spaces, they need to be much more detailed and properly
         built with more effort"). Photographed first, on both screens: the road was one plane of the NIGHT street's
         asphalt — black under a morning sun, and on a phone the biggest thing in the frame — with a centre line and a
         zebra laid ALONG the road instead of across it; west of the mall the road and both pavements stopped at x −80
         in the sky's lower half. The road runs to the haze both ways now, in a sunlit asphalt, on paved pavements (the
         far one wide enough for the bus stop and its people); everything ON it is the block below the coach */
      const BR = { x0: -215, x1: 95 }; BR.len = BR.x1 - BR.x0; BR.cx = (BR.x0 + BR.x1) / 2;
      const asT = tex(makeDayAsphalt(THREE, cnv)); asT.wrapS = asT.wrapT = THREE.RepeatWrapping; asT.repeat.set(BR.len / 9, 12 / 9);
      const road = new THREE.Mesh(new THREE.PlaneGeometry(BR.len, 12), fStd({ map: asT, roughness: 0.94 })); road.rotation.x = -Math.PI / 2; road.position.set(BR.cx, 0, 11); MALLX.add(road);
      { const pvT = tex(makePavers(THREE, cnv));
        const pvM = (w) => { const t = pvT.clone(); t.needsUpdate = true; madeTex.push(t); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(BR.len / 2.4, w / 2.4); return fStd({ map: t, roughness: 0.9 }); };
        const pv = new THREE.Mesh(new THREE.PlaneGeometry(BR.len, 5), pvM(5)); pv.rotation.x = -Math.PI / 2; pv.position.set(BR.cx, 0.012, 2.5); MALLX.add(pv);
        const pv2 = new THREE.Mesh(new THREE.PlaneGeometry(BR.len, 8), pvM(8)); pv2.rotation.x = -Math.PI / 2; pv2.position.set(BR.cx, 0.012, 21); MALLX.add(pv2);
        /* and the ground the buildings stand on, past the pavements both ways — it was the sky's lower half */
        const gr = new THREE.Mesh(new THREE.PlaneGeometry(440, 320), fStd({ color: 0x8c877c, roughness: 0.95 })); gr.rotation.x = -Math.PI / 2; gr.position.set(-40, -0.03, -60); MALLX.add(gr); }
      for (const z of [5.0, 17.0]) box(BR.len, 0.14, 0.2, BR.cx, 0.07, z, matConcF, MALLX, false);
      /* THE PODIUM: three floors of shops, a row of Thai signs a floor, the covered way along the front; its roof a
         terrace the tower stands back from */
      const podM = fStd({ color: 0xc9bfa8, roughness: 0.93 });                // the cream concrete, weathered
      /* (v21.19: the walk over the zebra ends at the podium's ground floor, and the seven bays it and the crane's first
         seconds see are SHOPS now — the corridor's own builder, shopRow: a recess behind its glass front, its lightbox,
         what it sells, two at lunch in the kitchen. They keep the painted front's own pitch (ten shops a tile of its
         texture), so the painted shops carry on either side from a shop's edge; the podium's mass stands 2.5 m back
         behind the built ones, with a pier between each pair. The walk ended on a flat painting of a shop: on a phone,
         nose to it, the whole picture) */
      const PB = { w: (GM.len - 1.4) / (GM.len / 46) / 10, n: 7 }; PB.x1 = PB.w * PB.n / 2; PB.x0 = -PB.x1;
      box(GM.len, GM.pod - 3.6, 30, GM.cx, 3.6 + (GM.pod - 3.6) / 2, -15.05, podM, MALLX, false);              // over the shops
      box(PB.x0 - GM.x0, 3.6, 30, (GM.x0 + PB.x0) / 2, 1.8, -15.05, podM, MALLX, false);                         // the ground floor, west
      box(GM.x1 - PB.x1, 3.6, 30, (PB.x1 + GM.x1) / 2, 1.8, -15.05, podM, MALLX, false);                         // and east
      box(PB.x1 - PB.x0, 3.6, 27.5, 0, 1.8, -2.55 - 13.75, podM, MALLX, false);                                  // behind the built shops
      shopRow(MALLX, ['tickets', 'money', 'food', 'grocery', 'travel', 'snack', 'massage']
        .map((kind, i) => ({ x: PB.x0 + PB.w * (i + 0.5), z: 0, ry: 0, kind, seed: 2190 + i })), { fascia: 0xcfc5ae });
      for (let i = 0; i <= PB.n; i++) box(PB.w - 3.88, 3.6, 0.5, PB.x0 + PB.w * i, 1.8, -0.2, podM, MALLX, false);   // the piers
      seatDiners();
      /* (v21.15: the podium's east end, 30 m of blank wall in the opening's first frames, has its shops too, and a
         coach company's painted sign over them) */
      [[0, 4.6], [4.6, 4.3]].forEach(([y0, h], i) => {
        const t = tex(makeMallFront(THREE, cnv, 2 + i)); t.wrapS = THREE.RepeatWrapping; t.repeat.set(28 / 46, 1);
        plane(28, h - 0.3, fBasic({ map: t }), GM.x1 + 0.02, y0 + (h - 0.3) / 2, -15.05, Math.PI / 2, MALLX);
        box(0.5, 0.3, 28.6, GM.x1 + 0.2, y0 + h - 0.15, -15.05, matWhiteF, MALLX, false);
      });
      [[0, 4.6], [4.6, 4.3]].forEach(([y0, h], i) => {
        const a0 = GM.cx - (GM.len - 1.4) / 2, b1 = GM.cx + (GM.len - 1.4) / 2;
        for (const [a, b] of (i ? [[a0, b1]] : [[a0, PB.x0], [PB.x1, b1]])) {      // (the ground floor's either side of the built shops)
          const t = tex(makeMallFront(THREE, cnv, i)); t.wrapS = THREE.RepeatWrapping; t.repeat.set((b - a) / (PB.w * 10), 1);   // a shop every 4.5 m
          if (!i && b === PB.x0) t.offset.x = Math.ceil(t.repeat.x * 10 - 1e-6) / 10 - t.repeat.x;   // (its east end on a shop's edge)
          plane(b - a, h - 0.3, fBasic({ map: t }), (a + b) / 2, y0 + (h - 0.3) / 2, 0.01, 0, MALLX);
        }
        box(GM.len, 0.3, 0.5, GM.cx, y0 + h - 0.15, 0.2, matWhiteF, MALLX, false);
      });
      box(GM.len, 1.1, 0.4, GM.cx, GM.pod + 0.55, -0.2, podM, MALLX, false);  // the podium roof's parapet
      /* the name over the podium, on a dark board standing on its roof's edge: in English, and in Chinese (黄金大厦)
         under it. Two lines, 18 m, so the whole of it is in a phone's frame at the end of the shot — a phone sees a
         third of a desktop's width, and the first board (one line, 32 m) ran off both sides of it */
      box(18.6, 4.7, 0.3, 14, GM.pod + 1.1 + 2.35, -0.12, fStd({ color: 0x3a2b20, roughness: 0.7 }), MALLX, false);
      plane(18, 4.4, fBasic({ map: tex(makeGMCName(THREE, cnv)), transparent: true }), 14, GM.pod + 1.1 + 2.35, 0.05, 0, MALLX);
      // the covered way along the front: a canopy on columns
      box(GM.len, 0.18, 3.2, GM.cx, 3.7, 1.7, matWhiteF, MALLX, false);
      /* (v21.19: its underside, a ceiling with a fluorescent tube every 2.75 m — from the street it was the canopy's
         unlit bottom face, a dark brown band over the top third of the walk's last frames on a phone) */
      { const sof = new THREE.Mesh(new THREE.PlaneGeometry(GM.len, 3.2), fStd({ color: 0xd8d2c4, emissive: 0x5c584e, roughness: 0.9 }));
        sof.rotation.x = Math.PI / 2; sof.position.set(GM.cx, 3.605, 1.7); MALLX.add(sof);
        const tubeG = new THREE.PlaneGeometry(1.2, 0.07); owned.push({ dispose: () => tubeG.dispose() });
        const n = Math.floor((GM.len - 2) / 2.75), tubes = new THREE.InstancedMesh(tubeG, fBasic({ color: 0xf4f7f8 }), n), m4 = new THREE.Matrix4();
        for (let k = 0; k < n; k++) { m4.makeRotationX(Math.PI / 2).setPosition(GM.x0 + 1.4 + k * 2.75, 3.6, 1.9); tubes.setMatrixAt(k, m4); }
        tubes.computeBoundingSphere(); MALLX.add(tubes); }
      for (let x = GM.x0 + 0.75; x < GM.x1; x += 5.5) box(0.4, 3.7, 0.4, x, 1.85, 3.1, matWhiteF, MALLX, false);   // (v21.19: a span centred on the zebra's line — a column stood on it, in the walk's last frames)

      /* THE STEPPED SLAB: thirteen floors over the podium, each 1.45 m back from the one below — so each floor's
         front strip is a terrace open to the sky, behind a parapet, with the floor's glass set back behind it — 15 m
         deep throughout, so the whole slab leans back as it climbs, and an end wall at each end that shows it */
      const N = GM.floors, M = new THREE.Matrix4();
      const inst = (geo, mat, n, at) => {
        const I = new THREE.InstancedMesh(geo, mat, n); owned.push({ dispose: () => geo.dispose() });
        for (let k = 0; k < n; k++) { const p = at(k); M.makeTranslation(p[0], p[1], p[2]); I.setMatrixAt(k, M); }
        I.castShadow = false; I.receiveShadow = false; I.computeBoundingSphere(); MALLX.add(I); return I;
      };
      const coreD = GM.depth - GM.step;
      // each floor's mass behind its glass, and the terrace slab in front of it
      inst(new THREE.BoxGeometry(GM.len - 1.4, GM.fh, coreD), podM, N, k => [GM.cx, GM.pod + k * GM.fh + GM.fh / 2, gmZ(k) - GM.step - coreD / 2]);
      inst(new THREE.BoxGeometry(GM.len - 1.4, 0.36, GM.step + 0.02), podM, N, k => [GM.cx, GM.pod + k * GM.fh + 0.18, gmZ(k) - GM.step / 2]);
      // the terrace's parapet, a cream band — the line the eye reads the steps by
      const parT = tex(makeGMCParapet(THREE, cnv)); parT.wrapS = THREE.RepeatWrapping; parT.repeat.set((GM.len - 1.4) / 8, 1);
      const parM = fStd({ map: parT, roughness: 0.9 });
      inst(new THREE.BoxGeometry(GM.len - 1.4, 1.05, 0.2), parM, N, k => [GM.cx, GM.pod + k * GM.fh + 0.36 + 0.52, gmZ(k) - 0.1]);
      // the glass behind each terrace: two faces of windows and doors, alternate floors, so no two floors above each other match
      for (const v of [0, 1]) {
        const gt = tex(makeGMCGlass(THREE, cnv, v)); gt.wrapS = THREE.RepeatWrapping; gt.repeat.set((GM.len - 1.4) / 23, 1);
        const n = Math.ceil((N - v) / 2);
        inst(new THREE.PlaneGeometry(GM.len - 1.4, GM.fh - 0.36), fStd({ map: gt, roughness: 0.55 }), n,
             k => { const f = v + 2 * k; return [GM.cx, GM.pod + f * GM.fh + 0.36 + (GM.fh - 0.36) / 2, gmZ(f) - GM.step + 0.01]; });
      }
      // the two end walls, a floor at a time — their stepped front edge is the building's profile
      /* (v21.15: the end walls were one flat cream — on a phone, the biggest surface in the film's first frames; now
         each floor's piece wears weathered concrete, its slab's drip line and the rain's streaks under it) */
      const endM = fStd({ map: tex(makeGMCEndWall(THREE, cnv)), color: 0xd8ccb2, roughness: 0.95 });
      inst(new THREE.BoxGeometry(0.7, GM.fh, GM.depth + 0.3), endM, N * 2,
           k => { const f = k % N, x = k < N ? GM.x1 - 0.35 : GM.x0 + 0.35; return [x, GM.pod + f * GM.fh + GM.fh / 2, gmZ(f) + 0.3 - (GM.depth + 0.3) / 2]; });
      // the roof: a parapet round the top floor, the lift and water-tank houses set back on it
      box(GM.len, 1.0, 0.25, GM.cx, GM.pod + N * GM.fh + 0.5, gmZ(N - 1) - GM.step - 0.12, parM, MALLX, false);
      for (const x of [-46, -14, 14]) box(7, 3.2, 6, x, GM.pod + N * GM.fh + 1.6, gmZ(N - 1) - GM.step - 7, endM, MALLX, false);
      /* on the terraces: planters along the parapets with their plants grown up over the top and trailing down the
         face, as the real building's are; an air-conditioner and a pot here and there (dealt from a fixed seed, so a
         seek and a skip find the same terraces). The first pass sat the bushes behind the parapets, under their top:
         from the street not one of them was seen */
      { const R = rng(71), pl = [], bush = [], trail = [], ac = [], pot = [];
        for (let f = 0; f < N; f++) for (let x = GM.x0 + 2.5; x < GM.x1 - 2; x += 3.1) {
          const z = gmZ(f), y = GM.pod + f * GM.fh + 0.36, r = R();
          if (r < 0.5) {
            const px = x + R() * 0.6;
            pl.push([px, y + 0.3, z - 0.45]);
            for (let b = 0; b < 2 + ((R() * 2) | 0); b++) bush.push([px - 0.55 + R() * 1.1, y + 1.02 + R() * 0.3, z - 0.42 + R() * 0.12, 0.85 + R() * 0.5,
                                                                     1.3 + R() * 0.6, 0.65 + R() * 0.3, 0.9 + R() * 0.3, R() * Math.PI, (R() * 3) | 0]);
            if (R() < 0.4) trail.push([px - 0.3 + R() * 0.6, y + 0.72 - R() * 0.25, z + 0.03, 0.6 + R() * 0.7]);
          }
          else if (r < 0.66) ac.push([x + R() * 0.8, y + 0.3, z - GM.step + 0.32]);
          else if (r < 0.76) pot.push([x + R() * 0.8, y + 0.34, z - 0.62]);
        }
        const Q = new THREE.Quaternion(), S3 = new THREE.Vector3(), V3 = new THREE.Vector3(), EU = new THREE.Euler();
        /* as inst(), each with its own size (the 4th number) — and, for the bushes, a stretch along the parapet, a
           squash, a turn and one of three greens, so a terrace of them reads as foliage spilling over, not as a row of
           green dice (the first photograph of them on a phone) */
        const GREENS = [new THREE.Color(0x4a7838), new THREE.Color(0x5e8a3e), new THREE.Color(0x3c6a34)];
        const instS = (geo, mat, arr) => {
          const I = new THREE.InstancedMesh(geo, mat, arr.length); owned.push({ dispose: () => geo.dispose() });
          arr.forEach((p, k) => {
            if (p.length > 4) { S3.set(p[3] * p[4], p[3] * p[5], p[3] * p[6]); Q.setFromEuler(EU.set(0, p[7], 0)); I.setColorAt(k, GREENS[p[8]]); }
            else { S3.setScalar(p[3]); Q.identity(); }
            M.compose(V3.set(p[0], p[1], p[2]), Q, S3); I.setMatrixAt(k, M);
          });
          I.castShadow = false; I.receiveShadow = false; I.computeBoundingSphere(); MALLX.add(I); return I;
        };
        inst(new THREE.BoxGeometry(1.5, 0.6, 0.5), fStd({ color: 0x7a6a58, roughness: 0.9 }), pl.length, k => pl[k]);
        const B9 = instS(new THREE.IcosahedronGeometry(0.4, 1), fStd({ color: 0xffffff, roughness: 0.85 }), bush);
        if (ctx.props) ctx.props.clumps(B9, { fog: false, tint: 0xd6f5b0, high: 1.7 });      // (v35.0, seam 128: real leaves on the terraces)
        // the trailing ones, down the parapet's face from its top
        { const tg = new THREE.BoxGeometry(1.0, 0.7, 0.06); tg.translate(0, -0.35, 0);
          const T9 = instS(tg, fStd({ color: 0x3e6a30, roughness: 0.9 }), trail.map(t => [t[0], t[1] + 0.35, t[2], t[3]])); if (ctx.props) ctx.props.clumps(T9, { hang: true, fog: false, tint: 0xc4e69c, wide: 1.1, high: 1.15, seed: 11 }); }
        const A9 = inst(new THREE.BoxGeometry(0.85, 0.6, 0.34), fStd({ color: 0xd9d6cf, roughness: 0.6 }), ac.length, k => ac[k]); if (ctx.props) ctx.props.swap(A9, 'aircon', { fog: false });
        const P9 = inst(new THREE.IcosahedronGeometry(0.3, 0), fStd({ color: 0x5d8a44, roughness: 0.85, flatShading: true }), pot.length, k => pot[k]); if (ctx.props) ctx.props.clumps(P9, { fog: false, tint: 0xd6f5b0, high: 1.6, seed: 13 });
      }

      // its neighbours: a plain office slab to the left and the estate's blocks behind, so it does not stand on its own
      { const nt = tex(makeTowerFace(THREE, cnv)); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(3, 5);
        box(30, 70, 22, -92, 35, -20, fStd({ map: nt, color: 0xc8c4bc, roughness: 0.85 }), MALLX, false); }
      /* (the estate's hdb blocks: built with Beach Road below, at six places, merged — v21.15) */

      // a tour coach in the bay at the kerb (the coaches to Hat Yai leave from here); the rain trees along the kerbs, kept out of his way
      const coachA = makeCoach(MALLX, -18, 6.4);
      if (plantTrees) treeStands.push(plantTrees(MALLX, [[-24, 19.5], [-4, 20.4], [52, 20.2], [-40, 4.0], [-10, 4.0], [44, 3.8]].map(([x, z], i) => ({ x, y: 0, z, h: 7 + (i % 2) * 2, ...GREEN(i) })), { seed: 33, tint: DAYT, leafGives: 0.04, lowKeep: 0.7 }));
      /* (v35.0, R321: the street has its green: along the far pavement and the lawns behind it, and round the towers' feet) */
      if (plantTrees && DAYT !== 0x8a9a7a) treeStands.push(plantTrees(MALLX, [[-70, 27], [-54, 31], [-36, 28], [-17, 33], [4, 29], [22, 34], [40, 28], [58, 32], [-76, -14], [-88, -24], [-73, -30], [-100, -12], [-116, -26], [-84, -40]].map(([x, z], i) => ({ x, y: 0, z, h: 6.5 + (i % 4) * 1.3, ...GREEN(i) })), { seed: 219, tint: DAYT, leafGives: 0.04, lowKeep: 0.55 }));
      /* the estate's trees across the road (masters/up/e3c3/street/set.py TREES: their shade lies there already); a phone's frame never reaches them */
      if (plantTrees && DAYT !== 0x8a9a7a) treeStands.push(plantTrees(MALLX, [...Array.from({ length: 11 }, (_, i) => [-196 + i * 13, 26, 9.2 + (i * 7 % 4) * 0.8]), ...[30, 45, 60, 76].map(x => [x, 26, 9.6]), ...[-187.5, -162.5, -137.5, -112.5, -87.5, 41.5, 66.5].flatMap(c => [[c, 31.7, 7.6], [c, 44.3, 7.6]])].map(([x, z, h], i) => ({ x, y: 0, z, h, ...GREEN(i) })), { seed: 331, tint: DAYT, leafGives: 0.04, lowKeep: 0 }));
      /* (and past them the town goes on: blocks and trees where the ground ran out against the sky, seen from the reveal's height on a wide screen) */
      if (ctx.props && ctx.props.far && ctx.props.place && ctx.kit && ctx.kit.far) {
        const gr = new THREE.Mesh(new THREE.PlaneGeometry(1500, 1500), new THREE.MeshBasicMaterial({ color: 0x8b9a63, fog: false })); gr.rotation.x = -Math.PI / 2; gr.position.set(0, -0.45, 0); gr.userData.stay = 1; gr.name = 'far:ground'; MALLX.add(gr);
        ctx.props.far(MALLX, { seed: 47, at: [0, 40], gain: 0.94, blocks: [[-192, -62, 0.5, { w: 84, h: 38 }], [-232, 12, 1.25, { w: 84, h: 42, rear: true }], [-214, 104, 1.8, { w: 70, h: 34 }], [-282, -128, 0.7, { w: 90, h: 44 }], [182, -74, -0.5, { w: 84, h: 38 }], [232, 6, -1.2, { w: 84, h: 42, rear: true }], [212, 98, -1.8, { w: 70, h: 34 }], [-128, -206, 0.2, { w: 96, h: 46, rear: true }], [126, -212, -0.2, { w: 96, h: 46 }], [282, -140, -0.7, { w: 90, h: 44 }], [-318, 60, 1.4, { w: 80, h: 40 }], [318, 70, -1.4, { w: 80, h: 40 }]],
          rows: [{ from: [-154, 104], to: [-158, -96], n: 64, h: [8, 13], deep: 16 }, { from: [150, 104], to: [152, -96], n: 64, h: [8, 13], deep: 16 }, { from: [-156, -104], to: [150, -118], n: 70, h: [9, 14], deep: 14 }, { from: [-250, 40], to: [-236, -110], n: 34, h: [9, 14], deep: 18 }, { from: [250, 40], to: [236, -110], n: 34, h: [9, 14], deep: 18 }] }); }
      /* ================= v21.15 · BEACH ROAD, FURNISHED (CP6, N7). What a road in front of Golden Mile has on it.
         THE MARKINGS: two lanes each way, dashed between them; a planted median with its edge lines; single yellow
         along the mall's kerb and double yellow along the far one; the coach bay's box; the zebra laid ACROSS the
         road (it lay along it), its zigzags on every lane edge of both approaches and amber beacons on black-and-white
         poles at both kerbs and on the refuge; arrows in the lanes. THE FURNITURE: guard rails along both kerbs, open
         at the zebra, the coach bay and the bus stop; drains and manholes; keep-left signs on the median's noses;
         twin-armed lamps down the median; the bus stop behind him, built. THE TRAFFIC: a second coach in the bay, cars
         both ways on the film's clock (`mallLife`), motorcycles at a lot. THE PEOPLE: two walking, a woman on her
         suitcase by the coaches, an auntie on the bus stop's bench. Static pieces merged per material
         (busMergeByMaterial), repeated ones instanced: the whole street is a few dozen draws. */
      {
        const L1 = 6.43, L2 = 9.28, L3 = 13.03, L4 = 15.68, MED0 = 10.7, MED1 = 11.7, MEDZ = 11.2, ZX = 1.7;
        /* (none between x 15 and 33: from where the shot ends, the line to the mall's name crosses the median at x ≈ 24,
           and a pole there stood through the sign on a phone — photographed) */
        const LAMPS_MED = [-187, -155, -123, -91, -59, -27, 38, 70];
        const R = rng(1515);
        const white = fBasic({ color: 0xeeeee6 }), yellow = fBasic({ color: 0xe6c02a });
        const flat = (w, d, mat, x, z, y, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); parent.add(m); return m; };
        const M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), V4 = new THREE.Vector3(), S4 = new THREE.Vector3(), E4 = new THREE.Euler();
        const instAt = (geo, mat, list, parent = MALLX) => {          // each [x, y, z, ry, sx, sy, sz]
          const I = new THREE.InstancedMesh(geo, mat, list.length); owned.push({ dispose: () => geo.dispose() });
          list.forEach((p, k) => { Q4.setFromEuler(E4.set(0, p[3] || 0, 0)); S4.set(p[4] || 1, p[5] || 1, p[6] || 1); M4.compose(V4.set(p[0], p[1], p[2]), Q4, S4); I.setMatrixAt(k, M4); });
          I.castShadow = false; I.receiveShadow = false; I.computeBoundingSphere(); parent.add(I); return I;
        };
        const merged = (g) => { busMergeByMaterial(THREE, g); g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } }); return g; };

        // ---- the markings
        { const mk = new THREE.Group(); MALLX.add(mk);
          for (const z of [7.85, 14.35]) for (let x = BR.x0 + 3; x < BR.x1 - 3; x += 6) { if (Math.abs(x) < 15.5) continue; flat(2.6, 0.12, white, x, z, 0.014, mk); }
          for (const z of [MED0 - 0.14, MED1 + 0.14]) flat(BR.len, 0.1, white, BR.cx, z, 0.014, mk);
          flat(-44 - BR.x0, 0.1, yellow, (BR.x0 - 44) / 2, 5.17, 0.015, mk);              // single yellow, not along the coach bay
          flat(BR.x1 + 5, 0.1, yellow, (BR.x1 - 5) / 2, 5.17, 0.015, mk);
          for (const z of [16.83, 16.69]) flat(BR.len, 0.1, yellow, BR.cx, z, 0.015, mk);   // double yellow
          flat(39, 0.14, white, -24.5, 7.72, 0.015, mk); for (const x of [-44, -5]) flat(0.14, 2.7, white, x, 6.37, 0.015, mk);   // the coach bay
          for (const z of [5.55, 6.55, 7.55, 8.55, 9.55, 12.25, 13.25, 14.25, 15.25, 16.25]) flat(ZX * 2, 0.5, white, 0, z, 0.016, mk);   // the zebra
          { const zt = tex(makeZigzag(THREE, cnv)); zt.wrapS = THREE.RepeatWrapping; zt.repeat.set(12, 1);
            const zm = fBasic({ map: zt, transparent: true, depthWrite: false });
            for (const z of [5.34, 7.85, MED0 - 0.16, MED1 + 0.16, 14.35, 16.52]) for (const sx of [-1, 1]) flat(12, 0.26, zm, sx * (ZX + 6.6), z, 0.017, mk); }
          { const am = fBasic({ map: tex(makeRoadArrow(THREE, cnv)), transparent: true, depthWrite: false });
            for (const [x, z, dir] of [[-26, L2, 1], [-62, L2, 1], [-62, L1, 1], [26, L3, -1], [26, L4, -1], [62, L3, -1], [62, L4, -1]]) {
              const a = flat(4.2, 0.9, am, x, z, 0.017, mk); if (dir < 0) a.rotation.z = Math.PI; } }
          merged(mk); }

        // ---- the median: kerbed, planted, broken at the zebra for a refuge; keep-left signs on its noses
        { const med = new THREE.Group(); MALLX.add(med);
          const medM = fStd({ color: 0xd4cfc2, roughness: 0.9 }), soilM = fStd({ color: 0x4c4434, roughness: 1 });
          for (const [a, b] of [[BR.x0, -ZX - 0.5], [ZX + 0.5, BR.x1]]) {
            box(b - a, 0.16, MED1 - MED0, (a + b) / 2, 0.08, MEDZ, medM, med, false);
            flat(b - a - 0.2, MED1 - MED0 - 0.24, soilM, (a + b) / 2, MEDZ, 0.163, med);
          }
          const kl = fStd({ map: tex(makeKeepLeft(THREE, cnv)), roughness: 0.6 }), back = fStd({ color: 0x5a5e62, roughness: 0.6 }), pole = fStd({ color: 0x8a8e92, roughness: 0.5, metalness: 0.4 });
          for (const sx of [-1, 1]) {
            const x = sx * (ZX + 0.75);
            cyl(0.035, 0.035, 1.1, x, 0.71, MEDZ, pole, 8, med);
            const s = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), kl); s.position.set(x, 1.2, MEDZ); s.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; med.add(s);
            const sb = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), back); sb.position.set(x - sx * 0.012, 1.2, MEDZ); sb.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; med.add(sb);
          }
          merged(med);
          const sh = [];
          for (let x = BR.x0 + 2; x < BR.x1 - 1; x += 0.9 + R() * 0.5) {
            if (Math.abs(x) < ZX + 1.6) continue;
            if (LAMPS_MED.some(lx => Math.abs(x - lx) < 0.75)) continue;
            const s = 0.55 + R() * 0.4;
            sh.push([x, 0.17 + s * 0.26, MEDZ + (R() - 0.5) * 0.24, R() * Math.PI, s * 1.35, s * 0.8, s * 0.95]);
          }
          const I = instAt(new THREE.IcosahedronGeometry(0.42, 1), fStd({ color: 0xffffff, roughness: 0.85 }), sh);
          const GR = [0x4a7838, 0x5e8a3e, 0x3c6a34, 0x6a8e44].map(c => new THREE.Color(c));
          sh.forEach((_, k) => I.setColorAt(k, GR[(R() * GR.length) | 0])); I.instanceColor.needsUpdate = true; I.userData.stay = 1; if (ctx.props) { const q = ctx.props.clumps(I, { fog: false, tint: 0xd6f5b0, high: 1.35, above: true, seed: 17 }); if (q) q.then(L => { for (const o of L || []) o.userData.stay = 1; }); } }

        // ---- the zebra's beacons: amber globes on black-and-white poles, both kerbs and the refuge
        { const g = new THREE.Group(); MALLX.add(g);
          const poleM = fStd({ map: tex(makeBeaconPole(THREE, cnv)), roughness: 0.6 }), globeM = fBasic({ color: 0xffb02a });
          for (const [x, z, y0] of [[-ZX - 0.45, 4.6, 0], [ZX + 0.45, 4.6, 0], [-ZX - 0.45, 17.4, 0], [ZX + 0.45, 17.4, 0], [-ZX - 1.15, MEDZ, 0.16], [ZX + 1.15, MEDZ, 0.16]]) {
            cyl(0.05, 0.055, 2.7, x, y0 + 1.35, z, poleM, 10, g);
            const gl = new THREE.Mesh(new THREE.SphereGeometry(0.17, 36, 24), globeM); gl.position.set(x, y0 + 2.86, z); g.add(gl);
          }
          merged(g); }

        // ---- guard rails along both kerbs (open at the zebra, the coach bay, the motorcycle lot and the bus stop)
        { const railM = fStd({ color: 0xa9adb0, roughness: 0.45, metalness: 0.5 }), g = new THREE.Group(); MALLX.add(g);
          const posts = [];
          const run = (a, b, z) => {
            for (let x = a; x <= b + 0.01; x += 2.0) posts.push([x, 0.5, z]);
            box(b - a, 0.05, 0.05, (a + b) / 2, 0.98, z, railM, g, false); box(b - a, 0.04, 0.04, (a + b) / 2, 0.55, z, railM, g, false);
          };
          for (const [a, b] of [[BR.x0 + 2, -46], [-3.4, -ZX - 0.75], [ZX + 0.75, 15.5], [29, BR.x1 - 2]]) run(a, b, 4.78);
          for (const [a, b] of [[BR.x0 + 2, -ZX - 0.75], [ZX + 0.75, 7.0], [17.0, BR.x1 - 2]]) run(a, b, 17.22);
          merged(g);
          instAt(new THREE.BoxGeometry(0.06, 1.0, 0.06), railM, posts); }

        // ---- drains along both kerbs, manholes in the lanes
        { const gr = [];
          for (let x = BR.x0 + 5; x < BR.x1 - 2; x += 11) { if (Math.abs(x) < 3) continue; gr.push([x, 0.016, 5.21]); gr.push([x + 4, 0.016, 16.79]); }
          instAt(new THREE.PlaneGeometry(0.95, 0.32).rotateX(-Math.PI / 2), fStd({ map: tex(makeGrate(THREE, cnv)), roughness: 0.7, metalness: 0.3 }), gr);
          instAt(new THREE.CircleGeometry(0.34, 20).rotateX(-Math.PI / 2), fStd({ map: tex(makeManhole(THREE, cnv)), roughness: 0.6, metalness: 0.3 }),
                 [[-48, 0.016, L2 + 0.4], [-12, 0.016, L1 + 0.6], [9, 0.016, L3 - 0.3], [40, 0.016, L4 + 0.2], [-90, 0.016, L3], [72, 0.016, L2 - 0.4], [-130, 0.016, L4]]); }

        // ---- twin-armed lamps down the median (grey poles, a head at the end of each arm, over the lanes)
        { const g = new THREE.Group(); MALLX.add(g);
          const poleM = fStd({ color: 0x8c9196, roughness: 0.45, metalness: 0.45 }), headM = fStd({ color: 0x5a5f64, roughness: 0.4, metalness: 0.5 }), lensM = fBasic({ color: 0xf2efe2 });
          for (const x of LAMPS_MED) {
            cyl(0.17, 0.2, 0.5, x, 0.41, MEDZ, poleM, 12, g);
            cyl(0.09, 0.15, 9.2, x, 0.66 + 4.6, MEDZ, poleM, 12, g);
            for (const s of [-1, 1]) {
              const cv = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, 9.2, MEDZ), new THREE.Vector3(x, 9.95, MEDZ + s * 0.8), new THREE.Vector3(x, 9.78, MEDZ + s * 2.3));
              g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 10, 0.055, 6, false), poleM));
              const h = box(0.36, 0.13, 0.8, x, 9.74, MEDZ + s * 2.6, headM, g, false); h.rotation.x = s * 0.06;
              const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.66), lensM); ln.rotation.x = Math.PI / 2; ln.position.set(x, 9.668, MEDZ + s * 2.6); g.add(ln);
            }
          }
          merged(g); }

        // ---- the bus stop behind him (x 7.4 … 16.6 on the far pavement): a roof on posts, a glass back, a bench, a
        //      lit poster at one end and the stop's own board on a pole at the other — it faces the road
        const STOP = { x: 12, back: 20.6 };
        { const g = new THREE.Group(); MALLX.add(g);
          const roofM = fStd({ color: 0x3c4a50, roughness: 0.5, metalness: 0.3 }), postM = fStd({ color: 0x6c757c, roughness: 0.4, metalness: 0.5 });
          const benchM = fStd({ color: 0x9aa3a8, roughness: 0.35, metalness: 0.6 }), bz = STOP.back;
          box(7.6, 0.14, 2.6, STOP.x, 2.85, bz - 1.0, roofM, g, false);
          box(7.6, 0.34, 0.08, STOP.x, 2.71, bz - 2.27, roofM, g, false);                    // the fascia, over the kerb side
          for (const x of [8.6, 12, 15.4]) box(0.12, 2.8, 0.12, x, 1.4, bz, postM, g, false);
          box(3.6, 0.07, 0.42, 11.2, 0.395, bz - 0.36, benchM, g, false);                    // the bench (its top 0.43 m up)
          for (const x of [9.6, 12.8]) box(0.08, 0.36, 0.36, x, 0.18, bz - 0.36, postM, g, false);
          box(1.4, 2.0, 0.22, 15.9, 1.15, bz - 0.5, postM, g, false);                        // the poster's case
          const ad = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.8), fBasic({ map: tex(makeStopPoster(THREE, cnv)) })); ad.position.set(15.9, 1.15, bz - 0.62); ad.rotation.y = Math.PI; g.add(ad);
          cyl(0.05, 0.05, 2.9, 7.4, 1.45, bz - 1.9, postM, 8, g);
          const sb = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.0), fStd({ map: tex(makeStopBoard(THREE, cnv)), roughness: 0.5 })); sb.position.set(7.4, 2.25, bz - 1.86); sb.rotation.y = Math.PI; g.add(sb);
          merged(g);
          const gl = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.9), fStd({ color: 0xa8c4cc, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.32, depthWrite: false }));
          gl.position.set(STOP.x, 1.25, bz + 0.02); gl.rotation.y = Math.PI; gl.renderOrder = 2; MALLX.add(gl); }

        // ---- the podium's street front, closer (6.5): banners hung from the canopy's edge in every other bay — the
        //      coaches north, the money changers, the Thai food, the amulets
        { const g = new THREE.Group(); MALLX.add(g);
          const BAN = [['#c8241a', '#fff2c0', 'HAT YAI', 'หาดใหญ่ · 08:00  21:00'], ['#1e4a8a', '#ffffff', 'BANGKOK', 'กรุงเทพฯ · DAILY'],
                       ['#f2c12e', '#2a1a10', 'THAI FOOD', 'อาหารไทย'], ['#2a7a3a', '#fff6d8', 'MONEY CHANGER', 'แลกเงิน'],
                       ['#7a1a1a', '#ffd870', 'AMULETS', 'พระเครื่อง'], ['#d8641a', '#fff6e0', 'COACH TICKETS', 'ตั๋วรถทัวร์']];
          const mats = BAN.map(b => fBasic({ map: tex(makeCanopyBanner(THREE, cnv, b)) }));
          let i = 0;
          /* (v21.19: mid-span — the columns moved) */
          for (let x = GM.x0 + 3.5; x < GM.x1 - 2; x += 11) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.62), mats[i++ % mats.length]); m.position.set(x, 3.2, 3.33); g.add(m); }
          merged(g); }

        // ---- the coach bay's second coach (a clone of the first: the same geometry and materials, no second set of
        //      canvases) — a phone never sees this far west, so it goes there only
        if (!LOW) { const c2 = coachA.clone(); c2.position.x = -34.5; MALLX.add(c2); seatPeople(c2, false, 1); }   // (v21.16: a clone carries the seats, not the people seated after it)

        // ---- motorcycles at a lot by the near kerb, east of the zebra's zigzags (each built once, merged, cloned)
        { const blk = fStd({ color: 0x18191b, roughness: 0.6 }), chr = fStd({ color: 0xb8bcc0, roughness: 0.3, metalness: 0.8 }), seat = fStd({ color: 0x201e1d, roughness: 0.8 });
          const moto = (col) => {
            const g = new THREE.Group(), body = fStd({ color: col, roughness: 0.35, metalness: 0.2 });
            for (const x of [-0.64, 0.64]) {
              const t = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.075, 8, 20), blk); t.position.set(x, 0.345, 0); g.add(t);
              const h = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 14), chr); h.rotation.x = Math.PI / 2; h.position.set(x, 0.345, 0); g.add(h);
            }
            box(0.95, 0.24, 0.26, -0.02, 0.6, 0, body, g, false);                            // the body
            box(0.56, 0.1, 0.27, -0.2, 0.77, 0, seat, g, false);                             // the seat
            box(0.22, 0.42, 0.3, 0.42, 0.78, 0, body, g, false);                             // the front shield
            box(0.05, 0.05, 0.62, 0.5, 1.02, 0, chr, g, false);                              // the handlebar
            const fk = box(0.05, 0.62, 0.05, 0.6, 0.62, 0, chr, g, false); fk.rotation.z = -0.38;   // the fork
            box(0.12, 0.1, 0.16, 0.56, 0.98, 0, chr, g, false);                              // the headlamp
            const ex = cyl(0.04, 0.05, 0.6, -0.45, 0.33, -0.16, chr, 8, g); ex.rotation.z = Math.PI / 2 - 0.12;   // the exhaust
            box(0.36, 0.06, 0.2, 0.64, 0.66, 0, body, g, false);                              // the front mudguard
            merged(g);
            return g;
          };
          const cols = [0xb8261c, 0x1e3a6a, 0x2a2c30, 0xd8d8d2, 0x3a6a3a];
          for (let i = 0; i < 5; i++) { const m = moto(cols[i]); m.position.set(17.8 + i * 2.0, 0, 5.85); m.rotation.y = -1.25; MALLX.add(m); } }

        // ---- the traffic: cars both ways (the chapter's `cars`, as on the lorong), placed by the film's clock
        parseOnce('cars').then(gl => {
          if (!alive) return;
          gl.scene.updateMatrixWorld(true);
          const bodies = []; gl.scene.traverse(o => { if (o.isMesh) bodies.push(o); });
          const geos = bodies.map(src => {
            const geo = src.geometry.clone(); geo.applyMatrix4(src.matrixWorld); geo.computeBoundingBox();
            let bb = geo.boundingBox;
            if (bb.max.z - bb.min.z > bb.max.x - bb.min.x) { geo.rotateY(Math.PI / 2); geo.computeBoundingBox(); bb = geo.boundingBox; }
            const s = 4.3 / (bb.max.x - bb.min.x);
            geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); geo.scale(s, s, s);
            geo.computeBoundingSphere(); owned.push({ dispose: () => geo.dispose() });
            return { geo, mat: src.material };
          });
          /* v21.19 · [lane z, direction (+1 east), x at t 0, speed]: the near lane (L2) runs east, the far two west. The
             film is now the bus in, off at the stop and over the zebra: a car that comes to the zebra while he is at it
             or on it (ZEB.h0 – h1) WAITS — brakes to the line, or to a car's length and a gap behind the one ahead in
             its lane — and pulls away when he is across, a car further back a beat later (carX). None passes his window
             while the bus stands (the far lane's first is behind it then), and none is ON the zebra when he is */
          const CARS_F = [[L2, 1, -60, 11], [L2, 1, -150, 9.5], [L2, 1, -290, 11], [L2, 1, -380, 11], [L2, 1, -575, 11],      /* (1 Jan 2027: as many as they were, each with a use: by his window; before the whole of the building; between him and us as he stands with the telephone, at 33.4, 34.5, 36.5 and 37.4 s; and four that stand for him as he goes over) */
                          [L3, -1, 100, 9.5], [L3, -1, 250, 10.5], [L3, -1, 367, 11], [L3, -1, 590, 11],
                          [L4, -1, 412, 11], [L4, -1, 610, 11]];
          const queued = new Map();
          CARS_F.map(([z, dir, x0, v]) => ({ z, dir, x0, v, tl: (-dir * ZEB.line - x0) / (dir * v) }))
            .sort((a, b) => a.tl - b.tl)
            .forEach(c => {
              c.wait = null; c.go = 0;
              if (c.tl >= ZEB.h0 - 0.5 && c.tl <= ZEB.h1) {
                const k = queued.get(c.z) || 0; queued.set(c.z, k + 1);
                c.wait = -c.dir * ZEB.line - c.dir * k * ZEB.gap; c.go = ZEB.h1 + 0.7 * k;
              }
              const k = mallCars.length % geos.length, car = new THREE.Mesh(geos[k].geo, geos[k].mat);
              /* (the pack's cars face their LOCAL −x once laid along x — photographed: at 0 a car on the +x lane drove
                 backwards past its own arrow — so a car going east turns a half turn and one going west keeps 0) */
              car.rotation.y = c.dir > 0 ? Math.PI : 0; car.position.set(c.x0, 0.0, c.z); car.visible = false; car.castShadow = false; car.receiveShadow = false;
              MALLX.add(car); mallCars.push({ car, x0: c.x0, dir: c.dir, v: c.v, wait: c.wait, go: c.go, lo: BR.x0 + 4, hi: BR.x1 - 4 });
            });
          /* (v35.0, Chad's R332, R333: "Consider if your props all fit the singapore context": what drives by is what drives here: a taxi in our yellow at the crossing, the green double-decker, ordinary cars in the colours they are; each stands in the old one's place and goes where it goes) */
          if (ctx.props && ctx.props.stood) { const K = { '-60': 'sedan', '-150': 'mpv', '-290': 'hatch', '-380': 'compact', '-575': 'sedan', 100: 'dd', 250: 'suv', 367: 'taxi', 590: 'van', 412: 'wagon', 610: 'taxi' }; mallCars.forEach((c) => { const k = K[c.x0] || 'sedan', f = 'ph_car' + k, q = ctx.props.dress(c.car, [[f, 0, 0, 0, 0, { soft: false }]]); if (q) q.then(R => { const L = (R || []).flat().filter(Boolean); if (!L.length) return; for (const m of L) { ctx.props.stood(m, { sun: FILM_MORN.key.slice(2), gain: 0.8, env: 'ph_gmcenv', up: [0.62, 0.66, 0.72], low: [0.24, 0.24, 0.25], vis: 1 }); } if (ctx.props.roll) ctx.props.roll(c.car, f, { only: (o) => o.name === 'dress:' + f });      /* (R387: what drives turns its wheels) */ if (k === 'dd') c.car.userData.shade = { x: 6.5, z: 1.7, h: 4.4, box: [11.9, 4.3, 2.5] }; ctx.props.aside([c.car]); }); }); }
        }).catch(e => { if (ctx.loadFail) ctx.loadFail('cars', e); else console.warn('e3c3: the film\'s cars did not load', e); });

        // ---- the people: two walking (on the film's clock), a woman on her suitcase by the coaches, an auntie at the stop
        const noCast = (r) => r.model.traverse(o => { if (o.isMesh) o.castShadow = false; });
        /* (their take runs at the rate their glide asks of it — the stride the take is drawn with — so no foot skates) */
        if (ctx.lib && ctx.lib.himself && ctx.lib.himself.clip) HIM3.r = mkRig('p55zav', { parent: world, x: 0, z: 0, ry: 0, height: 1.765, idle: 'Walk_Even', then: (r) => { r.group.name = 'himself'; r.group.visible = false; r.look = 0; r.acts.Sit_Up = r.mixer.clipAction(ctx.lib.himself.clip(THREE, 'Sit_Up')); earphone(r); r.model.traverse(o => { if (!o.isMesh) return; o.castShadow = false; for (const m of [].concat(o.material)) { m.roughness = 1; m.metalness = 0; m.envMapIntensity = 0; } }); } });      // (MASTER ZAVIER in his own opening: R398. Cloth, skin and hair that give back no shine: R288)
        mallWalkers.push({ r: mkRig('botak', { parent: MALLX, x: 1.5, z: 4.15, ry: Math.PI / 2, height: 1.72, idle: 'Walking', rate: 1.25 / (WALK_NAT * 1.72), then: noCast }), x0: 1.5, z: 4.15, v: 1.25 });
        mallWalkers.push({ r: mkRig('staffman', { parent: MALLX, x: 21, z: 21.4, ry: -Math.PI / 2, height: 1.73, idle: 'Walking', rate: 1.3 / (WALK_NAT * 1.73), then: noCast }), x0: 21, z: 21.4, v: -1.3 });
        const SEATS_F = [{ key: 'sitwoman', x: -26.0, z: 4.0, ry: 0, o: { height: 1.2, idle: WIFE_SIT }, seat: 'case' },
                         { key: 'sitclap', x: 11.0, z: STOP.back - 0.36, ry: Math.PI, o: { height: 1.22, idle: SIT_W, at: 0.0, sizeAt: 0.15 }, seat: 'bench' }];
        for (const S of SEATS_F) {
          mallSitters.push(mkRig(S.key, { parent: MALLX, x: S.x, z: S.z, ry: S.ry, ...S.o,
            then: (r) => {
              noCast(r);
              if (!r.hips) return;
              r.hips.getWorldPosition(_v); MALLX.worldToLocal(_v);
              r.group.position.x += S.x - _v.x; r.group.position.z += S.z - _v.z;
              /* the seat under his hips: the bench is built (0.43 m, so he settles); a suitcase is built to his height, as
                 mkRig's stool is (its top 0.1 m under the hips), with a second standing beside it */
              if (S.seat === 'bench') { r.group.position.y += 0.43 - (_v.y - 0.1); return; }
              const top = Math.max(0.3, _v.y - 0.1), cm = fStd({ color: 0x8a1c2a, roughness: 0.4 }), hm = fStd({ color: 0x1c1c1e, roughness: 0.5 });
              const cs = new THREE.Group(); cs.position.set(S.x, 0, S.z); cs.userData.stay = 1; MALLX.add(cs);
              box(0.62, top, 0.34, 0, top / 2, -0.02, cm, cs, false); box(0.3, 0.035, 0.05, 0, top + 0.017, -0.02, hm, cs, false);
              box(0.42, 0.62, 0.24, 0.62, 0.31, 0.1, fStd({ color: 0x2a4a7a, roughness: 0.45 }), cs, false);   // a second, standing
              cyl(0.012, 0.012, 0.36, 0.62, 0.8, 0.1, hm, 6, cs);
              for (const o of cs.children) o.castShadow = false;
            } }));
        }

        /* THE STREET AS IT IS (29 Dec 2026, Chad's R321: "The golden mile building, and the surrounding buildings are not realistic enough. The surrounding buildings are really badly designed. I think the entire look needs to be significantly upgraded"; R324: "Most important for golden mile is to also
           look at how it looks from street level"; R327: "Research the golden mile entrance, row of shops from street level from the outside"; and his six photographs): the whole of Beach Road modelled from photographs (masters/up/e3c3/street/set.py) and lit by light followed once. From this road the building is not its stepped
           side: the ribbed podium with its yellow band and round windows, the star and the name, the shaded row of shops, the office bands, the golden columns, the tiled towers. What the film moves stays (his bus, the cars, the people, the trees, the hedge); everything drawn here before it stands behind it, laid aside, and is
           drawn again only if the file never lands */
        let streetOn = false, tidied = -1; const stays = (o) => { if (o.userData.stay || o === mallBusG || o === coachA || /^(trees|place:|dress:|props:(shade|leaves|far))/.test(o.name) || mallCars.some(c => c.car === o)) return true; let sk = false; o.traverse(q => { if (q.isSkinnedMesh) sk = true; }); return sk; };
        const oldStreet = () => MALLX.children.filter(o => !stays(o));
        streetTidy = () => { if (!streetOn || tidied === MALLX.children.length) return; tidied = MALLX.children.length; const W = []; for (const o of oldStreet()) o.traverse(q => { if (q.isMesh) W.push(q); }); ctx.props.aside(W); };
        const SUNWAY = FILM_MORN.key.slice(2), GAIN = 0.99, LIFT = 0.80, POWER = 2.2, street = ctx.props && ctx.props.place && ctx.props.place(MALLX, 'ph_gmc', { light: ['ph_gmca', 'ph_gmcb', 'ph_gmcc'], shade: 'ph_gmcs', env: 'ph_gmcenv', sun: SUNWAY, gain: GAIN, power: POWER, top: 1.7 * LIFT, lamp: 0.92, with: oldStreet, then: () => {
          streetOn = true; streetTidy(); ctx.props.dome(MALLX, { r: ctx.kit && ctx.kit.far ? 392 : 118, y: -4, top: 0x3f78c0, mid: 0x86b4dc, low: 0xd4e2ea, cloud: 0.9, way: 0.35, light: 0xffffff, shade: 0xb4c4d2, sky: 'ph_sky1', sun: SUNWAY, lit: 0.86 }).userData.stay = 1;
          for (const T of STREET_THINGS) { const q = ctx.props.dress(MALLX, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(R => { for (const m of (R || []).flat()) if (m) { m.userData.stay = 1; ctx.props.stood(m, { sun: SUNWAY, gain: GAIN, power: POWER, env: 'ph_gmcenv', up: T[6].map(v => v * GAIN * LIFT), low: T[7].map(v => v * GAIN * LIFT), vis: T[8] }); } }); }
          { const by = new Map(); for (const [f, x, z, t] of STREET_PARKED) { const k = f + Math.floor(x / 70); if (!by.has(k)) by.set(k, []); by.get(k).push([f, x, 0.03, z, t, { soft: false }]); } for (const L of by.values()) { const q = ctx.props.dress(MALLX, L); if (q) q.then(R => { for (const m of new Set((R || []).flat(3))) if (m && m.isObject3D) { m.userData.stay = 1; ctx.props.stood(m, { sun: SUNWAY, gain: GAIN, power: POWER, env: 'ph_gmcenv', up: PARKED_LIGHT[0].map(v => v * GAIN * LIFT), low: PARKED_LIGHT[1].map(v => v * GAIN * LIFT), vis: PARKED_LIGHT[2] }); } }); } }      // (the estate across the road: a block of each car at a time, so that what is out of the picture is not drawn)
        } });
        /* THE INSIDE, BEHIND THE STREET'S FRONT (1 Jan 2027, his R399: "it suddenly cuts from walking outside the building, to being inside the building"): the corridor and its entrance hall stood once more where the crossing leads, so that he walks in off the road with the lens behind him; the doors slide as he comes up to them. Only the film's: the chapter is played in the one at the world's middle */
        if (street) { const HALLX = new THREE.Group(); HALLX.name = 'place:hallx'; HALLX.position.set(HALLAT.x, HALLAT.y, HALLAT.z); HALLX.userData.stay = 1; MALLX.add(HALLX); insideAsItWas(ctx, THREE, { mallG: HALLX, shell: [] }); hallAsItWas(ctx, THREE, { mallG: HALLX });
          const fr = new THREE.Group(), fm = fStd({ color: 0x8f959a, roughness: 0.36, metalness: 0.5 }), gl = fBasic({ color: 0xe4eeee, transparent: true, opacity: 0.07, depthWrite: false }), fo = fBasic({ color: 0xe8eeee, transparent: true, opacity: 0.45, depthWrite: false }); HALLX.add(fr); fr.userData.stay = 1;
          for (const e of [-1, 1]) { const g = new THREE.Group(); g.userData.side = e; fr.add(g); for (const [w, h, x, y] of [[0.045, 2.36, 0.0225, 1.19], [0.045, 2.36, 0.9775, 1.19], [0.91, 0.06, 0.5, 2.34], [0.91, 0.09, 0.5, 0.055]]) box(w, h, 0.035, e * x, y, 14.595, fm, g, false); plane(0.91, 2.21, gl, e * 0.5, 1.205, 14.60, 0, g); for (const y of [1.03, 1.09, 1.15]) plane(0.91, 0.012, fo, e * 0.5, y, 14.602, 0, g); slideLeaf.push(g); }
          ctx.props.stood(fr, { film: 1.25, sun: [0, 1, 0], gain: 1, power: 0.0001, env: 'ph_gmhallenv', up: [1.15, 1.12, 1.05], low: [0.62, 0.58, 0.52], vis: 0 }); }
        /* HIS BUS (R332): one of ours, on the old one's own plan (masters/up/e3c3/street/bus.py), with the light that falls in it; those who ride in it stay in their seats */
        if (ctx.props && ctx.props.place) { const riders = (o) => { let sk = !!o.userData.stay; o.traverse(q => { if (q.isSkinnedMesh) sk = true; }); return sk; }; ctx.props.place(mallBusG, 'ph_sgbus', { light: ['ph_sgbusa'], shade: 'ph_sgbuss', env: 'ph_gmcenv', sun: SUNWAY, gain: GAIN, power: POWER, top: 1.7 * LIFT, lamp: 1.0, still: false, with: () => mallBusG.children.filter(o => !riders(o)), then: (g) => { if (ctx.props.roll) ctx.props.roll(mallBusG, 'ph_sgbus', { only: (o) => { for (let p = o; p; p = p.parent) if (p === g) return true; return false; } }); } }); }
        /* THE SUN ON BEACH ROAD (v35.0, Chad's R316, R319: "too bare and flat"): where his own light for this morning stands (FILM_MORN's key); every pole, rail, tree, sign, car and passer-by throws a shade, the bus the shade of a bus */
        if (ctx.props && ctx.props.sun) { mallBusG.userData.shade = { x: 6.5, z: 1.7, h: 3.3, box: [12.0, 2.95, 2.5] }; const of = (c) => { c.userData.shade = c.userData.shade || { x: 2.5, z: 1.2, h: 1.6 }; return c; };
          ctx.props.sun(MALLX, { way: FILM_MORN.key.slice(2), dark: street ? 0.46 : 0.40, fog: true, folk: true, men: () => [mallBusG, ...(HIM3.r && HIM3.r.ready ? [HIM3.r.group] : []), ...mallCars.filter(c => c.car.visible && Math.abs(c.car.position.x) < 42).map(c => of(c.car)), ...mallWalkers.map(w => w.r.group)], skip: (o) => !!street || o.position.z > 26 || mallCars.some(c => c.car === o),      // (the tall ones across the road would put all of it in their shade)
            on: [{ at: [-36, 0.012, -3], u: [36, 0, 0], v: [0, 0, 28], px: 2048, edge: 0.0, soft: 0.26 }, { at: [0, 0.012, -3], u: [36, 0, 0], v: [0, 0, 28], px: 2048, edge: 0.0, soft: 0.26 }, { at: [-34, 3.8, 0.012], u: [64, 0, 0], v: [0, 5.2, 0], px: 2048, edge: 0.0, dark: 0.9 }] }); }

        // ---- THE NEIGHBOURS. West of the mall, along its side of the road: a podium under the office slab that
        //      stood alone, a 1980s block, a row of shophouses, a far slab in the haze. Across the road (the left of
        //      the frame on a wide screen): a hotel slab, shophouses, a block of flats, an office. East (the right of the
        //      frame as the film opens): Golden Mile Tower on its podium, a car park, the estate.
        { const bld = new THREE.Group(); MALLX.add(bld);
          const face = (t, rx, ry) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
          const fB = (w, h, d, x, y, z, map, rx, ry, col = 0xffffff) => box(w, h, d, x, y, z, fStd({ map: face(tex(map), rx, ry), color: col, roughness: 0.85 }), bld, false);
          const plain = fStd({ color: 0xb4ab98, roughness: 0.92 }), roofM = fStd({ color: 0x8e887c, roughness: 0.95 });
          /* a podium's street face: its rows of shops and a band over each (a box textured all round put one shop's
             sign 24 m long down its side — photographed) */
          /* (a row's signs run (3i + 4·floor) mod 10, so floors five apart are the SAME row — Golden Mile Tower's two
             rows were 0 and 5 and read as one row twice; a row may also start half a strip along, `sh`) */
          const podF = (w, x, z, rows) => rows.forEach(([y0, h, fl, sh = 0]) => {
            const t = tex(makeMallFront(THREE, cnv, fl)); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 46, 1); t.offset.x = sh;
            plane(w - 0.6, h - 0.3, fBasic({ map: t }), x, y0 + (h - 0.3) / 2, z + 0.02, 0, bld);
            box(w, 0.3, 0.5, x, y0 + h - 0.15, z + 0.2, matWhiteF, bld, false);
          });
          // west, the mall's side
          box(30, 9, 8, -92, 4.5, -5, plain, bld, false); podF(30, -92, -1, [[0, 4.6, 1], [4.6, 4.3, 4]]);   // the slab's podium
          box(30.4, 0.6, 8.4, -92, 9.3, -5, plain, bld, false);
          fB(22, 21, 18, -125, 10.5, -10, makeBlockFace(THREE, cnv, 0), 2, 3);
          box(22.4, 0.8, 18.4, -125, 21.4, -10, roofM, bld, false);
          fB(28, 11, 12, -154, 5.5, -7, makeShophouseRow(THREE, cnv, 0), 5, 1);
          fB(26, 46, 20, -188, 23, -16, makeOfficeBands(THREE, cnv, 1), 2, 6, 0xd8d4cc);
          // across the road, west of him
          if (!LOW) {
            fB(30, 34, 16, -46, 17, 36, makeBlockFace(THREE, cnv, 1), 3, 5);
            fB(24, 11, 12, -76, 5.5, 31, makeShophouseRow(THREE, cnv, 1), 4, 1);
            fB(34, 40, 14, -112, 20, 37, makeBlockFace(THREE, cnv, 2), 3, 6);
            fB(28, 54, 22, -150, 27, 42, makeOfficeBands(THREE, cnv, 0), 2, 7);
            fB(24, 14, 12, -20, 7, 32, makeShophouseRow(THREE, cnv, 2), 4, 1);
          }
          // east: Golden Mile Tower (a 1970s office slab on its podium, its name over the podium), the car park
          box(26, 10, 24, 52, 5, -13, plain, bld, false); podF(26, 52, -1, [[0, 4.6, 4], [4.6, 4.6, 4, 0.5]]);   // (floor 4's order: the mall's own rows are 0 and 1, its end 2 and 3)
          box(26.4, 0.6, 24.4, 52, 10.3, -13, plain, bld, false);
          fB(22, 62, 16, 52, 10.6 + 31, -16, makeOfficeBands(THREE, cnv, 0), 2, 8, 0xe2dccf);
          box(22.6, 2.2, 16.6, 52, 10.6 + 63.1, -16, plain, bld, false);
          plane(14, 2.4, fBasic({ map: tex(makeNameBoard(THREE, cnv, 'GOLDEN MILE TOWER')) }), 52, 11.85, -1.2, 0, bld);   // on its roof's edge, as the mall's is
          fB(30, 15, 22, 88, 7.5, -16, makeCarPark(THREE, cnv), 3, 5);
          box(30.4, 1.0, 22.4, 88, 15.5, -16, plain, bld, false);
          merged(bld); }

        // ---- the estate behind, east of the mall: the hdb block at more places (all merged into one draw a material),
        //      lawns at their feet, trees between
        parseOnce('hdb').then(gl => {
          if (!alive) return;
          const est = new THREE.Group(); MALLX.add(est);
          for (const [x, z, ry] of [[66, -52, -0.35], [-30, -70, 0.12], [96, -48, -0.1], [80, -82, 0.25], [112, -76, -0.42], [40, -96, 0.05]]) {
            const b = gl.scene.clone(true); b.scale.setScalar(0.001); b.rotation.y = ry;
            b.updateMatrixWorld(true);
            const bb = new THREE.Box3().setFromObject(b);
            b.position.set(x - (bb.min.x + bb.max.x) / 2, -bb.min.y, z - (bb.min.z + bb.max.z) / 2);
            est.add(b);
          }
          merged(est);
        }).catch(err => { console.warn('hdb failed to load', err); ctx.loadFail && ctx.loadFail('hdb', err); });
        { const lawn = fStd({ color: 0x5e7e3e, roughness: 1 });
          for (const [x, z, w, d] of [[78, -64, 70, 56], [-30, -70, 40, 30], [40, -96, 40, 26]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lawn); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.006, z); MALLX.add(m); }
          /* v21.16: the gap between the mall and the Tower (x 30–39) looked straight down to the estate over bare grey
             ground, at the right of every wide frame the film holds — a garden now: a paved way along the mall's end
             shops, a lawn, a planter kerb on the pavement's edge, and trees down it (the stand below) */
          for (const [x, z, w, d] of [[35.6, -13, 6.6, 24], [36.6, -37, 12.8, 24]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), lawn); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.008, z); MALLX.add(m); }
          const way = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 48), fStd({ color: 0xb4ab9a, roughness: 0.92 })); way.rotation.x = -Math.PI / 2; way.position.set(31.3, 0.01, -24.5); MALLX.add(way);
          box(6.4, 0.42, 0.3, 35.6, 0.21, -0.3, fStd({ color: 0xc9c2b2, roughness: 0.9 }), MALLX, false); }
        if (plantTrees) treeStands.push(plantTrees(MALLX, [[70, -30], [84, -34], [104, -36], [60, -70], [92, -66], [106, -92], [52, -84], [124, -60],
                                                           [-104, 3.6], [-138, 3.8], [-170, 3.6], [-60, 19.6], [-92, 20.2], [-126, 19.8], [-162, 20.4]]
          .map(([x, z], i) => ({ x, y: 0, z, h: 6.5 + (i % 3) * 1.6, ...GREEN(i + 1) })), { seed: 151, tint: DAYT, leafGives: 0.04, lowKeep: 0.6 }));
        /* v21.16: the garden's trees, their own stand — SMALL (4.4–5.6 m: a crown runs to its own height across, and the
           gap is 9 m between two walls), down its middle; none on a phone, whose frame never reaches the gap */
        if (plantTrees) treeStands.push(plantTrees(MALLX, [[34.6, -5.0], [36.2, -11.5], [34.8, -18], [36.4, -31], [35.0, -38], [36.2, -45]]
          .map(([x, z], i) => ({ x, y: 0, z, h: 4.4 + (i % 3) * 0.6 })), { seed: 152, tint: DAYT, leafGives: 0.04, lowKeep: 0 }));
      }
    }

