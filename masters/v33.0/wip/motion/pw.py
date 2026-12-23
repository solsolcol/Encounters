D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:110]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_yfilm.js',[
# 1 · the rule that put her on her brisk walk by itself
("      if (P === cast.cheryl && take === TAKES.cheryl.walk && TAKES.cheryl.run && P.acts && P.acts[TAKES.cheryl.run] && L / Math.max(0.3, t1 - t0 - 0.65) > 0.98) take = TAKES.cheryl.run;\n",
 "      /* (23 Dec 2026, R93 again: \"cheryl's walking animations is very robotic and fast , can you make it more natural and eased?\". A rule stood here that put her on the very take he had\n"
 "         complained of whenever a film's clock asked more than 0.98 m/s of her, and nine of her eleven walks after the opening did. It is gone: SHE WALKS HER OWN CASUAL WALK, at VHER or\n"
 "         less, and a film gives each walk its time. Her brisk walk is there for a moment that means it, asked for by name) */\n"),
("    const paceOf = (P, take) => {", "    const VHER = 0.92;                                             // (m/s: her walk everywhere in the films; the tired stroll of the opening and the lobby is slower still, 0.82)\n    const paceOf = (P, take) => {"),
# 2 · the knock's second film: down the corridor and into her room
("      const h0 = T.follow - 0.1, hv = 1.15;\n", "      const h0 = T.follow - 0.1, hv = 1.15, h6 = in6 - 1.2;                    // (his walk's pace; `h6`: she is coming through her door as the picture finds the empty room, and has the length of it to cross at her own pace, R93)\n"),
("        else if (t < in6) walkP(C, HERK, h0, h0 + walkSecs(HERK, hv), t, null, Math.PI - 0.12);\n        else walkP(C, HERI, in6 - 0.5, in6 - 0.5 + walkSecs(HERI, hv), t, HS.cheryl.ry, null);\n",
 "        else if (t < in6) walkP(C, HERK, h0, h0 + walkSecs(HERK, VHER), t, null, Math.PI - 0.12);\n        else walkP(C, HERI, h6, h6 + walkSecs(HERI, VHER), t, HS.cheryl.ry, null);\n"),
# 3 · the endings: out of her room (A, D)
("tIn = her0 + lenPts(INW) / 1.28 + 0.275; tGo = tIn; her1 = her0 + walkSecs(OUTW, 1.28);", "tIn = her0 + lenPts(INW) / VHER + 0.275; tGo = tIn; her1 = her0 + walkSecs(OUTW, VHER);"),
# A with the pipes: to the door, and out through it as he holds it
("zw = [HD, her0 + 2.2, T.door + 1.0]; her1 = T.door + 1.7; door0 = T.door - 0.05; door1 = T.door + 2.4;\n          leaves(T.ch55a2 + 1.5, T.door - 1.0); POVS.push([T.door - 1.0, T.door + 1.3]);",
 "zw = [HD, her0 + 2.9, T.door + 2.4]; her1 = T.door + 0.75 + walkSecs([ENTRY6.wait, OUTS, OUTC], VHER); door0 = T.door - 0.05; door1 = T.door + 3.5;\n          leaves(T.ch55a2 + 1.5, T.door - 1.0); POVS.push([T.door - 1.0, T.door + 2.4]);      // (R93: she goes out at her own pace, 1.6 m/s before; his eyes stay on the door until she is through it)"),
("keyAt(T.door + 1.29, 'door', [hz[0] - 0.12, EYE, hz[1] + 0.02], DOORPT, { fp: 54, fd: 45 })); }\n          alone(T.door + 1.3, T.link - 0.05); }",
 "keyAt(T.door + 2.39, 'door', [hz[0] - 0.12, EYE, hz[1] + 0.02], DOORPT, { fp: 54, fd: 45 })); }\n          alone(T.door + 2.4, T.link - 0.05); }"),
# B
("        her0 = T.ch55b1 + 1.5; leaves(T.ch55b1 + 1.75, T.ch55b2 - 0.35);", "        her0 = T.ch55b1 + 1.2; leaves(T.ch55b1 + 1.75, T.ch55b2 - 0.35);"),
("const HB2 = [[HIM6.x, HIM6.z], ...ZARC6, BSTOP6]; zw = [HB2, her0 + 1.75, null];", "const HB2 = [[HIM6.x, HIM6.z], ...ZARC6, BSTOP6]; zw = [HB2, her0 + 3.0, null];                   // (R93: at her own pace she is longer about it, and he the longer in setting off)"),
# D: from his room, up the corridor
("          if (k === 'A' && P && t < T.door + 0.75) { const IN = [OUT[0], OUT[1], ENTRY6.wait]; walkP(C, IN, her0, her0 + walkSecs(IN, 1.05), t, -Math.PI / 2, ryHB); }\n          else if (k === 'A' && P && t < T.out) walkP(C, [ENTRY6.wait, OUTS, OUTC], T.door + 0.75, T.door + 3.1, t, Math.PI / 2, -Math.PI / 2);\n",
 "          if (k === 'A' && P && t < T.door + 0.75) { const IN = [OUT[0], OUT[1], ENTRY6.wait]; walkP(C, IN, her0, her0 + walkSecs(IN, VHER), t, -Math.PI / 2, ryHB); }\n          else if (k === 'A' && P && t < T.out) walkP(C, [ENTRY6.wait, OUTS, OUTC], T.door + 0.75, her1, t, Math.PI / 2, -Math.PI / 2);\n"),
