D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("if (isNarrow()) f1LookOver(t, T.mk1 - 0.88, T.mk1 + 0.12,", "if (isNarrow()) f1LookOver(t, T.mk1 - 0.8, T.mk1 + 0.1,"),
 ("his look stays on his teacher until he has turned his face to Marcus, and goes to Marcus with it, over a second) */", "his look stays on his teacher until he has turned his face to Marcus, and goes to Marcus after it, in nine tenths of a second) */"),
])
print('laid')
