# first.mjs: when the press comes on he goes on looking at the order's mark, as anybody does, before he presses (it had pressed with his eyes still on the way ahead: the prompt had come on for a tenth of a second as the thing went by the corner of a wide page)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="if (P.desk) await P.keys.up('w'); else await P.up(5); await P.go(0.1); b = await rack(P); }"
assert s.count(a)==1
s=s.replace(a,"if (P.desk) await P.keys.up('w'); else await P.up(5); await P.go(0.1); b = await rack(P); if (!b.on || b.seen < 25) { const was = b.seen; for (let i = 0; i < 10; i++) { await face(); await P.go(0.1); b = await rack(P); if (b.on && b.seen >= 25) break; } console.log('    ' + pg.padEnd(10), 'it came on with', was, '% of the rack in the picture; he turns to its mark'); } }")
open(p,'w',encoding='utf-8').write(s); print('ok')
