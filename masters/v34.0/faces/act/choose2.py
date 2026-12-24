# choose2.py <matches.json> <out.json>: of a person's own TALK stretches whose rhythm fits a line, the one that is ALIVE (a brow that works, a head that goes with it), does not smile where nobody is glad, and begins and ends on a breath; none used twice
import sys; sys.path.insert(0,'.'); from act2 import *; from choose import pauses
from scipy.signal import find_peaks, savgol_filter
def moves(a,p):
    a=savgol_filter(a,7,2); return sum(len(find_peaks(g*a,prominence=p,distance=4)[0]) for g in(1,-1))
GLAD={'polite','relieved','amused'}; HOT={'frightened','terrified','near tears','hurt','disbelieving','angry'}; QUIET={'calm','pensive','reverent','possessed','taken','tired'}
def look(who,b,dur):
    tk=movement(who,b,dur,.3,.8); X=tk['X']; t=tk['t']; q=(t>=0)&(t<=dur); a=(t>dur); inn=4.6*X['browInnerUp']-2.2*(X['browDownLeft']+X['browDownRight']); out=3.6*(X['browOuterUpLeft']+X['browOuterUpRight']); lid_=.7*(X['eyeWideLeft']+X['eyeWideRight'])-.3*(X['eyeSquintLeft']+X['eyeSquintRight']); sm=.5*(X['mouthSmileLeft']+X['mouthSmileRight']); T=dur/10
    return dict(brow=(moves(inn[q],.8)+moves(out[q],1.0))/2/T,lids=moves(lid_[q],.25)/T,sm=float(sm[q].mean()),sm95=float(np.percentile(sm[q],95)),after=float(sm[a].mean()),head=float(np.sqrt((tk['H'][q].std(0)**2).sum())),bl=len([e for e in tk['blink'] if 0<=e[0]<=dur]),reach=float(np.percentile(inn[q],95)-np.percentile(inn[q],5)),hold=float(np.median(inn[q])))
if __name__=='__main__':
    MM_=json.load(open(sys.argv[1])); who=OF[next(iter(MM_))[:2]]; C={}; by={}
    for k,m in MM_.items():
        for i,b in enumerate(m['best']):
            n=b['rec']
            if '_1_' in n or int(n.split('_')[3])<65: by.setdefault(n,[]).append((k,i))
    for n in sorted(by):
        r=rec(n,who)
        for k,i in by[n]:
            b=MM_[k]['best'][i]; d=MM_[k]['dur']; q=look(who,b,d); f=[x for x,l in NOTE.get(k,{}).get('f',[])]; hot=any(x in HOT for x in f); glad=any(x in GLAD for x in f); lo,hi=(5,11) if hot else (2,6) if f and all(x in QUIET for x in f) else (3,8); lo,hi=(max(lo,4),max(hi,8)); pb=pauses(r,b['at'],b['to'])
            s=b['cost']+.028*max(0,lo-q['brow'],q['brow']-hi)+.010*max(0,6-q['lids'])+(1.1*max(0,q['sm']-.05)+.4*max(0,q['after']-.10) if not glad else .5*max(0,.08-q['sm']))+.10*max(0,.9-q['head'])+.03*max(0,q['head']-3.2)+.04*max(0,q['bl']-1-d/2.8)+.02*max(0,abs(q['hold'])-2.2)+(0 if '_1_' in n else .05)+.10*max(0,.22-pb[0])/.22+.07*max(0,.18-pb[1])/.18
            C.setdefault(k,[]).append((s,i,q,pb))
    taken={}; R={}
    for k in C: C[k].sort(key=lambda x:x[0])
    for k in sorted(C,key=lambda k:-(C[k][min(3,len(C[k])-1)][0]-C[k][0][0])):
        best=None
        for s,i,q,pb in C[k]:
            b=MM_[k]['best'][i]; ov=sum(max(0,min(b['to'],y)-max(b['at'],x))/(b['to']-b['at']) for x,y in taken.get(b['rec'],[])); v=s+.35*ov
            if best is None or v<best[0]: best=(v,i,q,pb,ov)
        v,i,q,pb,ov=best; b=MM_[k]['best'][i]; taken.setdefault(b['rec'],[]).append((b['at'],b['to'])); R[k]=dict(n=i,score=round(v,3),dur=MM_[k]['dur'],rec=b['rec'],at=b['at'],to=b['to'],cost=b['cost'],flow=b['flow'],q=q,pb=pb,ov=ov)
    json.dump({k:R[k] for k in MM_ if k in R},open(sys.argv[2],'w'))
    for k in MM_:
        if k not in R: print(k,'NOTHING'); continue
        x=R[k]; q=x['q']; print('%-8s %.2f (voice %.2f) %-20s %6.1f | %-34s| brow %4.1f lids %4.1f a ten seconds, reach %.1f mm, smile %.2f, head %.1f, blinks %d in %.1f s%s'%(k,x['score'],x['cost'],x['rec'][-14:],x['at'],','.join('%s %.2g'%a for a in NOTE.get(k,{}).get('f',[]))[:34],q['brow'],q['lids'],q['reach'],q['sm'],q['head'],q['bl'],x['dur'],'  SHARED %.0f %%'%(100*x['ov']) if x['ov']>.05 else ''))
