# shots.py (PLAN-C) · SHOTS.md: every shot of every film of the fifteen, from the framing count (the 1920 x 1080 page): when, how long, the lens, who is in it largest; how many of the film's shots stand still, from the census
import json,glob,os
import sys
P=(sys.argv[1].rstrip('/')+'/') if len(sys.argv)>1 else './'   # the folder the counting scripts wrote into
F={os.path.basename(f)[7:-5]:json.load(open(f)) for f in glob.glob(P+'farm/**/frames-*.json',recursive=True)}
C={os.path.basename(f)[7:-5]:json.load(open(f)) for f in glob.glob(P+'farm/**/census-*.json',recursive=True)}
for v,V in json.load(open(P+'farm/local/card-e3c5.json'))['views'].items(): F['e3c5']['views'][v]['film card']=V['film card']   # counted again by itself: the first count read it as black
K='e3c5 e3c4 e3c3 e3c2 e3c1 e2c5 e2c4 e2c3 e2c2 e2c1 ch5 ch4 ch3 ch2 ch1'.split()
o=['# Every shot of the fifteen chapters','','start s, length s, lens in degrees, then who stands largest in it (share of the frame\'s height; a head under 0.04 is left out); "black" where the shot is dark for more than half. A cut is counted where the lens jumps between two looks five times a second, so a very fast move (the roar\'s circle, the run-out) reads as several: the survey\'s own counts, taken thirty times a second, are the right ones.','']
n=0
for k in K:
    V=F[k]['views']['d1080']; o.append(f'## {k}'); o.append('')
    for film,r in V.items():
        if k=='e3c3' and film=='open': o.append('- **open** 45.6 s, 7 shots (the bus, the stop, the crossing, the building, the corridor, inside): the eye rides a bus here faster than this list can tell from a cut, so its shots are not laid out one by one'); n+=7; continue
        c=C[k]['films'].get(film,{}); st=c.get('still')
        L=[]
        for s in r['shots']:
            n+=1; w=sorted(((x[4],a) for a,x in s['who'].items() if x[4]>=0.04),reverse=True)[:2]
            fov=s['fov']; fv=(f"{round(min(fov))} to {round(max(fov))}" if isinstance(fov,list) and round(min(fov))!=round(max(fov)) else str(round(fov[0] if isinstance(fov,list) else fov)))
            L.append(f"{s['t0']:g} +{s['secs']:g} ({fv})"+(' black' if s['dark']>s['n']/2 else '')+(' '+', '.join(f"{a} {b:.2f}" for b,a in w) if w else ''))
        o.append(f"- **{film}** {r['dur']} s, {len(r['shots'])} shots"+(f", {st} still" if st is not None and k!='e3c3' else '')+': '+'; '.join(L)); 
    o.append('')
open(P+'SHOTS.md','w',encoding='utf-8').write('\n'.join(o)); print(n,'shots',os.path.getsize(P+'SHOTS.md'))
