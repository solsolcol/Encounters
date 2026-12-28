KEY = 'e5c3'
# his gold breath over the two on the sofa (Chad's R29: "just make the player do the whisper thing and blow the golden effect on those devotees"), over their faces and not on their chests alone
Y = 'c_yfilm.js'
E = [
(Y, "    function goldFilm(t, T, from, to) {\n", """    function goldFilm(t, T, from, to, k = 0.42) {
"""),
(Y, "SV.gw.visible = true; breathLay(SV.gold, goldPut, B, 0.42);\n", "SV.gw.visible = true; breathLay(SV.gold, goldPut, B, k);\n"),
(Y, "        if (t < BLOW2) goldFilm(t, T, goldDS[0], goldDS[1]); else goldFilm(t, { blow: BLOW2 }, goldLY[0], goldLY[1]);\n",
"""        /* (v35.0: it went out level from under the lens and lay as a yellow blaze on their chests, their faces dull above it. The same breath a hand's breadth and a half higher, so that it goes over the face and the shoulders of the one it is for, and thinner, so that the cloth is not burnt out under it) */
        if (t < BLOW2) goldFilm(t, T, [goldDS[0][0], goldDS[0][1] + 0.24, goldDS[0][2]], goldDS[1], 0.27); else goldFilm(t, { blow: BLOW2 }, [goldLY[0][0], goldLY[0][1] + 0.24, goldLY[0][2]], goldLY[1], 0.27);
"""),
]
