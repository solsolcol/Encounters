import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("ANY=not [f for f in os.listdir(sys.argv[1]) if f.endswith('.json')]; ","")
rep("A,B=sys.argv[1],sys.argv[2]; OUT=","A,B=sys.argv[1],sys.argv[2]; J=next((os.path.join(r,f) for r,_,F in os.walk(A) for f in sorted(F) if f.endswith('.json')),None); ANY=bool(J) and 'clock' not in json.load(open(J)) and 'key' in json.load(open(J)); OUT=")
open(p,'w',encoding='utf-8').write(s); print('ok')
