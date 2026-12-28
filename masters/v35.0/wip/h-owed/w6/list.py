import subprocess, pathlib
R='/home/user/Encounters'; K=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'); f='docs/V35.0-ALL-CHAPTERS-PLAN.md'; T=K/'w6'/'t_27'
s=subprocess.run(['git','show','HEAD:'+f],cwd=R,capture_output=True,text=True).stdout
i=s.index('- [x] EVERY DOOR INTO A CHAPTER IS THE SAME'); j=s.index('\n',i)+1
new="""- [x] TWO SMALL MENDS FOUND BY PLAYING (H-OWED, 25 Dec 2026), accepted, each goes in with its chapter: **e5c3's line at the lift** (scratch `accepted/e5c3-lift-line.diff`, 731c33021bfd): in the lift within a second of the third blow, his line of play ran on for a second under the film's first line, his too; played whole with it, A 71 %. **e2c1's balcony lamp** (`accepted/e2c1-balcony-lamp.diff`, 91310c623ede): built dark, so dark all evening for whoever came by Continue or `?ch=`, burning at 5 for whoever came from chapter 5 or the title's list, as reset() and the opening's last step say: BURNING IS THE CHAPTER'S OWN PICTURE, and every "as it is" still of e2c1 taken by its address shows the other
"""
x=s[:j]+new+s[j:]
for d,y in (('a',s),('b',x)): (T/d/f).parent.mkdir(parents=True,exist_ok=True); (T/d/f).write_text(y,encoding='utf-8')
o=subprocess.run(['git','diff','--no-index','--no-prefix','a/'+f,'b/'+f],cwd=T,capture_output=True,text=True).stdout; h=K/'hand'/'27-the-older-chapters-list.diff'; h.write_text(o,encoding='utf-8'); print(len(o), subprocess.run(['git','apply','--check',str(h)],cwd=R,capture_output=True,text=True).stderr or 'applies')
