# the skin of a head's file as the game stood it: X (rest, the file's own units), Q (posed, the world's), T, UV, sheet; and what the lens saw
import sys,json,numpy as np; sys.path[:0]=['/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair']; import crack; from throat0 import full
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; FILE={'benny':'p54bennyhf','rose':'p54rosehf','lily':'p53lilyhf','jason':'p54jasonhf','meiling':'p54meilinghf','desmond':'p53desmondhf','ryan':'p54ryanhf','mala':'p4malahf','ravi':'p4ravihf'}
BN=json.load(open(H+'pic/bn/bn/bn.json')); plain=lambda s: s.lower().replace('mixamorig','').replace(':','').replace('_','')
def mats(t,who,jn):
    o=BN[str(t)]['who'][who]; nm=[plain(n) for n in o['names']]; M=np.array(o['m']).reshape(-1,4,4).transpose(0,2,1); return np.stack([M[nm.index(plain(j))] for j in jn])
def posed(V,W,M): P=np.c_[V,np.ones(len(V))]; return np.einsum('ij,jkl,il->ik',W,M,P)[:,:3]
def screen(t,Q,w=780,h=1688):
    c=np.array(BN[str(t)]['cam']).reshape(4,4).T; p=np.array(BN[str(t)]['pr']).reshape(4,4).T; E=np.c_[Q,np.ones(len(Q))]@c.T; S=E@p.T; return np.stack([(S[:,0]/S[:,3]*.5+.5)*w,(S[:,1]/S[:,3]*.5+.5)*h,E[:,2]],1)
