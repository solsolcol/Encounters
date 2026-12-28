#!/bin/bash
# takehim2.sh: whatever HIM's joined copy holds that differs from mine, as it is (he stands on my own 12:24); what is mine stays
S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/dir/tree || exit 1; T5=$S/ag/him/t5
for f in $(cd $T5; git diff --name-only; git diff --cached --name-only; git ls-files -o --exclude-standard | grep -v node_modules); do echo $f; done | sort -u | while read f; do
  case $f in src/chapters/*|*/a_twins.js|*z_shots.js|*z_tail.js|docs/V35.0-E5C4.md|*c_yfilm.js|*c_yhome.js|*b_worldv_village.js|*b_zvillage.js) continue;; esac
  [ -f "$T5/$f" ] || continue; a=$(git rev-parse ":$f" 2>/dev/null); b=$(git hash-object "$T5/$f"); [ "$a" = "$b" ] && [ "$(git hash-object $f 2>/dev/null)" = "$b" ] && continue
  rm -f "$f"; mkdir -p "$(dirname $f)"; if [ $(stat -c %s "$T5/$f") -gt 300000 ]; then ln "$T5/$f" "$f"; else cp "$T5/$f" "$f"; fi; git add -- "$f"; echo "took $f"; done
