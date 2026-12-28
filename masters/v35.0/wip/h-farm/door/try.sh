#!/bin/bash
# the door's proof: two places; six of the older chapters' ask first, then three of the finale's half a second later; the finale's go in before every older one that still waits. Then thirty at once: none lost, never more than two inside
cd "$(dirname "$0")"; export ENC_SEATS=/dev/shm/enc-seats-try CHROME_REAL=$PWD/fake.sh; rm -rf /dev/shm/enc-seats-try; mkdir -p /dev/shm/enc-seats-try /tmp/enc-door/plan-b /tmp/enc-door/h-light; chmod +x fake.sh; S0=$PWD/seat.sh
[ -f /root/seats ] && { echo "a /root/seats here: not run"; exit 1; }; sed 's#/root/seats#/dev/shm/enc-seats-try/n#g; s#/root/release.on#/dev/shm/enc-seats-try/release#g' "$S0" > /dev/shm/enc-seats-try/seat.sh; chmod +x /dev/shm/enc-seats-try/seat.sh; echo 2 > /dev/shm/enc-seats-try/n; X=/dev/shm/enc-seats-try/seat.sh
for i in 1 2 3 4 5 6; do (cd /tmp/enc-door/plan-b && bash -c "$X older$i 1.5; true") & done; sleep 0.5; for i in 1 2 3; do (cd /tmp/enc-door/h-light && bash -c "$X FINALE$i 1.5; true") & done; wait; awk '{print $2, $3}' $ENC_SEATS/said | tr '\n' ',' ; echo
: > $ENC_SEATS/said; for i in $(seq 1 30); do d=plan-b; [ $((i % 3)) = 0 ] && d=h-light; (cd /tmp/enc-door/$d && bash -c "$X $d$i 0.3; true") & done; wait
python3 - <<P
L=[l.split() for l in open('/dev/shm/enc-seats-try/said')]; n=m=0; order=[]
for t,w,x in L:
    n+=1 if w=='IN' else -1; m=max(m,n)
    if w=='IN': order.append('F' if x.startswith('h-') else 'o')
print('thirty at once:', len(order), 'went in,', m, 'inside together at the most; the order:', ''.join(order))
P
rm -rf /dev/shm/enc-seats-try
