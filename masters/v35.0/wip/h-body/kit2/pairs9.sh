source /root/env.sh; cd /root/h-body; P=/root/mp/bin/python; rm -rf j9 j9.key.json j9d j9d.key.json; SEED=$1
$P /root/enc/tools/gpu/pairs.py j9 $SEED v/b209/phone v/p8/phone open:48.4:0.35:6 open:59.6:0.5:5 open:65:0.5:6 open:78.2:0.35:6 open:81.4:0.3:6 open:83.6:0.3:6 open:87:0.5:5 knock:3.8:0.5:5 knock:14:0.8:6 mirror:0.7:0.4:6 mirrorB:4.2:0.4:5 endA:155:1.4:6 endA:181.3:0.3:7 endB:13.4:0.5:6 endB:40.4:0.5:5 endB:94.4:0.5:5 endC:19.8:0.55:6 endD:111.4:0.6:6 endD:129.3:0.4:7 endD:152.4:0.5:5 endD:170.6:0.6:6 open:14:1.1:5
$P /root/enc/tools/gpu/pairs.py j9d $((SEED+7)) v/b209/desk v/p8/desk open:47.2:0.7:4 open:62:0.8:4 open:70:0.8:4 open:81:0.8:4 open:86:0.8:4 knock:3.8:0.7:4 mirror:0.7:0.7:4 endA:181.3:0.6:4 endD:111.4:1:4 endD:152.4:0.8:4 endD:167.2:0.45:5
ls j9 j9d | wc -l
