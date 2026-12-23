D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_yfilm.js',[
# 1 · a hold's push: never let go before the cut, and the same whatever is slotted in after it
("          const u = smo(c01((t - A.t) / Math.max(1e-3, B.t - A.t))), k = HOLDPUSH * u * (A.push != null ? A.push : 1);\n          yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k);\n        }\n      }\n",
 "          const u = smo(c01((t - A.t) / Math.max(1e-3, (A.pushT != null ? A.pushT : B.t) - A.t))), k = HOLDPUSH * u * (A.push != null ? A.push : 1);\n          yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k);\n        }\n      }\n"
 "      /* (23 Dec 2026, the motion check's known list, some 45 of its 66 this and the next one) A HOLD THAT KNOWS WHEN IT ENDS (`pushT`): DON'T MOVE's second picture is slotted into the film's\n"
 "         keys as it plays, and the hold it cut short lost its whole push in one frame, 6 cm at the glass, 14 from the door in B, a third of a second before the cut */\n"
 "      else if (A && A.pushT != null && A.at && A.eye && A.yaw == null) { const ta = f1v(A.at), k = HOLDPUSH * smo(c01((t - A.t) / Math.max(1e-3, A.pushT - A.t))) * (A.push != null ? A.push : 1);\n"
 "        yaw.position.set(yaw.position.x + (ta[0] - yaw.position.x) * k, yaw.position.y + (ta[1] - yaw.position.y) * k, yaw.position.z + (ta[2] - yaw.position.z) * k); }\n"),
("            yaw.position.set(yaw.position.x + (ta[0] - ea[0]) * k, yaw.position.y + (ta[1] - ea[1]) * k, yaw.position.z + (ta[2] - ea[2]) * k);\n",
 "            /* (measured from where the lens IS, as the hold itself measures it, never from the key's bare eye: a hold that stands back for a narrow screen stands further off, and the\n"
 "               push fell 2 to 3 cm short in the one frame between a hold's last key and the cut after it) */\n"
 "            yaw.position.set(yaw.position.x + (tz[0] - yaw.position.x) * k, yaw.position.y + (tz[1] - yaw.position.y) * k, yaw.position.z + (tz[2] - yaw.position.z) * k);\n"),
# 2 · DON'T MOVE's hold
("      const povGlass = (t0, t1, eye) => { POVS.push([t0, t1]); keys.push(held(t0, eye, { cut: true }), held(t1 - 0.01, eye)); };\n",
 "      const povGlass = (t0, t1, eye, o = {}) => { POVS.push([t0, t1]); keys.push(held(t0, eye, Object.assign({ cut: true }, o)), held(t1 - 0.01, eye)); };\n"),
("      povGlass(T.zv55l3 - 0.3, T.a6 - 0.9, OWN);\n", "      povGlass(T.zv55l3 - 0.3, T.a6 - 0.9, OWN, { pushT: T.a6 - 0.9 });\n"),
# 3 · B's connection, from across the room
("          const u = smo(c01((t - linkHeld - 1.0) / 3.0)), z = 1 + 0.45 * smo(c01((t - linkHeld) / 1.0)) * (1 - u), F = camera.fov * Math.PI / 180;\n",
 "          const on = isB ? 1.8 : 1.0, u = smo(c01((t - linkHeld - on) / (4.0 - on))), z = 1 + 0.45 * smo(c01((t - linkHeld) / on)) * (1 - u), F = camera.fov * Math.PI / 180;      // (B's lens stands five metres off and has a metre and a half to go: longer over it)\n"),
# 4 · the flinch
("      let e = 0; for (const tb of times) { const d = t - tb; if (d >= 0 && d < 0.8) e += Math.exp(-d * 7) * Math.sin(d * 24); }\n      if (!e) return;\n      pitch.rotation.x += 0.012 * k * e; yaw.rotation.y -= 0.007 * k * e; camera.rotation.z += 0.004 * k * e;\n",
 "      /* (23 Dec 2026, the motion check: it began at its full speed, 26 degrees a second out of stillness in one frame, and rang four times a second: a knock on the camera, not a man's\n"
 "         start. As far as before, over a sixth of a second, and back once) */\n"
 "      let e = 0; for (const tb of times) { const d = t - tb; if (d >= 0 && d < 1.1) e += smo(c01(d / 0.16)) * Math.exp(-d * 4.5) * Math.sin(d * 12); }\n      if (!e) return;\n      pitch.rotation.x += 0.0145 * k * e; yaw.rotation.y -= 0.0085 * k * e; camera.rotation.z += 0.005 * k * e;\n"),
