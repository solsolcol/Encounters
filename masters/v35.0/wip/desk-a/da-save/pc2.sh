cd /root/da; P="/root/mp/bin/python -I /root/enc/tools/gpu/pairs.py"
$P /root/da/ph 6421 /root/da/mc /root/da/h2/after endC:106.4:2.9:6 endC:123:3.2:6 endC:144.9:2.1:6
$P /root/da/pi 8837 /root/da/mcd /root/da/h2/afterd endC:106.4:4.8:4 endC:123:5.4:4 endC:144.9:3.4:4
tar cf ph.tar ph pi; bash send.sh ph.tar
