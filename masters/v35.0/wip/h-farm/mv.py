# mv.py <card1|card2> <ask id | 'build N'> ... : what of these has not begun on GitHub goes to that machine, and is taken back on GitHub, in one push
import sys,json,re,time,pathlib; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-farm'); import line as L; F=L.F; R=pathlib.Path(L.R)
to,ids=sys.argv[1],sys.argv[2:]; D=R/'tools/farm'/to; new=[]; told=[]; drop=[]
for x in L.line():
    if x['id'] not in ids: continue
    if x['ask'] is None:      # a build's own suite: its jobs by the list the plan itself reads
        n=x['id'].split()[1]; S=json.loads([l for l in F.sh('python3','-I','tools/farm/farm.py','list','free').stdout.split('\n') if l.startswith('[')][0]); want={re.sub(r'^\d+ · ','',re.sub(r' · build \d+$','',q)) for q in x['todo']}
        J=[dict(j,want='build browser') for j in S if j['name'] in want]; a={'id':'build-'+n,'by':'the build itself','commit':x['sha'],'rank':5,'jobs':J}; miss=want-{j['name'] for j in J}
        if miss: print('not in the list:',sorted(miss)[:6])
        f=D/(a['id']+'.json')
    else:
        a=dict(x['ask']); a['jobs']=[a['jobs'][i-1] for i in x['todo']]; a['id']=x['id']+'m'; a.pop('solo',None); f=D/(a['id']+'.json')
        if a.get('patch'): t=L.g('show',f"{x['sha']}:tools/farm/ask/{a['patch']}"); a['patch']=a['id']+'.patch'; p=D/a['patch']; p.write_text(t,encoding='utf-8'); new.append(p)
    f.write_text(json.dumps(a,indent=1,ensure_ascii=False)+'\n',encoding='utf-8'); new.insert(0,f); drop.append(x['id']); told.append(f"{x['id']} ({len(a['jobs'])})")
if not new: sys.exit('nothing of these waits')
p=R/'tools/farm/dropped.txt'; Q=[l for l in p.read_text().split('\n') if l][-80:]; p.write_text('\n'.join(Q+[d for d in drop if d not in Q])+'\n')
e=F.send(f"farm: moved from GitHub's line to {'the first' if to=='card1' else 'the second'} rented machine: {', '.join(told)}"[:180],new,['tools/farm/dropped.txt']); print(e or 'out: '+', '.join(told))
