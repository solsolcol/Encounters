import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_world.js',[("        if (R.rider) lifeRider(g, R.rider); if (R.cab) lifeCab(g);\n      } }","        if (R.rider) lifeRider(g, R.rider); if (R.cab) lifeCab(g);\n      } carShade(); }")])
ed('b_worldy_near.js',[("if (!cafeTable.sheen) cafeTable.sheen = { value: dayW ? 1 : 0.12 };","cafeTable.sheen = { value: 0.12 };      // (nearDay)")])
