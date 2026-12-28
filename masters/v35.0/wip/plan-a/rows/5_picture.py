G=("1.5 THE PICTURE","")
R=[
("The film's look: real blacks, warm lights, a glow, grain, a dark edge, colour split","looks shot on film","R33 (A1), R40, builds 129, 183 to 193","engine `render.grade`, `kit.grade` (94); a_head.js GRADES, GR","declares `render: { grade }` and `kit.grade` by place and moment","`GR`'s starting numbers into the engine as named looks (room, lamps, hall, street, day, vision); the chapter tunes","one copy of the frame, one pass: 1 to 1.5 ms on a phone; cheap since `gradeLean`","fixture; judge three ways"),
("Deep darks one can still read (`foot`)","a dark room, not a black one","build 179 to 187","GRADE_FRAG `foot`","same","-","none","judge"),
("A vision's own look, in colour, cold and wrong","a vision is never read as the room","R231","GRADES.VISION, VISIONDAY, VISIONDOOR","Spirit Vision chapters (e4c4 to e5c4) have the negative look of their own","named looks","none","pictures"),
("Grain that is not a woven tile","no pattern in the dark","build 185+","GRADE_FRAG `gh`","engine","-","none","-"),
("Film bars","a film is a film","v5","engine letterbox","all have it","-","none","-"),
("Clean paint for a phone: mipmaps, the size it is seen at","no crawling, no blur","R157, v26.1","tools/texfit.mjs, texsame.mjs, tools/probes/texdensity.mjs; `noMip`","by hand","tools","less memory","texsame: the same picture"),
("Sharp mirrors: the room and the city are really in the glass","a mirror that shows what is there","R33, R88, R126","b_world.js MIR, `mirrorLive`, `mirrorOut`, `mirrorFx`","older: painted or none; e5c1's phone screen","mirror module (2.2)","one picture for all mirrors, 4 samples; drawn only on a frame it is seen","e5c5room/mirror pictures; hsame"),
("A wet road that mirrors its lamps","Bangkok after rain","R33 A4","RMIR, `wetTick`, WET","none","mirror module, `floor` kind","one small picture","pictures"),
("The thing in the glass, cracks as tilted pieces","a mirror that breaks as glass does","R33, R48, R50, R88","EX, `exMarks`, crackTex","the finale's alone","none","none","-"),
("Pictures of cloth, stone, wood, brass drawn in code","real surfaces near to","v29 R13","b_world.js w* painters (wPaint ... wStone), shared in part since e5c1","copied","set-builder module (2.2)","drawn at boot: 0.1 to 0.6 s","bundle of pictures"),
("A real place built whole","no holes, windows with walls, a street outside, the world not ending","R9, R25, R49, R82, R125 to R127, R137, R153, R156","b_world*.js (the hotel, the street, the roofs, the city)","each chapter's own; v32's road swept every 20 m","none: a list, step 4 of 3.1","a chapter's own","sweep every place, four ways, both frames"),
("Nothing clips, nothing floats","no arm in a wall","R11, R118","tools/probes/clipscan.mjs, armclip.js; filmcheck `skin`, `wall`, `door`","same tools","none","-","clipscan, filmcheck"),
("Objects of the scene lit and dressed","peephole light, light under doors, crumpled beds","R232 (DESK B)","b_world.js (a dot of light in a peephole, a line under a door, a light switch's lamp; `rlPools`)","-","none","-","pictures"),
]
