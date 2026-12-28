# w7/mend.py · CONTINUE'S CARD GOES OVER THE NIGHT AS IT WILL BE PLAYED (25 Dec 2026, H-OWED): the finale's two parts, from the commit; -> hand/28
import subprocess, difflib, sys
R='/home/user/Encounters'; W='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:90]); return s.replace(a,b)
C='masters/v33.0/parts/c_play.js'; D='masters/v33.0/parts/d_play.js'; c0=show(C); d0=show(D); c,d=c0,d0
# 1. the visible part of a phase, said once, for the card and for play
c=rep(c,"    function applyPhase(saved) {\n", """    /* (25 Dec 2026, H-OWED's exam: the card watched as it goes, a save at a time) CONTINUE'S CARD GOES OVER THE NIGHT AS IT WILL BE PLAYED. The saved phase was laid on the first frame of play alone, and play begins only when the
       card has gone: for the nine tenths of a second of its going he saw the room from the spot he had saved at, its lamps lit and its curtains open whatever he had done, a bare hand of his in the lower corner (R17: none of his is
       drawn), and was then thrown up to five metres to the phase's place. All of a phase that is SEEN is laid under the black now (where he stands and looks, who is there, the lamps, the curtains, his bag on the rack, no hand); play's
       first frame lays it once more, the same, and begins its order and its lines. `under`: laid again if a body lands while the card is up */
    let under = '';
    const cardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('chapter'); return !!(e && !e.classList.contains('hide')); };      // (before an opening film there is no card yet, and over its last picture the film still runs: the card alone, in no film, is a Continue's)
    function underCard() {
      if (!cardUp()) return;
      flNoArms('play');
      const R = readMark(kit ? kit.getPhase() : null), k = [R.p, ...R.found, people.filter(P => P && P.ready).length].join();
      if (k === under) return; under = k; phase = R.p; play.found = new Set(R.found); standAs(R);
    }
    function standAs(R) {
      const his = R.p === 'room', shut = his && R.found.includes('c') ? 1 : 0, dark = !his || R.found.includes('l');
      WORLD.rest(); curt55.k = shut; curt55.want = shut; curt55.name = 'r914';
      worldPhase(R.p); BEDS.where = R.p; lookAt0(dark ? 'LAMPS' : 'ROOM'); WORLD.curtainsAt('r914', shut);
      if (his && dark) WORLD.light('r914Light', 0);
    }
    function applyPhase(saved) {
""")
c=rep(c,"""      WORLD.rest(); curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0;
      worldPhase(R.p); warm(R.p); BEDS.where = R.p; ambReset();
      if (R.p === 'room') { if (R.found.includes('c')) { curt55.k = 1; curt55.want = 1; } roomBegin(R.found); }
""","""      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0;
      standAs(R); warm(R.p); ambReset();
      if (R.p === 'room') roomBegin(R.found);
""")
c=rep(c,"""      play.run++; play.busy = false; play.found = new Set(); decOpen = false; DEC55.on = false; DEC55.hb = undefined;
""","""      play.run++; play.busy = false; play.found = new Set(); decOpen = false; DEC55.on = false; DEC55.hb = undefined; under = '';
""")
# 2. the frame: under the card
d=rep(d,"""      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
""","""      if (st === 'chapter' && !booted) underCard();             // (a Continue: c_play.js)
      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
""")
out=''
for p,a,b in ((C,c0,c),(D,d0,d)):
    open(W+'/w7/parts/'+p.split('/')[-1],'w').write(b); out+='diff --git a/%s b/%s\n'%(p,p)+''.join(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p))
open(W+'/hand/28-continue-under-its-card.diff','w').write(out); print(len(out),'bytes')
