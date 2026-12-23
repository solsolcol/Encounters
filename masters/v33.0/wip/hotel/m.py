# m.py <out dir> [--reload] <view ...> : ask the mini page for my views. A view is a name of VIEWS or "name=ex,ey,ez>lx,ly,lz>fov[>w>h]"
import sys,json,os,time
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/mini/'
V=dict(t1=((-14,1.6,115.5),(0,16,83),62),t2=((-60,1.7,95.5),(0,16,86),40),t3=((3,1.6,99.5),(1,20,83),70),p1=((-3,1.65,97.5),(0,3.2,83),62),p2=((-14,1.6,92),(-7,2.6,83),60),p3=((13.5,1.6,96),(9,3.4,83),60),v1=((-40,1.7,95.3),(-10,8.5,103.5),60),v2=((-8,1.6,90.5),(12,10.0,103.5),65),v3=((-110,1.2,95.3),(-60,5,99),60),r1=((-64,1.5,95.6),(-50,1.2,96),60),r2=((24,1.5,95.2),(36,3.6,97),62),w1=((6,1.7,92.5),(12,7,85),70))
def ask(q,T=300):
    n='q%d'%int(time.time()*1000); t=B+'in/'+n+'.tmp'; open(t,'w').write(json.dumps(q)); os.rename(t,B+'in/'+n+'.json'); t0=time.time()
    while time.time()-t0<T:
        if os.path.exists(B+'out/'+n+'.txt'): time.sleep(0.05); r=open(B+'out/'+n+'.txt').read(); os.remove(B+'out/'+n+'.txt'); return r
        time.sleep(0.1)
    return 'TIMEOUT'
if __name__=='__main__':
    O=sys.argv[1]; os.makedirs(O,exist_ok=True); A=sys.argv[2:]
    if '--reload' in A: A.remove('--reload'); print('reload',ask({'reload':1})[:900])
    for a in A:
        if a.startswith('js:'): print(ask({'js':a[3:]})[:3000]); continue
        n,_,s=a.partition('=')
        if s: q=s.split('>'); e,l=[tuple(map(float,x.split(','))) for x in q[:2]]; f=float(q[2]); wh=(int(q[3]),int(q[4])) if len(q)>4 else (1280,562)
        else: e,l,f=V[n]; wh=(1280,562)
        print(n,ask({'e':e,'l':l,'f':f,'w':wh[0],'h':wh[1],'out':O+'/'+n+'.jpg'})[:300],flush=True)
