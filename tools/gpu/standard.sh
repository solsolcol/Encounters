#!/bin/bash
# standard.sh "<chapters>" [round name] · ONE COMMAND FROM THE GAME AS IT IS BUILT TO ITS NEW LIGHT, PHOTOGRAPHED BESIDE HIS OWN (Chad's R369: "highly optimized, streamlined, efficient"; R370: "Why are you not using the runpod gpu to its fullest potential"). On the rented machine; each stage starts the moment the one before has something for it, the card and the processors never wait for each other:
#   1  every place written down (the processors), its light followed ray by ray (the card), the lamps that hang there too  ·  2  every model's own shade (the processors, at the same time)  ·  3  packed, the game built  ·  4  every shot of every film photographed (the card)  ·  5  held against his own game's pictures: level, colour, faces
#   KEEP=1: the places and their light as they are, only from 3 on.  Told by: python3 -I tools/gpu/pod.py run st1 "bash /root/enc/tools/gpu/standard.sh 'ch1 ch2'"
. /root/env.sh; cd /root/enc; ALL=${1:-"e4c3 e4c5 e3c4 e4c1 e5c4 e3c3 e3c5 e3c1 e5c3 e4c4 e5c2 e3c2 e5c1 e4c2 ch4 e2c4 ch1 e2c3 ch3 e2c1 e2c2 e2c5 ch5 ch2"}; N=${2:-r1}; O=/root/film3; T0=$(date +%s); say() { echo "$(( $(date +%s) - T0 ))s $*"; }; export BPY=/root/bpyenv/bin/python
(while sleep 2; do nvidia-smi --query-gpu=utilization.gpu,memory.used --format=csv,noheader,nounits; done > /root/busy-$N.txt 2>/dev/null) & W=$!
g++ -O3 -march=native -fopenmp tools/place/ao.cpp -o /root/ao
if [ -z "$KEEP" ]; then
  for c in $ALL; do rm -rf "$O/$c"; done
  (echo $ALL | tr ' ' '\n' | xargs -P 5 -I{} sh -c 'AO=/root/ao OMP_NUM_THREADS=5 node tools/place/ao.mjs {} assets/ao_{}.bin 2>&1 | grep points | cut -c1-160' > /root/ao-$N.txt; say "shade: $(wc -l < /root/ao-$N.txt) chapters") & A=$!
  LANES=${LANES:-3} WRITE=${WRITE:-6} SPP=${SPP:-256} bash tools/place/film.sh "$ALL" $O 2>&1 | tail -n 200 > /root/film-$N.txt; say "$(tail -n 1 /root/film-$N.txt)"; grep -i "NO LIGHT\|rror" /root/film-$N.txt | head; wait $A
fi
PLAN=0 LANES=${LANES:-3} bash tools/place/gaffer.sh "$ALL" $O > /root/gaf-$N.txt 2>&1; say "$(tail -n 1 /root/gaf-$N.txt)"; grep -i "rror\|NOT GATHERED\|ANOTHER" /root/gaf-$N.txt | head -8
npm run build > /root/build-$N.txt 2>&1; say "$(tail -n 1 /root/build-$N.txt | cut -c1-120)"; tar cf /root/home-$N.tar assets/film_* assets/fine_* assets/place_* assets/ao_*.bin src/place/*.json 2>/dev/null
[ -d /root/dist.257/assets ] || bash /root/mk257.sh; [ -d /root/so ] || LANES=6 bash /root/sb.sh /root/so /root/dist.257 | tail -n 1
rm -rf /root/sb-$N; LANES=6 bash /root/sb.sh /root/sb-$N /root/enc/dist "$ALL" | tail -n 1; say photographed
/root/mp/bin/python tools/place/true.py /root/so /root/sb-$N | cut -c1-200; /root/mp/bin/python tools/place/hisfilm.py /root/so /root/sb-$N write | tail -n 2; cp src/place/filmgain.json /root/fg-$N.json; kill $W 2>/dev/null; say "STANDARD_DONE · the card was busy $(awk -F, '{s+=$1; n++} END {printf "%d in 100 of %d minutes", s/n, n*2/60}' /root/busy-$N.txt)"
