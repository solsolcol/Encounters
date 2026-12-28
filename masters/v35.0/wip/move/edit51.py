"""edit51.py: out of the player's hold without a jolt, walked or skipped; a look back keeps its side; two looks of one person in one moment laid once"""
import os
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.rep("    const aOut = (t, T) => { const u = Math.max(0, t - T.hold - 0.02); return AWK.v * u + 0.07 * (1 - Math.exp(-u / 0.5)) + (AWK.on - AWK.v) * rampBy(t - T.zv54A3 - 0.3, AWK.s); };",
"""    /* (what is left of the hold's own walk runs out over three small lags, wkAfter: this one comes in as that one goes, so whoever walked walks on and whoever skipped it sets off) */
    const holdOut = (u) => { const X = Math.max(0, u) / WLKP.lag; return X > 40 ? 0 : (1 + X + X * X / 2) * Math.exp(-X); };
    const aOut = (t, T) => { const u = Math.max(0, t - T.hold - 0.02), X = u / WLKP.lag; return AWK.v * (u - WLKP.lag * (3 - (X > 40 ? 0 : Math.exp(-X) * (3 + 2 * X + X * X / 2)))) + (AWK.on - AWK.v) * rampBy(t - T.zv54A3 - 0.3, AWK.s); };""",'aOut')
Y.rep("(WLK.rDist + go + 0.72 * e) / G.w.stride, 1, 0, restSec(P, t));","(WLK.rDist + go + 0.72 * e) / G.w.stride, ((m) => m + (1 - m) * (1 - holdOut(t - T.hold - 0.02)))(WLK.over ? c01(WLK.over.r[2]) : 0), 0, restSec(P, t));",'mv')
Y.rep("a0 = Math.atan2(him[0] - p.x, him[2] - p.z) - ry, a = ry + Math.max(-1.7, Math.min(1.7, Math.atan2(Math.sin(a0), Math.cos(a0)))); L.push([[p.x + Math.sin(a) * 3, him[1], p.z + Math.cos(a) * 3], back]); }",
"a0 = Math.atan2(him[0] - p.x, him[2] - p.z) - ry, sg = n === 'desmond' ? 1 : -1, w = Math.atan2(Math.sin(a0), Math.cos(a0)), a = ry + sg * Math.max(0, Math.min(1.7, w * sg < -0.6 ? 1.7 : w * sg)); L.push([[p.x + Math.sin(a) * 3, him[1], p.z + Math.cos(a) * 3], back]); }\n        /* (over a shoulder on the way: Auntie Lily for her boy; Jason, last, up at it once more) */\n        const O = { lily: [T.zv54A3 + 4.65, 1.4, 1, 1.5], jason: [T.zv54A3 + 5.95, 1.1, 1, 3.0] }[n]; if (O) { const k = smo(c01((t - O[0]) / 0.7)) * (1 - smo(c01((t - O[0] - O[1] - 0.25) / 0.95))); if (k > 0.002) { const p = P.group.position, a = P.group.rotation.y + O[2] * 1.7; if (L.length) L[0][1] *= 1 - k; L.push([[p.x + Math.sin(a) * 4, O[3], p.z + Math.cos(a) * 4], k]); } }",'side')
Y.rep("      const s = T.zv54A3 + 0.35; if (t > s + 4) homeLooks(t, s);\n    }\n    function picEndA(T) {","    }\n    function picEndA(T) {",'homeLooks')
i=Y.s.index("    function homeLooks(t, t0) {"); j=Y.s.index("\n",i)+1; Y.s=Y.s[:i]+Y.s[j:]
Y.rep("r: 0.3, D: 0.85, d: 1.42, over: 2 } };","r: 0.3, D: 1.05, d: 1.42, over: 2 } };",'jason D')
assert 'homeLooks' not in Y.s, 'homeLooks still asked for'
Y.done()
