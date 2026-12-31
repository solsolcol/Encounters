    /* --------------------------------------------------------- the lights */
    /* the flare: one moving light high over the arc, its own object, so the
       shadows on the target boards swing as it drifts. The sky goes with it
       through kit.daylight — this is only the hot spot under it. */
    const flare = new THREE.PointLight(0xfff0d0, 0, 190, 1.35);
    flare.position.set(HIS.x, 48, -70); world.add(flare); owned.push(flare);
    /* (31 Dec 2026, Chad's R386: against the sky it stood as a flat grey disc with a cut edge, a bubble round the spark. A burning light has none: its heart is bright and it thins out to nothing, and it adds to the sky, never covers it) */
    const flareBall = new THREE.Mesh(new THREE.SphereGeometry(0.85, 24, 16),
      nfm({ color: 0xfff6e0, emissive: 0xfff0c0, emissiveIntensity: 3, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    flareBall.material.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a *= pow( clamp( dot( normalize( vNormal ), normalize( vViewPosition ) ), 0.0, 1.0 ), 3.0 );\n#include <opaque_fragment>'); }; flareBall.material.customProgramCacheKey = () => 'flareglow';
    flareBall.position.copy(flare.position); world.add(flareBall); flareBall.userData.smoke = true;      // (never twice in one place: tools/cells.mjs leaves it and its smoke out of the list of what stands here)
    /* v13.2, Chad: "the thing that shoots into the air, make it look more
       like a smokey bright red trail shooting into the sky, lighting up the
       sky." The climb had a white spark and nothing behind it, so what the
       eye got was a dot that moved — a trail is what says something was
       FIRED. It is a pool of billboards carrying one canvas-drawn puff (no
       download, CSP-safe), laid down along the arc as the spark climbs and
       aged on WALL time; the ones nearest the head keep the flare's own red
       and the old ones grey out and spread, which is what smoke lit from
       inside looks like. NormalBlending, never additive: additive smoke over
       a night sky is a bright streak, not smoke (the v8.8 law). */
    const puffTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d');
      const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0.00, 'rgba(255,255,255,0.95)');
      rg.addColorStop(0.35, 'rgba(255,255,255,0.45)');
      rg.addColorStop(0.72, 'rgba(255,255,255,0.12)');
      rg.addColorStop(1.00, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const TRAIL_N = 40, TRAIL_LIFE = 3.2;
    const trail = [];
    {
      const geo = new THREE.PlaneGeometry(1, 1);
      owned.push(geo); owned.push(puffTex);
      for (let i = 0; i < TRAIL_N; i++) {
        /* BASIC, not Standard: at midnight a lit smoke puff is black, and
           the whole point is that this smoke is lit from INSIDE by the
           motor — which is what `TRAIL_HOT` -> `TRAIL_COLD` says. */
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: puffTex, color: 0xffffff,
          transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        m.visible = false; m.renderOrder = 3;
        /* it animates its own transform every frame, so it must never be
           caught by a matrix freeze (the v8.8 law, stated beside the thing
           it protects) */
        m.userData.moves = true;
        m.userData.smoke = true; world.add(m); trail.push({ m, t: 1e9, s0: 1, hot: 0 });
      }
    }
    let trailN = 0, trailWall = 0, trailDrop = 0;
    const TRAIL_HOT = new THREE.Color(0xff5a2a), TRAIL_COLD = new THREE.Color(0x6b6f78);
    const _tc = new THREE.Color(), _tv = new THREE.Vector3(), _tp = new THREE.Vector3();
    /* one tick, on WALL time and idempotent within a frame, because it is
       driven from three places: `flareClimb` (play AND the film's climb
       track), `flareFrame` (play's burn) and `setFlare` (the film's burn).
       A film gets no `flareFrame` at all — updateNotes returns early under a
       cutscene — so a trail aged only there would hang frozen in the sky for
       the rest of the film. */
    function trailTick() {
      const now = performance.now() / 1000;
      const dt = trailWall ? Math.min(0.12, now - trailWall) : 0;
      trailWall = now;
      if (!dt) return;
      for (const p of trail) {
        if (p.t >= TRAIL_LIFE) { if (p.m.visible) p.m.visible = false; continue; }
        p.t += dt;
        const k = Math.min(1, p.t / TRAIL_LIFE);
        if (k >= 1) { p.m.visible = false; continue; }
        p.m.scale.setScalar(p.s0 * (1 + 2.6 * k));          // smoke spreads
        p.m.material.opacity = 0.70 * (1 - k) * (1 - k * 0.35);
        _tc.copy(TRAIL_HOT).lerp(TRAIL_COLD, Math.min(1, k / 0.45));
        p.m.material.color.copy(_tc);
        p.m.position.y += dt * 1.6;                          // it rises as it cools
        p.m.lookAt(camera.getWorldPosition(_tv));            // billboard
      }
    }
    function trailDropAt(x, y, z, k) {
      const p = trail[trailN++ % TRAIL_N];
      p.t = 0;
      /* SIZED BY ITS DISTANCE, exactly as `flareBallSize` sizes the spark and
         for the same reason (v13.0: a fixed world size is not a size). The
         first pass used `2.2 + 9 * k` — bigger the higher it went — and
         photographed as one fat cloud at the apex over a column of specks,
         because a 2.2 m puff eight metres away and an 11 m puff eighty-eight
         metres away are not the same picture. Set from the camera at the
         moment it is dropped, every puff subtends about the same angle and
         the column reads as one width all the way up. */
      p.s0 = Math.max(0.55, Math.min(4.0, camera.getWorldPosition(_tv).distanceTo(_tp.set(x, y, z)) * 0.040));
      p.m.position.set(x + (Math.random() - 0.5) * 0.7, y, z + (Math.random() - 0.5) * 0.7);
      p.m.scale.setScalar(p.s0);
      p.m.material.opacity = 0.70;
      p.m.material.color.copy(TRAIL_HOT);
      p.m.rotation.z = Math.random() * Math.PI * 2;
      p.m.visible = true;
    }
    function trailClear() {
      for (const p of trail) { p.t = 1e9; p.m.visible = false; }
      trailN = 0; trailDrop = 0;
    }
    const lineFill = new THREE.PointLight(0x30405a, 0.5, 26, 1.6); lineFill.position.set(HIS.x - 2, 4, 3); world.add(lineFill); owned.push(lineFill);

