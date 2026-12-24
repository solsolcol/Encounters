from wr import *
im=np.asarray(Image.open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames/ph2/D_himD0_5.jpg').convert('RGB')).astype(np.float32)/255; c=im[740:850,370:560]; big=np.asarray(Image.fromarray((c*255).astype(np.uint8)).resize((c.shape[1]*5,c.shape[0]*5),Image.LANCZOS)).astype(np.float32)/255
F=Face('her','light_her_D_himD0_5.json'); A=dict(yaw=26,pitch=0,K=12.0,cy=-72,cx=8,wmm=70,hmm=46); save(W+'mouth.png',(big,),(F.draw({'jaw':0.35},{},wr=False,blood=False,**A),F.draw({'jaw':0.8},{},wr=False,blood=False,**A)))
q=F.H.P['mouth']; print('mouth piece: points',len(q['pos']),'colours: distinct',len(np.unique(np.round(q['col'],2),axis=0)),'brightest',q['col'].max(0).round(2),'darkest',q['col'].min(0).round(2))
