    /* ================================================================ THE NIGHT'S SKY (masters/v32.0/parts/b_zzsky.js; the
       tracker's CP5.4; his R6 of the plan: "Do you see how incomplete your road and outdoor environment looks like": the
       sky was one flat gradient, no cloud, nothing lit from below). A PHOTOGRAPH OF A NIGHT SKY over this coast (w54sky,
       made for it and toned for the game's night: masters/v32.0/props/sky.py): broken low cloud, its undersides lit a
       dirty amber by the city and the airport, blue-black between with a few stars. Laid on a dome round the lens (it
       stands where the lens is, so it is infinitely far): the picture TWICE round, the second time mirrored, so each
       join meets itself; from 4 degrees under the horizon to 70 over it, a cap of its top row's own colour above. Drawn
       just after the engine's gradient dome and before everything else (no depth: the world stands in front of it), as
       episode 5 chapter 3's was. The next morning's flat keeps the engine's own morning sky.
       ITS SHARE BY THE LOOK (the head's presets): the village's edge brightest (its own lights lift the haze), the road,
       then under the tree and at the hill's foot, where the night is thickest. */
    const SKY54 = { g: new THREE.Group(), mat: null, cap: null, k: 0, want: 0.8, on: true };
    SKY54.g.name = 'the night sky (CP5.4)'; world.add(SKY54.g);
    const SKY_K = { VILLAGE: 0.92, ROAD: 0.8, TREE: 0.62, HILL: 0.72, MORNING: 0 };
    {
      const m = villagePic('w54sky', 1); m.side = THREE.FrontSide; m.depthWrite = false; m.depthTest = false; m.fog = false; SKY54.mat = m;
      const R = 130, NA = 96, NE = 18, e0 = -4 * Math.PI / 180, e1 = 70 * Math.PI / 180, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NE; j++) { const e = e0 + (e1 - e0) * j / NE;
        for (let i = 0; i <= NA; i++) { const a = 2 * Math.PI * i / NA;
          pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a));
          uv.push(a <= Math.PI ? a / Math.PI : 2 - a / Math.PI, (e1 - e) / (e1 - e0)); } }
      /* (wound so its faces look in at the lens: drawn front-sided, as chapter 3's was after its first form was culled
         from inside and never seen) */
      for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const band = new THREE.Mesh(g, m); band.name = 'the night sky'; band.renderOrder = -999; band.frustumCulled = false; SKY54.g.add(band);
      /* the cap: the picture's top row's own colour (sky.py prints it: 9, 11, 20), drawn as the band is (unlit) */
      const cg = new THREE.SphereGeometry(R, 48, 8, 0, Math.PI * 2, 0, Math.PI / 2 - e1 + 0.004); owned.push(cg);
      const cm = B({ color: 0xffffff, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false }); SKY54.cap = cm;
      const cap = new THREE.Mesh(cg, cm); cap.name = 'the night sky: its cap'; cap.renderOrder = -999; cap.frustumCulled = false; SKY54.g.add(cap);
    }
    const _skyC = new THREE.Color();
    function skyShare(k) { SKY54.k = k; if (SKY54.mat) SKY54.mat.color.setScalar(k);
      if (SKY54.cap) SKY54.cap.color.copy(_skyC.setRGB(9 / 255, 11 / 255, 20 / 255, THREE.SRGBColorSpace)).multiplyScalar(k); }
    skyShare(SKY_K.ROAD);
    /* every drawing: the dome where the lens is; seen only on the road's side of the world (never in his flat the next
       morning) and only once its picture has landed (a flat cap alone would be a lid); its share eased to the look's */
    function skyTick(camW, at) {
      SKY54.g.position.copy(camW);
      const want = SKY_K[lookNameW] != null ? SKY_K[lookNameW] : 0.8, on = at === 'R' && want > 0 && !!(SKY54.mat && SKY54.mat.map);
      if (SKY54.g.visible !== on) SKY54.g.visible = on;
      if (on && Math.abs(want - SKY54.k) > 0.002) skyShare(SKY54.k + Math.max(-0.02, Math.min(0.02, want - SKY54.k)));
    }
