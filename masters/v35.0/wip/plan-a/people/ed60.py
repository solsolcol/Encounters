# ed60.py: which way a foot points is not known while it is in the air; as it comes flat and is known again, what is laid on it stays what it was (it was held to the old guess: the foot turned under him by forty degrees in one picture)
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="else if (w != null) f.out = d > 0 ? f.out + angTo(f.out, w) * (1 - Math.exp(-d / 0.05)) : w; o.yw = ry + f.out; };"; assert s.count(a)==1
s=s.replace(a,"else if (w != null) { if (d > 0 && !f.sure && !FIRST) { const j = angTo(f.out, w); f.ry += j; f.dy += j; f.out = w; } else f.out = d > 0 ? f.out + angTo(f.out, w) * (1 - Math.exp(-d / 0.05)) : w; } f.sure = w != null; o.yw = ry + f.out; };")
open(p,'w',encoding='utf-8').write(s); print('ed60')
