"""overhotel.py: the copy w/try/h holds the hotel's opening with mine laid over it by git's three-way merge; where the two meet: HIM's newer engine is the hotel's (ours), the lens's mend and the softer point of light are mine; the lists are both"""
import re, json, sys, subprocess
H='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/w/try/h/'; import os
rd=lambda p: open(H+p,encoding='utf-8').read()
def wr(p,s): open(H+p+'.n','w',encoding='utf-8').write(s); os.replace(H+p+'.n',H+p)
PART=re.compile(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n',re.S)
def take(p,rule):
    s=rd(p); n=len(PART.findall(s)); s=PART.sub(lambda m: rule(m[1],m[2]),s); assert '<<<<<<<' not in s and '>>>>>>>' not in s,p; wr(p,s); print(p,n,'places')
ours=lambda a,b:a; theirs=lambda a,b:b
have=lambda p: '<<<<<<<' in rd(p)
if have('build.py'): take('build.py',lambda a,b:a+b)
if have('src/films/shots.mjs'): take('src/films/shots.mjs',theirs)
for p in ('src/faces/mix.mjs','src/people/him.mjs','src/people/himself.mjs','src/people/himsit.mjs'):
    if have(p): take(p,ours)
if have('src/faces/cast.mjs'): take('src/faces/cast.mjs',lambda a,b: b if not a.strip() and 'glintWide' in b else a)
assert 'glintWide) G.k.value' in rd('src/faces/cast.mjs')
if have('tools/face/pass.json'):
    s=rd('tools/face/pass.json'); A=json.loads(PART.sub(lambda m:m[1],s)) if True else None
    try: B=json.loads(PART.sub(lambda m:m[2],s))
    except Exception as e: B={}
    def join(x,y):
        for k,v in y.items():
            if k not in x: x[k]=v
            elif isinstance(v,dict) and isinstance(x[k],dict): join(x[k],v)
        return x
    J=join(A,B); base=subprocess.run(['git','-C',H,'show','HEAD:tools/face/pass.json'],capture_output=True,text=True).stdout; ind=len(re.match(r'\{\n( *)',base)[1]) if re.match(r'\{\n( *)',base) else None
    wr('tools/face/pass.json',json.dumps(J,indent=ind,ensure_ascii=False)+('\n' if base.endswith('\n') else '')); print('pass.json joined',len(J))
