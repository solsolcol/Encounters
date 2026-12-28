# w9/older.py · THE TWO OLDER CHAPTERS WHOSE FLOOR HAS SUCH A SLOT: the bunk room of episode 2 chapter 1 (one centimetre between two beds, two metres long, into the strip behind them: twice) and chapter 5's flat (1.8 cm between the prayer table and the wall); and the flat of episode 4 chapter 4, where he was shut in as play begins -> hand/35-slots-older.diff, in each chapter's part AND file
import subprocess, difflib, hashlib, re, json
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def ls(d): return subprocess.run(['git','-C',R,'ls-tree','-r','--name-only','HEAD',d+'/'],capture_output=True,text=True,check=True).stdout.split()
def diff(p,a,b):
    L=list(difflib.unified_diff(a.splitlines(True),b.splitlines(True),'a/'+p,'b/'+p)); return f'diff --git a/{p} b/{p}\n'+''.join(l if l.endswith('\n') else l+'\n\\ No newline at end of file\n' for l in L)
M={
 'e2c1':("""      for (const t of tables) solid(t);        // v7.9: the centre table, clear of the gangway and the door
      return out;
""","""      for (const t of tables) solid(t);        // v7.9: the centre table, clear of the gangway and the door
      /* (v35.0, 25 Dec 2026, H-OWED: TWO BEDS THAT ALL BUT TOUCH ARE ONE THING. Between the walls of two of them stood one centimetre of open floor, two metres long: pressed along the beds' ends he could slip into it, walk between the two mattresses to the
         strip behind them and find no way out but the same centimetre. Closed wherever two beds stand under ten centimetres apart: tools/exam/slits.js) */
      { const B = beds.map(b => new THREE.Box3().setFromObject(b.low.mattress).expandByScalar(0.14)); for (const p of B) for (const q of B) { const g = q.min.z - p.max.z; if (g > 0 && g < 0.1 && Math.min(p.max.x, q.max.x) > Math.max(p.min.x, q.min.x)) out.push(new THREE.Box3(new THREE.Vector3(Math.max(p.min.x, q.min.x), 0, p.max.z - 0.01), new THREE.Vector3(Math.min(p.max.x, q.max.x), 1.4, q.min.z + 0.01))); } }
      return out;
"""),
 'ch5':("""      for (const c of chairs) solid(c);          // the whole chair, not the seat slab
      return out;
""","""      for (const c of chairs) solid(c);          // the whole chair, not the seat slab
      /* (v35.0, 25 Dec 2026, H-OWED: 1.8 cm of open floor stood between SLOT and the wall, 77 cm long: he could slip in behind it. Closed: tools/exam/slits.js) */
      out.push(new THREE.Box3(new THREE.Vector3(-3.02, 0, -1.12), new THREE.Vector3(-2.96, 1.4, -0.325)));
      return out;
"""),
 'e4c4b':("""      for (const k in castBlock) out.push(castBlock[k]);            // (moved in place by castSolid: never replaced)
""","""      for (const k in castBlock) out.push(castBlock[k]);            // (moved in place by castSolid: never replaced)
      /* (and three cracks between things that all but touch, half a centimetre to five and a half, each into a place with no other way out: her wheelchair and the wall at its left; her wheelchair and Grandmaster Pho's stool; two chairs at the dining table) */
      for (const [x0, x1, z0, z1] of [[-0.70, -0.60, 3.21, 4.45], [0.30, 0.33, 3.21, 3.95], [3.75, 3.765, 6.57, 6.72]]) out.push(new THREE.Box3(new THREE.Vector3(x0, 0, z0), new THREE.Vector3(x1, 1.4, z1)));
"""),
 'e4c4':("""      for (const s of solids) { solid(s); if (s === bigBowlSolid) {""","""      /* (v35.0, 25 Dec 2026, H-OWED: HE WAS SHUT IN AS PLAY BEGINS. Between Mala, who stands by the sofa's end, and the brass bowl on the floor the walls left two and a half centimetres: he had 2.3 square metres to walk in, and the photograph, Appa's place and the folder were on the other 23; of a hundred
         who made for the folder seventy were there in half a minute, the middle one after 24 seconds of pressing on. The bowl is knee low: it stops him at its own edge now, not fourteen centimetres before it: 25.3 square metres, 90 of a hundred, 13 seconds: tools/exam/slits.js) */
      for (const s of solids) { solid(s, s === bigBowlSolid ? 0 : 0.14); if (s === bigBowlSolid) {"""),
}
V={'e4c4':'masters/v27.0'}
import sys; what=sys.argv[1] if len(sys.argv)>1 else 'the thing'
out=''
S={}
for k0,(a,b) in M.items():
    k=k0.rstrip('b'); b=b.replace('SLOT',what); f=f'src/chapters/{k}.js' if k.startswith('ch') else f'src/chapters/{k[:2]}/{k}.js'; d=V.get(k,f'masters/up/{k}')+'/parts'; parts=[p for p in ls(d) if p.endswith('.js') and a in show(p)]; assert len(parts)==1,(k,parts)
    
    for p in (parts[0],f):
        s=S.get(p) or show(p); assert s.count(a)==1,(p,s.count(a)); S[p]=s.replace(a,b)
   
    j=show(V.get(k,f'masters/up/{k}')+'/chapter.json'); s0=hashlib.sha1(show(f).encode()).hexdigest(); assert s0[:12] not in j,(k,'its sum stands in chapter.json'); print(k,parts[0])
for p in S: out+=diff(p,show(p),S[p])
q=K+'/hand/35-slots-older.diff'; open(q,'w',encoding='utf-8').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12],subprocess.run(['git','-C',R,'apply','--check',q],capture_output=True,text=True).stderr.strip() or 'applies')
