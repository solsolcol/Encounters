# cover.py : every message of his on record for a chapter (its plan's section 0) that my section does not name yet
import re,sys
D='/home/user/Encounters/docs/'; P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/txt/'
PLAN={'e5c4':'V32.0-E5C4-PLAN.md','e5c3':'V31.0-E5C3-PLAN.md','e5c2':'V30.0-E5C2-PLAN.md','e5c1':'V29.0-E5C1-PLAN.md','e4c5':'V28.0-E4C5-PLAN.md','e4c4':'V27.0-E4C4-PLAN.md'}
for ch in sys.argv[1:]:
    T=open(P+ch+'.md',encoding='utf-8').read(); C=set()
    for m in re.finditer(r'R(\d+)(?:\s*(?:to|-)\s*R(\d+))?',T):
        a=int(m[1]); b=int(m[2]) if m[2] else a
        if m[2] and b>=a and b-a<60: C.update(range(a,b+1))
        else: C.add(a)
    for l in open(D+PLAN[ch],encoding='utf-8'):
        m=re.match(r'\| \*{0,2}R(\d+)\*{0,2} \| (.*)',l)
        if m and int(m[1]) not in C: print(ch,'R'+m[1],m[2][:int(sys.argv[0] and 330)].replace('<br>',' '))
