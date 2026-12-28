# what a job costs that has been overtaken or taken back: the whole time it holds one of the twenty machines, step by step
import json, subprocess, time, calendar, re, collections, statistics as st
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else {}
T=lambda s: calendar.timegm(time.strptime(s,'%Y-%m-%dT%H:%M:%SZ')); now=time.time(); L=[]; W=[]; S=collections.defaultdict(list)
for r in [r for p in (1,2) for r in api(f'actions/workflows/farm.yml/runs?per_page=100&event=push&page={p}').get('workflow_runs',[])]:
    if now-T(r['updated_at'])>5400: continue
    p=1
    while True:
        x=api(f"actions/runs/{r['id']}/jobs?per_page=100&page={p}").get('jobs',[])
        for j in x:
            if j['name'] in ('plan','build') or j['status']!='completed' or not j.get('steps'): continue
            q={s['name']:(T(s['completed_at'])-T(s['started_at'])) for s in j['steps'] if s.get('started_at') and s.get('completed_at')}; a=T(j['completed_at'])-T(j['started_at'])
            if now-T(j['completed_at'])>5400: continue
            (L if q.get('the job',99)<=8 else W).append(a)
            if q.get('the job',99)<=8:
                for k,v in q.items(): S[k].append(v)
        if len(x)<100: break
        p+=1
print(f'the last hour and a half: {len(W)} jobs that worked, {sum(W)/3600:.1f} machine-hours; {len(L)} that only left, {sum(L)/3600:.2f} machine-hours, {st.mean(L) if L else 0:.0f} s each'); print({k[:34]:round(st.mean(v),1) for k,v in S.items()})
