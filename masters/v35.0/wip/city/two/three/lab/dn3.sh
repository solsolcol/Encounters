#!/bin/sh
# dn3.sh <address number> : three/parts' changes from home over the base's parts (base.txt), a cut of the chapter (cut3-<n>.js), my lab scripts in /root/city/three/lab
mkdir -p /root/city/three; cd /root/city/three; for i in 1 2 3 4 5 6; do curl -sSf "$(sed -n ${1}p ../two/in.txt)" -o in.zip && break; sleep 2; done
rm -rf /root/city/three/parts /root/city/three/lab /root/city/three/masters; python3 -I -c "import zipfile; zipfile.ZipFile('in.zip').extractall('.')"; B=$(cat base.txt); mkdir -p parts
git -C /root/city/enc archive $B masters/v33.0 | tar x -C /root/city/three; cp parts/*.js masters/v33.0/parts/ 2>/dev/null
. /root/env.sh; cd /root/city/enc && ENC_PARTS=/root/city/three/masters/v33.0/parts python3 /root/city/three/masters/v33.0/assemble.py --out /root/city/three/cut$1.js 2>&1 | tail -n 4 | cut -c1-300
