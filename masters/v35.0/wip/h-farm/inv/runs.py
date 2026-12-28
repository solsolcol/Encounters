import json, subprocess, re, sys, time
def api(p):
    r=subprocess.run(['gh','api','repos/solsolcol/encounters/'+p],capture_output=True); return json.loads(r.stdout) if r.returncode==0 else {}
for r in api('actions/workflows/farm.yml/runs?per_page=14&event=push').get('workflow_runs',[]):
    J=api(f"actions/runs/{r['id']}/jobs?per_page=100").get('jobs',[]); q=next((j for j in J if j['name']=='plan'),{}); st=[(s['name'][:18],s['status'][:4],(s.get('started_at') or '')[14:19]) for s in q.get('steps') or [] if s['name'] in ('what is asked','the job') ]
    print(r['created_at'][11:19], r['status'], r['conclusion'], r['display_title'][:64], '| plan', q.get('status'), (q.get('started_at') or '')[11:19], st, '| others', sum(j['name'] not in ('plan','build') and j['conclusion']!='skipped' for j in J))
