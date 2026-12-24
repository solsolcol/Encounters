# curate.py · python3 -I curate.py: every head's recipes as the engine reads them (heads/<who>.json): what fitread.py found on that head (heads/found/<who>.json) with a hand on it: feelings of one family kept apart (worry, hurt, shame, sorrow), his unease held in, a courtesy
# lighter than a joy. And `talk`: the brows and lids of a feeling WHILE THE MOUTH IS BUSY WITH WORDS (grids of 18 to 48 on Cheryl's and Zavier's heads under two talking mouths, 24 Dec 2026). What they showed, for any head: with the voice's mouth the whole brow up is surprise whatever the note
# says (Cheryl's terror 64 surprise, 15 fear), and what turns it to fear, worry or sorrow is the knit: the brow drawn together at three quarters of its lift or more (fear 36 to 41, surprise 6 to 16; her worry at a knit of 0.35 read surprise 28, at 0.75 sad 58)
import json, os
D=os.path.dirname(os.path.abspath(__file__))+'/heads/'
HAND={'cheryl':{'concern':{1:1,4:.6,5:.22,7:.1,15:.14,17:.12,25:.18},'hurt':{1:1,4:.62,7:.3,15:.42,17:.5,24:.12},'shame':{1:.62,4:.42,14:.28,15:.56,17:.46,24:.28,43:.32},'tired':{1:.26,4:.14,15:.2,26:.08,43:.4},'polite':{1:.18,2:.15,6:.3,12:.5,25:.18},'relief':{1:.42,6:.35,12:.5,25:.42,26:.08,43:.08}},
 'zavier':{'dread':{1:.6,2:.08,4:.54,5:.78,7:.06,20:.24,24:.27,31:.55,38:.42},'concern':{1:.95,4:.66,5:.12,7:.14,15:.12,17:.1,24:.2,31:.25},'hurt':{1:1,4:.68,7:.3,15:.5,17:.5,24:.2},'shame':{1:.62,4:.5,14:.26,15:.52,17:.42,24:.32,43:.3},'tired':{1:.26,4:.2,15:.2,14:.1,43:.4},'polite':{1:.18,2:.15,6:.32,12:.5,14:.12,25:.2},'relief':{1:.42,6:.42,12:.5,25:.42,26:.06,43:.08},'fear':{1:1,2:.7,4:.58,5:1,20:.75,25:.85,26:.4,38:.55}},
 'clerk':{'concern':{1:.95,4:.6,5:.15,15:.16,17:.12,25:.15},'polite':{1:.25,2:.12,6:.35,12:.52,14:.12,25:.15},'tired':{1:.25,4:.16,15:.2,43:.36},'dread':{1:.7,2:.35,4:.42,5:.62,20:.35,24:.12,25:.3,26:.1,38:.3}}}
TALK={'cheryl':{'fear':{1:1,2:.5,4:.9,5:1,7:.1},'terror':{1:1,2:.6,4:.95,5:1},'dread':{1:.85,2:.2,4:.75,5:.75,7:.15},'concern':{1:.85,4:.72,5:.15,7:.2},'hurt':{1:.9,4:.75,7:.5},'shame':{1:.62,4:.55,7:.25,43:.28},'grief':{1:1,4:.95,6:.2,7:.75}},
 'zavier':{'fear':{1:1,2:.55,4:.9,5:1,7:.15},'terror':{1:1,2:.6,4:.95,5:1},'dread':{1:.65,2:.08,4:.62,5:.8,7:.12},'concern':{1:.85,4:.74,5:.12,7:.18},'hurt':{1:.95,4:.8,7:.45},'shame':{1:.6,4:.55,7:.25,43:.28},'grief':{1:1,4:1,7:.7}},
 'clerk':{'fear':{1:1,2:.5,4:.9,5:1,7:.1},'terror':{1:1,2:.6,4:.95,5:1},'dread':{1:.7,2:.15,4:.62,5:.7,7:.12},'concern':{1:.8,4:.65,5:.12,7:.18}}}
SRC='Ekman, Friesen & Hager 2002 (FACS, EMFACS prototypes) as the start; then found on this head (mind/fitread.py: a reader taught on photographs of people, AffectNet; A. V. Savchenko, Apache-2.0), then set by hand where `hand` is true'
for w in ('cheryl','zavier','clerk'):
    J=json.load(open(D+'found/%s.json'%w)); F={}
    for f,d in J['feel'].items():
        h=HAND[w].get(f); F[f]={'au':{str(k):float(v) for k,v in sorted((h or {int(a):b for a,b in d['au'].items()}).items())},**({'talk':{str(k):float(v) for k,v in TALK[w][f].items()}} if f in TALK[w] else {}),**({'hand':True} if h else {})}
    open(D+w+'.json','w',encoding='utf-8').write('{\n  "who": "%s",\n  "from": %s,\n  "feel": {\n'%(w,json.dumps(SRC))+',\n'.join('    %s: %s'%(json.dumps(k),json.dumps(v)) for k,v in F.items())+'\n  }\n}\n'); print(w,len(F),'feelings,',sum(1 for v in F.values() if v.get('hand')),'by hand')
