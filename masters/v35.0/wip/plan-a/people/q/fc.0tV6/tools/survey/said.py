# said.py (PLAN-C): Chad's own words in the plan docs named: block quotes, and *"..."* in the text
import re,sys
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); print('\n=====',f.split('/')[-1],'|',s.split('\n')[0][:120])
    out=[]
    for m in re.finditer(r'(?m)(^> .*(?:\n>.*)*)',s): t=re.sub(r'\n?>\s?',' ',m[1]).strip(); out.append((m.start(),'> '+re.sub(r'\s+',' ',t)))
    for m in re.finditer(r'\*"(.{10,900}?)"\*',s,re.S): out.append((m.start(),'* '+re.sub(r'\s+',' ',m[1])))
    for m in re.finditer(r'(?m)^\d+\. "(.{10,900}?)"\s*$',s,re.S): out.append((m.start(),'# '+re.sub(r'\s+',' ',m[1])))
    seen=set()
    for _,t in sorted(out):
        k=t[2:80]
        if k in seen: continue
        seen.add(k); print(t[:900])
