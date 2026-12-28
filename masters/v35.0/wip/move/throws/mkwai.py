#!/usr/bin/env python3
"""mkwai.py : the greeting in c_zzbhands.js made a true wai (kit/wai.mjs on Master Zavier's own body; its thirteen bones by kit/somebones.mjs). Run again it lays the newest numbers in"""
import json,subprocess,re
S='/tmp/claude-0/s/917798009212/scratchpad/ag/move'; B='Spine02,Spine01,Spine,neck,Head,LeftShoulder,LeftArm,LeftForeArm,LeftHand,RightShoulder,RightArm,RightForeArm,RightHand'
J=subprocess.run(['node','somebones.mjs','../takes/bodies/p55zav-takes.glb','Wai_1','15',B],cwd=S+'/kit',capture_output=True,text=True,check=True).stdout.strip()
p=S+'/throws/c_zzbhands.js'; s=open(p,encoding='utf-8').read()
a=s.index("      /* HE GREETS THE LITTLE HOUSE"); b=s.index("      /* HE OPENS HIS OWN DOOR")
new="""      /* HE GREETS THE LITTLE HOUSE (the opening, 5.5 to 12.7 s): A WAI. The hands come together before the chest, palms facing; the head bows to them until the thumbs touch the tip of the nose, as for an elder, a teacher, whoever keeps a place; "your elbows should be kept squarely close to the side of your body" (thailandfoundation.or.th, "Wai: The Thai Greeting"; held against its photographs, from
         before and from the side). Solved once on his own body (tools/wai.mjs): each palm laid against the middle of him by the side its own skin rests on, no finger bent, an elbow that is a hinge, the wrist's turn inside what a wrist does. Here as numbers, his back, his neck, his head and his arms, fifteen a second, laid over him as he stands and given back before he is posed again (v11.5). He stays in it
         as long as the film does (7.2 to 11.0 s), breathing */
      const WAI = @J@, WASB = new Map(), _bq = new THREE.Quaternion(), _bp = new THREE.Quaternion(), _bx = new THREE.Vector3(), r5 = (x) => x * x * x * (x * (x * 6 - 15) + 10), WQ = (() => { const s = atob(WAI.q), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Int16Array(u.buffer); })();
      const bowBack = () => { for (const [b, q] of WASB) b.quaternion.copy(q); WASB.clear(); };
      function bow(P, t) { if (t < 5.45 || t > 12.75) return; const k = r5(c01((t - 5.45) / 0.45)) * (1 - r5(c01((t - 12.2) / 0.55))); if (!(k > 0.001)) return; const u = t < 7.2 ? t - 5.55 : t < 11.0 ? 1.65 + 0.35 * (t - 7.2) / 3.8 : 2.0 + t - 11.0, f = c01(u / WAI.secs) * (WAI.n - 1), i = Math.min(WAI.n - 2, Math.floor(f)), bn = (n) => (P.bone && P.bone[n]) || P.group.getObjectByName(n), from = (b, j) => { const o = (b * WAI.n + j) * 4; return [WQ[o] / 32767, WQ[o + 1] / 32767, WQ[o + 2] / 32767, WQ[o + 3] / 32767]; };
        WAI.bones.forEach((n, b) => { const B = bn(n); if (!B) return; if (!WASB.has(B)) WASB.set(B, B.quaternion.clone()); _bq.set(...from(b, i)).normalize().slerp(_bp.set(...from(b, i + 1)).normalize(), f - i); B.quaternion.slerp(_bq, k); });
        { const B = bn('Spine02'), a = 0.007 * Math.sin((t - 7.2) * 1.55) * r5(c01((t - 7.2) / 1.0)) * (1 - r5(c01((t - 10.2) / 0.8))); if (B && Math.abs(a) > 1e-5) { P.group.updateWorldMatrix(true, true); B.parent.getWorldQuaternion(_bp); _bx.set(Math.cos(P.group.rotation.y), 0, -Math.sin(P.group.rotation.y)); _bq.setFromAxisAngle(_bx, a); B.quaternion.premultiply(_bp).premultiply(_bq).premultiply(_bp.invert()); } }
        P.group.updateMatrixWorld(true); }
""".replace('@J@',J)
s=s[:a]+new+s[b:]; s=s.replace("He greets the house with his hands together; he pushes the hotel's glass door","He greets the house with a wai; he pushes the hotel's glass door").replace("(tools: people/bow.mjs for the greeting)","(tools/wai.mjs for the greeting)")
open(p,'w',encoding='utf-8').write(s); print(len(s))
