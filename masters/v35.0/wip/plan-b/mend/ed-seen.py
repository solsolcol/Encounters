import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="    const R = Object.fromEntries(W.map(j => [j.page + j.w, JSON.parse(fs.readFileSync(j.f, 'utf8'))])); let low = 0;\n"
b="const b = R[page + 'after'][seg] || {}"
assert s.count(a)==1
s=s.replace(a,a+"""    /* (a thing moved two centimetres stands under another name, its place being in it: what the one side lacks and the other has, of one name and within a third of a metre, is one thing) */
    const at = (k) => { const m = /^(.*) at (-?[\\d.]+) (-?[\\d.]+) (-?[\\d.]+)( \\(\\d+\\))?$/.exec(k); return m && [m[1], +m[2], +m[3], +m[4]]; };
    const same = (a, b) => { const C = [], F = Object.keys(b).filter(k => !(k in a) && at(k)); for (const k of Object.keys(a)) if (!(k in b) && at(k)) for (const m of F) { const p = at(k), q = at(m), d = Math.hypot(p[1] - q[1], p[2] - q[2], p[3] - q[3]); if (p[0] === q[0] && d <= 0.35) C.push([d, k, m]); }
      const u = new Set(); for (const [, k, m] of C.sort((x, y) => x[0] - y[0])) if (!u.has(k) && !u.has(m)) { u.add(k).add(m); b[k] = b[m]; delete b[m]; } return b; };
""")
c="{ const a = R[page + 'today'][seg], b = R[page + 'after'][seg] || {}, L = [];"
assert s.count(c)==1
s=s.replace(c,"{ const a = R[page + 'today'][seg], b = same(a, R[page + 'after'][seg] || {}), L = [];")
open(p,'w',encoding='utf-8').write(s); print('edited',len(s))
