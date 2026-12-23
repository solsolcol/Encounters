# set11.py [film or name ...]: the final sitting, by film and shot (shots.json). OUTDIR the folder; DESK=1 a desktop's frame
import sys,os,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from live import *
F_='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames/'
SH=json.load(open(F_+'shots.json'))
def at(f,name,i,k):
    L=[]; 
    for c in SH[f]:
        n=c['s'].split('>')[-1]
        if L and L[-1][0]==n and c['t'][0]-L[-1][2]<0.45: L[-1][2]=c['t'][1]
        else: L.append([n,c['t'][0],c['t'][1]])
    q=[x for x in L if x[0]==name]
    if i>=len(q): return None
    return q[i][1]+(q[i][2]-q[i][1])*k
PH="""M room 0 .1
M glass 0 .5
M edge 0 .5
M between 0 .05
M between 0 .8
M her 0 .5
MB two 0 .5
MB him 0 .5
MB her 0 .5
MB glass6 0 .3
K toHer 0 .5
K two 0 .5
A toHer 0 .3
A toHim 0 .5
A cHim 0 .5
A him12 0 .5
A prof 0 .5
A glass0 0 .5
A prof 2 .1
A prof 2 .8
A instinct 0 .4
A clo 0 .5
A cTwo 0 .5
A lift 0 .5
B goes 0 .3
B glass0 0 .5
B glass3 0 .5
B glass4 0 .5
B toHim 1 .5
B twoB 1 .5
C prof 0 .5
C instinct 0 .12
C instinct 0 .6
C her 0 .5
C lobC 1 .5
C after 0 .1
C after 0 .9
C dawn 0 .1
C dawn 0 .6
C dawn 0 .97
D shut 0 .1
D shut 0 .35
D shut 0 .6
D goesL 0 .1
D goesL 0 .55
D goesL 0 .95
D himD 0 .5
D after 0 .1
D after 0 .55
D after 0 .97
O crane 0 .5
O window 0 .1
O window 0 .85
O hers 0 .5
O his 0 .5
O his 1 .4
O behind 0 .25
O behind 0 .9
O arrive 0 .5
O thanks 0 .5
O in 0 .25
O in 0 .8"""
DE="""M room 0 .1
M edge 0 .5
MB him 0 .5
MB her 0 .5
MB glass6 0 .3
A prof 0 .5
A glass0 0 .5
A prof 2 .5
A cTwo 0 .5
B glass3 0 .5
B twoB 1 .5
C instinct 0 .3
C her 0 .5
C after 0 .5
C dawn 0 .3
C dawn 0 .97
D goesL 0 .2
D goesL 0 .9
D after 0 .1
D after 0 .97
O crane 0 .5
O window 0 .3
O his 0 .5
O his 1 .4
O behind 0 .25
O behind 0 .9
O arrive 0 .5
O in 0 .8"""
if __name__=='__main__':
    d=os.environ.get('DESK'); base()
    if d: print(desk(True))
    want=sys.argv[1:]
    for l in (DE if d else PH).split('\n'):
        f,n,i,k=l.split(); name='%s_%s%s_%s'%(f.replace(':',''),n,i,k.replace('.','')); t=at(f,n,int(i),float(k))
        if want and f not in want and name not in want: continue
        if t is None: print(name,'NO SUCH SHOT',sorted({c['s'].split('>')[-1] for c in SH[f]})); continue
        print('%6.2f'%t,end=' '); pic(f,round(t,2),name)
    if d: print(desk(False))
    print('done',flush=True)
