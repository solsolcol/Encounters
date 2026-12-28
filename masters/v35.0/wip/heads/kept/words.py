import re
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b,n in pairs:
        assert s.count(a)==n,(p,s.count(a),a[:80]); s=s.replace(a,b)
    open(p+'.new','w',encoding='utf-8').write(s); import os,shutil; shutil.copymode(p,p+'.new'); os.replace(p+'.new',p); print(p,len(pairs))
ed('build.py',[('drawn near, at most four at once (c_zzface.js','drawn whenever near enough to be read, however many at once (c_zzface.js',9)])
ed('masters/v32.0/people/keys.json',[('drawn near, at most four at once (c_zzface.js','drawn whenever near enough to be read, however many at once (c_zzface.js',9)])
ed('masters/v32.0/parts/c_zzface.js',[("if (!U || P.lv[1].length !== 1 || !G.index || G.index.count !== U[0] * 3) return;","if (!U || P.lv[1].length !== 1 || !G.index || G.index.count !== U[0] * 3) { if (U) console.warn('e5c4: the hole under ' + (P.name || 'somebody') + \"'s moving face was worked out for another lighter body: \" + U[0] + ' triangles, the one here has ' + (G && G.index ? G.index.count / 3 : 'none') + ' (tools/face/under.mjs): past arm\\'s length the whole full body is drawn'); return; }",1)])
ed('masters/v32.0/people/heads.sh',[
 ('if [ "$1" = all ]; then for p in ryan lily rose benny jason meiling desmond mala ravi; do bash "$0" $p "$W" > "$W/$p.log" 2>&1 & done; wait; grep -h "limits held" "$W"/*.txt; exit 0; fi\n',
  'if [ "$1" = all ]; then touch "$W/begun"; for p in ryan lily rose benny jason meiling desmond mala ravi; do bash "$0" $p "$W" > "$W/$p.log" 2>&1 & done; wait; grep -h "limits held" "$W"/*.txt || true; no=; for p in ryan lily rose benny jason meiling desmond mala ravi; do set -- $(row $p); [ -n "$(find "$W/heads/${1}f.glb" -newer "$W/begun" 2>/dev/null)" ] || no="$no $p"; done; [ -z "$no" ] || { echo "NOT MADE:$no (their last words: $W/<who>.log)"; exit 1; }; exit 0; fi      # (a head of the run before was taken for this one\'s: 25 Dec 2026)\n',1),
 ('FACERIG_DATA="$D" sh "$ROOT/masters/v34.0/faces/rig/newhead.sh"','rm -f "$W/heads/${f}f.glb"; FACERIG_DATA="$D" sh "$ROOT/masters/v34.0/faces/rig/newhead.sh"',1)])
ed('tools/face/newface.sh',[
 ('if [ ! -f "$W/shell.log" ]; then $MP "$T/shell.py" "$W/full.npz" "$W/lm3d.npy" $SC > "$W/shell.log" 2>&1; grep','if [ ! -f "$W/shell.log" ]; then $MP "$T/shell.py" "$W/full.npz" "$W/lm3d.npy" $SC > "$W/shell.log.part" 2>&1; mv "$W/shell.log.part" "$W/shell.log"; grep',1),
 ('> "$W/lipline.log" 2>&1 || exit 1; grep','> "$W/lipline.log.part" 2>&1 || { tail -n 3 "$W/lipline.log.part"; exit 1; }; mv "$W/lipline.log.part" "$W/lipline.log"; grep',1),
 ('"$W/worn.npz" > "$W/worn.log" 2>&1\n','"$W/worn.npz" > "$W/worn.log.part" 2>&1\n',1),
 ('"$W/front.log" 1024 0.30 "$W/lm3d.npy" >> "$W/worn.log" 2>&1; fi; fi\n','"$W/front.log" 1024 0.30 "$W/lm3d.npy" >> "$W/worn.log.part" 2>&1; fi; mv "$W/worn.log.part" "$W/worn.log"; fi      # (each of these steps says it is done with its own last act: a run stopped in the middle left a log, and the next one took the half-made for made)\n',1),
 ('nostrils > "$W/nose.log" 2>&1; [ -f "$W/nose.npz" ] || { tail -3 "$W/nose.log"; exit 1; }; mv "$W/nose.npz" "$W/full.npz"; fi;','nostrils > "$W/nose.log.part" 2>&1; [ -f "$W/nose.npz" ] || { tail -3 "$W/nose.log.part"; exit 1; }; mv "$W/nose.npz" "$W/full.npz"; mv "$W/nose.log.part" "$W/nose.log"; fi;',1)])
