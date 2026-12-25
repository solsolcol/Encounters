#!/bin/sh
# up3.sh <address number> : the parts of three/parts that differ from three/base.txt's commit, the base's name, my lists, zipped to address n (there: dn3.sh n)
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; rm -f $W/in.zip; python3 -I - "$W" <<'PY'
import sys,zipfile,os,subprocess,glob
W=sys.argv[1]; P=W+'/three/parts/'; B=open(W+'/three/base.txt').read().strip(); z=zipfile.ZipFile(W+'/in.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9)
for f in sorted(os.listdir(P)):
    b=open(P+f,'rb').read(); r=subprocess.run(['git','-C','/home/user/Encounters','show',B+':masters/v33.0/parts/'+f],capture_output=True)
    if r.returncode or r.stdout!=b: z.writestr('parts/'+f,b); print('  ',f,len(b))
z.writestr('base.txt',B)
for f in glob.glob(W+'/three/lab/*'): z.write(f,'lab/'+os.path.basename(f))
z.close()
PY
curl -sS -o /dev/null -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w "put %{http_code}\n" --data-binary @$W/in.zip "$(sed -n ${1}p $W/inup.txt)"; ls -la $W/in.zip | awk '{print $5}'
