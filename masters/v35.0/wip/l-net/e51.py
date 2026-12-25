import sys
p=sys.argv[1]+'/step.mjs'; s=open(p,encoding='utf-8').read()
a="async function go(ms = BEAT) { await landed(); SOFT = false; await P.step(ms, 1); }"; assert s.count(a)==1
s=s.replace(a,"async function go(ms = BEAT) { await landed(); SOFT = false; if (FIRSTS && ms === BEAT) for (let k = 0; k < 3; k++) await P.step(ms / 3, 1); else await P.step(ms, 1); }"); open(p,'w',encoding='utf-8').write(s); print('ok')
