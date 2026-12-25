# second part of the "as delivered" way: what is worn is set aside, the sheet kept byte for byte
R='/root/fcast/enc/'
def rep(f,a,b,n=1):
    s=open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:80]); open(R+f,'w',encoding='utf-8').write(s.replace(a,b))
f='tools/face/newface.sh'
rep(f,'step "measured"; $MP "$T/lidpaint.py"','''if [ ! -f "$W/worn.log" ]; then $MP "$T/worn.py" "$W/full.npz" "$W/lm3d.npy" "$W/tex.png" $SC "$W/bare.npz" "$W/worn.npz" > "$W/worn.log" 2>&1
  if [ -f "$W/worn.npz" ]; then step "something is worn on this face: set aside, given back still at the end"; mv "$W/bare.npz" "$W/full.npz"; python3 -I "$T/to3d.py" "$W/full.npz" "$W/plain.glb" "$W/lm.json" "$W/front.log" 1024 0.30 "$W/lm3d.npy" >> "$W/worn.log" 2>&1; fi; fi
WORN=; [ ! -f "$W/worn.npz" ] || WORN=$W/worn.npz; export WORN
step "measured"; $MP "$T/lidpaint.py"''')
rep(f,'(cd "$ND" && node facepack.mjs "$BODY"','(cd "$ND" && KEEPSHEET=$ASD node facepack.mjs "$BODY"')
f='tools/face/facepack.py'
rep(f,"D = np.load(sys.argv[1], allow_pickle=True); o = sys.argv[2];","""D = dict(np.load(sys.argv[1], allow_pickle=True)); o = sys.argv[2];
if os.environ.get('WORN'):                              # (what the person wears on the face, worn.py: back where it was, in the part of the head that never bends)
    Q = np.load(os.environ['WORN']); n0 = len(D['b_pos']); D['b_ix'] = np.vstack([D['b_ix'], Q['ix'] + n0]); D.update({'b_' + k: np.concatenate([D['b_' + k], Q[k].astype(D['b_' + k].dtype)]) for k in ('pos', 'nor', 'uv', 'jo', 'we')}); print('worn, given back:', len(Q['ix']), 'triangles')
""")
f='tools/face/facepack.mjs'
rep(f,"old.dispose(); const tex = mat.getBaseColorTexture(), im = await sharp(sheet).webp({ quality: 93 }).toBuffer(); tex.setImage(im).setMimeType('image/webp').setURI('');","old.dispose(); const tex = mat.getBaseColorTexture(); let im = tex.getImage(); if (!process.env.KEEPSHEET) { im = await sharp(sheet).webp({ quality: 93 }).toBuffer(); tex.setImage(im).setMimeType('image/webp').setURI(''); }      // (KEEPSHEET: a face kept as delivered keeps its sheet's own bytes)")
s=open(R+'tools/face/facepack.py').read().split('\n'); print('patched 2;', s[1][:60])
