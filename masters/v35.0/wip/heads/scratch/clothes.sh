# clothes.sh : BODY's own command, his last step, on each finished head: plain/ -> cloth/
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; B=/tmp/claude-0/s/917798009212/scratchpad/ag/body; cd $H; mkdir -p cloth
for f in ${@:-p54ryanhf p53lilyhf p54rosehf p54bennyhf p54jasonhf p54meilinghf p53desmondhf p4malahf p4ravihf}; do cp plain/$f.glb cloth/$f.glb; PY=/home/user/mpenv/bin/python nice sh $B/tree2/masters/v32.0/people/mend.sh $H/cloth/$f.glb 2>&1 | tail -3; done; echo CLOTH_DONE
