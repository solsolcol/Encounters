import json,sys
a='ade790ece4c4ad68d'; f='/root/.claude/projects/-home-user-Encounters/<id>/subagents/agent-%s.jsonl'%a
frm=sys.argv[1] if len(sys.argv)>1 else '03:00'; w=int(sys.argv[2]) if len(sys.argv)>2 else 3000
for l in open(f,encoding='utf-8',errors='replace'):
    try: d=json.loads(l)
    except Exception: continue
    ts=(d.get('timestamp') or ''); t=ts[5:19]
    if ts[:10]!='2026-12-25' or ts[11:16]<frm: continue
    m=d.get('message') or {}; c=m.get('content')
    if isinstance(c,str):
        if len(c)<200000: print('['+t+'] USER/STR:',c[:w].replace('\n','\n   ')); print()
        continue
    for b in c or []:
        k=b.get('type')
        if k=='text' : print('['+t+'] '+d.get('type')+' TEXT:',b['text'][:w].replace('\n','\n   ')); print()
        elif k=='tool_use' and b.get('name') in ('SendMessage','SubagentHandback'): print('['+t+'] SENT:',json.dumps(b.get('input'),ensure_ascii=False)[:w]); print()
