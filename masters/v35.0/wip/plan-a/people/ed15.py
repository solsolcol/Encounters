import os,sys
D=sys.argv[1]+'/'
f='index.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("if (more > 1e-3) { h.x += (x - h.x) * more; h.y += (y - h.y) * more; h.z += (z - h.z) * more; }",
   "if (more > 1e-3) { const hl = X.hl; let ax = x - h.x, ay = y - h.y, az = z - h.z;\n      if (hl && (hl.px || hl.pz)) { _p.set(0, 1, 0).transformDirection(_m4.copy(X.hips.parent.matrixWorld).invert()); const o = 1 - ww, k = (ax - o * x) * _p.x + (ay - o * y) * _p.y + (az - o * z) * _p.z; ax = o * x + k * _p.x; ay = o * y + k * _p.y; az = o * z + k * _p.z; }      // (one held by the hips: the chapter's group makes up for what its other take stands aside; only the walk's own way and its height are added)\n      h.x += ax * more; h.y += ay * more; h.z += az * more; }")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('fifteen')
