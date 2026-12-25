#!/bin/sh
# asm.sh <out.js> : this chapter from MY parts (the repo's assembler, its parts folder read elsewhere)
cd /home/user/Encounters; python3 -I - "$1" <<'PY'
import sys
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/parts'; p='/home/user/Encounters/masters/v32.0/assemble.py'; s=open(p,encoding='utf-8').read(); a="PARTS_DIR = os.path.join(HERE, 'parts')"; assert s.count(a)==1
sys.argv=[p,'--out',sys.argv[1]]; exec(compile(s.replace(a,'PARTS_DIR = %r'%D),p,'exec'),{'__name__':'__main__','__file__':p})
PY
