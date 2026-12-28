# cut.py <from step> <to step> <out file> : the difference of two of my steps as one diff (their trees are kept)
import subprocess,os,sys
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-a/'; R='/home/user/Encounters'
e=dict(os.environ,GIT_DIR=R+'/.git',GIT_OBJECT_DIRECTORY=D+'obj',GIT_ALTERNATE_OBJECT_DIRECTORIES=R+'/.git/objects')
a,b=[open(D+'steps/%s.tree'%x).read().strip() for x in sys.argv[1:3]]
o=subprocess.run(['git','diff','--binary',a,b],env=e,capture_output=True); open(D+'out/'+sys.argv[3],'wb').write(o.stdout); print(sys.argv[3],len(o.stdout),o.stderr.decode()[:200])
