# lay3.py <the project's folder> [lab] : the hotel's light on its people laid in e5c3's parts: c_castlight.js new, its render line (`lab`: its numbers can be changed from the page: window.LT)
import sys, json, re, os
T = sys.argv[1].rstrip('/') + '/'; D = T + 'masters/v31.0/parts/'; LAB = 'lab' in sys.argv; H = os.path.dirname(os.path.abspath(__file__)) + '/'
def rd(f): return open(f, encoding='utf-8').read()
def wr(f, s):
    if os.path.exists(f): os.remove(f)          # (never into a file two folders share)
    open(f, 'w', encoding='utf-8').write(s)
N = json.load(open(H + 'light_num3.json')); row = lambda d: '{ ' + ', '.join('%s: %s' % (k, json.dumps(v) if isinstance(v, list) else '%g' % v) for k, v in d.items()) + ' }'
P = rd(H + 'c_castlight3.js')
if P.count('@PLACES3@') != 1: sys.exit('lay3: no one place for the numbers')
P = P.replace('@PLACES3@', '{ ' + ',\n        '.join('%s: %s' % (k or "''", row(v)) for k, v in N.items()) + ' }')
P = P.replace('    /*@LAB@*/\n', '' if not LAB else "    window.LT = out53; window.T3 = THREE; window.CAST53 = cast; window.LAMPS53 = LAMPS53; window.CUBE53 = cube53; window.WALL53 = wall53; window.LT_PLACES = JSON.parse(" + json.dumps(json.dumps(N)) + ");\n")
wr(D + 'c_castlight.js', P)
h = rd(D + 'a_head.js')
if 'ownLamps: true' not in h:
    a = "    render: { freePictures: true },"
    if h.count(a) != 1: sys.exit('lay3: his render line stands %d times' % h.count(a))
    h = h.replace(a, "    render: { freePictures: true, ownLamps: true },          // (v35.0: no lamp of another chapter's: chapter 1's burner lamp, orange and sixteen metres wide, burned on in this hotel for whoever began it from the title; its people are lit by the lamps one sees: c_castlight.js)"); wr(D + 'a_head.js', h)
print('e5c3 laid' + (' (lab)' if LAB else ''))
