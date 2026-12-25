# mends4.py <folder that holds parts/> : over mends3.py: THE NINE PAIRS' WORDS (25 Dec 2026, 05:16). (1) ending D on a phone: its first picture from the glass's side too, over his shoulder, so that he is on the left and she on the right in every one of its pictures, both before a plain wall, with neither the bed nor
# the lamp behind anybody; (2) the still mirror: his image lighter by a third, the lens a hand higher (the ceiling's lamp stood as a white chip in the glass's corner); (3) the knock on a desktop: a little nearer (her far hand's fingers hung under her shirt's hem like two strips)
import sys
P = sys.argv[1] + '/parts/'
def ed(f, pairs):
    s = open(P + f, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (f, s.count(a), a[:110]); s = s.replace(a, b)
    open(P + f, 'w', encoding='utf-8').write(s)
ed('c_yfilm.js', [
 # 1
 ("const two6 = (t0, t1) => shot(t0, t1, 'two', E6(2.62, 1.92, 1.80), E6(5.20, 1.36, 1.60), [56, 43], E6(2.70, 1.90, 1.80), E6(5.20, 1.36, 1.60), [55, 42], { focus: false, p: [E6(2.62, 1.95, 1.80), E6(5.20, 1.33, 1.78), E6(2.68, 1.93, 1.80), E6(5.20, 1.33, 1.78)] });",
  "const two6 = (t0, t1, o) => shot(t0, t1, 'two', E6(2.62, 1.92, 1.80), E6(5.20, 1.36, 1.60), [o ? o.f[0] : 56, 43], E6(2.70, 1.90, 1.80), E6(5.20, 1.36, 1.60), [o ? o.f[1] : 55, 42], { focus: false, p: o ? o.p : [E6(2.62, 1.95, 1.80), E6(5.20, 1.33, 1.78), E6(2.68, 1.93, 1.80), E6(5.20, 1.33, 1.78)] });"),
 ("two6(0, T.zv55d0 + 2.0); his6(", "two6(0, T.zv55d0 + 2.0, { f: [71, 70], p: [E6(4.80, 1.55, 0.25), E6(5.17, 1.26, 2.2), E6(4.81, 1.54, 0.28), E6(5.18, 1.26, 2.2)] }); his6("),
 ("{ pe: [s[0] > 0.27 ? E6(5.92, 1.56, 1.66) : E6(6.35, 1.56, 1.68)], side: [s[0] > 0.27 ? -0.06 : -0.12, null] }", "{ pe: [s[0] > 0.27 ? E6(5.92, 1.56, 1.76) : E6(6.35, 1.56, 1.80)], side: [-0.02, null], high: [0.39, null] }"),
 ("{ pe: [E6(5.16, 1.56, 1.24)], side: [-0.10, null], high: [0.345, null] }", "{ pe: [E6(5.31, 1.56, 1.22)], side: [-0.02, null], high: [0.345, null] }"),
 ("hers6(T.ch55d1 - 0.15, T.zv55d1 - 0.15, [0.28, 0.38]);", "hers6(T.ch55d1 - 0.15, T.zv55d1 - 0.15, [0.30, 0.38]);"),      # (between the cabinet and the curtain a metre of plain wall)
 # 2
 ("'wall12', E12(6.52, 1.46, 2.56), WALL12D, [52, 37], E12(6.49, 1.46, 2.42), WALL12D, [51, 36]", "'wall12', E12(6.52, 1.53, 2.56), WALL12D, [52, 37], E12(6.49, 1.53, 2.42), WALL12D, [51, 36]"),
 ("'wall12', E12(6.52, 1.46, 2.56), WALL12D, [52, 37], E12(6.48, 1.46, 2.38), WALL12D, [51, 36]", "'wall12', E12(6.52, 1.53, 2.56), WALL12D, [52, 37], E12(6.48, 1.53, 2.38), WALL12D, [51, 36]"),
 ("        if (k === 'D' && WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(t >= T.zv55d1 + 2.30 && t < T.zv55d1 + 4.20);\n",
  "        if (k === 'D' && WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(t >= T.zv55d1 + 2.30 && t < T.zv55d1 + 4.20);\n"
  "        if (R12.mirror && R12.mirror.u) R12.mirror.u.dim.value = (k === 'A' && t >= T.ch55a7 - 0.16 && t < T.zv55a6 - 0.15) || (isB && t >= T.ch55b6 - 0.16 && t < T.ch55b6 + 5.4) ? 1.15 : 0.86;      // (the still mirror: his face in it was under half as bright as close up, and his eyes read as shut)\n"),
 ("if (WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); });", "if (WORLD.keyCardsOn && WORLD.keyCardsOn.room) WORLD.keyCardsOn.room(false); if (R12.mirror && R12.mirror.u) R12.mirror.u.dim.value = 0.86; });"),
 # 3
 ("SH(cA, in4, 'two', [FL9.x - 0.42, 1.36, dz - 2.7], [FL9.x + 0.40, 1.30, dz], [54, 42], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.31, dz], [52, 40],",
  "SH(cA, in4, 'two', [FL9.x - 0.42, 1.36, dz - 2.7], [FL9.x + 0.40, 1.345, dz], [54, 36], [FL9.x - 0.42, 1.36, dz - 2.45], [FL9.x + 0.40, 1.36, dz], [52, 34.5],"),
])
print('laid: the nine pairs\' words')
