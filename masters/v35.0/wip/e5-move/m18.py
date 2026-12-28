D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("at: [-2.993, 1.237, -2.215], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 48.5, cut: true },", "at: [-3.038, 1.229, -2.194], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 52, cut: true },"),
 ("at: [-2.993, 1.237, -2.215], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 47.8 },", "at: [-3.038, 1.229, -2.194], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 51 },"),
])
print('laid')
