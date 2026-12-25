# behind.py <folder that holds parts/> : THE LENS BEHIND HIM in endings A and D (MAIN's third point, 25 Dec 2026: "he before the glass and nobody in it"): while he stands BEFORE the glass the lens stands straighter behind him, so that the glass is centred behind his own head and his image is hidden by him;
# while he is only on his way there (each ending's first look at him from behind) it stays where it was
import sys
p = sys.argv[1] + '/parts/c_yfilm.js'; s = open(p, encoding='utf-8').read()
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:90]); s = s.replace(a, b)
r("const behindAt = (u) => [E6(lp(3.40, 3.65, u), lp(2.44, 1.72, u), lp(3.98, 2.55, u)), E6(5.30, onBend([[0, 1.04], [0.45, 1.27], [1, 1.46]], u), 1.0), [lp(52, 50, u), lp(48, 38, u)], E6(onBend(camera.aspect > 0.53 ? [[0, 5.16], [0.45, 5.15], [0.62, 5.05], [0.7199, 5.05], [0.72, 5.55], [0.85, 5.45], [1, 5.33]] : [[0, 5.18], [0.45, 5.40], [0.62, 5.36], [0.85, 5.33], [1, 5.26]], u), lp(1.08, 1.38, u), 1.0)];",
  "/* (25 Dec 2026: from his left the glass showed the city and nobody, he before it: his own image hangs behind his own head from where one stands straight behind him. `was`: the lens as it stood, while he is only on his way to it) */\n"
  "      const behindAt = (u, was) => was ? [E6(lp(3.40, 3.65, u), lp(2.44, 1.72, u), lp(3.98, 2.55, u)), E6(5.30, onBend([[0, 1.04], [0.45, 1.27], [1, 1.46]], u), 1.0), [lp(52, 50, u), lp(48, 38, u)], E6(onBend(camera.aspect > 0.53 ? [[0, 5.16], [0.45, 5.15], [0.62, 5.05], [0.7199, 5.05], [0.72, 5.55], [0.85, 5.45], [1, 5.33]] : [[0, 5.18], [0.45, 5.40], [0.62, 5.36], [0.85, 5.33], [1, 5.26]], u), lp(1.08, 1.38, u), 1.0)]\n"
  "        : [E6(lp(3.45, 4.32, u), lp(2.44, 1.72, u), lp(3.98, 2.55, u)), E6(5.30, onBend([[0, 1.04], [0.45, 1.27], [1, 1.50]], u), 1.0), [lp(52, 50, u), lp(48, 38, u)], E6(onBend(camera.aspect > 0.53 ? [[0, 5.20], [0.45, 5.22], [0.62, 5.16], [0.7199, 5.16], [0.72, 5.45], [0.85, 5.38], [1, 5.30]] : [[0, 5.17], [0.45, 5.40], [0.62, 5.335], [0.72, 5.29], [1, 5.27]], u), lp(1.08, 1.38, u), 1.0)];")
r("const behind = (t0, t1, u0, u1, on) => { const a = behindAt(u0), b = behindAt(u1);", "const behind = (t0, t1, u0, u1, on, was) => { const a = behindAt(u0, was), b = behindAt(u1, was);")
r("behind(T.door + 2.4, T.link - 0.05, 0, 0.45);", "behind(T.door + 2.4, T.link - 0.05, 0, 0.45, null, true);")
r("behind(shut1, T.link - 0.05, 0, 0.45, [T.zv55a2 - 0.3, T.link - 0.06]);", "behind(shut1, T.link - 0.05, 0, 0.45, [T.zv55a2 - 0.3, T.link - 0.06], true);")
r("behind(shut1, T.link - 0.05, 0, 0.45, [shut1 + 0.6, T.link - 0.06]);", "behind(shut1, T.link - 0.05, 0, 0.45, [shut1 + 0.6, T.link - 0.06], true);")
open(p, 'w', encoding='utf-8').write(s); print('laid: the lens behind him')
