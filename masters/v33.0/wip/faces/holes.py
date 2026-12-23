# holes.py <rig.npz> <lm3d.npy>: is the open mouth a mouth from everywhere? Over jaw 0 to 0.8, each lip shape, yaw -70 to 70, pitch -25 to 25: the pixels round the mouth where one looks at the INSIDE of the skin
# (a hole: the foremost surface's back), and the pixels of the mouth's own pieces standing in FRONT of skin that faces the lens (a tooth or a lining through the face), more than a quarter of a millimetre
import sys, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; sys.path.insert(0,S)
import fdraw; L=fdraw.L
D=np.load(sys.argv[1],allow_pickle=True); lm=np.load(sys.argv[2]); names=[str(m) for m in D['morphs']]; SC=float(D['sc']); hb=D['b_pos'][:,1]>0.35; r=np.full(len(hb),-1); r[hb]=np.arange(hb.sum()); t=D['b_ix']; bt=r[t[hb[t].all(1)]]; C=(lm[13]+lm[14])/2-np.array([0,SC,0])+np.array([0,-0.005,0]); K=4; W,H=60*K,44*K
near=lambda V,t:t[(np.abs(V[t]-C)*[1,1,0]).max(2).min(1)<0.05]
Vb=D['b_pos'][hb]*SC; bt=bt[(np.abs((Vb[bt]-C)[:,:,1]).min(1)<0.05)&(np.abs((Vb[bt]-C)[:,:,0]).min(1)<0.09)]; FT0=D['f_ix']; FT0=FT0[(np.abs((D['f_pos'][FT0]*SC-C)[:,:,:2]).max(2).min(1)<0.045)]; print(len(bt),'body and',len(FT0),'face triangles near',flush=True); holes=[]; pokes=[]; n=0; wh=[]; wp=[]
fn=D['f_nor']; bn=D['b_nor'][hb]
for jaw in (0.0,0.2,0.45,0.8):
    for sh in ({},{'wide':.6},{'round':.8},{'smile':.7}):
        k=dict(sh); k['jaw']=jaw; w=np.array([k.get(q,0.0) for q in names]); F=(D['f_pos']+np.tensordot(D['f_m'],w,axes=([1],[0])))*SC; M=(D['m_pos']+np.tensordot(D['m_m'],w,axes=([1],[0])))*SC; FT=FT0; MT=D['m_ix']
        for yaw in (-65,-35,0,35,65):
            for pitch in (-18,0,18):
                a,b=np.radians(yaw),np.radians(pitch); R=np.array([[1,0,0],[0,np.cos(b),-np.sin(b)],[0,np.sin(b),np.cos(b)]])@np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
                def ras(sets):
                    Z=np.full(W*H,-1e9,np.float32); T=np.full(W*H,-1,np.int32); l0=np.zeros(W*H,np.float32); l1=l0.copy(); base=0; fc=[]
                    for V,t in sets:
                        Q=((V-C)@R.T*1000).astype(np.float32); x=(Q[:,0]*K+W/2).astype(np.float32); y=(-Q[:,1]*K+H/2).astype(np.float32); z=np.ascontiguousarray(Q[:,2]); t=np.ascontiguousarray(t,np.int32); L.ras(W,H,len(t),t,x,y,z,Z,T,l0,l1,base); base+=len(t); e=np.cross(Q[t[:,1]]-Q[t[:,0]],Q[t[:,2]]-Q[t[:,0]]); fc.append(e[:,2]>0)
                    return Z,T,np.concatenate(fc)
                Zs,Ts,fs=ras([(F,FT),(Vb,bt)]); Zm,Tm,_=ras([(M,MT)]); n+=1; back=(Ts>=0)&~fs[Ts]&(Zs>Zm); h=int(back.sum()); p=int(((Tm>=0)&(Ts>=0)&fs[Ts]&(Zm>Zs+0.25)&(Zm<Zs+12)).sum()); holes.append(h); pokes.append(p); wh.append((h,jaw,sh,yaw,pitch)); wp.append((p,jaw,sh,yaw,pitch))
h,p=np.array(holes)/K**2,np.array(pokes)/K**2; print(sys.argv[1].split('/')[-2],n,'views: holes in',int((h>0.3).sum()),'of them, the worst',h.max().round(1),'sq mm, together',h.sum().round(0),'| pieces through the skin in',int((p>0.3).sum()),', the worst',p.max().round(1),'sq mm, together',p.sum().round(0))
for l in sorted(wh,key=lambda q:-q[0])[:2]+sorted(wp,key=lambda q:-q[0])[:4]: print('   ',round(l[0]/K**2,1),'jaw',l[1],l[2],'yaw',l[3],'pitch',l[4])
