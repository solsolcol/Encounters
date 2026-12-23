S=/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces; F=/home/user/Encounters/masters/v33.0/src/people/face-zavier; O=$S/far; MP=/home/user/mpenv/bin/python; mkdir -p $S/out/zavier
$MP $S/face/eyefar.py $F/far/full.npz $O/eyes.npz 0.87 $O/full-eye.npz $O/places.npy "" || exit 1
$MP $S/face/bandsoft.py $O/full-eye.npz $F/lm3d.npy 0.87 0.8 $O/nor.npy $O/tex-fix.png
(cd $S/nd && node glbset.mjs $F/far-before.glb $O/far.glb $O/tex-fix.png $O/nor.npy $O/places.npy && node takesfrom.mjs $O/far.glb /home/user/Encounters/assets/p55zav.glb $S/out/zavier/p55zav.glb) || exit 2; rm -f $O/far.glb; ls -la $S/out/zavier /home/user/Encounters/assets/p55zav.glb | awk '{print $5,$9}'; echo FARPACKED
