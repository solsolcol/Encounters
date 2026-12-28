import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("LV.light = d > 7.1; LV.far = d > 2.5; }\n", "LV.light = d > 7.1; LV.far = d > 2.5; }\n    /* (his full body landed, but its face not yet joined to its movements, its skin or its list: until all of it is there he is the lighter one, whole. Never two faces through one another: e5c3's opening at 6.0 s, on a page opened without its curtain) */\n    if (!P.lv[0].joined) { for (const o of P.lv[0]) o.visible = false; for (const o of P.lv[1] || []) o.visible = true; if (H) H.visible = false; P.lvShown = -3; return; }\n"),
])
