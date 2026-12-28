import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read(); a="smoothstep(0.10, 0.92, q.y + (b - 0.5) * 0.75)"
if s.count(a)!=1: sys.exit('NOT 1: %d'%s.count(a))
s=s.replace(a,"smoothstep(0.52, 1.16, q.y + (b - 0.5) * 0.85)"); open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
