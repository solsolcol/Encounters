source /root/env.sh; cd /root/h-body; P=/root/mp/bin/python; rm -rf j10 j10.key.json j10d j10d.key.json; SEED=$1
$P /root/enc/tools/gpu/pairs.py j10 $SEED v/n212/phone v/q2/phone mirror:6.6:0.8:6 mirror:10:0.5:6 knock:0.6:0.8:5 knock:4.6:0.6:5 open:59:0.8:6 open:66:0.8:6 endA:34:0.8:6 endA:40:0.9:6 endA:123.6:0.9:6 endB:36.8:0.9:6 endB:41:0.5:6 endC:60.6:0.9:6 endD:124.2:0.35:5 endD:146.8:0.6:5 endA:183:0.5:5
$P /root/enc/tools/gpu/pairs.py j10d $((SEED+7)) v/n212/desk v/q2/desk mirror:7:0.9:4 mirror:10:0.6:4 endA:37:1.2:4 endA:41:0.8:4 knock:4:0.9:4 endA:125.6:0.6:4
ls j10 j10d | wc -l
