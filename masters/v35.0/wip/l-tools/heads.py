# heads.py <file> : the headings a hand-written chapter carries (a comment of dashes or equals at two or four spaces), each with its size to the next and its title; and the first line of each large function that no heading stands over
import sys,re
L=open(sys.argv[1],encoding='utf-8').read().split('\n'); H=[]
for i,l in enumerate(L):
    m=re.match(r'^( {2}| {4})(/\*|//) *[-=]{3,}(.*)$',l)
    if m:
        t=re.sub(r'[-=]{2,}','',m.group(3)).replace('*/','').strip()
        if not t:
            n=L[i+1].strip() if i+1<len(L) else ''; t=re.sub(r'^/\*|\*/$|[-=]{3,}','',n).strip()
            if H and i-H[-1][0]<=2 and not re.sub(r'[-=]{2,}','',m.group(3)).replace('*/','').strip(): 
                continue
        H.append((i,len(m.group(1)),t))
    elif re.match(r'^  (function |const [A-Z]\w* = \{|window\.__CHAPTERS__|\S+\.push\(\{|register)',l): H.append((i,2,'# '+l.strip()[:60]))
H.append((len(L),0,''))
o=[]
for (a,ind,t),(b,_,_) in zip(H,H[1:]): o.append('%d+%d %s%s'%(a+1,b-a,'' if ind==2 else '·',t[:58]))
print(' | '.join(o))
