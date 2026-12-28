# the two small mends of older chapters, parts and the chapter's file both, on the tip -> hand/25, hand/26 (and the burner's, hand/21, with chapter 1's part)
import subprocess, pathlib
R='/home/user/Encounters'; K=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed')
def git(f): return subprocess.run(['git','show','HEAD:'+f],cwd=R,capture_output=True,text=True).stdout
def make(name, files, pairs):
    T=K/'w6'/('t_'+name[:2]); out=''
    for f in files:
        s=git(f); x=s
        for a,b in pairs:
            assert x.count(a)==1,(f,x.count(a),a[:80]); x=x.replace(a,b)
        for d,y in (('a',s),('b',x)): (T/d/f).parent.mkdir(parents=True,exist_ok=True); (T/d/f).write_text(y,encoding='utf-8')
        out+=subprocess.run(['git','diff','--no-index','--no-prefix','a/'+f,'b/'+f],cwd=T,capture_output=True,text=True).stdout
    h=K/'hand'/name; h.write_text(out,encoding='utf-8'); r=subprocess.run(['git','apply','--check',str(h)],cwd=R,capture_output=True,text=True).stderr; print(name,len(out),subprocess.run(['sha1sum',str(h)],capture_output=True,text=True).stdout[:12],r.strip() or 'applies')
make('25-e5c3-his-line-ends-at-the-lift.diff',['masters/v31.0/parts/c_play.js','src/chapters/e5/e5c3.js'],[("      backStop();\n      film('lift', () => { liftBegin(); });\n","      backStop();\n      back.want = null; lineQ.length = 0; cutLine();      // (25 Dec 2026, played by real taps: in the lift within a second of the third blow, his \"...\" of play ran on for a second under this film's first line, which is his too: the engine's own law, v6.6, a film ends what play was saying)\n      film('lift', () => { liftBegin(); });\n")])
make('26-e2c1-the-balcony-lamp.diff',['masters/up/e2c1/parts/light.js','src/chapters/e2/e2c1.js'],[("    const balcLight = new THREE.PointLight(0xffb060, 0, 14, 1.5);\n","    const balcLight = new THREE.PointLight(0xffb060, 5, 14, 1.5);      // (25 Dec 2026, waystest: built dark, it was dark again after the opening for whoever came by Continue, for the film gives back what stood as it began; reset() and the film's own last step both say 5, and whoever came by the list or from chapter 5 had it so)\n")])
