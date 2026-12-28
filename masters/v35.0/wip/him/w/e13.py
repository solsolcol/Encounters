import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
z=open(R+'masters/v33.0/parts/c_zface.js',encoding='utf-8').read(); m=re.search(r"\n      zavier: (\{ key: 'p55zavsk'.*?\]\] \}),\n",z,re.S); assert m
SK=m[1]
ed('src/people/himself.mjs',[
 ("const dice = (a) =>","""/* HIS SKIN (surface.mjs: the lines his face has when its muscles work, its pores' little shine, the blood in it), by the finale's own numbers (masters/v33.0/parts/c_zface.js SKIN55, printed by skinsheet.py), its sheet the key `p55zavsk`: without it he is clay beside people who have skin. `image` loads a picture (the chapter's ctx.loadImageTexture); what comes back is what a cast of faces takes as its `skin` */
export const SKIN = """+SK+""";
export function skinOf(image, lights) { const Q = { t: null, done: false }; image(SKIN.key, 'image/webp').then(t => { Q.done = true; if (!t) return; t.colorSpace = ''; t.wrapS = t.wrapT = 1001; t.anisotropy = 2; t.needsUpdate = true; Q.t = t; }, () => { Q.done = true; }); return { of: { zavier: SKIN }, sheet: (k) => (k === SKIN.key ? Q.t : null), lights: lights || [], ready: () => Q.done, dispose() { if (Q.t) Q.t.dispose(); Q.t = null; } }; }
const dice = (a) =>"""),
 ("  let FC = null, BOOK = null;","  let FC = null, BOOK = null; const SKN = K.faces && K.faces.key && K.image ? skinOf(K.image, K.faces.lights) : null;"),
 ("moods, who: { zavier:","moods, ...(SKN ? { skin: SKN } : {}), who: { zavier:"),
 ("matte(); const L = P.lv[0]; if (!L) return false;","matte(); const L = P.lv[0]; if (!L || (SKN && !SKN.ready())) return false;"),
 ("   faces        the chapter's own cast of faces, he in it (FC);","   image        the chapter's ctx.loadImageTexture, where it declares `p55zavsk`: his skin (a chapter with a cast of its own: `skin: ctx.lib.himself.skin(ctx.loadImageTexture, its lights)` in it)\n   faces        the chapter's own cast of faces, he in it (FC);"),
])
ed('src/main.js',[("import { himselfOf, BODY as HIMBODY, SELF as HIMSELF_ } from","import { himselfOf, skinOf as HIMSKIN, BODY as HIMBODY, SELF as HIMSELF_ } from"),("{ body: HIMBODY, self: HIMSELF_ })","{ body: HIMBODY, self: HIMSELF_, skin: HIMSKIN })")])
ed('masters/v32.0/parts/c_zzface.js',[("camera, lookSave: (P) => lookSave(P), book: () => FB54,","camera, ...(HIMSKN54 ? { skin: HIMSKN54 } : {}), lookSave: (P) => lookSave(P), book: () => FB54,"),("    const FC54 = FACE54 && FACE54.cast(","    const HIMSKN54 = FACE54 && cast.zavier && DATA.assets.includes('p55zavsk') ? ctx.lib.himself.skin(ctx.loadImageTexture, LAMPS54M) : null;      // (Master Zavier's own skin, the finale's: nobody else here has one yet)\n    const FC54 = FACE54 && FACE54.cast(")])
ed('masters/v32.0/parts/a_head.js',[("'p55zavh'","'p55zavh', 'p55zavsk'")] if open(R+'masters/v32.0/parts/a_head.js',encoding='utf-8').read().count("'p55zavh'")==1 else [])
ed('masters/v31.0/parts/a_head.js',[("'p53faces', 'p55zav', 'p55zavh'","'p53faces', 'p55zav', 'p55zavh', 'p55zavsk'"),("p55zavh: \"his full body with a face that moves, the same way\" }","p55zavh: \"his full body with a face that moves, the same way\",\n      p55zavsk: \"his skin's own lines and shine\" }")])
ed('masters/v31.0/parts/c_zzahim.js',[("save: (P) => lookSave(P),","save: (P) => lookSave(P), image: DATA.assets.includes('p55zavsk') ? ctx.loadImageTexture : null,")])
