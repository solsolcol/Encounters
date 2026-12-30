# the net of e5c4 with my rows left out: every name it gives; Ryan's face passed
. /root/env.sh; cd /root/heads/q; mv tools/net/allow/e5c4-3.json /root/heads/e5c4-3.old.json 2>/dev/null; node tools/net/net.mjs check e5c4 --build /root/heads/q/dist --all --words 4000 > ../net-all.txt 2>&1; echo "net $?" >> ../net-all.txt
