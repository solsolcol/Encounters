# cutJ.py <tree> : THE TITLE'S WORK AND THE WORLD IT TURNS TO (after S2 and T)
from cutlib import *
s=get('src/main.js')
s=rep(s,"""  const again = (ms) => { warm.timer = setTimeout(titleWork, ms); };
  if (document.hidden) return again(1000);
""","""  const again = (ms) => { warm.timer = setTimeout(titleWork, ms); };
  if (document.hidden) return again(1000);
  if (half.gen) return again(120);                      // (seam 118: the saved chapter's world is being laid)
  { const s = CH_ASKED ? null : loadCheckpoint(); if (s && s.ch !== CH_KEY) return again(1500); }      // (START leads to another chapter, one whose build is not cut: nothing here would be used. It is asked again: a new game wipes the save)
""")
put('src/main.js',s); print('J laid')
