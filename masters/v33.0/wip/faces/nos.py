import sys, numpy as np; sys.path.insert(0, '/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces')
from fdraw import Face; from PIL import Image
R='/home/user/Encounters/masters/v33.0/src/people/face-zavier/'; F=Face(R+'rig.npz',R+'tex5.png'); lm=np.load(R+'lm3d.npy'); up=np.array([0,F.SC,0])
# landmarks of the nose's foot: 2 (base middle), 98/327 (outer wings' feet), 97/326, 60/290, 75/305, 240/460, 99/328 ...
for i in (2,1,4,94,97,326,98,327,60,290,75,305,240,460,99,328,20,250,238,458,79,309,218,438): print(i,(lm[i]-lm[2]).round(4)*1000, end='  ')
print()
# the right nostril (his right: x smaller = picture left)
C=(lm[97]+lm[98])/2-up; K=36; hw=11
rows=[]
for mode in ('paint','light'):
    rows.append(np.hstack([F.draw({},y,p,C,hw,K,asp=0.75,mode=mode)[0] for y,p in ((0,0),(0,-25),(-35,0))]))
C2=(lm[326]+lm[327])/2-up
rows.append(np.hstack([F.draw({},y,p,C2,hw,K,asp=0.75,mode='paint')[0] for y,p in ((0,0),(0,-25),(35,0))]))
I=np.vstack(rows); Image.fromarray((np.clip(I,0,1)*255).astype(np.uint8)).resize((I.shape[1]*3//4,I.shape[0]*3//4),Image.LANCZOS).save('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/nos1.png'); print(I.shape)
# a section down through the ball: at x = ball's middle, the skin's points within 0.5 mm: y, z
P=F.D['f_pos']*F.SC; Pb=F.D['b_pos']*F.SC; Q=np.vstack([P,Pb]); c=lm[2]-up; q=(Q-c)*1000
for x0 in (-3.0,-5.5,-8.0,3.0,5.5,8.0):
    m=(np.abs(q[:,0]-x0)<0.35)&(np.abs(q[:,1]-1)<9)&(q[:,2]>-22); o=np.argsort(-q[m][:,1]); r=q[m][o]
    print('x %.1f'%x0,'n',m.sum(),' y/z:',' '.join('%.1f/%.1f'%(a[1],a[2]) for a in r[::max(1,len(r)//26)]))
