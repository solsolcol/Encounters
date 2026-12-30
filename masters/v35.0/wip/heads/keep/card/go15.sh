cd /root/heads; while ! grep -q WT_DONE wtp.txt; do sleep 1; done; bash pc.sh p e5c5:e5c4 e5c2:e5c1 e5c1:e4c5; echo OK > go15.done
