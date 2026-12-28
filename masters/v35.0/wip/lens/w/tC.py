import re,json
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/masters/v32.0/'
s=open(A+'parts/y_endings.js',encoding='utf-8').read(); import sys; K=(sys.argv+['C'])[1]; i=s.index("    %s: (() => { const T = tl("%K); q=s[i:s.index('T.end',i)]; a=q[q.index('tl('):]
L=json.load(open(A+'script/lines.json')); rows=L['lines'] if isinstance(L,dict) else L; SE={r['key']:(r.get('secs') or 2.5) for r in rows}
t=float(re.match(r'tl\(([\d.]+)',a).group(1)); T={}
for m in re.finditer(r"\[(?:'([^']+)'(?:, *([\d.]+))?|([\d.]+))\]",a):
    k,g,n=m.groups()
    if n: t+=float(n); continue
    T[k.lstrip('@')]=round(t,2)
    if not k.startswith('@'): t+=SE[k]+float(g or 0)
print('  '.join('%s %.2f'%(k,v) for k,v in T.items())); print('END',round(t,2))
