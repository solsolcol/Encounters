D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_yfilm.js',[
("then she comes up over a second and a fifth, eased at both ends and by how far her HEAD has to come,", "then she comes up over LIFTS, a second and a half, the last of it in the second film (picMirrorB), eased at both ends and by how far her HEAD has to come,"),
("x = c01(d / 1.2), k = x * x * x * (x * (x * 6 - 15) + 10), kb = smo(c01((d - 0.6) / 0.55)), B =", "x = c01(d / LIFTS), k = x * x * x * (x * (x * 6 - 15) + 10), kb = smo(c01((d - 0.8) / 0.65)), B ="),
("FALL_U0 + uq * Math.pow(1 - k, 0.7), false,", "FALL_U0 + uq * Math.pow(1 - k, 0.65), false,"),
("ue: 0.8 }, FSLOW = 0.24;", "ue: 0.8, T: null }, FSLOW = 0.24, LIFTS = 1.5;"),
("Object.assign(FALL55, { res: null, at: null, off: null, thud: false, ue: 0.8, tl: null });", "Object.assign(FALL55, { res: null, at: null, off: null, thud: false, ue: 0.8, tl: null, T });"),
("        else if (there) { standF(C, HER_TRIP.x, HER_TRIP.z, ryHim, t, t >= T.ch55m2 + 1.15 && t < T.zv55m6 - 0.15 ? 'Tremble' : null); }\n",
 "        /* (held: she is still coming up as this film takes over, on the very next frame of the same picture, and turns from his hand to his face as she finds her feet) */\n"
 "        else if (there) { const T1 = FALL55.T, d1 = T1 && FALL55.res === true && FALL55.at !== null ? T1.end + t - FALL55.at : LIFTS, ryA = toward(HER_TRIP, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z }), tn = angDiff(ryA, ryHim) * smo(c01((t - 0.1) / 1.2));\n"
 "          if (d1 < LIFTS) { fallAt(T1.end - T1.trip + t, ryG, T1.end + t); C.group.rotation.y += tn; }\n"
 "          else standF(C, HER_TRIP.x, HER_TRIP.z, ryA + tn, t < T.ch55m2 + 1.15 ? d1 : t, t >= T.ch55m2 + 1.15 && t < T.zv55m6 - 0.15 ? 'Tremble' : null); }\n"),
])
rep('z_tail.js',[("['@back'], [1.05], ['@trip'], [1.85], ['@stop']]);", "['@back'], [1.05], ['@trip'], [1.5], ['@stop']]);")])
