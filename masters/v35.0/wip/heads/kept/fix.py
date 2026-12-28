import re
def rd(p): return open(p,encoding='utf-8').read()
def hunks(s): return re.findall(r'<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n', s, flags=re.S)
p='src/faces/cast.mjs'; s=rd(p); H=hunks(s); assert len(H)==2
o,t=H[0]; n=t.replace("lashHook.call(this, sh, fu, half)","lashHook.call(this, sh, fu, half, PXU)"); assert n!=t; s=s.replace('<<<<<<< ours\n'+o+'=======\n'+t+'>>>>>>> theirs\n',n)
o,t=H[1]; n=o.replace("hdDrive(F.hd, o)","hdDrive(F.hd, o, P.self ? P.self.made : null)"); assert n!=o; s=s.replace('<<<<<<< ours\n'+o+'=======\n'+t+'>>>>>>> theirs\n',n); assert '<<<<' not in s; open(p,'w',encoding='utf-8').write(s)
p='src/faces/lids.mjs'; s=rd(p); H=hunks(s); assert len(H)==1; o,t=H[0]; ol=o.split('\n'); tl=t.split('\n'); assert ol[0].startswith("  sh.fragmentShader = f0.replace(RIM") and 'f0.includes(RIM) ?' in tl[0]; ol[0]=tl[0]; s=s.replace('<<<<<<< ours\n'+o+'=======\n'+t+'>>>>>>> theirs\n','\n'.join(ol)); assert '<<<<' not in s; open(p,'w',encoding='utf-8').write(s); print('two files right')
