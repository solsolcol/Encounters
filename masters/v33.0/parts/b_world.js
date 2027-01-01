  /* ================================================================ THE WORLD'S PLAN (the tracker's M4; the plan's 6). Read
     before build(): the numbers the chapter's data and every other part take from the places. Units metres, y up; a
     Mixamo body at a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     AN OLDER MID-RANGE HOTEL IN CENTRAL BANGKOK (the plan's 6.1; Chad's R3), built in the 1990s, never named (its sign is
     drawn into a picture: v14.5). THREE POCKET WORLDS, each drawn only while the lens is in it (worldTick: each place's
     group shown by where the lens stands), 80 m apart along z (so the walk test's flood stays small):
       THE NINTH FLOOR at the origin: a long carpeted corridor (x -0.95..0.95, z 3.2 at the lift's end down to the fire
                 stairs' door at its far end), eight rooms' doors on each side, the lift at its +z end; 914 HIS and 916
                 HERS, the last pair on the right, side by side, mirror images of each other: their dressing tables, their
                 mirrors and their beds' heads all against THE WALL BETWEEN THEM (the plan's 6.2: the two mirrors back to
                 back), each door near its room's other wall, each bathroom by its entry
       THE TWELFTH FLOOR 80 m along -z: the same corridor in a cooler colour (the endings' move must be felt: the plan's
                 6.2), 1203 and 1205 on the left, side by side
       THE STREET AND THE LOBBY 80 m along +z: the porch over the drop-off, the glass doors, the road and the railway
                 above it (the opening); the lobby behind the glass: polished stone, the long wooden desk, the lift in its
                 back wall; the breakfast room beside it (ending D's morning)
     WHAT b_world.js SETS IN THE HEAD'S DATA (the places decide it): the spawn (inside 914's door, looking into the room),
     the decision's anchor (916's mirror, where the question opens), the bounds of what he walks (the ninth floor) */
  const FL9 = { x: 0, z: 0 }, FL12 = { x: 0, z: -80 }, LOB = { x: 0, z: 80 };
  const BAY_W = 4.2, NBAY = 8;
  /* the rooms' bays along the corridor (z top, z bottom), from the lift down */
  const BAYS = Array.from({ length: NBAY }, (_, i) => [1.6 - BAY_W * i, 1.6 - BAY_W * (i + 1)]);
  const COR = { x0: -0.95, x1: 0.95, zl: 3.2, ze: BAYS[NBAY - 1][1] - 1.0, h: 2.6, wall: 0.12 };   // a floor's corridor, in its own frame
  const DOOR_W = 0.9, DOOR_H = 2.1;
  /* THE PAIRS: real hotels pair their rooms as mirror images about the wall between them. On the ninth floor the pairs
     are bays (0,1), (2,3), (4,5), (6,7), so 914 (bay 6) and 916 (bay 7) share the line between bays 6 and 7; on the
     twelfth, (1,2): 1203 and 1205. A room whose shared wall is its bay's lower side (`sharedLow`) has its door near its
     upper side, and the other way round: each door near its room's outer wall, away from the wall the story is in */
  const PAIRLOW = { 9: 0, 12: 1 };
  const sharedLow = (F, i) => (i % 2) === PAIRLOW[F];
  const doorZ = (i, F = 9) => sharedLow(F, i) ? BAYS[i][0] - 0.8 : BAYS[i][1] + 0.8;
  const CAR = { x0: -0.8, x1: 0.8, z0: COR.zl + COR.wall, z1: COR.zl + COR.wall + 1.6, h: 2.35 };   // the lift's car behind its doors, in the floor's frame
  const RIN = { x0: COR.x1 + COR.wall, D: 6.8, h: 2.6 };                                // a room's inside: from the corridor wall's room face, D deep
  /* 914 and 916: the ninth floor's bays 6 and 7, on the right */
  const B914 = 6, B916 = 7;
  /* the line of the wall between them, in the world */
  const ZSHARE = FL9.z + BAYS[B914][1];
  const WORLD_AT = {
    /* his first place in 914 (play begins where the opening film ends: just inside his door, looking into the room) */
    spawn: { x: FL9.x + RIN.x0 + 0.65, z: FL9.z + doorZ(B914), ry: -Math.PI / 2 },
    /* the question opens before 916's mirror (the plan's 10: at the end of THE MIRROR): the engine's anchor. (M7: TO ITS
       SIDE, 0.85 m along the wall from its middle and 1.45 m out: straight in front of it the glass would show where he
       stands, and nobody stands there (the plan's 4.7 and 13: his face is never in a mirror, and no mirror may show his
       empty place); from here it shows the window and the city, and nobody of him) */
    ask: { x: FL9.x + RIN.x0 + 5.0, z: ZSHARE - 0.06 - 1.45 }
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, rot: WORLD_AT.spawn.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  /* (the ninth floor he walks: the corridor, 914 and 916; the lobby, the street and the twelfth floor are the films') */
  Object.assign(DATA.bounds, { minX: COR.x0 - 0.3, maxX: RIN.x0 + RIN.D + 0.3, minZ: FL9.z + COR.ze - 0.3, maxZ: FL9.z + CAR.z1 + 0.3 });
  /* the models of the game the places stand (each declared with its reason: v17.4). None yet: the hotel's own things are
     made for it (M4: the plan's 6.2) */
  const WORLD_REUSE = {
    w54rainfar: 'e5c4 (v32.0): the rain tree\'s far body (6,280 triangles), its crown among the low roofs seen from a hotel room, never nearer than 40 m',
    /* (build 17) parked on the street's near pavement past the porch: episode 4 chapter 1's underbone motorbike (v24.20, met
       under the first master's house); Bangkok's pavements are lined with the same kind */
    e4moto: 'e4c1 (v24.20): the underbone motorbike, parked on the hotel street\'s pavement',
    /* (R33, the AAA pass's A4) the opening's traffic, both ways with its lamps lit: episode 4 chapter 1's night-traffic sedan
       and SUV, their lighter files (met in its taxi street and in episode 5 chapter 2's night traffic), tinted */
    e4sedanfar: 'e4c1 (v25.5): the night-traffic sedan, three of the cars moving on the hotel street in the opening, tinted',
    e4suvfar: 'e4c1 (v25.5): the night-traffic SUV, the black one crossing the porch\'s shot in the opening',
    /* (M7) the breakfast room dressed, ending D's last picture: the cafe's bentwood chairs, and his own phone, plate, cup,
       saucer and napkin on his table laid for one */
    /* (R65 of the finale: "a street is never left empty", R49 of episode 5 chapter 2) the street's people near midnight in the
       opening, each 12 m and more from any lens (made barefoot for the temple's ground): six more of the Wai Kru's crowd
       (episode 4 chapter 3; on episode 5 chapter 2's Singapore street too), nobody the player knows by name. Only the near
       file's takes are read; the lighter body is what is drawn */
    e4devam: 'e4c3 (v26.0): the long-haired young woman of the Wai Kru\'s crowd, her lighter body: walking and eating on the street',
    e4devaf: 'e4c3 (v26.0): her far body',
    e4devbm: 'e4c3 (v26.0): the woman with the bun, her lighter body: at a noodle cart, selling fruit, walking',
    e4devbf: 'e4c3 (v26.0): her far body',
    e4devcm: 'e4c3 (v26.0): the young man with the sling bag, his lighter body: walking the far pavement, eating',
    e4devcf: 'e4c3 (v26.0): his far body',
    e4devdm: 'e4c3 (v26.0): the old man in lilac, his lighter body: at the far kerb looking for a taxi, selling, at the motorbike stand',
    e4devdf: 'e4c3 (v26.0): his far body',
    e4devem: 'e4c3 (v26.0): the auntie with grey curls, her lighter body: behind her stalls',
    e4devef: 'e4c3 (v26.0): her far body',
    e4devfm: 'e4c3 (v26.0): the young woman in the white blouse, her lighter body: walking the far pavement, waiting at the bus stop, eating',
    e4devff: 'e4c3 (v26.0): her far body',
    e4devgm: 'e4c3 (v26.0): the young man in the polo, his lighter body: past the porch, selling, riding',
    e4devgf: 'e4c3 (v26.0): his far body',
  };
  /* (episodes 1 to 3, declared all the same: v17.4) Chad's buffet warmers, on the breakfast room's counter. (R12: a table of
     its own, read by the assembler as the other two are: placed by a literal name, the warmers were refused as undeclared) */
  const WORLD_REUSE_OLD = {
    foodwarmer: 'e2c2 (v10.1): Chad\'s own buffet warmers, on the hotel breakfast room\'s counter',
    tree4: 'ch1 (v2.3) and the camps of episode 2: a common round leafed tree, its bark and leaves photographs: two on the far kerb of the Bangkok street'
  };
  Object.assign(DATA.reuse, WORLD_REUSE_OLD);
  for (const k of Object.keys(WORLD_REUSE_OLD)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE HOTEL'S THINGS made at Meshy his way (M4), by the keys THINGS lands them under (masters/v33.0/props/keys.json;
     keys.py adds a landed one to `assets`): each stood at its place with an invisible stand-in for its collision, drawn the
     moment its file is in the build, so nothing moves when it lands (v4.7). A key not made yet is never drawn (v21.16) */
  const WK = { bed: 'w55bed', chair: 'w55chair', trolley: 'w55trolley', bag: 'w55bag', case: 'w55case', plant: 'w55plant',
    kettle: 'w55kettle', slip: 'w55slip', mbag: 'w55mbag' };   // (build 7: the kettle, the slippers and her make-up bag, made his way)

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v33.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 481-623 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c5'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* a solid by its two corners on the floor */
    const solidXZ = (x0, z0, x1, z1, h = 2.2) => solidBox(Math.abs(x1 - x0), h, Math.abs(z1 - z0), (x0 + x1) / 2, h / 2, (z0 + z1) / 2);

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as episode 4 and episode 5's chapters copied them), and the merged pieces of what never moves */
//@@COPY 678-1055 :: function parseOnce(key) {

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5's chapters carry it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p55) and the stand-ins' as their own
       chapters drew them. */
//@@COPY 1064-3188 :: /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)

    /* ---------------------------------------------- THE GROUND: every floor he walks is y 0 (the corridors, the rooms, the
       lift's car); the street's own heights for a film's lens and its people (the porch's drive a step down from the
       lobby's floor, the road a kerb below it) */
    const GY_DRIVE = -0.15, GY_ROAD = -0.3;
    /* THE RAMP BEFORE THE DOORS (25 Dec 2026, a judge of the walk in: "the man walks in the air above his own shadow"; measured: his standing foot 15 cm over the paving. The lobby's floor lies 15 cm over the porch's, no step or ramp was ever drawn between them, and whoever came in was raised over the
       last half metre). It is there now, 2.4 m long under a dark mat, as such doors have one for the porter's trolley, and people, their shades and her case go by its own height: `porchY`, its two ends rounded over 25 cm for whoever walks it */
    const RAMP55 = { z0: LOB.z + 3.05, z1: LOB.z + 5.45, hw: 1.12 };
    function porchY(z) { const L = RAMP55.z1 - RAMP55.z0, r = 0.125, q = (d) => d <= -r ? 0 : d >= r ? d : (d + r) * (d + r) / (4 * r); return GY_DRIVE * Math.max(0, Math.min(1, (q(z - RAMP55.z0) - q(z - RAMP55.z1)) / L)); }
    function flatGround(x, z) {
      if (z > LOB.z + 2.9 && z < LOB.z + 5.6 && Math.abs(x - LOB.x) < RAMP55.hw + 0.4) return porchY(z);
      if (z > LOB.z + 4.0 && z < LOB.z + 13.0 && Math.abs(x - LOB.x) < 60) return GY_DRIVE;   // the porch's drive
      if (z >= LOB.z + 13.0 && z < LOB.z + 34.0 && Math.abs(x - LOB.x) < 120) return GY_ROAD;  // the road under the railway
      return 0;
    }

    /* ================================================================ THE HOTEL'S REAL LIGHT (R69 and R72, 22 Dec 2026: "still not at a
       cinematic level"). Until here every room of the hotel was lit by one even light from above and one from the side, with a
       lamp's glow painted on the wall behind it: flat walls, and a face lit the same wherever she stood. Now each place's
       light is TRACED off its own walls, floor, bed and lamps (masters/v33.0/light: export.js takes the place out of the game,
       bake.cpp follows the light of every lamp through all its bounces, pack.mjs writes w55lt<place>.glb): at every point of a
       grid (20 cm) how much light arrives from each of six sides, EACH LAMP APART. Here each lamp has its strength from moment
       to moment (a lamp flickers, the main light goes off, a door opens on a dark room and the corridor falls in across the
       floor), the lamps are summed into one small volume a place, and everything that stands in the place, the people too, is lit
       by the light that is really there (rlPatch, on the paint's own program: no light added, no shadow pass, v15.1). A place
       whose file never lands is lit as it always was.
       JUDGED 23 Dec 2026, each place as it was and as it would be, the same moments in one page: IN THE TWO BEDROOMS OF THE NINTH FLOOR it is plainly better (a flat grey ceiling and wall became a room lit
       by its bedside lamps) and it is on there; the lobby lost its white shine and went brown, 1203 lost the city's blue, the corridor went orange: those kept the light they had.
       JUDGED AGAIN 24 Dec 2026 (build 176), with EACH PLACE ITS OWN WHITE (RLW): the lamps' light goes where it really goes, in the colour the place had, and the painted pools stay. THE TWO CORRIDORS AND THE LOBBY are
       plainly better by it, and lit by it now: under every pair of lamps the ceiling is lit, where it had been one black slab over a lit wall, the cove lights the ceiling round it, and by day the street's side of
       the lobby is lit through its glass. 1203 and 1205 are still better blue: they keep theirs, and have no file.
       THE PEOPLE KEEP THEIR OWN LIGHT, each face set shot by shot (c_cast.js filmLightHook): this one over it burnt them out. Its first pictures were clouded all over, the tracer's grain: smooth.mjs.
       AND MADE CHEAP: a grid twice as coarse (it is smooth now), one reading for a flat wall where there were six, 0.23 MB a room; both are here before the curtain lifts, so nothing changes on screen */
    /* (keep: 0.05 as it was first judged, beside the lamps; from PLAY's own eye the way to the door, where he goes to answer her knock, was 65 % black on a phone: 0.24, of 0.05, 0.14 and 0.24, where door and wall are read apart and the lamps' side is as it was) */
    const RLP = { on: true, keep: 0.24, spec: 0.55, gain: 1.0, pool: 0.3, knee: 0.12 };              // what stays of the old even light, the shine's share, the whole's strength, the painted pools' share, how soon a lamp's own bright spot is held (a wall a hand from a bulb gets twenty times the room's light: a film stock rolls it off, a screen burns it white)
    const rlNo = new THREE.Data3DTexture(new Uint16Array([0, 0, 0, 0x3c00]), 1, 1, 1); rlNo.format = THREE.RGBAFormat; rlNo.type = THREE.HalfFloatType; rlNo.needsUpdate = true; tex(rlNo);
    const rlV = () => [new THREE.Vector3(1, 1, 1), new THREE.Vector3(1, 1, 1), new THREE.Vector3(1, 1, 1)];
    const RLU = { uRL0: { value: rlNo }, uRL1: { value: rlNo }, uRL2: { value: rlNo }, uRLt: { value: [new THREE.Vector4(1, 1, 1, 1), new THREE.Vector4(1, 1, 1, 1), new THREE.Vector4(1, 1, 1, 1)] }, uRLk: { value: rlV() }, uRLlo: { value: rlV() }, uRLhi: { value: rlV() }, uRLn: { value: rlV() }, uRLw: { value: new THREE.Vector3(0, 0, 0) }, uRLp: { value: new THREE.Vector4(RLP.keep, RLP.spec, RLP.gain, RLP.knee) },
      uEv: { value: rlNo }, uEvC: { value: [new THREE.Vector4(0, 0, 0, -1), new THREE.Vector4(0, 0, 0, -1), new THREE.Vector4(0, 0, 0, -1)] }, uEvK: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] } };
    /* WHAT A PLACE LOOKS LIKE FROM ITS MIDDLE, given back by what is polished in it (24 Dec 2026; b_worldz_people.js evLoad): until here everything that shines in the hotel, a stone floor, a gilt frame, an eye, gave back the engine's one grey studio. `evAt`: the light from the way `d`, for a surface of
       roughness `r`, of the place whose tables begin at slice `s` (four of them, smooth to rough) */
    const EVN = 32, EVGLSL = 'uniform highp sampler3D uEv;\nvec3 evAt(vec3 d, float r, float s) { float l = r < 0.35 ? max(0.0, (r - 0.2) / 0.15) : r < 0.55 ? 1.0 + (r - 0.35) / 0.2 : min(3.0, 2.0 + (r - 0.55) / 0.25); return textureLod(uEv, vec3(atan(d.x, -d.z) * 0.15915494 + 0.5, clamp(0.5 - asin(clamp(d.y, -1.0, 1.0)) * 0.31830989, 0.0105, 0.9895), (s + l + 0.5) / ' + EVN.toFixed(1) + '), 0.0).rgb; }\n';
    const RLGLSL = EVGLSL + 'uniform vec4 uEvC[3]; uniform vec4 uEvK[3];\n' + 'uniform highp sampler3D uRL0, uRL1, uRL2; uniform vec3 uRLlo[3], uRLhi[3], uRLn[3], uRLk[3]; uniform vec4 uRLt[3]; uniform vec3 uRLw; uniform vec4 uRLp; varying vec3 vRLp;\n'
      + 'vec3 rlTap(highp sampler3D T, vec3 p, vec3 lo, vec3 hi, vec3 n, vec3 d) { vec3 u = clamp((p - lo) / (hi - lo), 0.0, 1.0), q = (0.5 + u * (n - 1.0)) / n, w = d * d; float x = d.x > 0.0 ? 0.0 : 1.0, y = d.y > 0.0 ? 2.0 : 3.0, z = d.z > 0.0 ? 4.0 : 5.0;\n'
      + '  vec3 c = vec3(0.0); if (w.x > 0.004) c += textureLod(T, vec3(q.xy, (x + q.z) / 6.0), 0.0).rgb * w.x; if (w.y > 0.004) c += textureLod(T, vec3(q.xy, (y + q.z) / 6.0), 0.0).rgb * w.y; if (w.z > 0.004) c += textureLod(T, vec3(q.xy, (z + q.z) / 6.0), 0.0).rgb * w.z; return c; }\n'
      + 'float rlIn(vec3 p, vec3 lo, vec3 hi) { vec3 a = smoothstep(vec3(-0.23, -0.6, -0.23), vec3(-0.07, -0.3, -0.07), min(p - lo, hi - p)); return a.x * a.y * a.z; }\n'
      + 'vec3 rlWhite(vec3 e, vec4 t) { return mix(dot(e, vec3(0.2126, 0.7152, 0.0722)) * t.rgb, e, t.a); }\n'
      + 'vec3 rlAll(vec3 p, vec3 d, vec3 w) { vec3 c = vec3(0.0); if (w.x > 0.0) c += w.x * rlWhite(rlTap(uRL0, p, uRLlo[0], uRLhi[0], uRLn[0], d), uRLt[0]) * uRLk[0].x; if (w.y > 0.0) c += w.y * rlWhite(rlTap(uRL1, p, uRLlo[1], uRLhi[1], uRLn[1], d), uRLt[1]) * uRLk[1].x; if (w.z > 0.0) c += w.z * rlWhite(rlTap(uRL2, p, uRLlo[2], uRLhi[2], uRLn[2], d), uRLt[2]) * uRLk[2].x; return c / max(w.x + w.y + w.z, 1e-4); }\n';
    const RLBODY = '\n#ifdef RE_IndirectDiffuse\n{ vec3 rw = uRLw; if (rw.x > 0.0) rw.x *= rlIn(vRLp, uRLlo[0], uRLhi[0]); if (rw.y > 0.0) rw.y *= rlIn(vRLp, uRLlo[1], uRLhi[1]); if (rw.z > 0.0) rw.z *= rlIn(vRLp, uRLlo[2], uRLhi[2]);\n'
      + '  float on = min(1.0, rw.x + rw.y + rw.z); if (on > 0.001) { float rsw = rw.x + rw.y + rw.z, rk = (rw.x * uRLk[0].y + rw.y * uRLk[1].y + rw.z * uRLk[2].y) / rsw, rsp = (rw.x * uRLk[0].z + rw.y * uRLk[1].z + rw.z * uRLk[2].z) / rsw; vec3 rn = inverseTransformDirection(normal, viewMatrix), rp = vRLp + rn * 0.1; float kp = mix(1.0, rk, on);\n'
      + '    reflectedLight.directDiffuse *= kp; reflectedLight.directSpecular *= kp; vec3 rE = rlAll(rp, rn, rw) * uRLp.z; rE /= 1.0 + max(rE.r, max(rE.g, rE.b)) * uRLp.w; irradiance = irradiance * kp + rE * on;\n'
      + '#ifdef RE_IndirectSpecular\n    iblIrradiance *= kp; { vec3 rs = rE * RECIPROCAL_PI; radiance = mix(radiance, rs * uRLp.y * (0.55 + 0.45 * min(radiance * 2.2, vec3(2.5))), on * rsp);\n      { float pw = on * (1.0 - smoothstep(0.40, 0.56, material.roughness)); int i = rw.x >= rw.y && rw.x >= rw.z ? 0 : rw.y >= rw.z ? 1 : 2; vec4 ec = uEvC[i], ek = uEvK[i]; if (pw > 0.003 && ec.w > -0.5) { vec3 d = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix); if (ek.w > 0.5) { vec3 a = max((uRLhi[i] - vRLp) / d, (uRLlo[i] - vRLp) / d); d = normalize(vRLp + d * min(a.x, min(a.y, a.z)) - ec.xyz); } radiance = mix(radiance, evAt(d, material.roughness, ec.w) * ek.rgb, pw); } } }\n#endif\n  } }\n#endif\n';
    function rlHook(sh) { if (sh.skinning) return; for (const k in RLU) sh.uniforms[k] = RLU[k];
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRLp;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 rlq = vec4(transformed, 1.0);\n#ifdef USE_BATCHING\nrlq = batchingMatrix * rlq;\n#endif\n#ifdef USE_INSTANCING\nrlq = instanceMatrix * rlq;\n#endif\nvRLp = (modelMatrix * rlq).xyz; }');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + RLGLSL).replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>' + RLBODY); }
    const rlDone = new WeakSet();
    function rlPatch(m) { if (!RLP.on || !m || !m.isMeshStandardMaterial || rlDone.has(m)) return; rlDone.add(m);
      const prev = m.onBeforeCompile, own = prev !== THREE.Material.prototype.onBeforeCompile, key = own ? m.customProgramCacheKey() : '', pk = own ? String(prev) : '';
      m.onBeforeCompile = function (sh, r) { if (own) prev.call(this, sh, r); rlHook(sh); }; m.customProgramCacheKey = () => 'rl2|' + key + '|' + pk; m.needsUpdate = true; }
    for (const m of mats) rlPatch(m); { const push0 = mats.push; mats.push = function (...a) { for (const m of a) rlPatch(m); return push0.apply(this, a); }; }
    const RLVOL = {};
    function rlLoad(p) { const key = 'w55lt' + p; if (RLVOL[p] || !have(key)) return; const V = RLVOL[p] = { p, ready: false, want: {}, now: [] };
      parseOnce(key).then(({ scene: sc }) => { if (!alive) return; let nd = null, me = null; sc.traverse(o => { if (o.userData && o.userData.names) nd = o; if (o.geometry && !me) me = o; }); const U = nd.userData, [nx, ny, nz] = U.n, N6 = nx * ny * nz * 6, g = me.geometry;
        V.names = U.names; V.box = U.box; V.n = U.n; V.G = U.names.map((_, i) => { const a = g.getAttribute('_g' + i), I = a.isInterleavedBufferAttribute, src = I ? a.data.array : a.array, st = I ? a.data.stride : a.itemSize, of = I ? a.offset : 0, o = new Uint8Array(N6 * 3); for (let k = 0; k < N6; k++) { o[k * 3] = src[k * st + of]; o[k * 3 + 1] = src[k * st + of + 1]; o[k * 3 + 2] = src[k * st + of + 2]; } return o; });
        V.lut = U.tops.map(t => { const l = new Float32Array(256); for (let i = 0; i < 256; i++) l[i] = Math.pow(i / 255 * t, 3); return l; }); V.now = U.names.map(() => [0, 0, 0]); g.dispose();
        V.acc = new Float32Array(N6 * 3); V.bits = new Uint32Array(V.acc.buffer); V.half = new Uint16Array(N6 * 4); for (let i = 3; i < V.half.length; i += 4) V.half[i] = 0x3c00;
        const t = V.tex = tex(new THREE.Data3DTexture(V.half, nx, ny, nz * 6)); t.format = THREE.RGBAFormat; t.type = THREE.HalfFloatType; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.unpackAlignment = 1; V.ready = true; V.fresh = true; rlPools(p); rlAt = ''; }).catch(e => { console.warn('w55lt' + p + ' failed to load', e); if (ctx.loadFail) ctx.loadFail(key, e); }); }
    /* the lamps summed: only what changed is laid on (a lamp's flicker costs its own share), then the whole handed to the graphics */
    function rlMix(V) { let ch = V.fresh; V.fresh = false; for (let i = 0; i < V.names.length; i++) { const w = V.want[V.names[i]] || RL0, n = V.now[i], d0 = w[0] - n[0], d1 = w[1] - n[1], d2 = w[2] - n[2], e = Math.max(Math.abs(d0), Math.abs(d1), Math.abs(d2)); if (e < 0.003 && (e === 0 || Math.max(w[0], w[1], w[2]) > 0.002)) continue;
        const A = V.acc, G = V.G[i], L = V.lut[i]; for (let k = 0; k < A.length; k += 3) { A[k] += d0 * L[G[k]]; A[k + 1] += d1 * L[G[k + 1]]; A[k + 2] += d2 * L[G[k + 2]]; } n[0] = w[0]; n[1] = w[1]; n[2] = w[2]; ch = true; }
      if (!ch) return; const A = V.acc, B = V.bits, H = V.half; for (let k = 0, j = 0; k < A.length; k += 3, j += 4) { H[j] = A[k] > 6.2e-5 ? (B[k] - 0x38000000) >>> 13 : 0; H[j + 1] = A[k + 1] > 6.2e-5 ? (B[k + 1] - 0x38000000) >>> 13 : 0; H[j + 2] = A[k + 2] > 6.2e-5 ? (B[k + 2] - 0x38000000) >>> 13 : 0; } V.tex.needsUpdate = true; }
    const RL0 = [0, 0, 0], RLC = {};                                                      // (a weight's own array kept a name, so no frame makes one)
    /* each group's own strength against the others, set from pictures */
    const RLG = { r: { lampA: 1, lampB: 1, main: 0.42, win: 1, door: 0.8, bath: 1, tv: 1.2 }, c: { l: 1, down: 0.7, d: 0.5, lift: 0.8 }, L: { cove: 0.65, down: 1.0, sconce: 1.1, desk: 1.5, street: 1.6, day: 3.0 } };
    function rlSet(V, n, k, r = 1, g = 1, b = 1) { const id = V.p + n, a = RLC[id] || (RLC[id] = [0, 0, 0]); a[0] = k * r; a[1] = k * g; a[2] = k * b; V.want[n] = a; }
    const RLPLACE = { 9: ['r914', 'c9', 'r916'], 12: ['c12'], L: ['lobby'] }; let rlAt = '';
    /* EACH PLACE'S OWN WHITE (24 Dec 2026, set from pictures beside the light it had): [its white r, g, b, how much of the lamps' own colour stays, the traced light's strength, what stays of the old even light, how much of the shine is given over to it] */
    const RLW = { r914: [1, 1, 1, 1, 1, RLP.keep, 1], r916: [1, 1, 1, 1, 1, RLP.keep, 1], c9: [1.06, 1.0, 0.88, 0.5, 0.85, 0.2, 0.5], c12: [1.06, 1.0, 0.88, 0.5, 0.85, 0.2, 0.5], lobby: [1.04, 1.0, 0.94, 0.35, 1.1, 0.12, 0.3] };
    /* the painted pools were the light until now: where the real one is in, they stay as a lamp's own faint bloom */
    function rlPools(p) { if (p[0] !== 'r') return; for (const q of pools) { if (q.rl || !q.rlIn || q.rlIn !== p) continue; q.rl = true; q.o0 *= RLP.pool; } if (typeof worldLook === 'function' && lookNameW) worldLook(lookNameW); }
    /* (R173: the bridge into Season 2 plays its first ten seconds in his room before the day, every lamp off and the curtains nearly shut, and was lit and approved by the light that room had before this one:
       it holds this one off while it runs, and lets it back as it ends) */
    let rlHeld = false; const rlHold = (v) => { rlHeld = !!v; if (!v) rlAt = ''; };
    function rlTick(at) { if (!RLP.on) return; if (rlHeld) { if (rlAt !== 'held') { rlAt = 'held'; RLU.uRLw.value.set(0, 0, 0); } return; }
      const seen = at !== 'L' || gLin.visible;                              // (the street alone in the picture: nothing of the lobby's to work out)
      const L = RLPLACE[at] || []; let ok = 0; for (const p of L) { rlLoad(p); const V = RLVOL[p]; if (!V || !V.ready || !seen) continue; ok++;
        if (p[0] === 'r') rlRoom(V, p);
        else if (p[0] === 'c') { const F = p === 'c9' ? 9 : 12, R = FLOORS[F], G = RLG.c, N = R.lamps.length - 1;      // (a pair of wall lamps a bay, each as it burns now: one that dies takes its own ceiling with it; the row of downlights; what falls out of an open door, and out of the lift)
            for (let i = 0; i < 9; i++) rlSet(V, 'l' + i, ((R.lamps[i * 2] ? R.lamps[i * 2].k : 0) + (R.lamps[i * 2 + 1] ? R.lamps[i * 2 + 1].k : 0)) / 2 * G.l); rlSet(V, 'down', R.lamps[N].k * G.down);
            for (const n of V.names) if (n[0] === 'd' && n !== 'down') { const no = n.slice(1), Q = ROOMS['r' + no], D = R.doors[no]; rlSet(V, n, (D ? Math.min(1, D.k * 1.6) : 0) * G.d * (0.45 * lightK(Q.look + 'Lamp') + 0.9 * lightK(Q.look + 'Light'))); }
            rlSet(V, 'lift', Math.max(0, Math.min(1, R.lift ? R.lift.k : 0)) * G.lift); }
        else { const G = RLG.L, k = lightK('lobby'); for (const n of ['cove', 'down', 'sconce', 'desk']) rlSet(V, n, k * G[n]);
            if (dayW && mornNew) rlSet(V, 'street', MORN55.day, ...MORN55.sky); else if (dayW) rlSet(V, 'street', G.day, 0.55, 1.0, 1.9); else rlSet(V, 'street', lightK('street') * G.street); }      // (through the glass: the street's lamps by night, the sky by day)
        rlMix(V); }
      evTick(L, seen); const tag = at + ok; if (tag === rlAt) return; rlAt = tag; const T = [RLU.uRL0, RLU.uRL1, RLU.uRL2], W = [0, 0, 0];
      for (let i = 0; i < 3; i++) { const V = RLVOL[L[i]]; if (!V || !V.ready || !seen) { T[i].value = rlNo; continue; } T[i].value = V.tex; W[i] = 1; const b = V.box, q = RLW[L[i]]; RLU.uRLt.value[i].set(q[0], q[1], q[2], q[3]); RLU.uRLk.value[i].set(q[4], q[5], q[6]);
        RLU.uRLlo.value[i].set(Math.min(b[0], b[3]), b[1], Math.min(b[2], b[5])); RLU.uRLhi.value[i].set(Math.max(b[0], b[3]), b[4], Math.max(b[2], b[5])); RLU.uRLn.value[i].set(V.n[0], V.n[1], V.n[2]); }
      RLU.uRLw.value.set(W[0], W[1], W[2]); }
    const RL0O = {};
    /* a room's lamps, its window, its door, its bathroom and its television, each as it burns now */
    function rlRoom(V, p) { const R = ROOMS[p], G = RLG.r, no = p.slice(1), D = FLOORS[R.F].doors[no], dk = D ? Math.min(1, D.k * 1.6) : 0, la = lightK(R.look + 'Lamp'), ov = R.rl || RL0O;
      rlSet(V, 'lampA', la * G.lampA * (ov.lampA == null ? 1 : ov.lampA)); rlSet(V, 'lampB', la * G.lampB * (ov.lampB == null ? 1 : ov.lampB)); rlSet(V, 'main', lightK(R.look + 'Light') * G.main * (ov.main == null ? 1 : ov.main)); rlSet(V, 'win', (1 - 0.93 * (R.drawn || 0)) * G.win * (ov.win == null ? 1 : ov.win)); rlSet(V, 'door', dk * G.door * rlHall(R.F)); rlSet(V, 'bath', lightK(R.look + 'Bath') * G.bath); rlSet(V, 'tv', (R.snow && R.snow.visible ? R.snow.opacity : 0) * G.tv); }
    /* how bright the corridor is outside a room's door: its lamps near it */
    function rlHall(F) { const R = FLOORS[F]; let s = 0, n = 0; for (const T of R.lamps) if (T.z != null) { s += T.k; n++; } return n ? s / n : 1; }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, copied as they
       stand: masters/v30.0/parts/b_world.js) */
    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; return t; };
    /* soft spots over a ground, wrapping with no seam */
    function wSpots(x, W, H, r, n, k, lo = 8, hi = 34) {
      for (let s = 0; s < n; s++) { const cx0 = r() * W, cy0 = r() * H, q = lo + r() * (hi - lo), dark = r() < 0.55;
        for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > W || cy + q < 0 || cy - q > H) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? `rgba(0,0,0,${k})` : `rgba(255,255,255,${k * 1.2})`); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
    }
    /* plaster painted: an even colour with soft spots */
    function wPaint(hex, seed, spots = 110, k = 0.012) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, spots, k); return c;
    }
    /* a weathered face: the paint, and the dark streaks rain leaves running down from every ledge (the picture is one
       storey tall: its top is the ledge's underside) */
    function wWeather(hex, seed) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 512); wSpots(x, 256, 512, r, 160, 0.025, 10, 50);
      for (let i = 0; i < 26; i++) { const sx = r() * 256, w = 2 + r() * 9, L = 60 + r() * 300, a = 0.04 + r() * 0.08;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(40,36,30,${a})`); g.addColorStop(1, 'rgba(40,36,30,0)');
        x.fillStyle = g; for (const ox of [-256, 0, 256]) x.fillRect(sx + ox, 0, w, L); }
      const g2 = x.createLinearGradient(0, 380, 0, 512); g2.addColorStop(0, 'rgba(30,28,24,0)'); g2.addColorStop(1, 'rgba(30,28,24,0.12)'); x.fillStyle = g2; x.fillRect(0, 380, 256, 132);
      return c;
    }
    /* rectangular tiles (`nu` across, `nv` up), each a little varied, their grout, a few specks */
    function wTiles(W, H, nu, nv, base, grout, seed, vary = 0.08, speck = 0, bond = 0) {
      const [c, x] = wCanvas(W, H), r = rng(seed), TU = W / nu, TV = H / nv, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, H);
      for (let j = 0; j < nv; j++) for (let i = -1; i < nu; i++) {
        const k = 1 - vary / 2 + r() * vary, ox = (j % 2) * bond * TU;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * TU + ox + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        if (i === -1 && ox > 0) x.fillRect(i * TU + ox + W + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(40,36,30,0.22)' : 'rgba(255,255,250,0.2)';
          x.fillRect(i * TU + ox + 2 + r() * (TU - 4), j * TV + 2 + r() * (TV - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      return c;
    }
    /* boards along u: timber, each board its own shade, a dark joint between, the grain drawn with each */
    function wBoards(seed, base, bw = 32, wrapW = 512, joint = '#2a1c12') {
      const [c, x] = wCanvas(wrapW, 512), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = joint; x.fillRect(0, 0, wrapW, 512);
      for (let j = 0; j * bw < 512; j++) { let px = -r() * 200; const px0 = px;
        while (px < px0 + wrapW) { const L = Math.min(150 + r() * 260, px0 + wrapW - px), k = 0.86 + r() * 0.2, gr = [];
          for (let s = 0; s < 5; s++) gr.push([j * bw + 3 + r() * (bw - 6), (r() - 0.5) * 3, 0.08 + r() * 0.1]);
          for (const off of [0, wrapW, -wrapW]) { const qx = px + off;
            x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(qx + 1, j * bw + 1, L - 2, bw - 2);
            for (const [yy, dy, a] of gr) { x.strokeStyle = `rgba(40,24,12,${a})`; x.lineWidth = 1; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
          px += L; } }
      return c;
    }
    /* (build 7) A VENEER: furniture's wood, its grain running one way in long fine lines that wander a little, its colour
       drifting in broad bands, a few figure arcs (a crown cut), open pores; no boards and no joints (the first rooms wore
       the floor's boards on every cabinet: from his door the wardrobe's side read as a fence). Wraps both ways */
    function wVeneer(seed, base, wrap = 512) {
      const [c, x] = wCanvas(wrap, wrap), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, wrap, wrap);
      for (let i = 0; i < 9; i++) { const y0 = r() * wrap, h = 30 + r() * 90, k = 0.86 + r() * 0.22;
        x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.45)`; for (const off of [0, wrap, -wrap]) x.fillRect(0, y0 + off, wrap, h); }
      for (let j = 0; j < 170; j++) {
        const y0 = r() * wrap, a = 0.05 + r() * 0.12, amp = 1 + r() * 4, fr = (1 + ((r() * 3) | 0)) * 2 * Math.PI / wrap, ph = r() * 6.3;
        x.strokeStyle = `rgba(36,20,10,${a})`; x.lineWidth = 0.6 + r() * 1.1;
        for (const off of [0, wrap, -wrap]) { x.beginPath();
          for (let px = 0; px <= wrap; px += 8) { const py = y0 + off + amp * Math.sin(px * fr + ph); if (px) x.lineTo(px, py); else x.moveTo(px, py); }
          x.stroke(); }
      }
      for (let f = 0; f < 3; f++) { const cx = r() * wrap, cy = r() * wrap;
        for (let k = 0; k < 7; k++) { x.strokeStyle = `rgba(40,22,10,${0.06 + r() * 0.06})`; x.lineWidth = 1;
          for (const ox of [0, wrap, -wrap]) for (const oy of [0, wrap, -wrap]) { x.beginPath(); x.ellipse(cx + ox, cy + oy, 60 + k * 14, 12 + k * 6, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); } } }
      for (let q = 0; q < 1400; q++) { x.fillStyle = `rgba(20,10,4,${0.08 + r() * 0.1})`; x.fillRect(r() * wrap, r() * wrap, 1 + r() * 2, 1); }
      return c;
    }
    /* the same boards standing upright (a teak wall's) */
    function wBoardsUp(seed, base, bw) { const s = wBoards(seed, base, bw), [c, x] = wCanvas(512, 512); x.translate(256, 256); x.rotate(Math.PI / 2); x.drawImage(s, -256, -256); return c; }
    /* POLISHED CONCRETE: a grey screed, clouded where it was troweled, fine aggregate showing, two hairline cracks, scuffs */
    function wConcrete(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#8c8982'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 90, 0.06, 30, 120); wSpots(x, 512, 512, r, 220, 0.04, 4, 16);
      for (let i = 0; i < 5000; i++) { const v = 90 + r() * 90; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      /* two hairline cracks, wandering little from their line; the trowel's faint sweeps */
      for (let k = 0; k < 2; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(46,44,40,0.28)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 26; i++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      for (let i = 0; i < 18; i++) { x.strokeStyle = `rgba(255,255,250,${0.012 + r() * 0.018})`; x.lineWidth = 6 + r() * 10; x.beginPath(); const a = r() * 512, b = r() * 512; x.arc(a, b, 40 + r() * 80, r() * 6, r() * 6 + 0.8); x.stroke(); }
      return c;
    }
    /* OLD BRICK (the café's party wall, its plaster taken back to the brick): 230 x 76 mm bricks in stretcher bond, worn
       lime mortar, each brick its own red, a few soot-dark and a few pale, the last of an old whitewash in patches */
    function wBrick(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), CH = 512 / 14, BW = 512 / 5;
      /* the mortar: old lime, greyed and recessed (in its own shadow) */
      x.fillStyle = '#6e665a'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6000; i++) { const v = 80 + r() * 70; x.fillStyle = `rgba(${v},${v - 6},${v - 14},0.35)`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1); }
      const PAL = [[132, 64, 44], [118, 58, 42], [144, 82, 58], [104, 52, 40], [126, 74, 54], [96, 48, 38]];
      for (let j = 0; j < 14; j++) for (let i = -1; i <= 5; i++) {
        const ox = (j % 2) * BW / 2, kind = r(), k = 0.86 + r() * 0.22;
        const [R, G, Bl] = kind < 0.06 ? [70, 42, 34] : PAL[(r() * PAL.length) | 0];
        /* each brick a hand-made one: its edges a little off true, a corner or two knocked */
        const bx = i * BW + ox + 2 + r() * 1.5, by = j * CH + 2 + r() * 1.2, bw = BW - 4 - r() * 2.5, bh = CH - 4 - r() * 1.6;
        for (const wx of [0, 512]) { const X0 = bx - wx; if (X0 + bw < 0 || X0 > 512) continue;
          x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`;
          x.beginPath(); x.moveTo(X0 + (r() < 0.3 ? 3 : 0), by); x.lineTo(X0 + bw, by + (r() < 0.2 ? 2 : 0)); x.lineTo(X0 + bw - (r() < 0.3 ? 3 : 0), by + bh); x.lineTo(X0, by + bh - (r() < 0.2 ? 2 : 0)); x.closePath(); x.fill();
          /* its face: fired unevenly (a darker end, a lighter patch), pitted, a little lime left on it */
          const g = x.createLinearGradient(X0, 0, X0 + bw, 0); const e = r() < 0.5; g.addColorStop(0, `rgba(30,14,8,${e ? 0.22 : 0})`); g.addColorStop(1, `rgba(30,14,8,${e ? 0 : 0.18})`);
          x.fillStyle = g; x.fillRect(X0, by, bw, bh);
          for (let s2 = 0; s2 < 26; s2++) { x.fillStyle = `rgba(${r() < 0.6 ? '30,14,8' : '200,160,130'},${0.06 + r() * 0.12})`; x.fillRect(X0 + r() * bw, by + r() * bh, 1 + r() * 2.5, 1 + r() * 1.5); }
          if (r() < 0.12) { x.fillStyle = `rgba(214,206,190,${0.18 + r() * 0.2})`; x.fillRect(X0 + r() * bw * 0.6, by + r() * bh * 0.5, 6 + r() * 20, 3 + r() * 6); }
          x.strokeStyle = 'rgba(20,10,6,0.25)'; x.lineWidth = 1; x.strokeRect(X0 + 0.5, by + 0.5, bw - 1, bh - 1); }
      }
      return c;
    }
    /* RED QUARRY TILES (the five-foot way): 200 mm squares, terracotta, each its own, worn pale along the walking line,
       dark grout, chips at the corners */
    function wQuarry(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), T = 64;
      x.fillStyle = '#3e2a22'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.8 + r() * 0.3;
        x.fillStyle = `rgb(${(152 * k) | 0},${(72 * k) | 0},${(50 * k) | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
        for (let s = 0; s < 30; s++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,20,14' : '220,170,140'},${0.05 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 6), j * T + 2 + r() * (T - 6), 1 + r() * 3, 1 + r() * 3); }
        if (r() < 0.3) { x.fillStyle = '#4a3026'; x.beginPath(); x.moveTo(i * T + 2, j * T + 2); x.lineTo(i * T + 8 + r() * 6, j * T + 2); x.lineTo(i * T + 2, j * T + 8 + r() * 6); x.fill(); } }
      wSpots(x, 256, 256, r, 40, 0.06, 20, 60);
      return c;
    }
    /* asphalt, with its patches and its stones */
    function wAsphalt(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#34363a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i++) { const v = 30 + r() * 50; x.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 30, 0.05, 20, 70);
      return c;
    }
    /* a roller shutter's slats (painted steel, its paint rubbed back to grey along the slats' edges) */
    function wShutter(base, seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 256; j++) { const u = (j % 16) / 16, k = u < 0.12 ? 0.45 : 0.78 + 0.3 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '120,72,40' : '200,200,196'},${0.1 + r() * 0.2})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 4, 1 + r() * 2); }
      return c;
    }
    /* a folding steel gate's lattice (cut out of its picture: alpha) */
    function wGrille(seed) {
      const [c, x] = wCanvas(128, 256); x.clearRect(0, 0, 128, 256);
      x.strokeStyle = '#3a3c3e'; x.lineCap = 'butt';
      for (const px of [6, 64, 122]) { x.lineWidth = 7; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4;
      for (let y = -64; y < 320; y += 64) { x.beginPath(); x.moveTo(6, y); x.lineTo(64, y + 32); x.lineTo(122, y); x.moveTo(6, y + 64); x.lineTo(64, y + 32); x.lineTo(122, y + 64); x.stroke(); }
      return c;
    }
    /* a sign's board: its ground, its words (drawn into the world: art, v14.5; generic, never a real name: v9.3) */
    function wSignBoard(ground, ink, words, sub, seed, font = 'bold 54px Georgia, serif') {
      const [c, x] = wCanvas(512, 96), r = rng(seed);
      x.fillStyle = ground; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 30, 0.05, 6, 30);
      x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.fillText(words, 256, sub ? 40 : 50);
      if (sub) { x.font = 'bold 20px Arial, Helvetica, sans-serif'; x.fillText(sub, 256, 78); }
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 3; x.strokeRect(3, 3, 506, 90);
      return c;
    }
    /* a window's curtain, drawn from behind (lit: a room's lamp behind it) */
    function wCurtain(hex, seed) {
      const [c, x] = wCanvas(128, 128), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 128; i += 2) { const k = 0.6 + 0.4 * Math.abs(Math.sin(i / 128 * Math.PI * (5 + r() * 0.2))); x.fillStyle = `rgba(0,0,0,${0.45 * (1 - k)})`; x.fillRect(i, 0, 2, 128); }
      return c;
    }
    /* an air-conditioner's outdoor unit, its face: white casing, the round fan grille, its louvred side */
    function wACFace(seed) {
      const [c, x] = wCanvas(256, 192), r = rng(seed);
      x.fillStyle = '#d8d8d2'; x.fillRect(0, 0, 256, 192); wSpots(x, 256, 192, r, 40, 0.06, 6, 30);
      x.fillStyle = '#1c1d1e'; x.beginPath(); x.arc(96, 96, 78, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#a8a8a2'; x.lineWidth = 2; for (let q = 14; q < 80; q += 9) { x.beginPath(); x.arc(96, 96, q, 0, Math.PI * 2); x.stroke(); }
      for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(96, 96); x.lineTo(96 + 78 * Math.cos(a * Math.PI / 4), 96 + 78 * Math.sin(a * Math.PI / 4)); x.stroke(); }
      x.fillStyle = '#b8b8b2'; for (let y = 24; y < 170; y += 8) x.fillRect(190, y, 50, 3);
      const g = x.createLinearGradient(0, 120, 0, 192); g.addColorStop(0, 'rgba(70,60,40,0)'); g.addColorStop(1, 'rgba(70,60,40,0.3)'); x.fillStyle = g; x.fillRect(0, 120, 256, 72);
      return c;
    }
    /* a woven reed mat (Grandmaster Pho's floor): a two-over-two weave, the reeds pale gold, worn */
    function wReedMat(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const k = 0.82 + r() * 0.22, along = ((i >> 1) + (j >> 1)) % 2;
        x.fillStyle = `rgb(${(196 * k) | 0},${(164 * k) | 0},${(104 * k) | 0})`; x.fillRect(i * 8, j * 8, 8, 8);
        x.fillStyle = 'rgba(60,40,10,0.25)'; if (along) x.fillRect(i * 8, j * 8, 8, 1); else x.fillRect(i * 8, j * 8, 1, 8); }
      x.strokeStyle = 'rgba(120,30,24,0.8)'; x.lineWidth = 6; x.strokeRect(10, 10, 236, 236);
      return c;
    }
    /* a cushion's cloth: deep red, a gold band near its edge, a fine weave */
    function wCushion(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#6a1e1a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.05})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      x.strokeStyle = '#b8903a'; x.lineWidth = 10; x.strokeRect(22, 22, 212, 212); x.lineWidth = 2; x.strokeRect(36, 36, 184, 184);
      return c;
    }
    /* the lobby sofa's faux leather (an old provincial hotel's dark brown PU): a fine pebbled grain, each pebble lit from
       above and shaded under, soft creases where people have sat for years, paler worn patches; wraps with no seam, laid at
       half a metre a picture */
    function wLeather(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      wSpots(x, 256, 256, r, 70, 0.035, 12, 46);
      for (let i = 0; i < 2600; i++) { const px = r() * 256, py = r() * 256, q = 0.9 + r() * 1.8;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = px + ox, cy = py + oy;
          if (cx < -4 || cx > 260 || cy < -4 || cy > 260) continue;
          x.fillStyle = 'rgba(0,0,0,0.16)'; x.beginPath(); x.ellipse(cx, cy + 0.7, q, q * 0.8, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,236,210,0.07)'; x.beginPath(); x.ellipse(cx, cy - 0.6, q * 0.7, q * 0.5, 0, 0, Math.PI * 2); x.fill(); } }
      for (let i = 0; i < 16; i++) { const x0 = 24 + r() * 208, y0 = 24 + r() * 208, a = r() * Math.PI, L = 18 + r() * 46;
        const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, mx = (x0 + x1) / 2 + (r() - 0.5) * 16, my = (y0 + y1) / 2 + (r() - 0.5) * 16;
        x.lineCap = 'round'; x.lineWidth = 1.2 + r() * 1.4; x.strokeStyle = `rgba(0,0,0,${0.10 + r() * 0.08})`;
        x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo(mx, my, x1, y1); x.stroke();
        x.lineWidth = 0.8; x.strokeStyle = 'rgba(255,230,200,0.06)';
        x.beginPath(); x.moveTo(x0, y0 - 1.2); x.quadraticCurveTo(mx, my - 1.2, x1, y1 - 1.2); x.stroke(); }
      return c;
    }
    /* a radial pool of light, a soft-edged rectangle, a glow: pictures of light, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.clearRect(0, 0, 64, 128);
      x.filter = 'blur(4px)'; x.fillStyle = '#ffffff'; x.fillRect(8, 8, 48, 112); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();
    /* (R153's review, 23 Dec 2026) A STREET LAMP'S HALO in the night's haze: a small bright heart, then a fall that has come to nothing well before the picture's own rim. On glowTex, a straight
       slope to its rim, every lamp of the street stood in a grey disc with an edge. Its last step is broken up with a seeded noise: eight bits of so soft a slope show as rings */
    const haloTex = (() => { const N = 128, [c, x] = wCanvas(N, N), im = x.createImageData(N, N), R = rng(55610 + 7);
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const r = Math.min(1, Math.hypot(i + 0.5 - N / 2, j + 0.5 - N / 2) / (N / 2)), k = 0.78 * Math.exp(-r * r / 0.0068) + 0.30 * Math.exp(-r / 0.135), e = 1 - r;
          const o = (j * N + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.max(0, Math.min(255, 255 * k * Math.min(1, e * e * 6) + R() - 0.5)); }
      x.putImageData(im, 0, 0); return tex(done(THREE, c, false)); })();

    /* brushed steel: fine vertical strokes, a soft sheen across it, a few fingerprints at hand height */
    function wBrushed(seed, base = 168) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 900; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * 256, r() * 512, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.06)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 512);
      for (let i = 0; i < 10; i++) { x.fillStyle = `rgba(90,90,90,${0.04 + r() * 0.05})`; x.beginPath(); x.ellipse(r() * 256, 180 + r() * 140, 6 + r() * 8, 9 + r() * 8, r() * 3, 0, Math.PI * 2); x.fill(); }
      return c;
    }
    /* a door's brass number plate: the number engraved, a little worn at its edges */
    function wPlate(text, seed) {
      const [c, x] = wCanvas(128, 64), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#c9a659'); g.addColorStop(0.5, '#a88536'); g.addColorStop(1, '#8a6a28');
      x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 18, 0.06, 3, 12);
      x.strokeStyle = 'rgba(60,40,10,0.7)'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 56);
      x.fillStyle = '#3a2a0e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 40px Georgia, serif'; x.fillText(text, 64, 34);
      x.fillStyle = 'rgba(255,240,200,0.25)'; x.fillText(text, 63, 33);
      return c;
    }
    /* (R85 and R89, 22 Dec 2026) a key card's paper folder: the hotel's dark green with a gilt line, WELCOME, and the room's number written in by hand in its white box */
    function wKeyFolder(no, seed) {
      const [c, x] = wCanvas(512, 768), r = rng(seed), g = x.createLinearGradient(0, 0, 512, 768); g.addColorStop(0, '#1d4436'); g.addColorStop(0.55, '#173a2d'); g.addColorStop(1, '#102b21'); x.fillStyle = g; x.fillRect(0, 0, 512, 768);
      for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + r() * 0.03})`; x.fillRect(r() * 512, r() * 768, 1 + r() * 3, 1); }
      x.strokeStyle = '#c9a24c'; x.lineWidth = 5; x.strokeRect(26, 26, 460, 716); x.lineWidth = 1.5; x.strokeRect(37, 37, 438, 694);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#dcb766'; x.font = '600 50px Georgia, "Times New Roman", serif'; x.fillText('WELCOME', 256, 196);
      x.fillRect(150, 238, 212, 3); x.font = '26px Georgia, "Times New Roman", serif'; x.fillText('YOUR KEY CARD', 256, 274);
      x.beginPath(); for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.42; x.moveTo(256, 140); x.quadraticCurveTo(256 + Math.sin(a - 0.24) * 40, 140 - Math.cos(a - 0.24) * 40, 256 + Math.sin(a) * 62, 140 - Math.cos(a) * 62); x.quadraticCurveTo(256 + Math.sin(a + 0.24) * 40, 140 - Math.cos(a + 0.24) * 40, 256, 140); } x.fill();
      x.fillStyle = '#f3efe4'; x.fillRect(84, 392, 344, 236); x.fillStyle = '#6b6350'; x.font = '24px Georgia, "Times New Roman", serif'; x.textAlign = 'left'; x.fillText('ROOM', 104, 420);
      x.strokeStyle = '#1b2a63'; x.lineWidth = 13; x.lineCap = 'round'; x.lineJoin = 'round';
      const D = { 9: [['M', 0.8, 0.28], ['C', 0.75, 0.02, 0.18, 0.02, 0.2, 0.33], ['C', 0.22, 0.58, 0.7, 0.56, 0.8, 0.28], ['L', 0.7, 1.0]], 1: [['M', 0.34, 0.2], ['L', 0.56, 0.02], ['L', 0.5, 1.0]],
        4: [['M', 0.62, 0.0], ['L', 0.14, 0.64], ['L', 0.92, 0.6], ['M', 0.7, 0.34], ['L', 0.62, 1.0]], 6: [['M', 0.76, 0.02], ['C', 0.3, 0.2, 0.13, 0.6, 0.2, 0.8], ['C', 0.27, 1.05, 0.82, 1.0, 0.8, 0.74], ['C', 0.78, 0.48, 0.3, 0.5, 0.2, 0.76]] };
      String(no).split('').forEach((ch, i) => { const w = 84, h = 142, ox = 118 + i * 98 + (r() - 0.5) * 8, oy = 454 + (r() - 0.5) * 10; x.beginPath(); for (const q of D[ch]) { const v = q.slice(1).map((u, j) => (j % 2 ? oy + u * h : ox + u * w - (q[j + 2] || 0) * 0)); if (q[0] === 'M') x.moveTo(v[0], v[1]); else if (q[0] === 'L') x.lineTo(v[0], v[1]); else x.bezierCurveTo(v[0], v[1], v[2], v[3], v[4], v[5]); } x.stroke(); });
      return c;
    }
    /* (25 Dec 2026) THE KEY CABINET'S PICTURES. The back of a pigeonhole, 185 by 153 mm: old veneer in the shade of its own four boards, darkest under the shelf above. And one sheet of what hangs and lies in it: thirty brass number plates (901 to 930, a stencil's strokes, no phone's font), three envelopes, a key on its fob */
    function wKeyHole() {
      const [c, x] = wCanvas(128, 106), r = rng(55641); x.fillStyle = '#6b4529'; x.fillRect(0, 0, 128, 106);
      for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(${r() < 0.4 ? '120,80,48' : '20,10,5'},${0.05 + r() * 0.08})`; x.fillRect(0, r() * 106, 128, 0.6 + r() * 1.6); }
      let g = x.createLinearGradient(0, 0, 0, 106); g.addColorStop(0, 'rgba(0,0,0,0.80)'); g.addColorStop(0.45, 'rgba(0,0,0,0.40)'); g.addColorStop(1, 'rgba(0,0,0,0.22)'); x.fillStyle = g; x.fillRect(0, 0, 128, 106);
      g = x.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(0.2, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); x.fillStyle = g; x.fillRect(0, 0, 128, 106); return c; }
    function wKeyPost(seed) {
      const W = 768, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed), SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
      const digit = (d, ox, oy, w, h) => { const P = { a: [0, 0, 1, 0], b: [1, 0, 1, 0.5], c: [1, 0.5, 1, 1], d: [0, 1, 1, 1], e: [0, 0.5, 0, 1], f: [0, 0, 0, 0.5], g: [0, 0.5, 1, 0.5] }; x.beginPath(); for (const s of SEG[d]) { const q = P[s]; x.moveTo(ox + q[0] * w, oy + q[1] * h); x.lineTo(ox + q[2] * w, oy + q[3] * h); } x.stroke(); };
      for (let n = 0; n < 30; n++) { const X = (n % 6) * 128, Y = Math.floor(n / 6) * 51.2, g = x.createLinearGradient(0, Y, 0, Y + 51); g.addColorStop(0, '#d9b566'); g.addColorStop(0.5, '#a9843c'); g.addColorStop(1, '#7c5c26'); x.fillStyle = '#3a2412'; x.fillRect(X, Y, 128, 52); x.fillStyle = g; x.fillRect(X + 4, Y + 4, 120, 43);
        x.strokeStyle = 'rgba(48,30,10,0.92)'; x.lineWidth = 5; x.lineCap = 'round'; const s = String(901 + n); for (let i = 0; i < 3; i++) digit(s[i], X + 32 + i * 24, Y + 14, 13, 22); x.fillStyle = '#4a3212'; for (const q of [13, 115]) { x.beginPath(); x.arc(X + q, Y + 25.5, 3.4, 0, 7); x.fill(); } }
      const env = (X, Y, w, h, base, kind) => { x.fillStyle = base; x.fillRect(X, Y, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,250,238' : '70,52,30'},${0.02 + r() * 0.04})`; x.fillRect(X + r() * w, Y + r() * h, 1 + r() * 5, 1); }
        const g = x.createLinearGradient(X, Y, X, Y + h); g.addColorStop(0, 'rgba(0,0,0,0.34)'); g.addColorStop(0.3, 'rgba(0,0,0,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.05)'); x.fillStyle = g; x.fillRect(X, Y, w, h); x.strokeStyle = 'rgba(60,44,26,0.55)'; x.lineWidth = 3; x.strokeRect(X + 1.5, Y + 1.5, w - 3, h - 3);
        if (kind === 1) { x.strokeStyle = 'rgba(70,52,30,0.55)'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(X + 3, Y + 4); x.lineTo(X + w * 0.5, Y + h * 0.52); x.lineTo(X + w - 3, Y + 4); x.stroke(); x.strokeStyle = 'rgba(70,52,30,0.28)'; x.beginPath(); x.moveTo(X + 3, Y + h - 4); x.lineTo(X + w * 0.40, Y + h * 0.46); x.moveTo(X + w - 3, Y + h - 4); x.lineTo(X + w * 0.60, Y + h * 0.46); x.stroke(); }
        else { x.fillStyle = '#23483a'; x.beginPath(); for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.42, bx = X + 52, by = Y + 66; x.moveTo(bx, by); x.quadraticCurveTo(bx + Math.sin(a - 0.24) * 24, by - Math.cos(a - 0.24) * 24, bx + Math.sin(a) * 38, by - Math.cos(a) * 38); x.quadraticCurveTo(bx + Math.sin(a + 0.24) * 24, by - Math.cos(a + 0.24) * 24, bx, by); } x.fill();
          x.fillStyle = '#9c3a2c'; x.fillRect(X + w - 84, Y + 24, 54, 66); x.strokeStyle = 'rgba(245,238,220,0.85)'; x.lineWidth = 3; x.strokeRect(X + w - 79, Y + 29, 44, 56); x.strokeStyle = 'rgba(30,36,82,0.85)'; x.lineWidth = 4; x.lineCap = 'round';
          for (let l = 0; l < 3; l++) { x.beginPath(); let px = X + w * 0.34, py = Y + h * (0.50 + l * 0.13); x.moveTo(px, py); const e = X + w * (0.84 - 0.12 * l); while (px < e) { px += 7 + r() * 9; x.lineTo(px, py + (r() - 0.5) * 13); if (r() < 0.16) { px += 15; x.moveTo(px, py); } } x.stroke(); } } };
      env(0, 256, 384, 384, '#d8cdb4', 0); env(384, 256, 384, 384, '#c9b48e', 1); env(0, 640, 384, 384, '#dfd9ca', 2);
      /* the key: a ring, a stem with two teeth, and its fob, a brass drop */
      { const X = 384, w = 169, mx = X + w / 2; x.strokeStyle = '#8c6d33'; x.fillStyle = '#b08c43'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.arc(mx, 676, 20, 0, 7); x.stroke(); x.lineWidth = 13; x.beginPath(); x.moveTo(mx - 16, 700); x.lineTo(mx - 30, 826); x.stroke(); x.lineWidth = 9; x.beginPath(); x.moveTo(mx - 28, 812); x.lineTo(mx - 6, 815); x.moveTo(mx - 26, 788); x.lineTo(mx - 8, 790); x.stroke();
        x.lineWidth = 5; x.beginPath(); x.moveTo(mx + 14, 696); x.lineTo(mx + 26, 760); x.stroke(); const g = x.createLinearGradient(mx, 0, mx + 58, 0); g.addColorStop(0, '#e2c27a'); g.addColorStop(0.5, '#b08c43'); g.addColorStop(1, '#6f5223'); x.fillStyle = g; x.beginPath(); x.moveTo(mx + 26, 752); x.bezierCurveTo(mx + 66, 830, mx + 66, 930, mx + 28, 948); x.bezierCurveTo(mx - 8, 930, mx - 4, 830, mx + 26, 752); x.fill(); }
      return c; }
    function wSoftShade() { const [c, x] = wCanvas(128, 128); x.shadowColor = 'rgba(0,0,0,1)'; x.shadowBlur = 20; x.shadowOffsetX = 400; x.fillStyle = '#000'; x.fillRect(26 - 400, 26, 76, 76); return c; }
    /* the fire stairs' sign: a green panel, a white running figure and its door, the words generic */
    /* (build 17) THE HOTEL'S TOWER FACE at night: `floors` of `bays` over the porch, drawn here (simple enough: R13 of e5c1):
       weathered dark concrete with its streaks, each bay a window in its dark frame and mullion, lit warm behind curtains
       drawn part way (about `lit` of them; a few cool white), or dark glass with the street's orange low in it; an air
       conditioner under some; the floors' spandrels a little lighter, the fins between the bays darker. Drawn with no light
       of the world's (a night face shows its own) */
    /* (build 21) THE LOBBY'S RUG: 3.1 by 2.4 m in one picture (1024 by 792): a deep red field, a dark outer band, a gold border
       of small lozenges between two thin lines, a lozenge medallion in gold and indigo with its corners in quarter, the weave's
       fine rows, a little wear down the middle where people walk */
    function wRug(seed) {
      const W = 1024, H = 792, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#5c1614'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#2a0c0c'; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26); x.fillRect(0, 0, 26, H); x.fillRect(W - 26, 0, 26, H);
      x.fillStyle = '#a8803e'; for (const [a, b] of [[34, 86], [W - 86, W - 34]]) { x.fillRect(a, 34, b - a, H - 68); }
      for (const [a, b] of [[34, 86], [H - 86, H - 34]]) x.fillRect(34, a, W - 68, b - a);
      x.fillStyle = '#5c1614'; x.fillRect(86, 86, W - 172, H - 172);
      const loz = (cx, cy, w, h, f) => { x.fillStyle = f; x.beginPath(); x.moveTo(cx, cy - h); x.lineTo(cx + w, cy); x.lineTo(cx, cy + h); x.lineTo(cx - w, cy); x.closePath(); x.fill(); };
      for (let i = 60; i < W - 40; i += 32) { loz(i, 60, 11, 16, '#5c1614'); loz(i, H - 60, 11, 16, '#5c1614'); }
      for (let j = 92; j < H - 70; j += 32) { loz(60, j, 16, 11, '#5c1614'); loz(W - 60, j, 16, 11, '#5c1614'); }
      x.strokeStyle = '#c69a52'; x.lineWidth = 4; x.strokeRect(100, 100, W - 200, H - 200); x.lineWidth = 2; x.strokeRect(112, 112, W - 224, H - 224);
      loz(W / 2, H / 2, 250, 200, '#a8803e'); loz(W / 2, H / 2, 226, 178, '#2a1e3c'); loz(W / 2, H / 2, 190, 148, '#7a1e1a');
      loz(W / 2, H / 2, 120, 92, '#a8803e'); loz(W / 2, H / 2, 96, 72, '#2a1e3c'); loz(W / 2, H / 2, 44, 34, '#c69a52');
      for (const [cx, cy] of [[112, 112], [W - 112, 112], [112, H - 112], [W - 112, H - 112]]) { loz(cx, cy, 120, 96, '#a8803e'); loz(cx, cy, 98, 78, '#2a1e3c'); loz(cx, cy, 64, 50, '#7a1e1a'); }
      x.fillStyle = '#5c1614'; x.fillRect(0, 0, W, 86); x.fillRect(0, H - 86, W, 86); x.fillRect(0, 0, 86, H); x.fillRect(W - 86, 0, 86, H);
      x.fillStyle = '#2a0c0c'; x.fillRect(0, 0, W, 26); x.fillRect(0, H - 26, W, 26); x.fillRect(0, 0, 26, H); x.fillRect(W - 26, 0, 26, H);
      x.fillStyle = '#a8803e'; x.fillRect(34, 34, W - 68, 52); x.fillRect(34, H - 86, W - 68, 52); x.fillRect(34, 34, 52, H - 68); x.fillRect(W - 86, 34, 52, H - 68);
      for (let i = 60; i < W - 40; i += 32) { loz(i, 60, 11, 16, '#5c1614'); loz(i, H - 60, 11, 16, '#5c1614'); }
      for (let j = 92; j < H - 70; j += 32) { loz(60, j, 16, 11, '#5c1614'); loz(W - 60, j, 16, 11, '#5c1614'); }
      for (let y = 0; y < H; y += 3) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`; x.fillRect(0, y, W, 1); }
      for (let i = 0; i < 9000; i++) { x.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,230,200,0.05)'; x.fillRect(r() * W, r() * H, 1 + r() * 2, 1); }
      const g = x.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 380); g.addColorStop(0, 'rgba(210,190,170,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      return c;
    }
    /* (build 24, R10 of the plan) THE STREET'S SHOPHOUSES' OWN SURFACES, drawn here to the reference picture's look
       (props/PROMPTS.txt 12): the old concrete's plaster (one near-white sheet that tiles, each unit's paint its colour), the
       black streaks the rain leaves under every sill and ledge, the windows (dark glass, curtains lit warm, a strip light's
       room, louvred glass, old shutters) in their aluminium frames, the steel grilles in front of them, the air
       conditioners' fronts, the roller shutters' slats, the folding gate's bars, the awnings' canvas */
    function wPlaster(seed) {
      const R = rng(seed), S = 1024, [c, x] = wCanvas(S, S);
      x.fillStyle = '#ebe7df'; x.fillRect(0, 0, S, S);
      const wrap = (fn) => { for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) fn(ox, oy); };
      for (let i = 0; i < 110; i++) { const cx = R() * S, cy = R() * S, r = 30 + R() * 160, dark = R() < 0.6, a = 0.03 + R() * 0.07;
        wrap((ox, oy) => { const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, r);
          g.addColorStop(0, dark ? `rgba(70,62,52,${a})` : `rgba(255,252,244,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx + ox - r, cy + oy - r, r * 2, r * 2); }); }
      for (let i = 0; i < 6; i++) { const cx = R() * S, cy = R() * S, n = 26 + (R() * 12 | 0), rr = 18 + R() * 46, pts = [];
        for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, q = rr * (0.55 + R() * 0.5) * (k % 3 ? 1 : 0.7 + R() * 0.25); pts.push([Math.cos(a) * q, Math.sin(a) * q * (0.6 + R() * 0.3)]); }
        wrap((ox, oy) => { x.beginPath(); pts.forEach(([px, py], k) => k ? x.lineTo(cx + ox + px, cy + oy + py) : x.moveTo(cx + ox + px, cy + oy + py)); x.closePath();
          x.fillStyle = 'rgba(200,196,188,0.3)'; x.fill(); x.strokeStyle = 'rgba(252,248,240,0.22)'; x.lineWidth = 1; x.stroke(); }); }
      for (let i = 0; i < 26; i++) { let px = R() * S; const w = 4 + R() * 26, len = S * (0.15 + R() * 0.5), y0 = R() * S, a = 0.03 + R() * 0.06;
        for (let y = 0; y < len; y += 6) { px += (R() - 0.5) * 2; const k = 1 - y / len; wrap((ox, oy) => { x.fillStyle = `rgba(60,52,44,${(a * k).toFixed(3)})`; x.fillRect(px + ox - w / 2, y0 + y + oy, w, 6); }); } }
      x.lineCap = 'round';
      for (let i = 0; i < 14; i++) { let px = R() * S, py = R() * S; const a0 = R() * Math.PI * 2; x.strokeStyle = `rgba(60,52,44,${0.12 + R() * 0.18})`; x.lineWidth = 0.6 + R() * 0.8;
        x.beginPath(); x.moveTo(px, py); for (let s = 0; s < 14; s++) { const a = a0 + (R() - 0.5) * 1.1; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      const d = x.getImageData(0, 0, S, S); for (let i = 0; i < d.data.length; i += 4) { const n = (R() - 0.5) * 16; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; }
      x.putImageData(d, 0, 0); return c;
    }
    function wStreaks(seed) {
      const R = rng(seed), W = 256, H = 512, [c, x] = wCanvas(W, H);
      for (let i = 0; i < 26; i++) { let px = R() * W; const w = 3 + R() * 16, len = (0.2 + R() * 0.8) * H, a = 0.1 + R() * 0.38;
        for (let y = 0; y < len; y += 4) { px += (R() - 0.5) * 1.6; const k = 1 - y / len; x.fillStyle = `rgba(26,22,18,${(a * k * k).toFixed(3)})`; x.fillRect(px - w / 2, y, w, 4); } }
      const g = x.createLinearGradient(0, 0, 0, 40); g.addColorStop(0, 'rgba(26,22,18,0.55)'); g.addColorStop(1, 'rgba(26,22,18,0)'); x.fillStyle = g; x.fillRect(0, 0, W, 40);
      return c;
    }
    /* the windows' atlas: 2 across, 4 down, each 512 x 256 (a window band 2:1), its aluminium frame on it:
       0 dark glass, 1 dark with curtains, 2 curtains lit warm, 3 a strip light's room, 4 louvres dark, 5 louvres lit, 6 a
       lamp-lit room's wall, 7 old wooden shutters closed */
    const WINCELL = (i) => [(i % 2) * 0.5, (i >> 1) * 0.25, (i % 2) * 0.5 + 0.5, (i >> 1) * 0.25 + 0.25];
    function wWindows(seed) {
      const R = rng(seed), [c, x] = wCanvas(1024, 1024);
      const frame = (ox, oy, panes) => { x.strokeStyle = '#9a9c9c'; x.lineWidth = 10; x.strokeRect(ox + 5, oy + 5, 502, 246);
        x.lineWidth = 7; for (let k = 1; k < panes; k++) { const px = ox + k * 512 / panes; x.beginPath(); x.moveTo(px, oy + 6); x.lineTo(px, oy + 250); x.stroke(); }
        x.beginPath(); x.moveTo(ox + 6, oy + 70); x.lineTo(ox + 506, oy + 70); x.stroke();
        x.strokeStyle = 'rgba(255,255,255,0.18)'; x.lineWidth = 2; x.strokeRect(ox + 9, oy + 9, 494, 238); };
      const glass = (ox, oy, top, bot) => { const g = x.createLinearGradient(0, oy, 0, oy + 256); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(ox, oy, 512, 256); };
      const reflect = (ox, oy, k) => { for (let i = 0; i < 5; i++) { const px = ox + R() * 512; x.fillStyle = `rgba(190,170,150,${(0.03 + R() * 0.05) * k})`; x.beginPath(); x.moveTo(px, oy); x.lineTo(px + 60, oy); x.lineTo(px - 40, oy + 256); x.lineTo(px - 100, oy + 256); x.fill(); } };
      const curtains = (ox, oy, col, lit) => { for (let px = 0; px < 512; px += 14) { const k = 0.75 + 0.25 * Math.sin(px * 0.45 + R()); x.fillStyle = `rgba(${col.map(v => Math.round(v * k)).join(',')},1)`; x.fillRect(ox + px, oy, 14, 256); }
        if (lit) { const g = x.createRadialGradient(ox + 256, oy + 150, 10, ox + 256, oy + 150, 300); g.addColorStop(0, 'rgba(255,230,170,0.5)'); g.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = g; x.fillRect(ox, oy, 512, 256); } };
      let ox = 0, oy = 0;
      glass(ox, oy, '#20262e', '#0c0f14'); reflect(ox, oy, 1); frame(ox, oy, 4);
      ox = 512; glass(ox, oy, '#1a1c20', '#0c0d10'); curtains(ox, oy, [42, 38, 40], false); reflect(ox, oy, 0.7); frame(ox, oy, 2);
      ox = 0; oy = 256; curtains(ox, oy, [236, 186, 110], true); frame(ox, oy, 2);
      ox = 512; glass(ox, oy, '#dce8f0', '#9cb0bc'); x.fillStyle = '#f4fbff'; x.fillRect(ox + 120, oy + 26, 280, 10);
      x.fillStyle = 'rgba(40,52,60,0.75)'; x.fillRect(ox + 40, oy + 120, 150, 136); x.fillRect(ox + 330, oy + 150, 26, 80); x.fillRect(ox + 300, oy + 140, 90, 12); frame(ox, oy, 3);
      ox = 0; oy = 512; glass(ox, oy, '#1e2228', '#0e1014'); for (let y = 14; y < 256; y += 22) { x.fillStyle = 'rgba(170,176,180,0.22)'; x.fillRect(ox + 8, oy + y, 496, 3); } frame(ox, oy, 2);
      ox = 512; glass(ox, oy, '#e8b878', '#a8703c'); for (let y = 14; y < 256; y += 22) { x.fillStyle = 'rgba(90,50,20,0.35)'; x.fillRect(ox + 8, oy + y, 496, 4); } frame(ox, oy, 2);
      ox = 0; oy = 768; glass(ox, oy, '#e6c690', '#b88a52'); x.fillStyle = 'rgba(70,46,26,0.8)'; x.fillRect(ox + 300, oy + 60, 90, 70);
      x.fillStyle = 'rgba(240,226,196,0.9)'; x.fillRect(ox + 308, oy + 68, 74, 54); x.fillStyle = 'rgba(60,44,30,0.7)'; x.beginPath(); x.arc(ox + 120, oy + 110, 46, 0, Math.PI * 2); x.fill(); frame(ox, oy, 2);
      ox = 512; x.fillStyle = '#3e5a52'; x.fillRect(ox, oy, 512, 256); for (let px = 0; px < 512; px += 64) { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(ox + px, oy, 4, 256);
        for (let y = 10; y < 256; y += 16) { x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(ox + px + 8, oy + y, 48, 5); } }
      for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(200,190,170,${0.05 + R() * 0.1})`; x.fillRect(ox + R() * 512, oy + R() * 256, 4 + R() * 30, 2 + R() * 6); }
      x.strokeStyle = '#5a5246'; x.lineWidth = 10; x.strokeRect(ox + 5, oy + 5, 502, 246);
      return c;
    }
    /* the grilles: 2 across, 4 down, 512 x 256 each, the bars with their alpha: 0 squares with a diamond in each (white),
       1 the same rusted, 2 bars with a sunburst (white), 3 a plain grid (green), 4 a dense diamond lattice (grey), 5 bars
       with a mid rail (rust), 6 squares (white), 7 diamonds (green) */
    function wGrilles() {
      const [c, x] = wCanvas(1024, 1024);
      const cols = ['#e6e4dc', '#6e4c34', '#e6e4dc', '#2f4a3c', '#8c8c88', '#6e4c34', '#e6e4dc', '#2f4a3c'];
      x.lineCap = 'square';
      for (let i = 0; i < 8; i++) { const ox = (i % 2) * 512, oy = (i >> 1) * 256, kind = [0, 0, 1, 2, 3, 4, 2, 3][i];
        x.save(); x.beginPath(); x.rect(ox, oy, 512, 256); x.clip(); x.strokeStyle = cols[i]; x.lineWidth = 6;
        x.strokeRect(ox + 4, oy + 4, 504, 248);
        if (kind === 0 || kind === 2) { const s = kind === 0 ? 64 : 42; x.lineWidth = 5; for (let px = s; px < 512; px += s) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          for (let py = s; py < 256; py += s) { x.beginPath(); x.moveTo(ox, oy + py); x.lineTo(ox + 512, oy + py); x.stroke(); }
          if (kind === 0) { x.lineWidth = 3.5; for (let px = 0; px < 512; px += s) for (let py = 0; py < 256; py += s) { x.beginPath(); x.moveTo(ox + px + s / 2, oy + py + 8); x.lineTo(ox + px + s - 8, oy + py + s / 2);
            x.lineTo(ox + px + s / 2, oy + py + s - 8); x.lineTo(ox + px + 8, oy + py + s / 2); x.closePath(); x.stroke(); } } }
        else if (kind === 1) { x.lineWidth = 5; for (let px = 26; px < 512; px += 26) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          x.lineWidth = 4; for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; x.beginPath(); x.moveTo(ox + 256, oy + 250); x.lineTo(ox + 256 + Math.cos(a) * 220, oy + 250 + Math.sin(a) * 220); x.stroke(); }
          x.beginPath(); x.arc(ox + 256, oy + 250, 90, Math.PI, 0); x.stroke(); }
        else if (kind === 3) { x.lineWidth = 4; for (let k = -16; k < 32; k++) { x.beginPath(); x.moveTo(ox + k * 32, oy); x.lineTo(ox + k * 32 + 256, oy + 256); x.stroke(); x.beginPath(); x.moveTo(ox + k * 32 + 256, oy); x.lineTo(ox + k * 32, oy + 256); x.stroke(); } }
        else { x.lineWidth = 6; for (let px = 32; px < 512; px += 32) { x.beginPath(); x.moveTo(ox + px, oy); x.lineTo(ox + px, oy + 256); x.stroke(); }
          x.lineWidth = 7; x.beginPath(); x.moveTo(ox, oy + 128); x.lineTo(ox + 512, oy + 128); x.stroke(); }
        x.restore(); }
      return c;
    }
    function wACFront(seed) {
      const R = rng(seed), [c, x] = wCanvas(256, 176);
      x.fillStyle = '#d6d4cc'; x.fillRect(0, 0, 256, 176);
      x.fillStyle = '#26282a'; x.beginPath(); x.arc(96, 88, 70, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#b8b6ae'; x.lineWidth = 3; for (let r = 14; r < 72; r += 10) { x.beginPath(); x.arc(96, 88, r, 0, Math.PI * 2); x.stroke(); }
      x.lineWidth = 2.5; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; x.beginPath(); x.moveTo(96, 88); x.lineTo(96 + Math.cos(a) * 70, 88 + Math.sin(a) * 70); x.stroke(); }
      x.fillStyle = '#9c9a92'; for (let y = 22; y < 160; y += 10) x.fillRect(182, y, 58, 4);
      for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(60,50,40,${0.05 + R() * 0.12})`; x.fillRect(R() * 256, R() * 176, 2 + R() * 10, 2 + R() * 30); }
      const g = x.createLinearGradient(0, 120, 0, 176); g.addColorStop(0, 'rgba(70,58,44,0)'); g.addColorStop(1, 'rgba(70,58,44,0.45)'); x.fillStyle = g; x.fillRect(0, 120, 256, 56);
      return c;
    }
    function wRoller(seed) {
      const R = rng(seed), [c, x] = wCanvas(256, 256);
      for (let y = 0; y < 256; y += 16) { const g = x.createLinearGradient(0, y, 0, y + 16); g.addColorStop(0, '#d8d8d4'); g.addColorStop(0.45, '#f4f4f0'); g.addColorStop(0.7, '#9a9a96'); g.addColorStop(1, '#6a6a66');
        x.fillStyle = g; x.fillRect(0, y, 256, 16); }
      for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(50,40,30,${0.04 + R() * 0.1})`; x.fillRect(R() * 256, R() * 256, 1 + R() * 4, 6 + R() * 60); }
      return c;
    }
    function wGate() {
      const [c, x] = wCanvas(256, 256);
      x.strokeStyle = '#a8aeaa'; x.lineWidth = 7; for (let px = 16; px < 256; px += 32) { x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4; for (let px = 16; px < 256; px += 32) for (let py = 0; py < 256; py += 64) { x.beginPath(); x.moveTo(px, py); x.lineTo(px + 32, py + 64); x.stroke(); x.beginPath(); x.moveTo(px + 32, py); x.lineTo(px, py + 64); x.stroke(); }
      return c;
    }
    function wAwning(a, b) {
      const [c, x] = wCanvas(256, 128);
      for (let px = 0; px < 256; px += 32) { x.fillStyle = (px / 32) % 2 ? a : b; x.fillRect(px, 0, 32, 128); }
      const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 128);
      for (let i = 0; i < 24; i++) { x.fillStyle = `rgba(40,30,20,${0.05 + (i % 5) * 0.02})`; x.fillRect((i * 53) % 256, (i * 29) % 128, 3, 20 + (i % 7) * 8); }
      return c;
    }
    /* A LAMPSHADE'S LINEN (CP5.1's pictures: the bedside shades were a plain cream cone, closed on top): an off-white weave,
       its threads each way with their slubs, the binding darker at both rims, one seam; wrapped once round the shade (u round
       it, v down it). Lit from inside, the same picture is its glow (emissiveMap), so the weave shows as a real shade's does */
    function wLinen() {
      const R = rng(55310), W = 1024, H = 256, [c, x] = wCanvas(W, H);
      x.fillStyle = '#efe3c9'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < W; i += 2) { const k = 0.05 + R() * 0.07; x.fillStyle = 'rgba(120,100,70,' + k.toFixed(3) + ')'; x.fillRect(i, 0, 1, H); }
      for (let j = 0; j < H; j += 2) { const k = 0.04 + R() * 0.06; x.fillStyle = 'rgba(255,250,235,' + k.toFixed(3) + ')'; x.fillRect(0, j, W, 1); }
      for (let i = 0; i < 900; i++) { const sx = R() * W, sy = R() * H, L = 4 + R() * 18;
        x.fillStyle = R() < 0.5 ? 'rgba(140,118,84,0.16)' : 'rgba(255,252,240,0.18)'; if (R() < 0.5) x.fillRect(sx, sy, L, 1); else x.fillRect(sx, sy, 1, L * 0.5); }
      const gb = (y0, y1, a) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(150,120,80,' + a + ')'); g.addColorStop(1, 'rgba(150,120,80,0)'); x.fillStyle = g; x.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
      x.fillStyle = 'rgba(170,140,95,0.55)'; x.fillRect(0, 0, W, 7); x.fillRect(0, H - 7, W, 7);
      gb(7, 20, 0.18); gb(H - 7, H - 20, 0.18);
      x.fillStyle = 'rgba(150,125,90,0.35)'; x.fillRect(W * 0.62, 0, 2, H); x.fillStyle = 'rgba(255,250,235,0.25)'; x.fillRect(W * 0.62 + 2, 0, 1, H);
      return c; }
    function wKerbRed() { const [c, x] = wCanvas(256, 32); x.fillStyle = '#d6d2c8'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#9a2a24'; x.fillRect(128, 0, 128, 32);
      x.fillStyle = 'rgba(0,0,0,0.2)'; for (let i = 0; i < 40; i++) x.fillRect((i * 37) % 256, (i * 13) % 32, 6, 2); return c; }
    /* (build 17) one long side of a train car at night: its body grey in the street's light, a stripe, two doors and its
       windows lit cool white, nearly empty (a seat's back here and there); drawn here */
    function wTrainSide(seed) {
      const R = rng(seed), W = 1024, H = 160, [c, x] = wCanvas(W, H);
      const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a3d42'); gr.addColorStop(1, '#62656c'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1c4a86'; x.fillRect(0, H * 0.72, W, H * 0.07);
      const lit = (x0, x1, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f2f6ff'); g.addColorStop(1, '#c8d2e6'); x.fillStyle = g; x.fillRect(x0, y0, x1 - x0, y1 - y0);
        x.fillStyle = 'rgba(70,84,110,0.5)'; for (let k = x0 + 10; k < x1 - 20; k += 44) if (R() < 0.35) x.fillRect(k, y1 - 18, 26, 18); };
      for (const dx of [190, 760]) { x.fillStyle = '#26282c'; x.fillRect(dx - 4, H * 0.12 - 4, 78, H * 0.6 + 8); lit(dx, dx + 34, H * 0.16, H * 0.52); lit(dx + 37, dx + 70, H * 0.16, H * 0.52); }
      for (const [a, b] of [[24, 176], [280, 744], [850, 1004]]) { for (let k = a; k < b; k += 116) { const e = Math.min(b, k + 104); x.fillStyle = '#26282c'; x.fillRect(k - 3, H * 0.2 - 3, e - k + 6, H * 0.34 + 6); lit(k, e, H * 0.2, H * 0.54); } }
      return c;
    }
    /* (build 17) a median's kerb painted in black and white blocks a metre each */
    function wKerbPaint() { const [c, x] = wCanvas(256, 32); x.fillStyle = '#d8d6d0'; x.fillRect(0, 0, 128, 32); x.fillStyle = '#16161a'; x.fillRect(128, 0, 128, 32);
      x.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 40; i++) x.fillRect((i * 37) % 256, (i * 13) % 32, 6, 2); return c; }
    function wExit() {
      const [c, x] = wCanvas(256, 96);
      x.fillStyle = '#0f8a3c'; x.fillRect(0, 0, 256, 96);
      x.fillStyle = '#f2fff4';
      /* the door, then the running figure (a few strokes: a head, a body leaning, two legs, two arms) */
      x.fillRect(176, 14, 46, 68); x.fillStyle = '#0f8a3c'; x.fillRect(182, 20, 34, 62); x.fillStyle = '#f2fff4';
      x.beginPath(); x.arc(118, 24, 9, 0, Math.PI * 2); x.fill();
      x.lineCap = 'round'; x.strokeStyle = '#f2fff4'; x.lineWidth = 11;
      const ln = (a, b, c2, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); };
      ln(112, 38, 98, 60); ln(98, 60, 116, 74); ln(116, 74, 112, 88); ln(98, 60, 84, 72); ln(84, 72, 70, 70); ln(110, 44, 126, 54); ln(110, 44, 92, 48);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.fillText('EXIT', 18, 56);
      return c;
    }
    /* a bed's sheet: white cotton, a faint weave, soft creases */
    function wSheet(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#ecebe6'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.012 + r() * 0.012})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 16; i++) { x.strokeStyle = `rgba(120,118,110,${0.05 + r() * 0.06})`; x.lineWidth = 2 + r() * 4; x.beginPath(); const a = r() * 256, b = r() * 256; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 120, b + (r() - 0.5) * 120, a + (r() - 0.5) * 200, b + (r() - 0.5) * 200); x.stroke(); }
      return c;
    }
    /* the lift's floor number (red figures on black): ONE picture for every display, drawn again when the
       number changes (liftNum) */
    const LIFTNUM = { cv: null, x: null, tx: null, text: '' };
    { const [c, x] = wCanvas(128, 64); LIFTNUM.cv = c; LIFTNUM.x = x; LIFTNUM.tx = tex(new THREE.CanvasTexture(c)); LIFTNUM.tx.colorSpace = THREE.SRGBColorSpace; }
    function liftNum(text, dir = 0) {
      text = String(text); const key = text + '|' + dir; if (key === LIFTNUM.text) return; LIFTNUM.text = key;
      const x = LIFTNUM.x; x.fillStyle = '#080404'; x.fillRect(0, 0, 128, 64);
      x.fillStyle = '#ff3a1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(text, 78, 35);
      if (dir) { x.beginPath(); if (dir > 0) { x.moveTo(22, 44); x.lineTo(42, 44); x.lineTo(32, 20); } else { x.moveTo(22, 22); x.lineTo(42, 22); x.lineTo(32, 46); } x.closePath(); x.fill(); }
      LIFTNUM.tx.needsUpdate = true;
    }
    liftNum('9');

    /* ---------------------------------------------- THIS HOTEL'S OWN SURFACES (each painted at its real size, as the helpers
       above lay a picture by the world's metres). An older mid-range Bangkok hotel (the plan's 6.1): a deep red carpet with a
       gold pattern in its corridors, cream textured wallpaper over a dark wood wainscot, dark wood doors with brass number
       plates, brushed steel and brass at the lift; the rooms a soft beige with a low brown carpet, white sheets, a padded
       headboard, heavy curtains. (M4 reads every surface against the real kind of place before it is called finished) */
    /* THE CORRIDOR'S CARPET: a deep red ground, a gold trellis of small diamonds, a medallion in every second square, worn
       paler down the middle where people walk (the picture is a metre square; it wraps with no seam) */
    function wCarpet(seed, ground = [118, 22, 26], gold = [196, 150, 72]) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), [R, G, Bl] = ground;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 9000; i++) { const k = 0.7 + r() * 0.6; x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.5)`; x.fillRect(r() * 512, r() * 512, 1, 1 + r() * 2); }
      const [gr, gg, gb] = gold, S = 128;
      x.strokeStyle = `rgba(${gr},${gg},${gb},0.85)`; x.lineWidth = 3;
      for (let i = -1; i <= 4; i++) for (let j = -1; j <= 4; j++) {
        const cx = i * S + S / 2, cy = j * S + S / 2;
        x.beginPath(); x.moveTo(cx, cy - S / 2); x.lineTo(cx + S / 2, cy); x.lineTo(cx, cy + S / 2); x.lineTo(cx - S / 2, cy); x.closePath(); x.stroke();
        if ((i + j) % 2 === 0) { x.fillStyle = `rgba(${gr},${gg},${gb},0.8)`;
          for (let a = 0; a < 8; a++) { x.beginPath(); x.ellipse(cx + Math.cos(a * Math.PI / 4) * 14, cy + Math.sin(a * Math.PI / 4) * 14, 9, 4, a * Math.PI / 4, 0, Math.PI * 2); x.fill(); }
          x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill(); }
        else { x.fillStyle = `rgba(${gr},${gg},${gb},0.55)`; x.beginPath(); x.arc(cx, cy, 4, 0, Math.PI * 2); x.fill(); }
      }
      wSpots(x, 512, 512, r, 60, 0.05, 20, 80);
      return c;
    }
    /* a room's low-pile carpet: warm brown, a fine loop, soft wear */
    function wPile(seed, base = [122, 96, 72]) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = `rgb(${R},${G},${Bl})`; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 7000; i++) { const k = 0.78 + r() * 0.44; x.fillStyle = `rgba(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0},0.6)`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 40, 0.05, 16, 60);
      return c;
    }
    /* textured wallpaper: a fine vertical weave in its colour, soft spots */
    function wPaper(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.015 + r() * 0.02})`; x.fillRect(i, 0, 1, 256); }
      for (let i = 0; i < 256; i += 3) { x.fillStyle = `rgba(255,255,255,${0.01 + r() * 0.015})`; x.fillRect(0, i, 256, 1); }
      wSpots(x, 256, 256, r, 80, 0.012);
      return c;
    }
    /* a padded headboard's cloth: a soft grey-beige weave, its buttons' dimples in a grid */
    function wPadded(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#9a8e80'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.03})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const cx = 32 + i * 64 + (j % 2) * 32, cy = 32 + j * 64;
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, 26); g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(0.25, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        x.fillStyle = g; x.fillRect(cx - 26, cy - 26, 52, 52); }
      return c;
    }
    /* polished stone (the lobby's floor): big cream slabs, their faint veins, a thin dark joint */
    /* (25 Dec 2026, a judge of the lobby's mornings: "each slab a little wider than a door leaf", "a thin wandering line that reads as a crack") SLABS OF SIXTY CENTIMETRES, as a small hotel of the 1990s has them, four by four in 2.4 m; a vein is a soft shade laid three times over, never a line; and the stone has its grain */
    function wStone(seed) {
      const N = 1024, S = N / 4, [c, x] = wCanvas(N, N), r = rng(seed);
      x.fillStyle = '#8e806c'; x.fillRect(0, 0, N, N); x.lineJoin = x.lineCap = 'round';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.95 + r() * 0.08, X0 = i * S, Y0 = j * S;
        x.save(); x.beginPath(); x.rect(X0 + 1, Y0 + 1, S - 2, S - 2); x.clip();
        x.fillStyle = `rgb(${(214 * k) | 0},${(202 * k) | 0},${(184 * k) | 0})`; x.fillRect(X0, Y0, S, S);
        for (let v = 0; v < 3; v++) { let px = X0 + r() * S, py = Y0 + r() * S; const a0 = r() * Math.PI, P = [[px, py]]; for (let s = 0; s < 14; s++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 16; py += Math.sin(a) * 16; P.push([px, py]); }
          for (const [w, o] of [[24, 0.022], [13, 0.028], [5, 0.034]]) { x.strokeStyle = `rgba(140,118,96,${o})`; x.lineWidth = w; x.beginPath(); P.forEach(([a, b], n) => (n ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); } }
        for (let g = 0; g < 900; g++) { const z = 1 + r() * 2.2, o = 0.05 + 0.1 * r(); x.fillStyle = r() < 0.55 ? `rgba(120,102,84,${o})` : `rgba(246,238,224,${o})`; x.fillRect(X0 + r() * S, Y0 + r() * S, z, z); }
        x.restore(); }
      wSpots(x, N, N, r, 50, 0.012, 60, 220);
      return c;
    }
    const mCorFloor = M({ map: wPic(wCarpet(55001), 1.0, 1.0), roughness: 0.95, emissive: 0x0c0404 });
    const mCorFloor12 = M({ map: wPic(wCarpet(55031, [56, 66, 84], [170, 176, 186]), 1.0, 1.0), roughness: 0.95, emissive: 0x04060a });
    const mRoomFloor = M({ map: wPic(wPile(55002), 1.2, 1.2), roughness: 0.96, emissive: 0x0a0806 });
    const mRoomFloor12 = M({ map: wPic(wPile(55032, [104, 108, 112]), 1.2, 1.2), roughness: 0.96, emissive: 0x08080a });
    const mCorWall = M({ map: wPic(wPaper('#d6c4a2', 55003), 1.2, 1.2), roughness: 0.9, emissive: 0x0e0c08 });
    const mCorWall12 = M({ map: wPic(wPaper('#c8ccd0', 55033), 1.2, 1.2), roughness: 0.9, emissive: 0x0a0c0e });
    const mCorDado = M({ map: wPic(wBoardsUp(55004, [74, 46, 30], 64), 1.0, 1.0), roughness: 0.6, emissive: 0x070403 });
    const mCorDado12 = M({ map: wPic(wBoardsUp(55034, [126, 104, 82], 64), 1.0, 1.0), roughness: 0.6, emissive: 0x080604 });
    /* (M7: under the lamps' warm light the ceiling read as a cold grey slab beside the warm walls in every room picture: its
       own faint light warm, as the walls' is) */
    const mCeil = M({ map: wPic(wPaint('#e8e4da', 55005, 60, 0.008), 1.5, 1.5), roughness: 0.95, emissive: 0x15100b });
    /* (M7, the endings' pictures from inside 916: the leaf's boards read as a wall of small wooden bricks; a hotel's door is one
       veneered leaf, as the furniture is since build 7) */
    const mDoorWood = M({ map: wPic(wVeneer(55006, [72, 44, 28]), 1.0, 1.0), roughness: 0.5, emissive: 0x070403 });
    const mFrame = M({ color: 0x3a2416, roughness: 0.55, emissive: 0x050302 });
    const mSkirt = M({ color: 0x2e1c12, roughness: 0.6 });
    const mBrass = M({ color: 0xc8a050, roughness: 0.32, metalness: 0.8, emissive: 0x241a08 });
    const mSteel = M({ map: wPic(wBrushed(55007), 0.8, 1.6), roughness: 0.38, metalness: 0.65, emissive: 0x141414 });
    const mSteelDark = M({ color: 0x3a3c40, roughness: 0.45, metalness: 0.6 });
    /* (24 Dec 2026, the blind judge of the opening: "a wall behind her so dark that nothing says she is in a lift") THE INSIDE OF THE LIFT'S CAR, as a real one is under its own ceiling panel: hairline steel, brightest under the light and
       falling away to the floor and into the corners, a soft streak of the panel down each sheet; no lamp reaches in here, so what the panel does to its walls is painted (v15.1), in the steel's own grain. The joints between the sheets are laid by the car (CAR, below) */
    const mCar = (() => { const b = wBrushed(55007), [c, x] = wCanvas(256, 512), g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#ffffff'); g.addColorStop(0.16, '#e2e2e2'); g.addColorStop(0.5, '#b4b4b4'); g.addColorStop(1, '#565656'); x.fillStyle = g; x.fillRect(0, 0, 256, 512);
      const h = x.createLinearGradient(0, 0, 256, 0); for (const [q, v] of [[0, 0.50], [0.10, 0.16], [0.24, 0], [0.34, 0.20], [0.46, 0.05], [0.58, 0], [0.70, 0.22], [0.84, 0.04], [0.92, 0.18], [1, 0.52]]) h.addColorStop(q, `rgba(0,0,0,${v})`); x.fillStyle = h; x.fillRect(0, 0, 256, 512);
      x.globalCompositeOperation = 'multiply'; x.drawImage(b, 0, 0, 256, 512); x.globalCompositeOperation = 'source-over'; return M({ map: wPic(b, 0.8, 1.6), roughness: 0.34, metalness: 0.45, emissive: 0xc0b5a2, emissiveMap: wPic(c, 1.6, CAR.h) }); })();
    const mCarJoint = M({ color: 0x0d0e10, roughness: 0.6 }), mCarLip = B({ color: 0x8d877c });
    const mReader = M({ color: 0x08090b, roughness: 0.12, metalness: 0.3, emissive: 0x020203 });
    /* (M7, the opening's close look at his lock as his card is read: the reader's glass was plain black. A real one has its
       mark printed on the glass in pale grey: a card, its chip, and the three arcs of a reader that is touched. Drawn here,
       laid on the glass of every door's lock as a quad of its own) */
    function wReaderMark() {
      const [c, x] = wCanvas(96, 160); x.clearRect(0, 0, 96, 160);
      x.strokeStyle = 'rgba(214,218,224,0.78)'; x.fillStyle = 'rgba(214,218,224,0.78)'; x.lineWidth = 5; x.lineCap = 'round';
      /* the three arcs, opening upward over the card */
      for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(48, 74, 16 + i * 11, Math.PI * 1.22, Math.PI * 1.78); x.stroke(); }
      /* the card, upright, its corners round, its chip */
      const cx = 24, cy = 82, cw = 48, ch = 64, r = 7;
      x.beginPath(); x.moveTo(cx + r, cy); x.lineTo(cx + cw - r, cy); x.quadraticCurveTo(cx + cw, cy, cx + cw, cy + r); x.lineTo(cx + cw, cy + ch - r);
      x.quadraticCurveTo(cx + cw, cy + ch, cx + cw - r, cy + ch); x.lineTo(cx + r, cy + ch); x.quadraticCurveTo(cx, cy + ch, cx, cy + ch - r);
      x.lineTo(cx, cy + r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.closePath(); x.lineWidth = 4; x.stroke();
      x.fillRect(cx + 9, cy + 14, 14, 11);
      return c;
    }
    const mReaderMark = M({ map: tex(done(THREE, wReaderMark(), false)), transparent: true, depthWrite: false, roughness: 0.3, metalness: 0, emissive: 0x0c0c0d });
    const LED55 = { idle: [0x1a0504, 0x3a0806], go: [0x0c3a18, 0x3cff78] };
    const mLedIdle = M({ color: LED55.idle[0], roughness: 0.3, emissive: LED55.idle[1] });
    const mFireDoor = M({ map: wPic(wPaint('#6f7d74', 55008, 90, 0.02), 1.0, 1.0), roughness: 0.6, metalness: 0.2, emissive: 0x060807 });
    const mRoomWall = M({ map: wPic(wPaper('#e0d4bc', 55009), 1.2, 1.2), roughness: 0.9, emissive: 0x0e0a06 });
    const mRoomWall12 = M({ map: wPic(wPaper('#d4d8da', 55039), 1.2, 1.2), roughness: 0.9, emissive: 0x0a0c0e });
    const mWood = M({ map: wPic(wVeneer(55010, [96, 62, 38]), 1.0, 1.0), roughness: 0.42, emissive: 0x070403 });   // (build 7: a veneer, not the floor's boards)
    const mShelfIn = M({ color: 0x1c130c, roughness: 0.85 });                                                       // (an open shelf's shadowed inside)
    const mGlassCup = M({ color: 0xdfe8ea, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.32, depthWrite: false });   // (her water glass)
    const mWaterIn = M({ color: 0xb8ccd2, roughness: 0.05, transparent: true, opacity: 0.38, depthWrite: false });
    const mPadded = M({ map: wPic(wPadded(55011), 0.6, 0.6), roughness: 0.92, emissive: 0x0a0908 });
    const mSheet = M({ map: wPic(wSheet(55012), 1.2, 1.2), roughness: 0.92, emissive: 0x161614 });
    const mRunner = M({ color: 0x6a2a24, roughness: 0.9, emissive: 0x080302 });
    const mCurtain = M({ map: wPic(wCurtain('#8a7456', 55013), 1.0, 2.0), roughness: 0.95, emissive: 0x080604, side: THREE.DoubleSide });
    const mSheer = M({ color: 0xece6da, roughness: 0.9, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });   // (build 7: at 0.5 it washed the city grey)
    const mGlass = M({ color: 0x0c1420, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 0.1 });
    /* THE MIRROR'S GLASS (until M4 lays the room behind it: the plan's 6.2): dark and bright-edged, as a mirror at night is */
    const mMirror = M({ color: 0x2a3038, roughness: 0.06, metalness: 0.9, emissive: 0x06080a });
    const mGilt = M({ color: 0xa88a52, roughness: 0.38, metalness: 0.7, emissive: 0x140e06 });
    const mAlu = M({ color: 0x9a9c98, roughness: 0.4, metalness: 0.6 });
    const mWhite = M({ color: 0xe8e6e0, roughness: 0.5, emissive: 0x101010 });
    const mPlastic = M({ color: 0xd6d4cc, roughness: 0.45 });
    const mTVBlack = M({ color: 0x0c0c0e, roughness: 0.3, metalness: 0.2 });
    const mScreen = M({ color: 0x05070a, roughness: 0.15, metalness: 0.2 });
    const linenTex = tex(done(THREE, wLinen(), false)); linenTex.anisotropy = 8;
    const mLampShade = M({ color: 0xf0e2c4, map: linenTex, roughness: 0.92, emissive: 0x806030, emissiveMap: linenTex, side: THREE.DoubleSide });
    const mBulb = B({ color: 0xfff2d0 });
    /* (M7: the fallen mirror's pieces read as white paper triangles on the dark table: glass lying flat shows the dark room over
       it, and only a piece here and there the light; three in nine catch it) */
    const mShard = B({ color: 0x6a7179, side: THREE.DoubleSide }), mShardDark = B({ color: 0x272c32, side: THREE.DoubleSide });
    /* (the air conditioner: a warm white plastic, its front panel a little glossier, its slots dark, its one lamp green) */
    const mACw = M({ color: 0xe9e6de, roughness: 0.42, emissive: 0x0e0e0c }), mACp = M({ color: 0xf1efe9, roughness: 0.28, emissive: 0x101010 });
    const mACslot = M({ color: 0x1b1b1a, roughness: 0.85 }), mACled = B({ color: 0x5cff9a });
    const mExit = B({ map: tex(done(THREE, wExit(), false)) });
    /* THE HOTEL'S SIGNS (build 14; props/signs.py: Thai and English drawn into one picture, never left to a phone's fonts,
       R49 of e5c2): each sign a part of the one sheet, its box as signs.py prints it (v from the picture's top); the card's
       hole for a lever cut out (alpha) */
    const SIGN55 = { plan9: [0.0, 0.0, 0.58594, 0.27865], plan12: [0.0, 0.27995, 0.58594, 0.55859], hose: [0.58789, 0.0, 0.99805, 0.35156],
                     ext: [0.58789, 0.35286, 0.99805, 0.53516], dnd: [0.0, 0.5599, 0.17578, 0.8724], lift: [0.17969, 0.5599, 0.58984, 0.69661],
                     hotel: [0.17969, 0.70312, 0.99609, 0.89844],
                     faces: [[0.06934, 0.90495, 0.19043, 0.98308], [0.31738, 0.90495, 0.43848, 0.98308], [0.56543, 0.90495, 0.68652, 0.98308], [0.81348, 0.90495, 0.93457, 0.98308]],      // (their feet four points short of signs.py's boxes, 0.98568: the gilt plaques begin on that very line, and stood under each clock as a row of dashes, 26 Dec 2026)
                     plaques: [[0.04688, 0.98568, 0.21289, 0.9987], [0.29492, 0.98568, 0.46094, 0.9987], [0.54297, 0.98568, 0.70898, 0.9987], [0.79102, 0.98568, 0.95703, 0.9987]],
                     reception: [0.58984, 0.53776, 0.99805, 0.70052] };   // (signs.py's clock0..3, plaque0..3 as two lists)
    const mSigns = M({ color: 0x2a2a2a, roughness: 0.55, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0x0e0e0e });
    const mSignsLit = B({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false });   // (build 17: the roof's lit sign)
    mSignsLit.visible = false;                                                                           // (drawn only once its picture has landed)
    if (have('w55signs')) loadImageTexture('w55signs', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8; mSigns.map = t; mSigns.color.setHex(0xe8e8e8); mSigns.needsUpdate = true;
      mSignsLit.map = t; mSignsLit.visible = true; mSignsLit.needsUpdate = true; }).catch(() => {});
    else waiting.add('w55signs');
    /* the corridor's fittings (build 14): the fire hose reel's cabinet and the extinguisher's red steel, the hose and the
       valve's black, the smoke detector's lamp, the air's slots */
    const mFireRed = M({ color: 0xa8161a, roughness: 0.34, metalness: 0.3, emissive: 0x140303 });
    const mBlackRub = M({ color: 0x121214, roughness: 0.65 });
    const mLedRed = B({ color: 0xff3424 });
    const mSlot = M({ color: 0x141414, roughness: 0.9 });
    /* where the hose reel (the left wall) and the extinguisher (the right) hang on each floor, each in a stretch of wall no
       door's frame reaches (signs.py draws each floor's evacuation plan with them where they are) */
    const FIT55 = { 9: { hose: -12.6, ext: -17.6, tray: 911, cart: -20.6 }, 12: { hose: -8.4, ext: -16.8 } };
    const mTrayBlk = M({ color: 0x1e1814, roughness: 0.74 }); mTrayBlk.envMapIntensity = 0.35;      // (26 Dec 2026: as smooth as it was it gave back the night's own blue light, flat, along the whole corridor: a pale blue tray on a red carpet. Its black rubber mat gives back next to nothing)
    const mPlate = M({ color: 0xf0ede6, roughness: 0.18, side: THREE.DoubleSide, emissive: 0x0e0e0e });
    const mNapkin = M({ color: 0xe8e4dc, roughness: 0.95, emissive: 0x0c0c0c });
    const mLiftNum = B({ map: LIFTNUM.tx });
    const mStone = M({ map: wPic(wStone(55014), 2.4, 2.4), roughness: 0.16, metalness: 0.1, emissive: 0x0c0a08, envMapIntensity: 0.25 });     // (FRAMES, 23 Dec 2026: at 1 the polish gave back the reflection picture's own lamp as a white sheet on the floor inside the doors)
    const mLobbyWall = M({ map: wPic(wPaper('#dcccb0', 55015), 1.2, 1.2), roughness: 0.9, emissive: 0x100e0a });
    const mDeskWood = M({ map: wPic(wBoards(55016, [80, 50, 30], 24), 1.2, 1.2), roughness: 0.45, emissive: 0x070403 });
    const mDeskTop = M({ color: 0x1e1a16, roughness: 0.2, metalness: 0.1 });
    /* (R33, the AAA pass's A4: the road wet after rain, a little darker and smoother) */
    const mAsphalt = M({ map: wPic(wAsphalt(55022), 3.0, 3.0), color: 0xc4c4c4, roughness: 0.5 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 55021, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    const mConcrete = M({ map: wPic(wConcrete(55023), 3.0, 3.0), roughness: 0.9, emissive: 0x060606 });
    /* (build 17) the street's own: the porch's pale stone, the median's painted kerbs, the road's lines, galvanised poles, the
       sodium lamps' lit lenses and the porch's lit discs, the coffee shop's lit window, the trolley's red carpet, the
       train's body; the lit sign on the roof is the signs' sheet drawn with no light of the world's (its letters' glow) */
    const mStonePale = M({ map: wPic(wPaint('#c4b69e', 55024, 90, 0.012), 1.2, 1.2), roughness: 0.38, emissive: 0x0c0a08 });
    const mKerbPaint = M({ map: wPic(wKerbPaint(), 2.0, 0.3), roughness: 0.8, emissive: 0x080808 });
    const mLine = M({ color: 0xd8d8d0, roughness: 0.7, emissive: 0x0a0a0a });
    const mGalv = M({ color: 0x6c7074, roughness: 0.5, metalness: 0.6, emissive: 0x08080a });
    const mSodium = B({ color: 0xffc070 });
    const mSodiumWarm = B({ color: 0xfff0d8 });
    const mCarpetRed = M({ color: 0x7a1820, roughness: 0.95 });
    const mMonitor = B({ color: 0x2c3a52 });                     // (the clerk's monitor, on, seen from his side)
    const mCeladon = M({ color: 0x8fae9a, roughness: 0.22, metalness: 0.05, side: THREE.DoubleSide });
    /* (build 21) THE LOBBY'S CEILING: its own plaster, a touch brighter than the rooms' (the floor and the cove give it back
       their light), its cove's lit face (warm where the hidden strip is, falling off toward the tray), the glow the cove lays
       on the tray (a linear fall-off, bright along its edge), and the seating's rug: a deep red Thai-style weave, its gold
       border, a lozenge medallion and its corners, a little worn where feet go */
    const mLobCeil = M({ map: wPic(wPaint('#e8e4da', 55026, 60, 0.008), 1.5, 1.5), roughness: 0.95, emissive: 0x2a2620 });
    const mCove = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(8, 128); const g = x.createLinearGradient(0, 128, 0, 0);
      g.addColorStop(0, '#f6dcb2'); g.addColorStop(0.35, '#c8ae88'); g.addColorStop(1, '#5e5446'); x.fillStyle = g; x.fillRect(0, 0, 8, 128); return c; })(), false)) });
    const coveTex = (() => { const [c, x] = wCanvas(8, 128); const g = x.createLinearGradient(0, 128, 0, 0);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.45)'); g.addColorStop(0.6, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 8, 128); return tex(done(THREE, c, false)); })();
    const mRug = M({ map: tex(done(THREE, wRug(55320), false)), roughness: 0.96, emissive: 0x0a0605 });
    const mSoffit = M({ map: wPic(wPaint('#d8d2c6', 55025, 60, 0.008), 1.5, 1.5), roughness: 0.9, emissive: 0x16140f });
    const mTrainBody = M({ color: 0x4a4e54, roughness: 0.4, metalness: 0.5, emissive: 0x0a0a0c });
    const mNight = B({ color: 0x0a0d16 });
    /* the street is painted darker than the inside (the scene's light is one for the whole chapter, and the inside's look is
       the one it is set for: a film set painted at half the brightness wanted, CLAUDE.md) */
    for (const m of [mAsphalt, mPave, mKerb, mConcrete]) m.color.multiplyScalar(0.55);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, copied as they stand) */

    /* ---------------------------------------------- a wall's piece with its picture laid by the world's own metres on every
       face: `faces` 1 +z, 2 -z, 4 +x, 8 -x, 16 top, 32 bottom */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      if (faces & 1) quad(mat, [cx - hw, y0, cz + hd], [cx + hw, y0, cz + hd], [cx + hw, y1, cz + hd], [cx - hw, y1, cz + hd], cx - hw, y0);
      if (faces & 2) quad(mat, [cx + hw, y0, cz - hd], [cx - hw, y0, cz - hd], [cx - hw, y1, cz - hd], [cx + hw, y1, cz - hd], -(cx + hw), y0);
      if (faces & 4) quad(mat, [cx + hw, y0, cz + hd], [cx + hw, y0, cz - hd], [cx + hw, y1, cz - hd], [cx + hw, y1, cz + hd], -(cz + hd), y0);
      if (faces & 8) quad(mat, [cx - hw, y0, cz - hd], [cx - hw, y0, cz + hd], [cx - hw, y1, cz + hd], [cx - hw, y1, cz - hd], cz - hd, y0);
      if (faces & 16) quad(mat, [cx - hw, y1, cz + hd], [cx + hw, y1, cz + hd], [cx + hw, y1, cz - hd], [cx - hw, y1, cz - hd], cx - hw, -(cz + hd));
      if (faces & 32) quad(mat, [cx - hw, y0, cz - hd], [cx + hw, y0, cz - hd], [cx + hw, y0, cz + hd], [cx - hw, y0, cz + hd], cx - hw, cz - hd);
    }
    /* A VERTICAL QUAD in the plane x = X (z0 to z1, y0 to y1) facing +x (f 1) or -x (f -1), or in the plane z = Z facing
       +z or -z; its picture in metres, or laid once whole (`once`); a CEILING quad facing down */
    function vquadX(mat, X, z0, z1, y0, y1, f, once = false) {
      const a = f > 0 ? [X, y0, z1] : [X, y0, z0], b = f > 0 ? [X, y0, z0] : [X, y0, z1], c = f > 0 ? [X, y1, z0] : [X, y1, z1], d = f > 0 ? [X, y1, z1] : [X, y1, z0];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? -z1 : z0, y0);
    }
    function vquadZ(mat, Z, x0, x1, y0, y1, f, once = false) {
      const a = f > 0 ? [x0, y0, Z] : [x1, y0, Z], b = f > 0 ? [x1, y0, Z] : [x0, y0, Z], c = f > 0 ? [x1, y1, Z] : [x0, y1, Z], d = f > 0 ? [x0, y1, Z] : [x1, y1, Z];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? x0 : -x1, y0);
    }
    const ceilQ = (mat, x0, z0, x1, z1, y) => quad(mat, [x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], z0, x0);
    /* a quad whose picture is laid on it once, whole (a sign, a face): UVs 0..1 */
    function quadUV(mat, a, b, c, d) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a quad showing one PART of a picture (a sign in the signs' sheet, SIGN55): `r` its box [u0, v0, u1, v1], v from the
       picture's TOP (a picture loaded as an ImageBitmap keeps its top at v 0); a its bottom left as it is read */
    function quadPart(mat, a, b, c, d, r) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const [u0, v0, u1, v1] = r, nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[u0, v1], [u1, v1], [u1, v0], [u0, v1], [u1, v0], [u0, v0]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a quad turned to face up (or down): a roof's top or its underside, whichever way its corners were given */
    function orientQ(mat, a, b, c, d, up) {
      const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
      if ((ny > 0) === up) quad(mat, a, b, c, d); else quad(mat, a, d, c, b);
    }
    /* A BOX WITH ITS EDGES ROUNDED (a cabinet, a fridge, a door: R13's bevel, never a sharp block): a rounded rectangle
       extruded and bevelled by `r`; its pictures in metres; turned ry about y */
    const _rm = new THREE.Matrix4(), _rq = new THREE.Quaternion(), _rv = new THREE.Vector3(), _rs = new THREE.Vector3(1, 1, 1), _ry = new THREE.Vector3(0, 1, 0);
    function rbox(mat, cx, cy, cz, w, h, d, r = 0.01, ry = 0) {
      r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
      const sh = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = -h / 2 + r, y1 = h / 2 - r;
      sh.moveTo(x0, y0); sh.lineTo(x1, y0); sh.lineTo(x1, y1); sh.lineTo(x0, y1); sh.lineTo(x0, y0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 2 });
      g.translate(0, 0, -(d - 2 * r) / 2);
      g.computeVertexNormals();
      _rq.setFromAxisAngle(_ry, ry); _rm.compose(_rv.set(cx, cy, cz), _rq, _rs);
      geo(mat, g, _rm);
    }
    /* A TURNED PIECE (a lamp's shade, a stool, a candlestick, a column): a profile [[radius, y], ...] spun about y, its
       picture wrapped once round it; `inside` turns its faces in (a shade's inside) */
    function lathe(mat, prof, x, y, z, n = 24, inside = false, s = 1) {
      const pts = (inside ? prof.slice().reverse() : prof).map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr * s), yy * s));
      const g = new THREE.LatheGeometry(pts, n);
      _rm.makeTranslation(x, y, z); geo(mat, g, _rm);
    }
    /* (R50) a turned piece laid on its side: its axis along x, its profile's y running toward `ax` (1: +x, -1: -x): a door's
       peephole stands out of the door's face, never up from it */
    const _rz = new THREE.Vector3(0, 0, 1);
    function latheX(mat, prof, x, y, z, ax, n = 24) {
      const pts = prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy));
      const g = new THREE.LatheGeometry(pts, n);
      _rq.setFromAxisAngle(_rz, ax > 0 ? -Math.PI / 2 : Math.PI / 2); _rm.compose(_rv.set(x, y, z), _rq, _rs); geo(mat, g, _rm);
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      /* (R37: `caps: false` draws no piece's top or underside: a room's own face of a wall the corridor already builds (the
         same box) drew the underside over every door a second time, in the corridor's own plane) */
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false, rm = o.revealMat || mat;     // (`revealMat`: what an opening's own thickness is lined with, its two sides and its head: the corridor's in the frames' wood)
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      /* (R267, 25 Dec 2026) NO HAIR OF LIGHT BESIDE A DOOR. A wall's piece beside an opening was one tall sheet, and the piece over the opening began half way up its edge: two sheets that share an edge and not its ends leave a crack between them, a hundredth of a point wide, and on a
         computer the city behind the hotel stood in it as a line one point wide and forty tall, from a door's casing to the cornice. The tall sheet has the opening's own two heights on THAT edge now (`la`, `lb`), so both end in the same points; its other edge is as it was, for a corner of the
         room would open the same crack there. The wall is where it was, to the last digit, its picture by the world's own metres */
      const face = (m, a, b, ya, yb, f, la, lb) => { const s = f === 1 || f === 4 ? 1 : -1, X0 = mid + s * hd, in_ = (L) => [ya, ...L.filter(y => y > ya + 0.005 && y < yb - 0.005).sort((p, q) => p - q), yb], ea = in_(la), eb = in_(lb);
        if (ea.length + eb.length === 4) { (along === 'x' ? vquadZ : vquadX)(m, X0, a, b, ya, yb, s); return; }
        const fromA = (along === 'x') === (s > 0), E0 = fromA ? ea : eb, E1 = fromA ? eb : ea, p0 = fromA ? a : b, p1 = fromA ? b : a, u0 = fromA ? a : -b, Bt = batchOf(m), P = (k, y) => { Bt.p.push(...(along === 'x' ? [k ? p1 : p0, y, X0] : [X0, y, k ? p1 : p0])); Bt.n.push(along === 'x' ? 0 : s, 0, along === 'x' ? s : 0); Bt.u.push(u0 + (k ? b - a : 0), y); };
        for (let i = 0, j = 0; i < E0.length - 1 || j < E1.length - 1;) { P(0, E0[i]); P(1, E1[j]); if (j === E1.length - 1 || (i < E0.length - 1 && E0[i + 1] <= E1[j + 1])) P(0, E0[++i]); else P(1, E1[++j]); } };
      const piece = (a, b, ya, yb, sol, un = mat, la = [], lb = []) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) face(mat, a, b, ya, yb, 1, la, lb); if (sides & 2) face(mat2, a, b, ya, yb, 2, la, lb); if (caps) { if (un === mat) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32); else { boxW(mat, c, yc, mid, b - a, h, d, 16); boxW(un, c, yc, mid, b - a, h, d, 32); } }
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) face(mat, a, b, ya, yb, 4, la, lb); if (sides & 2) face(mat2, a, b, ya, yb, 8, la, lb); if (caps) { if (un === mat) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32); else { boxW(mat, mid, yc, c, d, h, b - a, 16); boxW(un, mid, yc, c, d, h, b - a, 32); } }
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(rm, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(rm, a, mid - hd, mid + hd, ya, yb, f); };
      let beside = [];
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true, mat, beside, [op.y0, op.y1]); beside = [op.y0, op.y1]; piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false, rm);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true, mat, beside);
      /* (R48, Chad, 12 Dec 2026: "Look at this gap": a run's two ends were never drawn, as every run ended in another wall; the
         bathroom's front wall ends in the room, and through its open end a slit 10 cm wide ran floor to ceiling at the
         corner, into the wall's inside. `ends` draws an end that stands free: 1 the a0 end, 2 the a1 end) */
      const ends = o.ends || 0;
      if (along === 'x') { if (ends & 1) vquadX(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadX(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
      else { if (ends & 1) vquadZ(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadZ(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
    }
    /* (FRAMES, 23 Dec 2026) the shade under a table, on the wall behind it: black, deepest at the top edge (v 1: a canvas's top row), going out toward the floor and the two sides */
    const kneeTex = (() => { const [c, x] = wCanvas(128, 128), im = x.createImageData(128, 128); for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const u = Math.min(i, 127 - i) / 127, s = Math.min(1, u / 0.13), v = j / 127, k = (s * s * (3 - 2 * s)) * (1 - 0.6 * Math.pow(v, 1.7)); im.data[(j * 128 + i) * 4 + 3] = Math.round(255 * Math.max(0, k)); } x.putImageData(im, 0, 0); const t = tex(done(THREE, c, false)); return t; })();
    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */
    const pools = [];
    /* (R69: which place's real light a painted pool stands in, null out of doors) */
    function rlPlaceOf(x, z, look) { if (look && /^r\d+/.test(look)) return look.match(/^r\d+/)[0]; if (look === 'lobby') return 'lobby'; if (look) return null; return z > 40 ? null : z < -40 ? 'c12' : 'c9'; }
    function pool(x, y, z, w, h, color, opacity, o = {}) {
      const m = new THREE.MeshBasicMaterial({ map: o.map || poolTex, color, transparent: true, opacity, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, fog: o.fog !== false });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry);
      q.position.set(x, y, z);
      q.rotation.order = 'YXZ';
      if (o.ry != null) q.rotation.y = o.ry;
      q.rotation.x = o.rx != null ? o.rx : -Math.PI / 2;
      if (o.rz != null) q.rotation.z = o.rz;
      q.renderOrder = 2; (o.parent || sideOf(x)).add(q);
      const rec = { q, m, o0: opacity, look: o.look || null, rlIn: rlPlaceOf(x, z, o.look) }; pools.push(rec); return rec;
    }
    function glow(x, y, z, s, color, opacity, look = null, parent = null, map = glowTex) {
      const m = new THREE.SpriteMaterial({ map, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(m); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(s, s, 1); (parent || sideOf(x)).add(sp);
      const rec = { q: sp, m, o0: opacity, look }; pools.push(rec); return rec;
    }
    /* a mesh switched by a look (a lit tube, a lit window): shown and hidden with it */
    const looked = [];

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const g9 = new THREE.Group(); g9.name = 'the ninth floor'; world.add(g9);
    const g12 = new THREE.Group(); g12.name = 'the twelfth floor'; world.add(g12);
    const gL = new THREE.Group(); gL.name = 'the street and the lobby'; world.add(gL);
    /* (R125 to R127, 23 Dec 2026: "the street view from the room window looks fake still") THE STREET ITSELF, DRAWN BELOW THE ROOMS: everything of the street that never
       moves (its road, houses, lamps, poles, the viaduct, the city round it) stands in a group of its own inside the street's; while the lens is in a room that group is hung
       under `gUp`, placed so the hotel's own front at that floor's height is the room's window wall. The window looks down on the very street they came by, in real depth,
       where a painted band stood 62 m out over a painted ground. The street's placed things (the cab, the cars, the carts, the lobby) stay with the street and are not
       drawn from a room. UPONLY: what is drawn only from a room (the lamps, their pools and the traffic's lights, which the street has as its own things);
       gDn: what is drawn only from the street (the city's towers and their lamps: from a room the city's far picture stands where they would, cityBand) */
    const gLs = new THREE.Group(); gLs.name = 'the street itself (also drawn below the rooms)'; gL.add(gLs);
    /* (R157, 23 Dec 2026) THE LOBBY'S INSIDE in a group of its own: from out on the street, past the end of the hotel's neighbours, no line of sight reaches its glass (lobbySeen), yet its palms, sofas,
       desk, breakfast tables and lamps were drawn there, twice a frame, a hundred and forty metres off behind two rows of houses */
    const gLin = new THREE.Group(); gLin.name = "the lobby's inside"; gL.add(gLin);
    const lobbySeen = (p) => { const x = Math.abs(p.x - LOB.x); return x <= STX.hw || p.y > 10 || p.z + (ST.porch - p.z) * (x - STX.hw) / (x + (p.x > LOB.x ? 11.3 : 6.0)) > SHOPH.near - 0.15; };
    const gUp = new THREE.Group(); gUp.name = 'the street, placed below a room'; gUp.visible = false; world.add(gUp);
    const UPONLY = [], LAMPS55 = [];
    const gDn = new THREE.Group(); gDn.name = "the city's towers (drawn from the street only)"; gLs.add(gDn);
    const groupAt = (x, z) => (z > 40 ? gL : z < -40 ? g12 : g9);
    const sideOf = (x, z = 0) => groupAt(x, z);
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    /* ================================================================ LIGHTER LEVELS OF WHAT IS FAR OFF (R157, 23 Dec 2026: "You also need to make sure these additional props and
       objects are preloaded and do not cause sudden stutter, pauses or performance drops"). Priced (tools/probes/e5c5price.mjs), the opening's first seven seconds were three million
       triangles a frame: every car of the jam 30,000 at any distance, every motorbike 19,500, a cart 40,000, a palm 49,000, and all of it drawn a second time for the soft focus's depth,
       with two whole bodies of 294,000. assets/w55cuts.glb (tools/cutlists.mjs) holds lighter levels of these very models as LISTS over their own vertices, each with how far it strays
       from the whole model. They are laid behind each model's own index once, under the curtain, and one draw range picks the lightest whose straying is under CUT55.px of a pixel from
       where the lens stands: no switch can be seen by its measure, nothing is uploaded or made on screen, and the full level is the shipped file's own. The people and the cabin have
       lists for the DEPTH alone (cutDepth, the engine's hundred-and-eighth seam): the picture itself always draws every triangle of them */
    const CUT55 = { key: 'w55cuts', px: 0.6, dpx: 1.0, list: [], by: null, laid: false, busy: false, off: false, v: new THREE.Vector3(), s: new THREE.Vector2(), H: 844 };
    if (have(CUT55.key)) parseOnce(CUT55.key).then(({ scene: sc }) => { const by = new Map();
      sc.traverse(o => { const u = o.userData; if (!o.isMesh || !u || !u.k || !o.geometry.index) return; const id = u.k + '|' + u.m; let r = by.get(id); if (!r) by.set(id, r = { k: u.k, v: u.v, c: u.c, s: u.s, w: u.w || 0, d: !!u.d, gl: u.g || 1, lv: [] }); r.lv.push({ e: u.e, ix: o.geometry.index.array }); });
      CUT55.by = [...by.values()]; }).catch(e => { console.warn('w55cuts failed to load', e); if (ctx.loadFail) ctx.loadFail(CUT55.key, e); CUT55.laid = true; });
    else { waiting.add(CUT55.key); CUT55.laid = true; }
    /* (asked by the stage's ready until it says yes, once everything has landed: a mesh whose geometry is the shipped file's own, checked by its vertices, its index and the index's sum,
       draws from a geometry of its own over the same vertices, its index the file's with the lists behind it) */
    function cutLay() { if (CUT55.laid) return cellsLay(); if (!CUT55.by || CUT55.busy) return false; CUT55.busy = true; const geo = new Map();
      Promise.all([...new Set(CUT55.by.map(r => r.k))].filter(k => parsedGlb.has(k)).map(k => parseOnce(k).then(({ scene: sc }) => sc.traverse(o => { const g = o.geometry; if (!o.isMesh || !g || !g.index || geo.has(g)) return;
        const I = g.index.array, r = CUT55.by.find(q => q.k === k && q.c === I.length && q.v === g.attributes.position.count); if (!r) return; let s = 0; for (let i = 0; i < I.length; i += 3) s = (s + I[i] + I[i + 1] * 3 + I[i + 2] * 7) >>> 0; if (s !== r.s) return;
        let n = I.length; const at = [{ s: 0, n, e: 0 }]; for (const l of r.lv.slice().sort((x, y) => x.e - y.e)) { at.push({ s: n, n: l.ix.length, e: l.e }); n += l.ix.length; }
        const J = new I.constructor(n); J.set(I); for (let i = 1, j = 1; j < at.length; j++) { const l = r.lv.find(q => q.e === at[j].e && q.ix.length === at[j].n); J.set(l.ix, at[j].s); }
        geo.set(g, { ix: new THREE.BufferAttribute(J, 1), at, r }); })))).then(() => { if (!alive) return;
        world.traverse(m => { const G = m.isMesh && !m.isInstancedMesh && geo.get(m.geometry); if (!G) return; const s = m.geometry, g = new THREE.BufferGeometry(); g.name = s.name; for (const k in s.attributes) g.setAttribute(k, s.attributes[k]);
          g.setIndex(G.ix); g.morphAttributes = s.morphAttributes; g.morphTargetsRelative = s.morphTargetsRelative; if (!s.boundingSphere) s.computeBoundingSphere(); g.boundingSphere = s.boundingSphere; g.boundingBox = s.boundingBox; g.userData = { ...s.userData, own: G.at[0].n }; g.setDrawRange(0, G.at[0].n); owned.push(g); m.geometry = g;
          CUT55.list.push({ m, g, at: G.at, w: G.r.w, d: G.r.d, gl: G.r.gl, i: 0, was: 0, k: G.r.k }); });
        CUT55.laid = true; }).catch(e => { console.warn('w55cuts could not be laid', e); CUT55.laid = true; });
      return false; }
    const cutTo = (q, i) => { if (i === q.i) return; q.i = i; q.g.setDrawRange(q.at[i].s, q.at[i].n); };
    /* (the pixels a metre is drawn at a metre off, by this lens; a skinned body is measured from its own middle line, for its bones carry it off its geometry's place) */
    function cutPick(q, K, px, E) { if (CUT55.off) return 0; const M = q.m.matrixWorld; let sc, d; if (q.m.isSkinnedMesh) { sc = q.w || 1; let P = q.p; if (P === undefined) q.p = P = people.find(o => o.model && (o.lv[0] || []).includes(q.m)) || null; const g = P ? P.group.position : CUT55.v.setFromMatrixPosition(M); d = Math.max(0.25, Math.hypot(g.x - E.x, g.z - E.z) - 0.3); }
      else { sc = M.getMaxScaleOnAxis(); d = Math.max(0.15, CUT55.v.copy(q.g.boundingSphere.center).applyMatrix4(M).distanceTo(E) - q.g.boundingSphere.radius * sc); }
      let i = 0; const u = sc * K / d; while (i + 1 < q.at.length && q.at[i + 1].e * u <= px) i++; return i; }
    /* each drawing of the world, by its own lens (worldTick); the lists for the depth alone are left out of it */
    function cutTick(r, cam, E) { if (!CUT55.list.length) return; if (r) CUT55.H = r.getDrawingBufferSize(CUT55.s).y; const K = CUT55.H / (2 * Math.tan((cam.fov || 72) * Math.PI / 360)); for (const q of CUT55.list) if (!q.d && q.m.visible) cutTo(q, cutPick(q, K, CUT55.px / q.gl, E)); }   // (gl: a shining thing, stricter by so many times: what it mirrors shows a turn of its surface no outline does)
    /* (R264, 25 Dec 2026: "The performance in cheryl's room is really bad, how can we optimize or improve it without taking anything away or changing the look of anything at all?") Facing her and the window his picture was 1,151,000 triangles in 249 drawings, and 3,000 to 13,000 whichever other way he turned. THE STREET was 632,000, drawn once in the window
       and once more in the glass, nine tenths of it hidden: cellsLay, below. SHE is 370,000, every triangle, and stays so: TRIED THE SAME DAY AND REFUSED BEFORE IT WENT ANYWHERE, a person past 2.35 metres drawn from her own lists that stray under a fifth of a point: the window shone through her hair and the waist of her trousers was full of holes, for a cut that is right to a third of
       a millimetre still lets one layer of a body through another. The people's lists are for the DEPTH alone, as they were made to be */
    /* THE STREET'S LONG THINGS LAID STRETCH BY STRETCH, AND ITS LOTS ASKED COPY BY COPY (the same ask): from a room 92 of the 146 things in the picture showed not one point, for the houses' fronts, their ledges, wires and signs are each one mesh the street's whole length, 360 to 590 metres, and some bit of its box is always in the window; the trees, the parked cars and motorbikes one
       lot each, never asked at all. The same triangles in the same places: only what no lens there can see is not sent (main.js, cellsOf and encEach). Once, when all has landed and before any of it is drawn */
    let celled = false; function cellsLay() { if (celled) return true; celled = true; let n = 0, m = 0; for (const G of new Set([gL, gLs, gUp])) G.traverse(o => { if (!o.isMesh) return; if (o.isInstancedMesh) { if (o.count <= 64 && EACH55.test(o.name) && !o.material.isShaderMaterial) { o.encEach = true; m++; } } else if (ctx.cellsOf && !MOVES55.test(String(o.material.onBeforeCompile || '')) && ctx.cellsOf(o, 12)) n++; }); CUT55.cells = [n, m]; return true; }
    const MOVES55 = /(transformed|mvPosition|gl_Position)(\.[xyzw]+)?\s*[-+*\/]?=[^=]/;      // (a paint whose own words move its points: none of the street's solid ones does; many read them, for the light on a wall)
    const EACH55 = /^(the rain trees|the parked|cars parked|the noodle|the traffic's (bodies|tuk|bus|mot))/;   // (gl: a shining thing, stricter by so many times: what it mirrors shows a turn of its surface no outline does)
    /* the soft focus's second drawing, at half the size, for how far off each point is and nothing else */
    function cutDepth(on) { if (!CUT55.list.length) return; if (!on) { for (const q of CUT55.list) cutTo(q, q.was); return; } const E = camera.getWorldPosition(_camW), K = CUT55.H / (4 * Math.tan(camera.fov * Math.PI / 360)); for (const q of CUT55.list) { q.was = q.i; if (q.m.visible) cutTo(q, cutPick(q, K, CUT55.dpx, E)); } }
    /* (a probe's read: each piece, its level now and its triangles; and `off`, for the same frame drawn whole and compared: tools/probes/e5c5same.mjs) */
    function cutRead() { return CUT55.list.map(q => [q.k, q.i, q.at[q.i].n / 3, q.at.map(a => a.n / 3)]); }

    /* ================================================================ A DOOR'S LEAF (dark wood, its brass number at eye
       height, a lever handle, the peephole), built in its pivot's frame: the hinge at the origin, the leaf running along +z,
       its corridor face toward -x (`side` 1, a door in the right-hand wall) or +x (-1, the left). Static leaves are merged
       with their floor; the doors the story opens are their own groups on pivots */
    const plateMats = new Map();
    function plateMat(no) { let m = plateMats.get(no); if (!m) { m = M({ map: tex(done(THREE, wPlate(String(no), 55100 + no), false)), roughness: 0.35, metalness: 0.7, emissive: 0x201608 }); plateMats.set(no, m); } return m; }
    /* (R20) THE CARD LOCK on a room door's corridor face, as a real hotel's is: a brushed plate round the lever's root, the
       reader's dark glass above the lever, the reader's small lamp over the glass (dim until a card is read: a door the story
       opens has a lamp of its own, `led`, turned green by WORLD.doorLed). Its measures, shared with WORLD.doorReader so a
       film holds a card to the glass drawn here: along the leaf `back` from its latch edge; the plate `ph` tall about `py`,
       `pw` wide, `pt` thick; the glass `gh` by `gw` about `gy`; the lamp at `ly` */
    const LOCK55 = { back: 0.08, py: 1.04, ph: 0.30, pw: 0.066, pt: 0.009, gy: 1.115, gh: 0.085, gw: 0.05, ly: 1.18, leafT: 0.045 };
    function leafAt(side, no, x, z, led) {
      const w = DOOR_W - 0.012, h = DOOR_H - 0.008, t = 0.045, fx = -side * (t / 2 + 0.001);
      rbox(mDoorWood, x, h / 2, z + w / 2, t, h, w, 0.006);
      /* (two shallow panels on each face, a darker line round each) */
      for (const s of [-1, 1]) {
        boxW(mFrame, x + s * (t / 2 + 0.0015), 1.55, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
        boxW(mFrame, x + s * (t / 2 + 0.0015), 0.92, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
      }
      /* the number, the peephole, the lever on the corridor side; the lever inside too */
      const pz = z + w / 2, px = x + fx - side * 0.002;
      /* (M9, the opening's close look at his lock, 18 Dec 2026: the number and the reader's mark were wound to face INTO the
         leaf, so neither was ever drawn from the corridor: no door in the hotel showed its number. A quad here is seen from
         the side its corners run anticlockwise; from the corridor of a door with `side` 1 (its face toward -x) +z is on
         the right, so its first corner is the low one at -z) */
      /* (and above the upper panel's line, 1.55 m, whose strip stands 3 mm proud as the plate does: the line ran across the
         plate's foot, seen once the numbers showed) */
      if (no) { const pm = plateMat(no); if (side < 0) quadUV(pm, [px, 1.575, pz + 0.08], [px, 1.575, pz - 0.08], [px, 1.655, pz - 0.08], [px, 1.655, pz + 0.08]);
                 else quadUV(pm, [px, 1.575, pz - 0.08], [px, 1.575, pz + 0.08], [px, 1.655, pz + 0.08], [px, 1.655, pz - 0.08]); }
      /* (R50, Chad, 12 Dec 2026: "Why is the doorhole mounted like that for every room? It does not make sense": it was a brass
         cylinder standing UP out of the face, its round end to the ceiling, a peg. A real door viewer goes THROUGH the door:
         on the corridor face a low brass rim round a small dark lens, flush with the face; on the room face its eyepiece, a
         wider cap a centimetre proud with the lens in it; both on one line through the leaf at the same height) */
      { const fo = x - side * (t / 2), fi = x + side * (t / 2);
        latheX(mBrass, [[0.0135, 0], [0.0135, 0.0018], [0.0105, 0.0042], [0.0062, 0.0048]], fo, 1.42, pz, -side, 18);
        latheX(mReader, [[0.0062, 0.0047], [0.0001, 0.0049]], fo, 1.42, pz, -side, 18);
        latheX(mBrass, [[0.0165, 0], [0.0165, 0.007], [0.0135, 0.0105], [0.0075, 0.0112]], fi, 1.42, pz, side, 18);
        latheX(mReader, [[0.0075, 0.0111], [0.0001, 0.0114]], fi, 1.42, pz, side, 18); }
      for (const s of [-1, 1]) { const lx = x + s * (t / 2 + 0.03);
        bar(mBrass, [x + s * (t / 2), 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.08], 0.009, 8);
        bar(mBrass, [lx, 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.2], 0.009, 8); }
      { const L = LOCK55, fz = x - side * (t / 2), cz = z + w - L.back;
        rbox(mSteel, fz - side * L.pt / 2, L.py, cz, L.pt, L.ph, L.pw, 0.003);
        rbox(mReader, fz - side * (L.pt + 0.0006), L.gy, cz, 0.0012, L.gh, L.gw, 0.0005);
        /* (its mark on the glass, 0.8 mm off it, read the right way round from the corridor) */
        { const mx = fz - side * (L.pt + 0.0020), hh = L.gh * 0.36, hw = L.gw * 0.33;
          if (side < 0) quadUV(mReaderMark, [mx, L.gy - hh, cz + hw], [mx, L.gy - hh, cz - hw], [mx, L.gy + hh, cz - hw], [mx, L.gy + hh, cz + hw]);
          else quadUV(mReaderMark, [mx, L.gy - hh, cz - hw], [mx, L.gy - hh, cz + hw], [mx, L.gy + hh, cz + hw], [mx, L.gy + hh, cz - hw]); }
        rbox(led || mLedIdle, fz - side * (L.pt + 0.0008), L.ly, cz, 0.0016, 0.008, 0.008, 0.0007); }
    }
    /* the architrave round an opening on one face of a wall along z (at x `fx`, `f` the way that face looks: 1 +x, -1 -x) */
    function archZ(fx, f, z0, z1, h) {
      const t = 0.022, xx = fx + f * t / 2;
      boxW(mFrame, xx, h / 2, z0 - 0.035, t, h, 0.07, 63); boxW(mFrame, xx, h / 2, z1 + 0.035, t, h, 0.07, 63);
      boxW(mFrame, xx, h + 0.035, (z0 + z1) / 2, t, 0.07, z1 - z0 + 0.14, 63);
    }
    function archX(fz, f, x0, x1, h, mat = mFrame) {
      const t = 0.022, zz = fz + f * t / 2;
      boxW(mat, x0 - 0.035, h / 2, zz, 0.07, h, t, 63); boxW(mat, x1 + 0.035, h / 2, zz, 0.07, h, t, 63);
      boxW(mat, (x0 + x1) / 2, h + 0.035, zz, x1 - x0 + 0.14, 0.07, t, 63);
    }

    /* ================================================================ A FLOOR (real hotels' floors are the same, so one kit
       for the ninth and the twelfth, each in its own paint: `mo` its floor, wall and dado): its corridor, its doors, its
       lift, its wall lamps. `P` the floor's origin; `opens` the doors the story opens (their own pivots) */
    const FLOORS = {};
    function floorKit(F, P, G, opens, mo = {}) {
      const mCF = mo.floor || mCorFloor, mCW = mo.wall || mCorWall, mCD = mo.dado || mCorDado;
      const X = P.x, Z = P.z, H = COR.h, wd = COR.wall, zl = Z + COR.zl, ze = Z + COR.ze;
      const R = { F, P, G, lamps: [], doors: {}, lift: null };
      floor(mCF, X + COR.x0, ze, X + COR.x1, zl, 0);
      ceilQ(mCeil, X + COR.x0, ze, X + COR.x1, zl, H);
      /* the side walls: a dark wood wainscot to 1.0, wallpaper above; each room's door in its opening (odd numbers on the
         left, even on the right, from the lift down: x01 nearest it); a solid in every opening the story never opens */
      const ops = BAYS.map((b, i) => ({ a0: Z + doorZ(i, F) - DOOR_W / 2, a1: Z + doorZ(i, F) + DOOR_W / 2, y0: 0, y1: DOOR_H }));
      for (const side of [-1, 1]) {
        const mid = side < 0 ? X + COR.x0 - wd / 2 : X + COR.x1 + wd / 2, sides = side < 0 ? 1 : 2, face = side < 0 ? X + COR.x0 : X + COR.x1;
        wallRun(mCD, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides, revealMat: mFrame });
        wallRun(mCW, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false, revealMat: mFrame });
        /* the dado's rail and the skirting, between the doors. (R18, his phone picture: a dark bar straight across 304's open
           doorway at waist height. The doors' openings were walked in the order of the bays, from the lift DOWN the corridor,
           while this walk goes UP it from the far end: the first door's gap ran the rail from the far end to the door nearest
           the lift, and the end ran it back again, so the rail and the skirting crossed EVERY door, twice over most of the
           corridor, in the same place. wallRun sorts its openings; this walk now does too) */
        let at = ze;
        for (const op of ops.slice().sort((p, q) => p.a0 - q.a0).concat([{ a0: zl, a1: zl }])) {
          if (op.a0 - at > 0.05) { boxW(mFrame, face - side * 0.012, 1.0, (at + op.a0) / 2, 0.024, 0.035, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16);
                                   boxW(mSkirt, face - side * 0.008, 0.05, (at + op.a0) / 2, 0.016, 0.1, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16); }
          at = op.a1; }
        BAYS.forEach((b, i) => {
          const no = F * 100 + 2 * i + (side < 0 ? 1 : 2), zc = Z + doorZ(i, F), key = String(no);
          archZ(face, -side, zc - DOOR_W / 2, zc + DOOR_W / 2, DOOR_H);
          /* (M7: on the room's face the leaf stood in a bare hole in the plaster, no casing round it (the endings' pictures from
             inside 916): the corridor's architrave laid on that face too, its hinge side 2 cm wider of the opening so the leaf,
             opened into the room on its pivot at the opening's edge, clears it) */
          { const rf = face + side * wd, t = 0.022, xx = rf + side * t / 2, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2;
            boxW(mFrame, xx, DOOR_H / 2, z0 - 0.055, t, DOOR_H, 0.07, 63); boxW(mFrame, xx, DOOR_H / 2, z1 + 0.035, t, DOOR_H, 0.07, 63);
            boxW(mFrame, xx, DOOR_H + 0.035, (z0 - 0.02 + z1) / 2, t, 0.07, z1 - z0 + 0.16, 63); }
          /* (and its stop: the leaf shuts against a strip round the opening on its corridor side, which closes the 6 mm either
             side of the leaf that the corridor's carpet and light showed through from the room, build 60's desktop picture; on
             the corridor side of the shut leaf, so the leaf swings away from it into the room) */
          { const lxs = face + side * (wd - 0.03), sx = lxs - side * 0.03, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2;
            boxW(mFrame, sx, DOOR_H / 2, z0 + 0.012, 0.015, DOOR_H, 0.024, 63); boxW(mFrame, sx, DOOR_H / 2, z1 - 0.012, 0.015, DOOR_H, 0.024, 63);
            boxW(mFrame, sx, DOOR_H - 0.012, zc, 0.015, 0.024, DOOR_W, 63); }
          /* (R14, photographed on a phone: the wall's own thickness under every door had no floor, the sky's colour showing in
             a strip at its foot, 12 cm across under an open door (304's, looked down at from inside it) and 7 in front of a
             shut one: a threshold of the frame's wood laid across it, 4 mm proud of both floors (v19.3: never a plane with
             another) and a centimetre onto each) */
          { const xa = side > 0 ? X + COR.x1 - 0.01 : X + COR.x0 - wd - 0.01, xb = side > 0 ? X + COR.x1 + wd + 0.01 : X + COR.x0 + 0.01;
            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 4 | 8 | 16); }      // (25 Dec 2026, H-SPEED: its two edges too, 4 mm high: seen along the floor, the city below shone in under it)
          /* the leaf recessed to the room's side of the wall; a door the story opens hangs on its own pivot */
          const lx = side > 0 ? X + COR.x1 + wd - 0.03 : X + COR.x0 - wd + 0.03;
          if (opens.includes(no)) {
            const piv = new THREE.Group(); piv.position.set(lx, 0, zc - DOOR_W / 2 + 0.006); G.add(piv);
            const sol = solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc);
            /* (R14, the clip scan's "things he can walk into": the leaf open against the room's wall had no solid, so he
               walked through it into the corner behind it, the lens inside the door: its own solid once it stands open,
               along where it stands (95 degrees in from its hinge), taken away while it is not) */
            const pz = zc - DOOR_W / 2 + 0.006, leafSol = solidBox(DOOR_W - 0.01, 2.2, 0.1, lx + side * 0.442, -5, pz - 0.039);
            const led = M({ color: LED55.idle[0], roughness: 0.3, emissive: LED55.idle[1] });   // (R20 of e5c3: its own lamp)
            flush(G); leafAt(side, no, 0, 0, led); flush(piv);         // (what is batched so far is the floor's, never the door's)
            /* (R20) the reader's glass, where a card is held to it, with the door shut: leafAt's own numbers */
            const reader = new THREE.Vector3(lx - side * (LOCK55.leafT / 2 + LOCK55.pt + 0.0012), LOCK55.gy, pz + (DOOR_W - 0.012) - LOCK55.back);
            R.doors[key] = { piv, sol, leafSol, side, mid, zc, k: 0, led, ledOn: false, reader };
          } else { leafAt(side, no, lx, zc - DOOR_W / 2 + 0.006); solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc); }
        });
      }
      /* THE FAR END (z ze): the fire stairs' door (grey-green steel, its push bar), the green sign over it */
      wallRun(mCD, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1 });
      wallRun(mCW, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1, solid: false });
      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);
      vquadZ(mSteelDark, ze - 0.075, X - 0.55, X + 0.55, -0.05, DOOR_H + 0.06, 1);      // (25 Dec 2026, H-SPEED: the stairs behind it are dark; the five millimetres round it showed the city's lights in a bright hair)
      bar(mSteel, [X - 0.36, 1.0, ze + 0.02], [X + 0.32, 1.0, ze + 0.02], 0.018, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * 0.34, 1.0, ze + 0.02], [X + s * 0.34, 1.0, ze - 0.005], 0.012, 8);
      archX(ze, 1, X - 0.45, X + 0.45, DOOR_H, mSteelDark);
      solidBox(0.9, 2.2, wd, X, 1.1, ze - wd / 2);
      quadUV(mExit, [X - 0.22, 2.24, ze + 0.012], [X + 0.22, 2.24, ze + 0.012], [X + 0.22, 2.4, ze + 0.012], [X - 0.22, 2.4, ze + 0.012]);
      rbox(mWhite, X, 2.32, ze + 0.005, 0.47, 0.19, 0.012, 0.004);
      /* THE LIFT'S END (z zl): its opening in a brushed steel surround, the two doors that part from the middle, the floor's
         number over them, the call buttons on the right; the car behind */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      /* (its -z face the corridor's paint, its +z face the car's steel: wallRun draws face 1 (+z) in its first material) */
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, LO, { sides: 3, mat2: mCD });
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, LO, { sides: 3, mat2: mCW, solid: false });
      archX(zl, -1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      archX(zl + wd, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      /* (R10: the number 3 mm off its dark bezel's face: it lay in the bezel's own plane) */
      quadUV(mLiftNum, [X + 0.16, 2.2, zl - 0.033], [X - 0.16, 2.2, zl - 0.033], [X - 0.16, 2.36, zl - 0.033], [X + 0.16, 2.36, zl - 0.033]);
      rbox(mSteelDark, X, 2.28, zl - 0.02, 0.38, 0.22, 0.02, 0.004);
      rbox(mSteel, X + 0.66, 1.12, zl - 0.012, 0.1, 0.22, 0.016, 0.003);
      const btn = B({ color: 0x504a40 });
      for (const y of [1.06, 1.18]) lathe(btn, [[0.0, 0], [0.018, 0], [0.018, 0.006], [0.0, 0.008]], X + 0.66, y, zl - 0.02, 14);
      /* the car: brushed steel all round, a dark stone floor, a handrail at the back, its panel and its own number, its
         ceiling's light and the little fan's grille */
      const cz0 = Z + CAR.z0, cz1 = Z + CAR.z1;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002);
      /* (R14: and the lift's doorway the same, the wall's thickness between the corridor's tiles and the car's floor: its
         doors' sill, brushed steel, 4 mm proud) */
      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 1 | 2 | 16);      // (and its edges: down the whole corridor the city showed in a line under the doors)
      ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      vquadX(mCar, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mCar, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mCar, cz1, X + CAR.x0, X + CAR.x1, 0, CAR.h, -1);
      /* (its sheets: three to a wall, a dark joint between two of them and the lit lip beside it; a dark kick plate at the foot; and the shadow gap round the ceiling) */
      { const W3 = (CAR.x1 - CAR.x0) / 3; for (const s of [-1, 1]) { const a = s * W3 / 2; boxW(mCarJoint, X + a, CAR.h / 2, cz1 - 0.0015, 0.007, CAR.h, 0.003); boxW(mCarLip, X + a - s * 0.0055, CAR.h * 0.62, cz1 - 0.0015, 0.0022, CAR.h * 0.76, 0.003);
          for (const t of [-1, 1]) { const w = t < 0 ? CAR.x0 + 0.0015 : CAR.x1 - 0.0015, z = (cz0 + cz1) / 2 + a; boxW(mCarJoint, X + w, CAR.h / 2, z, 0.003, CAR.h, 0.007); boxW(mCarLip, X + w, CAR.h * 0.62, z - s * 0.0055, 0.003, CAR.h * 0.76, 0.0022); } }
        boxW(mSteelDark, X, 0.06, cz1 - 0.004, CAR.x1 - CAR.x0, 0.12, 0.008); for (const t of [CAR.x0 + 0.004, CAR.x1 - 0.004]) boxW(mSteelDark, X + t, 0.06, (cz0 + cz1) / 2, 0.008, 0.12, cz1 - cz0);
        boxW(mCarJoint, X, CAR.h - 0.012, cz1 - 0.006, CAR.x1 - CAR.x0, 0.024, 0.012); for (const t of [CAR.x0 + 0.006, CAR.x1 - 0.006]) boxW(mCarJoint, X + t, CAR.h - 0.012, (cz0 + cz1) / 2, 0.012, 0.024, cz1 - cz0); }
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz1, X + CAR.x1 + 0.1, cz1 + 0.1);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz1 - 0.05], [X + CAR.x1 - 0.12, 0.92, cz1 - 0.05], 0.016, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.05], [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.002], 0.012, 8);
      rbox(mSteelDark, X + CAR.x1 - 0.008, 1.15, cz0 + 0.35, 0.012, 0.5, 0.16, 0.004);
      for (let k = 0; k < 7; k++) lathe(btn, [[0.0, 0], [0.012, 0], [0.012, 0.004], [0.0, 0.006]], X + CAR.x1 - 0.016, 0.96 + k * 0.055, cz0 + 0.35, 12);
      /* (R10, "in the lift, the floor number display is clipped": at 2.12 to 2.24 m, 1 cm off the wall, its lower half lay
         behind the doorway frame's top bar (archX: 2.10 to 2.17 m, standing 2.2 cm off the wall); raised clear of it on a
         dark bezel of its own, 4 cm under the car's ceiling) */
      rbox(mSteelDark, X, 2.25, zl + wd + 0.01, 0.30, 0.15, 0.02, 0.004);
      quadUV(mLiftNum, [X - 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.19, zl + wd + 0.023], [X + 0.12, 2.31, zl + wd + 0.023], [X - 0.12, 2.31, zl + wd + 0.023]);
      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32);
      /* the doors: two brushed leaves on their own groups, sliding into the wall's pocket (liftDoors) */
      flush(G);
      const doorsG = new THREE.Group(); G.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl + wd / 2);
      R.lift = { lL, lR, sol: lsol, k: -1, btn };
      /* THE WALL LAMPS: a pair facing each other across the corridor on EVERY BAY'S LINE, so between a pair's two doors or in
         the middle of the long wall between pairs, no door's frame within 18 cm (build 14, the corridor read from the lift and
         up close against the plan's 6.1: at 1.2 m from the lift's wall and every 4.2 m on, every second door's frame ran over
         a lamp's back plate, and each shade floated off its plate with nothing holding it). Each a brass back plate, a short
         brass arm under the shade to a stem and its socket, a fabric drum lit from inside (its inside seen from below), its
         painted pools on the wall round it and on the carpet (lampK: a lamp's light, 0 out to 1) */
      for (let i = 0; i <= NBAY; i++) {
        const lz = Z + BAYS[0][0] - i * BAY_W;
        for (const s of [-1, 1]) {
          const fx = s < 0 ? X + COR.x0 : X + COR.x1, mt = B({ color: 0xffe2b0, side: THREE.DoubleSide }), sx = fx - s * 0.15;
          rbox(mBrass, fx - s * 0.008, 1.93, lz, 0.016, 0.22, 0.11, 0.004);
          bar(mBrass, [fx - s * 0.016, 1.858, lz], [sx, 1.858, lz], 0.0065, 8);
          bar(mBrass, [sx, 1.852, lz], [sx, 1.935, lz], 0.009, 10);
          lathe(mBrass, [[0.0, 0], [0.016, 0], [0.016, 0.03], [0.0, 0.03]], sx, 1.935, lz, 12);
          const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.2, 28, 1, true), mt); shade.position.set(sx, 1.97, lz); G.add(shade); owned.push(shade.geometry);
          const pw = pool(fx - s * 0.006, 1.95, lz, 1.2, 1.5, 0xffd49a, 0.22, { parent: G, ry: s < 0 ? Math.PI / 2 : -Math.PI / 2, rx: 0 });
          const pf = pool(fx - s * 0.5, 0.006, lz, 1.4, 1.8, 0xffd49a, 0.14, { parent: G });
          R.lamps.push({ mt, pools: [pw, pf], z: lz, k: 1 });
        }
      }
      /* THE CEILING (build 14: it was one bare plane): a plaster cornice stepped three times along both walls and both ends
         (each side's step stopping where the end's same step begins, so no two faces lie in one plane: v19.3); recessed
         downlights down the middle every 2.1 m, lit a warm amber (the plan's 4.4) in white trims, a faint pool of each on the
         carpet (all of them one mesh, one draw), the lamps' entry so lampsAll dims them with the rest (off, their dark discs
         had read as holes in the ceiling); a smoke detector every 6.3 m with its red lamp; two slot diffusers of the air */
      const CORN = [[0.03, 0.1], [0.055, 0.06], [0.075, 0.025]];
      for (const s of [-1, 1]) {
        const fx = s < 0 ? X + COR.x0 : X + COR.x1, fc = s < 0 ? 4 | 32 : 8 | 32;
        for (const [w, h] of CORN) boxW(mCeil, fx - s * w / 2, H - h / 2, (ze + zl) / 2, w, h, zl - ze - 2 * w, fc);
      }
      for (const [zz, f, sg] of [[zl, 2, -1], [ze, 1, 1]]) for (const [w, h] of CORN) boxW(mCeil, X, H - h / 2, zz + sg * w / 2, COR.x1 - COR.x0, h, w, f | 32);
      { const dl = B({ color: 0xffe2bc }), dp = [], du = [], di = [];
        for (let zz = zl - 1.05; zz > ze + 0.6; zz -= 2.1) {
          lathe(mWhite, [[0.058, -0.006], [0.074, -0.006], [0.076, -0.002], [0.076, 0.0]], X, H, zz, 24);
          lathe(dl, [[0.0, -0.0042], [0.058, -0.0042], [0.058, -0.0062]], X, H, zz, 24);
          const k = dp.length / 3, hw = 0.6;
          dp.push(X - hw, 0.0075, zz + hw, X + hw, 0.0075, zz + hw, X + hw, 0.0075, zz - hw, X - hw, 0.0075, zz - hw);
          du.push(0, 0, 1, 0, 1, 1, 0, 1); di.push(k, k + 1, k + 2, k, k + 2, k + 3); }
        const g = new THREE.BufferGeometry(); owned.push(g);
        g.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(du, 2)); g.setIndex(di);
        const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffd8a8, transparent: true, opacity: 0.075, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m);
        const q = new THREE.Mesh(g, m); q.name = 'the downlights\' pools'; q.renderOrder = 2; G.add(q);
        const rec = { q, m, o0: 0.075, look: null, rlIn: Z < -40 ? 'c12' : 'c9' }; pools.push(rec);
        R.lamps.push({ mt: dl, pools: [rec], z: null, k: 1 }); }
      for (let zz = zl - 2.1; zz > ze + 0.6; zz -= 6.3) {
        lathe(mWhite, [[0.0, -0.034], [0.03, -0.032], [0.05, -0.026], [0.056, -0.016], [0.056, 0.0]], X, H, zz, 24);
        lathe(mLedRed, [[0.0, -0.0365], [0.0035, -0.036], [0.0045, -0.033]], X + 0.022, H, zz, 8);
      }
      for (const zz of [Z - 9.2, Z - 21.8]) {
        rbox(mWhite, X, H - 0.005, zz, 0.13, 0.01, 1.0, 0.003);
        for (const o of [-0.032, 0, 0.032]) boxW(mSlot, X + o, H - 0.012, zz, 0.014, 0.0004, 0.94, 32);
      }
      /* THE FIRE FITTINGS AND THE SIGNS (build 14; the plan's 6.1: a real floor has them): the hose reel's red cabinet on the
         left wall, its glass front the signs' sheet's; the extinguisher hung on its bracket on the right wall, its hose and
         valve, its sign over it; the floor's evacuation plan framed by the lift; "in case of fire do not use the lift" over
         the call buttons. Each its solid (furniture is a column from the floor: v5.03) */
      const FT = FIT55[F] || {};
      if (FT.hose != null) {
        const hz = Z + FT.hose, hx = X + COR.x0, fxh = hx + 0.2015;
        rbox(mFireRed, hx + 0.1, 1.2, hz, 0.2, 0.92, 0.72, 0.012);
        quadPart(mSigns, [fxh, 0.75, hz + 0.35], [fxh, 0.75, hz - 0.35], [fxh, 1.65, hz - 0.35], [fxh, 1.65, hz + 0.35], SIGN55.hose);
        solidBox(0.2, 1.2, 0.72, hx + 0.1, 0.6, hz);
      }
      if (FT.ext != null) {
        const ez = Z + FT.ext, wx = X + COR.x1, ex = wx - 0.095, sxx = wx - 0.003;
        rbox(mSteelDark, wx - 0.006, 0.86, ez, 0.012, 0.3, 0.05, 0.003);
        lathe(mSteelDark, [[0.077, 0.83], [0.082, 0.83], [0.082, 0.86], [0.077, 0.86]], ex, 0, ez, 24);
        lathe(mFireRed, [[0.0, 0.55], [0.068, 0.55], [0.075, 0.562], [0.075, 0.95], [0.068, 0.99], [0.05, 1.02], [0.024, 1.035], [0.0, 1.038]], ex, 0, ez, 28);
        lathe(mBlackRub, [[0.0, 1.036], [0.02, 1.036], [0.02, 1.08], [0.0, 1.08]], ex, 0, ez, 14);
        bar(mSteel, [ex, 1.086, ez], [ex - 0.075, 1.104, ez], 0.006, 6);
        bar(mSteel, [ex, 1.066, ez], [ex - 0.068, 1.056, ez], 0.006, 6);
        latheX(mWhite, [[0.016, 0], [0.016, 0.006], [0.0, 0.008]], ex - 0.016, 1.058, ez - 0.012, -1, 16);
        bar(mBlackRub, [ex + 0.004, 1.05, ez + 0.02], [ex - 0.01, 0.98, ez + 0.084], 0.009, 8);
        bar(mBlackRub, [ex - 0.01, 0.98, ez + 0.084], [ex - 0.02, 0.73, ez + 0.09], 0.009, 8);
        bar(mBlackRub, [ex - 0.02, 0.73, ez + 0.09], [ex - 0.02, 0.665, ez + 0.09], 0.013, 8);
        quadPart(mSigns, [sxx, 1.36, ez - 0.15], [sxx, 1.36, ez + 0.15], [sxx, 1.56, ez + 0.15], [sxx, 1.56, ez - 0.15], SIGN55.ext);
        solidBox(0.18, 1.2, 0.22, ex, 0.6, ez);
      }
      { const pz = Z + 2.4, px = X + COR.x0, qx = px + 0.0115;
        rbox(mSteel, px + 0.005, 1.54, pz, 0.01, 0.35, 0.48, 0.003);
        quadPart(mSigns, [qx, 1.38, pz + 0.225], [qx, 1.38, pz - 0.225], [qx, 1.70, pz - 0.225], [qx, 1.70, pz + 0.225], F === 12 ? SIGN55.plan12 : SIGN55.plan9); }
      /* a ROOM SERVICE TRAY left on the floor beside a neighbour's door (911's, the left wall), clear of its frame: the tray,
         a plate under its steel cover, a side plate with a crumpled napkin, a glass, the bill's folder (the plan's 6.1) */
      if (FT.tray) {
        const bi = (FT.tray % 100 - 1) >> 1, side = FT.tray % 2 ? -1 : 1, zc = Z + doorZ(bi, F);
        const tx = (side < 0 ? X + COR.x0 : X + COR.x1) - side * 0.22, tz = zc + 0.86;
        rbox(mTrayBlk, tx, 0.011, tz, 0.34, 0.018, 0.46, 0.006);
        lathe(mPlate, [[0.0, 0.02], [0.085, 0.02], [0.11, 0.028], [0.12, 0.036]], tx, 0, tz - 0.07, 32);
        lathe(mSteel, [[0.112, 0.024], [0.112, 0.04], [0.105, 0.07], [0.088, 0.097], [0.06, 0.115], [0.03, 0.123], [0.0, 0.125]], tx, 0, tz - 0.07, 32);
        lathe(mSteel, [[0.0, 0.124], [0.008, 0.125], [0.014, 0.134], [0.012, 0.141], [0.0, 0.143]], tx, 0, tz - 0.07, 12);
        lathe(mPlate, [[0.0, 0.02], [0.05, 0.02], [0.068, 0.026], [0.075, 0.031]], tx - 0.06, 0, tz + 0.13, 24);
        rbox(mNapkin, tx - 0.06, 0.04, tz + 0.13, 0.09, 0.026, 0.07, 0.012, 0.5);
        rbox(mNapkin, tx - 0.045, 0.05, tz + 0.12, 0.05, 0.02, 0.05, 0.01, -0.3);
        lathe(mGlassCup, [[0.0, 0.02], [0.03, 0.02], [0.035, 0.13], [0.033, 0.132], [0.027, 0.026], [0.0, 0.026]], tx + 0.09, 0, tz + 0.14, 20);
        rbox(mTrayBlk, tx + 0.1, 0.024, tz + 0.02, 0.08, 0.008, 0.14, 0.003, 0.15);
        solidBox(0.36, 1.2, 0.48, tx, 0.6, tz);
      }
      /* the HOUSEKEEPING CART parked for the night along the left wall (Meshy, his way: props/PROMPTS.txt 10), its shelves to
         the corridor, between the tray and the bay's lamp */
      if (FT.cart != null && have(WK.trolley)) place('cart' + F, WK.trolley, X + COR.x0 + 0.22, 0, Z + FT.cart, Math.PI / 2, { parent: G, h: 1.1, solid: [1.26, 0.42, 1.2] });
      { const qz = zl - 0.0045, x0 = X + 0.54, x1 = X + 0.78;
        rbox(mWhite, (x0 + x1) / 2, 1.48, zl - 0.0015, 0.25, 0.13, 0.003, 0.001);
        quadPart(mSigns, [x1, 1.42, qz], [x0, 1.42, qz], [x0, 1.54, qz], [x1, 1.54, qz], SIGN55.lift); }
      flush(G);
      FLOORS[F] = R;
      return R;
    }

    /* the doors the story opens: `k` 0 shut, 1 wide (95 degrees into the room); its solid gone once it is open */
    /* (R20) a door's card lamp: green as a card is read (`on`), else dim red; and where its reader's glass is (door shut) */
    function doorLed(F, no, on) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D || !D.led || D.ledOn === !!on) return;
      D.ledOn = !!on; const c = on ? LED55.go : LED55.idle; D.led.color.setHex(c[0]); D.led.emissive.setHex(c[1]);
    }
    function doorReader(F, no) { const R = FLOORS[F], D = R && R.doors[String(no)]; return D ? D.reader.clone() : null; }
    function doorOpen(F, no, k) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D) return;
      /* (R12: swung 88 degrees, not 95: wide open its free edge went 3 cm into the entry's wall, tools/probes/e5c5clips.mjs) */
      D.k = k; D.piv.rotation.y = D.side * k * 88 * DEG; if (D.sill) D.sill.visible = k < 0.03;
      D.sol.position.y = k > 0.08 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(D.sol, k > 0.08);
      if (D.leafSol) { D.leafSol.position.y = k > 0.95 ? 1.1 : -5; if (typeof reblock === 'function') reblock(D.leafSol, !(k > 0.95)); }
    }
    /* a lift's doors on a floor (9, 12, or 'L' the lobby): `k` 0 shut, 1 open, each leaf 0.44 m into the wall */
    function liftDoors(F, k) {
      const R = FLOORS[F]; if (!R || !R.lift) return;
      const L = R.lift; k = c01(k); if (Math.abs(k - L.k) < 1e-4) return; L.k = k;
      for (const g of [L.lL, L.lR]) g.position.x = g.userData.s * 0.44 * k;
      L.sol.position.y = k > 0.6 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(L.sol, k > 0.6);
    }
    /* (R68) THE LOBBY'S GLASS DOORS, their two leaves sliding apart (k 0 shut, as they always stood, 1 open): the opening walks
       him in through them (c_yfilm.js picOpen). The leaves are built with the porch */
    const LOBDOORS = { l: new THREE.Group(), r: new THREE.Group(), k: -1 };
    LOBDOORS.l.name = 'the lobby\'s glass door, left'; LOBDOORS.r.name = 'the lobby\'s glass door, right';
    function lobbyDoors(k) { k = c01(k); if (Math.abs(k - LOBDOORS.k) < 1e-4) return; LOBDOORS.k = k; const e = smo(k);
      LOBDOORS.l.position.x = -0.95 * e; LOBDOORS.r.position.x = 0.95 * e; }
    /* the call button lit (pressed) on a floor */
    function liftCall(F, on) { const R = FLOORS[F]; if (R && R.lift) R.lift.btn.color.setHex(on ? 0xffc860 : 0x504a40); }
    /* a wall lamp's light (0 out, 1 on), its pools with it */
    function lampK(F, i, k) {
      const R = FLOORS[F], T = R && R.lamps[i]; if (!T) return;
      k = Math.max(0, Math.min(1.4, k)); if (Math.abs(k - T.k) < 1e-3) return; T.k = k;
      const v = 0.12 + 0.88 * Math.min(1, k); T.mt.color.copy(T.c0 || (T.c0 = T.mt.color.clone())).multiplyScalar(v);      // (its own built colour: written as numbers of another colour space, every shade stood paler for good once it had flickered)
      for (const p of T.pools) { p.m.opacity = p.o0 * k * (POOLGAIN[lookNameW] || 1); p.q.visible = k > 0.01; }   // (R33: the look's pool gain kept)
    }
    function lampsAll(F, k) { const R = FLOORS[F]; if (R) for (let i = 0; i < R.lamps.length; i++) lampK(F, i, k); }

    /* ================================================================ A ROOM (914 his, 916 hers, 1203 and 1205 the endings'),
       behind the door of bay `bi` on side `side` (1 the corridor's right, -1 its left) of floor `F` (its origin `P`). Built in
       the room's own terms, so a pair are true mirror images (the plan's 6.1): `e` metres in from the corridor wall's room
       face toward the window (0 to RIN.D), `d` metres out from THE WALL THE PAIR SHARES toward the room's other wall (0 to
       W). The wall they share holds, from the corridor in: the bathroom's back, the bed's padded headboard with a lamp on a
       table each side, and the dressing table with its big framed mirror; the room's other wall the wardrobe by the entry,
       the luggage rack, the television on its low cabinet facing the bed, the minibar and the kettle; the window across the
       far end, an armchair by it; the air conditioner high on the other wall. `o.look` the name its painted light answers
       to (its lamps `<look>Lamp`, its main light `<look>Light`); `o.walls`/`o.floor` its paint (the twelfth floor's own) */
    const ROOMS = {}, LOBCHAIR = { at: null, ry: 0 };
    /* (R33, C3) a television's static: grey snow with a faint roll, its offset jumped every frame it shows (tvStatic) */
    const snowTex = (() => { const [c, x] = wCanvas(160, 96), img = x.createImageData(160, 96), r = rng(55420);
      for (let j = 0; j < 96; j++) { const roll = 0.85 + 0.15 * Math.sin(j / 96 * Math.PI * 2); for (let i = 0; i < 160; i++) { const v = Math.round(255 * Math.pow(r(), 1.6) * roll), q = (j * 160 + i) * 4;
        img.data[q] = v; img.data[q + 1] = v; img.data[q + 2] = Math.min(255, v + 8); img.data[q + 3] = 255; } }
      x.putImageData(img, 0, 0); const t = tex(done(THREE, c, true)); t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; return t; })();
    function tvStatic(name, k, t = 0) {
      const R = ROOMS[name]; if (!R || !R.snow) return;
      R.snow.opacity = Math.max(0, Math.min(1, k)); R.snow.visible = k > 0.01;
      if (k > 0.01) { const f = Math.floor(t * 30); snowTex.offset.set((f * 0.37) % 1, (f * 0.61) % 1); }
    }
    /* (R33, the AAA pass's C4: "the glimpses shimmer and hum to be found") THE GLIMPSES' SHIMMER: a soft cold light breathing over
       each glimpse's thing while Spirit Vision is open and it is there to be found (c_play.js glimTick), a wide halo and a small
       bright core that flickers, on the world's own soft dot; drawn over what stands at its depth (a card of light low by a
       bed is cut by the floor as a hard line otherwise: the v25.5 rule). `glimmer(list, t)` lays them ([{ x, y, z, k }], k
       0..1); null hides every one */
    /* (21 Dec 2026, R65: photographed in her room with his sight fully open, the shimmer was a DARK SMUDGE. Spirit Vision draws
       the world as a negative in black and white (Chad's own rule for it, v27.0), and the shimmer's two cards of additive light
       were drawn INTO the world, so the negative turned them dark: a shadow where a soft cold light was meant. Each glimpse's
       light is now drawn by the vision itself, as its spirits are (ctx.spirit: the vision's own layer, laid on over the
       negative in its own colour, with its glow; never drawn outside it): an orb of cold light round the thing and a small
       bright core that flickers. Made with the world, so the engine makes their programs ready under the curtain (main.js
       warmWorld draws every spirit through the vision's layer); on a device the vision cannot draw on, nothing is made and
       nothing shows) */
    const GLIM = [];
    const glimOrb = (r, o) => {
      const bm = new THREE.MeshBasicMaterial(), m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), bm);
      m.visible = false; m.renderOrder = 6; world.add(m);
      const sp = ctx.spirit ? ctx.spirit(m, o) : null;
      bm.dispose();
      if (!sp) { world.remove(m); m.geometry.dispose(); return null; }
      return { m, sp };
    };
    for (let i = 0; i < 3; i++) GLIM.push({
      /* (bright at its middle and thinning to nothing at its edge, the rim term taken away from the fill: a flat disc read as
         a sticker, build 150's first picture; never below zero at the very edge, 0.9 - 0.8) */
      halo: glimOrb(0.22, { color: 0xbcd8ff, fill: 0.9, rim: -0.8, power: 0.9, flicker: 0.1, xray: 0.55 }),
      core: glimOrb(0.055, { color: 0xf4f9ff, fill: 1.8, rim: -1.4, power: 0.8, flicker: 0.45, xray: 0.55 }) });
    function glimmer(list, t = 0) {
      const L = list || [];
      for (let i = 0; i < GLIM.length; i++) {
        const g = GLIM[i], q = L[i], k = q ? Math.max(0, Math.min(1, +q.k || 0)) : 0, on = k > 0.002;
        if (g.halo) g.halo.m.visible = on;
        if (g.core) g.core.m.visible = on;
        if (!on) continue;
        /* (a slow breath under a quick uneven flicker: never a steady lamp) */
        const b = 0.72 + 0.28 * Math.sin(t * 2.3 + i * 1.7), f = 0.7 + 0.3 * Math.abs(Math.sin(t * 11.3 + i * 2.1) * Math.sin(t * 6.7 + i));
        if (g.halo) { g.halo.m.position.set(q.x, q.y, q.z); g.halo.m.scale.setScalar(0.85 + 0.15 * b); g.halo.sp.set('uAlpha', 0.75 * k * b); }
        if (g.core) { g.core.m.position.set(q.x, q.y + 0.015, q.z); g.core.m.scale.setScalar(0.8 + 0.3 * f); g.core.sp.set('uAlpha', k * f); }
      }
    }
    function roomKit(name, F, P, side, bi, G, o = {}) {
      const low = sharedLow(F, bi), dir = low ? 1 : -1, H = RIN.h;
      const zs = P.z + (low ? BAYS[bi][1] + COR.wall / 2 : BAYS[bi][0] - COR.wall / 2);   // the shared wall's room face
      const W = BAY_W - COR.wall, D = RIN.D;
      const X = (e) => P.x + side * (RIN.x0 + e), Z = (d) => zs + dir * d;
      const lo = (a, b) => Math.min(a, b), hi = (a, b) => Math.max(a, b);
      /* a face named in the room's terms: E toward the window, e toward the corridor, Dd away from the shared wall, d toward it */
      const FE = side > 0 ? 4 : 8, Fe = side > 0 ? 8 : 4, FD = dir > 0 ? 1 : 2, Fd = dir > 0 ? 2 : 1;
      const box = (mat, e, y, d, we, h, wd, faces = 63) => {
        let f = faces & (16 | 32); if (faces & 4) f |= FE; if (faces & 8) f |= Fe; if (faces & 1) f |= FD; if (faces & 2) f |= Fd;
        boxW(mat, X(e), y, Z(d), we, h, wd, f);
      };
      const rb = (mat, e, y, d, we, h, wd, r = 0.01) => rbox(mat, X(e), y, Z(d), we, h, wd, r);
      /* (build 7) THE FURNITURE'S FRONTS, laid on a carcass's face at `dF` (in the room's d), standing out toward `out` (+1
         toward the other wall, -1 toward the shared one): a door as a slab with its frame of rails and stiles standing 8 mm
         proud (so its middle reads as a sunk panel, by its own edges in the room's light, never painted); a drawer's front;
         a brass bar pull on two posts; a knob; an open shelf's shadowed inside */
      const door = (e, y, dF, out, we, h, fw = 0.065) => {
        rb(mWood, e, y, dF + out * 0.008, we, h, 0.016, 0.003);
        const dz = dF + out * 0.02;
        rb(mWood, e, y + h / 2 - fw / 2, dz, we, fw, 0.008, 0.002); rb(mWood, e, y - h / 2 + fw / 2, dz, we, fw, 0.008, 0.002);
        rb(mWood, e - we / 2 + fw / 2, y, dz, fw, h - 2 * fw, 0.008, 0.002); rb(mWood, e + we / 2 - fw / 2, y, dz, fw, h - 2 * fw, 0.008, 0.002);
      };
      const drawer = (e, y, dF, out, we, h) => rb(mWood, e, y, dF + out * 0.009, we, h, 0.018, 0.004);
      const pull = (e, y, dF, out, len = 0.12, up = false) => {
        rb(mBrass, e, y, dF + out * 0.042, up ? 0.012 : len, up ? len : 0.012, 0.012, 0.004);
        for (const k of [-1, 1]) rb(mBrass, e + (up ? 0 : k * len * 0.38), y + (up ? k * len * 0.38 : 0), dF + out * 0.03, 0.009, 0.009, 0.026, 0.002);
      };
      const knob = (e, y, dF, out) => rb(mBrass, e, y, dF + out * 0.03, 0.026, 0.026, 0.026, 0.011);
      const shelfIn = (e, y, dF, out, we, h) => rb(mShelfIn, e, y, dF + out * 0.001, we, h, 0.002, 0.001);
      const sol = (e0, d0, e1, d1, h = 2.2) => solidXZ(lo(X(e0), X(e1)), lo(Z(d0), Z(d1)), hi(X(e0), X(e1)), hi(Z(d0), Z(d1)), h);
      /* a wall at e (along the room's width) facing the room (+e) or out; a wall at d facing the room (+d) */
      const wallE = (mat, e, t, d0, d1, opens, ow = {}) => wallRun(mat, 'z', X(e), t, lo(Z(d0), Z(d1)), hi(Z(d0), Z(d1)), 0, H,
        opens.map(q => ({ a0: lo(Z(q.d0), Z(q.d1)), a1: hi(Z(q.d0), Z(q.d1)), y0: q.y0, y1: q.y1 })), Object.assign({ sides: side > 0 ? 1 : 2 }, ow));
      const wallD = (mat, d, t, e0, e1, opens, ow = {}) => wallRun(mat, 'x', Z(d), t, lo(X(e0), X(e1)), hi(X(e0), X(e1)), 0, H,
        opens.map(q => ({ a0: lo(X(q.e0), X(q.e1)), a1: hi(X(q.e0), X(q.e1)), y0: q.y0, y1: q.y1 })), Object.assign({ sides: dir > 0 ? 1 : 2 }, ow));
      const wPaint0 = o.walls || mRoomWall, fl = o.floor || mRoomFloor;
      const R = { name, F, P, side, bi, dir, zs, W, D, X, Z, curtains: [], look: o.look || name };
      floor(fl, lo(X(0), X(D)), lo(Z(0), Z(W)), hi(X(0), X(D)), hi(Z(0), Z(W)), 0);
      ceilQ(mCeil, lo(X(0), X(D)), lo(Z(0), Z(W)), hi(X(0), X(D)), hi(Z(0), Z(W)), H);
      /* THE WALLS' ROOM FACES (the corridor's wall holds its own solid): the door's wall, the window's wall, the shared wall,
         the other wall */
      const dd = Math.abs(P.z + doorZ(bi, F) - zs);                                        // the door's middle, from the shared wall
      wallE(wPaint0, -COR.wall / 2, COR.wall, 0, W, [{ d0: dd - DOOR_W / 2, d1: dd + DOOR_W / 2, y0: 0, y1: DOOR_H }], { solid: false, reveals: false, caps: false });
      const win = { d0: 0.45, d1: W - 0.45, y0: 0.55, y1: 2.42 };
      wallE(wPaint0, D + 0.06, 0.12, 0, W, [win]);
      wallD(wPaint0, -0.06, 0.12, 0, D, []);
      wallD(wPaint0, W + 0.06, 0.12, 0, D, [], { sides: dir > 0 ? 2 : 1 });
      box(mSkirt, D / 2, 0.04, 0.006, D, 0.08, 0.012, 1 | 16); box(mSkirt, D / 2, 0.04, W - 0.006, D, 0.08, 0.012, 2 | 16);
      /* THE WINDOW: floor to near the ceiling, a dark aluminium frame in three panes, its sill low */
      vquadX(mGlass, X(D) - side * 0.02, lo(Z(win.d0), Z(win.d1)), hi(Z(win.d0), Z(win.d1)), win.y0, win.y1, -side);
      for (const q of [win.d0 + 0.02, (win.d0 + win.d1) / 2, win.d1 - 0.02]) box(mAlu, D - 0.02, (win.y0 + win.y1) / 2, q, 0.05, win.y1 - win.y0, 0.04);
      for (const yy of [win.y0 + 0.02, win.y1 - 0.02]) box(mAlu, D - 0.02, yy, (win.d0 + win.d1) / 2, 0.05, 0.04, win.d1 - win.d0);
      box(mWhite, D - 0.07, win.y0 - 0.02, (win.d0 + win.d1) / 2, 0.14, 0.04, win.d1 - win.d0 + 0.16);
      /* (R49, 21 Dec 2026: "Also the windows, and around the windows, there are empty spaces that can see directly into the
         street below. Build it properly?") THE WINDOW WALL'S ROOM FACE ROUND THE OPENING. Rays cast from inside every room
         found no face where the window wall stands beside, above and below the opening (its run's room side did not draw),
         so past the curtains and the frame the city showed straight through the wall. Laid here as whole boxes in the
         room's own paint: beside the opening each side to the corner, under it to the floor, over it to the ceiling, their
         room face 3 mm proud of the wall's line and their edges 3 mm back from the opening's own reveals (v19.3: no two
         surfaces in one plane) */
      { const e0 = D - 0.003, e1 = D + 0.1, ec = (e0 + e1) / 2, we = e1 - e0, g = 0.003, mid = (win.d0 + win.d1) / 2;
        box(wPaint0, ec, H / 2, (g + win.d0 - g) / 2, we, H - 2 * g, win.d0 - 2 * g);                 // beside, toward the shared wall
        box(wPaint0, ec, H / 2, (win.d1 + g + W - g) / 2, we, H - 2 * g, W - win.d1 - 2 * g);          // beside, toward the other wall
        box(wPaint0, ec, (g + win.y0 - g) / 2, mid, we, win.y0 - 2 * g, win.d1 - win.d0);              // under it, to the floor
        box(wPaint0, ec, (win.y1 + g + H - g) / 2, mid, we, H - win.y1 - 2 * g, win.d1 - win.d0);     // over it, to the ceiling
        /* (25 Dec 2026, H-SPEED: the 3 mm between these boxes and the floor, the ceiling and the side walls let the street's lights in: a broken bright hair along the wall's foot and up both its corners, most of all as the train went by. The same paint once more, 4 cm behind them, wider than every one of those joints) */
        const hid = (e, d0, d1, y0, y1) => box(wPaint0, e + 0.005, (y0 + y1) / 2, (d0 + d1) / 2, 0.01, y1 - y0, d1 - d0, 8), o = 0.2;
        hid(D + 0.04, -o, win.d0 - g, -o, H + o); hid(D + 0.04, win.d1 + g, W + o, -o, H + o); hid(D + 0.046, win.d0 - o, win.d1 + o, -o, win.y0 - g); hid(D + 0.046, win.d0 - o, win.d1 + o, win.y1 + g, H + o); }
      sol(D - 0.45, win.d0 - 0.4, D, win.d1 + 0.4, 1.2);                                 // (the curtains: he stops at them, as at a real window)
      bar(mAlu, [X(D - 0.3), 2.46, Z(win.d0 - 0.35)], [X(D - 0.3), 2.46, Z(win.d1 + 0.35)], 0.012, 8);
      /* THE AIR CONDITIONER high on the other wall by the window: a split unit (CP5.1's pictures: a plain grey box behind the
         decision). Its rounded body, a glossier front panel standing proud with its seam under it, the outlet's dark slot
         across its foot and the louvre's blade before it, the intake's slots along its top, a small display at its right with
         one green lamp. `ac` its middle; its front faces the shared wall (toward d = 0) */
      { const ae = D - 1.0, ad = W - 0.13, ay = 2.3, fr = ad - 0.11;
        rb(mACw, ae, ay, ad, 0.86, 0.28, 0.22, 0.035);
        rb(mACp, ae, ay + 0.035, fr - 0.004, 0.82, 0.18, 0.01, 0.004);
        rb(mACslot, ae, ay - 0.095, fr + 0.004, 0.74, 0.04, 0.012, 0.003);
        rb(mACw, ae, ay - 0.116, fr - 0.014, 0.72, 0.012, 0.05, 0.004);
        rb(mACslot, ae + 0.3, ay - 0.045, fr - 0.009, 0.07, 0.018, 0.004, 0.002);
        rb(mACled, ae + 0.318, ay - 0.045, fr - 0.012, 0.008, 0.008, 0.004, 0.001); }
      /* THE BATHROOM by the entry, against the shared wall (its back is the shared wall's first stretch): its two walls, its
         door ajar onto the entry with its light behind it (a warm slot) */
      const be = 2.0, bd = 1.85;
      wallE(wPaint0, be + 0.05, 0.1, 0, bd + 0.1, [], {});
      wallD(wPaint0, bd + 0.05, 0.1, 0, be + 0.1, [{ e0: 0.55, e1: 1.25, y0: 0, y1: 2.05 }], { sides: 3, ends: 2 });
      sol(0, 0, be + 0.1, bd + 0.1);
      R.bathDoor = [X(0.9), 1.0, Z(bd + 0.1)];
      /* (R25 of the finale: "What is this supposed to be? Why is it empty": the doorway stood open with no door, no frame and
         nothing behind it, the room's carpet running into an empty box. A hotel bathroom's door, SHUT at night with its light
         on: the leaf of the room doors' own wood in the opening, its two panels standing proud on the entry face, a frame
         round it, a brass lever at its latch side, and the light behind it showing in the gap under it and in a thin spill
         on the floor before it (the room's lights keep their names: `<look>Bath`). The bathroom is never walked into (its
         solid) and nothing looks into it */
      { const dF = bd + 0.1, e0 = 0.553, e1 = 1.247, we = e1 - e0, ec = (e0 + e1) / 2, y0 = 0.012, y1 = 2.04, h = y1 - y0, yc = (y0 + y1) / 2, fw = 0.07;
        rb(mDoorWood, ec, yc, dF - 0.01, we, h, 0.04, 0.004);
        for (const [pc, ph] of [[1.52, 0.86], [0.56, 0.82]]) {
          const pz = dF + 0.014, pw = we - 0.18;
          rb(mDoorWood, ec, pc + ph / 2, pz, pw, 0.03, 0.008, 0.002); rb(mDoorWood, ec, pc - ph / 2, pz, pw, 0.03, 0.008, 0.002);
          rb(mDoorWood, ec - pw / 2 + 0.015, pc, pz, 0.03, ph, 0.008, 0.002); rb(mDoorWood, ec + pw / 2 - 0.015, pc, pz, 0.03, ph, 0.008, 0.002); }
        rb(mDoorWood, e0 - fw / 2, (y1 + 0.06) / 2, dF + 0.009, fw, y1 + 0.06, 0.018, 0.003);
        rb(mDoorWood, e1 + fw / 2, (y1 + 0.06) / 2, dF + 0.009, fw, y1 + 0.06, 0.018, 0.003);
        rb(mDoorWood, ec, y1 + 0.06 - fw / 2 + 0.01, dF + 0.009, we + 2 * fw, fw, 0.018, 0.003);
        rb(mBrass, e1 - 0.075, 1.0, dF + 0.016, 0.054, 0.054, 0.012, 0.01);
        rb(mBrass, e1 - 0.075, 1.0, dF + 0.03, 0.016, 0.016, 0.03, 0.004);
        rb(mBrass, e1 - 0.13, 1.0, dF + 0.046, 0.13, 0.02, 0.02, 0.008);
        pool(X(ec), y0 / 2, Z(dF + 0.012), we - 0.02, y0 + 0.004, 0xffd8a0, 0.55, { parent: G, rx: 0, ry: dir > 0 ? 0 : Math.PI, look: R.look + 'Bath' });
        pool(X(ec), 0.006, Z(dF + 0.2), we + 0.1, 0.34, 0xfff0d8, 0.12, { parent: G, look: R.look + 'Bath' }); }
      /* THE BED: its padded headboard on the shared wall, a double, made up in white, a dark red runner across its foot */
      const bedE = 3.6, bedW = 1.62, bedL = 2.05;
      flush(G); const bedG = new THREE.Group(); bedG.name = name + "'s bed drawn in code (a stand-in)"; G.add(bedG); R.bedG = bedG;
      rb(mWood, bedE, 0.17, bedL / 2 + 0.06, bedW + 0.06, 0.26, bedL, 0.02);
      rb(mSheet, bedE, 0.42, bedL / 2 + 0.08, bedW, 0.24, bedL - 0.04, 0.06);
      rb(mRunner, bedE, 0.545, bedL - 0.4, bedW + 0.02, 0.02, 0.45, 0.008);
      for (const s of [-1, 1]) rb(mSheet, bedE + s * 0.4, 0.6, 0.35, 0.66, 0.12, 0.4, 0.05);
      rb(mPadded, bedE, 0.95, 0.04, bedW + 0.3, 1.1, 0.08, 0.03);
      flush(bedG);
      sol(bedE - bedW / 2 - 0.03, 0, bedE + bedW / 2 + 0.03, bedL + 0.08, 0.6);
      R.bed = { e: bedE, w: bedW, L: bedL, top: 0.56, foot: Z(bedL + 0.08), head: Z(0.1), x: X(bedE) };
      if (have(WK.bed)) place(name + 'Bed', WK.bed, X(bedE), 0, Z(bedL / 2 + 0.08), dir > 0 ? 0 : Math.PI, { parent: G, done: () => { R.bedG.visible = false; } });
      /* the two bedside tables, a lamp on each (their warm pools on the shared wall and the floor: the room's light at night);
         the room's switch panel beside the near one (P1: "Turn off the main light") */
      R.lamps = [];
      for (const ne of [bedE - bedW / 2 - 0.38, bedE + bedW / 2 + 0.38]) {
        rb(mWood, ne, 0.28, 0.24, 0.46, 0.56, 0.42, 0.015); sol(ne - 0.23, 0, ne + 0.23, 0.45, 0.6);
        drawer(ne, 0.465, 0.45, 1, 0.41, 0.13); knob(ne, 0.465, 0.468, 1); shelfIn(ne, 0.22, 0.45, 1, 0.38, 0.28);
        lathe(mBrass, [[0.06, 0], [0.06, 0.016], [0.056, 0.02], [0.012, 0.03], [0.012, 0.32], [0.0, 0.32]], X(ne), 0.56, Z(0.22), 40);
        /* the shade OPEN at the top as a real one (its inside lit, the bulb and its fitting seen from above), its linen
           wrapped round it, a binding at each rim (CP5.1: it was a closed cream cone) */
        lathe(mLampShade, [[0.16, 0], [0.11, 0.22]], X(ne), 0.8, Z(0.22), 72);
        lathe(mLampShade, [[0.159, 0.002], [0.109, 0.218]], X(ne), 0.8, Z(0.22), 72, true);
        lathe(mLampShade, [[0.157, -0.004], [0.1625, -0.002], [0.1625, 0.006], [0.157, 0.008]], X(ne), 0.8, Z(0.22), 72);
        lathe(mLampShade, [[0.107, 0.214], [0.1125, 0.216], [0.1125, 0.224], [0.107, 0.226]], X(ne), 0.8, Z(0.22), 72);
        lathe(mBrass, [[0.016, 0], [0.016, 0.045], [0.0, 0.045]], X(ne), 0.88, Z(0.22), 16);
        lathe(mBulb, [[0.0, 0.0], [0.014, 0.004], [0.027, 0.028], [0.03, 0.05], [0.022, 0.072], [0.0, 0.08]], X(ne), 0.925, Z(0.22), 20);
        for (const a of [0, 2.094, 4.189]) bar(mBrass, [X(ne), 1.005, Z(0.22)], [X(ne) + Math.cos(a) * 0.108, 1.02, Z(0.22) + Math.sin(a) * 0.108], 0.0025, 6);
        lathe(mBrass, [[0.012, 0], [0.012, 0.006], [0.006, 0.014], [0.0, 0.016]], X(ne), 1.0, Z(0.22), 12);
        pool(X(ne), 0.95, Z(0.004), 1.9, 1.6, 0xffb060, 0.3, { parent: G, rx: 0, ry: dir > 0 ? 0 : Math.PI, look: R.look + 'Lamp' });
        pool(X(ne), 0.006, Z(0.6), 2.4, 1.9, 0xffb060, 0.2, { parent: G, look: R.look + 'Lamp' });
        /* (M7: with only the lamps on, the ceiling was one flat dark grey slab in every ending's picture: the light out of each
           shade's open top on the ceiling over it, kept to this room's side of the shared wall) */
        pool(X(ne), H - 0.006, Z(0.56), 1.9, 1.1, 0xffb060, 0.16, { parent: G, rx: Math.PI / 2, look: R.look + 'Lamp' });
        glow(X(ne), 0.9, Z(0.22), 0.5, 0xffc070, 0.5, R.look + 'Lamp', G);
        R.lamps.push([X(ne), 0.9, Z(0.22)]);
      }
      R.switchAt = [X(bedE - bedW / 2 - 0.66), 0.95, Z(0.01)];
      /* the switch panel (CP5.1's pictures: a plain grey slab where P1 asks "Turn off the main light"): a cream plate with
         its two rockers standing proud, each with its small lamp line, two screws */
      { const se = bedE - bedW / 2 - 0.66;
        rb(mACp, se, 0.95, 0.008, 0.12, 0.12, 0.012, 0.004);
        for (const k of [-1, 1]) { rb(mACw, se + k * 0.027, 0.95, 0.017, 0.044, 0.072, 0.008, 0.004);
          rb(mACslot, se + k * 0.027, 0.975, 0.0215, 0.012, 0.004, 0.002, 0.001); }
        for (const k of [-1, 1]) rb(mBrass, se, 0.95 + k * 0.05, 0.0148, 0.007, 0.007, 0.002, 0.002); }
      /* THE DRESSING TABLE against the shared wall between the bed and the window, its stool before it, and THE MIRROR over
         it: a big framed glass on two hooks (its own group, so the night can shake it on its hooks and take it off them) */
      const te = 5.85;
      rb(mWood, te, 0.74, 0.25, 1.15, 0.04, 0.5, 0.01);
      for (const s of [-1, 1]) rb(mWood, te + s * 0.52, 0.37, 0.25, 0.05, 0.72, 0.46, 0.008);
      rb(mWood, te + 0.3, 0.6, 0.25, 0.5, 0.2, 0.46, 0.01);
      drawer(te + 0.3, 0.6, 0.48, 1, 0.46, 0.16); pull(te + 0.3, 0.6, 0.498, 1, 0.14);
      sol(te - 0.58, 0, te + 0.58, 0.52, 0.8);
      /* (FRAMES, 23 Dec 2026: from inside the glass the wall between its legs was the brightest thing under the table, a flat cream card: nothing here casts a shadow, v9.3) ITS SHADE on that
         wall and on the floor under it, deepest up under the top, gone a hand below the drawer's line and at the skirting */
      { const shade = (w, h, x, y, z, rx, o) => { const m = B({ map: kneeTex, transparent: true, opacity: o, depthWrite: false }), q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry); q.position.set(x, y, z); q.rotation.order = 'YXZ'; q.rotation.set(rx, dir > 0 ? 0 : Math.PI, 0); q.renderOrder = 1; q.name = name + "'s dressing table's shade"; G.add(q); };
        shade(1.30, 0.78, X(te), 0.37, Z(0.006), 0, 0.86); shade(1.22, 0.62, X(te), 0.007, Z(0.28), -Math.PI / 2, 0.62); }
      lathe(mPadded, [[0.0, 0], [0.19, 0], [0.19, 0.06], [0.0, 0.07]], X(te), 0.4, Z(0.85), 20);
      for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) rb(mWood, te + a * 0.13, 0.2, 0.85 + b * 0.13, 0.03, 0.4, 0.03, 0.006);
      sol(te - 0.2, 0.65, te + 0.2, 1.05, 0.5);
      /* (26 Dec 2026, a judge of ending A at 44.5 s: "the stool's legs with no shade where they meet the floor") ITS OWN SHADE on the carpet: under the seat, a hand past it and gone; and a small dark foot to each leg */
      { const mSt = B({ map: tex(done(THREE, wSoftShade(), false)), transparent: true, opacity: 0.55, depthWrite: false }), st = (x, z, w, k) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, w), mSt); owned.push(q.geometry); q.position.set(X(x), 0.0062 + k * 0.0004, Z(z)); q.rotation.x = -Math.PI / 2; q.renderOrder = 1; q.name = name + "'s stool's shade"; G.add(q); };
        st(te, 0.85, 0.62, 0); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) st(te + a * 0.13, 0.85 + b * 0.13, 0.085, 1); }
      flush(G);
      { const mg = new THREE.Group(); mg.name = name + "'s mirror"; mg.position.set(X(te), 1.55, Z(0.02)); G.add(mg);
        const fw = 0.96, fh = 1.12, ft = 0.045;
        /* (built about its own middle on the wall: x across it, y up, z out of the wall into the room) */
        const ry = dir > 0 ? 0 : Math.PI; mg.rotation.y = ry;
        const frame = new THREE.Group(); mg.add(frame);
        for (const [cx, cy, w, h] of [[0, fh / 2 - 0.03, fw, 0.06], [0, -fh / 2 + 0.03, fw, 0.06], [-fw / 2 + 0.03, 0, 0.06, fh], [fw / 2 - 0.03, 0, 0.06, fh]]) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, ft), mGilt); m.position.set(cx, cy, ft / 2); frame.add(m); owned.push(m.geometry); }
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(fw - 0.1, fh - 0.1, 24, 28), mMirror); glass.position.set(0, 0, ft * 0.6); frame.add(glass); owned.push(glass.geometry);
        const gm = mirrorLive(glass, fw - 0.1, fh - 0.1);                                    // (build 7: the room in the glass)
        /* (M6) its shards, for the night it falls: small pieces of the glass on the dressing table before it, hidden until then */
        const sh = new THREE.Group(); sh.name = name + "'s broken glass"; sh.visible = false; G.add(sh);
        { const Rr = rng(55370 + bi * 7 + (name === 'r916' ? 3 : 0));
          for (let i = 0; i < 9; i++) { const a = 0.012 + Rr() * 0.03, g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, a, 0, a * (0.3 + Rr() * 0.6), a * (Rr() - 0.4), 0, -a * (0.6 + Rr() * 0.5)], 3));
            g.computeVertexNormals(); owned.push(g);
            const m = new THREE.Mesh(g, i % 3 === 0 ? mShard : mShardDark); m.position.set(X(te + (Rr() - 0.5) * 0.9), 0.763 + Rr() * 0.002, Z(0.16 + Rr() * 0.3)); m.rotation.y = Rr() * 6.28; sh.add(m); } }
        R.mirror = { g: mg, frame, glass, w: fw, h: fh, at: [X(te), 1.55, Z(0.02)], face: dir, u: gm.uniforms, shards: sh, pose: 'hang' };
      }
      /* THE OTHER WALL: the wardrobe by the entry, the luggage rack (P1: "Put your bag down"), the television on its low
         cabinet facing the bed, the minibar and the kettle's tray */
      rb(mWood, 1.45, 1.1, W - 0.31, 1.1, 2.2, 0.6, 0.012); sol(0.9, W - 0.62, 2.0, W);
      for (const k of [-1, 1]) { door(1.45 + k * 0.274, 1.14, W - 0.61, -1, 0.535, 1.98); pull(1.45 + k * 0.05, 1.12, W - 0.637, -1, 0.34, true); }
      rb(mSkirt, 1.45, 0.06, W - 0.612, 1.08, 0.1, 0.006, 0.002);
      { const re = 2.52;
        for (let k = 0; k < 5; k++) rb(mWood, re, 0.452, W - 0.43 + k * 0.09, 0.72, 0.026, 0.07, 0.006);
        for (const a of [-1, 1]) { rb(mWood, re + a * 0.32, 0.43, W - 0.25, 0.04, 0.03, 0.4, 0.005);
          for (const b of [-1, 1]) { rb(mWood, re + a * 0.32, 0.215, W - 0.25 + b * 0.17, 0.036, 0.43, 0.036, 0.006); rb(mBrass, re + a * 0.32, 0.012, W - 0.25 + b * 0.17, 0.04, 0.024, 0.04, 0.004); }
          rb(mWood, re, 0.1, W - 0.25 + a * 0.17, 0.6, 0.03, 0.022, 0.004); }
        sol(re - 0.38, W - 0.48, re + 0.38, W, 0.5); R.rackAt = [X(re), 0.47, Z(W - 0.25)]; }
      { const ce = bedE + 0.12; rb(mWood, ce, 0.3, W - 0.25, 1.5, 0.6, 0.46, 0.015); sol(ce - 0.75, W - 0.5, ce + 0.75, W, 0.6);
        for (const k of [-1, 1]) { door(ce + k * 0.37, 0.31, W - 0.48, -1, 0.72, 0.5); knob(ce + k * 0.06, 0.4, W - 0.497, -1); }
        rb(mTVBlack, ce, 1.1, W - 0.12, 1.1, 0.64, 0.05, 0.008); box(mScreen, ce, 1.1, W - 0.145, 1.06, 0.6, 0.002, 2);
        /* (R32 and R33, 21 Dec 2026: the AAA pass's C3) the set's static, laid 4 mm over its glass, its own material so it is
           this room's alone: off until the night turns it on (tvStatic) */
        { const mSnow = B({ map: snowTex, transparent: true, opacity: 0, depthWrite: false }); mSnow.visible = false;
          box(mSnow, ce, 1.1, W - 0.149, 1.06, 0.6, 0.002, 2); R.snow = mSnow; }
        R.tvAt = [X(ce), 1.1, Z(W - 0.15)]; }
      { const me = 4.95; rb(mWood, me, 0.42, W - 0.25, 0.8, 0.84, 0.46, 0.015); sol(me - 0.4, W - 0.5, me + 0.4, W, 0.9);
        door(me, 0.42, W - 0.48, -1, 0.74, 0.76); knob(me + 0.3, 0.62, W - 0.497, -1);
        /* (build 7) the kettle's tray on top: a dark tray, two white cups on their saucers, and the kettle (its model, made
           his way; a white stand-in until it lands, hidden then) */
        rb(mSkirt, me - 0.05, 0.849, W - 0.27, 0.52, 0.018, 0.34, 0.006);
        for (const k of [0, 1]) { const ce2 = me + 0.07 + k * 0.13;
          lathe(mWhite, [[0.0, 0], [0.06, 0], [0.065, 0.006], [0.0, 0.008]], X(ce2), 0.858, Z(W - 0.2), 18);
          lathe(mWhite, [[0.0, 0], [0.03, 0], [0.04, 0.062], [0.036, 0.064], [0.026, 0.006], [0.0, 0.006]], X(ce2), 0.866, Z(W - 0.2), 18); }
        flush(G); const kG = new THREE.Group(); kG.name = name + "'s kettle drawn in code (a stand-in)"; G.add(kG);
        rb(mWhite, me - 0.18, 0.95, W - 0.3, 0.16, 0.18, 0.13, 0.03); flush(kG);
        if (have(WK.kettle)) place(name + 'Kettle', WK.kettle, X(me - 0.18), 0.858, Z(W - 0.3), Math.atan2(-side * 0.5, -dir), { parent: G, h: 0.24, done: () => { kG.visible = false; } }); }
      /* (build 7) THE LUGGAGE ON ITS RACK: in hers, her suitcase lying on its back; in his, his backpack, shown from the
         moment he puts it down (P1: bagOn, from the play's own ledger every frame) */
      { const re = 2.52, top = 0.47;
        /* (R87 and R96, 22 Dec 2026: she trips over "my own suitcase" at her mirror, and it lay on this rack by the door, three metres from her heel) HER SUITCASE ON THE
           FLOOR WHERE SHE WAS UNPACKING IT, flat on its back between the dressing table and the armchair (ROOMS.r916.caseAt: its corner 3 cm behind where her left heel comes
           down), clear of where she falls; what she had taken out of it folded on the rack */
        if (name === 'r916') { const cE = 6.09, cD = 2.22; R.caseAt = [X(cE), 0.13, Z(cD)]; sol(cE - 0.2, cD - 0.3, cE + 0.2, cD + 0.3, 0.27);
          if (have(WK.case)) place(name + 'Case', WK.case, X(cE), 0, Z(cD), dir > 0 ? 0 : Math.PI, { parent: G, h: 0.58, done: (m, g) => {
            m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.updateWorldMatrix(true, true);
            const bb = new THREE.Box3().setFromObject(m), lo = g.worldToLocal(bb.min.clone()), c = g.worldToLocal(bb.getCenter(new THREE.Vector3()));
            m.position.y -= lo.y; m.position.x -= c.x; m.position.z -= c.z; } });
          const fold = [[0x8c9aa8, 0.33, 0.045, 0.25, 0.00, 0.00, 0.03], [0xd9cfc0, 0.31, 0.04, 0.24, 0.01, 0.005, -0.05], [0x5a4650, 0.29, 0.05, 0.22, -0.01, 0.0, 0.06]]; let fy = top;
          for (const [c, w, h, d, ox, oz, a] of fold) { const mC = M({ color: c, roughness: 0.96, emissive: 0x060606 }), q = new THREE.Group(); q.position.set(X(re) + ox, fy + h / 2, Z(W - 0.27) + oz); q.rotation.y = a; G.add(q); rbox(mC, 0, 0, 0, w, h, d, Math.min(0.02, h * 0.45)); flush(q); fy += h; } }
        if (name === 'r914' && have(WK.bag)) R.bagG = place(name + 'Bag', WK.bag, X(re), top, Z(W - 0.25), Math.atan2(-side * 0.3, -dir), { parent: G, h: 0.46 }); }
      /* the armchair by the window, turned a little into the room (R12: 8 cm further from the window than it stood: its back's
         corner went 3 cm into the closed curtain, tools/probes/e5c5clips.mjs, 18 Dec 2026) */
      { const ae = D - 0.78, ad = W - 0.9;
        flush(G); const cG = new THREE.Group(); cG.name = name + "'s armchair drawn in code (a stand-in)"; G.add(cG);
        rb(mPadded, ae, 0.22, ad, 0.72, 0.44, 0.72, 0.06); rb(mPadded, ae + 0.3, 0.6, ad, 0.12, 0.8, 0.72, 0.04);
        for (const s of [-1, 1]) rb(mPadded, ae, 0.5, ad + s * 0.32, 0.72, 0.16, 0.1, 0.03);
        flush(cG);
        sol(ae - 0.38, ad - 0.38, ae + 0.38, ad + 0.38, 0.9); R.chairAt = [X(ae), 0.45, Z(ad)];
        /* (25 Dec 2026, H-OWED: and the corner behind it is shut. Between the minibar and the chair stood one centimetre of open floor: a thumb kept down slid him through it into the corner by the window, seven tenths of a metre of floor behind the chair, and to come
           out he had to find the same centimetre again: of a hundred who tried, the middle one needed nineteen seconds. From the minibar's own front to the wall it is one thing now: tools/exam/slits.js) */
        sol(5.3, W - 0.5, D - 0.4, W, 0.9);
        R.chairRy = Math.atan2(-side * Math.cos(0.42), -dir * Math.sin(0.42));              // (M7: the way a sitter in it faces)
        /* (R12: a lower, shallower armchair, a low hotel club chair: at 0.84 m its cushion stood 0.50 m high and 0.55 deep, and
           every seated take of hers (three made at Meshy on her own rig) left her feet 13 cm off the floor with her back on its
           back, or floated her in front of it, or sank her shins through its seat; 24 % lower and 20 % shallower, its back's
           front kept where it was, she sits on its cushion with her back on its back and her feet on the floor
           (tools/probes/e5c5seat.mjs SOLVE: the cushion and the back read by rays at the chair's own mesh) */
        if (have(WK.chair)) place(name + 'Chair', WK.chair, X(ae), 0, Z(ad), Math.atan2(-side * Math.cos(0.42), -dir * Math.sin(0.42)), { parent: G, h: 0.84, done: (m) => {
          cG.visible = false; m.scale.y *= 0.76; m.scale.z *= 0.8; m.position.z += 0.05; } }); }
      /* (build 7) the slippers by the bed's near side, toes out; in hers, her water glass on her near bedside table and her
         make-up bag on her dressing table (the night's glimpses look at these three: c_play.js SPOT) */
      if (have(WK.slip)) place(name + 'Slippers', WK.slip, X(bedE - bedW / 2 - 0.25), 0.004, Z(bedL * 0.62), Math.atan2(-side, 0), { parent: G, h: 0.075 });
      /* (build 14) the room's "please do not disturb" card lying on the dressing table's left end, as a room's card is left
         (the plan's 6.1), read the right way by one standing at the table facing the mirror */
      { const c = [X(te - 0.47), 0.7615, Z(0.36)], th = 0.22, cs = Math.cos(th), sn = Math.sin(th), hw = 0.045, hh = 0.12;
        /* facing the wall (-dir in z) his right is +dir in x; both turned th about y: right (dir cos, -dir sin), the card's
           top toward the wall (-dir sin, -dir cos); right x top is +y, so it faces up */
        const rt = [dir * cs, -dir * sn], up = [-dir * sn, -dir * cs];
        const P = (a, b) => [c[0] + a * hw * rt[0] + b * hh * up[0], c[1], c[2] + a * hw * rt[1] + b * hh * up[1]];
        quadPart(mSigns, P(-1, -1), P(1, -1), P(1, 1), P(-1, 1), SIGN55.dnd); }
      if (name === 'r916') {
        lathe(mGlassCup, [[0.0, 0], [0.032, 0], [0.036, 0.11], [0.034, 0.112], [0.029, 0.006], [0.0, 0.006]], X(bedE - bedW / 2 - 0.38), 0.56, Z(0.32), 20);
        lathe(mWaterIn, [[0.0, 0.006], [0.029, 0.006], [0.032, 0.07], [0.0, 0.07]], X(bedE - bedW / 2 - 0.38), 0.56, Z(0.32), 20);
        if (have(WK.mbag)) place(name + 'MBag', WK.mbag, X(5.6), 0.76, Z(0.32), Math.atan2(side * 0.3, dir), { parent: G, h: 0.11 });
      }
      /* the room's main light (painted: its pool on the floor, the ceiling's own glow) */
      pool(X(4.4), 0.006, Z(W / 2), 4.4, 3.6, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' });
      pool(X(4.4), H - 0.006, Z(W / 2), 1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' });
      lathe(mWhite, [[0.0, -0.001], [0.22, -0.001], [0.2, -0.06], [0.0, -0.08]], X(4.4), H, Z(W / 2), 20);
      flush(G);
      /* THE CURTAINS (their own groups, so play can draw them: curtainsAt): two heavy panels on the rail, a sheer behind;
         `o.drawn` 0 drawn back to the window's sides, 1 closed */
      const cw = (win.d1 - win.d0) / 2 + 0.32;
      for (const s of [-1, 1]) {
        const g = new THREE.Group(); g.position.set(X(D - 0.3), 2.44, Z(s < 0 ? win.d0 - 0.32 : win.d1 + 0.32)); G.add(g);
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(cw, 2.38, 14, 1), mCurtain); owned.push(panel.geometry);
        const pa = panel.geometry.attributes.position;
        for (let i = 0; i < pa.count; i++) pa.setZ(i, 0.035 * Math.sin(pa.getX(i) * 40));    // its folds
        panel.geometry.computeVertexNormals();
        panel.geometry.translate(cw / 2, -1.19, 0);                                         // (its outer edge at the group's origin)
        /* the panel runs from its outer edge toward the window's middle (world z, +dir for the near side's, s -1): its own x
           turned onto that line (a turn of -t quarter turns about y puts x on +t z) */
        const t = s < 0 ? dir : -dir; panel.rotation.y = -t * Math.PI / 2; g.add(panel);
        R.curtains.push({ g, panel, s, cw });
      }
      { const sh = new THREE.Mesh(new THREE.PlaneGeometry(win.d1 - win.d0 + 0.5, 2.3), mSheer); owned.push(sh.geometry);
        sh.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; sh.position.set(X(D - 0.18), 2.44 - 1.15, Z((win.d0 + win.d1) / 2)); G.add(sh); R.sheer = sh; }
      ROOMS[name] = R;
      curtainsAt(name, o.drawn != null ? o.drawn : 0);
      return R;
    }
    /* the curtains drawn: `k` 0 back at the window's sides (each bunched to a quarter), 1 closed (the two meeting) */
    function curtainsAt(name, k) {
      const R = ROOMS[name]; if (!R) return;
      k = c01(k);
      /* (the panel's own x runs along the window from its outer edge, which stays: scaled about that edge) */
      for (const C of R.curtains) C.panel.scale.x = 0.22 + 0.78 * k;
      R.drawn = k;
    }
    /* THE MIRROR on its hooks: `shake` how hard one side of it is struck (0 still), `t` the clock it shakes on, `side` which
       side as he faces it (-1 his left, 1 his right), `tilt` how far it has come off its hooks (0 hanging, 1 fallen forward) */
    /* (build 7) THE MIRROR'S GLASS SHOWS THE ROOM (the plan's 6.2: "their two mirrors each with the room ... behind the
       glass"; the first rooms drew it a black pane). A planar reflection, three's own Reflector worked here as the last
       chapter worked its live phone screen (an onBeforeRender of the glass's own, a render target, everything it changes
       put back): the lens reflected through the glass's plane, the picture clipped at that plane (an oblique near plane,
       so nothing behind the wall, 916's mirror included, is ever drawn into it), the glass sampling the picture where it
       stands on the screen, tone-mapped as the world is, a little cool and dim as an old hotel mirror is. Drawn only on a
       frame the glass itself is drawn (in the frustum and visible), one mirror at a time (MIR.busy: never a mirror in a
       mirror), at a size from the phone's class. He has no body, so he is never in it (the plan's 19: his face never
       seen). The stand-in's dark material stays as the glass's own until the first reflection is drawn */
    /* ONE picture for every mirror (the rooms' four): a mirror's picture is drawn into it in the glass's own onBeforeRender
       and sampled by that glass's draw at once, so a second mirror drawn later in a frame may draw over it (a phone pays
       for one picture, never four) */
    /* (v34.0, H-SPEED) a picture drawn in the middle of the screen's own: every place in the world was worked out as that drawing began, so none is worked out again (the whole scene was gone through once more for every mirror in the picture) */
    const placedDraw = (r, sc, cam) => { const mu = sc.matrixWorldAutoUpdate; sc.matrixWorldAutoUpdate = false; try { r.render(sc, cam); } finally { sc.matrixWorldAutoUpdate = mu; } };
    /* (v34.0, 24 Dec 2026, H-SPEED) ONLY THE PART OF A MIRROR'S PICTURE THAT ITS GLASS SHOWS IS DRAWN. Its picture is the whole screen's, and the glass on the wall a quarter of it, the wet road the lower half: the rest was drawn, lit and never looked at, the dearest thing in those shots. `tm` takes a
       point of the glass to its place in its own picture, 0 to 1 across and up; `C` its corners, four by four; `mx`, `my` how far aside its shader reads at the most. Back: that part, inside a film's bars where there are any; 0 where none of the glass is on the screen; null, all of it, where nothing can be
       said. The lens and every pixel inside that part are the same to the bit: the rest is shut off, and what stands wholly outside it is not sent (tools/patchthree.mjs, camera.encSeen) */
    const _sA = new THREE.Vector4(), _sB = new THREE.Vector4(), _sC = new THREE.Vector4(), _sZ = new THREE.Vector2();
    function seenPart(r, tm, C, mx, my) {
      let x0 = 9, y0 = 9, x1 = -9, y1 = -9; const E = 0.02, put = (x, y, w) => { x /= w; y /= w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
      for (let q = 0; q + 3 < C.length; q += 4) for (let i = 0; i < 4; i++) { const a = C[q + i], b = C[q + (i + 1) % 4]; _sA.set(a.x, a.y, a.z, 1).applyMatrix4(tm); _sB.set(b.x, b.y, b.z, 1).applyMatrix4(tm);
        if (_sA.w > E) put(_sA.x, _sA.y, _sA.w); if (_sA.w > E !== _sB.w > E) { const k = (E - _sA.w) / (_sB.w - _sA.w); put(_sA.x + (_sB.x - _sA.x) * k, _sA.y + (_sB.y - _sA.y) * k, E); } }      // (cut off a little before the lens, where it runs past it)
      if (!(x1 >= x0) || !Number.isFinite(x0 + x1 + y0 + y1)) return null;
      if (r.getScissorTest()) { r.getScissor(_sC); r.getSize(_sZ); const h = _sZ.y || 1; if (_sC.w > h * 0.3) { y0 = Math.max(y0, _sC.y / h); y1 = Math.min(y1, (_sC.y + _sC.w) / h); } }      // (a film's bars: nothing under them is shown, and a mirror turns a picture side for side, never up for down)
      if (x1 <= 0 || x0 >= 1 || y1 <= y0 || y1 <= 0 || y0 >= 1) return 0;
      return { x0: Math.max(0, x0 - mx), y0: Math.max(0, y0 - my), x1: Math.min(1, x1 + mx), y1: Math.min(1, y1 + my) };
    }
    /* that part laid on the picture's target: all of it cleared first (a phone's chip, drawing in tiles, then has nothing of the last one to load back), then everything but the part shut off */
    function partOn(r, rt, S) { r.clear(); const x = Math.max(0, Math.floor(S.x0 * rt.width) - 2), y = Math.max(0, Math.floor(S.y0 * rt.height) - 2); rt.scissor.set(x, y, Math.min(rt.width, Math.ceil(S.x1 * rt.width) + 2) - x, Math.min(rt.height, Math.ceil(S.y1 * rt.height) + 2) - y); rt.scissorTest = true; r.setRenderTarget(rt); }
    /* (24 Dec 2026, H-SPEED) A PICTURE INSIDE THE PICTURE IS MADE BEFORE THE FRAME IS BEGUN. A glass drew its picture when its own turn came, with half the room already on the page; the wet road, see-through, with nearly all of it. A phone's card draws in tiles: turned to another
       picture half way it puts the whole half-made frame away, four samples a point, and fetches it back after. So a thing of no size, hung on the glass or the road and drawn before every solid thing (encFirst, tools/patchthree.mjs), asks for the picture; the glass keeps its own place in the order */
    const ASK55 = { a: null, m: null };
    function askFirst(host, fn) {
      if (!ASK55.a) { ASK55.a = new THREE.BufferAttribute(new Float32Array(9), 3); ASK55.m = B({ color: 0x000000, fog: false }); } if (!host.geometry.boundingSphere) host.geometry.computeBoundingSphere();
      const g = new THREE.BufferGeometry(); g.setAttribute('position', ASK55.a); g.boundingSphere = host.geometry.boundingSphere; owned.push(g);      // (in the picture exactly when the glass is: a glass outside it draws nothing, and sets nothing for an eye of its own)
      const q = new THREE.Mesh(g, ASK55.m); q.name = 'asks for the picture in it, before the frame'; q.frustumCulled = host.frustumCulled; q.castShadow = q.receiveShadow = false; q.encFirst = -3; q.onBeforeRender = (r, sc, cam) => { if (!MIR.busy) fn(r, sc, cam); }; host.add(q); return q;
    }
    const MIR = { busy: false, n: 0, list: [], warmed: false, whole: false, part: null, sz: new THREE.Vector2(), asked: null, askedAt: -1, holds: null, z: null,
                  rt: tex(new THREE.WebGLRenderTarget(256, 256, { samples: 4, type: THREE.HalfFloatType })) };
    /* (M6) THE CRACK: lines out from where it touched, each a little crooked, branching now and then, rings of short ones
       round the middle; drawn once, laid on the glass about the touch at a scale (small for a flinch, the whole glass when
       it falls) */
    /* THE CRACK, drawn once as a map of the glass's own pieces. Painted lines read as lines, not glass, twice: white strokes
       over the picture (build 33), then thin strokes in a picture that grew thick with the lens close (build 34: the fallen
       mirror filled a phone's screen with ropes). So the map holds, for every point of the glass, its piece's tilt (R and G,
       128 still: what that piece shows is moved, its light a little other) and HOW FAR IT IS FROM A BREAK (B, 16 of the
       map's 1024 across its range): the glass draws each break a hairline in the SCREEN's own pixels, however near the lens
       comes, dark with a glint where the light catches it. A spider's web from where it was struck, uneven: rays out, a few
       rings only near the blow, every ray ending inside the map so a small crack never shows its square. crackS 3 is a
       hand's width, 0.66 the whole glass. Read as numbers, so no colour space */
    const crackTex = (() => {
      const R = rng(55361), N = 1024, C = N / 2, TAU = Math.PI * 2;
      const [ca, xa] = wCanvas(N, N), [cb, xb] = wCanvas(N, N);
      const nR = 12, rays = [];
      for (let i = 0; i < nR; i++) {
        const end = N * (0.36 + R() * 0.12), pts = []; let a = (i / nR) * TAU + (R() - 0.5) * 0.4;
        for (let r = 0; r < end; r += 9 + R() * 9) { a += (R() - 0.5) * 0.09; pts.push([r, a]); }
        pts.push([end, a]); rays.push({ pts, end });
      }
      const angAt = (ray, r, wrap) => { const P = ray.pts; let a = P[P.length - 1][1];
        for (let j = 1; j < P.length; j++) if (P[j][0] >= r) { const u = (r - P[j - 1][0]) / ((P[j][0] - P[j - 1][0]) || 1); a = P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u; break; }
        return a + (wrap ? TAU : 0); };
      const at = (r, a) => [C + Math.cos(a) * r, C + Math.sin(a) * r];
      xa.fillStyle = 'rgb(128,128,0)'; xa.fillRect(0, 0, N, N);
      xb.fillStyle = '#000'; xb.fillRect(0, 0, N, N); xb.lineCap = 'round'; xb.lineJoin = 'round'; xb.strokeStyle = '#fff'; xb.lineWidth = 1.6;
      const RINGS = [[0.022, 1], [0.05, 0.75], [0.095, 0.5], [0.17, 0.25], [0.27, 0.15]];
      for (let i = 0; i < nR; i++) {
        const A = rays[i], B = rays[(i + 1) % nR], wrap = i === nR - 1, top = Math.min(A.end, B.end);
        const radii = [0]; for (const [q, pr] of RINGS) { const r = N * q * (0.85 + R() * 0.3); if (r < top - 14 && R() < pr) radii.push(r); }
        radii.push(top);
        for (let j = 0; j + 1 < radii.length; j++) {
          const r0 = radii[j], r1 = radii[j + 1], P = [];
          for (let r = r0; r < r1; r += 8) P.push(at(r, angAt(A, r)));
          const a1 = angAt(A, r1), b1 = angAt(B, r1, wrap);
          for (let m = 0; m <= 6; m++) P.push(at(r1, a1 + (b1 - a1) * m / 6));
          for (let r = r1; r > r0; r -= 8) P.push(at(r, angAt(B, r, wrap)));
          if (r0 > 0) { const a0 = angAt(A, r0), b0 = angAt(B, r0, wrap); for (let m = 6; m >= 0; m--) P.push(at(r0, a0 + (b0 - a0) * m / 6)); }
          const mg = 1.0 - 0.5 * (r1 / (N * 0.48)), dx = (R() * 2 - 1) * mg, dy = (R() * 2 - 1) * mg;
          xa.fillStyle = 'rgb(' + Math.round(128 + dx * 115) + ',' + Math.round(128 + dy * 115) + ',0)';
          xa.beginPath(); P.forEach((p, n) => n ? xa.lineTo(p[0], p[1]) : xa.moveTo(p[0], p[1])); xa.closePath(); xa.fill();
          if (j + 1 < radii.length - 1) { xb.beginPath();
            for (let m = 0; m <= 6; m++) { const q = at(r1 * (0.985 + R() * 0.03), a1 + (b1 - a1) * m / 6); m ? xb.lineTo(q[0], q[1]) : xb.moveTo(q[0], q[1]); } xb.stroke(); }
        }
      }
      for (const ray of rays) { const P = ray.pts; xb.beginPath(); P.forEach((q, n) => { const p = at(q[0], q[1]); n ? xb.lineTo(p[0], p[1]) : xb.moveTo(p[0], p[1]); }); xb.stroke();
        for (let j = 2; j < P.length - 2; j++) if (R() < 0.07) { let a = P[j][1] + (R() < 0.5 ? -1 : 1) * (0.4 + R() * 0.5), q = at(P[j][0], P[j][1]);
          xb.beginPath(); xb.moveTo(q[0], q[1]); for (let m = 0; m < 4; m++) { a += (R() - 0.5) * 0.4; q = [q[0] + Math.cos(a) * 10, q[1] + Math.sin(a) * 10]; xb.lineTo(q[0], q[1]); } xb.stroke(); } }
      /* where it struck: short breaks crowded round the blow (the glass crushed there), drawn as breaks, never a glow */
      for (let i = 0; i < 26; i++) { const a = R() * TAU, r0 = N * 0.004 * R(), r1 = N * (0.01 + R() * 0.016); const p0 = at(r0, a), p1 = at(r1, a + (R() - 0.5) * 0.5);
        xb.beginPath(); xb.moveTo(p0[0], p0[1]); xb.lineTo(p1[0], p1[1]); xb.stroke(); }
      /* how far each point is from a break, in the map's own texels (a two-pass chamfer over the drawn breaks) */
      const ia = xa.getImageData(0, 0, N, N), ib = xb.getImageData(0, 0, N, N), d = ia.data, e = ib.data, L = new Float32Array(N * N);
      for (let i = 0; i < N * N; i++) L[i] = e[i * 4] > 110 ? 0 : 1e6;
      const D2 = Math.SQRT2;
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let v = L[i];
        if (x > 0 && L[i - 1] + 1 < v) v = L[i - 1] + 1;
        if (y > 0) { if (L[i - N] + 1 < v) v = L[i - N] + 1; if (x > 0 && L[i - N - 1] + D2 < v) v = L[i - N - 1] + D2; if (x < N - 1 && L[i - N + 1] + D2 < v) v = L[i - N + 1] + D2; }
        L[i] = v; }
      for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) { const i = y * N + x; let v = L[i];
        if (x < N - 1 && L[i + 1] + 1 < v) v = L[i + 1] + 1;
        if (y < N - 1) { if (L[i + N] + 1 < v) v = L[i + N] + 1; if (x < N - 1 && L[i + N + 1] + D2 < v) v = L[i + N + 1] + D2; if (x > 0 && L[i + N - 1] + D2 < v) v = L[i + N - 1] + D2; }
        L[i] = v; }
      for (let i = 0; i < N * N; i++) { d[i * 4 + 2] = Math.min(255, Math.round(L[i] * 255 / 16)); d[i * 4 + 3] = 255; }
      xa.putImageData(ia, 0, 0);
      const t = tex(new THREE.CanvasTexture(ca)); t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; return t; })();
    function mirrorLive(glass, gw = 0.86, gh = 1.02) {
      const rt = MIR.rt;
      /* (the picture at this share of the screen's own pixels, its edges smoothed by four samples: a phone's was 0.45 with
         none, and its glass showed every edge of the room in steps (CP5.1's pictures, 18 Dec 2026); a phone is held to the
         desktop's standard, v26.1) */
      /* (24 Dec 2026, a blind judge of the mirror films: "the woman in the mirror wears another shirt ... her eyes are smears exactly where the shot is closest": the glass's picture has six tenths of the screen's points each way, and her stripes are finer than that) IN A FILM, WHERE SOMEBODY'S HEAD
         STANDS LARGER THAN A TWELFTH OF THE PICTURE IN THE GLASS, IT HAS ALL OF THEM. Told at a cut alone (the lens gone a hand's breadth or more between two drawings), so that its sharpness never changes in a shot and its paper is cut anew only where the picture changes anyway */
      let K = 0.62; const kAt = new THREE.Vector3(0, -999, 0), kV = new THREE.Vector3(), glassK = (v, th) => { if (kAt.distanceToSquared(v) > 0.04 || !F1.film) { let big = 0; if (F1.film) for (const w of ['cheryl', 'zavier']) { const P = cast[w]; if (P && P.ready && P.head && P.group.visible && !P.hidden) { P.head.getWorldPosition(kV); const d = kV.distanceTo(v); if (d < 6) big = Math.max(big, 0.25 / (2 * d * th)); } } K = big > 0.083 ? 1 : 0.62; } kAt.copy(v); };
      const tm = new THREE.Matrix4(), cam = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), nrm = new THREE.Vector3(), at = new THREE.Vector3(),
            eye = new THREE.Vector3(), rot = new THREE.Matrix4(), look = new THREE.Vector3(), view = new THREE.Vector3(), tgt = new THREE.Vector3(),
            clip = new THREE.Vector4(), q = new THREE.Vector4(), corners = [0, 1].flatMap(() => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => new THREE.Vector3(x * gw / 2, y * gh / 2, 0)));      // (the glass flat, and the glass bulging: the second four come forward with `press`)
      /* (M6, the night's exchange: the plan's 9.5) the glass RIPPLES on the side that is struck as the room speaks (the
         picture in it moved like water there); A DARK SHAPE PRESSES OUT of it toward him at the fifth answer (the glass
         bulges about it, the room in it bent round it; at its middle nearly black, smoke at its edge and red there; no
         figure: the plan's 4.3); where it touched, a CRACK; fallen, cracked all over. Each zero is the glass as it was */
      const mat = new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: rt.texture }, textureMatrix: { value: tm }, tint: { value: new THREE.Color(0x8e959c) }, dim: { value: 0.86 },
                    ripple: { value: 0 }, rT: { value: 0 }, side: { value: -1 }, press: { value: 0 }, pc: { value: new THREE.Vector2(0.44, 0.56) },
                    gs: { value: new THREE.Vector2(gw, gh) }, crack: { value: 0 }, crackS: { value: 2.4 }, crackTex: { value: crackTex },
                    mkA: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, mkB: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) } },
        vertexShader: ['uniform mat4 textureMatrix; uniform float press; uniform vec2 pc; uniform vec2 gs; varying vec4 vUv; varying vec2 vLoc;',
          'void main() {',
          '  vec3 p = position; vLoc = p.xy / gs + 0.5;',
          '  vec2 q = (vLoc - pc) * gs;',
          '  p.z += press * 0.085 * exp(-dot(q, q) / (0.012 + 0.05 * press));',
          '  vUv = textureMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }'].join('\n'),
        fragmentShader: ['uniform sampler2D tDiffuse; uniform vec3 tint; uniform float dim; varying vec4 vUv; varying vec2 vLoc;',
          'uniform float ripple; uniform float rT; uniform float side; uniform float press; uniform vec2 pc; uniform vec2 gs;',
          'uniform float crack; uniform float crackS; uniform sampler2D crackTex; uniform vec4 mkA[8]; uniform vec4 mkB[8];',
          'float ov(float b, float c) { return b < 0.5 ? 2.0 * b * c : 1.0 - 2.0 * (1.0 - b) * (1.0 - c); }',
          'float hs(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
          'float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);',
          '  return mix(mix(hs(i), hs(i + vec2(1.0, 0.0)), f.x), mix(hs(i + vec2(0.0, 1.0)), hs(i + vec2(1.0, 1.0)), f.x), f.y); }',
          'void main() {',
          '  vec4 u = vUv; float ln = 0.0, cs = 0.0, lit = 1.0;',
          '  if (ripple > 0.001) {',
          '    float m = smoothstep(-0.05, 0.3, (vLoc.x - 0.5) * side);',
          '    float w = sin(vLoc.y * 38.0 + rT * 9.0) * 0.6 + sin(vLoc.y * 21.0 - rT * 6.0 + vLoc.x * 9.0) * 0.4;',
          '    u.xy += vec2(w, w * 0.5) * ripple * m * 0.012 * u.w; }',
          '  if (crack > 0.001) { vec2 cu = (vLoc - pc) * gs / gs.y * crackS + 0.5;',
          '    float inb = step(0.0, cu.x) * step(cu.x, 1.0) * step(0.0, cu.y) * step(cu.y, 1.0) * crack;',
          '    vec4 ck = texture2D(crackTex, cu);',
          '    u.xy += (ck.rg - 0.5) * 0.06 * inb * u.w;',
          '    lit = 1.0 + (ck.r - ck.g) * 0.45 * inb;',
          '    vec2 fw = fwidth(cu) * 1024.0;',
          '    float px = ck.b * 16.0 / max(max(fw.x, fw.y), 0.0001);',
          /* (24 Dec 2026, the whole night's pictures at one pixel a point: a faint dark SQUARE round the first crack. The map knows how far a break is up to 16 of its points and no further; drawn small, those
             16 are under two of the screen's pixels, and every place in the map, however far from a break, took half of a break's dark) what is as far as the map can say is far */
          '    cs = (1.0 - smoothstep(0.7, 2.0, px)) * (1.0 - smoothstep(0.86, 0.98, ck.b)) * inb;',
          '    ln = (1.0 - smoothstep(0.0, 0.9, px)) * (0.25 + 0.75 * vn(cu * 41.0)) * inb; }',
          '  vec3 b = texture2DProj(tDiffuse, u).rgb;',
          '  vec3 c = vec3(ov(b.r, tint.r), ov(b.g, tint.g), ov(b.b, tint.b)) * dim * lit;',
          /* (M7: build 41's shape read as red specks in a ring, the reflection showing through: the outline that stands too
             close behind the glass (the plan's 4.3) is A HEAD AND SHOULDERS pressing out of it, growing as it comes closer,
             its edge ragged smoke, never a clean body (R41); nearly black inside, a thin red line along its edge, its shadow
             round it on the glass, the reflection bent at its edge where the glass bulges) */
          '  if (press > 0.001) {',
          '    vec2 q = (vLoc - pc) * gs; float S = 0.55 + 0.75 * press; vec2 h = q / S;',
          '    float n1 = vn(h * 9.0 + vec2(rT * 0.35, -rT * 0.5)), n2 = vn(h * 23.0 - vec2(rT * 0.9, rT * 0.3)), n3 = vn(h * 4.0 + vec2(-rT * 0.2, rT * 0.28));',
          '    float dh = (length((h - vec2(0.0, 0.11)) / vec2(0.115, 0.15)) - 1.0) * 0.12;',
          '    vec2 sp = h - vec2(0.0, -0.21); sp.x /= 1.0 + 0.9 * clamp(-sp.y * 3.0, 0.0, 1.0);',
          '    float ds = length(max(abs(sp) - vec2(0.15, 0.1), 0.0)) - 0.07;',
          '    float kk = 0.07, hb = clamp(0.5 + 0.5 * (ds - dh) / kk, 0.0, 1.0), sd = mix(ds, dh, hb) - kk * hb * (1.0 - hb);',
          /* (M7, CP3.5, judged in pictures from the exchange's own distance on a phone: its edge read as a neon tube, a red
             outline drawn round a black sticker; now the edge smoulders, a dim crimson that comes and goes along it, the edge
             itself ragged, a little smoke leaving it, so the head and shoulders read as something dark pressing in, never as a
             sign; two looks with the ember in patches lost the figure into blotches, as build 41's did) */
          /* (R32 and R33, 21 Dec 2026: the AAA pass's A5. Its pictures read as a dark sticker with a red outline drawn round it,
             ON the glass. Now it is IN the glass: no line along its edge; its body ink, thick at its middle and thinning out
             ragged at its edge, moving on itself; the red deep inside it, embers that come and go, never on its edge; the glass
             round it misting from the inside (the reflection paler and softened there), with a few wipes through the mist where
             something drew across it from the other side; the room in the glass bent round it. Still no face and no clean
             body (the plan's 4.7; the gate's row 1)) */
          '    sd += (n1 - 0.5) * 0.09 + (n2 - 0.5) * 0.035;',
          '    float pk = smoothstep(0.0, 0.3, press);',
          '    float body = (1.0 - smoothstep(-0.07, 0.05, sd)) * pk;',
          '    float ink = body * (0.72 + 0.28 * vn(h * 13.0 + vec2(rT * 0.55, -rT * 0.38)));',
          '    float core = (1.0 - smoothstep(-0.14, -0.03, sd)) * pk;',
          '    float ember = core * smoothstep(0.58, 0.86, vn(h * 6.5 + vec2(-rT * 0.22, rT * 0.37))) * (0.55 + 0.45 * sin(rT * 2.1 + n3 * 6.2));',
          '    float fog = (1.0 - smoothstep(0.0, 0.34, sd)) * pk * (0.62 + 0.38 * vn(q * 31.0 + vec2(rT * 0.08, 0.0)));',
          '    float wipe = smoothstep(0.64, 0.9, vn(vec2(q.x * 24.0, q.y * 2.6 - rT * 0.04))) * fog;',
          '    vec2 qn = q / max(length(q), 0.0001);',
          '    vec3 bb = texture2DProj(tDiffuse, u + vec4(qn * (fog * 0.6 + body * 0.4) * 0.024 * u.w, 0.0, 0.0)).rgb;',
          '    vec3 cb = vec3(ov(bb.r, tint.r), ov(bb.g, tint.g), ov(bb.b, tint.b)) * dim * lit;',
          '    c = mix(c, cb, clamp(fog, 0.0, 1.0));',
          '    vec3 fb = (texture2DProj(tDiffuse, u + vec4(0.006, 0.004, 0.0, 0.0) * u.w).rgb + texture2DProj(tDiffuse, u + vec4(-0.005, 0.006, 0.0, 0.0) * u.w).rgb',
          '             + texture2DProj(tDiffuse, u + vec4(0.004, -0.006, 0.0, 0.0) * u.w).rgb) / 3.0;',
          '    vec3 fogc = mix(vec3(dot(fb, vec3(0.3333))), fb, 0.45) * dim * 1.12 + 0.025;',
          '    c = mix(c, fogc, fog * 0.6 * (1.0 - wipe * 0.85));',
          '    c = mix(c, vec3(0.004, 0.004, 0.006) + 0.016 * n1, clamp(ink * 0.97, 0.0, 1.0));',
          '    c += vec3(0.17, 0.022, 0.009) * ember; }',
          /* (R32 and R33, 21 Dec 2026: the AAA pass's C1, ANSWER IT ON THE GLASS) each knock a mark where it lands: a bloom of rime
             from the other side (mkA.z), a ring closing on it as his answer to it comes due (mkA.w), burning white as he answers
             it (mkB.x), split and reddened where he let it pass (mkB.y); mkA.xy its place on the glass (0..1), mkB.z its own seed */
          '  for (int i = 0; i < 8; i++) { vec4 MA = mkA[i]; vec4 MB = mkB[i];',
          '    if (MA.z + MA.w + MB.x + MB.y < 0.001) continue;',
          '    vec2 md = (vLoc - MA.xy) * gs; float mr = length(md), ma = atan(md.y, md.x);',
          '    float msp = 0.5 + 0.5 * vn(vec2(ma * 2.6 + MB.z * 40.0, MB.z * 9.0)), mrr = 0.026 + 0.034 * msp;',
          '    float mfr = (1.0 - smoothstep(0.0, mrr, mr)) * (0.5 + 0.5 * vn(md * 170.0 + MB.z * 23.0));',
          '    c = mix(c, vec3(0.66, 0.76, 0.9) * dim * 1.25, clamp(mfr * MA.z * 0.85, 0.0, 1.0));',
          '    float mR = 0.03 + 0.085 * (1.0 - MA.w);',
          '    c += vec3(0.78, 0.88, 1.0) * MA.w * exp(-((mr - mR) / 0.004) * ((mr - mR) / 0.004)) * 0.85;',
          '    c += vec3(1.0, 0.95, 0.85) * MB.x * (1.0 - smoothstep(0.0, mrr * 1.25, mr)) * 1.15;',
          '    float msplit = (1.0 - smoothstep(0.0, mrr * 1.5, mr)) * smoothstep(0.55, 0.85, vn(vec2(ma * 5.0 + MB.z * 13.0, mr * 95.0)));',
          '    c = mix(c, vec3(0.4, 0.03, 0.02), clamp(MB.y * msplit, 0.0, 1.0)); }',
          '  if (cs > 0.001) { c *= 1.0 - cs * 0.5; c = mix(c, vec3(0.86, 0.88, 0.91), ln * 0.4); }',
          '  c *= 1.0 - crack * 0.12 * step(crackS, 1.2);',
          '  gl_FragColor = vec4(c, 1.0);',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n'),
        toneMapped: true, fog: false });
      mats.push(mat);
      const draw = function (renderer, sc, camera) {
        if (MIR.busy || !camera.isPerspectiveCamera) return;
        at.setFromMatrixPosition(glass.matrixWorld); eye.setFromMatrixPosition(camera.matrixWorld);
        rot.extractRotation(glass.matrixWorld); nrm.set(0, 0, 1).applyMatrix4(rot);
        view.subVectors(at, eye); if (view.dot(nrm) > 0) return;                       // (the lens behind the glass)
        view.reflect(nrm).negate().add(at);
        rot.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(rot).add(eye);
        tgt.subVectors(at, look).reflect(nrm).negate().add(at);
        cam.position.copy(view); cam.up.set(0, 1, 0).applyMatrix4(rot).reflect(nrm); cam.lookAt(tgt);
        cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect);      // (25 Dec 2026, H-SPEED: how wide this eye sees was never said: it stood at the library's 50 degrees and a square whatever the lens, and how finely a thing is drawn in the glass (cutTick) went by that. A page higher than it is wide keeps the square: nothing in it looks better)
        cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);
        tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1); tm.multiply(cam.projectionMatrix); tm.multiply(cam.matrixWorldInverse); tm.multiply(glass.matrixWorld);
        pl.setFromNormalAndCoplanarPoint(nrm, at); pl.applyMatrix4(cam.matrixWorldInverse);
        clip.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant);
        const P = cam.projectionMatrix.elements;
        q.x = (Math.sign(clip.x) + P[8]) / P[0]; q.y = (Math.sign(clip.y) + P[9]) / P[5]; q.z = -1.0; q.w = (1.0 + P[10]) / P[14];
        clip.multiplyScalar(2.0 / clip.dot(q));
        P[2] = clip.x; P[6] = clip.y; P[10] = clip.z + 1.0 - 0.003; P[14] = clip.w;
        /* (v34.0) the part of it the glass shows; the shader's own reach aside: the ripple's 0.012, a crack's 0.03, what presses out of it 0.03 */
        const U = mat.uniforms, pz = Math.max(0, U.press.value) * 0.085, reach = 0.004 + 0.0125 * Math.abs(U.ripple.value) + (U.crack.value > 0.001 ? 0.031 : 0) + (pz > 0 ? 0.031 : 0); for (let i = 4; i < 8; i++) corners[i].z = pz;
        const S = MIR.whole ? null : seenPart(renderer, tm, corners, reach, reach); MIR.part = S;
        if (S === 0) { if (glass.material !== mat) glass.material = mat; return; }
        /* (25 Dec 2026, H-SPEED) ITS SIZE IS SET HERE, AS ITS PICTURE IS ABOUT TO BE MADE. It was the first thing asked, of a glass that then made none too: his mirror hangs back to back with hers on the one wall, and with her room in the lens it set the one picture they share to its own size, which empties it, after hers was made and
           before it was shown: her mirror stood black at the edge of a desktop's picture (ending A at 46.7 s, D at 42) */
        renderer.getDrawingBufferSize(MIR.sz);
        glassK(cam.position, Math.tan((camera.fov || 60) * Math.PI / 360)); const w = Math.max(64, Math.round(MIR.sz.x * K)), h = Math.max(64, Math.round(MIR.sz.y * K)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
        MIR.busy = true; MIR.z = at.z; MIR.px = (MIR.p0 || (MIR.p0 = new THREE.Vector3())).copy(nrm).multiplyScalar(0.3).add(at); glass.visible = false;                          // (z: the place the GLASS stands in, which is the place it shows: worldTick; px: a hand before it, in the room it hangs in: cellTick)
        const prevT = renderer.getRenderTarget(), prevAuto = renderer.shadowMap.autoUpdate, xr = renderer.xr.enabled;
        renderer.xr.enabled = false; renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true);
        if (S) partOn(renderer, rt, S); else if (renderer.autoClear === false) renderer.clear();
        cam.encSeen = S;
        try { placedDraw(renderer, sc, cam); } finally { MIR.z = null; MIR.px = null; cam.encSeen = null; rt.scissorTest = false; }
        filmLightAim(camera); for (const P of people) if (P.plU && P.ready && P.group && P.group.visible) plTick(P);      // (24 Dec 2026, H-SPEED: and the place's light on each of them, which was left as it was worked out for the glass's eye: in the knock, at 18 s, the light on both of them stepped as a glass far back in his room came into the picture)
        renderer.xr.enabled = xr; renderer.shadowMap.autoUpdate = prevAuto;
        renderer.setRenderTarget(prevT); mirrorOut(renderer, camera);
        const vp = camera.viewport; if (vp !== undefined) renderer.state.viewport(vp);
        glass.visible = true; MIR.busy = false; MIR.n++; MIR.holds = glass;
        if (glass.material !== mat) glass.material = mat;
      };
      /* (H-SPEED: ONE PICTURE SERVES EVERY GLASS (MIR.rt), each made as its glass's turn came. Asked for before the frame, two glasses in one lens (a desktop's, at 21 s of the mirror's film) would both show the last one asked for. So one glass a drawing asks ahead; and a glass at its own turn makes its picture there and then, as it always did, unless the one in it is its own, made for this very drawing) */
      askFirst(glass, (r, sc, cam) => { if (MIR.asked !== null && MIR.askedAt === r.info.render.frame) return; const n = MIR.n; draw(r, sc, cam); if (MIR.n !== n) { MIR.asked = glass; MIR.askedAt = r.info.render.frame; worldTick(cam, r); } });      // (25 Dec 2026: and all that its eye set, put back by the tick that set it, before a wall of the frame is painted: as the road's)
      glass.onBeforeRender = (r, sc, cam) => { if (MIR.busy) return; const mine = MIR.asked === glass && MIR.askedAt === r.info.render.frame && MIR.holds === glass; if (!mine) draw(r, sc, cam); else MIR.asked = null; };
      /* under the curtain: drawn once from two metres in front of it, so every program its picture needs is built before
         the black lifts (v14.15), as the last chapter warmed its phone's picture */
      const wc = new THREE.PerspectiveCamera(72, 1, 0.08, 160), wv = new THREE.Vector3(), wn = new THREE.Vector3(), wr = new THREE.Matrix4();
      MIR.list.push({ warm(renderer, sc) {
        glass.updateWorldMatrix(true, false); wv.setFromMatrixPosition(glass.matrixWorld); wr.extractRotation(glass.matrixWorld); wn.set(0, 0, 1).applyMatrix4(wr);
        renderer.getDrawingBufferSize(MIR.sz); wc.aspect = MIR.sz.x / Math.max(1, MIR.sz.y); wc.updateProjectionMatrix();
        wc.position.copy(wv).addScaledVector(wn, 2.2); wc.position.y += 0.07; wc.lookAt(wv); wc.updateMatrixWorld();
        MIR.whole = true; try { draw(renderer, sc, wc); } finally { MIR.whole = false; } } });
      return mat;
    }
    /* the mirrors' warm: a mesh that is never shown, so only the engine's warm passes (which show everything for one drawing,
       under the curtain) ever draw it; each such pass with the world ready draws each mirror's picture once FOR EVERY SET OF
       LIGHTS it is drawn in (build 143: a mirror's picture is the room drawn again into its own target, and three makes that
       drawing's programs for each set of lights and fog; warmed only in the first pass's set, build 142's opening made eleven
       of them on screen as play began, in play's own set: no light at all, the street's fog; e5c5stall.mjs) */
    {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); owned.push(g);
      const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = "the mirrors' warm (drawn only by the engine's warm passes)";
      q.visible = false; q.frustumCulled = false; world.add(q);
      const mwSeen = new Set(), mwT = tex(new THREE.WebGLRenderTarget(2, 2));
      /* (build 144) EVERYTHING DRAWN ONCE INTO A TARGET OF TWO PIXELS, nothing culled (a target no glass samples, so no glass
         reads what it is drawn into), and with `bare` every light hidden and then once more onto the screen through a pixel
         of it: three makes a program for each material, each set of lights and each kind of target, and a mirror draws the
         room into a target from wherever the player stands (build 143's warm drew each mirror from two metres in front of it:
         what its picture shows from elsewhere, the street through the window, was made on screen). PLAY'S OWN SET is no light
         at all: its look leaves every one hidden, the sky's light too, which the engine's warm passes never hide (main.js
         warmLightStates keeps it), so no pass reached it: build 143's play began with twelve programs made on screen
         (e5c5stall.mjs, 1.2 s on the lab's software renderer; dbgmir: the mirrors' and the room's, on the screen and in a
         mirror's picture, with no light) */
      const mwAll = (r, sc, cam, bare) => {
        const hid = [], cull = [], shown = [], prevT = r.getRenderTarget(), sci = r.getScissorTest(), sv = new THREE.Vector4(); r.getScissor(sv);
        /* (build 147) every hidden thing shown HERE for this drawing, not left to the engine's warm: what that pass shows, the
           world's own tick may have hidden again before this hook ran (a place the lens is not in); drawn by hand in the
           live page this way (dbgbare), the wet road gained the very no-light picture program play went on to make */
        sc.traverse(o => { if (o.isLight) { if (bare && !o.isAmbientLight && o.visible) { hid.push(o); o.visible = false; } }
          else { if (!o.visible) { shown.push(o); o.visible = true; }
            if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.frustumCulled) { cull.push(o); o.frustumCulled = false; } } });
        const prevAuto = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;   // (as a mirror's own drawing: no shadow pass inside it)
        /* (build 146) and with the world's own tick held off (worldBR, below: before every drawing of the scene it shows only
           the place the lens stands in): run inside the warm's drawing, from a lens in his room, it hid the street and the
           lobby, so nothing there was ever drawn here (dbgwarm: the hook ran, in no light, yet the wet road's and the street's
           programs never gained a no-light version), and the warm's own flip back then left a place shown the lens was not in
           (this tick only puts places right when the lens changes place or its own is hidden: the warm shows them all on
           purpose, so it must not be made stricter) */
        const sBR = sc.onBeforeRender; sc.onBeforeRender = () => {};
        MIR.busy = true;
        try {
          r.setRenderTarget(mwT); r.render(sc, cam);
          if (bare) { r.setRenderTarget(null); r.setScissorTest(true); r.setScissor(0, 0, 1, 1); r.render(sc, cam); }
        } finally {
          r.setScissor(sv); r.setScissorTest(sci); r.setRenderTarget(prevT); MIR.busy = false; r.shadowMap.autoUpdate = prevAuto; sc.onBeforeRender = sBR;
          for (const o of hid) o.visible = true; for (const o of cull) o.frustumCulled = true; for (const o of shown) o.visible = false;
          const vp = cam && cam.viewport; if (vp !== undefined) r.state.viewport(vp);
        }
      };
      /* (build 145) not held for the world's readiness: the engine warms after six quiet seconds whether or not the chapter
         says it is ready (main.js gate: `world || now - quietSince > 6000`), and on the lab's slow renderer it did so with
         bodies still being read, so build 144's warm returned at once in every pass and play's set was never made (dbgwet:
         the wet road's and a body's programs only ever with the film's two lights and the sky's). What is in the scene is
         compiled in every pass; the mirrors' own pictures as before, once the world is ready */
      q.onBeforeRender = (r, sc, cam) => {
        if (MIR.busy) return;
        const n = [0, 0, 0, 0]; sc.traverseVisible(o => { if (o.isLight && !o.isAmbientLight) n[o.isDirectionalLight ? 0 : o.isPointLight ? 1 : o.isSpotLight ? 2 : 3]++; });
        const sig = n.join(',') + (sc.fog ? (sc.fog.isFogExp2 ? 'e' : 'f') : 'n'), rdy = worldReady() ? 'r' : 'w';
        if (!mwSeen.has(sig + rdy)) { mwSeen.add(sig + rdy); mwAll(r, sc, cam, false); }
        if (!mwSeen.has('bare' + rdy)) { mwSeen.add('bare' + rdy); mwAll(r, sc, cam, true); }
        if (rdy === 'r' && !mwSeen.has('M' + sig)) { mwSeen.add('M' + sig); MIR.warmed = true; const sBR = sc.onBeforeRender; sc.onBeforeRender = () => {};
          try { for (const M0 of MIR.list) M0.warm(r, sc); } finally { sc.onBeforeRender = sBR; } }
        q.userData.warmed = [...mwSeen].join(' ');            // (a probe's read: which sets were warmed, the world ready or not)
      };
    }
    /* (build 143) the pressure's one small program made now, under the curtain (main.js kitPress builds it at its first call,
       any k): the films' first call was at the opening's end, so it was built on screen there (e5c5stall.mjs: build 142's one
       program as the opening handed over, 494 ms on the lab's software renderer) */
    if (kit && kit.press) kit.press(0, { secs: 0 });
    /* (M6) THE MIRROR AT THE END OF THE EXCHANGE (the plan's 9.5): `hang` on its hooks; `in`, caught, set down on the
       dressing table against the wall with its face in (the wall either side of the table leaves no room for it to stand
       on the carpet: the lamps' table one side, the window's curtain the other, the stool before it); `broken`, missed: it
       dropped from its hooks onto the dressing table, leaning on the wall a little crooked, its glass shattered, its pieces
       on the table. Each pose is laid by mirrorAt (a pose that is not `hang` holds still) */
    function mirrorPose(name, pose = 'hang') {
      const R = ROOMS[name]; if (!R || !R.mirror) return;
      R.mirror.pose = pose; R.mirror.shards.visible = pose === 'broken';
      if (pose === 'broken') mirrorFx(name, { crack: 1, crackS: 0.66, pc: [0.47, 0.55] });
      else if (pose === 'hang') mirrorFx(name, null);
    }
    /* the glass's moments: `ripple` (0..1) on the side struck, `t` its clock, `side`, `press` the shape (0..1) at `pc` (a
       place on the glass, 0..1 across and up), `crack` (0..1) at `pc` at `crackS` (3 a hand's width, 0.66 the whole glass);
       null puts the glass back as it was */
    function mirrorFx(name, o) {
      const R = ROOMS[name]; if (!R || !R.mirror || !R.mirror.u) return; const U = R.mirror.u;
      if (!o) { U.ripple.value = 0; U.press.value = 0; U.crack.value = 0; U.crackS.value = 2.4; return; }
      if (o.ripple != null) U.ripple.value = +o.ripple || 0; if (o.t != null) U.rT.value = +o.t || 0; if (o.side != null) U.side.value = o.side;
      if (o.press != null) U.press.value = +o.press || 0; if (o.pc) U.pc.value.set(o.pc[0], o.pc[1]);
      if (o.crack != null) U.crack.value = +o.crack || 0; if (o.crackS != null) U.crackS.value = +o.crackS || 2.4;
    }
    /* (R33, C1) the knocks' marks on a glass: up to eight { x, y, frost, ring, hit, miss, seed }; null clears them */
    function mirrorMarks(name, list) {
      const R = ROOMS[name]; if (!R || !R.mirror || !R.mirror.u || !R.mirror.u.mkA) return; const A = R.mirror.u.mkA.value, B = R.mirror.u.mkB.value;
      for (let i = 0; i < 8; i++) { const m = list && list[i];
        if (!m) { A[i].set(0, 0, 0, 0); B[i].set(0, 0, 0, 0); continue; }
        A[i].set(m.x, m.y, m.frost || 0, m.ring || 0); B[i].set(m.hit || 0, m.miss || 0, m.seed || 0, 0); }
    }
    function mirrorAt(name, shake = 0, t = 0, side = -1, tilt = 0, swing = 0) {
      const R = ROOMS[name]; if (!R || !R.mirror) return;
      const F = R.mirror.frame, a = shake * (Math.sin(t * 61) * 0.6 + Math.sin(t * 37 + 1.3) * 0.4);
      F.rotation.set(0, 0, 0); F.position.set(0, 0, 0);
      /* (R88, 22 Dec 2026: "When the mirror drops, the reflection goes missing": caught, it was stood with its FACE to the wall, and as it came off its hooks it tipped until its glass
         showed the ceiling. Caught, it is let down onto the dressing table and leans there, whole, its glass to the room) */
      if (R.mirror.pose === 'in') { F.rotation.set(-0.07, 0, 0.022); F.position.set(0, -0.212, 0.075); return; }
      if (R.mirror.pose === 'broken') { F.rotation.set(-0.09, 0, 0.05); F.position.set(0.02, -0.207, 0.035); return; }
      /* struck on one side, it rocks about the other hook: a turn about its upright middle and a little lift on that side */
      F.rotation.y = a * 0.035 * side; F.rotation.z = a * 0.02 * -side; F.position.z = Math.abs(a) * 0.012;
      /* (R88 and R89, 22 Dec 2026) OFF ONE HOOK: the struck side's hook gives and the mirror swings down on the other, in its own plane, flat on the wall (`tilt` 0 to 0.22, `swing` its
         swinging, -1 to 0.3 of where it comes to hang): the room in the glass stays, rolling with it. Then the other gives (`tilt` past 0.22): it slides down the wall, still on its
         edge, its foot coming out a few degrees, until it meets the table top (0.7) */
      if (tilt > 0) { const h = Math.min(1, tilt / 0.22), sl = Math.max(0, Math.min(1, (tilt - 0.22) / 0.48)), ph = 0.235 * h * (1 + swing) * (1 - 0.8 * sl), px = side * (R.mirror.w / 2 - 0.05), py = R.mirror.h / 2 - 0.02;
        const g = ph * side, c = Math.cos(g), n = Math.sin(g); F.rotation.z += g; F.position.x += px - (px * c - py * n); F.position.y += py - (px * n + py * c) - 0.212 * sl; F.rotation.x = -0.10 * sl; F.position.z += 0.05 * sl + 0.004; }
    }

    /* ================================================================ BUILT: the ninth floor with 914 and 916, the twelfth
       floor with 1203 and 1205 (each a pair about its shared wall: roomKit) */
    floorKit(9, FL9, g9, [914, 916]);
    roomKit('r914', 9, FL9, 1, B914, g9, { look: 'r914' });
    roomKit('r916', 9, FL9, 1, B916, g9, { look: 'r916' });
    /* (24 Dec 2026, HUNT-GONE) HIS DOOR, SEEN FROM INSIDE. Since the rooms have their real light (build 170) the lamps by the bed hardly reach it, and with the deep blacks (186) the door he goes to as she knocks was 94 to 99 % black on a phone,
       its lever and its peephole with it. The lamps' light laid on the leaf's own wood, as every lamp's light is (v9.4: 0.36, of three strengths looked at on a phone's page); and what tells of a lit corridor behind a shut door: the line of light under it with its spill on the floor, the bright
       point in its peephole. Those three burn with the wall lamp outside and are gone as the door opens (doorOpen) */
    /* (and hers, the same evening: as she runs for it in ending B her black hair was gone against it, a woman without a head) */
    for (const no of ['914', '916']) { const D = FLOORS[9].doors[no], w = DOOR_W - 0.012, h = DOOR_H - 0.012, S = D.sill = new THREE.Group(); D.piv.add(S);
      const L = FLOORS[9].lamps.reduce((a, b) => (b.z != null && (!a || Math.abs(b.z - D.zc) < Math.abs(a.z - D.zc)) ? b : a), null);
      const wood = pool(0.0236, h / 2 + 0.006, w / 2, w, h, 0xffffff, 0.36, { map: mDoorWood.map, parent: D.piv, rx: 0, ry: Math.PI / 2, look: 'r' + no + 'Lamp' }); wood.rlIn = null;      // (whole: the real light takes nothing off it)
      const line = pool(0.0245, 0.008, w / 2, w - 0.02, 0.016, 0xffd49a, 0.8, { parent: S, rx: 0, ry: Math.PI / 2 }), spill = pool(0.27, 0.006, w / 2, 0.50, w + 0.16, 0xffd49a, 0.16, { parent: S }), eye = pool(0.035, 1.42, w / 2, 0.016, 0.016, 0xffe2b0, 0.8, { parent: S, rx: 0, ry: Math.PI / 2 });
      const uw = wood.q.geometry.attributes.uv, us = spill.q.geometry.attributes.uv; for (let i = 0; i < 4; i++) { uw.setXY(i, uw.getY(i) * h, uw.getX(i) * w); us.setX(i, 0.5 + 0.5 * us.getX(i)); }      // (the grain up the door, at its real size; the spill brightest at the gap)
      L.pools.push(line, spill, eye); }
    floorKit(12, FL12, g12, [1203, 1205], { floor: mCorFloor12, wall: mCorWall12, dado: mCorDado12 });
    roomKit('r1203', 12, FL12, -1, 1, g12, { look: 'r1203', walls: mRoomWall12, floor: mRoomFloor12 });
    roomKit('r1205', 12, FL12, -1, 2, g12, { look: 'r1205', walls: mRoomWall12, floor: mRoomFloor12 });

    /* ================================================================ (build 7) THE CITY THROUGH THE WINDOWS (the tracker's
       CP4.4; the plan's 6.1: "towers and their lit windows, a lit elevated line crossing below, roofs with water tanks and
       air-conditioner units ... blinking warning lights, the city's haze"; its 6.2: a picture on a curved band). Each
       floor's own night picture (props/city.py) on a band 62 m out, its middle straight out from that floor's windows,
       110 degrees of it, its copy mirrored at each end so no window ever sees past it; the picture's horizon (0.45 down
       it, read off it) at the eye; drawn as it is, unlit and fogless, a little dimmer than the file; its red aircraft
       lamps blinking where the picture has them (CITY[key].lamps, read off it by city.py); on the ninth floor's, a lit
       train crossing the viaduct the picture shows, along the deck's own line (read off it), every 44 s */
    const CITY = {
      w55city9: { lamps: [[0.5272, 0.1209], [0.545, 0.127], [0.5358, 0.1366], [0.5197, 0.141], [0.2536, 0.1603], [0.8378, 0.1615], [0.5815, 0.1679],
        [0.2245, 0.1876], [0.0863, 0.2042], [0.4073, 0.2022], [0.0902, 0.2129], [0.1046, 0.2174], [0.6451, 0.218], [0.7963, 0.2529], [0.8288, 0.2558],
        [0.7058, 0.2536], [0.8231, 0.2542], [0.8681, 0.2569], [0.9136, 0.2581], [0.3435, 0.2763], [0.1883, 0.2858], [0.5176, 0.3025], [0.0366, 0.3079]],
        haze: [0.15615, 0.10245, 0.08387] },
      w55city12: { lamps: [[0.1913, 0.101], [0.2077, 0.1018], [0.2665, 0.1869], [0.1859, 0.1966], [0.2112, 0.2117], [0.2751, 0.2235],
        [0.6016, 0.2422], [0.9228, 0.2507], [0.1272, 0.2493], [0.9289, 0.2493], [0.4371, 0.2539], [0.596, 0.2552], [0.6127, 0.2548], [0.2344, 0.2644],
        [0.7497, 0.2678], [0.7835, 0.2715], [0.8311, 0.3067], [0.4451, 0.3471], [0.5581, 0.3479], [0.8453, 0.3918], [0.8115, 0.3913]],
        haze: [0.15116, 0.09104, 0.07214] }
    };
    /* (R125 to R127, 23 Dec 2026: "the street view from the room window looks fake still ... more depth than just a flat cutout. Upscale the resolution of that
       image") THE PICTURE IS THE FAR CITY NOW, and only that. It was everything outside the window, the railway and the roofs right under it included, on a band
       62 m out: nothing in it moved against anything else as he walked, and it was softer than a phone draws. Now the street itself stands below the rooms (gLs under
       gUp: the road, the houses, the viaduct with its own train, the traffic's lamps), the low blocks and the lights of the city's floor run out behind it into the
       haze, and the picture stands beyond them: made again from itself sharpened twice over (props/city.py: 4096 across), only its skyline (down to VC of its height,
       its foot dissolved into its own haze: `haze`, as the game draws it), hung round the LENS (a far thing: it follows it) and drawn before everything else. The
       picture's own railway, its road and the roofs under its camera are not in the file; the strip of a train drawn on its deck and the painted ground under it
       are gone with them (git keeps both) */
    const CITYFAR = { SKY_K: 160 / 1090, VC: 0.53, g: {} };
    const CITYS = { lamps: [] };
    /* (build 17) the street's train on the viaduct (the opening: "a train slides by above, lit and nearly empty"): its group,
       running by itself on the wall clock unless a film holds it (WORLD.skyTrain) */
    const SKYTRAIN = { g: null, auto: true, len: 0 };
    function cityBand(key, parent, dir) {
      const R = 62, span = 1.92, AR = 3584 / 1536, Wb = R * span, Hb = Wb / AR, y0 = -Hb * (1 - 0.45), seg = 48, VC = CITYFAR.VC, SKY_K = CITYFAR.SKY_K, SKY_M = 200;
      /* its own group, its middle the lens (worldTick puts it there before every drawing, a mirror's included): every place in it is from the eye */
      const F = new THREE.Group(); F.name = 'the far city (' + key + ': it follows the lens)'; parent.add(F); CITYFAR.g[key] = F;
      const at = (a, y, r = R) => [dir * r * Math.cos(a), y, dir * r * Math.sin(a)];
      /* four rows of points a column: a skirt under the picture's foot (the file's foot is haze alone; the skirt repeats it down to 16 degrees under the eye, so
         the street's own far end and the mist meet haze, never the sky behind it), the picture's foot (VC of its height: the file keeps no more of it), its top,
         and the top of the night sky made over it in the same file (props/city.py: SKY_K of the file's height, SKY_M metres; build 14) */
      const pos = [], uv = [], idx = [], col = [], yF = y0 + Hb * (1 - VC), yS = -R * Math.tan(16 * Math.PI / 180);
      for (let c = -1; c <= 1; c++) {
        const base = pos.length / 3, a0 = c * span - span / 2;
        for (let i = 0; i <= seg; i++) { const a = a0 + span * i / seg, u0 = i / seg, u = c === 0 ? u0 : 1 - u0;
          pos.push(...at(a, yS), ...at(a, yF), ...at(a, y0 + Hb), ...at(a, y0 + Hb + SKY_M));
          uv.push(u, 0.9995, u, 0.9995, u, SKY_K, u, 0);                    // (the loader keeps the file's top at v 0: no flip)
          col.push(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1); }
        for (let i = 0; i < seg; i++) { const k = base + i * 4;
          for (let r = 0; r < 3; r++) idx.push(k + r, k + 4 + r, k + r + 1, k + r + 1, k + 4 + r, k + 5 + r); }
      }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      /* FAR: drawn before everything else and into no depth, so whatever stands in the world (the street below, the blocks behind it, the mist) is drawn over it */
      const mat = B({ color: 0xc8c8c8, fog: false, side: THREE.DoubleSide, vertexColors: true, depthTest: false, depthWrite: false });
      const band = new THREE.Mesh(g, mat); band.name = 'the city through the windows (' + key + ')'; band.frustumCulled = false; band.renderOrder = -900; F.add(band);
      if (have(key)) loadImageTexture(key, 'image/webp').then(t => { if (!alive) return; if (!t) { mat.color.setHex(0x1a1612); return; }      // (a picture that did not come: the dark of the city it has with no file, never a pale grey wall round the night)
        madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8; mat.map = t; mat.color.setHex(0xd2d2d2); mat.needsUpdate = true; }).catch(() => {});
      else { waiting.add(key); mat.color.setHex(0x1a1612); }
      const C = CITY[key] || { lamps: [] };
      /* the lamps: a red glow each, a little in front of the band, each blinking on its own phase */
      for (const [u, v] of C.lamps) {
        const a = -span / 2 + span * u, p = at(a, y0 + Hb * (1 - v), R - 0.3);
        const r = glow(p[0], p[1], p[2], 0.75, 0xff2a1a, 0.0, null, F);
        CITYS.lamps.push({ m: r.m, ph: (u * 7.31 + v * 3.17) % 1, per: 1.6 + ((u * 13.7) % 0.8) });
      }
    }
    cityBand('w55city9', g9, 1); cityBand('w55city12', g12, -1);
    /* every frame (the world's tick): the lamps' blink, the train's run (on the wall clock: the city goes on under a film) */
    /* (build 17) the street's train with its head at x (the deck runs -200 to 200 since build 21: drawn only while any of it is on it) */
    function skyTrainAt(x) { const T = SKYTRAIN; if (!T.g) return; T.g.position.x = x; T.g.visible = x > -202 && x - T.len < 202; }
    function cityTick() { if (!CITYK.found) { const s = skyFind(); if (s) { CITYK.skyU.value = s; CITYK.found = true; } }
      const t = performance.now() / 1000;
      for (const L of CITYS.lamps) { const f = ((t / L.per) + L.ph) % 1; L.m.opacity = f < 0.42 ? 0.85 : 0.1; }
      /* (R125) the city round the street: its clock, and its haze the fog's own as it stands this frame */
      CITYK.k.z = t % 1000; if (scene.fog && scene.fog.isFogExp2 && !CITYK.own) { CITYK.haze.copy(scene.fog.color); CITYK.k.x = scene.fog.density; }
      if (SKYTRAIN.g && SKYTRAIN.auto) skyTrainAt(-240 + 11 * (t % 60));
      /* (R153) the cars' bodies seen from a room, each where its lamps are (cityTraffic's own sum: its start and its speed by the city's clock, round the road's 660 m) */
      for (const S of CARS55.sets) { if (!S.im.visible) continue;
        S.cars.forEach((c, i) => { const x = (((c.x0 + c.ve * CITYK.k.z + 330) % 660) + 660) % 660 - 330; CARS55.m.makeRotationY(c.ry != null ? c.ry : c.dir > 0 ? -Math.PI / 2 : Math.PI / 2).setPosition(x, GY_ROAD, c.z); if (S.base) CARS55.m.multiply(S.base); S.im.setMatrixAt(i, CARS55.m); });
        S.im.instanceMatrix.needsUpdate = true; }
    }

    /* ================================================================ THE LOBBY (its own pocket, LOB): x -6..6 of it, z -10..3,
       its ceiling 3.6; polished stone, cream walls. The long wooden front desk along the left with its brass bell and its rack
       of key cards; the lift in the back wall with brass doors and the floor's number over them; sofas on the right; the
       glass front onto the porch. (M4: his reading of the real kind of place, its painting and its things, the plan's 6.1) */
    const LB = { x0: LOB.x - 6, x1: LOB.x + 6, z0: LOB.z - 10.0, z1: LOB.z + 3.0, h: 3.6 };
    const DESK = { x0: LOB.x - 5.2, x1: LOB.x - 4.4, z0: LOB.z - 7.0, z1: LOB.z - 1.5, top: 1.1 };
    floor(mStone, LB.x0, LB.z0, LB.x1, LB.z1, 0);
    ceilQ(mLobCeil, LB.x0, LB.z0, LB.x1, LB.z1, LB.h);
    { const LO = [{ a0: LOB.x - 0.45, a1: LOB.x + 0.45, y0: 0, y1: DOOR_H }];
      wallRun(mLobbyWall, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, LB.h, LO, { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x0 - 0.06, 0.12, LB.z0, LB.z1, 0, LB.h, [], { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x1 + 0.06, 0.12, LB.z0, LB.z1, 0, LB.h, [], { sides: 2 });
      archX(LB.z0, 1, LOB.x - 0.45, LOB.x + 0.45, DOOR_H, mBrass);
      rbox(mSteelDark, LOB.x, 2.4, LB.z0 + 0.02, 0.34, 0.18, 0.02, 0.004);
      quadUV(mLiftNum, [LOB.x - 0.13, 2.33, LB.z0 + 0.033], [LOB.x + 0.13, 2.33, LB.z0 + 0.033], [LOB.x + 0.13, 2.47, LB.z0 + 0.033], [LOB.x - 0.13, 2.47, LB.z0 + 0.033]); }
    /* the glass front onto the porch, its doors in the middle (R68: the doors' two leaves are the porch's, sliding: lobbyDoors;
       the glass either side of them and over them fixed) */
    vquadZ(mGlass, LB.z1, LB.x0, LOB.x - 1.0, 0, LB.h, -1);
    vquadZ(mGlass, LB.z1, LOB.x + 1.0, LB.x1, 0, LB.h, -1);
    vquadZ(mGlass, LB.z1, LOB.x - 1.0, LOB.x + 1.0, 2.42, LB.h, -1);
    for (const xx of [LB.x0 + 0.05, LOB.x - 1.0, LOB.x + 1.0, LB.x1 - 0.05]) boxW(mSteelDark, xx, LB.h / 2, LB.z1, 0.08, LB.h, 0.08);
    /* (25 Dec 2026, a judge of the morning's pictures: "the front has no glass": four posts whose tops just ended, brass pulls hanging in the air) ITS FRAME: a head along the ceiling, a sill either side of the doors and never across them, the rail at the doors' height carried on to both walls, a mullion in the middle of each side.
       AND WHAT TELLS A CLEAR PANE FROM NOTHING: a row of small frosted squares at breast height, as on any glass one could walk into, on the doors' leaves too, so their pulls hang on something; the green of its cut edges and the lit lobby given back in it, faintly (FGLASS, below) */
    boxW(mSteelDark, LOB.x, LB.h - 0.045, LB.z1, LB.x1 - LB.x0, 0.09, 0.085);
    for (const sd of [-1, 1]) { const cx = LOB.x + sd * 3.5; boxW(mSteelDark, cx, 0.045, LB.z1, 4.96, 0.09, 0.085); boxW(mSteelDark, cx, 2.42, LB.z1, 4.96, 0.05, 0.07); boxW(mSteelDark, cx, LB.h / 2, LB.z1, 0.05, LB.h, 0.075); }
    /* (the ceiling's drop along both side walls hangs lower than the head: the head steps down under it, or it is cut off in the air) */
    for (const sd of [-1, 1]) { boxW(mSteelDark, LOB.x + sd * 5.55, 3.262, LB.z1, 0.9, 0.076, 0.085); boxW(mSteelDark, LOB.x + sd * 5.095, 3.43, LB.z1, 0.05, 0.34, 0.085); }
    const [frostC, frostX] = wCanvas(64, 64); frostX.fillStyle = '#ffffff'; frostX.fillRect(18, 18, 28, 28);
    const mFrost = M({ map: wPic(frostC, 0.12, 0.12), color: 0xd4deda, emissive: 0x9aa6a2, emissiveIntensity: 0.05, roughness: 0.95, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
    vquadZ(mFrost, LB.z1, LB.x0 + 0.09, LOB.x - 1.04, 1.08, 1.20, -1); vquadZ(mFrost, LB.z1, LOB.x + 1.04, LB.x1 - 0.09, 1.08, 1.20, -1);
    solidXZ(LB.x0, LB.z1 - 0.05, LOB.x - 1.0, LB.z1 + 0.05); solidXZ(LOB.x + 1.0, LB.z1 - 0.05, LB.x1, LB.z1 + 0.05);
    /* the desk: its wooden front toward the lobby, its dark top, the bell, the rack of key cards behind */
    rbox(mDeskWood, (DESK.x0 + DESK.x1) / 2, DESK.top / 2, (DESK.z0 + DESK.z1) / 2, DESK.x1 - DESK.x0, DESK.top, DESK.z1 - DESK.z0, 0.02);
    rbox(mDeskTop, (DESK.x0 + DESK.x1) / 2 + 0.05, DESK.top + 0.02, (DESK.z0 + DESK.z1) / 2, DESK.x1 - DESK.x0 + 0.2, 0.04, DESK.z1 - DESK.z0 + 0.1, 0.01);
    solidXZ(DESK.x0, DESK.z0, DESK.x1 + 0.1, DESK.z1, DESK.top + 0.03);      // (up to the underside of its top's last centimetre, 25 Dec 2026: the clerk's forearms lie on it, and a wall drawn 6 cm over the wood had them in it)
    /* (25 Dec 2026, looking at every scene again on a computer: seven points spun into a cone, creased like a sweet in its wrapper, in front of him at the desk for ten seconds) THE BELL IS A CALL BELL: a dark round foot, a polished dome with a rolled lip, a stem and the button one strikes */
    { const bx = DESK.x1 - 0.12, by = DESK.top + 0.04, bz = LOB.z - 3.4, dome = []; for (let i = 0; i <= 14; i++) { const q = i / 14 * 1.46; dome.push([0.0402 * Math.cos(q), 0.0152 + 0.0262 * Math.sin(q)]); }
      lathe(mSteelDark, [[0.0, 0], [0.0425, 0], [0.0438, 0.0016], [0.0438, 0.0078], [0.0424, 0.0100], [0.0350, 0.0112], [0.0, 0.0112]], bx, by, bz, 40);
      lathe(mBrass, [[0.0385, 0.0128], [0.0412, 0.0120], [0.0420, 0.0130], [0.0414, 0.0144], ...dome, [0.0, 0.0415]], bx, by, bz, 48);
      lathe(mSteelDark, [[0.0026, 0.0405], [0.0026, 0.0500]], bx, by, bz, 14); lathe(mBrass, [[0.0022, 0.0488], [0.0070, 0.0492], [0.0080, 0.0504], [0.0077, 0.0520], [0.0058, 0.0534], [0.0, 0.0540]], bx, by, bz, 24); }
    /* (build 17) BEHIND THE DESK, on the left wall (the plan's 6.1, the reader standing at the desk): the old key cabinet, its
       pigeonholes in five rows of six with a few cards and envelopes left in them; the four world clocks over it on their
       gilt plaques (Bangkok at twenty to eleven at night: the hour they check in); RECEPTION in gilt over the clocks. The
       desk's front in raised panels with a brass kick rail; a brochure stand and a pen cup on the top; the clerk's monitor
       and the key cards' encoder on his side; a picture light over the painting */
    { const wx = LB.x0 + 0.005, kz = LOB.z - 4.2;
      /* (25 Dec 2026: the desk's near pictures, ten seconds of them: the cabinet was one block with thirty black squares painted on it and six blank white boxes stuck to them, the palest things beside the man's face) THE KEY CABINET IS A CABINET: a back, boards and
         shelves, so each pigeonhole is as deep as it is; its back in the shade a hole has (darkest under the shelf above it), a brass plate with the room's number on every shelf's edge, an old brass key on its fob in some, and in the same six the letters: envelopes leaning against the back, a flap, a
         stamp, somebody's hand on them. Nothing is lit that was not: the same paints, the room's own light */
      { const X0 = LB.x0 + 0.004, D = 0.176, FX = LB.x0 + 0.18, zc = kz, yT = 2.08, yB = 1.16, mHole = M({ map: tex(done(THREE, wKeyHole(), false)), roughness: 0.8, emissive: 0x040201 }), postTex = tex(done(THREE, wKeyPost(55640), false)), mPost = M({ map: postTex, roughness: 0.72, alphaTest: 0.5, emissive: 0x0a0907 }); postTex.flipY = false;      // (its parts are named from the picture's top, as the signs' sheet's: quadPart)
        const cx = X0 + D / 2, inY = 1.25, S = 0.17, T = 0.2;
        boxW(mWood, X0 + 0.004, (yT + yB) / 2, zc, 0.008, yT - yB, 1.18, 4);
        rbox(mWood, cx, yT - 0.0125, zc, D, 0.025, 1.18, 0.006); rbox(mWood, cx, (yB + inY - 0.01) / 2, zc, D, inY - 0.01 - yB, 1.18, 0.006);
        for (const e of [-1, 1]) rbox(mWood, cx, (yT + yB) / 2, zc + e * 0.5805, D, yT - yB, 0.019, 0.005);
        for (let r = 1; r < 5; r++) boxW(mWood, cx, inY + r * S - 0.01, zc, D, 0.014, 1.144, 4 | 16 | 32);
        for (let c = 1; c < 6; c++) boxW(mWood, cx, 1.655, zc - 0.6 + c * T, D, 0.83, 0.014, 1 | 2 | 4);
        const w2 = 0.0925;
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const y0 = inY + r * S - 0.003, y1 = inY + (r + 1) * S - 0.017, cz = kz - 0.5 + c * 0.2, no = (4 - r) * 6 + 5 - c;      // (901 at the top left, as one reads it from the lobby)
          vquadX(mHole, X0 + 0.0085, cz - w2, cz + w2, y0, y1, 1, true);
          const [pu, pv] = [(no % 6) / 6, Math.floor(no / 6) * 0.05]; quadPart(mPost, [FX + 0.0012, y0 - 0.0145, cz + 0.018], [FX + 0.0012, y0 - 0.0145, cz - 0.018], [FX + 0.0012, y0 - 0.0015, cz - 0.018], [FX + 0.0012, y0 - 0.0015, cz + 0.018], [pu, pv, pu + 1 / 6, pv + 0.05]);
          if ((r * 7 + c * 3) % 5 === 1) { const k = (r + c) % 3, l = [0.012, -0.016, 0.006][k], u = (k % 2) * 0.5, v = 0.25 + (k > 1 ? 0.375 : 0), x1 = X0 + 0.075 + 0.016 * k, x2 = X0 + 0.02;      // (an envelope: its foot out on the shelf, its head against the back, a little aslant)
            quadPart(mPost, [x1, y0 + 0.001, cz + 0.062 + l], [x1 - 0.006, y0 + 0.001, cz - 0.062 + l], [x2, y0 + 0.094, cz - 0.062 - l], [x2 + 0.004, y0 + 0.094, cz + 0.062 - l], [u, v, u + 0.5, v + 0.375]); }
          else if ((r * 5 + c * 2) % 4 === 1) { const kx = X0 + 0.05, ky = y1 - 0.022;                    // (a key on its hook under the shelf, a brass fob below it)
            bar(mBrass, [X0 + 0.01, ky + 0.012, cz], [kx + 0.006, ky + 0.012, cz], 0.0016, 5); quadPart(mPost, [kx, ky - 0.078, cz + 0.02], [kx, ky - 0.078, cz - 0.02], [kx, ky + 0.012, cz - 0.02], [kx, ky + 0.012, cz + 0.02], [0.508, 0.63, 0.72, 0.995]); }
        } }
      for (let i = 0; i < 4; i++) { const cz = LOB.z - 6.0 + i * 1.2, fx = wx + 0.012;
        { const F = SIGN55.faces[i], um = (F[0] + F[2]) / 2, uh = (F[2] - F[0]) / 2 * 0.40; quadPart(mSigns, [fx, 2.34, cz + 0.155], [fx, 2.34, cz - 0.155], [fx, 2.64, cz - 0.155], [fx, 2.64, cz + 0.155], F);
          quadPart(mSigns, [fx, 2.3318, cz + 0.062], [fx, 2.3318, cz - 0.062], [fx, 2.34, cz - 0.062], [fx, 2.34, cz + 0.062], [um - uh, F[3], um + uh, 0.98521]); }      // (and the last of its round foot, no wider than the foot is)
        quadPart(mSigns, [fx, 2.24, cz + 0.17], [fx, 2.24, cz - 0.17], [fx, 2.28, cz - 0.17], [fx, 2.28, cz + 0.17], SIGN55.plaques[i]); }
      quadPart(mSigns, [wx + 0.006, 2.74, kz + 0.42], [wx + 0.006, 2.74, kz - 0.42], [wx + 0.006, 3.24, kz - 0.42], [wx + 0.006, 3.24, kz + 0.42], SIGN55.reception);
      for (let k = 0; k < 5; k++) { const pz = DESK.z0 + 0.55 + k * ((DESK.z1 - DESK.z0 - 1.1) / 4);
        rbox(mDeskWood, DESK.x1 + 0.012, DESK.top * 0.5, pz, 0.024, DESK.top - 0.32, (DESK.z1 - DESK.z0 - 0.6) / 5 - 0.12, 0.006); }
      boxW(mBrass, DESK.x1 + 0.016, 0.07, (DESK.z0 + DESK.z1) / 2, 0.012, 0.08, DESK.z1 - DESK.z0 - 0.04, 4 | 16);
      rbox(mDeskWood, DESK.x1 - 0.1, DESK.top + 0.16, LOB.z - 5.8, 0.12, 0.24, 0.2, 0.01);
      for (const [dy, dz] of [[0.05, -0.04], [0.1, 0.04]]) rbox(mWhite, DESK.x1 - 0.04, DESK.top + 0.12 + dy, LOB.z - 5.8 + dz, 0.01, 0.16, 0.1, 0.003);
      lathe(mSteelDark, [[0.0, 0], [0.03, 0], [0.032, 0.09], [0.0, 0.09]], DESK.x1 - 0.18, DESK.top + 0.04, LOB.z - 2.4, 14);
      for (const pz of [-0.012, 0.012]) bar(mDeskTop, [DESK.x1 - 0.18 + pz, DESK.top + 0.1, LOB.z - 2.4], [DESK.x1 - 0.16 + pz, DESK.top + 0.2, LOB.z - 2.39], 0.004, 5);
      rbox(mDeskTop, DESK.x0 + 0.25, DESK.top + 0.25, LOB.z - 4.6, 0.06, 0.34, 0.52, 0.01);
      boxW(mMonitor, DESK.x0 + 0.218, DESK.top + 0.27, LOB.z - 4.6, 0.002, 0.28, 0.46, 8);
      rbox(mDeskTop, DESK.x0 + 0.25, DESK.top + 0.08, LOB.z - 4.6, 0.12, 0.12, 0.06, 0.01);
      rbox(mSteelDark, DESK.x0 + 0.3, DESK.top + 0.07, LOB.z - 3.6, 0.16, 0.06, 0.1, 0.01);
      rbox(mWhite, DESK.x0 + 0.285, DESK.top + 0.122, LOB.z - 3.6, 0.054, 0.048, 0.0014, 0.0005); rbox(mLedIdle, DESK.x0 + 0.36, DESK.top + 0.1004, LOB.z - 3.572, 0.012, 0.0016, 0.012, 0.0005); }      // (a card standing in its slot, its light on: with neither it was a black block at the foot of every picture of the clerk)
    /* (R85 and R89, 22 Dec 2026) THE TWO KEY CARDS as the clerk lays them down in the opening (c_yfilm.js picOpen; `keyCardsOn`): each in its paper folder, a corner of the
       card out of it, 914 before him and 916 before her: the two rooms next to each other, seen on the desk before they are seen in the corridor */
    const keyCards = new THREE.Group(); keyCards.name = 'the two key cards on the desk'; keyCards.visible = false;
    { flush(gLin); const mShade = B({ map: tex(done(THREE, wSoftShade(), false)), transparent: true, opacity: 0.62, depthWrite: false }), mCardW = M({ color: 0xe9e6df, roughness: 0.42, metalness: 0 }), y = DESK.top + 0.0405;
      /* (a leather pad on the desk, always there, its stitched edge and a lamp's warm light on it: black cards on a black top were two things in the dark) */
      { const [pc, px] = wCanvas(512, 340), r = rng(55620), g = px.createRadialGradient(256, 150, 20, 256, 170, 330); g.addColorStop(0, '#6a4326'); g.addColorStop(0.6, '#472b18'); g.addColorStop(1, '#2b1a0f'); px.fillStyle = g; px.fillRect(0, 0, 512, 340);
        for (let i = 0; i < 5200; i++) { px.fillStyle = `rgba(${r() < 0.5 ? '255,220,180' : '0,0,0'},${0.03 + r() * 0.05})`; px.beginPath(); px.arc(r() * 512, r() * 340, 0.6 + r() * 1.5, 0, 7); px.fill(); }
        px.strokeStyle = 'rgba(214,170,110,0.75)'; px.lineWidth = 2; px.setLineDash([9, 6]); px.strokeRect(16, 16, 480, 308); px.setLineDash([]);
        const mPad = M({ map: tex(done(THREE, pc, false)), roughness: 0.62, metalness: 0, emissive: 0x140b05 });
        for (const zz of [3.10, 4.02]) { const G0 = new THREE.Group(); G0.position.set(DESK.x1 - 0.075, DESK.top + 0.0402, LOB.z - zz); gLin.add(G0);
        rbox(mDeskTop, 0, 0.0012, 0, 0.236, 0.0024, 0.356, 0.001); quadUV(mPad, [0.117, 0.0027, 0.177], [0.117, 0.0027, -0.177], [-0.117, 0.0027, -0.177], [-0.117, 0.0027, 0.177]); flush(G0); } }
      for (const [no, z, a] of [[914, LOB.z - 3.10, 0.06], [916, LOB.z - 4.02, -0.08]]) { const g = new THREE.Group(); g.position.set(DESK.x1 - 0.03, y + 0.0028, z); g.rotation.y = a; keyCards.add(g);
        const mF = M({ map: tex(done(THREE, wKeyFolder(no, 55600 + no), false)), roughness: 0.55, metalness: 0, emissive: 0x060a08 });
        quadUV(mShade, [0.082, 0.0006, 0.062], [0.082, 0.0006, -0.062], [-0.082, 0.0006, -0.062], [-0.082, 0.0006, 0.062]);
        rbox(mCardW, -0.052, 0.0022, -0.004, 0.03, 0.0012, 0.054, 0.0005);
        rbox(mCardW, 0, 0.0014, 0, 0.0996, 0.0022, 0.0656, 0.0006);
        quadUV(mF, [0.05, 0.0034, 0.0333], [0.05, 0.0034, -0.0333], [-0.05, 0.0034, -0.0333], [-0.05, 0.0034, 0.0333]); flush(g); }
      gLin.add(keyCards); }
    /* (R110: each has their own booking, so each card is laid down when it is given: his, then hers) */
    const keyCardsOn = (his, hers = his) => { keyCards.visible = !!(his || hers); keyCards.children[0].visible = !!his; keyCards.children[1].visible = !!hers; };
    /* (25 Dec 2026, ending D: "Here, take my key card.") HIS CARD ON HER BEDSIDE TABLE for the second it is spoken of, in the lamp's own light: the desk's own, laid down there */
    { let g = null; keyCardsOn.room = (on) => { const R = ROOMS.r916; if (!g) { if (!on || !R || !R.bedG || !R.bedG.parent) return; g = keyCards.children[0].clone(); g.name = 'his key card on her bedside table'; g.visible = true; for (const c of g.children) c.visible = true;
      g.matrixAutoUpdate = true; g.position.set(R.X(4.945), 0.5635, R.Z(0.367)); g.rotation.set(0, -Math.sign(R.Z(1) - R.Z(0)) * Math.PI / 2 + 0.31, 0); R.bedG.parent.add(g); g.updateMatrix(); g.updateMatrixWorld(true); } g.visible = !!on; }; }
    /* (build 17) THE PAINTING over the sofas on the right wall (props/PROMPTS.txt 13: a canal at dawn in old Siam), whole in a
       deep gilt frame, its picture light above it (a brass shade on an arm, its glow on the painting) */
    { const pw = 2.41, ph = 1.6, cz = LOB.z - 4.15, cy = 2.25, fx = LB.x1 - 0.01;
      const mPaint = M({ color: 0x1a1a1a, roughness: 0.62, emissive: 0x060606 }); mPaint.visible = false;
      quadPart(mPaint, [fx - 0.05, cy - ph / 2, cz - pw / 2], [fx - 0.05, cy - ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz + pw / 2], [fx - 0.05, cy + ph / 2, cz - pw / 2], [0, 0, 1, 1]);
      if (have('w55painting')) loadImageTexture('w55painting', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8; t.flipY = false; mPaint.map = t; mPaint.color.setHex(0xf4f0e8); mPaint.visible = true; mPaint.needsUpdate = true; }).catch(() => {});
      else waiting.add('w55painting');
      for (const [dy, dz, h, w] of [[ph / 2 + 0.06, 0, 0.12, pw + 0.24], [-ph / 2 - 0.06, 0, 0.12, pw + 0.24], [0, pw / 2 + 0.06, ph, 0.12], [0, -pw / 2 - 0.06, ph, 0.12]])
        rbox(mGilt, fx - 0.05, cy + dy, cz + dz, 0.1, h, w, 0.02);
      bar(mBrass, [fx - 0.01, cy + ph / 2 + 0.22, cz], [fx - 0.2, cy + ph / 2 + 0.26, cz], 0.012, 8);
      rbox(mBrass, fx - 0.24, cy + ph / 2 + 0.25, cz, 0.12, 0.06, 0.7, 0.02);
      pool(fx - 0.06, cy + 0.35, cz, 2.6, 1.6, 0xffe6c0, 0.18, { parent: gLin, ry: -Math.PI / 2, rx: 0, look: 'lobby' }); }
    /* (build 17) a low coffee table before the sofas, dark wood on four short legs, a celadon bowl on it (build 21: between the two
       sofas, which face each other across it) */
    { const tx = LB.x1 - 1.55, tz = LOB.z - 4.15;
      rbox(mWood, tx, 0.42, tz, 0.7, 0.05, 1.3, 0.012);
      for (const [a, b] of [[-0.3, -0.58], [0.3, -0.58], [-0.3, 0.58], [0.3, 0.58]]) rbox(mDeskWood, tx + a, 0.2, tz + b, 0.05, 0.4, 0.05, 0.008);
      lathe(mCeladon, [[0.0, 0], [0.06, 0], [0.12, 0.05], [0.15, 0.1], [0.14, 0.11], [0.11, 0.06], [0.0, 0.05]], tx, 0.445, tz, 28);
      solidXZ(tx - 0.38, tz - 0.68, tx + 0.38, tz + 0.68, 0.6); }
    /* (build 21) THE SOFAS (props/PROMPTS.txt 16: a 1990s three-seater in burgundy velvet on carved teak; Meshy, his way): one
       against the right wall under the painting, facing the lobby, the other facing it across the table, the rug under the
       three; the boxes that stood for them are drawn only until the model lands (their own group, out of the lobby's merge) */
    const SOFA55 = [1.6, 1.8, 1.8];
    { const sz = LOB.z - 4.15, SOFAS = [[LB.x1 - 0.43, -Math.PI / 2, 0], [LB.x1 - 2.67, Math.PI / 2, 1]];
      quadUV(mRug, [LB.x1 - 3.15, 0.003, sz + 1.2], [LB.x1 - 0.05, 0.003, sz + 1.2], [LB.x1 - 0.05, 0.003, sz - 1.2], [LB.x1 - 3.15, 0.003, sz - 1.2]);
      flush(gLin);
      const stand0 = new THREE.Group(); stand0.name = 'the lobby sofas\' stand-ins (drawn until the model lands)'; gLin.add(stand0);
      for (const [sx, ry] of SOFAS) { const back = ry < 0 ? 1 : -1;
        rbox(mPadded, sx, 0.22, sz, 0.78, 0.44, 1.9, 0.06); rbox(mPadded, sx + back * 0.3, 0.62, sz, 0.18, 0.8, 1.9, 0.04);
        solidXZ(sx - 0.39, sz - 1.03, sx + 0.39, sz + 1.03, 0.9); }
      flush(stand0);
      if (have('w55sofa')) for (const [sx, ry, i] of SOFAS) place('lobbySofa' + i, 'w55sofa', sx, 0, sz, ry, { parent: gLin, h: 1.087, done: (m) => { stand0.visible = false;
        /* (25 Dec 2026, a judge of the lobby's wide pictures: "the red sofas are solid black") VELVET AND TEAK, NOT METAL: the generator's own sheet calls the burgundy more than half a metal, and a metal gives back the room and nothing of its colour; and its red is the red of a cloth in the shade, so it is let up to what velvet has under a lamp */
        m.traverse(q => { if (q.isMesh) { q.material.metalness = 0; q.material.envMapIntensity = 1; q.material.color.setRGB(...SOFA55); } }); } }); }
    /* (R37, 21 Dec 2026: "Is there any part in this chapter that could be non platonic? Make sure it is kept strictly platonic with
       no room for other interpretation") AN ARMCHAIR IN THE LOBBY, the rooms' own low club chair, before the coffee table and
       facing the glass doors: in ending C the two of them wait down here for the light, in the lobby with the night clerk at his
       desk, not in his room, and she falls asleep in it; the second glimpse shows it. Her sleeping take was fitted to this chair
       in 1203 (R14 to R24, tools/probes/e5c5seat.mjs): here the same model, scaled the same and moved the same 5 cm along its own
       depth (a placed model's `done` is handed the model INSIDE its turned group, so 1203's `position.z += 0.05` is already in the
       chair's own frame: build 135 turned it as if it were the world's and stood the chair 7 cm back and 5 cm aside of her, her
       hips 1.3 cm out over the front of its seat, measured by e5c5shots.mjs DIAG), so the fit holds. Its code stand-in drawn
       only until the model lands */
    { const cx = LB.x1 - 1.55, cz = LOB.z - 2.3, ry = 0, cr = Math.cos(ry), sr = Math.sin(ry);
      LOBCHAIR.at = [cx, 0.45, cz]; LOBCHAIR.ry = ry;
      const sG = new THREE.Group(); sG.name = "the lobby's armchair drawn in code (a stand-in)"; gLin.add(sG);
      rbox(mPadded, cx, 0.22, cz, 0.72, 0.44, 0.72, 0.06); rbox(mPadded, cx - 0.3 * sr, 0.6, cz - 0.3 * cr, 0.72, 0.8, 0.12, 0.04);
      flush(sG);
      solidXZ(cx - 0.38, cz - 0.38, cx + 0.38, cz + 0.38, 0.9);
      /* (R38, 21 Dec 2026: "She is still floating off the sofa or chair. Cant you move her into the chair more without her legs
         clipping into it?") her sleeping take slumps forward with her feet drawn back under her, so on this deep seat her
         calves met its front unless she sat on its edge (27 cm out from where 1203's fit stands her). This one chair, the
         lobby's, is made a third shallower (its depth 0.66 of 1203's, its back's front kept where it was: tools/probes/
         e5c5seat.mjs CHAIRS='1,1,0.66,-0.085'), so she sits 17 cm further into it with nothing of her through it (0 chair hits
         at her rest, her seat carried: c_yfilm.js SEAT55.dozeDf, dozeDy) */
      if (have(WK.chair)) place('lobbyChair', WK.chair, cx, 0, cz, ry, { parent: gLin, h: 0.84, done: (m) => {
        sG.visible = false; m.scale.y *= 0.76; m.scale.z *= 0.8 * 0.66; m.position.z += 0.05 - 0.085; } }); }
    /* (build 17) THE LOBBY'S PALMS (Meshy, his way: props/PROMPTS.txt 11): a pair inside the glass doors, a pair by the lift */
    if (have(WK.plant)) for (const [px, pz, ry, i] of [[-1.75, LB.z1 - 0.7, 0.4, 0], [1.75, LB.z1 - 0.7, 2.1, 1], [-1.45, LB.z0 + 0.7, 3.3, 2], [1.45, LB.z0 + 0.7, 4.6, 3]])
      place('lobbyPalm' + i, WK.plant, LOB.x + px, 0, pz, ry, { parent: gLin, h: 1.6, solid: [0.5, 0.5, 1.2] });
    /* (25 Dec 2026, a judge: "no shade under the plant pots") THE SOFT SHADE A POT STANDS IN: dark where it touches the stone, gone a hand's width out */
    const mPotShade = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.36, 'rgba(0,0,0,0.95)'); g.addColorStop(0.55, 'rgba(0,0,0,0.42)'); g.addColorStop(0.78, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })(), false)), transparent: true, opacity: 0.6, depthWrite: false });
    function potShades(parent, y, L) { const g = new THREE.PlaneGeometry(0.92, 0.92); g.rotateX(-Math.PI / 2); owned.push(g); const q = new THREE.InstancedMesh(g, mPotShade, L.length), m = new THREE.Matrix4(); L.forEach(([x, z], i) => q.setMatrixAt(i, m.makeTranslation(x, 0, z))); q.name = "the shade the palms' pots stand in"; q.position.y = y; q.renderOrder = 1; q.frustumCulled = false; owned.push(q); parent.add(q); }
    if (have(WK.plant)) potShades(gLin, 0.0045, [[LOB.x - 1.75, LB.z1 - 0.7], [LOB.x + 1.75, LB.z1 - 0.7], [LOB.x - 1.45, LB.z0 + 0.7], [LOB.x + 1.45, LB.z0 + 0.7]]);
    /* (25 Dec 2026, a judge of ending D: "the teal chair has no shade under it and floats") THE ARMCHAIR'S OWN SHADE on the stone: under all of its seat, a hand's width past it and gone */
    { const [cx, , cz] = LOBCHAIR.at, mSh = B({ map: tex(done(THREE, wSoftShade(), false)), transparent: true, opacity: 0.58, depthWrite: false }), a = 0.53, b0 = cz - 0.45, b1 = cz + 0.40; quadUV(mSh, [cx - a, 0.0047, b1], [cx + a, 0.0047, b1], [cx + a, 0.0047, b0], [cx - a, 0.0047, b0]); flush(gLin); }
    /* the warm downlights' pools on the stone */
    for (const [px, pz] of [[LOB.x - 3, LOB.z - 6], [LOB.x + 3, LOB.z - 6], [LOB.x - 3, LOB.z - 1.5], [LOB.x + 3, LOB.z - 1.5], [LOB.x, LOB.z - 4]]) {
      pool(px, 0.006, pz, 2.6, 2.6, 0xffe2b8, 0.22, { parent: gLin, look: 'lobby' }); }
    /* (build 21) THE LOBBY'S CEILING, read against the kind of place (a three-star of the 1990s in Bangkok at night: it was one
       dark plane with no light in it): a plaster drop 0.9 m wide round the back and both side walls, its underside at 3.30, and
       over the middle the raised tray at 3.60 with a hidden warm strip along its edge (the cove: its face lit warm and its glow
       laid along the tray); round downlights in the drop every two metres or so, each washing the wall under it, and five in
       the tray over the five pools of light on the stone */
    { const BW = 0.9, yb = 3.30, ys = 3.45, inset = 0.75;
      boxW(mLobCeil, LOB.x, (yb + ys) / 2, LB.z0 + BW / 2, LB.x1 - LB.x0, ys - yb, BW, 32 | 1);
      boxW(mLobCeil, LB.x0 + BW / 2, (yb + ys) / 2, (LB.z0 + BW + LB.z1 - 0.01) / 2, BW, ys - yb, LB.z1 - 0.01 - (LB.z0 + BW), 32 | 4 | 1);
      boxW(mLobCeil, LB.x1 - BW / 2, (yb + ys) / 2, (LB.z0 + BW + LB.z1 - 0.01) / 2, BW, ys - yb, LB.z1 - 0.01 - (LB.z0 + BW), 32 | 8 | 1);
      vquadZ(mCove, LB.z0 + inset, LB.x0 + inset, LB.x1 - inset, ys, LB.h, 1, true);
      vquadX(mCove, LB.x0 + inset, LB.z0 + inset, LB.z1 - 0.01, ys, LB.h, 1, true);
      vquadX(mCove, LB.x1 - inset, LB.z0 + inset, LB.z1 - 0.01, ys, LB.h, -1, true);
      const ty = LB.h - 0.003, tl = LB.z1 - 0.01 - (LB.z0 + inset);
      pool(LOB.x, ty, LB.z0 + inset + 1.0, LB.x1 - LB.x0 - 2 * inset, 2.0, 0xffd6a8, 0.46, { parent: gLin, rx: Math.PI / 2, map: coveTex, look: 'lobby' });
      pool(LB.x0 + inset + 1.0, ty, (LB.z0 + inset + LB.z1) / 2, tl, 2.0, 0xffd6a8, 0.46, { parent: gLin, rx: Math.PI / 2, ry: Math.PI / 2, map: coveTex, look: 'lobby' });
      pool(LB.x1 - inset - 1.0, ty, (LB.z0 + inset + LB.z1) / 2, tl, 2.0, 0xffd6a8, 0.46, { parent: gLin, rx: Math.PI / 2, ry: -Math.PI / 2, map: coveTex, look: 'lobby' });
      /* WHAT A DOWNLIGHT LAYS ON THE WALL BESIDE IT (25 Dec 2026, a judge: "an orange glow halfway up the wall that does not join up with the ceiling light above it", in three shots): it was a painted oval in the middle of the wall. It is worked out now as the lamp throws it: a lamp 0.45 m from the wall, its cone cut at 60 degrees, so the light starts under the lamp as an arch, is strongest just under it and fades down the wall. `u` across and `h` down from the lamp, in metres */
      const archTex = tex(done(THREE, (() => { const W = 128, H = 192, [c, x] = wCanvas(W, H), I = x.createImageData(W, H), a = 0.45, E = []; let top = 0;
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = ((i + 0.5) / W - 0.5) * 2.4, h = (j + 0.5) / H * 2.35, r = Math.hypot(a, u, h), q = Math.min(1, Math.max(0, (h / r - 0.5) / 0.42)), e = q * q * (3 - 2 * q) * a / (r * r * r) * Math.min(1, (1 - (j + 0.5) / H) * 3) * Math.min(1, (1.2 - Math.abs(u)) * 3); E.push(e); if (e > top) top = e; }
        E.forEach((e, k) => { I.data[k * 4] = I.data[k * 4 + 1] = I.data[k * 4 + 2] = Math.round(255 * Math.pow(e / top, 1 / 2.2)); I.data[k * 4 + 3] = 255; }); x.putImageData(I, 0, 0); return c; })(), false));
      const down = (x, y, z, r, wall) => {
        lathe(mSodiumWarm, [[0.0, -0.002], [r - 0.01, -0.002], [r, 0.0]], x, y - 0.004, z, 20);
        lathe(mBrass, [[r, -0.001], [r + 0.025, -0.001], [r + 0.025, 0.002], [r, 0.002]], x, y - 0.004, z, 20);
/* (25 Dec 2026: the card of light that hung 11 cm under each of these lamps is gone, by day and by night: from across the room it was a white ball in the air under every one of them. A lamp's own bloom is the finishing pass's) */
        if (wall) { const [wx, wz, ry] = wall; pool(wx, yb - 2.35 / 2, wz, 2.4, 2.35, 0xffeed6, 0.08, { parent: gLin, ry, rx: 0, map: archTex, look: 'lobby' }); } };
      for (const xx of [-4.2, -2.4, 2.4, 4.2]) down(LOB.x + xx, yb, LB.z0 + BW / 2, 0.06, [LOB.x + xx, LB.z0 + 0.008, 0]);
      for (const zz of [71.8, 74.2, 77.4, 80.2]) down(LB.x0 + BW / 2, yb, LOB.z - 80 + zz, 0.06, [LB.x0 + 0.008, LOB.z - 80 + zz, Math.PI / 2]);
      for (const zz of [71.8, 80.2]) down(LB.x1 - BW / 2, yb, LOB.z - 80 + zz, 0.06, [LB.x1 - 0.008, LOB.z - 80 + zz, -Math.PI / 2]);
      for (const [px, pz] of [[LOB.x - 3, LOB.z - 6], [LOB.x + 3, LOB.z - 6], [LOB.x - 3, LOB.z - 1.5], [LOB.x + 3, LOB.z - 1.5], [LOB.x, LOB.z - 4]]) down(px, LB.h, pz, 0.08, null); }
    /* the dado: teak boards to 0.95 m round the lobby's three walls (the lift's frame left clear), its moulded rail on top */
    { const dh = 0.95;
      for (const [a, b] of [[LB.x0, LOB.x - 0.62], [LOB.x + 0.62, LB.x1]]) { vquadZ(mCorDado, LB.z0 + 0.008, a, b, 0, dh, 1); boxW(mDeskWood, (a + b) / 2, dh + 0.02, LB.z0 + 0.02, b - a, 0.04, 0.03, 1 | 16 | 32); }
      vquadX(mCorDado, LB.x0 + 0.008, LB.z0, LB.z1 - 0.02, 0, dh, 1); boxW(mDeskWood, LB.x0 + 0.02, dh + 0.02, (LB.z0 + LB.z1) / 2, 0.03, 0.04, LB.z1 - LB.z0 - 0.04, 4 | 16 | 32);
      vquadX(mCorDado, LB.x1 - 0.008, LB.z0, LB.z1 - 0.02, 0, dh, -1); boxW(mDeskWood, LB.x1 - 0.02, dh + 0.02, (LB.z0 + LB.z1) / 2, 0.03, 0.04, LB.z1 - LB.z0 - 0.04, 8 | 16 | 32); }
    /* brass sconces in the corridors' own pattern, a size up: either side of the lift and either side of the painting */
    { const sconce = (px, pz, nx, nz, y) => { const mt = B({ color: 0xffe2b0, side: THREE.DoubleSide }), sx = px + nx * 0.17, sz = pz + nz * 0.17;
        rbox(mBrass, px + nx * 0.008, y + 0.075, pz + nz * 0.008, nx ? 0.016 : 0.12, 0.24, nz ? 0.016 : 0.12, 0.004);
        bar(mBrass, [px + nx * 0.016, y, pz + nz * 0.016], [sx, y, sz], 0.0075, 8);
        bar(mBrass, [sx, y - 0.006, sz], [sx, y + 0.085, sz], 0.01, 10);
        lathe(mBrass, [[0.0, 0], [0.018, 0], [0.018, 0.032], [0.0, 0.032]], sx, y + 0.085, sz, 12);
        const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.115, 0.22, 28, 1, true), mt); shade.position.set(sx, y + 0.17, sz); gLin.add(shade); owned.push(shade.geometry);
        pool(px + nx * 0.006, y + 0.1, pz + nz * 0.006, 1.3, 1.7, 0xffd49a, 0.2, { parent: gLin, ry: nx > 0 ? Math.PI / 2 : nx < 0 ? -Math.PI / 2 : 0, rx: 0, look: 'lobby' });
        glow(sx, y + 0.17, sz, 0.55, 0xffe0b0, 0.3, 'lobby', gLin); };
      for (const xx of [-2.2, 2.2]) sconce(LOB.x + xx, LB.z0, 0, 1, 1.95);
      for (const zz of [LOB.z - 6.1, LOB.z - 2.2]) sconce(LB.x1, zz, -1, 0, 1.95); }
    /* the lift's call button beside its frame (one: the ground floor only goes up), lit by liftCall as the floors' are */
    const lbtn = B({ color: 0x504a40 });
    rbox(mSteel, LOB.x + 0.66, 1.12, LB.z0 + 0.012, 0.1, 0.16, 0.016, 0.003);
    bar(lbtn, [LOB.x + 0.66, 1.12, LB.z0 + 0.018], [LOB.x + 0.66, 1.12, LB.z0 + 0.026], 0.018, 14);
    /* the lobby's lift: its car behind the back wall (its doors' leaves for liftDoors: FLOORS.L) */
    { const X = LOB.x, zl = LB.z0;
      floor(mSteelDark, X + CAR.x0, zl - 0.12 - 1.6, X + CAR.x1, zl - 0.12, 0.002);
      boxW(mSteel, X, 0.002, zl - 0.06, 0.92, 0.004, 0.14, 1 | 2 | 16);      // (its doorway's sill, as the floors' lifts have theirs: 12 cm of the wall's thickness had no floor at all, a black slit under the doors)
      ceilQ(mSteel, X + CAR.x0, zl - 0.12 - 1.6, X + CAR.x1, zl - 0.12, CAR.h);
      vquadX(mSteel, X + CAR.x0, zl - 0.12 - 1.6, zl - 0.12, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, zl - 0.12 - 1.6, zl - 0.12, 0, CAR.h, -1);
      vquadZ(mSteel, zl - 0.12 - 1.6, X + CAR.x0, X + CAR.x1, 0, CAR.h, 1);
      flush(gLin);
      const doorsG = new THREE.Group(); gLin.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mBrass, X + s * 0.225, DOOR_H / 2, zl - 0.06, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl - 0.06);
      FLOORS.L = { F: 'L', P: LOB, G: gL, lamps: [], doors: {}, lift: { lL, lR, sol: lsol, k: -1, btn: lbtn } }; }
    /* THE BREAKFAST ROOM (ending D's seven in the morning). (M7) It stood east of the lobby with tall windows onto nothing: from
       his table the lens looked out at a bare grey sky and the street's far row hanging in it on the wrong side of the hotel
       (build 40, the picture Dd-15). It is now THE HOTEL'S COFFEE SHOP, west of the lobby inside the tower's own width, behind
       the lit window the opening's street already shows in the stone left of the lobby's glass (CAFEWIN, the one table both
       read): seen from inside in the morning, that window looks out over the forecourt and the porch to the road, the
       viaduct and the far row, the street the night began on */
    const CAFEWIN = { x0: LOB.x - 11.2, x1: LOB.x - 7.0, y0: 0.5, y1: 3.2 };
    const BR = { x0: LOB.x - 12.0, x1: LB.x0 - 0.12, z0: LOB.z - 10.0, z1: LB.z1 - 0.12 };
    floor(mStone, BR.x0, BR.z0, BR.x1, BR.z1, 0);
    ceilQ(mCeil, BR.x0, BR.z0, BR.x1, BR.z1, LB.h);
    wallRun(mLobbyWall, 'x', BR.z0 - 0.06, 0.12, BR.x0, BR.x1, 0, LB.h, [], { sides: 1 });
    wallRun(mLobbyWall, 'x', BR.z1 + 0.06, 0.12, BR.x0, BR.x1, 0, LB.h, [{ a0: CAFEWIN.x0, a1: CAFEWIN.x1, y0: CAFEWIN.y0, y1: CAFEWIN.y1 }], { sides: 2 });
    wallRun(mLobbyWall, 'z', BR.x0 - 0.06, 0.12, BR.z0, BR.z1, 0, LB.h, [], { sides: 1 });
    /* (its east wall is the lobby's west wall's other face: that box is drawn and made solid by the lobby, so no caps here) */
    wallRun(mLobbyWall, 'z', LB.x0 - 0.06, 0.12, BR.z0, BR.z1, 0, LB.h, [], { sides: 2, caps: false, solid: false });
    /* the window from inside: its glass, a dark steel frame in three panes and a transom, a stone sill */
    { const gz = LB.z1 - 0.05, fz = LB.z1 - 0.06, cw = (CAFEWIN.x0 + CAFEWIN.x1) / 2, ww = CAFEWIN.x1 - CAFEWIN.x0, hh = CAFEWIN.y1 - CAFEWIN.y0;
      vquadZ(mGlass, gz, CAFEWIN.x0, CAFEWIN.x1, CAFEWIN.y0, CAFEWIN.y1, -1);
      for (const fx of [CAFEWIN.x0 + 0.03, LOB.x - 9.8, LOB.x - 8.4, CAFEWIN.x1 - 0.03]) boxW(mSteelDark, fx, (CAFEWIN.y0 + CAFEWIN.y1) / 2, fz, 0.06, hh, 0.06, 63);
      for (const fy of [CAFEWIN.y0 + 0.03, 2.55, CAFEWIN.y1 - 0.03]) boxW(mSteelDark, cw, fy, fz, ww, 0.06, 0.06, 63);
      rbox(mStonePale, cw, CAFEWIN.y0 - 0.02, BR.z1 - 0.075, ww + 0.16, 0.04, 0.15, 0.006); }
    /* HIS TABLE by the window's middle pane, and four more in the room, each a table for two (its chairs across it, along the
       room's length); the buffet along the back wall */
    const BKT = [LOB.x - 9.1, BR.z1 - 1.06];
    const BREAKFAST = [BKT, [LOB.x - 10.75, LOB.z - 4.7], [LOB.x - 7.45, LOB.z - 4.7], [LOB.x - 10.75, LOB.z - 1.4], [LOB.x - 7.45, LOB.z - 1.4]];
    const mTableTop = M({ map: tex(done(THREE, (() => { const c = wVeneer(55372, [188, 168, 140], 1024), x = c.getContext('2d'); x.globalAlpha = 0.45; x.fillStyle = 'rgb(188,168,140)'; x.fillRect(0, 0, 1024, 1024); return c; })(), false)), color: 0xf2f0ec, roughness: 0.44, metalness: 0 });     // (25 Dec 2026: pale ash, its grain across the table: it was a blank sheet) (FRAMES, 23 Dec 2026: white laminate stood at 255 of 255 in the window's light: a grey one reads as white there)
    for (const [tx, tz] of BREAKFAST) {
      lathe(mTableTop, [[0.0, 0], [0.386, 0], [0.396, 0.004], [0.4, 0.012], [0.4, 0.02], [0.3975, 0.0265], [0.393, 0.03]], tx, 0.72, tz, 96); { const g = new THREE.CircleGeometry(0.3935, 96); g.rotateX(-Math.PI / 2); _rm.makeTranslation(tx, 0.75, tz); geo(mTableTop, g, _rm); }
      lathe(mSteelDark, [[0.04, 0], [0.04, 0.72], [0.0, 0.72]], tx, 0, tz, 12);
      lathe(mSteelDark, [[0.0, 0], [0.24, 0], [0.24, 0.015], [0.0, 0.015]], tx, 0, tz, 20);
      solidXZ(tx - 0.42, tz - 0.42, tx + 0.42, tz + 0.42, 0.8); }
    flush(gLin);
    /* (M7) THE BREAKFAST ROOM DRESSED: two of the cafe's bentwood chairs at each table (episode 5 chapter 2's, declared:
       WORLD_REUSE), facing across it; the buffet along the back wall, a counter in code with Chad's own chafing dishes on it
       (episode 2 chapter 2's, declared); and HIS TABLE laid for one: a plate, a cup of coffee on its saucer, a napkin, his
       phone face up (episode 4 chapter 2's, his own); the chair across from him empty, the morning street behind it */
    BREAKFAST.forEach(([tx, tz], i) => {
      place('bkChair' + i + 'S', 'w55bistro', tx, 0, tz - 0.58, 0, { parent: gLin, h: 0.86 });
      place('bkChair' + i + 'N', 'w55bistro', tx, 0, tz + 0.58, Math.PI, { parent: gLin, h: 0.86 }); });
    { const cx = (BR.x0 + BR.x1) / 2, cz = BR.z0 + 0.42;
      rbox(mWood, cx, 0.44, cz, 4.4, 0.88, 0.62, 0.02); rbox(mStone, cx, 0.895, cz, 4.48, 0.03, 0.68, 0.01);
      solidXZ(cx - 2.24, cz - 0.34, cx + 2.24, cz + 0.34, 0.9);
      /* (R12: his chafing dishes are ONE model of the whole row of them, 2.9 m long at this height: four copies 1.07 m apart
         stood inside one another and the last ran into the wall past the counter's end, two 2 m apart still overlapped by
         0.9 m (tools/probes/e5c5clips.mjs, 18 Dec 2026). The one row, in the middle of the counter's 4.4 m) */
      place('bkWarm0', 'foodwarmer', cx, 0.91, cz, 0, { parent: gLin, h: 0.3 }); }
    /* his setting, he sitting on the room's side facing the window (his right toward -x): the plate before him, the cup on
       its saucer at his right hand, the napkin at his left, his phone face up beyond the plate. HIS PHONE'S SCREEN (the film
       lights it as her message comes: bkScreen): a picture of the phone's lock screen laid just over the model's own glass,
       sized to the model as it lands (e5c1's holdPhone measures the same way), its top away from him */
    const bkScr = { m: null, k: 0 };
    function bkScreen(k) { bkScr.k = k; if (bkScr.m) { bkScr.m.visible = k > 0.005; bkScr.m.material.color.setScalar(Math.min(1, Math.max(0, k))); } }
    { const [tx, tz] = BKT, top = 0.7503;
      cafeTable(tx, tz, top);      // (his plate, his napkin, his cup on its saucer, and the shade of each: b_worldy_near.js)
      place('bkPhone', 'w55handset', tx - 0.07, top, tz + 0.08, 0.12, { parent: gLin, done: (m, g) => {
        g.updateWorldMatrix(true, true);
        const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(), bb = new THREE.Box3(), mm = new THREE.Matrix4();
        m.traverse(q => { if (q.isMesh && q.geometry) { if (!q.geometry.boundingBox) q.geometry.computeBoundingBox();
          bb.union(q.geometry.boundingBox.clone().applyMatrix4(mm.multiplyMatrices(inv, q.matrixWorld))); } });
        if (bb.isEmpty()) return;
        const lx = bb.max.x - bb.min.x, lz = bb.max.z - bb.min.z, alongZ = lz >= lx, L = alongZ ? lz : lx, W = alongZ ? lx : lz;
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d');
        const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#1c2a3e'); gr.addColorStop(1, '#0a1018'); x.fillStyle = gr; x.fillRect(0, 0, 256, 512);
        x.textAlign = 'center'; x.fillStyle = '#e8eef6'; x.font = '300 66px sans-serif'; x.fillText('7:12', 128, 112);
        x.font = '18px sans-serif'; x.fillStyle = '#a8b6c8'; x.fillText('Friday', 128, 144);
        const rr = (a, b, w, h, q) => { x.beginPath(); if (x.roundRect) x.roundRect(a, b, w, h, q); else x.rect(a, b, w, h); x.fill(); };      // (not every phone's browser has roundRect)
        x.fillStyle = 'rgba(236,240,246,0.9)'; rr(14, 186, 228, 137, 16);          // (R122: her message is four lines now)
        x.fillStyle = '#2e9e5c'; rr(26, 198, 26, 26, 6);
        x.textAlign = 'left'; x.fillStyle = '#1a1e26'; x.font = 'bold 17px sans-serif'; x.fillText('Cheryl', 60, 218);
        x.font = '13px sans-serif'; x.fillStyle = '#6a7280'; x.textAlign = 'right'; x.fillText('now', 230, 218);
        x.textAlign = 'left'; x.fillStyle = '#20242c'; x.font = '15px sans-serif';
        ['Good morning, Zavier. I hardly', 'slept. I\'ll skip breakfast.', 'See you in the lobby at', 'nine.'].forEach((ln, j) => x.fillText(ln, 26, 248 + j * 19));      // (R122: she no longer flies home; the words of ch55d6)
        const tx2 = new THREE.CanvasTexture(cv); tx2.colorSpace = THREE.SRGBColorSpace; tx2.anisotropy = 8; madeTex.push(tx2);
        const sm = new THREE.MeshBasicMaterial({ map: tx2, toneMapped: false }); mats.push(sm);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, L * 0.9), sm); scr.name = 'his phone\'s lit screen (M7)';
        scr.rotation.set(-Math.PI / 2, 0, alongZ ? Math.PI : -Math.PI / 2);
        scr.position.set((bb.min.x + bb.max.x) / 2, bb.max.y + 0.0012, (bb.min.z + bb.max.z) / 2);
        g.add(scr); bkScr.m = scr; bkScreen(bkScr.k); } }); }

    /* ================================================================ THE CITY ROUND THE STREET (R125 to R127, 23 Dec 2026:
       "the entire street needs to be completely built out even more ... And the horizon is empty beyond a certain point. It
       needs to look full"). READ FIRST, from 62 pictures of build 160's street (every 30 m in four directions, from the porch,
       and from 12 and 40 m up): past its own houses the street stood in an empty brown sky on every side: nothing behind the
       rows, nothing where the road ran out at 200 m, and from above nothing at all. A real Bangkok road at midnight is seen
       to its end by its LIGHTS: its lamps in two lines to the vanishing point, the blocks behind the shophouses with a window
       lit here and there, towers further off with their red lamps, a floor of lights between them. BUILT, each one mesh: the
       BLOCKS AND TOWERS (boxes; their windows drawn by the shader from each one's own seed: which are lit, how warm, a whole
       office floor left on; a window smaller than a pixel gives its building its average, so nothing crawls on a phone), THE
       LAMPS (points: the far street lamps, signs, the towers' red lamps blinking) and THE FLOOR OF LIGHTS under them all.
       Their haze is the street's own fog, read each frame: a wall fades as the street's own walls do, a LIGHT carries several
       times further (as a lit window does through haze), all of it thinner higher up. Linear colours drawn with no tone
       mapping, so what they fade into is the fog's colour exactly, in the picture and in a mirror alike. */
    const ABOVE55 = { g: null, m: null, lamps: [], pools: [], standing: [], houses: 0 };                          // (what is drawn from a room only: b_worldu_above.js)
    const CARS55 = { sets: [], c: new THREE.Color(), m: new THREE.Matrix4() };            // (R153: the bodies of the cars seen from a room, each set an instanced mesh and its cars)
    const CITYK = { haze: new THREE.Color(0x5a4842), k: new THREE.Vector4(0.0125, 0.0016, 0, 1), g: new THREE.Vector4(GY_ROAD, 1, 0, 0), pts: [], v2: new THREE.Vector2(), skyU: null, found: false, hz: new THREE.Vector4(0, 0, 0, 0) };
    /* THE SKY BEHIND THEM (the second cut: faded into the fog's one colour, every tower stood paler than the dark sky over it, a
       cardboard cut-out): each fades into the sky's own colour in its own direction, read from the engine's sky picture (the
       dome's: found here by its shape) and drawn through the same tone mapping, so a far tower is the sky's colour exactly and
       only its lights are left; where no sky is found, the fog's colour */
    /* (24 Dec 2026, found by laying a chapter's page against a fresh one: on a page that opens straight on this chapter the world is built before the engine's sky stands in the scene, so the one colour was taken for good, and the towers were that cardboard again; whoever came in from
       another chapter had the sky's own. It is looked for again at each drawing until it is found) */
    const skyFind = () => { let t = null, top = scene; while (top.parent) top = top.parent; top.traverse(o => { if (!t && o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.radius === 150 && o.material && o.material.side === THREE.BackSide && o.material.map) t = o.material.map; }); return t; };
    CITYK.skyU = { value: skyFind() }; CITYK.found = !!CITYK.skyU.value;
    if (!CITYK.found) { const d = tex(new THREE.DataTexture(new Uint8Array([0x5a, 0x48, 0x42, 255]), 1, 1)); d.colorSpace = THREE.SRGBColorSpace; d.needsUpdate = true; CITYK.skyU.value = d; }
    /* (R125) FROM A ROOM the haze is the far picture's own (CITYK.hz: its colour, and 1; from the street 0 and the sky's as above): the street's far end, the blocks
       behind it and the mist all dissolve into the colour the picture's foot is */
    const CITYSKY = 'uniform sampler2D uCitySky; uniform vec4 uCityHaze;\nvec3 citySky(vec3 w) { vec3 dir = normalize(w - cameraPosition); return mix(texture2D(uCitySky, vec2(0.5, 0.5 + asin(clamp(dir.y, -1.0, 1.0)) / 3.14159265)).rgb, uCityHaze.rgb, uCityHaze.a); }';
    /* (R137, 23 Dec 2026: "The buildings look too basic") EACH BLOCK A BUILDING. Read first in build 163's pictures from both floors and from the street: a block was a
       dark box with a few lit windows. What a Bangkok block shows at night, drawn here from each one's own seed: WHAT IT IS (flats, an office's bands of glass, a
       condominium's balconies, an old concrete block, a row of shophouses), its paint faded and STREAKED by the rain, lighter where the street's lamps reach it; the slab's
       edge and the pilaster of every bay; an AIR CONDITIONER's box under half the windows, a sill; a block of flats' OPEN GALLERIES up its back, a tube lit over every
       door all night; a tower's PARKING DECKS; SHOPS along the foot of the face it turns to its road (shutters down, a few lit, a sign over each); a LAMP on the
       wall here and there and its light down the wall; the top floor's louvres; a strip of light up a tower's corners, another floodlit from its foot. THE ROOF: screed
       patched with tar, puddles with the sky in them, a lamp and its pool, corrugated tin (ribbed, rusted sheet by sheet). What stands on a roof is its own shape
       (kinds 6, 7 and 9, placed below). Everything finer than a pixel gives its average (`small`, `fine`, and each lamp's own size against the pixel's), so nothing
       crawls. aCity2: the face turned to its road and the one behind it (1 to 4: +x, -x, +z, -z), whether it wears a row's paint, whether it stands on another.
       A BLOCK'S OWN NUMBER REACHES THE SHADER EXACT (found 23 Dec 2026 in a picture enlarged eight times: lit windows were a mosaic of lit and dark pixels, some
       whole, some dotted). Every block's look hangs on one number carried to each pixel; carried across a triangle it comes out a few hundred-millionths off, a
       different few at each pixel, and a random number made from it (which window is lit, how bright, a shop open or shut) is a different one at each pixel. It is
       sent as a whole number of 4096ths and read back to the nearest one. And a fine pattern (a railing's bars, a shutter's slats, a sign's letters, a louvre's
       blades) fades out by its own fineness before a pixel is half its step wide: until then they beat against the pixels as dots.
       KEPT FROM R125's CUT, each learned from a picture: from a room nothing of it is drawn past 168 m (it is wholly haze by 165, and the far picture and the floor's lights
       stand there), and it goes into that haze wall and windows alike (a dither there showed as a screen door); a window's edge is as soft as a pixel is wide on it; a
       window's kind by its seed (a pair of narrow ones, one plain, a wide one, one over a balcony's dark band); most windows dim behind a curtain, a few bright, an unlit
       one darker than its wall; a stair lit all night up one line of its windows; a tower's top floor dark; the street lamps' light on the lowest floors; a lit sign's
       colour its own (kind 5) */
    const CITYGLSL = [
      'varying vec3 vCityW; varying vec3 vCityL; varying vec3 vCityN; varying vec3 vCityS; varying vec4 vCityI; varying vec4 vCityJ;',
      'uniform vec4 uCityK; uniform vec4 uCityG;',
      CITYSKY, midGLSL(),
      'float cityH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
      'float cityV(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(cityH(i), cityH(i + vec2(1.0, 0.0)), f.x), mix(cityH(i + vec2(0.0, 1.0)), cityH(i + vec2(1.0, 1.0)), f.x), f.y); }',
      'float cityX(float v, float a, float b, float e) { return smoothstep(a - e, a + e, v) * (1.0 - smoothstep(b - e, b + e, v)); }',
      'float cityF(float p, float n) { return 1.0 - smoothstep(0.22, 0.45, p * n); }',
      'float cityB(vec2 f, vec4 r, vec2 e) { return cityX(f.x, r.x, r.z, e.x) * cityX(f.y, r.y, r.w, e.y); }',
      'vec3 cityPaint(float s) { float k = fract(s * 41.3); vec3 c = k < 0.24 ? vec3(0.62, 0.57, 0.46) : (k < 0.46 ? vec3(0.52, 0.52, 0.50) : (k < 0.60 ? vec3(0.44, 0.54, 0.48) : (k < 0.74 ? vec3(0.60, 0.47, 0.43) : (k < 0.88 ? vec3(0.45, 0.52, 0.60) : vec3(0.68, 0.67, 0.63))))); return c * (0.7 + 0.5 * fract(s * 11.3)); }',
      'vec3 cityRow(float s) { return mix(vec3(0.17, 0.155, 0.125), mix(vec3(0.115, 0.155, 0.14), vec3(0.18, 0.125, 0.105), fract(s * 23.7)), fract(s * 13.9)); }',
      'vec3 cityShade() {',
      '  float seed = floor(vCityI.x * 4096.0 + 0.5) / 4096.0, lit = vCityI.y, kind = floor(vCityI.w + 0.5);',
      '  float d = distance(vCityW, cameraPosition);',
      '  float mid = uCityHaze.a * uCityG.z;',                                                                  // (the ninth floor's middle distance: b_worldv_middle.js)
      '  if (uCityHaze.a > 0.5 && d > 168.0 && mid < 0.5) discard;',
      '  float hk = mix(1.0, 0.55, clamp((vCityW.y - uCityG.x) / 180.0, 0.0, 1.0));',
      '  float fs = 1.0 - exp(-pow(d * uCityK.x * hk * (1.0 - 0.24 * uCityHaze.a), 2.0));',
      '  float fl = exp(-pow(d * uCityK.y * hk, 2.0));',
      '  float up = (uCityHaze.a - mid) * smoothstep(100.0, 165.0, d); fs = max(mix(fs, min(fs, cityMid(d)), mid), up); fl *= 1.0 - up;',
      '  vec3 sky = citySky(vCityW);',
      '  float thing = step(5.5, kind);',
      '  float farK = mid * smoothstep(108.0, 200.0, d); fs = mix(fs, 1.0, farK * 0.30 * exp(-max(vCityW.y - uCityG.x, 0.0) / 5.0));',
      '  float low = exp(-max(vCityL.y, 0.0) / 11.0) * (1.0 - thing) * (1.0 - step(0.5, vCityJ.w));',
      '  float wg = uCityG.y;',
      '  vec3 glow = vec3(0.070, 0.058, 0.050) * wg * (1.0 + farK * (vCityN.y > 0.5 ? 1.1 : (vCityN.x > 0.5 ? 3.6 : (vCityN.x < -0.5 ? 0.7 : 2.3))) * (0.10 + 1.50 * pow(fract(vCityI.x * 57.3), 1.5)));',
      '  if (kind > 4.5 && kind < 5.5) {',
      '    vec3 sc = seed < 0.25 ? vec3(1.0, 0.16, 0.14) : (seed < 0.5 ? vec3(0.25, 0.6, 1.0) : (seed < 0.75 ? vec3(0.25, 1.0, 0.5) : vec3(1.0, 0.9, 0.7)));',
      '    float su = (abs(vCityN.x) > 0.5 ? vCityL.z : vCityL.x) / vCityS.y, sv = vCityL.y / vCityS.y;',
      '    float glyph = step(0.42, cityH(floor(vec2(su * 2.6 + seed * 40.0, sv * 3.0)))) * step(0.18, sv) * step(sv, 0.82) * step(abs(su) * vCityS.y, (abs(vCityN.x) > 0.5 ? vCityS.z : vCityS.x) * 0.5 - 0.5);',
      '    glyph = mix(glyph, smoothstep(0.40, 0.60, cityV(vec2(su * vCityS.y * 1.5 + seed * 40.0, sv * 3.4))) * cityX(sv, 0.16, 0.84, 0.04), mid);',
      '    glyph = mix(glyph, 0.22 + 0.14 * smoothstep(0.75, 0.55, sv), mid * step(vCityS.z, 0.2));',                                              // (a lit blind, not a sign: b_worldv_middle.js)
      '    float face = step(abs(vCityN.y), 0.5) * step(0.5, abs(vCityN.z) + abs(vCityN.x) * step(vCityS.x, vCityS.z));',
      '    return mix(vec3(0.012), sky, fs) + sc * (0.16 + 0.84 * glyph) * face * 0.8 * uCityK.w * fl;',
      '  }',
      '  if (kind > 6.5 && kind < 7.5) {',
      '    vec3 n = normalize(vCityN);',
      '    float hl = pow(max(dot(n, normalize(vec3(0.45, 0.4, 0.8))), 0.0), 6.0), rk = 0.5 + 0.5 * max(n.y, abs(n.x * 0.7 + n.z * 0.7));',
      '    vec3 tc = seed < 0.62 ? vec3(0.40, 0.42, 0.44) : (seed < 0.86 ? vec3(0.07, 0.16, 0.40) : vec3(0.05, 0.05, 0.055));',
      '    float band = seed < 0.62 ? 0.8 + 0.2 * step(0.5, fract(vCityL.y / vCityS.y * 3.0 + 0.25)) : 1.0;',
      '    return mix(tc * glow * 1.6 * rk * band + tc * hl * vec3(0.20, 0.13, 0.07) * wg * (seed < 0.62 ? 1.0 : 0.3), sky, fs);',
      '  }',
      '  if (vCityN.y > 0.5 && kind > 7.5 && kind < 8.5) {',
      '    vec3 hn = normalize(vCityN); float acr = abs(hn.z) > abs(hn.x) ? vCityL.x : vCityL.z; float hp = fwidth(acr);',
      '    float seam = mix(1.0, 0.70 + 0.30 * smoothstep(0.05, 0.12 + hp, abs(fract(acr / 0.9) - 0.5)), 1.0 - clamp((hp - 0.12) / 0.2, 0.0, 1.0));',
      '    vec3 hc = seed < 0.4 ? vec3(0.16, 0.30, 0.25) : (seed < 0.7 ? vec3(0.20, 0.21, 0.24) : vec3(0.40, 0.19, 0.11));',
      '    float upl = exp(-vCityL.y / max(2.0, vCityS.y * 0.4)), fk = 0.6 + 0.4 * fract(dot(hn.xz, vec2(1.7, 3.1)) + seed * 3.0);',
      '    return mix(hc * seam * (glow * 2.2 * fk + vec3(0.30, 0.22, 0.13) * upl * wg * 0.5), sky, fs);',
      '  }',
      '  if (vCityN.y > 0.5) {',
      '    vec2 hs = vCityS.xz * 0.5, rp = vCityL.xz + hs; float rim = min(hs.x - abs(vCityL.x), hs.y - abs(vCityL.z));',
      '    vec2 rpx = fwidth(rp); float rm = max(rpx.x, rpx.y), rs = clamp((rm - 0.5) / 1.2, 0.0, 1.0);',
      '    float tin = step(8.5, kind), bare = (1.0 - tin) * (1.0 - thing);',
      '    float n1 = cityV(rp * 0.21 + seed * 31.0), n2 = cityV(rp * 1.4 + seed * 7.0);',
      '    vec3 rc = mix(vec3(0.36, 0.35, 0.33), vec3(0.19, 0.19, 0.20), smoothstep(0.42, 0.68, n1)) * (0.78 + 0.44 * n2);',
      '    vec2 tcl = vec2(floor(rp.x / 2.7), step(0.0, vCityL.z)); float th = cityH(tcl + vec2(seed * 3.0, 1.0));',
      '    vec3 tcol = mix(vec3(0.33, 0.34, 0.36), vec3(0.36, 0.20, 0.12), step(0.55, th)) * (0.65 + 0.55 * cityH(tcl * 1.7 + 4.0));',
      '    float ribs = mix(1.0, 0.78 + 0.22 * step(0.5, fract(rp.x / 0.24)), 1.0 - clamp((rpx.x - 0.05) / 0.07, 0.0, 1.0));',
      '    float tile = step(9.5, kind);',                                                                    // (R156: a clay tile roof: its courses across the slope, its colour the house's own)
      '    vec3 tilc = mix(seed < 0.45 ? vec3(0.34, 0.15, 0.10) : (seed < 0.75 ? vec3(0.26, 0.19, 0.15) : vec3(0.12, 0.22, 0.19)), vec3(0.16, 0.15, 0.14), 0.45 * n1) * (0.75 + 0.5 * n2);',
      '    tcol = mix(tcol, tilc, tile); ribs = mix(ribs, mix(1.0, 0.72 + 0.28 * smoothstep(0.1, 0.5, fract(abs(vCityL.z) / 0.34)), 1.0 - clamp((rpx.y - 0.06) / 0.10, 0.0, 1.0)), tile);',
      '    float ridge = tin * (1.0 - smoothstep(0.1, 0.22 + rm, abs(vCityL.z)));',
      '    rc = mix(rc, tcol * ribs * (1.0 + 0.5 * ridge), tin);',
      '    float par = (1.0 - smoothstep(0.22, 0.34 + rm, rim)) * bare;',
      '    float pud = smoothstep(0.64, 0.72, cityV(rp * 0.42 + seed * 17.0)) * bare * (1.0 - rs);',
      '    vec2 gc = floor(rp / 3.6), gf = fract(rp / 3.6); float g2 = cityH(gc + vec2(seed * 37.0, 5.0));',
      '    float flatT = step(g2, 0.12) * step(1.1, rim) * cityB(gf, vec4(0.16, 0.19, 0.66 + 0.3 * g2, 0.59 + 0.4 * g2), vec2(0.04) + rpx / 3.6) * bare * (1.0 - rs);',
      '    vec2 lc = floor(rp / 9.0), lf = (fract(rp / 9.0) - 0.5) * 9.0; float lon = step(0.80, cityH(lc * 1.31 + vec2(seed * 11.0, 2.0))) * step(1.2, rim) * bare;',
      '    float pool = lon * exp(-dot(lf, lf) / 9.0);',
      '    vec3 col = rc * glow * 1.25 * (1.0 + 0.7 * par + flatT * (g2 < 0.04 ? 1.4 : (g2 < 0.08 ? -0.5 : 0.6)));',
      '    col = mix(col, sky * 0.42, pud * 0.8);',
      '    col += rc * vec3(1.0, 0.62, 0.3) * pool * 0.32 * wg;',
      '    float lk = 0.0225 / (0.0225 + rm * rm);',
      '    vec3 em = vec3(1.0, 0.62, 0.3) * lon * exp(-dot(lf, lf) / (0.0225 + rm * rm)) * lk * 1.4;',
      '    return mix(col, sky, fs) + em * uCityK.w * fl;',
      '  }',
      '  float side = step(0.5, abs(vCityN.x));',
      '  float u = mix(vCityL.x, vCityL.z, side), fw = mix(vCityS.x, vCityS.z, side), y = vCityL.y, H = vCityS.y;',
      '  float fid = side * (vCityN.x > 0.0 ? 1.0 : 2.0) + (1.0 - side) * (vCityN.z > 0.0 ? 3.0 : 4.0);',
      '  float faceK = 0.62 + 0.38 * fract(fid * 0.37 + seed * 3.1);',
      '  if (kind > 5.5) {',
      '    vec3 pt = kind > 8.5 ? vec3(0.30, 0.27, 0.24) : (vCityJ.z > 0.5 ? cityRow(seed) * 3.8 : cityPaint(seed));',
      '    float st0 = 0.6 + 0.6 * cityV(vec2(u * 1.9 + seed * 50.0, y * 0.3));',
      '    float door = (kind < 6.5 && abs(fid - vCityJ.x) < 0.5) ? cityB(vec2(u, y), vec4(-0.45, 0.0, 0.45, 2.0), vec2(0.03) + fwidth(vec2(u, y))) : 0.0;',
      '    return mix(pt * glow * (0.55 + 0.45 * faceK) * st0 * (1.0 - 0.6 * door), sky, fs);',
      '  }',
      '  float own = step(3.5, kind);',
      '  float front = 1.0 - step(0.5, abs(fid - vCityJ.x)), back = 1.0 - step(0.5, abs(fid - vCityJ.y));',
      '  float tyr = fract(seed * 17.31), ty = H > 52.0 ? 0.45 + 0.55 * tyr : tyr * 0.92;',
      '  float office = (1.0 - own) * step(0.45, ty) * (1.0 - step(0.66, ty)), condo = (1.0 - own) * step(0.66, ty) * (1.0 - step(0.86, ty)), old = (1.0 - own) * step(0.86, ty), flats = (1.0 - own) * (1.0 - step(0.45, ty));',
      '  float fh = 3.1 + 0.5 * fract(seed * 7.31), bw = 3.0 + 1.6 * fract(seed * 3.17);',
      '  vec2 g = vec2((u + fw * 0.5) / bw, y / fh);',
      '  vec2 cell = floor(g), f = fract(g);',
      '  vec2 px = fwidth(g); float ex = max(0.03, px.x * 0.75), ey = max(0.035, px.y * 0.75); vec2 e2 = vec2(ex, ey);',
      '  float small = clamp((max(px.x, px.y) - 0.34) / 0.5, 0.0, 1.0);',
      '  float fine = 1.0 - clamp((max(px.x, px.y) - 0.06) / 0.12, 0.0, 1.0);',
      '  float mp = max(px.x * bw, px.y * fh);',
      '  float sty = fract(seed * 9.13);',
      '  vec3 paint = mix(mix(cityPaint(seed), vec3(0.16, 0.19, 0.22), office * 0.7), cityRow(seed), own);',
      '  vec3 alb = mix(paint, paint * 3.8, own);',
      '  vec3 lightW = mix(glow * (0.55 + 0.45 * faceK) + mix(vec3(0.17, 0.105, 0.05), vec3(0.150, 0.110, 0.074), farK) * wg * low * mix(0.45, 1.0, front) * (1.0 + 0.9 * farK), vec3(faceK * (0.12 + 0.5 * low)), own);',
      '  vec3 lit1 = mix(lightW, lightW * 0.26, own);',
      '  float st = 0.6 * cityV(vec2(u * 1.9 + seed * 50.0, y * 0.11)) + 0.4 * cityV(vec2(u * 0.33 + seed * 9.0, y * 0.5));',
      '  float grime = mix(1.0, 0.45 + 0.8 * st, 0.8 - 0.5 * office) * (1.0 - (1.0 - smoothstep(0.0, 2.4, H - y)) * 0.4 * (0.4 + 0.6 * st));',
      '  float wx = sty < 0.3 ? cityX(f.x, 0.18, 0.82, ex) * smoothstep(0.03, 0.06 + ex, abs(f.x - 0.5)) : (sty < 0.6 ? cityX(f.x, 0.265, 0.735, ex) : cityX(f.x, 0.12, 0.88, ex));',
      '  float wy0 = sty > 0.8 ? 0.47 : 0.39;',
      '  float wy = sty > 0.8 ? cityX(f.y, 0.47, 0.87, ey) : cityX(f.y, 0.39, 0.81, ey);',
      '  wx = mix(wx, cityX(f.x, 0.06, 0.94, ex), office); wy = mix(wy, cityX(f.y, 0.34, 0.86, ey), office);',
      '  wx = mix(wx, cityX(f.x, 0.14, 0.86, ex), condo); wy = mix(wy, cityX(f.y, 0.10, 0.86, ey), condo);',
      '  float balc = (sty > 0.8 ? (1.0 - smoothstep(0.30, 0.34 + ey, f.y)) * 0.45 : 0.0) * (1.0 - office) * (1.0 - condo);',
      '  float r = cityH(cell + vec2(seed * 91.7, fid * 13.1));',
      '  float fr = cityH(vec2(cell.y + 0.5, seed * 53.0 + fid));',
      '  float offOn = step(fr, lit * 0.5) * step(r, 0.9) + step(lit * 0.5, fr) * step(r, lit * 0.1);',
      '  float on = mix(step(r, lit), min(offOn, 1.0), office);',
      '  float core = (office < 0.5 && H > 12.5 && fract(seed * 31.7) < 0.45 && abs(cell.x - floor(fw / bw * (0.25 + 0.5 * fract(seed * 2.3)))) < 0.5) ? 1.0 : 0.0;',
      '  on *= step(y, H - fh * 1.2);',
      '  float tj = cityH(cell * 1.7 + vec2(3.3, seed * 17.0));',
      '  vec3 wc = mix(vec3(1.0, 0.56, 0.22), vec3(0.62, 0.80, 1.0), clamp(vCityI.z + (tj - 0.5) * 0.8, 0.0, 1.0));',
      '  float br = 0.16 + 0.84 * pow(cityH(cell * 2.3 + vec2(7.7, seed * 29.0)), 1.6);',
      '  float avg = mix(lit, lit * 0.5 * 0.9 + (1.0 - lit * 0.5) * lit * 0.1, office) * 0.42 * mix(0.16, 0.34, office);',
      '  wc = mix(wc, vec3(0.75, 0.9, 1.0), core * (1.0 - on));',
      '  float gnd = (1.0 - step(0.5, cell.y)) * (1.0 - step(0.5, vCityJ.w));',
      '  float np = H > 40.0 ? 3.0 : (H > 26.0 ? 2.0 : 0.0);',
      '  float park = (office + condo) * step(0.5, cell.y) * (1.0 - step(np + 0.5, cell.y)) * (1.0 - step(0.5, vCityJ.w));',
      '  float corr = flats * back * (1.0 - gnd);',
      '  float plant = max(step(H - fh * 1.2, y) * step(30.0, H), step(60.0, H) * step(1.5, cell.y) * (1.0 - step(1.0, mod(cell.y + floor(seed * 97.0), 14.0))));',
      '  float norm = (1.0 - gnd) * (1.0 - park) * (1.0 - corr);',
      '  float win = wx * wy * norm * (1.0 - plant);',
      '  float slab = 1.0 - smoothstep(0.0, 0.05 + px.y, f.y);',
      '  float pil = 1.0 - smoothstep(0.035, 0.06 + px.x, min(f.x, 1.0 - f.x));',
      '  vec3 wallc = paint * lightW * grime * (1.0 + (0.38 * slab + 0.24 * pil * (1.0 - 0.6 * office)) * (1.0 - small));',
      '  vec3 em = vec3(0.0);',
      '  float home = (flats + old + own) * norm * fine;',
      '  float acOn = step(cityH(cell * 3.1 + vec2(seed * 7.0, fid)), 0.55) * home;',
      '  wallc *= 1.0 + 0.5 * cityX(f.y, wy0 - 0.05, wy0 - 0.008, ey) * cityX(f.x, 0.1, 0.9, ex) * home;',
      '  wallc *= 1.0 - 0.28 * cityX(f.x, 0.2, 0.8, ex) * (1.0 - smoothstep(0.0, wy0, f.y)) * st * home;',
      '  wallc = mix(wallc, vec3(dot(wallc, vec3(0.34))) * 1.9 + lit1 * 0.02, cityB(f, vec4(0.72, 0.17, 0.92, 0.33), e2) * acOn);',
      '  wallc *= 1.0 - 0.5 * cityB(f, vec4(0.72, 0.13, 0.92, 0.165), e2) * acOn;',
      '  vec3 glassc = sky * (0.09 + 0.10 * office) * (0.7 + 0.6 * cityH(cell * 1.3 + vec2(seed, 9.0)));',
      '  wallc = mix(wallc, glassc, win * (1.0 - small));',
      '  wallc *= 1.0 - balc * norm * (1.0 - small);',
      '  float bal = condo * norm * (1.0 - small);',
      '  float rail = bal * cityX(f.y, 0.07, 0.36, ey) * cityX(f.x, 0.05, 0.95, ex);',
      '  wallc = mix(wallc, wallc * 0.25 + paint * lightW * 0.9 * mix(0.6, 0.35 + 0.5 * step(0.5, fract(f.x * 13.0)), fine * cityF(px.x, 13.0)), rail * 0.75);',
      '  wallc *= 1.0 + 0.5 * bal * (1.0 - smoothstep(0.05, 0.07 + px.y, f.y));',
      '  if (corr > 0.5) {',
      '    float tubeOn = step(cityH(cell * 1.9 + vec2(seed * 61.0, 4.0)), 0.72);',
      '    vec2 tq = f - vec2(0.5, 0.86);',
      '    float gl = tubeOn * exp(-(tq.x * tq.x * 5.0 + tq.y * tq.y * 3.5));',
      '    vec3 inner = alb * (vec3(0.012) + vec3(0.62, 0.78, 0.86) * 0.42 * gl * wg) * (1.0 - 0.5 * cityB(f, vec4(0.58, 0.30, 0.82, 0.80), e2) - 0.6 * cityB(f, vec4(0.16, 0.52, 0.44, 0.78), e2));',
      '    wallc = mix(wallc, inner, cityX(f.y, 0.30, 0.92, ey) * (1.0 - small));',
      '    em += vec3(0.80, 0.95, 1.0) * cityB(f, vec4(0.34, 0.845, 0.66, 0.895), e2) * tubeOn;',
      '  }',
      '  if (park > 0.5) {',
      '    float tubeOn = step(cityH(cell * 2.7 + vec2(seed * 43.0, 8.0)), 0.5);',
      '    vec2 tq = f - vec2(0.5, 0.84);',
      '    float gl = tubeOn * exp(-(tq.x * tq.x * 4.0 + tq.y * tq.y * 6.0));',
      '    wallc = mix(wallc, vec3(0.5, 0.52, 0.5) * (vec3(0.006) + vec3(0.7, 0.85, 0.9) * 0.16 * gl * wg), cityX(f.y, 0.42, 0.90, ey) * (1.0 - small));',
      '    em += vec3(0.80, 0.95, 1.0) * cityB(f, vec4(0.40, 0.83, 0.60, 0.87), e2) * tubeOn * 0.8;',
      '  }',
      '  if (gnd > 0.5) {',
      '    float shop = front * (1.0 - office - condo);',
      '    float sLit = step(cityH(vec2(cell.x * 1.37 + seed * 71.0, fid + 0.5)), 0.14 + 0.08 * own) * shop;',
      '    float op = cityB(f, vec4(0.07, 0.02, 0.93, 0.72), e2) * shop;',
      '    vec3 shut = vec3(0.30, 0.31, 0.33) * lit1 * mix(1.0, 0.8 + 0.2 * step(0.5, fract(f.y * 24.0)), fine * cityF(px.y, 24.0));',
      '    vec3 scol = cityH(vec2(cell.x * 3.3, seed * 17.0 + 3.0)) < 0.5 ? vec3(1.0, 0.82, 0.56) : vec3(0.86, 0.95, 1.0);',
      '    wallc = mix(wallc, shut, op * (1.0 - sLit));',
      '    wallc = mix(wallc, vec3(0.0), op * sLit);',
      '    em += scol * op * sLit * 0.55 * mix(1.0, 0.6 + 0.4 * step(0.07, abs(fract(f.x * 3.0 + 0.5) - 0.5)), fine);',
      '    float fa = cityB(f, vec4(0.05, 0.77, 0.95, 0.96), e2) * shop;',
      '    float fh2 = cityH(vec2(cell.x * 2.1 + 5.0, seed * 37.0 + fid));',
      '    vec3 fc = fh2 < 0.2 ? vec3(0.85, 0.12, 0.10) : (fh2 < 0.4 ? vec3(0.12, 0.3, 0.8) : (fh2 < 0.6 ? vec3(0.9, 0.75, 0.15) : (fh2 < 0.8 ? vec3(0.1, 0.55, 0.3) : vec3(0.85, 0.85, 0.8))));',
      '    float faLit = max(sLit, step(cityH(vec2(cell.x * 4.7 + 1.0, seed * 91.0 + fid)), 0.22) * shop);',
      '    float gly = mix(1.0, 0.45 + 0.55 * step(0.42, cityH(vec2(floor(f.x * 12.0) + cell.x * 12.0, seed * 3.0))), fine * cityF(px.x, 12.0) * cityX(f.y, 0.81, 0.92, 0.01) * cityX(f.x, 0.14, 0.86, 0.01));',
      '    wallc = mix(wallc, fc * lit1 * 0.9 * gly, fa);',
      '    em += fc * fa * faLit * 0.30 * gly;',
      '    float lob = (office + condo) * front * cityB(f, vec4(0.04, 0.03, 0.96, 0.84), e2);',
      '    wallc = mix(wallc, sky * 0.10, lob);',
      '    em += vec3(1.0, 0.8, 0.55) * lob * step(abs(u), fw * 0.22) * 0.32 * mix(1.0, (0.45 + 0.65 * smoothstep(0.0, 0.75, f.y)) * (0.25 + 0.75 * step(0.045, abs(fract(f.x * 3.0) - 0.5))) * (0.3 + 0.7 * step(0.02, abs(f.y - 0.62))), fine);',
      '  }',
      '  float lu = (u + fw * 0.5) / 16.0, li = floor(lu);',
      '  float lon = step(cityH(vec2(li + seed * 13.0, fid * 7.0)), 0.40) * (1.0 - office) * (1.0 - small);',
      '  float lxc = (li + 0.3 + 0.4 * cityH(vec2(li * 1.7 + 2.0, seed * 5.0 + fid))) * 16.0 - fw * 0.5;',
      '  float lyc = min(H - 0.5, 4.6 + 3.2 * cityH(vec2(li * 2.3 + 9.0, seed * 3.0 + fid)));',
      '  float dul = u - lxc, dyl = lyc - y, lsp = 1.1 + 0.42 * max(dyl, 0.0);',
      '  float pool = lon * step(-0.25, dyl) * exp(-dul * dul / (lsp * lsp)) * exp(-max(dyl, 0.0) / 4.5);',
      '  vec3 lcol = cityH(vec2(li * 3.1, seed * 23.0 + fid)) < 0.6 ? vec3(1.0, 0.62, 0.30) : vec3(0.82, 0.92, 1.0);',
      '  wallc += alb * grime * lcol * pool * 0.30 * wg;',
      '  em += lcol * lon * exp(-(dul * dul + dyl * dyl) / (0.02 + mp * mp)) * (0.02 / (0.02 + mp * mp)) * 1.3;',
      '  wallc *= mix(1.0, 0.55 + 0.25 * step(0.5, fract(y * 5.0)) * fine * cityF(px.y * fh, 5.0), plant * (1.0 - small));',
      '  float crown = (kind > 0.5 && kind < 3.5 && y > H - max(2.2, 0.028 * H)) ? 1.0 : 0.0;',
      '  vec3 cc = kind < 1.5 ? vec3(1.0, 0.75, 0.42) : (kind < 2.5 ? vec3(0.45, 0.72, 1.0) : vec3(1.0, 0.3, 0.32));',
      '  float edge = (kind > 1.5 && kind < 2.5 && H > 60.0) ? step(fw * 0.5 - 0.45, abs(u)) : 0.0;',
      '  float wash = (kind > 0.5 && kind < 1.5) ? exp(-y / 16.0) * 0.5 : 0.0;',
      '  wallc += alb * vec3(1.0, 0.8, 0.55) * wash * 0.22 * wg;',
      '  wallc += alb * vec3(1.0, 0.8, 0.55) * step(0.5, vCityJ.w) * exp(-y / 6.0) * 0.15 * wg;',
      '  vec3 avgW = paint * lightW * 0.85 + alb * vec3(0.62, 0.78, 0.86) * 0.05 * corr * wg;',
      '  float nw = fine * norm;',                                                                          // (R137, R153: near, a lit window is a room; far, its average, as before)
      '  if (nw > 0.001 && max(on, core) > 0.5) {',
      '    vec2 wa = mix(mix(sty < 0.3 ? vec2(0.18, 0.82) : (sty < 0.6 ? vec2(0.265, 0.735) : vec2(0.12, 0.88)), vec2(0.06, 0.94), office), vec2(0.14, 0.86), condo);',
      '    vec2 wb = mix(mix(sty > 0.8 ? vec2(0.47, 0.87) : vec2(0.39, 0.81), vec2(0.34, 0.86), office), vec2(0.10, 0.86), condo);',
      '    vec2 w1 = vec2((f.x - wa.x) / (wa.y - wa.x), (f.y - wb.x) / (wb.y - wb.x)), pw = vec2(px.x / (wa.y - wa.x), px.y / (wb.y - wb.x)) * 0.8 + 0.006;',
      '    float h1 = cityH(cell * 5.1 + vec2(seed * 19.0, fid * 3.0)), h2 = cityH(cell * 6.7 + vec2(1.3, seed * 41.0)), h3 = cityH(cell * 4.3 + vec2(seed * 23.0, 6.1));',
      /* its curtain: folds that hang unevenly, a lamp somewhere behind it, its own cloth */
      '    float fd = 0.80 + 0.20 * sin(w1.x * (24.0 + 16.0 * h2) + 2.6 * sin(w1.x * 8.0 + h1 * 6.28)) * cityF(pw.x, 6.0); vec2 lq = (w1 - vec2(0.24 + 0.52 * h2, 0.70)) * vec2(1.5, 1.2);',
      '    vec3 cl = h3 < 0.30 ? vec3(1.0, 0.84, 0.58) : (h3 < 0.44 ? vec3(1.0, 0.60, 0.34) : (h3 < 0.54 ? vec3(0.62, 0.86, 0.78) : (h3 < 0.62 ? vec3(0.95, 0.55, 0.55) : vec3(0.98, 0.92, 0.80))));',
      '    vec3 cur = cl * fd * (0.42 + 0.95 * exp(-dot(lq, lq) * 2.2)) * (0.80 + 0.20 * smoothstep(0.0, 0.25, w1.y));',
      /* the room behind it: lighter toward its ceiling, a tube or a bulb up there, a cupboard's or a shelf's dark shape */
      '    float cb = 0.12 + 0.50 * h2, dk = cityB(w1, vec4(cb, -0.1, cb + 0.26 + 0.16 * h3, 0.52 + 0.30 * h1), pw);',
      '    vec3 rm1 = vec3(mix(0.30, 0.98, smoothstep(-0.05, 0.95, w1.y))) * (1.0 - 0.72 * dk);',
      '    rm1 += (h3 < 0.55 ? cityB(w1, vec4(0.22, 0.885, 0.74, 0.935), pw) : exp(-dot((w1 - vec2(0.55, 0.86)) * vec2(1.6, 1.0), (w1 - vec2(0.55, 0.86)) * vec2(1.6, 1.0)) * 90.0)) * 1.5;',
      '    float gp = h1 < 0.44 ? 0.0 : (h1 < 0.74 ? cityX(w1.x, 0.5 - 0.10 - 0.20 * h2 + 0.12 * (h3 - 0.5), 0.5 + 0.10 + 0.20 * h2 + 0.12 * (h3 - 0.5), pw.x) : 1.0);',      // (drawn; half drawn; open)
      '    vec3 lk = mix(cur, rm1, gp);',
      '    float bl = step(0.74, h1) * step(h1, 0.90) * smoothstep(-pw.y, pw.y, w1.y - (0.30 + 0.45 * h2));',                                                              // (a blind let part of the way down)
      '    lk = mix(lk, cl * vec3(0.62) * mix(1.0, 0.72 + 0.28 * step(0.5, fract(w1.y * 15.0)), cityF(pw.y, 15.0)), bl);',
      '    lk = mix(lk, vec3(mix(0.42, 1.0, smoothstep(0.1, 0.95, w1.y))) * (1.0 - 0.55 * dk * step(0.4, h3)) + vec3(1.3) * cityB(vec2(fract(w1.x * 2.0), w1.y), vec4(0.2, 0.86, 0.8, 0.92), pw * vec2(2.0, 1.0)), office);',
      /* its frame: a bar up the middle, on some a rail across */
      '    float bars = max(cityX(w1.x, 0.485, 0.515, pw.x), step(0.5, h2) * cityX(w1.y, 0.70, 0.725, pw.y)); lk *= 1.0 - 0.82 * bars * (1.0 - 0.5 * condo);',
      '    vec2 bq = fract(w1 * vec2(6.0, 5.0)); float blk = step(0.13, bq.x) * step(0.13, bq.y) * (0.72 + 0.28 * cityH(floor(w1 * vec2(6.0, 5.0)) + cell * 3.0));',
      '    float sdir = mod(cell.y, 2.0) < 0.5 ? w1.x : 1.0 - w1.x, flt = 1.0 - smoothstep(0.055, 0.075 + pw.y, abs(w1.y - 0.10 - 0.62 * sdir));',
      '    vec3 stair = vec3(mix(0.50, 1.05, smoothstep(0.0, 1.0, w1.y))) * (fract(seed * 77.0) < 0.5 ? mix(0.75, 0.45 + 0.62 * blk, cityF(pw.x, 6.0)) : (1.0 - 0.62 * flt) * (1.0 - 0.82 * bars));',
      '    lk = mix(lk, stair, core * (1.0 - on));',
      '    wc *= mix(vec3(1.0), lk * 1.18, nw);',
      '  }',
      /* somebody's television in a dark room, one window in twenty-five of a home */
      '  float tvw = nw * home * (1.0 - on) * step(0.96, cityH(cell * 3.7 + vec2(seed * 67.0, fid * 5.0)));',
      '  vec3 emit = wc * wx * wy * max(on * br, core * 0.3) * norm * (1.0 - plant) * (1.0 - 0.45 * rail) + em;',
      '  emit += vec3(0.30, 0.46, 0.85) * wx * wy * tvw * (1.0 - plant) * 0.20 * (0.62 + 0.38 * cityV(vec2(uCityK.z * 3.1, cell.x * 7.0 + cell.y * 13.0)));',
      '  vec3 emitAvg = wc * avg * (1.0 - corr) + vec3(0.80, 0.95, 1.0) * 0.012 * corr;',
      '  return mix(mix(wallc, avgW, small), sky, fs) + (mix(emit, emitAvg, small) + cc * (crown * 0.5 + edge * 0.35)) * uCityK.w * fl * (1.0 + 0.65 * farK);',
      '}'].join('\n');
    function cityMat() {
      const m = B({ color: 0xffffff, fog: false });
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uCityK = { value: CITYK.k }; sh.uniforms.uCityG = { value: CITYK.g }; sh.uniforms.uCitySky = CITYK.skyU; sh.uniforms.uCityHaze = { value: CITYK.hz };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec4 uCityHaze; uniform vec4 uCityG; attribute vec4 aCity; attribute vec4 aCity2;\nvarying vec3 vCityW; varying vec3 vCityL; varying vec3 vCityN; varying vec3 vCityS; varying vec4 vCityI; varying vec4 vCityJ;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n{ vec4 wq = vec4(transformed, 1.0); vec3 sz = vec3(1.0);\n#ifdef USE_INSTANCING\n sz = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); wq = instanceMatrix * wq;\n#endif\n vCityW = (modelMatrix * wq).xyz; vCityL = position * sz; vCityN = normal; vCityS = sz; vCityI = aCity; vCityJ = aCity2; }' + midCull());
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + CITYGLSL)
          .replace('#include <opaque_fragment>', 'outgoingLight = cityShade();\n#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => 'city55g';
      return m;
    }
    /* the blocks: `list` of { x, y, z, w, d, h, ry, seed, lit (the share of its windows lit), tone (0 warm .. 1 cool), crown (0 none; 1 2 3 a lit top; 4 a block
       of the street's own rows: painted, the lamps' light on its lower floors; 5 a lit sign: a thin box, its colour from its seed) } */
    function cityBlocks(parent, list, name, geo) {
      const g = geo || new THREE.BoxGeometry(1, 1, 1); if (!geo) { g.translate(0, 0.5, 0); g.deleteAttribute('uv'); } owned.push(g);
      const info = new Float32Array(list.length * 4), info2 = new Float32Array(list.length * 4), im = new THREE.InstancedMesh(g, cityMat(), list.length);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
      list.forEach((b, i) => { m4.compose(p.set(b.x, b.y || 0, b.z), q.setFromAxisAngle(up, b.ry || 0), s.set(b.w, b.h, b.d)); im.setMatrixAt(i, m4);
        info[i * 4] = Math.round(b.seed * 4096) / 4096; info[i * 4 + 1] = b.lit; info[i * 4 + 2] = b.tone; info[i * 4 + 3] = b.crown || 0;   /* (its seed a whole number of 4096ths: the shader reads it back to the nearest one, below) */
        info2[i * 4] = b.front || 0; info2[i * 4 + 1] = b.back || 0; info2[i * 4 + 2] = b.row ? 1 : 0; info2[i * 4 + 3] = (b.y || 0) > GY_DRIVE + 0.5 ? 1 : 0; });
      g.setAttribute('aCity', new THREE.InstancedBufferAttribute(info, 4)); g.setAttribute('aCity2', new THREE.InstancedBufferAttribute(info2, 4));
      im.instanceMatrix.needsUpdate = true; im.name = name; im.frustumCulled = false; parent.add(im); owned.push(im); return im;
    }
    /* (R137) a water tank's shape and a tin roof's: a cylinder, and a gabled prism whose ridge runs along x; each a metre across standing on its foot, drawn by the city's
       own shader (a roof's slopes carry normals that say "a roof" to it, whatever the prism is stretched to) */
    function cityTankGeo() { const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 14, 1); g.translate(0, 0.5, 0); g.deleteAttribute('uv'); return g; }
    /* a tower's hat: a four-sided roof to a point, a metre across standing on its foot; its slopes' normals say "a roof" to the shader and which way each faces */
    function cityHatGeo() {
      const P = [[-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5], [-0.5, 0, -0.5], [0, 1, 0]], pos = [], nor = [];
      const tri = (a, b, c, n) => { for (const i of [a, b, c]) { pos.push(P[i][0], P[i][1], P[i][2]); nor.push(n[0], n[1], n[2]); } };
      tri(0, 1, 4, [0, 0.8, 0.6]); tri(1, 2, 4, [0.6, 0.8, 0]); tri(2, 3, 4, [0, 0.8, -0.6]); tri(3, 0, 4, [-0.6, 0.8, 0]);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
    }
    function cityRoofGeo() {
      const P = [[-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 1, 0], [-0.5, 1, 0], [0.5, 0, -0.5], [-0.5, 0, -0.5]], pos = [], nor = [];
      const tri = (a, b, c, n) => { for (const i of [a, b, c]) { pos.push(P[i][0], P[i][1], P[i][2]); nor.push(n[0], n[1], n[2]); } };
      tri(0, 1, 2, [0, 0.95, 0.31]); tri(0, 2, 3, [0, 0.95, 0.31]); tri(4, 5, 3, [0, 0.95, -0.31]); tri(4, 3, 2, [0, 0.95, -0.31]); tri(1, 4, 2, [1, 0, 0]); tri(5, 0, 3, [-1, 0, 0]);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
    }
    /* the lamps: `list` of [x, y, z, its size in metres, r, g, b, its blink's period in seconds (0: steady), its phase] */
    function cityLamps(parent, list, name) {
      const n = list.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), al = new Float32Array(n * 3);
      list.forEach((L, i) => { pos.set([L[0], L[1], L[2]], i * 3); col.set([L[4], L[5], L[6]], i * 3); al.set([L[3], L[7] || 0, L[8] || 0], i * 3); });
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aC', new THREE.BufferAttribute(col, 3)); g.setAttribute('aL', new THREE.BufferAttribute(al, 3));
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
        uniforms: { uCityK: { value: CITYK.k }, uCityG: { value: CITYK.g }, uPx: { value: 360 } },
        vertexShader: ['attribute vec3 aC; attribute vec3 aL; uniform vec4 uCityK; uniform vec4 uCityG; uniform float uPx; varying vec3 vC;',
          'void main() {',
          '  vec4 wp = modelMatrix * vec4(position, 1.0); vec4 mv = viewMatrix * wp; gl_Position = projectionMatrix * mv;',
          '  float d = length(mv.xyz);',
          '  float s = aL.x * uPx * projectionMatrix[1][1] / max(d, 1.0);',          // (the lamp's own size on the screen, in pixels)
          '  float core = max(s, 1.25);',
          '  gl_PointSize = min(core * 3.2, 96.0);',
          '  float hk = mix(1.0, 0.55, clamp((wp.y - uCityG.x) / 180.0, 0.0, 1.0));',
          '  float vis = exp(-pow(d * uCityK.y * hk, 2.0));',
          '  float bl = aL.y > 0.0 ? (fract(uCityK.z / aL.y + aL.z) < 0.42 ? 1.0 : 0.1) : 1.0;',
          '  vC = aC * vis * bl * min(1.0, (s * s) / 1.5625) * (aL.x > 5.0 ? min(1.0, 900.0 / (core * core)) : 1.0) * uCityK.w;',            // (a lamp smaller than the least it is drawn is dimmer by its area)
          '}'].join('\n'),
        fragmentShader: ['varying vec3 vC;',
          'void main() {',
          '  vec2 q = gl_PointCoord - 0.5; float r2 = dot(q, q) * 4.0; if (r2 > 1.0) discard;',
          '  float a = exp(-r2 * 10.0) + 0.14 * exp(-r2 * 2.4) * (1.0 - r2);',
          '  gl_FragColor = vec4(vC * a, 1.0);',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m); CITYK.pts.push(m);
      const pts = new THREE.Points(g, m); pts.name = name; pts.frustumCulled = false; pts.renderOrder = 3; parent.add(pts); return pts;
    }
    /* the floor of lights: the ground of the city round the street: dark roofs and yards with a small light here and there,
       crossed by the side streets (their asphalt lit orange under a lamp every 27 m). Each light is filtered by the pixel's own
       footprint on the ground (a lens low over it sees each pixel metres deep: the first cut drew every lamp as a fat oval),
       and a patch finer than its lamps gives their average. `road`: [the road's middle z, how far either side of it is left
       dark (the street itself and its houses: built)] */
    function cityFloor(parent, x, y, z, size, road, name) {
      const g = new THREE.PlaneGeometry(size, size, 48, 48); g.rotateX(-Math.PI / 2); owned.push(g);   // in cells: one piece 3.4 km across has no true depth (runX)
      /* (R125) from a room it is gone between 230 and 430 m (seen through: the far picture stands behind it there); from the street whole, as it was */
      const m = new THREE.ShaderMaterial({ fog: false, transparent: true,
        uniforms: { uCitySky: CITYK.skyU, uCityHaze: { value: CITYK.hz }, uCityK: { value: CITYK.k }, uCityG: { value: CITYK.g }, uRoad: { value: new THREE.Vector2(road[0] - z, road[1]) } },
        vertexShader: 'varying vec3 vW; varying vec2 vP; void main() { vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vP = position.xz; gl_Position = projectionMatrix * viewMatrix * wp; }',
        fragmentShader: ['varying vec3 vW; varying vec2 vP; uniform vec4 uCityK; uniform vec4 uCityG; uniform vec2 uRoad;', CITYSKY, midGLSL(),
          'float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
          /* a round light of radius r0 at c, seen through this pixel's footprint (dx, dy: what one pixel covers on the ground) */
          'float spot(vec2 q, float r0, vec2 dx, vec2 dy) {',
          '  float s2 = r0 * r0 * 0.25, a = s2 + 0.25 * (dx.x * dx.x + dy.x * dy.x), b = 0.25 * (dx.x * dx.y + dy.x * dy.y), c = s2 + 0.25 * (dx.y * dx.y + dy.y * dy.y);',
          '  float det = max(a * c - b * b, 1e-9);',
          '  return exp(-0.5 * (c * q.x * q.x - 2.0 * b * q.x * q.y + a * q.y * q.y) / det) * s2 / sqrt(det);',
          '}',
          'vec3 lights(vec2 p, vec2 cell, vec2 jit, float prob, float r0, float kind, vec2 dx, vec2 dy, float foot) {',
          '  vec2 id = floor(p / cell);',
          '  vec2 c = (id + 0.5 + (vec2(h1(id + 3.1 + kind), h1(id * 1.7 + 9.2 + kind)) - 0.5) * jit) * cell;',
          '  float on = step(h1(id * 2.9 + 5.5 + kind), prob);',
          '  float avg = prob * 1.5708 * r0 * r0 / (cell.x * cell.y);',
          '  float sm = clamp((foot - 0.25 * min(cell.x, cell.y)) / (0.6 * min(cell.x, cell.y)), 0.0, 1.0);',
          '  float hue = h1(id * 4.3 + 1.9 + kind);',
          '  vec3 col = kind < 1.5 ? vec3(1.0, 0.45, 0.12) : (hue < 0.6 ? vec3(1.0, 0.7, 0.4) : (hue < 0.85 ? vec3(0.7, 0.83, 1.0) : (hue < 0.93 ? vec3(0.3, 1.0, 0.55) : vec3(1.0, 0.25, 0.3))));',
          '  float lamp = mix(spot(p - c, r0, dx, dy) * on, avg, sm);',
          '  float pool = kind < 1.5 ? mix(spot(p - c, 13.0, dx, dy) * on, prob * 1.5708 * 169.0 / (cell.x * cell.y), sm) * 0.03 : 0.0;',   // (the asphalt under a street lamp)
          '  return col * (lamp + pool);',
          '}',
          'void main() {',
          '  float d = distance(vW, cameraPosition);',
          '  float mid = uCityHaze.a * uCityG.z, fs = 1.0 - exp(-pow(d * uCityK.x, 2.0)), fl = exp(-pow(d * uCityK.y, 2.0)); fs = mix(fs, min(fs, cityMid(d)), mid);',
          '  vec2 dx = dFdx(vP), dy = dFdy(vP); float foot = max(length(dx), length(dy));',
          '  vec3 L = lights(vP, vec2(27.0, 92.0), vec2(0.12, 0.03), 0.84, 0.4, 0.0, dx, dy, foot) * 6.7',
          '         + lights(vP, vec2(118.0, 27.0), vec2(0.03, 0.12), 0.84, 0.4, 1.0, dx, dy, foot) * 6.7',
          '         + lights(vP, vec2(13.0, 13.0), vec2(0.6, 0.6), 0.16, 0.45, 2.0, dx, dy, foot) * 1.3;',
          '  L *= step(uRoad.y, abs(vP.y - uRoad.x));',
          '  float lot = 0.6 + 0.8 * h1(floor(vP / 21.0));',                                 // (roofs and yards: each lot its own dark)
          '  gl_FragColor = vec4(mix(vec3(0.011, 0.010, 0.011) * mix(lot, 1.0, clamp(foot / 12.0, 0.0, 1.0)), citySky(vW), fs) + L * uCityK.w * fl, 1.0 - uCityHaze.a * mix(smoothstep(230.0, 430.0, d), smoothstep(400.0, 470.0, d), mid));',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = name; q.position.set(x, y, z); q.frustumCulled = false; q.renderOrder = -1; parent.add(q); return q;
    }
    /* the traffic seen from a room (R125): each car its two head lamps and its two tail lamps, running its lane on the city's clock and coming round again; the
       street's own cars (models, with the street) are not drawn from a room. `cars`: [its lane's z, +1 or -1, its speed, where it starts]; every speed a whole
       number of road lengths in the clock's 1,000 s, so the clock coming round moves nothing */
    function cityTraffic(parent, cars, len, name) {
      const pos = [], col = [], at = [];
      for (const [z, dir, v, x0, hl = 2.1, hw = 0.62] of cars) for (const [dx, dz, c] of [[hl, hw, [1.0, 0.93, 0.8]], [hl, -hw, [1.0, 0.93, 0.8]], [-hl, hw + 0.04, [1.0, 0.07, 0.04]], [-hl, -hw - 0.04, [1.0, 0.07, 0.04]]]) {
        pos.push(dx * dir, GY_ROAD + 0.75, z + dz); col.push(c[0], c[1], c[2]); at.push(Math.round(v * 1000 / len) * len / 1000 * dir, x0, dx > 0 ? 0.55 : 0.38); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(at, 3));
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
        uniforms: { uCityK: { value: CITYK.k }, uPx: { value: 360 }, uLen: { value: len } },
        vertexShader: ['attribute vec3 aC; attribute vec3 aT; uniform vec4 uCityK; uniform float uPx; uniform float uLen; varying vec3 vC;',
          'void main() {',
          '  vec3 p = position; p.x += mod(aT.y + aT.x * uCityK.z + uLen * 0.5, uLen) - uLen * 0.5;',
          '  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;',
          '  float d = length(mv.xyz), s = aT.z * uPx * projectionMatrix[1][1] / max(d, 1.0), core = max(s, 1.25);',
          '  gl_PointSize = min(core * 3.2, 64.0);',
          '  vC = aC * exp(-pow(d * uCityK.y, 2.0)) * min(1.0, (s * s) / 1.5625) * uCityK.w;',
          '}'].join('\n'),
        fragmentShader: ['varying vec3 vC;',
          'void main() {',
          '  vec2 q = gl_PointCoord - 0.5; float r2 = dot(q, q) * 4.0; if (r2 > 1.0) discard;',
          '  gl_FragColor = vec4(vC * (exp(-r2 * 10.0) + 0.14 * exp(-r2 * 2.4) * (1.0 - r2)), 1.0);',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m); CITYK.pts.push(m);
      const pts = new THREE.Points(g, m); pts.name = name; pts.frustumCulled = false; pts.renderOrder = 3; parent.add(pts); return pts;
    }
    /* drifting mist between the city's layers (R125: "maybe add some layering, some mist, atmospheric effects"): a tall sheet of soft noise, the sky's own colour a
       little lit, its edges faded to nothing, its drift a slow round (so the city's clock coming round moves nothing) */
    function cityMist(parent, x, y, z, w, h, seed, alpha, name) {
      const g = new THREE.PlaneGeometry(w, h); owned.push(g);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
        uniforms: { uCitySky: CITYK.skyU, uCityHaze: { value: CITYK.hz }, uCityK: { value: CITYK.k }, uM: { value: new THREE.Vector4(w / 110, h / 46, seed, alpha) } },
        vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }',
        fragmentShader: ['varying vec2 vUv; varying vec3 vW; uniform vec4 uCityK; uniform vec4 uM;', CITYSKY,
          /* (24 Dec 2026, HUNT-GONE) not the sine's fraction: two neighbours must read one and the same corner, and a card gives the sine of so large a number another last digit by the way it got there, so pale shapes with ruled straight edges lay in the night sky over the towers. (36, 3): where this noise lays the four sheets as thick as the old one did, each within 3 in a hundred */
          'float h1(vec2 p) { vec3 q = fract((p.xyx + vec3(36.0, 3.0, 36.0)) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }',
          'float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }',
          'float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * n2(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; } return s; }',
          'void main() {',
          '  float ph = uCityK.z * 0.0062832;',
          '  vec2 p = vUv * uM.xy + vec2(uM.z * 10.0 + 3.0 * sin(ph), 1.2 * cos(ph));',
          '  float mm = fbm(p + 0.7 * vec2(fbm(p * 0.6 + vec2(0.0, uM.z)), 0.0));',
          '  float edge = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x) * smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.45, vUv.y);',
          '  gl_FragColor = vec4(citySky(vW) * 1.2 + vec3(0.012, 0.008, 0.005), smoothstep(0.4, 0.8, mm) * edge * uM.w * (1.0 + 0.6 * uCityHaze.a));',
          '  #include <tonemapping_fragment>',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = name; q.position.set(x, y, z); q.frustumCulled = false; q.renderOrder = 2; parent.add(q); return q;
    }
    /* lots on a jittered grid, one building a cell where `keep` says so: always seven draws a cell, so a change to one cell
       never deals the others again */
    function cityLots(seed, cell, x0, x1, z0, z1, keep, make) {
      const R = rng(seed), out = [];
      for (let gx = x0; gx < x1; gx += cell) for (let gz = z0; gz < z1; gz += cell) {
        const r = [R(), R(), R(), R(), R(), R(), R()];
        const cx = gx + cell * (0.5 + (r[0] - 0.5) * 0.3), cz = gz + cell * (0.5 + (r[1] - 0.5) * 0.3);
        if (!keep(cx, cz, r[2])) continue;
        const b = make(cx, cz, r.slice(3), cell); if (b) out.push(b);
      }
      return out;
    }
    /* (each drawing, the picture's or a mirror's: the lamps' size on it follows its own height in pixels) */
    function cityPx(r, rt) { if (!CITYK.pts.length) return; const h = rt ? rt.height : r.getDrawingBufferSize(CITYK.v2).y; for (const m of CITYK.pts) m.uniforms.uPx.value = h * 0.5; }

    /* ================================================================ THE STREET AT NIGHT (the opening): the porch over the
       drop-off, its drive, the road under the elevated railway's concrete, its pillars and its deck (M4: the plan's 6.1, its
       real things read against the kind of place: the food carts closing, the shop's light, the motorbike taxis, the signs) */
    const ST = { porch: LB.z1, drive: [LB.z1, LOB.z + 13.0], road: [LOB.z + 13.0, LOB.z + 34.0], rail: LOB.z + 23.5 };
    const YARD55 = { x0: LOB.x - 26, x1: LOB.x + 26, z0: 39.9, z1: ST.porch - 15.8 };                                                // (the hotel's own yard, from its back to the lane)
    /* (R125, 23 Dec 2026) the road, its pavements, its median and the viaduct run on to STLEN either way (they stopped at 200 m, in an empty haze); the
       houses are built to SHOPH.end as before, and the city's blocks carry both rows on past it */
    const STLEN = 620, WORLD_CITY = { k: CITYK, blocks: 0, lamps: 0 };
    /* (R125's proof, 23 Dec 2026) A LONG FLAT THING IS LAID IN SHORT LENGTHS (v22.3's rule: a long strip near the lens draws badly). Run on to STLEN, the road, its
       pavements, its median, its kerbs and its edge lines were each ONE piece 1,240 m long. A triangle's depth is worked out from its corners, and with corners
       hundreds of metres off the screen the road's came out wrong by more than the few millimetres its markings, its lamp pools and its wet mirror stand above
       it: from a man's height, looking along the road, all three were drawn UNDER it (measured in the lab: a plain black road, no line, no reflection; each back
       with its depth test off). So every long piece goes down in 20 m lengths, cut at the same places, its picture running on unbroken (a picture is laid by
       the world's own metres) */
    const runX = (x0, x1, f, step = 20) => { const n = Math.max(1, Math.ceil((x1 - x0) / step - 1e-6)); for (let i = 0; i < n; i++) f(x0 + (x1 - x0) * i / n, x0 + (x1 - x0) * (i + 1) / n); };
    /* (R32 and R33, 21 Dec 2026: the AAA pass's A4, THE ROAD WET AFTER RAIN) every light over the road laid again in it as a
       streak running from under it toward the lens, as a wet road at night shows it: painted light (v9.4), one card a light
       in one instanced mesh, laid each frame from where the lens stands (wetTick), only on the road's asphalt (the drive under
       the porch's roof and the raised median stay dry). A light that stands gives its own here as it is built (a lamp's head,
       a lit shop, its sign, the pharmacy's cross: wetSrc); the cars and the taxi give theirs each frame (WET.cars, WET.taxi).
       Each: x, y, z its place; w its streak's width; c its colour; k its strength; f the way it shines (a car's lamp, seen in
       the road only from where it points) */
    const WET = { src: [], cars: [], taxi: [], mesh: null, max: 220 };
    const wetSrc = (x, y, z, w, c, k, f = null) => { WET.src.push({ x, y, z, w, c, k, f }); };
    runX(LOB.x - STLEN, LOB.x + STLEN, (a, b) => {
      floor(mPave, a, ST.drive[0], b, ST.drive[1] - 0.1, GY_DRIVE);      // (to the kerb's own edge: under its top the two lay in one plane and flickered through each other, the street's whole length)
      floor(mAsphalt, a, ST.road[0], b, ST.road[1], GY_ROAD);
      boxW(mKerb, (a + b) / 2, (GY_DRIVE + GY_ROAD) / 2, ST.drive[1], b - a, GY_DRIVE - GY_ROAD, 0.2, 1 | 16); });
    /* the porch's roof on four columns, its soffit's downlights */
    rbox(mConcrete, LOB.x, 4.2, (ST.drive[0] + ST.drive[1]) / 2, 14, 0.4, ST.drive[1] - ST.drive[0], 0.05);
    for (const [px, pz] of [[-6, 4.0], [6, 4.0], [-6, 11.5], [6, 11.5]]) {
      solidBox(0.6, 1.2, 0.6, LOB.x + px, 0.6, LOB.z + pz); }      // (the columns themselves, the porch's edge and its ceiling: hotelFoot, b_worldh_hotel.js)
    for (const [px, pz] of [[-3, 6], [3, 6], [-3, 10], [3, 10], [0, 8]]) pool(LOB.x + px, GY_DRIVE + 0.006, LOB.z + pz, 3.2, 3.2, 0xffe0b0, 0.2, { parent: gL, look: 'street' });
    /* (the railway's deck, its parapets and its pillars every 25 m: viaduct(), b_worldh_hotel.js, called below once the street's light is known) */
    /* (build 17) THE STREET MADE A PLACE, read against the plan's 6.1 from the opening's porch shot (it was a lit box on a dark
       plain with one pillar and the sky): the viaduct's parapets; THE ROAD's median under the piers with its black and white
       kerbs, its lane dashes and edge lines; the far pavement and its kerb; SODIUM LAMPS on both kerbs every 25 m, their arms
       over the road (one mesh of pools under them all); THE HOTEL'S TOWER over the porch (thirteen floors, its windows drawn
       here) with its sides and its roof's red "HOTEL" sign; the ground floor's stone either side of the lobby's glass with the
       coffee shop's lit window; the porch's fascia and its lit soffit, the glass doors' frames, the doorman's stand, a brass
       luggage trolley, two palms; and THE TRAIN on the near track: four lit cars, nearly empty (the plan's 8) */
    const STX = { far: ST.road[1] + 4.5, medZ: [ST.rail - 2.0, ST.rail + 2.0], hw: 12.0, top: 46.0, deep: 20.0 };
    /* the median: raised, its kerbs painted in black and white blocks (as Bangkok's are), the piers standing on it */
    { const my = GY_ROAD + 0.18;
      runX(LOB.x - STLEN, LOB.x + STLEN, (a, b) => { floor(mConcrete, a, STX.medZ[0], b, STX.medZ[1], my);
        for (const [zz, f] of [[STX.medZ[0], 2], [STX.medZ[1], 1]]) boxW(mKerbPaint, (a + b) / 2, (my + GY_ROAD) / 2, zz, b - a, my - GY_ROAD, 0.02, f); });
      solidXZ(LOB.x - 200, STX.medZ[0], LOB.x + 200, STX.medZ[1], 0.5); }
    /* ================================================================ (build 24) THE STREET'S SHOPHOUSES, BUILT IN CODE
       (R10 of the plan: "The street looks ridiculous with that single image looking like a flat card throughout. You need
       to build it in code to look like the image as the area is too big."): the reference picture (props/PROMPTS.txt 12)
       read for what a Bangkok shophouse row is, and every unit BUILT: its width and storeys, its paint and its weather (the
       black streaks under every sill and ledge, the mould under its coping), the concrete ledges that draw the picture's
       deep lines, its windows dark or lit in their frames and surrounds behind their steel grilles, its air conditioners on
       their brackets, its balcony with a railing and the washing, its shop (a lit mini mart, a pharmacy and its green
       cross, a noodle shop under its half-raised shutter, a guest house's small lobby: their insides the picture's own,
       props/shopfronts.py) or its roller shutter or folding gate, its sign in Thai and English (props/shopsigns.py), its
       awning, its parapet, water tank and aerial; the concrete poles on the kerb with their cables sagging between them
       and down to the houses. The far side along its own pavement; the hotel's neighbours on theirs, the hotel set back
       behind its porch. Full detail within 95 m of the porch; plainer past it, where the haze takes them. */
    const SHOPIN = { mart: [0.0, 0.0, 0.5, 0.5], pharm: [0.0, 0.5, 0.5, 0.9915], noodle: [0.5, 0.0, 1.0, 0.28612], lobby: [0.5, 0.28612, 1.0, 1.0] };   // (props/shopfronts.py)
    const SIGNCELL = (i) => [(i % 2) * 0.5, (i >> 1) / 9, (i % 2) * 0.5 + 0.5, ((i >> 1) + 1) / 9], CROSSCELL = [0.0, 8 / 9, 0.125, 1.0];   // (props/shopsigns.py)
    const GRILLE = (i) => [(i % 2) * 0.5, (i >> 1) * 0.25, (i % 2) * 0.5 + 0.5, (i >> 1) * 0.25 + 0.25];
    const SHOPH = { far: ST.road[1] + 3.5, near: ST.drive[1] - 3.5, gf: 3.8, st: 3.2, detail: 95, end: 200 };
    const flipped = (c) => { const t = tex(done(THREE, c, false)); t.flipY = false; return t; };
    const plasterMap = wPic(wPlaster(55330), 5.0, 5.0);
    /* (each paint glows a little of its own colour: the street lamps' light on it, so the pastels read at night as the picture's do) */
    const PAINTS = [0xd9d2c0, 0xa9cdb9, 0xbfb39e, 0xc99d92, 0xcfcdc4, 0xd6c79f, 0xa9a69c, 0xb9c4c8].map(c => M({ map: plasterMap, color: c, roughness: 0.94, emissive: new THREE.Color(c).multiplyScalar(0.07) }));
    /* ---------------------------------------------------------------- (R156, 23 Dec 2026: "You didnt even improve the buildings itself.")
       THE WALLS AT NIGHT AND IN THE WEATHER (docs/research/V33.0-BUILDINGS.md): the rows stood in one even pastel from kerb to parapet, clean, and each lit window was a sticker.
       On the paints' own program, by the wall's place in the street: (a) ITS LIGHT: darker above, a pool of sodium light under each street lamp (they stand 25 m apart on both
       kerbs, so the nearest is one mod), the colour of each hanging sign and lit shop on the wall beside it (one strip of a small picture a row: wallGlowDraw); (b) ITS WEATHER: the
       paints quieter, patches, the rain's dark runs under every ledge, each ledge's own shade, splashed dirt over the pavement; none of it a picture, so nothing repeats.
       WALL55.k: the weather's strength, the lamps', what is left of the even light above, the signs' and shops'. */
    const WALL55 = { k: new THREE.Vector4(1.0, 1.0, 0.5, 1.0), lamp: new THREE.Vector4(LOB.x - 187.5, 8.9, ST.road[0] + 2.28, ST.road[1] - 2.43), fl: new THREE.Vector4(GY_DRIVE + SHOPH.gf, SHOPH.st, GY_DRIVE, LOB.x - 205), sun: new THREE.Vector4(0, 0, 0, 0), shd: new THREE.Vector4(1, 1, 1, 0), line: new THREE.Vector2(5.1, 2.2),
      cv: wCanvas(2048, 16), glow: { value: null }, nz: null, m: null, signs: [], shops: [], cols: [] };
    { const [c, x] = WALL55.cv; x.fillStyle = '#000'; x.fillRect(0, 0, 2048, 16); const t = tex(done(THREE, c, false)); t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.anisotropy = 1; WALL55.glow.value = t; }
    const wlh = (n) => { const v = Math.sin(n * 91.7 + 1.3) * 43758.5453; return v - Math.floor(v); };
    /* (its noise is one small picture made here, 256 by 128 and mipmapped, two fetches a pixel where sixteen hashes were: red the big patches, green the middling, blue the rain's runs; far off it averages, so a far wall does not crawl) */
    { const W = 256, H = 128, [c, x] = wCanvas(W, H), im = x.createImageData(W, H), R = rng(55340);
      const grid = (nx, ny) => { const g = new Float32Array(nx * ny); for (let i = 0; i < g.length; i++) g[i] = R();
        return (u, v) => { const X = u * nx, Y = v * ny, ix = Math.floor(X), iy = Math.floor(Y), a = X - ix, b = Y - iy, fx = a * a * (3 - 2 * a), fy = b * b * (3 - 2 * b), i1 = (ix + 1) % nx, j0 = (iy % ny) * nx, j1 = ((iy + 1) % ny) * nx;
          return (g[j0 + ix] * (1 - fx) + g[j0 + i1] * fx) * (1 - fy) + (g[j1 + ix] * (1 - fx) + g[j1 + i1] * fx) * fy; }; };
      const b1 = grid(4, 5), b2 = grid(9, 11), m1 = grid(32, 14), m2 = grid(71, 31), r1 = grid(58, 4), r2 = grid(121, 9);
      for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k += 4) { const u = (i + 0.5) / W, v = (j + 0.5) / H;
        im.data[k] = 255 * (0.68 * b1(u, v) + 0.32 * b2(u, v)); im.data[k + 1] = 255 * (0.62 * m1(u, v) + 0.38 * m2(u, v)); im.data[k + 2] = 255 * (0.68 * r1(u, v) + 0.32 * r2(u, v)); im.data[k + 3] = 255; }
      x.putImageData(im, 0, 0); const t = tex(done(THREE, c, true)); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; WALL55.nz = { value: t }; }
    /* (R125) after a lost graphics context the engine lays every painted canvas back and has each picture drawn from one uploaded again, finding them on the materials of the world (main.js canvBack). These
       reach their shaders through a hook alone, so no material named them; the solids' own, never drawn, names them for it: the walls' two here, the puddles' (THE WET ROAD) and the tower's (hvKit) */
    matProxy.keepWallGlow = WALL55.glow.value; matProxy.keepWallNoise = WALL55.nz.value;
    const WALLGLSL = ['varying vec3 vWlP; varying vec3 vWlN; uniform vec4 uWlK; uniform vec4 uWlLamp; uniform vec4 uWlFl; uniform sampler2D uWlGlow; uniform sampler2D uWlNz; uniform vec4 uWlSun; uniform vec4 uWlShd; uniform vec2 uWlLn;',
      'vec3 wlPaint(vec3 c) {',
      '  float s = abs(vWlN.x) > 0.5 ? vWlP.z + 0.7 * vWlP.x : vWlP.x, y = vWlP.y, up = step(abs(vWlN.y), 0.5), row = step(103.0, vWlP.z);',
      '  float below = uWlFl.y - mod(y - uWlFl.x, uWlFl.y);',                                    // metres under the ledge above
      '  vec3 a = texture2D(uWlNz, vec2(s * 0.0525 + 0.37 * row, y * 0.066)).rgb, b = texture2D(uWlNz, vec2(s * 0.083, y * 0.041 + 0.43 * row)).rgb;',
      '  float g = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(g), c, 0.62) * 0.92;',
      '  c *= 0.78 + 0.34 * a.r + 0.12 * a.g;',
      '  float run = smoothstep(0.50, 0.78, b.b) * (0.2 + 0.8 * smoothstep(2.7, 0.0, below)) * (0.35 + 1.1 * a.r);',
      '  float foot = smoothstep(1.5, 0.0, y - uWlFl.z) * (0.4 + 0.6 * b.g);',
      '  c = mix(c, c * vec3(0.30, 0.29, 0.27), uWlK.x * up * min(1.0, 0.7 * run + 0.42 * foot));',
      '  return c * mix(1.0, 1.0 - 0.42 * smoothstep(0.55, 0.0, below), up); }',
      'vec3 wlLight(vec3 lit, vec3 alb) {',
      '  float y = vWlP.y - uWlFl.z, far = step((uWlLamp.z + uWlLamp.w) * 0.5, vWlP.z);',
      '  vec3 n = normalize(vWlN);',
      '#ifdef DOUBLE_SIDED',
      '  n *= gl_FrontFacing ? 1.0 : -1.0;',
      '#endif',
      '  vec3 L = vec3(12.5 - mod(vWlP.x - uWlLamp.x + 12.5, 25.0), uWlLamp.y - vWlP.y, mix(uWlLamp.z, uWlLamp.w, far) - vWlP.z);',
      '  float d2 = dot(L, L), e = 34.0 * max(dot(n, L) * inversesqrt(d2), 0.0) * smoothstep(-3.0, 1.0, L.y) / (d2 + 8.0); e /= 1.0 + 0.6 * e;',
      '  float gx = (vWlP.x - uWlFl.w) / 410.0, vy = (y - 6.2) / 2.5;',
      '  vec3 sg = texture2D(uWlGlow, vec2(gx, mix(0.625, 0.125, far))).rgb * exp(-vy * vy);',
      '  vec3 sp = texture2D(uWlGlow, vec2(gx, mix(0.875, 0.375, far))).rgb * (1.0 - smoothstep(2.2, 4.4, y));',
      '  vec3 o = lit * mix(1.0, uWlK.z, smoothstep(4.0, 14.0, y)) + alb * (vec3(1.0, 0.6, 0.27) * e * uWlK.y + (sg * 1.25 + sp * 0.6) * uWlK.w * (0.3 + 0.7 * abs(n.z)));',
      '  if (uWlSun.w > 0.5) { float u = vWlP.x / 9.4 + 0.33, b = floor(u), h = uWlLn.x + uWlLn.y * mix(fract(sin((b - 1.0) * 12.9898) * 437.5453), fract(sin(b * 12.9898) * 437.5453), smoothstep(0.0, 0.05, u - b)); o *= mix(uWlShd.rgb, uWlSun.rgb, far * max(-n.z, 0.0) * smoothstep(h - 0.3, h + 0.3, y)); }',      // (THE MORNINGS: MORN55)
      '  return o; }',
      /* dark glass by night: the hazy sky and the lit street in it, more the more it is seen aslant; only where the picture is glass (dark), never its frame */
      'vec3 wlGlass(vec3 o, vec3 alb) { float gl = 1.0 - smoothstep(0.02, 0.09, dot(alb, vec3(0.333))), k = 1.0 - abs(dot(normalize(cameraPosition - vWlP), normalize(vWlN))); return o + gl * vec3(0.30, 0.205, 0.155) * (0.03 + 0.42 * k * k * k); }'].join('\n');
    /* (kind 0: a paint, its weather and its light; 1: a thing on the front, its light alone; 2: dark glass in its frame, its light and what the glass gives back; 3: bars and lattices, blended) */
    function wallHook(m, kind = 0) { const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
      m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r);
        sh.uniforms.uWlK = { value: WALL55.k }; sh.uniforms.uWlLamp = { value: WALL55.lamp }; sh.uniforms.uWlFl = { value: WALL55.fl }; sh.uniforms.uWlGlow = WALL55.glow; sh.uniforms.uWlNz = WALL55.nz; sh.uniforms.uWlSun = { value: WALL55.sun }; sh.uniforms.uWlShd = { value: WALL55.shd }; sh.uniforms.uWlLn = { value: WALL55.line };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWlP; varying vec3 vWlN;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n{ vec4 wq = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n wq = instanceMatrix * wq;\n#endif\n vWlP = (modelMatrix * wq).xyz; vWlN = normalize(mat3(modelMatrix) * normal); }');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + WALLGLSL);
        if (!kind) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = wlPaint(diffuseColor.rgb);');
        if (kind === 3) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb /= max(diffuseColor.a, 0.12);');      // (a small level of the picture has averaged the bars with the empty black between them: the bar's own colour back)
        sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight = wlLight(outgoingLight, diffuseColor.rgb);\n' + (kind === 2 ? 'outgoingLight = wlGlass(outgoingLight, diffuseColor.rgb);\n' : '') + '#include <opaque_fragment>'); };
      m.customProgramCacheKey = () => 'wall55' + kind + '|' + key; m.needsUpdate = true; return m; }
    for (const m of PAINTS) wallHook(m);
    /* (the signs' and the lit shops' light along each row, drawn once the rows stand: four strips, near shops, near signs, far shops, far signs from the top) */
    function wallGlowDraw() { const [, x] = WALL55.cv, W = 2048, im = x.createImageData(W, 16), A = [0, 1, 2, 3].map(() => new Float32Array(W * 3)), at = (X) => (X - WALL55.fl.w) / 410 * W, M1 = 410 / W;
      /* (a sign's light on the wall beside it falls off within two metres, by distance; a lit shop's lies along its own front) */
      const lay = (row, X, reach, fn, c, k) => { for (let i = Math.max(0, Math.floor(at(X - reach))), e = Math.min(W - 1, Math.ceil(at(X + reach))); i <= e; i++) { const q = k * fn(Math.abs((i + 0.5) * M1 + WALL55.fl.w - X)); for (let j = 0; j < 3; j++) A[row][i * 3 + j] += c[j] * q; } };
      for (const g of WALL55.signs) lay(g.f < 0 ? 3 : 1, g.x, 9, (d) => Math.pow(1 + d * d / 1.7, -1.6), g.c, 1.0);
      for (const g of WALL55.shops) lay(g.f < 0 ? 2 : 0, g.x, g.w + 3, (d) => d < g.w ? 1 : Math.max(0, 1 - (d - g.w) / 1.8) ** 2, g.c, 0.55);
      for (let y = 0; y < 16; y++) for (let i = 0; i < W; i++) { const a = A[y >> 2], k = (y * W + i) * 4; for (let j = 0; j < 3; j++) im.data[k + j] = Math.round(255 * Math.pow(Math.min(1, a[i * 3 + j]), 1 / 2.2)); im.data[k + 3] = 255; }
      x.putImageData(im, 0, 0); WALL55.glow.value.needsUpdate = true; }
    /* THE LIT WINDOWS ARE ROOMS (interior mapping: Joost van Dongen, CGI 2008; the research note's section 2): behind each lit window a room, drawn by where the eye's ray ends in it:
       its side walls, back wall, floor and ceiling at their own distances (so the room moves against its frame as the taxi passes, as a room does), a tube or a bulb on its ceiling
       or only a television's blue, a wardrobe and a picture on its back wall, a curtain part drawn or a blind at the glass, the frame and its bars dark against the light. Each room
       is its own from two numbers carried in its picture's coordinates (the whole part of u: its seed; of v: its width and height in eighths of a metre), nothing else stored. Far
       off, where a room is a few pixels, it is its own average light, so nothing sparkles. ROOM55.k: its strength. */
    const ROOM55 = { k: { value: 1.0 }, up: 3.0 };      // (up: from a room, ninth floor or twelfth, where the lens is set for the room's own dim light: at 1 a lit window across the road read as dark as its wall, 5 bright points in the near block where 1,987 had been before the windows became rooms: HUNT-GONE, 24 Dec 2026)
    const ROOMGLSL = ['varying vec3 vRmW; varying vec3 vRmN; varying vec2 vRmUv; uniform float uRmK;',
      'float rmH(float n) { return fract(sin(n * 12.9898 + 4.1414) * 43758.5453); }',
      'vec3 room55() {',
      '  vec2 uv = fract(vRmUv); float id = floor(vRmUv.x), jj = floor(vRmUv.y), W = mod(jj, 64.0) * 0.125, H = floor(jj / 64.0) * 0.125;',
      '  float of = step(3999.5, id), h1 = rmH(id), h2 = rmH(id + 17.0), h3 = rmH(id + 31.0), h4 = rmH(id + 47.0), h5 = rmH(id + 59.0), h6 = rmH(id + 73.0), ct = rmH(id + 89.0) * (1.0 - of);',
      '  vec3 nOut = normalize(vRmN), t = normalize(cross(vec3(0.0, 1.0, 0.0), nOut)), V = normalize(vRmW - cameraPosition), d = vec3(dot(V, t), V.y, max(-dot(V, nOut), 0.03));',
      '  float hw = W * 0.5 + 0.25 + 0.55 * h1 + 2.4 * of, sill = clamp((2.85 - H) * 0.58, 0.04, 1.05), yf = -(H * 0.5 + sill), yc = yf + 2.85, dp = 3.0 + 2.2 * h2 + 3.5 * of;',
      '  vec3 p0 = vec3((uv.x - 0.5) * W, (0.5 - uv.y) * H, 0.0);',
      '  float tx = ((d.x > 0.0 ? hw : -hw) - p0.x) / (d.x + (d.x >= 0.0 ? 1e-5 : -1e-5)), ty = ((d.y > 0.0 ? yc : yf) - p0.y) / (d.y + (d.y >= 0.0 ? 1e-5 : -1e-5)), tz = dp / d.z, th = min(tx, min(ty, tz));',
      '  vec3 q = p0 + d * th;',
      '  vec3 wallc = h3 < 0.3 ? vec3(0.86, 0.80, 0.66) : h3 < 0.55 ? vec3(0.70, 0.80, 0.74) : h3 < 0.75 ? vec3(0.72, 0.78, 0.86) : h3 < 0.9 ? vec3(0.88, 0.86, 0.82) : vec3(0.86, 0.72, 0.70);',
      '  float tv = step(0.88, h4) * (1.0 - of); vec3 lampc = of > 0.5 ? vec3(0.84, 0.95, 1.0) : h4 < 0.46 ? vec3(1.0, 0.80, 0.52) : h4 < 0.88 ? vec3(0.84, 0.94, 1.0) : vec3(0.36, 0.52, 1.0);',
      '  vec3 lp = mix(vec3((h5 - 0.5) * W * 0.5, yc - 0.1, dp * 0.42), vec3(-hw + 0.3, yf + 0.7, dp * 0.6), tv), sc, sn;',
      '  if (th == tz) { sc = wallc; sn = vec3(0.0, 0.0, -1.0); float wx = (h6 - 0.5) * hw * 1.2, px = wx + (h6 > 0.5 ? -1.3 : 1.3);',
      '    if (abs(q.x - wx) < 0.55 && q.y < yf + 1.9) sc = vec3(0.30, 0.20, 0.13) * (0.78 + 0.22 * step(0.02, abs(q.x - wx)));',
      '    if (abs(q.x - px) < 0.28 && abs(q.y - (yf + 1.65)) < 0.2) sc = vec3(0.50, 0.40, 0.30) + 0.3 * vec3(h1, h2, h5); }',
      '  else if (th == ty) { if (d.y > 0.0) { sc = vec3(0.90, 0.89, 0.86); sn = vec3(0.0, -1.0, 0.0); }',
      '    else { sc = wallc * 0.38 + 0.05; sn = vec3(0.0, 1.0, 0.0); vec2 tl = abs(fract(q.xz / 0.4) - 0.5); sc *= 0.86 + 0.14 * step(0.03, min(0.5 - tl.x, 0.5 - tl.y)); } }',
      '  else { sc = wallc * 0.94; sn = vec3(d.x > 0.0 ? -1.0 : 1.0, 0.0, 0.0); }',
      '  vec3 tl2 = lp - q; float l2 = dot(tl2, tl2), dim = 1.0 - 0.72 * tv, e = of > 0.5 ? 0.44 + 0.14 * sn.y : dim * (0.16 + 1.5 * max(dot(sn, tl2) * inversesqrt(l2), 0.0) / (0.55 + l2));',
      '  vec3 col = sc * lampc * e * (0.62 + 0.5 * h2);',
      '  if (of > 0.5 && th == ty && d.y > 0.0) { vec2 lo = abs(fract(q.xz / vec2(1.9, 2.3)) - 0.5) * vec2(1.9, 2.3); col = mix(col, lampc * 2.2, step(lo.x, 0.6) * step(lo.y, 0.08)); }',
      '  else if (th == ty && d.y > 0.0 && tv < 0.5) { vec2 lq = abs(q.xz - lp.xz); col = mix(col, lampc * 3.2, h4 < 0.46 ? step(length(q.xz - lp.xz), 0.11) : step(lq.x, 0.6) * step(lq.y, 0.035)); }',
      '  vec3 cc = h1 < 0.33 ? vec3(0.80, 0.72, 0.56) : h1 < 0.6 ? vec3(0.62, 0.70, 0.80) : h1 < 0.8 ? vec3(0.86, 0.84, 0.80) : vec3(0.74, 0.52, 0.50); float cw = 0.0;',
      '  if (ct < 0.34) cw = 0.0; else if (ct < 0.58) cw = step(uv.x, 0.22 + 0.3 * h5); else if (ct < 0.72) cw = step(1.0 - uv.x, 0.22 + 0.3 * h5);',
      '  else if (ct < 0.86) cw = max(step(uv.x, 0.16 + 0.12 * h5), step(1.0 - uv.x, 0.16 + 0.12 * h6)); else if (ct < 0.94) cw = 0.72; else cw = 0.9 * step(0.35, fract(uv.y * H / 0.06));',
      '  vec3 cur = cc * lampc * (0.34 + 0.2 * h2) * (0.72 + 0.28 * sin(uv.x * W * 26.0 + 2.0 * sin(uv.y * H * 2.3 + id))) * dim;',
      '  col = mix(col, cur, cw);',
      '  float panes = W > 2.6 ? 4.0 : W > 1.4 ? 3.0 : W > 0.8 ? 2.0 : 1.0; vec2 ed = min(uv, 1.0 - uv) * vec2(W, H);',
      '  float bar = step(min(ed.x, ed.y), 0.035) + step(abs(fract(uv.x * panes + 0.5) - 0.5) * W / panes, 0.016) + (H > 1.1 ? step(abs(uv.y - 0.27) * H, 0.016) : 0.0);',
      '  col = mix(col, vec3(0.045, 0.045, 0.05) + col * 0.06, min(bar, 1.0));',
      '  vec3 avg = mix(wallc * lampc * (0.34 + 0.22 * h2) * dim, cc * lampc * (0.34 + 0.2 * h2) * dim * 0.86, ct < 0.34 ? 0.0 : ct < 0.86 ? 0.36 : 0.8) * 0.88;',
      '  return mix(col, avg, smoothstep(0.035, 0.14, max(fwidth(vRmUv.x) * W, fwidth(vRmUv.y) * H))) * uRmK; }'].join('\n');
    const mRoom = B({ color: 0xffffff });
    mRoom.onBeforeCompile = (sh) => { sh.uniforms.uRmK = ROOM55.k;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRmW; varying vec3 vRmN; varying vec2 vRmUv;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\n vRmW = (modelMatrix * vec4(transformed, 1.0)).xyz; vRmN = normalize(mat3(modelMatrix) * normal); vRmUv = uv;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + ROOMGLSL).replace('#include <opaque_fragment>', 'outgoingLight = room55();\n#include <opaque_fragment>'); };
    mRoom.customProgramCacheKey = () => 'room55';
    const roomCell = (xa, xb, h, sy) => { const W = Math.max(1, Math.min(63, Math.round((xb - xa) * 8))), H = Math.max(1, Math.min(63, Math.round(h * 8))), K = (wlh(xa * 7.13 + sy * 3.71) * 4000) | 0, J = W + 64 * H; return [K + 0.002, J + 0.002, K + 0.998, J + 0.998]; };
    const officeCell = (xa, xb, h, sy) => { const [k0, j0, k1, j1] = roomCell(xa, xb, h, sy); return [k0 + 4000, j0, k1 + 4000, j1]; };
    /* (what a unit's front has beside what the seed deals it, by its own place, so the seed's stream and everything laid from it stand as they were) */
    const frontOf = (x, zf) => { const h = wlh(x * 3.17 + zf * 0.71), p = wlh(x * 2.7 + zf * 0.37);
      return { hood: h < 0.5, fin: h > 0.2 && h < 0.62, cage: wlh(x * 5.3 + zf * 1.9) < 0.6, canopyK: wlh(x * 1.9 + zf * 2.3), par: p < 0.2 ? 0.55 : p < 0.72 ? 0.95 : 1.45, roofK: wlh(x * 4.1 + zf * 1.3) }; };
    const mStreak = M({ map: flipped(wStreaks(55331)), transparent: true, opacity: 0.75, depthWrite: false, roughness: 1 });
    const winMap = flipped(wWindows(55332));
    const mWinDark = M({ map: winMap, roughness: 0.3, metalness: 0.1, emissive: 0x050608 }), mWinLit = B({ map: winMap });
    const mGrille = M({ map: flipped(wGrilles()), transparent: true, alphaTest: 0.02, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide, roughness: 0.6 });   // (R156: blended, not cut: a far grille was a row of dots)
    const mBracket = M({ color: 0x9c9a94, roughness: 0.7, emissive: 0x0c0c0c });
    const mACBody = M({ color: 0xd0cec6, roughness: 0.7, emissive: 0x0a0a0a }), mACFront = M({ map: flipped(wACFront(55333)), roughness: 0.7, emissive: 0x0a0a0a });
    const rollMap = wPic(wRoller(55334), 2.0, 1.2);
    const mRollGrey = M({ map: rollMap, color: 0xb0b2b0, roughness: 0.55, metalness: 0.1, emissive: 0x0a0a0a }), mRollGold = M({ map: rollMap, color: 0xc8a056, roughness: 0.45, metalness: 0.15, emissive: 0x140e04 });
    const mGate = M({ map: wPic(wGate(), 0.64, 0.64), transparent: true, alphaTest: 0.02, depthWrite: false, forceSinglePass: true, side: THREE.DoubleSide, roughness: 0.6, emissive: 0x141414 }), mShopDark = B({ color: 0x1a1816 });
    const AWNS = [['#2a4a8a', '#e6e6e0'], ['#2a6a44', '#e6e6e0'], ['#7c7c78', '#8e8e8a'], ['#8a2a2a', '#e6e6e0']].map(([a, b]) => M({ map: wPic(wAwning(a, b), 1.2, 1.2), roughness: 0.9, side: THREE.DoubleSide }));
    const mTube = B({ color: 0xf4fbff }), mCable = M({ color: 0x141414, roughness: 0.8 }), mPole = M({ color: 0x9a968e, roughness: 0.92, emissive: 0x0c0a08 });
    const mTank = M({ color: 0xb4b8bc, roughness: 0.4, metalness: 0.2, emissive: 0x080808 }), mTankBlue = M({ color: 0x2c5a9c, roughness: 0.6 });
    /* the laundry: a towel or a shirt hung by its shoulders, each picture its folds (soft dark runs down it), the pegged top
       and the hem a little darker; the same two pictures in five colours */
    function wCloth(seed, shirt) {
      const R = rng(seed), W = 128, H = 160, [c, x] = wCanvas(W, H);
      x.fillStyle = '#e8e6e2';
      if (shirt) { x.beginPath(); x.moveTo(34, 0); x.lineTo(50, 0); x.quadraticCurveTo(64, 16, 78, 0); x.lineTo(94, 0); x.lineTo(128, 28); x.lineTo(114, 52); x.lineTo(100, 42);
        x.lineTo(100, 160); x.lineTo(28, 160); x.lineTo(28, 42); x.lineTo(14, 52); x.lineTo(0, 28); x.closePath(); x.fill(); }
      else x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 8; i++) { const px = R() * W, w = 6 + R() * 18, a = 0.08 + R() * 0.16, g = x.createLinearGradient(px - w, 0, px + w, 0);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, `rgba(0,0,0,${a.toFixed(3)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - w, 0, w * 2, H); }
      const v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,0.2)'); v.addColorStop(0.14, 'rgba(0,0,0,0)'); v.addColorStop(0.9, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.24)');
      x.fillStyle = v; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
      return c; }
    const clothTex = [false, true].map((sh, i) => tex(done(THREE, wCloth(55350 + i, sh), false)));
    const mCloth = [0x9a4a42, 0xd6d2c8, 0x44566e, 0x2f6a74, 0x5c6a60].flatMap(c => clothTex.map(t => M({ map: t, color: c, roughness: 0.95, alphaTest: 0.5, side: THREE.DoubleSide })));
    const mKerbRed = M({ map: wPic(wKerbRed(), 2.0, 0.3), roughness: 0.8, emissive: 0x080808 });
    const mShopIn = B({ color: 0xd6d6d6 }), mShopInB = B({ color: 0x7e7e7e }), mSignLit = B({ color: 0xa8a8a8 }), mSignDim = M({ roughness: 0.75, emissive: 0x070707 });
    const mCross = B({ color: 0xffffff, alphaTest: 0.5, side: THREE.DoubleSide }), mCrossBox = B({ color: 0x23b35f });
    for (const m of [mShopIn, mShopInB, mSignLit, mSignDim, mCross]) m.visible = false;
    /* (R156: mShopInB, the mini mart's and the pharmacy's insides: those two pictures are near white all over, and at the noodle shop's strength they burned out: their shelves are read now)
       THE FRONT'S THINGS under the same lamps and signs as its walls: shutters, gate, awnings, air conditioners and their brackets, the unlit boards, the grilles, the dark windows' frames (and what their glass gives back) */
    for (const m of [mRollGrey, mRollGold, mACBody, mACFront, mBracket, mSignDim, ...AWNS]) wallHook(m, 1); wallHook(mWinDark, 2); for (const m of [mGrille, mGate]) wallHook(m, 3);
    for (const [key, ms] of [['w55shopfronts', [mShopIn, mShopInB]], ['w55shopsigns', [mSignLit, mSignDim, mCross]]])
      if (have(key)) loadImageTexture(key, 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
        for (const m of ms) { m.map = t; m.visible = true; m.needsUpdate = true; } }).catch(() => {});
      else waiting.add(key);
    /* a flat piece on the row's face, its corners given along the row (xa < xb) and the way it faces (f: +1 to +z, -1 to
       -z), a cell of its picture (v from the top) laid the right way round for whoever looks at it */
    const P0side = (o) => PAINTS[o.paint];
    const fq = (mat, xa, xb, y0, y1, z, f, r = [0, 0, 1, 1]) => f > 0 ? quadPart(mat, [xa, y0, z], [xb, y0, z], [xb, y1, z], [xa, y1, z], r)
                                                                      : quadPart(mat, [xb, y0, z], [xa, y0, z], [xa, y1, z], [xb, y1, z], r);
    /* ONE UNIT, u0..u1 along x, its face on z = zf turned to f, standing on `base`; `o` what it is (kind, sign, storeys, paint,
       lit), `full` whether it is drawn whole or plain */
    function shopUnit(R, u0, u1, zf, f, base, o, full) {
      const w = u1 - u0, cx = (u0 + u1) / 2, Z = (d) => zf + f * d, P = PAINTS[o.paint], gf = SHOPH.gf, st = SHOPH.st;
      const top = base + gf + (o.storeys - 1) * st, par = o.par || 0.95, a0 = u0 + 0.2, a1 = u1 - 0.2, FB = f > 0 ? 63 & ~2 : 63 & ~1;
      if (!full) {                                                     // the plain unit: its face, its ledges, its windows flat, its shutter, its parapet
        vquadZ(P, Z(0), u0, u1, base, top + par, f);
        for (let k = 1; k < o.storeys; k++) { const y0 = base + gf + (k - 1) * st, on = R() < 0.24, tw = R() < 0.4;
          boxW(P, cx, y0 + 0.06, Z(0.18), w, 0.12, 0.36, f > 0 ? 1 | 16 | 32 : 2 | 16 | 32);
          if (o.hood) boxW(P, cx, y0 + 2.555, Z(0.33), w - 0.1, 0.07, 0.66, f > 0 ? 1 | 16 | 32 : 2 | 16 | 32);
          for (const [xa, xb] of tw ? [[u0 + 0.55, cx - 0.25], [cx + 0.25, u1 - 0.55]] : [[u0 + 0.6, u1 - 0.6]]) { const l = on && R() < 0.75;
            if (l) fq(mRoom, xa, xb, y0 + 0.95, y0 + 2.35, Z(0.012), f, roomCell(xa, xb, 1.4, y0)); else fq(mWinDark, xa, xb, y0 + 0.95, y0 + 2.35, Z(0.012), f, WINCELL([0, 1, 4, 7][(R() * 4) | 0])); }
          if (R() < 0.45) boxW(mACBody, R() < 0.5 ? u0 + 0.75 : u1 - 0.75, y0 + 0.42, Z(0.2), 0.78, 0.52, 0.28, f > 0 ? 61 : 62); }
        vquadZ(R() < 0.25 ? mRollGold : mRollGrey, Z(0.012), a0, a1, base, base + 2.9, f);
        boxW(P, cx, top + par + 0.04, Z(0.06), w, 0.08, 0.3, f > 0 ? 1 | 16 : 2 | 16);
        return;
      }
      // the party walls' pilasters, full height, a little proud
      for (const px of [u0 + 0.1, u1 - 0.1]) boxW(P, px, (base + top + par) / 2, Z(0.04), 0.2, top + par - base, 0.08, FB);
      /* (R156) THE FRONT'S DEPTH: fins at the party walls from the first floor to the parapet, a concrete canopy over the pavement at the first floor's line (where no awning hangs),
         a hood over each storey's windows (below, with the storeys): the egg-crate front of a 1960s row, which catches the lamps' light and throws its own shade */
      if (o.fin) for (const px of [u0 + 0.07, u1 - 0.07]) boxW(P, px, (base + gf + top + par) / 2, Z(0.3), 0.14, top + par - base - gf, 0.6, FB);
      if (o.canopyK != null && o.canopyK < 0.6 && o.awning == null && o.kind !== 'pharm' && o.kind !== 'lobby') { boxW(P, cx, base + gf - 0.05, Z(0.64), w - 0.04, 0.1, 1.28, FB); boxW(P, cx, base + gf - 0.19, Z(1.25), w - 0.04, 0.18, 0.06, FB); }
      // THE GROUND FLOOR: the shopfront 0.25 back in its opening, its returns and soffit, the fascia over it with the sign
      const sh = base + 3.0, rec = Z(-0.25);
      vquadX(P, a0, Math.min(rec, Z(0)), Math.max(rec, Z(0)), base, sh, 1); vquadX(P, a1, Math.min(rec, Z(0)), Math.max(rec, Z(0)), base, sh, -1);
      orientQ(P, [a0, sh, rec], [a1, sh, rec], [a1, sh, Z(0)], [a0, sh, Z(0)], false);
      vquadZ(P, Z(0), a0, a1, sh, base + gf, f);
      if (o.sign != null) { fq(o.lit ? mSignLit : mSignDim, u0 + 0.36, u1 - 0.36, sh + 0.08, sh + 0.68, Z(0.035), f, SIGNCELL(o.sign));
        boxW(mACBody, cx, sh + 0.38, Z(0.016), w - 0.7, 0.64, 0.03, FB);
        if (o.lit) wetSrc(cx, sh + 0.38, Z(0.1), Math.min(2.0, (w - 0.72) * 0.6), 0xfff0d8, 0.13); }
      const k = o.kind;
      if (k === 'shut' || k === 'gold') {
        vquadZ(k === 'gold' ? mRollGold : mRollGrey, rec, a0, a1, base, sh - 0.12, f);
        boxW(mACBody, cx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB);
        boxW(mCable, cx, base + 0.04, Z(-0.24), a1 - a0, 0.08, 0.03, f > 0 ? 1 | 16 : 2 | 16);
      } else if (k === 'gate') {
        vquadZ(mShopDark, rec, a0, a1, base, sh, f);
        vquadZ(mGate, Z(-0.08), a0, a1, base, sh - 0.05, f);
        boxW(mCable, cx, sh - 0.04, Z(-0.08), a1 - a0, 0.08, 0.06, 63);
      } else if (k === 'noodle') {
        fq(mShopIn, a0, a1, base, base + 1.55, rec, f, SHOPIN.noodle);
        vquadZ(mRollGrey, Z(-0.23), a0, a1, base + 1.55, sh - 0.12, f);
        boxW(mACBody, cx, sh - 0.08, Z(-0.12), a1 - a0, 0.2, 0.22, FB);
        boxW(mCable, cx, base + 1.57, Z(-0.22), a1 - a0, 0.05, 0.04, 63);
        boxW(mTube, cx, base + 1.5, Z(-0.24), a1 - a0 - 0.4, 0.03, 0.01, 63);
        pool(cx, base + 0.006, Z(1.4), w - 0.4, 2.4, 0xffe2b0, 0.24, { parent: gL, look: 'street' });
        wetSrc(cx, base + 1.0, Z(0.3), Math.min(2.0, w * 0.5), 0xffe2b0, 0.24);
      } else {                                                         // a lit shop: the picture's own inside behind its glass
        fq(k === 'mart' || k === 'pharm' ? mShopInB : mShopIn, a0, a1, base, sh, rec, f, SHOPIN[k]);
        for (const px of [a0 + 0.03, a1 - 0.03]) boxW(mSteelDark, px, (base + sh) / 2, Z(-0.2), 0.05, sh - base, 0.05, 63);
        boxW(mSteelDark, cx, sh - 0.03, Z(-0.2), a1 - a0, 0.05, 0.05, 63);
        boxW(mTube, cx, sh - 0.09, Z(-0.15), a1 - a0 - 0.5, 0.03, 0.04, 63);
        pool(cx, base + 0.006, Z(1.6), w, 3.0, k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xe6eef8, k === 'lobby' ? 0.28 : 0.17, { parent: gL, look: 'street' });
        wetSrc(cx, base + 1.7, Z(0.3), Math.min(2.2, w * 0.55), k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xe6eef8, k === 'lobby' ? 0.3 : 0.17);
        if (k === 'pharm') {                                          // its lit cross, out from the fascia's corner, both faces
          const px = u1 - 0.55, py = sh + 0.95; crossSign(px, py, Z(0.15), Z(1.05), Z(0));
          glow(px, py, Z(0.5), 1.8, 0x40ff90, 0.5, 'street', gL); pool(px, base + 0.006, Z(1.2), 3.0, 3.0, 0x60ff98, 0.16, { parent: gL, look: 'street' });
          wetSrc(px, py, Z(0.5), 0.7, 0x40ff90, 0.5); }
      }
      if (o.awning != null) {                                         // a canvas awning over the shopfront, its valance
        const am = AWNS[o.awning], ay0 = sh - 0.02, ay1 = sh - 0.5, ad = 1.3;
        quadUV(am, [a0 + 0.05, ay0, Z(0.02)], [a1 - 0.05, ay0, Z(0.02)], [a1 - 0.05, ay1, Z(ad)], [a0 + 0.05, ay1, Z(ad)]);
        vquadZ(am, Z(ad), a0 + 0.05, a1 - 0.05, ay1 - 0.22, ay1, f);
        for (const px of [a0 + 0.08, a1 - 0.08]) bar(mSteelDark, [px, ay0 - 0.3, Z(0.02)], [px, ay1, Z(ad - 0.02)], 0.012, 5); }
      // THE STOREYS: the slab's ledge at each floor, the window band (a window in its surround, or two, or a balcony set back)
      for (let s = 1; s < o.storeys; s++) {
        const y0 = base + gf + (s - 1) * st, y1 = y0 + st, kind = o.floors[s];
        rbox(P, cx, y0 + 0.06, Z(0.2), w - 0.02, 0.12, 0.4, 0.01);
        const lit = () => R() < 0.28, cellOf = (on) => on ? [2, 3, 5, 6][(R() * 4) | 0] : [0, 1, 4, 7][(R() * 4) | 0];
        const windowAt = (xa, xb, sy, h, dz = 0) => { const on = lit(), cell = cellOf(on), Zw = (d) => Z(d + dz);
          if (on) fq(mRoom, xa, xb, sy, sy + h, Zw(0.012), f, roomCell(xa, xb, h, sy)); else fq(mWinDark, xa, xb, sy, sy + h, Zw(0.012), f, WINCELL(cell));
          for (const [ux, uy, uw, uh] of [[xa - 0.06, sy + h / 2, 0.12, h + 0.24], [xb + 0.06, sy + h / 2, 0.12, h + 0.24], [(xa + xb) / 2, sy + h + 0.06, xb - xa + 0.24, 0.12]])
            boxW(P, ux, uy, Zw(0.05), uw, uh, 0.1, FB);
          boxW(P, (xa + xb) / 2, sy - 0.05, Zw(0.08), xb - xa + 0.3, 0.1, 0.16, FB);
          fq(mStreak, xa + 0.1, xb - 0.1, sy - 1.0 - R() * 1.4, sy - 0.1, Zw(0.011), f);
          if (R() < 0.72) fq(mGrille, xa - 0.04, xb + 0.04, sy - 0.02, sy + h + 0.02, Zw(0.106), f, GRILLE(o.grille)); };
        if (kind !== 'balc') vquadZ(P, Z(0), a0, a1, y0, y1, f);
        if (kind !== 'balc' && o.hood) boxW(P, cx, y0 + 2.555, Z(0.33), w - (o.fin ? 0.28 : 0.1), 0.07, 0.66, FB);   // (R156) the hood over this storey's windows
        if (kind === 'balc') {                                        // set back 0.9: its back wall, returns, ceiling; a door and a window; its railing on the ledge
          const back = Z(-0.9), zz = [Math.min(back, Z(0)), Math.max(back, Z(0))];
          vquadZ(P, back, a0, a1, y0, y1, f); vquadX(P, a0, zz[0], zz[1], y0, y1, 1); vquadX(P, a1, zz[0], zz[1], y0, y1, -1);
          orientQ(P, [a0, y1 - 0.001, back], [a1, y1 - 0.001, back], [a1, y1 - 0.001, Z(0)], [a0, y1 - 0.001, Z(0)], false);
          orientQ(P, [a0, y0 + 0.121, back], [a1, y0 + 0.121, back], [a1, y0 + 0.121, Z(0)], [a0, y0 + 0.121, Z(0)], true);
          const dl = R() < 0.4; if (dl) fq(mRoom, a0 + 0.3, a0 + 1.2, y0 + 0.12, y0 + 2.3, Z(-0.888), f, roomCell(a0 + 0.3, a0 + 1.2, 2.18, y0 + 0.12)); else fq(mWinDark, a0 + 0.3, a0 + 1.2, y0 + 0.12, y0 + 2.3, Z(-0.888), f, WINCELL(1));
          windowAt(a0 + 1.6, a1 - 0.35, y0 + 0.95, 1.3, -0.9);
          fq(mGrille, a0 + 0.02, a1 - 0.02, y0 + 0.12, y0 + 1.1, Z(0.37), f, GRILLE(5));
          boxW(mSteelDark, cx, y0 + 1.12, Z(0.37), a1 - a0, 0.05, 0.05, 63);
          if (o.cage) {                                                // (R156) caged to the slab above, as most are: the grille again over the rail, its posts, its top rail
            fq(mGrille, a0 + 0.02, a1 - 0.02, y0 + 1.16, y1 - 0.1, Z(0.37), f, GRILLE(o.grille));
            for (const px of [a0 + 0.04, cx, a1 - 0.04]) bar(mSteelDark, [px, y0 + 0.12, Z(0.37)], [px, y1 - 0.06, Z(0.37)], 0.014, 4);
            boxW(mSteelDark, cx, y1 - 0.08, Z(0.37), a1 - a0, 0.04, 0.04, 63); }
          if (R() < 0.5) { const ly = y0 + 2.05, lz = Z(-0.35); bar(mCable, [a0 + 0.1, ly, lz], [a1 - 0.1, ly, lz], 0.006, 4);
            for (let q = 0, px = a0 + 0.35; px < a1 - 0.5 && q < 5; q++, px += 0.45 + R() * 0.3) { const mi = (R() * mCloth.length) | 0, ch = 0.45 + R() * 0.4, cw = mi % 2 ? ch * 0.8 : 0.3 + R() * 0.25, cz = lz + (q % 2) * 0.012;      // (a cloth hangs over the next one's edge: a centimetre apart, never in one plane)
              quadUV(mCloth[mi], [px, ly - ch, cz], [px + cw, ly - ch, cz], [px + cw, ly, cz], [px, ly, cz]); } }
        } else if (kind === 'twin') {
          const mid = cx, h = 1.35, sy = y0 + 0.95; windowAt(a0 + 0.35, mid - 0.25, sy, h); windowAt(mid + 0.25, a1 - 0.35, sy, h);
        } else windowAt(a0 + 0.4, a1 - 0.4, y0 + 0.92, 1.4);
        // its air conditioners: on brackets under or beside a window, a stain run down from each
        const nAC = R() < 0.55 ? 1 : R() < 0.35 ? 2 : 0;
        for (let q = 0; q < nAC && kind !== 'balc'; q++) { const ax = q === 0 ? (R() < 0.5 ? a0 + 0.55 : a1 - 0.55) : cx + (R() - 0.5) * 0.6, ay = q === 0 ? y0 + 0.42 : o.hood ? y0 + 2.86 : y0 + 2.72;   // (on a hooded front the second one stands on the hood)
          rbox(mACBody, ax, ay, Z(0.2), 0.78, 0.52, 0.28, 0.02);
          fq(mACFront, ax - 0.37, ax + 0.37, ay - 0.24, ay + 0.24, Z(0.341), f);
          for (const bx of [ax - 0.3, ax + 0.3]) { bar(mBracket, [bx, ay - 0.27, Z(0.0)], [bx, ay - 0.27, Z(0.36)], 0.012, 4); if (q > 0 && !o.hood) bar(mBracket, [bx, ay - 0.27, Z(0.34)], [bx, ay - 0.6, Z(0.0)], 0.01, 4); }
          fq(mStreak, ax - 0.12, ax + 0.12, ay - 1.6, ay - 0.27, Z(0.011), f);
          const px = ax + 0.36; bar(mACBody, [px, ay + 0.12, Z(0.2)], [px, ay + 0.12, Z(0.03)], 0.016, 6); bar(mACBody, [px, ay + 0.12, Z(0.03)], [px, ay + 1.0 + R() * 0.8, Z(0.03)], 0.016, 6); }
      }
      // THE TOP: the parapet, its coping, the mould under it; a water tank on its stand, an aerial, now and then a shed
      vquadZ(P, Z(0), a0, a1, top, top + par, f);
      boxW(P, cx, top + par / 2, Z(-0.09), w, par, 0.18, f > 0 ? 2 | 4 | 8 | 16 : 1 | 4 | 8 | 16);   // (R156) its back and its two ends: from above it was an open frame
      rbox(P, cx, top + 0.06, Z(0.2), w - 0.02, 0.12, 0.4, 0.01);
      boxW(P, cx, top + par + 0.04, Z(0.04), w, 0.08, 0.3, FB);
      fq(mStreak, a0, a1, top + 0.15, top + par - 0.06, Z(0.011), f);
      if (R() < 0.6) { const tx = u0 + 0.9 + R() * (w - 1.8), tz = Z(-2.2 - R() * 1.5), ty = top + par - 0.2, blue = R() < 0.35;
        for (const [lx, lz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) bar(mSteelDark, [tx + lx, top, tz + lz], [tx + lx, ty, tz + lz], 0.025, 4);
        lathe(blue ? mTankBlue : mTank, [[0.0, 0], [0.55, 0], [0.56, 0.05], [0.56, 1.05], [0.5, 1.18], [0.12, 1.25], [0.0, 1.27]], tx, ty, tz, 16); }
      if (R() < 0.5) { const mx = u0 + 0.6 + R() * (w - 1.2), mz = Z(-1.2 - R() * 2), my = top + par; bar(mSteelDark, [mx, top, mz], [mx, my + 2.4, mz], 0.02, 4);
        for (let q = 0; q < 3; q++) bar(mSteelDark, [mx - 0.5 + q * 0.08, my + 1.4 + q * 0.35, mz], [mx + 0.5 - q * 0.08, my + 1.4 + q * 0.35, mz], 0.008, 4); }
      if (R() < 0.18) { const sz = Z(-1.6), sx = u0 + w * 0.5; boxW(P, sx, top + 1.2, sz, w * 0.5, 2.4, 2.0, 63);
        boxW(mRollGrey, sx, top + 2.45, sz, w * 0.6, 0.06, 2.3, 63); }
    }
    const LAMPX = (i) => LOB.x - 187.5 + 25 * i, _cbA = [0, 0, 0];
    const h1c = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
    /* THE HANGING SIGNS (R72, 22 Dec 2026): sixteen of them on one sheet (props/neon.py: light boxes and neon, Thai over English), each hung out over the
       pavement on its brackets so it reads along the street, both its faces drawn, its light in the wet road and on whoever rides past under it */
    const BULB55 = [], STREETGLOW = [], SIGNLIGHT = [[0.69, 0.42, 0.05], [0.55, 0.16, 0.14], [0.54, 0.75, 0.60], [0.60, 0.12, 0.62], [0.14, 0.26, 0.75], [0.62, 0.36, 0.12], [0.42, 0.12, 0.42], [0.10, 0.50, 0.62], [0.50, 0.56, 0.75], [0.16, 0.60, 0.32], [0.70, 0.10, 0.03], [0.65, 0.28, 0.08], [0.70, 0.55, 0.52], [0.30, 0.26, 0.75], [0.85, 0.30, 0.05], [0.65, 0.22, 0.42]];
    const mNeon = B({ color: 0xffffff }); mNeon.visible = false;
    if (have('w55neon')) loadImageTexture('w55neon', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mNeon.map = t; mNeon.visible = true; mNeon.needsUpdate = true; }).catch(() => {}); else waiting.add('w55neon');
    function hangSign(x, zf, f, y0, i, k) { if (i === 13 && f < 0 && Math.abs(x - LOB.x + 43.7) < 0.4) i = 4;      // (25 Dec 2026: seen from the lobby past a neighbour's awning, PHOTO, its letters lying on their sides, read back to front: this one is the laundry's)
      const w = 0.95 * k, h = 3.8 * k, za = zf + f * 0.14, zb = za + f * w, y1 = y0 + h, cell = [(i % 8) / 8, (i >> 3) / 2, (i % 8 + 1) / 8, (i >> 3) / 2 + 0.5], t = 0.07, c = SIGNLIGHT[i];
      const zl = Math.min(za, zb), zr = Math.max(za, zb), r = cell;
      quadPart(mNeon, [x + t, y0, zr], [x + t, y0, zl], [x + t, y1, zl], [x + t, y1, zr], r); quadPart(mNeon, [x - t, y0, zl], [x - t, y0, zr], [x - t, y1, zr], [x - t, y1, zl], r);
      boxW(mSteelDark, x, (y0 + y1) / 2, (za + zb) / 2, t * 1.9, h + 0.05, w + 0.05, 63); for (const yb of [y0 + 0.35, y1 - 0.35]) bar(mSteelDark, [x, yb, zf], [x, yb, za], 0.022, 5);
      STREETGLOW.push({ f, x, w: 0.6, c: c.map(v => v * 1.5) }); WALL55.signs.push({ f, x, c }); const hex = new THREE.Color(Math.min(1, c[0] * 1.35), Math.min(1, c[1] * 1.35), Math.min(1, c[2] * 1.35)).getHex(THREE.LinearSRGBColorSpace);
      wetSrc(x, (y0 + y1) / 2, (za + zb) / 2, 0.9, hex, 0.42); if (Math.abs(x - LOB.x) < 62 && i % 2) glow(x, (y0 + y1) / 2, (za + zb) / 2, 4.6 * k, hex, 0.20, 'street', gL); }
    /* A ROW: units of 3.9 to 4.6 m (one in three keeps its neighbour's paint and height, as the picture's pairs do) from x0
       to x1; `plan` gives a unit by its start, where the row is designed (opposite the porch), else the seed deals it */
    function shopRow(seed, x0, x1, zf, f, base, plan) {
      const R = rng(seed), units = [];
      let x = x0, prev = null;
      while (x < x1 - 1.0) {
        const w = Math.min(x1 - x, 3.9 + R() * 0.7), pair = prev && R() < 0.33;
        const o = pair ? Object.assign({}, prev) : { paint: (R() * PAINTS.length) | 0, storeys: R() < 0.15 ? 3 : R() < 0.75 ? 4 : 5, grille: (R() * 8) | 0 };
        const d = plan && plan(x, x + w), r = R();
        /* (R72, 22 Dec 2026: the street outside the taxi alive: "still not at a cinematic level") more of the row open late: noodle shops, mini marts, a
           pharmacy, a guest house, where before five in six stood shuttered */
        Object.assign(o, d || (r < 0.28 ? { kind: 'shut', sign: R() < 0.55 ? [4, 5, 6, 7, 9, 10, 12, 13, 14, 15][(R() * 10) | 0] : null, lit: false }
                                : r < 0.36 ? { kind: 'gold', sign: R() < 0.6 ? 1 : null, lit: false }
                                : r < 0.55 ? { kind: 'gate', sign: R() < 0.4 ? [5, 7, 10, 12, 15][(R() * 5) | 0] : null, lit: false }
                                : r < 0.74 ? { kind: 'noodle', sign: [2, 13, 14][(R() * 3) | 0], lit: R() < 0.7 }
                                : r < 0.90 ? { kind: 'mart', sign: 3, lit: true }
                                : r < 0.95 ? { kind: 'pharm', sign: 0, lit: true } : { kind: 'lobby', sign: 8, lit: true }));
        o.fixed = !!d; if (!(d && 'awning' in d)) o.awning = R() < 0.42 ? (R() * AWNS.length) | 0 : null;
        o.floors = [null]; for (let s = 1; s < o.storeys; s++) o.floors.push(s < o.storeys - 1 && R() < 0.24 ? 'balc' : R() < 0.35 ? 'twin' : 'win');
        if (!pair) Object.assign(o, frontOf(x, zf));
        units.push([x, x + w, o]); prev = o; x += w;
      }
      /* (R156) THE DEAL READ AGAIN: chance put two mini marts wall to wall and the same board four times in one look. No lit shop of a kind within nine houses of another, no board within six; what must
         change takes a shutter, a gate or a noodle shop by its own place */
      { const seen = [], near = (n, j, v) => seen.slice(-n).some(q => q[j] === v); for (const [a, , o] of units) { const h = wlh(a * 3.3 + zf);
          if (!o.fixed) { if ((o.kind === 'mart' || o.kind === 'pharm' || o.kind === 'lobby') && near(9, 0, o.kind) || o.kind === 'gold' && near(5, 0, 'gold') || o.kind === 'noodle' && near(2, 0, 'noodle')) {
              o.kind = near(2, 0, 'noodle') ? ['shut', 'gate', 'shut'][(h * 3) | 0] : ['shut', 'gate', 'noodle', 'noodle'][(h * 4) | 0]; o.lit = o.kind === 'noodle'; o.sign = o.lit ? 2 : h < 0.4 ? 5 : null; }
            const B = o.kind === 'noodle' ? [2, 13, 14] : o.kind === 'shut' ? [4, 5, 6, 7, 9, 10, 12, 15] : o.kind === 'gate' ? [5, 7, 10, 12, 15] : null;
            if (o.sign != null && B && (near(6, 1, o.sign) || !B.includes(o.sign))) { const c = B.filter(v => !near(6, 1, v)); o.sign = c.length ? c[((h * 997) | 0) % c.length] : null; } }
          seen.push([o.kind, o.sign]); } }
      /* (R156, 23 Dec 2026) NOT ONE KIND OF BUILDING FOR 400 M: SPEC55 (part b_worldr_rows.js) names what else stands in this row and where; it takes the place of the houses that stood there, wall to
         wall with its neighbours (so the street's module and its floor lines hold). WALL55.cols keeps what stands along each row, in order: [from, to, its roof, its paint, its kind, the face] */
      const cols = [], row55 = specsOf(f);
      for (const q of row55) { let i0 = 0; units.forEach(([a], i) => { if (Math.abs(a - (LOB.x + q.c - q.n * 2.125)) < Math.abs(units[i0][0] - (LOB.x + q.c - q.n * 2.125))) i0 = i; });
        if (i0 + q.n > units.length || Math.abs(units[i0][0] - (LOB.x + q.c - q.n * 2.125)) > 3) continue;
        const run = units.slice(i0, i0 + q.n), a = run[0][0], b = run[q.n - 1][1]; for (const U of run) U[2].spec = q; q.at = [a, b]; }
      let last = -9, hung = (seed * 7) % 16;
      units.forEach(([u0, u1, o], i) => { const cx = (u0 + u1) / 2, full = cx - LOB.x > -182 && cx - LOB.x < SHOPH.detail;
        if (o.spec) { if (o.spec.at[0] === u0) { const C = specBuild(o.spec, o.spec.at[0], o.spec.at[1], zf, f, base); cols.push(C); for (const U of units) if (U[2].spec === o.spec) { U[2].noRoof = true; U[2].roofTop = C[2]; } } return; }   // (it brings its own roof)
        cols.push([u0, u1, base + SHOPH.gf + (o.storeys - 1) * SHOPH.st, PAINTS[o.paint], o.kind, zf, f]);
        shopUnit(R, u0, u1, zf, f, base, o, full); if (!full) return;
        const c = { mart: [0.92, 0.97, 1.0], pharm: [0.62, 1.0, 0.80], lobby: [0.75, 0.52, 0.28], noodle: [0.80, 0.62, 0.40] }[o.kind]; if (c) { STREETGLOW.push({ f, x: cx, w: (u1 - u0) / 2 - 0.2, c }); WALL55.shops.push({ f, x: cx, w: (u1 - u0) / 2, c }); }
        /* a hanging sign on two units in three, never two of a kind near each other */
        const h = h1c(i * 3.7 + seed); if (h < 0.66 || i - last > 2) { last = i; hung = (hung + 1 + ((h * 97) | 0) % 4) % 16; hangSign(u0 + (h < 0.33 ? 0.35 : u1 - u0 - 0.35), zf, f, base + SHOPH.gf + 0.15 + (h1c(i * 1.3 + seed) > 0.5 ? 0.9 : 0), hung, h1c(i * 9.1 + seed) < 0.3 ? 0.78 : 1); } });
      rowSides(cols, zf, f); WALL55.cols.push(...cols);
      (SHOPH.rows || (SHOPH.rows = [])).push({ units, zf, f, base });
      return units;
    }
    /* the far side, opposite the porch, as the picture has it: a motorcycle shop's shutter, the mini mart, the gold shop,
       the noodle shop, the pharmacy, a folding gate, the barber's shutter, the guest house, ... */
    const FARPLAN = [['shut', 4, false, 0], ['mart', 3, true, null], ['gold', 1, false, null], ['noodle', 2, true, 2], ['pharm', 0, true, null], ['gate', 7, false, null],
                     ['shut', 5, false, 1], ['lobby', 8, true, 3], ['gold', null, false, null], ['gate', 10, false, null], ['shut', 12, false, 0], ['noodle', 13, true, null]];
    { let fi = 0;
      runX(LOB.x - STLEN, LOB.x + STLEN, (a, b) => { floor(mPave, a, ST.road[1] + 0.2, b, SHOPH.far, GY_DRIVE);      // (from the kerb's edge, as the near side)
        boxW(mKerbRed, (a + b) / 2, (GY_DRIVE + GY_ROAD) / 2, ST.road[1] + 0.1, b - a, GY_DRIVE - GY_ROAD, 0.2, 2 | 16); });
      shopRow(55340, LOB.x - SHOPH.end, LOB.x + SHOPH.end, SHOPH.far, -1, GY_DRIVE, (a, b) => {
        if (b < LOB.x - 26 || a > LOB.x + 26 || fi >= FARPLAN.length) return null;
        const [kind, sign, lit, awning] = FARPLAN[fi++]; return { kind, sign, lit, awning }; });
      /* the hotel's neighbours, either side of its forecourt, their faces on the pavement 3.5 m from the kerb; the first
         one's side wall bare to the forecourt (the hotel stands back behind its porch) */
      const rowE = shopRow(55341, LOB.x + STX.hw, LOB.x + SHOPH.end, SHOPH.near, 1, GY_DRIVE, (a) => Math.abs(a - (LOB.x + 24)) < 2.3 ? { kind: 'mart', sign: 3, lit: true, awning: null } : null);
      const rowW = shopRow(55342, LOB.x - SHOPH.end, LOB.x - STX.hw, SHOPH.near, 1, GY_DRIVE, (a, b) => Math.abs(b - (LOB.x - 26)) < 2.3 ? { kind: 'noodle', sign: 14, lit: true, awning: 2 } : null);
      wallGlowDraw();
      forecourtWalls([[1, rowE[0][2]], [-1, rowW[rowW.length - 1][2]]]);
      for (const [sx, o] of [[1, rowE[0][2]], [-1, rowW[rowW.length - 1][2]]]) {
        const X = LOB.x + sx * STX.hw + sx * 0.01, hh = SHOPH.gf + (o.storeys - 1) * SHOPH.st + (o.par || 0.95) + 0.08, y0 = GY_DRIVE, y1 = GY_DRIVE + hh;
        vquadX(PAINTS[o.paint], X, ST.porch, SHOPH.near + 0.06, y0, y1, -sx);      // (6 cm on, behind the front's own corner: it stops a centimetre behind that, and the street showed through as a line of light)
        const Xo = X - sx * 0.012, pz = ST.porch + 1.0;
        bar(mACBody, [X - sx * 0.08, y0, pz], [X - sx * 0.08, y1 - 0.2, pz], 0.05, 10); drainFoot(X - sx * 0.08, y0, pz, 0.05);
        for (let s = 1; s < o.storeys; s++) { const wy = GY_DRIVE + SHOPH.gf + (s - 1) * SHOPH.st + 1.2, wz = ST.porch + 3.2 + (s % 2) * 1.2;
          const zA = wz - 0.45, zB = wz + 0.45, mt = s % 3 === 1 ? mWinLit : mWinDark, cl = WINCELL(s % 3 === 1 ? 6 : 4);
          if (sx > 0) { quadPart(mt, [Xo, wy, zA], [Xo, wy, zB], [Xo, wy + 0.7, zB], [Xo, wy + 0.7, zA], cl); quadPart(mGrille, [Xo - sx * 0.05, wy - 0.03, zA - 0.03], [Xo - sx * 0.05, wy - 0.03, zB + 0.03], [Xo - sx * 0.05, wy + 0.73, zB + 0.03], [Xo - sx * 0.05, wy + 0.73, zA - 0.03], GRILLE(4)); }
          else { quadPart(mt, [Xo, wy, zB], [Xo, wy, zA], [Xo, wy + 0.7, zA], [Xo, wy + 0.7, zB], cl); quadPart(mGrille, [Xo - sx * 0.05, wy - 0.03, zB + 0.03], [Xo - sx * 0.05, wy - 0.03, zA - 0.03], [Xo - sx * 0.05, wy + 0.73, zA - 0.03], [Xo - sx * 0.05, wy + 0.73, zB + 0.03], GRILLE(4)); }
          boxW(P0side(o), X - sx * 0.05, wy - 0.06, wz, 0.1, 0.08, 1.04, 63); }
        rbox(mACBody, X - sx * 0.2, GY_DRIVE + SHOPH.gf + 0.6, ST.porch + 5.2, 0.28, 0.52, 0.78, 0.02);
        { const ay = GY_DRIVE + SHOPH.gf + 0.6, xf = X - sx * 0.341, za = ST.porch + 5.2 - 0.37, zb = ST.porch + 5.2 + 0.37;
          if (sx > 0) quadPart(mACFront, [xf, ay - 0.24, za], [xf, ay - 0.24, zb], [xf, ay + 0.24, zb], [xf, ay + 0.24, za], [0, 0, 1, 1]);
          else quadPart(mACFront, [xf, ay - 0.24, zb], [xf, ay - 0.24, za], [xf, ay + 0.24, za], [xf, ay + 0.24, zb], [0, 0, 1, 1]);
          for (const bz of [za + 0.07, zb - 0.07]) { bar(mBracket, [X, ay - 0.27, bz], [X - sx * 0.36, ay - 0.27, bz], 0.012, 4); bar(mBracket, [X - sx * 0.34, ay - 0.27, bz], [X, ay - 0.6, bz], 0.01, 4); } }
        for (let q = 0; q < 3; q++) { const za = ST.porch + 0.6 + q * 2.0, zb = za + 1.4, Xs = X - sx * 0.007;      // (7 mm off the wall, 5 behind its windows: in the wall's own plane it flickered)
          if (sx > 0) quadPart(mStreak, [Xs, y0 + 2, za], [Xs, y0 + 2, zb], [Xs, y1 - 0.1, zb], [Xs, y1 - 0.1, za], [0, 0, 1, 1]);
          else quadPart(mStreak, [Xs, y0 + 2, zb], [Xs, y0 + 2, za], [Xs, y1 - 0.1, za], [Xs, y1 - 0.1, zb], [0, 0, 1, 1]); } } }
    /* THE POLES AND THEIR CABLES: a square concrete pole on each kerb every 25 m between the lamps, a crossarm, a
       transformer on every fourth, a coil of spare cable on every other; ten cables sagging pole to pole in a loose bundle,
       and three down from each pole to the houses */
    /* (25 Dec 2026, the same judge: "a grey barrel, a cross-bar and three cables that stop short hang in the sky, with hardly any pole to be seen") A LAMP STANDS HALF WAY TO EACH NEXT POLE: its two faces along the street take their orange, and it is no longer as dark as the sky behind it */
    { const prev = mPole.onBeforeCompile, was = mPole.customProgramCacheKey(); mPole.onBeforeCompile = function (sh, r) { prev.call(this, sh, r); sh.uniforms.uPkN = NIGHT55; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPkN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(0.075, 0.045, 0.022) * uPkN * (0.15 + 0.85 * abs(inverseTransformDirection(normal, viewMatrix).x));'); }; mPole.customProgramCacheKey = () => 'pole55|' + was; }
    { const R = rng(55343);
      for (const [pz, base, fz, side] of [[ST.road[1] + 0.7, GY_DRIVE, SHOPH.far, -1], [ST.drive[1] - 0.6, GY_DRIVE, SHOPH.near, 1]]) {
        const poles = []; for (let px = -SHOPH.end + 25; px < SHOPH.end; px += 25) { if (side > 0 && Math.abs(px) < 20) continue; poles.push(LOB.x + px); }
        /* (R153) SIX POLES WEAR THE REAL TANGLE: Bangkok's poles are known by their cables, and a crossarm, a drum and three rings drawn in code did not say it. A model made his
           way (w55wires: the top four metres of a pole in dozens of cables, coils, a junction box, a transformer, its own crossarm and insulators) stands round the code's pole from
           5 m up, turned so its crossarm lies across the street as the code's did; its own pole (measured: 6 cm and 5 cm off its box's middle) laid on the code's. Those poles
           draw no crossarm, drum or rings of their own. In `gLs`: seen from the rooms too */
        const WIRED = have('w55wires') ? (side < 0 ? [-150, -75, 0, 75] : [-125, 50]) : [];
        poles.forEach((px, i) => {
          const wired = WIRED.includes(Math.round(px - LOB.x));
          boxW(mPole, px, base + 3.0, pz, 0.3, 6.0, 0.3, 63 & ~32); boxW(mPole, px, base + 8.0, pz, 0.24, 4.0, 0.24, 63 & ~32);
          if (!wired) boxW(mPole, px, base + 8.6, pz, 0.12, 0.12, 1.3, 63);
          else place('poleWires' + (side < 0 ? 'F' : 'N') + i, 'w55wires', px + 0.053, base + 5.0, pz - 0.061, Math.PI / 2, { parent: gLs, h: 4.0 });
          boxW(mACBody, px, base + 2.6, pz + side * 0.2, 0.3, 0.42, 0.14, 63);
          if (i % 4 === 1 && !wired) { lathe(mTank, [[0.0, 0], [0.32, 0], [0.32, 1.0], [0.0, 1.05]], px, base + 6.4, pz - side * 0.42, 12); bar(mSteelDark, [px, base + 6.9, pz], [px, base + 6.9, pz - side * 0.42], 0.03, 4); }
          if (i % 2 === 0 && !wired) for (let q = 0; q < 3; q++) { const t = new THREE.TorusGeometry(0.34, 0.016, 4, 18);
            geo(mCable, t, _gm.makeRotationY(0.3 + q * 0.4).setPosition(px + 0.32, base + 5.4 - q * 0.05, pz)); }
          for (let q = 0; q < 3; q++) { const tx = px + (R() - 0.5) * 9, ty = base + 4.6 + R() * 1.6, a = [px, base + 7.0 + R() * 0.6, pz], b = [tx, ty, fz + side * 0.05];
            let prevP = a; for (let s = 1; s <= 6; s++) { const t = s / 6, sag = Math.sin(t * Math.PI) * 0.35; const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag, a[2] + (b[2] - a[2]) * t];
              bar(mCable, prevP, p, 0.01, 4); prevP = p; } }
          const nx = poles[i + 1]; if (nx == null || nx - px > 26) return;
          for (let j = 0; j < 10; j++) { const h0 = base + 6.1 + j * 0.2 + (R() - 0.5) * 0.08, dz = (j % 3 - 1) * 0.07, sag = 0.3 + R() * 0.6, r = 0.01 + R() * 0.01;
            let prevP = [px, h0, pz + dz]; for (let s = 1; s <= 8; s++) { const t = s / 8, p = [px + (nx - px) * t, h0 - Math.sin(t * Math.PI) * sag, pz + dz + Math.sin(t * Math.PI) * 0.06 * (R() - 0.5)];
              bar(mCable, prevP, p, r, 4); prevP = p; } }
        });
      }
      /* the street lamps' light on the far houses' faces (the picture's orange wash from below) */
      /* (R156: that wash was sixteen flat patches hung before the far row; the lamps' light is on both rows' own paint now, WALL55, and falls on their ledges, hoods and fins) */ }
    /* the lines: dashes between each side's two lanes, solid lines along both kerbs and the median */
    { const ly = GY_ROAD + 0.003;
      for (const zz of [(ST.road[0] + STX.medZ[0]) / 2, (STX.medZ[1] + ST.road[1]) / 2]) for (let xx = -333; xx < 333; xx += 9) floor(mLine, LOB.x + xx, zz - 0.07, LOB.x + xx + 3.0, zz + 0.07, ly);
      for (const zz of [ST.road[0] + 0.35, STX.medZ[0] - 0.3, STX.medZ[1] + 0.3, ST.road[1] - 0.35]) runX(LOB.x - STLEN, LOB.x + STLEN, (a, b) => floor(mLine, a, zz - 0.06, b, zz + 0.06, ly)); }
    /* the sodium lamps: a galvanised pole on each kerb every 25 m (between the piers), its arm over the road, the lamp's
       head, its glow; every pool on the road one mesh */
    { const lp = [], lu = [], li = [];
      for (let xx = -187.5; xx <= 187.5; xx += 25) for (const [pz, dz, baseY] of [[ST.road[0] - 0.6, 1, GY_DRIVE], [ST.road[1] + 0.45, -1, GY_DRIVE]]) {
        const x = LOB.x + xx, hz = pz + dz * 2.7;
        lathe(mGalv, [[0.0, 0], [0.13, 0], [0.12, 0.6], [0.075, 8.7], [0.0, 8.75]], x, baseY, pz, 10);
        bar(mGalv, [x, 8.45, pz], [x, 8.95, pz + dz * 0.9], 0.05, 8);
        bar(mGalv, [x, 8.95, pz + dz * 0.9], [x, 9.1, hz], 0.045, 8);
        rbox(mGalv, x, 9.06, hz + dz * 0.15, 0.28, 0.12, 0.62, 0.03);
        boxW(mSodium, x, 8.995, hz + dz * 0.18, 0.2, 0.004, 0.44, 32);
        glow(x, 8.9, hz + dz * 0.18, 4.2, 0xff9440, 0.62, 'street', gL, haloTex); LAMPS55.push([x, 8.9, hz + dz * 0.18]);
        wetSrc(x, 8.9, hz + dz * 0.18, 1.25, 0xffa850, 0.62);
        const k = lp.length / 3, hw = 4.2, cz = hz + dz * 0.6, y = GY_ROAD + 0.008;
        lp.push(x - hw, y, cz + hw, x + hw, y, cz + hw, x + hw, y, cz - hw, x - hw, y, cz - hw); lu.push(0, 0, 1, 0, 1, 1, 0, 1); li.push(k, k + 1, k + 2, k, k + 2, k + 3);
        solidBox(0.4, 1.2, 0.4, x, 0.6, pz); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2)); g.setIndex(li);
      const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xffa860, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = "the street lamps' pools"; q.renderOrder = 2; gL.add(q); pools.push({ q, m, o0: 0.2, look: 'street' });
      { const m2 = m.clone(); mats.push(m2); m2.opacity = 0.40; m2.color.setHex(0xff9a4c); const g2 = g.clone(); owned.push(g2);       // (R153: seen from above the road was black between its lamps: nine metres by six now, twice as strong)
        { const A = g2.attributes.position; for (let i = 0; i < A.count; i += 4) { let x = 0, z = 0; for (let j = 0; j < 4; j++) { x += A.getX(i + j) / 4; z += A.getZ(i + j) / 4; } for (let j = 0; j < 4; j++) { A.setX(i + j, x + (A.getX(i + j) - x) * 2.15); A.setZ(i + j, z + (A.getZ(i + j) - z) * 1.45); } } }
        const q2 = new THREE.Mesh(g2, m2); q2.name = "the street lamps' pools, seen from a room"; q2.renderOrder = 2; q2.visible = false; gLs.add(q2); UPONLY.push(q2); } }
    /* THE HOTEL'S TOWER over the porch: its face drawn here (wTower), its two sides, its roof's parapet and the red sign */
    { const tz = ST.porch - 0.05, x0 = LOB.x - STX.hw, x1 = LOB.x + STX.hw, y0 = 4.4, y1 = STX.top;
      viaduct(); hotelTower(tz, x0, x1, y0, y1); hotelFoot();          // (b_worldh_hotel.js)
      glow(LOB.x, y1 + 1.6, tz + 1.5, 9.0, 0xff4030, 0.22, 'street', gL); }      // (the red word on the crown, its light)
    /* the ground floor either side of the lobby's glass: stone, and the coffee shop's lit window on the left */
    for (const sx of [-1, 1]) { const xa = LOB.x + sx * 6.0, xb = LOB.x + sx * STX.hw, zf = ST.porch;
      solidXZ(Math.min(xa, xb), zf - 0.1, Math.max(xa, xb), zf, 1.2); }      // (its stone, its pilasters, the function room's window: hotelFoot)
    pool((CAFEWIN.x0 + CAFEWIN.x1) / 2, GY_DRIVE + 0.006, ST.porch + 1.4, 4.6, 2.6, 0xffd8a0, 0.07, { parent: gL, look: 'street' });      // (the coffee shop is shut: cafeNight, b_worldh_hotel.js)
    /* THE FRONT'S OWN SHINE, for whoever looks out through it (25 Dec 2026): a pane gives back the lobby behind the lens, the lit cove round its ceiling, the lamps in it, the walls' sconces over the dark boards, by how much glass gives back at that angle; and its cut edge is green. Light added and nothing else, so it needs no order among what is seen through it; from outside there is none of it */
    const FGLASS = { u: { uR: { value: new THREE.Vector4(LOB.x, LB.z0, (LB.x1 - LB.x0) / 2, LB.h) }, uK: { value: new THREE.Vector2(0.10, 0.10) } }, m: null };
    function glassPane(L, z) {
      if (!FGLASS.m) { FGLASS.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: FGLASS.u,
        vertexShader: 'attribute vec2 aE; varying vec3 vW; varying vec2 vE;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vE = aE; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['#include <common>', 'varying vec3 vW; varying vec2 vE; uniform vec4 uR; uniform vec2 uK;',
          'void main() { vec3 v = normalize(vW - cameraPosition); if (v.z < 0.02) discard; float F = 0.05 + 0.95 * pow(1.0 - v.z, 5.0); vec3 r = vec3(v.x, v.y, -v.z), p = vec3(vW.x - uR.x, vW.y, vW.z - uR.y), o;',
          '  float tb = p.z / max(-r.z, 1e-3), ts = ((r.x > 0.0 ? uR.z : -uR.z) - p.x) / (abs(r.x) < 1e-4 ? 1e-4 : r.x), tc = r.y > 1e-3 ? (uR.w - p.y) / r.y : 1e4; vec3 h = p + r * min(tb, min(ts, tc));',
          '  if (tc < tb && tc < ts) { float e = min(uR.z - 0.75 - abs(h.x), h.z - 0.75), l = min(length(vec2(abs(h.x) - 3.0, h.z - 4.0)), min(length(vec2(abs(h.x) - 3.0, h.z - 8.5)), length(vec2(h.x, h.z - 6.0)))); o = e > 0.0 ? vec3(1.0, 0.80, 0.55) * (0.06 + 0.8 * exp(-e / 0.4)) : vec3(0.16, 0.13, 0.10); o += vec3(2.4, 2.1, 1.7) * (1.0 - smoothstep(0.07, 0.12, l)); }',
          '  else { vec2 s = vec2(tb < ts ? abs(h.x) - 2.2 : min(abs(h.z - 3.9), abs(h.z - 7.8)), h.y - 2.12); o = mix(vec3(0.02, 0.008, 0.006), vec3(0.19, 0.15, 0.10), smoothstep(0.93, 0.98, h.y)); if (tb < ts || r.x > 0.0) o += vec3(1.0, 0.78, 0.48) * (0.5 * exp(-dot(s, s) / 0.3) + 1.6 * (1.0 - smoothstep(0.09, 0.14, length(s)))); }',
          '  gl_FragColor = vec4(o * F * uK.x + vec3(0.03, 0.10, 0.07) * uK.y * (1.0 - smoothstep(0.007, 0.014, min(vE.x, vE.y))), 1.0);', '  #include <tonemapping_fragment>', '  #include <colorspace_fragment>', '}'].join('\n') }); mats.push(FGLASS.m); }
      const P = [], E = [], I = []; for (const [x0, x1, y0, y1] of L) { const n = P.length / 3, w = x1 - x0; P.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z); E.push(0, w, w, 0, w, 0, 0, w); I.push(n, n + 1, n + 2, n, n + 2, n + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aE', new THREE.Float32BufferAttribute(E, 2)); g.setIndex(I); owned.push(g); const q = new THREE.Mesh(g, FGLASS.m); q.name = "the shine of the lobby's front"; q.renderOrder = 3; return q; }
    { const L = [[LOB.x - 0.96, LOB.x + 0.96, 2.445, LB.h - 0.09]]; for (const sd of [-1, 1]) for (const [a, b] of [[1.04, 3.475], [3.525, 5.91]]) for (const [y0, y1] of [[0.09, 2.395], [2.445, LB.h - 0.09]]) L.push([LOB.x + Math.min(sd * a, sd * b), LOB.x + Math.max(sd * a, sd * b), y0, y1]); gLin.add(glassPane(L, LB.z1 - 0.004)); }
    /* the porch: its fascia with a brass line, the soffit's lit discs over the pools, the doors' steel frames, the doorman's
       stand, a brass luggage trolley, two palms by the doors */
    { const pz1 = ST.drive[1];
      for (const [px, pz] of [[-3, 6], [3, 6], [-3, 10], [3, 10], [0, 8]]) { lathe(mSodiumWarm, [[0.0, -0.002], [0.11, -0.002], [0.12, 0.0]], LOB.x + px, 3.990, LOB.z + pz, 20);
        lathe(mSteelDark, [[0.12, -0.001], [0.15, -0.001], [0.15, 0.002], [0.12, 0.002]], LOB.x + px, 3.990, LOB.z + pz, 20);
        pool(LOB.x + px, 3.991, LOB.z + pz, 2.4, 2.4, 0xffe0b0, 0.18, { parent: gL, rx: Math.PI / 2, look: 'street' });
        haloOn(glow(LOB.x + px, 3.985, LOB.z + pz, 0.62, 0xfff0d8, 0.45, 'street', gL)); }
      /* (its soffit a painted white under the slab, and the transom over the lobby's glass to the porch's roof: through the gap
         between them the night sky had shown, a band of navy over the doors) */
      vquadZ(mStonePale, ST.porch + 0.004, LOB.x - STX.hw, LOB.x + STX.hw, 3.6, 4.4, 1);
      for (const xx of [-1.0, 1.0]) boxW(mSteelDark, LOB.x + xx, 1.2, ST.porch + 0.02, 0.05, 2.4, 0.05, 63);
      boxW(mSteelDark, LOB.x, 2.42, ST.porch + 0.02, 2.05, 0.05, 0.05, 63);
      /* (R68) THE DOORS' TWO LEAVES, each its glass, its meeting stile and its brass pull, in a group of its own so they slide
         apart as the opening walks him in (lobbyDoors; shut at rest, as they always stood: the stiles and pulls where the
         fixed frame and pulls stood) */
      flush(gLs);
      for (const [g, sd] of [[LOBDOORS.l, -1], [LOBDOORS.r, 1]]) { gL.add(g);
        vquadZ(mGlass, ST.porch + 0.03, LOB.x + Math.min(0, sd * 0.98), LOB.x + Math.max(0, sd * 0.98), 0, 2.4, -1);
        boxW(mSteelDark, LOB.x + sd * 0.025, 1.2, ST.porch + 0.02, 0.05, 2.4, 0.05, 63);
        /* (25 Dec 2026: a leaf is a frame round its glass: its foot, its head, its other stile; its pull stands on two brackets) */
        boxW(mSteelDark, LOB.x + sd * 0.49, 0.05, ST.porch + 0.02, 0.96, 0.10, 0.045, 63); boxW(mSteelDark, LOB.x + sd * 0.49, 2.375, ST.porch + 0.02, 0.96, 0.05, 0.045, 63); boxW(mSteelDark, LOB.x + sd * 0.955, 1.2, ST.porch + 0.02, 0.045, 2.4, 0.046, 63);
        vquadZ(mFrost, ST.porch + 0.03, LOB.x + Math.min(sd * 0.05, sd * 0.93), LOB.x + Math.max(sd * 0.05, sd * 0.93), 1.08, 1.20, -1); g.add(glassPane([[LOB.x + Math.min(sd * 0.05, sd * 0.93), LOB.x + Math.max(sd * 0.05, sd * 0.93), 0.10, 2.35]], ST.porch + 0.024));
        for (const y of [0.92, 1.38]) bar(mBrass, [LOB.x + sd * 0.12, y, ST.porch + 0.06], [LOB.x + sd * 0.046, y, ST.porch + 0.034], 0.008, 6);
        bar(mBrass, [LOB.x + sd * 0.12, 0.8, ST.porch + 0.06], [LOB.x + sd * 0.12, 1.5, ST.porch + 0.06], 0.014, 8);
        flush(g); }
      rbox(mDeskWood, LOB.x + 2.7, GY_DRIVE + 0.55, ST.porch + 1.2, 0.55, 1.1, 0.42, 0.02);
      rbox(mDeskTop, LOB.x + 2.7, GY_DRIVE + 1.12, ST.porch + 1.17, 0.62, 0.04, 0.5, 0.01);
      solidBox(0.6, 1.2, 0.5, LOB.x + 2.7, 0.6, ST.porch + 1.2);
      { const bx = LOB.x - 2.9, bz = ST.porch + 1.3, by = GY_DRIVE;
        trolley(bx, by, bz); porchRamp();
        solidBox(1.1, 1.2, 0.7, bx, 0.6, bz); }
      if (have(WK.plant)) for (const [px, ry, i] of [[-1.75, 1.1, 0], [1.75, 3.9, 1]]) place('porchPalm' + i, WK.plant, LOB.x + px, GY_DRIVE, ST.porch + 0.75, ry, { parent: gL, h: 1.6, solid: [0.5, 0.5, 1.2] });
      if (have(WK.plant)) potShades(gL, GY_DRIVE + 0.006, [[LOB.x - 1.75, ST.porch + 0.75], [LOB.x + 1.75, ST.porch + 0.75]]); }
    /* (build 21) two noodle carts closed up on the pavement past the motorbikes, their serving sides to the pavement */
    if (have('w55foodcart')) for (const [px, ry, i] of [[19.6, Math.PI, 0], [-20.4, Math.PI + 0.12, 1]]) place('streetCart' + i, 'w55foodcart', LOB.x + px, GY_DRIVE, ST.drive[1] - 1.05, ry, { parent: gL, h: 1.85 });
    /* (R72, 22 Dec 2026: the street outside the taxi alive) ALONG THE TAXI'S WAY: noodle carts still open under a bulb, a tin table and plastic stools by each, motorbikes
       nosed in to the kerb between them. A cart's bulb lights the pavement, the wet road and whoever rides past (STREETGLOW) */
    { const mStoolR = M({ color: 0xb4261c, roughness: 0.42, emissive: 0x120302 }), mStoolB = M({ color: 0x1f4f9a, roughness: 0.42, emissive: 0x02060f }), mTin = M({ color: 0xa8acb0, roughness: 0.32, metalness: 0.75, emissive: 0x0a0a0a }), mBulb = B({ color: 0xfff0d0 });
      /* (R153: people sit on some of them now: a stool as high as its own sitter's seat comes to with both feet on the ground, worked out per body and take) */
      const LIFESTOOL = { 1: [0.483, 0.367, 0.412], 2: [0.477, 0.367], 3: [0.477, 0.455, 0.455, 0.421] };
      const stool = (m, x, z, r, H = 0.455) => { const y = GY_DRIVE; boxW(m, x, y + H - 0.01, z, 0.27, 0.02, 0.27, 63); boxW(m, x, y + H - 0.04, z, 0.245, 0.05, 0.245, 15); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(m, [x + a * 0.11, y + H - 0.035, z + b * 0.11], [x + a * 0.155, y, z + b * 0.155], 0.017, 4); };
      const z0 = ST.drive[1] - 1.05, zc = z0 - 0.02, stop = (px, i, dir) => { const x = LOB.x + px; if (have('w55foodcart')) place('nightCart' + i, 'w55foodcart', x, GY_DRIVE, zc, Math.PI + (i % 2 ? 0.1 : -0.07), { parent: gL, h: 1.85 });
        lathe(mBulb, [[0, 0], [0.026, 0.012], [0.034, 0.045], [0.022, 0.08], [0, 0.09]], x - 0.1, GY_DRIVE + 1.60, zc + 0.12, 8); glow(x - 0.1, GY_DRIVE + 1.62, zc + 0.1, 1.5, 0xffdca0, 0.85, 'street', gL); glow(x - 0.1, GY_DRIVE + 1.62, zc + 0.1, 5.0, 0xffb060, 0.16, 'street', gL);
        pool(x, GY_DRIVE + 0.008, zc, 4.4, 3.4, 0xffc070, 0.55, { parent: gL, look: 'street' }); wetSrc(x, GY_DRIVE + 1.6, z0 + 0.6, 1.0, 0xffce8a, 0.6); STREETGLOW.push({ f: 1, x, w: 0.9, c: [1.0, 0.66, 0.34] }); BULB55.push([x - 0.1, GY_DRIVE + 1.64, zc + 0.12]);      // (25 Dec 2026, a judge: "the stallholder's hand goes into the cart": his take's fingers end 53 to 59 cm before him, measured on all four, and he stood 39 from its glass case. He is 14 cm nearer the kerb and the cart 2 nearer the shops: the glass is 59 to 61 before them, where the hand ends; 22 was too far, "he reaches out to empty air")
        const tx = x + dir * 1.95, tz = z0 - 0.45; boxW(mTin, tx, GY_DRIVE + 0.72, tz, 0.86, 0.025, 0.58, 63); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(mTin, [tx + a * 0.38, GY_DRIVE + 0.71, tz + b * 0.24], [tx - a * 0.36, GY_DRIVE, tz + b * 0.24], 0.012, 5);
        [[-0.2, -0.62, 0], [0.32, -0.66, 1], [0.62, 0.16, 0], [-0.18, 0.62, 0]].forEach(([a, b, c], k) => stool((k + i) % 3 === 1 ? mStoolB : mStoolR, tx + a, tz + b, 0, (LIFESTOOL[i] || [])[k])); boxW(mTin, tx - 0.2, GY_DRIVE + 0.775, tz + 0.05, 0.10, 0.09, 0.10, 63); boxW(mStoolR, tx + 0.02, GY_DRIVE + 0.785, tz + 0.1, 0.045, 0.11, 0.045, 63); };
      stop(-144.2, 0, 1); stop(-109.5, 1, -1); stop(-71.0, 2, 1); stop(-47.5, 3, -1);
      if (have('e4moto')) [[-152.6, 0.35], [-151.7, 0.28], [-150.6, 0.42], [-127.0, 0.3], [-126.0, 0.38], [-93.0, 0.33], [-92.1, 0.24], [-60.0, 0.4], [-59.0, 0.31]].forEach(([px, a], i) => place('kerbMoto' + i, 'e4moto', LOB.x + px, GY_DRIVE, ST.drive[1] - 1.35, a, { parent: gL, h: 1.17 })); }
    /* (R153, 23 Dec 2026: "The streets is still too empty looking, both on ground and the top down view, the buildings are too basic looking, come on do better?") THE STREET FILLED,
       its first wave: what a Bangkok main road near midnight has that this one lacked, each a real model made his way (a checked picture on white, Meshy, Meshy's own lighter remesh:
       props/PROMPTS.txt 18; two levels a file, the far one drawn while the thing is small on screen). All of it hangs in `gLs`, the street that is also drawn below the rooms, so
       it is there from above too, where its umbrellas, roofs and tarpaulin are what a street looks like. PLACED BY THE STREET'S OWN TABLE of what stands where (the lamps every 25 m,
       the poles between them, the bins, hydrants and cabinets on the kerb lines, the carts and their tables, the six people and the two who walk: the young man 1.8 m in from the far
       kerb from x -150 to -70, the young woman 2.4 m in from x 45 to -15; the cab's own lens 0.64 m off the near kerb; the taxi's way out of the porch, in its lane from x 15.6):
       every stall stands in the middle of a gap between a lamp and a pole, 6 m from each, none on a walker's line, its body a solid.
         stalls open under an umbrella and a bulb: three on the far pavement, their fronts to the road, two on the near pavement between the noodle carts, one past the porch;
         a motorbike taxis' stand against the shop fronts past the porch, three motorbikes nosed to the kerb before it, two tuk-tuks waiting at the kerb beside them;
         rubbish put out for the night at five poles' feet */
    { const zFar = ST.road[1], zNear = ST.drive[1], bulb = (x, y, z) => { glow(x, y, z, 1.4, 0xffdca0, 0.8, 'street', gL); glow(x, y, z, 4.6, 0xffb060, 0.14, 'street', gL); };
      const stall = (name, key, h, px, z, ry, dzBulb) => { if (!have(key)) return; const x = LOB.x + px;
        place(name, key, x, GY_DRIVE, z, ry, { parent: gLs, h }); solidBox(1.5, 1.2, 1.0, x, GY_DRIVE + 0.6, z, ry);
        bulb(x, GY_DRIVE + 1.72, z + dzBulb); BULB55.push([x, GY_DRIVE + 1.72, z + dzBulb]); pool(x, GY_DRIVE + 0.008, z + dzBulb, 4.6, 3.6, 0xffc070, 0.5, { parent: gL, look: 'street' }); wetSrc(x, GY_DRIVE + 1.7, z + dzBulb * 2, 0.9, 0xffce8a, 0.45); };
      [[-168.7, 0.05], [-43.7, -0.06], [56.2, 0.04]].forEach(([px, a], i) => stall('grillFar' + i, 'w55grill', 2.55, px, zFar + 1.0, Math.PI + a, -0.25));
      [[6.2, -0.05], [68.7, 0.06]].forEach(([px, a], i) => stall('fruitFar' + i, 'w55fruit', 2.45, px, zFar + 1.0, Math.PI + a, -0.25));
      stall('grillNear', 'w55grill', 2.55, -83.5, zNear - 1.3, 0.04, 0.25); stall('fruitNear0', 'w55fruit', 2.45, -31.0, zNear - 1.3, -0.05, 0.25); stall('fruitNear1', 'w55fruit', 2.45, 43.7, zNear - 1.3, 0.05, 0.25);
      if (have('w55mstand')) { place('motoStand', 'w55mstand', LOB.x + 31.0, GY_DRIVE, SHOPH.near + 0.78, 0, { parent: gLs, h: 2.6 }); solidBox(3.4, 2.4, 1.4, LOB.x + 31.0, GY_DRIVE + 1.2, SHOPH.near + 0.78); }
      if (have('e4moto')) [[28.6, -0.42], [29.5, -0.35], [33.4, -0.46]].forEach(([px, a], i) => place('standMoto' + i, 'e4moto', LOB.x + px, GY_DRIVE, zNear - 1.05, a, { parent: gL, h: 1.17 }));
      if (have('w55tuk')) [[23.2, 0.03], [42.0, -0.02]].forEach(([px, a], i) => { place('kerbTuk' + i, 'w55tuk', LOB.x + px, GY_ROAD, zNear + 0.6, Math.PI + a, { parent: gLs, h: 1.85, near: true }); solidBox(2.85, 1.7, 1.06, LOB.x + px, GY_ROAD + 0.85, zNear + 0.6); });
      if (have('w55trash')) [[51.9, zNear - 1.2, 0.4], [76.8, zNear - 1.2, 2.3], [48.2, zFar + 1.15, 1.1], [-173.2, zFar + 1.2, 3.7], [101.8, zFar + 1.15, 5.2]].forEach(([px, z, a], i) => place('kerbTrash' + i, 'w55trash', LOB.x + px, GY_DRIVE, z, a, { parent: gLs, h: 1.0 })); }
    /* (build 21) the taxi under the porch, its nose to +x as it pulls in (the films show it: WORLD.taxi; hidden in play) */
    const taxiG = new THREE.Group(); taxiG.name = 'the taxi at the porch (the films\' own)'; taxiG.visible = false; gL.add(taxiG);
    /* (M7) the model at the group's own origin and the group placed, so the opening drives it in off the road (taxiAt) */
    if (have('w55taxi')) place('streetTaxi', 'w55taxi', 0, 0, 0, Math.PI, { parent: taxiG, h: 1.762, done: (m) => { taxiDress(m, taxiG); if (ctx.props) ctx.props.roll(m, 'w55taxi'); } });
    /* (R85, 22 Dec 2026, its first wide pictures: under the porch's lamps it stood on nothing) the dark under it, deepest between its wheels */
    { const [sc, sx] = wCanvas(256, 128); sx.shadowColor = 'rgba(0,0,0,1)'; sx.shadowOffsetX = 600; for (const [bl, x0, y0, w, h, a] of [[26, 30, 26, 196, 76, 0.75], [12, 38, 30, 180, 68, 0.7]]) { sx.shadowBlur = bl; sx.globalAlpha = a; sx.fillStyle = '#000'; sx.fillRect(x0 - 600, y0, w, h); }
      const g = new THREE.PlaneGeometry(5.4, 2.5); owned.push(g); const q = new THREE.Mesh(g, B({ map: tex(done(THREE, sc, false)), transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); q.rotation.x = -Math.PI / 2; q.position.y = 0.012; q.renderOrder = 3; q.name = 'the dark under the taxi'; taxiG.add(q); }      // (25 Dec 2026: drawn after the wet road's picture and its streaks, which are laid on in light: under them it had darkened nothing they lit)
    /* (R72, 22 Dec 2026) its number plate over the model's own, which came out of the generator as marks that are no letters: the film's first shot is a metre from it */
    { const g = new THREE.PlaneGeometry(0.408, 0.162); { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i)); } owned.push(g); const m = M({ roughness: 0.45, emissive: 0x3a3a3a }); m.visible = false; const q = new THREE.Mesh(g, m); q.position.set(-2.214, 0.856, 0); q.rotation.order = 'YXZ'; q.rotation.set(-0.165, -Math.PI / 2, 0); q.name = 'the taxi\'s number plate'; taxiG.add(q);
      /* (and on its nose, where the model's was a blank white board: the same plate, upright, a hair proud of it. Both places read from the model's own file: where its paint is a plate's) */
      const q2 = new THREE.Mesh(g, m); q2.position.set(2.301, 0.476, 0); q2.scale.y = 1.17; q2.rotation.y = Math.PI / 2; q2.name = 'the taxi\'s number plate, its nose'; taxiG.add(q2);
      if (have('w55plate')) loadImageTexture('w55plate', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.map = t; m.emissiveMap = t; m.visible = true; m.needsUpdate = true; }).catch(() => {}); else waiting.add('w55plate'); }
    const TAXI_REST = { x: LOB.x + 0.5, z: LOB.z + 8.2, y: GY_DRIVE };
    taxiG.position.set(TAXI_REST.x, TAXI_REST.y, TAXI_REST.z);
    /* (R89, 22 Dec 2026: "see where can be creatively improved") WHAT THEY CAME WITH: her pink suitcase, the one on her rack later and the one her heel finds, its handle
       drawn up; his backpack. `caseRoll(grip, ry, y0)`: pulled by its handle's grip, leaning into the way she goes, on its two wheels; `caseStand(x, z, ry, y0)`: stood on
       its four; `packAt(p, q)`: his bag where his back is; null hides either. The models are the rooms' own (WK) */
    /* (R113, 22 Dec 2026: "the luggage is not even built properly, the handle does not even connect to it") Two faults, both mine: everything still waiting to be drawn when it
       was built (the porter's trolley, the doorman's stand, the noodle stalls' stools and tables) was drawn INTO her case, and hid and swung with it: flushed to the street first now;
       and the case was moved to turn on its wheels while its handle, a frozen mesh, never moved with it. Now one frame (`m`) holds the model and the handle as they stand, and the frame
       is moved. The handle a real cabin case's: a housing let into the shell's top, two tubes each of two lengths drawn out of it through their collars, a moulded grip with its button.
       WY, WZ the axle of the two wheels it rolls on; GY, GZ the grip's middle; all in the model's own metres */
    flush(gLs);
    const CASE55 = { g: new THREE.Group(), t: new THREE.Group(), m: new THREE.Group(), WY: 0.025, WZ: 0.096, GY: 0.984, GZ: 0.080 }, PACK55 = new THREE.Group();
    CASE55.g.name = 'her suitcase on the way in'; PACK55.name = 'his backpack on his back (only where the worn one never landed: c_cast.js WORN55)'; CASE55.g.visible = PACK55.visible = false; CASE55.g.add(CASE55.t); CASE55.t.add(CASE55.m); CASE55.m.position.set(0, -CASE55.WY, -CASE55.WZ); world.add(CASE55.g, PACK55);
    if (have(WK.case)) { place('caseOnTheWay', WK.case, 0, 0, 0, 0, { parent: CASE55.m, h: 0.58 });
      const z = CASE55.GZ, blk = M({ color: 0x17181b, roughness: 0.5, emissive: 0x030304 }), alu = M({ color: 0xaeb2b7, roughness: 0.38, metalness: 0.35, emissive: 0x0c0d0e }), btn = M({ color: 0x5a5d62, roughness: 0.45 });
      rbox(blk, 0, 0.5385, z, 0.196, 0.022, 0.038, 0.006);
      for (const x of [-0.066, 0.066]) { rbox(blk, x, 0.553, z, 0.030, 0.014, 0.024, 0.004); rbox(alu, x, 0.640, z, 0.0170, 0.180, 0.0110, 0.0025); rbox(blk, x, 0.734, z, 0.0205, 0.018, 0.0145, 0.003);
        rbox(alu, x, 0.850, z, 0.0125, 0.230, 0.0080, 0.002); rbox(blk, x, 0.962, z, 0.022, 0.030, 0.020, 0.005); }
      rbox(blk, 0, CASE55.GY, z, 0.170, 0.030, 0.027, 0.011); rbox(btn, 0, CASE55.GY + 0.0165, z, 0.034, 0.005, 0.014, 0.002); flush(CASE55.m); }
    /* (its paint, as every bag of his wears it, is what the one he wears is dressed in: `packPaint(f)` calls f with it once it has landed) */
    let packMat = null; const packAsk = []; const packPaint = (f) => { if (packMat) f(packMat); else packAsk.push(f); };
    if (have(WK.bag)) place('packOnHisBack', WK.bag, 0, 0, 0, Math.PI, { parent: PACK55, h: 0.46, done: (m) => { m.traverse(q => { if (q.isMesh && !packMat) packMat = q.material; }); if (packMat) for (const f of packAsk.splice(0)) f(packMat); } });
    /* (24 Dec 2026, H-REVIEW: in the hotel's own shot she stood with it at her left, and the picture she set off in it stood at her right, 94 cm away: live from build 155) TAKEN UP, never swapped: `q` where it stands (as caseStand has it), `k` how far it has been drawn from there to her hand */
    function caseRoll(grip, ry, y0 = 0, q = null, k = 1) { const C = CASE55; if (!grip) { C.g.visible = false; return; }
      const gy = C.GY - C.WY, gz = C.GZ - C.WZ, L = Math.hypot(gy, gz), h = Math.max(0.35, Math.min(L * 0.9995, grip.y - y0 - C.WY)), d = Math.sqrt(Math.max(0, L * L - h * h));
      C.g.visible = true; C.g.position.set(grip.x - Math.sin(ry) * d, y0 + C.WY, grip.z - Math.cos(ry) * d); C.g.rotation.y = ry; C.t.rotation.x = Math.acos(h / L) - Math.atan2(gz, gy);
      if (q && k < 1) { const p = C.g.position.clone(), lean = C.t.rotation.x; caseStand(q[0], q[1], q[2], q[3]); C.g.position.lerp(p, k); C.g.rotation.y = q[2] + Math.atan2(Math.sin(ry - q[2]), Math.cos(ry - q[2])) * k; C.t.rotation.x = lean * k; } caseShade(); }
    function caseStand(x, z, ry, y0 = 0) { const C = CASE55; C.g.visible = true; C.g.position.set(x + Math.sin(ry) * C.WZ, y0 + C.WY, z + Math.cos(ry) * C.WZ); C.g.rotation.y = ry; C.t.rotation.x = 0; caseShade(); }
    /* (26 Dec 2026, one look over every shot at full size: it stood in the lobby and on the corridor's carpet with nothing under it, and floated) ITS OWN SHADE ON THE GROUND, as everybody's feet have theirs: under its middle, and as it is tipped to be pulled, the body leaning over its wheels and lifting off the floor, further forward, longer and thinner */
    const CASESH = (() => { if (!have(WK.case)) return null; const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g); const q = new THREE.Mesh(g, B({ map: tex(done(THREE, wSoftShade(), false)), transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 })); q.name = 'the shade under her suitcase'; CASE55.g.add(q); return q; })();
    function caseShade() { if (!CASESH) return; const a = CASE55.t.rotation.x, up = Math.min(1, Math.abs(a) / 0.7); CASESH.position.set(0, 0.004 - CASE55.WY, 0.30 * Math.sin(a) - CASE55.WZ * Math.cos(a)); CASESH.scale.set(0.52, 1, 0.36 + 0.16 * up); CASESH.material.opacity = 0.62 - 0.22 * up; }
    function packAt(p, q) { PACK55.visible = !!p; if (p) { PACK55.position.copy(p); PACK55.quaternion.copy(q); } }
    /* where the taxi stands: x, z, its heading th (0 along +x, its nose), y its wheels' ground; null hides it */
    /* (R33, the AAA pass's A4) its lamps lit as it comes in off the wet road: the heads at its nose (+x of its group), the
       tails at its back, brighter as it brakes to its stop (taxiAt's `brake`), its beam on the road ahead of it; the four laid
       in the wet road (WET.taxi) */
    const TAXILAMP = { u: { value: new THREE.Vector2(1, 0) }, head: 2.22, tail: -2.27, side: 0.66, hy: 0.72, ty: 0.88 };
    const mTaxiHead = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.4, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTaxiTail = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.8, sizeAttenuation: true, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTaxiBeam = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mTaxiHead, mTaxiTail, mTaxiBeam);
    { const pts = (x, y, mat) => { const gl = new THREE.BufferGeometry(); owned.push(gl);
        gl.setAttribute('position', new THREE.Float32BufferAttribute([x, y, -TAXILAMP.side, x, y, TAXILAMP.side], 3));
        const q = new THREE.Points(gl, mat); q.frustumCulled = false; taxiG.add(q); };
      pts(TAXILAMP.head, TAXILAMP.hy, mTaxiHead); pts(TAXILAMP.tail, TAXILAMP.ty, mTaxiTail);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 2.6), mTaxiBeam); owned.push(beam.geometry);
      beam.rotation.x = -Math.PI / 2; beam.position.set(TAXILAMP.head + 3.4, 0.03, 0); beam.renderOrder = 2; taxiG.add(beam); }
    function taxiAt(x, z, th, y, brake) {
      WET.taxi.length = 0;
      if (x == null) { taxiG.visible = false; return; }
      taxiG.visible = true; taxiG.position.set(x, y != null ? y : GY_ROAD, z); taxiG.rotation.y = -(th || 0);
      const b = Math.max(0, Math.min(1, brake || 0)), c = Math.cos(th || 0), sn = Math.sin(th || 0), y0 = y != null ? y : GY_ROAD;
      TAXILAMP.b = b; TAXILAMP.f = [c, sn]; TAXILAMP.u.value.set(c, sn); TAXILAMP.at = [x, z];
      mTaxiTail.size = 0.8 + 0.45 * b;
      for (const sd of [-TAXILAMP.side, TAXILAMP.side]) {
        const at = (lx) => [x + lx * c - sd * sn, z + lx * sn + sd * c];
        const [hx, hz] = at(TAXILAMP.head), [tx, tz] = at(TAXILAMP.tail);
        WET.taxi.push({ x: hx, y: y0 + TAXILAMP.hy, z: hz, w: 0.5, c: 0xfff0dc, k: 0.85, f: [c, sn], own: true });
        WET.taxi.push({ x: tx, y: y0 + TAXILAMP.ty, z: tz, w: 0.38, c: 0xff3020, k: 0.45 + 0.4 * b, f: [-c, -sn], own: true }); }
    }
    /* motorbikes parked on the near pavement past the porch (e4c1's, declared: WORLD_REUSE) */
    if (have('e4moto')) /* (R87: the three that stood left of the porch were in the way of a taxi turning in clear of its columns: now with the fourth, right of it) */ for (const [px, ry, i] of [[17.4, -0.44, 0], [18.7, -0.36, 1], [20.0, -0.48, 2], [16.2, -0.4, 3]]) place('streetMoto' + i, 'e4moto', LOB.x + px, GY_DRIVE, ST.drive[1] - 1.2, ry, { parent: gL, h: 1.05 });
    /* (R125, 23 Dec 2026: "the entire street needs to be completely built out even more, right now it is still heavily lacking in details") THE STREET'S SMALL
       THINGS, read against what a Bangkok main road under the railway has: each pier's foot banded black and white as the kerbs are, a rain pipe down two of its
       faces; a steel fence down the median beside the piers (it stops people crossing under the railway), open at the two crossings; the crossings' stripes
       and their stop lines; an arrow in every lane; and on the kerbs, between the lamp posts and the poles, well clear of the porch's drive, the carts and
       wherever anyone stands or walks: wheeled bins, red fire hydrants, grey cable cabinets on their plinths. Each of those
       a solid, so the motion check reads a body or the cab in one. Traffic keeps left: the hotel's side runs toward +x */
    { const mHyd = M({ color: 0xa81e16, roughness: 0.5 }), mCab = M({ color: 0x858b90, roughness: 0.5, metalness: 0.35 });
      const my = GY_ROAD + 0.18, ly = GY_ROAD + 0.0035, XING55 = [34, -58], fz = ST.rail + 1.55;
      for (let px = -200; px <= 200; px += 25) { const x = LOB.x + px;
        boxW(mKerbPaint, x, my + 0.45, ST.rail, 1.86, 0.9, 1.86, 15);
        for (const sx of [-1, 1]) { const pz = ST.rail - 0.45 * sx;
          bar(mGalv, [x + sx * 0.96, 8.2, pz], [x + sx * 0.96, my + 0.3, pz], 0.055, 8); bar(mGalv, [x + sx * 0.96, 8.2, pz], [x + sx * 1.2, 9.2, pz], 0.055, 8); bar(mGalv, [x + sx * 1.2, 9.2, pz], [x + sx * 1.2, 10.0, pz], 0.055, 8); bar(mGalv, [x + sx * 0.96, my + 0.3, pz], [x + sx * 1.22, my + 0.05, pz], 0.055, 8); } }
      /* the median's fence: a post every 2.5 m, two rails; open 3 m either side of a crossing's middle */
      { const runs = []; let a = LOB.x - 200;
        for (const c of XING55.map(c => LOB.x + c).sort((p, q) => p - q)) { runs.push([a, c - 3.0]); a = c + 3.0; } runs.push([a, LOB.x + 200]);
        for (const [ra, rb] of runs) { const n = Math.max(1, Math.round((rb - ra) / 2.5));
          for (let i = 0; i <= n; i++) { const fx = ra + (rb - ra) * i / n; bar(mGalv, [fx, my, fz], [fx, my + 1.05, fz], 0.028, 6); }
          for (const fy of [my + 0.55, my + 1.0]) bar(mGalv, [ra, fy, fz], [rb, fy, fz], 0.022, 6); } }
      /* the crossings: stripes along the traffic's way across each side's two lanes, a stop line before each */
      for (const c of XING55) { const xc = LOB.x + c;
        for (const [z0, z1, flow] of [[ST.road[0] + 0.55, STX.medZ[0] - 0.45, 1], [STX.medZ[1] + 0.45, ST.road[1] - 0.55, -1]]) {
          for (let z = z0; z + 0.5 <= z1 + 0.001; z += 1.0) floor(mLine, xc - 1.6, z, xc + 1.6, z + 0.5, ly);
          floor(mLine, xc - flow * 3.6 - 0.15, z0, xc - flow * 3.6 + 0.15, z1, ly); } }
      /* an arrow in every lane, every 45 m, pointing the lane's way (its head three steps) */
      { const arrow = (x, zc, dir) => { const A = (p, q, hw) => floor(mLine, Math.min(x + dir * p, x + dir * q), zc - hw, Math.max(x + dir * p, x + dir * q), zc + hw, ly);
          A(0, 1.9, 0.075); A(1.9, 2.2, 0.30); A(2.2, 2.5, 0.20); A(2.5, 2.8, 0.10); };
        for (let ax = -180; ax <= 180; ax += 45) { if (XING55.some(c => Math.abs(c - ax) < 9)) continue;
          for (const [za, zb, dir] of [[ST.road[0], STX.medZ[0], 1], [STX.medZ[1], ST.road[1], -1]]) for (const k of [0.25, 0.75]) arrow(LOB.x + ax, za + (zb - za) * k, dir); } }
      roadThings(XING55);
      /* the kerbs' things. Far kerb (the lamp posts' line): anywhere but where the uncle stands looking for a taxi; near kerb: only east of the drive and the
         parked motorbikes (the cab turns in across the kerb west of the porch, the carts and their tables stand west of that) */
      const zF = ST.road[1] + 0.55, zN = ST.drive[1] - 0.55;
      /* the bins: episode 5 chapter 2's wheeled bin (a real model, WORLD_REUSE), its front to the pavement. A box in two colours stood here first and, from
         beside it, read as a block of colour (v25.2) */
      let nBin = 0; const bin = (x, z, ry) => { if (have('w55bin')) place('kerbBin' + (nBin++), 'w55bin', x, GY_DRIVE, z, ry, { parent: gL, h: 1.07 }); solidBox(0.62, 1.1, 0.78, x, GY_DRIVE + 0.55, z); };
      const hyd = (x, z) => { lathe(mHyd, [[0.0, 0], [0.11, 0], [0.11, 0.05], [0.085, 0.08], [0.085, 0.55], [0.11, 0.6], [0.09, 0.72], [0.03, 0.78], [0.0, 0.78]], x, GY_DRIVE, z, 12);
        bar(mHyd, [x - 0.17, GY_DRIVE + 0.42, z], [x + 0.17, GY_DRIVE + 0.42, z], 0.04, 8); solidBox(0.36, 0.8, 0.24, x, GY_DRIVE + 0.4, z); };
      const cab = (x, z) => { boxW(mConcrete, x, GY_DRIVE + 0.05, z, 1.0, 0.1, 0.48, 63 & ~32); rbox(mCab, x, GY_DRIVE + 0.75, z, 0.9, 1.3, 0.38, 0.03);
        for (const dx of [-0.2, 0.2]) boxW(mSteelDark, x + dx, GY_DRIVE + 1.2, z, 0.26, 0.1, 0.39, 63); solidBox(1.0, 1.4, 0.48, x, GY_DRIVE + 0.7, z); };
      for (const [x, t] of [[-131, 0.1], [-68, -0.12], [-31, 0.06], [31, -0.08], [81, 0.14], [131, -0.05]]) bin(LOB.x + x, zF + 0.1, t);
      for (const x of [-156, -106, 44, 144]) hyd(LOB.x + x, zF);
      for (const x of [-194, -81, 19, 119]) cab(LOB.x + x, zF);
      for (const [x, t] of [[56, 0.07], [106, -0.1]]) bin(LOB.x + x, zN - 0.1, Math.PI + t);
      for (const x of [69, 169]) hyd(LOB.x + x, zN);
      for (const x of [94, 144]) cab(LOB.x + x, zN); }
    flush(gLs);
    /* (R33, the AAA pass's A4) THE WET ROAD'S STREAKS: one card a light, on the line from the lens to under the light, as a
       wet road at night shows a light: brightest where the road would mirror it (e/(e+h) of the way out, e the lens's height
       over the road and h the light's, so a street lamp's lies near the lens and a car's lamp near the car), and running on
       from there to under the light, a little back toward the lens too; broken across by the road's ripples (the picture
       drawn here), brighter in its shallow puddles (a second picture, laid by the world's own x and z), never off the
       asphalt (a card's every point tested against the road's two carriageways). Each frame from where the lens stands,
       only while the street is drawn (wetTick). (Build 129's first cut ran each streak only from under the light a fixed
       length toward the lens: from a lens 1.75 m over the road the lamps' lay as short dim smudges by their poles) */
    { const [c, x] = wCanvas(64, 256), img = x.createImageData(64, 256), r = rng(55400);
      const band = new Float32Array(256); for (let j = 0; j < 256; j++) band[j] = 0.45 + 0.55 * r();
      const sm = new Float32Array(256); for (let j = 0; j < 256; j++) sm[j] = (band[Math.max(0, j - 1)] + 2 * band[j] + band[Math.min(255, j + 1)]) / 4;
      for (let j = 0; j < 256; j++) { const sAlong = j / 255;                            // 0 at the lens's end (the picture's top), 1 under the light
        /* (build 129's measure: a tall lamp's mirror point lies 3 to 6 m from a lens 1.75 m over the road, under the foot of the
           picture, and a profile falling fast after it left only its dim tail in sight. Wet asphalt shows a light as a pillar:
           even from near the mirror point to near the light's foot, then fading) */
        const b = Math.min(1, sAlong / 0.06) * (sAlong < 0.45 ? 1 : 1 - 0.65 * Math.pow((sAlong - 0.45) / 0.55, 1.2));
        for (let i = 0; i < 64; i++) { const u = (i + 0.5) / 64 - 0.5, a = Math.exp(-(u / 0.24) * (u / 0.24)), q = (j * 64 + i) * 4;
          const v = Math.max(0, Math.min(1, a * b * sm[j] * (0.85 + 0.15 * r())));
          img.data[q] = 255; img.data[q + 1] = 255; img.data[q + 2] = 255; img.data[q + 3] = Math.round(v * 255); } }
      x.putImageData(img, 0, 0);
      const [pc, px] = wCanvas(128, 128), pr = rng(55401); px.fillStyle = '#000'; px.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 26; i++) { const cx = pr() * 128, cy = pr() * 128, rr = 6 + pr() * 20;
        for (const [ox, oy] of [[0, 0], [128, 0], [-128, 0], [0, 128], [0, -128]]) { const g = px.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rr);
          g.addColorStop(0, `rgba(255,255,255,${0.55 + pr() * 0.45})`); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          px.fillStyle = g; px.fillRect(cx + ox - rr, cy + oy - rr, rr * 2, rr * 2); } }
      const pud = tex(done(THREE, pc, false)); pud.wrapS = pud.wrapT = THREE.RepeatWrapping; pud.colorSpace = THREE.NoColorSpace; matProxy.keepPuddles = pud;
      const m = new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, premultipliedAlpha: true });
      /* (FRAMES, 23 Dec 2026: they were summed. From a lens low over the road, looking along it, a row of thirty signs lies on one line: thirty dim streaks made one sheet of pure white
         beside the car ahead. A point of a wet road shows the one light that is mirrored in it: the brightest of what lies over it is kept, so nothing piles up) */
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const zr = new THREE.Vector4(ST.road[0] + 0.25, STX.medZ[0] - 0.05, STX.medZ[1] + 0.05, ST.road[1] - 0.25);
      /* (25 Dec 2026, a judge of the street at night: "the taxi does not sit on the road": the shops' gold lay on the asphalt between its wheels, as if no car stood there) WHAT STANDS BETWEEN A LIGHT AND THE LENS HIDES IT IN THE WET TOO: from the point of the road where the light's own line down
         to it just clears the car's roof, to the car's far side, its streak is out (wetHide works out from where to where, and how much of the streak's width the car covers; they ride in the card's own matrix, in the column a flat card has no use for) */
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uWetZ = { value: zr }; sh.uniforms.uPud = { value: pud };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWetXZ; varying vec4 vWetB;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\n{ vec4 wq = vec4(transformed, 1.0); vWetB = vec4(0.0);\n#ifdef USE_INSTANCING\n vWetB = vec4(instanceMatrix[1].xyz, position.z + 0.5); wq = vec4((instanceMatrix * vec4(position.x, 0.0, position.z, 1.0)).xyz, 1.0);\n#endif\n vWetXZ = (modelMatrix * wq).xz; }');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWetXZ; varying vec4 vWetB;\nuniform vec4 uWetZ;\nuniform sampler2D uPud;')
          .replace('void main() {', 'void main() {\n if (vWetXZ.y < uWetZ.x || vWetXZ.y > uWetZ.w || (vWetXZ.y > uWetZ.y && vWetXZ.y < uWetZ.z)) discard;')
          .replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= (0.5 + 1.1 * texture2D(uPud, vWetXZ * 0.075).r) * (1.0 - vWetB.z * smoothstep(vWetB.x - 0.035, vWetB.x + 0.02, vWetB.w) * (1.0 - smoothstep(vWetB.y - 0.01, vWetB.y + 0.03, vWetB.w)));');
      };
      m.customProgramCacheKey = () => 'wet55';
      const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); owned.push(g);
      const im = new THREE.InstancedMesh(g, m, WET.max); im.name = "the wet road's streaks"; im.frustumCulled = false; im.renderOrder = 2;
      const blk = new THREE.Color(0, 0, 0); for (let i = 0; i < WET.max; i++) im.setColorAt(i, blk);
      im.count = 0; gL.add(im); owned.push(im); WET.mesh = im; }
    const WETCAR = { car: [0.82, 1.42], e4suvfar: [0.92, 1.75], w55bus: [1.25, 3.0], w55tuk: [0.62, 1.8], e4moto: [0.3, 1.1] };      // (half as wide, as high: metres)
    const _wm = new THREE.Matrix4(), _wp = new THREE.Vector3(), _wq = new THREE.Quaternion(), _ws = new THREE.Vector3(), _wy = new THREE.Vector3(0, 1, 0), _wc = new THREE.Color();
    /* THE WET ROAD'S TRUE MIRROR (R72, 22 Dec 2026: the film's first picture, the lens a hand off the asphalt, where the streaks above, made for a lens
       metres up, piled into one white sheet). The street drawn again from under the road (the hotel mirrors' way: the lens reflected in the road's plane, the picture
       clipped there) and laid on it as water lies on asphalt: clear in the puddles, drawn out upright and broken by the stones between them, stronger the flatter it is
       looked along. Only while a film asks (`roadMirror`), at half the picture's size; the streaks come in as the lens rises past a man's height */
    const RMIR = { on: false, k: 0, mesh: null, sz: new THREE.Vector2(), rt: tex(new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType })) };
    { const g = new THREE.PlaneGeometry(400, ST.road[1] - ST.road[0], 20, 1); g.rotateX(-Math.PI / 2); owned.push(g);   // in 20 m lengths, as the road under it (runX)
      const tm = new THREE.Matrix4(), cam = new THREE.PerspectiveCamera(), eye = new THREE.Vector3(), lookP = new THREE.Vector3(), rot = new THREE.Matrix4(), up = new THREE.Vector3(), pl = new THREE.Plane(), clip = new THREE.Vector4(), q = new THREE.Vector4(), N = new THREE.Vector3(0, 1, 0), at = new THREE.Vector3(), corners = [[-200, 0], [200, 0], [200, 1], [-200, 1]].map(([x, k]) => new THREE.Vector3(LOB.x + x, GY_ROAD + 0.009, ST.road[k]));      // (v34.0: its four corners in the world)
      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { tD: { value: RMIR.rt.texture }, uTM: { value: tm }, uK: { value: 1 }, uE: { value: eye } },
        vertexShader: 'uniform mat4 uTM;\nvarying vec4 vU;\nvarying vec3 vW;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vU = uTM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: '#include <common>\nuniform sampler2D tD;\nuniform float uK;\nuniform vec3 uE;\nvarying vec4 vU;\nvarying vec3 vW;\nfloat h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\nfloat vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }\n'
          + 'void main() { vec3 V = uE - vW; float D = length(V); V /= D; float gz = 1.0 - clamp(V.y, 0.0, 1.0), F = 0.045 + 0.955 * pow(gz, 3.6); vec2 p = vW.xz;\n'
          + '  float pud = smoothstep(0.50, 0.66, vn(p * vec2(0.34, 0.62) + 7.3) * 0.62 + vn(p * vec2(1.1, 1.7)) * 0.27 + vn(p * 5.3) * 0.11), nr = 1.0 / (1.0 + D * 0.35);\n'
          + '  vec2 gr = vec2(vn(p * 46.0) + vn(p * 97.0 + 3.1) - 1.0, vn(p * 51.0 + 9.7) + vn(p * 113.0) - 1.0) * nr + (vec2(vn(p * 7.0), vn(p * 7.0 + 4.0)) - 0.5) * 0.35; vec2 uv = vU.xy / vU.w; float rough = mix(1.0, 0.05, pud);\n'
          + '  vec3 c = vec3(0.0); float w = 0.0; float jt = h2(gl_FragCoord.xy * 0.731) - 0.5; for (int i = 0; i < 9; i++) { float s = (float(i) - 4.0 + jt * rough) / 4.0, k = exp(-s * s * 1.6); vec2 o = vec2(gr.x * 0.010 * rough + s * 0.0022 * rough, s * mix(0.012, 0.085, rough) * rough + gr.y * mix(0.0008, 0.022, rough)); c += min(texture2D(tD, clamp(uv + o, 0.002, 0.998)).rgb, vec3(3.0)) * k; w += k; } c /= w;\n'
          + '  float al = mix(0.52, 1.0, pud) * F * 1.25; gl_FragColor = vec4(c * al * uK, 1.0);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}' });
      mats.push(mat); const m = new THREE.Mesh(g, mat); m.name = "the wet road's mirror"; m.position.set(LOB.x, GY_ROAD + 0.009, (ST.road[0] + ST.road[1]) / 2); m.renderOrder = 2; m.visible = false; m.frustumCulled = false; gL.add(m); RMIR.mesh = m;
      const draw = (renderer, sc, camera) => { if (MIR.busy || !camera.isPerspectiveCamera) return; renderer.getDrawingBufferSize(RMIR.sz); const w = Math.max(64, Math.round(RMIR.sz.x * 0.5)), h = Math.max(64, Math.round(RMIR.sz.y * 0.5)); if (RMIR.rt.width !== w || RMIR.rt.height !== h) RMIR.rt.setSize(w, h);
        at.set(0, GY_ROAD, 0); eye.setFromMatrixPosition(camera.matrixWorld); if (eye.y <= GY_ROAD + 0.02) return; rot.extractRotation(camera.matrixWorld); lookP.set(0, 0, -1).applyMatrix4(rot).add(eye); up.set(0, 1, 0).applyMatrix4(rot).reflect(N);
        cam.position.set(eye.x, 2 * GY_ROAD - eye.y, eye.z); cam.up.copy(up); lookP.y = 2 * GY_ROAD - lookP.y; cam.lookAt(lookP); cam.fov = camera.aspect > 1 ? camera.fov : 50; cam.aspect = Math.max(1, camera.aspect); /* (as wide as the lens on a page wider than high, 25 Dec 2026: whoever stood at a desktop's sides had no reflection in the wet road, pplShow; the square holds all an upright phone shows) */ cam.near = camera.near; cam.far = camera.far; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix); cam.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
        tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
        pl.setFromNormalAndCoplanarPoint(N, at); pl.applyMatrix4(cam.matrixWorldInverse); clip.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = cam.projectionMatrix.elements; q.x = (Math.sign(clip.x) + P[8]) / P[0]; q.y = (Math.sign(clip.y) + P[9]) / P[5]; q.z = -1.0; q.w = (1.0 + P[10]) / P[14]; clip.multiplyScalar(2.0 / clip.dot(q)); P[2] = clip.x; P[6] = clip.y; P[10] = clip.z + 1.0 - 0.003; P[14] = clip.w;
        const S = MIR.whole ? null : seenPart(renderer, tm, corners, 0.02, 0.13); RMIR.part = S; if (S === 0) return;      // (v34.0: the road's part of its picture; its own shader draws a light out by 0.122 of the height at the most)
        MIR.busy = true; m.visible = false; const wv = WET.mesh && WET.mesh.visible; if (WET.mesh) WET.mesh.visible = false; const prevT = renderer.getRenderTarget(), au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
        try { renderer.setRenderTarget(RMIR.rt); renderer.state.buffers.depth.setMask(true); if (S) partOn(renderer, RMIR.rt, S); else if (renderer.autoClear === false) renderer.clear(); cam.encSeen = S; placedDraw(renderer, sc, cam); } finally { cam.encSeen = null; RMIR.rt.scissorTest = false; renderer.setRenderTarget(prevT); renderer.shadowMap.autoUpdate = au; m.visible = true; if (WET.mesh) WET.mesh.visible = wv; MIR.busy = false; const vp = camera.viewport; if (vp !== undefined) renderer.state.viewport(vp); } return true; };
      m.onBeforeRender = () => {}; askFirst(m, (r, sc, cam) => { if (draw(r, sc, cam)) { cityPx(r, r.getRenderTarget()); worldTick(cam, r); } }); }      // (all that the street under the road set for its own eye, put back by the same tick that set it for the picture's)
    /* THE MORNING IN THE LOBBY'S FLOOR (MORN55): the glass front as a polished stone gives it back, worked out and not drawn: from each point of the floor the lens's own line, turned up, goes out between the glass's uprights, under the porch's ceiling or onto it, to the row across the road, sun over shade; softer the further it goes, and three times as soft up and down as across, as a polish seen aslant is; whatever stands at the glass stands in it: its frame, the side walls past it, the palms and their round pots either side of it, the doorman's stand, the trolley's red bed, the porch's columns, the viaduct's piers. IT IS A FLOOR OF SLABS (25 Dec 2026, a judge of the morning's first pictures: "The day is in it but the stone is not"): each slab lies a hair off its neighbour, so the picture breaks at the joints; a joint is a dark line that gives nothing back, a vein gives back less; and the day thins out over the metres from the doors, unevenly, instead of ending on one line. One square, by day only, laid OVER the stone by how much of the glass that angle gives back (the page's own colours are summed after the film's curve: added, a dim picture of a wall came out white) */
    const MGLASS = { mesh: null, u: null };
    { const zb = LOB.z - 6.5, g = new THREE.PlaneGeometry(LB.x1 - LB.x0, LB.z1 - 0.05 - zb); g.rotateX(-Math.PI / 2); owned.push(g); const G = MGLASS.u = { uG: { value: new THREE.Vector4(LB.x0, LB.x1, LB.z1, LB.h) }, uP: { value: new THREE.Vector4(LOB.x, ST.drive[1], 3.8, SHOPH.far) }, uS: { value: new THREE.Vector4(1, 0.03, GY_DRIVE, 0) }, uSun: { value: new THREE.Vector3() }, uShd: { value: new THREE.Vector3() }, uSof: { value: new THREE.Vector3() }, uLn: { value: new THREE.Vector2(5.1, 2.2) }, uSt: { value: mStone.map }, uK: { value: new THREE.Vector4() }, uK2: { value: new THREE.Vector4() } };
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: G,
        vertexShader: 'varying vec3 vW;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['#include <common>', 'varying vec3 vW; uniform vec4 uG; uniform vec4 uP; uniform vec4 uS; uniform vec3 uSun; uniform vec3 uShd; uniform vec3 uSof; uniform vec2 uLn; uniform sampler2D uSt; uniform vec4 uK; uniform vec4 uK2;',
          'float br(float x, float w, float b) { return (1.0 - smoothstep(w, w + b, abs(x))) * w * 2.0 / (w * 2.0 + b); }',
          /* something upright, `q` metres along the way: how much of it this point of the floor gives back (a: across from its middle, w: half as wide); and the part of it below y */
          'float at(float a, float w, float q) { return q < 0.0 ? 0.0 : br(a, w, 0.02 + uS.y * q); }', 'float lo(float y, float q, float c) { float v = (0.02 + uS.y * q) * uK.x; return 1.0 - smoothstep(y - v, y + v, c * q); }',
          'float pot(float a, float q, float c, float y0) { float y = clamp((c * q + y0) / 0.44, 0.0, 1.0); return at(a, 0.15 + 0.085 * sin(2.9 * y + 0.14), q) * lo(0.44 - y0, q, c); }',
          '#define Q(Z) (((Z) - vW.z) / d.z)', '#define X(q) (vW.x + d.x * (q) - uP.x)',
          'void main() { vec3 d = normalize(vW - cameraPosition); float c = max(-d.y, 0.0); if (d.z < 0.03) discard; vec2 sl = floor(vW.xz / 0.6), h = fract(sin(vec2(dot(sl, vec2(127.1, 311.7)), dot(sl, vec2(269.5, 183.3)))) * 43758.5453) - 0.5; d.x += h.x * uS.w; c = max(c + h.y * uS.w, 0.0); float sk = min(abs(d.x) / d.z, 3.0), rd = sqrt(1.0 + sk * sk);',
          '  float F = 0.05 + 0.95 * pow(1.0 - c, 5.0), t = (uG.z - vW.z) / d.z, wv = sin(vW.x * 1.9 + 1.3 * sin(vW.z * 1.1)) * sin(vW.z * 1.6 + 1.7 * sin(vW.x * 0.7)), b = 0.02 + uS.y * t; vec2 g = vec2(vW.x + d.x * t, c * t);',
          '  float k = smoothstep(uG.x - b, uG.x + b, g.x) * (1.0 - smoothstep(uG.y - b, uG.y + b, g.x)) * (1.0 - smoothstep(uG.w - b * uK.x, uG.w + b * uK.x, g.y)), x = g.x - uP.x;',
          /* the row across the road, a pier of the viaduct before it every twenty-five metres, the porch's ceiling over both */
          '  float tp = (uP.y - vW.z) / d.z, bp = 0.12 + uS.y * uK.x * tp, tf = (uP.w - vW.z) / d.z, y = c * tf - uS.z, bf = 0.4 + uS.y * uK.x * 0.5 * tf; vec3 o = mix(uShd, uSun, smoothstep(uLn.x - bf, uLn.x + uLn.y + bf, y));',
          '  float q = Q(uG.z + 19.6); o = mix(o, uShd * 0.42, at(mod(X(q) + 12.5, 25.0) - 12.5, 0.9, q)); o = mix(o, uSof, smoothstep(uP.z - bp, uP.z + bp, c * tp + wv * uK2.x));',
          /* under the porch, from the road in: its columns on their dark feet, the trolley's bed, the doorman's stand, the palms before the doors */
          '  for (int i = 0; i < 2; i++) { q = Q(uG.z + (i == 0 ? 8.5 : 1.0)); o = mix(o, mix(vec3(0.018), vec3(0.135, 0.115, 0.088), smoothstep(0.1, 0.4, c * q)), at(abs(X(q)) - 6.0, 0.25 + 0.25 * sk, q)); }',
          '  q = Q(uG.z + 1.3); o = mix(o, vec3(0.13, 0.008, 0.01), at(X(q) + 2.9, 0.5 + 0.3 * sk, q) * lo(0.13, q, c) * (1.0 - lo(0.05, q, c))); q = Q(uG.z + 1.2); o = mix(o, vec3(0.022, 0.009, 0.006), 0.95 * at(X(q) - 2.7, 0.28 + 0.21 * sk, q) * lo(0.99, q, c));',
          '  q = Q(uG.z + 0.75); float a = abs(X(q)) - 1.75; o = mix(o, vec3(0.03, 0.042, 0.014), 0.7 * at(a, 0.24, q) * lo(1.25, q, c) * (1.0 - lo(0.45, q, c))); o = mix(o, vec3(0.014, 0.006, 0.007), 0.9 * pot(a / rd, q, c, 0.14));',
          '  float pw = 0.04 + 0.04 * sk, bv = b * uK.x, u = (1.0 - 0.9 * br(abs(x) - 1.0, pw, b)) * (1.0 - 0.8 * br(x, 0.045, b)) * (1.0 - 0.85 * br(abs(x) - 3.5, 0.7 * pw, b)) * (1.0 - 0.85 * br(abs(x) - 5.95, pw, b)) * (1.0 - 0.7 * br(g.y - 2.42, 0.03, bv)) * (1.0 - 0.9 * smoothstep(0.98, 1.02, abs(x)) * (1.0 - smoothstep(0.09 - bv, 0.09 + bv, g.y)));',
          '  q = Q(uG.z - 0.7); if (q > 0.0) { a = abs(X(q)) - 1.75; float px = a / mix(0.20, 0.42, smoothstep(0.2, 1.0, q * d.z)); u *= 1.0 - 0.8 * exp(-px * px) * smoothstep(0.35, 0.6, c * q) * (1.0 - smoothstep(1.0, 1.7, c * q)); u *= 1.0 - 0.88 * pot(a / rd, q, c, 0.0); }',
          '  float sd = smoothstep(uG.y - b, uG.y + b, g.x) + 1.0 - smoothstep(uG.x - b, uG.x + b, g.x); if (sd > 0.001) { float qw = ((d.x > 0.0 ? uG.y : uG.x) - vW.x) / (abs(d.x) < 1e-4 ? 1e-4 : d.x), v = 0.03 + uS.y * uK.x * qw; o = mix(o * u, mix(vec3(0.012, 0.005, 0.004), vec3(0.27, 0.21, 0.13), smoothstep(0.97 - v, 0.97 + v, c * qw)), sd); u = 1.0; k = mix(k, 1.0, sd); }',
          /* the stone itself: its veins and joints as its own picture has them (a pixel's share of a joint, so it thins out with the metres and does not crawl), its polish worn unevenly */
          '  vec2 px2 = max(sqrt(dFdx(vW.xz) * dFdx(vW.xz) + dFdy(vW.xz) * dFdy(vW.xz)), 0.0005), jq = abs(fract(vW.xz / 0.6 + 0.5) - 0.5) * 0.6, jc = clamp((min(jq + px2 * 0.5, 0.0032) - max(jq - px2 * 0.5, -0.0032)) / px2, 0.0, 1.0); float jn = max(jc.x, jc.y), st = dot(texture2D(uSt, vec2(vW.x, -vW.z) / 2.4, -0.5).rgb, vec3(0.3333)) / 0.58;',
          '  float own = (1.0 - uK.w * clamp((1.0 - st) * 5.0, 0.0, 1.0)) * (1.0 + uK2.y * wv) * mix(1.0, exp(-max(0.0, uG.z - vW.z - 0.6) / 4.5), uK.y);',
          '  float al = min(0.85, F * k * uS.x * own), s = max(uK.z * jn, uK2.z * (1.0 - smoothstep(0.20, 0.42, length(vec2(abs(vW.x - uP.x) - 1.75, vW.z - uG.z + 0.7))))), A = 1.0 - (1.0 - al) * (1.0 - s); gl_FragColor = vec4(o * u * al * (1.0 - s) / max(A, 0.001), A);',
          '  #include <tonemapping_fragment>', '  #include <colorspace_fragment>', '}'].join('\n') });
      mats.push(m); const q = new THREE.Mesh(g, m); q.name = "the morning in the lobby's floor"; q.position.set(LOB.x, 0.006, (zb + LB.z1 - 0.05) / 2); q.renderOrder = 2; q.visible = false; gLin.add(q); MGLASS.mesh = q; }
    function roadMirror(on) { RMIR.on = !!on; if (RMIR.mesh) RMIR.mesh.visible = RMIR.on; }
    /* (25 Dec 2026) the cars a light's streak may be hidden by: each as the lens has it, how far aside its corners stand off the way to its middle (a0 to a1) */
    const WCAR = { n: 0, L: [] };
    function wetCar(E, x, z, c, s, hl, hw, h) { const ox = x - E.x, oz = z - E.z, d = Math.hypot(ox, oz); if (d < 0.6 || d > 45) return; const ux = ox / d, uz = oz / d; let a0 = 9, a1 = -9;
      for (let i = 0; i < 4; i++) { const lx = i & 1 ? hl : -hl, lz = i & 2 ? hw : -hw, px = ox + lx * c - lz * s, pz = oz + lx * s + lz * c, n = Math.hypot(px, pz); if (px * ux + pz * uz < 0.2 * n) return; const a = (ux * pz - uz * px) / n; if (a < a0) a0 = a; if (a > a1) a1 = a; }
      const q = WCAR.L[WCAR.n] || (WCAR.L[WCAR.n] = {}); WCAR.n++; q.ox = ox; q.oz = oz; q.d = d; q.ux = ux; q.uz = uz; q.a0 = a0; q.a1 = a1; q.c = c; q.s = s; q.hl = hl; q.hw = hw; q.h = h; }
    /* of a light at `h` over the road, `D` off along (ux, uz), its streak `w` wide and from `dn` on: from where to where the cars keep it off the road (the light's own line down to a point of the road, met by the car), in shares of the streak's length, and how much of its width */
    const wetHid = [2, 2, 0];
    function wetHide(ux, uz, D, h, w, dn) { let b0 = 1e9, b1 = -1e9, bk = 0;
      for (let i = 0; i < WCAR.n; i++) { const q = WCAR.L[i]; if (q.ux * ux + q.uz * uz < 0.2) continue; const a = q.ux * uz - q.uz * ux, u = Math.max(0.008, 0.85 * w / q.d), k = c01((a - q.a0) / u + 0.5) * c01((q.a1 - a) / u + 0.5); if (k < 0.02) continue;
        const m = Math.max(q.a0 + 0.002, Math.min(q.a1 - 0.002, a)), n = Math.sqrt(1 - m * m), vx = q.ux * n - q.uz * m, vz = q.uz * n + q.ux * m, dx = vx * q.c + vz * q.s || 1e-6, dz = vz * q.c - vx * q.s || 1e-6, px = -(q.ox * q.c + q.oz * q.s), pz = q.ox * q.s - q.oz * q.c;
        const x0 = (-q.hl - px) / dx, x1 = (q.hl - px) / dx, z0 = (-q.hw - pz) / dz, z1 = (q.hw - pz) / dz, t0 = Math.max(Math.min(x0, x1), Math.min(z0, z1)), t1 = Math.min(Math.max(x0, x1), Math.max(z0, z1)); if (t1 <= t0 || D < t0 + 0.6) continue;
        b0 = Math.min(b0, h > q.h + 0.05 ? (t0 * h - q.h * D) / (h - q.h) : 0); b1 = Math.max(b1, t1); bk = Math.max(bk, k); }
      const L = Math.max(0.5, D - dn); wetHid[0] = bk ? Math.max(-1, (b0 - dn) / L) : 2; wetHid[1] = bk ? (b1 - dn) / L : 2; wetHid[2] = bk; }
    function wetTick(E) {
      const im = WET.mesh; if (!im) return; WCAR.n = 0; if (taxiG.visible && TAXILAMP.f) wetCar(E, taxiG.position.x, taxiG.position.z, TAXILAMP.f[0], TAXILAMP.f[1], 2.2, 0.86, 1.45); for (const R of TRAF55) if (R.g.visible) wetCar(E, R.g.position.x, R.g.position.z, R.dir, 0, R.half, ...(WETCAR[R.key] || WETCAR.car));
      const e = E.y - GY_ROAD, dayK = lookNameW === 'MORNING' ? 0.1 : 1, lk = dayK * lightK('street') * (RMIR.on ? smo(c01((e - 1.1) / 2.6)) : 1);
      let n = 0;
      const lay = (s) => {
        if (n >= WET.max) return;
        const dx = s.x - E.x, dz = s.z - E.z, D = Math.hypot(dx, dz); if (D < 1.2 || D > 95) return;
        const h = s.y - GY_ROAD; if (h <= 0.05) return;
        let k = s.k * (1 - Math.max(0, Math.min(1, (D - 50) / 45)));
        if (s.f) { const dot = -(s.f[0] * dx + s.f[1] * dz) / D; k *= 0.12 + 0.88 * Math.pow(Math.max(0, dot), 0.6); }
        k *= s.own ? (RMIR.on ? smo(c01((e - 1.1) / 2.6)) : 1) * dayK : lk;
        if (k < 0.01) return;
        const ux = dx / D, uz = dz / D, dm = D * e / (e + h), dn = Math.max(0.5, (dm - 0.12 * D) / 0.88), L = Math.max(0.5, D - dn), dc = (D + dn) / 2;
        _wp.set(E.x + ux * dc, GY_ROAD + 0.012, E.z + uz * dc);
        _wq.setFromAxisAngle(_wy, Math.atan2(ux, uz)); _ws.set(s.w * (1 + 0.01 * D), 1, L);
        _wm.compose(_wp, _wq, _ws); wetHide(ux, uz, D, h, _ws.x, dn); _wm.elements[4] = wetHid[0]; _wm.elements[5] = wetHid[1]; _wm.elements[6] = wetHid[2];
        im.setMatrixAt(n, _wm); im.setColorAt(n, _wc.setHex(s.c).multiplyScalar(k)); n++;
      };
      if (e > 0.05) { for (const s of WET.src) lay(s); for (const s of WET.cars) lay(s); for (const s of WET.taxi) lay(s); }
      im.count = n; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
    /* (R33, the AAA pass's A4) THE STREET'S TRAFFIC in the opening, a function of the film's clock (streetTraffic, from
       c_yfilm.js picOpen): episode 4 chapter 1's night-traffic sedan and SUV (their lighter files, met in its taxi street and
       in episode 5 chapter 2's: WORLD_REUSE), tinted, their lamps lit and their beams on the road, their lamps laid in the
       wet road (WET.cars). The near carriageway runs +x (the hotel's side: the left, as Thailand drives), the far one -x.
       The silver sedan overtakes the cab as he talks and is the car crossing the porch's shot as it opens; the dark red one
       and the white one pass the cab the other way; the black SUV comes up the far side as the taxi turns in and crosses
       in front of the lens, over the stopped taxi, as the shot cuts to the desk (build 129's first cut had it cross at the
       shot's start, over the taxi turning in). Near the lens their painted glass is looked through, and each has its driver (carDress, b_worldy_near.js) */
    const LANE55 = { A: ST.road[0] + 2.3, B: ST.road[0] + 6.0, C: STX.medZ[1] + 2.2, D: STX.medZ[1] + 6.2 };
    const TRAF55 = [
      /* (R96, 22 Dec 2026: "we're still stuck in traffic", said in a cab with the road to itself) THE JAM: cars that go with the cab, each `far` metres from it while
         the road runs and drawn up to `off` as it fills (streetTraffic's second word: c_yfilm.js picOpen): one ahead, its tail lamps red in the windscreen; one behind,
         its head lamps in the rear glass behind the two of them; three in the lane beside his window */
      { key: 'e4sedanfar', tint: [0.78, 0.78, 0.8], lane: 'B', dir: 1, jam: [3.4, 9.5], half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.42, 0.08, 0.07], lane: 'C', dir: -1, v: 11.0, x0: 68.0, half: 2.2, lamp: 0.72, name: 'red' },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], lane: 'C', dir: -1, v: 11.0, x0: 470.0, half: 2.4, lamp: 0.86, name: 'suv' },
      { key: 'e4sedanfar', tint: [0.86, 0.10, 0.36], cab: true, lane: 'D', dir: -1, v: 10.0, x0: 150.0, half: 2.2, lamp: 0.72, name: 'white' },
      { key: 'e4sedanfar', tint: [0.09, 0.12, 0.19], lane: 'A', dir: 1, jam: [8.1, 15.0], half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.42, 0.42, 0.44], lane: 'A', dir: 1, jam: [-7.6, -16.0], half: 2.4, lamp: 0.86 },
      { key: 'e4suvfar', tint: [0.07, 0.075, 0.08], lane: 'B', dir: 1, jam: [11.2, 21.0], half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.90, 0.30, 0.02], cab: true, lane: 'B', dir: 1, jam: [-4.6, -13.0], half: 2.2, lamp: 0.72 },
      /* (R153, 23 Dec 2026: "The streets is still too empty looking") A CITY BUS and TWO TUK-TUKS in the traffic, real models made his way (props/PROMPTS.txt 18). The bus comes
         the other way in the lane by the median and passes the cab's right windows at about second 29; a tuk-tuk overtakes on the far kerb lane; one sits in the jam ahead of
         the SUV in the lane beside the cab. `turn`: these files' noses point down -x (the game's far cars' down -z); `lw`, `tw`: half the gap of the head and the tail lamps
         (a tuk-tuk has one head lamp) */
      { key: 'w55bus', tint: [1, 1, 1], lane: 'C', dir: -1, v: 9.0, x0: 262.0, half: 5.54, lamp: 0.95, lw: 0.86, tw: 0.9, turn: -Math.PI / 2, name: 'bus' },
      { key: 'w55tuk', tint: [1, 1, 1], lane: 'D', dir: -1, v: 12.5, x0: 395.0, half: 1.43, lamp: 0.66, lw: 0.001, tw: 0.42, turn: -Math.PI / 2, name: 'tuk' },
      { key: 'w55tuk', tint: [1, 1, 1], lane: 'B', dir: 1, jam: [16.6, 29.0], half: 1.43, lamp: 0.66, lw: 0.001, tw: 0.42, turn: -Math.PI / 2 },
      /* (R153, R159) MOTORBIKES WITH THEIR RIDERS (lifeRider: one of the crowd, posed once astride the game's own motorbike, a helmet on his head): one threads between the two lanes of
         the jam and goes past the cab's right windows (`by`: the second it is beside the cab, and its speed over the cab's), as every Bangkok jam has; a delivery rider with his box and
         another come the other way */
      { key: 'e4moto', tint: [1, 1, 1], lane: 'A', dz: 1.86, dir: 1, by: [16.5, 3.6], half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, rider: { who: 'devg', near: true, s: [0.03, 0.035, 0.045], t: [0.09, 0.13, 0.26], helmet: 0xc8201a } },
      { key: 'e4moto', tint: [1, 1, 1], lane: 'D', dz: 1.6, dir: -1, v: 13.5, x0: 238.0, half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, name: 'delivery', rider: { who: 'devd', s: [0.03, 0.30, 0.13], t: [0.05, 0.05, 0.055], helmet: 0x1b8a48, box: 0x128a44 } },
      { key: 'e4moto', tint: [1, 1, 1], lane: 'C', dz: 2.0, dir: -1, v: 12.0, x0: 352.0, half: 0.96, lamp: 0.86, lw: 0.001, tw: 0.001, turn: Math.PI, name: 'rider2', rider: { who: 'devf', s: [0.55, 0.12, 0.2], t: [0.08, 0.1, 0.18], helmet: 0xe8e4da } }
    ];
    { const mH = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
      const mT = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.85, sizeAttenuation: true, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
      const mB = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(mH, mT, mB); streetTraffic.beam = mB;
      for (const R of TRAF55) {
        const g = new THREE.Group(); g.name = "the street's traffic: " + R.key; g.visible = false; gL.add(g); R.g = g;
        R.mh = mH.clone(); R.mt = mT.clone(); mats.push(R.mh, R.mt);
        const pts = (z, y, mat, w = 0.62) => { const gl = new THREE.BufferGeometry(); owned.push(gl);
          gl.setAttribute('position', new THREE.Float32BufferAttribute([-w, y, z, w, y, z], 3));
          const q = new THREE.Points(gl, mat); q.frustumCulled = false; g.add(q); };
        pts(-R.half + 0.06, R.lamp, R.mh, R.lw != null ? R.lw : 0.62); pts(R.half - 0.05, R.lamp + 0.1, R.mt, R.tw != null ? R.tw : 0.62);
        const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 7.5), mB); owned.push(beam.geometry);
        beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.03, -R.half - 3.6); beam.renderOrder = 2; g.add(beam);
        stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, moves: true, near: true, done: (m) => { carDress(R, m); if (ctx.props) ctx.props.roll(m, R.key); } });      // (near: the bus's and the tuk-tuks' own bodies always, with their lighter lists: their far files' paint is torn along its seams, which a passing one showed)
        if (R.rider) lifeRider(g, R.rider); if (R.cab) lifeCab(g);
      } carShade(); }
    /* (build 129's pictures: a car's head lamps, drawn as glows, shone white off its nose seen from behind) EACH LAMP SEEN FROM
       WHERE IT POINTS: its glow full facing the lens, a faint ember from the side, nothing from behind; each drawing of the
       street, from where the lens stands (worldTick) */
    function trafficFacing(E) {
      const face = (fx, fz, x, z) => { const dx = E.x - x, dz = E.z - z, d = Math.hypot(dx, dz) || 1; return (fx * dx + fz * dz) / d; };
      for (const R of TRAF55) { if (!R.g.visible) continue; carNear(R, E);
        const k = face(R.dir, 0, R.g.position.x, R.g.position.z);
        R.mh.opacity = (0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7)) * carLamp(R, 'head'); R.mt.opacity = 0.75 * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)) * carLamp(R, 'tail'); }
      if (taxiG.visible && TAXILAMP.f) { const k = face(TAXILAMP.f[0], TAXILAMP.f[1], TAXILAMP.at[0], TAXILAMP.at[1]);
        mTaxiHead.opacity = 0.06 + 0.94 * Math.pow(Math.max(0, k), 0.7); mTaxiTail.opacity = (0.7 + 0.3 * (TAXILAMP.b || 0)) * (0.2 + 0.8 * Math.pow(Math.max(0, -k), 0.5)); }
    }
    /* `loop`: (FRAMES, 23 Dec 2026) the metres of road after which a car comes round again, for a film on another clock than the opening's: the two mornings' street was empty */
    function streetTraffic(t, J, loop) {
      WET.cars.length = 0; let n = 0;
      for (const R of TRAF55) {
        n++;
        const x = !Number.isFinite(t) ? null : R.by ? (J ? J.x + (t - R.by[0]) * R.by[1] : null) : R.jam ? (J ? J.x + R.jam[1] + (R.jam[0] - R.jam[1]) * J.k + 0.45 * J.k * Math.sin(t * 0.37 + n * 2.1) : null) : loop ? LOB.x + (((({ red: 68, suv: 20, bus: 112, rider2: 44, white: 10, delivery: 52, tuk: 95 })[R.name] || 0) + R.dir * (R.lane === 'C' ? 9.5 : 11.5) * t) % loop + loop * 1.5) % loop - loop / 2 : LOB.x + R.x0 + R.dir * R.v * t;
        if (x == null || Math.abs(x - LOB.x) > 195) { R.g.visible = false; continue; }
        if (R.jam) R.mt.size = 0.85 * (1 + 0.5 * J.brake);                    // (their brake lamps, as the road fills)
        const zl = LANE55[R.lane] + (R.dz || 0); R.spin = R.jam ? c01((1 - J.k) * 2.5) : 1;                // (its wheels run, or stand in the jam)
        R.g.visible = true; R.g.position.set(x, GY_ROAD, zl); R.g.rotation.y = R.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
        const hx = x + R.dir * (R.half - 0.06), tx = x - R.dir * (R.half - 0.05);
        for (const sd of R.lw != null && R.lw < 0.1 ? [0] : [-(R.lw || 0.62), R.lw || 0.62]) {   // (a motorbike and a tuk-tuk have one head lamp, a bus its own width)
          WET.cars.push({ x: hx, y: GY_ROAD + R.lamp, z: zl + sd, w: 0.5, c: 0xfff0dc, k: 0.85, f: [R.dir, 0], own: true });
          WET.cars.push({ x: tx, y: GY_ROAD + R.lamp + 0.1, z: zl + sd, w: 0.36, c: 0xff3020, k: 0.5, f: [-R.dir, 0], own: true }); }
      }
      carShade();
    }
    /* (R65 of the finale; the AAA pass's A4: "a street is never left empty", R49 of episode 5 chapter 2) THE STREET'S PEOPLE
       near midnight, a function of the film's clock like its traffic (streetPeople, from c_yfilm.js picOpen): six of episode 4
       chapter 3's Wai Kru crowd, Thai devotees nobody in the story is (never anyone the player knows by name), each drawn from
       its lighter body, its takes read from its near file (episode 5 chapter 2's way: masters/v30.0/parts/b_world.js mkExtra;
       declared in WORLD_REUSE). Each was made barefoot for the temple's ground, so every one stands 12 m and more from any lens
       that sees it: the far pavement across the road and the viaduct (19 m and more from the cab, 25 m from the drive); one far
       down the near pavement while the crane comes down (the cab passes her at the film's start, the crane 10 m over the road
       and 20 m back); one past the porch by the noodle cart (20 m from the drive). The closing at dawn keeps nobody, as its
       film says: the night is over */
    const PPL55 = { list: [], clipOf: {}, t: null };
    /* (R153 and R159, 23 Dec 2026: "The streets is still too empty looking") SIX BECAME SOME FORTY: sellers behind their stalls, people eating at the tin tables, the motorbike taxi men at
       their stand, couples walking home on both pavements. Seven of the crowd (deva too, the long-haired girl), each in clothes of its own: the crowd is dressed in temple white, so a shirt
       and trousers of any colour are laid on the white cloth by the paint's own program, and shoes on bare feet (pplDress: the cloth told by its lack of colour, the shoes by their height on
       the body), so nobody is a twin and nobody is barefoot on a road. THEIR TAKES are the library's (docs/ANIMATION-LIBRARY.md), laid on each body in world space (people/street.sh) and
       kept without the body (tools/takesonly.mjs: `p55st?`, 52 to 95 kB each, where the near files the takes were read from before were 7 MB in all): Idle_3, Walking (Ton's, Pim's),
       Stand_and_Chat, Listening_Gesture, Checkout_Gesture (a seller's hands), Chair_Sit_Idle_M and Sitting_Answering_Questions. Near the lens the crowd's lighter body (8,300 triangles), past
       PPLFAR metres its far one (2,600) on the same bones. */
    const PPLBODY55 = { deva: ['p55sta', 'e4devam', 'e4devaf'], devb: ['p55stb', 'e4devbm', 'e4devbf'], devc: ['p55stc', 'e4devcm', 'e4devcf'], devd: ['p55std', 'e4devdm', 'e4devdf'],
                        deve: ['p55ste', 'e4devem', 'e4devef'], devf: ['p55stf', 'e4devfm', 'e4devff'], devg: ['p55stg', 'e4devgm', 'e4devgf'] };
    const PPLFAR = 13.5;
    const PFAR = ST.road[1] + 1.6, PFAR2 = ST.road[1] + 2.4, PNEAR = ST.drive[1] - 1.9;
    const PPLROLES55 = lifeRoles();   // (who stands, sits, sells and walks where: b_worldx_life.js)
    /* a body's takes, from its small file */
    function pplClips55(who) { if (!PPL55.clipOf[who]) PPL55.clipOf[who] = parseOnce(PPLBODY55[who][0]).then(({ animations }) => animations || []); return PPL55.clipOf[who]; }
    const pplLen55 = (P) => { let L = 0; for (let i = 0; i < P.length - 1; i++) L += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); return L; };
    function pplAlong55(P, d) {
      let acc = 0;
      for (let i = 0; i < P.length - 1; i++) { const A = P[i], B2 = P[i + 1], L = Math.hypot(B2[0] - A[0], B2[1] - A[1]);
        if (d <= acc + L || i === P.length - 2) { const u = Math.max(0, Math.min(1, (d - acc) / Math.max(1e-6, L))); return [A[0] + (B2[0] - A[0]) * u, A[1] + (B2[1] - A[1]) * u, Math.atan2(B2[0] - A[0], B2[1] - A[1])]; }
        acc += L; }
      return [P[0][0], P[0][1], 0];
    }
    for (const R of PPLROLES55) mkPpl55(R);
    lifeThings();
    /* THE STREET'S PEOPLE AT TIME t (null: nobody): each placed from t alone, so a seek, a skip and a slow phone land on one picture (v6.4); who is posed, and by which body, is
       settled from the lens that draws (pplShow, worldTick): a person out of its sight costs nothing, bones and matrices included */
    function streetPeople(t) {
      PPL55.t = Number.isFinite(t) ? t : null; PPL55.n = (PPL55.n || 0) + 1;
      for (const X of PPL55.list) {
        if (!X.ready || PPL55.t == null || (X.night && dayW)) { X.on = false; X.g.visible = false; continue; }      // (`night`: gone home by the morning)
        const T = PPL55.t + (X.phase || 0);
        if (X.path) { const P = X.L / X.speed + (X.gap || 0), u = ((T % P) + P) % P, d = u * X.speed;
          if (d > X.L) { X.on = false; X.g.visible = false; continue; }
          const [x, z] = pplAlong55(X.path, d), [, , ra] = pplAlong55(X.path, Math.max(0, d - 0.6)), [, , rb] = pplAlong55(X.path, Math.min(X.L, d + 0.6));
          X.g.position.set(x, X.y + X.dy, z); X.g.rotation.y = ra + angTo(ra, rb) * 0.5; X.T = u; }
        else X.T = T;
        X.on = true; X.g.visible = true; X.fresh = PPL55.n;
      }
      if (PPL55.shade) PPL55.shade.visible = PPL55.t != null;
    }
    /* (a probe's read: who is on the street, where, and whether each has landed) */
    function streetPeopleRead() { return PPL55.list.map(X => ({ who: X.who, kind: X.kind, ready: X.ready, shown: X.g.visible, speed: X.paceRead || null,
      at: X.g.visible ? [+X.g.position.x.toFixed(2), +X.g.position.y.toFixed(2), +X.g.position.z.toFixed(2)] : null })); }
    /* ================================================================ THE CITY, PLACED ROUND THE STREET (R125): the two rows
       carried on past the built houses to the road's end either way; the blocks of the sois behind both rows, low and close;
       towers from 215 m out, a few very tall; the far ones to 1,560 m; none on the road's own line, so it runs between them to
       its vanishing point. The lamps: both kerbs' sodium lamps on past the built ones, the signs of the far rows, a
       junction's signals 262 m out either way, and a red lamp on every roof over 100 m, blinking each in its own time. */
    { const CZ = ST.rail, R = rng(55390), blocks = [], lamps = [], towers = [], lampsT = [];
      const lot = (x, z, w, d, h, o = {}) => { const b = Object.assign({ x, z, w, d, h, y: GY_DRIVE, ry: 0, seed: R(), lit: 0.1 + R() * 0.2, tone: R() * 0.6, crown: 0 }, o);
        b.front = b.crown === 4 ? (z > CZ ? 4 : 3) : (((b.seed * 977.3) % 1) < 0.5 ? 3 : 4); b.back = 7 - b.front; blocks.push(b); };      // (R137)
      for (const sx of [-1, 1]) for (const zc of [SHOPH.far + STX.deep / 2, SHOPH.near - STX.deep / 2])
        for (let x = SHOPH.end + 0.5; x < STLEN; ) { const w = 22 + R() * 24, h = R() < 0.14 ? 20 + R() * 9 : 12.5 + R() * 5.5; lot(LOB.x + sx * (x + w / 2), zc, w - 0.5, STX.deep, h, { crown: 4, lit: 0.05 + R() * 0.12 }); x += w; }
      const hotel = (x, z) => Math.abs(x - LOB.x) < 34 && z < ST.porch + 1 && z > ST.porch - 44;
      for (const b of cityLots(55391, 30, LOB.x - 630, LOB.x + 630, CZ - 210, CZ + 210, (x, z, r) => Math.abs(z - CZ) > 50 && !hotel(x, z) && r < 0.84,
        (x, z, r, c) => ({ x, z, w: c * (0.52 + 0.34 * r[0]), d: c * (0.52 + 0.34 * r[1]), h: r[2] < 0.58 ? 11 + 9 * r[3] : r[2] < 0.9 ? 22 + 28 * r[3] : 50 + 44 * r[3] }))) lot(b.x, b.z, b.w, b.d, b.h);
      for (const [seed, cell, q0, q1, zmin, prob, hf] of [[55392, 62, 215, 640, 64, 0.6, (r) => 58 + 200 * Math.pow(r, 2.4)], [55393, 150, 640, 1560, 90, 0.5, (r) => 50 + 260 * Math.pow(r, 2.0)]])
        for (const b of cityLots(seed, cell, LOB.x - q1 - cell, LOB.x + q1 + cell, CZ - q1 - cell, CZ + q1 + cell, (x, z, r) => { const q = Math.hypot(x - LOB.x, z - CZ); return q >= q0 && q < q1 && Math.abs(z - CZ) > zmin && r < prob; },
          (x, z, r, c) => ({ x, z, w: c * (0.3 + 0.24 * r[0]), d: c * (0.3 + 0.24 * r[1]), h: hf(r[2]), ry: (r[3] - 0.5) * 0.6, crown: r[3] < 0.27 ? 1 + ((r[0] * 3) | 0) : 0 })))
          { const lit = 0.07 + 0.2 * R() * R() * 2.0, tone = 0.15 + 0.7 * R(), tier = R(), slab = R();
            const w = slab < 0.28 ? b.w * 1.7 : b.w, d = slab < 0.28 ? b.d * 0.55 : b.d;                                   // (one in four a slab: long and thin)
            if (tier < 0.36) { lot(b.x, b.z, w, d, b.h * 0.72, { ry: b.ry, lit, tone, cap: 1 }); const k = 0.52 + 0.2 * R(); blocks.push({ x: b.x, z: b.z, y: GY_DRIVE + b.h * 0.72, w: w * k, d: d * k, h: b.h * 0.28, ry: b.ry, seed: R(), lit, tone, crown: b.crown, tierTop: 1 }); }
            else lot(b.x, b.z, w, d, b.h, { ry: b.ry, crown: b.crown, lit, tone });
            if (tier > 0.62 && cell < 100) lot(b.x, b.z, w * 1.5, d * 1.5, 10 + 8 * R(), { ry: b.ry, lit: 0.3 + 0.3 * R(), tone: 0.6 }); }
      /* (R125) THE TOWERS APART: everything over 20 m (well under the ninth floor's eye: nothing of the kit stands over a room's horizon; and what stands on it) is drawn from the street only (gDn): from a room the far picture is the city's
         towers, and a plain block of the kit before it is a box before a photograph. The rows' own blocks and the low ones behind them are drawn from both */
      { const keep = []; for (const b of blocks) (b.crown === 4 || (b.y === GY_DRIVE && b.h <= 20) ? keep : towers).push(b); blocks.length = 0; for (const b of keep) blocks.push(b); }
      /* LIT SIGNS on the blocks behind the rows, their faces to the street: the street's own signs (its sheet: light boxes and neon, Thai over English), each
         two or three times a hanging sign's size, in a dark frame, its light a soft point before it. (The third cut drew signs as boxes of blocks of colour:
         from a room one read as a blue-white chequer) */
      { let n = 0; for (const b of blocks.slice()) { if (n >= 20) break; const dz = b.z - CZ; if (b.crown || b.ry || b.h < 19 || b.h > 80 || Math.abs(dz) > 125 || Math.abs(b.x - LOB.x) > 320 || R() > 0.55) continue;
          const k = 2.0 + R() * 1.6, w = 0.95 * k, h = Math.min(3.8 * k, b.h - 6), i = (R() * 16) | 0, sgn = Math.sign(dz), z = b.z - sgn * (b.d / 2 + 0.14);
          const x0 = b.x + (R() - 0.5) * Math.max(0, b.w - w - 1.5) - w / 2, x1 = x0 + w, y0 = b.y + (b.h - h) * (0.45 + 0.4 * R()), y1 = y0 + h, cell = [(i % 8) / 8, (i >> 3) / 2, (i % 8 + 1) / 8, (i >> 3) / 2 + 0.5], c = SIGNLIGHT[i];
          if (sgn > 0) quadPart(mNeon, [x1, y0, z], [x0, y0, z], [x0, y1, z], [x1, y1, z], cell); else quadPart(mNeon, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], cell);
          boxW(mSteelDark, (x0 + x1) / 2, (y0 + y1) / 2, z + sgn * 0.08, w + 0.14, h + 0.14, 0.1, 63);
          lamps.push([(x0 + x1) / 2, (y0 + y1) / 2, z - sgn * 0.4, 2.2 * k, c[0] * 0.5, c[1] * 0.5, c[2] * 0.5, 0, 0]); n++; } }
      for (const b of towers) if (b.h > 100) { lampsT.push([b.x, b.y + b.h + 1.6, b.z, 2.2, 1.0, 0.07, 0.04, 1.5 + R() * 0.9, R()]); if (b.h > 170) lampsT.push([b.x + b.w * 0.5, b.y + b.h * 0.62, b.z + b.d * 0.5, 1.7, 1.0, 0.07, 0.04, 0, 0]); }
      for (let xx = 212.5; xx < STLEN; xx += 25) for (const sx of [-1, 1]) for (const [pz, dz] of [[ST.road[0] - 0.6, 1], [ST.road[1] + 0.45, -1]]) lamps.push([LOB.x + sx * xx, 8.9, pz + dz * 2.88, 0.6, 1.0, 0.45, 0.12, 0, 0]);
      const SIGNC = [[1.0, 0.25, 0.3], [0.3, 0.9, 1.0], [1.0, 0.75, 0.3], [0.5, 1.0, 0.55], [0.85, 0.4, 1.0], [1.0, 1.0, 0.95]];
      for (const sx of [-1, 1]) for (const zf of [SHOPH.far - 0.4, SHOPH.near + 0.4]) for (let x = SHOPH.end + 4; x < STLEN; x += 7 + R() * 16) { const c = SIGNC[(R() * SIGNC.length) | 0]; lamps.push([LOB.x + sx * x, GY_DRIVE + 3.6 + R() * 4.5, zf, 0.4 + R() * 0.35, c[0], c[1], c[2], 0, 0]); }
      for (const sx of [-1, 1]) for (const [zz, c] of [[(ST.road[0] + STX.medZ[0]) / 2, [1.0, 0.1, 0.06]], [(STX.medZ[1] + ST.road[1]) / 2, [0.15, 1.0, 0.5]]]) lamps.push([LOB.x + sx * 262, 5.6, zz, 0.8, c[0], c[1], c[2], 0, 0]);
      /* (R137, 23 Dec 2026: "I believe the street can be improved even further, as well as the top down street view. The buildings look too basic") WHAT STANDS ON THE
         ROOFS, AND THE BLOCKS' OWN SHAPES. Every block was one plain box under a flat sheet. A Bangkok block is never that: a STAIR HEAD stands on every flat roof with the
         WATER TANKS on it (stainless, or blue plastic), a LIFT'S ROOM beside it on the taller ones, a TIN SHED; the low old houses are under a TIN ROOF; a tower carries
         its plant room and now and then a mast with a red lamp; two blocks in five are an L, a WING a floor or two lower. Their own stream of numbers (55395), drawn
         after everything else is placed: nothing else of the city moves. Only what is seen: the roofs within 330 m along the road (further out a roof is a few pixels),
         the towers within 700 m */
      const R3 = rng(55395), roofT = { tanks: [], tins: [], hats: [] }, roofU = { tanks: [], tins: [], hats: [] };
      const cityDress = (b, out, T) => {
        if ((b.crown || 0) >= 5 || b.cap || ((b.y || 0) > GY_DRIVE + 0.5 && !b.tierTop)) return;      // (a tower stepped once is dressed on its upper part, never under it)
        const Ht = (b.y || 0) - GY_DRIVE + b.h, top = (b.y || 0) + b.h, f = b.front || 4, r = []; for (let i = 0; i < 10; i++) r.push(R3());
        const cs = Math.cos(b.ry || 0), sn = Math.sin(b.ry || 0), at = (lx, lz) => [b.x + lx * cs + lz * sn, b.z - lx * sn + lz * cs];
        const thing = (lx, lz, w, d, h, o = {}) => { const [x, z] = at(lx, lz), t = Object.assign({ x, z, y: top, w, d, h, ry: b.ry || 0, seed: b.seed, lit: 0, tone: 0, crown: 6, front: f, row: b.crown === 4 }, o); out.push(t); return t; };
        const tank = (lx, lz, y, dia, h) => { const [x, z] = at(lx, lz); T.tanks.push({ x, z, y, w: dia, d: dia, h, ry: 0, seed: R3(), lit: 0, tone: 0, crown: 7 }); };
        if (b.crown === 4) {                                   // a block of the rows: each house its own stair head toward its back, a tank or two on most
          const n = Math.max(1, Math.round(b.w / 8.6)), bk = f === 4 ? 1 : -1;
          for (let i = 0; i < n; i++) { const q = [R3(), R3(), R3(), R3(), R3(), R3()];
            const lx = -b.w / 2 + (i + 0.5) * b.w / n + (q[0] - 0.5) * 2.2, lz = bk * b.d * (0.14 + 0.2 * q[1]), w = 2.6 + 0.8 * q[2], d = 3.0 + 1.2 * q[3], h = 2.5 + 0.5 * q[4];
            thing(lx, lz, w, d, h);
            if (q[5] < 0.72) { const dia = 1.05 + 0.3 * R3(); tank(lx - w / 2 + dia / 2 + 0.1, lz, top + h, dia, 1.3 + 0.5 * R3()); if (q[5] < 0.3) tank(lx + w / 2 - dia / 2 - 0.1, lz, top + h, dia, 1.3 + 0.5 * R3()); } }
          return;
        }
        if (Ht > 20.5) {
          /* A TOWER'S TOP (seen from the street they were boxes cut off flat, a plant room on each). Three in ten step back twice more, each step smaller, the same house
             (its seed, its lit crown on every step); one in seven ends in a HAT, a four-sided metal roof on a low drum, on half of them a spire; one in eight carries a
             SCREEN WALL along one long side; the rest are flat. Then the plant room on whatever is uppermost, and on some a mast with a red lamp */
          const q = [R3(), R3(), R3(), R3(), R3(), R3(), R3()], sm = Math.min(b.w, b.d); let tw = b.w, td = b.d, ty = top, mastK = r[5] < 0.2 && Ht > 45;
          const tierOf = (k, h) => { const [x, z] = at(0, 0); out.push({ x, z, y: ty, w: tw * k, d: td * k, h, ry: b.ry || 0, seed: b.seed, lit: b.lit, tone: b.tone, crown: b.crown || 0, front: b.front || 0, back: b.back || 0 }); tw *= k; td *= k; ty += h; };
          const lampAt = (x, y, z) => lampsT.push([x, y, z, 1.5, 1.0, 0.07, 0.04, 1.3 + R3() * 0.9, R3()]);
          if (q[0] < 0.30 && sm > 12) { tierOf(0.70 + 0.12 * q[1], Math.min(15, 4.5 + 0.06 * Ht * (0.6 + 0.8 * q[2]))); tierOf(0.62 + 0.14 * q[3], 3.6 + 4.5 * q[4]); mastK = mastK || q[5] < 0.4; }
          else if (q[0] < 0.44 && sm > 10) {
            tierOf(0.86, 3.2 + 1.6 * q[1]); const [x, z] = at(0, 0), hh = Math.min(20, (0.42 + 0.4 * q[2]) * Math.min(tw, td));
            T.hats.push({ x, z, y: ty, w: tw * 0.94, d: td * 0.94, h: hh, ry: b.ry || 0, seed: b.seed, lit: 0, tone: 0, crown: 8 });
            if (q[3] < 0.5) { const mh = 6 + 9 * q[4]; thing(0, 0, 0.4, 0.4, mh, { crown: 9, y: ty + hh - 0.6 }); lampAt(x, ty + hh + mh - 0.1, z); }
            return;
          }
          else if (q[0] < 0.56) { const long = b.w >= b.d, sd = q[1] < 0.5 ? -1 : 1, fh = 6 + 7 * q[2];
            thing(long ? 0 : sd * (b.w / 2 - 0.45), long ? sd * (b.d / 2 - 0.45) : 0, long ? b.w * 0.98 : 0.7, long ? 0.7 : b.d * 0.98, fh, { front: 0 }); }
          thing((r[0] - 0.5) * tw * 0.2, (r[1] - 0.5) * td * 0.2, tw * (0.42 + 0.22 * r[2]), td * (0.42 + 0.22 * r[3]), 3.4 + 3.2 * r[4], { y: ty });
          if (mastK) { const mh = 9 + 10 * r[6], t = thing((r[7] - 0.5) * tw * 0.3, (r[8] - 0.5) * td * 0.3, 0.5, 0.5, mh, { crown: 9, y: ty }); lampAt(t.x, ty + mh + 0.5, t.z); }
          return;
        }
        if (b.h <= 15.5 && r[0] < 0.6 && !b.ry) {               // a low old house under a tin roof, its ridge along its longer side
          const long = b.w >= b.d; T.tins.push({ x: b.x, z: b.z, y: top, w: (long ? b.w : b.d) + 0.8, d: (long ? b.d : b.w) + 0.8, h: 1.5 + 1.1 * r[1], ry: long ? 0 : Math.PI / 2, seed: b.seed, lit: 0, tone: 0, crown: 9 });
          return;
        }
        const mx = Math.max(0, b.w / 2 - 3.4), mz = Math.max(0, b.d / 2 - 3.6), sw = 3.2 + 1.2 * r[2], sd = 4.0 + 1.6 * r[3], sh = 2.7 + 0.5 * r[4];
        const lx = (r[5] - 0.5) * 2 * mx, lz = (r[6] - 0.5) * 2 * mz;
        thing(lx, lz, sw, sd, sh);                             // the stair head, the tanks on it
        const nt = Math.min(1 + ((r[7] * 3) | 0), Math.max(1, Math.floor(sw / 1.35)));
        for (let i = 0; i < nt; i++) { const dia = 1.05 + 0.25 * R3(); tank(lx - sw / 2 + 0.68 + i * 1.3, lz + (R3() - 0.5) * (sd - 1.6), top + sh, dia, 1.3 + 0.6 * R3()); }
        if (b.h > 13 && r[8] < 0.55) thing(Math.max(-b.w / 2 + 2.2, Math.min(b.w / 2 - 2.2, lx + (lx > 0 ? -1 : 1) * (sw / 2 + 2.0))), lz, 3.6, 3.6, 3.4 + 0.6 * r[9]);     // the lift's room
        if (r[9] < 0.45 && mx > 2 && mz > 2) thing(-lx * 0.8, -lz * 0.8, 4.2 + 2.0 * r[0], 3.0 + 1.4 * r[1], 2.1, { crown: 9 });                                          // a tin shed
      };
      /* a wing: the block keeps one side of its lot at its full height and the rest is a lower part of the same house (its floors the same height: the same seed), set to the
         face it turns to its lane */
      const cityWing = (b, out) => {
        if (b.crown || b.ry || b.h >= 19 || b.h < 9 || b.w < 17 || (b.y || 0) !== GY_DRIVE) return;
        const q = [R3(), R3(), R3(), R3()]; if (q[0] > 0.42) return;
        const k = 0.56 + 0.14 * q[1], sd = q[2] < 0.5 ? -1 : 1, w0 = b.w, x0 = b.x, fh = 3.1 + 0.5 * ((b.seed * 7.31) % 1), fz = b.front === 4 ? -1 : 1;
        const wd = b.d * (0.58 + 0.24 * q[3]), wh = Math.min(fh * Math.max(2, Math.round(b.h * (0.5 + 0.25 * q[1]) / fh)), b.h - fh);
        b.w = w0 * k; b.x = x0 - sd * w0 * (1 - k) / 2;
        out.push(Object.assign({}, b, { x: x0 + sd * w0 * k / 2, w: w0 * (1 - k), z: b.z + fz * (b.d - wd) / 2, d: wd, h: wh }));
      };
      { const seen = (b) => Math.abs(b.x - LOB.x) < 330 && Math.abs(b.z - CZ) < 215, more = [], wings = [];
        for (const b of blocks) if (seen(b)) cityWing(b, wings);
        for (const b of blocks) if (seen(b)) cityDress(b, more, roofT);
        for (const b of wings) blocks.push(b); for (const b of more) blocks.push(b);
        const moreT = []; for (const b of towers) if (Math.hypot(b.x - LOB.x, b.z - CZ) < 700) cityDress(b, moreT, roofT); for (const b of moreT) towers.push(b);
        WORLD_CITY.wings = wings.length; WORLD_CITY.roofs = more.length + moreT.length; }
      cityBlocks(gLs, blocks, 'the city round the street');
      if (roofT.tanks.length) cityBlocks(gLs, roofT.tanks, "the roofs' water tanks", cityTankGeo());
      if (roofT.tins.length) cityBlocks(gLs, roofT.tins, 'the tin roofs of the low houses', cityRoofGeo());
      if (roofT.hats.length) cityBlocks(gDn, roofT.hats, "the towers' hats", cityHatGeo()); WORLD_CITY.hats = roofT.hats.length;
      WORLD_CITY.tanks = roofT.tanks.length; WORLD_CITY.tins = roofT.tins.length;
      cityLamps(gLs, lamps, "the city's far lamps");
      cityBlocks(gDn, towers, "the city's towers");
      /* (R125.4, 23 Dec 2026) FROM A ROOM, A LOW ROOF WHERE A TOWER STANDS. The towers are the street's alone (above), so from a room their lots were holes: four
         lots in ten near the hotel bare, the low blocks left standing alone on a lit plain (the twelfth floor's side view: one box in a field of lamps). Each
         near tower's lot gets a low block of its own, drawn from a room only, so the city under a window is roofs wall to wall as a city's is. Its own stream
         of numbers: nothing else of the city moves */
      { const R2 = rng(55394), lows = towers.filter(b => b.y === GY_DRIVE && !b.ry && Math.hypot(b.x - LOB.x, b.z - ST.porch) < 240)
          .map(b => Object.assign({}, b, { h: 10.5 + 8.5 * R2(), seed: R2(), crown: 0, lit: 0.08 + R2() * 0.2, tone: R2() * 0.6, cap: 0, tierTop: 0 }));
        { const more = []; for (const b of lows) { b.front = ((b.seed * 977.3) % 1) < 0.5 ? 3 : 4; b.back = 7 - b.front; cityDress(b, more, roofU); } for (const b of more) lows.push(b); }      // (R137) their roofs' things too
        ABOVE55.standing = [blocks, lows];
        if (lows.length) UPONLY.push(cityBlocks(gLs, lows, "the city's low roofs, seen from a room")); WORLD_CITY.lows = lows.length;
        if (roofU.tanks.length) UPONLY.push(cityBlocks(gLs, roofU.tanks, "the low roofs' water tanks, seen from a room", cityTankGeo()));
        if (roofU.tins.length) UPONLY.push(cityBlocks(gLs, roofU.tins, "the low roofs' tin roofs, seen from a room", cityRoofGeo())); }
      cityLamps(gDn, lampsT, "the towers' lamps");
      cityFloor(gLs, LOB.x, GY_ROAD - 0.35, CZ, 3400, [CZ, 38], "the city's floor of lights");
      /* from a room: the built lamps as lights, and the traffic's */
      UPONLY.push(cityLamps(gLs, LAMPS55.map(p => [p[0], p[1], p[2], 1.1, 1.0, 0.5, 0.16, 0, 0]), "the street's own lamps, seen from a room"));
      { const cars = [], LZ = [[ST.road[0] + 2.3, 1], [ST.road[0] + 6.0, 1], [STX.medZ[1] + 2.2, -1], [STX.medZ[1] + 6.2, -1]], LV = [12.4, 14.1, 11.3, 13.2], V = [], R4 = rng(55731);
        for (let i = 0; i < 30; i++) R();                                                                   // (the numbers the fifteen cars took, so whatever follows is dealt as before)
        /* (23 Dec 2026) five to a lane, one speed a lane: each had its own, and once they had bodies two of a lane ran through each other. A bus on the far side, a tuk-tuk each way */
        LZ.forEach(([z, dir], k) => { for (let i = 0; i < 5; i++) { const key = k === 2 && i === 1 ? 'w55bus' : (k === 1 && i === 3) || (k === 3 && i === 2) ? 'w55tuk' : (i * 3 + k) % 4 === 2 ? 'w55suvup' : 'w55carup';
          const hl = key === 'w55bus' ? 5.62 : key === 'w55tuk' ? 1.46 : 2.1, hw = key === 'w55bus' ? 0.95 : key === 'w55tuk' ? 0.36 : 0.62, x0 = i * 132 + (R4() - 0.5) * 84 + k * 37; V.push({ z, dir, v: LV[k], x0, key }); cars.push([z, dir, LV[k], x0, hl, hw]); } });
        UPONLY.push(cityTraffic(gLs, cars, 660, "the traffic's lamps, seen from a room"));
        /* (R153 and R137's "real car bodies on the road seen from the rooms") A BODY UNDER EACH OF THOSE CARS' LAMPS: from the ninth and the twelfth floor the road was four
           lines of lamps with nothing carrying them. The game's own far sedan and SUV cut to under 900 triangles (the street's own cars are 30,000 each and are not drawn from a
           room), their paint as vertex colours, one instanced mesh a kind, each car in a colour of its own, moved by the city's clock exactly as its lamps are (cityTick) */
        { const TINT = [[0.8, 0.8, 0.82], [0.12, 0.12, 0.13], [0.86, 0.32, 0.5], [0.5, 0.08, 0.07], [0.88, 0.72, 0.1], [0.36, 0.38, 0.42], [0.1, 0.16, 0.3], [0.66, 0.66, 0.7]];
          const L = V.map(({ z, dir, v, x0, key }, i) => ({ z, dir, ve: Math.round(v * 1000 / 660) * 660 / 1000 * dir, x0, key, tint: TINT[(i * 3) % TINT.length], ry: key === 'w55bus' || key === 'w55tuk' ? (dir > 0 ? Math.PI : 0) : null }));
          aboveRoad(gLs, L.filter(c => c.ry != null));                                                       // (their noses point to -x in their files)
          for (const key of ['w55carup', 'w55suvup']) { const mine = L.filter(c => c.key === key); if (!mine.length) continue;
            many(key, mine.map(c => ({ x: 0, y: GY_ROAD, z: c.z, ry: c.dir > 0 ? -Math.PI / 2 : Math.PI / 2 })), gLs, 0.3, (made) => { for (const im of made) {
              im.name = "the traffic's bodies, seen from a room"; im.visible = false; im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
              mine.forEach((c, i) => im.setColorAt(i, CARS55.c.setRGB(c.tint[0], c.tint[1], c.tint[2]))); if (im.instanceColor) im.instanceColor.needsUpdate = true;
              UPONLY.push(im); CARS55.sets.push({ im, cars: mine }); } }); } } }
      /* THE VIADUCT'S TWO TRACKS (from a room its deck was a bare dark slab): each two rails on their plinths, the power rail under its pale cover beside it, a
         cable trough down the middle */
      { const ty = 11.8, X0 = LOB.x - STLEN, X1 = LOB.x + STLEN, SIDES = 1 | 2 | 16;   // in lengths (runX): its sides and its top; the two far ends are 620 m off, in the haze
        for (const tz of [ST.rail - 2.0, ST.rail + 2.0]) { for (const rz of [-0.7175, 0.7175]) runX(X0, X1, (a, b) => { boxW(mConcrete, (a + b) / 2, ty + 0.07, tz + rz, b - a, 0.14, 0.36, SIDES); boxW(mGalv, (a + b) / 2, ty + 0.21, tz + rz, b - a, 0.14, 0.07, SIDES); });
          runX(X0, X1, (a, b) => boxW(mLine, (a + b) / 2, ty + 0.2, tz + Math.sign(tz - ST.rail) * 1.28, b - a, 0.16, 0.12, SIDES)); }
        runX(X0, X1, (a, b) => boxW(mConcrete, (a + b) / 2, ty + 0.13, ST.rail, b - a, 0.26, 0.7, SIDES)); }
      flush(gLs);
      aboveBuild(ABOVE55.standing);                                                                        // (R153, R156: the roofs, the lanes, the yard, seen from a room)
      cityMist(gLs, LOB.x, 34, CZ + 72, 1000, 80, 0.13, 0.22, "the city's mist, over the far roofs");
      cityMist(gLs, LOB.x + 60, 80, CZ + 205, 1700, 190, 0.41, 0.28, "the city's mist, among the blocks");
      cityMist(gLs, LOB.x - 90, 150, CZ + 450, 2600, 330, 0.77, 0.32, "the city's mist, before the far towers");
      cityMist(gLs, LOB.x, 80, CZ - 215, 1700, 190, 0.29, 0.24, "the city's mist, behind the hotel");
      for (const o of UPONLY) o.visible = false;
      WORLD_CITY.blocks = blocks.length; WORLD_CITY.towers = towers.length; WORLD_CITY.lamps = lamps.length + lampsT.length; }
    /* where the street hangs for each floor. THE NINTH FLOOR'S ROOMS (914, 916) are on the hotel's FRONT: the tower's face a hand inside their window wall (so nothing
       of it is before the glass), the two rooms 6 m along the front from its middle. THE TWELFTH FLOOR'S (1203, 1205) are on the corridor's other side, so on the hotel's
       BACK: the same hotel standing the same way, their window wall 15.54 m behind its face (the two rooms' depth and the corridor between them), 6 m the other way
       from its middle; they look out over the yards and low blocks behind it, never down on the road they came by. A floor's height in the tower: 4.4 m of ground
       floor and 3.2 m a floor (the tower's own drawing: thirteen floors to 46 m) */
    const UP55 = (() => { const zF = ST.porch - 0.05, o = {};
      for (const [F, a, b, dir, yF, zL, ax] of [[9, ROOMS.r914, ROOMS.r916, 1, 26.8, zF, 6.0], [12, ROOMS.r1203, ROOMS.r1205, -1, 36.4, zF - 15.54, -6.0]]) {
        const xw = a.X(RIN.D) - dir * 0.1, zw = (a.Z(a.W / 2) + b.Z(b.W / 2)) / 2;
        o[F] = { x: xw - zL, y: -yF, z: zw + ax, ry: Math.PI / 2, haze: CITY[F === 9 ? 'w55city9' : 'w55city12'].haze }; }
      return o; })();
    middleCity();                                                                                          // (the ninth floor's middle distance: b_worldv_middle.js)
    let upW = null;

    /* ================================================================ THE TAXI'S CABIN (R69, 22 Dec 2026: "The car interior is
       also no fully built": it had been boxes drawn here). A REAL CAR'S INSIDE now (assets/w55cab.glb, masters/v33.0/cab: "Volvo S90
       Recharge (Free)" by lazercar, CC BY, credited: its outside, badges and glass roof gone, turned to right-hand drive, a taxi's meter, its map, the
       jasmine garland and the plates on its back doors added), DRIVEN ALONG THE STREET'S NEAR LANE toward the hotel on the film's own
       clock (cabAt), so what streams past its windows is the street itself. Its frame: the car faces its own -z, its right (+x) the driver's side
       as Thailand drives; its origin on the road.
       ITS LIGHT: never a light added on screen (v15.1). Eight lamps were baked one at a time in Blender with all their bounces off its
       own leather (what shines in from the left, the right, ahead, behind, above; its dash, its meter, her phone), each point carrying its share of
       each: here every lamp has its own colour from moment to moment, so a shop's pink sign going by lights the whole cabin pink from
       its side. On top of them the street's own lamps, going over one after another: their light comes in through the shapes of
       the windows themselves (`win`, the panes' own outlines), so its patches slide back over the seats, the roof and the faces.
       The people in it are lit by the very same (CABGLSL, c_cast.js cabSkin): each lamp's light six ways where they sit, and the same moving patches */
    const CAB = { bead: { value: 1 }, z: ST.road[0] + 2.3, eye: [0.38, 1.25, 0.86], her: [-0.39, 1.2, 0.9], him: [0.39, 1.24, 0.9], drv: [0.4, 1.23, -0.04],
                  inv: { value: new THREE.Matrix4() }, C: { value: [] }, W: { value: [] }, LP: { value: [new THREE.Vector3(0, 6, -9), new THREE.Vector3(0, 6, 9)] }, LC: { value: [new THREE.Vector3(), new THREE.Vector3()] },
                  win: { value: null }, eyeV: { value: new THREE.Vector3() }, tm: { value: 0 }, scale: [1, 1, 1, 1, 1, 1, 1, 1], cube: null, x: 0, th: 0, ready: false, phone: 0, brake: 0, train: 0, lampK: 1,
      /* (each one's own place in it, his feet's point in the cabin's frame: solved by contact on their posed skin, tools/probes/e5c5cabseat.mjs) and the
         light's balance: the windows' (`amb`), the street lamps' patches (`lamp`), the instruments' and the meter's */
      /* (R154, 23 Dec 2026: "Why is the driver clipping through his seat", his ring round the driver's seat back seen from the back seat, his white shirt showing through it) THE DRIVER
         8.5 cm FURTHER FORWARD. His sitting take was changed at R94 (the library's upright sit, for his shoulders) and his place in the seat never fitted again: his back stood up to
         7 cm behind the seat back's rear face across its whole width (2,096 skin points over five moments of the take; rays from behind the seat, then his posed skin against the
         seat's own surface: scratch b167/drv2.js, drv4.js). Tried at 0, 3, 5, 6.5, 8, 9.5 and 11 cm forward: clear from 8 (1 cm); 8.5 leaves 1.5 cm, his back a hand off the seat's
         top as a man hunched at a wheel sits. The standing motion check reads every rider against their seat now (tools/filmcheck/page.js `seat`) */
      /* (R155, 23 Dec 2026: "Why is he so bent? ... Without clipping at all angles") THE DRIVER FITTED TO HIS SEAT AGAIN, WHOLE, by measure (every point of his posed skin against every
         surface of the cabin, the nearest triangle and which side of it: scratch b167/drvfit.js; R154's place above was fitted to the bent pose that R155 found was a fault of the
         casting, c_cast.js TAKES.driver). A chair's sit does not fit a car's seat: the cushion is 58 cm deep and rises to its front, the floor is 26 cm under it, and at R154's place
         his hip joints stood level with the cushion's top, his shins in its front and his soles 18 cm under the floor (never in a shot: under the dash). So: his place a fourth number,
         his RECLINE (the whole of him tipped back about his seat's point, 14 degrees: with the take's own 12 his back lies on the seat's from his hips to his shoulder blades, pressed
         1 to 3 cm into it as a body presses a seat, his shoulders 5 cm off it, his head 8 cm before the headrest and 6 to 9 cm under the roof); his hip joints 6 cm over the cushion;
         `drvFit` his LEGS laid forward (the engine's own seated legs, P.restLegs: each ankle and each knee's pole in his own frame; his heels on the floor and his toes up on the
         toe board, 20 degrees, as a driver's feet lie; his knees either side of the wheel's lowest part, his thighs 2.6 cm and more under its rim, the right knee turned 6 cm out)
         and his ARMS (each wrist's place over its own thigh, in that thigh's frame, and its elbow's pole in his own: the hand's skin 8 mm clear of the leg, its fingertips 5 cm short
         of the wheel's rim, the elbows turned down off the seat's side and the door; by the shoulder and the elbow alone, c_yfilm.js seatLift). All of it found in the lab on the
         film's own frames from a clean pose (scratch b167/apply.js: every bone first set to the take's own value, as the mixer writes no bone again whose value did not change and
         eight fitting rounds had left 15 degrees of turn on a foot) and read back through this code at seven moments of the ride (b167/drvcheck.js). What is left, said plainly: the
         seat's foam where he sits in it (his buttocks and the backs of his thighs 4.5 cm into the cushion, his left thigh 2.5 cm into its side bolster, his lower back 2 to 2.7 cm
         into the seat back: as a body presses a seat, hidden by himself); nothing hard is touched (the wheel, the door, the console, the floor, the roof) */
      /* (24 Dec 2026: THE TWO OF THEM LEAN BACK IN THEIR SEATS, 8 degrees, as people do after a flight. The judge: "she sits bolt upright, off the seat back", "he sits to attention, chest out". Their takes hold a back 6 degrees back (his) and 2 forward (hers); a taxi's seat back leans twenty-odd. Each is tipped about the hips' own
         line and moved toward the front by as much as their head would have gone back, so every face stands where the taxi's shots were made for it) */
      seats: { cheryl: [-0.39, 0.1395, 0.8277, 8 * Math.PI / 180], zavier: [0.39, 0.0216, 0.7414, 8 * Math.PI / 180], driver: [0.42, 0.06, -0.39, 14 * Math.PI / 180] },
      /* (R235, 24 Dec 2026: "Look at how strange zavier's body pose is in the taxi", both his elbows ringed) HE SITS AS A MAN SITS IN THE BACK OF A CAR. The lift that keeps a seated body's hands on its legs (c_yfilm.js seatLift) had
         read the hem of his cardigan on his lap as his leg, and raised both his elbows by its very limit, 16 cm: his upper arms stood 60 degrees up from hanging, the elbows 11 and 13 cm out from his shoulders, the cardigan's
         hem floating in the hoop between. Now his arms have places of their own, as the driver's have: each wrist over its own thigh, the left further to the knee than the right, no two alike; each elbow by his side (5 and 3 cm
         out). Found in the lab on the film's own frames at 27.5 and 38.6 s: his palms on his jeans (0 to 5 mm clear), his sleeves pressed 1.2 to 1.5 cm into them as a sleeve lies, both clear of his own sides */
      zavArms: { Left: { at: [-0.015, 0.150, -0.142], pole: [0.90, 0.6, -0.75] }, Right: { at: [0.015, 0.130, -0.140], pole: [-0.90, 0.6, -0.75] } },      // (R237: found again for his open shoulders and his straight back, tools/shoulders.mjs: higher and further from his knees, his hands lie on the middle of his thighs, both elbows bent 35 to 48 degrees, by his sides)
      /* HER ARMS IN THE TAXI, AND ASLEEP IN HER CHAIR (24 Dec 2026, a judge asked for the first time what a real person would not do: "she sits bolt upright ... elbows spread as if holding a steering wheel"). The same rule that had raised his: it read the hem of her shirt on her lap as her leg. Measured on her posed skin: her hands
         hung 5 and 6 cm over her thighs, her elbows 12 cm outside her shoulders (28 and 30 degrees; a person at rest 10 to 20); asleep, 9 and 10 cm over them. Each hand on its own thigh now, the right further to the knee than the left, 0.1 to 0.6 cm off her trousers the whole ride, her elbows 9 to 17 degrees out. (In her thigh's own
         frame, which is in centimetres on her rig) */
      herArms: { Left: { at: [-3.0, 17.6, -10.3], pole: [0.50, 0.30, -0.55] }, Right: { at: [3.6, 19.2, -11.2], pole: [-0.50, 0.30, -0.55] } },
      herLap: { Left: { at: [-3.2, 15.4, -16.0], pole: [0.48, 0.30, -0.45] }, Right: { at: [3.4, 16.8, -13.6], pole: [-0.48, 0.30, -0.45] } },
      drvFit: { legs: { Left: { ank: [0.0894, 0.1771, 0.4976], pole: [0.1785, 0.986, 0.1713], footQ: [0.88086, 0.18022, 0.07788, 0.43075] }, Right: { ank: [-0.0606, 0.1768, 0.4975], pole: [-0.2534, 0.9813, 0.1691], footQ: [-0.83315, 0.27829, 0.07671, -0.47174] } },
                arms: { Left: { at: [0.0372, 0.0125, -0.1856], pole: [0.2691, 0.5122, -0.1506] }, Right: { at: [-0.1099, 0.0341, -0.1746], pole: [-0.2259, 0.5112, -0.1508] } } },
      g: { amb: 2.0, side: 1.15, lamp: 0.28, dash: 1.0, meter: 0.45, phone: 0.72 } };
    for (let i = 0; i < 8; i++) CAB.C.value.push(new THREE.Vector3()); for (let i = 0; i < 5; i++) CAB.W.value.push(new THREE.Vector3());
    const cabG = new THREE.Group(); cabG.name = "the taxi's cabin (F0)"; cabG.visible = false; gL.add(cabG);
    /* how far a way from a point of the cabin is open to the night (0..1): through the side windows, the windscreen, the rear glass */
    const CABGLSL = 'uniform sampler2D uWin;\nuniform vec3 uLP[2];\nuniform vec3 uLC[2];\n'
      + 'float cabSide(vec3 P, vec3 l) { float s = l.x < 0.0 ? -1.0 : 1.0, t = (s * 0.80 - P.x) / (abs(l.x) < 1e-4 ? s * 1e-4 : l.x); if (t < 0.0) return 0.0; vec3 h = P + l * t; vec2 u = vec2((h.z + 0.80) / 2.30, (h.y - 1.05) / 0.45); return any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0))) ? 0.0 : texture2D(uWin, vec2(u.x, u.y)).r; }\n'
      + 'float cabPane(vec3 P, vec3 l, vec2 A, vec2 D, float len, float hw, int c) { vec3 n = normalize(vec3(0.0, abs(D.y), -D.x * sign(D.y))); float d = dot(n, l); if (abs(d) < 1e-4) return 0.0; float t = dot(n, vec3(0.0, A) - P) / d; if (t < 0.0) return 0.0; vec3 h = P + l * t;\n'
      + '  vec2 u = vec2(h.x / hw * 0.5 + 0.5, dot(h.yz - A, D) / len); if (any(lessThan(u, vec2(0.0))) || any(greaterThan(u, vec2(1.0)))) return 0.0; vec3 m = texture2D(uWin, u).rgb; return c == 1 ? m.g : m.b; }\n'
      + 'float cabFront(vec3 P, vec3 l) { return cabPane(P, l, vec2(1.068, -1.244), vec2(0.4022, 0.9156), 0.9797, 0.76, 1); }\n'
      + 'float cabBack(vec3 P, vec3 l) { return cabPane(P, l, vec2(1.168, 2.064), vec2(0.3255, -0.9455), 0.8694, 0.68, 2); }\n'
      + 'float cabOpen(vec3 P, vec3 l) { float a = cabSide(P, l); return max(a, l.z < 0.0 ? cabFront(P, l) : cabBack(P, l)); }\n';
    /* (FRAMES, 23 Dec 2026) THE MAP ON ITS SCREEN GOES WITH THE RIDE: it said "350 m" and "1.2 km" with the cab standing at the hotel's doors. Two more pictures of it, side by side on one sheet
       (drawn once here, on the chip before the film: nothing is uploaded on the way), and which shows a number: 0 the cabin's own, 1 the turn in, 2 there. `CAB.navK` */
    CAB.nav = { value: null }; CAB.navK = { value: 0 };
    { const [c, x] = wCanvas(1024, 640), r = rng(55610); x.fillStyle = '#121820'; x.fillRect(0, 0, 1024, 640); const rr = (a, b, w, h, q) => { x.beginPath(); if (x.roundRect) x.roundRect(a, b, w, h, q); else x.rect(a, b, w, h); x.fill(); };
      for (const n of [0, 1]) { x.save(); x.beginPath(); x.rect(n * 512, 0, 512, 640); x.clip(); x.translate(n * 512, 0); x.lineCap = 'round'; x.lineJoin = 'round';
        x.strokeStyle = '#26303c'; for (let i = 0; i < 20; i++) { x.lineWidth = 6 + r() * 9; const a = r() * 640, b = r() * 512; x.beginPath(); x.moveTo(0, a); x.lineTo(512, a + (r() - 0.5) * 260); x.stroke(); x.beginPath(); x.moveTo(b, 0); x.lineTo(b + (r() - 0.5) * 200, 640); x.stroke(); }
        x.strokeStyle = '#3a4656'; x.lineWidth = 30; x.beginPath(); x.moveTo(256, 660); x.lineTo(256, 90); x.stroke();
        const py = n ? 372 : 268; x.strokeStyle = '#428eff'; x.lineWidth = 22; x.beginPath(); if (!n) { x.moveTo(256, 520); x.lineTo(256, py + 30); x.quadraticCurveTo(256, py, 226, py); x.lineTo(150, py); } else { x.moveTo(256, py + 40); x.lineTo(256, py); } x.stroke();
        const pin = n ? [256, py - 10] : [140, py - 8]; x.fillStyle = '#ff5a4a'; x.beginPath(); x.moveTo(pin[0], pin[1]); x.bezierCurveTo(pin[0] - 44, pin[1] - 46, pin[0] - 30, pin[1] - 104, pin[0], pin[1] - 104); x.bezierCurveTo(pin[0] + 30, pin[1] - 104, pin[0] + 44, pin[1] - 46, pin[0], pin[1]); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(pin[0], pin[1] - 68, 13, 0, 7); x.fill();
        const ay = n ? py + 62 : 520; x.fillStyle = '#ebf2ff'; x.beginPath(); x.moveTo(256, ay - 44); x.lineTo(222, ay + 30); x.lineTo(256, ay + 10); x.lineTo(290, ay + 30); x.closePath(); x.fill();
        x.fillStyle = '#185c42'; rr(14, 14, 484, 96, 16); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left'; x.font = '600 44px "Helvetica Neue", Arial, sans-serif';
        if (!n) { x.beginPath(); x.moveTo(62, 58); x.lineTo(90, 36); x.lineTo(90, 50); x.lineTo(120, 50); x.lineTo(120, 90); x.lineTo(106, 90); x.lineTo(106, 65); x.lineTo(90, 65); x.lineTo(90, 80); x.closePath(); x.fill(); x.fillText('40 m', 140, 64); } else x.fillText('You have arrived', 66, 64);
        x.fillStyle = '#1c222c'; rr(14, 552, 484, 74, 14); x.fillStyle = '#78dc96'; x.font = '600 38px "Helvetica Neue", Arial, sans-serif'; x.fillText('23:42', 74, 591); x.fillStyle = '#dce2ec'; x.font = '34px "Helvetica Neue", Arial, sans-serif'; x.textAlign = 'right'; x.fillText(n ? 'Hotel' : '0 min', 446, 591); x.restore(); }
      const t = tex(done(THREE, c, false)); t.flipY = false; t.anisotropy = 4; CAB.nav.value = t; }
    const cabMat = (extra) => new THREE.ShaderMaterial(Object.assign({
      uniforms: { uMap: { value: null }, uNr: { value: null }, uCabInv: CAB.inv, uC: CAB.C, uW: CAB.W, uWin: CAB.win, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV, uNav: CAB.nav, uNavK: CAB.navK },
      vertexShader: 'attribute vec4 _l0;\nattribute vec4 _l1;\nuniform mat4 uCabInv;\nvarying vec2 vU;\nvarying vec3 vP;\nvarying vec3 vN;\nvarying vec4 vA;\nvarying vec4 vB;\n'
        + 'void main() { vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = (uCabInv * w).xyz; vN = mat3(uCabInv) * (mat3(modelMatrix) * normal); vA = _l0 * _l0; vB = _l1 * _l1; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: '#include <common>\nuniform sampler2D uMap;\nuniform sampler2D uNr;\nuniform vec3 uC[8];\nuniform vec3 uW[5];\nuniform vec3 uEye;\nuniform sampler2D uNav;\nuniform float uNavK;\nvarying vec2 vU;\nvarying vec3 vP;\nvarying vec3 vN;\nvarying vec4 vA;\nvarying vec4 vB;\n' + CABGLSL
        + 'float bn(vec3 N, vec3 G, vec3 d) { return (0.40 + max(dot(N, d), 0.0)) / (0.40 + max(dot(G, d), 0.0)); }\n'
        + 'void main() {\n  vec4 T = texture2D(uMap, vU); T.a = clamp((1.0 - T.a) / 0.9, 0.0, 1.0); vec2 navU = vec2(vU.x * 8.0 - 6.0, (vU.y * 2048.0 - 1024.0) / 640.0); vec3 navT = texture2D(uNav, vec2((clamp(navU.x, 0.004, 0.996) + max(uNavK - 1.0, 0.0)) * 0.5, clamp(navU.y, 0.0, 1.0))).rgb; if (uNavK > 0.5 && navU.x > 0.0 && navU.x < 1.0 && navU.y > 0.0 && navU.y < 1.0) T = vec4(navT, 0.0); vec3 q = texture2D(uNr, vU).rgb; vec3 V = normalize(uEye - vP), G = normalize(vN); if (dot(G, V) < 0.0) G = -G;\n'
        + '  vec3 p0 = dFdx(vP), p1 = dFdy(vP); vec2 s0 = dFdx(vU), s1 = dFdy(vU); vec3 b1 = cross(p1, G), b0 = cross(G, p0), Tx = b1 * s0.x + b0 * s1.x, Ty = b1 * s0.y + b0 * s1.y; float dm = max(dot(Tx, Tx), dot(Ty, Ty)), sc = dm == 0.0 ? 0.0 : inversesqrt(dm) * (dot(cross(p0, p1), G) < 0.0 ? -1.0 : 1.0);\n'
        + '  vec2 m = q.xy * 2.0 - 1.0; vec3 N = normalize(Tx * (m.x * sc) + Ty * (m.y * sc) + G * sqrt(max(0.05, 1.0 - dot(m, m))));\n'
        + '  vec3 E = uC[0] * vA.x * bn(N, G, vec3(-1.0, 0.0, 0.0)) + uC[1] * vA.y * bn(N, G, vec3(1.0, 0.0, 0.0)) + uC[2] * vA.z * bn(N, G, vec3(0.0, 0.2, -0.98)) + uC[3] * vA.w * bn(N, G, vec3(0.0, 0.2, 0.98)) + uC[4] * vB.x * bn(N, G, vec3(0.0, 1.0, 0.0)) + uC[5] * vB.y + uC[6] * vB.z + uC[7] * vB.w;\n'
        /* (26 Dec 2026: rows of pale dots along the grab handle's edge and the doors' trims: a shine a point wide on an edge that turns inside one point of the picture, there in one and gone in the next. Where the shape itself turns so fast, its shine is spread by as much (the variance of the normal over a point, Tokuyoshi and Kaplanyan 2019); everywhere else nothing is changed) */
        + '  vec3 g0 = dFdx(normalize(vN)), g1 = dFdy(normalize(vN)); float ro = clamp(q.b, 0.06, 1.0), al = ro * ro, tv = min(max(0.0, 0.5 * (dot(g0, g0) + dot(g1, g1)) - 0.01), 0.25); if (tv > 0.0) { al = sqrt(min(1.0, al * al + tv)); ro = sqrt(al); }\n'
        + '  float sm = 1.0 - ro, nv = max(dot(N, V), 1e-3); vec3 F0 = mix(vec3(0.04), T.rgb, T.a), F = F0 + (max(vec3(sm), F0) - F0) * pow(1.0 - nv, 5.0) * (1.0 - 3.6 * tv), S = vec3(0.0);\n'
        + '  for (int i = 0; i < 2; i++) { vec3 l = uLP[i] - vP; float d2 = dot(l, l); l *= inversesqrt(d2); float nl = dot(N, l); if (nl > 0.0) { vec3 I = uLC[i] * (nl * 60.0 / d2 * cabOpen(vP, l)); E += I; vec3 h = normalize(l + V); float nh = max(dot(N, h), 0.0), D = al / max(1e-4, (nh * nh * (al * al - 1.0) + 1.0)); S += I * F * min(D * D * 0.25, 30.0); } }\n'
        + '  E /= 1.0 + 2.6 * max(0.0, dot(E, vec3(0.30, 0.55, 0.15)) - 0.12);\n'     // (a film's shoulder: a shelf under the rear glass never burns out white behind them)
        + '  vec3 R = reflect(-V, N); float ws = cabSide(vP, R), wf = R.z < 0.0 ? cabFront(vP, R) : 0.0, wb = R.z >= 0.0 ? cabBack(vP, R) : 0.0, up = smoothstep(-0.1, 0.35, R.y);\n'
        + '  vec3 sees = (R.x < 0.0 ? uW[0] : uW[1]) * (ws * (1.0 - 0.55 * up)) + uW[2] * wf + uW[3] * wb; S += F * mix(E * 0.55, sees + E * 0.18, sm * sm);\n'
        + '  vec3 c = T.rgb * (1.0 - T.a) * E + S; vec2 px = vec2(vU.x * 4096.0, vU.y * 2048.0);\n'
        + '  if (px.x > 3072.0 && px.y > 1024.0) { if (px.x < 3584.0 && px.y < 1664.0) c += T.rgb * uW[4].x; else if (px.y > 1700.0 && px.x < 3840.0) c += T.rgb * T.rgb * uW[4].y; }\n'
        + '  gl_FragColor = vec4(c, 1.0);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}' }, extra || {}));
    /* THE GLASS, wet: beads the rain has just left and runs of it creeping back with the car's going, each a small lens: it shows the lights
       outside upside down, bright at its foot, dark at its rim, and glints as a street lamp goes over. One drawn sheet: a bead's slope in red
       and green, its body in blue, the runs in alpha */
    const wetT = (() => { const N = 512, H = new Float32Array(N * N), B0 = new Float32Array(N * N), r = rng(55410), px = new Uint8Array(N * N * 4);
      const bead = (cx, cy, R, el) => { const Y = R * el; for (let y = Math.floor(cy - Y - 1); y <= cy + Y + 1; y++) for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) { const u = (x - cx) / R, v = (y - cy) / Y, d = u * u + v * v; if (d >= 1) continue; const i = ((y + N) % N) * N + ((x + N) % N), h = Math.sqrt(1 - d) * R; if (h > H[i]) { H[i] = h; B0[i] = Math.min(1, (1 - d) * 3); } } };
      for (let i = 0; i < 1500; i++) bead(r() * N, r() * N, 0.8 + Math.pow(r(), 3) * 3.2, 1); for (let i = 0; i < 150; i++) bead(r() * N, r() * N, 2.0 + Math.pow(r(), 2) * 2.9, 1 + r() * 0.35);
      for (let i = 0; i < 9; i++) { let x = r() * N, y = r() * N; const n = 26 + r() * 60; for (let k = 0; k < n; k++) { bead(x, y, 1.3 + r() * 1.1, 1.2); y += 2.4; x += (r() - 0.5) * 1.5; } bead(x, y, 2.7 + r() * 1.4, 1.25); }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, dx = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N], dy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x], k = 1 / Math.sqrt(dx * dx + dy * dy + 4);
        px[i * 4] = 127.5 + 127.5 * Math.max(-1, Math.min(1, -dx * k * 1.2)); px[i * 4 + 1] = 127.5 + 127.5 * Math.max(-1, Math.min(1, -dy * k * 1.2)); px[i * 4 + 2] = 255 * B0[i]; px[i * 4 + 3] = 255; }
      const t = new THREE.DataTexture(px, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; madeTex.push(t); return t; })();
    const mWet = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uWet: { value: wetT }, uBead: CAB.bead, uCabInv: CAB.inv, uW: CAB.W, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV, uT: CAB.tm, uFaceA: { value: new THREE.Vector3(CAB.her[0], 1.225, CAB.her[2]) }, uFaceB: { value: new THREE.Vector3(CAB.him[0], 1.25, CAB.him[2]) } },
      vertexShader: 'uniform mat4 uCabInv;\nvarying vec2 vU;\nvarying vec3 vP;\nvarying vec3 vN;\nvoid main() { vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = (uCabInv * w).xyz; vN = mat3(uCabInv) * (mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: '#include <common>\nuniform sampler2D uWet;\nuniform float uBead;\nuniform vec3 uW[5];\nuniform vec3 uLP[2];\nuniform vec3 uLC[2];\nuniform vec3 uEye;\nuniform float uT;\nuniform vec3 uFaceA;\nuniform vec3 uFaceB;\nvarying vec2 vU;\nvarying vec3 vP;\nvarying vec3 vN;\n'
        + 'float offFace(vec3 F, vec3 d) { vec3 a = F - uEye; return dot(a, d) < 0.0 ? 1.0 : smoothstep(0.09, 0.21, length(cross(a, d))); }\n'
        + 'void main() { vec3 V = normalize(uEye - vP), G = normalize(vN); if (dot(G, V) < 0.0) G = -G; bool sd = abs(G.x) > 0.6; float s = sd ? sign(vP.x) : 0.0;\n'
        + '  vec2 u1 = vU * 3.4, u2 = vU * 2.3 + vec2(0.37, 0.61); u2 += sd ? vec2(-uT * 0.030, uT * 0.010) : vec2(0.0, -uT * 0.022); vec4 a = texture2D(uWet, u1), b = texture2D(uWet, u2); float ff = min(offFace(uFaceA, -V), offFace(uFaceB, -V)), k = max(a.b, b.b) * mix(0.16, 1.0, ff) * uBead; vec2 n = (b.b > a.b ? b.xy : a.xy) * 2.0 - 1.0;\n'
        + '  vec3 near = sd ? (s < 0.0 ? uW[0] : uW[1]) : (vP.z < 0.0 ? uW[2] : uW[3]); vec3 c = near * (0.10 + 1.15 * smoothstep(-0.15, 0.95, -n.y)) * k;\n'
        + '  for (int i = 0; i < 2; i++) { vec3 l = normalize(uLP[i] - vP); vec2 q = sd ? vec2(l.z, l.y) : vec2(l.x, l.y); float g = max(dot(normalize(vec3(n * 0.9, 0.5)), normalize(vec3(q, 0.35))), 0.0), d2 = dot(uLP[i] - vP, uLP[i] - vP); c += uLC[i] * (60.0 / d2) * (pow(g, 26.0) * 2.4 * k + 0.012); }\n'
        + '  float fr = pow(1.0 - max(dot(G, V), 0.0), 4.0); float al = clamp(k * (0.16 + 0.55 * dot(n, n)) + 0.05 + 0.25 * fr, 0.0, 0.8); gl_FragColor = vec4(c, al);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}' });
    /* ITS PINK SIDE (a Bangkok taxi's paint), drawn only while the lens is out beside it, looking in at her window; and (25 Dec 2026) the same one turned over for his: from his side one looked straight through the car, two black lines across his jacket. One shader: the side's own light, and which way it faces */
    /* (25 Dec 2026, a judge of the finished chapter: "the pink paint bone dry and matte beside a glass covered in drops") THE SAME RAIN ON THE PAINT: the glass's own sheet of beads laid over the side by its place on the car, as big as they are on the pane. A bead on paint is a small lens on colour: the pink under it deeper at its top, gathered bright at its foot, a point of the street's lamp in it as one goes over; and the skin of water between them gives the
       lit shops back a little more than dry paint does */
    const cabSkinM = (i, s) => new THREE.ShaderMaterial({ uniforms: { uCabInv: CAB.inv, uWS: { value: CAB.W.value[i] }, uS: { value: s }, uLP: CAB.LP, uLC: CAB.LC, uEye: CAB.eyeV, uWet: { value: wetT }, uBead: CAB.bead },
      vertexShader: 'uniform mat4 uCabInv;\nvarying float vD;\nvarying vec3 vP;\nvarying vec3 vN;\nvoid main() { vD = uv.x; vec4 w = modelMatrix * vec4(position, 1.0); vP = (uCabInv * w).xyz; vN = mat3(uCabInv) * (mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: '#include <common>\nuniform sampler2D uWet;\nuniform float uBead;\nuniform vec3 uWS;\nuniform float uS;\nuniform vec3 uLP[2];\nuniform vec3 uLC[2];\nuniform vec3 uEye;\nvarying float vD;\nvarying vec3 vP;\nvarying vec3 vN;\n'
        + 'void main() { vec3 V = normalize(uEye - vP), N = normalize(vN); if (dot(N, V) < 0.0) N = -N; vec3 b = vD > 0.5 ? vec3(0.018) : vec3(0.72, 0.055, 0.20), R = reflect(-V, N); float f = 0.045 + 0.955 * pow(1.0 - max(dot(N, V), 0.0), 5.0);\n'
        + '  vec3 E = uWS * (0.30 + 0.70 * max(uS * N.x, 0.0)) + vec3(0.012, 0.014, 0.022) * (0.5 + 0.5 * N.y); vec3 env = uWS * 1.5 * smoothstep(-0.25, 0.05, R.y) * (1.0 - smoothstep(0.35, 0.9, R.y)) + vec3(0.02, 0.024, 0.04); vec3 S = env * f * (1.0 + 0.8 * uBead);\n'
        + '  vec2 wu = vec2(vP.z, vP.y) * 3.4; vec4 wa = texture2D(uWet, wu), wb = texture2D(uWet, wu * 0.68 + vec2(0.37, 0.61)); float wk = max(wa.b, wb.b) * uBead * step(abs(N.y), 0.94); vec2 wn = (wb.b > wa.b ? wb.xy : wa.xy) * 2.0 - 1.0; float foot = smoothstep(-0.15, 0.95, -wn.y);\n'
        + '  for (int i = 0; i < 2; i++) { vec3 l = uLP[i] - vP; float d2 = dot(l, l); l *= inversesqrt(d2); float k = 60.0 / d2, nl = max(dot(N, l), 0.0), nh = max(dot(N, normalize(l + V)), 0.0); E += uLC[i] * nl * k; S += uLC[i] * k * nl * (pow(nh, 420.0) * 9.0 + pow(nh, 40.0) * 0.25); S += uLC[i] * k * wk * 1.6 * pow(max(dot(normalize(vec3(wn * 0.9, 0.5)), normalize(vec3(l.z, l.y, 0.35))), 0.0), 26.0); }\n'
        + '  gl_FragColor = vec4(b * E * mix(1.0, 0.55 + 1.15 * foot, wk) + uWS * wk * (0.03 + 0.22 * foot * foot) + S, 1.0);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}' }), mCabSkin = cabSkinM(0, -1), mCabSkinR = cabSkinM(1, 1);
    /* (R76, 22 Dec 2026) his backpack (the one he puts on his rack upstairs) stood on the seat between them: two friends travelling, each at their own window */
    if (have(WK.bag)) place('cabBag', WK.bag, 0.02, 0.53, 0.90, 0.12, { parent: cabG, h: 0.56, done: (m) => { CAB.bag = m; if (CAB.onBag) CAB.onBag(m); } });
    { const g = place('cab', 'w55cab', 0, 0, 0, 0, { parent: cabG, done: (m) => { m.traverse(o => { if (o.isMesh) o.encFirst = -1; });      // (v34.0, H-SPEED: drawn after the people in it and before the street: tools/patchthree.mjs, who stands in front is drawn first)
      const mc = cabMat(), ud = m.userData && m.userData.lamps ? m.userData : (m.children[0] && m.children[0].userData.lamps ? m.children[0].userData : null); let d = ud;
        m.traverse(o => { if (!d && o.userData && o.userData.lamps) d = o.userData; });
        m.traverse(o => { if (!o.isMesh) return; const s = o.material, nm = (s && s.name) || o.name; o.castShadow = o.receiveShadow = false; o.frustumCulled = false;
          if (nm === 'win') { CAB.win.value = s.map; s.map.colorSpace = THREE.NoColorSpace; s.map.generateMipmaps = false; s.map.minFilter = THREE.LinearFilter; s.map.wrapS = s.map.wrapT = THREE.ClampToEdgeWrapping; s.map.needsUpdate = true; o.visible = false; return; }
          if (nm === 'glass') { o.material = mWet; o.renderOrder = 3; return; }
          if (nm === 'skin') { o.material = mCabSkin; CAB.skin = o; o.visible = false; return; }
          if (s.map) { mc.uniforms.uMap.value = s.map; s.map.anisotropy = 4; madeTex.push(s.map); } if (s.normalMap) { mc.uniforms.uNr.value = s.normalMap; s.normalMap.anisotropy = 4; madeTex.push(s.normalMap); } o.material = mc; if (/garland/.test(o.name)) CAB.garland = o; });
        /* (R267, 25 Dec 2026, a judge of her at the taxi's window: "a strip of what looks like her striped blouse shows through the door below the window seal") The model's rubber seal stands two millimetres clear of the door's own panel, and seen a little from above one looked in between them. A black strip closes it from behind, four millimetres in, along the seal's own line
           (found by looking along the door from the film's lens: at 0.84 m from the middle it lies 1.0852 m up by the wheel's side of the front seat and rises 24.7 mm a metre toward the back); a child of the door's skin, so his side, its mirror, has it too */
        if (CAB.skin) { const o = CAB.skin; cabG.updateMatrixWorld(true); const M = new THREE.Matrix4().copy(o.matrixWorld).invert().multiply(cabG.matrixWorld), v = new THREE.Vector3(), P = [], at = (y, z) => { v.set(-0.836, y + 1.0852 + 0.0247 * z, z).applyMatrix4(M); return [v.x, v.y, v.z]; }, A = at(-0.007, -0.72), B2 = at(-0.007, 1.06), C2 = at(0.007, 1.06), D = at(0.007, -0.72); P.push(...A, ...B2, ...C2, ...A, ...C2, ...D);
          const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const q = new THREE.Mesh(g2, B({ color: 0x050505, side: THREE.DoubleSide })); q.name = "the door's seal, closed behind"; q.frustumCulled = false; o.add(q); }
        if (CAB.skin) { const o = CAB.skin, r = CAB.skinR = o.clone(); r.name = o.name + ' (his side)'; r.material = mCabSkinR; r.position.x = -o.position.x; r.scale.x = -o.scale.x; r.frustumCulled = false; r.visible = false; o.parent.add(r); }
        if (d) { CAB.scale = d.scale; CAB.cube = d.cube; if (CAB.garland && d.garland) { const h = new THREE.Group(); h.position.fromArray(d.garland); const p = CAB.garland.parent; p.add(h); h.add(CAB.garland); CAB.garland.position.set(0, 0, 0); CAB.garland = h; } }
        /* (26 Dec 2026, one look over every shot at full size: "torn edges in the roof lining") The lining's border round the rear window is ragged in its own paint, where a real car has a rubber. So it has one
           (its line read off the model itself, a point every four or five centimetres, in its millimetres; the roof's opening was the other: tools/cabblind.mjs) */
        for (const [mm, r, shut, hex, nm] of [[[-588, 1186, 1922, -610, 1197, 1885, -624, 1211, 1845, -627, 1227, 1804, -626, 1244, 1762, -624, 1260, 1721, -623, 1275, 1679, -621, 1291, 1637, -619, 1307, 1595, -618, 1322, 1553, -616, 1331, 1510, -614, 1351, 1473, -610, 1365, 1431, -606, 1379, 1389, -597, 1394, 1347, -578, 1408, 1310, -538, 1418, 1295, -493, 1423, 1296, -449, 1426, 1299, -404, 1428, 1303, -360, 1430, 1307, -315, 1432, 1311, -271, 1434, 1314, -226, 1436, 1317, -182, 1438, 1319, -137, 1439, 1321, -92, 1441, 1322, -48, 1441, 1322, -3, 1442, 1323, 42, 1441, 1323, 87, 1441, 1322, 131, 1440, 1321, 176, 1438, 1319, 221, 1437, 1317, 265, 1435, 1314, 310, 1433, 1311, 354, 1431, 1308, 399, 1428, 1304, 443, 1426, 1300, 488, 1423, 1296, 532, 1419, 1294, 573, 1410, 1307, 596, 1396, 1342, 605, 1381, 1383, 610, 1367, 1425, 613, 1347, 1465, 616, 1332, 1506, 618, 1323, 1550, 619, 1308, 1592, 621, 1292, 1633, 622, 1277, 1675, 624, 1261, 1717, 626, 1245, 1759, 627, 1229, 1801, 624, 1212, 1842, 612, 1198, 1882, 586, 1189, 1917], 0.0085, false, 0x070707, "the rear window's rubber"]]) {
          const V = []; for (let i = 0; i < mm.length; i += 3) V.push(new THREE.Vector3(mm[i] / 1000, mm[i + 1] / 1000, mm[i + 2] / 1000)); const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(V, shut), V.length * 2, r, 6, shut); owned.push(tg);
          const q = new THREE.Mesh(tg, B({ color: hex, fog: false })); q.name = nm; q.castShadow = q.receiveShadow = false; q.frustumCulled = false; q.encFirst = -1; cabG.add(q); }
        CAB.ready = true; } }); void g; }
    /* WHAT THE CABIN'S LAMPS ARE, a moment at a time. The shops on her side, each front its own colour as wide as a shophouse (5.5 m), the
       next one's taking over as it goes by; the far side of the road with a car's headlamps coming the other way; the road ahead, red
       when the driver brakes; the headlamps behind; the sky; the dash and the meter; her phone. `under` 0..1 the porch's lit soffit over it */
    /* what the row on the taxi's side gives a face at its window, x along the street: every lit shopfront and hanging sign there, by the share of the
       window's view it fills (a front `w` to each side, 5.4 m away), so the light on her is the shop going by */
    function shopGlow(x, out) { out[0] = out[1] = out[2] = 0; for (const q of STREETGLOW) { if (q.f < 0) continue; const d = q.x - x; if (d > 16 || d < -16) continue; const a = (d - q.w) / 5.4, b = (d + q.w) / 5.4, k = (b / Math.sqrt(1 + b * b) - a / Math.sqrt(1 + a * a)) * 1.35 / (1 + (d / 9) * (d / 9)); out[0] += q.c[0] * k; out[1] += q.c[1] * k; out[2] += q.c[2] * k; } return out; }
    function cabLight(x, t, under = 0) {
      const C = CAB.C.value, S = CAB.scale, W = CAB.W.value, o = 1 - under, G = CAB.g, GN = [G.amb * (1 + (G.side - 1) * o), G.amb, G.amb, G.amb, G.amb, G.dash, G.meter, G.phone], set = (i, r, g, b) => C[i].set(r * S[i] * GN[i], g * S[i] * GN[i], b * S[i] * GN[i]);
      shopGlow(x + 0.4, _cbA); const br = 0.40 * o; W[0].set(0.030 * o + _cbA[0] * br + 0.55 * under, 0.026 * o + _cbA[1] * br + 0.44 * under, 0.030 * o + _cbA[2] * br + 0.30 * under); set(0, W[0].x, W[0].y, W[0].z);
      const n = Math.floor(t / 3.7), pass = Math.exp(-Math.pow((t - n * 3.7 - 0.8 - h1c(n) * 2.0) / 0.42, 2)) * o; W[1].set(0.085 + 0.40 * pass, 0.105 + 0.38 * pass, 0.150 + 0.34 * pass); set(1, W[1].x, W[1].y, W[1].z);
      const bk = CAB.brake; W[2].set(0.095 * o + 0.42 * bk + 0.5 * under, 0.060 * o + 0.02 * bk + 0.42 * under, 0.070 * o + 0.02 * bk + 0.30 * under); set(2, W[2].x, W[2].y, W[2].z);
      const hb = 0.8 + 0.2 * Math.sin(t * 0.9) * Math.sin(t * 2.3 + 1.0); W[3].set(0.135 * hb * o + 0.1 * under, 0.118 * hb * o + 0.09 * under, 0.092 * hb * o + 0.07 * under); set(3, W[3].x, W[3].y, W[3].z);
      /* (a train going over: its lit windows one after another, slowly enough to be easy on the eyes, from above and the road's side) */
      const tn = CAB.train * (0.55 + 0.45 * Math.sin(t * 2 * Math.PI * 2.4)); W[1].x += 0.40 * tn; W[1].y += 0.47 * tn; W[1].z += 0.54 * tn; set(1, W[1].x, W[1].y, W[1].z);
      set(4, 0.030 + 0.10 * under + 0.10 * tn, 0.036 + 0.085 * under + 0.125 * tn, 0.055 + 0.06 * under + 0.155 * tn); set(5, 0.16, 0.24, 0.34); set(6, 0.42, 0.045, 0.03); const ph = CAB.phone; set(7, 0.55 * ph, 0.68 * ph, 0.9 * ph); W[4].set(0.95, 1.5, 0);
      /* the two street lamps nearest on her kerb: 7.6 m up, on their arms over the lane */
      /* (R85: the cab crawling, a bright shop's light stands on her face for ten seconds: held to what a face can take) */
      { const lim = 0.30, v = W[0], q = Math.max(v.x, v.y, v.z); if (q > lim) { const k = (lim + (q - lim) * 0.18) / q; v.multiplyScalar(k); set(0, v.x, v.y, v.z); } }
      const f0 = (x - LAMPX(0)) / 25, i0 = Math.floor(f0); for (let j = 0; j < 2; j++) { const lx = LAMPX(i0 + j), d = Math.abs(lx - x), k = (1 - smo(c01((d - 14) / 9))) * o; CAB.LP.value[j].set(lx, GY_DRIVE + 7.6, ST.road[0] + 0.7).applyMatrix4(CAB.inv.value); CAB.LC.value[j].set(1.15 * k * G.lamp * CAB.lampK, 0.72 * k * G.lamp * CAB.lampK, 0.36 * k * G.lamp * CAB.lampK); }
      CAB.tm.value = t;
    }
    /* THE CABIN AT ITS PLACE ON THE ROAD: x along the street, heading th (0: +x, toward the hotel). null hides it */
    const _cabV = new THREE.Vector3();
    /* (R68) and, given `z` and `y`, anywhere off the lane: the opening's cab turning in under the porch on the taxi's own curve */
    function cabAt(x, th, t, z, y, under) {
      if (x == null) { cabG.visible = false; return; }
      CAB.x = x; CAB.th = th || 0; cabG.visible = true;
      const bob = t != null ? 0.006 * Math.sin(t * 8.6) + 0.004 * Math.sin(t * 13.3 + 1.1) : 0;
      cabG.position.set(x, (y != null ? y : GY_ROAD) + bob, z != null ? z : CAB.z); cabG.rotation.set(t != null ? 0.0025 * Math.sin(t * 5.1) : 0, -Math.PI / 2 - CAB.th, 0);
      cabG.updateMatrixWorld(true); CAB.inv.value.copy(cabG.matrixWorld).invert();
      if (t != null) cabLight(x, t, under || 0);
      CAB.eyeV.value.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(CAB.inv.value);
      if (CAB.garland && t != null) CAB.garland.rotation.set(0.11 * Math.sin(t * 1.7) + 0.05 * Math.sin(t * 3.1), 0, 0.06 * Math.sin(t * 1.3));
    }
    /* the lens in the cabin's own frame, once the shot is solved (its gloss is seen from there) */
    function cabEye() { if (!cabG.visible) return; const e = CAB.eyeV.value.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(CAB.inv.value); if (CAB.skin) CAB.skin.visible = e.x < -0.84; if (CAB.skinR) CAB.skinR.visible = e.x > 0.84; }
    /* a point of the cabin's own frame, in the world (the film's eye and look, the places of the people in it) */
    function cabWorld(p, out) { cabG.updateMatrixWorld(true); return (out || _cabV).set(p[0], p[1], p[2]).applyMatrix4(cabG.matrixWorld); }
    /* THE TRAIN: four cars on the viaduct's near track, built along -x from its head; each a dark grey body, its two sides
       drawn here (wTrainSide: the lit windows and doors, a stripe, nearly empty); moved as one group (skyTrainAt) */
    { const tg = new THREE.Group(); tg.name = 'the train on the street\'s viaduct'; gLs.add(tg);
      const zc = ST.rail - 1.7, yc = 14.1, CL = 20.0, GAP = 0.8, side = B({ map: tex(done(THREE, wTrainSide(55310), false)) });
      for (let k = 0; k < 4; k++) { const cx = -(CL / 2) - k * (CL + GAP);
        rbox(mTrainBody, cx, yc, zc, CL, 3.6, 3.0, 0.2);
        quadUV(side, [cx - CL / 2 + 0.2, yc - 1.6, zc + 1.506], [cx + CL / 2 - 0.2, yc - 1.6, zc + 1.506], [cx + CL / 2 - 0.2, yc + 1.5, zc + 1.506], [cx - CL / 2 + 0.2, yc + 1.5, zc + 1.506]);
        quadUV(side, [cx + CL / 2 - 0.2, yc - 1.6, zc - 1.506], [cx - CL / 2 + 0.2, yc - 1.6, zc - 1.506], [cx - CL / 2 + 0.2, yc + 1.5, zc - 1.506], [cx + CL / 2 - 0.2, yc + 1.5, zc - 1.506]); }
      flush(tg); SKYTRAIN.g = tg; SKYTRAIN.len = 4 * CL + 3 * GAP; skyTrainAt(-400); }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back).
       The rooms' lamps, main lights and bathrooms by their own names (r914Lamp, r914Light, r914Bath ...) */
    const ROOMLIGHTS = (lamp, light) => ({ r914Lamp: lamp, r914Light: light, r914Bath: 1, r916Lamp: lamp, r916Light: light, r916Bath: 1,
      r1203Lamp: 1, r1203Light: 0, r1203Bath: 1, r1205Lamp: 1, r1205Light: 0, r1205Bath: 1, lobby: 1, street: 1 });
    const LOOKS_ON = {
      ROOM:    ROOMLIGHTS(1, 1),
      LAMPS:   ROOMLIGHTS(1, 0),
      HALL:    ROOMLIGHTS(1, 1),
      HALL12:  ROOMLIGHTS(1, 1),
      LOBBY:   ROOMLIGHTS(1, 1),
      STREET:  ROOMLIGHTS(1, 1),
      TAXI:    ROOMLIGHTS(1, 1),
      MORNING: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.5, street: 0.2, cafe: 0 }),
      /* (R33's F4) the season's close at first light: the street's lamps and shops still a little lit */
      DAWN: Object.assign(ROOMLIGHTS(0, 0), { lobby: 0.6, street: 0.45, cafe: 0 })
    };
    let lookNameW = 'ROOM';
    /* (FRAMES, 23 Dec 2026, read from the pictures of the two mornings, ending C's lobby and ending D's breakfast table, "7:12" on his phone: a day's sky over a street still lit for the
       night, its windows, its neon and its lamps) SEVEN IN THE MORNING OUTSIDE: whatever in the street shines by itself (every self-lit paint in the street's own groups and nowhere
       else: found once, by what is there, so a new sign is in it the day it is built) taken down to what the daylight leaves of it, a lit room to an ember, the walls' night shade and the
       lamps' and signs' light off them, the far blocks' windows out and their walls in the day; all put back with any other look */
    /* `self`: what is left of a sign, a lit window, a tube; `paint`: the street's own paints and paving in the day, over the look's lights (they were mixed for the night); `high`: the walls'
       upper floors, in the low sun while the pavement is still in the shade; `room`: a lit room; `far`: the blocks' walls */
    const DAY55 = { self: 0.38, paint: 1.55, high: 1.7, room: 0.16, far: 6.0 };
    /* THE MORNINGS (25 Dec 2026, MAIN of the last pictures of endings C and D: the lobby's floor the brightest thing, near white, and the street at 7:12 in it like dusk). By real photographs of lobbies that look out on a street early in the day, and of Charoen Krung itself (docs/research/V34.0-LIGHT-MEASURED.md): the paving outside is 2.4 to 4 times the floor inside;
       the floor carries the glass's own picture, longer and softer the further from it; low warm sun stands on the upper storeys across the road, over a line as uneven as the roofs behind the lens, and the shops under it lie in a cool even shade, their signs and shutters their own colours; whoever sits before the glass has the day along their edge.
       Worn by the two endings alone (c_yfilm.js: WORLD.morn, while the film's own frame asks); the vision of her asleep keeps DAY55, and at night nothing here is read. `on: 0` gives the old morning back whole.
       pane: how much of the night's dark film is left in the glass one looks out through (0.28 of it by night: whatever stands behind it could come no nearer to white than two thirds, which was half of the dusk); self: a sign, a tube; paint: the street's paints; sun, shade: what the low sun and the open shade lay on the row across the road; line: how high the sun stands on it, from, and how much it goes up and down; pave, road, soff, clad: the porch's paving, the road, the porch's ceiling and columns; warm: how much of its lamps' warmth that ceiling keeps; stone, sill, table: the lobby's floor, the window's sill, his table;
       day: the light through the glass and its colour; edge: the day along a person; hair: how much of that her hair takes; face: how much more of the place's light a person is given, so that her own face, near, stays as bright as it was; glass: the street in the floor (how strong, how soft a metre away and how much more so up and down; how far a slab lies off its neighbour; how uneven the line where the porch's ceiling takes over, in metres of its height; how much of it is lost over the metres from the doors, in a vein, where the polish is worn; how dark a joint is; the dark under a pot; what of the sun's wall, what of the shade's, what of the porch's ceiling) */
    const MORN55 = { on: 1, pane: 0.05, self: 0.45, paint: 1.6, high: 1.0, room: 0.16, far: 6.0, sun: [2.5, 2.02, 1.4], shade: [0.68, 0.72, 0.78], line: [5.1, 2.2], pave: 2.9, road: 1.3, soff: 1.6, warm: 0.5, clad: 1.4, stone: [0.187, 0.160, 0.128], sill: 0.70, table: 0.74, day: 1.5, sky: [1.0, 1.0, 1.0], edge: 20.0, hair: 0.45, face: 1.3,
      glass: { k: 2.2, soft: 0.03, up: 2.6, tilt: 0.014, line: 0.35, fade: 0.5, joint: 0.6, vein: 0.3, worn: 0.10, foot: 0.55, sun: [0.33, 0.27, 0.185], shade: [0.15, 0.16, 0.17], soff: [0.06, 0.052, 0.04] } };
    let mornNew = false, mornNext = '', MORNOWN = null;
    /* (25 Dec 2026, the second hunt) A film asks for it in the very picture it cuts to the morning, when the night's look is still laid: it is taken up WITH the day then (`mornNext`, the film that asked), not a picture after it. The first picture of ending C's morning, and of ending D's, stood in the
       other day's light: her wall grey, the stone table 25 levels brighter, and right in the next one */
    function morn() { if (mornNew || !MORN55.on) return; if (!dayW) { mornNext = F1.film; return; } dayOut(false); mornNew = true; dayOut(true); }
    let NIGHTLIT = null, dayW = false;
    /* (24 Dec 2026, DESK B, found by every film held against the build before, second by second: ending C's morning street up to 40 levels darker, its signs lit for the night, whenever the first morning of the sitting came while the lens was in a room. The street hangs under that
       room then, not in the lobby's world, and of its 181 paints 8 were found, once and for good: it is read wherever it hangs) */
    function nightLit() { const inS = new Set(), out = new Set(), read = (o) => { if (!o.material || !(o.isMesh || o.isPoints)) return; let st = false; for (let p = o; p; p = p.parent) if (p === gLs) { st = true; break; } for (const m of [].concat(o.material)) if (m && (m.isMeshBasicMaterial || m.isMeshStandardMaterial) && m.color) (st ? inS : out).add(m); }; gL.traverse(read); if (gLs.parent !== gL) gLs.traverse(read);
      for (const m of [mShopIn, mSignLit, mNeon, mTube, mCross, mCrossBox, mWinLit, mSodium]) { inS.add(m); out.delete(m); }
      return [...inS].filter(m => !out.has(m)).map(m => ({ m, c: m.color.clone(), self: !!m.isMeshBasicMaterial })); }
    function dayOut(on) {
      if (on === dayW) return; dayW = on; mornNew = on && (mornNew || (!!mornNext && mornNext === F1.film)); if (on) mornNext = ''; if (!NIGHTLIT) NIGHTLIT = nightLit(); const M = mornNew ? MORN55 : DAY55;
      for (const q of NIGHTLIT) { q.m.color.copy(q.c); if (on) q.m.color.multiplyScalar(q.self ? M.self : M.paint); }
      if (!MORNOWN) { const K = hvKit.v || {}; MORNOWN = [[mPave, 'pave'], [mAsphalt, 'road'], [K.soff, 'soff'], [K.clad, 'clad'], [mStone, 'stone'], [mStonePale, 'sill'], [mTableTop, 'table']].filter(([m]) => m).map(([m, k]) => { const q = NIGHTLIT.find(q => q.m === m); return { m, k, c: q ? q.c : m.color.clone() }; }); MORNOWN.pane = mGlass.opacity; }      // (what has a share of its own in the endings' morning, each with the night's colour it goes back to)
      if (hvKit.v && hvKit.v.soff) hvKit.v.soff.emissiveIntensity = mornNew ? M.warm : 1;
      if (mornNew || !on) for (const q of MORNOWN) { q.m.color.copy(q.c); if (mornNew) { const w = M[q.k]; if (Array.isArray(w)) { q.m.color.r *= w[0]; q.m.color.g *= w[1]; q.m.color.b *= w[2]; } else q.m.color.multiplyScalar(w); } }
      mGlass.opacity = mornNew ? M.pane : MORNOWN.pane; MGLASS.mesh.visible = mornNew; mFrost.emissiveIntensity = mornNew ? 0.6 : 0.05; FGLASS.u.uK.value.set(mornNew ? 0.16 : 0.10, mornNew ? 0.2 : 0.10); if (mornNew) { const u = MGLASS.u, g = M.glass; u.uS.value.set(g.k, g.soft, GY_DRIVE, g.tilt); u.uK.value.set(g.up, g.fade, g.joint, g.vein); u.uK2.value.set(g.line, g.worn, g.foot, 0); u.uSun.value.set(...g.sun); u.uShd.value.set(...g.shade); u.uSof.value.set(...g.soff); u.uLn.value.set(...M.line); WALL55.sun.set(...M.sun, 1); WALL55.shd.set(...M.shade, 0); WALL55.line.set(...M.line); } else WALL55.sun.set(0, 0, 0, 0);
      for (const n in things) if (/^(lobby|porch)Palm/.test(n)) things[n].traverse(o => { if (o.isMesh && o.material && o.material.color) o.material.color.setRGB(on ? 0.80 : 1, on ? 0.66 : 1, on ? 0.74 : 1); });      // (the hotel's palms by day: half as light again as at night, with the street's own paint, they were a flat bright green nothing else in ending C's morning has; toward the olive of the street behind them)
      nearDay(on); ROOM55.k.value = on ? M.room : upW ? ROOM55.up : 1; WALL55.k.set(1.0, on ? 0 : 1.0, on ? M.high : 0.5, on ? 0.06 : 1.0); CITYK.k.w = on ? 0.06 : 1; CITYK.g.y = on ? M.far : 1;
    }
    const lookOver = {};
    /* (R33, the AAA pass's A2: with less of the flat light where only lamps light the room (LAMPS) and in the corridor (HALL),
       each lamp's own painted pools carry more, so the light comes from the lamps and the corners fall dark: the head's
       LAMPS and HALL) */
    const POOLGAIN = { LAMPS: 1.35, HALL: 1.3, HALL12: 1.15 };
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    /* (R33, the AAA pass's A1: and the film's look eased to the place's own, a moment's look laid over it by its film: gradeOver) */
    let gradeOver = null;
    function worldGrade(secs = 0.9) { if (kit && kit.grade) kit.grade(gradeOver || GRADES[lookNameW] || GRADES.ROOM, { secs }); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      const was = lookNameW;
      lookNameW = name; dayOut(name === 'MORNING'); if (hvKit.v) hvKit.v.U.k.value.y = lightK('street');      // (the hotel's and the viaduct's painted lamps go down with the street's in the morning)
      const pg = POOLGAIN[name] || 1;
      for (const p of pools) { const k = p.look ? lightK(p.look) : 1; p.m.opacity = p.o0 * k * pg; p.q.visible = k > 0.001; }
      if (was !== name || !worldGrade.laid) { worldGrade.laid = true; worldGrade(was === name ? 0 : 0.9); }
      return true;
    }
    /* a moment's own look over the place's (a glimpse, the connection's white): null gives the place's back */
    function worldGradeOver(o, secs = 0.6) { gradeOver = o || null; worldGrade(secs); }
    /* how much of its own strength a light has while a film dips it (1: as its look has it) */
    function lightDip(what) { const v = lookOver[what]; if (v == null) return 1; const L = LOOKS_ON[lookNameW] || {}, b = L[what] != null ? L[what] : 1; return b > 0.01 ? Math.min(1, Math.max(0.05, v / b)) : 1; }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    /* what is drawn only from a room and only from the street, put right (said again every drawing and in the chapter's own frame: a warm pass flips what it finds) */
    function upRight(up) { if (gUp.visible !== up) gUp.visible = up; if (gDn.visible === up) gDn.visible = !up; for (const o of UPONLY) if (o.visible !== up) o.visible = up; }
    for (const L of Object.values(RLPLACE)) for (const p of L) rlLoad(p);      // (the hotel's real light, every place: with the chapter's other files, under the curtain)
    /* (v34.0, 24 Dec 2026, H-SPEED) WHAT IS HIDDEN IS NOT GONE THROUGH. Before every drawing the engine goes over the whole world, 2,300 things and as many bones, to see which has moved: the floor and the street nobody is in, and whoever is not in the scene, half of them. In a
       film and in play a hidden place or person is passed over, and gone through as it is shown (its own numbers say what has changed since, so nothing is ever left where it stood); under the curtain, where everything is drawn once, nothing is passed over. Whoever asks where a hidden
       thing stands asks up its own line (getWorldPosition, updateWorldMatrix), as everybody here does */
    const restful = new WeakSet(), rests = (g) => { if (!g || restful.has(g)) return; restful.add(g); const go = g.updateMatrixWorld; g.updateMatrixWorld = function (f) { if (!f && !this.visible) { const s = getState(); if (s === 'cine' || s === 'play' || (ctx.prerolling && ctx.prerolling())) return; } go.call(this, f); }; };      // (and while the opening's shots are drawn once under the curtain, as in the film: gone through at every one of them, a fourth of a second of the wait, 25 Dec 2026)
    for (const g of [g9, g12, gL, gLin]) rests(g);
    /* ================================================================ WHAT A LENS CAN SEE FROM WHERE IT STANDS (25 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops"; the engine's `onlySeen`, seam 119). Asked of the card thing by thing (tools/gpu/unseen.mjs), nine drawings in ten in the two rooms showed not one
       point: the street, the houses behind it and the far city, hung under every room and drawn behind its walls whatever way he looked; the other room and the corridor behind a shut door; the street outside while the lens looked at the lobby's desk. A floor is four places, its two rooms, the corridor and the lift's car; the ground
       floor three, the lobby, the coffee shop and its lift; and round them all is outside. Walls let nothing through; openings do: a door while it stands open, a lift's doors, a room's window, the lobby's glass front, the coffee shop's window. So for the lens each drawing is made for (a mirror's own eye too, which looks into the
       place its glass hangs in) every thing of another place is seen through the openings that lead there, as cones from the lens, and what no opening in this lens's picture leads to is not sent at all. A lens in a doorway or in none of the places: everything, as ever.
       A thing belongs to a place when its whole box stands inside that place's walls (their middle), or before the lobby's glass; a wall two rooms share, a door's leaf, a light let through a door belong to none and are always drawn. `CELL55.off`: everything again */
    const CELL55 = { off: !ctx.seeThrough, K: {}, E: new THREE.Vector3(), b: new THREE.Box3(), was: null, n: 0 };
    function cellsMake(at) {
      const v = (x, y, z) => new THREE.Vector3(x, y, z), pad = 0.02, cells = [], doors = [], OUT = { id: 'out', out: true }, wZ = (z, x0, x1, y0, y1) => [v(x0 - pad, y0 - pad, z), v(x1 + pad, y0 - pad, z), v(x1 + pad, y1 + pad, z), v(x0 - pad, y1 + pad, z)], wX = (x, z0, z1, y0, y1) => [v(x, y0 - pad, z0 - pad), v(x, y0 - pad, z1 + pad), v(x, y1 + pad, z1 + pad), v(x, y1 + pad, z0 - pad)];
      const cell = (id, x0, x1, z0, z1, h) => { const c = { id, x0, x1, z0, z1, h }; cells.push(c); return c; }, open = () => true;
      if (at === 'L') {
        const lob = cell('lobby', LB.x0, LB.x1, LB.z0, LB.z1, LB.h), caf = cell('cafe', BR.x0, BR.x1, BR.z0, BR.z1, LB.h), car = cell('lift', LOB.x + CAR.x0, LOB.x + CAR.x1, LB.z0 - 0.12 - 1.6, LB.z0 - 0.12, CAR.h);
        doors.push({ a: lob, b: OUT, open, q: wZ(LB.z1, LB.x0, LB.x1, 0, LB.h) }, { a: caf, b: OUT, open, q: wZ(LB.z1 - 0.06, CAFEWIN.x0, CAFEWIN.x1, CAFEWIN.y0, CAFEWIN.y1) }, { a: lob, b: car, open, q: wZ(LB.z0 - 0.06, LOB.x - 0.46, LOB.x + 0.46, 0, DOOR_H) });
        return CELL55.K.L = { cells, doors, OUT, front: LB.z1 + 0.06, lens: LB.z1 + 0.25, out: [gLs], kids: [gL, gLin], pass: new Set([gLs, gLin]) };
      }
      const F = +at, P = F === 9 ? FL9 : FL12, G = F === 9 ? g9 : g12, cor = cell('corridor', P.x + COR.x0, P.x + COR.x1, P.z + COR.ze, P.z + COR.zl, COR.h), car = cell('lift', P.x + CAR.x0, P.x + CAR.x1, P.z + CAR.z0, P.z + CAR.z1, CAR.h);
      doors.push({ a: cor, b: car, open, q: wZ(P.z + COR.zl + COR.wall / 2, P.x - 0.46, P.x + 0.46, 0, DOOR_H) });      // (a lift's doors shut leave a hair between them: the car shows there)
      for (const no of F === 9 ? ['914', '916'] : ['1203', '1205']) { const Q = ROOMS['r' + no], D = FLOORS[F].doors[no], xs = [Q.X(0), Q.X(Q.D)], zs = [Q.Z(0), Q.Z(Q.W)], c = cell(no, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), RIN.h), wz = [Q.Z(0.45), Q.Z(Q.W - 0.45)];
        doors.push({ a: c, b: OUT, open, q: wX(Q.X(Q.D + 0.05), Math.min(...wz), Math.max(...wz), 0.55, 2.42) }, { a: cor, b: c, open: () => D.k > 0, q: wX(D.mid, D.zc - DOOR_W / 2, D.zc + DOOR_W / 2, 0, DOOR_H) }); }
      const out = [gUp, CITYFAR.g[F === 9 ? 'w55city9' : 'w55city12'], F === 9 && ABOVE55.mid ? ABOVE55.mid.g : null].filter(Boolean);
      return CELL55.K[at] = { cells, doors, OUT, front: Infinity, lens: Infinity, out, kids: [G], pass: new Set(out) };
    }
    /* the place a point stands in (`m`: so far inside its walls), or null */
    const cellAt = (K, x, y, z, m = 0) => { for (const c of K.cells) if (x > c.x0 + m && x < c.x1 - m && z > c.z0 + m && z < c.z1 - m && y > -0.3 && y < c.h + 0.3) return c; return null; };
    /* the place a thing belongs to: its whole box inside that place's walls, or wholly before the lobby's glass; or null (a card of light, which turns to whoever looks; a body; a lot whose copies are moved). Worked out again whenever it, or anything shown inside it that can move by itself, is not where it was */
    let _c55 = 0, _k55 = 0; const cellSum = (o) => { if (!o.visible) return; if (o.encRest === true) o.updateMatrixWorld(); const e = o.matrixWorld.elements, c = o.children; _k55 = (_k55 + 0.6180339887) % 1; _c55 += (1 + _k55) * (1 + e[12] + e[13] * 1.3 + e[14] * 1.7 + e[0] * 2.3 + e[1] * 2.9 + e[2] * 3.7 + e[5] * 4.3 + e[8] * 5.3 + e[10] * 6.1);      // (each weighed by its turn: two leaves sliding apart do not cancel)
      for (let i = 0; i < c.length; i++) cellSum(c[i]); };
    const moves55 = (s) => s.matrixAutoUpdate !== false || s.children.some(moves55);
    function cellOfThing(K, o) {
      if (o.encRest === true) o.updateMatrixWorld(); const e = o.matrixWorld.elements, q = o.__c55 || (o.__c55 = { K: null, c: null, at: 0, still: false, n: -1, x: 0, y: 0, z: 0, a: 0, b: 0 });
      if (q.K === K && q.still && q.n === o.children.length && q.x === e[12] && q.y === e[13] && q.z === e[14] && q.a === e[0] && q.b === e[2]) return q.c;
      _c55 = _k55 = 0; cellSum(o); if (q.K === K && !q.still && q.at === _c55) return q.c;
      q.K = K; q.at = _c55; q.c = null; q.still = !o.children.some(moves55); q.n = o.children.length; q.x = e[12]; q.y = e[13]; q.z = e[14]; q.a = e[0]; q.b = e[2]; let no = false; o.traverse(s => { if (s.isSprite || s.isPoints || s.isSkinnedMesh || (s.isInstancedMesh && s.instanceMatrix.usage === THREE.DynamicDrawUsage)) no = true; }); if (no) return null;
      const B = CELL55.b.setFromObject(o), w = COR.wall / 2 - 0.005, x0 = B.min.x, x1 = B.max.x, z0 = B.min.z, z1 = B.max.z; if (B.isEmpty() || !Number.isFinite(x0 + x1 + z0 + z1)) return null;
      if (z0 > K.front) return q.c = K.OUT; for (const c of K.cells) if (x0 > c.x0 - w && x1 < c.x1 + w && z0 > c.z0 - w && z1 < c.z1 + w) return q.c = c; return null;
    }
    /* (a floor left: whatever was laid on its things is taken off, or the street would keep on the ninth floor what a lens in the lobby saw of it) */
    function cellOff() { const W = CELL55.was; CELL55.was = null; if (W) { for (const o of W.out) o.encPart = null; for (const G of W.kids) for (const o of G.children) o.encPart = null; for (const P of people) if (P.group) P.group.encPart = null; } }
    /* (a thing with a light inside is never left out whole: the number of lights would change, and every shader be built again on the screen. None here has one; asked once of each, the first time it would be) */
    const lay55 = (o, p) => { if (p === 0) { if (o.__lit55 === undefined) { o.__lit55 = false; o.traverse(s => { if (s.isLight) o.__lit55 = true; }); } if (o.__lit55) p = null; } o.encPart = p; };
    function cellTick(cam, at) {
      if (CELL55.off || waiting.size) { if (CELL55.was) cellOff(); return; } const K = CELL55.K[at] || cellsMake(at); if (CELL55.was !== K) { cellOff(); CELL55.was = K; }
      const E = CELL55.E.setFromMatrixPosition(cam.matrixWorld), g = MIR.busy ? MIR.px : E;
      const me = !g ? null : cellAt(K, g.x, g.y, g.z) || (g.z > K.lens ? K.OUT : null), part = new Map(), all = me === null;      // (the wet road's own eye stands under the road: everything)
      if (!all) { part.set(me, null); const next = [[me, undefined]]; while (next.length) { const [c, by] = next.pop(); if (c === K.OUT && c !== me) continue;
        for (const d of K.doors) { const to = d.a === c ? d.b : d.b === c ? d.a : null; if (to === null || to === me || !d.open()) continue; const t = by === undefined || to === K.OUT ? ctx.seeThrough(cam, d.q) : by; if (t === 0) continue;
          const had = part.get(to); if (had === null || (had !== undefined && had.includes(t))) continue; if (t === null) part.set(to, null); else if (had === undefined) part.set(to, [t]); else had.push(t); next.push([to, t]); } } }
      const of = (c) => { if (all || c === null) return null; const p = part.get(c); return p === undefined ? 0 : p; };
      { const p = of(K.OUT); for (const o of K.out) lay55(o, p); }
      CELL55.n++; let i = 0; for (const G of K.kids) for (const o of G.children) if (!K.pass.has(o)) { const q = o.__c55; i++; lay55(o, all || !o.visible || (q !== undefined && q.K === K && of(q.c) === null && ((CELL55.n + i) & 63) !== 0) ? null : of(cellOfThing(K, o))); }      // (what is drawn anyway is not asked; one in sixty-four is, each time, in case it has come to stand in one place)
      for (const P of people) if (P.group) { const p = P.group.position; lay55(P.group, all || P.group.parent !== world ? null : of(cellAt(K, p.x, p.y, p.z, 0.55) || (p.z > K.front + 0.6 ? K.OUT : null))); }
    }
    function worldTick(cam, r) {
      cityTick();
      cam.getWorldPosition(_camW);
      /* (25 Dec 2026, DESK A's last look, after R230: "What happened to the hotel room corridor lighting?") A GLASS SHOWS THE PLACE IT STANDS IN. Its picture is drawn from an eye as far behind it as the lens is before it: from the far end of the corridor that eye fell past the
         edge of the ninth floor, the tick took it for the lobby, and the lobby's light was laid on the corridor. Until build 219 the glass was drawn after the walls and nobody saw it; since then it is drawn before them, and on a desktop the corridor stood dark for two seconds of the knock */
      const z = MIR.z != null ? MIR.z : _camW.z, at = z > 40 ? 'L' : z < -40 ? '12' : '9'; if (at === 'L') pplShow(cam);
      /* (e5c3's build 15: the engine's warm-up shows every hidden thing for one frame and turns each back after it; the place
         the lens stands in is never rightly hidden: when it is, every place is put right again) */
      const own = at === 'L' ? gL : at === '12' ? g12 : g9;
      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9'; own.updateMatrixWorld(); }      // (v34.0: the engine went over the world before this: what it passed over is gone through as it is shown)
      for (const P of people) if (P.group) rests(P.group);
      /* (R125) the street itself under the room the lens is in, back with the street when it is there */
      { const up = at === '9' ? UP55[9] : at === '12' ? UP55[12] : null;
        if (up !== upW) { upW = up; if (!dayW) ROOM55.k.value = up ? ROOM55.up : 1;
          if (up) { gUp.position.set(up.x, up.y, up.z); gUp.rotation.y = up.ry; gUp.add(gLs); } else gL.add(gLs);
          CITYK.g.x = GY_ROAD + (up ? up.y : 0); CITYK.g.z = at === '9' ? 1 : 0; if (up) CITYK.hz.set(up.haze[0], up.haze[1], up.haze[2], 1); else CITYK.hz.w = 0; (up ? gUp : gLs).updateMatrixWorld(true); }
        upRight(!!up);
        /* the far picture's middle is this drawing's own lens */
        const fg = up ? CITYFAR.g[at === '9' ? 'w55city9' : 'w55city12'] : null; if (fg) { fg.position.copy(_camW); fg.updateMatrixWorld(true); } }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      /* the streaks are laid from where the PICTURE's lens stands: the wet road's mirror draws the street again from under the road as it is itself drawn, and that
         pass, laying them from its own lens down there, left none for whatever of the picture came after it (found 23 Dec 2026: at a man's height they were
         there or gone by the order two things happened to be drawn in) */
      cellTick(cam, at);                                                   // (seam 119: what this lens can see from where it stands)
      if (at === 'L') { const sn = CUT55.off || lobbySeen(_camW); if (gLin.visible !== sn) { gLin.visible = sn; if (sn) gLin.updateMatrixWorld(); } if (!MIR.busy) wetTick(_camW); trafficFacing(_camW); }
      rlTick(at);                                                         // (R69: the hotel's real light: after it is known whether the lobby is in the picture)
      filmLightTick(cam);                                                  // (R33, the AAA pass's A3: c_cast.js. After the place's light, 24 Dec 2026: the people read it, and read it before it was mixed they stood in the light of the picture before, at a cut the last shot's)
      cutTick(r, cam, _camW);                                              // (R157: each thing's level, for this drawing's own lens)
    }
    /* (R82, 22 Dec 2026: "the street image clips into the bed and covers half the room") ONE PLACE SHOWN, MADE SURE OF EVERY FRAME,
       before anything is drawn: the engine's warm passes show every place for one drawing and flip each back to the opposite of
       what they find, so where the tick above had put one right inside such a pass the flip back left ANOTHER shown beside the
       lens's own: his room was entered with all three places drawn, the twelfth floor's city (a band 60 m round) standing through
       his bed. The tick itself is not made stricter (a warm pass means to show them all): this runs in the chapter's own frame
       (c_cast.js worldFrame), which no warm pass ever has in it */
    function placesRight() {
      camera.getWorldPosition(_camW);
      const at = _camW.z > 40 ? 'L' : _camW.z < -40 ? '12' : '9';
      upRight(at !== 'L');
      if (gL.visible === (at === 'L') && g12.visible === (at === '12') && g9.visible === (at === '9')) return;
      pocketW = at; gL.visible = at === 'L'; g12.visible = at === '12'; g9.visible = at === '9';
    }
    /* (R50's code review, F1 of episode 5 chapter 2: a hook let go only while it is the HEAD of the chain; dispose gives it
       back while it is the head: d_play.js) */
    /* (R125, the debug's reading, 23 Dec 2026) WHAT A MIRROR'S OWN DRAWING SET FOR ITS OWN EYE, PUT BACK for the picture it is drawn in the middle of: the world's tick runs before every drawing of the
       scene, and a glass draws the room again half-way through the picture's own. So whatever the picture drew after the glass was drawn by the glass's numbers: the lamps of the street and the
       city at 0.62 of their size and a good part of their light, the far towers' red lamps three degrees aside of their towers, both jumping as the mirror came into the picture beside the window */
    function mirrorOut(r, cam) { cityPx(r, r.getRenderTarget()); cam.getWorldPosition(_camW); const fg = upW ? CITYFAR.g[upW === UP55[9] ? 'w55city9' : 'w55city12'] : null; if (fg) { fg.position.copy(_camW); fg.updateMatrixWorld(true); } cellTick(cam, _camW.z > 40 ? 'L' : _camW.z < -40 ? '12' : '9'); cutTick(r, cam, _camW); }
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { cityPx(r, rt); worldTick(cam, r); } catch (e) { console.warn('e5c5 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROOM');

    /* the world as a run begins (and as reset() puts it back): every door shut, the lifts' doors open on the ninth floor,
       every wall lamp on, the curtains back, the mirrors still on their hooks, the lift's number at 9 */
    function worldRest() {
      doorOpen(9, 914, 0); doorOpen(9, 916, 0); doorOpen(12, 1203, 0); doorOpen(12, 1205, 0);
      for (const n of [914, 916]) doorLed(9, n, false);
      liftDoors(9, 1); liftDoors(12, 1); liftDoors('L', 0); lobbyDoors(0);
      liftCall(9, false); liftCall(12, false);
      lampsAll(9, 1); lampsAll(12, 1);
      for (const n of Object.keys(ROOMS)) { curtainsAt(n, 0); mirrorPose(n, 'hang'); mirrorAt(n, 0); mirrorMarks(n, null); tvStatic(n, 0); }
      glimmer(null);
      SKYTRAIN.auto = true;          // (R33's F2 and F4: a film's held train goes back to its own clock)
      liftNum('9'); bkScreen(0);
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      gradeOver = null; worldGrade.laid = false;
      worldLook('ROOM');
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the plan's 8:
       each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (ry the lens's turn: 0
       looks -z); a person's station is where that person is while the phase is played (null: not in the place) */
    const R9 = ROOMS.r914, R6 = ROOMS.r916;
    const STATION = {
      /* his room: just inside his door, looking into the room; Cheryl in hers (not seen) */
      room:  { at: { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, ry: WORLD_AT.spawn.ry }, cheryl: null, clerk: null },
      /* her room: he just inside her door, she ahead of him by her dressing table */
      hers:  { at: { x: R6.X(0.65), z: FL9.z + doorZ(B916), ry: -Math.PI / 2 }, cheryl: { x: R6.X(4.9), z: R6.Z(1.3), ry: Math.PI / 2 }, clerk: null },
      /* the knock's choice (the plan's 9.3): he at his open door, she in the corridor before it, waiting for his answer
         (between the knock's two films: a station of play, never a saved phase) */
      door:  { at: { x: FL9.x + 1.3, z: FL9.z + doorZ(B914), ry: Math.PI / 2 }, cheryl: { x: FL9.x - 0.25, z: FL9.z + doorZ(B914) - 0.25, ry: Math.PI / 2 }, clerk: null },
      /* the question: before her mirror, she at his shoulder */
      /* (M7: he to the mirror's side, looking at it; she at his left shoulder, a little behind, where she steadied herself
         after the stumble (c_yfilm.js HER_BACK), turned to him) */
      ask:   { at: { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z, ry: Math.atan2(-(R6.X(5.62) - WORLD_AT.ask.x), -(R6.Z(2.22) - WORLD_AT.ask.z)) },      // (22 Dec 2026: facing her, as the film before it now leaves him; it was the glass)
              
               /* (R37 and R76: a metre from him, not two thirds of one) */
               cheryl: { x: R6.X(5.62), z: R6.Z(2.22), ry: Math.atan2(WORLD_AT.ask.x - R6.X(5.62), WORLD_AT.ask.z - R6.Z(2.22)) }, clerk: null },
      /* (the films' own: the clerk at his desk) */
      /* (R12: 15 cm nearer the desk: his back went 5 cm into the key cabinet on the wall behind him, and 16 cm when he was put
         10 cm further back; his own rest take (Idle_3, the body's only standing take but a sway) holds his right forearm 6 cm
         into his side, 1 to 3 points of it in sight over the counter in the desk's shots: nearer the counter, its top hides
         them (tools/probes/e5c5clips.mjs, e5c5take.mjs). His front stands about 10 cm off the desk's back. Still 1 or 2 points
         of it in sight there: turned 13 degrees to his right, his right side (the one in sight, a little left of the
         picture's middle) goes back from the lens; he still faces the counter) */
      /* (25 Dec 2026: 6 cm nearer, and on the raised floor a hotel gives whoever works behind so high a counter, 8 cm: its top, 1.14 m, is at the lowest rib of a man of 1.66, and his forearms lie on it now. His arms are
         made for this place (Desk_Stand in his file): move him, turn him or change the desk, and clerk.sh's last line is run again) */
      lobby: { clerk: { x: DESK.x0 - 0.24, y: 0.08, z: LOB.z - 3.6, ry: Math.PI / 2 - 0.22 } }
    };
    /* THE FILMS' PLACES (the plan's 13): an eye and the point it looks at */
    const FILMPLACE = {
      porch:   { eye: [LOB.x + 7.5, GY_DRIVE + 1.6, LOB.z + 15.5], at: [LOB.x, 2.0, LOB.z + 6.0] },                 // across the drive: the porch, the glass doors
      desk:    { eye: [LOB.x - 2.2, EYE, LOB.z - 3.0], at: [DESK.x0 - 0.45, 1.45, LOB.z - 3.6] },                   // at the desk: the clerk, the key cards
      liftUp:  { eye: [FL9.x, EYE, FL9.z + CAR.z1 - 0.35], at: [FL9.x, 2.2, FL9.z + COR.zl] },                      // in the car, its number over the doors
      hall9:   { eye: [FL9.x, EYE, FL9.z + 2.4], at: [FL9.x, 1.2, FL9.z + COR.ze] },                                  // down the ninth floor from the lift
      doors:   { eye: [FL9.x - 0.4, EYE, ZSHARE + 0.4], at: [FL9.x + COR.x1, 1.3, ZSHARE] },                           // between their two doors
      room914: { eye: [R9.X(0.8), EYE, R9.Z(3.2)], at: [R9.X(5.0), 1.0, R9.Z(0.6)] },                                // 914 from its door: the bed, the mirror
      mirror:  { eye: [R6.X(5.85), EYE, R6.Z(1.6)], at: [R6.X(5.85), 1.45, R6.Z(0.0)] }                              // before her mirror
    };
    /* where the walk test starts from (the spawn; her room, where the knock's film puts him), what he may walk in
       (stage.keepIn: his room, the ninth floor's corridor, her room), and the grounds a phase changes */
    const ARRIVALS = [{ what: 'her room, where the knock puts him', x: STATION.hers.at.x, z: STATION.hers.at.z }];
    const PILE_VIA = { what: "her room (the knock's film puts him there)", x: STATION.hers.at.x, z: STATION.hers.at.z };
    const KEEP = { what: 'the ninth floor he walks (914, the corridor, 916)', boxes: [
      { minX: FL9.x + COR.x0, maxX: FL9.x + COR.x1, minZ: FL9.z + COR.ze, maxZ: FL9.z + CAR.z1 },
      { minX: FL9.x + COR.x1, maxX: FL9.x + RIN.x0, minZ: FL9.z + doorZ(B914) - DOOR_W / 2, maxZ: FL9.z + doorZ(B914) + DOOR_W / 2 },
      { minX: FL9.x + COR.x1, maxX: FL9.x + RIN.x0, minZ: FL9.z + doorZ(B916) - DOOR_W / 2, maxZ: FL9.z + doorZ(B916) + DOOR_W / 2 },
      { minX: R9.X(0), maxX: R9.X(RIN.D), minZ: Math.min(R9.Z(0), R9.Z(R9.W)), maxZ: Math.max(R9.Z(0), R9.Z(R9.W)) },
      { minX: R6.X(0), maxX: R6.X(RIN.D), minZ: Math.min(R6.Z(0), R6.Z(R6.W)), maxZ: Math.max(R6.Z(0), R6.Z(R6.W)) } ] };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    /* (build 7) his backpack on 914's rack, from the moment he puts it down (the play derives it from its ledger every frame) */
    function bagOn(on) { const g = ROOMS.r914 && ROOMS.r914.bagG; if (g && g.visible !== !!on) g.visible = !!on; }
    const WORLD = { things, look: worldLook, lookName: () => lookNameW, light: worldLight, gradeOver: worldGradeOver, rest: worldRest, doorOpen, doorLed, doorReader, liftDoors, lobbyDoors, liftCall, liftNum, lampK, lampsAll,
                    curtainsAt, mirrorAt, mirrorPose, mirrorFx, rlHold, FLOORS, ROOMS, LOBCHAIR, bagOn, taxi: taxiG, bkScreen, taxiAt, porchY, cabAt, cabWorld, cabEye, CAB, CABGLSL, roadMirror, morn, TAXI_REST, streetTraffic, TRAF55, streetPeople, streetPeopleRead, mirrorMarks, keyCardsOn, caseRoll, caseStand, packAt, packPaint, tvStatic, glimmer, RL: { P: RLP, U: RLU, G: RLG, V: RLVOL, tag: () => rlAt },
                    skyTrain: (x) => { SKYTRAIN.auto = x == null; if (x != null) skyTrainAt(x); },
                    /* (R33's F2) the train in the city through the ninth floor's windows: its crossing held at u (0 its head entering
                       at the band's right end, 1 gone at the left), null back to its own clock */
                    city: WORLD_CITY,
                    place: { FL9, FL12, LOB, COR, BAYS, CAR, RIN, LB, DESK, BR, ST, B914, B916, ZSHARE, doorZ },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), pocket: pocketW,
                                    doors: { '914': FLOORS[9].doors['914'].k, '916': FLOORS[9].doors['916'].k },
                                    curtains: { r914: ROOMS.r914.drawn, r916: ROOMS.r916.drawn },
                                    lifts: { 9: FLOORS[9].lift.k, 12: FLOORS[12].lift.k, L: FLOORS.L.lift.k } }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
//@@COPY 5050-5056 :: function rng(seed)
