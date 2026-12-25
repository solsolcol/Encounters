# progcmp.py A.json B.json : two builds' drawing programs (progtext.mjs) held against each other by three's whole name for each, and the text each was made of (24 Dec 2026)
import json,sys
A=json.load(open(sys.argv[1])); B=json.load(open(sys.argv[2])); a={q[0]:q for q in A}; b={q[0]:q for q in B}
print('A',len(A),'(%d names)'%len(a),'B',len(B),'(%d names)'%len(b),'in both',len(set(a)&set(b)),'only in A',len(set(a)-set(b)),'only in B',len(set(b)-set(a)))
d=[k for k in set(a)&set(b) if a[k][1]!=b[k][1]]; print('THE SAME NAME, ANOTHER TEXT:',len(d)); [print('  ',a[k][2],a[k][4][-90:]) for k in d[:20]]
for n,x,y in (('only in A',a,b),('only in B',b,a)): [print('  ',n,x[k][2],'used',x[k][3],x[k][4][-110:]) for k in list(set(x)-set(y))[:12]]
sys.exit(1 if d else 0)
