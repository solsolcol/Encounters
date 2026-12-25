# every home the ledger knows, the asks answered from a wrong run, the right run of each, and what each said
import json, subprocess, pathlib, re, time, concurrent.futures as fu, sys
sys.argv=['x']; src=open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-farm/inv/audit.py').read().split('asks={}')[0]; exec(src)
L=json.loads((H/'ledger.json').read_text()); homes={x['home'] for x in L}|{str(H)}; asks={}
for h in homes:
    p=pathlib.Path(h)
    if not p.exists(): continue
    for d in p.iterdir():
        if d.is_dir() and (d/'run').exists() and (d/'ask.json').exists():
            try: a=json.loads((d/'ask.json').read_text()); asks[str(d)]=(a.get('id') or d.name,(d/'run').read_text().strip(),a,d)
            except ValueError: pass
runs=sorted({v[1] for v in asks.values() if v[1]}); print(len(homes),'homes,',len(asks),'asks answered from',len(runs),'runs')
with fu.ThreadPoolExecutor(8) as P: ART=dict(zip(runs,P.map(arts,runs)))
key=lambda i: re.sub(r'[^\w.-]','_',i)+'-'
bad=[(k,)+v for k,v in sorted(asks.items(),key=lambda x:x[1][0]) if ART.get(v[1]) and not any(x.startswith(key(v[0])) for x in ART[v[1]])]; print(len(bad),'answered from a run that is not theirs')
def git(*a): return subprocess.run(['git',*a],capture_output=True,text=True,cwd='/home/user/Encounters')
ALL=[]; 
for p in range(1,9): ALL+=api(f'actions/workflows/farm.yml/runs?per_page=100&event=push&page={p}').get('workflow_runs',[])
seen=set(); ALL=[r for r in ALL if not (r['id'] in seen or seen.add(r['id']))]; ALL.sort(key=lambda r:r['id']); print(len(ALL),'runs known, from',ALL[0]['created_at'],'to',ALL[-1]['created_at'])
def verdicts(run,names,i=None):
    out={}
    J=[]; p=1
    while True:
        x=api(f'actions/runs/{run}/jobs?per_page=100&page={p}').get('jobs',[]); J+=x
        if len(x)<100: break
        p+=1
    for j in J:
        if j['name'] in names and j['status']=='completed':
            N={n['title']:n['message'] for n in api(f'check-runs/{j["id"]}/annotations?per_page=50') if n.get('title')}
            try: V=json.loads(N.get('verdict','{}'))
            except ValueError: V={}
            out.setdefault(j['name'],V.get('verdict','?')[:60])
    return out
rows=[]
for k,i,run,a,d in bad:
    names=[j['name'] for j in a['jobs']]; tip=a.get('tip','')
    first=next((r for r in ALL if tip and (r['head_sha']==tip or git('merge-base','--is-ancestor',tip,r['head_sha']).returncode==0)),None)
    right=None
    if first:
        n=[r for r in ALL if r['id']>=first['id']][:12]
        for r in n:
            if any(x.startswith(key(i)) for x in arts(str(r['id']))): right=str(r['id']); break
    w=verdicts(run,names); t=verdicts(right,names) if right else {}
    rows.append((i,a.get('by',''),names,run,right,bool(first) and right==str(first['id']),w,t)); diff=[f'{n}: told "{w.get(n,"nothing")}", truly "{t.get(n,"?")}"' for n in names if w.get(n)!=t.get(n)]
    print(f'{i}  told from {run}, its own {right} (the oldest that carries it: {bool(first) and right==str(first["id"])})  '+('; '.join(diff) if diff else 'the same verdicts'))
json.dump(rows,open(C/'rows.json','w'))
