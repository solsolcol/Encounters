D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm.js', [
 ("        /* (her stand-in place before she is drawn is where she stands, on her floor: 27 Nov, measured,",
  "        /* (v35.0: on a desk the look rests a hand's breadth to the men's side of her, so his teacher stays in the picture with her as he did) */\n        /* (her stand-in place before she is drawn is where she stands, on her floor: 27 Nov, measured,"),
 ("at: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.32, OPEN1.land.grace.z], 1.32), fp: 52, fd: 44,\n          hold: () => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, 0, OPEN1.land.grace.z], 0); return [[g[0], g[1] + 1.58, g[2], 0.14], [g[0], g[1] + 0.85, g[2], 0.3], [FRONT.x0",
  "at: () => landLook(1.32), atP: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.32, OPEN1.land.grace.z], 1.32), fp: 52, fd: 44,\n          hold: () => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, 0, OPEN1.land.grace.z], 0); return [[g[0], g[1] + 1.58, g[2], 0.14], [g[0], g[1] + 0.85, g[2], 0.3], [FRONT.x0"),
 ("at: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.3, OPEN1.land.grace.z], 1.3), fp: 52, fd: 44,",
  "at: () => landLook(1.3), atP: () => f1Head(cast.grace, [OPEN1.land.grace.x, 1.3, OPEN1.land.grace.z], 1.3), fp: 52, fd: 44,"),
 ("      const stairEye = (t) => {",
  "      const landLook = (h) => { const g = f1Head(cast.grace, [OPEN1.land.grace.x, h, OPEN1.land.grace.z], h); return [g[0] - 0.145, g[1], g[2] + 0.107]; };\n      const stairEye = (t) => {"),
])
edit('c_yfilm2.js', [
 ("        /* (a step back from the glass, its sliding leaf's edge and handle before him as he draws it aside: from half a metre,",
  "        /* (v35.0: the glass itself ahead of him half his way there, the leaf he is about to slide; gone round by the angle alone, the look was past it in half a second) */\n        K.push({ t: E.walk + 1.05, e: [lp(tb.x, bl.x - 0.2, 0.55), EYE - 0.02, lp(tb.z, LIV.z1 - 0.95, 0.55)], a: [bl.x - 0.02, 0.86, LIV.z1], fp: 64, fd: 56, n: 'D:glass' });\n        /* (a step back from the glass, its sliding leaf's edge and handle before him as he draws it aside: from half a metre,"),
])
print('laid')
