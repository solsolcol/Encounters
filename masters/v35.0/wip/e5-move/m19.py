D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("WORLD.streetDoor(smo(c01((t - T.turn - MKTURN1.opens) / 0.7)) * (1 - smo(c01((t - T.stair - 3.5) / 1.2))));   // (shut behind him once he is two treads up)",
  "WORLD.streetDoor((t < T.stair ? smo(c01((t - T.turn - MKTURN1.opens) / 0.7)) : 1) * (1 - smo(c01((t - T.stair - 3.5) / 1.2))));   // (shut behind him once he is two treads up; v35.0: wide open from the cut to the stair on)"),
])
print('laid')
