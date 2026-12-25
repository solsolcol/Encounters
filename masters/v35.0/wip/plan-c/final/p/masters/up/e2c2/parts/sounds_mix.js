    /* --------------------------------------------------------- the mix ---
       The pocket's loops and the hall's are written into the chapter's
       declared beds. `hallK` is what a cut to the bunk takes to zero;
       `kitchenK` follows the player toward the servery. */
    let showerVol = 0, tickVol = 0, hallK = 1, kitchenK = 0.5;
    function mixBeds() {
      for (const b of DATA.ambience.beds) {
        if (b[0] === 'showerrun') b[1] = showerVol;
        if (b[0] === 'clocktick') b[1] = tickVol;
        if (b[0] === 'cookamb') b[1] = 0.26 * hallK;
        if (b[0] === 'cookchat') b[1] = 0.30 * hallK;
        if (b[0] === 'kitchen') b[1] = (0.10 + 0.22 * kitchenK) * hallK;
      }
    }
    function setNight(on) {
      pocket.visible = on;
      sleeperRoot.visible = on;
      blanket.visible = on;
      if (!on) showHim(false);
      nightLight.intensity = on ? 1.8 : 0;
      blockLight.intensity = on ? 1.6 : 0;
      nbLight.intensity = on ? 1.4 : 0;
      balcLight.intensity = on ? 6 : 0;
      if (!on) setShowerFx(false);
      for (const L of tubeLights) L.intensity = on ? 0 : TUBE_I;
      for (const t of tubes) t.material.emissiveIntensity = on ? 0 : 1.4;
      hallK = on ? 0 : 1; showerVol = 0; tickVol = on ? 0.35 : 0; mixBeds();
      clock.set('03:00');
    }
    function setShower(on, vol = 0.6) { showerVol = on ? vol : 0; setShowerFx(on && vol > 0.05); mixBeds(); }

