# try.sh : the chapter check over the project's own tree, with the new check and the stamped file laid in a copy made of links
set -e; T=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/warn/tree; rm -rf /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-light5/warn/tree; mkdir -p $T; cd /home/user/Encounters
for f in $(git ls-files --cached | cut -d/ -f1 | sort -u) node_modules dist; do [ -e "$f" ] && ln -s "/home/user/Encounters/$f" "$T/$f"; done
rm $T/chaptertest.mjs $T/assets; cp ../../../$OLDPWD/b/chaptertest.mjs $T/ 2>/dev/null || true
