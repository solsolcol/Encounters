import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
s=ed(s,"Z.re * 0.75 - Z.at","Z.re * 0.55 - Z.at")
s=ed(s,"const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0])","const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0])")
s=ed(s,"const a1 = out + go(0, o1 - out, 30), b1 = fw + go(2, f1 - fw, 30);","const a1 = out + (o1 - out) * k, b1 = fw + (f1 - fw) * k, most = (o.elbow ?? 15) * D + (i ? 0.05 : 0), more = go(4, Z.hinge ? Math.max(0, most - bend) : 0, 9);")
s=ed(s,"const sb = Math.max(0.12, Math.sin(bend)),","const sb = Math.max(0.12, Math.sin(Math.max(bend, most))),")
s=ed(s,"const t1 = go(4, turn, slow), t2 = go(6, fore, slow);","const t1 = go(0, turn, slow), t2 = go(2, fore, slow);")
s=ed(s,"Z.mem = [s[0], s[2], s[4], s[6]]","Z.mem = [s[0], s[2], s[4]]"); s=ed(s,"for (let j = 0; j < 4; j++) e[j]","for (let j = 0; j < 3; j++) e[j]")
s=ed(s,"+ Math.abs(t1) + Math.abs(t2) < 2e-3) return;","+ Math.abs(t1) + Math.abs(t2) + more < 2e-3) return;")
s=ed(s,"if (Math.abs(t2) > 1e-3) { at(A.fore, E); A.hand.updateWorldMatrix(false, false); at(A.hand, W); w.subVectors(W, E).normalize(); turnOf(A.fore, q).premultiply(q2.setFromAxisAngle(w, t2 * sg)); A.fore.quaternion.copy(turnOf(A.up, qp).invert().multiply(q)); }",
"if (Math.abs(t2) + more > 1e-3) { at(A.fore, E); A.hand.updateWorldMatrix(false, false); at(A.hand, W); w.subVectors(W, E).normalize(); turnOf(A.up, qp); turnOf(A.fore, q); if (more > 1e-3) { q1.setFromAxisAngle(h.copy(Z.hinge).applyQuaternion(qp), more); q.premultiply(q1); w.applyQuaternion(q1); } q.premultiply(q2.setFromAxisAngle(w, t2 * sg)); A.fore.quaternion.copy(qp.invert().multiply(q)); }")
s=ed(s,"o.arms  true | { palm: degrees back of straight at the thigh (15),","o.arms  true | { palm: degrees back of straight at the thigh (15), elbow: the least an elbow is bent, degrees (15: a hanging arm is never a stick),")
save('arms.mjs',s); print('thirtythree')
