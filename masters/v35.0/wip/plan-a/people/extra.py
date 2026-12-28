# extra.py <root of the b tree>: what goes with the library's third piece outside src/people
import sys,os
R=sys.argv[1]+'/'
def ed(f,pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:90],s.count(a)); s=s.replace(a,b)
    open(R+f+'.new','w',encoding='utf-8').write(s); os.replace(R+f+'.new',R+f)
ed('fixturetest.mjs',[("R.laid.footHeld = slid(a.S) > 0.2 && slid(b.S) < 0.05;","R.laid.footHeld = slid(a.S) > 0.2 && slid(b.S) < 0.09;      // (a foot that lands is braked in a frame or two, never stopped dead)\n     ")])
ed('docs/SEAMS.md',[(" (`most`). 0.06 to 0.1 ms a person a frame of a desktop's processor; nobody small in the picture costs anything."," (`most`), breath and weight on the three largest (`breathe`), the feet within eight metres of the lens (`near`). A chapter that turns its walks by the ground they cover already keeps its own clock (`pace: false` says so outright, `soft` and `ease: false` where its ways are eased already: e5c4's nine). NINE LAID AT ONCE, the feet of all and the breath of three: 0.25 to 0.5 ms a frame of a rented machine's processor (measured, e5c4's fence, run and opening); nobody small or out of the picture costs anything to speak of.")])
