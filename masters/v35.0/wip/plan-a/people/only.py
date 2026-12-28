# only.py <diff> <file> ...: the parts of a patch that touch these files
import sys,re
t=open(sys.argv[1],encoding='utf-8').read(); want=set(sys.argv[2:]); P=re.split(r'(?m)^(?=diff --git )',t); sys.stdout.write(''.join(p for p in P if p.startswith('diff --git ') and p.split('\n',1)[0].split(' b/')[-1].strip() in want))
