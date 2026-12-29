"""calib2.py <ask> [write]: play sets a place's brightness; a film whose pictures want another by a sixth or more has its own (`films` in looks.json)"""
import cv2,numpy as np,glob,re,os,sys,json,math
S='/tmp/enc-place/'; P='/home/user/Encounters/src/place/looks.json'; J=json.load(open(P)); G={}; HOW=float(os.environ.get('HOW','0.85'))
lin=lambda f:(lambda a:float((np.where(a<=0.04045,a/12.92,((a+0.055)/1.055)**2.4)@np.array([0.0722,0.7152,0.2126])).mean()))(cv2.resize(cv2.imread(f),None,fx=0.25,fy=0.25,interpolation=cv2.INTER_AREA).astype(np.float64)/255)
for d in glob.glob('/tmp/enc-farm/'+sys.argv[1]+'/files/*/*/'):
    c=os.path.basename(d[:-1])
    if c not in J or not os.path.exists(d+'log.txt'): continue
    for n,p in re.findall(r'(\S+-phone-\S+) place (-?\d+)',open(d+'log.txt').read()):
        a,b=S+'old/'+n+'-0.jpg',d+n+'-1.jpg'
        if not (os.path.exists(a) and os.path.exists(b)): continue
        x,y=lin(a),lin(b); f=n[len(c)+1:].split('-phone')[0]
        if x<0.0004: continue
        G.setdefault(c,[]).append((p,f,x/max(1e-6,y)))
clamp=lambda g:round(min(3.2,max(0.2,g)),2); mean=lambda L:math.exp(sum(math.log(v) for v in L)/len(L)); want=lambda r:r**HOW if r>1 else max(0.7,(r*1.08)**HOW)
for c,L in sorted(G.items()):
    D=J[c]; out=[]; D0=D.get('gain',1)
    for a9 in D.get('at',{}).values(): a9.setdefault('gain',D0)
    for p in sorted({q[0] for q in L}):
        M=[q for q in L if q[0]==p]; pl=[r for _,f,r in M if f=='play']; A=D.get('at',{}).get(p); was=(A or {}).get('gain',D0); base=mean(pl or [r for *_,r in M]); new=clamp(was*want(base))
        if abs(new-was)>0.03:
            if A is None and p!='0': D.setdefault('at',{})[p]=A={k:v for k,v in D.items() if k not in ('at','gain','films')}
            (A if A is not None else D)['gain']=new
        else: new=was
        out.append('%s:%s>%s(x%.2f)'%(p,was,new,base))
        for f in sorted({q[1] for q in M if q[1]!='play'}):
            r=mean([r for _,g,r in M if g==f]); fk={'opening':'intro'}.get(f,'end'+f if len(f)==1 else f); fw=D.get('films',{}).get(fk,{}).get('gain',was); fn=clamp(fw*want(r))
            if abs(math.log(fn/new))>0.15 and len({q[0] for q in L if q[1]==f})==1: D.setdefault('films',{}).setdefault(fk,{})['gain']=fn; out.append('%s:%s(x%.2f)'%(fk,fn,r))
            elif fk in D.get('films',{}): D['films'][fk]['gain']=fn
    print(c,' '.join(out))
if 'write' in sys.argv: open(P,'w').write(json.dumps(J,indent=1)+'\n')
