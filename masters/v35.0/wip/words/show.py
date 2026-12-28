import json,sys
d=json.load(open(sys.argv[1])); only=sys.argv[2:] 
print(d['key'],d['sound'],'decl',d['decl'],'errs',d['errs'],'page',d['page'][:5])
for l,S in d['segs'].items():
    if only and not any(l.startswith(o) for o in only): continue
    print('====',l,S['secs'],'s')
    ev=[]
    for w,t,a,b,*_ in S['cap']: ev.append((w,1,f"{'WORDS' if a else 'words off':10} {a}" + (f"  // {b}" if b else '')))
    for w,t,n,e in S['voice']: ev.append((w,0,f"{'VOICE':10} {n}  to {e}"))
    for w,t,n,y in S['said']: 
        if y!='shown': ev.append((w,2,f"{'not shown':10} {n}: {y}"))
    for w,t,h in S['held']: ev.append((w,-1,f"{'page':10} {h}"))
    for e in sorted(ev,key=lambda e:(e[0],e[1])): print(f"{e[0]:8.2f}  {e[2]}")
