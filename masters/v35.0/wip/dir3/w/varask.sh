#!/bin/bash
# varask.sh: the inventory of two variants, to see whose part costs the order on the screen
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd /home/user/Encounters || exit 1
P=$(sed -n "s/^P='\(.*\)'$/\1/p" $D/w/finask.sh); H=$(cat $D/w/open.base)
for v in nopim nolight; do $D/w/variant.sh $v $( [ $v = nopim ] && echo NOPIM=1 || echo NOLIGHT=1 ) > /dev/null; (timeout 900 python3 -I tools/farm/farm.py ask "$v, inventory" "$P"'node tools/inventory.mjs e5c3 --run --brief 2>&1 | tail -30 | cut -c1-260' --patch $D/w/var-$v.diff --commit $H --want "assets browser" --by DIR3$v --on github > $D/w/var-$v.log 2>&1 &); sleep 2; done
