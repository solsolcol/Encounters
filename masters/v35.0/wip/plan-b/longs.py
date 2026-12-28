# longs.py <chapter...> : the shots that hold longer than 12 s on a phone's page, who is in them, how far the lens travels and turns; the lens agents' list
import importlib.util,sys,os
P=os.path.dirname(os.path.abspath(__file__))+'/'; sp=importlib.util.spec_from_file_location('rd',P+'read.py'); rd=importlib.util.module_from_spec(sp); sp.loader.exec_module(rd)
def longs(ch,least=12):
    R=rd.load(ch); out=[]
    for n in rd.S[ch]['films']:
        F=rd.film(ch,n,R)
        if '390x844' not in F: continue
        f=F['390x844']
        for s in f['sh']:
            d=s['t1']-s['t0']+.2
            if d<least: continue
            w={}
            for t,H in f['byt'].items():
                if s['t0']-1e-6<=t<=s['t1']+1e-6:
                    for h in H:
                        if rd.seen(h,f['asp'])[0]>.5 and h[4]>.03: k=rd.base(f['names'][h[1]]); q=w.setdefault(k,[0,0]); q[0]+=.2; q[1]=max(q[1],h[4])
            L=[x for x in rd.lines(ch,n) if x[1]>s['t0'] and x[0]<s['t1']]
            out.append((n,s['t0'],s['t1'],d,s['path'],s['turn'],s['df'],sorted(w.items(),key=lambda x:-x[1][0])[:4],len(L)))
    return out
if __name__=='__main__':
    for ch in sys.argv[1:]:
        for n,a,b,d,p,t,df,w,l in longs(ch): print('%s %-10s %5.1f to %5.1f = %4.1f s  travels %4.1f m, turns %4.0f deg, lens %4.1f  %s  (%d lines)'%(ch,n,a,b,d,p,t,df,', '.join('%s %.0f s %d%%'%(rd.NAME.get(k,k),v[0],100*v[1]) for k,v in w) or 'nobody',l))
