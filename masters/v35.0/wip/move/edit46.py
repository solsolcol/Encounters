"""edit46.py: the fence's lights by DIR's points of 13:59 (a telephone reaches a stair, never a wall thirty metres off); ROAD's newest rule for who holds one (noPhone54, DBM.few) in place of my two lines in his part"""
import subprocess, os
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
T='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2'
b=subprocess.run(['git','show','HEAD:masters/v32.0/parts/c_castlight.js'],cwd=T,capture_output=True).stdout; p=T+'/masters/v32.0/parts/c_castlight.js'; open(p+'.new','wb').write(b); os.replace(p+'.new',p)
H=E('c_yphone.js')
assert H.s.count('P.phoneUp54 = w;')==3
H.s=H.s.replace('P.phoneUp54 = w;','P.phoneUp54 = w; P.noPhone54 = true;')
H.rep("function phonesUpClear() { for (const n in PH54.who) { delete PH54.who[n]; if (cast[n]) cast[n].phoneUp54 = null; } }","function phonesUpClear() { for (const n in PH54.who) { delete PH54.who[n]; if (cast[n]) { cast[n].phoneUp54 = null; cast[n].noPhone54 = false; } } }",'clear')
H.rep("if (P) P.phoneUp54 = null; return null; }\n      armOver(","if (P) { P.phoneUp54 = null; P.noPhone54 = false; } return null; }\n      armOver(",'none')
H.rep("Math.min(1, 7 / (1.5 + near))","Math.min(1, 44 / (near * near))",'falloff')
H.done()
Y=E('c_yfilm.js')
i=Y.s.index("top = P3(S, L - 0.4 - HILLTOP.run + 0.6, HILLTOP.rise), wall = P3("); 
i=Y.s.index("    function fencePts(T) {"); j=Y.s.index("    /* how far each arm is up: Jason's high and careless",i)
Y.s=Y.s[:i]+"""    function fencePts(T) { const S = RS.stair, L = XS.left, on = (d) => P3(S, d, slopeAt(d)), foot = P3(S, L - 0.6, 0.3), low = on(L - 5.5), top = on(L - 0.4 - HILLTOP.run + 0.6), one = on(L - 1.9), two = on(L - 8.5), three = on(L - 11.5), wall = P3(S - HILLTOP.blk, L - 0.4 - HILLTOP.run - 7, HILLTOP.rise + 5.2), up = [-22.9, 13.75, -157.7], bd = HILL54.at ? [HILL54.at.x, HILL54.at.y, HILL54.at.z] : top, js = FENCE.at.jason, ds = FENCE.at.desmond, own = (q, k) => [q.x + Math.sin(q.ry) * k, 0.03, q.z + Math.cos(q.ry) * k], home = P3(S - 9, -0.4, 0.03);
      return { jason: [[0, one], [1.4, one], [3.0, two], [4.8, three], [T.js54f1 + 1.6, two], [T.bn54f1 + 2, three], [T.ml54f1 + 1.2, three], [T.zv54f1 - 0.5, one], [T.zv54f1 + 1.6, one], [T.js54f2 - 0.1, two], [T.js54f2 + 0.35, wall], [T.js54f2 + 1.05, up], [T.js54f2 + 1.35, up], [T.ly54f1 + 0.1, wall], [T.ly54f1 + 0.75, own(js, 1.3)], [T.js54f3 - 0.35, own(js, 1.3)], [T.js54f3 + 0.45, two], [T.zv54f4 + 0.4, one], [T.zv54f4 + 1.5, own(js, 1.2)]],
        meiling: [[0, foot], [2.4, foot], [5.0, low], [T.rs54f1, low], [T.bn54f1 + 1.5, top], [T.ml54f1 - 0.35, top], [T.ml54f1 + 0.5, bd], [T.zv54f1 + 0.9, bd], [T.zv54f1 + 2.0, foot], [T.zv54f4 + 0.4, foot], [T.zv54f4 + 1.5, own(FENCE.at.meiling, 1.2)]],
        desmond: [[0, own(ds, 1.0)], [T.js54f2 + 0.2, own(ds, 1.0)], [T.js54f2 + 0.95, [js.x - 0.4, 1.35, js.z + 0.1]], [T.ly54f1 + 1.2, [js.x, 1.2, js.z]], [T.zv54f2 + 1.6, own(ds, 1.1)], [T.ds54f1 + 0.6, own(ds, 1.1)], [T.ds54f1 + 1.7, home], [T.zv54f4 + 0.4, home], [T.zv54f4 + 1.5, own(ds, 1.2)]] }; }
"""+Y.s[j:]
Y.rep("the two up again behind Desmond's picture, and down for the way home, each a little lifted still, to see by */","the two up again behind Desmond's picture; and all three down as he says \"We go back the same way.\", where ROAD's light of a phone that hangs takes over */",'words')
Y.rep("jason: [1, (T) => [T.js54f3 - 1.6, T.ds54f1 + 0.9, T.zv54f4 + 5.0]], meiling: [0.88, (T) => [T.js54f3 - 2.3, T.ds54f1 + 1.5, T.zv54f4 + 3.0]], desmond: [0.62, (T) => [T.js54f3 - 3.0, 1e9, 1e9]] }, FPLOW = 0.26;","jason: [1, (T) => [T.js54f3 - 1.6, T.ds54f1 + 0.9]], meiling: [0.88, (T) => [T.js54f3 - 2.3, T.ds54f1 + 1.5]], desmond: [0.62, (T) => [T.js54f3 - 3.0, 1e9]] }, FPLOW = 0.26;",'FPUP')
Y.rep("phonesUpClear(); HILL54.lit = 0; const all = 1 - smo(c01((t - (T.past != null ? T.past : T.end - 0.4)) / 0.3));","phonesUpClear(); HILL54.lit = 0; const all = 1 - smo(c01((t - T.zv54f4 - 0.35) / 1.1)); DBM.few = all > 0;      // (`few`: only these three are held up; the others' hang: c_castlight.js)",'all')
Y.rep("pt = (p) => (p === 'go' ? [g.x + Math.sin(ry) * 3.0, 0.03, g.z + Math.cos(ry) * 3.0] : p), [hi, F] = FPUP[n], [s0, s1, s2] = F(T);","pt = (p) => p, [hi, F] = FPUP[n], [s0, s1] = F(T);",'pt')
Y.rep("(1 - smo(c01((t - s1) / 0.9)))) * (1 - smo(c01((t - s2) / 0.9))), k = lp(FPLOW, hi, up);","(1 - smo(c01((t - s1) / 0.9)))), k = lp(FPLOW, hi, up) * all;",'k')
Y.rep("HILL54.lit = 0.42 * bd;","HILL54.lit = 0.85 * bd;",'lit')
Y.rep("phoneBeam(n, w0 ? to : null, n === 'desmond' ? 0.028 : 0.034, 0.085); }); phonesUpLay(); }","phoneBeam(n, w0 ? to : null, n === 'desmond' ? 0.012 : 0.019, 0.085); }); phonesUpLay(); }",'beam')
Y.rep("() => { premOff(); beamsOff(); phonesUpOff(); HILL54.lit = 0; });","() => { premOff(); beamsOff(); phonesUpOff(); HILL54.lit = 0; DBM.few = false; });",'off')
Y.done()
