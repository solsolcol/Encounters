#!/bin/bash
# new.sh · the private copy seen/q (its own git, no remote) for the faults a judge saw in both versions: an archive of the tip, nothing of the camera's
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/seen; R=/home/user/Encounters
rm -rf $P/q; mkdir -p $P/q; git -C $R archive HEAD src masters/up tools docs/inventory build.py package.json shell.html chaptertest.mjs testlib.mjs | tar x -C $P/q || exit 1
git -C $P/q init -q . && git -C $P/q add -A && git -C $P/q -c user.name=plan-c -c user.email=noreply@anthropic.com commit -q -m "tip $(git -C $R log -1 --format=%h)" && git -C $P/q log -1 --format=%s
