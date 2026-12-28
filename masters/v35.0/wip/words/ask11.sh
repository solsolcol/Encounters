cd /home/user/Encounters; W=/tmp/claude-0/s/917798009212/scratchpad/ag/words
T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'
python3 -I tools/farm/farm.py ask "come to from before 2" "$T --from before --sound muted --only 'opening,play begins' e4 e5" "the two broken again" "$T e3c3 e5c2 && $T --sound muted e3c3 e5c2 && $T --frame desk e3c3 e5c2" \
 "net e1 e2" 'node tools/net/net.mjs check ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 --build dist' "net e3" 'node tools/net/net.mjs check e3c1 e3c2 e3c3 e3c4 e3c5 --build dist' "net e4" 'node tools/net/net.mjs check e4c1 e4c2 e4c3 e4c4 e4c5 --build dist' "net e5" 'node tools/net/net.mjs check e5c1 e5c2 e5c3 e5c4 e5c5 --build dist' \
 "data and names" 'node chaptertest.mjs && node tools/namescan.mjs && node tools/askscan.mjs && node texttest.mjs' "planted" 'node tools/hud/hudplant.mjs' "hud harness" 'node hudtest.mjs' --patch $W/run/ABC.diff --by WORDSz --on github --mins 90
