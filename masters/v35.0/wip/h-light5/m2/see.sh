#!/bin/bash
# see.sh <job> <chapter> <list.json> [CHFILE] : both screens side by side, over D (a built dist, else my own); pictures as jpg in <job>/ph and <job>/dk. NOPH=1, NODK=1
source /root/enc/tools/gpu/env.sh > /dev/null 2>&1; J=/root/h-light/see/$1; rm -rf $J; mkdir -p $J; cd ${ROOT:-/root/h-light/enc}; export ENC_DIST=${D:-/root/h-light/enc/dist} CHFILE=$4; [ -z "$4" ] && unset CHFILE
[ -z "$NODK" ] && (DESK=1 node /root/h-light/see.mjs $2 $3 $J/dk > $J/dk.log 2>&1) & [ -z "$NOPH" ] && node /root/h-light/see.mjs $2 $3 $J/ph > $J/ph.log 2>&1; wait
/root/mp/bin/python - $J <<'PY'
import sys,glob,cv2,os
for f in glob.glob(sys.argv[1]+'/*/*.png'): cv2.imwrite(f[:-4]+'.jpg',cv2.imread(f),[cv2.IMWRITE_JPEG_QUALITY,93]); os.unlink(f)
PY
touch $J/done
