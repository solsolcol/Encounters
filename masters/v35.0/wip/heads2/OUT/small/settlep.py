# settlep.py <out of notes> <out of mix> : what the word-joiner could not settle in Pim's piece over the opening
import re,os,json,subprocess,sys
S='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/tp/'; J=lambda x:''.join(x.split('\n')).replace('\u240a','\n'); B=re.compile(r'<<<<<<< ours\n(.*?)\|\|\|\|\|\|\| base\n(.*?)=======\n(.*?)>>>>>>> theirs\n',re.S)
def join(out,pick):
    t=open(out,encoding='utf-8').read(); n=[0]
    def r(m): n[0]+=1; return '\u0001'+pick(n[0],J(m[1]),J(m[2]),J(m[3])).replace('\n','\u240a')+'\u0001\n'
    t=B.sub(r,t); s=''.join(t.split('\n')).replace('\u240a','\n').replace('\u0001',''); assert '<<<<<<<' not in s; return s
def show(n,f): return subprocess.run(['git','show',':%d:%s'%(n,f)],capture_output=True,check=True,cwd=S).stdout.decode('utf-8')
def put(f,s): open(S+f,'w',encoding='utf-8').write(s)
put('masters/v34.0/faces/notes/e5c3.txt',join(sys.argv[1],lambda k,a,b,c:a+c)); put('src/faces/mix.mjs',join(sys.argv[2],lambda k,a,b,c:a.rstrip()+c if k==1 else a+c))
f='tools/face/pass.json'; o,c=json.loads(show(2,f)),json.loads(show(3,f)); n=len(o)
for k,v in c.items():
    if isinstance(v,dict) and v.get('file')=='p53pimhf.glb': o[k]=v
put(f,json.dumps(o,indent=1)); print('passes',n,'->',len(o))
f='tools/face/standard.json'; t=show(2,f); o,c=json.loads(t),json.loads(show(3,f))
for k,v in c['known'].items():
    if isinstance(v,dict) and v['file']=='p53pimhf.glb': o['known'][k]=v; print('known',k)
put(f,json.dumps(o,indent=1,ensure_ascii=False)+('\n' if t.endswith('\n') else ''))
