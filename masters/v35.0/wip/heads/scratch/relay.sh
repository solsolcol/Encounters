# relay.sh <commit> : my whole piece taken off the commit my copy stands on and laid over another one
set -e
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H/tree; T=$1; git add -N . ':!node_modules' 2>/dev/null || true
git diff --binary HEAD -- . ':!node_modules' ':!assets/*.glb' > $H/scratch/piece.diff; git diff --name-only --diff-filter=A HEAD -- . ':!node_modules' > $H/scratch/piece.new; wc -c $H/scratch/piece.diff; wc -l < $H/scratch/piece.new
cp $H/scratch/piece.diff $H/scratch/piece-$(git rev-parse --short HEAD)-$(date +%H%M).diff
git reset -q; git checkout -q -- .; while read -r f; do rm -f "$f"; done < $H/scratch/piece.new; git status --short | grep -v node_modules | head; git checkout -q --detach $T; git log -1 --format='now on %h %s' | cut -c1-120
git apply --3way --whitespace=nowarn $H/scratch/piece.diff && echo LAID || echo SOME REFUSED; for f in $H/final/p5*hf.glb $H/final/p4*hf.glb $H/final/p54hairs.glb; do rm -f assets/$(basename $f); cp $f assets/; done; git reset -q; git add -N . ':!node_modules' 2>/dev/null || true; git status --short | grep -v node_modules | awk '{print $1}' | sort | uniq -c; grep -rln '^<<<<<<< ' src masters/v32.0 tools/face tools/filmcheck docs/SEAMS.md build.py 2>/dev/null | head
