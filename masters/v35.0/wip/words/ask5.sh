cd /home/user/Encounters
# the captions' own states on every page, the build before and with the patch: what stood there must stand there
S1="caps,capsLong" S2="presenceFull,weaponNo" S3="sightAskFull,wardFull" S4="fightPartyLong,fightCall" S5="interactFull,railsFootCaps"
A=(); for i in 1 2 3 4 5; do v=S$i; A+=("hud $1 phone $i" "OUT=\$FARM_OUT/sw CTX=phone STATES=${!v} node tools/hud/hudsweep.mjs"); done
A+=("hud $1 desk" "OUT=\$FARM_OUT/sw CTX=desk STATES=$S1,$S2,$S3,$S4,$S5,film node tools/hud/hudsweep.mjs" "hud $1 film" "OUT=\$FARM_OUT/sw CTX=phone STATES=film,filmPhone,filmTitle node tools/hud/hudsweep.mjs")
[ "$1" = new ] && A+=("hud new said phone" 'OUT=$FARM_OUT/sw CTX=phone STATES=said,filmSaid,filmSaidPhone,filmSaidTitle node tools/hud/hudsweep.mjs' "hud new saidFull 1" 'OUT=$FARM_OUT/sw CTX=phone STATES=saidFull node tools/hud/hudsweep.mjs' "hud new saidGhost" 'OUT=$FARM_OUT/sw CTX=phone STATES=saidGhost node tools/hud/hudsweep.mjs' "hud new said desk" 'OUT=$FARM_OUT/sw CTX=desk STATES=said,saidFull,saidGhost,filmSaid,filmSaidPhone,filmSaidTitle node tools/hud/hudsweep.mjs')
P=(); [ "$1" = new ] && P=(--patch /tmp/claude-0/s/917798009212/scratchpad/ag/words/run/all.diff)
python3 -I tools/farm/farm.py ask "${A[@]}" "${P[@]}" --by WORDS$1 --on github --mins 90
