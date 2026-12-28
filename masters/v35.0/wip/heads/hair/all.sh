# all.sh : his head from the first step to the file, and its check
H=/tmp/claude-0/s/917798009212/scratchpad/ag/heads; cd $H; P=/home/user/mpenv/bin/python
$P hair/make.py && $P hair/fringe.py && $P hair/out.py scratch/ryan-m.glb scratch/x.glb tree/assets/p54ryan.glb scratch/y.glb && $P hair/moves.py && node tree/tools/face/skinmend.mjs scratch/ryan-m.glb plain/p54ryanhf.glb --face=hair/mend2.json --sheet=hair/sheet.webp && $P hair/lightwhere.py ryan $H/plain/p54ryanhf.glb && cd tree && sh tools/face/facecheck ../plain/p54ryanhf.glb --no-pass --sheet ../pic/fcryan.png 2>&1 | grep -v "  ok"
