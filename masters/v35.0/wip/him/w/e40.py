import sys,re
R=sys.argv[1].rstrip('/')+'/'; p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read()
a=s.index("  /* does anything of him from the chest up stand in this lens's picture?"); b=s.index("  /* chosen as the picture is about to be drawn, by ITS lens;"); s=s[:a]+s[b:]
a=s.index("    /* THE LENS BECOMES HIS EYES (MAIN and LENS, 28 Dec 2026)"); b=s.index("    LV.light = d > (LV.light ? 6.6 : 7.3);"); s=s[:a]+"""    /* (a picture whose lens becomes his eyes, src/films/shots.mjs `into`, lets go of him itself, once nothing of him stands in it. This is only the last word: a lens inside his own head sees nothing of him) */
    if (d2 < 0.0256) { for (const L of P.lv) for (const o of L || []) o.visible = false; if (H) H.visible = false; P.lvShown = -3; return; }
"""+s[b:]
assert s.count("drawn, become, put, wrap,")==1; s=s.replace("drawn, become, put, wrap,","drawn, put, wrap,"); open(p,'w',encoding='utf-8').write(s); print('ok')
