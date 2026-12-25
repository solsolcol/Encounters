#!/bin/sh
# up54.sh <address number> : t.js and lab/ to the machine (there: sh /root/city/e54/dn.sh n -> cut<n>.js, lab/)
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4; python3 -I - "$D" "$1" <<'PY'
import sys,zipfile,glob,os
D,n=sys.argv[1:3]; z=zipfile.ZipFile(D+'/in.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9); z.write(D+'/t.js','cut%s.js'%n); z.write(D+'/links.txt','links.txt')
for f in glob.glob(D+'/lab/*'): z.write(f,'lab/'+os.path.basename(f))
z.close()
PY
curl -sS -o /dev/null -X PUT -H "Content-Type: application/octet-stream" -H "If-None-Match: *" -w "put %{http_code}\n" --data-binary @$D/in.zip "$(sed -n ${1}p $D/inup.txt)"; ls -la $D/in.zip | awk '{print $5}'; rm -f $D/in.zip; sed -n ${1}p $D/links.txt
