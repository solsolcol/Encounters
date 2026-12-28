#!/bin/bash
# rebase.sh : lay my first tree (tree) again on the newest tip of the branch: its patch is taken off, the tip checked out, the patch laid on (the chapter's own file is made again from its parts; docs/inventory/allow.json: the tip's, with my chapter's rows put in)
set -e; S=/tmp/claude-0/s/917798009212/scratchpad; cd $S/ag/move/tree; T=claude/vigilant-maxwell-frsy11
git add -A docs masters src tools; git diff --cached --binary HEAD > /tmp/move-tree.diff; cp /tmp/move-tree.diff $S/ag/move/.tree-before-rebase.diff
git reset -q --hard HEAD; git checkout -q --detach $T; git log --oneline -1 | cat
git apply --3way --exclude='src/chapters/*' --exclude='docs/inventory/allow.json' /tmp/move-tree.diff 2>&1 | grep -v "cleanly\|Falling back" || true
git status --short | grep "^U\|^AA" || true; git reset -q
python3 - <<'PY'
import json
p='docs/inventory/allow.json'; s=open(p,encoding='utf-8').read(); d=json.loads(s); R=json.load(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/inv-e4c4.json'))
if 'e4c4' in d: print('the tip has e4c4 rows already', len(d['e4c4']))
else:
    b=json.dumps(R,ensure_ascii=False,indent=1).split('\n'); b=[b[0]]+[' '+l for l in b[1:]]; i=s.rstrip().rindex('}'); body=s[:i].rstrip(); s=body+',\n "e4c4": '+'\n'.join(b)+'\n}\n'; json.loads(s); open(p,'w',encoding='utf-8').write(s); print('rows put in', len(R))
PY
python3 -I tools/assemble.py --chapter ${1:-e4c4}
