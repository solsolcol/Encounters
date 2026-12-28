# r8.sh <address of the pack> <tag> : build it, near pictures (q phone, p and q desk), then the nine's faces checked
cd /root/heads; bash mk6.sh "$1"; T=$2; M=$(cat in/moments.txt)
(BUILDS=q SCREENS=phone bash near.sh $T /root/heads/in/near.txt $M) &
(BUILDS="p q" SCREENS=desk bash near.sh ${T}d /root/heads/in/near.txt $M) &
. /root/faceenv/on.sh; cat /root/faceenv/on.sh | head -20 > /dev/null; mkdir -p fc; rm -f fc/*; cd q
ls assets/p5*hf.glb assets/p4malahf.glb assets/p4ravihf.glb | nice xargs -P 3 -I{} sh -c 'FACE_JOBS=3 sh tools/face/facecheck {} --no-pass > ../fc/$(basename {} .glb).txt 2>&1'
echo FC_DONE > ../fc/done; wait; echo R8_DONE
