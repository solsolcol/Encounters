# the net's words for the opening shot again: every kind of thing that differs, with its reason; and the sound's rows, for the opening alone
import json
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/'
W="THE OPENING, SHOT AGAIN (v35.0, 28 Dec 2026; masters/v32.0/parts/z_shots.js, c_yopen.js; Chad's R291: \"a total upgrade that follows the until dawn style that was done in ep 5 chp 5, the cinematic framing, cinematography, finding angles, zoomed out, zoomed in, over the shoulder\", R295: \"The shots must all make cinematic and storytelling sense\"): "
R=[dict(kind='lens',why=W+"every picture of it is set on purpose; not a line, a second or a sound of it is moved or gone"),
 dict(kind='body',who='*',why=W+"the ten stand as people at the end of a supper do (the old couple at their table, Master Zavier at its head, the boy at the kerb), turn to whoever speaks, do small things with their hands (masters/v32.0/parts/c_yways.js, c_ygait.js), and walk where they go"),
 dict(kind='thing',who='*',why=W+"whoever stands in it stands elsewhere: see `body`; and Master Zavier himself is there, for the pictures that are not his own eyes"),
 dict(kind='mover',who='*',why=W+"see `body`: a group goes with whoever walks in it, and the lamp the pictures are lit by goes with the picture"),
 dict(kind='light',who='*',why=W+"the first picture is the village's own light from its first frame; as the film ends the two lamps of the road go out, the far one and the near one, and then it is dark"),
 dict(kind='seen',who='*',why=W+"who is in a picture and who is left out of it is the picture's; the telephone Desmond held up through the first half is in his pocket; near faces are drawn by the bodies whose faces move"),
 dict(kind='paint',who='*',why=W+"the same two lamps, their light on the road and their glow, as they go out"),
 dict(kind='look',why=W+"the soft focus of each picture is on whoever it is about")]
R=[dict(chapter='e5c4',seg='opening',**r) for r in R]
R+=[dict(chapter='e5c4',seg='opening',kind='thing',who='Buffer 11972 < e5c4|Buffer 14047 < e5c4',sign='gone',why=W+"which of a body's own files draws it: as the film begins nobody is near enough to the lens for the moving faces' own pieces, which the live opening had out at its first second"),
 dict(chapter='e5c4',seg='opening',kind='mover',who='DirectionalLight*',sign='gone',why=W+"the light no longer swings in its first second: see `light`"),
 dict(chapter='e5c4',seg='*',kind='thing',who="Buffer 30 < the village's edge",why="THE TAXI (LENS, 28 Dec 2026; masters/v32.0/parts/b_zvillage.js): the one taxi that waited in the empty bay stands in the car park now, its lamps out: the opening begins and ends on a road with nobody on it, and five readers asked whose taxi it was")]
for r in json.load(open(D+'open-src/tools/net/allow/e5c4-sound.json')):
    if 'opening' in r['seg']: r=dict(r,seg='opening'); R.append(r)
json.dump(R,open(D+'land/tools/net/allow/e5c4-open.json','w',encoding='utf-8'),indent=1,ensure_ascii=False); open(D+'land/tools/net/allow/e5c4-open.json','a').write('\n'); print('the net is told',len(R),'rows')
# the inventory: who is seen for how long
p=D+'land/docs/inventory/allow.json'; A=json.load(open(p)); his="R291 (\"finding angles, zoomed out, zoomed in, over the shoulder, etc, all kinds of movie like angles and framing\") and R242 (\"improve, enhance, refine, upgrade\"): nothing of hers or his is gone: in the opening shot again every picture is one person's moment, from near, where all ten stood small in one long picture; so each is seen for fewer seconds and several times as large"
have={r['what'] for r in A['e5c4']}
for w in open(D+'w/land/extra/seen.txt').read().split('\n'):
    if w and w not in have: A['e5c4'].append({'what':w,'his':his})
json.dump(A,open(p+'.n','w',encoding='utf-8'),indent=1,ensure_ascii=False); open(p+'.n','a').write('\n'); import os; os.replace(p+'.n',p)
# the seams' list: Master Zavier's own row
p=D+'land/docs/SEAMS.md'; s=open(p,encoding='utf-8').read(); t=[l for l in open(D+'open-src/docs/SEAMS.md',encoding='utf-8').read().split('\n') if l.startswith('| `ctx.lib.himself(THREE, K)`')]; assert len(t)==1
if 'ctx.lib.himself(THREE, K)' not in s:
    L=s.split('\n'); i=[k for k,l in enumerate(L) if l.startswith('| `filmLife.<film>.shots`')]; assert len(i)==1; L.insert(i[0]+1,t[0]); open(p+'.n','w',encoding='utf-8').write('\n'.join(L)); os.replace(p+'.n',p); print('seam 122 has its row')
# his near body's recipe, as it is now
import shutil
for r in ('masters/v35.0/him/near.sh','tools/face/flecks.py','tools/bodynear.mjs','tools/takenum.mjs','tools/face/edgemend.py'):
    a=D+'../him/t6/'+r; b=D+'land/'+r; os.makedirs(os.path.dirname(b),exist_ok=True); os.path.lexists(b) and os.remove(b); shutil.copy2(a,b)
# the chapter's paper
p=D+'land/docs/V35.0-E5C4.md'; s=open(p,encoding='utf-8').read(); q=open(D+'w/land/extra/paper.md',encoding='utf-8').read()
if '## 7. THE OPENING, SHOT AGAIN' in s: s=s[:s.index('## 7. THE OPENING, SHOT AGAIN')]
if q not in s: open(p+'.n','w',encoding='utf-8').write(s.rstrip('\n')+'\n\n'+q); os.replace(p+'.n',p); print('the paper has its section')
