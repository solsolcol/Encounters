import re,sys
t=open('/tmp/claude-0/s/917798009212/scratchpad/ag/dir/plan/%s.txt'%sys.argv[1]).read()
for b in re.split(r'\n(?=\d+\. )',t):
    if '!' not in b: continue
    L=b.split('\n'); print(L[0][:90]); k=''
    for l in L[1:]:
        m=re.match(r'  (phone end|phone|desk +end|desk) +lens (.*)',l)
        if m: k=m[1]+' lens '+m[2][:60]
        elif '!' in l: print('    ',k,'|',l.strip()[:110])
