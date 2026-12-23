B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/speed/parts/'
p=B+'d_play.js'; s=open(p,encoding='utf-8').read()
i=s.index("      /* (R109; the engine's hundred-and-eighth seam) THE SOFT FOCUS'S DEPTH FROM THE LIGHTER BODIES."); j=s.index("      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,", i)
old=s[i:j]; assert old.count('depthLod: DEPTHLOD55 && ((on) => {')==1 and old.rstrip().endswith('}),')
s=s[:i]+"""      /* (R109 and R157; the engine's hundred-and-eighth seam) THE SOFT FOCUS'S DEPTH FROM LIGHTER LEVELS. Its pass draws the whole scene a second time, at half the size, to read how far
         off each point is and nothing else. Build 157 stood the two people's 40,000-triangle bodies in for it and left it off: their hair's outline is another body's, millimetres off, and
         the picture showed it. Now each piece is drawn from a cut of ITSELF (b_world.js CUT55, tools/cutlists.mjs: a body of 294,000 triangles as 35,000 that stray half a millimetre
         from it), the level picked so that nothing strays by a whole pixel of that small picture, and put back exactly as it was */
      depthLod: (on) => cutDepth(on),
"""+s[j:]
open(p,'w',encoding='utf-8').write(s); print('depth pass set')
