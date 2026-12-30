p='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/b_worldv_village.js'; s=open(p,encoding='utf-8').read()
def one(a,b,n=1):
    global s; assert s.count(a)==n,(a[:110],s.count(a)); s=s.replace(a,b)
# --- the hedge's two ends: a half round in plan, of the hedge's own sections, no second piece set against it
a=s.index("        for (let i = 0; i <= N; i++) { const t = ta + (tb - ta) * i / N, e = Math.min(1,"); b=s.index("        /* (each corner's own lean, from its neighbours) */",a)
s=s[:a]+"""        const M0 = Math.max(3, Math.round((tb - ta) / 0.27)), TS = []; for (const a of [88, 70, 50, 30, 14]) TS.push([ta - 0.30 * Math.sin(a * 0.017453), Math.cos(a * 0.017453)]); for (let i = 0; i <= M0; i++) TS.push([ta + (tb - ta) * i / M0, 1]); for (const a of [14, 30, 50, 70, 88]) TS.push([tb + 0.30 * Math.sin(a * 0.017453), Math.cos(a * 0.017453)]);
        const N = TS.length - 1;
        for (const [t, f] of TS) { const e = Math.min(1, (t - ta) / 0.55, (tb - t) / 0.55), end = 0.93 + 0.07 * Math.sqrt(Math.max(0, e)), h = tall * end * (0.80 + 0.20 * f) * (1 + 0.030 * n1(t, 0.9, 0.6) + 0.034 * n1(t, 5.3, 2.2) + 0.042 * n1(t, 11.0, 4.0)), w = end * f * (1 + 0.045 * n1(t, 1.3, 3.1) + 0.045 * n1(t, 6.1, 1.0)), lean = 0.04 * n1(t, 0.9, 5.0);
          G.push(SEC.map(([o, y], k) => { const j = 1 + 0.085 * n1(t * 1.0 + k * 0.71, 4.7, k * 1.9) + 0.06 * n1(t + k, 13.0, k * 0.8), d = D0 + (o * w * j + lean * y), [x, z] = VP(t + (f < 1 ? 0.03 : 0.05) * n1(t + k * 1.3, 7.0, k), d); return [x, y * h * (y > 0.7 ? j : 1), z, t]; })); }
"""+s[b:]
one("for (const [ta, tb, tall] of runs) { const N = Math.max(3, Math.round((tb - ta) / 0.27)), G = [], len = [0];","for (const [ta, tb, tall] of runs) { const G = [];")
a=s.index("        /* its two ends rounded over: the last section drawn in twice"); b=s.index("        /* what stands up out of it: short shoots along",a); s=s[:a]+s[b:]
# --- shoots: only where the hedge is whole, and in the hedge's own patches of colour
one("for (let i = 0; i < N; i++) { const a = G[i][k], b = G[i + 1][k], up = 0.10","for (let i = 3; i < N - 3; i++) { const a = G[i][k], b = G[i + 1][k], up = 0.10")
one("mS.map.wrapT = THREE.ClampToEdgeWrapping; mS.map.needsUpdate = true;","""mS.map.wrapT = THREE.ClampToEdgeWrapping; mS.map.needsUpdate = true;
      mS.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\\nvarying vec3 vSh54;').replace('#include <begin_vertex>', '#include <begin_vertex>\\nvSh54 = (modelMatrix * vec4(transformed, 1.0)).xyz;'); sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\\nvarying vec3 vSh54;').replace('#include <map_fragment>', `#include <map_fragment>
        { float a = sin(vSh54.z * 1.31 + 1.7 * sin(vSh54.z * 0.47)) * 0.5 + 0.5; diffuseColor.rgb *= mix(vec3(0.92, 0.96, 0.94), vec3(1.75, 1.22, 0.72), a * a); }`); }; mS.customProgramCacheKey = () => 'shoots54v';      // (the same patches of older and younger leaves as the hedge under them)""")
# --- the soil: no ruler
one("const [x0, z0] = VP(G[i][0][3], D0 - 0.62), [x1, z1] = VP(G[i][0][3], D0 + 0.62), [x2, z2] = VP(G[i + 1][0][3], D0 + 0.62), [x3, z3] = VP(G[i + 1][0][3], D0 - 0.62);","const so = (i, sd) => sd * (0.13 + 0.50 * TS[i][1] + 0.055 * n1(TS[i][0], 5.1, 1.7 + sd) + 0.03 * n1(TS[i][0], 13.0, sd)), [x0, z0] = VP(TS[i][0], D0 + so(i, -1)), [x1, z1] = VP(TS[i][0], D0 + so(i, 1)), [x2, z2] = VP(TS[i + 1][0], D0 + so(i + 1, 1)), [x3, z3] = VP(TS[i + 1][0], D0 + so(i + 1, -1));")
one("for (let i = 2; i < N - 2; i++) if (q() < 0.17)","for (let i = 6; i < N - 6; i++) if (q() < 0.17)")
open(p,'w',encoding='utf-8').write(s); print('mended'); i=s.index("'lamps', gR"); print(s[max(0,i-1500):i+300])
