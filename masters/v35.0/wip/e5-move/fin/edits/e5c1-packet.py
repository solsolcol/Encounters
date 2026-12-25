KEY = 'e5c1'
Y = 'c_yfilm.js'
E = [
(Y, "    FILMS1.keepsake = {\n",
"""    /* THE PACKET CAN BE SEEN (v35.0, R240). In the one shot that shows it, from over the plate, the candle's light lay twice on a white cloth already as bright as a cloth can be drawn: a third of a phone's picture was plain white, the plate had no rim and the thing the chapter turns on no edge. For that shot
       alone, from its cut to the next, the lens is stopped down as a camera's is before a flame: the cloth, the plate, the candles and the packet take less of the room's light (each its own paint, taken down and given back), and the flame's own halo is held; the candle's warmth is then what is seen on
       them. No light is touched, nothing else in the room, no other shot */
    const KDIM = { cloth: 0.36, plate: 0.42, packet: 0.66, candle: 0.55, glow: 0.42, pool: 0.75 };
    let kdimL = null, kdimOn = false;
    function keepDim1(on) {
      if (on === kdimOn) return; kdimOn = on;
      if (on) { kdimL = []; const got = new Set(), take = (g, k) => { if (g) g.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material)) if (m && m.color && !m.isShaderMaterial && !got.has(m)) { got.add(m); kdimL.push([m.color, m.color.clone(), k]); } }); };
        take(things.keepsake, KDIM.packet); take(things.plate, KDIM.plate); take(things.candle1, KDIM.candle); take(things.candle2, KDIM.candle); take(clothG, KDIM.cloth);
        for (const n of ['candle1', 'candle2']) for (const [w, k] of [['Glow', KDIM.glow], ['Pool', KDIM.pool]]) { const p = pools.find(q => q === things[n + w] || q.q === things[n + w] || (things[n + w] && q.q === things[n + w].q)); if (p) kdimL.push([p, p.o0, k]); }
        for (const [a, b, k] of kdimL) if (a.isColor) a.copy(b).multiplyScalar(k); else a.o0 = b * k; }
      else if (kdimL) { for (const [a, b] of kdimL) if (a.isColor) a.copy(b); else a.o0 = b; kdimL = null; }
      WORLD.candleLit('candle1', F1.film === 'keepsake' ? true : null);        // (the halo and the pool laid again at their strength of now)
    }
    FILMS1.keepsake = {
"""),
(Y, "        WORLD.cloth(1); WORLD.candleLit('candle1', true);\n        keepPho1(t, T);", "        WORLD.cloth(1); WORLD.candleLit('candle1', true); keepDim1(t >= T.place - 0.1 && t < T.turn);\n        keepPho1(t, T);"),
(Y, "      end() { f1Lens(PLAYFOV1); F1.beds = null; F1.film = ''; knotGlow1.m.opacity = 0;", "      end() { keepDim1(false); f1Lens(PLAYFOV1); F1.beds = null; F1.film = ''; knotGlow1.m.opacity = 0;"),
]
T = [(Y, "    let kdimL = null, kdimOn = false;", "    let kdimL = null, kdimOn = false; window.__KD = { K: KDIM, on: () => kdimOn, again() { keepDim1(false); keepDim1(true); } };")]
