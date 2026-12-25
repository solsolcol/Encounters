# edits.py <root of a copy>: my piece laid in every file but main.js (glue.py): each change by a string that stands there once
import sys,os
R=sys.argv[1].rstrip('/')+'/'; HERE=os.path.dirname(os.path.abspath(__file__))+'/'
def ed(f,pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        if s.count(a)!=1: raise SystemExit('not once (%d) in %s: %s'%(s.count(a),f,a[:100]))
        s=s.replace(a,b)
    open(R+f+'.new','w',encoding='utf-8').write(s); os.replace(R+f+'.new',R+f)
ed('src/chapters/chtest.js',[('faces: ctx.faces, three: ctx.THREE,','faces: ctx.faces, three: ctx.THREE,\n      /* v35.0: the finale\'s bodies for anybody (the hundred-and-twelfth seam), for fixturetest\'s own proof; nobody here is named */\n      lib: ctx.lib,')])
k='K.farSeam = await p.evaluate(() => {\n'
ed('fixturetest.mjs',[(k,open(HERE+'fixture.block.mjs',encoding='utf-8').read()+k)])
ed('tools/filmcheck/page.js',[
 ("    X.frame(t); const sg = SEG(),","    X.frame(t); if (LAY) LAY({ film: true, id: { open: 'intro', opening: 'intro', endAhold: 'endA' }[NAME] || NAME, t });\n    const sg = SEG(),"),
 ("SEG = C.seg || (() => F1.seg);","LAY = window.__enc && window.__enc.peopleLay, SEG = C.seg || (() => F1.seg);      // (`LAY`: what a chapter has asked of ctx.lib.people is read as the picture has it, and taken off before the film goes on: seam 112)\n     "),
 ("if (OPT.cars !== false) carsAt(t); }\n  }","if (OPT.cars !== false) carsAt(t); }\n    if (LAY) window.__enc.peopleOff();\n  }")])
row=open(HERE+'seams.row.md',encoding='utf-8').read().rstrip('\n')
s=open(R+'docs/SEAMS.md',encoding='utf-8').read().split('\n'); at=[i for i,l in enumerate(s) if l.startswith('| `filmLife`')] or [i for i,l in enumerate(s) if l.startswith('| `ctx.faces` |')]
if len(at)!=1: raise SystemExit('no place in docs/SEAMS.md'); 
s.insert(at[0]+1,row); open(R+'docs/SEAMS.md.new','w',encoding='utf-8').write('\n'.join(s)); os.replace(R+'docs/SEAMS.md.new',R+'docs/SEAMS.md')
if '--declare' in sys.argv:
    ed('masters/v32.0/parts/c_cast.js',[("    for (const n of NINE) cast[n] = castOne(n);\n","    for (const n of NINE) cast[n] = castOne(n);\n"+open(HERE+'declare.e5c4.js',encoding='utf-8').read())])
if '--declare' in sys.argv or '--two' in sys.argv:
    ed('src/chapters/e2/e2c5.js',[("    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];\n","    const ENC_TALK = ['Talk_with_Left_Hand_on_Hip', 'Talk_with_Left_Hand_Raised'];\n"+open(HERE+'declare.e2c5.js',encoding='utf-8').read())])
    ed('src/chapters/e3/e3c5.js',[("      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });\n","      talk: 'Talk_with_Hands_Open', talkWeight: 0.85, look: 1, armFix: { sh: 6, arm: 7 } });\n"+open(HERE+'declare.e3c5.js',encoding='utf-8').read())])
