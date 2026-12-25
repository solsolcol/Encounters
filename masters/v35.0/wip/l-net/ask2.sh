cd /home/user/Encounters; F=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-net/tools/net; A=()
one() { A+=("net $1" "export ENC_ROOT=\$PWD NET_LOG=\$FARM_OUT; node farm-with/net.mjs write $1 --to \$FARM_OUT --jobs 1; x=\$?; node farm-with/net.mjs check $1 --kept \$FARM_OUT --all --moments --jobs 2; y=\$?; exit \$((x + y))"); }
for k in "e5c5" "e4c3" "e4c5" "e5c4" "e5c1" "e5c2" "e5c3 ch1" "e4c4 ch2" "e4c2 ch3" "e4c1 ch4" "e3c3 ch5" "e3c4 e3c5" "e2c1 e2c2" "e3c1 e3c2" "e2c3 e2c4 e2c5"; do one "$k"; done
A+=("net plant" "export ENC_ROOT=\$PWD; node farm-with/plant.mjs --jobs 3")
FARMDIR=/tmp/enc-farm exec python3 -I tools/farm/farm.py ask "${A[@]}" --with $F/net.mjs,$F/step.mjs,$F/ways.mjs,$F/plant.mjs --want build --mins 25 --on github --by L-NET
