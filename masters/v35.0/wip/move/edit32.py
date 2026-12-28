"""edit32.py: the phones sit in the hand; their light seen from before by the lens that takes the picture; and in ending D all eight lift theirs, one after another, at "Everybody, torches." """
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
H=E('c_yphone.js')
H.rep("[-0.667, 0.049, -0.743], 0.045]","[-0.667, 0.049, -0.743], 0.033]",'o1'); H.rep("[-0.675, 0.001, -0.738], 0.042]","[-0.675, 0.001, -0.738], 0.031]",'o2'); H.rep("[-0.694, -0.032, -0.719], 0.045]","[-0.694, -0.032, -0.719], 0.033]",'o3'); H.rep("[-0.672, 0, -0.741], 0.048]","[-0.672, 0, -0.741], 0.036]",'o4')
H.rep("[-0.768, 0.092, -0.634], 0.043]","[-0.768, 0.092, -0.634], 0.032]",'o5'); H.rep("[-0.807, 0.055, -0.588], 0.042]","[-0.807, 0.055, -0.588], 0.031]",'o6'); H.rep("[-0.419, -0.283, -0.863], 0.045]","[-0.419, -0.283, -0.863], 0.034]",'o7')
H.rep("c.y += 0.018;","c.y += 0.012;",'up')
H.rep("sp.visible = false; sp.renderOrder = 7; sp.name = \"a held phone's light, seen from before\"; world.add(sp); PH54.flare.push(sp); }","sp.visible = false; sp.renderOrder = 7; sp.name = \"a held phone's light, seen from before\"; world.add(sp); PH54.flare.push(sp);\n        /* (a torch is a small hard light to whoever it is turned toward, and nothing from behind: asked of the lens that takes this picture, as it takes it) */\n        const F = sp.fl54 = { on: 0, z: new THREE.Vector3(0, 0, 1) }; sp.onBeforeRender = (r, sc, cam) => { _pB.setFromMatrixPosition(cam.matrixWorld).sub(sp.position); const d = _pB.length(), f = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(F.z), q = smo(c01((f - 0.10) / 0.75)) * F.on; sp.scale.setScalar(0.001 + q * (0.17 + 0.016 * d)); m.opacity = Math.min(1, 1.2 * q); sp.updateMatrixWorld(true); }; }",'flare')
H.rep("""        /* (a torch is a small hard light to whoever it is turned toward, and nothing from behind) */
        _pB.copy(_pA).sub(w.led); const d = _pB.length(), f = _pB.multiplyScalar(1 / Math.max(0.01, d)).dot(w.z), s = PH54.flare[i], g = w.on * smo(c01((f - 0.12) / 0.75)); if (g > 0.01 && s) { s.visible = true; s.position.copy(w.led).addScaledVector(w.z, 0.012); s.scale.setScalar(0.10 + 0.13 * g + 0.012 * d * g); s.material.opacity = Math.min(1, 0.35 + 0.65 * g) * w.on; }
""","""        const s = PH54.flare[i]; if (s && w.on > 0.01) { s.visible = true; s.position.copy(w.led).addScaledVector(w.z, 0.012); s.fl54.on = w.on; s.fl54.z.copy(w.z); }
""",'flare2')
H.rep(" q.visible = L.length > 0; } camera.getWorldPosition(_pA);"," q.visible = L.length > 0; }",'cam')
H.done()
Y=E('c_yfilm.js')
Y.rep("      WLK.ft = 0; beamsMake(); satDown(cast.benny);\n","      WLK.ft = 0; beamsMake(); phonesUpMake(); satDown(cast.benny);\n",'make')
Y.rep("      const ways = others.concat(['ryan']), BACK54 =","""      /* THEIR TORCHES ARE PHONES, AND THEY LIFT THEM (28 Dec 2026; Chad's R86: "there are no torches in their hands"): at "Everybody, torches." one after another, Jason first, who wants to show there is nothing; each light on as the arm comes up, pointed where the face goes: into the crown. They sink as each one runs; Auntie Rose's falls out of her hand at the scream. `UP54`: the second each arm sets off */
      const UP54 = { jason: 2.35, desmond: 3.05, benny: 3.5, meiling: 3.85, ravi: 4.35, mala: 4.85, lily: 5.3, rose: 5.75 }, UPFIRST = 2.35;
      const heldD = (n, t) => smo(c01((t - UP54[n]) / 0.8)) * (1 - (n === 'rose' ? smo(c01((t - T.rs54D1 + 0.05) / 0.3)) : smo(c01((t - startOf(n) + 0.12) / 0.4))));
      /* (each on its own part of the crown, so the lit patches are many and apart: R86's pictures, ten beams to one point made one white blot) */
      const aimD = (i, t) => { const cp = crownPt(), panic = c01((t - T.rs54D1) / 0.4), sw = 0.6 * Math.sin(t * 1.3 + i * 1.7) + panic * 3.5 * Math.sin(t * 7 + i), a = i * 0.79 + 0.4, r = 2.2 + 1.6 * ((i * 5) % 3) / 2; return [cp[0] + Math.cos(a) * r + sw, cp[1] - 2 + 1.4 * Math.sin(i * 1.3) + Math.cos(t * 0.9 + i) * 0.6, cp[2] + Math.sin(a) * r + sw * 0.6]; };
      const ways = others.concat(['ryan']), BACK54 =""",'up')
