    /* ================================================================== THE OPENING FILM (CP10, docs/V22.0-E3C4-PLAN.md §4.0)
       "Seeking", in his voice, on one clock: every picture a function of the film's own seconds (the merit film's
       shape), so a seek, a skip and a slow phone land on the same frame. Four places:
         O1  0.0–11.8   his desk at night (a pocket at z −250): the two screens full of searches, the medium's talisman
                        from chapter 3 by the keyboard; the wheel down the results, a click, and the other screen opens a
                        thread on Yin amulets
         O2 11.9–23.9   Golden Mile, shop to shop (World H): the corridor; amulets under the glass; a tray slid across
                        the owner's counter, the owner shaking his head
         O3 24.0–43.4   the old mall (World Y): up the escalator out of the floor below, off at the top, and down the
                        corridor — one tube stuttering, the old song from the far end
         O4 43.4–52.0   her door: the red light through the beads, the bell; in through the beads to where play begins,
                        his eyes on the still figure behind the counter
       The office is Chad's Mersus Office (e3c1's film, v19.0), PAINTED for the night the way e3c1 paints it — unlit, its
       colour times the light the shot needs (a low blue ambient, the screens' pool, the desk lamp's) — so the light
       count never changes (v15.1); its stand-in is drawn (v4.7: a failed download costs a nicer room, never the shot). */
    const OFFZ = -250;
    const offG = new THREE.Group(); offG.position.set(0, 0, OFFZ); offG.visible = false; world.add(offG);
    const O_T = { o2: 11.9, o2b: 15.6, o2c: 19.6, o3: 24.0, o3b: 31.2, o3c: 33.0, door: 43.4, push0: 44.2, push1: 48.8, end: 52.0,
                  beads: 0, bell: 0 };
    const oLive = { on: false, where: '', day: undefined, page: -1 };
    const offU = {
      nAmb: { value: new THREE.Color(0.05, 0.056, 0.085) },
      // (the screens' pool: 0.40/0.60/1.05 lit the white desk near-white on a desktop's wide frame — a lit room, not a
      // desk at night; at this level the lamp's warm pool reads beside it)
      nPA: { value: new THREE.Vector3(1.30, 1.12, OFFZ - 0.10) }, nCA: { value: new THREE.Color(0.27, 0.41, 0.74) }, nRA: { value: 2.3 },
      nPB: { value: new THREE.Vector3(-5.5, 3.4, OFFZ - 6.0) }, nCB: { value: new THREE.Color(0.15, 0.15, 0.18) }, nRB: { value: 6.0 },
      nPC: { value: new THREE.Vector3(1.95, 0.98, OFFZ + 0.14) }, nCC: { value: new THREE.Color(0.95, 0.66, 0.36) }, nRC: { value: 1.25 }
    };
    function nightMat(src) {
      const m = new THREE.MeshBasicMaterial({ map: src.map || null, color: src.color ? src.color.clone() : 0xffffff, fog: false,
        transparent: !!src.transparent, opacity: src.opacity ?? 1, side: THREE.DoubleSide, alphaTest: src.alphaTest || 0, depthWrite: src.depthWrite !== false });
      m.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, offU);
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vNW;')
          .replace('#include <fog_vertex>', '#include <fog_vertex>\nvNW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vNW;\nuniform vec3 nAmb, nPA, nCA, nPB, nCB, nPC, nCC;\nuniform float nRA, nRB, nRC;')
          .replace('#include <opaque_fragment>', 'float kA = 1.0 - smoothstep(0.0, nRA, distance(vNW, nPA));\nfloat kB = 1.0 - smoothstep(0.0, nRB, distance(vNW, nPB));\n'
            + 'float kC = 1.0 - smoothstep(0.0, nRC, distance(vNW, nPC));\noutgoingLight *= nAmb + nCA * kA * kA + nCB * kB * kB + nCC * kC * kC;\n#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => 'e3c4night';
      mats.push(m); return m;
    }
    const oBasic = (o) => { const m = new THREE.MeshBasicMaterial({ fog: false, ...o }); mats.push(m); return m; };
    const oBox = (w, h, d, x, y, z, m, par) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); par.add(b); return b; };
    const oPlane = (w, h, x, y, z, m, par, ry = 0, rx = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); par.add(p); return p; };
    // THE SCREENS (where e3c1 measured his two monitors in the model, masters/v19.0/screens.mjs): the left one a page of
    // results that the wheel scrolls (a tall page, its window moved by the texture's offset), the right one an article
    // until the click, then the thread
    const OSCR = { w: 0.655, h: 0.37, rep: 289 / 1100 };
    const scrList = tex(makeSearchListT(THREE, cnv)); scrList.repeat.set(1, OSCR.rep); scrList.offset.set(0, 1 - OSCR.rep);
    const scrArt = tex(makeArticleT(THREE, cnv)), scrForum = tex(makeForumT(THREE, cnv));
    const offM = new THREE.Group(); offM.position.set(1.967, 0, 0.997); offM.rotation.y = Math.PI; offG.add(offM);
    const offScr = new THREE.Group(); offM.add(offScr);
    const scrMatL = oBasic({ map: scrList }), scrMatR = oBasic({ map: scrArt });
    const scrL = oPlane(OSCR.w, OSCR.h, 1.015 + Math.sin(-2.843) * 0.018, 1.122, 1.242 + Math.cos(-2.843) * 0.018, scrMatL, offScr, -2.843);
    const scrR = oPlane(OSCR.w, OSCR.h, 0.318 + Math.sin(2.737) * 0.018, 1.122, 1.192 + Math.cos(2.737) * 0.018, scrMatR, offScr, 2.737);
    const cursor = oPlane(0.016, 0.022, 0, 0, 0.002, oBasic({ map: tex(makeCursorT(THREE, cnv)), transparent: true, depthWrite: false }), scrL);
    cursor.renderOrder = 4;
    // their glow on the desk, and the desk lamp's warm pool and its shade (painted light, no lamp)
    // (the desk's top is 0.825 m in Chad's model — measured off its triangles, masters/v22.0/cp10; e3c1's 0.748 lies
    // inside the table, where nothing laid on it can be seen)
    const ODESK = 0.825;
    const offGlow = oPlane(1.5, 0.9, 0.66, ODESK + 0.002, 0.85, oBasic({ color: 0x3f7fd0, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }), offScr, 0, -Math.PI / 2);
    { const lampG = new THREE.Group(); lampG.userData.off9 = 'lamp'; lampG.position.set(1.95, ODESK, 0.12); offG.add(lampG);
      const dark = oBasic({ color: 0x14141a });
      oBox(0.12, 0.018, 0.12, 0, 0.009, 0, dark, lampG);
      const arm = oBox(0.016, 0.36, 0.016, 0, 0.19, -0.02, dark, lampG); arm.rotation.x = 0.22;
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.12, 16, 1, true), oBasic({ color: 0xffd9a0, side: THREE.DoubleSide }));
      shade.position.set(0, 0.36, 0.06); shade.rotation.x = 0.5; lampG.add(shade);
      oPlane(0.7, 0.55, -0.12, 0.003, 0.12, oBasic({ color: 0xffc88a, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false }), lampG, 0, -Math.PI / 2); }
    // the medium's talisman from chapter 3, by the keyboard (on its left, clear of it and the mouse pad — their places
    // measured with the desk's): yellow paper, red brush strokes (makeFuT)
    const O_TAL = { x: 0.82, y: ODESK + 0.003, z: 0.22 };
    { const fu = new THREE.Mesh(new THREE.PlaneGeometry(0.072, 0.198), nightMat({ map: tex(makeFuT(THREE, cnv)), color: new THREE.Color(1, 1, 1) }));
      fu.rotation.set(-Math.PI / 2, 0, -0.32); fu.position.set(O_TAL.x, O_TAL.y, O_TAL.z); offG.add(fu); }
    // the city at night through the windows, all the way round (e3c1's)
    { const cityTex = tex(makeOfficeCity(THREE, cnv)); cityTex.wrapS = THREE.RepeatWrapping; cityTex.repeat.set(5, 1);
      const city = new THREE.Mesh(new THREE.CylinderGeometry(19, 19, 9, 48, 1, true), oBasic({ map: cityTex, side: THREE.BackSide }));
      city.position.set(3.7, 3.4, 2.1); city.userData.off9 = 'city'; offG.add(city); }
    // the stand-in: a dark room, his desk and two monitors where the model's stand (hidden the moment Chad's lands)
    const offOld = new THREE.Group(); offG.add(offOld);
    { const dk = oBasic({ color: 0x14161c, side: THREE.BackSide }); oBox(16, 3.2, 12, 1.3, 1.6, 0, dk, offOld);
      const desk = oBasic({ color: 0x5a5048 }), leg = oBasic({ color: 0x1e1f22 }), mon = oBasic({ color: 0x0a0b0d });
      oBox(1.9, 0.04, 0.85, 1.3, 0.73, 0.0, desk, offOld); oBox(0.04, 0.72, 0.75, 0.38, 0.36, 0.0, leg, offOld); oBox(0.04, 0.72, 0.75, 2.22, 0.36, 0.0, leg, offOld);
      for (const [x, z, ry] of [[0.952, -0.27, 0.299], [1.649, -0.22, -0.404]]) { const b = oBox(0.68, 0.4, 0.03, x, 1.122, z, mon, offOld); b.rotation.y = ry; }
      oBox(0.42, 0.02, 0.14, 1.17, 0.76, 0.22, leg, offOld); }
    parseOnce('filmoffice').then(gltf => {
      if (!alive) return;
      const g = gltf.scene.clone(true), nm = new Map();
      g.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = o.receiveShadow = false;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        const out = ms.map(m => { if (!nm.has(m)) nm.set(m, nightMat(m)); return nm.get(m); });
        o.material = Array.isArray(o.material) ? out : out[0];
      });
      offM.add(g); offOld.visible = false; if (offM.userData.again) g.traverse(q => { if (q.isMesh) ctx.props.aside([q]); });      /* (the new one landed first) */
    }).catch(err => { console.warn('filmoffice failed to load', err); ctx.loadFail && ctx.loadFail('filmoffice', err); });
    /* THE SAME OFFICE, MADE AGAIN (1 Jan 2027, Chad's R392): chapter 1's own new one (masters/up/e3c1/office/office.py, on his model's plan), with the pages he looks up here on its two screens; his model stays behind it, drawn only if this one never lands */
    if (ctx.props && ctx.props.place) ctx.props.place(offM, 'ph_off', { light: ['ph_offa', 'ph_offb'], shade: 'ph_offs', env: 'ph_offenv', film: 1.25, shine: 2, sun: [0, 1, 0], gain: 1.7, power: 0.0001, top: 2.4, lamp: 1, fog: false,
      with: () => [...offM.children.filter(o => o !== offScr && !/^place:/.test(o.name)), offOld, offGlow, offG.children.find(o => o.userData.off9 === 'city')].filter(Boolean), then: () => { offM.userData.again = 1;
      const LG = offG.children.find(o => o.userData.off9 === 'lamp'); if (LG) ctx.props.dress(offG, [['ph_desklamp', 2.24, ODESK, -0.08, -2.1, { h: 0.46, with: LG.children.slice() }]]);      /* (his desk lamp, a real one: it had been four boxes and a sheet of light) */
       for (const m of [scrMatL, scrMatR]) m.color.setRGB(0.5, 0.5, 0.5); } });
    // O2's tray: one of Chad's display trays, lying on the owner's glass, slid across to the lens
    const oTray = new THREE.Group(); oTray.visible = false; H.shopG.add(oTray);
    { const TRAY_T = 0.0973 * 0.225;                       // the scan's board depth (buildWorldH's TRAY.d) at the counters' scale
      H_TRAYS([[0, H.RCNT.top + 0.008 + TRAY_T / 2, 0, new THREE.Euler(-Math.PI / 2, -Math.PI / 2, 0, 'YXZ'), 0.225]], [], oTray); }

    const _oa = new THREE.Vector3(), _ob = new THREE.Vector3(), _oq = new THREE.Quaternion();
    const oS = (a, b, t) => smooth(cl01((t - a) / (b - a)));
    function oPut(px, py, pz, tx, ty, tz) {                           // the lens at p, looking at the target
      yaw.position.set(px, py, pz);
      yaw.rotation.y = Math.atan2(-(tx - px), -(tz - pz));
      pitch.rotation.x = Math.atan2(ty - py, Math.hypot(tx - px, tz - pz));
      camera.rotation.z = 0;
    }
    function oDay(p) { if (oLive.day !== p && kit) { oLive.day = p; kit.daylight(p, 0); } }
    /* how far from a screen to stand for it to fill THIS frame's width (a phone sees a third of a desktop's) */
    function oFit(w, h) {
      const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), th = tv * camera.aspect;
      return Math.max(0.42, (w / 0.86) / 2 / th, (h / 0.62) / 2 / tv);
    }
    function oScreen(m, d) {                                          // a screen's middle and a point d out along its face
      m.getWorldPosition(_oa); _ob.set(0, 0, 1).applyQuaternion(m.getWorldQuaternion(_oq)).multiplyScalar(d).add(_oa);
      return [_oa.clone(), _ob.clone()];
    }
    function oFlick(on) { for (const m of yLive.flick || []) m.visible = on; }
    /* O3's walk: off the escalator's top, through the railing's gap, along the corridor to her door — a curve through
       these points, walked at a pace eased in at the top and out at the door (arc length, so the steps are even) */
    const O_PATH = (() => {
      const P = [[-13.9, 6.25], [-13.35, 6.05], [-13.25, 5.2], [-12.7, 4.05], [-10.6, 3.35], [-6.0, 2.85], [-2.4, 2.45], [-0.5, 2.0], [-0.08, 1.62]]
        .map(([x, z]) => new THREE.Vector3(x, 0, z));
      const c = new THREE.CatmullRomCurve3(P, false, 'centripetal'); c.arcLengthDivisions = 400; return c;
    })();
    /* where the push through the door crosses the beads and passes under the bell: the times its cues land on */
    const oPushZ = (t) => 1.62 + (DATA.spawn.z - 1.62) * oS(O_T.push0, O_T.push1, t);
    for (const [key, zc] of [['beads', 0.12], ['bell', -0.19]]) {
      let a = O_T.push0, b = O_T.push1;
      for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (oPushZ(m) > zc) a = m; else b = m; }
      O_T[key] = +((a + b) / 2).toFixed(2);
    }
    /* an ease in, a steady walk, an ease out: a of the time to come up to pace, d to come down (distance, 0..1) */
    const eAD = (k, a, d) => { const v = 1 / (1 - a / 2 - d / 2);
      return v * (k < a ? k * k / (2 * a) : k > 1 - d ? (1 - a / 2 - d / 2) - (1 - k) * (1 - k) / (2 * d) : k - a / 2); };
    /* the ride: standing on a step (the escalator's own 0.6 m a second, yTick's), his eyes up the stair, then onto the
       floor he is arriving on — a function of the clock, so the walk can turn off the look it ends on */
    function oRide(t) {
      const E = yLive.escalator, L = E ? E.e0.distanceTo(E.e1) : 8.63;
      const u = Math.min(1, 0.5 + (E ? E.v : 0.6) * (t - O_T.o3) / L);
      const ex = E ? E.e0.x + (E.e1.x - E.e0.x) * u : -17, ey = (E ? E.e0.y + (E.e1.y - E.e0.y) * u : -2) + 1.58, ez = E ? E.z : 6.25;
      // CP10 (the phone photographs: the ride stared down the atrium at its far end the whole way up): up the stair at
      // first — the steps, the rails, the skylight, the far end's banner — and as his eyes clear the floor (26.3), round
      // onto the one lit shopfront at the far end of the corridor, the shop he says he had never noticed, settled on it by
      // 29.8 while "...a shop I had never noticed before" is said. Eased in yaw and pitch, not through a lerp of two points.
      const s = oS(26.3, 29.8, t), dx = 0 - ex, dy = 1.6 - ey, dz = 0.3 - ez;
      const yaw = Math.atan2(-dz, dx) * s, pit = Math.atan2(1.1, 4) * (1 - s) + Math.atan2(dy, Math.hypot(dx, dz)) * s;
      return { ex, ey, ez, tx: ex + 6 * Math.cos(pit) * Math.cos(yaw), ty: ey + 6 * Math.sin(pit), tz: ez - 6 * Math.cos(pit) * Math.sin(yaw) };
    }
    function oBegin() { oLive.on = true; oLive.where = ''; oLive.day = undefined; oLive.page = -1; }
    function oFrame(t, api) {
      if (!oLive.on) oBegin();
      api.handsRoot.visible = false;
      const where = t < O_T.o2 - 0.05 ? 'office' : t < O_T.o3 - 0.05 ? 'gm' : 'mall';
      oLive.where = where;
      offG.visible = where === 'office';
      oDay(where === 'gm' ? H_DAY : null);
      hLive.look = where === 'gm' && t >= O_T.o2c;
      const P = hLive.owner;
      if (P) { P.shakeAmp = 0; P.shakeT = t; }
      oTray.visible = where === 'gm' && t >= O_T.o2c - 0.05;
      oFlick(!(where === 'mall' && t > 34.4 && t < 38.6 && hash(Math.floor(t * 13), 47) < 0.42));
      // ---- O1 · his desk at night
      if (where === 'office') {
        // the wheel: three turns down the results, the fifth ("What is a Yin amulet?") left under the cursor
        const px = 120 * oS(2.6, 3.4, t) + 140 * oS(4.9, 5.6, t) + 120 * oS(6.4, 7.0, t);
        scrList.offset.y = 1 - OSCR.rep - px / 1100;
        // the cursor: drifting over the results, onto the fifth, the click at 8.2
        const ck = oS(6.9, 7.9, t), cx = 0.09 - 0.17 * ck + 0.012 * Math.sin(t * 0.9) * (1 - ck), cy = 0.04 - 0.05 * ck;
        cursor.position.set(cx, cy, 0.002); cursor.scale.setScalar(t >= 8.2 && t < 8.32 ? 0.85 : 1);
        const page = t >= 8.3 ? 1 : 0;
        if (page !== oLive.page) { oLive.page = page; scrMatR.map = page ? scrForum : scrArt; scrMatR.needsUpdate = true; }
        // the lens: in from behind his chair to both screens; down to the talisman by the keyboard; up to the results;
        // and, on the click, across to the thread, close enough on THIS screen to read it
        const [SL] = oScreen(scrL, 0), [SR, NR] = oScreen(scrR, oFit(OSCR.w, OSCR.h));
        const MIDx = (SL.x + SR.x) / 2, MIDy = (SL.y + SR.y) / 2, MIDz = (SL.z + SR.z) / 2;
        const TAL = { x: O_TAL.x, y: O_TAL.y, z: OFFZ + O_TAL.z };
        const k0 = oS(0, 4.2, t), cx0 = 1.38 + (1.30 - 1.38) * k0, cy0 = 1.32 + (1.25 - 1.32) * k0, cz0 = OFFZ + 1.30 + (0.80 - 1.30) * k0;
        const kT = oS(4.2, 5.4, t) * (1 - oS(5.8, 6.9, t)), kL = oS(5.8, 6.9, t) * (1 - oS(8.5, 9.6, t)), kR = oS(8.5, 10.4, t);
        const ax = MIDx + (TAL.x - MIDx) * kT + (SL.x - MIDx) * kL + (SR.x - MIDx) * kR;
        const ay = MIDy + (TAL.y - MIDy) * kT + (SL.y - MIDy) * kL + (SR.y - MIDy) * kR;
        const az = MIDz + (TAL.z - MIDz) * kT + (SL.z - MIDz) * kL + (SR.z - MIDz) * kR;
        const pk = oS(8.6, 11.0, t);
        oPut(cx0 + (NR.x - cx0) * pk, cy0 + (NR.y - cy0) * pk + 0.004 * Math.sin(t * 1.1), cz0 + (NR.z - cz0) * pk, ax, ay, az);
        return;
      }
      // ---- O2 · Golden Mile, shop to shop (World H, its own numbers + HX)
      if (where === 'gm') {
        // (the customer browsing the staff's counter stands 0.6 m further along it for the film: at her own place her
        // chatting hand came into the counter shot's desktop frame; oEnd puts her back)
        const G0 = hLive.cust && hLive.cust[0]; if (G0 && G0.group) G0.group.position.z = G0.o.z - 0.6;
        if (t < O_T.o2b) {                                          // the corridor, past the fronts, to the shop's glass
          const k = oS(O_T.o2, O_T.o2b + 0.6, t), x = HX - 11.0 + 4.6 * k, ph = (t - O_T.o2) * Math.PI * 2.1;
          oPut(x, 1.62 + 0.02 * Math.abs(Math.sin(ph)), 2.7 - 0.2 * k, x + 4.0, 1.45, 0.9 - 0.7 * k);
        } else if (t < O_T.o2c) {                                   // the staff's counter: amulets under the glass
          const k = oS(O_T.o2b - 0.4, O_T.o2c + 0.4, t), z = -1.45 - 1.1 * k, C = H.LCNT;
          oPut(HX - 2.35, 1.42, z, HX + (C.x0 + C.x1) / 2 - 0.05, 0.62, z - 0.25);
        } else {                                                    // the owner's counter: a tray slid across, his head shaking
          const k = oS(O_T.o2c, O_T.o3, t), z = -2.75;
          const sl = oS(20.2, 21.4, t);
          oTray.position.set(3.32 - 0.30 * sl, 0, z);
          oPut(HX + 2.18 + 0.14 * k, 1.43, z - 0.04, HX + 3.55, 1.2, z + 0.02);
          if (P) P.shakeAmp = 0.2 * oS(21.0, 21.3, t) * (1 - oS(22.4, 22.8, t));
        }
        return;
      }
      // ---- O3 · the old mall: up the escalator (standing on a step: its own 0.6 m a second), off at the top; the corridor
      if (t < O_T.o3b) {
        const R = oRide(t);
        oPut(R.ex, R.ey + 0.002 * Math.sin(t * 7), R.ez, R.tx, R.ty, R.tz);
        return;
      }
      if (t < O_T.door) {
        // off the step, through the gap, along the corridor: the path's arc walked eased in and out; the look three
        // metres ahead along it, a touch toward the shop fronts, and onto her door in the last of it
        const s = eAD(cl01((t - O_T.o3b) / (O_T.door - O_T.o3b)), 0.12, 0.16), p = O_PATH.getPointAt(Math.min(1, s), _oa);
        const ahead = O_PATH.getPointAt(Math.min(1, s + 0.12), _ob);
        const y0 = 1.58 + 0.04 * oS(O_T.o3b, O_T.o3b + 0.8, t), bob = 0.02 * Math.abs(Math.sin((t - O_T.o3b) * Math.PI * 1.9)) * (1 - oS(O_T.door - 1.0, O_T.door, t));
        const toDoor = oS(O_T.door - 3.6, O_T.door, t), kb = oS(O_T.o3b, O_T.o3b + 1.4, t);   // (kb: off the ride's look)
        let tx = ahead.x + (-0.04 - ahead.x) * toDoor, ty = 1.5 - 0.08 * toDoor, tz = ahead.z - 0.4 + (-1.38 - (ahead.z - 0.4)) * toDoor;
        const R = oRide(O_T.o3b);
        tx = R.tx + (tx - R.tx) * kb; ty = R.ty + (ty - R.ty) * kb; tz = R.tz + (tz - R.tz) * kb;
        oPut(p.x, y0 + bob, p.z, tx, ty, tz);
        return;
      }
      // ---- O4 · her door: a breath on the threshold, then in through the beads to where play begins, his eyes going to
      // the still figure behind the counter
      const k = oS(O_T.push0, O_T.push1, t), SP = DATA.spawn, z = oPushZ(t);
      const x = -0.08 + (SP.x + 0.08) * k, ph = (t - O_T.push0) * Math.PI * 1.9;
      const kk = oS(O_T.push1 - 1.6, O_T.end - 0.8, t), KE = yLive.keeper && yLive.keeper.head ? yLive.keeper.head.getWorldPosition(_ob) : null;
      const kx = KE ? KE.x : KEEP.x, ky = KE ? KE.y - 0.05 : 1.45, kz = KE ? KE.z : KEEP.z;
      const lx = x + 0.04 * (1 - k), ly = 1.42 - 0.06 * k, lz = z - 3;
      oPut(x, 1.62 + 0.018 * Math.abs(Math.sin(ph)) * oS(O_T.push0, O_T.push0 + 0.4, t) * (1 - oS(O_T.push1 - 0.6, O_T.push1, t)), z,
           lx + (kx - lx) * kk * 0.85, ly + (ky - ly) * kk * 0.85, lz + (kz - lz) * kk * 0.85);
      yin.bellSwing = t >= O_T.bell ? Math.exp(-(t - O_T.bell) * 1.6) : 0;
    }
    function oEnd() {
      oLive.on = false; oLive.where = ''; offG.visible = false; oTray.visible = false; hLive.look = false;
      if (hLive.owner) hLive.owner.shakeAmp = 0;
      { const G0 = hLive.cust && hLive.cust[0]; if (G0 && G0.group) G0.group.position.z = G0.o.z; }
      oFlick(true);
      scrMatR.map = scrArt; scrMatR.needsUpdate = true; oLive.page = -1;
    }
    const filmCtl = { frame: oFrame, end: oEnd, T: O_T };

