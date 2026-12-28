# takedir3.py: the hotel director's own marks, looks and `to` of his trial copy, laid in mine word for word (what is mine alone stays: his breath, the chant on his lips, his skin's sheet)
import sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/try/masters/v31.0/parts/c_zzahim.js'; M=sys.argv[1]+'/masters/v31.0/parts/c_zzahim.js'; a=open(D,encoding='utf-8').read(); b=open(M,encoding='utf-8').read()
def block(s,head):
    i=s.index(head); j=s.index('{',i); d=0
    for k in range(j,len(s)):
        if s[k]=='{': d+=1
        elif s[k]=='}':
            d-=1
            if d==0: return i,k+1
for h in ('marks: {','looks: {','to: {'):
    x,y=block(a,h),block(b,h); same=a[x[0]:x[1]]==b[y[0]:y[1]]; b=b[:y[0]]+a[x[0]:x[1]]+b[y[1]:]; print(h,'same' if same else 'taken')
open(M,'w',encoding='utf-8').write(b)
