P='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-b/mend/'
def ed(f,L):
    s=open(P+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(P+f,'w',encoding='utf-8').write(s)
ed('hand/skin.part.js',[
("          sh.vertexShader = sh.vertexShader.replace('#include <common>', ","          const put = (s, at, add) => { if (!s.includes(at)) console.warn('e4c3: the palm\\'s skin has no place in this shader', at); return s.replace(at, add); };\n          sh.vertexShader = put(put(sh.vertexShader, '#include <common>', "),
("varying float vPalmN;').replace('#include <begin_vertex>', ","varying float vPalmN;'), '#include <begin_vertex>', "),
("sh.fragmentShader = sh.fragmentShader.replace('#include <common>', ","sh.fragmentShader = put(put(sh.fragmentShader, '#include <common>', "),
("varying float vPalmN;').replace('#include <color_fragment>', ","varying float vPalmN;'), '#include <color_fragment>', "),
("m.customProgramCacheKey = () => 'palmSkin'; m.needsUpdate = true;","m.customProgramCacheKey = () => 'palmSkin'; m.palmT = T; m.needsUpdate = true;"),      # (the engine gives a painted sheet back to a lost card where it finds it on the paint itself)
])
# e4c4: the frame above her hand (a phone), a step nearer to the two faces
ed('edits/e4c4-four.py',[
("eye: A_SIDE, at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 52, fd: 47 },","eye: A_SIDE, at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 45, fd: 47 },"),
("eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 51, fd: 46 },","eye: [A_SIDE[0] - 0.05, A_SIDE[1], A_SIDE[2]], at: () => (isNarrow() ? A_TWO : A_CHAIR), fp: 44.5, fd: 46 },"),
("eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x, 1.4, CHAIR.z + 0.32], fp: 56, fd: 50 },","eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x, isNarrow() ? 1.33 : 1.4, CHAIR.z + 0.32], fp: 42.5, fd: 50 },"),
("eye: isNarrow() ? A_EYE[1] : A_BACK, at: [CHAIR.x + 0.02, 1.42, CHAIR.z + 0.32], fp: 56, fd: 50 },","eye: isNarrow() ? A_EYE[1] : A_BACK, at: () => [CHAIR.x + 0.02, isNarrow() ? 1.34 : 1.42, CHAIR.z + 0.32], fp: 42, fd: 50 },"),
("A_TWO = [-0.18, 1.16, 4.27]","A_TWO = [-0.18, 1.23, 4.295]"),
("has them face to face with a hand between (on a desktop","has them face to face with a hand between (on a phone from above her wrist up, for her own take rests that hand in the folds of her sari; on a desktop"),
])
# e5c3: his gold over the two on the sofa
open(P+'edits/e5c3-gold.py','w',encoding='utf-8').write('''KEY = 'e5c3'
# his gold breath over the two on the sofa (Chad's R29: "just make the player do the whisper thing and blow the golden effect on those devotees"), over their faces and not on their chests alone
Y = 'c_yfilm.js'
E = [
(Y, "    function goldFilm(t, T, from, to) {\\n", """    function goldFilm(t, T, from, to, k = 0.42) {
"""),
(Y, "SV.gw.visible = true; breathLay(SV.gold, goldPut, B, 0.42);\\n", "SV.gw.visible = true; breathLay(SV.gold, goldPut, B, k);\\n"),
(Y, "        if (t < BLOW2) goldFilm(t, T, goldDS[0], goldDS[1]); else goldFilm(t, { blow: BLOW2 }, goldLY[0], goldLY[1]);\\n",
"""        /* (v35.0: it went out level from under the lens and lay as a yellow blaze on their chests, their faces dull above it. The same breath a hand's breadth and a half higher, so that it goes over the face and the shoulders of the one it is for, and thinner, so that the cloth is not burnt out under it) */
        if (t < BLOW2) goldFilm(t, T, [goldDS[0][0], goldDS[0][1] + 0.24, goldDS[0][2]], goldDS[1], 0.27); else goldFilm(t, { blow: BLOW2 }, [goldLY[0][0], goldLY[0][1] + 0.24, goldLY[0][2]], goldLY[1], 0.27);
"""),
]
''')
s=open(P+'final.py',encoding='utf-8').read(); print([l[:200] for l in s.split('\n') if 'e5c3' in l][:6])
