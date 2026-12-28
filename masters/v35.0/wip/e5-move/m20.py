D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("""        const toAltar = [HIS.altar.x, 0.6, HIS.altar.z - 0.34];
        K.push({ t: E.ph51B1 + 1.1, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: toAltar, fp: 59, fd: 52, n: 'B:call', stop: true });
        K.push({ t: E.zv51B3 - 0.3, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: toAltar, fp: 59, fd: 52, n: 'B:turn2', stop: true });
""", """        const toAltar = [HIS.altar.x, 0.6, HIS.altar.z - 0.34], atAltar = E.ph51B1 + 1.1;
        K.push({ t: E.connect, e: [knee[0], knee[1] - 0.02, knee[2]], a: [knee[0] - 0.4, 0.72, knee[2] - 1.5], fp: 58, fd: 52, n: 'B:call' });
        K.push({ t: E.connect + 1.0, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: [knee[0] - 2.1, 0.85, knee[2] + 0.2], fp: 59, fd: 52, n: 'B:turn2' });
        for (const t of [atAltar, E.zv51B3 - 0.3]) K.push({ t, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: toAltar, fp: 59, fd: 52, n: 'B:altar', stop: true });
        f2LookOver(K, E.reach + 0.35, atAltar, toAltar);
"""),
])
print('laid')
