cd /home/user/Encounters; W=/tmp/claude-0/s/917798009212/scratchpad/ag/words; T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'
D='node chaptertest.mjs && node tools/namescan.mjs && node tools/askscan.mjs && node texttest.mjs && python3 -I tools/assemble.py --same --brief'
python3 -I tools/farm/farm.py ask "A alone, data" "$D" "A alone, words" "$T e2c1 e3c3 e4c1 && $T --sound muted e2c1 e3c3 e4c1" --patch $W/OUT/words-A.diff --by WORDSa2 --on github --mins 60 > $W/run/ask10a.log 2>&1 &
sleep 14
python3 -I tools/farm/farm.py ask "A and B, data" "$D" "A and B, finale and tree" "$T e5c4 e5c5 && $T --sound muted e5c4 e5c5" --patch $W/run/AB.diff --by WORDSab --on github --mins 60 > $W/run/ask10b.log 2>&1 &
sleep 14
python3 -I tools/farm/farm.py ask "all three, data" "$D" "all three, muted 1" "$T --sound muted e1 e2 e3" "all three, muted 2" "$T --sound muted e4 e5" "all three, on 1" "$T e1 e2 e3" "all three, on 2" "$T e4 e5" "all three, desk 2" "$T --frame desk e4 e5" --patch $W/run/ABC.diff --by WORDSabc --on github --mins 60 > $W/run/ask10c.log 2>&1 &
wait
