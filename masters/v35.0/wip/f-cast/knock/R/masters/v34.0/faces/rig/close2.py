import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from close import *; from expr import EXPR
r=Full(sys.argv[1]); print('low line',{a:b[2] for a,b in r.lowline.items()},'ball',{a:round(b[1],3) for a,b in r.ball.items()})
for n in sys.argv[2].split(','): closeups(r,EXPR[n],'c-%s-%s'%(sys.argv[1],n))
