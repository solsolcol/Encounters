# unseen.py : WHO SPEAKS AND IS NOT SEEN: every line in a film said by somebody with a body in the chapter (never Master Zavier: these films are his eyes), and whether their face is in the picture for half of it, on a phone and on a desktop
import importlib.util,sys,os
P=os.path.dirname(os.path.abspath(__file__))+'/'; sp=importlib.util.spec_from_file_location('rd',P+'read.py'); rd=importlib.util.module_from_spec(sp); sp.loader.exec_module(rd)
B=dict(rd.BODY); print('known speakers:',', '.join(sorted(B)),file=sys.stderr)
def one(ch):
    R=rd.load(ch); tot={}; rows=[]
    for n in rd.S[ch]['films']:
        F=rd.film(ch,n,R)
        for a,b,who,k in rd.lines(ch,n):
            bs=B.get(who)
            if not bs: continue
            r={}
            for v in ('390x844','1280x720'):
                if v not in F: continue
                f=F[v]; T=[r0[0] for r0 in f['rows'] if a<=r0[0]<=b]; ok=0; back=0
                for t in T:
                    H=[h for h in f['byt'].get(t,[]) if rd.base(f['names'][h[1]]) in bs and rd.seen(h,f['asp'])[0]>.5 and h[4]>.02]
                    ok+=any(h[6]<80 for h in H); back+=bool(H) and not any(h[6]<80 for h in H)
                r[v]='face' if T and ok>=.5*len(T) else 'back' if T and back>=.5*len(T) else 'not seen'
            rows.append((n,k,rd.WHO.get(who,who),round(a,1),round(b-a,1),r))
    return rows
if __name__=='__main__':
    print('| chapter | lines said by somebody with a body | their face seen, a phone | a desktop | said off the picture (phone; film, second, who) |'); print('|---|---|---|---|---|')
    for ch in sys.argv[1:]:
        X=one(ch); p=sum(x[5].get('390x844')=='face' for x in X); d=sum(x[5].get('1280x720')=='face' for x in X); off=[x for x in X if x[5].get('390x844')!='face']
        print('| %s | %d | %d | %d | %s |'%(ch,len(X),p,d,', '.join('%s %g %s'%(x[0],x[3],x[2]) for x in off[:22])+(' and %d more'%(len(off)-22) if len(off)>22 else '')))
