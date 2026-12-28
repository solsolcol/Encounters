#!/bin/bash
# sendall.sh <step name> <address n> : the files a step changes against the tip, in one parcel (never his body's files), up by r<n>; laid there by layall.py
cd "$(dirname "$0")"; R=/home/user/Encounters; H=$(cat base.txt); T=$(cat steps/$1.tree); G() { GIT_DIR=$R/.git GIT_OBJECT_DIRECTORY=$PWD/obj GIT_ALTERNATE_OBJECT_DIRECTORIES=$R/.git/objects git "$@"; }
L=$(G diff --name-only --diff-filter=ACM $H $T | grep -v "^docs/\|p55zav"); echo $L; G archive $T $L > all.tar; printf 'import sys,subprocess\nsubprocess.check_call(["tar","xf","/root/da/k2/all.tar","-C",sys.argv[1]]); print("laid")\n' > up2/layall.py; gzip -f all.tar; ls -la all.tar.gz | awk '{print $5}'; python3 -I put.py $2 all.tar.gz; rm -f all.tar.gz
