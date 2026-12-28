import os,sys
D=sys.argv[1]+'/'
f='rock.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("    let off = 0; const par","    let off = 0, rests = 0; const par")
ed("const idle = IDLE.test(n) && !ACTS.test(n); for","const idle = IDLE.test(n) && !ACTS.test(n); if (idle) rests += ww; for")
ed("leg = legAt(seed, F.t","leg0 = legAt(seed, F.t")
ed("    /* the hips aside, then the trunk over them:","    const leg = leg0 * smo(c01(rests));      // (who talks changes legs with the talk: each talking take stands as it stands)\n    /* the hips aside, then the trunk over them:")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('twelve')
