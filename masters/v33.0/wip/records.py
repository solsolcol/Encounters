# every fork's hand-back, word for word, from the session's own log into docs/V33.0-E5C5-AGENTS.md (R160: the review's record; a restart must not lose a finding)
import json,re,html
f='/root/.claude/projects/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9.jsonl'; out={}
for l in open(f,encoding='utf-8'):
    if '<task-notification>' not in l or '<result>' not in l: continue
    try: r=json.loads(l)
    except Exception: continue
    def walk(o):
        if isinstance(o,str): yield o
        elif isinstance(o,dict):
            for v in o.values(): yield from walk(v)
        elif isinstance(o,list):
            for v in o: yield from walk(v)
    for t in walk(r):
        for m in re.finditer(r'<summary>Agent "([^"]+)" finished</summary>.*?<result>(.*?)</result>',t,re.S):
            out.setdefault(m.group(1),[]); x=html.unescape(m.group(2)).strip()
            if x not in out[m.group(1)]: out[m.group(1)].append(x)
KEEP=[k for k in out if re.match(r'^[A-Z0-9]+: ',k)]
s='# The forks\' hand-backs (R159, R160, R161; 23 Dec 2026), word for word\n\nEach is the report the fork gave as it finished; what was made of it stands in docs/V33.0-E5C5-BUILD.md, "Build 168". `S` is the session\'s scratch folder on the working machine.\n'
for k in KEEP:
    for i,x in enumerate(out[k]): s+='\n---\n\n## '+k+(' (again, %d)'%(i+1) if i else '')+'\n\n'+re.sub(r'^(#+) ',r'##\1 ',x,flags=re.M)+'\n'
s=s.replace('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad','S')
open('/home/user/Encounters/docs/V33.0-E5C5-AGENTS.md','w',encoding='utf-8').write(s); print(len(s),'characters;',[(k,len(out[k])) for k in KEEP])
