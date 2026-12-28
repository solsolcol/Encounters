cd /home/user/Encounters
python3 -I tools/farm/farm.py ask \
 "words heard" 'python3 -m pip install -q --break-system-packages faster-whisper numpy || python3 -m pip install -q faster-whisper numpy; . tools/farm/encoder.sh; mkdir -p $FARM_OUT; python3 tools/saidheard.py $FARM_OUT/heard.json | tail -3' \
 --patch /tmp/claude-0/s/917798009212/scratchpad/ag/words/run/all.diff --by WORDS --on github --mins 60
