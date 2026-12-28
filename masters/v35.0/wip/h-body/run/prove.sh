#!/bin/bash
# prove.sh : the hand-over laid by its own lay.sh on a clean copy of the commit it was made on; the project itself is only read
H=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-body; R=/home/user/Encounters; C=$(cat $H/BASE); T=$H/tt; rm -rf $H/tt; mkdir -p $T/assets
git -C $R archive $C src build.py masters/v33.0/parts masters/v33.0/script masters/v33.0/assemble.py masters/v34.0/faces docs/SEAMS.md docs/ANIMATION-LIBRARY.md docs/research/V34.0-FACES-DRIVE.md | tar xf - -C $T
for d in $(git -C $R ls-tree --name-only $C masters/v33.0/ | sed 's#masters/v33.0/##'); do [ -e $T/masters/v33.0/$d ] || ln -s $R/masters/v33.0/$d $T/masters/v33.0/$d; done
ln -s $R/tools $T/tools; ln -s $R/node_modules $T/node_modules; for f in $R/assets/*; do b=$(basename $f); [ $b = faces-e5c5.json ] || ln -s $f $T/assets/$b; done; git -C $R show $C:assets/faces-e5c5.json > $T/assets/faces-e5c5.json; [ -L $T/assets/faces-e5c5.json ] && { echo "a link: stop"; exit 1; }
bash $H/give/lay.sh $T
