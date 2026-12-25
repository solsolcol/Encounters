# put.py <address number> <file> [file ...] : files to the machine through my own address n; prints the plain link
import sys,re,subprocess,tempfile,os
H='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/'
n=int(sys.argv[1]); link=open(H+'links.txt').read().split('\n')[n-1]; i=re.search(r'([0-9a-f-]{36})\.tar',link)[1]
got=None
for F in open(H+'recs.txt').read().split():
    if m: got=m[0]
with tempfile.TemporaryDirectory() as d:
    subprocess.run(['tar','czf',d+'/t','-C',H]+sys.argv[2:],check=True); c=subprocess.run(['curl','-sS','-X','PUT','-H','Content-Type: application/octet-stream','-H','If-None-Match: *','-w','%{http_code}','--data-binary','@'+d+'/t',got],capture_output=True,text=True).stdout
print(c[-3:],link)
