KEY = 'e5c1'
W = 'b_world.js'; Y = 'c_yfilm.js'
E = [
# the flames stand on their wicks whatever they are seen from: a flame is a card that turns to the lens, and it was held by its middle, so from over the plate it burned beside the candle
(W, "        const fl = new THREE.Sprite(fm); fl.position.set(c.x, c.y + 0.255, c.z); fl.scale.set(0.022, 0.045, 1); herThingsG.add(fl);\n        pools.push({ q: fl, m: fm, o0: 1, look: n }); things[n + 'Flame'] = fl;\n",
"""        /* (v35.0: held by its foot, on the wick (its tip 0.24 up, 1.7 mm aside, measured in the file): held by its middle a hand over the plate saw it burn beside the candle. From the side it stands where it stood, to a millimetre) */
        const fl = new THREE.Sprite(fm); fl.center.set(0.5, 0.06); fl.position.set(c.x + 0.0017, c.y + 0.2352, c.z); fl.scale.set(0.022, 0.045, 1); herThingsG.add(fl);
        pools.push({ q: fl, m: fm, o0: 1, look: n }); things[n + 'Flame'] = fl;
"""),
# a soft shade under what stands on the cloth
(W, "        things[n + 'Pool'] = pool(c.x, c.y + 0.003, c.z, 0.7, 0.7, 0xffa050, 0.3, { parent: herThingsG, look: n }); }\n",
"""        things[n + 'Pool'] = pool(c.x, c.y + 0.003, c.z, 0.7, 0.7, 0xffa050, 0.3, { parent: herThingsG, look: n }); }
      /* WHAT STANDS ON THE CLOTH DARKENS IT WHERE IT TOUCHES (v35.0): nothing there had a shadow under it (no lamp here casts one), and in the one shot from over the plate the plate, the packet and the candles lay on the cloth as if cut out and put there. A soft shade under each, drawn out a finger's breadth to the side
         away from the candle that burns; under the packet only while it lies on the plate (worldTick) */
      { const shadeTex = (() => { const [c, x] = wCanvas(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.62, 'rgba(255,255,255,0.92)'); g.addColorStop(0.82, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })(), F = ON_CLOTH.candle1;
        const shade = (P, y, w, d, k, out, rz) => { const l = Math.hypot(P.x - F.x, P.z - F.z) || 1; return pool(P.x + (P.x - F.x) / l * out, CLOTH_Y + y, P.z + (P.z - F.z) / l * out, w, d, 0x140c06, k, { map: shadeTex, add: false, parent: clothG, rz }); };
        shade(ON_CLOTH.plate, 0.0018, 0.198, 0.198, 0.5, 0.016); shade(ON_CLOTH.candle1, 0.0018, 0.076, 0.076, 0.5, 0); shade(ON_CLOTH.candle2, 0.0018, 0.078, 0.078, 0.5, 0.005);
        things.packetShade = shade(ON_CLOTH.plate, 0.0168, 0.104, 0.094, 0.46, 0.0165, 0.6).q; things.packetShade.visible = false; }
"""),
(W, "      fanAng += dt * 7.2;",
"""      /* (v35.0: the packet's shade, while the packet, red or wrapped in white, lies on the plate; and a flame seen from high over it leans as its candle does and is seen shorter) */
      if (things.packetShade) things.packetShade.visible = [things.keepsake, things.packetWhite].some(o => o && o.visible && Math.abs(o.position.x - ON_CLOTH.plate.x) < 0.01 && Math.abs(o.position.z - ON_CLOTH.plate.z) < 0.01 && Math.abs(o.position.y - CLOTH_Y - 0.018) < 0.006);
      { const e = cam.matrixWorld.elements, hi = Math.max(0, Math.min(1, (e[9] - 0.5) / 0.25));
        for (const n of ['candle1Flame', 'candle2Flame']) { const f = things[n]; if (!f || !f.visible) continue; let r = 0;
          if (hi > 0) { _rP.copy(f.position).project(cam); const ax = _rP.x, ay = _rP.y; _rP.copy(f.position); _rP.y += 0.03; _rP.project(cam); r = -hi * Math.atan2((_rP.x - ax) * (cam.aspect || 1), _rP.y - ay); }
          f.material.rotation = r; f.scale.y = 0.045 * (1 - 0.2 * hi); } }
      fanAng += dt * 7.2;"""),
# the knot's red glow lay across the packet like a card pushed through it: its lower half dark behind the cloth, its upper half pink
(Y, "    const knotGlow1 = glow(0, -50, 0, 0.12, 0xff3020, 0, world, null);\n",
"    const knotGlow1 = glow(0, -50, 0, 0.12, 0xff3020, 0, world, null); knotGlow1.m.depthTest = false;      // (v35.0: laid over the packet whole; tested against it the packet cut it in two along a curved edge, half of it pink and half grey: v25.5's own finding)\n"),
(Y, "PROPS1.wrapped.visible = false;\n", "PROPS1.wrapped.visible = false; things.packetWhite = PROPS1.wrapped;\n"),
]
