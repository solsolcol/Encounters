# links.py : the upload addresses this helper was given, read out of its own transcript into addr.json (name -> [put, get]); never printed, never in the project
import json,glob,os,re
D='/root/.claude/projects/-home-user-Encounters/<id>/subagents/'; O={}
for f in sorted(glob.glob(D+'agent-*.jsonl'),key=os.path.getmtime)[-30:]:
    for l in open(f,encoding='utf-8',errors='replace'):
        if 'upload_url' not in l or 'pb-' not in l: continue
        try: d=json.loads(l)
        except Exception: continue
        for b in (d.get('message') or {}).get('content') or []:
            if not isinstance(b,dict) or b.get('type')!='tool_result': continue
            c=b.get('content'); t=c if isinstance(c,str) else ' '.join(x.get('text','') for x in c or [] if isinstance(x,dict))
            try: U=json.loads(t).get('uploads') or []
            except Exception: continue
            for u in U:
                m=re.search(r'@(pb-[\w.-]+) ',u.get('instructions',''))
                if m: O[m[1]]=[u['upload_url'],u['url']]
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'addr.json'); json.dump(O,open(p,'w')); print(sorted(O))
