# r10.sh <tag> : near pictures of p and q on both screens, DIR's boards with my heads, the nine's faces checked, then the wait three times over
cd /root/heads; while ! grep -q D_DONE mk7.log; do sleep 2; done; T=$1; cp up/near.txt in/near.txt; M=$(cat in/moments.txt)
(BUILDS="p q" SCREENS=phone bash near.sh $T /root/heads/in/near.txt $M) & (BUILDS="p q" SCREENS=desk bash near.sh ${T}d /root/heads/in/near.txt $M) &
(. /root/env.sh; cd d; for f in opening fence,turn A,B C,D; do n=$(echo $f | tr -d ,); mkdir -p ../p/b-$n; ENC_DIST=/root/heads/d/dist FARM_OUT=/root/heads/p/b-$n bash tools/films/board.sh e5c4 $f > ../p/b-$n.txt 2>&1; echo "BOARD $n $?" >> ../p/b-$n.txt; done) &
(. /root/faceenv/on.sh; mkdir -p fc; rm -f fc/*; cd q; ls assets/p5*hf.glb assets/p4malahf.glb assets/p4ravihf.glb | nice xargs -P 3 -I{} sh -c 'FACE_JOBS=3 sh tools/face/facecheck {} --no-pass > ../fc/$(basename {} .glb).txt 2>&1'; echo FC_DONE > ../fc/done) &
wait; bash wt.sh 3; echo R10_DONE
