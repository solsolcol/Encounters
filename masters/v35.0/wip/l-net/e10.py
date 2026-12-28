import sys
p=sys.argv[1]+'hsame.mjs'; s=open(p,encoding='utf-8').read()
a="const landed = async () => { const E = window.__enc; for (let i = 0; i < 4000 && E.loads && E.loads().pending; i++) await new Promise(r => rST(r, 10)); };"
assert s.count(a)==1
s=s.replace(a,"/* (the clock stands still while a model or a picture is landing; what lands by the frame, or by a timer, gets its frame all the same) */\n  const landed = async () => { const E = window.__enc; for (let i = 1; i < 6000 && E.loads && E.loads().pending; i++) { await new Promise(r => rST(r, 5)); if (i % 8 === 0) frame(i % 200 === 0 ? 1000 / 60 : 0); } };")
open(p,'w',encoding='utf-8').write(s); print('ok')
