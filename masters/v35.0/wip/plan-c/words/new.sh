#!/bin/bash
# new.sh · the private copy words/q (its own git, no remote): an archive of the tip: the engine, the build, every chapter's parts and what its assembling reads; the shared folders linked
P=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/words; R=/home/user/Encounters
rm -rf $P/q; mkdir -p $P/q; L=$(git -C $R ls-tree -r --name-only HEAD masters | grep -E "^masters/v(25|26|27|28|29|30|31|32|33)\.0/(script/|chapter.json|secs.json|keys.py|props/keys.json|people/[^/]*\.json|voices/[^/]*\.json|assemble.py|pinned/|parts/|sound/breath/MADE.json)")
git -C $R archive HEAD src masters/up $L docs/SEAMS.md docs/inventory .gitignore fixturetest.mjs runtests.mjs hudtest.mjs textsync.mjs tools build.py package.json shell.html chaptertest.mjs testlib.mjs | tar x -C $P/q || exit 1
git -C $P/q init -q . && git -C $P/q add -A && git -C $P/q -c user.name=plan-c -c user.email=noreply@anthropic.com commit -q -m "tip $(git -C $R log -1 --format=%h)" && git -C $P/q log -1 --format=%s
cd $P/q || exit 1; for f in assets node_modules; do [ -e $f ] || ln -s $R/$f $f; done; printf 'assets\nnode_modules\n' >> .git/info/exclude
