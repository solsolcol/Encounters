# hot.py: a film's code changed live in an open lab. fn(lab, part, names): takes functions out of a part file as written and lays them in the running chapter; view(): one picture from any place
import sys,re,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad')
from ask import ask
import os
P=(os.environ.get('ENC_PARTS') or '/home/user/Encounters/masters/v33.0/parts').rstrip('/')+'/'
def grab(part,name):
    s=open(P+part,encoding='utf-8').read(); m=re.search(r'^( *)function %s\('%re.escape(name),s,flags=re.M); assert m,name
    ind=m.group(1); e=s.index('\n'+ind+'}',m.start())+len('\n'+ind+'}'); one=s[m.start():s.index('\n',m.start())]
    if one.rstrip().endswith('}') and one.count('{')==one.count('}'): return one.strip()
    return s[m.start():e].strip()
def put(lab,src,T=60): return ask(lab,'h1',{'js':'return String(window.__labEval('+json.dumps(src)+'));'},T)
def fn(lab,part,names):
    src='\n'.join('%s = %s;'%(n,grab(part,n)) for n in names)+"\n'laid'"; return put(lab,src)
def film(lab,expr,off=20): return put(lab,"(()=>{ const X = %s; const C = F1.curFilm; C.frame = (t) => X.frame(t - %s); C.begin = X.begin; F1.keysX = 1; return 'film'; })()"%(expr,off))
