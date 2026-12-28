H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body/'; M=H+'m/masters/v34.0/faces/'
s=open(M+'act/shoulders.py').read()
s=s.replace("# shoulders.py: of the recordings our lines use, the two collar bones' turns (BEAT's own body file, streamed and thrown away: nothing of it is kept but these six columns)","# arms.py: of the recordings our lines use, both upper arms' and both forearms' turns (BEAT's own body file, streamed and thrown away: nothing of it is kept but these twelve columns): a minute; act4.py reads them")
s=s.replace("out/sh","out/arm").replace("0-40000","0-120000").replace("r,l=J['RightShoulder'][0],J['LeftShoulder'][0]; f=[r,r+1,r+2,l,l+1,l+2]","f=[J[b][0]+i for b in ('LeftArm','LeftForeArm','RightArm','RightForeArm') for i in range(3)]")
assert "LeftForeArm" in s and s.count("out/arm")==2 and '120000' in s; open(M+'act/arms.py','w').write(s)
s=open(H+'act/act4.py').read(); a=s.index("import sys,os; W0="); b=s.index("from scipy.ndimage import percentile_filter"); arm=open(H+'act/armof.py').read(); arm=arm[arm.index("def arms(r):"):].replace("D=np.load(AH+r.n+'.npz')","D=np.load(HERE+'/out/arm/'+r.n+'.npz')")
s=s[:a]+"import sys,os; sys.path.insert(0,'.'); import bodypart as BP, listen as LI; from act3 import *\n"+s[b:]
s=s.replace("#            k: of the performer's own chest;","# a performer's two arms on the same clock as their chest: each elbow's bend, the hand from its shoulder, the upper arm's way, in the chest's own frame, left and right as OURS have them (the body's file and the face's are each other's mirror)\n"+arm.rstrip()+"\n#            k: of the performer's own chest;")
s=s.replace("json.dump(R,open('../h-body/act/body4.json','w'))","json.dump(R,open('out/bodies.json','w'),separators=(',',':'))").replace("#   out/body4.json:","#   out/bodies.json (kept as ../data/e5c5-bodies.json.gz; laid into the game's file by pack4.mjs):").replace("np.round(O,2)","np.round(O,1)").replace("[:,:6],2)","[:,:6],1)")
assert 'h-body' not in s and 'W0' not in s; open(M+'act/act4.py','w').write(s)
s=open(H+'act/pack4.mjs').read(); s=s.replace("// pack4.mjs <body4.json> <answers.json>","// pack4.mjs <bodies.json> <answers.json>").replace("import fs from 'node:fs'; import { write } from '/home/user/Encounters/masters/v34.0/faces/engine/facetrack.mjs'; const { BODIED, BSPAN, BCLOCK } = await import(process.env.ENG);","import fs from 'node:fs'; import { write } from '../engine/facetrack.mjs'; const { BODIED, BSPAN, BCLOCK } = await import(process.env.ENG || '../../../../src/faces/mix.mjs');      // (the game's own engine; ENG: another mix.mjs, one on trial)"); assert 'home/user' not in s; open(M+'act/pack4.mjs','w').write(s)
import shutil; shutil.copy(H+'act/answers.json',M+'act/answers.json')
p=M+'act/pack3.mjs'; s=open(p).read()
if 'if (q.body)' in s:
    a=s.index("if (q.body) { o.c = write("); b=s.index("c_ += o.c.length; }",a)+len("c_ += o.c.length; }"); s=s[:a]+s[b:].lstrip(); s=s.replace("(the body at half the face's points: 7.5 a second is more than a chest needs; read at half the clock: mix.mjs bodyAt)","(the body, its arms and what a listener gives back: pack4.mjs, after this)"); s=s.replace(", c_ = 0","").replace("' KB, bodies ' + (c_ / 1024 | 0) + ' KB, '","' KB, '").replace("PLAYED, TURNED, BODIED }","PLAYED, TURNED }"); assert 'c_' not in s; open(p,'w').write(s)
p=M+'e5c5.sh'; s=open(p).read()
if 'pack4' not in s:
    a="# A LINE SAID AGAIN:"; assert s.count(a)==1
    s=s.replace(a,"#   4 the bodies                act/pack4.mjs               data/e5c5-bodies.json.gz (the same stretch's chest, shoulders, hips and arms, their strokes kept: act/act4.py's) and act/answers.json (where a listener nods, chosen by what is said)\n"+a)
    a='node "$F/act/pack3.mjs" "$W/acts.json" "$W/rows-held.json" "$W/base.json" "$W/faces-e5c5.json"'; assert s.count(a)==1
    s=s.replace(a,'node "$F/act/pack3.mjs" "$W/acts.json" "$W/rows-held.json" "$W/base.json" "$W/faces3.json"\ngzip -dc "$F/data/e5c5-bodies.json.gz" > "$W/bodies.json"; node "$F/act/pack4.mjs" "$W/bodies.json" "$F/act/answers.json" "$W/faces3.json" "$W/faces-e5c5.json"'); open(p,'w').write(s)
p=M+'act/make.sh'; s=open(p).read()
if 'act4' not in s:
    a='nice -n 5 "$P" "$A/act3.py"\n'; assert s.count(a)==1; s=s.replace(a,'nice -n 5 "$P" "$A/act3.py"; mkdir -p out/arm; "$P" "$A/arms.py" | tail -n 1; nice -n 5 "$P" "$A/act4.py"\n'); a='for q in "acts acts" "rows3 rows-held"; do'; assert s.count(a)==1; s=s.replace(a,'for q in "acts acts" "rows3 rows-held" "bodies bodies"; do'); open(p,'w').write(s)
p=M+'act/README-body.txt'; s=open(p).read().rstrip('\n')
if 'The bodies act' not in s:
    s+="""

## The bodies act (24 Dec 2026, H-BODY; the numbers and their sources: docs/research/V34.0-BODIES.md)
- `arms.py` fetches both arms of the same recordings; `act4.py` makes every line's body again (chest, shoulders, hips) NOT smoothed flat, and each arm's strokes over an arm at rest: out/bodies.json, kept as data/e5c5-bodies.json.gz. (`bodypart.py`'s `body` and `act3.py`'s `body` rows, which blurred a whole line until no chest went faster than 12 degrees a second, are no longer laid.)
- `answers.json`: where a listener nods, shakes the head or tilts it, chosen line by line by what is said and how they feel. A line said again: its seconds are checked here too.
- `pack4.mjs` lays both into the game's file (`d`, `n`), after pack3; ../e5c5.sh runs it.
- In the game: src/faces/body.mjs `follow` (the trunk goes with the head) and `hang` (the arms), mix.mjs `carryAt` (what a feeling does to a body), `breathAt` (a heard breath), `headAt` (the answers). A person's own share: `carry`, `elbow` (0: the arms are the take's own), `slow`, in the chapter's `FACE.person`.
"""; open(p,'w').write(s)
print('recipe written')
