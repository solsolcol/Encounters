# w7/cards.py <folder>: each save's card in one line: what a player sees change as it goes
import sys,glob,re
D=sys.argv[1]
for f in sorted(glob.glob(D+'/card__*.txt')):
    if 'machine' in f: continue
    cur=None; R=[]
    for l in open(f,errors='replace'):
        m=re.match(r'\s*\d+s NOT (\S+) (.*?) \((\d+)\): (.*)',l.rstrip())
        if m: cur=[m[1],m[2],int(m[3]),[m[4]]]; R.append(cur); continue
        if re.match(r'\s*\d+s ',l): cur=None; 
        m=re.match(r'\s*\d+s (\S+): (\d+) of (\d+) saves',l)
        if m: R.append([m[1],'TOTAL',0,[f'{m[2]} of {m[3]} one picture']]); continue
        if cur and l.startswith('        '): cur[3].append(l.strip())
    for k,p,n,W in R:
        big=[w for w in W if re.match(r'HE |HIS |TURNED|A HAND|his hand|standing|lying|\d+ of',w)]
        light=sum(1 for w in W if re.match(r'(lamp|fog|sky|tone|exposure|what it)',w)); rest=[w for w in W if w not in big and not re.match(r'(lamp|fog|sky|tone|exposure|what it|at the scene|and \d+ more)',w)]
        print(f"{k:5} {p:16} {n:3}  {' · '.join(big)}{'  LIGHT' if light else ''}{'  '+rest[0][:90] if rest and not big and not light else ''}{f'  ({len(rest)}+ things)' if rest and (big or light) else ''}")
