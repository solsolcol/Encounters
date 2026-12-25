# life.py · the ten chapters' camera (Chad's R244): each chapter's `filmLife` in its own tail.js, and the few small lens moves two of them ask for in their own films. Run on a clean copy of the mended parts (git checkout), every place found once or it stops
import re,sys
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/q/masters/up/'
WHY="""  /* v35.0 · SOMEBODY BEHIND THE LENS (Chad's R244, 24 Dec 2026: "this same level of film autuer finesse and highly movie-like with a camera guy feel and natural camera shake and cinematic look should be upgraded to all the older chapters too"; docs/V35.0-%s.md part 2, its "Strength of the hand"). The engine's
     hundred-and-eleventh seam (src/films/over.mjs has every word of it): laid on the lens only while a picture is drawn; every shot, turn, line and second is as it was. %s */
  const LIFE = {
%s
  };

"""
D={
'e2c5':('E2C5','A steady hand on a parade ground, less while the encik talks, none once the lens leaves the boy and rises.',"""    intro: { hand: 0.5, breath: 0.4, float: 1, soft: 1, look: 'film', focus: [[0, null], [21.6, { on: [7.0, 1.62, 4.2], k: 0.55 }], [29.2, null]] },      // the camp sharp until he sees who is standing by the stores
    endA: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [9.5, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[44.4, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endB: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [10.5, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[32.5, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endC: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [8.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[12.7, { hand: 0, float: 0, focus: null, place: 0 }]] },
    endD: { hand: 0.35, float: 1, soft: 1, focus: [[0, null], [9.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[27.3, { hand: 0, float: 0, focus: null, place: 0 }]] }"""),
'e2c4':('E2C4','A man breathing behind a rifle; a step off the line, a hand that is not steady; the half turn in C at its worst and then dead still. NO LOOK on it: his night and the flare\'s red are better as they are.',"""    intro: { hand: 0.4, breath: 0.6, soft: 1, focus: [[0, null], [10.0, { on: [-7.6, 0.95, 8.6], k: 0.8 }], [19.4, null]] },      // the live rounds sharp, the line of men behind them soft
    endA: { hand: 0.4, breath: 0.7, soft: 1, at: [[7.5, { hand: 0.9 }], [12.3, { hand: 0.6 }]] },
    endB: { hand: 0.8, breath: 0.8, walk: 1, soft: [[2.6, 99]] },
    endC: { hand: 0.5, breath: 0.6, soft: 1, at: [[10.1, { hand: 1.7 }], [12.4, { hand: 0.12, breath: 0 }]] },
    endD: { hand: 1.1, breath: 0.6, walk: 1, soft: 1, at: [[1.0, { hand: 1.7 }], [8.6, { hand: 0.5 }]] }"""),
'e2c3':('E2C3','The truck carries the lens, then his own feet, then a man lying still who hardly breathes.',"""    intro: { hand: 1.0, breath: 0.5, soft: [[17.2, 99]], look: { name: 'night', k: 0.4 }, at: [[17.2, { hand: 0.9, walk: 1 }], [34.4, { hand: 0.35 }], [44.2, { hand: 0.22 }]] },
    endA: { hand: 0.6, breath: 0.6, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endB: { hand: 0.5, breath: 0.7, soft: 1, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.3, breath: 0.5, soft: 1, focus: [[0, null], [1.2, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: { name: 'night', k: 0.4 }, at: [[14.9, { hand: 0, breath: 0, focus: null, place: 0 }]] },
    endD: { hand: 0.9, breath: 0.8, soft: 1, look: { name: 'night', k: 0.4 } }"""),
'e2c2':('E2C2','THE OPENING IS HIS and stays as it is, to the last frame. In the hall a quiet hand; at three in the morning only his breath.',"""    intro: 0,
    endA: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film' },
    endB: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[9.7, { hand: 0.6, focus: null, place: 0 }]] },      // the turn to the table: every head of it to be read
    endC: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[9.6, { hand: 0, breath: 0.6, float: 0, focus: null, place: 0, look: { name: 'night', k: 0.4 } }]] },
    endD: { hand: 0.4, float: 1, soft: 1, focus: [[0, null], [0.9, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film' }"""),
'e2c1':('E2C1','EYES FRONT: the sea moves the lens, the parade square does not let it move at all; at night nobody gives an order and it is his own, loose, breathing. Ending D is his black.',"""    intro: { hand: 0.5, breath: 0.5, soft: 1, look: 'film', at: [[20.8, { hand: 0.15, breath: 0, walk: 1 }], [28.2, { hand: 0, breath: 0, soft: 0 }], [37.0, { hand: 0.15, breath: 0, walk: 1 }], [71.4, { hand: 0, breath: 0.8 }]] },
    endA: { hand: 0.9, breath: 0.8, walk: 1, soft: 1, look: { name: 'night', k: 0.4 }, at: [[18.4, { hand: 1.7 }], [20.9, { hand: 0.5 }]] },
    endB: { hand: 0.15, breath: 0.8, soft: 1, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.3, breath: 0.6, soft: 1, focus: true, place: 6, look: { name: 'night', k: 0.4 } },
    endD: 0"""),
'ch5':('CH5','The lens sits down at a table: hardly a hand on it there, a person\\\'s own when he stands up and walks.',"""    intro: { hand: 0.5, breath: 0.4, float: 1, soft: 1, look: 'film', focus: [[0, null], [30.4, { on: [0.98, 0.78, -0.27], k: 0.9 }]] },      // the note on the table sharp, the man who set it down soft behind it
    endA: { hand: 0.25, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film', at: [[16.9, { hand: 0.45, focus: null, place: 0 }], [29.9, { hand: 0.3 }]] },
    endB: { hand: 0.3, float: 1, soft: 1, focus: true, place: 6, look: 'film', at: [[7.0, { hand: 0.8 }], [15.6, { hand: 0.3 }]] },
    endC: { hand: 0.35, breath: 0.4, walk: 1, soft: 1, look: 'film' },
    endD: { hand: 0.18, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film' }"""),
'ch4':('CH4','Home at dusk: a tired boy\\\'s own hand; almost none while he lies there; in C the worst of it when it answers.',"""    intro: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 } },
    endA: { hand: 0.3, breath: 0.5, float: 1, soft: 1, look: { name: 'room', k: 0.4 } },
    endB: { hand: 0.18, breath: 0.8, soft: 1, look: { name: 'room', k: 0.4 } },
    endC: { hand: 0.6, breath: 0.5, walk: 1, soft: 1, look: { name: 'room', k: 0.4 }, at: [[2.4, { hand: 0.9 }], [13.4, { hand: 1.4 }], [19.6, { hand: 0.9 }], [33.0, { hand: 0.3 }]] },
    endD: { hand: 0.4, breath: 0.4, soft: 1, look: { name: 'room', k: 0.4 }, at: [[44.8, { hand: 0.25 }]] }"""),
'ch3':('CH3','Two ways to look: near and held at the altar, and out into the white, where nothing holds it.',"""    intro: { hand: 0.5, soft: 1, look: 'film' },
    endA: { hand: 0.25, float: 1, walk: 1, soft: 1, focus: true, place: 6, look: 'film' },
    endB: { hand: 0.8, walk: 1, soft: [[0, 3.4], [4.6, 99]], focus: true, look: 'film', at: [[9.0, { hand: 1.4 }], [14.4, { hand: 0.7 }]] },
    endC: { hand: 0.45, float: 1, soft: 1, focus: [[0, null], [2.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: 'film', at: [[25.0, { focus: null, place: 0 }]] },
    endD: { hand: 1.0, soft: 1, look: 'film', at: [[1.4, { hand: 1.4 }], [9.4, { hand: 0.5 }], [17.6, { hand: 0.3 }]] }"""),
'ch2':('CH2','SMALLNESS: he lies still, and only his breath is in it; his mother near and whole when she comes; a hand only on the way out.',"""    intro: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 } },
    endA: { hand: 0.3, breath: 0.6, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endB: { hand: 0.3, breath: 0.4, soft: 1, focus: [[0, null], [8.0, { on: 'face', k: 0.9, blur: 2.5 }]], place: 6, look: { name: 'night', k: 0.4 } },
    endC: { hand: 0.7, walk: 1, soft: 1, look: { name: 'night', k: 0.4 } },
    endD: { breath: 0.35, soft: 1, look: { name: 'night', k: 0.4 } }"""),
'ch1':('CH1','THE PROLOGUE IS HIS ("the 4th scene is perfect now"; "why is the camera shaking at the palm shot"): not one frame of it. The endings a little of a frightened boy\\\'s hand, the run the most.',"""    intro: 0,
    endA: { hand: 0.3, breath: 0.5, soft: [[1.2, 99]] },
    endB: { hand: 0.5, breath: 0.5, soft: [[1.3, 99]], at: [[%RUN%, { hand: 1.7 }]] },
    endC: { hand: 0.3, breath: 0.5, soft: [[1.2, 99]] },
    endD: { hand: 0.25, breath: 0.5, soft: [[1.2, 99]] }"""),
}
RUN=sys.argv[1] if len(sys.argv)>1 else '1.2'
def once(s,a,b,w):
    assert s.count(a)==1,(w,s.count(a),a[:60]); return s.replace(a,b)
