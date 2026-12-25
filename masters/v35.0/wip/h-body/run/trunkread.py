# trunkread.py <dump folder> ... : HOW A TRUNK STANDS (MAIN, 25 Dec 2026: "her chest has slid over to her right and her belly sticks out, as if pregnant"), read from the drawn skin without the arms, centimetres from the middle of both hip joints: from in front the middle of the outline at six heights of the trunk; from the side how far forward its front stands there. aside + : to their left. The heights: shares of the way from the hip joints to the foot of the neck
import sys,json,numpy as np
SH=[(-0.05,'hips'),(0.10,'low belly'),(0.22,'belly'),(0.36,'waist'),(0.52,'ribs'),(0.68,'bust'),(0.82,'breastbone'),(0.92,'collar')]
for d in sys.argv[1:]:
    P=np.fromfile(d+'/pts.f32',np.float32).reshape(-1,3); B=np.fromfile(d+'/bone.u16',np.uint16); N=json.load(open(d+'/bone.json')); J=json.load(open(d+'/joints.json'))
    arm=np.array([any(k in n for k in ('Arm','Hand','Shoulder')) for n in N]); arm2=np.array([any(k in n for k in ('Arm','Hand')) for n in N]); head=np.array([any(k in n.lower() for k in ('head','neck')) for n in N])
    y0=(J['LeftUpLeg'][1]+J['RightUpLeg'][1])/2; y1=J['neck'][1]; o=[]
    ax=(J['LeftArm'][0]+J['RightArm'][0])/2
    for s,nm in SH:
        y=y0+s*(y1-y0); m=(np.abs(P[:,1]-y)<1.2)&~arm2[B]&~head[B]; 
        if s>=0.68: m&=~arm[B]
        q=P[m]; x=q[:,0]; z=q[:,2]
        if len(q)<30: o.append((nm,np.nan,np.nan,np.nan,np.nan)); continue
        # the front at the body's own middle third (a sleeve's or an open collar's edge left out)
        lo,hi=np.percentile(x,1),np.percentile(x,99); mid=(lo+hi)/2; c=np.abs(x-mid)<(hi-lo)*0.2; o.append((nm,mid,hi-lo,*((np.percentile(z[c],98),np.percentile(z[c],2)) if c.sum()>5 else (np.nan,np.nan))))
    print(d.split('/')[-1].ljust(16),'| middle aside:',' '.join('%s %.1f'%(a,b) for a,b,*_ in o),'| shoulders',round(ax,1),'neck',J['neck'][0],'| front:',' '.join('%.1f'%f for *_,f,_ in o),'| back:',' '.join('%.1f'%b for *_,b in o),'| neck fwd',J['neck'][2])
