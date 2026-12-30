# k1.sh : DIR's pictures with the lists, and with every triangle of the whole bodies; and my near lens the same two ways
. /root/env.sh; cd /root/heads/q; cp ../up/near.txt ../in/near.txt; M=$(cat ../in/moments.txt); SW=; for f in /root/heads/full/*.glb; do n=$(basename $f .glb); SW="$SW,$n=$f"; done; SW=${SW#,}; T="opening=3.3,9.2,13.8,22.4,28,33,36,44,52,56,62.2,66,80"
mkdir -p ../p/k1 ../p/n8
for s in phone desk; do K=; [ $s = desk ] && K=1
 (ENC_DIST=/root/heads/d/dist CHFILE=/root/heads/ch-d.js OUT=/root/heads/p/k1/l-$s DESK=$K timeout 1500 node tools/gpu/hsame.mjs e5c4 $T > ../p/k1/l-$s.txt 2>&1) &
 (ENC_DIST=/root/heads/d/dist CHFILE=/root/heads/ch-d.js OUT=/root/heads/p/k1/w-$s DESK=$K SWAP=$SW OPTQ=lists54:0,depthLists:0 timeout 1500 node tools/gpu/hsame.mjs e5c4 $T > ../p/k1/w-$s.txt 2>&1) &
done
(ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-q.js OUT=/root/heads/p/n8/q-phone FIRST=/root/heads/in/near.txt timeout 2400 node tools/gpu/hsame.mjs e5c4 $M > ../p/n8/q-phone.txt 2>&1) &
(ENC_DIST=/root/heads/q/dist CHFILE=/root/heads/ch-q.js OUT=/root/heads/p/n8/w-phone FIRST=/root/heads/in/near.txt SWAP=$SW OPTQ=lists54:0,depthLists:0 timeout 2400 node tools/gpu/hsame.mjs e5c4 $M > ../p/n8/w-phone.txt 2>&1) &
wait; echo K1_DONE > ../p/k1/done
