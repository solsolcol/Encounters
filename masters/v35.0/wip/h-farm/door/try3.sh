#!/bin/bash
# the three doors' proof: two places; five of the older chapters' ask first, then three of the finale's, then two of a merging desk's: the desk's go in first of all that still wait, then the finale's, then the older. Then forty at once: none lost, never more than two inside
cd "$(dirname "$0")"; export ENC_SEATS=/dev/shm/enc-seats-try CHROME_REAL=$PWD/fake.sh; rm -rf /dev/shm/enc-seats-try; mkdir -p /dev/shm/enc-seats-try /tmp/enc-door/plan-b /tmp/enc-door/h-light /tmp/enc-door/desk-b /tmp/enc-door/x; S0=$PWD/seat.sh
sed 's#/root/seats#/dev/shm/enc-seats-try/n#g; s#/root/release.on#/dev/shm/enc-seats-try/release#g' "$S0" > /dev/shm/enc-seats-try/seat.sh; chmod +x /dev/shm/enc-seats-try/seat.sh; echo 2 > /dev/shm/enc-seats-try/n; X=/dev/shm/enc-seats-try/seat.sh
go() { (cd /tmp/enc-door/$1 && bash -c "$X $2 $3; true $4") & }
for i in 1 2 3; do go plan-b older$i 1.5; done; go x older4 1.5 "node hsame2.mjs e5c2 phase"; go h-light older5byrank 1.5; sleep 0.5; for i in 1 2; do go h-light FINALE$i 1.5; done; go x FINALE3 1.5 "node hsame2.mjs e5c5 open"; sleep 0.5; go desk-b DESK1 1.5; ENC_RANK=0.5 go x DESK2 1.5; wait; awk '{print $2, $3}' $ENC_SEATS/said | grep IN | tr '\n' ',' ; echo
: > $ENC_SEATS/said; for i in $(seq 1 40); do d=plan-b; [ $((i % 3)) = 0 ] && d=h-light; [ $((i % 5)) = 0 ] && d=desk-b; go $d $d$i 0.25; done; wait
python3 - <<P
L=[l.split() for l in open('/dev/shm/enc-seats-try/said')]; n=m=0; order=[]
for t,w,x in L:
    n+=1 if w=='IN' else -1; m=max(m,n)
    if w=='IN': order.append('D' if x.startswith('desk') else 'F' if x.startswith('h-') else 'o')
print('forty at once:', len(order), 'went in,', m, 'inside together at the most; the order:', ''.join(order))
P
rm -rf /dev/shm/enc-seats-try; rmdir /tmp/enc-door/plan-b /tmp/enc-door/h-light /tmp/enc-door/desk-b /tmp/enc-door/x /tmp/enc-door
