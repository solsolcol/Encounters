import re,glob,hashlib,os,sys,collections
R='/home/user/Encounters/src/chapters/'
fs=[R+'ch%d.js'%i for i in range(1,6)]+sorted(glob.glob(R+'e*/*.js'))
def funcs(s):
    out={}
    for m in re.finditer(r'^(\s*)(?:async )?function (\w+)\s*\(',s,re.M):
        ind=m.group(1).lstrip('\n'); i=m.start()+len(m.group(0))-1
        # find body braces, skipping strings roughly
        d=0;j=i;started=False;n=len(s);q=None
        while j<n:
            c=s[j]
            if q:
                if c=='\\': j+=2; continue
                if c==q: q=None
            elif c in '\'"`': q=c
            elif c=='/' and s[j+1:j+2]=='/':
                j=s.find('\n',j); 
                if j<0: break
                continue
            elif c=='/' and s[j+1:j+2]=='*':
                j=s.find('*/',j)+1
            elif c=='{': d+=1; started=True
            elif c=='}':
                d-=1
                if started and d==0: break
            j+=1
        body=s[m.start():j+1]
        out.setdefault(m.group(2),(len(body),hashlib.sha1(re.sub(r'\s+',' ',re.sub(r'//[^\n]*','',body)).encode()).hexdigest()[:7],s.count('\n',0,m.start())+1))
    return out
D={os.path.basename(f)[:-3]:funcs(open(f,encoding='utf-8').read()) for f in fs}
import json; json.dump(D,open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/fn.json','w'))
keys=list(D)
cnt=collections.Counter(n for k in D for n in D[k])
print({k:len(D[k]) for k in D})
common=[n for n,c in cnt.most_common() if c>=6]
print(len(common))
for n in common:
    v=collections.OrderedDict()
    for k in keys:
        if n in D[k]: v.setdefault(D[k][n][1],[]).append(k)
    print(n,cnt[n],'versions',len(v),'|',' / '.join(','.join(x) for x in v.values())[:230])
