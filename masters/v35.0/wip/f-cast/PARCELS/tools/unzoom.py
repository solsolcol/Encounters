# unzoom.py <words.txt.gz> <out folder> [whole,face,lips,eyes] : the pictures in a run's words
import base64, sys, re, os, gzip, numpy as np, cv2
t,out=sys.argv[1:3]; want=(sys.argv[3] if len(sys.argv)>3 else 'whole,face,lips').split(','); os.makedirs(out,exist_ok=True); at=nm=''; W=720; n=0
for l in gzip.open(t,'rt',errors='replace'):
    m=re.match(r'\s*\d+s (\S.*?\d+\.\d+) ',l)
    if m: at=re.sub(r'[^A-Za-z0-9.]+','-',m.group(1).strip())
    if ' | ' in l and l[:3] not in ('PIC','SHO','NUM'):
        nm=re.sub(r'[^A-Za-z0-9.]+','-',l.split(' | ')[0].strip()); q=re.search(r'\| (\d+)\s*$',l); W=int(q[1]) if q else W
    if l.startswith('PIC ') and nm in want:
        a=np.frombuffer(base64.b64decode(l[4:].strip()),np.uint8).reshape(W,W,4)[::-1][...,:3].astype(np.float32)/255; k=np.percentile(a.max(2),98); b=np.clip(a/max(k,1e-3)*0.86,0,1)**(1/1.9); cv2.imwrite(f'{out}/{at}_{nm}.jpg',(b[...,::-1]*255).astype(np.uint8),[1,94]); n+=1
    if l.startswith('SHOT ') and 'whole' in want: open(f'{out}/{at}_whole.png','wb').write(base64.b64decode(l[5:].strip())); n+=1
print(n,'pictures')
