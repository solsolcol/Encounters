    /* ============================================== THE HANUMAN SHOP (CP7, §4.3)
       He comes back to the shop he knows best; the owner has something new. Its stand on the counter, the press, and
       THE HANUMAN EXPERIENCE on the chapter clock from the press (S1·09: "an overwhelming urge, as if something wanted to
       enter"), his look his own all through it:
         0.0  the weight of it: a low hum out of the bronze, a glint in its eyes, his hand unsteady
         0.6  THE SURGE: the shop's light goes to gold and buzzes, the counter's glass rattles, embers come off it, his
              heart jumps
         1.8  THE ROAR, IN HIS MIND: heard from inside, enormous; a gold flash, a ring out of the piece past the frame, his
              head knocked back, the picture smearing, every sound in the shop gone under water
         2.2  THE VISION: Chad's Hanuman, huge, in gold fire, rising before him wherever he looks (drawn over the room)
         3.4  "Something... roared. Inside me."
         4.0  THE URGE: he closes both hands round it; something wants to come in (the banner, the drain); the lens drawn
              in toward it; the heart racing — and the hands begin to move on their own (chapter 2's hands, again)
         then "No... no... it wants to come in..." and LET GO — the timed press (CP3's words): wait for it, then let go AT
              ONCE. Too soon and its grip tightens; too late and it surges; either costs him and it comes again; a third
              miss lets it go for him, at the price. On the release his hands open, it falls on the glass, the vision
              bursts into embers, 0.4 s of nothing — then the shop again, the light back, the owner: "Eh! Boy!"
       Every beat is cancelled by a reset (`run`), and an experience is never resumed half-way (§8): a Continue lands
       on the piece back on its stand. */
    function ownerShows() {
      if (phase !== 'han' || hanX.shown) return false;
      hanX.shown = true;                                         // once (CP11)
      // he brings it up from under the counter as he calls him over: on the velvet a beat into his line, and it is
      // there to be picked up once he has finished saying it
      queueLine('ow4new', () => {
        personTalk(hLive.owner, SECS.ow4new);
        after(1.7, () => { standShow(true); if (worldSfx) worldSfx('y4setdown', 0.55, 1, panAt(HX + H.LPT.x, H.LPT.z)); });
        after(2.3, () => setPhase('hanHold'));
      });
      return true;
    }
    function pickHanuman() {
      if (phase !== 'hanHold' || hanX.on || hanX.released || stand.k < 0.9) return false;
      hanStart();
      return true;
    }
    function hanStart() {
      if (hanX.on || !kit) return;
      const run = ++hanX.run;
      const at = (t, fn) => after(t, () => { if (run === hanX.run && hanX.on) fn(); });
      hanX.on = true; hanX.released = false; hanX.tries = 0;
      kit.root(true); kit.objective(null);
      if (kit.waypoint) kit.waypoint(null);
      standShow(false, true);                                         // from the velvet into his hand
      hanHeldShow('hand');
      setPhase('hanHold', 'held'); kit.objective(null);
      // THE WEIGHT OF IT
      if (worldSfx) worldSfx('h4rumble', 0.7, 1, 0);
      kit.tremble(0.18, { secs: 0.5 });
      hanX.glintT = 0;
      at(0.6, () => {                                                 // THE SURGE
        kit.daylight(H_GOLD, 0.9);
        hanX.goldTo = 1; hanX.embTo = 1;
        if (worldSfx) { worldSfx('h4surge', 0.75, 1, 0); worldSfx('h4rattle', 0.55, 1, panAt(HX + H.LPT.x, H.LPT.z)); worldSfx('h4embers', 0.5, 1, 0); }
        kit.tremble(0.5, { secs: 0.6 });
        if (kit.pulse) kit.pulse({ bpm: 98, secs: 0.8, erratic: 0.1, sound: 'y4heart', vol: 0.5, kick: true });
      });
      at(1.8, () => {                                                 // THE ROAR, IN HIS MIND
        if (worldSfx) { worldSfx('h4roarin', 0.95, 1, 0); worldSfx('h4ring', 0.7, 1, 0); }
        if (kit.flash) kit.flash({ color: 'rgba(255,200,96,0.6)', secs: 0.7 });
        hanX.ring = 0; hanX.kick = 0.075; hanX.uwTo = 1;
        if (kit.smear) kit.smear(0.55, { secs: 0.25 });
        kit.tremble(0.95, { secs: 0.25 });
        if (kit.pulse) kit.pulse({ kick: true });
      });
      at(2.2, () => { visShow(true); if (worldSfx) worldSfx('h4embers', 0.42, 0.9, 0); });   // THE VISION
      at(2.7, () => { if (kit.smear) kit.smear(0.2, { secs: 1.2 }); kit.tremble(0.55, { secs: 1.0 }); });
      at(3.4, () => queueLine('z4roar'));
      at(4.0, () => {                                                 // THE URGE
        hanHeldShow('clasp');
        if (kit.pray) kit.pray(true, { secs: 0.9, y: -0.33 });
        // (no presence drain here — CP7: its banner lay across the vision's face on a phone, and it went on charging
        // while he read the brief; the urge's price is the LET GO itself)
        hanX.fovTo = 1;
        if (kit.pulse) kit.pulse({ bpm: 128, secs: 6, erratic: 0.25 });
      });
      at(5.0, () => { if (kit.hands) kit.hands(0.28, { secs: 3.5 }); kit.tremble(0.7, { secs: 2.0 }); });
      at(5.2, () => { queueLine('z4urge'); queueFn(() => hanLetGo(run)); });
    }
    function hanLetGo(run) {
      if (run !== hanX.run || !hanX.on || hanX.released || !kit) return;
      const first = hanX.tries === 0;
      // when the window comes is not his to know: 1.0–2.4 s, a different moment each try; it stays open 0.75 s
      // (2.5–3.9 s: the pull's take peaks 2.5 s in, and cued from START it must peak INSIDE the window — CP11: with
      // 1.0–2.4 it peaked after the window had closed in half the tries)
      const open = 2.5 + 1.4 * hash(hanX.run * 7 + hanX.tries, 59);
      /* v22.3 (L3-1): the pull belongs to its own attempt — cued from START so it peaks on LET GO, and taken back the
         moment that attempt ends without it (an early press left it cued, so it peaked inside the NEXT attempt's
         "Hold…", where answering it was another early miss) */
      const att = { live: true, src: null };
      kit.event({
        kind: 'timed', label: W.evLetGo, brief: first ? W.evLetGoBrief : undefined, demo: 'wait', low: true,
        waitWord: W.evLetGoWait, goWord: W.evLetGoGo, open, close: open + 0.75, guard: 0.35,   // (a double tap on START is not a press)
        // the pull builds to its peak 2.5 s into its take: cued so the peak lands on LET GO
        onBegin: () => after(Math.max(0, open - 2.5), () => { if (att.live && run === hanX.run && hanX.on && worldSfx) att.src = worldSfx('h4pull', 0.72, 1, 0); })
      }).then(r => {
        att.live = false;
        if (r && r.aborted) { srcFade(att.src, 0.3); return; }     // (a faint: nothing paid, no retry)
        if (run !== hanX.run || !hanX.on || hanX.released) return;
        // (v22.3, L7-5: the card says how it went — at once, or in the end)
        if (r && r.ok) { kit.conduct({ s: 3, note: first ? W.noteLetGo : W.noteLetGoLater }); hanRelease(run); return; }
        srcFade(att.src, 0.35);                                     // the pull that was building for this window goes with it
        hanX.tries++;
        const early = !!(r && r.early);
        // too soon: its grip tightens (the hands pulled further); too late: it surges (the gold, the buzz) — either
        // costs him, and it comes again
        kit.award('sanity', early ? -4 : -6, { minigame: true });
        if (getState() !== 'play') return;                          // v22.3 (L1-4): a price that fainted him ends the beat
        if (kit.flash) kit.flash({ color: 'rgba(255,190,80,0.45)', secs: 0.5 });
        if (worldSfx) worldSfx(early ? 'h4rattle' : 'h4surge', 0.62, 1, 0);
        if (kit.pulse) kit.pulse({ kick: true });
        if (kit.hands) { kit.hands(0.46, { secs: 0.4 }); after(0.9, () => { if (run === hanX.run && !hanX.released && kit.hands) kit.hands(0.3, { secs: 1.2 }); }); }
        kit.tremble(1.1, { secs: 0.2 }); after(0.6, () => { if (run === hanX.run && !hanX.released) kit.tremble(0.75, { secs: 0.6 }); });
        hanX.kick = 0.04;
        // (paid in the same moment the bookmark moves to 'done': CP11 paid it 0.8 s before, inside an autosave's reach)
        // (v22.3, L7-5: and the third miss's own kind — three presses before LET GO lit are not "too long")
        if (hanX.tries >= 3) { after(0.8, () => { if (run !== hanX.run || hanX.released) return; kit.conduct({ s: -3, note: early ? W.noteEarly : W.noteLate, minigame: true }); hanRelease(run); }); return; }
        after(1.4, () => hanLetGo(run));
      });
    }
    function hanRelease(run) {
      if (run !== hanX.run || hanX.released || !kit) return;
      hanX.released = true;
      // his hands open and it falls onto the glass, lying where it fell
      if (kit.hands) kit.hands(0, { secs: 0.25 });
      if (kit.pray) kit.pray(false, { secs: 0.5 });
      hanHeldShow(null);
      dropShow(true);
      if (worldSfx) { worldSfx('h4clatter', 0.8, 1, panAt(HX + H.LPT.x, H.LPT.z)); worldSfx('h4burst', 0.85, 1, 0); }
      if (kit.flash) kit.flash({ color: 'rgba(255,236,190,0.7)', secs: 0.45 });
      hanX.vis.burst = 0.0001;                                       // the vision bursts into embers and is gone
      hanX.embTo = 0; hanX.goldTo = 0; hanX.silent = 1; hanX.fovTo = 0;
      kit.tremble(0, { secs: 0.4 });
      if (kit.smear) kit.smear(0, { secs: 0.6 });                     // (CP11: left at 0.2 into World T, a minute of trails)
      if (kit.pulse) kit.pulse({ bpm: 84, secs: 2.5, erratic: 0 });
      after(0.45, () => { if (run !== hanX.run) return; hanX.silent = 0; hanX.uwTo = 0; kit.daylight(H_DAY, 1.6); });
      after(3.0, () => { if (run === hanX.run && kit.pulse) kit.pulse({ vol: 0.2 }); });
      after(5.0, () => { if (run === hanX.run && kit.pulse) kit.pulse(null); });
      setPhase('hanHold', 'done'); kit.objective(null);
      queueGap(1.1);
      queueLine('ow4ok', () => personTalk(hLive.owner, SECS.ow4ok));
      queueLine('z4go', () => after(SECS.z4go + 0.3, () => runOut()));
    }
    function runOut() {
      if (phase !== 'hanHold' || !kit) return;
      hanX.on = false;
      const done = () => { runEnd(); toWorld('T', false); };
      if (!kit.film || !kit.film('runout', { onDone: done })) done();
    }
    /* World H as a Continue finds it (§8): before the owner calls, the stand empty; after, the piece on its stand; once
       it has been let go, the piece lying on the glass and his last words still to say, then the run (the film is never
       resumed half-way either) */
    function hEnter(at, tag) {
      hanReset();
      if (at === 'hanHold' && tag !== 'done') standShow(true, true);
      // (his last words and the run are queued once, by toWorld after its warm: CP11 queued them here too, so a Continue
      // said 'I have to go' twice and, on a slow phone, ran the film under the black)
      if (at === 'hanHold' && tag === 'done') { hanX.released = true; dropShow(true); }
    }
    function hanReset() {
      hanX.run++;
      Object.assign(hanX, { on: false, released: false, shown: false, tries: 0, uw: 0, uwTo: 0, gold: 0, goldTo: 0, emb: 0, embTo: 0,
                            glintT: -1, ring: -1, fovK: 0, fovTo: 0, silent: 0 });
      if (hanX.kick || hanX.kickWas) { pitch.rotation.x -= hanX.kickWas; hanX.kick = hanX.kickWas = 0; }
      if (hanX.pushWas.p || hanX.pushWas.y) { pitch.rotation.x -= hanX.pushWas.p; yaw.rotation.y -= hanX.pushWas.y; hanX.pushWas.p = hanX.pushWas.y = 0; }
      Object.assign(hanX.vis, { on: false, t: 0, placed: false, burst: 0 });
      hanVis.visible = visHalo.visible = visEmb.visible = false;
      hanHeldShow(null);
      standShow(false, true); dropShow(false);
      glint.visible = false; hRing.visible = false; for (const e of hEmb) e.sp.visible = false;
      for (const m of hanMats) m.emissiveIntensity = 0;
      if (camera.fov !== BASE_FOV && getState() !== 'cine') { camera.fov = BASE_FOV; camera.updateProjectionMatrix(); }
      hAmb.at = 0; hAmb.seed = 0;
      mixH.air = mixH.walla = mixH.mall = mixH.radio = 0;
      runLive.on = false; hLive.look = false; doorsTo(0);
    }

    /* ============================================== THE RUN-OUT (kit.film('runout'), 23.2 s)
       Every picture a function of the film's clock (runFrame), so a seek, a skip and a slow phone land on the same
       frame (the merit film's shape); his own start (where he stood when he let go) is read once, at its first frame.
         R1 0–3.5    the whip-turn from the counter, and out through the door — the leaves swinging out, the shop's bell
         R2 3.5–7.9  from the corridor, back through the open door: the staff man and the customers turned to it; the
                     staff man, "Boss... what happened to him?"
         R3 7.9–12.8 his eyes, running west down the corridor; a shopper coming the other way steps back against the
                     shopfronts and turns to watch him go, a column at his left shoulder
         R4 12.8–23.2 the corridor's end: the lifts and the mall's directory — he stops, bent over, out of breath, and
                     lifts his head; "I couldn't let anyone see me like that. Not again. Not in public." Black. */
    const RF = { whip0: 0.15, whip1: 0.75, out: 3.5, stare1: 7.9, acc: 8.4, coast: 11.32, stop: 12.82, bend: 14.2, up0: 17.2, up1: 19.4, end: 23.2,
                 x0: HX - 1.8, run: 0, vmax: 2.4, stopX: 0, stopZ: 2.45 };
    const runLive = { on: false, p0: null, path: null, shot: '' };
    const angTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
    function runBegin() {
      runLive.on = true; hLive.look = true; runLive.shot = '';
      runLive.p0 = { x: yaw.position.x, z: yaw.position.z, y: yaw.rotation.y, p: pitch.rotation.x };
      runLive.path = new THREE.CatmullRomCurve3([new THREE.Vector3(yaw.position.x, 0, yaw.position.z), new THREE.Vector3(HX + 0.35, 0, -1.0),
                                                 new THREE.Vector3(HX + 0.02, 0, 0.12), new THREE.Vector3(HX - 0.9, 0, 1.75)], false, 'centripetal');
      personTalk(hLive.owner, 2.4);
    }
    function runEnd() {
      runLive.on = false; hLive.look = false; runLive.shot = '';
      doorsTo(0);
      camera.rotation.z = 0;
      for (let i = 0; i < hLive.cust.length; i++) { const P = hLive.cust[i]; if (P) P.group.rotation.y = CUST[i].ry; }
    }
    function hSet(x, y, z, ry, px, roll) {
      yaw.position.set(x, y, z); yaw.rotation.y = ry; pitch.rotation.x = px; camera.rotation.z = roll || 0;
    }
    function hAim(x, y, z, tx, ty, tz, roll) {
      const dx = tx - x, dy = ty - y, dz = tz - z;
      hSet(x, y, z, Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz)), roll);
    }
    function runDist(t) {                                            // metres run west down the corridor by film time t
      const a = RF.acc - RF.stare1, c = RF.coast - RF.acc, d = RF.stop - RF.coast, v = RF.vmax;
      const u = t - RF.stare1;
      if (u <= 0) return 0;
      if (u < a) return 0.5 * v * u * u / a;
      if (u < a + c) return 0.5 * v * a + v * (u - a);
      const w = Math.min(d, u - a - c);
      return 0.5 * v * a + v * c + v * w - 0.5 * v * w * w / d;
    }
    function walkerFilm(t) {
      const P = hLive.walker; if (!P || !P.ready) return;
      // out of the lift lobby at the corridor's west end, east along the shopfronts' side; he steps back against them as
      // the running man comes at him and turns his head to follow him past
      /* (v22.3, L3-2: he is in the corridor from the cut to R3 — he used to come into a landscape screen's R2 out of
         nothing at 15 m; and as he steps back he STOPS: his walk went on at full speed under a take slowed to 40 %, a
         0.75 m glide. Now he slows to a stand and steps back 0.4 m, and his take runs at the ground he covers along the
         way he faces — the v9.3 law) */
      const ASIDE = (u) => smooth(cl01((u - 9.0) / 1.0)) * (1 - smooth(cl01((u - 11.4) / 1.0)));
      const aside = ASIDE(t);
      let held = 0;                                                  // the time he has stood still, ∫ aside
      if (t > 9.0) { const n = 24, h = (t - 9.0) / n; for (let i = 0; i < n; i++) held += ASIDE(9.0 + (i + 0.5) * h) * h; }
      const x = -9.6 + 1.15 * (Math.max(0, t - RF.stare1) - held), ry = Math.PI / 2 - 0.5 * aside;
      P.group.visible = t >= RF.stare1;
      P.group.position.set(x, 0, 1.45 - 0.4 * aside);
      P.group.rotation.y = ry;
      const e = 0.02, vz = -0.4 * (ASIDE(t + e) - ASIDE(t - e)) / (2 * e), vx = 1.15 * (1 - aside);
      if (P.idle && hLive.walkDur) P.idle.setEffectiveTimeScale((vx * Math.sin(ry) + vz * Math.cos(ry)) * hLive.walkDur / WALK.stride);
    }
    function runFrame(t, api) {
      if (!runLive.on) runBegin();
      if (api && api.handsRoot) api.handsRoot.visible = false;
      if (api && api.armR) api.armR.visible = false;
      // the door, pushed open as he reaches it, standing open through the stare, back on its closer after
      doorsTo(t < 2.25 ? 0 : t < 2.7 ? smooth((t - 2.25) / 0.45) : t < 8.0 ? 1 : 1 - 0.85 * smooth(cl01((t - 8.0) / 2.6)));
      walkerFilm(t);
      // the customers turn to the door as he runs out of it (and stay turned)
      for (let i = 0; i < hLive.cust.length; i++) {
        const P = hLive.cust[i]; if (!P) continue;
        const c = CUST[i], want = Math.atan2(0 - c.x, 0.2 - c.z), k = smooth(cl01((t - 1.0) / 1.2));
        P.group.rotation.y = c.ry + angTo(c.ry, want) * k;
      }
      const P0 = runLive.p0;
      if (t < RF.out) {
        runLive.shot = 'R1';
        const doorYaw = Math.atan2(-(HX - P0.x), -(0.2 - P0.z));
        if (t < RF.whip1) {
          const k = cl01((t - RF.whip0) / (RF.whip1 - RF.whip0)), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          hSet(P0.x, 1.6, P0.z, P0.y + angTo(P0.y, doorYaw) * e, P0.p + (-0.03 - P0.p) * e, 0);
        } else {
          const u = cl01((t - RF.whip1) / (RF.out - RF.whip1)), e = u < 0.3 ? u * u / 0.6 : u - 0.15;   // a quick start, then running
          const s = Math.min(1, e / 0.85), p = runLive.path.getPointAt(s), tg = runLive.path.getTangentAt(Math.min(0.999, s + 0.04));
          const yawRun = doorYaw + angTo(doorYaw, Math.atan2(-tg.x, -tg.z)) * smooth(cl01(u * 2.2));
          const ph = (t - RF.whip1) * Math.PI * 2.7;
          hSet(p.x, 1.6 - 0.02 * cl01(u * 4) + 0.032 * Math.abs(Math.sin(ph)), p.z, yawRun + 0.03 * Math.sin(ph * 0.5), -0.03 - 0.02 * smooth(cl01(u * 3)),
               0.016 * Math.sin(ph * 0.5));
        }
      } else if (t < RF.stare1) {
        runLive.shot = 'R2';
        // from the corridor, looking back in through the open door: the staff man and the woman at his counter
        const k = smooth(cl01((t - RF.out) / (RF.stare1 - RF.out)));
        hAim(HX + 1.6 - 0.25 * k, 1.5, 1.95 - 0.3 * k, HX - 3.0, 1.32, -2.45);
      } else if (t < RF.stop) {
        runLive.shot = 'R3';
        const d = runDist(t), ph = (t - RF.stare1) * Math.PI * 2.8, run = cl01((RF.stop - t) / 1.2);
        const x = RF.x0 - d, z = 1.9 + (RF.stopZ - 1.9) * cl01(d / RF.run);
        // a glance at the shopper as he goes past him (to his right)
        const glance = -0.32 * smooth(cl01((t - 9.5) / 0.5)) * (1 - smooth(cl01((t - 10.6) / 0.6)));
        hSet(x, 1.6 + run * (0.034 * Math.abs(Math.sin(ph)) - 0.015), z, Math.PI / 2 + glance + run * 0.035 * Math.sin(ph * 0.5), -0.04, run * 0.018 * Math.sin(ph * 0.5));
      } else {
        runLive.shot = 'R4';
        // stopped; bent over, the floor's tiles; his breath; then his head up — the lifts, the mall's directory
        const bend = smooth(cl01((t - RF.stop) / (RF.bend - RF.stop))), up = smooth(cl01((t - RF.up0) / (RF.up1 - RF.up0)));
        const pant = Math.sin((t - RF.stop) * Math.PI * 2 * (1.5 - 0.6 * cl01((t - RF.stop) / 8))) * (0.014 - 0.008 * up);
        const y = 1.6 - 0.32 * bend + 0.22 * up + pant, px = -0.04 - 0.66 * bend + 0.6 * up;
        hSet(RF.stopX, y, RF.stopZ, Math.PI / 2 - 0.06 * bend + 0.04 * up, px, 0.012 * Math.sin((t - RF.stop) * 1.7) * (1 - up));
      }
    }
    RF.run = runDist(RF.stop); RF.stopX = RF.x0 - RF.run;            // where the run ends is where the corridor's end shot stands
    const runCtl = { begin: runBegin, end: runEnd, frame: runFrame, F: RF, staffSays: () => personTalk(hLive.staff, SECS.sm4what) };

