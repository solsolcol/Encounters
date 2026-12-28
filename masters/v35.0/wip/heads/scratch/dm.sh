# dm.sh : DIR's copy as it lies now, merged file by file with my newest piece, into scratch/dm (looked at, never handed over)
A=/tmp/claude-0/s/917798009212/scratchpad/ag; H=$A/heads; D=$A/dir/tree; cd $D; (git --no-optional-locks diff --name-only HEAD; echo masters/v32.0/parts/z_shots.js) | grep -v "^docs\|^masters/v34\|^tools/face\|^src/faces\|^tools/net\|^node_modules" | sort -u > $H/scratch/dirp/list.txt; cd $H/tree; rm -rf $H/scratch/dm; mkdir -p $H/scratch/dm
for f in $(cat $H/scratch/dirp/list.txt); do case $f in assets/p5*hf.glb|assets/p4*hf.glb|src/chapters/*|tools/gpu/heads.mjs|tools/gpu/faceenv.sh|tools/gpu/latefirsts.mjs|tools/gpu/framecost.mjs|tools/gpu/whoat.mjs|masters/v32.0/people/heads.sh|masters/v32.0/parts/a_twins.js|assets/faces-e5c4.json|tools/filmcheck/page.js) continue;; esac; [ -f $D/$f ] || continue; mkdir -p $H/scratch/dm/$(dirname $f); if [ -f $H/scratch/old/$f ]; then git merge-file -p $D/$f $H/scratch/old/$f $f > $H/scratch/dm/$f || echo "$f: meets"; else cp $D/$f $H/scratch/dm/$f; fi; done
python3 - <<'P'
import re; f='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/dm/build.py'; s=open(f).read(); s=re.sub(r'<<<<<<<[^\n]*\n(.*?)=======\n(.*?)>>>>>>>[^\n]*\n',lambda m:m.group(2),s,flags=re.S); open(f,'w').write(s)
P
grep -rln "^<<<<<<<" $H/scratch/dm | head; du -sh $H/scratch/dm
# (his copy of my part has Zavier's face in it, HIM's; to look at my nine I take mine whole, and his face stands still)
python3 - <<'P'
import re; f='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/dm/masters/v32.0/parts/c_zzface.js'; s=open('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/tree/masters/v32.0/parts/c_zzface.js').read(); a="    const FACE54 = ctx.faces && ctx.faces.cast ? ctx.faces : null;\n"; assert s.count(a)==1; s=s.replace(a,a+"    const HIMSKN54 = null, FACED54 = NINE;\n"); open(f,'w').write(s)
P
grep -rn "FC54\|SELF54\|FACES54\|EYES54" /tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/dm/masters/v32.0/parts/*.js | grep -v c_zzface | cut -c60-300 | head
