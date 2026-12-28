import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/rv'); from look9 import *
q=Q['meiling']; print([r['tag'] for r in q['rec']][:60], len(q['all']))
# how far behind the lips' inner edge the teeth stand, on all nine (mouth at a small opening)
for who in O:
    h=Head('/tmp/op/%s.glb'%O[who]); m=h.P['mouth']; f=h.P['face']; w={'jawOpen':.25}; M=(h.pose(w,'mouth')-h.c)*h.mm; F=(h.pose(w,'face')-h.c)*h.mm; col=m['col'][:,:3]; white=(col.min(1)>.35); T=m['idx'][white[m['idx']].all(1)]
    tz=M[np.unique(T)]; r=[]
    for x in (0,8,14,20):
        a=tz[(np.abs(tz[:,0]-x)<1.2)|(np.abs(tz[:,0]+x)<1.2)]; b=F[((np.abs(F[:,0]-x)<1.5)|(np.abs(F[:,0]+x)<1.5))&(np.abs(F[:,1])<7)]; r.append((x,'teeth front z %.1f'%a[:,2].max() if len(a) else '-','lips front %.1f'%b[:,2].max() if len(b) else '-', 'inner edge %.1f'%np.sort(b[:,2])[:5].mean() if len(b) else '-'))
    print(who,r)
R=[one('meiling',i,y,half=(30,20),k=11) for i in (12,120) for y in (35,60,75)]
cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/pic/rv5.png',np.vstack([np.hstack(R[:3]),np.hstack(R[3:])]))
