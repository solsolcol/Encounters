# fshots.py <lab> <prefix> <t,t,t...>  the open film photographed at moments of its own clock
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ask import ask
lab,pre,ts=sys.argv[1],sys.argv[2],sys.argv[3]
S=__import__('os').environ['LABHOME']+'/'
for q in ts.split(','):
    n,t=(q.split('=')+[None])[:2] if '=' in q else ('%05.1f'%float(q),q)
    r=ask(lab,'fs',{'t':float(t),'out':S+'lab/%s/pic/%s%s.jpg'%(lab,pre,n)},100); print(n,t,r[:150],flush=True)