for k,(page,what,decl) in D.items():
    p=R+k+'/parts/tail.js'; s=open(p,encoding='utf-8').read(); assert 'filmLife' not in s,k
    s=once(s,'  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).%s'%k, WHY%(page,what.replace("\\'","'").replace("\\\\'","'").replace("\\",''),decl.replace('%RUN%',RUN))+'  (window.__CHAPTERS__ = window.__CHAPTERS__ || {}).%s'%k, k)
    s=once(s,'    scenes: [','    filmLife: LIFE,\n    scenes: [',k); open(p,'w',encoding='utf-8').write(s)
# e2c5: the same standing place, the same single shot, slowly nearer by a few degrees of lens while he tells it (docs/V35.0-E2C5.md 2)
p=R+'e2c5/parts/endings.js'; s=open(p,encoding='utf-8').read(); W="   // (v35.0, R244) slowly nearer by the lens alone while he tells it: the boy looks at the man and not at the rank; and back as the shot itself widens"
for a,b in (("    camTo(27.0, 37.6, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);\n","    api.lens(12.4, 27.0, api.CAM_FOV, 61, smoothK); api.lens(27.0, 37.0, 61, api.CAM_FOV, smoothK);"+W+"\n"),
            ("    camTo(25.8, 32.6, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);\n","    api.lens(5.2, 25.6, api.CAM_FOV, 61, smoothK); api.lens(25.8, 32.2, 61, api.CAM_FOV, smoothK);"+W+"\n"),
            ("    camTo(2.6, 12.4, P0, shot(P0, E, 1.75), smoothK);\n","    api.lens(3.6, 11.4, api.CAM_FOV, 66, smoothK); api.lens(11.5, 12.7, 66, api.CAM_FOV, smoothK);"+W+"\n"),
            ("    camTo(19.0, 27.4, shot(P0, E, IN), shot(P0, E, WIDE, 1.66), smoothK);\n","    api.lens(4.0, 18.8, api.CAM_FOV, 61, smoothK); api.lens(19.0, 27.0, 61, api.CAM_FOV, smoothK);"+W+"\n")): s=once(s,a,a+b,'e2c5')
open(p,'w',encoding='utf-8').write(s)
# ch2: the room comes nearer while he lies still and looks at the door (docs/V35.0-CH2.md 2)
p=R+'ch2/parts/films.js'; s=open(p,encoding='utf-8').read(); m=re.search(r"    sfx\(21\.6, 'v2wake2', 0\.95\);[^\n]*\n",s); assert m and s.count(m[0])==1
s=s.replace(m[0],m[0]+"    api.lens(14.4, 24.6, api.CAM_FOV, 65, smoothK); api.lens(24.9, 27.4, 65, api.CAM_FOV, smoothK);   // (v35.0, R244) THE ROOM COMES NEARER while he lies still: seven degrees in ten seconds, which nobody sees happen; its own size again as he looks away\n"); open(p,'w',encoding='utf-8').write(s)
print('laid')
