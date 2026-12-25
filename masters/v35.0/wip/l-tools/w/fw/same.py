import json,sys
a,b=[json.load(open(p))['films'] for p in sys.argv[1:3]]; bad=0
if list(a)!=list(b): print('films differ',list(a),list(b)); bad+=1
n=0
for f in a:
    x,y=a[f],b.get(f) or {}
    for k in ('secs','frames'):
        if x.get(k)!=y.get(k): print(f,k,x.get(k),y.get(k)); bad+=1
    X=[json.dumps(q,sort_keys=True) for q in x.get('faults',[])]; Y=[json.dumps(q,sort_keys=True) for q in y.get('faults',[])]; n+=len(X)
    if X!=Y: print(f,len(X),len(Y),'faults, only in the first:',[q[:150] for q in X if q not in Y][:3],'only in the second:',[q[:150] for q in Y if q not in X][:3]); bad+=1
print('SAME' if not bad else 'DIFFERENT',len(a),'films',n,'faults'); sys.exit(1 if bad else 0)
