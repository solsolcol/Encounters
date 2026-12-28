# takedir.py: the opening's marks and looks (and deeds, where he has written some) of the director's own copy, laid in mine word for word
import re,sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/c_zzahim.js'; M=sys.argv[1]+'/masters/v32.0/parts/c_zzahim.js'; a=open(D,encoding='utf-8').read(); b=open(M,encoding='utf-8').read()
def span(s,head,at=0):
    i=s.index(head,at); j=s.index('[',i); d=0
    for k in range(j,len(s)):
        if s[k]=='[': d+=1
        elif s[k]==']':
            d-=1
            if d==0: return i,k+1
for block in ('marks: {','looks: {','deeds: {'):
    ia,ib=a.index(block),b.index(block); x=span(a,'open: (T) =>',ia); y=span(b,'open: (T) =>',ib); same=a[x[0]:x[1]]==b[y[0]:y[1]]; b=b[:y[0]]+a[x[0]:x[1]]+b[y[1]:]; print(block,'same' if same else 'taken')
ca=a[a.index('/* THE SUPPER: HE BEGINS'):]; ca=ca[:ca.index('*/')+2]; i=b.index('/* THE SUPPER: HE BEGINS'); j=b.index('*/',i)+2; b=b[:i]+ca+b[j:]
open(M,'w',encoding='utf-8').write(b)
