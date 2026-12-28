# pairs.py <moments.json> <out folder> <key.json> : (plan-a's pairs3.py, with Pillow) each moment laid out for a judge who does not know which is new: eight instants at the most, 390 px each, X and Y by lot; the single frames beside them at their full size
import json,sys,os,random,shutil
src=open('/tmp/claude-0/s/917798009212/scratchpad/ag/desk/w/sheet.py',encoding='utf8').read(); exec(src[:src.index("if __name__=='__main__' and sys.argv[1]=='diff'")]); a=src.index('def cell('); exec(src[a:src.index("def own(")])
J=json.load(open(sys.argv[1])); OUT,KEY=sys.argv[2:4]; Z=random.SystemRandom(); shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT); key={}; L=[]
for m in J['moments']:
    scr=m.get('scr','phone'); o,n=frames(m.get('old','old'),m['film'],scr,m['chap']),frames(m.get('new','new'),m['film'],scr,m['chap']); T=m['at']; assert len(T)<=8; miss=[t for t in T if t not in o or t not in n]; assert not miss,(m['name'],miss)
    W=390 if scr=='phone' else 760; per=4 if scr=='phone' else 2; newis=Z.choice('XY'); key[m['name']]={'new':newis,'chapter':m['chap'],'film':m['film'],'at':T}
    for lab,F in (('X' if newis=='X' else 'Y',n),('Y' if newis=='X' else 'X',o)):
        C=[cell(F[t],W) for t in T]; h=max(c.size[1] for c in C); C2=[]
        for c in C:
            if c.size[1]<h: q=Image.new('RGB',(W,h),(0,0,0)); q.paste(c,(0,0)); c=q
            C2.append(c)
        rows([C2[i:i+per] for i in range(0,len(C2),per)],W).save(f"{OUT}/{m['name']}-{lab}.jpg",quality=92); d=f"{OUT}/full/{m['name']}-{lab}"; os.makedirs(d)
        for i,t in enumerate(T,1):
            im=load(F[t]); y0,y1=bars(im); im.crop((0,y0,im.size[0],y1)).save(f'{d}/{i}.jpg',quality=92)
    L.append(f"- `{m['name']}-X.jpg`, `{m['name']}-Y.jpg`: {m['what']}")
json.dump(key,open(KEY,'w'),indent=1); open(OUT+'/BRIEF.md','w',encoding='utf8').write(open(J['head'],encoding='utf8').read().rstrip()+'\n\n'+'\n'.join(L)+'\n'); print(len(key),'pairs,',[v['new'] for v in key.values()].count('X'),'of them new as X')
