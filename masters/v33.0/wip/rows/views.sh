#!/bin/sh
# views.sh <tag> [set]: my views -> ag/rows/<tag>/ and sheets of four
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S; O=$S/ag/rows/$1; mkdir -p $O; N=${LABN:-rows}
[ -z "$2" ] || [ "$2" = a ] && for v in "a -137,1.6,97 -60,6,101 62" "b -119,2.1,96.3 -60,8,104 62" "c -109,3.9,96 -58,9,114 62" "d -88,1.3,95.6 -99,4.5,117.5 50" "e -42,1.2,95.6 -44,4,117.5 45" "f -78,1.6,98 -69,8,117.5 62" "g -104,1.6,104 -92,9.5,89.5 66" "h -110,1.6,99 -118,4,89.5 50"; do set -- $v; timeout 150 python3 view.py $N 43.0 "$2" "$3" $4 $O/$1.jpg > /dev/null 2>&1; echo "$1 $(ls -la $O/$1.jpg 2>/dev/null | awk '{print $5}')"; done
python3 - "$O" <<'PY'
import sys
from PIL import Image
O=sys.argv[1]+'/'
for nm,ns in (('A','abcd'),('B','efgh')):
    try: ims=[Image.open(O+n+'.jpg') for n in ns]
    except Exception as e: print(e); continue
    w,h=ims[0].size; out=Image.new('RGB',(w*2,h*2))
    for i,im in enumerate(ims): out.paste(im,((i%2)*w,(i//2)*h))
    out.save(O+nm+'.jpg',quality=90)
PY
echo VIEWS_DONE
