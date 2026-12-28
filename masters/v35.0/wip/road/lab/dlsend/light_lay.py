# light_lay.py <the chapter's parts folder> [lab] [part] : piece two laid in e5c4's parts by the words that stand there (c_castlight.js new; c_cast.js nightTick; c_zgame.js the torch at his feet). `lab`: numbers can be changed from the page (window.LT); `part`: c_castlight.js written again and nothing else
import sys, json, re
D = sys.argv[1].rstrip('/') + '/'; LAB = 'lab' in sys.argv; 
import os
H = os.path.dirname(os.path.abspath(__file__)) + '/'
def rd(f): return open(f, encoding='utf-8').read()
def put(s, a, b, n=1):
    k = s.count(a)
    if k != n: sys.exit('light_lay: %d times instead of %d: %s' % (k, n, a[:140]))
    return s.replace(a, b)
# ---- the new part, its places from the numbers' file
N = json.load(open(H + 'light_num.json')); row = lambda d: '{ ' + ', '.join('%s: %s' % (k, json.dumps(v) if isinstance(v, list) else '%g' % v) for k, v in d.items()) + ' }'
P = put(rd(H + 'c_castlight.js'), '@PLACES@', '{ ' + ',\n        '.join('%s: %s' % (k, row(v)) for k, v in N.items() if k != 'numbers') + ' }')
if LAB:
    P = P.replace('    const LIGHT54 = ctx.lib', '    const LTPL54 = JSON.parse(' + json.dumps(json.dumps({k: v for k, v in N.items() if k != 'numbers'})) + ');\n    const LIGHT54 = ctx.lib', 1)
    P += "    window.LT = LIGHT54; window.T3 = THREE; window.CAST54 = cast; window.__LAMPS = LAMPS54; window.PHN54 = PHN54; window.LT_PLACES = LTPL54;\n"
open(D + 'c_castlight.js', 'w', encoding='utf-8').write(P)
if 'part' in sys.argv: print('the part alone' + (' (lab)' if LAB else '')); sys.exit(0)
# ---- the night's tick: everybody's own colour as it was, the lit copy's beside it (the cold that holds him, and nothing else), and the phones
s = rd(D + 'c_cast.js')
s = put(s, "        const v = v1 * v1 * (3 - 2 * v1);\n" if "        const v = v1 * v1 * (3 - 2 * v1);\n" in s else "v = v1 * v1 * (3 - 2 * v1);\n", ("        const v = v1 * v1 * (3 - 2 * v1);\n" if "        const v = v1 * v1 * (3 - 2 * v1);\n" in s else "v = v1 * v1 * (3 - 2 * v1);\n") + "        if (n !== 'zavier') phoneAt54(P, NINE.indexOf(n), v, false);          // (v35.0: the phone he or she holds down at the path: c_castlight.js)\n")
a = "        if (morning || x > 150 || !P.group.visible) { c.setRGB(1, 1, 1); continue; }\n"
s = put(s, a, "        /* (v35.0: the copy of them the lamps one sees are laid on takes none of the colour below, only the cold that holds him: his sodium light goes grey and sinks) */\n        { const q = Math.min(1, P.cold54 > 0.001 ? P.cold54 : 0); litNight54(n).setRGB(1 - 0.46 * q, 1 - 0.33 * q, 1 - 0.12 * q); }\n        if (morning || x > 150 || !P.group.visible) { c.setRGB(1, 1, 1); if (n !== 'zavier') phoneAt54(P, NINE.indexOf(n), 0, true); continue; }\n")
i = s.index("    function nightTick() {"); j = s.index("\n    }\n", i) if "\n    }\n" in s[i:] else -1
# (the tick's own end: the last line of the function closes with ' } }' as it stands)
body_end = re.compile(r"(c\.setRGB\(\(c\.r \+ \(L \* 0\.9 - c\.r\) \* w\) \* d, \(c\.g \+ \(L \* 0\.95 - c\.g\) \* w\) \* d, \(c\.b \+ \(L \* 1\.05 - c\.b\) \* w\) \* d\); \} \}) \}\n")
k = len(body_end.findall(s))
if k != 1: sys.exit('light_lay: the end of nightTick stands %d times' % k)
s = body_end.sub(lambda m: m.group(1) + " nightLight54(); }\n", s)
open(D + 'c_cast.js', 'w', encoding='utf-8').write(s)
# ---- the torch at his feet: its light lies on the ground as light
z = rd(D + 'c_zgame.js')
z = put(z, "RB.torch = [pool(lx + dx * 1.25, 0.036, lz + dz * 1.25, 1.05, 2.4, 0xffe6b0, 0.5, { parent: g, ry: gy }), glow(lx, 0.06, lz, 0.13, 0xfff0c8, 0.6, null, g)];",
        "RB.torch = [beamLie54(g, lx, lz, gy, 3.4), glow(lx, 0.06, lz, 0.13, 0xfff0c8, 0.6, null, g), pool(lx + dx * 1.25, 0.034, lz + dz * 1.25, 1.05, 2.4, 0xffe6b0, 0.06, { parent: g, ry: gy })]; lampFall54.p = [lx + dx * 0.55, 0.07, lz + dz * 0.55];          // (v35.0: its light lies on the path and the grass as light on them, brighter than they are and no paler, where a white spindle lay on them and lit nothing; that card stays as the breath of light in the air over it)")
open(D + 'c_zgame.js', 'w', encoding='utf-8').write(z)
# ---- its lamps are its own: whoever comes from the title had chapter 1's burner lamp standing in it, on the path, the fence and the hill, and by it (R230)
h = rd(D + 'a_head.js')
if re.search(r"\n    render: \{[^\n]*ownLamps: true", h): k = 1
else: h, k = re.subn(r"(\n    render: \{ freePictures: true, far: 400[^}\n]*?)( \},)([^\n]*)\n", lambda m: m.group(1) + ", ownLamps: true" + m.group(2) + (m.group(3) or "          // (v35.0: no lamp of another chapter's. Chapter 1's burner lamp, orange and sixteen metres wide, burned on in this one for whoever began it from the title: his R230 of the finale; the people here are lit by the lamps one sees: c_castlight.js)") + "\n", h)
if k != 1: sys.exit('light_lay: his render line stands %d times' % k)
open(D + 'a_head.js', 'w', encoding='utf-8').write(h)
print('light laid' + (' (lab)' if LAB else ''))
