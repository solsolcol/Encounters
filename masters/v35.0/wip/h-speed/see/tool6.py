import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); s=s.replace(a,b)
# who, by laying one thing back at a time
one("    const c = C.matrixWorld.elements; return 'the lens at '",
 "    if (!L.length) { draw((q) => had.has(q), false); const less = take(); for (const o of all) { if (had.has(o)) continue; draw((q) => q === o || had.has(q), false); const d = differ(take(), less); if (d.n) { const m = Array.isArray(o.material) ? o.material[0] : o.material; L.push([d.m, path(o).slice(1).join(' > ').slice(-100) + ' (' + m.type.replace('Mesh', '').replace('Material', '') + ', seen as well as another: by ' + d.m + ' laid back alone)']); } } }\n    const c = C.matrixWorld.elements; return 'the lens at '")
# a pinhole seen in a mirror
one("let bad = null, idle = 0, worst = 0;","let bad = null, idle = 0, worst = 0, inGlass = 0;")
one("if (e.n && e.n >= d.n) bad = null; } }","if (e.n && e.n >= d.n) bad = null; else if (k !== 'the picture') inGlass += d.n; } }")
one("      if (big === 0 && few <= 40) return { bad: null, pin: n,","      if ((big === 0 && few <= 40) || (inGlass > 0 && inGlass <= 12 && worst <= 12)) return { bad: null, pin: n,")
one("Counted, and told, not taken for a thing seen)","Or four points at the most of a mirror's own picture, spread by its glass's softness. Counted, and told, not taken for a thing seen)")
# a part of a film
one("return i < 0 ? [a, null] : [a.slice(0, i), a.slice(i + 1).split(',').map(Number)]; })) try {","return i < 0 ? [a, null] : PROVE ? [a.slice(0, i), a.slice(i + 1).split('-').map(Number)] : [a.slice(0, i), a.slice(i + 1).split(',').map(Number)]; })) try {")
one("if (await state() === 'cine') { if (w !== 'opening') await p.evaluate(() => { window.__enc.cine.seek(0); window.__enc.cine.resume(); });","if (await state() === 'cine') { const [T0, T1] = ts || [0, 1e9]; if (w !== 'opening' || T0 > 0) await p.evaluate(u => { window.__enc.cine.seek(u); window.__enc.cine.resume(); }, T0);")
one("const t = await p.evaluate(() => window.__enc.cine.t()); if (t === was)","const t = await p.evaluate(() => window.__enc.cine.t()); if (t > T1) break; if (t === was)")
open(p,'w',encoding='utf-8').write(s); print('tool6')