("          else if (k === 'D') { if (t < T.out + 0.5) hideF(C); else {", "          else if (k === 'D') { if (t < T.out - 0.3) hideF(C); else {"),
("c0 = T.out + 0.9; walkP(C, C4, c0, c0 + walkSecs(C4, 1.35), t, SCr, -Math.PI / 2); } }", "c0 = T.out - 0.1; walkP(C, C4, c0, c0 + walkSecs(C4, VHER), t, SCr, -Math.PI / 2); } }      // (R93: his door is opening as the picture comes to the corridor, and she comes out of it)"),
("WORLD.doorOpen(9, 914, k === 'D' && Number.isFinite(T.out) ? smo(c01((t - T.out - 0.6) / 0.9)) : 0);", "WORLD.doorOpen(9, 914, k === 'D' && Number.isFinite(T.out) ? smo(c01((t - T.out + 0.75) / 0.9)) : 0);"),
("if (k === 'D') doorAt('d', t, T.out + 0.6, 'u55door', 0.45, 0.4); }", "if (k === 'D') doorAt('d', t, T.out - 0.7, 'u55door', 0.45, 0.4); }"),
# B's own short ways
("walkP(C, HBW, her0, her0 + walkSecs(HBW, 1.3), t, -Math.PI / 2, ryHB);", "walkP(C, HBW, her0, her0 + walkSecs(HBW, VHER), t, -Math.PI / 2, ryHB);"),
("walkP(C, HBX, T.ch55b2 - 0.1, T.ch55b2 + 1.2, t,", "walkP(C, HBX, T.ch55b2 - 0.1, T.ch55b2 - 0.1 + walkSecs(HBX, VHER), t,"),
("            else walkP(C, [[R6.X(0.42), dz6], [SB.x, SB.z]], T.change + 1.6, T.change + 2.9, t,", "            else walkP(C, [[R6.X(0.42), dz6], [SB.x, SB.z]], T.change + 1.6, T.change + 1.6 + walkSecs([[R6.X(0.42), dz6], [SB.x, SB.z]], VHER), t,"),
# her slippers heard for as long as she walks
("        if ((k === 'A' || k === 'D' || isB) && her0 > 0) doorAt('hw', t, her0, 'u55herwalk', 0.5, 0.15);\n", "        if ((k === 'A' || k === 'D' || isB) && her0 > 0) { doorAt('hw', t, her0, 'u55herwalk', 0.5, 0.15); doorAt('hw2', t, her0 + 3.2, 'u55herwalk', 0.38, 0.2); }\n"),
])
rep('y_endings.js',[
# A: her way out; with the pipes, the door
("[['ch55a9', 0.3], ['zv55a9', 0.35], ['ch55a2', 4.4], ['@door'], [2.2]] : [['ch55a1', 0.3], ['zv55a1', 0.35], ['ch55a2', 4.0]])", "[['ch55a9', 0.3], ['zv55a9', 0.35], ['ch55a2', 4.4], ['@door'], [3.7]] : [['ch55a1', 0.3], ['zv55a1', 0.35], ['ch55a2', 6.0]])      // (R93: her walk out of the room at her own pace: 2 s more of it; with the pipes 1.5 s, at the door)\n      "),
("list = [['zv55b0', 0.25], ['ch55b1', 4.6], ['ch55b2', 0.7]]", "list = [['zv55b0', 0.25], ['ch55b1', 5.8], ['ch55b2', 0.7]]"),
(".concat(has(L, 'P') ? [['ch55d2', 7.0]] : [['ch55d9', 0.4], ['ch55d8', 7.0]], link,\n              [['@out'], [6.4], ['ch55d3', 0.45],", ".concat(has(L, 'P') ? [['ch55d2', 8.5]] : [['ch55d9', 0.4], ['ch55d8', 8.5]], link,\n              [['@out'], [7.2], ['ch55d3', 0.45],"),
])
rep('z_tail.js',[
("['ch55k6', 0.3], ['@follow'], [0.7], ['zv55k4', 2.4], ['@stop']]);", "['ch55k6', 0.3], ['@follow'], [2.0], ['zv55k4', 3.4], ['@stop']]);        // (R93, 23 Dec 2026: her way through her room at her own pace: his thought comes as the picture finds the room, and she reaches the glass before play begins)"),
("sfx(T.follow + 0.1, 'u55herwalk', 0.42); }", "sfx(T.follow + 0.1, 'u55herwalk', 0.42); sfx(T.follow + 3.5, 'u55herwalk', 0.32); }"),
])
print('walks patched')
