#!/bin/bash
# cy2.sh <name> <recipe.py> ... : e4c2 here: from its base with the recipes laid, assembled into $W/c2/<name>.js
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; N=$1; shift; mkdir -p $W/c2; cd $W/t2; git checkout -q base -- masters src; for r in "$@"; do python3 -I -c "import runpy,sys; sys.path.insert(0,'$W'); sys.argv=['$W/$r']; runpy.run_path('$W/$r',run_name='__main__')" || exit 1; done; python3 -I masters/v25.0/assemble.py | tail -2 | cut -c1-300; cp src/chapters/e4/e4c2.js $W/c2/$N.js; node --check $W/c2/$N.js && sha1sum $W/c2/$N.js | cut -c1-12
