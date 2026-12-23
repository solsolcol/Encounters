#!/bin/sh
# rooms3.sh <tag> <look>: both floors' window views and a mirror in the lab under a place's own look -> street/<tag>/
S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad; cd $S; export LABHOME=$S; O=$S/ag/above/pic/$1; mkdir -p $O
python3 q.py above "(()=>{ if(!window.LK0){ window.LK0=f1Look; f1Look=(n)=>window.LK0(window.LKO||n); } window.LKO='$2'; flLast=0; return 'look '+window.LKO; })()" | cut -c1-80
timeout 170 python3 fshots.py above o 43.0,43.4 > /dev/null 2>&1
for v in "a 5.0,1.62,-25.7 40,-8,-25.7 62" "c 7.3,1.62,-25.7 34,-9,50 62" "m 4.6,1.62,-25.2 6.92,1.55,-27.72 50" "g 7.5,1.62,-25.7 14,-30,-25.7 70" "e -5.0,1.62,-84.7 -40,-8,-84.7 62" "h -7.3,1.62,-84.7 -34,-9,-150 62" "k -7.5,1.62,-84.7 -14,-30,-84.7 70" "n 6.9,1.62,-25.7 60,1.6,-25.7 40"; do set -- $v
  timeout 150 python3 view.py above 43.0 "$2" "$3" $4 $O/$1.jpg > /dev/null 2>&1; echo "$1 $(ls -la $O/$1.jpg 2>/dev/null | awk '{print $5}')"
done
python3 q.py above "(()=>{ window.LKO=null; flLast=0; return 'look back'; })()" | cut -c1-60
python3 - "$O" <<'PY'
import sys
from PIL import Image
O=sys.argv[1]+'/'
for name,ns in (('a',('a','c','m','g')),('b',('e','h','k','n'))):
    out=Image.new('RGB',(2560,1440))
    for i,n in enumerate(ns):
        try: out.paste(Image.open(O+n+'.jpg'),((i%2)*1280,(i//2)*720))
        except Exception as e: print(n,e)
    out.save(O+name+'-sheet.jpg',quality=90)
print('sheets made')
PY
echo ROOMS_DONE
