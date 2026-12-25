# rest.py <who…> · IS THE NEW HEAD THE SHIPPED ONE, AT REST AND IN EVERY OLD MOVEMENT? the same pictures drawn of both, point for point and pixel for pixel
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from expr import *
for who in sys.argv[1:]:
    h=head(who); r=Full(who); C=centre(r); q=h.P['face']; n0=len(q['pos']); V0=q['pos'].astype(float)*h.SC
    print('==',who,'points',n0,'to',len(r.f.V),'| the shipped points moved at rest: %.7f mm at the most'%(np.abs(r.f.V[:n0]-V0).max()*1000),'| paint places moved %.2g'%np.abs(r.f.uv[:n0]-q['uv']).max(),'| directions %.2g'%np.abs(r.f.N[:n0]-q['nor']).max())
    z0=[h.draw({},y,C,60,10,asp=1.25,ss=1)[0] for y in (0,40,90)]
    for nm,k in (('at rest',{}),('blink half',{'blink':0.5}),('blink shut',{'blink':1.0}),('lid up',{'lidUp':1.0}),('look aside',{'lookX':0.8}),('jaw',{'jaw':0.6}),('old smile',{'smile':1.0}),('old press',{'press':1.0}),('old round',{'round':1.0}),('old brows',{'browUp':1.0}),('old worry',{'worry':1.0})):
        o=[]
        for iy,y in enumerate((0,40,90)):
            a,_=h.draw(k,y,C,60,10,asp=1.25,ss=1); b,_=r.draw(k,y,C,60,10,asp=1.25,ss=1); d=np.abs(a.astype(float)-b.astype(float)).max(2)*(255 if a.max()<=1.01 else 1); m=np.abs(a.astype(float)-z0[iy].astype(float)).max(2)*(255 if a.max()<=1.01 else 1); o.append('%d deg: the two pictures differ in %d pixels (this movement itself changes %d)'%(y,int((d>2).sum()),int((m>2).sum())))
            if y==0 and nm=='at rest': save(np.concatenate([a,b],1),F+'/pic/rest-%s.png'%who)
        print('  %-11s'%nm,' | '.join(o))
