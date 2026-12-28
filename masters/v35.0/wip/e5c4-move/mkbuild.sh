#!/bin/bash
# mkbuild.sh <chapter file>: the newest snapshot with this e5c4 in it, by hard links: $D/build
D=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move; S=$(ls -d /home/user/e55-s*/index.html | grep "s[0-9]" | sort -V | tail -1 | xargs dirname)
rm -rf /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move/build; cp -al $S $D/build && F=$(ls $D/build/assets/e5c4.*.js) && cp $1 $F.new && mv -f $F.new $F && cmp $1 $F && echo "$S with $(sha1sum $F | cut -c1-12)"
