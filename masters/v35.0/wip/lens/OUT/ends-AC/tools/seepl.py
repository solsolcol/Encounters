import json,struct,numpy as np,cv2,gzip,os
W='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/lt/'; P=json.load(open(W+'planes.json')); f=open(W+'home.out.planes','rb'); n,=struct.unpack('I',f.read(4)); rows=[]
for name,w0,h0 in P:
    w,h=struct.unpack('II',f.read(8)); D=np.frombuffer(f.read(w*h*3*12),np.float32).reshape(3,h,w,3); bad=np.frombuffer(f.read(w*h),np.uint8); print('%-6s'%name,[('%.3f'%D[g].mean(),'%.2f'%D[g].max()) for g in range(3)],'bad',int(bad.sum()))
    if name in('floor','north','west'): rows.append(np.hstack([np.pad((np.clip(D[g]/(1.2 if g==0 else 0.3),0,1)**(1/2.2)*255).astype(np.uint8)[::-1 if name!='floor' else 1],((0,210-h),(0,310-w),(0,0))) for g in range(2)]))
im=np.vstack(rows)[:,:,::-1]; cv2.imwrite(W+'pl.jpg',cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST),[1,92]); print(im.shape)
N=json.load(open(W+'flat.names')); 
for i,q in enumerate(N):
    if 'mSlab' in str(q) or q[3] in('9a9890',) or 'curtain' in q[0]: print(i,q)
