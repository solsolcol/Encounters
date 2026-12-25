D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("marcus: { x: -3.28, z: -2.3, ry: Math.PI / 2 }, pho: { x: -3.6, z: -1.95 },", "marcus: { x: -3.43, z: -2.3, ry: Math.PI / 2 }, pho: { x: -3.74, z: -1.95 },"),
])
edit('c_yfilm2.js', [
 ("""        f2WalkKeys([[dr[0] + 0.05, dr[2]], [F2HX - 0.6, -0.65], [F2HX - 1.6, -0.25], [lie[0] + 0.8, -0.3]], E.sofa0 + 0.5, E.lie - 0.55, EYE, { a: [lie[0] - 0.6, 0.6, sf.z], aLast: 1.6, look: (s) => (s < 1.5 ? [HIS.altar.x, 1.25, HIS.altar.z - 0.6 + 0.45 * s] : null), lookIn: 0.5, fp: 62, fd: 54, n: 'C:tosofa' }).slice(1).forEach(q => K.push(q));
""", """        /* (v35.0: past his altar as he goes, its candle; on a desk's wider picture with his glass and the city's few lit windows beside it) */
        const toSofa = (far) => f2WalkKeys([[dr[0] + 0.05, dr[2]], [F2HX - 0.6, -0.65], [F2HX - 1.6, -0.25], [lie[0] + 0.8, -0.3]], E.sofa0 + 0.5, E.lie - 0.55, EYE, { a: [lie[0] - 0.6, 0.6, sf.z], aLast: 1.6, look: (s) => (s < 1.5 ? [HIS.altar.x, 1.25, HIS.altar.z - 0.6 + far * s] : null), lookIn: 0.5, fp: 62, fd: 54, n: 'C:tosofa' }), wide = toSofa(0.88);
        toSofa(0.45).forEach((q, i) => { if (i) K.push({ ...q, aD: wide[i].a }); });
"""),
])
print('laid')
