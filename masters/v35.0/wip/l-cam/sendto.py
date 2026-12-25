# sendto.py <remote folder> <file> ... : prints a shell command that lays these files on the rented machine (small text files only)
import sys,base64,zlib,os
R=sys.argv[1]; out=['mkdir -p '+R]
for f in sys.argv[2:]:
    b=base64.b64encode(zlib.compress(open(f,'rb').read(),9)).decode(); n=os.path.basename(f)
    out.append("python3 -c \"import base64,zlib;open('%s/%s','wb').write(zlib.decompress(base64.b64decode('%s')))\""%(R,n,b))
print(' && '.join(out))
