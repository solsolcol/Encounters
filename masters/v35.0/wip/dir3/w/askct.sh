#!/bin/bash
# askct.sh <log>: only chaptertest of the landing version (the fixture's test takes long)
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd /home/user/Encounters || exit 1
P='curl -sSfL "https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.zip" | tar x; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -1 | cut -c1-120; '
timeout 900 python3 -I tools/farm/farm.py ask "ct, chapter data" "$P"'node chaptertest.mjs 2>&1 | tail -12 | cut -c1-240' --want "assets" --patch $D/w/fin-text.diff --commit $(cat $D/w/open.base) --by DIR3CT --on github > $1 2>&1
