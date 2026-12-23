B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/speed/parts/'
p=B+'d_play.js'; s=open(p,encoding='utf-8').read()
i=s.index("    /* (22 Dec 2026, build 157) THE LIGHTER BODIES IN THE SOFT FOCUS'S DEPTH PASS ARE BUILT AND LEFT OFF."); j=s.index("    const DEPTHLOD55 = false;\n",i)+len("    const DEPTHLOD55 = false;\n")
s=s[:i]+s[j:]; a="const PRE55 = { done: false, n: 0 }, DLOD55 = [];"; assert s.count(a)==1; s=s.replace(a,"const PRE55 = { done: false, n: 0 };")
open(p,'w',encoding='utf-8').write(s)
p=B+'a_head.js'; s=open(p,encoding='utf-8').read(); a="      'w55mstand', 'w55carup', 'w55suvup',\n"; assert s.count(a)==1; s=s.replace(a,"      'w55mstand', 'w55carup', 'w55suvup', 'w55cuts',\n"); open(p,'w',encoding='utf-8').write(s); print('ok')
