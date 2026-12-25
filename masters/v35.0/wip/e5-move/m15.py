D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("at: [-3.027, 1.38, -2.079], atP: [-3.19, 1.38, -2.016], fp: 56, fd: 44, cut: true },", "at: [-3.027, 1.38, -2.079], atP: [-3.166, 1.38, -2.024], fp: 62, fd: 44, cut: true },"),
 ("at: [-3.027, 1.38, -2.079], atP: [-3.19, 1.38, -2.016], fp: 55, fd: 43.6 },", "at: [-3.027, 1.38, -2.079], atP: [-3.166, 1.38, -2.024], fp: 60, fd: 43.4 },"),
])
print('laid')
