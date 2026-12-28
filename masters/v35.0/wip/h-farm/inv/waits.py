# how long an ask waited on GitHub for its first machine, and for its last answer: before and after the change
import json, subprocess, time, calendar, re, statistics as st, concurrent.futures as fu
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else {}
T=lambda s: calendar.timegm(time.strptime(s,'%Y-%m-%dT%H:%M:%SZ')); R=[]
for p in (1,2,3): R+=api(f'actions/workflows/farm.yml/runs?per_page=100&event=push&page={p}').get('workflow_runs',[])
def one(r):
    J=[]; p=1
    while True:
        x=api(f"actions/runs/{r['id']}/jobs?per_page=100&page={p}").get('jobs',[]); J+=x
        if len(x)<100: break
        p+=1
    J=[j for j in J if j['name'] not in ('plan','build') and not re.match(r'\d+ · ',j['name'])]
    s=[T(j['started_at']) for j in J if j.get('started_at') and j['status']!='queued']; e=[T(j['completed_at']) for j in J if j.get('completed_at')]
    return (T(r['created_at']), len(J), min(s)-T(r['created_at']) if s else None, max(e)-T(r['created_at']) if len(e)==len(J) and e else None)
now=time.time(); D=calendar.timegm((2026,12,25,0,0,0)); 
with fu.ThreadPoolExecutor(8) as P: X=[x for x in P.map(one,[r for r in R if T(r['created_at'])>D+3600 and r['display_title'].startswith('farm:')]) if x[1]]
for a,b,w in ((1.0,1.75,'01:00 to 01:45'),(1.75,2.43,'01:45 to 02:26'),(2.72,9,'since 02:43')):
    Y=[x for x in X if D+a*3600<=x[0]<D+b*3600 and x[2] is not None]; S=[x for x in Y if x[1]<=10 and x[3] is not None]
    if Y: q=sorted(x[2] for x in Y); print(f'{w}: {len(Y)} asks; until the first machine: half under {st.median(q):.0f} s, a tenth over {q[len(q)*9//10]} s' + (f'; asks of ten jobs or fewer, until the last answer: half under {st.median([x[3] for x in S]):.0f} s' if S else ''))
