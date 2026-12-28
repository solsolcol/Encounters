# what of ours really waits on GitHub: ask by ask, with the numbers of its jobs that have not begun
import json,re,time,sys,importlib.util as iu,concurrent.futures as fu,subprocess
R='/home/user/Encounters'; sp=iu.spec_from_file_location('farm',R+'/tools/farm/farm.py'); F=iu.module_from_spec(sp); sp.loader.exec_module(F)
def g(*a): return subprocess.run(['git',*a],capture_output=True,text=True,cwd=R).stdout
NEW=re.search(r'^BUILD = "(\d+)"',open(R+'/build.py',encoding='utf-8').read(),re.M)[1]; dead=set(open(R+'/tools/farm/dropped.txt').read().split('\n'))
def line():
    runs=[r for r in F.api('actions/workflows/farm.yml/runs?per_page=100',fresh=15)['workflow_runs'] if r['status']!='completed']; O=[]
    with fu.ThreadPoolExecutor(5) as P: Q=list(P.map(lambda r:F.api(f'actions/runs/{r["id"]}/jobs?per_page=100',fresh=15)['jobs'],runs))
    for r,J in zip(runs,Q):
        sha=r['head_sha']; files=[f for f in g('show','--no-renames','--diff-filter=AM','--name-only','--format=',sha,'--','tools/farm/ask').split('\n') if f.endswith('.json')]
        A={}; 
        for f in files:
            try: a=json.loads(g('show',sha+':'+f)); A[a['id']]=a
            except ValueError: pass
        plan=next((j for j in J if j['name']=='plan'),None); did=plan and any(s['name']=='the job' and s['status'] in('in_progress','completed') and s['conclusion']!='skipped' for s in plan.get('steps') or [])
        rest=[j for j in J if j['name'] not in('plan','build') and j['conclusion']!='skipped']
        for id_,a in A.items():
            if id_ in dead: continue
            mine=[j for j in rest if j['name'].endswith(' · '+id_)]
            if mine: b={i+1 for i,q in enumerate(a['jobs']) if any(j['name'][:80]==(q['name'][:80]+' · '+id_)[:80] and j['status'] not in('queued','waiting','pending') for j in mine)}; todo=[i+1 for i in range(len(a['jobs'])) if i+1 not in b]
            elif did or (plan and plan['status']=='completed'): todo=[]
            else: todo=list(range(1,len(a['jobs'])+1)); 
            if plan and plan['status']=='in_progress' and not mine: todo=[] if did else todo
            if todo: O.append(dict(id=id_,by=a.get('by'),t=r['created_at'],sha=sha,ask=a,todo=todo,of=len(a['jobs']),film=any('filmjob.sh' in q['run'] for q in a['jobs']),planned=bool(mine)))
        s=[j for j in rest if re.match(r'\d+ · ',j['name']) and j['status']!='in_progress' and j['status']!='completed']; b=re.match(r'(\d+) · ',s[0]['name'])[1] if s else ''
        if s: O.append(dict(id='build '+b,by='build',t=r['created_at'],sha=sha,ask=None,todo=[j['name'] for j in s],of=len(rest),film=False,planned=True,old=b!=NEW))
    return sorted(O,key=lambda x:x['t'])
if __name__=='__main__':
    for x in line(): print(x['t'][11:16],x['id'],x['by'],f"{len(x['todo'])} of {x['of']} not begun",'FILM' if x['film'] else '','OVERTAKEN' if x.get('old') else '',', '.join(x['todo'][:3] if x['ask'] is None else [x['ask']['jobs'][i-1]['name'] for i in x['todo']][:6])[:200])
