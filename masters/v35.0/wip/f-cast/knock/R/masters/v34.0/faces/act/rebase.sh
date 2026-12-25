#!/bin/sh
# (a helper of the day the engine was patched, 24 Dec 2026: src/faces has held the change since build 179, patch_eng.py and patch_body.py no longer fit it, and the folders in it were that session's)
# rebase.sh: the engine as it is committed now, my change laid on it, and the change as one patch (give/engine.patch)
cd /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-act; R=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/f-cast/knock/R; H=$(git -C $R rev-parse --short HEAD); rm -rf pt; mkdir -p pt/a/src/faces pt/b/src/faces
for f in $(git -C $R ls-tree --name-only HEAD src/faces/ | sed 's#.*/##'); do git -C $R show HEAD:src/faces/$f > pt/a/src/faces/$f; cp pt/a/src/faces/$f eng/$f; done; python3 patch_eng.py || exit 1; cp pt/a/src/faces/mix.mjs old/mix.mjs; cp pt/a/src/faces/track.mjs old/track.mjs
(cd pt; for f in mix index cast; do cp ../eng/$f.mjs b/src/faces/$f.mjs; diff -u a/src/faces/$f.mjs b/src/faces/$f.mjs; done) > give/engine.patch; echo "on $H"; (cd $R && git apply --check give 2>/dev/null; git apply --check $OLDPWD/give/engine.patch && echo "the patch fits the tree"); node same.mjs
