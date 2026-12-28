import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b):
    assert s.count(a)==1,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"us = Math.hypot(S.ux, S.uz), e0 = Math.hypot(S.ex, S.ez), stop = rv <= 0.08;","us = Math.hypot(S.ux, S.uz), e0 = Math.hypot(S.ex, S.ez), stop = rv <= 0.08; S.top = Math.max(rv, (S.top || 0) * Math.exp(-d / 3));      // (a walk that comes to rest in its own second and a half slows gently: told by its being well under the pace it had)")
s=ed(s,"if (stop || (S.dc > 0.8 && us > 0.1)) {","if (stop && S.ex * S.ux + S.ez * S.uz < 0) { S.on = false; S.kick = true; S.kx += S.ex; S.kz += S.ez; S.wx += rx - S.ux; S.wz += rz - S.uz; S.ex = S.ez = S.ux = S.uz = S.dc = 0; }      // (past their place all the same: come back to it as a spring does, not at once)\n      else if (stop || (us > 0.1 && (S.dc > 0.8 || (S.dc > 0.2 && rv < 0.7 * S.top)))) {")
s=ed(s,"S.n = 0; S.kick = false; S.kx = S.kz = S.wx = S.wz = 0; X.speed = 0; } else {","S.n = 0; S.top = 0; S.kick = false; S.kx = S.kz = S.wx = S.wz = 0; X.speed = 0; } else {")
save('index.mjs',s); print('nineteen')
