import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.js',[
 ("C.planted = /^(lens|left|still|slide|rush)$/.test(kind);", "C.planted = /^(lens|left)$/.test(kind);"),
 ("const L = Object.values(all).filter(p => on(p) && tall(p) && fits(p)); if (t < 1 || !L.length || (kind === 'apart' && L.length < 2) || t > END - 3) return; [P, Q] = L;",
  "const free = /^(glide|pace|apart|skin|wall|door)$/.test(kind) && C.spirit, L = Object.keys(all).filter(n => !(free && C.spirit.test(n))).map(n => all[n]).filter(p => on(p) && tall(p) && fits(p)); if (t < 1 || !L.length || t > END - 3) return; [P, Q] = L; if (kind === 'apart') { const lvl = (p) => p.group.position.y; P = L.find(p => L.some(q => q !== p && Math.abs(lvl(q) - lvl(p)) < 0.7)) || null; if (!P) return; Q = L.find(q => q !== P && Math.abs(lvl(q) - lvl(P)) < 0.7); }      // (a spirit may glide, and stand in a thing; two on two floors are not near each other)\n         "),
])
edit('tools/filmcheck/plant.mjs',[
 ("const filmsOf = (k, c) => k && k !== 'stoop' ? [openOf(c)] : [...new Set([openOf(c), 'endA'])],", "const filmsOf = (k, c, again) => again ? ['endA'] : k && !/^(stoop|still|slide|rush)$/.test(k) ? [openOf(c)] : [...new Set([openOf(c), 'endA'])],"),
 ("const run = ([c, k]) => new Promise(ok => {", "const run = ([c, k, again]) => new Promise(ok => {"),
 ("...filmsOf(k, c)], { env:", "...filmsOf(k, c, again)], { env:"),
 ("bad = filmsOf(k, c).find(n =>", "bad = filmsOf(k, c, again).find(n =>"),
 (": filmsOf(k, c).flatMap(n => A[n].faults", ": filmsOf(k, c, again).flatMap(n => A[n].faults"),
 ("if (!bad && k && !filmsOf(k, c).some(n => A[n].planted)) got[c + k].none = true; }", "if (!bad && k && !filmsOf(k, c, again).some(n => A[n].planted)) { if (!again && byGame(c) && filmsOf(k, c).length < 2) { delete got[c + k]; run([c, k, true]).then(ok); return; } got[c + k].none = true; } }      /* (nobody in the opening to put it on: its first ending is tried as well) */"),
])
