# settle3.py <out of cast> <out of SEAMS> <out of FACE-STANDARD> : what the word-joiner could not settle between the opening's engine and HEADS' newest, by hand; and the two JSON files by their keys
import re,json,sys
W='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/w/eng/'; T='/tmp/claude-0/s/917798009212/scratchpad/ag/heads2/t270/'; J=lambda x:''.join(x.split('\n')).replace('\u240a','\n'); B=re.compile(r'<<<<<<< ours\n(.*?)\|\|\|\|\|\|\| base\n(.*?)=======\n(.*?)>>>>>>> theirs\n',re.S)
def join(out,pick):
    t=open(out,encoding='utf-8').read(); n=[0]
    def r(m): n[0]+=1; return '\u0001'+pick(n[0],J(m[1]),J(m[2]),J(m[3])).replace('\n','\u240a')+'\u0001\n'
    t=B.sub(r,t); s=''.join(t.split('\n')).replace('\u240a','\n').replace('\u0001',''); assert '<<<<<<<' not in s; return s
rd=lambda k,f: open(W+k+'/'+f.replace('/','_'),encoding='utf-8').read()
def put(f,s): open(T+f,'w',encoding='utf-8').write(s); print('wrote',f)
# cast.mjs
def c(k,a,b,t): return ', face: lit by whatever lights its face takes, shut, tone'+t[t.index(', back:'):] if k==1 else '\u0002'
s=join(sys.argv[1],c); f='src/faces/cast.mjs'; h=rd('H2',f); o=rd('O',f)
i=s.index('  function light(cam) {'); j=s.index("  /* the clocks: what a face does by itself never stands still"); hi=h.index('  function light(cam) {'); hj=h.index("  /* the clocks: what a face does by itself never stands still"); oi=o.index('  function light(cam) {'); oj=o.index("  /* the clocks: what a face does by itself never stands still")
L=h[hi:hj]; OL=o[oi:oj]
a='function light(cam) { for (const w in WHO)'; assert L.count(a)==1; L=L.replace(a,'function light(cam) { if (!K.glint) return; for (const w in WHO)')
a="      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]); } }\n"; assert L.count(a)==1
wh=OL[OL.index("      /* (the whites of a small eye"):OL.index("  /* the picture's height in the points")]; assert wh.rstrip().endswith('} } } }'); wh=wh.rstrip()+'\n'; tl=OL[OL.index("  /* the picture's height in the points"):]
L=L.replace(a,"      G.k.value = 0.315 * k * Math.max(0, 1 - 1.7 * F.v[FM.blink]);\n"+wh)+tl
s=s[:i]+L+s[j:]; assert '\u0002' not in s; put(f,s)
# SEAMS
def m(k,a,b,t):
    if k==1: return a
    if k==2: return "them; `back: true`: what shows of a far cheek from inside parted lips is a lip's own red, never skin);" if False else a+' '
    return a+b+t
open(T+'../w/seams.out','w').write(open(sys.argv[2],encoding='utf-8').read())
for f in ('tools/face/pass.json','tools/face/standard.json'):
    o,t=json.loads(rd('O',f)),json.loads(rd('H2',f)); b=json.loads(rd('H1',f))
    if f.endswith('pass.json'):
        r=dict(o)
        for k in b:
            if k not in t and k in r: del r[k]
        for k in t:
            if k not in r: r[k]=t[k]
        g={}
        for k,v in r.items():
            if isinstance(v,dict): g.setdefault(v.get('file'),[]).append(k[:12])
        print(f,len(o),len(t),'->',len(r),{k:v for k,v in g.items() if len(v)>1}); put(f,json.dumps(r,indent=1)+('\n' if rd('O',f).endswith('\n') else ''))
    else:
        r=json.loads(rd('O',f))
        def lay(r,b,t,p=''):
            for k in list(r):
                if k in b and k not in t: del r[k]; print('  gone',p+k)
            for k in t:
                if k not in r: r[k]=t[k]; 
                elif isinstance(t[k],dict) and isinstance(r[k],dict): lay(r[k],b.get(k,{}) if isinstance(b,dict) else {},t[k],p+k+'.')
                elif r[k]!=t[k]:
                    if b.get(k)==r[k]: r[k]=t[k]; print('  theirs',p+k)
                    elif b.get(k)!=t[k]: print('  BOTH CHANGED',p+k,str(r[k])[:80],'|',str(t[k])[:80])
        lay(r,b,t); put(f,json.dumps(r,indent=1,ensure_ascii=False)+('\n' if rd('O',f).endswith('\n') else ''))
