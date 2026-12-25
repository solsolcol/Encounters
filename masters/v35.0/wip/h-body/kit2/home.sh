#!/bin/bash
# home.sh <zip name> <folder in s/> ... : those folders' pictures in one zip, ready to be sent home
cd /root/h-body/s; rm -f ../$1.zip; python3 - "$1" "${@:2}" <<'P'
import sys,zipfile,glob,os
z=zipfile.ZipFile('/root/h-body/'+sys.argv[1]+'.zip','w',zipfile.ZIP_STORED); n=0
for d in sys.argv[2:]:
    for f in sorted(glob.glob(d+'/*.jpg')): z.write(f,f); n+=1
z.close(); print(n,'pictures',os.path.getsize('/root/h-body/'+sys.argv[1]+'.zip'))
P
