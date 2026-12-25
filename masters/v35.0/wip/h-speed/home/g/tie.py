# tie.py <a.png> <b.png> <out.js> : the points two pictures differ at, asked of the page: which things stand there, and how deep
import sys,json; from PIL import Image; import numpy as np
a,b=[np.asarray(Image.open(p).convert('RGB')).astype(int) for p in sys.argv[1:3]]; d=np.abs(a-b).max(2); ys,xs=np.nonzero(d>4); print(len(xs),'points over 4'); o=np.argsort(-d[ys,xs]); pick=[(int(xs[i]),int(ys[i]),int(d[ys[i],xs[i]])) for i in o[:400:8]]
print('by place:', {f'{x//40*40},{y//40*40}':0 for x,y,_ in pick}.keys().__len__())
js=open('/root/h-speed/g/tie.js').read().replace('/*PTS*/[]',json.dumps(pick)); open(sys.argv[3],'w').write(js)
