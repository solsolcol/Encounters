cd /home/user/Encounters; R=/tmp/claude-0/s/917798009212/scratchpad/ag/words/run
T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'
A=()
for g in "e1 e2:e1 e2" "e3:e3" "e4a:e4c1 e4c2 e4c3" "e4b:e4c4 e4c5" "e5a:e5c1 e5c2 e5c3" "e5b:e5c4 e5c5"; do n=${g%%:*}; k=${g#*:};
 A+=("words on $n phone" "$T $k" "words on $n desk" "$T --frame desk $k" "words muted $n" "$T --sound muted $k" "words never $n" "$T --sound never $k"); done
A+=("come to from before 1" "$T --from before --sound muted --only 'opening,play begins' e1 e2 e3" "come to from before 2" "$T --from before --sound muted --only 'opening,play begins' e4 e5")
A+=("net e1 e2" 'node tools/net/net.mjs check ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 --build dist' "net e3" 'node tools/net/net.mjs check e3c1 e3c2 e3c3 e3c4 e3c5 --build dist' "net e4" 'node tools/net/net.mjs check e4c1 e4c2 e4c3 e4c4 e4c5 --build dist' "net e5" 'node tools/net/net.mjs check e5c1 e5c2 e5c3 e5c4 e5c5 --build dist')
A+=("data and names" 'node chaptertest.mjs && node tools/namescan.mjs && node tools/askscan.mjs && node texttest.mjs' "planted" 'node tools/hud/hudplant.mjs' "hud harness" 'node hudtest.mjs')
python3 -I tools/farm/farm.py ask "${A[@]}" --patch $R/ABC.diff --by WORDSf --on github --mins 90
