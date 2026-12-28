"""edit11.py: the rooms: seven tenths of a metre between any two, each at a walk of their own"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
M=E('c_ymorning.js')
M.rep("      door:   { lily: [HX - 3.93, -2.9, 0.05], ryan: [HX - 3.62, -3.3, -0.08], rose: [HX - 4.07, -3.5, 0.2], meiling: [HX - 3.79, -4.06, 0.05], benny: [HX - 3.37, -3.78, -0.2] },",
"""      /* (28 Dec 2026, R113's distance, now that the lens stands anywhere: Auntie Lily and Ryan stood half a metre from one another in the doorway, Auntie Rose 0.43 from him, and in the room 0.42 to 0.6: faces almost touching. Seven tenths and more between any two, wherever they stand and all the way there; where an ending has more people than the others, their places are its own: `doorIn`, `insideIn`, `viaIn`) */
      door:   { lily: [HX - 3.93, -2.9, 0.05], ryan: [HX - 3.58, -3.52, -0.1], rose: [HX - 3.92, -4.12, 0.05], meiling: [HX - 3.95, -4.12, 0.05], benny: [HX - 3.22, -4.1, -0.25] },
      doorIn: { D: { rose: [HX - 4.28, -3.5, 0.28] } },""",'door')
M.rep("      inside: { lily: [HX - 3.5, -1.65, 0.6], ryan: [HX - 3.0, -1.95, 0.4], rose: [HX - 4.15, -0.9, 1.2], meiling: [HX - 4.02, -1.42, 0.9], benny: [HX - 3.8, -2.1, 0.25] },",
"""      inside: { lily: [HX - 3.58, -1.62, 0.5], ryan: [HX - 2.9, -1.98, 0.3], rose: [HX - 4.14, -1.02, 1.0], meiling: [HX - 3.58, -1.76, 0.7], benny: [HX - 3.8, -2.74, 0.15] },
      /* (D, five of them: the first in go on along the sofa's back, and Uncle Benny, the last, stays where he is, in the open door) */
      insideIn: { D: { lily: [HX - 2.1, -1.95, -0.6], ryan: [HX - 2.84, -1.98, -0.35], rose: [HX - 4.14, -1.18, 0.9] } },""",'inside')
M.rep("rose: [HX - 4.1, -1.0, 1.2] },","rose: [HX - 4.1, -1.02, 1.2] },",'leave') if M.s.count("rose: [HX - 4.1, -1.0, 1.2] },")==1 else print('leave?')
M.rep("      out0:   {","      viaIn:  { D: { lily: [[HX - 3.8, -2.7], [HX - 3.72, -2.26], [HX - 3.2, -2.08], [HX - 2.6, -2.0]], ryan: [[HX - 3.7, -3.0], [HX - 3.8, -2.66], [HX - 3.74, -2.3], [HX - 3.3, -2.1]] } },\n      out0:   {",'viaIn')
M.rep("      out:    { lily: [HX - 2.55, -3.35], ryan: [HX - 3.15, -3.5], rose: [HX - 3.7, -3.65] },","      out:    { lily: [HX - 2.3, -3.3], ryan: [HX - 3.05, -3.45], rose: [HX - 3.78, -3.7] },",'out')
M.rep("DOOR_V = 0.95, DOOR_ROOM = 0.45,","DOOR_V = 0.95, DOOR_ROOM = 0.62,",'room')
M.rep("v: Math.min(DOOR_V, 0.92 * GAIT54[n].w.pace), up: 0.6, down: 0.8, then: turn }] });","v: Math.min(DOOR_V, 0.8 * GOES54[n].w.pace) * ({ ryan: 0.94, rose: 0.92, benny: 0.88 }[n] || 1), up: 0.6, down: 0.8, then: turn }] });\n      const PL = (what, n) => (MORNAT[what + 'In'] && MORNAT[what + 'In'][k] && MORNAT[what + 'In'][k][n]) || MORNAT[what][n];",'pace')
M.rep("names.map((n, j) => go(n, j, MORNAT.door[n], MORNAT.via[n], MORNAT.inside[n], MORNAT.inside[n][2], tIn + DOOR_NEXT * j))","names.map((n, j) => go(n, j, PL('door', n), PL('via', n), PL('inside', n), PL('inside', n)[2], tIn + DOOR_NEXT * j))",'in')
M.rep("const q = MORNAT.door[n] || MORNAT.door.lily; return [q[0], 1.5, q[1]]; };","const q = MORNAT.door[n] || MORNAT.door.lily; return [q[0], 1.5, q[1]]; };",'headOfN')
M.rep("room (0.45 m at the least, middle to middle, whoever stands or walks)","room (DOOR_ROOM at the least, middle to middle, whoever stands or walks)",'words')
M.done(); print('ok')
