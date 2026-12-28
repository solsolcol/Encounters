# clock.py: every line of the opening: when it begins, how long, who, what
import json,re,subprocess
R='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/'
s=open(R+'masters/v32.0/parts/z_tail.js',encoding='utf-8').read(); i=s.find('OP54 = '); a=s[i:i+1200]
D=json.load(open(R+'masters/v32.0/script/lines.json',encoding='utf-8')) if __import__('os').path.exists(R+'masters/v32.0/script/lines.json') else None
L={r['key']:r for r in (D['lines'] if D else [])}
c=open(R+'src/chapters/e5/e5c4.js',encoding='utf-8').read()
m=re.search(r'SECS = \{(.*?)\};',c,re.S); SECS={k:float(v) for k,v in re.findall(r"(\w+):\s*([0-9.]+)",m[1])} if m else {}
seq=re.findall(r"\['(@?\w+)'(?:,\s*([0-9.]+))?\]|\[([0-9.]+)\]",a[a.find('tl('):a.find(']]);')+2]); print('')
t=1.2; T={}
for n,g,w in seq:
    if w: t+=float(w); continue
    if n.startswith('@'): T[n[1:]]=t; print('%6.2f @%s'%(t,n[1:])); continue
    T[n]=t; d=SECS.get(n,0); tx=L.get(n,{}).get('text') or (re.search(n+r":\s*\[[^\]]*?,\s*(['\"`])(.*?)\1",c) or [0,0,''])[2]
    print('%6.2f %5.2f %-8s %s'%(t,d,n,tx)); t+=d+float(g or 0)
