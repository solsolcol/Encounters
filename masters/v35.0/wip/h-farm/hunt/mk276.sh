# the mend of #276: the hand's follow never takes more than the whole way in one picture
set -e; S=/tmp/claude-0/-home-user-Encounters/<id>/scratchpad; cd /home/user/Encounters
python3 - <<'PY'
import subprocess
p='masters/v33.0/parts/c_yfilm.js'; s=open('/home/user/Encounters/'+p,encoding='utf-8').read()
a="const v = (l[i] - F.m[i] - F.d[i]) / 0.11;"; assert s.count(a)==1
n=s.replace(a,"const v = (l[i] - F.m[i] - F.d[i]) / Math.max(0.11, dt);")
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'
import os; d=S+'ag/h-farm/hunt/m276/'; os.makedirs(d+'a/'+os.path.dirname(p),exist_ok=True); os.makedirs(d+'b/'+os.path.dirname(p),exist_ok=True)
open(d+'a/'+p,'w',encoding='utf-8').write(s); open(d+'b/'+p,'w',encoding='utf-8').write(n)
r=subprocess.run(['diff','-u','a/'+p,'b/'+p],cwd=d,capture_output=True,text=True).stdout
import re; r=re.sub(r'^(--- a/\S+|\+\+\+ b/\S+)\t.*$',r'\1',r,flags=re.M)
open(S+'hunt2/mends/276.diff','w',encoding='utf-8').write('diff --git a/%s b/%s\n'%(p,p)+r)
c=open('/home/user/Encounters/src/chapters/e5/e5c5.js',encoding='utf-8').read(); assert c.count(a)==1
open(d+'e5c5.js','w',encoding='utf-8').write(c.replace(a,"const v = (l[i] - F.m[i] - F.d[i]) / Math.max(0.11, dt);"))
PY
git apply --check $S/hunt2/mends/276.diff && echo "276.diff lies on the tip"
