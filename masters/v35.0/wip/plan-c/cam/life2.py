# life2.py · after life.py: the slow pushes and the focus that the pages of direction ask for, in the films' own words (docs/V35.0-<KEY>.md part 2). Each put in beside a line of the film found exactly once; nothing of the film taken out but chapter 3 ending C's one look, which is held longer
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/p/masters/up/'
S={}
def rd(p):
    if p not in S: S[p]=open(R+p,encoding='utf-8').read()
    return S[p]
def ed(p,a,b,at=None):
    s=rd(p); i=s.index(at) if at else 0; assert (s[i:].count(a)>=1 if at else s.count(a)==1),(p,s.count(a),a[:80]); j=s.index(a,i); S[p]=s[:j]+b+s[j+len(a):]
def add(p,a,b,at=None): ed(p,a,a+b,at)
V='   // (v35.0, R244) '
# ch3 A · "Out of all of them... he looked at me": the tent goes away round the one man who is looking
add('ch3/parts/endings.js',"    camTo(8.4, 12.6, WATCH, { x: WATCH.x, y: EYE, z: WATCH.z - 0.55 }, smoothK);\n","    api.lens(8.2, 12.6, api.CAM_FOV, 50, smoothK); api.lens(12.8, 16.4, 50, api.CAM_FOV, smoothK);"+V+"and with it the tent goes away round the one man who is looking: slowly nearer by the lens, and let go as his head goes back\n")
# ch3 C · "Watch his hands, not his face": he does, for as long as she says it, and asks her without taking his eyes off them
p='ch3/parts/endings.js'; at='function scAsk(c, s, api)'
ed(p,"    step(8.7, () => { stage.medPlay('magic'); });\n    step(12.2, () => { stage.medPlay('idle3'); });\n    yawTo(9.1, 10.5, TO_AUNT, TO_MED, smoothK);\n    pitchTo(9.1, 10.5, -0.05, -0.03, smoothK);\n    yawTo(10.5, 11.9, TO_MED, TO_AUNT, smoothK);\n",
"""    /* (v35.0, R244) AND HE GOES ON LOOKING: it was there and back in 2.8 s, too quick to see anything (a stranger, 25 Dec 2026). He looks as she says it, the hands come nearer by the lens, he asks his question without taking his eyes off them, and turns to her for the answer */
    step(9.2, () => { stage.medPlay('magic'); });
    step(17.6, () => { stage.medPlay('idle3'); });
    yawTo(10.2, 11.7, TO_AUNT, TO_MED, smoothK);
    pitchTo(10.2, 11.7, -0.05, -0.06, smoothK);
    api.lens(11.0, 14.8, api.CAM_FOV, 36, smoothK); api.lens(15.6, 17.2, 36, api.CAM_FOV, smoothK);
    yawTo(15.7, 17.2, TO_MED, TO_AUNT, smoothK);
    pitchTo(15.7, 17.2, -0.06, -0.05, smoothK);
""",at)
add(p,"    sfx(23.8, 'v3aunt4');  // \"Listen to me, boy. Do not sit in the back row tonight.\"\n","    api.lens(17.8, 23.2, api.CAM_FOV, 63, smoothK); api.lens(25.1, 27.3, 63, api.CAM_FOV, smoothK);"+V+"nearer to her as she stops folding, and let go as he looks round to the back row\n",at)
# ch2 B · Ma: nearer while she says it, the room its own size again as the door goes to
add('ch2/parts/endings.js',"    sfx(10.6, 'v2ma', 0.95);\n","    api.lens(10.8, 15.4, api.CAM_FOV, 61, smoothK); api.lens(17.2, 20.8, 61, api.CAM_FOV, smoothK);"+V+"nearer to her while she says it; the room again as the door goes to\n")
# ch4 C · the long nothing after his shout; ch4 D · her promise, until nothing else is in the picture

