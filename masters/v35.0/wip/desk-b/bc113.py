# H-SPEED's seam is the hundred-and-thirteenth (111 is filmLife, 112 ctx.lib.people)
import sys,re
R=sys.argv[1]
for p,want in (('docs/SEAMS.md','`render.frontFirst`'),('src/main.js','frontFirst'),('fixturetest.mjs','frontFirst')):
    s=open(R+p,encoding='utf-8').read(); n=0; out=[]
    L=s.split('\n')
    for i,l in enumerate(L):
        if re.search('hundred-and-eleventh',l,re.I) and any(want in x for x in L[max(0,i-3):i+6]) and 'filmLife' not in l:
            l=re.sub('hundred-and-eleventh','hundred-and-thirteenth',l); l=re.sub('HUNDRED-AND-ELEVENTH','HUNDRED-AND-THIRTEENTH',l); n+=1
        out.append(l)
    print(p,n,'place'); assert n==1,(p,n); open(R+p,'w',encoding='utf-8').write('\n'.join(out))
