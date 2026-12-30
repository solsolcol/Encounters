# r12.sh : the films as they are framed and the near faces, both builds, both screens; the standing checks
cd /root/heads; while ! grep -q MK_DONE mk8.log; do sleep 2; done; cp up/near.txt in/near.txt; M=$(cat in/moments.txt); rm -f p/j2/done p/n9/done
(bash prs.sh j2) & (BUILDS="p q" SCREENS=phone bash near.sh n9 /root/heads/in/near.txt $M) & (bash chk.sh c12) & wait; echo R12_DONE
