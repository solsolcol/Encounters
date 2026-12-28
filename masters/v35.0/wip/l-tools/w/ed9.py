import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.js',[
 ("const on = (p) => p && p.ready && !p.hidden && p.group.visible,", "const on = (p) => p && p.ready && !p.hidden && p.group.visible && (!C.from || window.__play.shows(p)),"),
 ("[P, Q] = L; C.planted = true; t0 = t;", "[P, Q] = L; C.planted = { who: Object.keys(all).find(n => all[n] === P), t0: t }; t0 = t;"),
 ("if (t > 2 && !S) { S = 1; yaw.position.x += 0.12; }", "if (t > 2 && !S) { S = 1; C.planted = { t0: t }; yaw.position.x += 0.12; }"),
 ("S = { seg: Y.seg, t, l: Y.lens.slice() };", "{ S = { seg: Y.seg, t, l: Y.lens.slice() }; C.planted = { t0: t }; }"),
])
edit('tools/filmcheck/filmcheck.mjs',[
 ("...(PLANT ? { planted: !!d.planted } : {})", "...(PLANT ? { planted: d.planted || false } : {})"),
])
edit('tools/filmcheck/plant.mjs',[
 ("got[c + k] = bad ? 'DID NOT RUN: ' + bad + ' ' + ((A[bad] || {}).error || '') : filmsOf(k, c).flatMap(n => A[n].faults.filter(f => f.state !== 'meant').map(f => ({ ...f, film: n })));",
  "const near = (n, f) => { const p = A[n].planted; return !k || !p || p.t0 == null || (f.t1 >= p.t0 - 0.6 && f.t0 <= p.t0 + 4 && (!p.who || k === 'apart' || String(f.who).split(' and ').includes(p.who))); };      /* (what is found is the fault that was put in: at its own moment, on that person) */\n    got[c + k] = bad ? 'DID NOT RUN: ' + bad + ' ' + ((A[bad] || {}).error || '') : filmsOf(k, c).flatMap(n => A[n].faults.filter(f => f.state !== 'meant' && near(n, f)).map(f => ({ ...f, film: n })));"),
])
