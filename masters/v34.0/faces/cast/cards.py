# cards.py: CAST.json and CAST.md, the whole cast in one table. Everything counted comes from the scans; what only an eye or a rule can say stands in FACTS below, by hand.
import json,sys,os,re,glob,collections
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; sys.path.insert(0,F)
import cast; P=cast.P; H=cast.H; T=json.load(open(F+'table.json')); NEAR={}
for p in glob.glob(F+'run/out/near-*.json'):
    d=json.load(open(p))
    for f,v in d['near'].items():
        if f[0]=='?':      # (a body whose triangles the game itself re-cuts, Pho's flecks: known by its points)
            n=int(f[1:].split(':')[0]); c=[x[7:] for x,h in H.items() if any(m['verts']==n for m in h.get('meshes') or [])]; f=c[0] if c else f
        NEAR.setdefault(f,[]).append((v['m'],v['px'],d['ch']))
FACTS=json.load(open(F+'facts.json'))
def head(f): return H.get('ghost.glb') if f=='lb' else H.get('assets/'+f+'.glb')
def meas(k):
    for q in (k,k+'-n'):
        d=F+'meas/%s/'%q
        if os.path.exists(d+'plan.log') and os.path.getsize(d+'plan.log')>200:
            m=json.load(open(d+'measure.json')); pl=[l.strip() for l in open(d+'plan.log')]; e=m['eyes']; g=lambda n:[x.get(n) for x in e]
            return dict(by='as it stands' if q==k else 'through a cleaned copy (bone names, the face\'s own piece)',eye_high=g('high'),eye_wide=g('wide'),iris=g('iris'),scale=m.get('scale'),plan=pl,unread=any('COULD NOT BE READ' in l for l in pl))
    t=F+'meas/%s-n.txt'%k; t=t if os.path.exists(t) else F+'meas/%s.txt'%k
    return dict(stopped=open(t).readline().strip()[:220]) if os.path.exists(t) and os.path.getsize(t) else None
OUT=[]
for k,v in P.items():
    t=T[k]; f0=v['files'][0]; h=head(f0); fx=FACTS.get(k,{}); near=[]
    for f in v['files']: near+=NEAR.get(f+'.glb',[])
    nr=min(near) if near else None; talk=t['big']; q=min(1.0,(t['medpx'] or 0)/240.0); hidden=k in ('zavier','young')
    play=0 if hidden else t['play']; score=talk*max(q,0.35)+0.5*play*(1 if (nr and nr[1]>=150) or not near else 0.5)+0.15*max(0,t['vis120']-talk)
    pieces=[m for m in h['meshes'] if m['headTris']>30]
    OUT.append(dict(key=k,name=v['name'],sex=v['sex'],whose=v['src'],chapters=t['named'],speaks_in={c:[a,round(b,1)] for c,(a,b) in t['ch'].items()},files=v['files'],full=f0,lines=t['lines'],seconds=round(t['secs'],1),film_seconds=round(t['film'],1),talking_face_seen_s=round(t['on'],1),talking_face_readable_s=round(t['big'],1),talking_px_median=t['medpx'],play_seconds=round(t['play'],1),heard_only_s=round(t['heard'],1),face_readable_s=round(t['vis120'],1),face_large_s=round(t['vis240'],1),largest_px=t['maxpx'],largest_where=t['maxat'],nearest_in_play=dict(m=nr[0],px=nr[1],chapter=nr[2]) if nr else None,
      body_tris=h['tris'],head_tris=h['headTris'],bones=h['joints'],head_bone_names=[j for j in h['jointNames'] if 'ead' in j],face_bones=0,shapes=max([m['shapes'] for m in h['meshes']] or [0]),head_pieces=len(pieces),sheet=(pieces[0]['sheet'] if pieces else None),file_mb=round(h['bytes']/1048576,1),
      eyes_mouth_hair=fx.get('look',''),rest=fx.get('rest',''),rule=fx.get('rule',''),recipe=fx.get('recipe',''),needs=fx.get('needs',''),wave=fx.get('wave',''),why=fx.get('why',''),measured=meas(f0),score=round(score,1)))
OUT.sort(key=lambda r:-r['score'])
for i,r in enumerate(OUT): r['rank']=i+1
json.dump(dict(made='CAST of episodes 1 to 5, build 170 (24 Dec 2026)',px='pixels of a 780 x 1688 phone picture',score='seconds a talking face of 120 px or more is seen in films x how large (240 px = 1, never under 0.35) + half the seconds they talk in play beside the player + 0.15 x the other seconds their face is readable in films',chapters_scanned=sorted(x.split('/')[-1][:-5] for x in glob.glob(F+'run/out/*.json') if '/near-' not in x and '-first' not in x),people=OUT),open(F+'CAST.json','w'),indent=1,ensure_ascii=False)
if __name__=='__main__':
    for r in OUT: print(f"{r['rank']:2} {r['key']:12} score {r['score']:6} talk {r['talking_face_readable_s']:5} px {r['talking_px_median']:4} play {r['play_seconds']:5} read {r['face_readable_s']:5} max {r['largest_px']:4} near {r['nearest_in_play'] and (r['nearest_in_play']['m'],r['nearest_in_play']['px'])} wave {r['wave']!r} measured {'yes' if r['measured'] and 'plan' in r['measured'] else ('STOP' if r['measured'] else '-')}")
