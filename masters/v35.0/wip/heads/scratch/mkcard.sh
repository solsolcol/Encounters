# mkcard.sh : what the rented machine needs of my piece, as one small diff over the commit my tree stands on
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H/tree; git add -N . ':!node_modules' 2>/dev/null
git diff --binary HEAD -- . ':!node_modules' ':!assets' ':!tools/net/allow' ':!masters/v34.0' ':!masters/v32.0/people' ':!src/chapters' ':!docs/*.md' ':!tools/face/pass.json' ':!tools/face/standard.json' ':!tools/face/*.py' ':!tools/face/newface.sh' ':!tools/gpu/faceenv.sh' > $H/scratch/card.diff; git log -1 --format=%H > $H/scratch/card.base; wc -c $H/scratch/card.diff
