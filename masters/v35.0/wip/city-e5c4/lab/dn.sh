#!/bin/sh
# dn.sh <address number> : (needs links.txt, which the first one brings)
cd /root/city/e54; for i in 1 2 3 4 5 6; do curl -sSf "$(sed -n ${1}p links.txt)" -o in.zip && break; sleep 2; done; python3 -I -c "import zipfile; zipfile.ZipFile('in.zip').extractall('.')"; rm -f in.zip; ls -la cut$1.js | awk '{print $5,$9}'
