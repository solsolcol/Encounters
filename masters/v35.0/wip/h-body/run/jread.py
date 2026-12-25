import json,sys,numpy as np
N=['left knee bend','left knee before the line cm','right knee bend','right knee before the line cm','head over chest, turn','head over chest, nod','left elbow','left elbow off its hinge','right elbow','right elbow off its hinge']
def load(f):
    J=json.load(open(f))['bodies']; o={}
    for fl in J:
        for w,R in J[fl]['who'].items():
            for r in R:
                j=[x for x in r if isinstance(x,list) and x and x[0]=='J']
                if j: o.setdefault(w[3:],[]).append((j[0][1:],fl,r[0],r[2]))
    return o
A,B=load(sys.argv[1]),load(sys.argv[2])
for w in B:
    a=np.array([x[0] for x in A[w]]); b=np.array([x[0] for x in B[w]])
    for i,n in enumerate(N): print('%-7s %-30s before %s  after %s'%(w,n,np.round(np.percentile(a[:,i],[1,50,99]),1),np.round(np.percentile(b[:,i],[1,50,99]),1)))
