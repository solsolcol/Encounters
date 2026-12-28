    /* ================================================================ THE FILMS' PICTURES (masters/v31.0/parts/c_yfilm.js: the
       plan's 10). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the street, the spirit house,
       the lobby through its glass); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a
       desk, fd), eased between keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen.
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment (their talk while
       their line plays) */
    function standF(P, x, z, ry, t, take) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = take || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* (R24: `post`, laid on the lens AFTER the track has written it (the door's shake, a function of the clock like everything
       else: the track writes the lens whole each frame, so nothing is left behind); `onEnd`, what the film gives back as it
       ends) */
    const shotF = (name, t) => SHOTS53.at(name, t, camera.aspect < 1), ownF = (name, t) => SHOTS53.eyes(name, t, camera.aspect < 1);
    function lightF(name) { const L = LIGHT53[name]; if (!L) { f1Look(name); return; } if (F1.lit !== name) { F1.lit = name; if (kit && kit.daylight) kit.daylight(L, 0); } }
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          /* (R46: a look may be a function of the film's clock: a light flickering, frame by frame, as a pure function of t) */
          /* (v35.0, z_shots.js) in a film shot again a picture of the list may say its own light */
          if (name === 'open') { const q = shotF(name, t); lightF(q && q.light ? q.light : typeof lk === 'function' ? lk(t) : lk); } else f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          if (post) post(t);
          f1Levels();
        },
        /* (what a film pressed or lifted is given back as it ends: the pressure, the curtains) */
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); for (const n of Object.keys(WORLD.ROOMS)) WORLD.curtainsAt(n, 0); chatOff();
                card508.visible = false; if (name === 'open') { WORLD.light('w508', null); WORLD.light('shrine', null); WORLD.light('others', null); WORLD.light('next', null); footLight(0); glassTown(false); } if (onEnd) onEnd(); }
      };
    }

    /* ================================================================ THE OPENING, "TWO STARS" (the plan's 5, beat 1; its clock
       OP53 is z_tail.js's): black, his voice; the street at night from the minimart's door across the road, a slow push toward
       the hotel; the spirit house at its own height; through the glass, the lobby, Pim over her ledger; the lift's numbers
       counting up to 3; his room, 304, his bag open on the bed; the window, the town and the far chedi; play begins in his
       room, in its light */
    /* (v35.0, z_shots.js: his face at 304's window, seen from outside it) WHAT A PANE AT NIGHT GIVES BACK to whoever looks in at it: the town the window looks out on (b_world.js: the photograph round the window), the other way round, faint on the glass, and the one bright thing in it, the lit temple, beside the face that is looking at it. Painted once, small, under the opening's first black, from the photograph that is there already; drawn with the photograph's own kind of paint, so nothing is made ready in the middle of the film */
    let gTown = null, gOwn = null;
    function glassTown(on) {
      if (gOwn === null) { gOwn = false; world.traverse(q => { if (q.isMesh && q.name === "the town on the window's glass, from outside") gOwn = q; }); } if (gOwn) gOwn.visible = !on;      // (the window's own pane, b_worldr_rooms.js, gives all of it back alike; here the one lit thing is what he sees)
      if (!gTown) {
        let src = null; world.traverse(q => { if (!src && q.isMesh && q.name === 'the town beyond the window (R12, R13)') src = q; }); const im = src && src.material.map && src.material.map.image; if (!im) return;
        /* the lens (z_shots.js) the other side of the glass; a line from it through each upright strip of the pane, and where that meets the photograph's curve (b_world.js: 200 degrees round, 100 m off, the temple 20 degrees to the left) */
        const gx = FL3.x + RIN.x1 - 0.018, L = [2 * gx - 7.15, 1.58, FL3.z - 3.6], ox = L[0] - FL3.x - RIN.x1, oz = L[2] - FL3.z + 4.4, R = 100, SP = 200 * Math.PI / 180, P0 = (-20 - (1407 / 3840 - 0.5) * 200) * Math.PI / 180, dy = R * SP / 3840, y1 = EYE + 380 * dy, HH = 980 * dy;
        const za = FL3.z - 5.57, zb = FL3.z - 3.23, ya = 0.88, yb = 2.18, W = 720, H = 400, N = 90;
        const at = (z) => { const dx = gx - L[0], dz = z - L[2], a = dx * dx + dz * dz, b = ox * dx + oz * dz, q = (-b + Math.sqrt(b * b - a * (ox * ox + oz * oz - R * R))) / a; return [(0.5 + (Math.atan2(oz + dz * q, ox + dx * q) - P0) / SP) * im.width, q]; };
        const sheet = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
        /* (v35.0: as large on the pane as it stands in his own eyes' picture after it, and not twice as large: "a temple stuck on a door": drawn half its size about itself) */
        const SM = 2.0, zT = L[2] - (gx - L[0]) * Math.tan(20 * Math.PI / 180), yT = L[1] + (gx - L[0]) * 0.055, zS = (z) => zT + (z - zT) * SM, yS = (y) => yT + (y - yT) * SM;
        const town = (g) => { for (let i = 0; i < N; i++) { const [u0] = at(zS(za + (zb - za) * i / N)), [u1] = at(zS(za + (zb - za) * (i + 1) / N)), q = at(zS(za + (zb - za) * (i + 0.5) / N))[1], v = (y) => (y1 - (L[1] + (yS(y) - L[1]) * q)) / HH * im.height; g.drawImage(im, u0, v(yb), u1 - u0, v(ya) - v(yb), i * W / N, 0, W / N, H); } };
        /* the photograph by itself twice over: its dark goes to nothing, its lights stay */
        const deep = sheet(), d = deep.getContext('2d'); d.fillStyle = '#000'; d.fillRect(0, 0, W, H); town(d); d.globalCompositeOperation = 'multiply'; town(d);
        const c = sheet(), g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalAlpha = 0.42; g.drawImage(deep, 0, 0);
        const tx = (L[2] - (gx - L[0]) * Math.tan(20 * Math.PI / 180) - za) / (zb - za) * W, ty = (yb - L[1] - (gx - L[0]) * 0.055) / (yb - ya) * H, m = d.createRadialGradient(tx, ty / 0.7, 4, tx, ty / 0.7, 44);
        m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.35, 'rgba(0,0,0,0.85)'); m.addColorStop(1, 'rgba(0,0,0,0)'); d.globalCompositeOperation = 'destination-in'; d.setTransform(1, 0, 0, 0.7, 0, 0); d.fillStyle = m; d.fillRect(0, 0, W, H / 0.7); d.setTransform(1, 0, 0, 1, 0, 0);
        g.globalAlpha = 0.6; g.globalCompositeOperation = 'lighter'; g.drawImage(deep, 0, 0);
        /* (and nothing of it through him: "lamps and treetops show through his chest": where he stands behind the pane, as that lens sees him, it is dark) */
        { const kx = (gx - 7.15) / (5.1 - 7.15), zh = -3.6 + (-4.1 + 3.6) * kx + FL3.z, X1 = (z) => (z - za) / (zb - za) * W, Y1 = (y) => (yb - y) / (yb - ya) * H; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; const dim = (y, rz, ry, q0, dq, n, a0, da) => { for (let i = 0; i < n; i++) { const q = q0 - dq * i; g.globalAlpha = a0 + da * i; g.beginPath(); g.ellipse(X1(zh), Y1(y), rz * q / (zb - za) * W, ry * q / (yb - ya) * H, 0, 0, Math.PI * 2); g.fill(); } }; dim(1.62, 0.082, 0.125, 1.85, 0.06, 15, 0.05, 0.02); dim(1.02, 0.19, 0.47, 1.5, 0.05, 10, 0.08, 0.035);      /* (it fades toward him: it had stopped in an oval round his head; the temple beside his face is outside of it) */ g.globalAlpha = 1; }
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; madeTex.push(tex);
        const geo = new THREE.BufferGeometry(); owned.push(geo); geo.setAttribute('position', new THREE.Float32BufferAttribute([gx, ya, za, gx, ya, zb, gx, yb, zb, gx, yb, za], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); geo.setIndex([0, 2, 1, 0, 3, 2]);
        const mat = src.material.clone(); mats.push(mat); mat.map = tex; mat.blending = THREE.AdditiveBlending; mat.depthWrite = false; mat.color.setScalar(1);
        gTown = new THREE.Mesh(geo, mat); gTown.name = 'the town on the glass before his face'; gTown.renderOrder = 6; src.parent.add(gTown);
      }
      gTown.visible = !!on;
    }
    const _lz = [0, 1.5, 0]; const atHim = (x, y, z) => { _lz[0] = x; _lz[1] = y; _lz[2] = z; return _lz; };
    const lpZ = (a, b, k) => a + (b - a) * k;
    /* THE LIGHT UNDER HIS SHUT DOOR, a line at its foot and what of it lies on the tiles; and somebody's two feet in it, `f` how far along the door each stands (metres from its middle), `w` half a foot's width: nobody ever speaks of them */
    const FOOT = { m: null, u: null };
    function footLight(k, f = [9, 9], w = 0.045) {
      if (!FOOT.m) { if (!(k > 0)) return; const g = new THREE.BufferGeometry(), x0 = FL3.x + RIN.x0 + 0.006, z0 = FL3.z + doorZ(1), h = 0.40, P = [], U = [], q = (a, b, c, d, v0, v1) => { for (const [p, u] of [[a, [-h, v0]], [b, [h, v0]], [c, [h, v1]], [a, [-h, v0]], [c, [h, v1]], [d, [-h, v1]]]) { P.push(...p); U.push(...u); } }; owned.push(g);
        q([x0, 0.004, z0 - h], [x0, 0.004, z0 + h], [x0, 0.019, z0 + h], [x0, 0.019, z0 - h], -1, -1); q([x0, 0.0062, z0 - h], [x0, 0.0062, z0 + h], [x0 + 0.85, 0.0062, z0 + h], [x0 + 0.85, 0.0062, z0 - h], 0, 0.85);
        g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
        FOOT.u = { k: { value: 0 }, f: { value: new THREE.Vector3(9, 9, 0.045) } };
        const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: FOOT.u, vertexShader: 'varying vec2 vU;\nvoid main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
          fragmentShader: 'uniform float k; uniform vec3 f; varying vec2 vU;\nfloat foot(float at, float s) { return smoothstep(f.z + s, f.z - 0.4 * s, abs(vU.x - at)); }\nvoid main() { float d = max(0.0, vU.y), s = 0.010 + 0.16 * d, a = vU.y < 0.0 ? 1.0 : 0.30 * exp(-5.2 * d); a *= smoothstep(0.40, 0.385 - 0.25 * d, abs(vU.x)); a *= 1.0 - 0.96 * min(1.0, foot(f.x, s) + foot(f.y, s)); gl_FragColor = vec4(vec3(1.0, 0.955, 0.86) * k * a, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
        mats.push(m); FOOT.m = new THREE.Mesh(g, m); FOOT.m.name = 'the light under his door'; FOOT.m.renderOrder = 3; world.add(FOOT.m); }
      FOOT.m.visible = k > 0.002; FOOT.u.k.value = k; FOOT.u.f.value.set(f[0], f[1], w); }
    function picOpen(T) {
      const X = LOB.x, Z = LOB.z;
      /* (v35.0: his own eyes go on under the pictures of z_shots.js, unseen until the last of them; they change place where those cut and nowhere else, or a body would start anew in the middle of a picture) */
      const CUT = { spirit: 7.75, glass: 14.98, lift: T.lift + 0.67, room: T.room - 0.53, window: T.window - 0.29 };
      const keys = [
        /* (R10: "The opening cutscene needs to be improved in many ways": the street now real (its buildings photographs),
           the opening shows it: a slow crane from above the road up the street, the rows of shophouses, the hotel's lit sign
           on its face, the minimart's glow, the pickup at the far kerb; down and along to the hotel's door, its name over it,
           the spirit house at its corner; his first line over it. A phone's frame holds the hotel's door and sign) */
        keyAt(0, 'street', [X - 16.0, 5.6, Z + 9.6], [X + 1.0, 7.2, Z + 2.6], { cut: true, fp: 66, fd: 50, atP: [X + 2.0, 6.0, Z + 2.6] }),
        keyAt(3.0, 'street', [X - 11.0, 4.2, Z + 9.9], [X + 1.2, 5.4, Z + 2.6], { fp: 64, fd: 50, atP: [X + 1.8, 4.8, Z + 2.6] }),
        keyAt(CUT.spirit - 0.01, 'street', [X - 3.6, 2.15, Z + 10.4], [X + 0.9, 3.0, Z + 3.0], { fp: 60, fd: 48, atP: [X + 1.6, 2.6, Z + 3.0] }),
        key0(CUT.spirit, 'spirit', FP.spirit, { fp: 48, fd: 40 }),
        keyAt(CUT.glass - 0.01, 'spirit', [FP.spirit.eye[0] - 0.2, FP.spirit.eye[1] + 0.05, FP.spirit.eye[2] - 0.5], FP.spirit.at, { fp: 46, fd: 38 }),
        /* (v35.0: a step to the left and nearer: one of the lobby's pillars stood down the middle of this picture, between the lens and the counter she reads at. The lens is past it from the first picture now, and past the tall plant inside the door as well (a leaf of it lay green across the picture's foot), a hand's breadth higher; and as it comes in it goes a little to the left of where it was, so that
           the counter's high ledge does not come between it and her: what is seen is the counter, her at it, and the lift) */
        key0(CUT.glass, 'glass', { eye: [FP.glass.eye[0] - 1.65, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 1.2], at: [FP.glass.at[0] - 0.85, FP.glass.at[1], FP.glass.at[2] - 1.2] }, { fp: 56, fd: 46 }),
        keyAt(CUT.lift - 0.01, 'glass', [FP.glass.eye[0] - 1.8, FP.glass.eye[1] + 0.1, FP.glass.eye[2] - 2.3], [FP.glass.at[0] - 0.75, FP.glass.at[1] + 0.02, FP.glass.at[2] - 1.0], { fp: 49, fd: 42 }),
        key0(CUT.lift, 'liftUp', FP.liftUp, { fp: 70, fd: 60 }),
        /* (R10) held on the number as it climbs; then, as the doors slide open, a slow push and the eye lowered down the
           corridor its lights are stuttering on in */
        keyAt(T.lift + 2.9, 'liftUp', FP.liftUp.eye, FP.liftUp.at, { fp: 70, fd: 60 }),
        keyAt(CUT.room - 0.01, 'liftUp', [FL3.x, EYE, FL3.z + CAR.z1 - 0.65], [FL3.x, 1.62, FL3.z + COR.zl - 6.0], { fp: 64, fd: 54 }),
        key0(CUT.room, 'room', FP.room, { fp: 70, fd: 58 }),
        keyAt(CUT.window - 0.01, 'room', [FP.room.eye[0] - 0.4, FP.room.eye[1], FP.room.eye[2] - 0.3], FP.room.at, { fp: 68, fd: 56 }),
        key0(CUT.window, 'window', FP.window, { fp: 60, fd: 50 }),
        /* (v35.0: his eyes end on what he came for, clear of the window's post: "we stop on a stranger's roof") */
        keyAt(T.window + 1.94, 'window', [WORLD_AT.spawn.x + 0.95, EYE, WORLD_AT.spawn.z - 0.10], [WORLD_AT.spawn.x + 12.2, 2.20, WORLD_AT.spawn.z - 4.2], { fp: 58, fd: 46 }),
        keyAt(T.end, 'window', [WORLD_AT.spawn.x + 0.55, EYE, WORLD_AT.spawn.z + 0.10], [WORLD_AT.spawn.x + 11.8, 2.22, WORLD_AT.spawn.z - 3.9], { fp: 62, fd: 50 })
      ];
      return stubFilm('open', keys, [[0, 'STREET'], [CUT.glass, 'LOBBY'], [CUT.lift, 'HALL'], [CUT.room, 'ROOM']], (t) => {
        /* the people: Pim at her counter (the lobby); nobody else yet */
        /* (v35.0: she is met once before it matters: her head comes up out of her book as he pushes the door; she knows him; she nods; and her eyes go from him along the board of keys) */
        if (t < T.lift + 0.67) { lookBack(cast.pim); standF(cast.pim, STATION.lobby.pim.x, STATION.lobby.pim.z, STATION.lobby.pim.ry, t);
          if (t >= 13.75) { const up = smo(c01((t - 16.8) / 0.6)), off = smo(c01((t - 18.8) / 0.5)), nod = 0.13 * Math.exp(-Math.pow((t - 18.42) / 0.17, 2)), hz = Math.max(Z - 0.4, Z + 2.4 - 1.32 * Math.max(0, t - 16.9)), to = (a, b, c) => lpZ(lpZ(a, b, up), c, off);
            lookNow(cast.pim, atHim(to(X - 3.86, X + 0.45, X - 3.2), to(1.08, 1.60, 1.63) - (0.8 + 5.6 * up) * (1 - off) * nod, to(Z - 3.70, hz, Z - 4.62)), 1, 0.8, 0.02); } } else hideF(cast.pim);
        hideF(cast.desmond); hideF(cast.lily);
        /* the lift's numbers counting up to 3 as the car climbs (on u53click's clicks), its arrow gone at the ding; his room's
           door shut; the fan turning */
        WORLD.liftNum(t < T.lift + 0.9 ? '1' : t < T.lift + 1.8 ? '2' : '3', t < T.lift + 2.8 ? 1 : 0, t >= T.lift + 2.25 && t < T.room - 0.53 ? '5' : '');      // (v35.0: and by itself, on a click of its own, the lamp of the fifth floor: somebody up there calls it)
        /* (R10, "the door abruptly opens instead of a smooth slow open": the doors had jumped open in one frame 0.3 s before
           the cut; now they slide apart over 2.2 s from the ding's echo, eased at both ends) */
        WORLD.liftDoors(3, t < T.lift + 3.0 ? 0 : t < T.room ? smo(c01((t - T.lift - 3.0) / 2.2)) : 1);
        /* (v35.0, z_shots.js: the picture of a welcome) his own door opens on the latch, he stands in it and comes in, and it closes behind him; and the fifth-floor window, whose light sinks once and comes back */
        WORLD.doorOpen(3, 304, smo(c01((t - T.room + 0.68) / 1.15)) * (1 - smo(c01((t - T.room - 1.72) / 0.95))));
        /* (it has fallen shut behind him by itself; the light of the corridor under it; and two feet pass in that light, slippers, unhurried, from the lift's side, and are gone) */
        { const u = (t - T.room - 2.95) / 1.42, st = (o) => { const q = Math.max(0, u * 4 + o), n = Math.floor(q / 2) * 2, k = Math.min(1, (q - n) / 1.0); return 0.62 - 0.31 * (n + 2 * smo(k)) / 2 * 1.02; }; footLight(t >= T.room - 0.53 && t < T.window - 0.3 ? 0.85 * (t < T.room + 0.4 ? 1 - smo(c01((t - T.room + 0.45) / 0.3)) : smo(c01((t - T.room - 2.45) / 0.25))) : 0, u > 0 && u < 1.2 ? [st(0), st(1) ] : [9, 9]); }
        /* the hall's glass door, its leaf at his right hand: he pushes it, it goes shut behind him (HOTEL's: b_world.js) */
        if (WORLD.doorGlass) WORLD.doorGlass(smo(c01((t - 16.45) / 0.8)) * (1 - smo(c01((t - 17.95) / 1.1))));
        glassTown(t >= T.window - 0.3 && t < T.window + 1.95);
        /* (v35.0, z_shots.js: his head is down before the little house; as it comes up its light swells by a third and stays: he is answered) */
        { const k = smo(c01((t - 10.95) / 0.8)) * (1 - smo(c01((t - 14.8) / 1.5))); WORLD.light('shrine', k > 0.002 ? 1 + 0.4 * k : null); if (t >= 9.0 && t < 12.05) lightF('BULBS' + (Math.round(6 * k) || '')); }
        /* (v35.0: "one cold blue window. Who is in there?" and "whose window goes dark?" In all the front one window has a light behind it; as he looks up at it, it goes out; it stays out. The front's other lamps are out from the first picture; the two neighbours' only in the picture that asks one to find it) */
        WORLD.light('w508', (t < 13.2 ? 1 : 1 - c01((t - 13.2) / 0.07)) * (t >= 12.05 && t < 13.75 ? 1.6 : 1)); WORLD.light('others', t < 15.0 ? 0 : null); WORLD.light('next', t >= 12.05 && t < 13.75 ? 0 : null);
        /* (and the smoke of its three sticks, as he stands before it from the side: with the lamp behind it one sees it go up past his face) */
        if (t >= 9.0 && t < 12.05) { if (!picOpen.smoke) world.traverse(q => { if (q.isMesh && q.name === 'the smoke of the joss sticks') picOpen.smoke = q; }); if (picOpen.smoke) picOpen.smoke.material.opacity *= 2.3; }
        /* (R10, "dramatic effects when the lift door opens, like flickering lights with sounds": the third floor's corridor
           dark as the doors part, its tubes stuttering on one by one from the far end toward the car on u53tube's buzz,
           steady by the cut; play finds them all on) */
        { const F = WORLD.FLOORS[3];
          if (F && F.tubes) { const order = F.tubes.map((q, i) => [q.z, i]).sort((a, b) => a[0] - b[0]); let on = 0;
            order.forEach(([, i], r) => {
              /* (v35.0: seen from the corridor's far end they wake from the lift toward us, and the last three, those over us, do not: he comes out of the light toward them) */
              const out3 = !ownF('open', t) && t >= T.lift + 2.8 && t < T.room - 0.53, r2 = out3 ? order.length - 1 - r : r, t0 = T.lift + 3.35 + (out3 ? 0.30 : 0.17) * r2, u2 = t - t0;
              const k = out3 && r < 3 ? 0.04 : t < T.lift || t >= T.room ? 1 : u2 < 0 ? 0.08 : u2 < 0.75 ? (Math.sin(u2 * 47 + r) > 0.15 ? 1 : 0.1) * (u2 < 0.5 ? 0.85 : 1) : 1;
              WORLD.tubeK(3, i, k); if (k > 0.5) on++; });
            /* (and the light itself failing with them: the car and the corridor down to a quarter while most tubes are out,
               flickering back with them; the look by name, so a seek lands on the same picture) */
            /* (v35.0, z_shots.js: seen from the corridor's far end from the ding on: black, the car's light, then as light as as many tubes make it) */
            if (t >= T.lift + 2.8 && t < T.room - 0.53) lightF('WAKE' + Math.min(8, Math.round(8 * on / F.tubes.length))); } }
        WORLD.fanAt(t); WORLD.clock('11:32');
      });
    }

    /* ================================================================ THE DOOR (the plan's 5, beat 5; its clock DR53 is
       z_tail.js's): the key turns; the door swings in on a dark room; the curtains lift though the window is shut; then it
       comes out at him: the tubes going out one after another down the corridor toward the lens, the picture shoved back a step
       and pressed in from its edges; his line; the chant through him (its sound: wordless, never captioned); the first blow
       (a sharp breath out, the tubes flickering back); his line; Desmond behind him; the darkness gathering again in the
       doorway; play takes it facing the door */
    /* (R20: "The room keys, can remove the actual key and treat it as a tappable card.") THE KEY CARD in the door's film: a copy
       of the one he carries (c_play.js key53) floats up to 508's reader (WORLD.doorReader: the glass where b_world.js draws it),
       is held to it while the lock reads it (the beep, its lamp green: WORLD.doorLed), and drops away out of the frame; no
       hand (R17). Its clock, the film's: CARD53 in seconds (the sound u53card cued at `cue`: its tap 0.05 s in, its beep at
       0.20, its bolt at 1.22) */
    const card508 = (() => { const g = key53.clone(); g.name = "508's key card (the door's film)"; g.visible = false; world.add(g); return g; })();
    const CARD53 = { in0: 0.1, at: 0.85, cue: 0.85, beep: 1.05, off: 1.3, gone: 1.9 };
    function cardF(t, R, side) {
      const C = CARD53, g = card508;
      if (t < C.in0 || t > C.gone) { g.visible = false; return; }
      /* (its tag's middle 6 cm under its ring: held with its back 4 mm off the glass, its face to the corridor, low enough on
         the glass that the lock's lamp over it shows: build 20's pictures, its ring over the lamp as it went green) */
      const hx = R.x - side * (0.0066 + 0.004), hy = R.y + 0.03, hz = R.z;
      const sx = hx - side * 0.34, sy = hy - 0.40, sz = hz + 0.26;            // (below the frame, toward the lens: as he carried it)
      const ex = hx - side * 0.30, ey = hy - 0.48, ez = hz + 0.32;            // (away, down out of the frame)
      let k, x, y, z, rx, rz;
      if (t < C.at) { k = smo(c01((t - C.in0) / (C.at - C.in0))); x = sx + (hx - sx) * k; y = sy + (hy - sy) * k; z = sz + (hz - sz) * k; rx = 0.55 * (1 - k); rz = 0.28 * (1 - k) + 0.06 * k; }
      else if (t < C.off) { x = hx; y = hy; z = hz; rx = 0; rz = 0.06; }
      else { k = smo(c01((t - C.off) / (C.gone - C.off))); x = hx + (ex - hx) * k; y = hy + (ey - hy) * k; z = hz + (ez - hz) * k; rx = 0.5 * k; rz = 0.06 + 0.2 * k; }
      g.position.set(x, y, z); g.rotation.set(rx, -side * Math.PI / 2, rz, 'YXZ'); g.visible = true;
    }
    /* (R24) THE DOOR'S FILM IN SPIRIT VISION, Chad's words: "When player opens the door, the push back effect needs to be more
       dramatic, spirit vision automatically opens for a split second showing the black and red smoke entity rushing out
       towards the player and pushing him back, before the spirit vision closes, and goes into the gameplay mode. When player
       gets pushed back, it should have sanity damage, screen shake, red vignette effect". His sight held open on the film's
       clock (kit.vision({ r }): out from his eyes in 0.3 s, held, closing over its last 0.25: T.visOn to T.visOff, z_tail.js),
       its own opening and closing heard there; the dark in the doorway; the thing itself coming out of the room, through the
       doorway and at the lens, black and red and widening, reaching him at T.hit and on through him for a quarter of a
       second as he is shoved back. Every part a function of the film's clock: the wave's reach handed to the puffs as the
       clock gives it, never read back from the engine */
    const VISF = 9;   // (metres: as far down the corridor as his sight goes in this moment)
    function visFilmR(t, T) {
      if (!(t >= T.visOn && t < T.visOff)) return 0;
      const a = c01((t - T.visOn) / 0.3), b = 1 - c01((t - (T.visOff - 0.25)) / 0.25);
      return VISF * Math.min(1 - (1 - a) * (1 - a), b);
    }
    function svDoorFilm(t, T, D, eye) {
      const r = visFilmR(t, T);
      if (kit && kit.vision) { if (r > 0) kit.vision({ r, moving: true }); else { const q = kit.vision(); if (q && q.held) kit.vision(null); } }
      if (!SV.g) return false;
      const on = r > 0.01;
      SV.g.visible = on;
      if (!on) return false;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      const v = { r };
      doorPuffs(D, false, t, v, 1);
      const P0 = { x: D.x + 1.1, z: D.z - 0.15 }, P1 = { x: D.x - 0.1, z: D.z + 0.05 }, P2 = { x: eye[0] + 0.05, z: eye[2] + 0.1 }, P3 = { x: eye[0], z: eye[2] + 1.4 };
      const t0 = T.visOn + 0.05, t1 = T.force + 0.12, t2 = T.hit, t3 = T.hit + 0.28;
      let at = null, k = 0, sw = 1;
      if (t >= t0 && t < t1) { const u = smo(c01((t - t0) / (t1 - t0))); at = { x: P0.x + (P1.x - P0.x) * u, z: P0.z + (P1.z - P0.z) * u }; k = 0.6 + 0.4 * u; }
      else if (t >= t1 && t < t2) { const u = c01((t - t1) / (t2 - t1)), e = u * u; at = { x: P1.x + (P2.x - P1.x) * e, z: P1.z + (P2.z - P1.z) * e }; k = 1; sw = 1 + 0.9 * e; }
      else if (t >= t2 && t < t3) { const u = c01((t - t2) / (t3 - t2)); at = { x: P2.x + (P3.x - P2.x) * u, z: P2.z + (P3.z - P2.z) * u }; k = 1 - u; sw = 1.9; }
      entityAt(at, k, t, v, sw);
      for (const f of SV.breath) f.sp.visible = false;
      return true;
    }
    /* (R24) his breath at the film's blow, gold, his sight shut by then: from the blow's own key toward the doorway */
    function goldFilm(t, T, from, to, k = 0.42) {
      if (!SV.gw) return;
      const B = t - T.blow;
      if (!(B >= 0 && B < 1.25)) { SV.gw.visible = false; return; }
      SV.bo.set(from[0], from[1], from[2]); SV.bd.set(to[0] - from[0], 0, to[2] - from[2]);
      if (SV.bd.lengthSq() < 1e-4) SV.bd.set(0, 0, -1); SV.bd.normalize();
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      SV.gw.visible = true; breathLay(SV.gold, goldPut, B, k);
    }
    function picDoor(T) {
      const D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) }, A = STATION.retreat.at;
      const eye0 = [FL5.x - 0.15, EYE, D.z + 1.1], at0 = [D.x + 0.2, 1.25, D.z];
      const eyeBack = [FL5.x - 0.05, EYE - 0.02, D.z + 2.6];
      const RD = WORLD.doorReader(5, 508), sideR = WORLD.FLOORS[5].doors['508'].side;
      const atR = [RD.x, RD.y - 0.02, RD.z];
      const keys = [
        /* (R20) the card to the reader: the lens on the lock, the reader and the card held whole on this screen; easing onto
           the door as the bolt goes and it opens */
        keyAt(0, 'door508', eye0, atR, { cut: true, fp: 58, fd: 50, hold: [[RD.x, RD.y, RD.z, 0.16]] }),
        keyAt(T.open - 0.5, 'door508', eye0, atR, { fp: 58, fd: 50, hold: [[RD.x, RD.y, RD.z, 0.16]] }),
        keyAt(T.open + 0.4, 'door508', eye0, at0, { fp: 62, fd: 52 }),
        keyAt(T.open + 1.4, 'door508', eye0, [D.x + 1.0, 1.2, D.z - 0.1], { fp: 62, fd: 52 }),
        /* (R24: the lens held as it comes out of the doorway at him, following it out; shoved back hard at the moment it hits) */
        keyAt(T.force, 'door508', [eye0[0], eye0[1], eye0[2] + 0.15], [D.x + 1.2, 1.25, D.z - 0.3], { fp: 64, fd: 54 }),
        keyAt(T.hit, 'door508', [eye0[0], eye0[1], eye0[2] + 0.2], [D.x + 0.5, 1.35, D.z - 0.1], { fp: 66, fd: 56 }),
        keyAt(T.hit + 0.45, 'shoved', eyeBack, [D.x + 0.6, 1.4, D.z], { fp: 72, fd: 62 }),
        keyAt(T.chant, 'chanting', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.3], [D.x + 0.5, 1.3, D.z], { fp: 58, fd: 48 }),
        keyAt(T.blow, 'blow', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], [D.x + 0.6, 1.25, D.z], { fp: 56, fd: 46 }),
        keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 3, 1.3, A.z - Math.cos(A.ry) * 3], { fp: 72, fd: 72 })
      ];
      const blowEye = [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], blowAt = [D.x + 0.6, 1.25, D.z];
      /* (R24: the shake as it hits him, on the lens after its track: a roll and a tip, dying over 0.9 s) */
      const post = (t) => { const [r, p] = shakeOf(t - T.hit, 0.075, 0.9); if (r || p) { camera.rotation.z += r; pitch.rotation.x += p; } };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; if (SV.gw) SV.gw.visible = false;
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      return stubFilm('door', keys, [[0, 'HALL']], (t) => {
        standF(cast.desmond, FL5.x - 0.5, D.z + 3.4, Math.PI - 0.2, t); hideF(cast.pim); hideF(cast.lily);
        /* (R24) his sight forced open on it as it comes out at him; the red edge as it hits; his breath gold at the blow */
        svDoorFilm(t, T, D, [eye0[0], eye0[1], eye0[2] + 0.2]);
        EDGE.film = true; edgeK(edgeOf(t - (T.hit + 0.04), 0.95));
        goldFilm(t, T, blowEye, blowAt);
        if (t >= T.zv53e1) back.firstSaid = true;                  // (his line on first seeing it: said here, not again in play)
        cardF(t, RD, sideR); WORLD.doorLed(5, 508, t >= CARD53.beep && t < T.open + 2.6);
        WORLD.doorOpen(5, 508, smo(c01((t - T.open) / 1.4)));
        /* the curtains lifting, then blown out with the force; still again after the blow, lifting once more at the end */
        const cur = c01((t - T.open - 0.6) / 2.0) * 0.4 + c01((t - T.force) / 0.6) * 0.6 - c01((t - T.blow) / 0.8) * 0.6 + c01((t - T.gather) / 1.5) * 0.4;
        WORLD.curtainsAt('r508', Math.max(0, cur), t);
        /* the tubes going out toward the lens in a wave from the door, back on (flickering) after the blow */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const tz = F.tubes[i].z, reach = D.z + (t - T.force) * 7;
          let k = 1; if (t >= T.force && tz < reach + 0.5) k = 0.06;
          if (t >= T.blow) { const u = (t - T.blow) * 3 - Math.abs(tz - D.z) * 0.12; k = u < 0 ? 0.06 : u < 1 ? (Math.sin(u * 40) > 0 ? 1 : 0.2) : 1; }
          if (t >= T.gather) k = Math.min(k, 0.4 + 0.6 * (1 - c01((t - T.gather) / 1.2)) * (tz < D.z + 3 ? 0.3 : 1));
          WORLD.tubeK(5, i, k); }
        /* the pressure in from the picture's edges (the eighty-first seam, asked by the film), easing after the blow */
        /* (R24: pressed in the moment it hits him) */
        if (kit && kit.press) kit.press(c01((t - (T.hit - 0.05)) / 0.25) * (1 - 0.7 * c01((t - T.blow) / 0.6)) * (t < T.end - 0.4 ? 0.7 : 0.3), { cine: true });
        WORLD.liftDoors(5, 0); WORLD.liftNum('G');
      }, post, onEnd);
    }

    /* ================================================================ THE LIFT (the plan's 5, beat 7; its clock LF53 is
       z_tail.js's): the doors close; the roar cut dead; his line; Desmond's question and his answer; the numbers counting
       down 4, 3, 2, 1, G; the doors open on the lobby (the same car, a world away: cut while they are shut); Pim at her
       counter looking up */
    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0; docs/research/V34.0-LENS.md): the aim that puts `eyes` (a place in the world) `u` of the half-width across and `v` of the half-height up, for the lens a shot has on a phone and on a desktop ([phone, desktop] each) */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    /* THE CAR'S SHUT DOORS GIVE BACK WHO STANDS BEFORE THEM (v35.0, R240 to R242). The ride down was 13.6 s of a bare steel door while Desmond, beside him, was heard and never seen. The doors are brushed steel, and brushed steel is a poor mirror: what stands before it is there, drawn
       out sideways across the grain, a shape with no face. So once they have shut, Desmond stands in them, faint, as he talks (Master Zavier does not: he is never seen, v24.56). A true reflection: the car drawn once more from behind the doors' own plane into a small picture (three's own
       mirror's way: its Reflector; the café's phone does the same), read through a soft sideways blur; drawn only while this film shows the doors, given back with the chapter */
    const STEEL = { z: FL5.z + COR.zl + COR.wall / 2 + 0.019, k: 0, busy: false, mesh: null, cam: null, rt: null };
    const _stE = new THREE.Vector3(), _stF = new THREE.Vector3(), _stU = new THREE.Vector3(), _stC = new THREE.Vector4(), _stQ = new THREE.Vector4(), _stN = new THREE.Plane(), _stB = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    { const rt = STEEL.rt = new THREE.WebGLRenderTarget(384, 384, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }); rt.texture.colorSpace = THREE.LinearSRGBColorSpace; madeTex.push(rt);
      STEEL.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 14);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: true, uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uS: { value: 0.03 }, uX: { value: FL5.x } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR; varying vec2 vP;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; vP = w.xy; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK, uS, uX; varying vec4 vR; varying vec2 vP;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w; vec3 c = vec3(0.0); float n = 0.0;',
          '  for (int i = -7; i <= 7; i++) { float a = float(i) / 7.0, g = exp(-2.4 * a * a); c += g * textureLod(tR, u + vec2(a * uS, 0.0), 1.7).rgb; n += g; }',
          '  c /= n;',
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  float x = abs(vP.x - uX), s = fract(sin(floor(vP.x * 620.0) * 12.9898) * 43758.5453);',
          '  gl_FragColor = vec4(c * (0.90 + 0.20 * s), uK * smoothstep(0.448, 0.430, x) * smoothstep(0.002, 0.010, x) * smoothstep(0.05, 0.5, vP.y));',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m); const q = STEEL.mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.08), m); q.position.set(FL5.x, 1.045, STEEL.z); q.frustumCulled = false; q.visible = false; q.renderOrder = 2; world.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (!(STEEL.k > 0) || STEEL.busy || cam === STEEL.cam || !cam.isPerspectiveCamera) return;
        cam.getWorldPosition(_stE); if (_stE.z <= STEEL.z + 0.05) return; STEEL.busy = true;
        const V = STEEL.cam, prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = sc.matrixWorldAutoUpdate, two = 2 * STEEL.z, D = cast.desmond && cast.desmond.group && cast.desmond.group.userData.__sc;
        cam.getWorldDirection(_stF); _stU.set(0, 1, 0).transformDirection(cam.matrixWorld);
        V.position.set(_stE.x, _stE.y, two - _stE.z); V.up.set(_stU.x, _stU.y, -_stU.z); V.lookAt(_stE.x + _stF.x, _stE.y + _stF.y, two - _stE.z - _stF.z); V.projectionMatrix.copy(cam.projectionMatrix); V.updateMatrixWorld(true);
        m.uniforms.uM.value.copy(_stB).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse); m.uniforms.uK.value = STEEL.k; m.uniforms.uS.value = 0.055 / (3.9 * Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
        /* (nothing behind the doors is in it: the near plane laid along the doors, as three's Reflector lays it) */
        _stN.normal.set(0, 0, 1); _stN.constant = -(STEEL.z + 0.03); _stN.applyMatrix4(V.matrixWorldInverse); _stC.set(_stN.normal.x, _stN.normal.y, _stN.normal.z, _stN.constant);
        const e = V.projectionMatrix.elements; _stQ.set((Math.sign(_stC.x) + e[8]) / e[0], (Math.sign(_stC.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _stC.multiplyScalar(2 / _stC.dot(_stQ)); e[2] = _stC.x; e[6] = _stC.y; e[10] = _stC.z + 1; e[14] = _stC.w;
        try {
          if (D && D.out && D.meshes && D.masks) D.meshes.forEach((w, i) => { w.layers.mask = D.masks[i]; });      // (he stands beside the lens, out of its picture, where the engine draws nobody: he is in this one)
          q.visible = false; r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; sc.matrixWorldAutoUpdate = false;
          r.setRenderTarget(STEEL.rt); r.clear(); r.render(sc, V);
        } catch (x) { console.warn('e5c3: the car\'s doors', x); }
        finally { r.setRenderTarget(prevT); q.visible = true; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn; sc.matrixWorldAutoUpdate = mwa; if (D && D.out && D.meshes) D.meshes.forEach((w) => { w.layers.mask = 0; }); STEEL.busy = false; }
      }; }
    function steelAt(k) { STEEL.k = k; if (STEEL.mesh) STEEL.mesh.visible = k > 0.002; }

    function picLift(T) {
      /* (v35.0: Desmond is seen. While he is quiet the lens lifts from the shutting doors to the floor's number over them, his shape in the steel under it; on his own line, "Brother... what was that?", it is on his face, turned to him, and stays there through the answer, which lands on him; then he
         has turned back to the doors and the number falls, floor by floor, over the two of them) */
      const FACE = T.ds53l1 - 0.13, DZ = FL5.z + CAR.z0, EB = [FL5.x - 0.345, 1.56, DZ + 1.44], DB = { x: FL5.x + 0.36, z: DZ + 0.62 }, RB = faceTo(DB.x, DB.z, EB[0], EB[2]), HB = headAt('desmond', DB.x, DB.z, 0.01, 0.15, RB), EB2 = [EB[0] + 0.01, 1.55, EB[2] - 0.07];
      const EC = [FL5.x - 0.32, 1.60, DZ + 1.46];
      const keys = [
        /* (the doors closing on the corridor, Desmond beside him kept out of it: aimed toward him, a desktop's wide frame cut his
           head in half at its edge; then the ride down on his face, aimed at his head where his rest take holds it (0.06 m
           off his mark, 1.51 high): aimed at his mark, a phone's frame cut it at the edge: build 9's measure of heads) */
        key0(0, 'car5', { eye: FP.car5.eye, at: [FP.car5.at[0] - 0.35, FP.car5.at[1], FP.car5.at[2]] }, { fp: 66, fd: 56 }),
        keyAt(1.2, 'car5', [FP.car5.eye[0] + 0.01, FP.car5.eye[1], FP.car5.eye[2] + 0.01], [FP.car5.at[0] - 0.34, 1.51, FP.car5.at[2]], { fp: 66, fd: 56 }),
        keyAt(FACE - 0.01, 'car5', [FP.car5.eye[0] + 0.03, FP.car5.eye[1], FP.car5.eye[2] + 0.03], [FL5.x - 0.117, 1.818, DZ - 0.03], { fp: 65, fd: 55, atP: [FL5.x + 0.047, 1.79, DZ - 0.01] }),
        /* (R17: from the chest up, no hand) */
        keyAt(FACE, 'carFace', EB, faceStand(EB, HB, [49, 36], [0.06, 0.17], [0.20, 0.24]), { cut: true, fp: 49, fd: 36 }),
        keyAt(T.down - 0.01, 'carFace', EB2, faceStand(EB2, HB, [48, 34], [0.05, 0.15], [0.20, 0.23]), { fp: 48, fd: 34 }),
        /* (the ride down begins as it always has, over his shoulder on the lit buttons; then, from behind it, the number falling over the doors and his shape in them) */
        keyAt(T.down, 'carBtn', [FP.car5.eye[0] - 0.07, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { cut: true, fp: 66, fd: 52, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        keyAt(T.down + 1.34, 'carBtn', [FP.car5.eye[0] - 0.05, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.41, 1.49, DZ + 0.73], { fp: 65, fd: 51, hold: [[FL5.x + 0.41, 1.51, DZ + 0.73, 0.13]] }),
        /* (from behind his shoulder: the number counting down over the doors, his shape in them; a phone's narrow frame holds the number and the shape) */
        keyAt(T.down + 1.35, 'carDown', EC, [FL5.x + 0.201, 1.767, DZ + 0.392], { cut: true, fp: 66, fd: 56, atP: [FL5.x - 0.032, 1.746, DZ + 0.304] }),
        keyAt(T.lobby - 0.01, 'carDown', [EC[0] + 0.03, EC[1], EC[2] - 0.05], [FL5.x + 0.19, 1.80, DZ + 0.392], { fp: 65, fd: 55, atP: [FL5.x - 0.03, 1.77, DZ + 0.304] }),
        key0(T.lobby, 'carL', FP.carL, { fp: 66, fd: 56 }),
        keyAt(T.end, 'carL', [STATION.lift.at.x, EYE, STATION.lift.at.z], [LOB.x - 1.2, 1.35, LOB.z - 4.0], { fp: 72, fd: 72 })
      ];
      return stubFilm('lift', keys, [[0, 'HALL'], [T.lobby, 'LOBBY']], (t) => {
        if (t >= FACE && t < T.down) { talkF(cast.desmond, DB.x, DB.z, RB, t, T, ['ds53l1'], { talk: null }); hideF(cast.pim); WORLD.liftDoors(5, 0); }
        /* (v35.0: 7 cm nearer the car's middle, where he stands in it on the ride up: his elbow was 6 cm through its wall as he breathed; until his face is shown, beside the lens and clear of its picture) */
        else if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.35, FL5.z + CAR.z0 + (t < FACE ? 0.87 : 0.65), Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }
        else { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t);
               standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t);
               WORLD.liftDoors('L', smo(c01((t - T.lobby - 0.6) / 1.2))); }
        hideF(cast.lily); steelAt(t < T.lobby ? 0.46 * smo(c01((t - 1.15) / 0.9)) : 0);
        const u = c01((t - T.down) / Math.max(0.5, T.lobby - T.down));
        WORLD.liftNum(t < T.down ? '5' : u < 0.2 ? '4' : u < 0.4 ? '3' : u < 0.6 ? '2' : u < 0.8 ? '1' : 'G', t < T.lobby ? -1 : 0);
        WORLD.tubesAll(5, 1); WORLD.fanAt(t); WORLD.clock('11:58');
      }, null, () => steelAt(0));
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 8; their clocks
       are y_endings.js's), DIRECTED (v21.30: "a scene with words and no direction is not finished"): every shot his eyes,
       going on the word to whoever speaks and staying with the one he answers; each named point HELD on this screen (a
       phone's narrow frame and a desk's wide one alike: f1Track's hold); the people in their talk take through their own
       lines (from each line's start, eased in and out) and their rest take between; a change in the world made on a cut
       (v24.12). Where the plan has a hand do a thing (Pim's key, her wai at the spirit house, Lily's bag and bowl), the shot
       is on her face or behind her, never on the hand (R17). */
    /* (their heads' middles as they stand in their rest take, MEASURED (R7, tools/probes/e5c3ends.mjs: the head bones in the
       films, a head's middle 9 cm over its bone): Desmond's head bone at 1.41, Pim's 1.34, Lily's 1.25. Taken from their
       heights (1.60, 1.47, 1.42) every close shot aimed 4 to 10 cm over the face. And where the rest take holds the head
       off the person's mark, in the person's own frame (x to his left, z ahead): Desmond 8 cm left and 9 cm back, Pim 5.5
       cm right and 3 cm back, Lily 2 cm back; a shot names the facing (headAt's ry) where it is tight enough to need it) */
    const HEAD = { desmond: 1.50, pim: 1.43, lily: 1.34 };
    /* (Desmond's is his REST take's, as he stands in every close single: 2 cm to his right and 9 cm back, its sway 4 cm either
       side; first measured while his talking take was blended in, 8 cm to his left, it put room 214's tight single 10 cm off
       his face: build 7's measure of heads against the frame) */
    const HOFF = { desmond: [-0.02, -0.09], pim: [-0.055, -0.027], lily: [0, -0.02] };
    const headAt = (who, x, z, dy = 0, r = 0.15, ry = null) => {
      let hx = x, hz = z;
      if (ry != null && HOFF[who]) { const [lx, lz] = HOFF[who], c = Math.cos(ry), sn = Math.sin(ry); hx += lx * c + lz * sn; hz += -lx * sn + lz * c; }
      return [hx, HEAD[who] + dy, hz, r];
    };
    /* (faceTo, the turn that faces a +z-facing body at a point, is the copied machinery's) */
    /* a person at (x, z) turned to ry, in their talk take through each of `names` (their lines, read off the film's clock
       T), their rest take otherwise; o.rest a seated rest, o.talk another talk */
    /* the seated rest's still stretch (talkF o.win): Chair_Sit_Idle_M from 9.7 s through its end (10.67) to 1.0 s, there and
       back at a third of the film's rate (tools/probes/takebones.mjs: the head within 2 cm there; between, the body slumps
       forward over the knees, the head down 22 cm and the hands sunk in the thighs) */
    const SITWIN = [9.7, 11.0, 0.35];
    function talkF(P, x, z, ry, t, T, names, o = {}) {
      if (!P) return;
      seatLiftOff(P);
      P.hidden = false; put(P, x, z, ry, o.y || 0); if (P.ready) P.group.visible = true;
      if (!P.ready || !P.acts) return;
      const rest = (o.rest && P.acts[o.rest]) ? o.rest : ((P.rest && P.rest.take) || 'Idle_3'), talk = o.talk === null ? null : (o.talk || P.talkTake);
      if (o.rest && SEAT53.test(o.rest) && P.acts[o.rest]) seatLiftOf(P, o.rest);
      let k = 0, tt = 0;
      for (const n of names || []) { const t0 = T[n]; if (t0 == null) continue; const L = SECS[n] || 2.5;
        if (t >= t0 - 0.3 && t < t0 + L + 0.4) { k = Math.min(c01((t - t0 + 0.3) / 0.3), c01((t0 + L + 0.4 - t) / 0.4)); tt = Math.max(0, t - t0); break; } }
      /* o.win = [a, b, k]: the rest played only between a and b of its take (a past its length wraps to its start), there and
         back at k of the film's rate: a take's own still stretch, never its slump (R7: Chair_Sit_Idle_M sits upright, its
         hands on its thighs, from 9.7 s through its end to 1.0 s, and slumps forward over its knees between) */
      let tr = t;
      if (o.win) { const [a, b, kk] = o.win, L = Math.max(0.05, b - a), u = ((t * (kk || 1)) % (2 * L) + 2 * L) % (2 * L); tr = a + (u < L ? u : 2 * L - u); }
      if (talk && P.acts[talk] && k > 0.001) { const d = P.acts[talk].getClip().duration; pose(P, rest, tr, true, talk, smo(k), d > 0 ? tt % d : tt); }
      else pose(P, rest, tr, true);
      if (o.rest && SEAT53.test(o.rest)) seatLift(P, o.rest);
    }

    /* A SEAT53 PERSON'S HANDS ON THE LEGS, NOT IN THEM (R38 to R40, Chad, 11 Dec 2026: his picture of the two on the lobby
       sofa with their hands circled, sunk in their thighs; "By now you should have fixed this arms clipping issue a
       thousand times already so why dont you have a formula that instantly fix it?"; and his pick: "Fix it but only in
       this chapter , I dont want to have to go back and check every chapter myself"). Meshy's sitting take was made on a
       slimmer body: on Desmond and Lily it holds the hands 6 to 10 cm inside the thighs (R7's measure), and every other
       sitting take tried did the same (MOTIONS.txt). So after the take has posed a seated person, EACH ARM IS RAISED FROM
       THE SHOULDER AND THE ELBOW, the elbow kept in its own bend's plane (a two-bone solve; v25.3: never the shortest arc
       that bends an elbow sideways), just enough that no point of the hand or forearm lies inside the legs (5 mm clear).
       The hand, the wrist and the fingers are exactly as Meshy's take made them: they ride with the forearm. The lift each
       arm needs is read ONCE a person, on the posed skin, at five moments of the sitting take's still stretch (SITWIN), as
       the arm measure reads it (tools/probes/armclip.js: a point behind the nearest thigh skin along that skin's normal);
       laid every frame after the pose and taken off before the next (seatLiftOff), so nothing stacks. This chapter only */
    const SEAT53 = /Sit/;
    /* (8 mm clear; read at eight moments of the still stretch: at five, one of Lily's arms still lay 1.4 cm in a thigh at a
       moment between them, build 27's first measure) */
    const SLIFT = { gap: 0.008, max: 0.16, near: 0.06, at: [9.7, 9.95, 10.2, 10.45, 10.65, 0.05, 0.2, 0.33] };
    const _slf = { a: new THREE.Vector3(), e: new THREE.Vector3(), h: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(),
                  u: new THREE.Vector3(), v: new THREE.Vector3(), e2: new THREE.Vector3(), d1: new THREE.Vector3(), d2: new THREE.Vector3(),
                  q: new THREE.Quaternion(), pq: new THREE.Quaternion(), bq: new THREE.Quaternion(), p: new THREE.Vector3() };
    function slBone(P, nm) { const re = new RegExp('^(mixamorig:?)?' + nm + '$'); for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }
    /* the lift each arm needs, read once a person on the posed skin (null where the person has no arms or no skin) */
    function seatLiftOf(P, rest) {
      if (P.slift !== undefined) return P.slift;
      P.slift = null;
      const R = {};
      for (const sd of ['Left', 'Right']) { const up = slBone(P, sd + 'Arm'), fo = slBone(P, sd + 'ForeArm'), hd = slBone(P, sd + 'Hand');
        if (!up || !fo || !hd || fo.parent !== up) return null;
        R[sd] = { up, fo, hd, qUp: new THREE.Quaternion(), qFo: new THREE.Quaternion(), L: 0, Le: 0, on: false }; }
      const skins = (P.lv && P.lv[1]) || []; const m = skins.find(q => q && q.isSkinnedMesh); if (!m || !m.skeleton) return null;
      const g = m.geometry, pos = g.attributes.position, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, bones = m.skeleton.bones, n = pos.count;
      /* each vertex by the bone that carries most of it: the arms' (forearm and hand, each side) and the legs' (both thighs) */
      const ARMV = { Left: [], Right: [] }, HANDV = { Left: [], Right: [] }, UPV = { Left: [], Right: [] }, LEG = [], isLeg = new Uint8Array(n);
      for (let i = 0; i < n; i++) { let best = -1, bw = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > bw) { bw = w; best = si.getComponent(i, k); } }
        const nm = bones[best] ? bones[best].name : '';
        /* (the thighs, and the knees and shins: build 26's measure found the hands in both) */
        if (/(Left|Right)(UpLeg|Leg)$/.test(nm)) { LEG.push(i); isLeg[i] = 1; }
        else if (/LeftForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Left.push(i); }
        else if (/RightForeArm$/.test(nm)) { if (i % 2 === 0) ARMV.Right.push(i); }
        else if (/LeftHand$/.test(nm)) { if (i % 2 === 0) HANDV.Left.push(i); }
        else if (/RightHand$/.test(nm)) { if (i % 2 === 0) HANDV.Right.push(i); }
        else if (/LeftArm$/.test(nm)) { if (i % 2 === 0) UPV.Left.push(i); }
        else if (/RightArm$/.test(nm)) { if (i % 2 === 0) UPV.Right.push(i); } }
      if (!LEG.length) return null;
      /* the legs' own triangles, for their posed normals */
      const ix = g.index ? g.index.array : null, tri = ix ? ix.length / 3 : n / 3, LT = [];
      for (let t = 0; t < tri; t++) { const a = ix ? ix[t * 3] : t * 3, b = ix ? ix[t * 3 + 1] : t * 3 + 1, c = ix ? ix[t * 3 + 2] : t * 3 + 2; if (isLeg[a] && isLeg[b] && isLeg[c]) LT.push(a, b, c); }
      const at = new Float32Array(n * 3), nrm = new Float32Array(n * 3), p = _slf.p;
      const put3 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld); at[i * 3] = p.x; at[i * 3 + 1] = p.y; at[i * 3 + 2] = p.z; };
      for (const ts of SLIFT.at) {
        pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
        for (const i of LEG) put3(i);
        for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
        for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
          const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
          const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
        for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
        /* (the legs' points in cells of SLIFT.near, so each arm point asks only the 27 cells round it) */
        const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
        for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
        /* how far a point must rise to leave the legs (0 where it is outside them) */
        const sink = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
          let best = -1, bd = SLIFT.near * SLIFT.near;
          const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
          for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
            for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
          if (best < 0) return 0;
          const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
          return depth > 0 ? depth / Math.max(0.5, nrm[best * 3 + 1]) : 0; };
        for (const sd of ['Left', 'Right']) { const r = R[sd];
          /* the hand: lifted by its own deepest point, so it rests ON the leg (build 27's first cut lifted it by the forearm's,
             and the hands hovered over the laps) */
          let Lh = 0; for (const i of HANDV[sd]) Lh = Math.max(Lh, sink(i));
          Lh = Lh > 0.002 ? Lh + SLIFT.gap : 0;
          /* the forearm: each point rises by its share of the hand's lift and the elbow's (its place from the elbow, u); the
             elbow is raised by what the deepest point still lacks */
          r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h); _slf.d1.subVectors(_slf.h, _slf.e); const fl2 = _slf.d1.lengthSq() || 1;
          let Le = 0; for (const i of ARMV[sd]) { const dz = sink(i); if (!(dz > 0)) continue;
            const u = Math.max(0, Math.min(1, _slf.d2.subVectors(p, _slf.e).dot(_slf.d1) / fl2));
            if (u < 0.92) Le = Math.max(Le, (dz + SLIFT.gap - Lh * u) / (1 - u)); }
          r.L = Math.max(r.L, Math.min(SLIFT.max, Lh)); r.Le = Math.max(r.Le, Math.min(SLIFT.max, Le)); } }
      P.slift = { R };
      /* THE LIFT CHECKED ON ITS OWN RESULT (build 27's first measure: with the hand lifted, one of Lily's elbows came to rest
         1.3 cm in her thigh, the solve having moved it): at every moment again, the lift laid, every point of the hand, the
         forearm and the elbow's half of the upper arm read against the legs; what still lies in raises the hand (a hand's
         point) or the elbow (an arm's point, by the share of the elbow's rise it gets), up to four times */
      for (let round = 0; round < 4; round++) { let more = false;
        for (const ts of SLIFT.at) {
          pose(P, rest, ts, true); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const i of LEG) put3(i);
          for (const i of LEG) { nrm[i * 3] = nrm[i * 3 + 1] = nrm[i * 3 + 2] = 0; }
          for (let k = 0; k < LT.length; k += 3) { const a = LT[k], b = LT[k + 1], c = LT[k + 2];
            const ux = at[b * 3] - at[a * 3], uy = at[b * 3 + 1] - at[a * 3 + 1], uz = at[b * 3 + 2] - at[a * 3 + 2];
            const vx = at[c * 3] - at[a * 3], vy = at[c * 3 + 1] - at[a * 3 + 1], vz = at[c * 3 + 2] - at[a * 3 + 2];
            const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            for (const j of [a, b, c]) { nrm[j * 3] += nx; nrm[j * 3 + 1] += ny; nrm[j * 3 + 2] += nz; } }
          for (const i of LEG) { const l = Math.hypot(nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]) || 1; nrm[i * 3] /= l; nrm[i * 3 + 1] /= l; nrm[i * 3 + 2] /= l; }
          const C = SLIFT.near, H = new Map(), ck = (x, y, z) => x + ',' + y + ',' + z;
          for (const j of LEG) { const k = ck(Math.floor(at[j * 3] / C), Math.floor(at[j * 3 + 1] / C), Math.floor(at[j * 3 + 2] / C)); let c = H.get(k); if (!c) H.set(k, c = []); c.push(j); }
          const sink2 = (i) => { m.getVertexPosition(i, p); p.applyMatrix4(m.matrixWorld);
            let best = -1, bd = C * C;
            const cx = Math.floor(p.x / C), cy = Math.floor(p.y / C), cz = Math.floor(p.z / C);
            for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) for (let oz = -1; oz <= 1; oz++) { const cell = H.get(ck(cx + ox, cy + oy, cz + oz)); if (!cell) continue;
              for (const j of cell) { const dx = p.x - at[j * 3], dy = p.y - at[j * 3 + 1], dz = p.z - at[j * 3 + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < bd) { bd = d2; best = j; } } }
            if (best < 0) return 0;
            const depth = -((p.x - at[best * 3]) * nrm[best * 3] + (p.y - at[best * 3 + 1]) * nrm[best * 3 + 1] + (p.z - at[best * 3 + 2]) * nrm[best * 3 + 2]);
            return depth > 0 ? depth / Math.max(0.5, nrm[best * 3 + 1]) : 0; };
          seatLift(P, rest); P.group.updateWorldMatrix(true, true); m.updateWorldMatrix(true, false);
          for (const sd of ['Left', 'Right']) { const r = R[sd];
            let dh = 0; for (const i of HANDV[sd]) dh = Math.max(dh, sink2(i));
            r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); _slf.d1.subVectors(_slf.e, _slf.a); const ul2 = _slf.d1.lengthSq() || 1;
            let de = 0;
            for (const i of ARMV[sd]) { const dz = sink2(i); if (dz > 0.002) de = Math.max(de, dz / 0.7); }
            for (const i of UPV[sd]) { const dz = sink2(i); if (!(dz > 0.002)) continue; const w = _slf.d2.subVectors(p, _slf.a).dot(_slf.d1) / ul2; if (w > 0.45) de = Math.max(de, dz / Math.max(0.45, Math.min(1, w))); }
            if (dh > 0.002) { r.L = Math.min(SLIFT.max, r.L + dh + 0.002); more = true; }
            if (de > 0) { r.Le = Math.min(SLIFT.max, r.Le + de + 0.002); more = true; } }
          seatLiftOff(P); }
        if (!more) break; }
      return P.slift;
    }
    /* turn a bone by a rotation given in the world (its parent's frame read from the scene) */
    function slTurn(b, q) { b.parent.getWorldQuaternion(_slf.pq); b.getWorldQuaternion(_slf.bq); _slf.bq.premultiply(q); b.quaternion.copy(_slf.pq.invert().multiply(_slf.bq)); b.updateWorldMatrix(false, true); }
    function seatLift(P, rest) {
      const S = seatLiftOf(P, rest); if (!S) return;
      for (const sd in S.R) { const r = S.R[sd]; if (!(r.L > 0) && !(r.Le > 0)) continue;
        r.up.updateWorldMatrix(true, true);
        r.up.getWorldPosition(_slf.a); r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        const A = _slf.e.distanceTo(_slf.a), B = _slf.h.distanceTo(_slf.e);
        _slf.t.copy(_slf.h); _slf.t.y += r.L;
        _slf.d1.subVectors(_slf.e, _slf.a);
        let d = _slf.t.distanceTo(_slf.a); d = Math.min(d, (A + B) * 0.999); d = Math.max(d, Math.abs(A - B) * 1.001);
        _slf.u.subVectors(_slf.t, _slf.a).normalize();
        const cA = (A * A + d * d - B * B) / (2 * A * d), sA = Math.sqrt(Math.max(0, 1 - cA * cA));
        /* (the elbow toward where it stood, raised by its own lift: of the circle the two lengths allow, the point nearest it) */
        _slf.n.copy(_slf.e); _slf.n.y += r.Le; _slf.v.subVectors(_slf.n, _slf.a); _slf.v.addScaledVector(_slf.u, -_slf.v.dot(_slf.u));
        if (_slf.v.lengthSq() < 1e-10) continue; _slf.v.normalize();
        _slf.e2.copy(_slf.a).addScaledVector(_slf.u, A * cA).addScaledVector(_slf.v, A * sA);
        r.qUp.copy(r.up.quaternion); r.qFo.copy(r.fo.quaternion); r.on = true;
        _slf.q.setFromUnitVectors(_slf.d1.normalize(), _slf.d2.subVectors(_slf.e2, _slf.a).normalize()); slTurn(r.up, _slf.q);
        r.fo.getWorldPosition(_slf.e); r.hd.getWorldPosition(_slf.h);
        _slf.q.setFromUnitVectors(_slf.d1.subVectors(_slf.h, _slf.e).normalize(), _slf.d2.subVectors(_slf.t, _slf.e).normalize()); slTurn(r.fo, _slf.q); }
    }
    /* (taken off before the next pose, so a take's own values are what the mixer reads, and nothing stacks) */
    function seatLiftOff(P) {
      const S = P && P.slift; if (!S) return;
      for (const sd in S.R) { const r = S.R[sd]; if (!r.on) continue; r.fo.quaternion.copy(r.qFo); r.up.quaternion.copy(r.qUp); r.on = false; }
      if (P.group) P.group.updateWorldMatrix(true, true);
    }

    /* ================================================================ HIS PHONE AND THE GROUP'S CHAT (endings B and D; R17: no
       hand of his drawn: it floats where a hand would hold it, or lies on the breakfast table). Made in code (R13: a thing
       simple enough): a black glass slab with rounded corners and a satin edge, its screen a canvas drawn again only when
       what it shows changes. The words on it are the chat's own, drawn into a picture (v14.5); no emoji (a canvas draws one
       in the device's own font, and a box where there is none) */
    const C3PH = { g: null, cv: null, x: null, tx: null, key: '' };
    function chatPhone() {
      if (C3PH.g) return C3PH;
      const g = new THREE.Group(); g.name = 'his phone (the endings)';
      const W = 0.0715, H = 0.152, R = 0.0095, sh = new THREE.Shape();
      sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R); sh.lineTo(W / 2, H / 2 - R);
      sh.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); sh.lineTo(-W / 2 + R, H / 2); sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R);
      sh.lineTo(-W / 2, -H / 2 + R); sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
      const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.0058, bevelEnabled: true, bevelThickness: 0.0011, bevelSize: 0.0011, bevelSegments: 3, curveSegments: 8 });
      bg.translate(0, 0, -0.0029); owned.push(bg);
      g.add(new THREE.Mesh(bg, M({ color: 0x15171b, metalness: 0.55, roughness: 0.32 })));
      C3PH.cv = document.createElement('canvas'); C3PH.cv.width = 288; C3PH.cv.height = 612; C3PH.x = C3PH.cv.getContext('2d');
      C3PH.tx = new THREE.CanvasTexture(C3PH.cv); C3PH.tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(C3PH.tx);
      const sm = new THREE.MeshBasicMaterial({ map: C3PH.tx, toneMapped: false }); mats.push(sm);
      const sg = new THREE.PlaneGeometry(W - 0.004, H - 0.004); owned.push(sg);
      const scr = new THREE.Mesh(sg, sm); scr.position.z = 0.0043; g.add(scr);
      g.visible = false; world.add(g); C3PH.g = g;
      return C3PH;
    }
    function c3Round(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.quadraticCurveTo(a + w, b, a + w, b + r); x.lineTo(a + w, b + h - r);
      x.quadraticCurveTo(a + w, b + h, a + w - r, b + h); x.lineTo(a + r, b + h); x.quadraticCurveTo(a, b + h, a, b + h - r); x.lineTo(a, b + r); x.quadraticCurveTo(a, b, a + r, b); x.closePath(); }
    function c3Wrap(x, text, maxW) { const out = []; let cur = ''; for (const wd of String(text).split(' ')) { const tt = cur ? cur + ' ' + wd : wd; if (x.measureText(tt).width > maxW && cur) { out.push(cur); cur = wd; } else cur = tt; } if (cur) out.push(cur); return out; }
    const C3WHO = { 'Auntie Lily': '#e7a3c0', 'Uncle Benny': '#9fd0f0', 'Mei Ling': '#f0c674', 'Jason': '#b5e0a0', 'Auntie Rose': '#f0a070', 'Desmond': '#c0b0f0' };
    /* the group's chat: `msgs` the messages shown, oldest first ({ who, text } from the group; { mine, text } his; { who,
       voice: secs, play: 0..1 } a voice note, `play` how far it has played); `typing` the words in his box as he types them */
    function chatDraw(msgs, o = {}) {
      const P = chatPhone(), key = JSON.stringify([msgs, o.typing || '', o.clock || '']);
      if (key === P.key) return; P.key = key;
      const x = P.x, w = 288, h = 612;
      x.fillStyle = '#0c1117'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#151d27'; x.fillRect(0, 0, w, 86);
      x.textAlign = 'center'; x.fillStyle = '#8a98ab'; x.font = '500 15px sans-serif'; x.fillText(o.clock || '00:08', w / 2, 20);
      x.fillStyle = '#e8eef6'; x.font = '600 20px sans-serif'; x.fillText('Temple Trip Group', w / 2, 52);
      x.fillStyle = '#8a98ab'; x.font = '14px sans-serif'; x.fillText('18 members', w / 2, 72);
      /* his box at the foot, and the words he is typing in it */
      x.fillStyle = '#151d27'; x.fillRect(0, h - 64, w, 64);
      x.fillStyle = '#222c38'; c3Round(x, 12, h - 52, w - 70, 40, 20); x.fill();
      x.textAlign = 'left'; x.font = '16px sans-serif'; x.fillStyle = o.typing ? '#e8eef6' : '#6c7a8c';
      const ty = o.typing ? c3Wrap(x, o.typing, w - 100) : ['Message'];
      x.fillText(ty[ty.length - 1] + (o.typing ? '|' : ''), 26, h - 26);
      x.fillStyle = '#2f8f5e'; x.beginPath(); x.arc(w - 30, h - 32, 18, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#e8eef6'; x.beginPath(); x.moveTo(w - 37, h - 40); x.lineTo(w - 21, h - 32); x.lineTo(w - 37, h - 24); x.closePath(); x.fill();
      /* the messages, the newest at the foot, as many as fit */
      const items = [];
      for (const m of msgs) {
        x.font = '16px sans-serif';
        if (m.voice) { items.push({ m, hgt: 64 + (m.mine ? 0 : 18) }); continue; }
        const lines = c3Wrap(x, m.text, 178); items.push({ m, lines, hgt: 22 + lines.length * 20 + (m.mine ? 0 : 18) });
      }
      let y = h - 74;
      for (let i = items.length - 1; i >= 0 && y > 96; i--) {
        const { m, lines, hgt } = items[i]; y -= hgt + 8;
        const bw = m.voice ? 200 : Math.min(206, 28 + Math.max(...lines.map(l => (x.font = '16px sans-serif', x.measureText(l).width)))), bx = m.mine ? w - 12 - bw : 12;
        x.fillStyle = m.mine ? '#1f6b47' : '#222c38'; c3Round(x, bx, y, bw, hgt, 12); x.fill();
        let ty2 = y + 20;
        if (!m.mine) { x.fillStyle = C3WHO[m.who] || '#c0c8d4'; x.font = '600 14px sans-serif'; x.textAlign = 'left'; x.fillText(m.who, bx + 12, ty2); ty2 += 18; }
        if (m.voice) {
          const cx = bx + 26, cy = ty2 + 10, pl = m.play || 0;
          x.fillStyle = '#e8eef6'; x.beginPath();
          if (pl > 0 && pl < 1) { x.fillRect(cx - 7, cy - 8, 5, 16); x.fillRect(cx + 2, cy - 8, 5, 16); }
          else { x.moveTo(cx - 6, cy - 9); x.lineTo(cx + 9, cy); x.lineTo(cx - 6, cy + 9); x.closePath(); x.fill(); }
          for (let b = 0; b < 22; b++) { const bh = 4 + 12 * Math.abs(Math.sin(b * 1.7 + (m.who || '').length)); x.fillStyle = b / 22 < pl ? '#8fd4ae' : '#6c7a8c'; x.fillRect(bx + 48 + b * 6, cy - bh / 2, 3, bh); }
          x.fillStyle = '#8a98ab'; x.font = '12px sans-serif'; x.fillText('0:0' + Math.round(m.voice), bx + 48, cy + 22);
        } else {
          x.fillStyle = '#e8eef6'; x.font = '16px sans-serif'; x.textAlign = 'left';
          lines.forEach((l, j) => x.fillText(l, bx + 12, ty2 + j * 20 + 2));
        }
        if (m.mine) { x.fillStyle = '#5fb8f0'; x.font = '12px sans-serif'; x.textAlign = 'right'; x.fillText('read', bx + bw - 10, y + hgt - 6); }
      }
      P.tx.needsUpdate = true;
    }
    const _c3v = new THREE.Vector3(), _c3q = new THREE.Quaternion(), _c3e = new THREE.Euler(), _c3r = new THREE.Quaternion();
    /* where it is: floating in the lens's frame (x right, y up, -z ahead, tipped back by `tilt`), or lying on a table */
    function chatAtLens(on, dx = 0, dy = -0.02, dz = -0.3, tilt = 0.12) {
      const g = chatPhone().g; g.visible = !!on; if (!on) return;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_c3v); camera.getWorldQuaternion(_c3q);
      g.position.set(dx, dy, dz).applyQuaternion(_c3q).add(_c3v);
      g.quaternion.copy(_c3q).multiply(_c3r.setFromEuler(_c3e.set(tilt, 0, 0)));
    }
    /* (lying screen up, its top away from him: turned a quarter back about its own x, then by ry about the upright) */
    function chatOnTable(x, y, z, ry) { const g = chatPhone().g; g.visible = true; g.position.set(x, y + 0.0045, z); g.rotation.set(-Math.PI / 2, ry, 0, 'YXZ'); }
    function chatOff() { if (C3PH.g) C3PH.g.visible = false; }
    /* (the typed words, a letter at a time between t0 and t1: the keyboard's taps are y_endings.js's u53tap) */
    const typedAt = (text, t, t0, t1) => text.slice(0, Math.round(text.length * c01((t - t0) / Math.max(0.1, t1 - t0))));

    /* ---------------------------------------------------------------- A · the front desk: the counter, room 214, his window,
       the spirit house at dawn */
    function endA(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim;
      const ZA = [X - 3.25, EYE, Z - 3.5];                                  // he at the counter, Pim across it, Desmond at his right
      const DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];      // (v35.0: he stands 12 cm further from the counter, his elbow was 5 cm inside it, and the eyes that see him with him: the same picture; here and in D)
      const R = R214, D214 = { x: R.x + 4.25, z: R.z - 4.55 }, E214 = [R.x + 5.35, EYE, R.z - 2.95];
      const DAWN = [X + 2.05, EYE, Z + 4.75], DSd = { x: X + 1.28, z: Z + 4.18 }, PIMd = { x: X + 3.4, z: Z + 4.62 };
      const PIMry = faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), D214ry = faceTo(D214.x, D214.z, E214[0], E214[2]), DSdry = faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]);
      const keys = [
        keyAt(0, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { cut: true, fp: 48, fd: 42, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        keyAt(T.pm53A2 + 3.0, 'pim', [ZA[0] - 0.12, ZA[1], ZA[2]], headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { fp: 46, fd: 40, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        /* (Desmond talking is seen from the chest up: his talking take presses an elbow 3 to 7 cm into his side at his waist,
           measured where the picture shows it at the counter, in 214 and at dawn: tools/probes/e5c3arms.mjs; R7) */
        keyAt(T.ds53A1, 'desmond', ZD, headAt('desmond', DS.x, DS.z, 0.02, 0.15, DSry), { cut: true, fp: 48, fd: 44, hold: [headAt('desmond', DS.x, DS.z, 0, 0.14, DSry)] }),
        keyAt(T.r214, 'r214', E214, headAt('desmond', D214.x, D214.z, 0.02, 0.15, D214ry), { cut: true, fp: 24.5, fd: 19, hold: [headAt('desmond', D214.x, D214.z, 0, 0.14, D214ry)] }),
        keyAt(T.window, 'window', FP.window.eye, FP.window.at, { cut: true, fp: 60, fd: 50 }),
        keyAt(T.dawn - 0.01, 'window', [FP.window.eye[0] + 0.3, FP.window.eye[1], FP.window.eye[2] - 0.05], FP.window.at, { fp: 58, fd: 48 }),
        keyAt(T.dawn, 'spirit', [X + 2.45, EYE, Z + 5.85], [X + 3.4, 1.6, Z + 4.0], { cut: true, fp: 50, fd: 44, hold: [[X + 3.4, 1.85, Z + 3.9, 0.32], headAt('pim', PIMd.x, PIMd.z, 0, 0.15, Math.PI)] }),
        keyAt(T.ds53A4, 'desmond', DAWN, headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, DSdry), { cut: true, fp: 46, fd: 42, hold: [headAt('desmond', DSd.x, DSd.z, 0, 0.14, DSdry)] }),
        /* (R27, Chad, 11 Dec 2026: "Why did option1 cutscene end with the nangkwak? Make it look at the city or street instead."
           Build 24 cut to his Nang Kwak in the spirit house for his last line and held it to the black. Now the street at
           dawn: from the road's edge, the spirit house behind the lens's right, down the street the other way from ending
           B's last shot, the lens rising slowly over the street's roofs as the van's horn calls) */
        keyAt(T.zv53A6, 'street', [X + 1.2, 1.62, Z + 6.4], [X + 30.0, 2.9, Z + 7.6], { cut: true, fp: 58, fd: 50 }),
        keyAt(T.end, 'street', [X + 1.0, 3.3, Z + 6.6], [X + 32.0, 5.4, Z + 8.0], { fp: 56, fd: 48 })
      ];
      return stubFilm('endA', keys, [[0, 'LOBBY'], [T.r214, 'ROOM'], [T.window, 'ROOM'], [T.dawn, 'DAWN']], (t) => {
        if (t < T.r214) {
          /* (in her rest take, as in B and D: in her talking take her right elbow went 3.2 and 3.8 cm into her side at the
             counter, the arm measure on build 29 at 7.0 and 14.0 s, phone and desktop) */
          talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53A1', 'pm53A2'], { talk: null });
          /* (Desmond at the counter beside him, turned to it; to him on the cut that goes to him) */
          talkF(cast.desmond, DS.x, DS.z, t < T.ds53A1 ? -Math.PI / 2 : faceTo(DS.x, DS.z, ZD[0], ZD[2]), t, T, ['ds53A1'], { talk: null });
        } else if (t < T.window) {
          /* (he speaks in his rest take in every close single: his talking take sways his head 0.4 m, out of a tight frame (room
             214 on build 6: half his face past the edge as he talked), and presses an elbow into his side (R7)) */
          /* (R26: his "No toothbrush also can." taken out at Chad's word) */
          hideF(cast.pim); talkF(cast.desmond, D214.x, D214.z, faceTo(D214.x, D214.z, E214[0], E214[2]), t, T, ['ds53A2'], { talk: null });
        } else if (t < T.dawn) { hideF(cast.pim); hideF(cast.desmond); }
        else {
          /* dawn: Pim at the spirit house, her back to him (her hands before her, unseen: R17) until he turns to Desmond; gone
             in again by the time he looks back at it */
          if (t < T.ds53A4) talkF(cast.pim, PIMd.x, PIMd.z, Math.PI, t, T, []); else hideF(cast.pim);
          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, ['ds53A4', 'ds53A5'], { talk: null });
        }
        hideF(cast.lily); chatOff(); WORLD.fanAt(t); WORLD.clock(t < T.window ? '00:06' : '06:20');
      });
    }

    /* ---------------------------------------------------------------- B · the group: the counter, his phone, Lily at his
       door, the lobby at one in the morning, the Itipiso, dawn */
    function endB(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, TVZ = Z - 4.0;
      const ZA = [X - 3.25, EYE, Z - 3.5], DS = { x: X - 3.12, z: Z - 4.32 };
      const ROOM = [FL3.x + 3.3, EYE, FL3.z - 3.2], ROOMat = [FL3.x + 3.6, 0.6, FL3.z - 4.6];
      const DOOR = [FL3.x + 1.55, EYE, FL3.z + doorZ(1)], LY = { x: FL3.x + 0.12, z: FL3.z + doorZ(1) + 0.1 }, LYCUT = T.ly53B2 - 0.1;
      /* (the two on the sofa seen along it from its end, so both stand in a phone's narrow frame: from in front of it they
         stood a metre and more apart across his sight, a sliver at each edge; Pim beside him for her line) */
      const SOFA = { lily: { x: X + 1.86, z: TVZ - 0.55 }, desmond: { x: X + 1.86, z: TVZ + 0.55 } }, PIMs = { x: X + 3.45, z: TVZ + 1.6 };
      const SIT = [X + 3.15, 1.2, TVZ + 2.56];      // (v35.0: a step round to her other side, no nearer: the dark television stood behind her hair like a hat)
      /* (the two seated are seen one at a time, from the chest up, from where he sits across the low table: Meshy's sitting
         take rests their hands on their thighs a little into them, so no shot of the sofa shows a hand (R17), and a phone's
         narrow frame cannot hold the two side by side from the chest up) */
      /* (their heads where the sitting take's upright stretch (SITWIN) holds them: Desmond's head bone 4 cm behind his mark at
         1.05 m, Lily's at 0.95, a head's middle 7 to 8 cm over its bone (tools/probes/takebones.mjs, and the in-page read of
         the bones at the slump's end: x + 1.98, 1.06 and x + 2.01, 0.93). Set on the slump's moment they were 13 to 15 cm
         off the upright head, and a close single cut the face at the frame's edge) */
      const LYs = [X + 3.3, 1.08, TVZ - 0.8], LYsAt = [X + 1.83, 0.98, TVZ - 0.55], LYh = [X + 1.83, 1.02, TVZ - 0.55, 0.15];
      const DSs = [X + 3.3, 1.16, TVZ + 0.82], DSsAt = [X + 1.82, 1.09, TVZ + 0.55], DSh = [X + 1.82, 1.13, TVZ + 0.55, 0.15];
      /* (R29: his whisper begins on Lily and goes to Desmond half-way; his gold breath over each in turn, in each one's close
         single, Desmond's first (the whisper ends on him), then Lily's, who thanks him; then Desmond's thanks. A wide shot
         of the two on the sofa (build 26's first cut) showed their hands sunk in their thighs, the sitting take's (R7, R17):
         every shot of them here is from the chest up) */
      const half = T.whisper + 1.7, BLOW2 = T.blow + 0.7;
      const goldDS = [[DSs[0] - 0.3, DSs[1] - 0.08, DSs[2] - 0.04], DSsAt], goldLY = [[LYs[0] - 0.3, LYs[1] - 0.08, LYs[2] + 0.03], LYsAt];
      /* (Desmond a step further from Lily at dawn: at 0.7 m his arm stood at a desktop's edge of her single, resting 1.8 cm
         into his side: the measure on build 6) */
      const DAWN = [X + 2.05, EYE, Z + 4.75], LYd = { x: X + 1.25, z: Z + 4.15 }, DSd = { x: X + 0.25, z: Z + 4.5 };
      /* (R31, Chad: "he should mention 'wear your LP Phiboon amulet tonight' in the message": his words, as he typed them) */
      const MSG = 'Everyone please wear your LP Phiboon amulet tonight. Just to be safe';
      const keys = [
        keyAt(0, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, faceTo(PIM.x, PIM.z, ZA[0], ZA[2])), { cut: true, fp: 48, fd: 42, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]))] }),
        keyAt(T.phone, 'phone', ROOM, ROOMat, { cut: true, fp: 58, fd: 50 }),
        /* (Lily standing is seen from the chest up: on her body every standing take, Idle_3, the talking one and the walk,
           holds a hand 3 to 9 cm inside her hip or thigh: tools/probes/e5c3arms.mjs RUN=lab; R7, R17) */
        /* (cut to her as she begins her line, LYCUT: before it, in her rest take, her head stood 6 cm aside and touched the
           frame's edge, the measure on build 29 at 23.5 s; a wider lens showed her arm sunk in her side at the frame's corner
           and an aim moved aside took her talking head to the other edge, build 30's measures: the shot as it was, cut later) */
        keyAt(LYCUT, 'lily', DOOR, headAt('lily', LY.x, LY.z, -0.02), { cut: true, fp: 28, fd: 24, hold: [headAt('lily', LY.x, LY.z, 0, 0.14)] }),
        keyAt(T.lobby, 'sofaLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(T.pm53B1 - 0.21, 'sofaLily', [LYs[0] - 0.15, LYs[1], LYs[2] + 0.04], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(T.pm53B1 - 0.2, 'pim', SIT, ((h) => () => (camera.aspect < 1 ? h : [h[0] - 0.086, h[1], h[2] - 0.027]))(headAt('pim', PIMs.x, PIMs.z, -0.02, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]))), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIMs.x, PIMs.z, 0, 0.15, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]))] }),
        keyAt(T.whisper, 'itiLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(half - 0.01, 'itiLily', [LYs[0] - 0.12, LYs[1], LYs[2] + 0.03], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(half, 'itiDes', DSs, DSsAt, { cut: true, fp: 30, fd: 24, hold: [DSh] }),
        keyAt(BLOW2 - 0.01, 'itiDes', [DSs[0] - 0.14, DSs[1], DSs[2] - 0.03], DSsAt, { fp: 29, fd: 23, hold: [DSh] }),
        keyAt(BLOW2, 'itiLily', LYs, LYsAt, { cut: true, fp: 30, fd: 24, hold: [LYh] }),
        keyAt(T.ds53B1 - 0.31, 'itiLily', [LYs[0] - 0.12, LYs[1], LYs[2] + 0.03], LYsAt, { fp: 29, fd: 23, hold: [LYh] }),
        keyAt(T.ds53B1 - 0.3, 'itiDes', DSs, DSsAt, { cut: true, fp: 30, fd: 24, hold: [DSh] }),
        keyAt(T.dawn - 0.6, 'itiDes', [DSs[0] - 0.15, DSs[1], DSs[2] - 0.04], DSsAt, { fp: 28, fd: 22, hold: [DSh] }),
        /* (R64, the desktop pass: from DAWN itself the entrance's pot plant stood straight behind Auntie Lily's head, its
           leaves sprouting from her hair, on a desktop and a phone alike: the lens 0.35 m along, the plant beside her) */
        /* (v35.0: a desktop's wide frame took in Desmond beside her without his head: it holds the two of them now, both whole; a phone's holds her alone, as it was) */
        keyAt(T.dawn, 'lily', [DAWN[0] + 0.35, DAWN[1], DAWN[2] + 0.06], [X + 1.222, 1.339, Z + 4.337], { cut: true, fp: 36, fd: 36, hold: [headAt('lily', LYd.x, LYd.z, 0, 0.15), headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]))],
          atP: headAt('lily', LYd.x, LYd.z, -0.02), holdP: [headAt('lily', LYd.x, LYd.z, 0, 0.15)] }),
        keyAt(T.zv53B2, 'street', DAWN, [X - 6.0, 1.7, Z + 8.5], { cut: true, fp: 60, fd: 50 }),
        keyAt(T.end, 'street', [DAWN[0] - 0.3, DAWN[1], DAWN[2] + 0.1], [X - 6.0, 1.8, Z + 8.5], { fp: 58, fd: 48 })
      ];
      return stubFilm('endB', keys, [[0, 'LOBBY'], [T.phone, 'ROOM'], [LYCUT, 'HALL'], [T.lobby, 'LOBBY'], [T.dawn, 'DAWN']], (t) => {
        /* (R40: the lift the two seated arms need is read in the film's first black, long before the lobby: never a hitch on
           screen. It poses them while they are hidden; their own frame poses them again after) */
        if (t < 0.6) for (const P of [cast.desmond, cast.lily]) if (P && P.ready && P.acts && P.acts.Chair_Sit_Idle_M) seatLiftOf(P, 'Chair_Sit_Idle_M');
        hideF(cast.pim); hideF(cast.desmond); hideF(cast.lily);
        /* (Pim speaks in her rest take here, as in D: in her talking take her right elbow went 1.9 cm into her side at the
           counter and 8.5 cm by the sofas, the arm measure on build 29 at 7.0 and 33.0 s, phone and desktop) */
        if (t < T.phone) { talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53A1'], { talk: null }); talkF(cast.desmond, DS.x, DS.z, -Math.PI / 2, t, T, []); }
        else if (t < T.lobby && t >= LYCUT) talkF(cast.lily, LY.x, LY.z, faceTo(LY.x, LY.z, DOOR[0], DOOR[2]), t, T, ['ly53B2']);
        else if (t >= T.lobby && t < T.dawn) {
          talkF(cast.lily, SOFA.lily.x, SOFA.lily.z, Math.PI / 2, t, T, [], { rest: 'Chair_Sit_Idle_M', talk: null, win: SITWIN });
          talkF(cast.desmond, SOFA.desmond.x, SOFA.desmond.z, Math.PI / 2, t + 2.1, T, [], { rest: 'Chair_Sit_Idle_M', talk: null, win: SITWIN });
          if (t < T.whisper) talkF(cast.pim, PIMs.x, PIMs.z, faceTo(PIMs.x, PIMs.z, SIT[0], SIT[2]), t, T, ['pm53B1'], { talk: null });
        } else if (t >= T.dawn && t < T.zv53B2) {
          talkF(cast.lily, LYd.x, LYd.z, faceTo(LYd.x, LYd.z, DAWN[0], DAWN[2]), t, T, ['ly53B3']);
          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, []);
        }   /* (the street at dawn, his last words over it, is the street alone: from where he stands Desmond stood cut in half at
               a desktop's right edge, staring into the lens) */
        /* his phone, in his new room: his message typed and sent, the group's answers, the two voice notes playing */
        if (t >= T.phone && t < LYCUT) {
          /* (R31: his longer message typed over 2.15 s, as long as the phone's keyboard is heard (u53tap, 2.2 s): build 24
             typed 46 letters in 1.3 s under a 2.5 s sound; the group's answers each 0.8 s later, after it is sent) */
          const sent = T.phone + 2.55, msgs = [];
          if (t >= sent) msgs.push({ mine: true, text: MSG });
          [['Mei Ling', 'Huh why brother?', 3.0], ['Jason', 'Something happen ah??', 3.4], ['Auntie Rose', 'Which floor???', 3.8], ['Uncle Benny', 'Brother I never bring', 4.1]]
            .forEach(([who, text, d]) => { if (t >= T.phone + d) msgs.push({ who, text }); });
          if (t >= T.ly53B1 - 0.6) msgs.push({ who: 'Auntie Lily', voice: SECS.ly53B1 || 5, play: c01((t - T.ly53B1) / (SECS.ly53B1 || 5)) });
          if (t >= T.vn53B1 - 0.5) msgs.push({ who: 'Uncle Benny', voice: SECS.vn53B1 || 3, play: c01((t - T.vn53B1) / (SECS.vn53B1 || 3)) });
          chatDraw(msgs, { typing: t < sent ? typedAt(MSG, t, T.phone + 0.3, sent - 0.1) : '', clock: '00:41' });
          chatAtLens(true, 0, -0.012, -0.29, 0.14);
        } else chatOff();
        /* (R29) his gold breath over Desmond, then over Lily (the door film's own, goldFilm), each in that one's single */
        /* (v35.0: it went out level from under the lens and lay as a yellow blaze on their chests, their faces dull above it. The same breath a hand's breadth and a half higher, so that it goes over the face and the shoulders of the one it is for, and thinner, so that the cloth is not burnt out under it) */
        if (t < BLOW2) goldFilm(t, T, [goldDS[0][0], goldDS[0][1] + 0.24, goldDS[0][2]], goldDS[1], 0.27); else goldFilm(t, { blow: BLOW2 }, [goldLY[0][0], goldLY[0][1] + 0.24, goldLY[0][2]], goldLY[1], 0.27);
        WORLD.doorOpen(3, 304, t >= LYCUT && t < T.lobby ? 1 : 0);
        WORLD.fanAt(t); WORLD.clock(t < T.dawn ? '01:05' : '06:20');
      });
    }

    /* ================================================================ (R45, R46) THE WALK AND THE FLICKER, for endings C and D
       HIS WALK IN A FILM (R45: "show him walking out of the kift with camera bobbing naturally"), laid on the lens after the
       keys (post): each span [t0, t1, k, hz] a walk of strength k (1 an ordinary walk, less a careful one) at hz steps a
       second, eased in over 0.35 s and out over the last 0.5; at every step the head dips (a heel striking), once a stride it
       sways and rolls to the foot it stands on, and nods a little; a pure function of the film's clock (v6.4) */
    /* (v35.0, docs/V35.0-MOTION-FIRST.md) the bob had an edge at the bottom of every step: the lens fell at 0.15 m a second and rose at 0.15 in the next picture, a knock at each footfall down the whole corridor. A head on a walking body goes
       round the bottom of its step: the same height, the same pace, the edge rounded */
    const BOB0 = 0.3, bobOf = (s) => (Math.hypot(s, BOB0) - BOB0) / (Math.hypot(1, BOB0) - BOB0);
    /* A HEAD TURNED (v35.0): a key that is reached by turning, by its angle, from rest to rest. Between two aims the lens went along the line that joins them: where that line passes close to his eye (a sound behind him) the whole turn went by in two pictures,
       700 degrees a second and more. `yaw` and `pitch` are worked out from the same eye and the same aim: it ends looking exactly where it did */
    const turnTo = (t, name, eye, at, o = {}) => { const [yw, pt] = f1KeyYP({ eye, at }); return Object.assign({ t, name, eye, yaw: yw, pitch: pt, fp: 62, fd: 52, cut: false, ease: 'turn' }, o); };
    /* A BODY THROWN (v35.0). Each throw was two straight legs, begun at full speed or from rest: the lens left at five metres a second inside one picture, stopped dead half way through the doorway and set off again. A person struck has the blow on him for a tenth of
       a second, then flies as fast as it sent him until the wall stops him: one movement, along a way that bends (`via`) round whatever stands there. `P` where his eyes leave from, `via`, where they land; `at0`, `at1` what they are on as he is struck and as he lands;
       `f` [phone, desktop] the lens as he is struck, as wide as it is thrown, as he lands. A key every sixtieth of a second, up to the landing's own (written after it, with ease 'lin') */
    function flung(name, t0, t1, P0, via, P1, at0, at1, f) {
      const d = t1 - t0, push = 0.1, V = 1 / (d - push / 2), n = Math.ceil(d * 60), K = [], L = [0], N = 48;
      const on = (u) => [0, 1, 2].map(k => (1 - u) * (1 - u) * P0[k] + 2 * u * (1 - u) * via[k] + u * u * P1[k]);
      for (let i = 1, p = on(0); i <= N; i++) { const q = on(i / N); L.push(L[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])); p = q; }
      const along = (w) => { const s = w * L[N]; let i = 1; while (i < N && L[i] < s) i++; return on((i - 1 + (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1])) / N); };      // (even going along the bent way)
      const [y0, p0] = f1KeyYP({ eye: P0, at: at0 }), [y1, p1] = f1KeyYP({ eye: P1, at: at1 }), dy = angTo(y0, y1), wide = (g, s) => lp(g[0], g[2], smo(s)) + (g[1] - (g[0] + g[2]) / 2) * Math.sin(Math.PI * s) * Math.sin(Math.PI * s);
      for (let i = 1; i < n; i++) { const s = d * i / n, w = s < push ? 0.5 * V * s * s / push : V * (s - push / 2), k = smo(s / d);
        K.push({ t: t0 + s, name, eye: along(w), yaw: y0 + dy * k, pitch: lp(p0, p1, k), fp: wide(f.map(q => q[0]), s / d), fd: wide(f.map(q => q[1]), s / d), cut: false, ease: 'lin' }); }
      return K;
    }
    function walkBob(t, spans) {
      const o = { y: 0, roll: 0, pitch: 0, yaw: 0 };
      for (const [t0, t1, k, hz] of spans) {
        if (!(t >= t0 && t <= t1)) continue;
        const e = k * smo(c01((t - t0) / 0.35)) * (1 - smo(c01((t - (t1 - 0.5)) / 0.5))), ph = (t - t0) * hz * Math.PI;
        o.y += e * 0.024 * (bobOf(Math.sin(ph)) - 0.571);
        o.roll += e * 0.011 * Math.sin(ph); o.yaw += e * 0.006 * Math.sin(ph); o.pitch += e * 0.007 * Math.cos(2 * ph);
      }
      return o;
    }
    /* A LIGHT THAT FLICKERS (R46: "Room should be dark and lights flickering with flickering sound"): inside each window
       [a, b, p] it is lit or not frame-block by frame-block (18 a second, its own seed's pattern, lit p of the time: 0.55
       unless said), dark outside them; a pure
       function of the film's clock, so a seek lands on the same picture. The windows are the cue list's too, so the buzz is
       heard as the light stutters (y_endings.js) */
    function flickOn(t, wins, seed) {
      for (const w of wins) if (t >= w[0] && t < w[1]) { const n = Math.floor(t * 18), h = Math.abs(Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453) % 1; return h < (w[2] != null ? w[2] : 0.55); }
      return false;
    }
    /* a tube by 508 failing: a short burst of stutter every 1.3 s, dark between */
    function tubeStutter(t, seed) {
      const q = t / 1.3 + (seed % 7) * 0.37, ph = q - Math.floor(q); if (ph > 0.28) return false;
      const n = Math.floor(t * 19), h = Math.abs(Math.sin(n * 12.9898 + seed * 78.233) * 43758.5453) % 1; return h < 0.5;
    }

    /* ---------------------------------------------------------------- C · back up to talk to it (R45 and R46, Chad, 12 Dec
       2026: "the camera movements and framing as he exits the lift, enters the room, different shots around the room, all are
       very abrupt and dont have smooth transition, and shouldn't it be more cinematic? Like show him walking out of the kift
       with camera bobbing naturally etc, different panning shots around in the room, dramatic camera shots and movements";
       "the room should remain dark and eerie and creepy ... Room should be dark and lights flickering with flickering sound").
       The lobby's lift, Desmond told to wait. The fifth floor: the car's doors sliding open on the corridor; he walks out
       (his steps, his head's bob), the corridor's far end dark, the tubes by 508 failing; at its open door he slows, turns
       into the dark and steps in, a careful step at a time, looking round the room as he speaks into it (the beds, the
       curtains, the desk and its dead set, the lamp between the beds), the room never lit: its lamp stutters as it answers
       him, with its buzz, and a low shot of the lamp between the beds; then his sight is forced open on it coming from the
       window, it hits him and throws him back out through the doorway, he blows it back twice, 508's door slams shut by
       itself; the lift's doors closing on the dark corridor; the lobby.
       (R53, R55, Chad, 12 Dec 2026: "the room looks so lame when you went back up to it. I thought i said to make it feel creepy
       and scary?"; "Option c cutscene also lacks the emotion, his groan lacks pain, and camera just keeps cutting so quickly")
       DIRECTED AGAIN: one take from the car's doors to the blow, no cut; the room's dark breathing (its curtains), the thing's
       smoke lying over its floor, its cold on his sight; he speaks gently into it, the bed creaks as if someone sat down on
       it, the lamp stutters, a woman's whisper turns to its wail; he gives way ("Okay... okay. I'm going.") and it strikes
       all the same: thrown out against the corridor's wall with a cry of pain, down it to the floor with a groan, the door
       slamming shut on him; the lobby, Pim, his answer; and his thoughts, looking back at the lift, to the end: why it would
       not listen, and that he should have just walked away */
    function endC(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, CAR = STATION.lift.at, DSc = STATION.lift.desmond;
      const CARe = [CAR.x - 0.07, EYE, CAR.z + 0.14], D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) };      // (v35.0: his eyes go the 7 cm with Desmond, who is out of the car's wall: the same picture of him; here and in D)
      const ZA = [X - 3.25, EYE, Z - 3.5];
      /* (the fifth floor's car read from its own film place: CAR here is the lobby lift's station, whose z1 is no number:
         build 29's first pictures had no camera at all in these shots) */
      const CZ1 = FP.car5.eye[2] + 0.45, C5 = [FL5.x - 0.05, EYE, CZ1 - 0.5], C5at = [FL5.x + 0.05, 1.45, FL5.z + COR.ze + 2.0];
      /* (R55, Chad, 12 Dec 2026: "camera just keeps cutting so quickly". ONE TAKE from the car's doors opening on the fifth
         floor to the blow that throws him out: his walk out and down the corridor, slower than D's (he is not going to fight
         it); a stop under the tube by 508 that is failing, his eyes going up to it; on to the open door, slowing; the turn in;
         careful steps in) */
      /* (R59, Chad, 13 Dec 2026: "why did the player suddenly fly at so fast speed when walking in the corridor to the room?
         Make the speed a normal slightly faster than walking speed". Build 33's one take kept its second walking point 2.3 m
         from the car, so the 11 m from there to the tube was crossed in under a second: 14.6 m/s at its worst, measured by
         tools/probes/e5c3pace.mjs. Now the corridor's 17.6 m at a brisk walk, about 1.75 m/s: out of the car, three even
         legs down the corridor, slowing to a stop under the tube, a look up at it, on to 508's door) */
      const W1 = [FL5.x + 0.12, EYE, FL5.z + COR.zl - 0.9], W2 = [FL5.x + 0.1, EYE, D.z + 4.95];
      const WA = [FL5.x + 0.15, EYE, W1[2] + (W2[2] - W1[2]) / 3], WB = [FL5.x + 0.13, EYE, W1[2] + (W2[2] - W1[2]) * 2 / 3];
      const NM = [FL5.x + 0.1, EYE, D.z + 3.4], N1 = [FL5.x + 0.3, EYE, D.z + 1.55], IN0 = [D.x - 0.33, EYE, D.z + 0.12];
      const IN1 = [D.x + 0.35, EYE, D.z + 0.14], IN2 = [D.x + 0.7, EYE - 0.02, D.z + 0.18], IN3 = [D.x + 0.45, EYE - 0.03, D.z + 0.15];
      const BEDS = [FL5.x + 3.6, 0.75, D.z - 0.3], BEDN = [FL5.x + 3.4, 0.5, D.z + 0.2], WINC = [FL5.x + 5.7, 1.45, D.z + 1.1], DESK = [FL5.x + 3.9, 1.0, D.z + 2.85];
      const FROM = [FL5.x + 5.4, 1.4, D.z + 1.0], TUBE = [FL5.x + 0.3, 2.45, D.z + 2.0], NM2 = [NM[0] + 0.02, NM[1], NM[2] - 0.06];
      const farOn = (e, a, m) => { const k = m / Math.hypot(a[0] - e[0], a[1] - e[1], a[2] - e[2]); return [0, 1, 2].map(i => e[i] + (a[i] - e[i]) * k); };
      /* (struck: thrown back out through the doorway, still facing the room, the lens thrown wide, against the corridor's far
         wall; down it to sit on the floor, his head hanging, then up at the open door as it slams) */
      const MIDC = [FL5.x + 1.25, 1.5, D.z + 0.08], WALLC = [FL5.x + COR.x0 + 0.32, 1.25, D.z + 0.06], SITC = [FL5.x + COR.x0 + 0.36, 0.62, D.z + 0.1];
      /* (his thoughts in the lobby, later: from where the lift let him out, looking back at its shut doors, a slow push) */
      const LD = { x: CAR.x, z: CAR.z + 0.95 }, LIFTEYE = [LD.x + 0.45, EYE, LD.z + 3.2], LIFTAT = [LD.x, 1.6, LD.z];
      const L = T.zv53C2;
      const keys = [
        keyAt(0, 'desmond', CARe, headAt('desmond', DSc.x, DSc.z, 0.02, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2])), { cut: true, fp: 63, fd: 52, hold: [headAt('desmond', DSc.x, DSc.z, 0, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]))] }),
        /* the fifth floor: in the car as its doors slide open, a slow lean toward them */
        keyAt(T.up, 'car5', C5, C5at, { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.out, 'car5', [C5[0] + 0.03, C5[1], C5[2] - 0.35], C5at, { fp: 61, fd: 51, flow: true }),
        /* out of the car and down the corridor (his walk's bob is laid on by `post`) */
        keyAt(T.out + 1.4, 'walk5', W1, [FL5.x + 0.35, 1.42, D.z - 2.0], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 3.5, 'walk5', WA, [FL5.x + 0.4, 1.43, D.z - 2.2], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 5.6, 'walk5', WB, [FL5.x + 0.42, 1.44, D.z - 2.4], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near - 0.01, 'walk5', W2, [FL5.x + 0.45, 1.45, D.z - 2.5], { fp: 62, fd: 52, flow: true }),
        /* (no cut: he slows to a stop under the failing tube and looks up at it, then on to the open door) */
        /* (v35.0: the same two looks, each aimed further along its own line: aimed at the tube itself, a metre and a half from him, his eyes went up in the last moment of the step) */
        keyAt(T.near + 1.2, 'walk5', NM, farOn(NM, TUBE, 8), { fp: 60, fd: 50, flow: true, stop: true }),
        keyAt(T.near + 2.1, 'walk5', NM2, farOn(NM2, [TUBE[0] + 0.1, 2.2, TUBE[2] - 1.0], 7), { fp: 60, fd: 50, flow: true, stop: true }),
        keyAt(T.door - 0.9, 'walk5', N1, [D.x + 1.4, 1.32, D.z - 1.6], { fp: 61, fd: 51, flow: true }),
        keyAt(T.door, 'in508', IN0, [D.x + 3.6, 1.2, D.z + 0.2], { fp: 60, fd: 50, flow: true }),
        /* in, a careful step at a time, looking round the dark as he speaks into it: the beds, the curtains breathing, the desk */
        keyAt(L + 0.6, 'in508', IN1, BEDS, { fp: 60, fd: 50, flow: true }),
        keyAt(L + 3.0, 'in508', IN2, WINC, { fp: 58, fd: 48, flow: true }),
        keyAt(L + 5.6, 'in508', [IN2[0] + 0.04, IN2[1], IN2[2] + 0.02], DESK, { fp: 57, fd: 47, flow: true }),
        /* (R53) the nearer bed creaks as if someone had sat down on it: his eyes go to it, a slow push; nothing is there */
        keyAt(T.creak + 0.5, 'in508', [IN2[0] + 0.05, IN2[1] - 0.03, IN2[2]], BEDN, { fp: 56, fd: 46, flow: true }),
        keyAt(T.wail - 0.1, 'in508', [IN2[0] + 0.12, IN2[1] - 0.05, IN2[2] - 0.02], BEDN, { fp: 52, fd: 44, flow: true }),
        /* its whisper turns to its wail: a step back toward the door ("Okay... okay. I'm going."), his eyes on the window */
        keyAt(T.zv53C5 + 0.35, 'in508', IN3, FROM, { fp: 58, fd: 48, flow: true }),
        keyAt(T.hit - 0.02, 'in508', [IN3[0] - 0.08, IN3[1], IN3[2]], FROM, { fp: 58, fd: 48, flow: true, stop: true }),
        /* struck: out backwards through the doorway, the lens thrown wide, into the corridor's far wall */
        /* (v35.0: one movement, the blow, the flight, the wall: `flung`; MIDC is the doorway it goes through) */
        ...flung('thrownC', T.hit - 0.02, T.wall, [IN3[0] - 0.08, IN3[1], IN3[2]], MIDC, WALLC, FROM, [D.x + 1.2, 1.1, D.z], [[58, 48], [76, 64], [62, 52]]),
        keyAt(T.wall, 'thrownC', WALLC, [D.x + 1.2, 1.1, D.z], { fp: 62, fd: 52, ease: 'lin' }),
        /* down the wall to sit on the floor, his head hanging; then his eyes come up to the open door, and it slams */
        keyAt(T.sit, 'floorC', SITC, [D.x + 0.5, 0.25, D.z + 0.15], { fp: 62, fd: 52, ease: 'drop' }),
        keyAt(T.slam - 0.15, 'floorC', [SITC[0], SITC[1] + 0.02, SITC[2]], [D.x + 0.9, 1.05, D.z], { fp: 60, fd: 50 }),
        keyAt(T.lobby - 0.01, 'floorC', [SITC[0] + 0.01, SITC[1] + 0.01, SITC[2]], [D.x + 0.9, 1.0, D.z], { fp: 57, fd: 47 }),
        /* the lobby, later: Pim at her counter */
        keyAt(T.lobby, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, faceTo(PIM.x, PIM.z, ZA[0], ZA[2])), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]))] }),
        /* his thoughts (R55): looking back at the lift he came down in, a slow push toward its shut doors */
        keyAt(T.after, 'liftL', LIFTEYE, LIFTAT, { cut: true, fp: 56, fd: 48, flow: true }),
        /* (v35.0: his eyes go up with the number as it climbs: level to the end, a desktop's top bar cut the 5 the whole ending goes to, a phone's its top: Chad's R10 of the car's own, "the floor number display is clipped") */
        keyAt(T.end, 'liftL', [LIFTEYE[0] - 0.1, EYE - 0.02, LIFTEYE[2] - 1.1], [LIFTAT[0] + 0.12, 1.86, LIFTAT[2]], { fp: 52, fd: 44, flow: true })
      ];
      /* (his walk out of the car and down the corridor, slower; the careful steps in; R55) */
      const WALK = [[T.out + 0.3, T.near + 1.25, 0.85, 1.9], [T.near + 2.15, T.door + 0.15, 0.7, 1.8], [L + 0.05, L + 2.8, 0.32, 1.2]];   // (R59: the steps' own 1.9 a second)
      const STR = IN3, post = (t) => {
        /* (R55: the blow felt: a hard shake as he hits the wall, a smaller one as he slumps to the floor and as the door slams;
           his head hanging aside on the floor; and after it, his breath shaking the picture a little) */
        const [r1, p1] = shakeOf(t - T.wall, 0.13, 1.0), [r2, p2] = shakeOf(t - T.sit, 0.04, 0.5), [r3, p3] = shakeOf(t - (T.slam + 0.3), 0.035, 0.5), B = walkBob(t, WALK);
        const slump = t >= T.wall && t < T.lobby ? -0.16 * smo(c01((t - T.wall) / 1.1)) : 0;
        const pant = t >= T.sit && t < T.lobby ? 0.006 * Math.sin(t * 5.2) : t >= T.door && t < T.hit ? 0.003 * Math.sin(t * 3.1) : 0;
        camera.rotation.z += r1 + r2 + r3 + B.roll + slump; pitch.rotation.x += p1 + p2 + p3 + B.pitch + pant; yaw.position.y += B.y; yaw.rotation.y += B.yaw;
      };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; WORLD.mist508(0, 0); WORLD.tv508(0, 0);
                            if (kit && kit.chill) kit.chill(0, { secs: 0 });
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      /* (R46) the lamp's stutter as the room answers him: lit in these stretches, a few frames at a time */
      const LAMPW = flickWins('C', T);
      return stubFilm('endC', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.near, (t) => (flickOn(t, LAMPW, 5307) ? 'LAMP508' : 'DARK508')], [T.lobby, 'LOBBY']], (t) => {
        svStrike(t, T.hit - 0.3, T.hit + 0.15, T.hit + 0.75, FROM, STR);
        EDGE.film = true; edgeK(Math.max(edgeOf(t - (T.hit + 0.17), 0.9), edgeOf(t - T.wall, 0.75)));
        if (t < T.up) { talkF(cast.desmond, DSc.x, DSc.z, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]), t, T, ['ds53C1'], { talk: null }); hideF(cast.pim); }
        else if (t < T.lobby) { hideF(cast.desmond); hideF(cast.pim); }
        else { talkF(cast.pim, PIM.x, PIM.z, faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), t, T, ['pm53C1'], { talk: null }); hideF(cast.desmond); }
        hideF(cast.lily); chatOff();
        WORLD.liftDoors('L', t < T.up - 0.5 ? 1 : t < T.lobby ? 0 : t < T.after ? 1 : 0);
        /* the fifth floor's doors: shut as the car arrives, sliding open; left open behind him */
        WORLD.liftDoors(5, t < T.up ? 1 : t < T.lobby ? smo(c01((t - (T.up + 0.3)) / 1.2)) : 1);
        if (t >= T.up && t < T.lobby) WORLD.liftNum('5', t < T.up + 0.6 ? 1 : 0);
        /* 508's door left ajar as they fled; he pushes it wide at the threshold; it slams shut by itself after he is thrown out */
        WORLD.doorOpen(5, 508, t >= T.up && t < T.lobby ? (t < T.slam + 0.3 ? 0.62 + 0.38 * smo(c01((t - (T.door - 0.6)) / 0.8)) : 1 - c01((t - (T.slam + 0.3)) / 0.12)) : 0);
        /* (R53) the curtains breathing in and out as if the room did, then drawn in at him as it comes */
        WORLD.curtainsAt('r508', t >= T.door && t < T.lobby ? (t >= T.hit - 0.4 ? 0.35 + 0.5 * c01((t - (T.hit - 0.4)) / 0.4) : 0.1 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.4)) + 0.2 * c01((t - T.creak) / 2.0)) : 0, t);
        /* (R53) the thing's smoke lying over the floor, thickening as the room turns on him */
        WORLD.mist508(t >= T.near && t < T.lobby ? 0.4 + 0.3 * c01((t - T.creak) / 2.5) + 0.3 * c01((t - T.wail) / 1.0) : 0, t);
        /* the corridor's tubes by 508 failing as he comes (each its own stutter), all of them after the hit */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const near = F.tubes[i].z < D.z + 5.5;
          WORLD.tubeK(5, i, t >= T.hit && t < T.lobby ? (t < T.slam + 1.4 + 0.25 * i ? (Math.sin(t * 30 + i) > 0.3 ? 1 : 0.1) : 0.05)
                          : t >= T.up && t < T.lobby && near ? (tubeStutter(t, 5311 + i) ? 1 : 0.06) : 1); }
        if (kit && kit.press) kit.press(t >= T.creak && t < T.lobby ? (t < T.hit ? 0.25 * c01((t - T.creak) / 2.0) : 0.6 * (1 - 0.5 * c01((t - T.slam) / 1.5))) : 0, { cine: true });
        /* (R53) the cold of it: his sight's edges blurred and blue, the room drained, from the threshold till the lobby */
        if (kit && kit.chill) kit.chill(t >= T.door && t < T.lobby ? 0.5 * c01((t - T.door) / 1.5) : 0, { secs: 0.01, cine: true });
        /* (R53, R55) the lift he came down in, its number over its shut doors: 1; and as he thinks, it goes up by itself,
           floor by floor, to 5, where the room is */
        if (t >= T.lobby) { const u = t - (T.zv53C4 + 1.0), n = u < 0 ? 1 : Math.min(5, 2 + Math.floor(u / 1.6)); WORLD.liftNum(String(n), n > 1 && n < 5 ? 1 : 0); }
        WORLD.fanAt(t); WORLD.clock('00:12');
      }, post, onEnd);
    }

    /* ---------------------------------------------------------------- D · back up to clear it (R36: made again as the bad
       ending it is; R45 and R46: directed again, and the room kept dark): the lift; the fifth floor, the car's doors sliding
       open, his walk out and down the corridor (his steps, his head's bob), the tubes by 508 failing, the turn into its open
       door; into the dark room, blowing it back step by step until the curtains fall still (a low shot of them hanging still);
       he looks round the dark; its ceiling tube stutters on by itself and holds, flickering, buzzing, over Desmond's bag in
       the aisle; "It's quiet."; and as he stands there it strikes from the window: the light dies, his sight is forced open
       on it coming at him, it throws him out through the doorway into the corridor's far wall; on the floor, his ears
       ringing, 508's door slams shut by itself and the tubes go out; the lobby, shaking, Desmond's room changed all the
       same; a pale morning at the van, the hotel over the street.
       (R52 to R54, Chad, 12 Dec 2026: "the groan is so unemotional, add some pain into it. And the falling down camera can be
       more dramatic. And the ending seems cut off"; "the room looks so lame"; "Add some drama like player shouting 'where
       are you! ' before he gets pushed") DIRECTED AGAIN: no cut on the walk in; after "It's quiet." its television clicks on
       by itself into static, his head snapping to it, then dark; he shouts into the room, "Where are you!"; a woman's whisper
       close behind him, he spins to it, nothing; the wail from the window as the light dies, he whips round and it throws
       him out (his cry of pain) against the corridor's wall with a white flash, down it, over onto his side on the tiles,
       his groan, his eyes closing and opening, 508's door slamming shut across the corridor on its side; the lobby; the
       morning, his answer to Desmond; and his thoughts over the hotel to the end: what he learnt */
    /* (the force striking him in a film, seen in his sight forced open, the door film's way (svDoorFilm): his sight opens
       at t0, the thing comes from `from` at his eye (`eye`), reaches him at tHit and goes on through him for a quarter of a
       second; his sight shuts again by tEnd. Every part a function of the film's clock) */
    function svStrike(t, t0, tHit, tEnd, from, eye) {
      let r = 0;
      if (t >= t0 && t < tEnd) { const a = c01((t - t0) / 0.3), b = 1 - c01((t - (tEnd - 0.25)) / 0.25); r = VISF * Math.min(1 - (1 - a) * (1 - a), b); }
      if (kit && kit.vision) { if (r > 0) kit.vision({ r, moving: true }); else { const q = kit.vision(); if (q && q.held) kit.vision(null); } }
      if (!SV.g) return false;
      const on = r > 0.01;
      SV.g.visible = on;
      if (!on) return false;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      const v = { r }, P0 = { x: from[0], z: from[2] }, P2 = { x: eye[0], z: eye[2] };
      const dx = P2.x - P0.x, dz = P2.z - P0.z, L = Math.hypot(dx, dz) || 1, P3 = { x: P2.x + dx / L * 1.4, z: P2.z + dz / L * 1.4 };
      let at = null, k = 0, sw = 1;
      if (t >= t0 && t < tHit) { const u = c01((t - t0) / Math.max(0.05, tHit - t0)), e = u * u; at = { x: P0.x + dx * e, z: P0.z + dz * e }; k = 0.6 + 0.4 * u; sw = 1 + 0.9 * e; }
      else if (t >= tHit && t < tHit + 0.28) { const u = c01((t - tHit) / 0.28); at = { x: P2.x + (P3.x - P2.x) * u, z: P2.z + (P3.z - P2.z) * u }; k = 1 - u; sw = 1.9; }
      entityAt(at, k, t, v, sw);
      for (const f of SV.breath) f.sp.visible = false;
      return true;
    }
    function endD(T) {
      const X = LOB.x, Z = LOB.z, PIM = STATION.lift.pim, CAR = STATION.lift.at, DSc = STATION.lift.desmond;
      const CARe = [CAR.x - 0.07, EYE, CAR.z + 0.14], DZ = FL5.z + doorZ(3), D = { x: FL5.x + COR.x1, z: DZ };
      const ZA = [X - 3.25, EYE, Z - 3.5], DS = { x: X - 3.0, z: Z - 4.32 }, ZD = [ZA[0] + 0.12, ZA[1], ZA[2]];
      const BAG = { x: FL5.x + 4.22, z: FL5.z + BAYS[3][1] + 1.0 };     // (b_world.js's dbag: in the aisle between the beds)
      /* (R45: the fifth floor's car, its doors sliding open; the walk out and down the corridor; the last of it, turning into
         508's door; the threshold; his steps in as he blows, toward the window; where he stands when the room falls still) */
      /* (the fifth floor's car read from its own film place: CAR here is the lobby lift's station, whose z1 is no number:
         build 29's first pictures had no camera at all in these shots) */
      const CZ1 = FP.car5.eye[2] + 0.45, C5 = [FL5.x - 0.05, EYE, CZ1 - 0.5], C5at = [FL5.x + 0.05, 1.45, FL5.z + COR.ze + 2.0];
      /* (each leg ends at rest on its cut: measured on build 30 at 2.4 m/s in its middle, a jog; shortened to a walk's 2.
         R60, Chad, 13 Dec 2026: "Option4 cutscene also got this sudden speed issue when walking in the corridor to the room":
         build 33's one take crossed the 11 m from its second point to 508 in under a second, 14 m/s at its worst; now the
         corridor's 17.6 m in three even legs at about 1.85 m/s, a purposeful walk, slowing into the turn at the door) */
      const W1 = [FL5.x + 0.1, EYE, FL5.z + COR.zl - 1.0];
      const N0 = [FL5.x + 0.05, EYE, D.z + 3.3], N1 = [FL5.x + 0.32, EYE, D.z + 1.5], IN0 = [D.x - 0.3, EYE, D.z + 0.12];
      const WA = [FL5.x + 0.14, EYE, W1[2] + (N0[2] - W1[2]) / 3], WB = [FL5.x + 0.12, EYE, W1[2] + (N0[2] - W1[2]) * 2 / 3];
      const S1 = [D.x + 0.45, EYE, D.z + 0.3], S2 = [D.x + 1.15, EYE, D.z + 0.6], S3 = [D.x + 1.5, EYE, D.z + 1.0];
      const WINC = [FL5.x + 5.7, 1.45, D.z + 1.1], BEDS = [FL5.x + 3.6, 0.75, D.z - 0.3];
      /* where it comes from as it strikes, and where it throws him: through the doorway to the corridor's far wall (two
         legs: a straight line from where he stood would go through the wall beside the door) */
      const WIN = [FL5.x + 5.5, 1.15, DZ - 0.6], FROM = [FL5.x + 5.4, 1.4, DZ + 0.2];
      const MIDW = [FL5.x + 1.6, 1.5, DZ + 0.05], WALL = [FL5.x + COR.x0 + 0.3, 1.2, DZ + 0.05];
      /* (R52, Chad, 12 Dec 2026: "the falling down camera can be more dramatic": down the wall to sit, slumped; then over onto
         his side on the tiles, his eye a hand's width off the floor, the corridor on its side, 508's doorway across it) */
      const SLUMP = [FL5.x + COR.x0 + 0.34, 0.62, DZ + 0.08], FLR = [FL5.x + COR.x0 + 0.38, 0.22, DZ + 0.34];
      /* (R53, R54: its television, switched on by itself; the middle of the dark room, where he shouts into it; the whisper
         close behind him, toward the door's corner) */
      const TVA = (WORLD.ROOMS && WORLD.ROOMS.r508 && WORLD.ROOMS.r508.tvAt) || [FL5.x + 3.9, 1.06, D.z + 2.95];
      const TV = [TVA[0], TVA[1], TVA[2]], MID = [FL5.x + 5.2, 1.5, D.z + 0.6], BACK = [D.x + 0.25, 1.4, D.z - 0.9];
      const S4 = [S3[0] - 0.05, EYE, S3[2] + 0.12], S5 = [S3[0] + 0.12, EYE - 0.01, S3[2] - 0.05];
      const DAWN = [X + 2.05, EYE, Z + 4.75], DSd = { x: X + 1.28, z: Z + 4.18 };
      const DSry = faceTo(DS.x, DS.z, ZD[0], ZD[2]), PIMry = faceTo(PIM.x, PIM.z, ZA[0], ZA[2]), DSdry = faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]);
      const keys = [
        keyAt(0, 'desmond', CARe, headAt('desmond', DSc.x, DSc.z, 0.02, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2])), { cut: true, fp: 63, fd: 52, hold: [headAt('desmond', DSc.x, DSc.z, 0, 0.15, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]))] }),
        keyAt(T.up, 'car5', C5, C5at, { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.out, 'car5', [C5[0] + 0.03, C5[1], C5[2] - 0.35], C5at, { fp: 61, fd: 51, flow: true }),
        keyAt(T.out + 1.3, 'walk5', W1, [FL5.x + 0.3, 1.42, D.z - 2.0], { fp: 62, fd: 52, flow: true }),
        /* (R55's rule kept here too: no cut on the walk; down the corridor and into the turn at 508's door in one take) */
        keyAt(T.out + 3.55, 'walk5', WA, [FL5.x + 0.35, 1.42, D.z - 2.2], { fp: 62, fd: 52, flow: true }),
        keyAt(T.out + 5.8, 'walk5', WB, [FL5.x + 0.38, 1.42, D.z - 2.4], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near, 'walk5', N0, [FL5.x + 0.35, 1.4, D.z - 4.0], { fp: 62, fd: 52, flow: true }),
        keyAt(T.near + 1.15, 'walk5', N1, [D.x + 1.4, 1.32, D.z - 1.6], { fp: 61, fd: 51, flow: true }),
        keyAt(T.room, 'door508', IN0, [D.x + 3.8, 1.25, D.z + 0.5], { fp: 60, fd: 50, flow: true }),
        /* in, blowing it back a breath at a time and stepping after it, toward the window */
        keyAt(T.room + 1.5, 'in508', S1, BEDS, { fp: 60, fd: 50, flow: true }),
        keyAt(T.room + 2.5, 'in508', S2, WINC, { fp: 58, fd: 48, flow: true }),
        keyAt(T.still - 0.01, 'in508', S3, [WINC[0], 1.35, WINC[2]], { fp: 58, fd: 48, flow: true, stop: true }),
        /* (still: the curtains hanging still in the dark, the smoke lying over the floor, from low by the beds' feet, a slow push) */
        keyAt(T.still, 'stillLow', [FL5.x + 3.35, 0.5, D.z + 2.0], [FL5.x + 5.7, 1.1, D.z + 1.0], { cut: true, fp: 62, fd: 52, flow: true }),
        keyAt(T.still + 2.0 - 0.01, 'stillLow', [FL5.x + 3.7, 0.52, D.z + 1.8], [FL5.x + 5.7, 1.1, D.z + 1.0], { fp: 58, fd: 48, flow: true }),
        /* his eyes again, looking round the dark; the ceiling tube stuttering on by itself: the aisle between the beds, Desmond's
           bag on the floor in it; "It's quiet.", to the window */
        keyAt(T.still + 2.0, 'look508', S3, BEDS, { cut: true, fp: 58, fd: 48, flow: true }),
        /* (v35.0: a head's turn takes its time: to the bag a little slower, and up to the window where it comes to rest; back from the set a little slower; to the set and back to the window by the angle, no faster than a frightened man's neck goes) */
        keyAt(T.lit + 0.72, 'look508', [S3[0] + 0.03, S3[1], S3[2]], [BAG.x, 0.62, BAG.z], { fp: 58, fd: 48, flow: true }),
        keyAt(T.zv53D2 - 0.03, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true, stop: true }),
        /* (R53) its television clicks on by itself into static: his head snaps to it; a slow push in on the hissing screen */
        keyAt(T.tv + 0.02, 'look508', [S3[0] + 0.06, S3[1], S3[2] - 0.02], WIN, { fp: 60, fd: 50, flow: true, stop: true }),
        turnTo(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46 }),
        keyAt(T.tv + 0.52, 'look508', S4, TV, { fp: 56, fd: 46, flow: true, stop: true }),
        keyAt(T.tvoff, 'look508', [S4[0] + 0.12, S4[1] - 0.01, S4[2] + 0.18], TV, { fp: 50, fd: 42, flow: true, stop: true }),
        /* (R54, his words: "Add some drama like player shouting 'where are you! ' before he gets pushed") the dark again: he
           turns back to the middle of the room and shouts into it */
        keyAt(T.zv53D9 + 0.15, 'look508', S5, MID, { fp: 58, fd: 48, flow: true }),
        keyAt(T.zv53D9 + 0.8, 'look508', [S5[0] + 0.08, S5[1] + 0.01, S5[2]], MID, { fp: 56, fd: 46, flow: true }),
        /* a whisper close behind him: he spins toward it; nothing there */
        keyAt(T.whisp + 0.15, 'look508', [S5[0] + 0.08, S5[1], S5[2]], MID, { fp: 56, fd: 46, flow: true, stop: true }),
        keyAt(T.whisp + 0.6, 'look508', [S5[0] + 0.02, S5[1] - 0.02, S5[2] + 0.04], BACK, { fp: 58, fd: 48, flow: true }),
        keyAt(T.strike - 0.34, 'look508', [S5[0] + 0.0, S5[1] - 0.02, S5[2] + 0.05], BACK, { fp: 58, fd: 48, flow: true, stop: true }),
        /* the wail from the window behind him: he whips round to it as the light dies and it comes */
        turnTo(T.strike + 0.16, 'look508', [S5[0] + 0.05, S5[1], S5[2]], FROM, { fp: 60, fd: 50 }),
        keyAt(T.thrown, 'look508', [S5[0] + 0.1, S5[1], S5[2] - 0.03], FROM, { fp: 58, fd: 48, flow: true, stop: true }),
        /* THROWN (R52): back through the doorway, still facing the room, the lens thrown wide, into the corridor's far wall */
        /* (v35.0: one movement, the blow, the flight round through the doorway, the wall: `flung`) */
        ...flung('thrown', T.thrown, T.wall, [S5[0] + 0.1, S5[1], S5[2] - 0.03], MIDW, WALL, FROM, [FL5.x + 4.5, 1.7, DZ + 0.3], [[58, 48], [82, 70], [64, 54]]),
        keyAt(T.wall, 'thrown', WALL, [FL5.x + 4.5, 1.7, DZ + 0.3], { fp: 64, fd: 54, ease: 'lin', flow: true, stop: true }),
        /* down the wall: his legs go, his head drops, he slides down to sit slumped against it */
        /* (v35.0: one slide: it stopped dead half way down and began again) */
        keyAt(T.wall + 0.55, 'slide', [WALL[0] + 0.02, 0.95, WALL[2] + 0.02], [FL5.x + 3.2, 0.95, DZ + 0.25], { fp: 63, fd: 53, flow: true }),
        keyAt(T.floor, 'slide', SLUMP, [FL5.x + 2.2, 0.3, DZ + 0.1], { fp: 63, fd: 53, flow: true }),
        /* and over onto his side on the tiles (the roll in `post`), the corridor on its side, 508's doorway across it */
        keyAt(T.floor + 0.4, 'floor', FLR, [FL5.x + 2.0, 0.42, DZ], { fp: 64, fd: 54, ease: 'in' }),
        keyAt(T.lobby - 0.01, 'floor', [FLR[0] + 0.01, FLR[1] - 0.01, FLR[2] - 0.02], [FL5.x + 2.0, 0.5, DZ], { fp: 60, fd: 50 }),
        keyAt(T.lobby, 'desmond', ZD, headAt('desmond', DS.x, DS.z, 0.02, 0.15, DSry), { cut: true, fp: 48, fd: 44, hold: [headAt('desmond', DS.x, DS.z, 0, 0.14, DSry)] }),
        keyAt(T.pm53D1 - 0.25, 'pim', ZA, headAt('pim', PIM.x, PIM.z, -0.02, 0.15, PIMry), { cut: true, fp: 50, fd: 44, hold: [headAt('pim', PIM.x, PIM.z, 0, 0.16, PIMry)] }),
        keyAt(T.morning, 'desmond', DAWN, headAt('desmond', DSd.x, DSd.z, 0.02, 0.15, DSdry), { cut: true, fp: 46, fd: 42, hold: [headAt('desmond', DSd.x, DSd.z, 0, 0.14, DSdry)] }),
        /* (R52, Chad: "the ending seems cut off ... Say something more? Like how the player learnt a lesson today?") his
           thoughts over the hotel from across the street, the lens rising slowly up its floors to the fifth */
        keyAt(T.street, 'street', [X - 1.0, 1.55, Z + 10.5], [X + 0.8, 6.4, Z + 2.5], { cut: true, fp: 60, fd: 50, flow: true }),
        keyAt(T.end, 'street', [X - 0.7, 2.3, Z + 9.6], [X + 0.8, 9.0, Z + 2.5], { fp: 56, fd: 46, flow: true })
      ];
      /* (the lens: his walk's bob down the corridor and into the room; R52: a hard shake as he hits the wall, a jolt as his
         head meets the floor, a small one as the door slams; his head dropping as he slides, then over on his side; and on the
         floor his breath shaking the picture) */
      const WALK = [[T.out + 0.3, T.room + 0.25, 1.0, 1.95], [T.room + 0.25, T.still, 0.45, 1.4]];   // (R60: one walk, the steps' own pace)
      const post = (t) => {
        const [r1, p1] = shakeOf(t - T.wall, 0.16, 1.1), [r2, p2] = shakeOf(t - (T.floor + 0.4), 0.07, 0.55), [r3, p3] = shakeOf(t - (T.slam + 0.3), 0.03, 0.5);
        const [r4, p4] = shakeOf(t - (T.tv + 0.02), 0.02, 0.35), B = walkBob(t, WALK);
        const fall = t >= T.wall && t < T.lobby ? (t < T.floor ? -0.2 * smo(c01((t - (T.wall + 0.1)) / (T.floor - T.wall - 0.1)))
                    : -0.2 - 1.05 * c01((t - T.floor) / 0.4) * c01((t - T.floor) / 0.4) + 0.06 * Math.sin(c01((t - (T.floor + 0.4)) / 0.5) * Math.PI) * (t > T.floor + 0.4 ? 1 : 0)) : 0;
        const pant = t >= T.floor + 0.4 && t < T.lobby ? 0.007 * Math.sin(t * 4.6) : 0;
        camera.rotation.z += r1 + r2 + r3 + r4 + B.roll + fall; pitch.rotation.x += p1 + p2 + p3 + p4 + B.pitch + pant; yaw.position.y += B.y; yaw.rotation.y += B.yaw;
      };
      const onEnd = () => { EDGE.film = false; edgeK(0); if (SV.g) SV.g.visible = false; WORLD.mist508(0, 0); WORLD.tv508(0, 0);
                            if (kit && kit.chill) kit.chill(0, { secs: 0 });
                            if (kit && kit.vision) { const q = kit.vision(); if (q && q.held) kit.vision(null); } };
      /* (R46) the room dark from the fifth floor's far end on; its ceiling tube stuttering on by itself after it falls still,
         till its television comes on; (R53) the static's cold light, a few frames at a time while the screen is lit */
      const LITW = flickWins('D', T), tvLit = (t) => t >= T.tv && t < T.tvoff && (Math.sin(t * 53.0) + Math.sin(t * 31.0 + 1.3)) > -0.7;
      return stubFilm('endD', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.near, 'DARK508'], [T.lit, (t) => (flickOn(t, LITW, 5321) ? 'FLICK508' : 'DARK508')],
                                     [T.tv, (t) => (tvLit(t) ? 'TV508' : 'DARK508')], [T.tvoff, 'DARK508'], [T.lobby, 'LOBBY'], [T.morning, 'DAWN']], (t) => {
        hideF(cast.pim); hideF(cast.desmond); hideF(cast.lily); chatOff();
        if (t < T.up) talkF(cast.desmond, DSc.x, DSc.z, faceTo(DSc.x, DSc.z, CARe[0], CARe[2]), t, T, ['ds53D1'], { talk: null });
        else if (t >= T.lobby && t < T.morning) {
          talkF(cast.desmond, DS.x, DS.z, DSry, t, T, ['ds53D4'], { talk: null });
          /* (she speaks in her rest take, as Desmond does in every close single: in her talking take her right elbow pressed
             1.5 cm into her side at the foot of her single, the arm measure on build 26, at 29.0 s) */
          talkF(cast.pim, PIM.x, PIM.z, PIMry, t, T, ['pm53D1'], { talk: null });
        } else if (t >= T.morning && t < T.street) talkF(cast.desmond, DSd.x, DSd.z, DSdry, t, T, ['ds53D5'], { talk: null });
        /* the fifth floor's doors: shut as the car arrives, sliding open */
        WORLD.liftDoors(5, t < T.up || t >= T.lobby ? 1 : smo(c01((t - (T.up + 0.3)) / 1.2)));
        if (t >= T.up && t < T.lobby) WORLD.liftNum('5', t < T.up + 0.6 ? 1 : 0);
        /* 508's door: ajar as they left it, pushed wide as he goes in, slamming shut by itself (0.12 s), shut again by the lobby */
        WORLD.doorOpen(5, 508, t >= T.up && t < T.lobby ? (t < T.slam + 0.3 ? 0.62 + 0.38 * smo(c01((t - (T.room - 0.6)) / 0.8)) : 1 - c01((t - (T.slam + 0.3)) / 0.12)) : 0);
        /* the curtains: blown about as he blows his way in; still; (R53) breathing in and out by themselves after his shout;
           then blown in at him as it comes from the window */
        WORLD.curtainsAt('r508', t >= T.room && t < T.still ? 0.8 * (0.5 + 0.5 * Math.sin(t * 3)) : t >= T.strike && t < T.lobby ? c01((t - T.strike) / 0.4) * (0.9 + 0.1 * Math.sin(t * 7))
                                 : t >= T.zv53D9 && t < T.strike ? 0.14 * (0.5 + 0.5 * Math.sin((t - T.zv53D9) * 1.6)) : 0, t);
        /* (R53) the thing's smoke lying over the floor: thin as he blows his way in, settling as the room falls still,
           thickening from his shout to the strike */
        WORLD.mist508(t >= T.room && t < T.lobby ? (t < T.zv53D9 ? 0.45 + 0.15 * c01((t - T.still) / 3.0) : 0.6 + 0.4 * c01((t - T.zv53D9) / 2.0)) : 0, t);
        /* (R53) its television: static while it is on, its own flicker */
        WORLD.tv508(t >= T.tv && t < T.tvoff ? (tvLit(t) ? 1 : 0.4) : 0, t);
        /* the corridor's tubes: those by 508 failing as he comes, every one flickering and going out after the slam (each its
           own beat), on again for the lobby */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const near = F.tubes[i].z < D.z + 5.5;
          WORLD.tubeK(5, i, t >= T.slam + 0.5 && t < T.lobby ? (t < T.slam + 1.3 + 0.2 * i ? (Math.sin(t * 34 + i * 2.1) > 0.2 ? 1 : 0.08) : 0.05)
                          : t >= T.up && t < T.lobby && near ? (tubeStutter(t, 5331 + i) ? 1 : 0.06) : 1); }
        svStrike(t, T.strike + 0.02, T.thrown, T.thrown + 0.6, FROM, S5);
        EDGE.film = true; edgeK(Math.max(edgeOf(t - (T.thrown + 0.02), 0.95), edgeOf(t - T.wall, 0.85)));
        if (kit && kit.press) kit.press(t >= T.room && t < T.still ? 0.55 : t >= T.tv && t < T.strike ? 0.3 + 0.25 * c01((t - T.zv53D9) / 2.0) : t >= T.strike && t < T.lobby ? 0.75 * (1 - 0.55 * c01((t - T.slam) / 2.0)) : 0, { cine: true });
        /* (R53) the cold of the room: his sight's edges blurred and blue, the colour drained, from the threshold to the lobby */
        if (kit && kit.chill) kit.chill(t >= T.room && t < T.lobby ? 0.5 * c01((t - T.room) / 1.5) : 0, { secs: 0.01, cine: true });
        WORLD.fanAt(t); WORLD.clock(t < T.morning ? '00:15' : '06:25');
      }, post, onEnd);
    }

    const END_PICS = { A: endA, B: endB, C: endC, D: endD };
    function picEnd(k, T) { return END_PICS[k](T); }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, door: picDoor, lift: picLift },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
