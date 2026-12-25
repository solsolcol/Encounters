# every harness of the builds' own runs on GitHub: which were red, and their last words
import json,subprocess,sys,concurrent.futures as fu
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True,text=True); return json.loads(r.stdout) if r.returncode==0 else None
runs=sys.argv[1:]
def job(j):
    a=api('check-runs/%d/annotations'%j['id']) or []
    for x in a:
        m=x.get('message','')
        if m.startswith('{'):
            try: return json.loads(m)
            except Exception: pass
    return None
for r in runs:
    J=[]
    for pg in (1,2,3):
        q=api('actions/runs/%s/jobs?per_page=100&page=%d'%(r,pg)); 
        if not q or not q['jobs']: break
        J+=q['jobs']
    done=[j for j in J if j['status']=='completed']
    with fu.ThreadPoolExecutor(12) as P: V=list(P.map(job,done))
    red=[(j['name'],v) for j,v in zip(done,V) if v and v.get('verdict')!='ok']; non=[j['name'] for j,v in zip(done,V) if not v and '·' in j['name']]
    print('RUN',r,'jobs',len(J),'done',len(done),'ok',sum(1 for v in V if v and v.get('verdict')=='ok'),'red',len(red),'no word',len(non))
    for n,v in red: print('  RED',n,v.get('verdict'),v.get('secs'),'|',' '.join(str(v.get('last','')).split())[:420])
