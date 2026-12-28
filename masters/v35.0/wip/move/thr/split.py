# split.py: takes his hands (the greeting, the doors) out of mkthrow.py into mkhands.py, once
T='/tmp/claude-0/s/917798009212/scratchpad/ag/move/thr/'; s=open(T+'mkthrow.py',encoding='utf-8').read(); open(T+'mkthrow.before-split.py','w',encoding='utf-8').write(s)
i=s.index("      /* HE GREETS THE LITTLE HOUSE"); j=s.index("      /* DESMOND: as it comes out his forearm goes up"); H=s[i:j]
# what his hands' part keeps: everything up to the wrapper; the wrapper is written anew in both
k=H.index("      const Z = cast.zavier;\n      if (Z && HIM53)"); hands=H[:k]
s=s[:i]+"""      const r5 = (x) => x * x * x * (x * (x * 6 - 15) + 10), _bq = new THREE.Quaternion(), Z = cast.zavier;
      if (Z && HIM53) { const f0 = HIM53.filmHim; HIM53.filmHim = (show, t) => { const F = HIM53.film; f0(show, t); if (!show || !F || !learn(Z, ZT)) return; const k = F.name.length === 1 ? 'end' + F.name : F.name, q = where(k, F.T, F.t); if (!q || !Z.group) return; Z.hidden = false; Z.group.visible = true; lay(Z, q); }; }
"""+s[j:]
s=s.replace("arms, armsOff, dawn, reach, ownDoor, glassDoor, roomDoor };","arms, armsOff, dawn };"); assert s.count('%s')==3,s.count('%s')
s=s.replace("if d else ' ', bow, arms)","if d else ' ', arms)")
open(T+'mkthrow.py','w',encoding='utf-8').write(s)
hands=hands.replace('%%','%')
assert hands.count('%s')==1
open(T+'mkhands.py','w',encoding='utf-8').write("""# mkhands.py [out] : writes c_zzbhands.js (episode 5 chapter 3): what Master Zavier's own hands do where he is seen from outside: he greets the little house, and opens the doors he goes through
import sys
T='/tmp/claude-0/s/917798009212/scratchpad/ag/move/thr/'; OUT=sys.argv[1] if len(sys.argv)>1 else T+'c_zzbhands.js'; bow=open(T+'bowed.txt',encoding='utf-8').read().strip()
body='''    /* ================================================================ HIS OWN HANDS, WHERE HE IS SEEN FROM OUTSIDE (masters/v31.0/parts/c_zzbhands.js; 28 Dec 2026). He stood before the little house with his arms hanging, and every door he went through opened by itself before him. He greets the house with his hands together; he pushes the hotel's glass door, and his room's; in ending B
       he draws his own open to Auntie Lily. The arm alone does it, from the shoulder, reaching for where the door's bar or lever is at that very moment (tools: people/bow.mjs for the greeting); no hand, wrist or finger is bent. Laid over him once c_zzahim.js has laid him, by the film's clock, and given back before he is posed again (v11.5) */
    const HANDS53 = (() => {
      const Z = cast.zavier; if (!Z || !HIM53) return null;
"""+hands+"""      const f0 = HIM53.filmHim; HIM53.filmHim = (show, t) => { const F = HIM53.film; bowBack(); f0(show, t); if (!show || !F || !Z.group || !Z.group.visible) return; if (F.name === 'open') { bow(Z, F.t); glassDoor(Z, F.t); roomDoor(Z, F.t, F.T); } else if (F.name === 'B') ownDoor(Z, F.t, F.T); };
      return { reach, bow, ownDoor, glassDoor, roomDoor };
    })();
'''.replace('@@BOW@@',bow)
open(OUT,'w',encoding='utf-8').write(body); print(OUT, len(body))
""".replace('%s','@@BOW@@'))
