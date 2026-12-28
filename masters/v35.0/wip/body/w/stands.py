"""stands.py [dir]: every standing take in use: both knees (least, middle, most), and from the side, centimetres before the ankles' middle: hips, shoulders, foot of the neck, head; the soles' travel"""
import sys; sys.path.insert(0,'.'); import glb,numpy as np,os
A='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; D=sys.argv[1] if len(sys.argv)>1 else 'tree/assets'
USE={'p54ryan':['Idle_4','Listening_Gesture','Stand_and_Chat'],'p54jason':['Long_Breathe_and_Look_Around','Talk_with_Hands_Open'],'p54lily':['Idle_3','Talk_with_Right_Hand_Open'],'p54desmond':['Hands_Pockets','Talk_with_Hands_Open'],'p54benny':['Hands_Pockets','Talk_with_Hands_Open'],'p54rose':['Idle_3','Talk_with_Right_Hand_Open'],'p54meiling':['Hands_Pockets','Talk_with_Right_Hand_Open'],'p54ravi':['Idle_3','Stand_and_Chat'],'p54mala':['Idle_3','Stand_and_Chat'],'p53desmond':['Idle_3','Listening_Gesture','Stand_and_Chat','Talk_with_Hands_Open'],'p53lily':['Idle_3','Stand_and_Chat','Talk_with_Right_Hand_Open'],'p53pim':['Idle_3','Stand_and_Chat','Talk_with_Right_Hand_Open']}
def read(M,take,n=40):
    J=[j.replace('mixamorig:','').replace('mixamorig','') for j in M['joints']]; ix=J.index; R=[]
    d=glb.dur(M,take) if take else 0
    for i in range(n if take else 1):
        _,G=glb.pose(M,take,d*(i+.5)/n) if take else glb.pose(M); p=lambda q:G[ix(q)][:3,3]; l=p('LeftUpLeg')-p('RightUpLeg'); l[1]=0; l/=np.linalg.norm(l); f=np.cross(l,[0,1,0]); 
        kn=[]
        for s in ('Left','Right'): a,b,c=p(s+'UpLeg'),p(s+'Leg'),p(s+'Foot'); u,v=b-a,c-b; kn.append(np.degrees(np.arccos(np.clip(u@v/np.linalg.norm(u)/np.linalg.norm(v),-1,1))))
        am=(p('LeftFoot')+p('RightFoot'))/2; x=lambda q:(q-am)@f*100; nk='neck' if 'neck' in J else 'Neck'; R.append(kn+[x((p('LeftUpLeg')+p('RightUpLeg'))/2),x((p('LeftArm')+p('RightArm'))/2),x(p(nk)),x(p('Head'))]+[abs((p('LeftFoot')-p('RightFoot'))@l)*100, (p('LeftFoot')-p('RightFoot'))@f*100])
    return np.array(R)
if __name__=='__main__':
    for k,T in USE.items():
        f=A+D+'/'+k+'.glb'; f=f if os.path.exists(f) else A+'tree/assets/'+k+'.glb'; M=glb.load(f); r=read(M,None)[0]; print(f'{k}: as modelled knees {r[0]:.0f} {r[1]:.0f}; hips {r[2]:.1f} shoulders {r[3]:.1f} neck {r[4]:.1f} head {r[5]:.1f}')
        for t in T:
            r=read(M,t); q=lambda i:f'{r[:,i].min():.0f} {np.median(r[:,i]):.0f} {r[:,i].max():.0f}'; print(f'   {t:30s} L {q(0):10s} R {q(1):10s} | '+' '.join(f'{n} {np.median(r[:,i]):5.1f} ({r[:,i].min():.0f}..{r[:,i].max():.0f})' for i,n in ((2,'hips'),(3,'shoulders'),(4,'neck'),(5,'head'))), f'| feet {np.median(r[:,6]):.0f} apart, left {np.median(r[:,7]):.0f} forward')
