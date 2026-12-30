import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a=s.index("    function van53(X) {"); b=s.index("    function van(on) {"); v=s[a:b]; assert v.count("'street', g)")==3; s=s[:a]+v.replace("'street', g)","null, g)")+s[b:]
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