i=rd('ch4/parts/endings.js').index("    sfx(2.6, 'v4taunt');"); j=S['ch4/parts/endings.js'].index('\n',i)+1
S['ch4/parts/endings.js']=S['ch4/parts/endings.js'][:j]+"    api.lens(5.6, 13.2, api.CAM_FOV, 60, smoothK); api.lens(13.6, 15.0, 60, api.CAM_FOV, smoothK);"+V+"the long nothing before it answers: the dark comes nearer, and is thrown off as he whips round\n"+S['ch4/parts/endings.js'][j:]
i=rd('ch4/parts/endings.js').index("    sfx(39.2, 'v4ma3', 1);"); j=S['ch4/parts/endings.js'].index('\n',i)+1
S['ch4/parts/endings.js']=S['ch4/parts/endings.js'][:j]+"    api.lens(35.0, 42.6, api.CAM_FOV, 58, smoothK); api.lens(43.3, 44.6, 58, api.CAM_FOV, smoothK);"+V+"slowly nearer to the lit window while she promises, until there is nothing else in it\n"+S['ch4/parts/endings.js'][j:]
# e2c2 · A: he is looked at properly for the first time; B: "You saw?", very quiet; D: the rule, said to the boy's face
p='e2c2/parts/endings.js'
add(p,"    sfx(4.6, 'e2A'); encTalk(stage, step, 4.6, 9.92, stage.ENC_TALK[0]);   // → 14.5\n","    api.lens(4.2, 13.6, api.CAM_FOV, 62, smoothK); api.lens(14.9, 17.4, 62, api.CAM_FOV, smoothK);"+V+"nearer to him while he says it, the hall let back in as he goes\n")
add(p,"    sfx(3.4, 'e2saw'); encTalk(stage, step, 3.4, 0.88, stage.ENC_TALK[1]);     // → 4.3\n","    api.lens(1.4, 6.4, api.CAM_FOV, 64, smoothK); api.lens(9.8, 12.8, 64, api.CAM_FOV, smoothK);"+V+"\"You saw?\", very quiet: nearer; and the whole hall again as he turns to it\n")
add(p,"    sfx(7.6, 'e2D2'); encTalk(stage, step, 7.6, 6.24, stage.ENC_TALK[1]);     // → 13.8\n","    api.lens(3.0, 13.4, api.CAM_FOV, 62, smoothK); api.lens(15.6, 15.8, 62, api.CAM_FOV, smoothK);"+V+"the rule, said to the boy's face: nearer while he says it (and back in the black)\n")
# e2c3 C · "Nothing there. Maybe root": nearer to the friend who is not sure

