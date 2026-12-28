#!/bin/bash
cd /root/plan-b; mkdir -p log st; [ -d enc ] || cp -al /root/enc enc; rm -rf enc/farm-with; cp -r with enc/farm-with
cat > list1 <<'E'
e4c4 head head-j-e4c4r2-1.json phone
e4c4 head head-j-e4c4r2-2.json phone
e4c4 lightT j-e4c4r2-1.json phone
e4c4 lightT j-e4c4r2-2.json phone
e4c4 head head-j-e4c4r2-1.json desk
e4c4 lightT j-e4c4r2-1.json desk
e4c4 head head-j-e4c4r2-2.json desk
e4c4 lightT j-e4c4r2-2.json desk
e5c3 head p-e5c3.json phone
e5c3 final p-e5c3.json phone
e5c3 head p-e5c3.json desk
e5c3 final p-e5c3.json desk
e4c5 head p-e4c5.json phone
e4c5 final p-e4c5.json phone
e4c5 head p-e4c5.json desk
e4c5 final p-e4c5.json desk
e4c1 head p-e4c1.json phone
e4c1 final p-e4c1.json phone
e4c1 head p-e4c1.json desk
e4c1 final p-e4c1.json desk
e5c1 head p-e5c1.json phone
e5c1 final p-e5c1.json phone
e5c1 head p-e5c1.json desk
e5c1 final p-e5c1.json desk
e5c2 head p-e5c2.json phone
e5c2 face p-e5c2.json phone
e5c2 head p-e5c2.json desk
e5c2 face p-e5c2.json desk
e4c3 head p-e4c3.json phone
e4c3 final p-e4c3.json phone
e4c3 head p-e4c3.json desk
e4c3 final p-e4c3.json desk
E
xargs -P ${1:-5} -L 1 bash /root/plan-b/enc/farm-with/pic.sh < list1; echo ALL_DONE > log/run1.done
