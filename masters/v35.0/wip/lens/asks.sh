cd /home/user/Encounters; W=/tmp/claude-0/s/917798009212/scratchpad/ag/lens
python3 -I tools/farm/farm.py ask "cut cost" "sh -c 'SLOW=4 node tools/films/cutcost.mjs e5c4; SLOW=4 VIEW=desk node tools/films/cutcost.mjs e5c4'" --patch $W/OUT/lens-1.diff --by LENS --on card1 --mins 12
python3 -I tools/farm/farm.py ask "board opening d" "bash tools/films/board.sh e5c4 opening with=farm-with/k15.js" --patch $W/OUT/lens-1.diff --with $W/w/k15.js --by LENS --on card1 --mins 15
node tools/net/net.mjs farm --by LENS --patch $W/OUT/lens-engine.diff
echo ASKS_DONE
