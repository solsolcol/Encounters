import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("skins: { 0: 'p55zavh' } }];", "skins: { 0: 'p55zavn' } }];      // (`p55zavn`: the finale's near body, its cloth, hair and hands cut by what a picture can show, a third of a millimetre, 296,529 triangles to 98,120; its face, mouth, lids and paint the same bytes, its movements packed: masters/v35.0/him/near.sh)"),
 ("shut: 0, low: 0.30 };", "shut: 0, low: 0.30, without: ['jawLeft', 'jawRight', 'mouthLeft', 'mouthRight', 'foldNaso', 'foldCrow', 'foldNose', 'foldUnder', 'foldChin'] };      /* (`without`: what his packed file leaves out: masters/v35.0/him/near.sh says the same names) */"),
 ("  function land() { if (!P.ready || !P.lv) return true; holeOf();", """  /* (his lighter body is drawn from seven metres on, at most 290 pixels of him on a phone: its sheet at half its size there, four times what those pixels can show, and a quarter of the room on the card. The finale's own copy of that sheet is not touched) */
  function halved() { for (const o of (P.lv && P.lv[1]) || []) for (const m of [].concat(o.material)) { const t = m && m.map, i = t && t.image; if (!t || (t.userData && t.userData.halved) || !i || !(i.width > 1024)) continue; try { const c = document.createElement('canvas'), k = 1024 / Math.max(i.width, i.height); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); const q = t.clone(); q.image = c; q.source = new THREE.Source(c); q.userData = { halved: true }; q.needsUpdate = true; m.map = q; m.needsUpdate = true; } catch (e) { /* (no canvas here: the whole sheet, as before) */ } } }
  function land() { if (!P.ready || !P.lv) return true; if (P.lv[1] && !LV.halved) { LV.halved = true; halved(); } holeOf();"""),
])
for f,asset in (('masters/v32.0/parts/a_head.js',1),('masters/v31.0/parts/a_head.js',1)):
    p=R+f; s=open(p,encoding='utf-8').read(); assert s.count("'p55zavh'")==1 and s.count("      p55zavh: \"his full body with a face that moves, the same way\",")==1,(f,s.count("'p55zavh'")); s=s.replace("'p55zavh'","'p55zavn'").replace("      p55zavh: \"his full body with a face that moves, the same way\",","      p55zavn: \"his full body with a face that moves, the same way (the finale's, its cloth cut for a phone's film)\","); open(p,'w',encoding='utf-8').write(s); print('ok',f)
for f in ('masters/v32.0/parts/c_zzahim.js','masters/v31.0/parts/c_zzahim.js'): ed(f,[("DATA.assets.includes('p55zavh')","DATA.assets.includes('p55zavn')")])
p=R+'build.py'; s=open(p,encoding='utf-8').read(); i=s.index("    'p55zavh':      ("); j=s.index("\n",i); s=s[:j]+"\n    'p55zavn':      ('assets/p55zavn.glb', True, False),     # Zavier's near body for the films of older chapters (R291): p55zavh cut by a third of a millimetre, its movements packed (masters/v35.0/him/near.sh)"+s[j:]; assert s.count("'p55zav', 'p55zavh', 'p55drv'")==1; s=s.replace("'p55zav', 'p55zavh', 'p55drv'","'p55zav', 'p55zavh', 'p55zavn', 'p55drv'"); open(p,'w',encoding='utf-8').write(s); print('ok build.py')
