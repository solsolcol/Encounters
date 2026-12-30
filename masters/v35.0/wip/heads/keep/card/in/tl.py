import json,sys
for b in sys.argv[1:]:
    J=json.load(open(f'/root/heads/wl/{b}/line.json')); print('=====',b,{k:len(v) for k,v in J.items()})
    R=[(float(a),float(z),n,s) for a,z,n,s in J['R'] if s and s>200000]; R.sort(); print('files:'); print('  '.join(f'{a:.1f}-{z:.1f} {n[:14]} {s/1e6:.1f}' for a,z,n,s in R))
    print('stretches:', ' '.join(f'{a}+{d}' for a,d in J['L']))
    W=J['W']; ids={}
    for t,w,i,k,x in W: ids.setdefault(i,[]).append((float(t),w,k,x))
    for i,L in ids.items():
        op={}; busy=0; first=L[0][0]; last=L[-1][0]; out=[]
        for t,w,k,x in L:
            if w=='to': op[k]=(t,x)
            elif k in op: a,x0=op.pop(k); out.append((a,t,k,x0)); 
        print(f' worker {i}: {len(L)} messages, {first:.1f} to {last:.1f};', ' '.join(f'{a:.1f}-{z:.1f}{("/"+x) if x else ""}' for a,z,k,x in out[:60]))
