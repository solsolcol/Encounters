import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:120],s.count(a)); s=s.replace(a,b)
one("    const draw = (on, only) => { T = new Set(); things = 0; R.encSee = on ? E.see : null; R.setRenderTarget(null); R.autoClear = true; R.renderBufferDirect = function (cam) { things++; const t = R.getRenderTarget(); if (t) T.add(t); return put.apply(this, arguments); };",
    "    const draw = (on, only, keep) => { T = new Set(); things = 0; const had = new Map(); R.encSee = on ? E.see : null; R.setRenderTarget(null); R.autoClear = true; R.renderBufferDirect = function (cam, sc, geo, mat, ob) { const t = R.getRenderTarget(); if (keep && !(keep.has(t) && keep.get(t).has(ob))) return; things++; if (t) T.add(t); if (!had.has(t)) had.set(t, new Set()); had.get(t).add(ob); return put.apply(this, arguments); };")
one("read(t)); return { q, things }; };","read(t)); return { q, things, had }; };")
one("      if (worst <= 2) return { bad: null, faint: worst,",
    "      /* THE EXACT QUESTION: everything drawn as ever, without the rule, but for what it left out, each kept back. The same to the last point: then nothing that was left out shows one, and the points that differ are two surfaces at one depth painted in another order (who stands in front is drawn first by materials, and a material's place in that order goes by its farthest thing: patchthree.mjs) */\n      if (differ(draw(false, false, a.had).q.get('the picture'), v).n === 0) return { bad: null, order: n, idle, on: a.things, off: b.things };\n      if (worst <= 2) return { bad: null, faint: worst,")
one("if (r.faint) faints++;","if (r.faint) faints++; if (r.order) { orders++; orderN += r.order; }")
one("faints = 0, sides = 0,","faints = 0, orders = 0, orderN = 0, sides = 0,")
one("${faints ? '; a difference of two of 255 or less in ' + faints : ''}","${orders ? '; in ' + orders + ' of them ' + orderN + ' points in all where two surfaces meet, painted in another order' : ''}${faints ? '; a difference of two of 255 or less in ' + faints : ''}")
open(p,'w',encoding='utf-8').write(s); print('tool7')
