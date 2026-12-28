#!/bin/bash
# openfin.sh: tree2/ (the opening alone) made whole: build.py's keys, chaptertest's words for lines he only thinks, assembled, tested, OUT/opening.diff, and the parcel of whole files for the card (w/on.tgz)
D=/tmp/claude-0/s/917798009212/scratchpad/ag/dir3; cd $D/tree2 || exit 1; python3 -I - <<'E'
import re,os,subprocess
D='/tmp/claude-0/s/917798009212/scratchpad/ag/dir3/'; O=D+'tree2/'; rd=lambda p: open(p,encoding='utf-8').read()
def wr(p,s): open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p)
b=rd(O+'build.py'); i=b.index("# >>> e5c3 keys (masters/v31.0/keys.py) >>>"); j=b.index("# <<< e5c3 keys <<<",i); B=b[i:j]; add=[k for k in ('p53faces','p55zav','p55zavh','p55zavsk') if "'%s'"%k not in B]
if add: b=b[:j].rstrip(' ')+"           "+' '.join("'%s',"%k for k in add)+"\n           "+b[j:]; wr(O+'build.py',b)
H=open(D+'w/open.base').read().strip(); tip=subprocess.run(['git','-C','/home/user/Encounters','show',H+':chaptertest.mjs'],capture_output=True,text=True,check=True).stdout; wr(O+'chaptertest.mjs',tip)
f=open(D+'w/farm.diff','rb').read().decode('utf-8','replace'); k=f.index('diff --git a/chaptertest.mjs'); e=f.find('\ndiff --git',k+5); wr(D+'w/ct.patch',f[k:e]+'\n'); r=subprocess.run(['patch','-s','-p1','--no-backup-if-mismatch','-i',D+'w/ct.patch'],capture_output=True,text=True,cwd=O); print('chaptertest patch',r.returncode,(r.stdout+r.stderr)[:200])
E
rm -f src/chapters/e5/e5c3.js; python3 -I tools/assemble.py --chapter e5c3 2>&1 | tail -2 | cut -c1-200; node --check src/chapters/e5/e5c3.js && timeout 40 node chaptertest.mjs e5c3 2>&1 | tail -3 | cut -c1-300
sed -i 's# assets/faces-e5c3.json"# assets/faces-e5c3.json chaptertest.mjs"#' $D/w/opendiff.sh; bash $D/w/opendiff.sh 2>&1 | tail -2 | cut -c1-100
rm -f $D/w/on.tgz; tar czf $D/w/on.tgz src/faces/lids.mjs src/main.js src/people src/films masters/v31.0/parts masters/v31.0/assemble.py build.py assets/faces-e5c3.json chaptertest.mjs; ls -la $D/w/on.tgz | awk '{print $5}'
