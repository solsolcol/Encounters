# w7/five.py · CONTINUE'S CARD GOES OVER THE PLACE AS IT WILL BE PLAYED, in the five sister chapters (25 Dec 2026, H-OWED; the finale's is hand/28): one small diff a chapter, from the commit -> $S/accepted/continue-<key>.diff
import subprocess, difflib, sys, hashlib
R='/home/user/Encounters'; S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad'; W=S+'/ag/h-owed/w7/five'
import os; os.makedirs(W,exist_ok=True); os.makedirs(S+'/accepted',exist_ok=True)
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:110]); return s.replace(a,b)
WHY="""    /* (25 Dec 2026, H-OWED's exam: the card watched as it goes, a save at a time) CONTINUE'S CARD GOES OVER THE PLACE AS IT WILL BE PLAYED. The saved phase was laid on play's first frame alone, and play begins only when the card has
       gone: for the nine tenths of a second of its going he saw the place from the spot he had saved at, in another phase's light%s, and was then thrown to where the phase puts him. The phase is laid while the card is still black
       (UC.on: no order is given there and no window opens; its lines and timers, which play alone runs, are let go; the save's own words are left as they were), again if a body lands meanwhile, and play's first frame lays it once
       more, the same, and begins it. (Before an opening film there is no card yet, and over its last picture the film still runs: the card alone, in no film, is a Continue's) */
    const UC = { key: '', on: false };
    const cardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('chapter'); return !!(e && !e.classList.contains('hide')); };
    function underCard() {
      if (!cardUp()) return;
%s      const p = kit ? kit.getPhase() : null, k = p + '|' + people.filter(P => P && P.ready).length;
      if (k === UC.key) return; UC.key = k; UC.on = true;
      try { applyPhase(p); } finally { UC.on = false; }
      lineQ.length = 0; speakReset(); dropTodo(); if (kit) { kit.setPhase(p); if (kit.pulse) kit.pulse(null); }
    }
    function applyPhase(saved) {
"""
FRAME="""      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
"""
def frame(d,after): 
    d=rep(d,FRAME,"      if (st === 'chapter' && !booted) underCard();             // (a Continue: beside applyPhase)\n"+FRAME)
    return rep(d,"      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }\n","      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); "+after+"UC.key = ''; }\n")
HAND=", with a bare hand of his in the corner"; ARMS="      flNoArms('play');\n"; HELD="if (UC.key) for (const H of FL.held.values()) H.k = 1; "      # (what he carries is in his hand already: it does not rise a second time)
APPLY="    function applyPhase(saved) {\n"
def e4c5(F):
    c=F['c_story.js']; c=rep(c,APPLY,WHY%('','')); c=rep(c,"      if (!kit || play.busy) return;\n      let o = null, wp = null;\n","      if (!kit || play.busy || UC.on) return;\n      let o = null, wp = null;\n")
    # the fight's court and its mode stand under the card; its brief and the surge taken up again wait for play
    c=rep(c,"      if (resume && fightResume5()) return;\n","      if (UC.on) return;                                       // (under Continue's card: the court stands, the brief waits for play)\n      if (resume && fightResume5()) return;\n")
    F['c_story.js']=c; F['d_play.js']=frame(F['d_play.js'],'')
def e5c1(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%('',''))
    c=rep(c,"      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it\n      let o = null, wp = null, urge = false;\n","      if (!kit || play.busy || UC.on) return;                  // a line is handing off: the order waits for it\n      let o = null, wp = null, urge = false;\n")
    c=rep(c,"      holdBowl(false); holdPhone(false); flReset(); unseat();\n","      if (booted && UC.key) unseat(); else { holdBowl(false); holdPhone(false); flReset(); unseat(); }      // (laid under Continue's card already: what floats before him stays)\n")
    c=rep(c,"      if (kit.lens) kit.lens(isNarrow() ? 50 : 44, { secs: 0.6 });\n      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }\n","      if (kit.lens) kit.lens(isNarrow() ? 50 : 44, { secs: 0.6 });\n      if (kit.lens && UC.key) kit.lens(isNarrow() ? 50 : 44, { secs: 0 });      // (laid under Continue's card: the lens is there already)\n      if (kit.vision) { kit.vision(true); kit.vision({ lock: true, why: W.visionHeld }); }\n")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],'')
def e5c2(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it\n      let o = null, wp = null;\n","      if (!kit || play.busy || UC.on) return;                  // a line is handing off: the order waits for it\n      let o = null, wp = null;\n")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],HELD)
def e5c3(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"    function objectiveFor(opts) {\n      if (!kit || play.busy) return;\n","    function objectiveFor(opts) {\n      if (!kit || play.busy || UC.on) return;\n")
    c=rep(c,"yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;\n      const run = play.run;\n","yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;\n      if (UC.on) return;                                       // (under Continue's card: its brief waits for play)\n      const run = play.run;\n")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],HELD)
def e5c4(F):
    c=F['c_play.js']; c=rep(c,APPLY,WHY%(HAND,ARMS)); c=rep(c,"      if (kit) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }\n","      if (kit && !UC.on) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }\n")
    F['c_play.js']=c; F['d_play.js']=frame(F['d_play.js'],HELD)
ALL={'e4c5':('v28.0',['c_story.js','d_play.js'],e4c5),'e5c1':('v29.0',['c_play.js','d_play.js'],e5c1),'e5c2':('v30.0',['c_play.js','d_play.js'],e5c2),'e5c3':('v31.0',['c_play.js','d_play.js'],e5c3),'e5c4':('v32.0',['c_play.js','d_play.js'],e5c4)}
for key in (sys.argv[1:] or ALL):
    v,files,f=ALL[key]; A={n:show(f'masters/{v}/parts/{n}') for n in files}; B=dict(A); f(B); out=''
    for n in files:
        p=f'masters/{v}/parts/{n}'; assert A[n]!=B[n],n; out+=f'diff --git a/{p} b/{p}\n'+''.join(difflib.unified_diff(A[n].splitlines(True),B[n].splitlines(True),'a/'+p,'b/'+p))
    q=f'{W}/continue-{key}.diff'; open(q,'w').write(out); print(key,len(out),'bytes',hashlib.sha1(out.encode()).hexdigest()[:12], subprocess.run(['git','-C',R,'apply','--check',q],capture_output=True,text=True).stderr.strip() or 'applies')
