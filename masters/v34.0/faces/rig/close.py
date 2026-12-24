import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from shapes import *; import pickle
def closeups(r,k,name,K=26,yaw=0):
    C=centre(r); L=r.f.L; e=[np.array([L[i,0],L[i,1],C[2]]) for i in (468,473)]; m=np.array([L[13,0],L[13,1],C[2]]); a=[r.shot(k,yaw,hw=17,K=K,asp=0.62,C=c,ss=2) for c in e]+[r.shot(k,yaw,hw=34,K=K/2,asp=0.62,C=m,ss=2)]; save(np.concatenate(a,1),F+'/pic/%s.png'%name)
if __name__=='__main__':
    r=Full(sys.argv[1]); closeups(r,mix(B('mouthSmile',0.9),B('cheekSquint',0.8)),'c-%s-smile'%sys.argv[1]); closeups(r,{},'c-%s-rest'%sys.argv[1])
    print('the lower lid\'s own line found at',{a:b[2] for a,b in r.lowline.items()},'places; ball fits mm',{a:round(b[1],3) for a,b in r.ball.items()})
