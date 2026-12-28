cd /home/user/Encounters; R=/tmp/claude-0/s/917798009212/scratchpad/ag/words/run
python3 -I tools/farm/farm.py ask "fixture words" 'node fixturetest.mjs' --patch $R/ABC.diff --by WORDSx --on card1 --mins 60
