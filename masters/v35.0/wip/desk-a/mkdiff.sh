#!/bin/sh
# mkdiff.sh <out.diff> <file> ... : my files against the newest pushed version, as a patch git apply lays in the project
cd "$(dirname "$0")"; R=/home/user/Encounters; H=$(cat base.txt); O=$1; shift; rm -rf dd; mkdir -p dd/a dd/b
for f in "$@"; do mkdir -p dd/a/$(dirname $f) dd/b/$(dirname $f); git -C $R show $H:$f > dd/a/$f; cp tree/$f dd/b/$f; done
(cd dd; git diff --no-index a b | sed 's#^diff --git a/a/\(.*\) b/b/\(.*\)$#diff --git a/\1 b/\2#; s#^--- a/a/#--- a/#; s#^+++ b/b/#+++ b/#') > $O; rm -rf dd; grep -c "^+" $O; (cd $R && git apply --check $OLDPWD/$O 2>/dev/null || git apply --check "$O") && echo "lies on the main tree"
