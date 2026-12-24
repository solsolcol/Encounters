import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *
P=['face','head','socket','eyeSL','eyeSR','gums','teeth','ballL','ballR']; T=part(*P); col=np.zeros((len(NEU),3)); col[:]=(0.52,0.33,0.25)
def paint(n,c): a,b=RNG[n]; col[a:b]=c
paint('socket',(0.25,0.06,0.05)); paint('gums',(0.35,0.10,0.09)); paint('teeth',(0.75,0.70,0.60)); paint('ballL',(0.75,0.75,0.75)); paint('ballR',(0.75,0.75,0.75)); col[22221:23021]=(0.05,0.03,0.02); col[23791:24591]=(0.05,0.03,0.02)
def show(w,yaw,name,K=5.0):
    V=NEU+sum(EXP[EI[n]]*v for n,v in w.items()) if w else NEU
    im,_=draw(V*0.01,T,col,yaw,np.array([0,-0.012,0.05]),88,K,asp=1.35); save(im,f'{F}/pic/ict-{name}-{yaw}.png'); return im
ims=[show({},0,'neutral'),show({},40,'neutral'),show(dict(mouthSmile_L=1,mouthSmile_R=1),0,'smile'),show(dict(mouthSmile_L=1,mouthSmile_R=1),40,'smile')]
row=np.concatenate(ims,1); save(row,f'{F}/pic/ict-row1.png'); print(row.shape)
ims=[show(dict(browInnerUp_L=1,browInnerUp_R=1),0,'browInner'),show(dict(browDown_L=1,browDown_R=1),0,'browDown'),show(dict(noseSneer_L=1,noseSneer_R=1),0,'sneer'),show(dict(cheekSquint_L=1,cheekSquint_R=1),0,'cheek')]
save(np.concatenate(ims,1),f'{F}/pic/ict-row2.png')
