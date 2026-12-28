#!/bin/bash
# mkac.sh · my own copy for endings A and C: the commit DIR's tree stands on, and over it everything DIR's tree holds beyond it (text copied, heavy files linked)
S=/tmp/claude-0/s/917798009212/scratchpad; D=$S/ag/dir/tree; A=$S/ag/lens/ac; cd /home/user/Encounters || exit 1
python3 -I tools/lighttree.py $A 481d47a2 2>&1 | tail -n 2 | cut -c1-300
cd $D; git status --porcelain -z | tr '\0' '\n' | cut -c4- | grep -v "^node_modules" > $S/ag/lens/w/ac-files.txt
n=0; while read -r f; do [ -f "$D/$f" ] || continue; mkdir -p "$A/$(dirname "$f")"; rm -f "$A/$f"; case "$f" in *.glb|*.webp|*.mp3|*.ogg|*.gz|*.npy) ln "$D/$f" "$A/$f" 2>/dev/null || cp "$D/$f" "$A/$f";; *) cp -p "$D/$f" "$A/$f";; esac; n=$((n+1)); done < $S/ag/lens/w/ac-files.txt
echo "$n files of DIR's laid over"; cd $A; git add -A . 2>/dev/null; git write-tree > $S/ag/lens/w/ac-base.tree; echo "base tree $(cat $S/ag/lens/w/ac-base.tree)"; git status --short | wc -l; ls -d node_modules
