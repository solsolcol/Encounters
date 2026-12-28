#!/bin/bash
# round.sh: everything together made anew (the director's tree, mine over it), assembled, sent to the first machine: ends with the package's first twelve letters
S=/tmp/claude-0/s/917798009212/scratchpad; H=$S/ag/him; cd $H/t4; git add -N src masters tools docs assets/faces-e5c3.json assets/faces-e5c4.json 2>/dev/null
(cd $H && bash w/whole.sh $H/t5) 2>&1 | grep -v ":[0-9]$" | tail -n 3 | cut -c1-200; cd $H/t5; for f in build.py masters/v32.0/parts/a_head.js masters/v31.0/parts/a_head.js assets/faces-e5c4.json assets/faces-e5c3.json tools/filmcheck/page.js tools/filmcheck/films/e5c4.js tools/filmcheck/films/e5c3.js; do rm -f $f; cp ../t4/$f $f; done
mkdir -p tools/face; for f in $(cd ../t4 && ls tools/face/*.mjs tools/face/*.py tools/face/*.json tools/face/facecheck); do rm -f $f; cp ../t4/$f $f; done
for g in $(cd ../t4 && git status --short -- assets | awk '{print $2}' | grep glb); do rm -f $g; ln ../t4/$g $g; done
for c in e5c4 e5c3; do rm -f src/chapters/e5/$c.js masters/v32.0/parts/a_twins.js masters/v31.0/parts/a_twins.js; cp ../t4/masters/v32.0/parts/a_twins.js masters/v32.0/parts/; cp ../t4/masters/v31.0/parts/a_twins.js masters/v31.0/parts/; python3 -I tools/assemble.py --chapter $c 2>&1 | grep -v "^    at\|^$" | tail -n 1 | cut -c1-120; done
git add -N src masters assets/faces-e5c3.json assets/faces-e5c4.json tools docs 2>/dev/null; bash $H/w/carry4.sh $H/t5; date -u +%H:%M:%S
