# cabtry.py <which> <folder that holds parts/> : the opening's second and third picture of him in the taxi, tried other ways
import sys
w, p = sys.argv[1], sys.argv[2] + '/parts/c_yfilm.js'; s = open(p, encoding='utf-8').read()
H2 = "heldF(tr1, T.porch, 'his', CW([-0.17, 1.255, 0.285]), CWF('zavier', [0.453, 1.258, 0.767]), [64, 34]),"
H3 = "heldF(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.20, 1.26, 0.20]), CWF('zavier', [0.44, 1.255, 0.78]), [64, 37]),"
assert s.count(H2) == 1 and s.count(H3) == 1
V2 = {'a': "SH(tr1, T.porch, 'window', CW([1.62, 1.25, 0.42]), CW([-0.02, 1.235, 0.83]), [46, 28], CW([1.44, 1.25, 0.50]), CW([0.0, 1.235, 0.85]), [44.5, 27], { eyes: ['zavier'], lift: 0.6, p: [null, CW([0.36, 1.235, 0.87]), null, CW([0.36, 1.235, 0.88])], focus: false }),",
      'b': "SH(tr1, T.porch, 'window', CW([1.40, 1.30, -0.30]), CW([0.35, 1.22, 0.86]), [44, 30], CW([1.32, 1.30, -0.20]), CW([0.36, 1.22, 0.86]), [43, 29], { eyes: ['zavier'], lift: 0.6, focus: false }),"}
V3 = {'a': "SH(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.32, 1.32, 0.34]), CW([0.34, 1.20, -0.50]), [50, 34], CW([-0.29, 1.32, 0.28]), CW([0.34, 1.20, -0.50]), [48.5, 33], { focus: false }),",
      'b': "SH(T.zv55o10 - 0.12, T.out, 'thanks', CW([-0.52, 1.30, -0.92]), CW([0.36, 1.20, 0.50]), [58, 40], CW([-0.50, 1.30, -0.88]), CW([0.37, 1.20, 0.50]), [57, 39], { eyes: ['zavier'], lift: 0.8, focus: false }),"}
s = s.replace(H2, V2[w]).replace(H3, V3[w]); open(p, 'w', encoding='utf-8').write(s); print('cab', w)
