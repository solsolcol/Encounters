import os,sys
D=sys.argv[1]+'/'
f='rock.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("    const leg = leg0 * smo(c01(rests));      // (who talks changes legs with the talk: each talking take stands as it stands)",
"""    /* (a take that stands on one leg of itself, its hips over that foot more than the other, goes on standing on it; and who talks changes legs with the talk) */
    const e0 = X.hips.matrixWorld.elements, p0 = X.kept[0].p, p1 = X.kept[1].p, over = Math.abs((e0[12] - (p0.x + p1.x) / 2) * side.x + (e0[14] - (p0.z + p1.z) / 2) * side.z - off * sc), one = c01((over - 0.015) / 0.02); S.one = cut || S.one == null ? one : S.one + (one - S.one) * (1 - Math.exp(-d / 0.8)); const leg = leg0 * smo(c01(rests)) * (1 - smo(S.one));""")
ed("The weight stands on one leg and goes over to the other in a\n   second and a half every 26 to 40 seconds,","Whose take stands on both legs alike stands on one here, and goes over to the other in a\n   second and a half every 26 to 40 seconds (a take made to stand on one leg keeps to it),")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('seventeen')
