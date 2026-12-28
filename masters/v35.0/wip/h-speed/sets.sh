#!/bin/bash
# sets.sh : the tool's set (setH), the repair's (setG), and F's, composed anew from my mends
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed; mkdir -p $S/setH/files/tools/gpu/q $S/setG $S/setG2
python3 -I - <<'P'
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'
s=open(S+'mend60.py',encoding='utf-8').read(); i=s.index("\nopen(R+'tools/gpu/whole.mjs','w'"); open(S+'mend60e.py','w',encoding='utf-8').write(s[:i]+'\n')
P
cp $S/th/tools/gpu/whole.mjs $S/setH/files/tools/gpu/whole.mjs; python3 -I $S/compose.py $S/setH mend60e.py mend61.py; python3 -I $S/compose.py $S/setG mend62.py; python3 -I $S/compose.py $S/setG2 mend63.py; python3 -I $S/compose.py $S/setF mend40.py mend41.py mend42.py mend43.py mend45.py
for g in setG setG2 setF; do cat > $S/$g/lay.sh <<'E'
#!/bin/sh
# lay.sh <the project's folder> : lays the set in (it writes nothing if one of its places is not found exactly once), then assembles the finale
set -e; H=$(cd "$(dirname "$0")" && pwd); cd "$1"; python3 -I "$H/lay.py" "$1"; python3 -I masters/v33.0/assemble.py | tail -n 2
E
done; cp $S/G1.diff $S/setG/patch.diff; cp $S/FF.diff $S/setF/patch.diff; cp $S/TOOL.diff $S/setH/patch.diff
for g in setH setG setG2 setF; do echo "== $g"; python3 -I $S/lies.py $S/$g 2>&1 | cut -c1-200; done; rm -rf $S/plain-*
