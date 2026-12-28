# sheet.py <out.jpg> <x0,y0,x1,y1> <folder> [<folder>]: the pictures of one or two folders in time, cut to a box, one row each
import glob,os,sys
from PIL import Image
B=tuple(int(v) for v in sys.argv[2].split(',')); R=[]
for d in sys.argv[3:]: R.append([Image.open(f).convert('RGB').crop(B) for f in sorted(glob.glob(d+'/**/*.jpg',recursive=True))]); print(d,[os.path.basename(f)[-9:-4] for f in sorted(glob.glob(d+'/**/*.jpg',recursive=True))])
w,h=B[2]-B[0],B[3]-B[1]; n=max(len(r) for r in R); s=Image.new('RGB',((w+6)*n,(h+6)*len(R)))
for j,r in enumerate(R):
    for i,p in enumerate(r): s.paste(p,((w+6)*i,(h+6)*j))
s.save(sys.argv[1],quality=88); print(s.size)
