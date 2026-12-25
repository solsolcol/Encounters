# fixmeet.py <file> : the one place where two makers' lines are known to meet: ending B, her hold at the door (H-BODY's +0.48 stays) and her way to face there under it (H-LENS-BC's stays). Anything else: refused
import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); C=re.findall(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',s,re.S)
if len(C)!=1: sys.exit(1)
a,b=[x.split('\n')[:-1] for x in C[0]]
if len(a)!=2 or len(b)!=2 or 'C.hold55' not in a[0] or '+ 0.48' not in a[0] or 'C.hold55' not in b[0] or a[0].replace('+ 0.48','+ 0.40')!=b[0]: sys.exit(1)
s=re.sub(r'<<<<<<< [^\n]*\n.*?>>>>>>> [^\n]*\n',lambda m:a[0]+'\n'+b[1]+'\n',s,flags=re.S); open(p,'w',encoding='utf-8').write(s); print('known meeting: both kept')
