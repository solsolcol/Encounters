import json,sys
A=json.load(open(sys.argv[1]))['films']; B=json.load(open(sys.argv[2]))['films']
for k in B:
    if k not in A: continue
    a=A[k]['rows']; b=B[k]['rows']; n=min(len(a),len(b)); worst=0; at=None; first=None
    for i in range(n):
        if a[i][3] is None or b[i][3] is None:
            if (a[i][3] is None)!=(b[i][3] is None): print('  one of them not drawn at',a[i][0])
            continue
        d=max(abs(x-y) for x,y in zip(a[i][3],b[i][3])); 
        if d>1e-6 and first is None: first=a[i][0]
        if d>worst: worst=d; at=a[i][0]
    print(k,'pictures',len(a),len(b),'worst difference in the lens %.6f at %s, first at %s'%(worst,at,first))
