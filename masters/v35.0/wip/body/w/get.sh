#!/bin/sh
# get.sh <name> <link id>: a folder fetched home into pic/<name> (whatever folders it was packed under)
cd /tmp/claude-0/s/917798009212/scratchpad/ag/body/pic; mkdir -p $1; curl -sSf -o $1.tar "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/$2.tar" && python3 -I - "$1" <<'PY'
import tarfile,sys,os
n=sys.argv[1]; t=tarfile.open(n+'.tar')
for m in t.getmembers():
    if m.isfile(): open(os.path.join(n,os.path.basename(m.name)),'wb').write(t.extractfile(m).read()); print(m.size, os.path.basename(m.name))
PY
