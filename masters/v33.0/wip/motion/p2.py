D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_yfilm.js',[
("           his hand takes her weight, then she comes up over a second) */\n        const uq = ua + FSLOW * 0.16 * (1 - Math.exp(-d / 0.16)), k = smo(c01(d / 1.0)), kb = smo(c01((d - 0.5) / 0.5)), B =",
 "           his hand takes her weight, then she comes up over a second and a fifth, eased at both ends and by how far her HEAD has to come, not by the fall's own clock, whose last moments\n"
 "           are its fastest: his eyes are on her face, and they were thrown up with it) */\n"
 "        const uq = ua + FSLOW * 0.2 * (1 - Math.exp(-d / 0.2)), x = c01(d / 1.2), k = x * x * x * (x * (x * 6 - 15) + 10), kb = smo(c01((d - 0.6) / 0.55)), B ="),
("        pose(P, FALL_TAKE, FALL_U0 + uq * (1 - k), false, TAKES.cheryl.rest, kb, d, B, k3, STEP_SECS);\n", "        pose(P, FALL_TAKE, FALL_U0 + uq * Math.pow(1 - k, 0.7), false, TAKES.cheryl.rest, kb, d, B, k3, STEP_SECS);\n"),
])
rep('z_tail.js',[("['@back'], [1.05], ['@trip'], [1.5], ['@stop']]);", "['@back'], [1.05], ['@trip'], [1.85], ['@stop']]);")])
s=open(D+'c_yfilm.js',encoding='utf-8').read(); i=s.index('    function fallAt(u, ry, t) {'); j=s.index('\n    }\n',i)+6
open(D+'../fallAt.js','w').write('fallAt = '+s[i:j].strip()+'; "ok"')
