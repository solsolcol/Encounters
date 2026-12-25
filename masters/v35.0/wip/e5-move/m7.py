# m7.py: part 3: the way home (his corridor)
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("        f1Track(t, homeKeys1(T));\n", """        f1Track(t, homeKeys1(T));
        /* (v35.0: down his lit corridor until his door is two steps away, then to the reader beside it in one look over 1.6 s, and it stays there as he comes up to it: he looked at his window until he stood at his door and went round 100 degrees in 0.8 s) */
        f1Look(t, 4.05, 5.65, 5.7, [HIS.door.x + 0.42, 1.12, LIV.z0]);
"""),
 ("""        /* (v35.0: he looks round to his door as he comes up to it, over the last two metres: he looked at his window until he stood there and went round 100 degrees in 0.8 s) */
""", ""),
 ("""at: [HX - 3.52, 1.4, LIV.z0], fp: 60, fd: 52, flow: true, turn: true },
""", """at: [CORR.x0, 1.43, -3.24], fp: 60, fd: 52, flow: true, turn: true },
        { t: 5.69, name: 'corr', eye: [HIS.door.x + 0.22, EYE, -3.25], at: [CORR.x0, 1.43, -3.24], fp: 60, fd: 52, flow: true, turn: true, stop: true },
"""),
])
print('laid')