i=rd('e2c3/parts/endings.js').index("    sfx(9.4, 'b3C2');"); j=S['e2c3/parts/endings.js'].index('\n',i)+1
S['e2c3/parts/endings.js']=S['e2c3/parts/endings.js'][:j]+"    api.lens(6.6, 13.6, api.CAM_FOV, 60, smoothK); api.lens(15.0, 18.6, 60, api.CAM_FOV, smoothK);"+V+"nearer to a friend who is not sure, and the night let back in as the lens leaves them\n"+S['e2c3/parts/endings.js'][j:]
# e2c1 C · the sleeper
i=rd('e2c1/parts/endings.js').index("    sfx(2.2, 'n1C1');"); j=S['e2c1/parts/endings.js'].index('\n',i)+1
S['e2c1/parts/endings.js']=S['e2c1/parts/endings.js'][:j]+"    api.lens(2.6, 8.4, api.CAM_FOV, 62, smoothK); api.lens(10.0, 12.2, 62, api.CAM_FOV, smoothK);"+V+"nearer to the sleeper, whispering\n"+S['e2c1/parts/endings.js'][j:]
# ch3's opening · "There's one chair facing the wrong way. Just one.": and the chair comes nearer while it is said
i=rd('ch3/parts/films.js').index("    sfx(29.7, 'v3chair');"); j=S['ch3/parts/films.js'].index('\n',i)+1
S['ch3/parts/films.js']=S['ch3/parts/films.js'][:j]+"    api.lens(29.6, 34.3, api.CAM_FOV, 50, smoothK); api.lens(34.4, 36.8, 50, api.CAM_FOV, smoothK);"+V+"the one chair, slowly nearer by the lens while it is said; the whole white car park again as he looks out at it\n"+S['ch3/parts/films.js'][j:]
# the focus: ch2's door and the gap; ch3's chair; ch4's threshold
ed('ch2/parts/tail.js',"intro: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 } }","intro: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 }, focus: [[0, null], [11.6, { on: [1.05, 1.0, 2.2], k: 0.9, blur: 2.6 }], [25.6, { on: [-1.8, 0.45, -0.5], k: 0.9, blur: 2.6 }]] }")
ed('ch3/parts/tail.js',"intro: { hand: 0.5, soft: 1, look: 'film' }","intro: { hand: 0.5, soft: [[0, 34]], look: 'film', focus: [[0, null], [28.0, { on: [-1.8, 0.6, 1.6], k: 0.85, blur: 2.5 }], [34.6, null]], at: [[34.3, { hand: 0.2 }], [37.4, {}]] }")
ed('ch4/parts/tail.js',"intro: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 } }","intro: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 }, focus: [[0, { on: 0.9, k: 1, blur: 2.4 }], [13.3, null]] }")
# e2c2 B: the shout lands
ed('e2c2/parts/tail.js',"at: [[9.7, { hand: 0.6, focus: null, place: 0 }]] }","blows: [[6.62, 0.6]], at: [[9.7, { hand: 0.6, focus: null, place: 0 }]] }")
for p,s in S.items(): open(R+p,'w',encoding='utf-8').write(s)
import json,os
T=R[:-len('masters/up/')]+'tools/'
WHY='v35.0, Chad\'s R244 ("this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"): '
NET={'e2c5':[('look|lens','a hand on the lens, the depth behind the encik, and the lens slowly nearer to him while he tells it; his words, his takes, his place and the crane as they were')],
 'e2c4':[('look','a hand on the lens, the live rounds sharp before the men behind them')],
 'e2c3':[('look|lens','the truck and his feet carry the lens; nearer to the friend who is not sure')],
 'e2c2':[('look|lens','a quiet hand in the hall, the depth behind the encik, nearer to him while he speaks; the opening untouched')],
 'e2c1':[('look|lens','the sea and the night carry the lens; nearer to the sleeper while he is whispered to; ending D untouched')],
 'ch5':[('look','a hand on the lens at the table, the note sharp and the man who set it down soft')],
 'ch4':[('look|lens','a tired boy\'s own hand; the dark nearer in the long nothing after his shout; nearer to the lit window while his mother promises')],
 'ch3':[('look|lens','a hand on the lens; nearer to the medium as he looks, to the one chair, to the auntie'),('body|line|sound|mover|cam','ending C: "Watch his hands, not his face": he looks for as long as she says it and asks his question without taking his eyes off them (it was there and back in 2.8 s), so the medium\'s stroke plays from 9.2 to 17.6 s')],
 'ch2':[('look|lens','his breath in the lens; the room nearer while he lies still; nearer to his mother while she speaks')],
 'ch1':[('look','a little of a frightened boy\'s hand in the endings; the prologue untouched')]}
for k,L in NET.items(): open(T+'net/allow/%s-cam.json'%k,'w',encoding='utf-8').write('[\n'+',\n'.join('  '+json.dumps({'chapter':k,'seg':'*','kind':a,'why':WHY+b},ensure_ascii=False) for a,b in L)+'\n]\n')
p=T+'filmcheck/ch3/allow.json'; A=json.load(open(p,encoding='utf-8')); W='"Watch his hands, not his face.": the boy looks at them now (v35.0, R244), and the medium\'s own spell is on the picture: Chad\'s file\'s two-handed "magic", both arms raised over his head and swept down in one stroke, twice while he is watched, he low on bent knees as a medium stands. Looked at picture by picture on 25 Dec 2026, phone: a stroke, no jump'
A+=[dict(film='endC',kind=kd,who='tangki',note=nt,t0=a,t1=b,worst=w,why=W) for kd,nt,a,b,w in (('snap','handL',12.9,16.4,115),('snap','handR',12.9,16.4,142),('snap','head',12.9,16.4,18),('stoop','degrees of a bent knee, standing',9.2,17.8,90))]
open(p,'w',encoding='utf-8').write(json.dumps(A,ensure_ascii=False,indent=1)+'\n')
print('added in',len(S),'files')
