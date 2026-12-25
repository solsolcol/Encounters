# mk.py : SURVEY.md laid together: txt/00-head.md, then each chapter's own text with its tables put in where it says {{FILMS}} {{PEOPLE}} {{FRAMING}}
import os,re,json,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import importlib.util
P=os.path.dirname(os.path.abspath(__file__))+'/'; sp=importlib.util.spec_from_file_location('rd',P+'read.py'); rd=importlib.util.module_from_spec(sp); sp.loader.exec_module(rd)
G=json.load(open(P+'glb.json')); V=json.load(open(P+'voices.json')); CAST={p['key']:p for p in rd.CAST['people']}; MD=open('/home/user/Encounters/masters/v34.0/faces/cast/CAST.md',encoding='utf-8').read(); SEC={}
for m in re.finditer(r'^\| (e\dc\d) \| (\d+) \| ([^|]*) \| ([^|]*) \| ([\d.]+) \|',MD,re.M): SEC[m[1]]=dict(read=m[3],mb=m[5])
PEOPLE=json.load(open(P+'cast.json'))
def people(ch):
    T=['| who | whose body | file: near / full triangles, bones, takes | says (lines, seconds; in films) | face readable in films, s (talking), largest on a phone, px | what the face needs |','|---|---|---|---|---|---|']
    for w in PEOPLE[ch]:
        k=w['key']; g=G.get(k,{}); f=G.get(w.get('full') or k+'h',{}); v=V[ch].get(w.get('voice') or '',None); m=re.search(r'\b'+re.escape(w.get('sec',''))+r' (\d+) \((\d+)\), (\d+)',SEC[ch]['read']) if w.get('sec') else None
        T.append('| %s | %s | `%s`: %s / %s, %s bones, %s takes | %s | %s | %s |'%(w['name'],w['whose'],k,'{:,}'.format(g.get('tri',0)),'{:,}'.format(f['tri']) if f.get('tri') else 'the same',g.get('bones','?'),len(g.get('takes',[])),('%d, %.0f s; %d'%(v['n'],v['secs'],v['film'])) if v else 'nothing','%s (%s), %s'%(m[1],m[2],m[3]) if m else 'none',w.get('needs','')))
    return '\n'.join(T)
import subprocess
out=[open(P+'txt/00-head.md',encoding='utf-8').read().replace('{{PASS}}',subprocess.run(['python3','-I',P+'pass.py'],capture_output=True,text=True).stdout.strip()).replace('{{UNSEEN}}','\n'.join(' | '.join(l.split(' | ')[:4])+' |' for l in subprocess.run(['python3','-I',P+'unseen.py','e5c4','e5c3','e5c2','e5c1','e4c5','e4c4','e4c3','e4c2','e4c1'],capture_output=True,text=True).stdout.strip().split('\n')[2:]))]
for ch in ['e5c4','e5c3','e5c2','e5c1','e4c5','e4c4','e4c3','e4c2','e4c1']:
    f=P+'txt/%s.md'%ch
    if not os.path.exists(f): continue
    s=open(f,encoding='utf-8').read(); T,F=rd.tables(ch)
    fr='By the numbers (three pages: a phone 390 x 844, a phone with its bars 384 x 650, a desktop; heads only):\n'+'\n'.join('- **%s**: %s'%(a,' · '.join(b)) for a,b in F if b)+('\n- nothing cut and nobody lost, by the numbers: '+', '.join(a for a,b in F if not b) if any(not b for a,b in F) else '')
    s=s.replace('{{FILMS}}','\n'.join(T)).replace('{{PEOPLE}}',people(ch)).replace('{{FRAMING}}',fr).replace('{{MB}}',SEC[ch]['mb']); out.append(s)
for x in ('98-matrix.md',):
    if os.path.exists(P+'txt/'+x): out.append(open(P+'txt/'+x,encoding='utf-8').read())
e=P+'txt/99-end.md'
if os.path.exists(e): out.append(open(e,encoding='utf-8').read())
open(P+'SURVEY.md','w',encoding='utf-8').write('\n\n---\n\n'.join(out)); print('SURVEY.md',sum(len(x.split()) for x in out),'words')
