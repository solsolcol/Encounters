#!/bin/sh
# up4.sh <address number> : the chapter whole of three/parts (assembled HERE, 18 s) and the head's own, with my lab scripts, zipped to address n (there: dn4.sh n -> three/cut<n>.js, three/tip.js)
R=/home/user/Encounters; W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; cd $R; ENC_PARTS=$W/three/parts timeout 100 python3 -I masters/v33.0/assemble.py --out $W/three/t.js 2>&1 | tail -n 1 | cut -c1-200 | sed 's/.*sha1/sha1/'; rm -f $W/in.zip
python3 -I - "$W" "$1" <<'PY'
import sys,zipfile,os,subprocess,glob
W,n=sys.argv[1:3]; z=zipfile.ZipFile(W+'/in.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9); z.write(W+'/three/t.js','cut%s.js'%n); z.writestr('tip.js',subprocess.run(['git','-C','/home/user/Encounters','show','HEAD:src/chapters/e5/e5c5.js'],capture_output=True).stdout)
for f in glob.glob(W+'/three/lab/*'): z.write(f,'lab/'+os.path.basename(f))
z.close()
PY
curl -sS -o /dev/null -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w "put %{http_code}\n" --data-binary @$W/in.zip "$(sed -n ${1}p $W/inup.txt)"; ls -la $W/in.zip | awk '{print $5}'
