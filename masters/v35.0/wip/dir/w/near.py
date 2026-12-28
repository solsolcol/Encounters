# near.py <plan>: per picture who is nearest and where, on both pages (full frame: 1 is the edge, .75 the bars)
import re,sys
t=open('/tmp/claude-0/s/917798009212/scratchpad/ag/dir/plan/%s.txt'%sys.argv[1]).read(); only=sys.argv[2:] 
for b in re.split(r'\n(?=\d+\. )',t):
    h=b.split('\n')[0]
    if not re.match(r'\d+\. ',h): continue
    if only and h.split('.')[0] not in only: continue
    print(h[:64])
    for m in re.finditer(r'(phone end|phone|desk +end|desk) +lens [^\n]*\n +([^\n]*)',b):
        print('   %-9s'%m[1].replace('  ',' '),' · '.join(re.sub(r' m turned.*','',q) for q in m[2].split(' · ')[:7])[:260])