Y.rep("        WLK.ft = t;\n        if (t >= T.village) { rest.onFrame(t); beamsOff(); fallShadow(null, 0, 0); return; }","        WLK.ft = t; armsGiven(); phonesUpClear();\n        if (t >= T.village) { rest.onFrame(t); beamsOff(); phonesUpLay(); fallShadow(null, 0, 0); return; }",'frame')
Y.rep("const up = (n === 'ryan' ? 1 : smo(c01((t - T.beams - 0.2 * i) / 0.7)))","const up = (n === 'ryan' ? 1 : smo(c01((t - UP54[n] - 0.15) / 0.85)))",'heads')
Y.rep("[[p.x + Math.sin(y2) * 4, 1.5, p.z + Math.cos(y2) * 4], b1]], 0.95); });\n      }, (t) => {","[[p.x + Math.sin(y2) * 4, 1.5, p.z + Math.cos(y2) * 4], b1]], 0.95); });\n        if (t > UPFIRST) others.forEach((n, i) => { const k = heldD(n, t); if (k > 0.002) phoneHeld(n, k, t + i * 1.3, aimD(i, t)); }); phonesUpLay();\n      }, (t) => {",'hold')
Y.rep("""        if (t < T.beams || t >= T.village) { beamsOff(); }
        else {
          const k = smo(c01((t - T.beams) / 0.5)), panic = c01((t - T.rs54D1) / 0.4), cp = crownPt();
          others.forEach((n, i) => { const q = spot(n), M = DBM.list[i]; if (!M) return;
            /* (each on its own part of the crown, so the lit patches are many and apart: R86's pictures, ten beams to one point made one white blot) */
            const sw = 0.6 * Math.sin(t * 1.3 + i * 1.7) + panic * 3.5 * Math.sin(t * 7 + i), a = i * 0.79 + 0.4, r = 2.2 + 1.6 * ((i * 5) % 3) / 2;
            const to = [cp[0] + Math.cos(a) * r + sw, cp[1] - 2 + 1.4 * Math.sin(i * 1.3) + Math.cos(t * 0.9 + i) * 0.6, cp[2] + Math.sin(a) * r + sw * 0.6];
            const from = handROf(cast[n], q), off = n === 'rose' ? panic : panic * c01((t - startOf(n)) / 0.6), op = 0.09 * k * (1 - off);
            beamAt(M, from, to, op); lensAt(i, from, op); poolAt(i, to, op); });
""","""        if (t < UPFIRST || t >= T.village) { beamsOff(); }
        else {
          const k = smo(c01((t - T.beams) / 0.5)), panic = c01((t - T.rs54D1) / 0.4), cp = crownPt();
          others.forEach((n, i) => { const M = DBM.list[i], w = PH54.who[n], to = aimD(i, t), op = w ? 0.09 * w.on : 0; if (!M) return;
            if (w) beamAt(M, [w.led.x, w.led.y, w.led.z], to, op); else M.visible = false; poolAt(i, to, op * k); });
""",'beams')
Y.rep("      }, () => { hairFilm(false); morningOff(); beamsOff(); fallShadow(null, 0, 0); });\n    }\n    function picEnd(k, T, parts) {","      }, () => { hairFilm(false); morningOff(); beamsOff(); phonesUpOff(); fallShadow(null, 0, 0); });\n    }\n    function picEnd(k, T, parts) {",'end')
Y.done()
