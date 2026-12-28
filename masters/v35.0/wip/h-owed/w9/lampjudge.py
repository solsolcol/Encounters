# w9/lampjudge.py <folder of the farm's output> · the judge's folder: at most forty pairs, the lamp's picture and the one without, dealt by lot -> w9/judge/ (pNN-A.jpg, pNN-B.jpg, BRIEF.md) and, apart from it, w9/judge.key.json
import json, os, sys, glob, random, shutil
from PIL import Image
K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/w9'; D=sys.argv[1]; LIM=2.0; MOST=40
PLACE={'ch2':'a boy\'s bedroom at night','ch3':'a prayer tent in a car park, ten in the morning','ch4':'a family\'s flat in the evening','ch5':'the same family\'s flat, next morning','e2c1':'an army bunk room','e2c2':'an army camp at three in the morning','e2c3':'a jungle at night, by torchlight','e2c4':'an army live-firing range','e2c5':'an army camp in the afternoon',
 'e3c1':'a Thai temple by day','e3c2':'a Thai temple\'s hall','e3c3':'an amulet shop and a medium\'s place','e3c4':'an amulet shop','e3c5':'an altar at home','e4c1':'a master\'s house in the rice country, a storm coming','e4c2':'an amulet shop, and a clearing at night','e4c3':'a festival at a Thai samnak, morning','e4c4':'a family\'s flat','e4c5':'a block of flats at night','e5c1':'a lady\'s home in the evening','e5c2':'a flat at night','e5c3':'an old hotel at night','e5c4':'a road by an old hospital at night'}
KIND={'opening':'in its opening film','play':'as you walk about in it','endingA':'in an ending','endingB':'in an ending','endingC':'in an ending','endingD':'in an ending'}
rows=[]; low=[]
for f in sorted(glob.glob(D+'/**/*-three.json',recursive=True)):
    j=json.load(open(f)); n=os.path.basename(f)[:-len('-three.json')]; ch,scr=n.rsplit('-',1)
    for kind,(name,mean,a,b) in j['best'].items(): (rows if mean>=LIM else low).append((ch,scr,kind,name,mean,os.path.join(os.path.dirname(f),a),os.path.join(os.path.dirname(f),b)))
order=['ch2','ch3','ch4','ch5']+[f'e{e}c{c}' for e in (2,3,4,5) for c in (1,2,3,4,5)]
by={}
for r in rows: by.setdefault(r[0],[]).append(r)
# from each chapter its strongest first, then its strongest of another moment, then of the other screen, till forty are chosen
pick=[]; left={c:sorted(v,key=lambda r:-r[4]) for c,v in by.items()}
while len(pick)<MOST and any(left.values()):
    for c in order:
        v=left.get(c) or []
        if not v or len(pick)>=MOST: continue
        have=[p for p in pick if p[0]==c]; fresh=[r for r in v if (r[2],r[1]) not in [(h[2],h[1]) for h in have] and r[2] not in [h[2] for h in have]] or [r for r in v if r[1] not in [h[1] for h in have]] or v
        q=fresh[0]; v.remove(q); pick.append(q)
R=random.SystemRandom(); R.shuffle(pick); out=K+'/judge'; shutil.rmtree(out,ignore_errors=True); os.makedirs(out); key=[]; L=[]
for i,(ch,scr,kind,name,mean,a,b) in enumerate(pick,1):
    n=f'p{i:02d}'; lampA=R.random()<0.5
    for side,src in (('A',a if lampA else b),('B',b if lampA else a)): Image.open(src).convert('RGB').save(f'{out}/{n}-{side}.jpg',quality=93,subsampling=0)
    key.append({'pair':n,'chapter':ch,'screen':scr,'moment':name,'mean':mean,'lamp':'A' if lampA else 'B'}); L.append(f'| {n} | {PLACE[ch]}, {KIND.get(kind,kind)} | {"a phone" if scr=="phone" else "a desktop"} |')
open(out+'/BRIEF.md','w').write('# Pairs of pictures, each pair one moment drawn twice\n\nEach pair is the same place at the same moment of a 3D game, drawn twice. Something about the light may be different. Which one was made first is not said, and it does not matter.\n\nOpen every picture at its full size, one at a time (`pNN-A.jpg`, then `pNN-B.jpg`).\n\nFor each pair say which is the better picture of that place: **A**, **B**, or **same** (you see no difference, or neither is better), and why, in one short line: is the light right for the place and the hour, do the people and things in it look real, is anything hidden, washed out, or coloured by a light that has no lamp?\n\n| pair | the place | drawn for |\n|---|---|---|\n'+'\n'.join(L)+'\n\nAnswer as one table: pair, A / B / same, why.\n')
json.dump({'key':key,'under':[{'chapter':r[0],'screen':r[1],'moment':r[3],'mean':r[4]} for r in low],'not shown':[{'chapter':r[0],'screen':r[1],'moment':r[3],'mean':r[4]} for r in rows if r not in pick]},open(K+'/judge.key.json','w'),indent=1)
print(len(rows),'pairs of two levels or more,',len(low),'under;',len(pick),'in the folder'); from collections import Counter; print(Counter(k['chapter'] for k in key)); print('chapters never reached by two levels:',[c for c in order if c not in by])
