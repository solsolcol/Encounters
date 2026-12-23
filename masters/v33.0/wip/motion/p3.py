D='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/motion/parts/'
def rep(f, pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s)
rep('c_yfilm.js',[("zw = [HB2, her0 + 3.0, null];","zw = [HB2, her0 + 3.35, null];")])
rep('y_endings.js',[("['ch55b1', 5.8]","['ch55b1', 6.0]"),("1.2 across to the wall in B","1.4 to the door in B")])
