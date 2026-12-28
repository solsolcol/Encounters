exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/edit14.py').read().split('# 1 ·')[0])
s=open('tools/face/mouthnew.mjs',encoding='utf8').read()
i=s.index("/* AS THE LIPS PART THE TEETH COME TO THEM"); j=s.index("TG.push(['~out', d]); }\n",i)+len("TG.push(['~out', d]); }\n"); old=s[i:j]
new="""/* AS THE LIPS PART THE TEETH COME TO THEM (`~out`, laid by how far the lips stand apart: src/faces/head.mjs; 28 Dec 2026, a blind judge, of a young woman speaking in profile: "her teeth stop halfway along in a straight vertical edge; where the front teeth should be, just behind the front of the lips, there is a dark red hole": these lips were made as a skin
   ten millimetres before the place they meet in, and a real one lies on its teeth). Shut they stand where nothing of them can come through; open, as far forward as `--out` millimetres behind the front of the lips, or as far as they can go with nothing of them before a lip at any real moment (PROOF, below, tries it), so that from aside the row goes on to the front. A gum stays under its skin */
const LF = (() => { let z = -1e9; for (let i = 0; i < n; i++) if (Math.abs(P[i * 3] - XM) < 6 && Math.abs(P[i * 3 + 1] - YL) < 11) z = Math.max(z, P[i * 3 + 2]); return z; })(), outward = (F) => { const d = new Float64Array(np * 3); for (let i = ROW0; i < np; i++) { const far = Math.abs(V[i][1] - YL), sk = far > 5 ? skinAt(V[i][0], V[i][1]) - 1.4 - V[i][2] : 1e9, side = 1 - 0.55 * sst(8, 24, Math.abs(V[i][0] - XM)); d[i * 3 + 2] = Math.max(0, Math.min(F * side, sk)); } return d; }, FWD = opt('out', -1) < 0 ? 0 : Math.max(0, Math.min(6, LF - opt('out', 4.5) - ZU));
const GAP = FA.extras.gap || {}, GAP0 = FA.extras.gap0 || [0, 0, 0, 0, 0], open3 = (w) => { let g = 0; for (let j = 1; j < 4; j++) { g += GAP0[j]; Q.names.forEach((k, i) => { if (w[i] && GAP[k]) g += w[i] * GAP[k][j]; }); } return sst(0.8, 3.0, g / 3); };
"""
s=s[:i]+new+s[j:]
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
r("const PROOF = (() => { if (!Q.all) return null;","const PROOF = (() => { if (!Q.all) return null; const only = (OUTD) => {")
r("TG.forEach(([k, d], q) => { const v = mi[q] < 0 ? 0 : w[mi[q]]; if (Math.abs(v) > 0.004) for (let i = 0; i < D.length; i++) D[i] += v * d[i]; });","TG.forEach(([k, d], q) => { const v = mi[q] < 0 ? 0 : w[mi[q]]; if (Math.abs(v) > 0.004) for (let i = 0; i < D.length; i++) D[i] += v * d[i]; }); if (OUTD) { const k = open3(w); if (k > 1e-3) for (let i = 2; i < D.length; i += 3) D[i] += k * OUTD[i]; }")
r("if (h > hole[0]) hole = [h, `${yaw} degrees, moment ${s}`]; }); } return { out, hole }; })();","""if (h > hole[0]) hole = [h, `${yaw} degrees, moment ${s}`]; }); } return { out, hole }; };
  const flat = only(null); if (!FWD) return flat; let a = 0, b = FWD, best = flat; const cap = Math.max(0.6, flat.out[0] + 0.3); for (let t = 0; t < 4 && b > 0.4; t++) { const F = t ? (a + b) / 2 : b, d = outward(F), r = only(d); if (r.out[0] <= cap) { a = F; best = { ...r, fwd: F, d }; if (!t) break; } else b = F; } if (best.d) TG.push(['~out', best.d]); return best; })();""")
r("past the bag ${PROOF.hole[0].toFixed(2)} (${PROOF.hole[1]})`","past the bag ${PROOF.hole[0].toFixed(2)} (${PROOF.hole[1]}); open, the rows come ${(PROOF.fwd || 0).toFixed(1)} mm forward`")
open('tools/face/mouthnew.mjs','w',encoding='utf8').write(s)
