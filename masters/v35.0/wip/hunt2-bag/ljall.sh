# every film, both shapes, three processes at the most; each film its own file
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/hunt2-bag; cd /home/user/Encounters
for f in knock mirror mirrorB endA endB endC endD open knockB glimpse1 glimpse2 glimpse3; do for fr in phone desk; do echo "$f $fr"; done; done | xargs -P 3 -L 1 sh -c 'FRAME=$1 ENC_DIST=/home/user/e55-s234a timeout 900 node '$S'/lightjerk.mjs $0 > '$S'/lj/$0-$1.txt 2>&1'
echo done > $S/lj/DONE
