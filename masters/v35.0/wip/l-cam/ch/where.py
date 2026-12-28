# where.py <walk.json> ...: where a film is turned to bring a face in, stretch by stretch
import json, sys
for f in sys.argv[1:]:
    D=json.load(open(f))
    for k,F in D['films'].items():
        st=None
        for r in F['rows']:
            L=r[5]; a=(abs(L[8][0])+abs(L[8][1]))*57.3 if L and L[8] else 0; e=L[7] if L else None
            if a>0.3 and st is None: st=[r[0],a,L[3],L[8],e]
            elif a>0.3:
                if a>st[1]: st[1:]=[a,L[3],L[8],e]
            elif st: print(f.split('/')[-1],k,'%.1f to %.1f'%(st[0],r[0]),'across %.1f, up or down %.1f'%(st[3][0]*57.3,st[3][1]*57.3),st[2],'eyes %.2f %.2f, %.2f m, size %.3f'%tuple(st[4]) if st[4] else ''); st=None
        if st: print(f.split('/')[-1],k,'%.1f to the end'%st[0],'%.1f'%st[1])
