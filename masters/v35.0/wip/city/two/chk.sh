#!/bin/sh
# chk.sh : is my new part whole JavaScript? (its functions in a function's body)
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two; (echo "function near(){"; cat $W/tree/masters/v33.0/parts/b_worldy_near.js; echo "}") > $W/chk.js; node --check $W/chk.js && echo whole; rm -f $W/chk.js