# 5 · her landing
("const e = Math.exp(-d * 6); camera.rotation.z += 0.02 * e * Math.sin(d * 40); pitch.rotation.x += 0.018 * e * Math.sin(d * 33 + 1); } }",
 "const e = Math.exp(-d * 5) * smo(c01(d / 0.12)); camera.rotation.z += 0.02 * e * Math.sin(d * 18); pitch.rotation.x += 0.015 * e * Math.sin(d * 15); } }      // (the floor's jolt: it threw the look 45 degrees a second in one frame)"),
("const L = FALL_LEFT(), u = t < L ? FALL55.ue + t * FSLOW : FALL_LAND - FALL_U0 + (t - L);\n",
 "const L = FALL_LEFT(), u = t < L ? FALL55.ue + t * FSLOW : FALL_LAND - FALL_U0 + paceUp(t - L);\n"),
("    function landAt(t, ry) {\n",
 "    /* (from her hips' landing the fall runs on at the world's own pace: up to it over a third of a second, where it was four times as fast from one frame to the next and threw her head) */\n"
 "    const paceUp = (x) => { const W = 0.35, u = c01(x / W); return FSLOW * x + (1 - FSLOW) * (x < W ? W * (u * u * u - u * u * u * u / 2) : W / 2 + x - W); };\n    function landAt(t, ry) {\n"),
# 6 · his eyes on her as she steps back
("        SH(pov, heel, 'back', ASK2(), herMid, [64, 54], ASK2(), herMid, [62, 52], {}),\n",
 "        SH(pov, heel, 'back', ASK2(), herBack, [64, 54], ASK2(), herBack, [62, 52], {}),\n"),
("    const herMid = () => {", "    /* (as she steps back from the glass his eyes go with her, half as far as her head goes and no faster: they rode her living head, and were swung 40 degrees a second by the step) */\n"
 "    const herBack = () => { const h = herMid(), g = headAt('cheryl', -0.1)(); return [0, 1, 2].map(i => g[i] + (h[i] - g[i]) * 0.45); };\n    const herMid = () => {"),
# 7 · held: he leans to her, she is slowed and brought up
("    const lungeEye = () => { const A = ASK2(), a = FALL55.res === true && FALL55.at !== null ? smo(c01((FT55 - FALL55.at) / 0.35)) : 0;\n      return [A[0] + (HER_TRIP.x - A[0]) * 0.3 * a, EYE - 0.05 * a, A[2] + (HER_TRIP.z - A[2]) * 0.3 * a]; };\n",
 "    /* (23 Dec 2026, the motion check: the lean was in the shot's own eye, and the lens is the mean of where the track has it before AND AFTER this moment: the answer coming, the half of it\n"
 "       still to come leaned all at once, 10 cm and 5 degrees between two frames, as he caught her. The shot's eye stands; HIS LEAN is laid after it, from the answer on, over most of a\n"
 "       second (leanTo, picMirror's last step), and the second film begins on it, leaned, and lets it go) */\n"
 "    const LEAN = (a) => { const A = ASK2(); return [A[0] + (HER_TRIP.x - A[0]) * 0.3 * a, EYE - 0.05 * a, A[2] + (HER_TRIP.z - A[2]) * 0.3 * a]; };\n"
 "    const lungeEye = () => LEAN(0), leanTo = (t) => { if (FALL55.res !== true || FALL55.at === null) return; const a = smo(c01((t - FALL55.at) / 0.9)), P0 = LEAN(0), P1 = LEAN(1); yaw.position.x += (P1[0] - P0[0]) * a; yaw.position.y += (P1[1] - P0[1]) * a; yaw.position.z += (P1[2] - P0[2]) * a; yaw.updateMatrixWorld(true); };\n"),
