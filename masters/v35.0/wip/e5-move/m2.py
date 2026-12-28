# m2.py: e5c2's mends, each an exact string found once, laid on the parts as committed in my tree (players' parts + PLAN-B's face)
import importlib.util, sys
spec = importlib.util.spec_from_file_location('m3l', '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/lay.py'); L = importlib.util.module_from_spec(spec); spec.loader.exec_module(L); lay = L.lay
F = 'masters/v30.0/parts/c_yfilm.js'; C = 'masters/v30.0/parts/c_cast.js'
lay(C, [
("        mix: [['TalkRest', 'Sitting_Answering_Questions', 'Sitting_Answering_Questions', DTALK_FROM]],\n",
 "        mix: [['TalkRest', 'Sitting_Answering_Questions', 'Sitting_Answering_Questions', DTALK_FROM]],\n"
 "        /* (v35.0, docs/V35.0-MOTION-FIRST.md) two of his takes did not close: his Idle ended with his hips 23 mm from where it begins and put them back in one picture, every six seconds he stood; his Walking begins with the same picture twice, so once a cycle he\n"
 "           stood dead still for a thirtieth of a second. The Idle's last 0.4 s are eased onto its start, the walk's cycle is cut from its second picture to its last, which is its first again */\n"
 "        loops: { Idle: [0, 179 / 30, 0.4], Walking: [1 / 30, 32 / 30, 0] },\n"),
])
lay(F, [
("    function opDarren(t) {\n",
 "    /* ROUND A CORNER AS A MAN GOES ROUND IT (v35.0, docs/V35.0-MOTION-FIRST.md). His way in is straight lines, and at each corner his whole body was turned to the next one in one picture (48 degrees by t3: 1,450 a second, his hands thrown 30 cm). His middle is now the mean of the way over\n"
 "       16 cm either side of him (a corner is cut by 3 cm at the most: the clearances measured above stand), and he turns into the next stretch over 45 cm of the way, as eyes and shoulders go before the feet */\n"
 "    function walkRound(path, d) {\n"
 "      const r = Math.min(0.16, d), R = 0.45, h = d + 0.12, S = (s) => { const q = Math.max(-R, Math.min(R, s)); return q - q * q * q / (3 * R * R); };      // (both read off the way exactly, stretch by stretch: a mean of so many points went round in little steps)\n"
 "      let a = 0, x = 0, z = 0, sx = 0, sz = 0;\n"
 "      for (let i = 0; i < path.length - 1; i++) { const A = path[i], B = path[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1e-6, dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L, last = i === path.length - 2;\n"
 "        const p = Math.max(a, d - r), q = last ? d + r : Math.min(a + L, d + r); if (q > p) { const m = Math.min(L, (p + q) / 2 - a); x += (A[0] + dx * m) * (q - p); z += (A[1] + dz * m) * (q - p); }\n"
 "        const k = S(last ? R : a + L - h) - S(i ? a - h : -R); if (k > 0) { sx += dx * k; sz += dz * k; }\n"
 "        a += L; }\n"
 "      const at = r > 1e-4 ? null : walkAt(path, d); return { x: at ? at.x : x / (2 * r), z: at ? at.z : z / (2 * r), ry: Math.atan2(sx, sz) };\n"
 "    }\n"
 "    function opDarren(t) {\n"),
("      const at = walkAt(OPWALK, wd * 1.15), turn = smo(c01(w / 0.6));\n",
 "      const at = walkRound(OPWALK, wd * 1.15), turn = smo(c01(w / 1.05));       // (v35.0: round the corners; and he turns about in a second, not in 0.6)\n"),
("      if (asleep > 0.001) { pose(P, 'Sit_and_Doze_Off', 2.0 + (t % 12), false, DARREN_REST, 1 - asleep, rT); return; }\n",
 "      if (asleep > 0.001) { pose(P, 'Sit_and_Doze_Off', DOZE_AT(t, from), true, DARREN_REST, 1 - asleep, rT); return; }\n"),
("    function darrenSits(t, lines = [], asleep = 0) {\n",
 "    /* (v35.0) his sleep runs on from the moment the film finds him asleep (`from`): it was read off the film's own clock every twelve seconds, and at the thirty-sixth and the forty-eighth his head was thrown back 7 cm in one picture */\n"
 "    const DOZE_AT = (t, from) => 2.0 + (from % 12) + (t - from);\n"
 "    function darrenSits(t, lines = [], asleep = 0, from = 0) {\n"),
("          darrenSits(t, [[T.dr52ea1, SECS.dr52ea1], [T.dr52ea2, SECS.dr52ea2]], t >= T.sleep ? 1 : 0);   // (R74: asleep on the cut to him asleep)\n",
 "          darrenSits(t, [[T.dr52ea1, SECS.dr52ea1], [T.dr52ea2, SECS.dr52ea2]], t >= T.sleep ? 1 : 0, T.sleep);   // (R74: asleep on the cut to him asleep)\n"),
("            darrenSits(t, [], t >= T.sleep - 0.05 ? 1 : 0);                    // (his rest as he says it, weak: no talking take's hands)\n",
 "            darrenSits(t, [], t >= T.sleep ? 1 : 0, T.sleep);                    // (his rest as he says it, weak: no talking take's hands; v35.0: asleep ON the cut: two pictures before it his hands were thrown 30 cm in front of the lens)\n"),
])
print('laid')
