#!/bin/bash
# parts.sh <outdir> · my work as three diffs, each over the one before: A the engine's half with e2c1, B the other twenty-two chapters, C the unheard lines of play in e5c4 and e5c5
W=/tmp/claude-0/s/917798009212/scratchpad/ag/words; T=$W/tree; O=${1:-$W/OUT}; mkdir -p $O; cd $T || exit 1; $W/cut.sh $W/run/all.diff > /dev/null
export GIT_INDEX_FILE=$W/run/parts.idx; rm -f $GIT_INDEX_FILE; git read-tree HEAD
A_FILES=".gitignore build.py docs/SEAMS.md docs/EDITING-TEXT.md fixturetest.mjs chaptertest.mjs hudtest.mjs shell.html src/main.js src/hudlayout.json src/voicelines.js src/saidcuts.json src/saidlow.json tools/said.mjs tools/saidheard.py masters/v34.0/faces/cast/run/page.mjs tools/hud/saidtest.mjs tools/hud/saidbox.mjs tools/hud/saidface.mjs tools/hud/saidlook.mjs tools/hud/states.mjs tools/hud/hudplant.mjs $(git diff --name-only HEAD -- masters/up/e2c1) src/chapters/e2/e2c1.js tools/net/allow/e2c1-said.json"
git update-index --add $A_FILES || exit 1
# (what only the second part makes true: every chapter has its words)
python3 - <<'PY'
import subprocess,os
def put(p,s):
    h=subprocess.run(['git','hash-object','-w','--stdin'],input=s.encode(),capture_output=True,check=True).stdout.decode().strip(); subprocess.run(['git','update-index','--cacheinfo','100644,'+h+','+p],check=True)
s=open('chaptertest.mjs',encoding='utf-8').read(); a="if (!ch.captions) { if (!/\\n\\s*function showLine\\(/.test(src)) errs.push(`${k}: nothing says how its lines are written on the screen: captions: 'films' beside its sayPrefix (docs/SEAMS.md)`); continue; }"; assert s.count(a)==1; put('chaptertest.mjs',s.replace(a,"if (!ch.captions) continue;"))
s=open('docs/SEAMS.md',encoding='utf-8').read(); a="e5c4, e5c5 `'play'`, every other chapter `'films'` |"; assert s.count(a)==1; put('docs/SEAMS.md',s.replace(a,"e2c1 `'films'` |"))
PY
TA=$(git write-tree)
git update-index --add chaptertest.mjs $(git diff --name-only HEAD | grep -v "^docs/SEAMS.md" | grep -v "e5c4\|e5c5\|masters/v32.0\|masters/v33.0") $(ls tools/net/allow/*-said.json)
python3 - <<'PY'
import subprocess
s=open('docs/SEAMS.md',encoding='utf-8').read(); a="e5c4, e5c5 `'play'`, every other chapter `'films'` |"; s=s.replace(a,"every chapter but e5c4 and e5c5, whose films write their own, `'films'` |")
h=subprocess.run(['git','hash-object','-w','--stdin'],input=s.encode(),capture_output=True,check=True).stdout.decode().strip(); subprocess.run(['git','update-index','--cacheinfo','100644,'+h+',docs/SEAMS.md'],check=True)
PY
TB=$(git write-tree); git update-index --add $(git diff --name-only HEAD) $(git ls-files -o --exclude-standard | grep -v node_modules); TC=$(git write-tree)
git diff --binary HEAD $TA > $O/words-A.diff; git diff --binary $TA $TB > $O/words-B.diff; git diff --binary $TB $TC > $O/words-C.diff; git diff --binary HEAD $TB > $W/run/AB.diff; git diff --binary HEAD $TC > $W/run/ABC.diff
unset GIT_INDEX_FILE; for p in A B C; do echo "$p: $(grep -c '^diff --git' $O/words-$p.diff) files, $(stat -c %s $O/words-$p.diff) bytes"; done
echo "whole: $(cmp <(git diff --binary HEAD -- . ':!node_modules') $W/run/ABC.diff && echo the three together are the very tree)"
