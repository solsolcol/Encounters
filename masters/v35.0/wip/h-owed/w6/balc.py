# episode 2 chapter 1: the balcony's lamp burns from the first frame its world is built, as its own reset() and its opening's last step set it -> hand/26-e2c1-the-balcony-lamp.diff
import subprocess, pathlib
R='/home/user/Encounters'; K=pathlib.Path('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'); T=K/'w6'/'t21'; f='src/chapters/e2/e2c1.js'
A="    const balcLight = new THREE.PointLight(0xffb060, 0, 14, 1.5);\n"
B="    const balcLight = new THREE.PointLight(0xffb060, 5, 14, 1.5);      // (25 Dec 2026, waystest: built dark, it was dark again after the opening for whoever came by Continue, for the film gives back what stood as it began; reset() and the film's own last step both say 5, and whoever came by the list or from chapter 5 had it so)\n"
s=subprocess.run(['git','show','HEAD:'+f],cwd=R,capture_output=True,text=True).stdout; assert s.count(A)==1
for d,x in (('a',s),('b',s.replace(A,B))): (T/d/f).parent.mkdir(parents=True,exist_ok=True); (T/d/f).write_text(x,encoding='utf-8')
o=subprocess.run(['git','diff','--no-index','--no-prefix','a/'+f,'b/'+f],cwd=T,capture_output=True,text=True).stdout; h=K/'hand'/'26-e2c1-the-balcony-lamp.diff'; h.write_text(o,encoding='utf-8'); print(len(o)); print(subprocess.run(['git','apply','--check',str(h)],cwd=R,capture_output=True,text=True).stderr or 'applies')
