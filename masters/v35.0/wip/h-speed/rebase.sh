#!/bin/bash
# rebase.sh <old base folder> <my folder on it> <new base folder> <my new folder> [patches laid on the newest commit...] : my changes carried onto the newest commit, file by file, three ways
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; cd /home/user/Encounters; OB=$1; OM=$2; NB=$3; NM=$4; shift 4; H=$(git rev-parse HEAD); rm -rf $NB $NM; mkdir -p $NB
for f in $( (cd $OB && find . -type f | sed 's#^\./##'; cd $OM && find . -type f | sed 's#^\./##'; for p in "$@"; do grep -h "^+++ b/" $p | cut -c7-; done) | sort -u); do mkdir -p $NB/$(dirname $f); git show $H:$f > $NB/$f 2>/dev/null || rm -f $NB/$f; done
for p in "$@"; do (cd $NB && git apply --whitespace=nowarn $p) && echo "laid $(basename $p)" || { echo "$(basename $p) does not lie"; exit 3; }; done
cp -r $NB $NM; bad=0
for f in $(cd $OM && find . -type f | sed 's#^\./##' | grep -v "^src/chapters"); do cmp -s $OB/$f $OM/$f && continue; if [ ! -f $OB/$f ] || [[ $f == *.glb ]]; then mkdir -p $NM/$(dirname $f); cp $OM/$f $NM/$f; continue; fi
  git merge-file -L theirs -L before -L mine $NM/$f $OB/$f $OM/$f || { echo "CLASH in $f"; bad=1; }; done
echo "on $(git log -1 --format='%h' $H), build $(grep -m1 '^BUILD' build.py | cut -d'"' -f2); clashes: $bad"
