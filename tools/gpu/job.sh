#!/bin/bash
# job.sh <url for faces.tar.gz> <url for films.tar> : what the rented card does by itself once the recorders run: waits for them, measures every face shot with the instrument that measured Until Dawn (tools/face/look/measure.py,
# tools/gpu/shots.txt), makes small copies of the films, sends both home, and says so. One call hands it over; nobody watches (R205).
cd /root/enc; git pull -q; for i in $(seq 1 240); do n=$(grep -l "^EXIT" /root/out/p*.log 2>/dev/null | wc -l); [ "$n" -ge "${WAITN:-4}" ] && break; sleep 5; done; echo "recorded $(date -u +%H:%M:%S)"
until [ -x /root/mp/bin/python ] && grep -q MP_READY /root/mp.log; do sleep 2; done; mkdir -p /root/npz /root/small
while read -r v a b n; do echo "$v $a $b $n"; done < tools/gpu/shots.txt | xargs -P 4 -L 1 sh -c '/root/mp/bin/python tools/face/look/measure.py /root/out/$0.mp4 $1 $2 /root/npz/$3.npz > /root/npz/$3.log 2>&1 || echo "no face $3"'
cp /root/out/*.json /root/out/*.log /root/npz/; tar czf /root/faces.tar.gz -C /root npz; echo "measured $(date -u +%H:%M:%S) $(ls /root/npz/*.npz | wc -l) shots, $(du -m /root/faces.tar.gz | cut -f1) MB"; curl -sSf -X PUT -H "Content-Type: application/gzip" --upload-file /root/faces.tar.gz "$1" && echo "faces sent"
ls /root/out/*.mp4 | xargs -P 4 -I{} sh -c 'ffmpeg -loglevel error -y -i {} -vf "hqdn3d=2:2:6:6,scale=624:-2" -c:v libx264 -preset medium -crf 23 -g 30 /root/small/$(basename {})'
tar cf /root/films.tar -C /root small; echo "small copies $(date -u +%H:%M:%S) $(du -m /root/films.tar | cut -f1) MB"; curl -sSf -X PUT -H "Content-Type: application/x-tar" --upload-file /root/films.tar "$2" && echo "films sent"; echo JOB_DONE
