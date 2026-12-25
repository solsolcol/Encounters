# lidmeas.py : the lid's middle against the skin a finger above it and at the cheekbone, live and new, in the pictures main has
from PIL import Image
import numpy as np
P={'A phone':('A-phone-%s.jpg',(379,746),(384,727),(452,772)),'A desk':('A-desk-%s.jpg',(1108,436),(1113,416),(1180,462)),'B phone':('B-phone-%s.jpg',(378,711),(384,668),(300,800)),'B desk':('B-desk-%s.jpg',(676,489),(682,447),(600,570)),'D desk':('D-desk-%s.jpg',(1218,414),(1222,392),(1250,462)),'D phone':('D-phone-%s.jpg',(497,612),(500,590),(530,662))}
for n,(f,*pts) in P.items():
    for w in ('live','new'):
        m=np.asarray(Image.open(f%w).convert('RGB')).astype(float); q=[m[y-3:y+4,x-4:x+5].mean((0,1)) for x,y in pts]; L=[v@np.array([.2126,.7152,.0722]) for v in q]
        # the darkest thin line round the lid: along its upper rim, how far under its two sides
        print(n,w,'lid %.0f above %.0f cheek %.0f | lid/above %.2f lid/cheek %.2f | red over green: lid %.2f above %.2f cheek %.2f'%(*L,L[0]/L[1],L[0]/L[2],*[v[0]/v[1] for v in q]))
