import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
KEEP="(k, m) => ctx.loadImageTexture(k, m).then(t => { if (t) madeTex.push(t); return t; })"
ed('masters/v32.0/parts/c_zzface.js',[("ctx.lib.himself.skin(ctx.loadImageTexture, LAMPS54M)","ctx.lib.himself.skin("+KEEP+", LAMPS54M)")])
ed('masters/v31.0/parts/c_zzahim.js',[("image: DATA.assets.includes('p55zavsk') ? ctx.loadImageTexture : null,","image: DATA.assets.includes('p55zavsk') ? "+KEEP+" : null,")])
ed('masters/v32.0/parts/a_head.js',[("p55zavh: \"his full body with a face that moves, the same way\" }","p55zavh: \"his full body with a face that moves, the same way\",\n      p55zavsk: \"his skin's own lines and shine\" }")])
ed('masters/v32.0/parts/d_play.js',[("&& facesStand(),","&& facesStand() && (!HIMSKN54 || HIMSKN54.ready()),")])
