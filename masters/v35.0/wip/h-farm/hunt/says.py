# every text the old helper SAID (not its commands), with its times, from a time on
import json,sys
f='/root/.claude/projects/-home-user-Encounters/<id>/subagents/agent-%s.jsonl'%sys.argv[1]; since=sys.argv[2]; mode=sys.argv[3] if len(sys.argv)>3 else 'said'
for l in open(f,encoding='utf-8',errors='replace'):
    try: d=json.loads(l)
    except Exception: continue
    t=(d.get('timestamp') or '')
    if t<since: continue
    c=(d.get('message') or {}).get('content')
    if isinstance(c,str): print('['+t[11:19]+'] '+d.get('type')+': '+c[:3000]); continue
    for b in c or []:
        if b.get('type')=='text': print('['+t[11:19]+'] '+d.get('type')+' said: '+b['text'][:6000])
        elif b.get('type')=='thinking' and mode!='said' and b.get('thinking'): print('['+t[11:19]+'] thought: '+b['thinking'][:4000])
        elif b.get('type')=='tool_use': i=b.get('input') or {}; print('['+t[11:19]+'] did: '+i.get('description','')[:200])
