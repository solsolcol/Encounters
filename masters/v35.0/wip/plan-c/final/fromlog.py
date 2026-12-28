# a file sent home as base64 in a tool's answer, read back out of my own transcript (its sum told on the other side)
import re,sys,base64,hashlib
s=open(sys.argv[1],encoding='utf-8',errors='replace').read(); m=re.findall(re.escape(sys.argv[2])+r'[A-Za-z0-9+/=]+',s); b=max(m,key=len); print(len(b),hashlib.sha1(b.encode()).hexdigest()); open(sys.argv[3],'wb').write(base64.b64decode(b))
