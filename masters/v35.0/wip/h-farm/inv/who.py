# what GitHub's twenty machines really worked on in the last two hours: read off GitHub's own clocks, every job of every run
import json, subprocess, collections, re, time, calendar, concurrent.futures as fu
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else {}
R=[]
for p in (1,2,3): R+=api(f'actions/workflows/farm.yml/runs?per_page=100&event=push&page={p}').get('workflow_runs',[])
T=lambda s: calendar.timegm(time.strptime(s,'%Y-%m-%dT%H:%M:%SZ')); now=time.time(); R=[r for r in R if now-T(r['updated_at'])<7300]
def J(r):
    out=[]; p=1
    while True:
        x=api(f"actions/runs/{r['id']}/jobs?per_page=100&page={p}").get('jobs',[]); out+=x
        if len(x)<100: return r,out
        p+=1
W=[]; 
with fu.ThreadPoolExecutor(8) as P:
    for r,JJ in P.map(J,R):
        by=(re.search(r' by ([\w-]+)',r['head_commit']['message'].splitlines()[0]) or [0,''])[1]
        for j in JJ:
            if not j.get('started_at') or not j.get('runner_id'): continue
            a=T(j['started_at']); b=T(j['completed_at']) if j['completed_at'] else now
            if b<now-7200 or b-a<=0: continue
            n=re.sub(r' · \d{8}(-\w*)?$','',j['name']); n2=re.sub(r'^\d+ · ','',n); W.append((b-max(a,now-7200),n2,by or ('a build' if re.match(r'\d+ · |build$|plan$',n) else '?'),n))
tot=sum(w[0] for w in W); print(f'{len(R)} runs, {len(W)} jobs, {tot/3600:.1f} machine-hours in two hours (forty are lent)')
K=collections.Counter(); C=collections.Counter(); B=collections.Counter()
for s,n,by,_ in W: k=' '.join(n.split()[:2]) if n.startswith('hud') else n.split()[0]; K[k]+=s; C[k]+=1; B[by]+=s
print('by test:', '; '.join(f'{k} {v/3600:.1f} h ({C[k]})' for k,v in K.most_common(22))); print('by whom:', '; '.join(f'{k} {v/3600:.1f} h' for k,v in B.most_common(16)))
