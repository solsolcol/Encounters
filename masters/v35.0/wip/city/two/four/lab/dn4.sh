#!/bin/sh
# dn4.sh <address number>
cd /root/city/three; for i in 1 2 3 4 5 6; do curl -sSf "$(sed -n ${1}p ../two/in.txt)" -o in.zip && break; sleep 2; done; python3 -I -c "import zipfile; zipfile.ZipFile('in.zip').extractall('.')"; ls -la *.js | awk '{print $5,$9}'
