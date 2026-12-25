import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"import { clipOf, gaitOf, quick } from './gait.mjs';","import { clipOf, gaitOf, quick } from './gait.mjs'; import { armsKit } from './arms.mjs';")
s=ed(s,"ROCK = rockKit(THREE,","ARMS = armsKit(THREE, L), ROCK = rockKit(THREE,")
s=ed(s,"if (X.o.rock && !X.carried && ROCK.lay(X, d, c, F)) X.did = true;","if (X.o.rock && !X.carried && ROCK.lay(X, d, c, F)) X.did = true; if (X.o.arms && !X.carried && ARMS.lay(X, d, c)) X.did = true;")
s=ed(s,"told: (X) => X.group ? { cur: X.cur,","told: (X) => X.group ? { arms: X.hang0 ? X.hang0.told || null : null, cur: X.cur,")
save('index.mjs',s); print('twentyeight')
