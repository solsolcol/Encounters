# lay_e5c4.py <the chapter's parts folder> [lab] : episode 5 chapter 4 wears the light on people (src/light), by the words that stand there
import sys, json, os
D = sys.argv[1].rstrip('/') + '/'; LAB = len(sys.argv) > 2; F = {}
def put(f, a, b, n=1):
    s = F.get(f) or open(D + f, encoding='utf-8').read(); k = s.count(a)
    if k != n: sys.exit('lay_e5c4: %s: %d times instead of %d: %s' % (f, k, n, a[:110]))
    F[f] = s.replace(a, b)
put('c_cast.js', "    for (const n of NINE) whenReady(cast[n], () => nightOwn(cast[n]));\n    let nightN54 = 0;\n", """    for (const n of NINE) whenReady(cast[n], () => nightOwn(cast[n]));
    let nightN54 = 0;
    /* THE LAMPS ONE SEES ON THE NINE (25 Dec 2026, v35.0, R238 to R242; docs/V35.0-E5C4.md 2.3: "The people are lit by the one street lamp and what their torches throw back, dark on the other side"). The one colour above gave each of them the lamps' strength and none of their side: lit as by a flash. The finale's light
       (ctx.lib.light, src/light/index.mjs) gives them a side: the road's sodium lamps where they hang (dead, stuttering or low as they burn), the food centre's pendants behind them and the lamps of its forecourt, his torch from his hand, his balcony's sun. `LIGHT54.on` 0 gives today's back, and `today` one film's or one shot's */
    const LAMPS54 = [...LAMPS.map(l => ({ name: 'road' + l.s, at: [l.x, 6.5, l.z], c: 0xffa24a, k: () => 85 * (l.st === 'dead' ? 0 : l.st === 'flick' ? l.fk : 1) * (l.k == null ? 1 : l.k), reach: 30 })),
      { name: 'hall', at: [(HALL54.xf + HALL54.x1) / 2, 3.3, HALL54.z0 + 2.6], along: [(HALL54.x1 - HALL54.xf) / 2 - 1, 0, 0], c: 0xfff0dc, k: 26, reach: 34 }, { name: 'sign', at: [-2.7, 5.9, HALL54.z0 - 2.95], along: [2.2, 0, 0], c: 0xfff2dc, k: 16, reach: 26 },
      { name: 'fore1', at: [-11, 5.3, 97.5], c: 0xfff0d8, k: 40, reach: 30 }, { name: 'fore2', at: [-33.6, 5.3, 98], c: 0xfff0d8, k: 40, reach: 30 },
      ...[roadPos(14, 24.18), [roadPos(0, 24.18)[0], VZ0 + 12]].map(([x, z], i) => ({ name: 'park' + i, at: [x, 6.7, z], c: 0xffa24a, k: 85, reach: 34 }))];
    const LIGHT54 = ctx.lib && ctx.lib.light ? ctx.lib.light(THREE, { who: Object.fromEntries(NINE.map(n => [n, { P: () => cast[n], hair: n === 'meiling' || n === 'mala' ? 0.30 : 0.24 }])), lamps: LAMPS54, own: (x) => mats.push(x),
      place: (x, z) => { if (x > 150) return 'flat'; const s = roadNear(x, z).s, v = (s - 20) / 24; return v <= 0 ? 'village' : v < 1 ? ['road', 'village', v * v * (3 - 2 * v)] : s < RS.bend + 4 ? 'road' : s > RS.bend + 20 ? 'hill' : ['hill', 'road', (s - RS.bend - 4) / 16]; },
      @PLACES@ }) : null;
""" + ("    window.LT = LIGHT54; window.T3 = THREE; window.CAST54 = cast; window.__LAMPS = LAMPS54;\n" if LAB else ""))
put('c_cast.js', "      for (const n of NINE) { const P = cast[n]; if (!P || !P.nt54 || !P.ready) continue;\n", "      for (const n of NINE) { const P = cast[n]; if (!P || !P.nt54 || !P.ready) continue; const seen = LIGHT54 && LIGHT54.of(n), lamplit = !!(seen && seen.lit);      // (v35.0: whoever is drawn by the lamps one sees needs none of this colour, and is given it again the frame they are not)\n")
put('c_cast.js', "if (nl !== P.ntL54 || (nightN54 & 63) === 0) { P.ntL54 = nl; nightOwn(P); } }", "if (!lamplit && (nl !== P.ntL54 || (nightN54 & 63) === 0)) { P.ntL54 = nl; nightOwn(P); } }")
put('c_cast.js', "        c.setRGB(1 + (d0 + (N.lit[0] - d0) * k - 1) * v, 1 + (d1 + (N.lit[1] - d1) * k - 1) * v, 1 + (d2 + (N.lit[2] - d2) * k - 1) * v);\n", "        if (lamplit) c.setRGB(1, 1, 1); else c.setRGB(1 + (d0 + (N.lit[0] - d0) * k - 1) * v, 1 + (d1 + (N.lit[1] - d1) * k - 1) * v, 1 + (d2 + (N.lit[2] - d2) * k - 1) * v);\n")
NUM = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'num.json')))
row = lambda d: '{ ' + ', '.join('%s: %g' % q for q in d.items()) + ' }'
F['c_cast.js'] = F['c_cast.js'].replace('@PLACES@', '''/* set from pictures beside today's, both screens (25 Dec 2026): the road's people as bright on their lamp's side as they were all round, the dark on the other; the turn keeps its picture, as bright as it is */
      places: { road: %s, hill: %s,
        village: %s, flat: %s },
      numbers: %s, shots: { turn: [[0, 99, { lit: 7 }]] } ''' % (row(NUM['road']), row(dict(NUM['road'], round=round(NUM['road']['round'] * 1.2, 2))), row(NUM['village']), row(NUM['flat']), NUM['numbers'].replace('{', '{ ').replace('}', ' }').replace(':', ': ').replace(',', ', ')))
for f, s in F.items(): open(D + f, 'w', encoding='utf-8').write(s)
print('laid in', ', '.join(F))
