# cams.py <lab.json> <film> <who> <t0> <t1> ...: the lens between frames, my segment number and their share
import json,math,sys
R=json.load(open(sys.argv[1]))['films'][sys.argv[2]]['R']; n=sys.argv[3]; W=[float(x) for x in sys.argv[4:]]; W=list(zip(W[::2],W[1::2])); s0=None
for i in range(1,len(R)):
    if not any(a<R[i]['t']<b for a,b in W): continue
    a,b=R[i-1]['cam'],R[i]['cam']; d=math.dist(a[:3],b[:3]); w=math.degrees(math.acos(max(-1,min(1,sum(x*y for x,y in zip(a[3:6],b[3:6])))))); L=R[i]['lib']; q=R[i]['laid'].get(n); r=R[i]['raw'].get(n)
    print(i,round(R[i]['t'],3),'lens %.3f m %.1f deg fov %.1f>%.1f'%(d,w,a[6],b[6]),'seg',L.get('seg'),n,'share %.3f'%(L['who'][n].get('share') or 0),'head raw',[round(x,3) for x in r['head']],'laid',[round(x,3) for x in q['head']])
