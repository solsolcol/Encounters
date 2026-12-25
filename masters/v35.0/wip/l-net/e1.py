import sys
D=sys.argv[1]
p=D+'step.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("get out() { return b62(fin(this.a)) + b62(fin(this.b)); } }","get out() { return b62(fin(this.a)) + b62(fin(this.b)); } short(n) { return b62(fin(this.a)).slice(4 - n) + b62(fin(this.b)).slice(4 - n); } }")
rep("if (row && (full || j === 'hips') && !/other|twists|fingers/.test(j)) {","if (row && (full ? TELLS.test(j) : j === 'hips')) {")
rep("const jointOf = (n0) =>","const TELLS = /^(hips|chest|head|[LR] (hand|elbow|knee|foot))$/, jointOf = (n0) =>")
rep(".slice(0, 8).map(x => x[1]));",".slice(0, 6).map(x => x[1]));")
rep("T.h += h.out; }","T.h += h.short(3); }")
rep(".j.push(k.slice(p + 1) + ' ' + h.out); }",".j.push(k.slice(p + 1) + ' ' + h.short(2)); }")
rep("S.mk = [...mk].map(([k, h]) => [id(k), h.out]); S.lk = [...lk].map(([k, h]) => [id(k), h.out]);","S.mk = [...mk].map(([k, h]) => [id(k), h.short(3)]); S.lk = [...lk].map(([k, h]) => [id(k), h.short(3)]);")
rep("(the eight nearest whole, the others by their hips)","(the six nearest by their main joints, the others by their hips)")
open(p,'w',encoding='utf-8').write(s)
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
rep("const same8 = (a, b) => a === b || (!!a && !!b && (a.slice(0, 4) === b.slice(0, 4) || a.slice(4) === b.slice(4))),","const HB = 6, same8 = (a, b) => a === b || (!!a && !!b && a.length === b.length && (a.slice(0, a.length / 2) === b.slice(0, a.length / 2) || a.slice(a.length / 2) === b.slice(a.length / 2))),")
rep("Y.h.slice(8 * i, 8 * i + 8)","Y.h.slice(HB * i, HB * i + HB)")
rep("X.h.slice(8 * i, 8 * i + 8)","X.h.slice(HB * i, HB * i + HB)")
rep("new Map(Y.j.map(s => [s.slice(0, -9), s.slice(-8)])), js = X.j.filter(s => !same8(s.slice(-8), hj.get(s.slice(0, -9)))).map(s => s.slice(0, -9))","new Map(Y.j.map(s => [s.slice(0, -5), s.slice(-4)])), js = X.j.filter(s => !same8(s.slice(-4), hj.get(s.slice(0, -5)))).map(s => s.slice(0, -5))")
rep("for (let i = 0; i < a.length; i += 8) if (!same8(a.slice(i, i + 8), b.slice(i, i + 8))) return false;","for (let i = 0; i < a.length; i += HB) if (!same8(a.slice(i, i + HB), b.slice(i, i + HB))) return false;")
open(p,'w',encoding='utf-8').write(s)
print('ok')
