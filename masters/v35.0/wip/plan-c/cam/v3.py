p='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/plan-c/cam/p2/masters/up/e3c1/parts/play.js'; s=open(p,encoding='utf-8').read()
def ed(a,b):
    global s; assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
ed("        if (fresh) speak.until = Math.max(speak.until, dayClock.t + 2.2 + SECS.z1arrive + 0.3);\n","        if (fresh) speak.until = booked = Math.max(speak.until, dayClock.t + 2.2 + SECS.z1arrive + 0.3);\n")
ed("      if (!PHASES.includes(p)) p = 'stall';\n      seated = null;","      if (!PHASES.includes(p)) p = 'stall';\n      if (booked && pIdx(p) > 0) { if (speak.until === booked) speak.until = dayClock.t; booked = 0; }      // (put down further on in the morning, nothing waits for its first line)\n      seated = null;")
import re
m=re.search(r"\n    let booted = false[^\n]*",s) or re.search(r"\n    let [^\n]*booted[^\n]*",s); assert m,'booted'
s=s.replace(m[0],m[0]+"\n    let booked = 0;                  // (v35.0) until when the window for lines is kept for the chapter's own first one",1)
open(p,'w',encoding='utf-8').write(s); print(m[0].strip()[:120])
