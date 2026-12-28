# p11.py: e4c3: the woman who serves him stands at the altar as her hands leave his bai sri; the tablet's stand is put aside for that picture
R='/tmp/claude-0/s/917798009212/scratchpad/ag/move/t2/masters/v26.0/parts/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:120]); F[f]=s.replace(a,b)
Y='y_stage.js'; H='b_world1h.js'
rep(Y,"""    const AUNT_TABLE = (() => { const x = 0.58, z = HIN.zN + 2.2 + 0.95; return { x, z, ry: faceTo(x, z, TABLE_BAI[0], TABLE_BAI[2]) }; })();
""","""    /* (v35.0: she STANDS at it. The giving take was used from where it steps back: on a phone, where she is half of the picture, she went out of it backwards with both knees bent and her hips behind her heels. Now she is on her feet before the altar in her own standing take, her two hands on the bowl where they have set it down
       (baiGrip, as every pair of hands in this film lies on it), and they leave it and come down beside her as his eyes go back to his teacher; nobody walks. Her skin clear of the platform: measured) */
    const AUNT_TABLE = (() => { const x = 0.46, z = HIN.zN + 2.2 + 0.32; return { x, z, ry: faceTo(x, z, TABLE_BAI[0], TABLE_BAI[2]) }; })();
""")
rep(Y,"      if (tabled) pose(Au, 'give', lp(3.7, 5.7, smo(sgk(tc, T.give + 2.4, T.give + 4.4))), false, 'Idle_3', smo(sgk(tc, T.give + 4.2, T.give + 5.4)), 2 + tc);\n      else auntRest(tc);\n",
      """      if (tabled) { pose(Au, 'Idle_3', 4.8 + (tc - T.give - 2.3) * 0.3, true); lookNow(Au, [TABLE_BAI[0], TABLE_BAI[1] + 0.16, TABLE_BAI[2]], 1, 0.42, 0);
        handsTo(Au, baiGrip(TABLE_BAI, BAI.s, [AUNT_TABLE.x, AUNT_TABLE.z], 'on'), 1 - smo(sgk(tc, T.give + 2.75, T.give + 3.95))); }
      else auntRest(tc);
      hallTablet(tabled);
""")
rep(Y,"      lit('HALLDAY', 'two'); mistK = 0.6; dayCast(false); hallDay(true); hallMats(5);\n      auntIn(); tonSit();","      lit('HALLDAY', 'two'); mistK = 0.6; dayCast(false); hallDay(true); hallMats(5); hallTablet(false);\n      auntIn(); tonSit();")
rep(Y,"      for (const b of waitBai) b.visible = false;\n      matsG.visible = false; hallMats(5); auraAt(0, 0); filmBurstsEnd();","      for (const b of waitBai) b.visible = false;\n      matsG.visible = false; hallMats(5); hallTablet(false); auraAt(0, 0); filmBurstsEnd();")
rep(H,"    /* THE GLASS BY THE HOUR: bright with the morning,","""    /* (v35.0) THE TABLET'S STAND, PUT ASIDE FOR ONE PICTURE (y_stage.js closeFrame): as the woman who serves him stands at the altar with his bai sri, the black back of the tablet stood over her head, a third of a phone's picture. Put in the black before it to the altar's far end, where a wide screen still has it, and back at its place
       (his photograph 4's) in every other picture and in play: every mesh of it is moved by the same step, nothing else touched */
    const TABLET_BY = [-3.86, -0.2];
    function hallTablet(aside) { for (const im of hin.many.w3htabletstand || []) im.position.set(aside ? TABLET_BY[0] : 0, 0, aside ? TABLET_BY[1] : 0); }
    /* THE GLASS BY THE HOUR: bright with the morning,""")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('laid', list(F))
