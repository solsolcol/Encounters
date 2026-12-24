# quotes.py (PLAN-C): every entry of docs/HISTORY.md that touches a chapter, and Chad's own words in it
import re,sys,json
s=open('/home/user/Encounters/docs/HISTORY.md',encoding='utf-8').read()
E=[]; 
for m in re.finditer(r'(?m)^- \*\*(v[0-9.]+[a-z]?)\b(.*?)(?=^- \*\*v[0-9]|\Z|^## )',s,re.S): E.append((m[1],m[0]))
KEY={'e3c5':r'e3c5|episode 3 chapter 5|kumanthong','e3c4':r'e3c4|episode 3 chapter 4|Yin shop|yinkeeper|towkay','e3c3':r'e3c3|episode 3 chapter 3|ep 3 chp 3|medium','e3c2':r'e3c2|episode 3 chapter 2','e3c1':r'e3c1|episode 3 chapter 1|Krukai|sak yant','e2c5':r'e2c5','e2c4':r'e2c4|cyclist','e2c3':r'e2c3','e2c2':r'e2c2','e2c1':r'e2c1','ch5':r'chapter 5\b|\bch5\b','ch4':r'chapter 4\b|\bch4\b','ch3':r'chapter 3\b|\bch3\b','ch2':r'chapter 2\b|\bch2\b','ch1':r'chapter 1\b|\bch1\b|prologue'}
if len(sys.argv)<2: print(len(E),'entries',E[0][0],E[-1][0]); print({k:sum(1 for v,t in E if re.search(r,t,re.I)) for k,r in KEY.items()}); sys.exit()
k=sys.argv[1]; r=KEY[k]; full=len(sys.argv)>2
for v,t in E:
    if not re.search(r,t,re.I): continue
    q=re.findall(r'"([^"]{12,600})"',t.replace('\n',' '))
    print('\n###',v,'|',re.sub(r'\s+',' ',t)[:260 if not full else 1500]); 
    for x in q[:12]: print('   "'+re.sub(r'\s+',' ',x)[:420]+'"')
