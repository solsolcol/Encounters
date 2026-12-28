source /root/env.sh; cd /root/fcast/g; ENC_DISTLINK=1 timeout 900 npm run build > ../build.log 2>&1; echo BUILD_EXIT $? >> ../build.log
# today's own: the tip as it is, with the lids alone (the judge's other side)
rm -rf /root/fcast/t; cp -al /root/fcast/g /root/fcast/t; cd /root/fcast/t; rm -rf dist; cp --remove-destination .git/index .git/i && mv .git/i .git/index; cp --remove-destination .git/HEAD .git/h && mv .git/h .git/HEAD; git reset -q --hard HEAD; git log --oneline -2 | cut -c1-80; ENC_DISTLINK=1 timeout 900 npm run build > ../buildt.log 2>&1; echo BUILD_EXIT $? >> ../buildt.log
