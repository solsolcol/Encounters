cd /root/da; P="/root/mp/bin/python -I /root/enc/tools/gpu/pairs.py"
# the newest cut of ending C is in the shorter film: put first by its name's order
mkdir -p mcaN mcdaN; ln -sf /root/da/h2/after/endC-100-158.mp4 mcaN/endC-100-158.mp4; ln -sf /root/da/h2/afterd/endC-100-158.mp4 mcdaN/endC-100-158.mp4; for k in endC-0-158 endB-0-182; do ln -sf /root/da/h1/after/$k.mp4 mcaN/$k.mp4; ln -sf /root/da/h1/afterd/$k.mp4 mcdaN/$k.mp4; done
$P /root/da/pe 5127 /root/da/mc /root/da/mcaN endC:21.2:2.2:6 endC:33.8:2.3:6 endC:81:2.9:6 endC:123:3.2:6 endB:22.6:2.3:6 endB:86.8:3.0:6 endB:120.4:2.1:6 endB:167:0.8:6
$P /root/da/pf 7351 /root/da/mcd /root/da/mcdaN endC:21.2:3.6:4 endC:33.8:3.9:4 endC:81:4.9:4 endC:123:5.4:4 endB:22.6:3.9:4 endB:86.8:5.0:4 endB:120.4:3.5:4 endB:167:1.3:4
$P /root/da/pg 9203 /root/da/mcd /root/da/mcda knock:17.6:1.5:4 knockB:0.4:2.0:4 mirror:0.4:2.4:4 mirrorB:4.4:0.9:4 open:8:3:4 open:29.4:3:4 open:46.2:2:4 open:52.6:2:4 open:61:3:4 open:77.3:0.8:4
tar cf pe.tar pe pf pg; bash send.sh pe.tar
