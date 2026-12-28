exec > /root/fcast/relay2.log 2>&1; cd /root/fcast/g; git checkout -q -f FETCH_HEAD 2>&1 | tail -2; git reset -q --hard; echo "tip $(git rev-parse --short=8 HEAD) $(grep '^BUILD' build.py)"
curl -sSf https://d2ol7oe51mr4n9.cloudfront.net/user_3J53F2X7lSuZflZy3TcZYKjTgSA/<id>.tar | gunzip > ../lids-parts.diff; git apply --3way ../lids-parts.diff 2>&1 | grep -v cleanly; git commit -qam "lids"; echo "lids in"
git apply --3way masters/v35.0/accepted/heads-e5c4.diff 2>&1 | grep -v "cleanly\|Falling back" ; git status --porcelain | grep "^UU\|^AA\|^U\|^.U" ; git diff --name-only --diff-filter=U
