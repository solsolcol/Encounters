import sys
R=sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/tree/'
p=R+'src/faces/mix.mjs'; s=open(p,encoding='utf-8').read()
def ed(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:100],s.count(a)); s=s.replace(a,b)
ed("const spread = (take) => { for (let a = 0; a < NA; a++) for (const [i, k, s] of AU[AUS[a]]) { const x = s === 2 ? 0.5 * (X[0][a] + X[1][a]) : X[s][a], w = s === 2 ? 0.5 * (T[0][a] + T[1][a]) : T[s][a]; V[i] += x * k; if (take) C[i] = Math.max(C[i], take * w * Math.min(1, k * 2)); } };\n",
"""/* (24 Dec 2026, H-SPEED: this is asked twenty-eight times a frame for two faces, and taking each row apart by name made 170 KB of rubbish a frame for the collector.) The rows laid out flat once, in their own order: the same sums in the same order, to the bit */
const RW = AUS.flatMap((n, a) => AU[n].map(([i, k, s]) => [a, i, k, s])), RA = Uint8Array.from(RW, r => r[0]), RI = Uint8Array.from(RW, r => r[1]), RK = Float64Array.from(RW, r => r[2]), RT = Uint8Array.from(RW, r => r[3]);
const spread = (take) => { const X0 = X[0], X1 = X[1], T0 = T[0], T1 = T[1]; for (let j = 0; j < RA.length; j++) { const a = RA[j], i = RI[j], k = RK[j], s = RT[j]; V[i] += (s === 2 ? 0.5 * (X0[a] + X1[a]) : s === 1 ? X1[a] : X0[a]) * k; if (take) C[i] = Math.max(C[i], take * (s === 2 ? 0.5 * (T0[a] + T1[a]) : s === 1 ? T1[a] : T0[a]) * Math.min(1, k * 2)); } };
""")
ed("env || {}; out.fill(0); for (const [i, v] of P.rest) out[i] = v;","env || {}; out.fill(0); for (let j = 0; j < P.rest.length; j++) out[P.rest[j][0]] = P.rest[j][1];")
ed("for (const [a, b] of EVEN) out[a] = out[b] = 0.5 * (out[a] + out[b]);","for (let j = 0; j < EVEN.length; j++) { const a = EVEN[j][0], b = EVEN[j][1]; out[a] = out[b] = 0.5 * (out[a] + out[b]); }",2)
ed("if (P.hold > 0) { S0.fill(0); for (const [i, v] of P.rest) S0[i] = v;","if (P.hold > 0) { S0.fill(0); for (let j = 0; j < P.rest.length; j++) S0[P.rest[j][0]] = P.rest[j][1];")
open(p,'w',encoding='utf-8').write(s); print('faces ok')
