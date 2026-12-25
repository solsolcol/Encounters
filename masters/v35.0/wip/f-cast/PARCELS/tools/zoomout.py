# zoomout.py <zoom's text> <out folder> : its pictures, brightened as an eye sees them (the target holds straight light)
import base64, sys, re, os, numpy as np, cv2
t,out=sys.argv[1:3]; os.makedirs(out,exist_ok=True); at=''; nm=''
for l in open(t,encoding='utf-8',errors='replace'):
    m=re.match(r'\s*\d+s (\S.*?\d+\.\d+) ',l)
    if m: at=re.sub(r'[^A-Za-z0-9.]+','-',m.group(1).strip())
    if l.startswith('PARTS'): print(at,l.strip()[:700])
    if ' | ' in l and not l.startswith('PIC'): nm=re.sub(r'[^A-Za-z0-9.]+','-',l.split(' | ')[0].strip()); W=int(re.search(r'\| (\d+)',l).group(1)) if re.search(r'\| (\d+)\s*$',l) else 720
    if l.startswith('PIC '):
        a=np.frombuffer(base64.b64decode(l[4:].strip()),np.uint8).reshape(W,W,4)[::-1][...,:3].astype(np.float32)/255; k=np.percentile(a.max(2),98); b=np.clip(a/max(k,1e-3)*0.86,0,1)**(1/1.9); cv2.imwrite(f'{out}/{at}_{nm}.jpg',(b[...,::-1]*255).astype(np.uint8),[1,94]); print(f'{out}/{at}_{nm}.jpg')
