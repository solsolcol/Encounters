  /* ---------------------------------------------------------------- v21.14 · THE BUSES (CP4, N3-N5)
     Chad: "the buses that appear (i can see 2 types of buses, one in intro cutscene, and one in the road outside the
     taoist medium shop), the buses look too basic and plain, they need to be further improved significantly."
     Both were a box with a skirt, two flat window planes and four cylinders. Now: the body EXTRUDED from its own side
     profile (a rounded roof edge, the raked windscreen, the rear's slope, the wheel arches cut out of the outline,
     every edge bevelled), its window band a TUNNEL through it so the cabin is seen through the glass (seats, yellow
     poles, the ceiling's light strips, a few passengers; lit warm at night), black pillars between tinted panes, two
     glass doors on the kerb side, wheels in their arches (tyres, silver hubs with studs, mud flaps), the front's split
     windscreen with wipers, headlamp clusters, indicators, the bumper and grille, the amber LED destination display
     and the plate, the rear's window, tail-lamp clusters, engine louvres, an advertisement panel and its plate, mirrors
     on "rabbit ear" arms and a roof air-conditioning pod. The livery is drawn (green with a white band and a lighter
     sweep — no operator's name or crest, the v9.3 rule); the same builder makes the morning's bus (lit materials) and
     the night's (unlit, its cabin glowing). The coach at Golden Mile's kerb gets the same treatment. Static parts are
     merged per material, so each is a handful of draws. Front at −x, kerb side +z (Singapore drives on the left). */
  function busMergeByMaterial(THREE, root) {
    /* every plain mesh under root merged into one mesh per material (non-indexed, matrices baked into root's frame) */
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), byMat = new Map(), drop = [];
    root.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || o.userData.keep) return;
      const m = o.material; if (!byMat.has(m)) byMat.set(m, []);
      byMat.get(m).push(o); drop.push(o);
    });
    for (const [mat, list] of byMat) {
      const pos = [], nor = [], uv = [];
      for (const o of list) {
        const gg = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        const M = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld), N = new THREE.Matrix3().getNormalMatrix(M);
        gg.applyMatrix4(M);
        const P = gg.attributes.position, Nn = gg.attributes.normal, U = gg.attributes.uv;
        for (let i = 0; i < P.count; i++) {
          pos.push(P.getX(i), P.getY(i), P.getZ(i));
          if (Nn) nor.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i)); else nor.push(0, 1, 0);
          if (U) uv.push(U.getX(i), U.getY(i)); else uv.push(0, 0);
        }
        gg.dispose();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = list[0].renderOrder || 0;
      root.add(mesh);
    }
    for (const o of drop) { o.parent.remove(o); o.geometry.dispose(); }
    return root;
  }
  /* the side profile, extruded across the width; its window band a hole (a tunnel: the cabin), whose inner faces are
     handed to their own material (the cabin's lining) instead of the paint */
  function busBody(THREE, P) {
    const s = new THREE.Shape();
    const { X0, X1, Y0, HT, AX, AR, AY } = P;
    s.moveTo(X0 + 0.06, Y0);
    for (const ax of AX) {                                            // the bottom edge, front to rear, over each arch
      const dx = Math.sqrt(AR * AR - (AY - Y0) * (AY - Y0)), a = Math.atan2(Y0 - AY, dx);
      s.lineTo(ax - dx, Y0);
      s.absarc(ax, AY, AR, Math.PI - a, a, true);
    }
    s.lineTo(X1 - 0.05, Y0);
    for (const [x, y] of P.rear) s.lineTo(x, y);                       // up the rear
    s.lineTo(P.roofRear, HT);
    s.lineTo(P.roofFront, HT);                                        // along the roof
    for (const [x, y] of P.front) s.lineTo(x, y);                      // down the windscreen and the front
    s.lineTo(X0, Y0 + 0.06);
    const hole = new THREE.Path();                                    // the window band, round-cornered
    const { x0, x1, y0, y1 } = P.win, r = 0.1;
    hole.moveTo(x0 + r, y0); hole.lineTo(x1 - r, y0); hole.quadraticCurveTo(x1, y0, x1, y0 + r); hole.lineTo(x1, y1 - r);
    hole.quadraticCurveTo(x1, y1, x1 - r, y1); hole.lineTo(x0 + r, y1); hole.quadraticCurveTo(x0, y1, x0, y1 - r); hole.lineTo(x0, y0 + r);
    hole.quadraticCurveTo(x0, y0, x0 + r, y0);
    s.holes.push(hole);
    const bev = 0.05, depth = P.W - 2 * bev;
    const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 14 });
    geo.translate(0, 0, -depth / 2);
    /* re-group: [0] the two sides (the livery), [1] the outer walls (paint), [2] the tunnel's walls (the cabin's
       lining), [3] the arches' walls (the wheel wells, black), [4] the tunnel's two ends (the cab's bulkheads, dark) */
    const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, tri = [[], [], [], [], []];
    for (const grp of geo.groups) {
      for (let i = grp.start; i < grp.start + grp.count; i += 3) {
        let gi = grp.materialIndex;
        if (gi === 1) {
          const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3, cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3,
                cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
          if (cx > x0 - 0.02 && cx < x1 + 0.02 && cy > y0 - 0.02 && cy < y1 + 0.02 && Math.abs(cz) < P.W / 2 - 0.02) {
            const nx = (nor.getX(i) + nor.getX(i + 1) + nor.getX(i + 2)) / 3;
            gi = Math.abs(nx) > 0.7 ? 4 : 2;
          } else if (cy < AY + AR + 0.08 && P.AX.some(ax => Math.hypot(cx - ax, cy - AY) < AR + 0.08)) gi = 3;
        }
        tri[gi].push(i);
      }
    }
    const P2 = [], N2 = [], U2 = [], out = new THREE.BufferGeometry();
    let at = 0;
    tri.forEach((list, gi) => {
      for (const i of list) for (let k = 0; k < 3; k++) {
        P2.push(pos.getX(i + k), pos.getY(i + k), pos.getZ(i + k)); N2.push(nor.getX(i + k), nor.getY(i + k), nor.getZ(i + k)); U2.push(uv.getX(i + k), uv.getY(i + k));
      }
      out.addGroup(at, list.length * 3, gi); at += list.length * 3;
    });
    out.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3));
    out.setAttribute('normal', new THREE.Float32BufferAttribute(N2, 3));
    out.setAttribute('uv', new THREE.Float32BufferAttribute(U2, 2));
    out.computeBoundingSphere();
    geo.dispose();
    return out;
  }
  /* the livery, in the profile's own metres (u = (x − X0) / L, v = (y − Y0) / (HT − Y0)): the window band's black
     surround, the colours and the sweep, the arches' rubber trims, the panel seams — no words (both sides share it,
     and the far side sees it mirrored) */
  function makeCityBusLivery(THREE, cnv, P) {
    const W = 2048, H = 512, [c, x] = sized(cnv, W, H);
    const X = (m) => (m - P.X0) / P.L * W, Y = (m) => (1 - (m - P.Y0) / (P.HT - P.Y0)) * H;
    x.fillStyle = '#e9ece6'; x.fillRect(0, 0, W, H);                                   // the upper body, off-white
    const g1 = x.createLinearGradient(0, Y(1.1), 0, Y(P.Y0)); g1.addColorStop(0, '#3f9d48'); g1.addColorStop(1, '#2f7d38');
    x.fillStyle = g1; x.fillRect(0, Y(1.12), W, H - Y(1.12));                          // the lower body, green
    x.fillStyle = '#7ccf6e';                                                           // the lighter sweep, rising to the rear
    x.beginPath(); x.moveTo(X(P.X0), Y(0.62)); x.bezierCurveTo(X(-2), Y(0.62), X(1.5), Y(1.05), X(P.X1), Y(1.12));
    x.lineTo(X(P.X1), Y(0.92)); x.bezierCurveTo(X(1.8), Y(0.88), X(-1.6), Y(0.44), X(P.X0), Y(0.46)); x.closePath(); x.fill();
    x.fillStyle = '#f4f5f0'; x.fillRect(0, Y(1.20), W, Y(1.12) - Y(1.20));             // the white band under the glass
    x.fillStyle = '#111316'; x.fillRect(X(P.win.x0 - 0.12), Y(P.win.y1 + 0.08), X(P.win.x1 + 0.12) - X(P.win.x0 - 0.12), Y(P.win.y0 - 0.06) - Y(P.win.y1 + 0.08));
    x.fillStyle = '#2f7d38'; x.fillRect(0, Y(P.HT), W, Y(P.HT - 0.16) - Y(P.HT));        // the roof's edge, green
    x.fillStyle = '#26292c'; x.fillRect(0, Y(0.52), W, H - Y(0.52));                    // the skirt's rubbing strip
    x.strokeStyle = 'rgba(0,0,0,0.28)'; x.lineWidth = 2;                               // panel seams
    for (let m = P.X0 + 1.5; m < P.X1 - 0.5; m += 1.5) { x.beginPath(); x.moveTo(X(m), Y(1.12)); x.lineTo(X(m), Y(0.56)); x.stroke(); }
    x.beginPath(); x.moveTo(0, Y(0.86)); x.lineTo(W, Y(0.86)); x.stroke();
    x.fillStyle = '#16181a';                                                           // the arches' rubber trim
    for (const ax of P.AX) { x.beginPath(); x.arc(X(ax), Y(P.AY), (P.AR + 0.06) / P.L * W, Math.PI, 0); x.arc(X(ax), Y(P.AY), P.AR / P.L * W, 0, Math.PI, true); x.fill(); }
    const t = done(THREE, c, false);
    t.repeat.set(1 / P.L, 1 / (P.HT - P.Y0)); t.offset.set(-P.X0 / P.L, -P.Y0 / (P.HT - P.Y0));
    return t;
  }
  function makeBusShield(THREE, cnv, day) {             // the windscreen: the sky caught in its top, dark below, a glint
    const [c, x] = sized(cnv, 256, 256);
    const g = x.createLinearGradient(0, 0, 0, 256);
    if (day) { g.addColorStop(0, '#8fa8bb'); g.addColorStop(0.35, '#3b4b57'); g.addColorStop(1, '#141b21'); }
    else { g.addColorStop(0, '#2a3038'); g.addColorStop(0.4, '#14181d'); g.addColorStop(1, '#0a0c0f'); }
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const gl = x.createLinearGradient(0, 0, 256, 256);
    gl.addColorStop(0.3, 'rgba(255,255,255,0)'); gl.addColorStop(0.42, day ? 'rgba(255,255,255,0.22)' : 'rgba(255,240,210,0.08)'); gl.addColorStop(0.52, 'rgba(255,255,255,0)');
    x.fillStyle = gl; x.fillRect(0, 0, 256, 256);
    return done(THREE, c, false);
  }
  function makeBusAd(THREE, cnv) {                     // the advertisement on its back: a generic poster, no brand
    const [c, x] = sized(cnv, 512, 256);
    const g = x.createLinearGradient(0, 0, 512, 256); g.addColorStop(0, '#1e5aa8'); g.addColorStop(1, '#3fb1d8');
    x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    x.fillStyle = '#ffffff'; x.font = 'bold 54px sans-serif'; x.textAlign = 'center'; x.fillText('MIND THE GAP', 256, 102);
    x.font = 'bold 30px sans-serif'; x.fillText('Give way to buses leaving the bus stop', 256, 158);
    x.fillStyle = '#ffd23a'; x.beginPath(); x.arc(452, 212, 30, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* v21.19 · a city bus's seat, as the film sees it from the row behind: its back and headrest one side profile (u along
     the bus, + to the rear; v up from the pan's top), leaning back, rounded over the top, a step where the headrest
     meets the back — extruded the seat's width with a soft edge. Its foot stands under the cabin's floor */
  function busSeatGeo(THREE) {
    const s = new THREE.Shape();
    s.moveTo(-0.045, -0.05); s.lineTo(0.03, -0.05);
    s.lineTo(0.075, 0.55);                                          // the back's rear face, leaning back
    s.quadraticCurveTo(0.092, 0.745, 0.035, 0.762);                 // over the top of the headrest
    s.quadraticCurveTo(-0.032, 0.768, -0.042, 0.70);
    s.lineTo(-0.028, 0.60);                                         // the headrest's front, a small step back
    s.quadraticCurveTo(-0.058, 0.40, -0.045, 0.12);                 // the lumbar
    s.lineTo(-0.045, -0.05);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.38, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 5 });
    g.translate(0, 0, -0.19);
    return g;
  }
  /* its moquette: deep blue with the flecks of colour every bus seat in the city has */
  function makeBusMoquette(THREE, cnv, day) {
    const N = 256, [c, x] = sized(cnv, N, N), R = rng(53);
    x.fillStyle = day ? '#2a3b78' : '#3c4e86'; x.fillRect(0, 0, N, N);
    for (let i = 0; i < 2600; i++) { x.fillStyle = R() < 0.5 ? 'rgba(14,20,48,0.5)' : 'rgba(70,92,170,0.45)'; x.fillRect(Math.floor(R() * N), Math.floor(R() * N), 2, 2); }   // the weave
    const cols = ['#6a7cc0', '#b8404e', '#3a9aa2', '#c8a040', '#7a5ab0'];
    for (let i = 0; i < 900; i++) { x.fillStyle = cols[Math.floor(R() * cols.length)]; x.fillRect(Math.floor(R() * N), Math.floor(R() * N), 2, 2); }   // the flecks
    return done(THREE, c, true);
  }
  function makeBusGrille(THREE, cnv) {                 // louvres: the engine's at the rear, the cooling grille at the front
    const [c, x] = sized(cnv, 256, 128);
    x.fillStyle = '#1b1d20'; x.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 12; i++) { x.fillStyle = '#3a3e43'; x.fillRect(6, 6 + i * 10, 244, 4); x.fillStyle = '#0b0c0e'; x.fillRect(6, 10 + i * 10, 244, 4); }
    return done(THREE, c, false);
  }
  function makeCityBus(THREE, cnv, tex, day) {
    const g = new THREE.Group();
    const P = { L: 12.0, W: 2.5, X0: -6.0, X1: 6.0, Y0: 0.30, HT: 3.08, AX: [-3.3, 2.65], AR: 0.62, AY: 0.50,
                win: { x0: -5.3, x1: 5.25, y0: 1.24, y1: 2.70 },
                rear: [[6.0, 0.36], [6.0, 2.62], [5.96, 2.88]], roofRear: 5.78, roofFront: -5.62,
                front: [[-5.86, 2.96], [-5.93, 2.78], [-6.0, 1.18], [-6.04, 1.06], [-6.04, 0.40]] };
    const C = day ? { paint: 0xffffff, lining: 0xc9c6bb, seat: 0x2a3f78, pole: 0xf2c418, glass: 0x1a242c, frame: 0x101214, chrome: 0xc8ccd0,
                      tyre: 0x141414, lamp: 0xe8eef2, tail: 0xb01e1e, amber: 0xe89a1c, roof: 0xdedfd8, people: 0x2e2a28 }
                  : { paint: 0x5c605c, lining: 0xf3ead2, seat: 0x46588c, pole: 0xf2c418, glass: 0x10161c, frame: 0x0c0d0f, chrome: 0x7a7e84,
                      tyre: 0x0a0a0a, lamp: 0xfff1cc, tail: 0xff3424, amber: 0xffb43a, roof: 0x6a6d6a, people: 0x2a2420 };
    const M = (o) => { if (day) return new THREE.MeshStandardMaterial({ roughness: 0.5, ...o });
      const { roughness, metalness, ...b } = o; return new THREE.MeshBasicMaterial({ fog: true, ...b }); };
    const glow = (col) => new THREE.MeshBasicMaterial({ color: col, fog: true });
    const livery = M({ map: tex(makeCityBusLivery(THREE, cnv, P)), color: C.paint, roughness: 0.38 });
    const paint = M({ color: day ? 0xe9ece6 : 0x55595a, roughness: 0.4 });
    const lining = day ? new THREE.MeshStandardMaterial({ color: C.lining, roughness: 0.9, side: THREE.DoubleSide }) : new THREE.MeshBasicMaterial({ color: C.lining, fog: true, side: THREE.DoubleSide });
    const well = M({ color: 0x0e0f10, roughness: 0.95 }), bulk = M({ color: day ? 0x2a2c2e : 0x1c1d20, roughness: 0.8 });
    const body = new THREE.Mesh(busBody(THREE, P), [livery, paint, lining, well, bulk]); body.userData.keep = true; g.add(body);
    const mk = (geo, mat, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
    const bx = (w, h, d, mat, x, y, z, ry, rx, rz) => mk(new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, rx, rz);
    const frame = M({ color: C.frame, roughness: 0.6 }), chrome = M({ color: C.chrome, roughness: 0.25, metalness: day ? 0.8 : 0 });
    const glass = day ? new THREE.MeshStandardMaterial({ color: C.glass, roughness: 0.06, metalness: 0.55, transparent: true, opacity: 0.62, depthWrite: false })
                      : new THREE.MeshBasicMaterial({ color: 0x8aa0b0, transparent: true, opacity: 0.12, depthWrite: false, fog: true });
    const shieldMap = tex(makeBusShield(THREE, cnv, day));
    const shield = day ? new THREE.MeshStandardMaterial({ map: shieldMap, roughness: 0.05, metalness: 0.3 }) : new THREE.MeshBasicMaterial({ map: shieldMap, fog: true });
    /* the glass: a pane per bay both sides, black pillars between them; on the kerb side the doors take their place */
    const W2 = P.W / 2, doors = [[-5.72, -4.74], [-0.58, 0.56]];
    const bays = [];
    for (let x0 = P.win.x0; x0 < P.win.x1 - 0.3; ) { const w = Math.min(1.32, P.win.x1 - x0); bays.push([x0, x0 + w]); x0 += w; }
    for (const s of [-1, 1]) {
      for (const [a, b] of bays) {
        if (s > 0 && doors.some(([d0, d1]) => a < d1 - 0.05 && b > d0 + 0.05)) continue;
        const pane = mk(new THREE.PlaneGeometry(b - a - 0.06, P.win.y1 - P.win.y0 - 0.04), glass, (a + b) / 2, (P.win.y0 + P.win.y1) / 2, s * (W2 + 0.012), s > 0 ? 0 : Math.PI);
        pane.renderOrder = 2;
        bx(0.07, P.win.y1 - P.win.y0 + 0.04, 0.04, frame, b, (P.win.y0 + P.win.y1) / 2, s * (W2 + 0.012));   // the pillar after it
      }
      bx(P.win.x1 - P.win.x0 + 0.1, 0.05, 0.05, frame, (P.win.x0 + P.win.x1) / 2, P.win.y1 + 0.01, s * (W2 + 0.01));   // the rubber along the top
      bx(P.win.x1 - P.win.x0 + 0.1, 0.05, 0.05, frame, (P.win.x0 + P.win.x1) / 2, P.win.y0 - 0.01, s * (W2 + 0.01));   // and the sill
    }
    /* the route on the kerb side, an amber display in the first window behind the front door */
    const side = mk(new THREE.PlaneGeometry(0.96, 0.16), glow(0xffffff), -4.15, 2.48, W2 + 0.02); side.material.map = tex(makeBusSign(THREE, cnv)); side.material.needsUpdate = true;
    /* the doors (kerb side): two glass leaves each in black frames with a centre seal, floor to cant rail */
    for (const [d0, d1] of doors) {
      const cx = (d0 + d1) / 2, w = d1 - d0, y0 = P.Y0 + 0.08, y1 = P.win.y1 + 0.02, h = y1 - y0, z = W2 + 0.018;
      const dg = mk(new THREE.PlaneGeometry(w - 0.06, h - 0.06), glass, cx, (y0 + y1) / 2, z); dg.renderOrder = 2;
      bx(w, 0.06, 0.03, frame, cx, y1, z); bx(w, 0.06, 0.03, frame, cx, y0, z); bx(w, 0.05, 0.03, frame, cx, y0 + h * 0.42, z);
      bx(0.06, h, 0.03, frame, d0, (y0 + y1) / 2, z); bx(0.06, h, 0.03, frame, d1, (y0 + y1) / 2, z); bx(0.045, h, 0.035, frame, cx, (y0 + y1) / 2, z + 0.002);
      bx(0.03, 0.5, 0.03, chrome, cx - 0.12, y0 + h * 0.55, z + 0.02); bx(0.03, 0.5, 0.03, chrome, cx + 0.12, y0 + h * 0.55, z + 0.02);   // grab handles
      bx(w + 0.1, 0.04, 0.12, frame, cx, P.Y0 + 0.04, W2 + 0.04);                     // the step's edge
    }
    /* the cabin, through the glass: rows of seats either side of the aisle, the yellow poles, the ceiling's rails
       and light strips, and a few people */
    /* (v21.19: the opening film rides INSIDE this one, so its seats are seats — the back and its headrest one rounded
       piece leaning back, in a blue moquette with its flecks, and a chrome rail along the top of each aisle seat; they
       were a slab with a block on it, and from the next row back that is all the picture is) */
    const seatMap = tex(makeBusMoquette(THREE, cnv, day)); seatMap.wrapS = seatMap.wrapT = THREE.RepeatWrapping; seatMap.repeat.set(2.5, 2.5);
    const seatMat = M({ map: seatMap, color: 0xffffff, roughness: 0.92 }), poleMat = M({ color: C.pole, roughness: 0.4 });
    const seatBack = busSeatGeo(THREE), head = new THREE.BoxGeometry(0.024, 0.024, 0.2);
    const rows = []; for (let x = -4.4; x <= 4.6; x += 0.82) rows.push(x);
    const seats = new THREE.InstancedMesh(seatBack, seatMat, rows.length * 4), heads = new THREE.InstancedMesh(head, chrome, rows.length * 2);
    const m4 = new THREE.Matrix4(); let n = 0, nh = 0;
    for (const x of rows) for (const z of [-0.88, -0.44, 0.44, 0.88]) {
      m4.makeTranslation(x + 0.3, P.win.y0 - 0.06, z); seats.setMatrixAt(n++, m4);
      if (Math.abs(z) < 0.5) { m4.makeTranslation(x + 0.335, P.win.y0 + 0.725, z - Math.sign(z) * 0.07); heads.setMatrixAt(nh++, m4); }
    }
    seats.count = n; heads.count = nh; g.add(seats, heads);
    for (const x of [-4.0, -1.6, 0.9, 3.0]) for (const z of [-0.22, 0.22]) mk(new THREE.CylinderGeometry(0.02, 0.02, P.win.y1 - P.win.y0, 8), poleMat, x, (P.win.y0 + P.win.y1) / 2, z);
    for (const z of [-0.62, 0.62]) mk(new THREE.CylinderGeometry(0.018, 0.018, P.win.x1 - P.win.x0 - 0.4, 8), poleMat, (P.win.x0 + P.win.x1) / 2, P.win.y1 - 0.14, z, 0, 0, Math.PI / 2);
    const strip = glow(day ? 0xdfe6ea : 0xfff6dc);
    for (const z of [-0.5, 0.5]) mk(new THREE.PlaneGeometry(P.win.x1 - P.win.x0 - 0.6, 0.12), strip, (P.win.x0 + P.win.x1) / 2, P.win.y1 - 0.06, z, 0, Math.PI / 2);   // (the tunnel's ceiling is 0.05 under the band's top)
    /* a few people. v21.16: the builder lists their SEATS only — the pan each sits on, facing the front — and build()
       puts one of the chapter's real seated people in each (sitterStill); it draws no body of its own (they were a
       cylinder, a ball and a cap: Chad, "never ever use those generated fake block figures"). The same seeded stream
       as before, a draw where a shirt was picked, so the people sit where the photographed ones sat */
    const R = rng(day ? 7 : 11), taken = new Set(), seatList = [];
    for (let i = 0; i < 7; i++) {
      const r = 1 + Math.floor(R() * (rows.length - 2)), c = Math.floor(R() * 4), key = r * 4 + c;
      if (taken.has(key)) continue; taken.add(key);
      R();
      seatList.push({ x: rows[r] + 0.12, y: P.win.y0 - 0.06, z: [-0.88, -0.44, 0.44, 0.88][c] });   // (the seat back's foot: its pan)
    }
    g.userData.seats = seatList; g.userData.pan = P.win.y0 - 0.06;
    g.userData.glass = glass;                        // (v21.19: the film's bus clears it while he rides inside)
    /* the front: the split windscreen with its wipers, the destination display, headlamps, indicators, the bumper,
       the grille and the plate */
    /* (the bevel puts every outer wall 0.05 outside the profile: the front glass's line runs (−6.05, 1.18) to (−5.98, 2.78)) */
    const ws = mk(new THREE.PlaneGeometry(P.W - 0.16, 1.58), shield, -6.027, 1.98, 0);
    ws.lookAt(-6.027 - 1.6, 1.98 + 0.07, 0);                                           // its normal: forward, a little up (the rake)
    bx(0.03, 1.6, 0.05, frame, -6.035, 1.98, 0);                                      // the split
    for (const z of [-0.55, 0.45]) { const wp = bx(0.025, 0.85, 0.025, frame, -6.04, 1.62, z); wp.rotation.set(0.9, 0, 0); }
    const dest = mk(new THREE.PlaneGeometry(1.9, 0.26), glow(0xffffff), -5.955, 2.88, 0, -Math.PI / 2);
    dest.material.map = tex(makeBusSign(THREE, cnv)); dest.material.needsUpdate = true;
    const lampMat = glow(day ? 0xd8e2e8 : C.lamp), indMat = glow(C.amber), tailMat = glow(C.tail);
    if (day) { lampMat.color.setHex(0xc9d3da); }
    for (const z of [-1, 1]) {
      bx(0.05, 0.2, 0.42, lampMat, -6.105, 0.78, z * 0.92);                            // the headlamp cluster
      bx(0.05, 0.08, 0.16, indMat, -6.105, 0.96, z * 1.04);                            // the indicator
      bx(0.12, 0.08, 0.05, indMat, -4.05, 0.98, z * (W2 + 0.01));                      // and the side repeater
    }
    bx(0.14, 0.24, P.W + 0.04, frame, -6.1, 0.42, 0);                                  // the bumper
    mk(new THREE.PlaneGeometry(1.2, 0.3), M({ map: tex(makeBusGrille(THREE, cnv)) }), -6.1, 0.76, 0, -Math.PI / 2);
    mk(new THREE.PlaneGeometry(0.52, 0.13), M({ map: tex(makeBusPlate(THREE, cnv)) }), -6.18, 0.42, 0, -Math.PI / 2);
    /* the mirrors, on arms over the front corners ("rabbit ears") */
    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-5.75, 2.95, s * 1.18), new THREE.Vector3(-6.25, 3.0, s * 1.22),
                                                new THREE.Vector3(-6.55, 2.7, s * 1.3), new THREE.Vector3(-6.55, 2.35, s * 1.32)]);
      mk(new THREE.TubeGeometry(curve, 16, 0.025, 6, false), frame, 0, 0, 0);
      bx(0.08, 0.36, 0.2, frame, -6.55, 2.18, s * 1.32);
    }
    /* the rear: the window, the advertisement, the engine's louvres, the tail lamps, the plate */
    mk(new THREE.PlaneGeometry(1.6, 0.55), shield, 6.062, 2.36, 0, Math.PI / 2);
    mk(new THREE.PlaneGeometry(1.7, 0.85), M({ map: tex(makeBusAd(THREE, cnv)) }), 6.062, 1.56, 0, Math.PI / 2);
    mk(new THREE.PlaneGeometry(1.9, 0.5), M({ map: tex(makeBusGrille(THREE, cnv)) }), 6.062, 0.84, 0, Math.PI / 2);
    for (const z of [-1, 1]) { bx(0.05, 0.9, 0.16, tailMat, 6.07, 1.05, z * 1.1); bx(0.05, 0.12, 0.16, indMat, 6.07, 1.58, z * 1.1); }
    mk(new THREE.PlaneGeometry(0.52, 0.13), M({ map: tex(makeBusPlate(THREE, cnv)) }), 6.15, 0.42, 0, Math.PI / 2);
    bx(0.12, 0.2, P.W + 0.02, frame, 6.08, 0.42, 0);                                    // the rear bumper
    /* the roof: the air-conditioning pod and its grilles */
    bx(4.2, 0.24, 1.9, M({ color: C.roof, roughness: 0.5 }), 1.9, P.HT + 0.17, 0);
    for (const x of [0.4, 1.9, 3.4]) bx(0.9, 0.02, 0.9, frame, x, P.HT + 0.295, 0);
    /* the wheels in their arches: tyres, silver hubs with studs, mud flaps */
    const tyreMat = M({ color: C.tyre, roughness: 0.95 }), hubMat = chrome;
    const tyreG = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 22), hubG = new THREE.CylinderGeometry(0.27, 0.27, 0.03, 18), studG = new THREE.CylinderGeometry(0.022, 0.022, 0.04, 6);
    for (const ax of P.AX) for (const s of [-1, 1]) {
      const z = s * (W2 - 0.16);
      mk(tyreG, tyreMat, ax, 0.5, z, 0, Math.PI / 2);
      mk(hubG, hubMat, ax, 0.5, s * (W2 - 0.005), 0, Math.PI / 2);
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; mk(studG, frame, ax + Math.cos(a) * 0.16, 0.5 + Math.sin(a) * 0.16, s * (W2 + 0.012), 0, Math.PI / 2); }
      bx(0.02, 0.36, 0.3, frame, ax + 0.72, P.Y0 + 0.16, s * (W2 - 0.16));             // the mud flap behind it
    }
    busMergeByMaterial(THREE, g);
    g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    return g;
  }
  /* the coach's livery: white, a red and a blue sweep rising to the rear, the luggage bays' doors with their hinges
     and handles between the axles, the black window surround (no words: the far side sees it mirrored) */
  function makeCoachLivery(THREE, cnv, P) {
    const W = 2048, H = 512, [c, x] = sized(cnv, W, H);
    const X = (m) => (m - P.X0) / P.L * W, Y = (m) => (1 - (m - P.Y0) / (P.HT - P.Y0)) * H;
    x.fillStyle = '#f3f3ef'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#111316'; x.fillRect(X(P.win.x0 - 0.1), Y(P.win.y1 + 0.1), X(P.win.x1 + 0.1) - X(P.win.x0 - 0.1), Y(P.win.y0 - 0.08) - Y(P.win.y1 + 0.1));
    const sweep = (col, y0, y1, k) => {
      x.fillStyle = col; x.beginPath();
      x.moveTo(X(P.X0), Y(y0)); x.bezierCurveTo(X(-2.5), Y(y0 - 0.05), X(1.5), Y(y0 + 0.5 * k), X(P.X1), Y(y0 + 0.75 * k));
      x.lineTo(X(P.X1), Y(y1 + 0.75 * k)); x.bezierCurveTo(X(1.5), Y(y1 + 0.5 * k), X(-2.5), Y(y1 - 0.05), X(P.X0), Y(y1)); x.closePath(); x.fill();
    };
    sweep('#c8232c', 1.42, 1.28, 1); sweep('#1d4f9c', 1.24, 1.12, 1); sweep('#e9a21b', 1.08, 1.03, 1);
    x.fillStyle = '#2a2d31'; x.fillRect(0, Y(0.52), W, H - Y(0.52));                 // the skirt's strip
    /* the luggage bays: doors between the axles, hinged along their tops, a handle each */
    for (let b = P.AX[0] + 0.85; b < P.AX[1] - 0.9 - 1.4; b += 1.55) {
      x.strokeStyle = 'rgba(0,0,0,0.45)'; x.lineWidth = 3; x.strokeRect(X(b), Y(1.0), X(b + 1.45) - X(b), Y(0.58) - Y(1.0));
      x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(X(b + 0.08), Y(1.02), X(b + 1.37) - X(b + 0.08), 4);   // the hinge
      x.fillStyle = '#9aa0a6'; x.fillRect(X(b + 0.62), Y(0.66), X(b + 0.84) - X(b + 0.62), 7);          // the handle
    }
    x.fillStyle = '#16181a';
    for (const ax of P.AX) { x.beginPath(); x.arc(X(ax), Y(P.AY), (P.AR + 0.06) / P.L * W, Math.PI, 0); x.arc(X(ax), Y(P.AY), P.AR / P.L * W, 0, Math.PI, true); x.fill(); }
    const t = done(THREE, c, false);
    t.repeat.set(1 / P.L, 1 / (P.HT - P.Y0)); t.offset.set(-P.X0 / P.L, -P.Y0 / (P.HT - P.Y0));
    return t;
  }
  function makeCoachName(THREE, cnv) {                 // the company's name along its side, English and Thai (generic)
    const [c, x] = sized(cnv, 1024, 160);
    x.clearRect(0, 0, 1024, 160);
    x.fillStyle = '#1d4f9c'; x.font = 'italic bold 78px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
    x.fillText('HAT YAI EXPRESS', 12, 58);
    x.fillStyle = '#c8232c'; x.font = 'bold 44px sans-serif'; x.fillText('หาดใหญ่ เอ็กซ์เพรส  ·  SINGAPORE – HAT YAI', 16, 128);
    return done(THREE, c, false);
  }
  function makeCoachBoard(THREE, cnv) {                // the destination board behind the windscreen
    const [c, x] = sized(cnv, 512, 96);
    x.fillStyle = '#0c0a08'; x.fillRect(0, 0, 512, 96);
    x.fillStyle = '#ffb028'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('HAT YAI · หาดใหญ่', 256, 50);
    return done(THREE, c, false);
  }
  function makeTourCoach(THREE, cnv, tex) {
    const g = new THREE.Group();
    const P = { L: 12.2, W: 2.5, X0: -6.1, X1: 6.1, Y0: 0.35, HT: 3.55, AX: [-4.45, 2.48, 3.72], AR: 0.62, AY: 0.5,   // (a tandem at the back: two arches)
                win: { x0: -5.0, x1: 5.55, y0: 1.66, y1: 3.12 },
                rear: [[6.1, 0.42], [6.1, 3.1], [6.02, 3.38]], roofRear: 5.82, roofFront: -5.35,
                front: [[-5.72, 3.48], [-5.92, 3.22], [-6.08, 1.4], [-6.12, 1.25], [-6.12, 0.45]] };
    const M = (o) => new THREE.MeshStandardMaterial({ roughness: 0.45, ...o });
    const glow = (col) => new THREE.MeshBasicMaterial({ color: col, fog: true });
    const livery = M({ map: tex(makeCoachLivery(THREE, cnv, P)), roughness: 0.32 }), paint = M({ color: 0xf1f1ec, roughness: 0.35 });
    const lining = new THREE.MeshStandardMaterial({ color: 0xc4bfb2, roughness: 0.9, side: THREE.DoubleSide });
    const well = M({ color: 0x0e0f10, roughness: 0.95 }), bulk = M({ color: 0x2a2c2e, roughness: 0.8 });
    const body = new THREE.Mesh(busBody(THREE, P), [livery, paint, lining, well, bulk]); body.userData.keep = true; g.add(body);
    const mk = (geo, mat, x, y, z, ry = 0, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
    const bx = (w, h, d, mat, x, y, z, ry, rx, rz) => mk(new THREE.BoxGeometry(w, h, d), mat, x, y, z, ry, rx, rz);
    const frame = M({ color: 0x101214, roughness: 0.6 }), chrome = M({ color: 0xc8ccd0, roughness: 0.25, metalness: 0.8 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x18222a, roughness: 0.06, metalness: 0.55, transparent: true, opacity: 0.72, depthWrite: false });
    const shield = new THREE.MeshStandardMaterial({ map: tex(makeBusShield(THREE, cnv, true)), roughness: 0.05, metalness: 0.3 });
    const W2 = P.W / 2, door = [-5.75, -5.12];
    /* the long side glass: tall panes with thin pillars; the entrance door on the kerb side, ahead of the front axle */
    const bays = []; for (let x0 = P.win.x0; x0 < P.win.x1 - 0.3; ) { const w = Math.min(1.75, P.win.x1 - x0); bays.push([x0, x0 + w]); x0 += w; }
    for (const s of [-1, 1]) {
      for (const [a, b] of bays) {
        const pane = mk(new THREE.PlaneGeometry(b - a - 0.05, P.win.y1 - P.win.y0 - 0.04), glass, (a + b) / 2, (P.win.y0 + P.win.y1) / 2, s * (W2 + 0.012), s > 0 ? 0 : Math.PI);
        pane.renderOrder = 2;
        bx(0.05, P.win.y1 - P.win.y0 + 0.04, 0.04, frame, b, (P.win.y0 + P.win.y1) / 2, s * (W2 + 0.012));
      }
      bx(P.win.x1 - P.win.x0 + 0.1, 0.05, 0.05, frame, (P.win.x0 + P.win.x1) / 2, P.win.y1 + 0.01, s * (W2 + 0.01));
      bx(P.win.x1 - P.win.x0 + 0.1, 0.05, 0.05, frame, (P.win.x0 + P.win.x1) / 2, P.win.y0 - 0.01, s * (W2 + 0.01));
      const nm = mk(new THREE.PlaneGeometry(3.6, 0.56), M({ map: tex(makeCoachName(THREE, cnv)), transparent: true }), -0.9, 0.8, s * (W2 + 0.006), s > 0 ? 0 : Math.PI);   // (on the luggage bays, under the sweeps)
      nm.renderOrder = 1;
    }
    { const cx = (door[0] + door[1]) / 2, w = door[1] - door[0], y0 = P.Y0 + 0.1, y1 = 3.05, h = y1 - y0, z = W2 + 0.018;
      const dg = mk(new THREE.PlaneGeometry(w - 0.05, h - 0.05), glass, cx, (y0 + y1) / 2, z); dg.renderOrder = 2;
      bx(w, 0.05, 0.03, frame, cx, y1, z); bx(w, 0.05, 0.03, frame, cx, y0, z); bx(0.05, h, 0.03, frame, door[0], (y0 + y1) / 2, z); bx(0.05, h, 0.03, frame, door[1], (y0 + y1) / 2, z);
      bx(0.03, 0.6, 0.03, chrome, door[1] - 0.1, 1.6, z + 0.02); }
    /* the cabin through the glass: high-backed seats with white headrest covers, a few passengers waiting */
    const seatMat = M({ color: 0x5a2a3a, roughness: 0.85 }), cover = M({ color: 0xf0eee6, roughness: 0.9 });
    const rows = []; for (let x = -4.4; x <= 5.0; x += 0.9) rows.push(x);
    const seats = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.8, 0.44), seatMat, rows.length * 4), covers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.2, 0.36), cover, rows.length * 4);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (const x of rows) for (const z of [-0.9, -0.46, 0.46, 0.9]) {
      m4.makeTranslation(x + 0.32, P.win.y0 + 0.3, z); seats.setMatrixAt(n, m4); m4.makeTranslation(x + 0.33, P.win.y0 + 0.62, z); covers.setMatrixAt(n, m4); n++;
    }
    seats.count = covers.count = n; g.add(seats, covers);
    const strip = glow(0xdfe6ea); mk(new THREE.PlaneGeometry(P.win.x1 - P.win.x0 - 0.6, 0.1), strip, (P.win.x0 + P.win.x1) / 2, P.win.y1 - 0.06, 0, 0, Math.PI / 2);
    /* (v21.16: the seats only, as the bus's — build() seats real people in them; the same seeded stream, so they sit
       where the photographed ones sat, and no seat is taken twice) */
    const R = rng(23), seatsOut = [], took = new Set();
    for (let i = 0; i < 4; i++) {
      const x = rows[1 + Math.floor(R() * (rows.length - 2))] + 0.14, z = [-0.9, -0.46, 0.46, 0.9][Math.floor(R() * 4)];
      if (took.has(x + ',' + z)) continue; took.add(x + ',' + z);
      seatsOut.push({ x, y: P.win.y0 - 0.1, z });                                                // (the seat back's foot: its pan)
    }
    g.userData.seats = seatsOut;
    /* the front: the big curved windscreen in two halves, long wipers, the board behind it, headlamps, the grille,
       the bumper, the plate */
    /* (the bevel puts the front's glass line from (−6.13, 1.40) to (−5.97, 3.22): one big pane on that rake, a split) */
    const ws = mk(new THREE.PlaneGeometry(P.W - 0.14, 1.86), shield, -6.062, 2.31, 0);
    ws.lookAt(-6.062 - 1.82, 2.31 + 0.16, 0);
    bx(0.04, 1.86, 0.05, frame, -6.075, 2.31, 0);
    for (const z of [-0.6, 0.55]) { const wp = bx(0.025, 1.0, 0.025, frame, -6.1, 1.85, z); wp.rotation.set(0.75, 0, 0); }
    const board = mk(new THREE.PlaneGeometry(1.5, 0.28), glow(0xffffff), -5.98, 3.0, 0, -Math.PI / 2); board.material.map = tex(makeCoachBoard(THREE, cnv)); board.material.needsUpdate = true;
    const lampMat = glow(0xc9d3da), indMat = glow(0xe89a1c), tailMat = glow(0xb01e1e);
    for (const z of [-1, 1]) { for (const k of [0, 1]) bx(0.05, 0.16, 0.18, lampMat, -6.17, 0.82, z * (1.0 - k * 0.2)); bx(0.05, 0.08, 0.14, indMat, -6.17, 1.0, z * 1.06); }
    mk(new THREE.PlaneGeometry(1.1, 0.34), M({ map: tex(makeBusGrille(THREE, cnv)) }), -6.17, 0.8, 0, -Math.PI / 2);
    bx(0.16, 0.26, P.W + 0.04, frame, -6.16, 0.47, 0);
    mk(new THREE.PlaneGeometry(0.52, 0.13), M({ map: tex(makeBusPlate(THREE, cnv)) }), -6.25, 0.47, 0, -Math.PI / 2);
    for (const s of [-1, 1]) {                                       // the long mirror arms
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-5.6, 3.42, s * 1.15), new THREE.Vector3(-6.3, 3.45, s * 1.2),
                                                new THREE.Vector3(-6.75, 3.0, s * 1.3), new THREE.Vector3(-6.75, 2.55, s * 1.34)]);
      mk(new THREE.TubeGeometry(curve, 16, 0.028, 6, false), frame, 0, 0, 0);
      bx(0.09, 0.42, 0.22, frame, -6.75, 2.36, s * 1.34);
    }
    /* the rear: the engine's louvres, the tail-lamp clusters, the plate, the name */
    mk(new THREE.PlaneGeometry(2.0, 1.0), M({ map: tex(makeBusGrille(THREE, cnv)) }), 6.162, 1.05, 0, Math.PI / 2);
    for (const z of [-1, 1]) { bx(0.05, 1.0, 0.16, tailMat, 6.16, 1.25, z * 1.1); bx(0.05, 0.12, 0.16, indMat, 6.16, 1.85, z * 1.1); }
    mk(new THREE.PlaneGeometry(0.52, 0.13), M({ map: tex(makeBusPlate(THREE, cnv)) }), 6.2, 0.45, 0, Math.PI / 2);
    bx(0.12, 0.22, P.W + 0.02, frame, 6.14, 0.46, 0);
    bx(5.5, 0.26, 2.0, M({ color: 0xdedfd8, roughness: 0.5 }), 1.6, P.HT + 0.18, 0);   // the roof's air-conditioning
    /* the wheels: one axle at the front, two at the back */
    const tyreMat = M({ color: 0x141414, roughness: 0.95 });
    const tyreG = new THREE.CylinderGeometry(0.5, 0.5, 0.3, 22), hubG = new THREE.CylinderGeometry(0.27, 0.27, 0.03, 18), studG = new THREE.CylinderGeometry(0.022, 0.022, 0.04, 6);
    for (const ax of P.AX) for (const s of [-1, 1]) {
      mk(tyreG, tyreMat, ax, 0.5, s * (W2 - 0.16), 0, Math.PI / 2);
      mk(hubG, chrome, ax, 0.5, s * (W2 - 0.005), 0, Math.PI / 2);
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; mk(studG, frame, ax + Math.cos(a) * 0.16, 0.5 + Math.sin(a) * 0.16, s * (W2 + 0.012), 0, Math.PI / 2); }
    }
    busMergeByMaterial(THREE, g);
    g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    return g;
  }
  /* the plate on its back (VC-6: the bus left the frame as a plain box) */
  function makeBusPlate(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 64);
    x.fillStyle = '#f4f2ea'; x.fillRect(0, 0, 256, 64);
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 4; x.strokeRect(3, 3, 250, 58);
    x.fillStyle = '#141414'; x.font = 'bold 40px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('SBS 8462D', 128, 34);
    return done(THREE, c, false);
  }
  function makeBusSign(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 84);
    x.fillStyle = '#0c0a08'; x.fillRect(0, 0, 512, 84);
    x.fillStyle = '#ffb028'; x.font = 'bold 56px monospace'; x.textBaseline = 'middle';
    x.textAlign = 'left'; x.fillText('14', 26, 44);
    x.font = 'bold 40px monospace'; x.textAlign = 'right'; x.fillText('BEDOK INT', 490, 44);
    return done(THREE, c, false);
  }
  /* the talisman water: grey, with the burnt paper's ash floating in it */
  function makeAshWater(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), R = rng(31);
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, '#8a857a'); g.addColorStop(1, '#5e5a52');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) {
      x.fillStyle = `rgba(${20 + R() * 30},${18 + R() * 25},${16 + R() * 20},${0.5 + R() * 0.5})`;
      x.beginPath(); x.ellipse(16 + R() * 96, 16 + R() * 96, 1 + R() * 4, 0.6 + R() * 2.5, R() * 3, 0, Math.PI * 2); x.fill();
    }
    x.fillStyle = 'rgba(180,40,20,0.5)'; for (let i = 0; i < 6; i++) x.fillRect(30 + R() * 60, 30 + R() * 60, 2 + R() * 3, 1 + R() * 2);   // a few red flecks of the paper's ink
    return done(THREE, c, false);
  }
  /* THE FILM'S SKY, painted onto a dome's inside (SphereGeometry's UVs: u
     round the horizon — u 0.75 is straight down -z, where the shots look —
     and v from the zenith at the top of the sheet to the horizon at its
     middle). Golden Mile Complex's morning: a clear blue, paler to the
     horizon, white cumulus. */
  function makeMorningSky(THREE, cnv) {
    const W = 2048, H = 1024, [c, x] = sized(cnv, W, H), R = rng(43);
    const g = x.createLinearGradient(0, 0, 0, H * 0.877);
    g.addColorStop(0.0, '#2a5aac'); g.addColorStop(0.45, '#4f86cc'); g.addColorStop(0.8, '#9cc0e4'); g.addColorStop(1.0, '#d6e4ee');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 22; i++) {
      const cx = R() * W, cy = H * (0.36 + R() * 0.3), n = 5 + (R() * 6 | 0), base = 30 + R() * 60;
      for (let k = 0; k < n; k++) {
        const px = cx + (R() - 0.5) * base * 2.4, py = cy + (R() - 0.5) * base * 0.5, r = base * (0.5 + R() * 0.6);
        /* v21.15: drawn again a canvas-width either side — the dome wraps the sheet round, and a puff near its edge
           was cut straight down the seam (photographed: a cloud with a ruled left side in the film's first frame) */
        for (const ox of [-W, 0, W]) {
          if (px + ox + r < 0 || px + ox - r > W) continue;
          const cg = x.createRadialGradient(px + ox, py - r * 0.2, 2, px + ox, py, r);
          cg.addColorStop(0, 'rgba(255,255,255,0.92)'); cg.addColorStop(0.6, 'rgba(240,244,250,0.6)'); cg.addColorStop(1, 'rgba(230,238,248,0)');
          x.fillStyle = cg; x.beginPath(); x.arc(px + ox, py, r, 0, Math.PI * 2); x.fill();
        }
      }
    }
    return done(THREE, c, false);
  }
  /* one floor of the old mall's front: a row of shops, each a sign over its
     window — Thai and English, faded colours of the seventies, lit */
  function makeMallFront(THREE, cnv, floor) {
    const W = 2048, H = 160, [c, x] = sized(cnv, W, H), R = rng(50 + floor);
    const SHOPS = [
      ['#c8241a', '#fff2c0', 'THAI SUPERMARKET', 'ซุปเปอร์มาร์เก็ต'], ['#f2c12e', '#2a1a10', 'THAI FOOD', 'ร้านอาหารไทย'],
      ['#2a7a3a', '#fff6d8', 'MASSAGE', 'นวดแผนไทย'], ['#1e4a8a', '#ffffff', 'TRAVEL & TOURS', 'บริษัททัวร์'],
      ['#7a1a1a', '#ffd870', 'AMULETS', 'พระเครื่อง'], ['#8a2a8a', '#fff0ff', 'KARAOKE', 'คาราโอเกะ'],
      ['#e8e0c8', '#a8201a', 'MONEY CHANGER', 'แลกเงิน'], ['#d8641a', '#fff6e0', 'BUS TICKETS', 'ตั๋วรถทัวร์'],
      ['#3a3a3a', '#f8d870', 'GOLDSMITH', 'ร้านทอง'], ['#1a6a7a', '#ffffff', 'PHONES', 'โทรศัพท์']];
    x.fillStyle = '#8a8478'; x.fillRect(0, 0, W, H);
    const n = 10, sw = W / n;
    for (let i = 0; i < n; i++) {
      const [bg, fg, en, th] = SHOPS[(i * 3 + floor * 4) % SHOPS.length], x0 = i * sw;
      x.fillStyle = bg; x.fillRect(x0 + 4, 4, sw - 8, H * 0.36);
      x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
      const fit = (t, px) => { let z = px; x.font = `bold ${z}px sans-serif`; while (z > 10 && x.measureText(t).width > sw - 22) { z--; x.font = `bold ${z}px sans-serif`; } };
      fit(en, 24); x.fillText(en, x0 + sw / 2, H * 0.12);
      fit(th, 24); x.fillText(th, x0 + sw / 2, H * 0.27);
      const lit = R() < 0.75;
      const wg = x.createLinearGradient(0, H * 0.4, 0, H); wg.addColorStop(0, lit ? '#f4e2b0' : '#3a3c40'); wg.addColorStop(1, lit ? '#d8b878' : '#2a2c30');
      x.fillStyle = wg; x.fillRect(x0 + 6, H * 0.4, sw - 12, H * 0.6 - 4);
      if (lit) { x.fillStyle = 'rgba(60,40,30,0.35)'; for (let k = 0; k < 4; k++) x.fillRect(x0 + 14 + k * (sw - 28) / 4, H * 0.58, (sw - 28) / 5, H * 0.3); }
      else { x.fillStyle = 'rgba(80,82,86,0.6)'; for (let k = 0; k < 9; k++) x.fillRect(x0 + 6, H * 0.42 + k * 9, sw - 12, 3); }
      x.fillStyle = '#5a5650'; x.fillRect(x0, 0, 4, H);
    }
    return done(THREE, c, false);
  }
  /* the slab tower's long face: bands of windows and balconies, the
     concrete weathered, curtains, an air-conditioner or a pot here and there */
  function makeTowerFace(THREE, cnv) {
    const W = 1024, H = 1024, [c, x] = sized(cnv, W, H), R = rng(61);
    x.fillStyle = '#b8b0a2'; x.fillRect(0, 0, W, H);
    const rows = 8, cols = 10, rh = H / rows, cw = W / cols;
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const x0 = k * cw, y0 = r * rh;
      x.fillStyle = ['#2a3036', '#3a3a34', '#454036', '#34383c'][(R() * 4) | 0]; x.fillRect(x0 + 10, y0 + 18, cw - 20, rh * 0.52);
      if (R() < 0.5) { x.fillStyle = ['#c8b48a', '#9ab0b8', '#c89a8a', '#e8dcc0'][(R() * 4) | 0]; x.fillRect(x0 + 12, y0 + 20, (cw - 24) * (0.3 + R() * 0.4), rh * 0.48); }
      x.fillStyle = '#d0c8b8'; x.fillRect(x0 + 4, y0 + rh * 0.72, cw - 8, 10);                             // the balcony ledge
      x.fillStyle = '#5a5650'; for (let b = 0; b < 8; b++) x.fillRect(x0 + 8 + b * (cw - 16) / 8, y0 + rh * 0.6, 2, rh * 0.12);
      if (R() < 0.25) { x.fillStyle = '#e8e6e0'; x.fillRect(x0 + cw * 0.6, y0 + rh * 0.55, 26, 18); }      // an air-conditioner
    }
    x.globalAlpha = 0.25; for (let i = 0; i < 160; i++) { x.fillStyle = R() < 0.5 ? '#7a7264' : '#8a8274'; x.fillRect(R() * W, R() * H, 2 + R() * 6, 20 + R() * 80); } x.globalAlpha = 1;   // weather streaks
    return done(THREE, c, false);
  }
  /* v21.2: GOLDEN MILE COMPLEX over its podium (Chad names the mall: the real
     building on Beach Road, "Little Thailand"), bronze capitals with a dark
     edge so they read on the board from across the road, and its Chinese name
     under them; a gilt rule round the board */
  function makeGMCName(THREE, cnv) {
    const [c, x] = sized(cnv, 2048, 500);
    x.clearRect(0, 0, 2048, 500);
    x.strokeStyle = '#b08a46'; x.lineWidth = 6; x.strokeRect(22, 22, 2004, 456);
    const gold = (y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f6dc9a'); g.addColorStop(0.5, '#d4a24c'); g.addColorStop(1, '#9a6a26'); return g; };
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = '#1c130c';
    x.font = 'bold 150px sans-serif'; x.lineWidth = 10;
    x.strokeText('GOLDEN MILE COMPLEX', 1024, 160, 1880); x.fillStyle = gold(100, 222); x.fillText('GOLDEN MILE COMPLEX', 1024, 160, 1880);
    x.font = 'bold 170px serif';
    x.strokeText('黄金大厦', 1024, 362); x.fillStyle = gold(280, 446); x.fillText('黄金大厦', 1024, 362);
    return done(THREE, c, false);
  }
  /* v21.2: the glass behind one of Golden Mile Complex's terraces, 23 m of it:
     sliding doors and windows in dark aluminium frames between cream piers,
     curtains drawn half across some, a laundry pole out over the terrace in
     others, the concrete above stained. `v` deals a second floor that does not
     match the one above it. */
  function makeGMCGlass(THREE, cnv, v) {
    /* (darker than the first pass: from the street the eye reads this building by its bands — a light parapet over
       the dark recess of each floor — and pale piers and curtains made the recesses as light as the parapets) */
    const W = 1024, H = 136, [c, x] = sized(cnv, W, H), R = rng(91 + v * 17);
    x.fillStyle = '#8e8676'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#6e675a'; x.fillRect(0, 0, W, 10);                      // the slab's shadowed edge over the glass
    const bays = 8, bw = W / bays;
    for (let b = 0; b < bays; b++) {
      const x0 = b * bw + 4, w = bw - 8;
      const gl = x.createLinearGradient(0, 10, 0, H); gl.addColorStop(0, '#2e3a42'); gl.addColorStop(0.5, '#1c252c'); gl.addColorStop(1, '#141a1f');
      x.fillStyle = gl; x.fillRect(x0, 10, w, H - 14);
      // a pale reflection of the morning across the top of the glass
      x.fillStyle = 'rgba(190,214,232,0.14)'; x.fillRect(x0, 10, w, 16);
      if (R() < 0.4) { x.fillStyle = ['#7a6e5c', '#5e6a72', '#6e5a4c', '#8a8070', '#56604e'][(R() * 5) | 0]; x.fillRect(x0 + (R() < 0.5 ? 0 : w * 0.45), 12, w * (0.35 + R() * 0.2), H - 18); }   // a curtain half across, seen through the glass
      x.fillStyle = '#5e5e5a'; for (let k = 1; k < 4; k++) x.fillRect(x0 + k * w / 4 - 1, 10, 3, H - 14);   // the frames
      x.fillRect(x0, 10, w, 3); x.fillRect(x0, H - 6, w, 3);
      if (R() < 0.3) {                                                         // a laundry pole with the washing out
        x.fillStyle = '#b0b0aa'; x.fillRect(x0 + 4, 30, w - 8, 3);
        for (let k = 0; k < 5; k++) { x.fillStyle = ['#f0f0ea', '#4a6a9a', '#c84a3a', '#e8d080', '#6a8a5a'][(R() * 5) | 0]; x.fillRect(x0 + 10 + k * (w - 24) / 5, 33, (w - 30) / 6, 26 + R() * 18); }
      }
    }
    x.globalAlpha = 0.18; for (let i = 0; i < 60; i++) { x.fillStyle = R() < 0.5 ? '#4a4438' : '#6a6252'; x.fillRect(R() * W, 0, 2 + R() * 4, 6 + R() * 16); } x.globalAlpha = 1;   // the stain under each slab edge
    return done(THREE, c, false);
  }
  /* v21.2: a terrace parapet's face, 8 m of it — the weathered cream concrete
     of the real building: a lit coping along the top with its drip line under
     it, the rain's grey streaks running down from that, and a damp band along
     the foot. Without it every parapet was one flat cream stripe. */
  function makeGMCParapet(THREE, cnv) {
    const W = 512, H = 96, [c, x] = sized(cnv, W, H), R = rng(57);
    x.fillStyle = '#d2c8b2'; x.fillRect(0, 0, W, H);
    x.globalAlpha = 0.12; for (let i = 0; i < 900; i++) { x.fillStyle = R() < 0.5 ? '#8a826e' : '#f0e8d6'; x.fillRect(R() * W, R() * H, 1 + R() * 3, 1 + R() * 3); } x.globalAlpha = 1;   // the aggregate
    for (let i = 0; i < 28; i++) {                                             // the streaks
      const sx = R() * W, len = H * (0.3 + R() * 0.7), g = x.createLinearGradient(0, 8, 0, 8 + len);
      g.addColorStop(0, 'rgba(88,80,64,0.45)'); g.addColorStop(1, 'rgba(88,80,64,0)');
      x.fillStyle = g; x.fillRect(sx, 8, 2 + R() * 8, len);
    }
    x.fillStyle = '#eee6d2'; x.fillRect(0, 0, W, 6);                          // the coping, lit from above
    x.fillStyle = 'rgba(64,58,46,0.4)'; x.fillRect(0, 6, W, 3);               // its drip line
    const d = x.createLinearGradient(0, H - 20, 0, H); d.addColorStop(0, 'rgba(80,74,60,0)'); d.addColorStop(1, 'rgba(80,74,60,0.45)');
    x.fillStyle = d; x.fillRect(0, H - 20, W, 20);                             // damp along the foot
    return done(THREE, c, false);
  }

