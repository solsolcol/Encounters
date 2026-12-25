# gaitread.py : the walks' measures (gaits.mjs's words) into a table: who, take, step / push / time on the ground, uneven left against right in %
import re,sys
s=open(sys.argv[1],errors='replace').read(); R=[]
for m in re.finditer(r'== (\S+) (\S+) [\d.]+s \|(.*?)(?=\n?== |\Z)',s,re.S):
    b=m[3]; u=re.findall(r'uneven (\d+) %',b); lr=re.findall(r'L\s+([\d.]+)\s+R\s+([\d.]+)',b)
    R.append((m[1],m[2],[int(x) for x in u[:3]],lr[:3]))
print(len(R),'takes')
for k,t,u,lr in sorted(R,key=lambda r:(r[1],r[0])): print('%-12s %-32s %s   %s'%(k,t,' / '.join('%2d'%x for x in u),' '.join('%s|%s'%x for x in lr)))
