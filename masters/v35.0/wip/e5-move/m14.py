D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("const MKTURN1 = { lead: 0.7, round: 0.55, walk: 0.7, look: 0.8 };", "const MKTURN1 = { lead: 0.7, round: 0.55, walk: 0.72, look: 0.8, opens: 0.38 };"),
 ("0.55 * f1Env(t, T.turn - 0.18, T.turn + MKTURN1.walk, 0.4, 0.35), Math.max(0, t - T.turn + 0.8)); }", "0.55 * f1Env(t, T.turn + 0.02, T.turn + MKTURN1.walk, 0.32, 0.26), Math.max(0, t - T.turn + 0.64)); }"),
 ("WORLD.streetDoor(smo(c01((t - T.turn - 0.25) / 0.7))", "WORLD.streetDoor(smo(c01((t - T.turn - MKTURN1.opens) / 0.7))"),
])
print('laid')
