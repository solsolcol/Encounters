cd /home/user/Encounters
T='node tools/hud/saidtest.mjs --jobs 3 --out $FARM_OUT/said'
python3 -I tools/farm/farm.py ask \
 "words heard" 'python3 -m pip install -q --break-system-packages faster-whisper numpy || python3 -m pip install -q faster-whisper numpy; which ffmpeg || sh tools/farm/encoder.sh; mkdir -p $FARM_OUT; python3 tools/saidheard.py $FARM_OUT/heard.json | tail -3' \
 "words on e1 e2 phone" "$T e1 e2" "words on e3 phone" "$T e3" "words on e4a phone" "$T e4c1 e4c2 e4c3" "words on e4b phone" "$T e4c4 e4c5" "words on e5a phone" "$T e5c1 e5c2 e5c3" "words on e5b phone" "$T --jobs 1 e5c4 e5c5" \
 "words on e1 e2 desk" "$T --frame desk e1 e2" "words on e3 desk" "$T --frame desk e3" "words on e4a desk" "$T --frame desk e4c1 e4c2 e4c3" "words on e4b desk" "$T --frame desk e4c4 e4c5" "words on e5a desk" "$T --frame desk e5c1 e5c2 e5c3" "words on e5b desk" "$T --frame desk --jobs 1 e5c4 e5c5" \
 --patch /tmp/claude-0/s/917798009212/scratchpad/ag/words/run/all.diff --by WORDS --on github --mins 60
