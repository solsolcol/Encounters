cd /home/user/Encounters; W=/tmp/claude-0/s/917798009212/scratchpad/ag/words
T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'; D='node chaptertest.mjs && node tools/namescan.mjs && node tools/askscan.mjs && node texttest.mjs && python3 -I tools/assemble.py --same --brief'
python3 -I tools/farm/farm.py ask "A alone, data" "$D" "A alone, words" "$T e2c1 && $T --sound muted e2c1 && $T --sound never e2c1" --patch $W/OUT/words-A.diff --by WORDSa3 --on github --mins 60 > $W/run/ask12a.log 2>&1 &
sleep 12
python3 -I tools/farm/farm.py ask "all, data" "$D" "all, on 1" "$T e1 e2 e3" "all, on 2" "$T e4 e5" "all, desk 1" "$T --frame desk e1 e2 e3" "all, desk 2" "$T --frame desk e4 e5" "all, muted 1" "$T --sound muted e1 e2 e3" "all, muted 2" "$T --sound muted e4 e5" "all, never 1" "$T --sound never e1 e2 e3" "all, never 2" "$T --sound never e4 e5" \
 "net e1 e2" 'node tools/net/net.mjs check ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 --build dist' "net e3" 'node tools/net/net.mjs check e3c1 e3c2 e3c3 e3c4 e3c5 --build dist' "net e4" 'node tools/net/net.mjs check e4c1 e4c2 e4c3 e4c4 e4c5 --build dist' "net e5" 'node tools/net/net.mjs check e5c1 e5c2 e5c3 e5c4 e5c5 --build dist' --patch $W/run/ABC.diff --by WORDSq --on github --mins 60 > $W/run/ask12b.log 2>&1 &
sleep 12
python3 -I tools/farm/farm.py ask "base net e1 e2" 'node tools/net/net.mjs check ch1 ch2 ch3 ch4 ch5 e2c1 e2c2 e2c3 e2c4 e2c5 --build dist' "base net e3" 'node tools/net/net.mjs check e3c1 e3c2 e3c3 e3c4 e3c5 --build dist' "base net e4" 'node tools/net/net.mjs check e4c1 e4c2 e4c3 e4c4 e4c5 --build dist' "base net e5" 'node tools/net/net.mjs check e5c1 e5c2 e5c3 e5c4 e5c5 --build dist' --by WORDSr --on github --mins 60 > $W/run/ask12c.log 2>&1 &
wait
