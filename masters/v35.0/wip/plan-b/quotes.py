# quotes.py <doc...> : every italic quotation of his in a record, one a line
import re,sys
seen=set()
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); s=re.sub(r'\n> ?','\n',s)
    for m in re.finditer(r'\*"((?:[^"]|\n){12,900}?)"\*',s):
        q=re.sub(r'\s+',' ',m[1]).strip(); k=q[:60].lower()
        if k in seen: continue
        seen.add(k); print(f.split('/')[-1][:14],'|',q[:230])
