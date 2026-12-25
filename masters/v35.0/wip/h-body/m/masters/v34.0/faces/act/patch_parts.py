# patch_parts.py <folder of the chapter's parts>: the chapter's own share: the body given back first thing in a frame, and how each person stands
import sys; D=sys.argv[1].rstrip('/')+'/'
def ed(f,prs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in prs: assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
ed('c_yfilm.js',[("    function blendBack(P) {\n      const E = P && P.eb;","    function blendBack(P) {\n      if (P && P.trunk) FC55.bodyBack(P);      // (the body of a line's own moment, src/faces/body.mjs: laid last of all with the face, so off before anything else)\n      const E = P && P.eb;")])
ed('c_zface.js',[("    const FC55 = FACE.cast(THREE, {","""    /* HOW EACH ONE STANDS, for the body of a line's own moment (src/faces/body.mjs): on their feet, seated (their hands stay where the take laid them) or walking, by the weight each take has at this moment; none of it in a fall, getting up, lying down */
    const stance55 = (P) => { const o = { stand: 0, sit: 0, walk: 0 }; let all = 0; if (P.carried) { o.sit = 1; return o; } for (const n in P.w) { const w = P.w[n] || 0; if (!(w > 0)) continue; all += w; if (!/Fall|Stand_Up|Lying|Catch|prostrate|seiza/i.test(n)) o[/Sit|Doze|Cry_Seated/i.test(n) ? 'sit' : /Walk|Step_Back/i.test(n) ? 'walk' : 'stand'] += w; } if (all < 1e-3) o.stand = 1; else for (const n in o) o[n] /= all; return o; };
    const FC55 = FACE.cast(THREE, { stance: stance55,""")])
print('parts patched in',D)
