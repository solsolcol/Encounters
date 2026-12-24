# castmd.py: CAST.md from CAST.json
import json
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; D=json.load(open(F+'CAST.json')); R=D['people']; C=json.load(open(F+'costs.json')); B=json.load(open(F+'bychapter.json')); o=[]
def ch(r):
    s=r['speaks_in']; q=[c for c in r['chapters'] if c not in s]; return ' '.join(list(s)+(['('+' '.join(q)+')'] if q else [])) or '-'
MIN={0:'10',1:'30',2:'25',3:'45',4:'60','no':'-'}; SPEC={'pho':'180','desmond':'75','jason':'45','rose':'35','benny':'45','meiling':'35','ton':'40','koh':'60','medium':'90','firstmaster':'75','ajarn':'60','amma':'40','praiwoman':'35','redlady':'25','tangki':'90'}
o.append('# CAST: every face in episodes 1 to 5 (build 170, 24 Dec 2026)\n')
o.append('Counted by script from the built game itself: every film of all 25 chapters stepped ten times a second on a phone\'s frame (9,420 s of film), every line of the voice registry (1,943 lines), every person\'s file. "px" is the height of the head on a 780 x 1,688 phone picture. "Talk seen" is seconds the person speaks in a film with a face of 120 px or more turned to the lens. "Readable" is all seconds such a face of theirs is in a film\'s picture, speaking or not. "In play" is seconds they speak while the player stands with them. The same, for scripts: CAST.json. Walls that may hide a face are not tested. "Nearest he can stand" is where the solids of the game let his eye come; 0.36 to 0.44 m means nothing stops him there.\n')
o.append('Waves: 0 has a face already; 1 first; 2 the rest of the people made here (nothing to ask); 3 his own models (one word of his opens them); 4 episode 1 and the odd ones (his separate word); "no" not worth doing.\n')
o.append('## 1. How much each face is seen and heard\n'); o.append('| # | who | speaks in (and stands in) | lines / s | talk seen s | px, middle | in play s | readable s (240 px and up) | largest: px, where | nearest he can stand | wave |'); o.append('|---|---|---|---|---|---|---|---|---|---|---|')
for r in R:
    n=r['nearest_in_play']; o.append(f"| {r['rank']} | {r['name']} | {ch(r)} | {r['lines']} / {r['seconds']:.0f} | {r['talking_face_readable_s']:.0f} | {r['talking_px_median'] or '-'} | {r['play_seconds'] if r['key'] in () else round(r['play_seconds'])}{' (his own voice)' if r['key'] in ('zavier','young') else ''} | {r['face_readable_s']:.0f} ({r['face_large_s']:.0f}) | {(str(r['largest_px'])+', '+r['largest_where']) if r['largest_px'] else '-'} | {('%.2f m, %d px'%(n['m'],n['px'])) if n else '-'} | {r['wave']} |")
o.append('\n(The three ghosts of the tree\'s game are not films: from the game\'s own code their strike stands at 0.42 m, a shroud with a painted face, no rig; 0.5 m, the pontianak and the lady in red: a face a third of the screen tall; 0.9 m, the headless soldier.)\n')
o.append('## 2. The file, the face, and what the recipe says of it\n'); o.append('Nobody in the game has a jaw, eye, brow or lip BONE. Only the finale\'s three carry shapes (11 each). "Measured" is tools/face/newface.sh\'s own measuring step, run outside the repository; each face was drawn straight on at 1,024 px and opened.\n'); o.append('| who | whose | full body\'s file: MB, head triangles, pieces, sheet, bones | eyes, mouth, hair | his face at rest | the recipe as it stands | what it needs | wave: minutes of mine (guess) |'); o.append('|---|---|---|---|---|---|---|---|')
for r in sorted(R,key=lambda r:(9 if r['wave']=='no' else r['wave'],r['rank'])):
    m=r['measured']; s=r['recipe']
    if m and 'plan' in m: e=m['eye_high']; s+='. Measured %s: iris %s mm, eyes %s high, %s wide'%(m['by'],'/'.join('%.1f'%x for x in m['iris'] if x is not None),'/'.join('%.1f'%x if x==x and x is not None else '?' for x in e),'/'.join('%.1f'%x if x==x and x is not None else '?' for x in m['eye_wide']))+(' (NOT READ)' if m['unread'] else '')
    o.append(f"| {r['name']} | {r['whose']} | `{r['full']}` {r['file_mb']}, {r['head_tris']:,}, {r['head_pieces']}, {r['sheet'] or '-'}, {r['bones']} | {r['eyes_mouth_hair']} | {r['rest']} | {s} | {r['needs'] or '-'} | {r['wave']}: {SPEC.get(r['key'],MIN[r['wave']])} |")
o.append('\n## 3. The rule that binds each\n')
g={}
for r in R: g.setdefault(r['rule'],[]).append(r['name'])
for k,v in sorted(g.items(),key=lambda kv:-len(kv[1])):
    if k: o.append(f"- **{', '.join(v)}**: {k}")
o.append('\n## 4. Chapter by chapter: whose face is readable in its films, and what faces would add to its download\n'); o.append('| chapter | film s | readable faces: seconds (of which talking), largest px | faces to add in waves 0 to 3 | download now, MB | + MB at 11 shapes | + MB at about 50 |'); o.append('|---|---|---|---|---|---|---|')
for c,v in C.items():
    b=B.get(c,{}); w=[k for i in ('0','1','2','3') for k in v['waves'].get(i,v['waves'].get(int(i),[]))]; o.append(f"| {c} | {b.get('film_s','-')} | {'; '.join('%s %.0f (%.0f), %d'%(p['who'],p['readable_s'],p['talking_s'],p['max_px']) for p in b.get('people',[]) if p['readable_s']>=2) or 'none'} | {', '.join(w) or '-'} | {v['now']['mb'] if isinstance(v['now'],dict) else round(v['now'],1)} | {v['add_11']} | {v['add_50']} |")
o.append('\n(* only their lighter body is loaded there: they stand by, far off, and get no face there. The finale\'s three have their 11 already: only the new shapes are counted for them.)\n')
open(F+'CAST.md','w').write('\n'.join(o)+'\n'); print(len('\n'.join(o)),'characters')
