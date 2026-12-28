import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a=": m >= 0.5 ? u : v; } } else for"; b=": k === 'read' && (u || v) ? [0, 1].map(i => { const f = i ? 'round' : 'low', q = v ? v[i] : +val(B0[f], x, z), w = u ? u[i] : +val(A0[f], x, z); return q + (w - q) * m; }) : m >= 0.5 ? u : v; } } else for"
assert s.count(a)==1; s=s.replace(a,b); open(p,'w',encoding='utf-8').write(s)
