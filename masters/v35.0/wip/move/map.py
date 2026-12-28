"""map.py <chapter.js|-> <out.jpg> <film> <from> <to> [s0 s1] : a map from above (road metres across the page) and the numbers. BUILD, TREE as soft.py"""
import sys,os,json,subprocess
from PIL import Image,ImageDraw
S='/tmp/claude-0/s/917798009212/scratchpad/ag/move/'; CHF,OUT,F,A,B=sys.argv[1:6]; q='/tmp/map%d.js'%os.getpid(); s01=sys.argv[6:8]
open(q,'w').write(f"window.__M=[['{F}',{A},{B}]];"+(f"window.__s0={s01[0]};window.__s1={s01[1]};" if s01 else '')+('window.__noroad=true;' if os.environ.get('NOROAD') else '')+open(S+'q/map.js').read())
env=dict(os.environ,CH=os.environ.get('CH','e5c4'),ENC_DIST=os.environ.get('BUILD',S+'b1')); 
if CHF!='-': env['CHFILE']=CHF
of=q+'.o'; subprocess.run(['node','tools/filmcheck/ask.mjs',q],cwd=os.environ.get('TREE',S+'t2'),env=env,stdout=open(of,'w')); txt=open(of).read(); l=[x for x in txt.split('\n') if x.startswith('{')]
for x in txt.split('\n'):
    if x and not x.startswith('{'): print(x[:300])
d=json.loads(l[0])[F]; C=dict(ryan=(90,170,250),jason=(250,170,70),lily=(240,110,170),desmond=(130,210,120),benny=(230,215,90),rose=(190,110,230),meiling=(100,220,210),ravi=(180,160,140),mala=(250,200,170),zavier=(255,255,255)); sd=d['sd']
pts=[p for n in sd for p in sd[n]]+d['lens']; x0,x1=min(p[1] for p in pts)-1,max(p[1] for p in pts)+1; y0,y1=min(p[2] for p in pts)-.8,max(p[2] for p in pts)+.8; k=min(1900/(x1-x0),1100/(y1-y0)); W,H=int((x1-x0)*k),int((y1-y0)*k); im=Image.new('RGB',(W,H),(24,26,30)); dr=ImageDraw.Draw(im)
X=lambda s:(x1-s)*k if not os.environ.get('NOROAD') else (s-x0)*k; Y=lambda v:(v-y0)*k
import math
for s in range(math.ceil(x0),math.floor(x1)+1): dr.line([(X(s),0),(X(s),H)],fill=(44,46,52) if s%5 else (80,80,88)); 
for s in range(math.ceil(x0),math.floor(x1)+1):
    if s%5==0: dr.text((X(s)+3,2),str(s),fill=(150,150,150))
for v in (-3,-1.2,1.2,2.8): 
    if y0<v<y1 and not os.environ.get('NOROAD'): dr.line([(0,Y(v)),(W,Y(v))],fill=(110,100,70))
dr.line([(X(p[1]),Y(p[2])) for p in d['lens']],fill=(120,120,120),width=2)
for n in sd:
    c=C.get(n,(200,200,200)); L=sd[n]; dr.line([(X(p[1]),Y(p[2])) for p in L],fill=c,width=3)
    for p in L:
        if abs(p[0]-round(p[0]))<.01:
            x,y=X(p[1]),Y(p[2]); dr.ellipse([x-4,y-4,x+4,y+4],fill=c); 
            if int(round(p[0]))%2==0: dr.text((x+5,y+3),str(int(round(p[0]))),fill=c)
    dr.text((X(L[0][1])+6,Y(L[0][2])-14),n,fill=c)
im.save(OUT)
print('nearest:', '; '.join(f'{k} {v[0]} at {v[1]}' for k,v in sorted(d['near'].items(),key=lambda q:q[1][0])[:14]))
for n in sd:
    L=sd[n]; go=[a[0] for a,b in zip(L,L[1:]) if math.hypot(b[1]-a[1],b[2]-a[2])/0.1>0.15]; tu=[a[0] for a,b in zip(L,L[1:]) if abs((b[3]-a[3]+math.pi)%(2*math.pi)-math.pi)/0.1>0.35]
    print(n.ljust(8),'turns from',tu[0] if tu else '-','goes',(go[0],go[-1]) if go else 'nowhere','ends s %.1f d %.2f'%(L[-1][1],L[-1][2]))
