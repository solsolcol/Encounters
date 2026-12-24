import sys; sys.path.insert(0,'port'); from lib import *
PH=json.load(open('out/phones.json')); L5=lip55(); heads={'c':OurHead('p55cherylh'),'z':OurHead('p55zavh')}; ark={'Claire':Arkit('Claire'),'James':Arkit('James')}
for k in heads: h=heads[k]; print('our head',k,'edge points',len(h.up),len(h.lo),'region',len(h.reg),'rest gap mm %.2f'%h.gap(np.zeros((1,4)))[0],'jaw at 1 opens %.1f mm'%(h.gap(np.array([[1,0,0,0.]]))[0]),'press at 1: %.2f'%h.gap(np.array([[0,0,0,1.]]))[0],'range of jaw 0.8*',)
for k in ark: h=ark[k]; W=np.zeros((1,52)); g0=h.gap(W)[0]; W[0,h.names.index('jawOpen')]=1; print('nvidia',k,len(h.up),len(h.lo),len(h.reg),'rest gap %.2f'%g0,'jawOpen 1 opens %.1f'%h.gap(W)[0])
def stats(name,t,gap,g0,X,x,P,fps=60):
    r=gap-g0; full=np.percentile(r,97); ev=loud(x,t); n=int(0.05*fps); ks=np.ones(2*n+1)/(2*n+1); e=np.convolve(ev,ks,'same'); g=np.convolve(r,ks,'same'); best=max(((np.corrcoef(e[max(0,-l):len(e)-max(0,l)],g[max(0,l):len(g)-max(0,-l)])[0,1]),l) for l in range(-12,13))
    vo=ev>0.12*np.percentile(ev,95); rv=np.corrcoef(e[vo],g[vo])[0,1]; sil=~vo&(t>0.15)&(t<t[-1]-0.15); so=np.percentile(r[sil],90) if sil.sum()>8 else np.nan
    cl=[(p,round(tt,2),round(float(r[np.abs(t-tt)<0.07].min()),2)) for p,tt,c in P if bil(p)]; ok=sum(c[2]<=max(0.8,0.10*full) for c in cl)
    v=np.gradient(r,1/fps); f=np.fft.rfftfreq(len(v),1/fps); S=np.abs(np.fft.rfft(v*np.hanning(len(v))))**2; hf=S[(f>=12)].sum()/S.sum(); mid=S[(f>=5)&(f<12)].sum()/S.sum(); R=rpw(X,t,P); Rm=np.median([q[1] for q in R]) if R else np.nan
    print(f'  {name:12s} opens to {full:5.1f} mm  shut on p b m: {ok}/{len(cl)}  worst {max([c[2] for c in cl],default=0):4.1f} mm  loudness r={best[0]:.2f} at {best[1]/fps*1000:+.0f} ms  (voiced {rv:.2f}; open in the pauses {so:4.1f} mm)  speed 95th {np.percentile(np.abs(v),95):5.0f} mm/s  share of its movement 5-12 Hz {mid*100:3.0f}%, over 12 Hz {hf*100:4.1f}%  path {Rm:.3f} ({len(R)})'); return dict(ok=ok,n=len(cl),R=[q[1] for q in R],best=best,cl=cl,mid=mid,hf=hf,full=full)
if __name__=='__main__':
    T={}
    for key in sys.argv[1:]:
        x=wav(key); P=PH[key]['p']; print(key,PH[key]['dur']); idn='Claire' if key.startswith('ch') else 'James'
        if key in L5: t=np.arange(int(PH[key]['dur']*60))/60; h=heads['c' if key.startswith('ch') else 'z']; W=ours(L5[key],t); T.setdefault('LIP55 now',[]).append(stats('LIP55 now',t,h.gap(W),h.gap(np.zeros((1,4)))[0],h.region(W),x,P))
        for d in ('v23n','v3n','v3e','lam','rule','lock','fin','ship'):
            f=f'out/{d}/{key}.npz'
            if not os.path.exists(f): continue
            Z=np.load(f); W=Z['w']; N=[str(q) for q in Z['names']]; W=np.stack([W[:,N.index(q)] if q in N else np.zeros(len(W)) for q in ark[idn].names],1) if d in ('lam','rule') else W; t=np.arange(len(W))/60; a=ark[idn]; g=a.gap(W); T.setdefault(d+' shapes',[]).append(stats(d+' shapes',t,g,np.percentile(g,2) if g.min()<a.gap(np.zeros((1,52)))[0] else a.gap(np.zeros((1,52)))[0],a.region(W),x,P))
            if 'lip' in Z.files: s=stats(d+' skin',t,Z['lip']*10,float(Z['lip0'])*10,a.region(W),x,P)
    print('ALL'); 
    for k,v in T.items(): print(f"  {k:12s} shut {sum(q['ok'] for q in v)}/{sum(q['n'] for q in v)}  path median {np.median(sum([q['R'] for q in v],[])):.3f} over {len(sum([q['R'] for q in v],[]))}  mean loudness r {np.mean([q['best'][0] for q in v]):.2f}  over 12 Hz {np.mean([q['hf'] for q in v])*100:.1f}%  5-12 Hz {np.mean([q['mid'] for q in v])*100:.0f}%")
