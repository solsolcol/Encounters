# s5: Ravi's way to his mother in ending A, round the corner of the stool as feet go
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib4 import rep
U='c_ufilm.js'
rep(U, """          else { const W1 = A_WALK[0], W2 = A_WALK[1], L1 = Math.hypot(W1.x - B0.x, W1.z - B0.z), L2 = Math.hypot(W2.x - W1.x, W2.z - W1.z), L = L1 + L2, T = L / 0.62;
            const sA = L * smo(c01((t - E.go) / T)), on1 = sA < L1, k1 = sA / Math.max(1e-3, L1), k2 = (sA - L1) / Math.max(1e-3, L2);
            const h1 = faceTo(B0.x, B0.z, W1.x, W1.z), h2 = faceTo(W1.x, W1.z, W2.x, W2.z), h3 = faceTo(W2.x, W2.z, CHAIR.x, CHAIR.z);
            const ry = sA < 0.25 ? lp(RAVI_RY, h1, smo(sA / 0.25)) : sA < L1 - 0.12 ? h1 : sA < L1 + 0.12 ? lp(h1, h2, smo((sA - L1 + 0.12) / 0.24)) : lp(h2, h3, smo(c01((sA - L + 0.25) / 0.25)));
            put(P, on1 ? lp(B0.x, W1.x, k1) : lp(W1.x, W2.x, k2), on1 ? lp(B0.z, W1.z, k1) : lp(W1.z, W2.z, k2), ry);
""", """          else { const W1 = A_WALK[0], W2 = A_WALK[1], WY = P.wayA44 || (P.wayA44 = wayOf([[B0.x, B0.z], [W1.x, W1.z], [W2.x, W2.z]], 0.3)), L = WY.L, T = L / 0.62;
            /* (v35.0: the corner is walked round, not turned at: `wayOf`; his front along the way he goes, coming out of his stand as he sets off and to his mother as he arrives, never faster than a man turns) */
            const sA = L * smo(c01((t - E.go) / T)), q = WY.at(sA), h3 = faceTo(W2.x, W2.z, CHAIR.x, CHAIR.z);
            put(P, q[0], q[1], lpA(lpA(RAVI_RY, q[2], smo(c01((t - E.go) / 0.9))), h3, smo(c01((t - E.go - T + 0.8) / 1.0))));
""")
rep(U, "    const MALA_T = { x: -0.55, z: 4.42 };", """    /* A WAY ROUND ITS CORNERS (v35.0): the line through `pts` with each corner of it rounded within `r` metres; `at(s)`: the place `s` metres along it, and the way it goes there */
    function wayOf(pts, r) {
      const Q = [pts[0]], S = [0];
      for (let i = 1; i < pts.length - 1; i++) { const A = pts[i - 1], B = pts[i], C = pts[i + 1], a = Math.hypot(A[0] - B[0], A[1] - B[1]), c = Math.hypot(C[0] - B[0], C[1] - B[1]), ka = Math.min(r, a * 0.5) / a, kc = Math.min(r, c * 0.5) / c;
        const p = [lp(B[0], A[0], ka), lp(B[1], A[1], ka)], q = [lp(B[0], C[0], kc), lp(B[1], C[1], kc)];
        for (let k = 0; k <= 16; k++) { const u = k / 16, v = 1 - u; Q.push([v * v * p[0] + 2 * v * u * B[0] + u * u * q[0], v * v * p[1] + 2 * v * u * B[1] + u * u * q[1]]); } }
      Q.push(pts[pts.length - 1]); for (let i = 1; i < Q.length; i++) S.push(S[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      const L = S[S.length - 1], on = (s) => { s = Math.max(0, Math.min(L, s)); let i = 1; while (i < S.length - 1 && S[i] < s) i++; const u = (s - S[i - 1]) / Math.max(1e-6, S[i] - S[i - 1]); return [lp(Q[i - 1][0], Q[i][0], u), lp(Q[i - 1][1], Q[i][1], u)]; };
      return { L, at: (s) => { const p = on(s), a = on(s - 0.06), b = on(s + 0.06); return [p[0], p[1], faceTo(a[0], a[1], b[0], b[1])]; } };
    }
    const MALA_T = { x: -0.55, z: 4.42 };""")
