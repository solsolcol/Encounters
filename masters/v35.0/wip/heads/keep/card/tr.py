import json,sys
for f in sys.argv[1:]:
    s=open(f).read(); i=s.find('LAST '); J=json.loads(s[i+5:s.find('\n',i)]) if i>=0 else {}
    print(f)
    for k in sorted(J,key=float):
        P=J[k]['passes']; tot=0; r=[]
        for p in P:
            a=sum(p['by'].values()); b=sum(p['shadow'].values()); tot+=a+b; r.append('%s %s%s %dk%s'%(p['cam'],p['tg'],(' '+p['ov']) if p['ov'] else '',a/1000,(' +shadow %dk'%(b/1000)) if b else ''))
        m=max(P,key=lambda p: sum(p['by'].values())) if P else None; who={}
        if m:
            for w,n in m['by'].items(): who[w]=n
        print('  %5s s  %5dk  | %s | %s'%(k,tot/1000,' ; '.join(r)[:330],' '.join('%s %d'%(w,n/1000) for w,n in sorted(who.items(),key=lambda q:-q[1]) if n>1500)[:420]))
