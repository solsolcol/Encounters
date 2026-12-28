# said.py <agent id> <letters> <since HH:MM> : only what was said between it and MAIN (its reports and what it was told), not its tools
import json,sys
a=sys.argv[1]; w=int(sys.argv[2]); since=sys.argv[3] if len(sys.argv)>3 else '00:00'
f='/root/.claude/projects/-home-user-Encounters/<id>/subagents/agent-%s.jsonl'%a
seen=False
for l in open(f,encoding='utf-8',errors='replace'):
    try: d=json.loads(l)
    except Exception: continue
    ts=d.get('timestamp') or ''
    if ts<'2026-12-24T20' : continue
    t=ts[8:16]
    if ts[:10]=='2026-12-25' and ts[11:16]<since: continue
    if ts[:10]=='2026-12-24' and since!='00:00': continue
    m=d.get('message') or {}; c=m.get('content')
    if isinstance(c,str):
        if d.get('type')=='user' and len(c)>20: print('['+t+'] TOLD: '+c[:w]+'\n')
        continue
    for b in c or []:
        k=b.get('type')
        if k=='text' and len(b['text'])>30: print('['+t+'] '+('SAID' if d.get('type')=='assistant' else 'TOLD')+': '+b['text'][:w]+'\n')
        elif k=='tool_use' and b.get('name') in ('SendMessage','SubagentHandback'): i=b['input']; print('['+t+'] SENT '+str(i.get('to'))+': '+str(i.get('message') or i)[:w]+'\n')
