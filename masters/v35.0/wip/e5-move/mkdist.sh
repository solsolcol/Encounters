#!/bin/bash
# mkdist.sh <out dir> <key> <assembled file>: the live build with one chapter in its place (hard links but for that file)
W=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move; O=$1; [ -d $O ] || cp -al /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/dist-base $O; f=$(ls $O/assets | grep "^$2\.[0-9a-f]*\.js$"); cp $3 $O/assets/.tmp.$2 && mv -f $O/assets/.tmp.$2 $O/assets/$f; echo "$O/assets/$f $(sha1sum $O/assets/$f | cut -c1-12)"
