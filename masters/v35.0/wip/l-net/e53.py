import sys
p=sys.argv[1]+'/net.mjs'; s=open(p,encoding='utf-8').read()
a="const s = H.find(([i, v]) => v === -2 && !H.some("; assert s.count(a)==1
s=s.replace(a,"const s = H.find(([i, v]) => v === -2 && i + 6 < K.segs[l].n && !H.some("); open(p,'w',encoding='utf-8').write(s); print('ok')
