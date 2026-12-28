cd /home/user/Encounters
T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'
A=()
for g in "e1 e2:e1 e2" "e3:e3" "e4a:e4c1 e4c2 e4c3" "e4b:e4c4 e4c5" "e5a:e5c1 e5c2 e5c3" "e5b:e5c4 e5c5"; do n=${g%%:*}; k=${g#*:};
 A+=("words on $n phone" "$T $k" "words on $n desk" "$T --frame desk $k" "words muted $n" "$T --sound muted $k" "words never $n" "$T --sound never $k"); done
python3 -I tools/farm/farm.py ask "${A[@]}" --patch /tmp/claude-0/s/917798009212/scratchpad/ag/words/run/all.diff --by WORDS --on github --mins 60
