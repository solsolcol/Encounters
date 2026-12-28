#!/bin/bash
# part.sh <name> <what...> : one parcel on HEAD: out/<name>.diff. what: a patch file laid by git, or py:<script> run on the tree, or +<diff> laid in both trees first (a parcel that goes before this one)
S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; D=$S/ag/desk-b; G="git -C /home/user/Encounters"; N=$1; shift; $G log -1 --format='%h %s' | cut -c1-90; cd $D; rm -rf h0 h1; bash tree.sh h0; rm -f h0/assets
lay() { (cd $1 && git init -q . && git apply --whitespace=nowarn $2; r=$?; rm -rf .git; exit $r); }
for w in "$@"; do case $w in +*) lay h0 ${w#+} || exit 1;; esac; done; cp -r h0 h1
for w in "$@"; do case $w in +*) ;; py:*) python3 -I ${w#py:} $D/h1/ || exit 1;; *) lay h1 $w || exit 1;; esac; done
cd h1; ln -s /home/user/Encounters/node_modules node_modules; ln -s /home/user/Encounters/assets assets; python3 -I masters/v33.0/assemble.py > ../as.log 2>&1; grep -o '^wrote .*' ../as.log | grep -o 'sha1 .*' || { echo 'NOT PUT TOGETHER'; head -5 ../as.log; exit 1; }; rm -f node_modules assets; cd ..
git diff --no-index --no-color --src-prefix=a/ --dst-prefix=b/ h0 h1 | sed -E "s#^(diff --git a/)[^ ]*(h0|h1)/([^ ]+) b/[^ ]*(h0|h1)/([^ ]+)#\1\3 b/\5#; s#^(---|\+\+\+) (a|b)/(h0|h1)/#\1 \2/#" | grep -v '^Binary files' > out/$N.diff; rm -rf h0 h1; echo "$N: $(grep "^diff --git" out/$N.diff | sed 's/ b.*//' | cut -c14- | tr '\n' ' ') +$(grep -c '^+[^+]' out/$N.diff) -$(grep -c '^-[^-]' out/$N.diff)"
