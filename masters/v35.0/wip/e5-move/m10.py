D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("""    function f2LookOver(K, t0, t1, a) {
      const n = Math.ceil((t1 - t0) / 0.2),""", """    function f2LookOver(K, t0, t1, a) {
      for (const k of K) { if (Math.abs(k.t - t0) < 0.08) t0 = k.t; if (Math.abs(k.t - t1) < 0.08) t1 = k.t; }      // (two keys a hair apart are a jolt)
      const n = Math.ceil((t1 - t0) / 0.2),"""),
])
print('laid')
