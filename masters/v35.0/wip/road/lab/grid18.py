"""grid18.py <folder> <screen p|d> <sets, by commas> <out.jpg> <width> <moment> ... : a row a moment, a column a set; the black bars cut off"""
import sys; from PIL import Image
D,k,S,O,W=sys.argv[1],sys.argv[2],sys.argv[3].split(','),sys.argv[4],int(sys.argv[5]); a,b=(.107,.893) if k=='p' else (.055,.945); rows=[]
for m in sys.argv[6:]:
    r=[]
    for s in S:
        q=Image.open(f'{D}/{m}@{s}.{k}.jpg').convert('RGB'); w,h=q.size; q=q.crop((0,int(h*a),w,int(h*b))); r.append(q.resize((W,int(q.size[1]*W/w)),Image.LANCZOS))
    x=Image.new('RGB',(len(r)*(W+4),r[0].size[1]+4)); [x.paste(q,(i*(W+4),0)) for i,q in enumerate(r)]; rows.append(x)
o=Image.new('RGB',(rows[0].size[0],sum(r.size[1] for r in rows))); y=0
for r in rows: o.paste(r,(0,y)); y+=r.size[1]
o.save(O,quality=92); print(O,o.size)
