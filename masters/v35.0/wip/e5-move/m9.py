D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("K.push({ t: E.drawer + 0.5, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });", "K.push({ t: E.drawer + 0.62, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });"),
 ("f2LookOver(K, E.drawer - 0.8, E.drawer + 0.5, [kn.x, 0.92, LIV.z0 + 0.4]);", "f2LookOver(K, E.drawer - 0.66, E.drawer + 0.62, [kn.x, 0.92, LIV.z0 + 0.4]);"),
])
print('laid')