("        const k = smo(c01(d / 0.7)), kb = smo(c01((d - 0.4) / 0.45)), B =",
 "        /* (and SHE IS SLOWED BEFORE SHE IS LIFTED: the fall stopped dead in one frame, her head going 0.7 m a second one moment and nothing the next. It runs down over a sixth of a second as\n"
 "           his hand takes her weight, then she comes up over a second) */\n"
 "        const uq = ua + FSLOW * 0.16 * (1 - Math.exp(-d / 0.16)), k = smo(c01(d / 1.0)), kb = smo(c01((d - 0.5) / 0.5)), B ="),
("        pose(P, FALL_TAKE, FALL_U0 + ua * (1 - k), false, TAKES.cheryl.rest, kb, d, B, k3, STEP_SECS);\n", "        pose(P, FALL_TAKE, FALL_U0 + uq * (1 - k), false, TAKES.cheryl.rest, kb, d, B, k3, STEP_SECS);\n"),
("ra = fallRy(ry, FALL_U0 + ua);\n", "ra = fallRy(ry, FALL_U0 + uq);\n"),
("      }, (t) => { flinch(t, blows, t < T.b2 ? 1.6 : 0.9); if (t >= T.trip) {", "      }, (t) => { flinch(t, blows, t < T.b2 ? 1.6 : 0.9); if (t >= T.trip) { leanTo(t);"),
("        keys.push(keyAt(0, 'fall', () => { const A = lungeEye(); return [A[0] + 0.10, A[1] - 0.16, A[2] - 0.06]; }, herMid,", "        keys.push(keyAt(0, 'fall', () => { const A = LEAN(1); return [A[0] + 0.10, A[1] - 0.16, A[2] - 0.06]; }, herMid,"),
# 8 · the rhythm's cut
("there = t < T.rhythm;\n", "there = t < T.rhythm - 0.05;                        // (on the picture's own cut: she was put to her new place a frame or two after it, and slid there)\n"),
# 9 · his turn to the door
("      const turn = Math.max(0.65, 0.35 + th / 2.62), w0 =", "      /* (23 Dec 2026: and eased as a neck eases: at that pace a quarter turn was still thrown, 640 degrees a second a second. By the angle again, a quarter turn in 1.8 s) */\n      const turn = Math.max(0.65, 0.30 + th * 0.955), w0 ="),
# 10 · a glimpse asked for with the thing behind him
("      const itemAt = G ? [G.p.x, G.y, G.p.z] : homeAt;\n", ""),
("        return [home[0] + dx / L * m, home[1] - 0.06, home[2] + dz / L * m]; })() : home;\n",
 "        return [home[0] + dx / L * m, home[1] - 0.06, home[2] + dz / L * m]; })() : home;\n"
 "      /* (23 Dec 2026, the motion check: the key takes the nearest thing whichever way he faces, and with it behind him his eyes were thrown round 150 degrees in the second and a quarter\n"
 "         before the white. They go TOWARD it, as far as eyes go in that time, 49 degrees; within that they reach it, as they do whenever it was on his screen) */\n"
 "      const itemAt = G ? (() => { const a = new THREE.Vector3(homeAt[0] - home[0], homeAt[1] - home[1], homeAt[2] - home[2]).normalize(), b = new THREE.Vector3(G.p.x - pushEye[0], G.y - pushEye[1], G.p.z - pushEye[2]), L = b.length() || 1; b.normalize();\n"
 "        const th = a.angleTo(b), k = th > 0.85 ? 0.85 / th : 1; if (k < 1) { const ax = new THREE.Vector3().crossVectors(a, b); if (ax.lengthSq() < 1e-6) ax.set(0, 1, 0); a.applyAxisAngle(ax.normalize(), th * k); } else a.copy(b);\n"
 "        return [pushEye[0] + a.x * L, pushEye[1] + a.y * L, pushEye[2] + a.z * L]; })() : homeAt;\n"),
])
print('lens and bodies patched')
