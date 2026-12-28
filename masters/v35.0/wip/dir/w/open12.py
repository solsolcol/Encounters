# THE OPENING, SIXTH ROUND (MAIN's eleven decisions of 14:50, IN/decisions-opening-6.md)
import os
T='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/masters/v32.0/parts/'
def edit(f,pairs):
    p=T+f; s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    os.remove(p); open(p,'w',encoding='utf-8').write(s); print(f,len(pairs))
p=T+'z_shots.js'; s=open(p,encoding='utf-8').read(); i=s.index("      open: (O) => ["); j=s.index("      ],\n",i)
OLD=s[i:j].split('\n'); keep=lambda k:[l for l in OLD if k in l][0]
supper=keep("{ t: O.bn54o1 - 0.25,"); comes=keep("{ t: O.ly54o2 + 0.75,").replace("{ t: O.ly54o2 + 0.75,","{ t: O.ly54o2 - 0.1,").replace("starts: -0.8, ends: 4.2,","starts: 0.05, ends: 5.05,").replace("why: '\"This one my nephew.\": he is up,","why: '\"Brother,\": he hears it, and looks round to her; \"This one my nephew.\": and he is up,")
wel=keep("{ t: O.ly54o2 + 4.85,"); a="why: 'THE GREETING, past the boy\\'s soft head to the kindest face of the film: \"Welcome, Ryan.\"; and for a second the head comes round to him' },"; assert a in wel
wel=wel.replace(a,"why: 'THE GREETING: two faces that look the same way. \"Welcome, Ryan.\"; the boy does not turn; and the kindest face of the film goes to see what he sees. He understands before anybody has said anything' },")
desD=keep("{ t: O.ds54o1 - 0.1, only: 'desktop'"); ruleD=keep("{ t: O.ly54o3 - 0.15, only: 'desktop'"); walks=keep("{ t: O.zv54o3 - 0.15,"); backs=keep("{ t: O.zv54o4 - 0.15,"); boy=keep("{ t: O.turn - 0.15,"); into=keep("{ t: O.road + 0.8, into:").replace("{ t: O.road + 0.8, into: 'eyes', from: 'shoulder', secs: 2.1,","{ t: O.road + 0.35, into: 'eyes', from: 'shoulder', secs: 1.85,").replace("Where it stood in the first picture there is nothing'","The first picture of the film again: and now we know what it is. The far lamp goes out, and the one before him; real dark'")
assert "secs: 1.85" in into and "real dark" in into
backs=backs.replace("why: 'and the other way round: him, small under the lamp,","why: '\"Okay.\", said to the road, with his last steps; then he turns round to them: him, small under the lamp,"); assert "said to the road" in backs
N=["      open: (O) => [",
"        { t: 0, wide: [0.2, 1.62, 94.1], at: [1.25, 1.1, 64.1], fov: [69, 59], hand: 0, focus: null, why: 'WHAT WAITS: a road at night, a lamp, another one a long way down it, nobody. Behind us, heard and not seen, people at their supper. It is the last picture of the film, before we know what it is' },",
"        { t: O.zv54o1 + 2.35, face: 'ryan', eye: [2.86, 1.47, 94.9], size: [0.25, 0.27], x: [-0.22, -0.5], hand: 0.6, stand: { mala: [0, 0, 68], ravi: [0, 0, 60], meiling: [0, 0, 88] }, why: 'and who is looking at it: a boy at the kerb, near; behind him, bright and soft, the supper, and all of them turned to one another. His is the only face that looks this way' },",
supper,
"        { t: O.ly54o1 - 0.2, wide: [2.95, 1.5, 95.95], at: [[1.65, 1.36, 96.89], [1.72, 1.38, 96.8]], fov: [56, 33], focus: 'lily', rack: [[O.ry54o1 - O.ly54o1 + 0.1, 'ryan']], out: ['desmond'], why: 'the boy\\'s cheek, huge, at the edge, and all the rest of them small in the light behind him: his aunt asks him; he answers, and goes on looking at what we are not shown' },",
comes,wel,
"        { t: O.js54o1 - 0.25, wide: [1.5, 1.62, 97.97], at: [[0.673, 1.51, 100.85], [0.673, 1.594, 100.85]], fov: [28.5, 24], focus: 'jason', soft: 0.3, out: ['desmond'], why: '\"Not even ten o\\'clock.\": he laughs, under a stall\\'s bright board whose shutter is coming down; and as the laugh ends the board goes out over his head' },",
"        { t: O.ml54o1 + 0.3, only: 'phone', face: 'zavier', eye: [0.67, 1.52, 97.31], size: 0.21, out: ['lily', 'desmond'], why: 'ONE HAS SEEN IT: in the middle of the laugh his eyes go up to where the light was. Nobody else looks' },",
"        { t: O.ml54o1 + 0.3, only: 'desktop', wide: [0.92, 1.5, 98.12], at: [1.85, 1.45, 96.13], fov: 27, focus: 'zavier', out: ['lily', 'desmond'], why: 'ONE HAS SEEN IT: in the middle of the laugh his eyes go up to where the light was; the boy beside him has not turned a hair' },",
"        { t: O.js54o2 - 0.1, wide: [2.9, 1.56, 100.2], at: [2.02, 1.36, 88.6], fov: [34, 24], to: { eye: [2.82, 1.55, 99.6] }, why: 'the word turns the picture round, over the boy\\'s back: the road, a lamp, and the next one a long way off. He has been looking there all evening' },",
desD,
"        { t: O.ds54o1 - 0.1, only: 'phone', wide: [0.395, 1.52, 102.33], at: [2.0, 1.36, 96.55], fov: 25, focus: 'desmond', out: ['jason', 'zavier'], why: 'fear is allowed here, and it is funny: a man who will not go; and behind him, small before the road they speak of, the back of one whom nobody has asked' },",
"        { t: O.js54o3 - 0.15, face: 'ryan', eye: [3.42, 1.5, 97.91], size: [0.2, 0.24], arc: 102, starts: 0.1, ends: 3.75, focus: 'ryan', out: ['desmond', 'lily'], why: '\"Outside only lah. Just see see.\": ONE PICTURE: from the back we have looked over all this time the lens goes round him, by the kerb; past the one beside him, who does not laugh and has looked down at him; and comes to the face he has seen: he is afraid' },",
ruleD,
"        { t: O.ly54o3 - 0.15, only: 'phone', wide: [0.11, 1.36, 97.5], at: [1.89, 1.3, 96.59], fov: 38, focus: 'lily', out: ['desmond', 'zavier'], why: 'THE RULE, to Jason, beside us: an old woman, stern now; and at her shoulder the boy, who has not turned round to hear it' },",
"        { t: O.ly54o3 + 3.85, only: 'phone', wide: [1.22, 1.5, 95.0], at: [0.889, 1.12, 99.99], fov: 22, to: { at: [1.525, 1.5, 99.99], fov: 34 }, starts: 4.35, ends: 5.75, focus: 'jason', rack: [[4.7, 'zavier']], out: ['desmond'], why: 'PAST HIS CHEEK, who does not smile, at the one who does: \"Don\\'t anyhow point, don\\'t anyhow say.\" \"Auntie, Brother is here what.\"; and with the word the picture comes round to him it has been laid on: THE TURN OF THE FILM IS ON HIS FACE' },",
"        { t: O.ly54o3 + 3.85, only: 'desktop', wide: [1.13, 1.5, 94.28], at: [1.26, 1.44, 99.28], fov: 19, push: 1.07, focus: 'jason', rack: [[4.55, 'zavier']], out: ['desmond', 'lily'], why: 'PAST HIS CHEEK, who does not smile, at the one who does: \"Don\\'t anyhow point, don\\'t anyhow say.\" \"Auntie, Brother is here what.\"; one head after another comes round; and with the word it is he who is sharp: THE TURN OF THE FILM IS ON HIS FACE' },",
walks,backs,
"        { t: O.ds54o2 - 0.45, face: 'lily', eye: [1.7, 1.32, 95.25], size: [0.22, 0.26], x: [-0.5, -0.36], focus: 'lily', out: ['ryan', 'zavier'], why: 'who asked for him, as he goes: she looks after him; behind her somebody comes and puts himself between the two youngest: \"...I walk in the middle.\"; and her head goes round to her boy' },",
boy,into]
s=s[:i]+'\n'.join(N)+'\n'+s[j:]; os.remove(p); open(p,'w',encoding='utf-8').write(s); print('list',len(N)-1)
edit('c_yfilm.js',[
 ("      if (T.zv54o2 != null) I.ryan.push({ a: T.zv54o2 + 0.3, b: T.zv54o2 + 1.75, to: 'me' });      // (\"Welcome, Ryan.\": for a second he looks at him: whoever has seen that knows that he is there)",
  "      /* (\"Welcome, Ryan.\": HE DOES NOT TURN, his profile stays to the lens: two faces that look the same way. MAIN's fourth decision over two fresh readers, 28 Dec 2026: \"the boy's ear; should be his face\". Until then he had looked at him for a second) */"),
 ("      keys.push(keyAt(T.road - 0.9, 'to ryan', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));\n      keys.push(keyAt(T.road + 1.25, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58, turn: true }));",
  "      keys.push(keyAt(T.road - 1.75, 'to ryan', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));\n      keys.push(keyAt(T.road + 0.25, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58, turn: true }));      // (28 Dec 2026: on the road before the lens becomes his eyes, z_shots.js: a second earlier than it was)"),
 ("      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); }, null, () => { stalls54v(null); waistBack(); });\n    }",
  "      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); lampsOpen(t, T); }, null, () => { stalls54v(null); waistBack(); lampsOpen(null); });\n    }\n    /* THE LAMPS GO OUT (28 Dec 2026, MAIN's ninth decision: \"three moments of one picture dimming: put the far lamp out instead, like the sign\"): the last picture is the first one again, the empty road; the far lamp goes (gone, back for a blink, gone), and three quarters of a second later the one before him: real dark, half a second of it, and the black. The film gives both back as it ends: play\n       has them burning */\n    const LOPEN = {};\n    function lampsOpen(t, T) { [[1, -0.45], [0, 0.3]].forEach(([i, a]) => { const L = LAMPS[i]; if (!L) return; if (LOPEN[i] == null) LOPEN[i] = L.k == null ? 1 : L.k; const t0 = T ? T.black + a : 0, on = t == null || t < t0 || (t > t0 + 0.07 && t < t0 + 0.12) ? 1 : 0; if (L.k !== LOPEN[i] * on) lampK(i, LOPEN[i] * on); }); }"),
])
edit('z_tail.js',[
 ("    fade(0.4, 2.2, 1, 0);                                               // (black, the hawker centre's noise, then the picture on his eyes)","    fade(0.3, 1.5, 1, 0);                                               // (black, the hawker centre's noise, then the empty road: 28 Dec 2026, z_shots.js)"),
 ("    api.sfxFade(T.black, T.end - 0.2, 'u54mopen');\n    fade(T.black, T.end - 0.2, 0, 1);","    api.sfxFade(T.black, T.end - 0.2, 'u54mopen');\n    fade(T.black + 0.85, T.end - 0.08, 0, 1);                           // (the lamps go first, c_yfilm.js lampsOpen: half a second of real dark, then the black)"),
])
edit('c_zzahim.js',[
 ("[T.zv54o3 + 0.45, { cut: false, go: [[T.zv54o3 + 0.6, 1.30, 95.95], [T.zv54o3 + 3.45, 0.33, 92.60]] }], [T.zv54o3 + 3.6, { cut: false, x: 0.33, z: 92.60, ry: 3.45 }], [T.zv54o4 - 0.15, { x: 0.331, z: 92.60, ry: 0.12 }],",
  "[T.zv54o3 + 1.0, { cut: false, go: [[T.zv54o3 + 1.15, 1.30, 95.95], [T.zv54o4 + 0.35, 0.33, 92.60]] }], [T.zv54o4 + 0.5, { cut: false, x: 0.33, z: 92.60, ry: 0.12 }],"),
 ("[T.js54o1 + 0.3, T.js54o2, 'jason'],","[T.js54o1 + 0.3, T.ml54o1 + 0.5, 'jason'], [T.ml54o1 + 0.5, T.js54o2, [-2.04, 3.05, 110.3]],"),
 ("[T.js54o4 + 2.5, T.zv54o4 - 0.16, [1.6, 1.5, 82]], [T.zv54o4 - 0.16, T.zv54o4 + 1.4, 'lily'],","[T.js54o4 + 2.5, T.zv54o4 + 0.6, [1.6, 1.5, 82]], [T.zv54o4 + 0.6, T.zv54o4 + 1.9, 'lily'],"),
 ("[T.zv54o4 + 1.4, T.zv54o4 + 3.4, 'jason'],","[T.zv54o4 + 1.9, T.zv54o4 + 3.4, 'jason'],"),
])
edit('b_worldv_village.js',[("const j = T ? T.js54o1 + 0.65 : 0, m = T ? T.ml54o1 + 0.5 : 0,","const j = T ? T.js54o1 + 0.65 : 0, m = T ? T.ml54o1 - 0.25 : 0,")])
