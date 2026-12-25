#!/bin/sh
# up.sh <address number> : the parts that differ from the tip, my scripts, zipped and put at address n (the machine takes it: dn.sh n)
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; cd $W/tree/masters/v33.0/parts; rm -f $W/in.zip; python3 -I - "$W" <<'PY'
import sys,zipfile,os,hashlib,subprocess
W=sys.argv[1]; P=W+'/tree/masters/v33.0/parts/'; z=zipfile.ZipFile(W+'/in.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9); n=0
for f in sorted(os.listdir(P)):
    b=open(P+f,'rb').read(); r=subprocess.run(['git','-C','/home/user/Encounters','show','60228295:masters/v33.0/parts/'+f],capture_output=True)
    if r.returncode or r.stdout!=b: z.writestr('parts/'+f,b); n+=1; print('  ',f,len(b))
for f in ('v.py','n.py'): z.writestr(f,open(W+'/'+f,'rb').read())
z.close()
PY
curl -sS -o /dev/null -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w "put %{http_code}\n" --data-binary @$W/in.zip "$(sed -n ${1}p $W/inup.txt)"; ls -la $W/in.zip | awk '{print $5}'
