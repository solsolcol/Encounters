#!/bin/bash
# mk.sh <chapter>: base parts + mine, put together: <ch>/mine.js (and <ch>/base.js stands as it is)
AS=/root/lcam/as-$1; [ -d $AS ] || AS=/home/user/Encounters; cd $AS; C=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-cam/ch/$1; rm -rf $C/parts; cp -r $C/base $C/parts; python3 $C/mine.py $C/parts || exit 1
timeout 100 python3 -I tools/assemble.py --chapter $1 --parts $C/parts --out $C/mine.js 2>&1 | cut -c1-300 | tail -2; [ -f $C/order.diff ] && (cd $C && patch -s mine.js order.diff && echo "order laid"); [ -f $C/order.diff ] || [ ! -f $C/edits.py ] || python3 - $C <<'E'
import sys
C=sys.argv[1]; ns={}; exec(open(C+'/edits.py').read(),ns); s=open(C+'/mine.js',encoding='utf-8').read()
for q,a,b in ns['E']: assert s.count(a)==1; s=s.replace(a,b)
open(C+'/mine.js','w',encoding='utf-8').write(s)
E
ls -la $C/mine.js | awk '{print $5}'
