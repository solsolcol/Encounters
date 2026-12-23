f='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/b_worldu_above.js'; t=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]); t=t.replace(a,b)
rep("          vquadZ(P, Z(0.16), u0, u1, top, top + par, -f);                                                             // the front parapet's inner face\n","")
rep("""          const L = units[i - 1], N = units[i + 1], lt = L ? (L[2].roofTop || topOf(L[2])) : base, nt = N ? (N[2].roofTop || topOf(N[2])) : base;
          /* the bare side of a house taller than the next; between two of a height the low wall between their roofs */
          if (lt < top - 0.5) { vquadX(P, u0 + 0.012, za, zb, lt, top + 0.5, -1); boxW(P, u0 + 0.08, top + 0.3, mz, 0.16, 0.6, dp, 63 & ~32); }
          if (nt < top - 0.5) { vquadX(P, u1 - 0.012, za, zb, nt, top + 0.5, 1); boxW(P, u1 - 0.08, top + 0.3, mz, 0.16, 0.6, dp, 63 & ~32); }
          else if (Math.abs(nt - top) <= 0.5 && N) boxW(P, u1, top + 0.26, mz, 0.14, 0.52, dp, 63 & ~32);
""","""          /* between two houses of a height the low wall between their roofs (a taller one's bare side, and the parapets' backs, are the rows' own: b_worldr_rows.js, seen from the street too) */
          const N = units[i + 1], nt = N ? (N[2].roofTop || topOf(N[2])) : base;
          if (N && Math.abs(nt - top) <= 0.5) boxW(P, u1, top + 0.26, mz, 0.14, 0.52, dp, 63 & ~32);
""")
# the stair heads: no two in a line alike in place, turn, height or cap (from a window the eye catches a rhythm at once)
rep("const sw = 2.3 + 0.5 * r[2], sd = 2.7 + 0.8 * r[3], sh = 2.45 + 0.3 * r[4], sx = cx + side * (w / 2 - sw / 2 - 0.12), sz = Z(dp * (0.52 + 0.2 * r[5]) + sd / 2);\n            boxW(P, sx, y + sh / 2, sz, sw, sh, sd, 63 & ~48); boxW(A.roof, sx, y + sh + 0.06, sz, sw + 0.36, 0.12, sd + 0.36, 63 & ~32);",
    "const lng = r[20] < 0.34, sw = lng ? Math.min(w - 0.5, 3.0 + 0.7 * r[2]) : 1.9 + 0.7 * r[2], sd = lng ? 1.9 + 0.5 * r[3] : 2.6 + 1.4 * r[3], sh = 2.3 + 0.75 * r[4], sx = r[21] < 0.2 ? cx : cx + side * (w / 2 - sw / 2 - 0.12), sz = Z(Math.min(dp - sd / 2 - 0.3, dp * (r[22] < 0.24 ? 0.2 + 0.1 * r[5] : 0.42 + 0.42 * r[5]) + sd / 2));\n"
    "            boxW(P, sx, y + sh / 2, sz, sw, sh, sd, 63 & ~48);\n"
    "            if (r[23] < 0.3) { const hq = r[24] < 0.5 ? 0.42 : 0.06, lq = r[24] < 0.5 ? 0.06 : 0.42; quad(A.tin, [sx - sw / 2 - 0.2, y + sh + lq, sz + sd / 2 + 0.3], [sx + sw / 2 + 0.2, y + sh + lq, sz + sd / 2 + 0.3], [sx + sw / 2 + 0.2, y + sh + hq, sz - sd / 2 - 0.3], [sx - sw / 2 - 0.2, y + sh + hq, sz - sd / 2 - 0.3], sx * 0.7, 0); }\n"
    "            else boxW(A.roof, sx, y + sh + 0.06, sz, sw + 0.36, 0.12, sd + 0.36, 63 & ~32);")
rep("            const nt2 = r[8] < 0.7 ? 1 + (r[9] < 0.4 ? 1 : 0) : 0;","            const nt2 = r[23] >= 0.3 && r[8] < 0.62 ? 1 + (r[9] < 0.36 && sw > 2.3 ? 1 : 0) : 0;                     // (tanks on a flat cap only)")
rep("} else if (r[0] < 0.92) {","} else if (r[0] < 0.88) {")
rep("const d1 = 2.6 + 1.2 * r[12], zq = [Z(dp - 0.3), Z(dp - 0.3 - d1)].sort((a, b) => a - b), xa = u0 + 0.3, xb = u1 - 0.3,","const d1 = 2.2 + 1.9 * r[12], hw = r[25] < 0.45, zq = [Z(dp - 0.3), Z(dp - 0.3 - d1)].sort((a, b) => a - b), xa = hw && side < 0 ? cx : u0 + 0.3, xb = hw && side > 0 ? cx : u1 - 0.3,")
rep("if (r[11] < 0.34) {","if (r[11] < 0.30) {")
open(f,'w',encoding='utf-8').write(t); print('ok')
