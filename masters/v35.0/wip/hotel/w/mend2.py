import sys,re
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
KEYS="const KEYS53 = { gone: [508, 301, 302, 303, 304, 306, 307, 202, 205, 209, 212, 403, 406, 104], look: {} };\n"
DOWN="const HALLDOWN = { door: [[0.5, -1.0], [-2.2, -2.0], [-0.9, 1.35], [3.7, 0.4], [-3.9, 0.7]], lift: [[-0.5, -6.0], [-1.55, -7.9], [1.55, -7.9]], sofa: [[2.5, -6.8], [1.2, -4.0], [3.9, -2.4]], desk: [[-3.62, -2.7], [-3.62, -5.3]] };\n"
ed(D+'b_worldh_hall.js',[("    "+KEYS,""),("    /* the hall's round lamps, by whose light they are (b_worldl_light.js RLG.lobby): the four squares that were here stand among them */\n    "+DOWN,"")])
ed(D+'b_worlds_street.js',[("    const WIN508 = { lit: null };\n",""),("    const GLASS53 = { q: null, m: null };\n",""),("    const PETAL53 = { q: null };\n",""),("    const HALLPANE = {};\n",""),
 ("    const ALMS53 = { g: null, L: [], t: 0, day: null }, ALMSWAY = ","    const ALMSWAY = "),
 ("    const LIT53 = { w53fhotel:","    const lit53 = () => ({ w53fhotel:"),("w53fmart: [[0.0, 0.527, 1.0, 1.0]] };","w53fmart: [[0.0, 0.527, 1.0, 1.0]] });"),("L = LIT53[key] || [],","L = lit53()[key] || [],"),
 ("    const FACE53 = { rows:","    const face53 = () => ({ rows:"),("own: [1, 2] };","own: [1, 2] });"),
 ("    function hotelFace(X, zf, y0, y1) {\n","    function hotelFace(X, zf, y0, y1) { const FACE53 = face53();\n")])
s=open(D+'b_worlds_street.js',encoding='utf-8').read()
# arrow consts are not hoisted either: functions
s=s.replace("    const lit53 = () => ({ w53fhotel:","    function lit53() { return { w53fhotel:").replace("w53fmart: [[0.0, 0.527, 1.0, 1.0]] });","w53fmart: [[0.0, 0.527, 1.0, 1.0]] }; }")
s=s.replace("    const face53 = () => ({ rows:","    function face53() { return { rows:").replace("own: [1, 2] });","own: [1, 2] }; }")
open(D+'b_worlds_street.js','w',encoding='utf-8').write(s)
ed(D+'b_worldl_light.js',[("    const RLNODE = {}, RLVOL = {}; let rlAsked = false, rlTag = '';","    let rlAsked = false, rlTag = '';")])
ed(D+'b_world.js',[("    const things = {};\n","""    const things = {};
    /* (v35.0) WHAT THE NEW DRESSING KEEPS (b_worldh_hall.js, b_worldr_rooms.js, b_worlds_street.js, b_worldl_light.js are functions, called from here on before their own parts have run): whose keys are out, the hall's round lamps by whose light they are (at x, z off its middle), the lamps' panes, the fifth floor's one window, the hall's
       lamps in its glass, the marigolds, the monks, the traced light's volumes */
    """+KEYS+"    "+DOWN+"""    const HALLPANE = {}, WIN508 = { lit: null }, GLASS53 = { q: null, m: null }, PETAL53 = { q: null }, ALMS53 = { g: null, L: [], t: 0, day: null }, RLNODE = {}, RLVOL = {};
""")])
