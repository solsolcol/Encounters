import os
P=os.path.dirname(os.path.abspath(__file__))+'/txt/'
def ed(f,pairs):
    s=open(P+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:70]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
ed('00-head.md',[
 ('(R241: ' if False else 'R241: "You should not remove or delete anything from the older chapters, but you can add to them".','R241: "You should not remove or delete anything from the older chapters, but you can add to them"; R242: "you can add more things or new things or improve, enhance, refine, upgrade, but not delete or remove anything".'),
 ('**The three words of his every line here stands under.**','**The words of his every line here stands under.**'),
 ('film blur, `kit.smear`, is used in three: e5c4\'s game, e4c4\'s strain, e4c2\'s fog.)','film blur, `kit.smear`, is used in play by four: e5c4\'s game and strain, e4c4\'s strain, e4c3\'s breath, e4c2\'s fog.)'),
 ('| Footsteps on the prints, breath | tools/filmcheck/walks.mjs, `steps` | its floors\' sounds (most exist: e4c5 and e4c4 step by hand-written cues) | 2 |','| Footsteps on the prints, breath | tools/filmcheck/walks.mjs, `steps` | its floors\' sounds. Today: stepped by hand-written cues in e5c1 (tiles, shoes), e4c5, e4c4, e4c3 (the hall\'s tiles), e4c2 and e4c1 (at the walks away), e5c3 (two endings); NOT ONE step sound in e5c4 or e5c2 | 2 |')])
ed('e5c4.md',[('297 s of readable faces, 85 % of it SILENT fear','296 s of readable faces, four fifths of it SILENT fear'),
 ('NO footstep is cued anywhere in a chapter','NO footstep sound exists anywhere in a chapter')])
ed('e5c1.md',[('the evening "in the lady\'s house" (R3)','"it should be the lady\'s house" (R3)'),('"Grace\'s head can subtly move" as she talks (R86)','"When grace talks, her head can subtly move" (R86)'),
 ('his flat serves e5c4\'s mornings and e4c3\'s opening too','his flat serves e5c4\'s four mornings too (the same rooms, copied)')])
ed('e5c2.md',[('hands clear of the table (R74); the busy tone (R117)','hands clear of the table (R74)'),('the run shakes as a run, something on the phone\'s screen (R116)','the run shakes as a run, something on the phone\'s screen (R116); Darren\'s call ends on the busy tone (R117)'),
 ('| endB | **LEAVE** (R74, R117); LIFT faces','| endB | **LEAVE** (R74); LIFT faces'),('| endD | **LEAVE** R75\'s and R116\'s work;','| endD | **LEAVE** R75\'s, R116\'s and R117\'s work;')])
ed('e4c5.md',[('1.35 million triangles in the court\'s view, 97 to 106 draws (tracker line 346): **as heavy as a phone should ever be asked.**','372,000 to 731,000 triangles in the fight and the hunt after its lightening (tracker line 447), 1.35 million with the whole cast in the court before it (line 346): **the fight has no room for one more full body.**'),
 ('thirty of his messages are in its 37 seconds','some sixty of his messages are in its 37 seconds')])
ed('e4c4.md',[('(an estate of eight different blocks, trees, cars, moonlit cloud)','(the blocks round it and a newer estate\'s taller ones, trees, cars, moonlit cloud)'),('390 s readable, the third most of the nine','390 s readable, the second most of the nine'),
 ('R110 "no silent stretch"','R110: no silent stretch in the great moment')])
ed('e4c3.md',[('; no palms between the hall and the tables (R135 of V28)',''),('a voice\'s "3, 2, 1!" before','a voice\'s "3,2,1!" before')])
ed('e4c1.md',[('the stall woman\'s beat let go (v24.32)','the look at the stall woman let go: she only stands there as they pass (v24.32)')])
# the additions he now asks for by name (R241, R242), each with why the chapter wants it
ed('e5c3.md',[('| endA | **LIFT** | Pim\'s and Desmond\'s talk by lamplight, faces; the dawn window baked |','| endA | **LIFT, ADD** | Pim\'s and Desmond\'s talk by lamplight, faces; the dawn window baked. ADD, behind them as they talk and with nobody in it: the lift\'s number climbing by itself to 5. No second is added; A is the one ending in which the room is never answered, and a player who sees it goes cold |'),
 ('| lift | **LIFT** | Desmond close','| lift | **LIFT, ADD** | ADD as the doors close: the last hand\'s width of the corridor, its dark standing where they stood. Desmond close')])
ed('e4c4.md',[('| the close (all four) | **LIFT** | her first steps','| the close (all four) | **LIFT, ADD** | ADD two seconds of the empty wheelchair, her shawl over its arm, the lamp\'s light on it (the title\'s own picture; to be checked first that no shot of the close holds it already). Her first steps')])
ed('e4c5.md',[('| devotee | **LIFT** | Mr Koh is the scene','| devotee | **LIFT, ADD** | ADD after "I check: nobody": one knock, far inside the house, that only the student turns to. The scene tells of the house\'s fear and never lets us hear it. Mr Koh is the scene')])
ed('e4c1.md',[('| storm | **LIFT, first of all** | 17 s without one word','| storm | **LIFT, first of all; ADD** | ADD one hold of the master\'s face between two flashes, unmoving, longer than is comfortable. 17 s without one word')])
print('ok')
