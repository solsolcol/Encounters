D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("OPEN1.land.eye[2] - 0.12], at: [-3.038, 1.209, -2.194], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 52, cut: true },", "OPEN1.land.eye[2] - 0.12], at: [-3.084, 1.24, -2.174], atP: [-3.2, 1.42, -2.332], fp: 60, fd: 53, cut: true },"),
 ("OPEN1.land.eye[2] - 0.1], at: [-3.038, 1.209, -2.194], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 51 },", "OPEN1.land.eye[2] - 0.1], at: [-3.084, 1.24, -2.174], atP: [-3.2, 1.42, -2.332], fp: 58.5, fd: 52 },"),
])
print('laid')
