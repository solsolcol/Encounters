# var.sh <chapter file> <declaration's words as they are> <other words> <ask.js> <chapter>: the same question with other words
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people
python3 -I - "$1" "$2" "$3" <<'PY'
import sys
s=open(sys.argv[1],encoding='utf-8').read(); assert s.count(sys.argv[2])==1,s.count(sys.argv[2]); open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-a/people/q/v.js','w',encoding='utf-8').write(s.replace(sys.argv[2],sys.argv[3]))
PY
cd $P/loc; CH=$5 CHFILE=$P/q/v.js ENC_DIST=$P/loc/dist2 FRAME=phone timeout 60 node tools/filmcheck/ask.mjs $4 2>&1
