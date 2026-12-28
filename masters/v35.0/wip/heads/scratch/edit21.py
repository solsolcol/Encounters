exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/edit14.py').read().split('# 1 ·')[0])
ed('tools/face/mouthnew.mjs',[
 ("if (opt('teeth', 1)) { row(UP, AU, yU, 1, upper, 1);","const ROW0 = V.length; if (opt('teeth', 1)) { row(UP, AU, yU, 1, upper, 1);"),
 ("if (most > 0.03) TG.push([k, d]); }\n","""if (most > 0.03) TG.push([k, d]); }
/* AS THE LIPS PART THE TEETH COME TO THEM (`~out`, laid by how far the lips stand apart: src/faces/head.mjs; 28 Dec 2026, a blind judge, of a young woman speaking in profile: "her teeth stop halfway along in a straight vertical edge; where the front teeth should be, just behind the front of the lips, there is a dark red hole": these lips were made as a skin
   ten millimetres before the place they meet in, and a real one lies on its teeth). Shut they stand where nothing of them can come through; open, `out` millimetres behind the front of the lips, so that from aside the row goes on to the front. A gum stays under its skin */
const LF = (() => { let z = -1e9; for (let i = 0; i < n; i++) if (Math.abs(P[i * 3] - XM) < 6 && Math.abs(P[i * 3 + 1] - YL) < 11) z = Math.max(z, P[i * 3 + 2]); return z; })(), FWD = opt('out', -1) < 0 ? 0 : Math.max(0, Math.min(6, LF - opt('out', 4.5) - ZU)); if (FWD > 0.3) { const d = new Float64Array(np * 3); for (let i = ROW0; i < np; i++) { const far = Math.abs(V[i][1] - YL), sk = far > 5 ? skinAt(V[i][0], V[i][1]) - 1.4 - V[i][2] : 1e9, side = 1 - 0.55 * sst(8, 24, Math.abs(V[i][0] - XM)); d[i * 3 + 2] = Math.max(0, Math.min(FWD * side, sk)); } TG.push(['~out', d]); }
"""),
])
