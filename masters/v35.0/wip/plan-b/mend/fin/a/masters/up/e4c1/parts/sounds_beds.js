    /* ---- THE BEDS (CP11, §9.3): each set by the world he is in, the hour and the storm, and eased — a world's sound
       comes and goes over about a second, the after-rain over a few. The YARD by the hour (the light's preset: the
       insects thin as the storm comes; the paddies grow toward dusk) and, until v29.1, the luk thung RADIO in the stilt
       house, louder as he nears it (the lamps' falloff, v21.17: gone at R112); the ROOM's fan and tube on the room's own power, the RAIN on its zinc
       as the room's rain (light, then the downpour), and after the storm THE HUSH: nothing, then the after-rain's frogs
       and drips. In a film the beds go down: every film cues its own sound, written to its pictures. The order is
       DATA.ambience.beds'. */
    /* (v24.34) THE MUSIC IN PLAY, two beds of it: the yard's under the arrival and the call (until v29.1 it gave way to
       the stilt house's radio as he neared it; since R112 a dark one, steady over the whole yard, the radio gone), the room's under the consultation and the offering — and
       never under the chant or the storm, whose own sounds are the music then (the chant; the drone) — then low under the
       decision, coming in with the after-rain. Each eases over 2.5 s, as the after-rain does: music that cuts in or out
       with a step is heard as a mistake. MUS is each bed's level, priced against the voices (masters/v24.34/make.sh). */
    /* (v29.1, R112) the yard's dark bed is -21.5 LUFS as built (the khaen's was -17.7): 0.59 plays it where the khaen
       played, -26.1 LUFS, ~10 dB under the cast's speech before the duck (masters/v29.1/make.sh) */
    const MUS = { yard: 0.59, room: 0.23, decide: 0.5 };
    const bedMix = { yard: 0, paddy: 0, room: 0, rainl: 0, rainh: 0, after: 0, yardmus: 0, roommus: 0 };
    const bedStep = (v, a, b) => { const u = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return u * u * (3 - 2 * u); };
    function mixBeds(wdt, st) {
      if (!(wdt > 0)) return;
      const want = { yard: 0, paddy: 0, room: 0, rainl: 0, rainh: 0, after: 0, yardmus: 0, roommus: 0 };
      const w = worldOf(yaw.position.x);
      /* (v24.12: the storm film keeps the room's beds — it is the storm itself, the rain on the zinc at its loudest; every
         other film cues its own sound) */
      if (st !== 'cine' || FL.key === 'storm') {
        if (w === 'C') {
          const late = lookName === 'YARD2' ? 2 : lookName === 'YARD1' ? 1 : 0;
          want.yard = [0.3, 0.26, 0.2][late];
          want.paddy = [0.08, 0.13, 0.18][late];
          /* (v29.1, R112: the dark music the whole yard over, the radio gone from the stilt house) */
          want.yardmus = MUS.yard;
          if (play.called) want.rainl = 0.2;          // the first drops on the sala's roof as his number comes (CP13: silent)
        } else if (w === 'R') {
          const rk = room.rainK || 0;
          want.room = 0.22 * Math.max(room.fanSpeed || 0, room.tubeK || 0);
          want.rainl = 0.5 * Math.min(1, rk / 0.3) * (1 - 0.8 * bedStep(rk, 0.6, 1));
          /* (CP12, priced against the voices: at 0.55 the downpour, the room and the drone summed to −20 dBFS in the band
             a voice lives in, and Pong's whisper had 5 dB over it through the duck; at 0.40 it has 8, the cast's speech 12) */
          want.rainh = 0.40 * bedStep(rk, 0.55, 1);
          /* on WALL time (CP13: the chapter clock stands still under the decision, so the after-rain never came) */
          if (phase === 'decide' && rk < 0.02) { if (hushAt < 0) hushAt = wallNow(); } else hushAt = -1;
          want.after = hushAt >= 0 && wallNow() - hushAt > 2.5 ? 0.3 : 0;
          want.roommus = phase === 'consult' || phase === 'items' ? MUS.room : phase === 'decide' && want.after > 0 ? MUS.room * MUS.decide : 0;
        }
      }
      for (const k in bedMix) bedMix[k] += (want[k] - bedMix[k]) * (1 - Math.exp(-wdt / (k === 'after' || k === 'yardmus' || k === 'roommus' ? 2.5 : 0.9)));
      const B = DATA.ambience.beds;
      B[0][1] = bedMix.yard; B[1][1] = bedMix.paddy; B[2][1] = bedMix.room; B[3][1] = bedMix.rainl;
      B[4][1] = bedMix.rainh; B[5][1] = bedMix.after; B[6][1] = bedMix.yardmus; B[7][1] = bedMix.roommus;
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

