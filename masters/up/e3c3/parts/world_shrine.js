    /* ======================================================== WORLD B · THE SHRINE
       A medium's shrine in an old shophouse, that night. One bay's roller
       shutter rolled up for the consultations, the other half down with the
       light spilling under it; red lanterns on the five-foot way, couplets on
       the piers, the shrine's name board over both bays. Inside: red quarry
       tiles, a green-glazed dado, a tall red-and-gold altar with Guan Gong in
       its niche and lesser images on its steps, the offering table before it,
       the medium's carved chair (built round his own seated pose) and his
       table with every tool — the talismans, brush and ink, the seal, the
       bell, the command flags, the sword — the assistant's desk and queue
       board, the drum and the gong, the great urn by the door with the joss
       sticks beside it, incense coils turning under the beams, a fan, two
       tubes, and the earth god's red lamp on the floor by the door. Outside, a
       lorong at night: double yellow lines, a sodium lamp, a parked
       motorbike, a joss-paper burner, and across the road a row of shophouses
       with a kopitiam still lit. LIT WITHOUT A LIGHT (v15.1 / v9.4): the
       night preset lights the room, every glow is painted. A pocket at x -250
       (the far plane is 160 m — neither world is ever drawn from the other). */
    const shrG = new THREE.Group(); shrG.position.x = SHR.x; world.add(shrG);
    /* the people are in WORLD coordinates (their paths, the film's marks and
       the hotspots all are), in a group shown only while he is there */
    const shrPeople = new THREE.Group(); world.add(shrPeople); shrPeople.visible = false;
    const SB = { x0: -4.5, x1: 4.5, z0: -10.0, z1: 0.0, H: 3.4 };   // the room's inner faces, local
    const LX = (lx) => SHR.x + lx;                                   // local x → world x
    const _sv = new THREE.Vector3();
    const shrLife = { smokes: [], fans: [], coils: [], flames: [], lanterns: [] };
    let bigUrn = null, urnLit = false, talLaid = null, swordG = null, bellG = null, medStanding = false;
    const matQuarry = new THREE.MeshStandardMaterial({ map: tex(makeQuarryTiles(THREE, cnv)), roughness: 0.6 });
    matQuarry.map.repeat.set(9 / 1.2, 10 / 1.2);
    const matPaintB = new THREE.MeshStandardMaterial({ color: 0xe6d9bf, roughness: 0.93 });
    const matBeam   = new THREE.MeshStandardMaterial({ color: 0x5a1a12, roughness: 0.7 });
    const matBoards = new THREE.MeshBasicMaterial({ map: tex(makeCeilBoards(THREE, cnv)), color: 0x9a8670 });   // painted: the tubes light it
    matBoards.map.repeat.set(3, 4);
    const matLacq   = new THREE.MeshStandardMaterial({ color: 0x86140c, roughness: 0.32 });
    const matLacqIn = new THREE.MeshStandardMaterial({ color: 0x5c0c08, roughness: 0.5 });
    const matBronze = new THREE.MeshStandardMaterial({ color: 0x7a5a2c, roughness: 0.4, metalness: 0.65 });
    const matBronzeD = new THREE.MeshStandardMaterial({ color: 0x7a5a2c, roughness: 0.4, metalness: 0.65, side: THREE.DoubleSide });   // an open bowl, seen inside
    const matStone  = new THREE.MeshStandardMaterial({ color: 0x8a857a, roughness: 0.88 });
    const matSand   = new THREE.MeshStandardMaterial({ color: 0xb8a888, roughness: 1.0 });
    const matYellow = new THREE.MeshStandardMaterial({ color: 0xe8c040, roughness: 0.8 });
    const matInk    = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.35 });
    const matTubeB  = new THREE.MeshBasicMaterial({ color: 0xf2f6ff });
    const matRedLamp = new THREE.MeshBasicMaterial({ color: 0xff3018 });
    const matEmber  = new THREE.MeshBasicMaterial({ color: 0xff7a28 });
    /* v21.1: the lorong runs on past every frame an ending holds (GF-1, VB-5, VC-1): the road, its lines and both
       kerbs 180 m long, the far row of shophouses 96 m, and the fog takes them — they stopped at ±30 and ±24 in plain
       sight, and three endings held their last pictures on those ends */
    const ROAD_L = 180;
    const matFfw    = new THREE.MeshStandardMaterial({ map: tex(makePeranakanTiles(THREE, cnv)), roughness: 0.55, color: 0xb0aaa0 });
    matFfw.map.repeat.set(24 / 0.4, 2.2 / 0.4);
    const matShutter = texMat(makeShutter(THREE, cnv), { roughness: 0.6, metalness: 0.3 });
    matShutter.map.repeat.set(4, 2.2);
    const matKerb   = new THREE.MeshStandardMaterial({ color: 0x77736c, roughness: 0.9 });
    const matSmoke  = new THREE.MeshBasicMaterial({ map: tex(makeGlowTex(THREE, cnv, [210, 206, 200])), transparent: true, depthWrite: false, opacity: 0.3, fog: true });
    const glowRed   = tex(makeGlowTex(THREE, cnv, [255, 70, 40]));
    const glowSod   = tex(makeGlowTex(THREE, cnv, [255, 150, 60]));
    const glowWarm  = tex(makeGlowTex(THREE, cnv, [255, 214, 160]));
    const addGlow = (t, op) => new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const addGlowF = (t, op) => { const m = addGlow(t, op); m.fog = true; return m; };   // v21.8: one the night's fog takes, for the street's far lamps
    const bwall = (w, h, d, x, y, z, mat) => { const m = box(w, h, d, x, y, z, mat, shrG, false); walls.push(m); return m; };

    /* ---- THE NIGHT OVER THE LORONG. The engine's sky — its dome, its stars,
       its moon — is centred on the world's origin, and this pocket stands
       250 m off it: past the 160 m far plane from every star but a few low in
       the +x, so ending D looked up "at the night" into a sky with nothing in
       it (photographed on a phone). The shrine has its own, the engine's way —
       points that keep their size at any distance, a few bright among a
       dusting, a fifth of them warm — on a dome 100 m round the pocket, never
       fogged (the night's fog would take them at that distance), hidden by the
       room's ceiling and the facades wherever a roof would, and shown only
       while he is here (worldB) */
    const shrStars = new THREE.Group(); shrG.add(shrStars); shrStars.visible = false;
    /* v21.1: the stars a scene can ask more of — ending D looks up at the night, and its `stars` daylight drove the
       ENGINE's dome, which from the shrine is past the far plane: nothing in the sky ever changed (the v21.1 review) */
    const starMats = [];
    function starsK(k) {
      k = THREE.MathUtils.clamp(k, 0, 1);
      for (const s of starMats) { s.m.opacity = Math.min(1, s.op * (1 + 0.35 * k)); s.m.size = s.size * (1 + 0.55 * k); }
    }
    {
      const dot = tex(makeGlowTex(THREE, cnv, [255, 255, 255]));
      let sd = 2021019;
      const rnd = () => ((sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296);
      const layer = (n, size, l0, l1, op) => {
        const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) {
          const el = Math.asin(0.12 + rnd() * 0.87), az = rnd() * Math.PI * 2, cr = Math.cos(el) * 100;
          pos[i * 3] = Math.cos(az) * cr; pos[i * 3 + 1] = Math.sin(el) * 100; pos[i * 3 + 2] = Math.sin(az) * cr;
          const l = l0 + rnd() * (l1 - l0), warm = rnd() < 0.22;
          col[i * 3] = l * (warm ? 1.0 : 0.86); col[i * 3 + 1] = l * 0.9; col[i * 3 + 2] = l * (warm ? 0.76 : 1.0);
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dot, size, sizeAttenuation: false, vertexColors: true,
          transparent: true, opacity: op, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
        pts.renderOrder = -900; shrStars.add(pts);
        starMats.push({ m: pts.material, op, size });
      };
      layer(700, 2.0, 0.22, 0.6, 0.85);
      layer(110, 3.6, 0.6, 1.0, 1.0);
    }

    /* ---- the room's shell */
    { const f = new THREE.Mesh(new THREE.PlaneGeometry(9, 10), matQuarry);
      f.rotation.x = -Math.PI / 2; f.position.set(0, 0, -5); f.receiveShadow = true; shrG.add(f); }
    { const c = new THREE.Mesh(new THREE.PlaneGeometry(9, 10), matBoards);
      c.rotation.x = Math.PI / 2; c.position.set(0, SB.H, -5); shrG.add(c); }
    for (const z of [-2.2, -4.6, -7.0, -9.86]) box(9, 0.2, 0.16, 0, SB.H - 0.1, z, matBeam, shrG, false);    // the beams (the last on the back wall: at −9.2 it ran through the altar's canopy and hid the top of its plaque)
    bwall(9.4, SB.H, 0.2, 0, SB.H / 2, SB.z0 - 0.1, matPaintB);                                              // back
    bwall(0.2, SB.H, 10.2, SB.x0 - 0.1, SB.H / 2, -5.0, matPaintB);                                          // left
    bwall(0.2, SB.H, 10.2, SB.x1 + 0.1, SB.H / 2, -5.0, matPaintB);                                          // right
    // the dado: green glazed tiles to the shoulder, a rail over them (the left, right and back walls)
    { const dt = tex(makeDadoTiles(THREE, cnv));
      const dm = (len) => { const t = dt.clone(); t.needsUpdate = true; madeTex.push(t); t.repeat.set(len / 1.2, 1.25 / 1.2); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.35 }); };
      plane(10, 1.25, dm(10), SB.x0 + 0.004, 0.625, -5.0, Math.PI / 2, shrG);
      plane(10, 1.25, dm(10), SB.x1 - 0.004, 0.625, -5.0, -Math.PI / 2, shrG);
      for (const [x, w] of [[-3.05, 2.9], [3.05, 2.9]]) plane(w, 1.25, dm(w), x, 0.625, SB.z0 + 0.004, 0, shrG);
      box(0.03, 0.05, 10, SB.x0 + 0.015, 1.27, -5.0, matWoodL, shrG, false);
      box(0.03, 0.05, 10, SB.x1 - 0.015, 1.27, -5.0, matWoodL, shrG, false); }
    // the front: three piers, a transom over both bays
    for (const [x, w] of [[-4.375, 0.25], [0, 0.5], [4.375, 0.25]]) bwall(w, SB.H, 0.25, x, SB.H / 2, -0.125, matPaintB);
    box(9, SB.H - 2.7, 0.25, 0, (SB.H + 2.7) / 2, -0.125, matPaintB, shrG, false);
    // the entrance bay (left): its shutter rolled up into the box over it, a folding grille pushed back
    box(4.0, 0.16, 0.22, -2.25, 2.62, -0.04, matBoxSteel, shrG, false);
    box(4.0, 0.05, 0.05, -2.25, 2.53, 0.02, matBoxSteel, shrG, false);
    for (let i = 0; i < 7; i++) box(0.018, 2.5, 0.018, -4.18 + i * 0.05, 1.25, -0.06 - (i % 2) * 0.03, matSteel, shrG, false);
    for (const y of [0.3, 1.25, 2.2]) box(0.34, 0.018, 0.05, -4.03, y, -0.07, matSteel, shrG, false);
    // the other bay: half down, the light under it; a blocker below the slats
    { const sh = plane(4.0, 1.55, matShutter, 2.25, 1.925, 0.004, 0, shrG); sh.material.side = THREE.DoubleSide;
      box(4.0, 0.06, 0.06, 2.25, 1.15, 0.01, matSteel, shrG, false);
      box(4.0, 0.16, 0.22, 2.25, 2.62, -0.04, matBoxSteel, shrG, false);
      bwall(4.0, 1.2, 0.2, 2.25, 0.6, -0.1, matProxy).visible = false;
      const spill = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.4), addGlow(glowWarm, 0.22));
      spill.rotation.x = -Math.PI / 2; spill.position.set(2.25, 0.012, 0.55); shrG.add(spill); }

    /* v21.8: the street's lamps ([x, z, arm]: our side's poles on the kerb line, the far side's in the planting
       strip, arms out over the road), and the two shops still open across it */
    const STREET_LAMPS = [[6.4, 2.5, 1], [-26.0, 2.5, 1], [37.0, 2.5, 1], [-11.0, 15.55, -1], [19.0, 15.55, -1], [-42.0, 15.55, -1], [49.0, 15.55, -1]];
    const KOPI = { x: -15, z: 17.1, y: 0.15 };            // the kopitiam's tables, on the far five-foot way (z 16.0 … 18.0, 0.15 up)
    const MART = { x: 9.1 };                              // the minimart, open all night
    /* ---- v21.8 · THE STREET, BUILT. Chad: "The medium scene, the background row of shops, look too basic and
       sparse. You need to drastically improve it, and add some trees too. Make it look like a real Singapore street
       behind." It was four painted 24 m sheets and a black parapet. It is a street now:
         - across the road a row of shophouses the length of the lorong, each one BUILT: square piers carrying the
           upper floors over a tiled five-foot way, a signboard on every fascia, roller shutters down for the night
           and two shops still open (the kopitiam, warm, and a 24-hour minimart, cool); French windows above, most
           with their louvred shutters shut, some on a lit room, a curtain lit from behind, a tube; pilasters, floor
           bands and cornices, an Art Deco parapet with its year on some, Peranakan balustrades and fanlights on
           others, a pan-tiled roof behind the rest; air-conditioners on the walls, laundry out on bamboo poles, a
           pawnshop's and a medical hall's blade signs;
         - a planting strip along the far kerb with rain trees in it, a drain, cars parked at the kerb, street lamps
           both sides every thirty metres;
         - our own row runs on past the shrine's neighbours the same way, and its upper floors stand over the shrine;
         - HDB blocks over the roofs, their corridor lights on.
       LIT WITHOUT A LIGHT (v15.1 / v9.4) — per pixel now: one small shader (nightMat) paints the night onto every
       built face, a little moonlight and the sodium lamps and the two open shops as pools of light on the faces
       that look toward them, so a facade is bright under its lamp and dark between, and the scene's light count
       never changes. Everything is merged into a handful of batches (one draw a material); nothing casts a shadow
       and nothing is a blocker — the shrine's bounds stop him on the five-foot way (maxZ 2.0). */
    function buildStreet() {
      const rS = rng(2108);
      /* ---- the painted lights, in WORLD space (the shader works there): a pool each, falling off as the square of
         1 + (d/r)² — tight enough that between two lamps thirty metres apart the facade goes dark, which is what a
         street at night is (the first build's 1/(1 + (d/r)²) lit the whole row like a stage at dusk, photographed) */
      const SLP = [], SLC = [];
      const light = (x, y, z, hex, k, r) => { SLP.push(new THREE.Vector4(LX(x), y, z, r)); SLC.push(new THREE.Color(hex).multiplyScalar(k)); };
      for (const [x, z, arm] of STREET_LAMPS) light(x, 6.1, z + arm * 1.55, 0xffa860, 2.1, 4.6);
      light(KOPI.x, 2.6, 18.9, 0xffe2b8, 2.4, 3.0);
      light(MART.x, 2.6, 18.9, 0xdcecff, 2.2, 3.0);
      /* every built face: its paint (the vertex colour, times its map), lit by the night above. A material's program
         is keyed on its onBeforeCompile SOURCE, the same text for both variants here — so each its own key (e3c1's
         templeMats law) */
      function nightMat(map, grime) {
        const m = new THREE.MeshBasicMaterial({ vertexColors: true, map: map || null });
        m.customProgramCacheKey = () => 'e3night' + (grime ? 'G' : '');
        m.onBeforeCompile = sh => {
          const NL = SLP.length;
          sh.uniforms.uSLP = { value: SLP }; sh.uniforms.uSLC = { value: SLC };
          sh.vertexShader = sh.vertexShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vSP; varying vec3 vSN;')
            .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSP = (modelMatrix * vec4(transformed, 1.0)).xyz; vSN = mat3(modelMatrix) * normal;');
          sh.fragmentShader = sh.fragmentShader
            .replace('#include <common>', `#include <common>
varying vec3 vSP; varying vec3 vSN;
uniform vec4 uSLP[${NL}]; uniform vec3 uSLC[${NL}];
float nh21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float nvn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(nh21(i), nh21(i + vec2(1.0, 0.0)), f.x), mix(nh21(i + vec2(0.0, 1.0)), nh21(i + vec2(1.0, 1.0)), f.x), f.y); }`)
            .replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 n = normalize(vSN);
  vec3 L = vec3(0.045, 0.052, 0.075) + vec3(0.035, 0.04, 0.06) * max(n.y, 0.0);
  for (int i = 0; i < ${NL}; i++) {
    vec3 d = uSLP[i].xyz - vSP; float r2 = dot(d, d);
    float w = clamp((dot(n, d) * inversesqrt(r2) + 0.2) / 1.2, 0.0, 1.0), a = 1.0 + r2 / (uSLP[i].w * uSLP[i].w);
    L += uSLC[i] * w / (a * a);
  }
  ${grime ? 'diffuseColor.rgb *= 0.74 + 0.3 * nvn(vec2(vSP.x * 2.1, vSP.y * 0.3)) + 0.08 * nvn(vSP.xz * 9.0 + vSP.y * 5.0);' : ''}
  diffuseColor.rgb *= L; }`);
        };
        owned.push({ dispose: () => m.dispose() });
        return m;
      }
      /* what makes its own light: a lit room, a lightbox, a shop's inside under its tubes */
      const unlitMat = (map, o = {}) => { const m = new THREE.MeshBasicMaterial({ vertexColors: true, map: map || null, ...o }); owned.push({ dispose: () => m.dispose() }); return m; };

      /* ---- the batches. Every piece is posed in its UNIT's own frame (x across it, y up, z into the building, the
         street at −z), and the frame puts it in the lorong: the far row as it is, our row turned round */
      const FR = new THREE.Matrix4(), _M = new THREE.Matrix4(), _L = new THREE.Matrix4(), _NM = new THREE.Matrix3(),
            _Q = new THREE.Quaternion(), _E = new THREE.Euler(0, 0, 0, 'YXZ'), _V = new THREE.Vector3(), _S1 = new THREE.Vector3(1, 1, 1), _c = new THREE.Color();
      const setFrame = (xc, zf, flip) => { FR.makeRotationY(flip ? Math.PI : 0).setPosition(xc, 0, zf); };
      const ident = () => FR.identity();
      function batch() {
        const P = [], N = [], C = [], U = [], I = [];
        const B = {
          /* `cell` maps the geometry's own UVs into a rectangle of an atlas, `uv` scales them, and with neither they
             are the face's position in metres (÷ `ws`), picked by the way it faces */
          add(geo, x, y, z, col, o = {}) {
            _E.set(o.rx || 0, o.ry || 0, 0, 'YXZ'); _Q.setFromEuler(_E);
            _L.compose(_V.set(x, y, z), _Q, _S1); _M.multiplyMatrices(FR, _L); _NM.getNormalMatrix(_M);
            _c.set(col); const k = o.k || 1;
            const pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv, base = P.length / 3, ws = o.ws || 1;
            for (let i = 0; i < pa.count; i++) {
              _V.fromBufferAttribute(pa, i).applyMatrix4(_M); const px = _V.x, py = _V.y, pz = _V.z; P.push(px, py, pz);
              _V.fromBufferAttribute(na, i).applyMatrix3(_NM).normalize(); N.push(_V.x, _V.y, _V.z);
              C.push(_c.r * k, _c.g * k, _c.b * k);
              if (o.cell) { const q = o.cell; U.push(q[0] + ua.getX(i) * (q[2] - q[0]), q[1] + ua.getY(i) * (q[3] - q[1])); }
              else if (o.uv) U.push(ua.getX(i) * o.uv[0], ua.getY(i) * o.uv[1]);
              else {
                const ax = Math.abs(_V.x), ay = Math.abs(_V.y), az = Math.abs(_V.z);
                if (ay >= ax && ay >= az) U.push(px / ws, pz / ws); else if (ax >= az) U.push(pz / ws, py / ws); else U.push(px / ws, py / ws);
              }
            }
            if (geo.index) for (let i = 0; i < geo.index.count; i++) I.push(base + geo.index.getX(i));
            else for (let i = 0; i < pa.count; i++) I.push(base + i);
            geo.dispose();
            return B;
          },
          box(w, h, d, x, y, z, col, o) { return B.add(new THREE.BoxGeometry(w, h, d), x, y, z, col, o); },
          quad(w, h, x, y, z, col, o) { return B.add(new THREE.PlaneGeometry(w, h), x, y, z, col, o); },
          build(mat) {
            if (!I.length) return null;
            const g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
            g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
            g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
            g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
            g.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
            g.computeBoundingSphere();
            const m = new THREE.Mesh(g, mat); m.castShadow = false; m.receiveShadow = false;
            shrG.add(m); return m;
          },
        };
        return B;
      }
      const winTex = tex(makeStreetWindows(THREE, cnv)), signTex = tex(makeStreetSigns(THREE, cnv)), fanTex = tex(makeFanlight(THREE, cnv)),
            baluTex = tex(makeBalustrade(THREE, cnv)), acTex = tex(makeAcFront(THREE, cnv)), bladeTex = tex(makeBladeSigns(THREE, cnv)),
            roofTex = tex(makePanTiles(THREE, cnv)), vergeTex = tex(makeVerge(THREE, cnv)), hdbTex = tex(makeHdbNight(THREE, cnv)),
            shutTex = tex(makeShutter(THREE, cnv)), ffwTex = tex(makePeranakanTiles(THREE, cnv));
      const bPl = batch(), bWinN = batch(), bWinL = batch(), bSignN = batch(), bSignL = batch(), bFanN = batch(), bFanL = batch(),
            bBalu = batch(), bAC = batch(), bBlade = batch(), bRoof = batch(), bFloor = batch(), bVerge = batch(), bShut = batch(),
            bIn = batch(), bHdb = batch(), bRoad = batch();
      /* the atlases' cells: eight French windows across winTex (128 × 320 each, the window's own proportion), and the
         signboards two across and twelve down signTex (512 × 80) */
      const WCELL = (i) => [i / 8 + 0.002, 0.004, (i + 1) / 8 - 0.002, 0.996];
      const SCELL = (i) => { const cc = i % 2, rr = Math.floor(i / 2); return [cc * 0.5 + 0.003, 1 - (rr + 1) * 80 / 1024 + 0.002, (cc + 1) * 0.5 - 0.003, 1 - rr * 80 / 1024 - 0.002]; };
      const BCELL = (i) => [i * 0.5 + 0.004, 0.004, (i + 1) * 0.5 - 0.004, 0.996];
      const WIN = { shut: 0, ajar: 1, warm: 2, cool: 3, glass: 4, open: 5, curtain: 6, grille: 7 };
      const LIT = new Set([WIN.ajar, WIN.warm, WIN.cool, WIN.curtain]);
      const PAL = [0xa6d4c0, 0xe8b6ba, 0xefd89a, 0xa8c6e4, 0xece0c6, 0xefc4a0, 0xc8b8da, 0x9ccec8, 0xe6e4dc, 0xd4e0a6, 0xf2d0c4, 0xb8dcd8];
      const TRIMS = [0xf6f2e8, 0xfaf7ee, 0xe8dfcc];
      const LOUV = [0x3e6c4c, 0x5c3c28, 0x34526c, 0x7c2c24, 0x4c5c3c, 0x2c5a5a];
      const CLOTH = [0xc8302a, 0x2a5aa8, 0xf0ece0, 0xe8c040, 0x4a8a5a, 0xd87aa0, 0x5a4a8a];
      const pick = (a) => a[(rS() * a.length) | 0];
      /* the signboards: the kopitiam's and the minimart's are their own; the rest are dealt so no two neighbours
         share one; a quarter of them lit (and the clinic's always) */
      let lastSign = -1;
      const dealSign = () => { let s; do { s = 2 + ((rS() * 14) | 0); } while (s === lastSign); lastSign = s; return s; };

      /* ---- ONE SHOPHOUSE, in its own frame. G: the five-foot way's ceiling; F: its depth; fy: its floor */
      let nRoof = 0;
      function shophouse(x0, x1, far, kind) {
        const w = x1 - x0, xc = (x0 + x1) / 2;
        const G = far ? 3.9 : 3.4, F = far ? 2.0 : 2.2, fy = far ? 0.15 : 0;
        setFrame(xc, far ? 16.0 : 2.2, !far);
        const shop = kind === 'kopi' || kind === 'mart', upper = kind === 'upper';
        const roll = rS();
        const nUp = shop ? 2 : roll < 0.16 ? 1 : roll < 0.82 ? 2 : 3;
        const sr = rS(), style = sr < 0.36 ? 'early' : sr < 0.6 ? 'deco' : 'late';
        const wallC = pick(PAL), trim = pick(TRIMS), louv = pick(LOUV);
        const Y1 = G + 0.6, FH = 3.2, T = Y1 + nUp * FH;
        // the upper floors' mass: its sides show where a neighbour is lower, its front is behind the facade
        bPl.box(w - 0.01, T - Y1, 8.6, 0, (Y1 + T) / 2, 0.25 + 4.3, wallC, { k: 0.8 });
        // the facade, floor by floor
        const nw = w > 5.5 ? 3 : 2, A = w - 0.6, slot = A / nw, ww = Math.min(1.05, slot - 0.55);
        for (let f = 0; f < nUp; f++) {
          const y0 = Y1 + f * FH, y1 = y0 + FH, french = style === 'late' && f === 0;
          const wh = style === 'deco' ? 1.75 : 2.05, sill = y0 + (french ? 0.12 : 0.62), top = sill + wh;
          bPl.box(w, sill - y0, 0.25, 0, (y0 + sill) / 2, 0.125, wallC);
          bPl.box(w, y1 - top, 0.25, 0, (top + y1) / 2, 0.125, wallC);
          let xl = -w / 2;
          for (let i = 0; i <= nw; i++) {
            const xr = i < nw ? -A / 2 + slot * (i + 0.5) - ww / 2 : w / 2;
            bPl.box(xr - xl, wh, 0.25, (xl + xr) / 2, sill + wh / 2, 0.125, wallC);
            xl = xr + ww;
          }
          if (f > 0) bPl.box(w, 0.2, 0.14, 0, y0, -0.07, trim);                                   // the floor band
          for (let i = 0; i < nw; i++) {
            const cx = -A / 2 + slot * (i + 0.5), r0 = rS();
            const st = r0 < 0.38 ? WIN.shut : r0 < 0.5 ? WIN.glass : r0 < 0.56 ? WIN.grille : r0 < 0.72 ? WIN.warm
                     : r0 < 0.8 ? WIN.curtain : r0 < 0.89 ? WIN.cool : r0 < 0.93 ? WIN.ajar : WIN.open;
            const lit = LIT.has(st);
            (lit ? bWinL : bWinN).quad(ww, wh, cx, sill + wh / 2, 0.2, st === WIN.shut ? louv : 0xffffff, { ry: Math.PI, cell: WCELL(st) });
            bPl.box(ww + 0.2, 0.07, 0.18, cx, sill - 0.035, -0.07, trim);                           // its sill
            if (style === 'deco') bPl.box(ww + 0.36, 0.06, 0.34, cx, top + 0.1, -0.15, trim);      // a sun fin over it
            else if (style === 'early') bPl.box(ww + 0.26, 0.12, 0.1, cx, top + 0.15, -0.05, trim); // a moulded head
            else {                                                                                  // a fanlight in a moulded arch
              const fr = Math.min(ww / 2, y1 - top - 0.14);
              bPl.add(new THREE.CircleGeometry(fr + 0.07, 14, 0, Math.PI), cx, top + 0.02, -0.004, trim, { ry: Math.PI });
              (lit ? bFanL : bFanN).add(new THREE.CircleGeometry(fr, 14, 0, Math.PI), cx, top + 0.02, -0.008, lit ? 0xffd9a0 : 0xffffff, { ry: Math.PI });
            }
            if (french) {                                                                           // a Peranakan balustrade before the French window
              bBalu.quad(ww + 0.06, 0.62, cx, sill + 0.31, -0.07, 0xffffff, { ry: Math.PI });
              bPl.box(ww + 0.3, 0.06, 0.32, cx, sill - 0.01, -0.16, trim);
            }
            // an air-conditioner hung beside it, now and then; laundry out of it, now and then
            if (rS() < 0.22 && (slot - ww) / 2 > 0.5) {
              const ax = cx + (i % 2 ? -1 : 1) * (ww / 2 + 0.5), ay = sill + 0.45;
              bPl.box(0.8, 0.56, 0.3, ax, ay, -0.16, 0xdcdad2);
              bAC.quad(0.46, 0.46, ax + 0.1, ay, -0.312, 0xffffff, { ry: Math.PI, uv: [1, 1] });
            }
            if (!french && rS() < 0.14) {
              const py = top - 0.18;
              bPl.box(0.035, 0.035, 2.1, cx, py, -1.05, 0x9a8a64);                                  // the bamboo pole
              for (let j = 0, nj = 2 + ((rS() * 3) | 0); j < nj; j++) {
                const gz = -0.45 - j * 0.55, gh = 0.5 + rS() * 0.35, gc = pick(CLOTH);
                bPl.quad(0.46, gh, cx + 0.002, py - gh / 2 - 0.02, gz, gc, { ry: Math.PI / 2 });
                bPl.quad(0.46, gh, cx - 0.002, py - gh / 2 - 0.02, gz, gc, { ry: -Math.PI / 2 });
              }
            }
          }
        }
        // the pilasters at the party walls (each unit carries its half), their capitals, the cornice, and over it a
        // parapet with its year (Art Deco) or the eaves of a pan-tiled roof
        for (const s of [-1, 1]) {
          bPl.box(0.2, T - Y1, 0.12, s * (w / 2 - 0.1), (Y1 + T) / 2, -0.06, trim);
          bPl.box(0.26, 0.2, 0.2, s * (w / 2 - 0.13), T - 0.34, -0.1, trim);
        }
        bPl.box(w, 0.14, 0.3, 0, T - 0.05, -0.1, trim);
        bPl.box(w, 0.3, 0.55, 0, T + 0.15, -0.16, trim);
        if (style === 'deco') {
          bPl.box(w - 0.02, 1.05, 0.22, 0, T + 0.3 + 0.525, 0.0, wallC);
          bPl.box(w * 0.38, 0.5, 0.24, 0, T + 1.35 + 0.25, 0.0, wallC);
          bPl.box(w * 0.2, 0.3, 0.26, 0, T + 1.85 + 0.15, 0.0, wallC);
          bPl.box(w, 0.08, 0.3, 0, T + 1.35, -0.02, trim);
          bSignN.quad(w * 0.34, 0.36, 0, T + 0.86, -0.113, 0xffffff, { ry: Math.PI, cell: SCELL(16 + ((rS() * 3) | 0)) });
        } else {
          const lift = style === 'late' ? 0.5 : 0;
          if (lift) bPl.box(w, 0.5, 0.2, 0, T + 0.3 + 0.25, 0.0, wallC);
          /* v22.2: a whole pitched roof, as episode 3 chapter 4's daylight copy of this street has it (Chad, there: "the
             shophouses with the roof, the roof does not look complete") — the front slope alone stopped in mid-air half-way
             back, open underneath at both ends, so the sky showed through it beside every lower neighbour. Front and back
             slopes to a ridge over the middle of the house, a capping, gables under both ends, a strip of wall under the
             rear eave; every other house 12 mm higher, so two overhangs never share a plane */
          const yb = T + 0.3 + lift + (nRoof++ % 2) * 0.012, z0 = -0.32, z2 = 9.17, zr = (z0 + z2) / 2, rise = 1.75;
          const run = zr - z0, len = Math.hypot(run, rise), ang = Math.atan2(rise, run);
          bRoof.box(w + 0.03, 0.1, len, 0, yb + rise / 2, (z0 + zr) / 2, 0xa05a3e, { rx: -ang, ws: 0.5 });
          bRoof.box(w + 0.03, 0.1, len, 0, yb + rise / 2, (zr + z2) / 2, 0xa05a3e, { rx: ang, ws: 0.5 });
          bRoof.box(w + 0.03, 0.12, 0.26, 0, yb + rise + 0.03, zr, 0x8a4a32, { ws: 0.5 });
          const sl = (z) => yb - 0.02 + rise * (z <= zr ? (z - z0) / run : (z2 - z) / run);
          const gs = new THREE.Shape([new THREE.Vector2(0, T - 0.02), new THREE.Vector2(8.85, T - 0.02), new THREE.Vector2(8.85, sl(8.85)),
                                      new THREE.Vector2(zr, sl(zr)), new THREE.Vector2(0, sl(0))]);
          for (const s of [-1, 1]) bPl.add(new THREE.ExtrudeGeometry(gs, { depth: 0.12, bevelEnabled: false }), s > 0 ? w / 2 - 0.02 : -w / 2 + 0.14, 0, 0, wallC, { ry: -Math.PI / 2, k: 0.8 });
          bPl.box(w - 0.04, sl(8.85) - T + 0.02, 0.2, 0, (T + sl(8.85)) / 2, 8.75, wallC, { k: 0.8 });
        }
        if (upper) return;
        /* the ground floor: the fascia beam over the way with its signboard, the way's ceiling (a tube on in some),
           and at the back the shop — its shutter down, or open on a lit inside */
        bPl.box(w, Y1 - G, 0.45, 0, (G + Y1) / 2, 0.225, wallC, { k: 0.92 });
        const sg = kind === 'kopi' ? 0 : kind === 'mart' ? 1 : dealSign(), sLit = sg < 2 || sg === 12 || rS() < 0.26;
        (sLit ? bSignL : bSignN).quad(w - 0.75, 0.5, 0, (G + Y1) / 2, -0.006, sLit ? 0xffffff : 0xffffff, { ry: Math.PI, cell: SCELL(sg), k: sLit ? 0.92 : 1 });
        bPl.quad(w, F, 0, G - 0.01, F / 2, 0x5c544a, { rx: Math.PI / 2 });   // (v22.2: 1 cm under the fascia's underside — in its plane the two flickered)
        if (shop || rS() < 0.3) {
          bIn.box(1.2, 0.05, 0.08, 0, G - 0.05, F * 0.45, 0xffffff, { k: shop ? 1.3 : 1.1 });
          if (far && !shop) light(xc, G - 0.25, 16.0 + F * 0.45, 0xe4eeff, 1.3, 1.5);   // its light on the way (the facade over it faces away)
        }
        if (sg === 10 || sg === 3) {                                                                 // the pawnshop's and the medical hall's blade signs
          const bx = -w / 2 + 0.3, by = Y1 + 1.3;
          bPl.box(0.1, 1.95, 0.72, bx, by, -0.42, 0x2a2420);
          for (const s of [-1, 1]) bBlade.quad(0.62, 1.82, bx + s * 0.052, by, -0.42, 0xffffff, { ry: s * Math.PI / 2, cell: BCELL(sg === 10 ? 0 : 1) });
        }
        const sw = w - 0.9;
        if (!shop) {
          bShut.quad(sw, 3.0, 0, fy + 1.5, F - 0.02, 0xd8dadc, { ry: Math.PI });
          bPl.box(sw + 0.1, 0.3, 0.32, 0, fy + 3.15, F - 0.16, 0x4a4e54);                               // the roller box
          bPl.box(w, G - fy - 3.3, 0.2, 0, (fy + 3.3 + G) / 2, F + 0.1, wallC, { k: 0.85 });
          for (const s of [-1, 1]) bPl.box(0.45, 3.3, 0.2, s * (w / 2 - 0.225), fy + 1.65, F + 0.1, wallC, { k: 0.85 });
          if (rS() < 0.5) {                                                                          // a pot plant by the pier
            const px = (rS() < 0.5 ? -1 : 1) * (w / 2 - 0.55);
            bPl.add(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 8), px, fy + 0.18, 0.75, 0x8a5a3a);
            bPl.add(new THREE.IcosahedronGeometry(0.32, 1), px, fy + 0.6, 0.75, 0x35552c);
          }
          return;
        }
        // an open shop: its jambs and the wall over the opening, and inside, lit by its own tubes (drawn unlit)
        const oh = 3.1, D = 6.0, warm = kind === 'kopi';
        bPl.box(w, G - fy - oh, 0.2, 0, (fy + oh + G) / 2, F + 0.1, wallC, { k: 0.85 });
        for (const s of [-1, 1]) bPl.box(0.45, oh, 0.2, s * (w / 2 - 0.225), fy + oh / 2, F + 0.1, wallC, { k: 0.85 });
        const wallIn = warm ? 0xe8d4b0 : 0xe6eef4, floorIn = warm ? 0xbca88c : 0xd4d8da, ceilIn = warm ? 0xf0e2c8 : 0xf4f6f8;
        bIn.quad(sw, D, 0, fy + 0.002, F + D / 2, floorIn, { rx: -Math.PI / 2, k: 0.48 });
        // (v22.3: 1 cm in from the jambs' inner faces and 1 cm under the lintel — in their planes, facing the same way, the
        // two flickered across the road; found in episode 3 chapter 4's copy of this street)
        bIn.quad(sw, D, 0, fy + oh - 0.01, F + D / 2, ceilIn, { rx: Math.PI / 2, k: 0.4 });
        bIn.quad(D, oh, -sw / 2 + 0.01, fy + oh / 2, F + D / 2, wallIn, { ry: Math.PI / 2, k: 0.5 });
        bIn.quad(D, oh, sw / 2 - 0.01, fy + oh / 2, F + D / 2, wallIn, { ry: -Math.PI / 2, k: 0.5 });
        for (const z of [1.2, 3.2, 5.0]) for (const x of [-sw / 4, sw / 4]) bIn.box(1.2, 0.05, 0.08, x, fy + oh - 0.04, F + z, 0xffffff, { k: 1.4 });
        // its back wall: the stall and its menu, or the shelves
        const back = new THREE.Mesh(new THREE.PlaneGeometry(sw, oh), unlitMat(tex(warm ? makeKopiBack(THREE, cnv) : makeMartBack(THREE, cnv)), { vertexColors: false, color: warm ? 0xd8d0c0 : 0xd8dce0 }));
        back.applyMatrix4(_M.multiplyMatrices(FR, _L.compose(_V.set(0, fy + oh / 2, F + D), _Q.setFromEuler(_E.set(0, Math.PI, 0)), _S1)));
        shrG.add(back);
        if (warm) {
          bIn.box(sw * 0.7, 1.05, 0.6, 0, fy + 0.525, F + D - 0.55, 0x6a3a1e, { k: 0.6 });         // the drinks stall's counter
          for (const x of [-1.3, 1.3]) {                                                            // two tables inside, marble on iron
            bIn.box(0.8, 0.04, 0.8, x, fy + 0.75, F + 2.6, 0xe8e4dc, { k: 0.85 });
            bIn.box(0.06, 0.72, 0.06, x, fy + 0.37, F + 2.6, 0x2a2420, { k: 0.7 });
          }
          bIn.box(0.7, 1.8, 0.55, sw / 2 - 0.5, fy + 0.9, F + D - 0.6, 0xd8ecff, { k: 1.05 });      // a drinks fridge
        } else {
          for (const x of [-1.4, 0, 1.4]) {                                                         // three gondolas of goods
            bIn.box(0.55, 1.6, 3.2, x, fy + 0.8, F + 3.3, 0xc8ccd0, { k: 0.75 });
            for (let k = 0; k < 4; k++) bIn.box(0.57, 0.2, 3.1, x, fy + 0.35 + k * 0.38, F + 3.3, pick([0xc8302a, 0x2a6ac8, 0xe8c040, 0x3a9a5a, 0xe87a2a]), { k: 0.8 });
          }
          bIn.box(1.4, 1.0, 0.6, -sw / 2 + 0.9, fy + 0.5, F + 0.9, 0x8a8e92, { k: 0.8 });           // the counter by the door
          bSignL.quad(1.0, 0.18, -sw / 2 + 0.9, fy + 2.7, F + 0.3, 0xffffff, { ry: Math.PI, cell: SCELL(1) });
        }
      }

      /* ---- the rows. Units of 4.4–6.2 m (a shophouse's own range), dealt from one seed; the kopitiam and the
         minimart where the endings look for them */
      const fill = (a, b) => {
        const L = b - a, n = Math.max(1, Math.round(L / 5.25)), ws = []; let s = 0;
        for (let i = 0; i < n; i++) { const v = 0.84 + rS() * 0.34; ws.push(v); s += v; }
        const out = []; let x = a; for (const v of ws) { const w = L * v / s; out.push([x, x + w]); x += w; } return out;
      };
      const farRow = [...fill(-74, -18.2), [-18.2, -11.8, 'kopi'], ...fill(-11.8, 6.5), [6.5, 11.7, 'mart'], ...fill(11.7, 74)];
      const ourRow = [...fill(-72, -12.3), [-12.3, -4.5, 'upper'], [-4.5, 4.5, 'upper'], [4.5, 12.3, 'upper'], ...fill(12.3, 72)];
      for (const [x0, x1, kind] of farRow) shophouse(x0, x1, true, kind);
      for (const [x0, x1, kind] of ourRow) shophouse(x0, x1, false, kind);
      ident();
      // the piers, once at every unit's edge: the far row's on its way's front, ours on the line of the shrine's own
      const edges = (row) => [...new Set(row.flatMap(([a, b]) => [a, b]).map(v => +v.toFixed(3)))];
      for (const x of edges(farRow)) {
        bPl.box(0.45, 3.9 - 0.15, 0.45, x, 0.15 + 3.75 / 2, 16.225, 0xf2eee4);
        bPl.box(0.56, 0.32, 0.56, x, 0.15 + 0.16, 16.225, 0xe2dccc);
      }
      for (const x of edges(ourRow)) {
        if (Math.abs(x) < 12.6) continue;                                                           // the shrine's own row has its pillars
        bPl.box(0.4, 3.4, 0.4, x, 1.7, 2.0, 0xe6d9bf);
        bPl.box(0.5, 0.3, 0.5, x, 0.15, 2.0, 0xd6c9af);
      }
      // the far five-foot way (a step up off the verge), the verge's grass, our way's tiles on past the end walls
      bFloor.box(148, 0.15, 2.0, 0, 0.075, 17.0, 0xb0aaa0, { ws: 0.4 });
      bVerge.box(180, 0.1, 0.86, 0, 0.05, 15.57, 0xffffff, { ws: 1.5 });
      /* the road itself (v21.8: it was lit by the room's light and read as one flat black; now the lamps lay their pools
         on it as on the facades) */
      bRoad.quad(ROAD_L, 12, 0, -0.03, 8.66, 0xffffff, { rx: -Math.PI / 2, ws: 6, k: 2.4 });   // (the asphalt sheet is near black: ×2.4, so a lamp's pool reads on it)
      for (const s of [-1, 1]) bFloor.quad(59.7, 2.2, s * 42.15, 0.003, 1.1, 0xb0aaa0, { rx: -Math.PI / 2, ws: 0.4 });

      /* ---- HDB blocks over the roofs: dark, their corridor lights on, a few windows lit, and the fog has them */
      for (const [x, z, w, h] of [[-50, 52, 36, 46], [-12, 60, 32, 54], [24, 50, 34, 40], [52, 58, 30, 50]]) {
        bHdb.box(w, h, 12, x, h / 2, z, 0xffffff, { uv: [w / 24, h / 44.8] });
        bPl.box(6, 3.2, 5, x - w * 0.22, h + 1.6, z, 0x30333c);                                     // the lift motor room
        bPl.add(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 10), x + w * 0.25, h + 1.1, z, 0x30333c);  // and a water tank
      }

      // the batches, built
      bPl.build(nightMat(null, true));
      bWinN.build(nightMat(winTex, false));
      bWinL.build(unlitMat(winTex));
      bSignN.build(nightMat(signTex, false));
      bSignL.build(unlitMat(signTex));
      bFanN.build(nightMat(fanTex, false));
      bFanL.build(unlitMat(fanTex));
      bBalu.build(nightMat(baluTex, false));
      bAC.build(nightMat(acTex, false));
      bBlade.build(unlitMat(bladeTex));
      bRoof.build(nightMat(roofTex, true));
      bFloor.build(nightMat(ffwTex, true));
      bVerge.build(nightMat(vergeTex, false));
      bShut.build(nightMat(shutTex, true));
      bIn.build(unlitMat(null));
      bHdb.build(unlitMat(hdbTex));
      bRoad.build(nightMat(tex(makeAsphalt(THREE, cnv)), false));

      /* ---- the far kerb and its drain, the rain trees in the planting strip, the cars at the kerb */
      { const dm = new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.96 }); owned.push({ dispose: () => dm.dispose() });
        const d = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_L, 0.32), dm); d.rotation.x = -Math.PI / 2; d.position.set(0, -0.02, 14.82); shrG.add(d); }
      box(ROAD_L, 0.22, 0.16, 0, 0.05, 15.06, matKerb, shrG, false);      // (2 Jan 2027: its foot six centimetres into the road: it stood on nothing, and a hair of sky shone under it in the whole width of the picture)
      if (plantTrees) treeStands.push(plantTrees(shrG, [-60, -47, -34.5, -22, -5.5, 4.5, 15.5, 27, 39, 55, 66]
        .map((x, i) => ({ x, y: 0.1, z: 15.55, h: 7.4 + (i % 3) * 0.9 })), { seed: 81, tint: 0x7a8476, lowKeep: 0.65 }));
      parseOnce('cars').then(gl => {
        if (!alive) return;
        gl.scene.updateMatrixWorld(true);
        const bodies = []; gl.scene.traverse(o => { if (o.isMesh) bodies.push(o); });
        [-36.5, -27.5, 2.5, 23.5, 33.0].forEach((x, i) => {
          const src = bodies[i % bodies.length]; if (!src) return;
          const geo = src.geometry.clone(); geo.applyMatrix4(src.matrixWorld); geo.computeBoundingBox();
          let bb = geo.boundingBox;
          if (bb.max.z - bb.min.z > bb.max.x - bb.min.x) { geo.rotateY(Math.PI / 2); geo.computeBoundingBox(); bb = geo.boundingBox; }
          const s = 4.3 / (bb.max.x - bb.min.x);
          geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); geo.scale(s, s, s);
          geo.computeBoundingBox();
          const wd = geo.boundingBox.max.z - geo.boundingBox.min.z;
          const car = new THREE.Mesh(geo, src.material);
          car.position.set(x, -0.02, 14.6 - wd / 2); car.rotation.y = i % 2 ? Math.PI : 0;
          car.castShadow = false; car.receiveShadow = false;
          shrG.add(car);
        });
      }).catch(e => { if (ctx.loadFail) ctx.loadFail('cars', e); else console.warn('e3c3: the parked cars did not load', e); });
    }

    /* ---- the five-foot way and the lorong */
    { const f = new THREE.Mesh(new THREE.PlaneGeometry(24, 2.2), matFfw);
      f.rotation.x = -Math.PI / 2; f.position.set(0, 0.002, 1.1); f.receiveShadow = true; shrG.add(f);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(24, 2.2), matBoards);
      c.rotation.x = Math.PI / 2; c.position.set(0, SB.H, 1.1); shrG.add(c);
      box(24, 0.32, 0.3, 0, SB.H - 0.16, 2.2, matPaintB, shrG, false);                         // the beam over the street edge
      for (const x of [-9, -4.5, 0, 4.5, 9]) { const p = box(0.36, SB.H - 0.3, 0.36, x, (SB.H - 0.3) / 2, 2.02, matPaintB, shrG, false); solids.push(p); }
      // the neighbours on both sides: shut for the night
      for (const s of [-1, 1]) {
        const sh = plane(7.4, 2.7, matShutter, s * 8.2, 1.35, 0.0, 0, shrG); sh.material.side = THREE.DoubleSide;
        bwall(7.4, 2.7, 0.2, s * 8.2, 1.35, -0.1, matProxy).visible = false;   // (a drawn shutter stopped nobody: past it there is no floor at all)
        box(7.5, SB.H - 2.7, 0.25, s * 8.25, (SB.H + 2.7) / 2, -0.125, matPaintB, shrG, false);
        box(7.4, 0.12, 0.2, s * 8.2, 2.62, 0.05, matBoxSteel, shrG, false);
      }
      // the way along is blocked past the neighbours (crates and a parked bicycle at the ends)
      for (const s of [-1, 1]) {
        bwall(0.3, 2.0, 2.2, s * 7.6, 1.0, 1.1, matProxy).visible = false;
        for (let i = 0; i < 3; i++) box(0.55, 0.4, 0.45, s * (7.8 + (i % 2) * 0.1), 0.2 + i * 0.4, 0.45 + i * 0.2, i % 2 ? matWood : matWoodL, shrG);
        /* v21.1: and a wall says so — past the crates the way's tiles and ceiling stopped at ±12 in a black void 4.8 m
           off, behind a wall nobody could see (GF-1): a plastered end wall, the neighbour's bay walled off, a
           grille and a pipe on it, where the invisible one stands */
        box(0.24, SB.H, 2.2, s * 8.2, SB.H / 2, 1.1, matPaintB, shrG);
        box(0.02, 0.7, 0.9, s * 8.07, 2.3, 0.9, matSteel, shrG, false);
        cyl(0.05, 0.05, SB.H, s * 8.03, SB.H / 2, 1.95, matSteel, 8, shrG);
      }
      /* and where our row's way ENDS, at ±12, a plastered end the height of the way (seen from the road, never
         from inside it): the tiles, the ceiling and the beam stopped there on nothing */
      for (const s of [-1, 1]) box(0.3, SB.H + 0.3, 2.6, s * 12.15, (SB.H + 0.3) / 2, 1.0, matPaintB, shrG, false);
      // the kerb, the drain, the double yellow lines, the road
      box(ROAD_L, 0.20, 0.14, 0, 0.04, 2.27, matKerb, shrG, false);
      { const d = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_L, 0.32), matInk); d.rotation.x = -Math.PI / 2; d.position.set(0, -0.02, 2.5); shrG.add(d); }
      const yel = new THREE.MeshBasicMaterial({ color: 0xc8a020 });
      for (const z of [2.8, 2.92]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_L, 0.06), yel); l.rotation.x = -Math.PI / 2; l.position.set(0, -0.025, z); shrG.add(l); }
      { const l = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_L, 0.1), new THREE.MeshBasicMaterial({ color: 0x9a9a92 })); l.rotation.x = -Math.PI / 2; l.position.set(0, -0.025, 8.7); shrG.add(l); }
      /* across the road (v21.8): the far kerb and its drain, a planting strip with rain trees, the far five-foot way
         and the row of shophouses over it, built — and our own row on past the neighbours (buildStreet, above) */
      buildStreet();
      /* THE KOPITIAM, with some depth (VC-5): ending C is a look at it, and it was a flat painted doorway with three
         brown T's for tables — round marble tables and plastic stools spill onto its five-foot way, three people
         sit late over their kopi, a drinks fridge glows at the side and the light pools out across the paving.
         v21.14 (Chad: "replace those stick figures in the kopitiam with real sitting 3d models"): the three are the
         chapter's own seated people, so no new download — and every stool is the four-legged plastic one they sit on */
      { const KX = KOPI.x, KZ = KOPI.z, kg = new THREE.Group(); kg.position.y = KOPI.y; shrG.add(kg);   // (v21.8: on the far five-foot way, now built — 0.15 up, 1.4 m further back)
        const marble = new THREE.MeshStandardMaterial({ color: 0xe8e4dc, roughness: 0.4 }), iron = new THREE.MeshStandardMaterial({ color: 0x22201e, roughness: 0.6 });
        const stoolR = new THREE.MeshStandardMaterial({ color: 0xb8241c, roughness: 0.55 }), stoolB = new THREE.MeshStandardMaterial({ color: 0x2a58a8, roughness: 0.55 });
        for (const m of [marble, iron, stoolR, stoolB]) owned.push({ dispose: () => m.dispose() });
        const seats = [], TAKEN = [1, 4, 6];
        [-1.7, 0, 1.6].forEach((dx, i) => {
          const x = KX + dx, z = KZ + (i % 2 ? 0.15 : -0.1);
          cyl(0.38, 0.38, 0.03, x, 0.75, z, marble, 18, kg); cyl(0.035, 0.035, 0.72, x, 0.38, z, iron, 6, kg); cyl(0.2, 0.22, 0.02, x, 0.08, z, iron, 12, kg);
          for (let k = 0; k < 3; k++) {
            const a = k * 2.094 + i * 0.7, sx = x + Math.cos(a) * 0.62, sz = z + Math.sin(a) * 0.5;
            const col = (i + k) % 2 ? stoolR.color.getHex() : stoolB.color.getHex();
            if (!TAKEN.includes(seats.length)) plasticStool(kg, sx, sz, 0.46, col);   // (a taken seat's stool comes with its sitter, under his hips)
            seats.push({ x: sx, z: sz, tx: x, tz: z, col });
          }
          const cup = cyl(0.035, 0.03, 0.08, x + 0.1, 0.81, z - 0.08, marble, 8, kg); cup.castShadow = false;
        });
        /* three of them taken, each turned to his table: a woman over her kopi with her hands in her lap (the shop
           auntie's file and frame), an uncle on the chair take's upright frame (the father's), a young man (the shop
           youth's). Each is placed by his HIPS — the take's root sits forward of them — so the stool mkRig builds under
           the hips stands where the seat is, and nothing casts: the lamp over them is painted */
        [[seats[1], 'sitclap', { height: 1.22, idle: SIT_W, at: 0.0, sizeAt: 0.15 }],
         [seats[4], 'botak', { height: 1.72, sizeOn: 'Walking', sizeAt: 0.122, idle: 'Chair_Sit_Idle_M', at: 0.06 }],
         [seats[6], 'sitshout', { height: 1.27, idle: SHOUT, at: 0.0 }]].forEach(([st, key, o]) => {
          /* (under shrPeople — World B's people, ticked while it is up, a film included; it sits at the world's
             origin, so the street's x is shifted by SHR.x) */
          kopiRigs.push(mkRig(key, { parent: shrPeople, x: SHR.x + st.x, y: KOPI.y, z: st.z, ry: Math.atan2(st.tx - st.x, st.tz - st.z), seated: true, stool: st.col, ...o,
            then: (r) => {
              r.model.traverse(q => { if (q.isMesh) q.castShadow = false; });
              if (!r.hips) return;
              r.hips.getWorldPosition(_v);
              r.group.position.x += SHR.x + st.x - _v.x; r.group.position.z += st.z - _v.z;
            } }));
        });
        const fr = box(0.72, 1.85, 0.55, KX - 2.3, 0.93, 17.55, iron, kg);
        const fg = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.6), new THREE.MeshBasicMaterial({ color: 0xdcecff, fog: true }));
        fg.position.set(KX - 2.3, 0.98, 17.55 - 0.28); fg.rotation.y = Math.PI; kg.add(fg); owned.push({ dispose: () => fg.material.dispose() });
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.9), addGlow(glowWarm, 0.34)); pool.rotation.x = -Math.PI / 2; pool.position.set(KX, 0.012, 16.95); kg.add(pool);
        owned.push({ dispose: () => pool.material.dispose() });
      }
      /* the sodium lamps, their pools on the road (v21.8: every thirty metres both sides, STREET_LAMPS; their glows
         fogged, so the far ones go into the night rather than floating bright in it) */
      for (const [x, z, arm] of STREET_LAMPS) {
        cyl(0.07, 0.09, 6.4, x, 3.2, z, matSteel, 8, shrG);
        box(0.06, 0.06, 1.6, x, 6.3, z + arm * 0.8, matSteel, shrG, false);
        const head = box(0.42, 0.12, 0.24, x, 6.22, z + arm * 1.55, new THREE.MeshBasicMaterial({ color: 0xffb060 }), shrG, false);
        const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), addGlowF(glowSod, 0.55)); halo.position.copy(head.position); halo.position.y -= 0.1; shrG.add(halo);
        shrLife.lanterns.push({ halo, bill: true });
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), addGlowF(glowSod, 0.42));
        pool.rotation.x = -Math.PI / 2; pool.position.set(x, 0.0, z + arm * 2.2); shrG.add(pool);
      }
      // a motorbike parked at the kerb, leaning on its stand
      /* (v21.1: it was a red box on two rings with a white cube for a lamp, and it is the one thing in the
         foreground of ending C's held last picture — the v21.1 photographs: forks, a tank, the seat, fenders, the
         engine and its exhaust, mirrors, a plate and a tail lamp now, on the same footprint) */
      { const g = new THREE.Group(); g.position.set(-6.4, 0, 3.35); g.rotation.x = 0.13; shrG.add(g);
        const tyre = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.8 });
        const paint = new THREE.MeshStandardMaterial({ color: 0x7a1412, roughness: 0.35, metalness: 0.3 });
        const grey = new THREE.MeshStandardMaterial({ color: 0x34363a, roughness: 0.6, metalness: 0.4 });
        for (const x of [-0.62, 0.62]) {
          const w = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.075, 8, 24), tyre); w.position.set(x, 0.3, 0); g.add(w);
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.012, 4, 24), matChrome); rim.position.set(x, 0.3, 0); g.add(rim);
          const hub = cyl(0.06, 0.06, 0.1, x, 0.3, 0, matChrome, 10, g); hub.rotation.x = Math.PI / 2;
          for (let k = 0; k < 3; k++) { const sp = box(0.36, 0.014, 0.014, x, 0.3, 0, grey, g, false); sp.rotation.z = k * Math.PI / 3; }
          const fen = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.04, 4, 12, Math.PI * 0.55), paint);
          fen.position.set(x, 0.3, 0); fen.rotation.z = x > 0 ? Math.PI * 0.3 : Math.PI * 0.15; fen.scale.z = 2.2; g.add(fen);
        }
        for (const z of [-0.07, 0.07]) { const fk = cyl(0.022, 0.022, 0.72, 0.5, 0.62, z, matChrome, 8, g); fk.rotation.z = 0.38; }   // the front forks
        const tank = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), paint); tank.scale.set(1.25, 0.62, 0.72); tank.position.set(0.18, 0.86, 0); g.add(tank);
        box(0.58, 0.09, 0.26, -0.24, 0.84, 0, matBlack, g);                                                        // the seat
        box(0.4, 0.26, 0.24, -0.02, 0.5, 0, grey, g);                                                             // the engine
        box(0.5, 0.16, 0.2, -0.36, 0.66, 0, paint, g);                                                            // the side panels
        const ex = cyl(0.04, 0.05, 0.62, -0.38, 0.36, 0.17, matChrome, 10, g); ex.rotation.z = Math.PI / 2 - 0.12;   // the exhaust
        box(0.05, 0.05, 0.62, 0.62, 1.06, 0, matChrome, g, false);                                                 // the handlebar
        for (const z of [-0.31, 0.31]) {
          box(0.09, 0.04, 0.04, 0.62, 1.06, z, matBlack, g, false);                                                // grips
          const st = cyl(0.008, 0.008, 0.26, 0.6, 1.18, z * 0.8, matChrome, 4, g); st.rotation.x = z > 0 ? -0.3 : 0.3;
          const mi = new THREE.Mesh(new THREE.CircleGeometry(0.045, 12), matChrome); mi.position.set(0.6, 1.31, z * 0.68); mi.rotation.y = Math.PI / 2; g.add(mi);
        }
        /* (the headlamp is OFF, like the tail lamp: an unlit material drew it as a white ball glowing at the kerb,
           the brightest thing in ending D's walk on a phone — v21.30's photographs. Glass and chrome, catching the street) */
        const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 14), new THREE.MeshStandardMaterial({ color: 0xb4b4a6, roughness: 0.22, metalness: 0.55 }));
        lamp.rotation.z = Math.PI / 2; lamp.position.set(0.7, 0.92, 0); g.add(lamp);
        box(0.02, 0.06, 0.14, -0.74, 0.62, 0, new THREE.MeshBasicMaterial({ color: 0x7a0c08 }), g, false);         // the tail lamp (unlit)
        box(0.01, 0.12, 0.2, -0.75, 0.48, 0, new THREE.MeshBasicMaterial({ color: 0xdcd8c8 }), g, false);          // the plate
        const stand = cyl(0.012, 0.012, 0.32, -0.1, 0.14, 0.16, matChrome, 4, g); stand.rotation.x = -0.55; }   // (on the side it leans to)
      // the joss-paper burner on the five-foot way's end
      { const g = new THREE.Group(); g.position.set(6.9, 0, 1.35); shrG.add(g);
        const drum = cyl(0.3, 0.28, 0.78, 0, 0.39, 0, matBlack, 16, g);
        cyl(0.34, 0.34, 0.04, 0, 0.8, 0, matSteel, 16, g);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.28, 4), matLacq); roof.position.y = 1.25; roof.rotation.y = Math.PI / 4; g.add(roof);
        for (const s of [-1, 1]) box(0.03, 0.42, 0.03, s * 0.24, 1.0, 0, matSteel, g, false);
        const em = new THREE.Mesh(new THREE.CircleGeometry(0.26, 16), matEmber); em.rotation.x = -Math.PI / 2; em.position.y = 0.7; g.add(em);
        const eg = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), addGlow(glowSod, 0.4)); eg.position.y = 0.85; g.add(eg);
        shrLife.lanterns.push({ halo: eg, bill: true });
        solids.push(drum); }
      // the shrine's name board over both bays, and the two big lanterns
      plane(6.6, 0.62, new THREE.MeshBasicMaterial({ map: tex(makeTempleSign(THREE, cnv)), fog: true }), 0, 3.04, 0.006, 0, shrG);
      for (const x of [-2.25, 2.25]) mkLantern(x, 2.48, 1.05, 0.34, true);
      // couplets on the piers' faces, and the heaven urn hung on the middle pier
      const cps = ['風調雨順', '國泰民安', '神光普照', '有求必應'];
      [[-4.375, 0], [-0.13, 1], [0.13, 2], [4.375, 3]].forEach(([x, i]) => plane(0.2, 1.7, new THREE.MeshBasicMaterial({ map: tex(makeCouplet(THREE, cnv, cps[i])), fog: true }), x, 1.55, 0.006, 0, shrG));
      { const g = new THREE.Group(); g.position.set(0, 1.62, 0.16); shrG.add(g);
        cyl(0.11, 0.09, 0.16, 0, 0, 0, matLacq, 12, g); box(0.02, 0.2, 0.16, 0, 0.0, -0.08, matSteel, g, false);
        for (let i = 0; i < 3; i++) { cyl(0.004, 0.004, 0.24, -0.03 + i * 0.03, 0.18, 0, matLacq, 4, g); const tip = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), matEmber); tip.position.set(-0.03 + i * 0.03, 0.3, 0); g.add(tip); }
        mkSmoke(shrG, 0, 1.92, 0.16, 5, 0.6, 0.12); }
    }

    /* ---- THE ALTAR: the base cabinet, the niche with its canopy and plaque,
       two steps, Chad's row of deities on the upper one (v22.5: his updated row of five), the red lamps
       (v21.11 — until then Guan Gong stood alone on the upper step and four
       drawn images on the lower) */
    const ALT = { z: -9.55, top: 0.95 };
    /* v21.11 · THE ROW's scale (2.66 m across the niche's 2.88: the images 0.6–0.84 m tall, a shrine's carved size),
       the depth of its middle (its back 2.5 cm off the niche's back panel), and how near the camera must be for every
       triangle (beside the offering table he can stand under a metre from the outer two) */
    const DEI = { s: 1.4, z: -9.655, near: 3.0, top: 0.7 };          // (top: the upper step's height over the cabinet)
    { const g = new THREE.Group(); shrG.add(g);
      const base = box(3.2, ALT.top, 0.9, 0, ALT.top / 2, ALT.z, matLacq, g); solids.push(base);
      for (const x of [-0.8, 0.8]) { box(1.4, 0.03, 0.02, x, 0.78, ALT.z + 0.455, matGold, g, false); box(1.4, 0.03, 0.02, x, 0.18, ALT.z + 0.455, matGold, g, false); }
      plane(2.0, 0.78, texMat(makeAltarCloth(THREE, cnv), { roughness: 0.85 }), 0, 0.5, ALT.z + 0.462, 0, g);
      box(3.26, 0.05, 0.96, 0, ALT.top + 0.025, ALT.z, matGold, g, false);
      // the niche
      box(3.2, 2.0, 0.08, 0, ALT.top + 1.0, -9.96, matLacqIn, g, false);
      for (const s of [-1, 1]) { box(0.16, 2.0, 0.62, s * 1.52, ALT.top + 1.0, -9.66, matLacq, g); box(0.04, 2.0, 0.04, s * 1.43, ALT.top + 1.0, -9.34, matGold, g, false); }
      box(3.44, 0.42, 0.8, 0, ALT.top + 2.0 + 0.21, -9.6, matLacq, g);
      box(3.44, 0.06, 0.05, 0, ALT.top + 2.0, -9.18, matGold, g, false);
      box(3.44, 0.04, 0.05, 0, ALT.top + 2.4, -9.18, matGold, g, false);
      plane(1.9, 0.38, new THREE.MeshBasicMaterial({ map: tex(makePlaque(THREE, cnv)), fog: true }), 0, ALT.top + 2.21, -9.193, 0, g);
      // a fringe of gold drops under the canopy, and the red bulbs among them
      { const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 6, 4), matGold, 30), m4 = new THREE.Matrix4();
        for (let i = 0; i < 30; i++) { m4.makeTranslation(-1.6 + i * (3.2 / 29), ALT.top + 1.95, -9.2); drops.setMatrixAt(i, m4); }
        g.add(drops);
        const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 8, 6), matRedLamp, 9);
        for (let i = 0; i < 9; i++) { m4.makeTranslation(-1.28 + i * 0.32, ALT.top + 1.9, -9.22); bulbs.setMatrixAt(i, m4); }
        g.add(bulbs); }
      /* the steps (v21.11: the upper one widened to 2.8 m and deepened to 0.52 m to carry the row, its back on the
         niche's, and raised 0.2 m — DEI.top — so the row (six, five since v22.5) presides over the medium's hat from
         the door and the waiting stools, the way a shrine's images stand high; the lower one 0.70 m deep, so a 0.19 m
         lip runs along the front of the row for the candles) */
      box(2.9, 0.2, 0.70, 0, ALT.top + 0.1, -9.56, matLacq, g); box(2.94, 0.03, 0.03, 0, ALT.top + 0.2, -9.21, matGold, g, false);
      box(2.8, DEI.top - 0.2, 0.52, 0, ALT.top + 0.2 + (DEI.top - 0.2) / 2, -9.66, matLacq, g); box(2.84, 0.03, 0.03, 0, ALT.top + DEI.top, -9.40, matGold, g, false);
      /* THE ROW (v21.11 — Chad: "Use this row of deities to add onto the taoist medium's shop's altar area, remove the
         existing guan gong, and use this row of deities instead placed on the altar"): his scan of six images on their
         own cloud bases — Nezha on his wind-fire wheels, Guan Gong, Xuantian Shangdi on the turtle and the snake, the
         white Wuchang, a general on his tiger, the black Wuchang — facing the door across the niche (DEI). Two levels
         over ONE set of vertices and ONE set of maps (tools/lodpair.mjs, masters/v21.11/make.sh): every one of the
         scan's 593k triangles within DEI.near of its middle, a permissive cut of 148k beyond it (photographed side by
         side from 3 m and from the stool: the same row). The curtain waits for it. (v21.16: the four images drawn from
         cylinders and balls that stood in on the step until it landed are gone — Chad's rule, no block figures
         anywhere; a failed download costs the row and leaves the step bare, never a drawn figure in its place.)
         v22.5 (Chad: "replace the current row of taoist deities at the taoist medium shop with this new 3d model row
         of taoist deities. These are more accurate"): his updated scan under the same key — FIVE images on their own
         pedestals, the underworld court a Singapore medium's altar carries: Ox-Head with his trident, the white
         Wuchang with his fan, a black-faced judge enthroned in the middle with his court tablet, the black Wuchang
         with his plaque, Horse-Face with his spear. The same width as the old row to the millimetre (1.902 at 1, so
         DEI stands), taller (0.743 against 0.597: its top 2.69 m, under the canopy's drops at 2.88), facing +z; every
         one of its 582k triangles near, a 146k cut beyond (masters/v22.5/make.sh) */
      parseOnce('taoistrow').then(gl => {
        if (!alive) return;
        const lod = new THREE.LOD(); lod.position.set(0, ALT.top + DEI.top + 0.003, DEI.z); lod.scale.setScalar(DEI.s); g.add(lod);
        let mat = null;
        for (const [name, d] of [['taoistrow_near', 0], ['taoistrow_far', DEI.near]]) {
          const src = gl.scene.getObjectByName(name);
          if (!src) throw new Error('taoistrow has no ' + name);
          const m = src.clone(true);                                   // (its own transform: meshopt's dequantization)
          m.traverse(o => {
            if (!o.isMesh) return;
            o.castShadow = false; o.receiveShadow = true;
            if (!mat) { mat = o.material.clone(); mat.envMap = scene.environment || null; mat.envMapIntensity = 0.25; owned.push({ dispose: () => mat.dispose() }); }
            o.material = mat;
          });
          lod.addLevel(m, d);
        }
      }).catch(err => { console.warn('taoistrow failed to load', err); ctx.loadFail && ctx.loadFail('taoistrow', err); });
      // the red lamps: a lotus lamp each side on the cabinet, two electric candles on the step
      for (const s of [-1, 1]) {
        cyl(0.012, 0.016, 0.42, s * 1.36, ALT.top + 0.21, -9.3, matGold, 6, g);
        const lb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), matRedLamp); lb.scale.y = 0.8; lb.position.set(s * 1.36, ALT.top + 0.45, -9.3); g.add(lb);
        for (let p = 0; p < 6; p++) { const pt = box(0.05, 0.012, 0.09, s * 1.36 + Math.cos(p * 1.05) * 0.07, ALT.top + 0.4, -9.3 + Math.sin(p * 1.05) * 0.07, matLacq, g, false); pt.rotation.y = -p * 1.05; pt.rotation.z = 0.5; }
        const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), addGlow(glowRed, 0.6)); hl.position.set(s * 1.36, ALT.top + 0.45, -9.2); g.add(hl);
        shrLife.lanterns.push({ halo: hl, bill: true });
        cyl(0.035, 0.035, 0.3, s * 1.12, ALT.top + 0.35, -9.305, matLacq, 10, g);      // (v21.11: on the lower step's lip, before the row)
        mkFlame(g, s * 1.12, ALT.top + 0.52, -9.305, 0.6);
      }
      // the red glow the lamps throw on the niche's back (v21.11: 8 mm off the panel, behind the row's backs)
      const wash = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.1), addGlow(glowRed, 0.32)); wash.position.set(0, ALT.top + 0.95, -9.912); g.add(wash);
    }
    // the offering table before the altar: the urn, candles, fruit, tea, flowers
    const OFT = { z: -8.55, top: 0.84 };
    { const g = new THREE.Group(); shrG.add(g);
      const t = box(2.3, OFT.top, 0.7, 0, OFT.top / 2, OFT.z, matLacqIn, g); solids.push(t);
      box(2.36, 0.025, 0.76, 0, OFT.top + 0.012, OFT.z, matLacq, g, false);
      plane(2.3, 0.7, texMat(makeAltarCloth(THREE, cnv), { roughness: 0.85 }), 0, OFT.top - 0.36, OFT.z + 0.383, 0, g);
      mkUrn(g, 0, OFT.top + 0.025, OFT.z - 0.05, 0.16, 9, 3);
      for (const s of [-1, 1]) {
        cyl(0.05, 0.07, 0.08, s * 0.85, OFT.top + 0.065, OFT.z, matBronze, 10, g);
        cyl(0.03, 0.03, 0.34, s * 0.85, OFT.top + 0.27, OFT.z, matLacq, 10, g);
        mkFlame(g, s * 0.85, OFT.top + 0.46, OFT.z, 0.8);
        mkFruit(g, s * 0.48, OFT.top + 0.025, OFT.z + 0.12);
        // chrysanthemums in a vase
        cyl(0.05, 0.07, 0.22, s * 1.02, OFT.top + 0.135, OFT.z - 0.16, matBronze, 10, g);
        const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 4), new THREE.MeshStandardMaterial({ color: 0xf0c020, roughness: 0.8 }), 9), m4 = new THREE.Matrix4();
        for (let i = 0; i < 9; i++) { m4.makeTranslation(s * 1.02 + Math.cos(i * 0.7) * 0.06, OFT.top + 0.3 + (i % 3) * 0.04, OFT.z - 0.16 + Math.sin(i * 0.7) * 0.06); fl.setMatrixAt(i, m4); }
        g.add(fl);
      }
      for (let i = 0; i < 3; i++) cyl(0.022, 0.016, 0.03, -0.18 + i * 0.18, OFT.top + 0.04, OFT.z + 0.22, matWhite, 10, g);
    }

    /* ---- THE MEDIUM'S TABLE, and every tool on it */
    const MTB = { x: 0, z: -6.62, top: 0.78, w: 1.35, d: 0.66 };
    { const g = new THREE.Group(); g.position.set(MTB.x, 0, MTB.z); shrG.add(g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.06, MTB.top - 0.04, 0.06, sx * (MTB.w / 2 - 0.06), (MTB.top - 0.04) / 2, sz * (MTB.d / 2 - 0.06), matLacqIn, g);
      box(MTB.w, 0.04, MTB.d, 0, MTB.top - 0.02, 0, matLacq, g);
      box(MTB.w + 0.02, 0.26, 0.01, 0, MTB.top - 0.15, MTB.d / 2 + 0.01, matLacq, g, false);
      box(MTB.w + 0.02, 0.025, 0.012, 0, MTB.top - 0.03, MTB.d / 2 + 0.017, matGold, g, false);
      box(MTB.w + 0.02, 0.025, 0.012, 0, MTB.top - 0.27, MTB.d / 2 + 0.017, matGold, g, false);
      const T = MTB.top;
      // the talismans: a stack, and one laid out with its brush beside it
      box(0.13, 0.03, 0.3, -0.5, T + 0.015, -0.05, matYellow, g, false);
      const tal = plane(0.11, 0.3, texMat(makeTalisman(THREE, cnv, 4), { roughness: 0.85 }), -0.3, T + 0.003, 0.0, 0, g); tal.rotation.x = -Math.PI / 2; tal.rotation.z = 0.12;
      talLaid = tal;
      const brush = cyl(0.006, 0.004, 0.22, -0.16, T + 0.012, 0.02, matWoodL, 6, g); brush.rotation.x = Math.PI / 2; brush.rotation.z = 0.25;
      box(0.11, 0.022, 0.16, -0.3, T + 0.011, -0.22, matInk, g, false);
      // the seal and its red pad, the bell, the command flags, the tea
      cyl(0.045, 0.045, 0.018, -0.02, T + 0.009, 0.12, new THREE.MeshStandardMaterial({ color: 0xb01010, roughness: 0.7 }), 12, g);
      box(0.05, 0.08, 0.05, 0.08, T + 0.04, 0.12, matWoodL, g, false);
      { const bell = new THREE.Group(); bell.position.set(0.24, T, 0.08); g.add(bell); bellG = bell;
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.045, 0.07, 12, 1, true), matBronzeD); cup.position.y = 0.035; bell.add(cup);
        cyl(0.01, 0.012, 0.1, 0, 0.12, 0, matWoodL, 6, bell); }
      { cyl(0.04, 0.035, 0.12, 0.5, T + 0.06, -0.2, matLacqIn, 10, g);
        ['#c8241a', '#e8c040', '#2a8a3a', '#141414', '#f0eee8'].forEach((c, i) => {
          const a = -0.5 + i * 0.25, st = cyl(0.004, 0.004, 0.42, 0.5 + Math.sin(a) * 0.08, T + 0.3, -0.2 + Math.cos(a) * 0.02, matWoodL, 4, g); st.rotation.z = -a * 0.35;
          const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0, 0.1); tri.lineTo(0.075, 0.05); tri.closePath();
          const fg = new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: 0.8 }));
          owned.push({ dispose: () => fg.material.dispose() });
          fg.position.set(0.5 + Math.sin(a) * 0.08 + Math.sin(-a * 0.35) * 0.21, T + 0.4, -0.2 + Math.cos(a) * 0.02); fg.rotation.z = -a * 0.35; g.add(fg);
        }); }
      for (let i = 0; i < 3; i++) cyl(0.022, 0.016, 0.03, 0.34 + i * 0.07, T + 0.015, -0.12, matWhite, 10, g);
      { const pot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshStandardMaterial({ color: 0x6a3a1c, roughness: 0.5 })); pot.scale.y = 0.8; pot.position.set(0.18, T + 0.05, -0.2); g.add(pot); }
      // a small urn of his own, a candle, and the sword across the front
      mkUrn(g, -0.05, T, -0.24, 0.07, 3, 3);
      cyl(0.025, 0.025, 0.18, -0.5, T + 0.09, -0.24, matLacq, 10, g); mkFlame(g, -0.5, T + 0.2, -0.24, 0.45);
      { const sw = new THREE.Group(); sw.position.set(0.02, T + 0.02, 0.24); sw.rotation.y = 0.04; g.add(sw); swordG = sw;
        // (chrome with nothing to reflect drew the blade near black in his hand — a lighter steel reads as steel)
        const blade = new THREE.MeshStandardMaterial({ color: 0xdfe4ea, roughness: 0.26, metalness: 0.42 }); owned.push({ dispose: () => blade.dispose() });
        /* a seven-star sword (七星剑): a blade that narrows to a point with a
           bevelled edge to catch the lamps (photographed in his hand, the flat
           box read as a grey bar), and the Dipper's seven gold stars along it */
        { const sh = new THREE.Shape(), L0 = -0.21, L1 = 0.45, w0 = 0.017, w1 = 0.012;
          sh.moveTo(L0, -w0); sh.lineTo(L1 - 0.07, -w1); sh.lineTo(L1, 0); sh.lineTo(L1 - 0.07, w1); sh.lineTo(L0, w0); sh.lineTo(L0, -w0);
          const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.002, bevelEnabled: true, bevelThickness: 0.0016, bevelSize: 0.0028, bevelSegments: 1, steps: 1 });
          bg.rotateX(Math.PI / 2); bg.translate(0, 0.001, 0);
          const bm = new THREE.Mesh(bg, blade); sw.add(bm); owned.push({ dispose: () => bg.dispose() });
          const sg = new THREE.CircleGeometry(0.0042, 10); owned.push({ dispose: () => sg.dispose() });
          [[-0.14, 0.004], [-0.08, -0.005], [-0.02, 0.003], [0.04, -0.004], [0.11, 0.0], [0.17, 0.005], [0.24, -0.003]].forEach(([x, z]) => {
            for (const sd of [1, -1]) { const st = new THREE.Mesh(sg, matGold); st.rotation.x = -sd * Math.PI / 2; st.position.set(x, sd * 0.0029, z); sw.add(st); }
          }); }
        box(0.025, 0.03, 0.12, -0.22, 0, 0, matGold, sw, false);
        const hilt = cyl(0.014, 0.014, 0.16, -0.31, 0, 0, matBlack, 8, sw); hilt.rotation.z = Math.PI / 2;
        box(0.012, 0.012, 0.012, -0.4, 0, 0, matGold, sw, false);
        const tas = cyl(0.012, 0.004, 0.12, -0.42, -0.02, 0.03, new THREE.MeshStandardMaterial({ color: 0xc81a10, roughness: 0.8 }), 6, sw); tas.rotation.x = 0.4; }
      solids.push(hidBox(MTB.w, 1.4, MTB.d, MTB.x, 0.7, MTB.z, shrG));
    }

    /* ---- the assistant's desk, the queue board, the drum and the gong */
    const ASD = { x: 3.0, z: -6.5 };
    { const g = new THREE.Group(); g.position.set(ASD.x, 0, ASD.z); shrG.add(g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.7, 0.04, sx * 0.38, 0.35, sz * 0.24, matSteel, g);
      box(0.84, 0.03, 0.56, 0, 0.72, 0, matWoodL, g);
      const book = new THREE.Group(); book.position.set(0.0, 0.736, 0.02); book.rotation.y = -Math.PI / 2; g.add(book);
      for (const s of [-1, 1]) { const pg = box(0.15, 0.008, 0.21, s * 0.077, 0.004, 0, matWhite, book, false); pg.rotation.z = -s * 0.04; }
      box(0.006, 0.006, 0.14, 0.12, 0.74, 0.12, matInk, g, false);
      box(0.2, 0.08, 0.14, -0.22, 0.775, -0.12, new THREE.MeshStandardMaterial({ color: 0xb8241a, roughness: 0.5 }), g, false);   // the cash tin
      solids.push(hidBox(0.84, 1.4, 0.56, ASD.x, 0.7, ASD.z, shrG));
      plane(0.6, 0.4, new THREE.MeshBasicMaterial({ map: tex(makeQueueBoard(THREE, cnv)), fog: true }), SB.x1 - 0.01, 1.75, ASD.z, -Math.PI / 2, shrG);
      // the drum on its stand, and the gong in its frame, in the corner behind him
      const dg = new THREE.Group(); dg.position.set(2.35, 0, -8.95); shrG.add(dg);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const lg = box(0.04, 0.78, 0.04, Math.cos(a) * 0.26, 0.39, Math.sin(a) * 0.26, matWood, dg); lg.rotation.z = Math.cos(a) * 0.08; lg.rotation.x = -Math.sin(a) * 0.08; }
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.36, 18, 1, false), matLacq); barrel.position.y = 0.96; barrel.scale.set(1, 1, 1); dg.add(barrel);
      cyl(0.31, 0.31, 0.02, 0, 1.14, 0, matCream, 18, dg); cyl(0.31, 0.31, 0.02, 0, 0.78, 0, matCream, 18, dg);
      for (const s of [-1, 1]) { const st = cyl(0.012, 0.01, 0.38, s * 0.08, 1.17, 0.05, matWoodL, 6, dg); st.rotation.z = Math.PI / 2 - s * 0.3; }
      solids.push(hidBox(0.7, 1.4, 0.7, 2.35, 0.7, -8.95, shrG));
      const gg = new THREE.Group(); gg.position.set(3.65, 0, -9.3); gg.rotation.y = -0.35; shrG.add(gg);
      for (const s of [-1, 1]) box(0.06, 1.7, 0.06, s * 0.36, 0.85, 0, matWood, gg);
      box(0.84, 0.07, 0.07, 0, 1.68, 0, matLacq, gg);
      const gong = cyl(0.27, 0.27, 0.025, 0, 1.12, 0, matBronze, 24, gg); gong.rotation.x = Math.PI / 2;
      cyl(0.08, 0.08, 0.04, 0, 1.12, 0.012, matBronze, 16, gg).rotation.x = Math.PI / 2;
      for (const s of [-1, 1]) { const c = cyl(0.004, 0.004, 0.3, s * 0.2, 1.48, 0, matSteel, 4, gg); c.rotation.z = s * 0.6; }
      solids.push(hidBox(0.9, 1.4, 0.4, 3.65, 0.7, -9.3, shrG));
    }

    /* ---- the great urn by the door, the joss-stick table, the earth god */
    const URN = { x: 0, z: -1.75 };
    { const g = new THREE.Group(); g.position.set(URN.x, 0, URN.z); shrG.add(g);
      cyl(0.36, 0.4, 0.5, 0, 0.25, 0, matStone, 16, g);
      cyl(0.39, 0.39, 0.04, 0, 0.52, 0, matStone, 16, g);
      bigUrn = mkUrn(g, 0, 0.54, 0, 0.3, 46, 3, true);
      for (const o of bigUrn.userData.lit) o.visible = false;
      solids.push(hidBox(0.8, 1.2, 0.8, URN.x, 0.6, URN.z, shrG));
    }
    const JOSS = { x: -1.6, z: -1.2 };
    { const g = new THREE.Group(); g.position.set(JOSS.x, 0, JOSS.z); shrG.add(g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.8, 0.04, sx * 0.36, 0.4, sz * 0.21, matLacqIn, g);
      box(0.8, 0.03, 0.5, 0, 0.815, 0, matLacq, g);
      box(0.38, 0.06, 0.11, -0.05, 0.86, 0.06, new THREE.MeshStandardMaterial({ color: 0xc0201a, roughness: 0.6 }), g, false);
      { const sticks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.34, 4), new THREE.MeshStandardMaterial({ color: 0x9a3a1c, roughness: 0.8 }), 40), m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
        for (let i = 0; i < 40; i++) { q.setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 + (hash(i, 3) - 0.5) * 0.06)); m4.compose(new THREE.Vector3(-0.05 + (hash(i, 1) - 0.5) * 0.02, 0.9 + (i % 4) * 0.006, 0.03 + (i % 8) * 0.007), q, new THREE.Vector3(1, 1, 1)); sticks.setMatrixAt(i, m4); }
        g.add(sticks); }
      for (const s of [-1, 1]) { cyl(0.04, 0.05, 0.05, s * 0.28, 0.855, -0.1, matBronze, 10, g); cyl(0.035, 0.035, 0.26, s * 0.28, 1.0, -0.1, matLacq, 10, g); mkFlame(g, s * 0.28, 1.15, -0.1, 0.7); }
      box(0.22, 0.24, 0.16, 0.24, 0.95, 0.1, new THREE.MeshStandardMaterial({ color: 0xa8140e, roughness: 0.5 }), g, false);   // the donation box
      plane(0.16, 0.08, new THREE.MeshBasicMaterial({ map: tex(makeSignTxt(THREE, cnv, '功德', '#a8140e', '#ffd86a', 2.0)) }), 0.24, 0.98, 0.181, 0, g);
      box(0.16, 0.05, 0.12, 0.05, 0.855, -0.14, new THREE.MeshStandardMaterial({ color: 0xd8b040, roughness: 0.7 }), g, false);
      solids.push(hidBox(0.8, 1.4, 0.5, JOSS.x, 0.7, JOSS.z, shrG));
    }
    // the earth god, on the floor by the door: his red cabinet, a red lamp, a small urn
    { const g = new THREE.Group(); g.position.set(4.0, 0, -0.55); g.rotation.y = -Math.PI / 2 + 0.35; shrG.add(g);
      box(0.46, 0.4, 0.34, 0, 0.2, 0, matLacq, g); box(0.5, 0.05, 0.38, 0, 0.42, 0, matGold, g, false);
      plane(0.3, 0.26, new THREE.MeshBasicMaterial({ map: tex(makeSignTxt(THREE, cnv, '地主', '#5a0a06', '#ffd86a', 1.15)) }), 0, 0.22, 0.171, 0, g);
      const lb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), matRedLamp); lb.position.set(0.15, 0.48, 0.05); g.add(lb);
      const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), addGlow(glowRed, 0.6)); hl.position.set(0.15, 0.48, 0.1); g.add(hl); shrLife.lanterns.push({ halo: hl, bill: true });
      mkUrn(g, -0.08, 0.0, 0.3, 0.07, 3, 3);
      solids.push(hidBox(0.5, 1.0, 0.5, 4.0, 0.5, -0.55, shrG)); }

    /* ---- the stools along the left wall for the waiting (his among them),
       and a stack of them in the corner by the door */
    const MYSTOOL = { x: -2.55, z: -4.7 };
    let nearStool = null;   // (v21.30: the one by the door, which gives way to ending B's next one — F.nextOne)
    for (const [x, z, c] of [[-2.55, -3.7, 0x2a64b4], [MYSTOOL.x, MYSTOOL.z, 0xc8261c], [-2.55, -5.7, 0x2a64b4]]) {
      const st = plasticStool(shrG, x, z, 0.45, c);
      if (z === -3.7) nearStool = st;
      if (x !== MYSTOOL.x || z !== MYSTOOL.z) solids.push(hidBox(0.34, 0.9, 0.34, x, 0.45, z, shrG));   // (the two others block: GF-7; his own is the place he sits)
    }
    for (let i = 0; i < 5; i++) { const s = plasticStool(shrG, -3.95, -0.6, 0.45, 0xc8261c); s.position.y = i * 0.07; s.rotation.y = i * 0.05; }
    solids.push(hidBox(0.5, 1.0, 0.5, -3.95, 0.5, -0.6, shrG));

    /* ---- the walls' things: talismans over the door and by the altar, the
       deity painting, a clock, the steel cabinet, the back door's curtain
       (the door's pair on the transom over the opening — at 2.35 they hung in
       the open bay with nothing holding them) */
    [[-2.6, 2.98, -0.27, 0], [-1.9, 2.98, -0.27, 1], [2.0, 2.4, -9.98, 2], [-2.0, 2.4, -9.98, 3], [SB.x1 - 0.01, 2.2, -3.0, 4], [SB.x0 + 0.01, 2.2, -7.6, 5]]
      .forEach(([x, y, z, i]) => {
        const ry = Math.abs(x - SB.x1) < 0.05 ? -Math.PI / 2 : Math.abs(x - SB.x0) < 0.05 ? Math.PI / 2 : z < -5 ? 0 : Math.PI;
        plane(0.13, 0.4, texMat(makeTalisman(THREE, cnv, 11 + i), { roughness: 0.85 }), x, y, z, ry, shrG);
      });
    /* v21.11 · THE TWO PAINTINGS (Chad: "replace the generated taoist deity portraits in the taoist medium's shop with
       this image ... This is from wikipedia directly. Credit it too." and "add this portrait too, to the taoist
       medium's shop on the wall"). Where the two drawn paintings hung: XUANTIAN SHANGDI (Zhenwu), god of the North,
       seated on his rock throne among his marshals — Ming, early 15th century, Herbert F. Johnson Museum of Art — on
       the left wall, the nearer to the player's stool, and THE JADE EMPEROR AND THE HEAVENLY KINGS (anonymous, ink
       and colour on silk) on the right. Both PUBLIC DOMAIN on Wikimedia Commons, each the file's own bytes (sha1
       checked against the Commons API: masters/v21.11/SOURCES.md), drawn whole at its own aspect, never cropped or
       retouched (v21.8's rule for the masters), credited in the panel. Each hangs the way a Chinese hanging scroll
       is mounted: a dark inner border, a silk mount deeper at the top than at the foot, the two ribbons down the top,
       a wooden rod on a cord from a nail, and a roller with bone knobs at the foot. Lit by the room — a painting on
       a dim shrine's wall is not a lamp. */
    { const SC = { w: 0.66, side: 0.06, top: 0.21, foot: 0.11, rim: 0.012, foot0: 1.40 };   // (the foot 0.11 m over the dado's rail)
      const matSilk = new THREE.MeshStandardMaterial({ color: 0xcdbb8f, roughness: 0.92 });
      const matRim  = new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.8 });
      const matRod  = new THREE.MeshStandardMaterial({ color: 0x4a2a14, roughness: 0.55 });
      const matKnob = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.4 });
      const matRibbon = new THREE.MeshStandardMaterial({ color: 0x8a7650, roughness: 0.9 });   // (the mount's silk, a shade darker)
      const hangScroll = (key, mime, aspect, x, z, ry) => {
        const ih = SC.w / aspect, W = SC.w + 2 * SC.side, H = ih + SC.top + SC.foot, iy = (SC.foot - SC.top) / 2;
        const g = new THREE.Group(); g.position.set(x, SC.foot0 + H / 2, z); g.rotation.y = ry; shrG.add(g);
        box(W, H, 0.004, 0, 0, 0.002, matSilk, g, false);                                              // the silk mount
        box(SC.w + 2 * SC.rim, ih + 2 * SC.rim, 0.002, 0, iy, 0.005, matRim, g, false);                // the inner border
        for (const s of [-1, 1]) box(0.016, SC.top - 0.03, 0.001, s * SC.w * 0.2, H / 2 - SC.top / 2, 0.0045, matRibbon, g, false);   // the two ribbons
        box(W + 0.012, 0.022, 0.016, 0, H / 2 + 0.011, 0.008, matRod, g, false);                       // the rod
        const cx = W * 0.35, cy = 0.148, cl = Math.hypot(cx, cy);                                      // the cord, rod to nail
        for (const s of [-1, 1]) { const c = cyl(0.0018, 0.0018, cl, s * cx / 2, H / 2 + 0.022 + cy / 2, 0.01, matInk, 4, g); c.rotation.z = s * Math.atan2(cx, cy); }
        cyl(0.005, 0.005, 0.02, 0, H / 2 + 0.022 + cy, 0.01, matSteel, 6, g).rotation.x = Math.PI / 2; // the nail
        { const r = cyl(0.016, 0.016, W + 0.02, 0, -H / 2 - 0.005, 0.016, matRod, 14, g); r.rotation.z = Math.PI / 2;   // the roller
          for (const s of [-1, 1]) cyl(0.021, 0.021, 0.035, s * (W / 2 + 0.028), -H / 2 - 0.005, 0.016, matKnob, 14, g).rotation.z = Math.PI / 2; }
        // the painting (an ImageBitmap upload ignores UNPACK_FLIP_Y, so the plane's own v is turned round)
        const geo = new THREE.PlaneGeometry(SC.w, ih), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
        /* lit by the room, and lifted a little by its own colours (emissive: the same picture at 0.3) — the night
           preset left the old silk two shades too dark on the wall to read from the stools (photographed) */
        const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, emissive: 0xffffff, emissiveIntensity: 0.3 });
        const m = new THREE.Mesh(geo, mat); m.position.set(0, iy, 0.0068); m.visible = false; g.add(m);
        loadImageTexture(key, mime).then(t => {
          if (!alive || !t) return;
          madeTex.push(t); mat.map = t; mat.emissiveMap = t; mat.needsUpdate = true; m.visible = true;
        }).catch(() => {});
        return g;
      };
      hangScroll('ptg_zhenwu', 'image/jpeg', 1000 / 1365, SB.x0 + 0.003, -3.2, Math.PI / 2);
      hangScroll('ptg_jade', 'image/jpeg', 647 / 904, SB.x1 - 0.003, -3.6, -Math.PI / 2); }
    // a wall shelf of joss-paper bundles and red boxes, and a silk banner by the door
    box(0.26, 0.03, 1.2, SB.x0 + 0.14, 1.62, -5.2, matWoodL, shrG, false);     // along the wall (it was turned 90°: 0.74 m into the room at eye height)
    for (let i = 0; i < 5; i++) box(0.2, 0.12 + (i % 2) * 0.06, 0.2, SB.x0 + 0.14, 1.69 + (i % 2) * 0.03, -5.68 + i * 0.24, new THREE.MeshStandardMaterial({ color: [0xd8b040, 0xb8241a, 0xe8c860, 0x8a1a12, 0xd8b040][i], roughness: 0.75 }), shrG, false);
    plane(0.34, 1.3, new THREE.MeshStandardMaterial({ map: tex(makeCouplet(THREE, cnv, '有求必應')), roughness: 0.9, side: THREE.DoubleSide }), SB.x0 + 0.012, 1.95, -1.35, Math.PI / 2, shrG);
    plane(0.34, 0.34, texMat(makeClockFace(THREE, cnv), { roughness: 0.5 }), SB.x0 + 0.012, 2.55, -6.0, Math.PI / 2, shrG);
    { const cab = box(0.9, 1.8, 0.45, -3.7, 0.9, -9.45, new THREE.MeshStandardMaterial({ color: 0x8a9096, roughness: 0.45, metalness: 0.35 }), shrG); solids.push(cab);
      for (let i = 0; i < 3; i++) box(0.4, 0.22, 0.3, -3.85 + i * 0.2, 1.91 + (i % 2) * 0.06, -9.45, new THREE.MeshStandardMaterial({ color: i === 1 ? 0xd8b040 : 0xb8241a, roughness: 0.7 }), shrG); }
    { box(1.0, 2.2, 0.06, 3.5, 1.1, -9.97, matInk, shrG, false);
      plane(0.96, 1.9, new THREE.MeshStandardMaterial({ color: 0x8a1a12, roughness: 0.9, side: THREE.DoubleSide }), 3.5, 1.15, -9.9, 0, shrG); }

