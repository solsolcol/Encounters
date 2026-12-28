import json,re
f='masters/v31.0/people/keys.json'; s=open(f,encoding='utf-8').read(); L=json.loads(s)
if not any(r['key']=='p53faces' for r in L):
    s=s.rstrip(); assert s.endswith('}\n]'); s=s[:-2]+',\n {"group": "people", "key": "p53faces", "file": "faces-e5c3.json", "note": "every line\'s face in this chapter: the lips from its own words, what each speaker feels: Desmond, Auntie Lily, Pim, and Master Zavier for the pictures he is seen in (R291); masters/v34.0/faces/chapter.sh e5c3 (notes/e5c3.txt)"}\n]\n'; json.loads(s); open(f,'w',encoding='utf-8').write(s)
f='build.py'; s=open(f,encoding='utf-8').read(); m=re.findall(r"(?m)^    'p53faces': .*\n",s); print(len(m),'rows of p53faces'); 
i=s.index('    # >>> e5c3 keys'); j=s.index('    # <<< e5c3 keys')
for q in m:
    k=s.index(q)
    if not i<k<j: s=s.replace(q,'',1); print('took out the one outside e5c3')
s2=s; open(f,'w',encoding='utf-8').write(s)
f='masters/v31.0/parts/a_head.js'; s=open(f,encoding='utf-8').read(); a="      'p53faces', 'p55zav', 'p55zavh', 'p55zavsk',\n"
if a in s: s=s.replace(a,"      'p55zav', 'p55zavh', 'p55zavsk',\n"); open(f,'w',encoding='utf-8').write(s); print('head: faces go with the table')
