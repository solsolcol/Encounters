# where lanes meet on one line: both kept
import re,sys,os,subprocess
R=sys.argv[1].rstrip('/')+'/'; U=subprocess.run(['git','diff','--name-only','--diff-filter=U'],cwd=R,capture_output=True,text=True).stdout.split()
for f in U:
    p=R+f; s=open(p,encoding='utf-8').read(); n0=s.count('<<<<<<<')
    if f=='src/main.js':
        def lib(m):
            parts=[]
            for g in (m[1],m[2]):
                for q in re.findall(r"(\w+): ((?:Object\.assign\()?\(T, K\) => \w+(?:\.\w+)?\(T,(?: FACES,)? K\)(?:, \{[^}]*\}\))?)",g):
                    if q[0] not in [a for a,_ in parts]: parts.append(q)
            return '  lib: { '+', '.join('%s: %s'%q for q in parts)+' },      // v35.0 (seams 112, 121; himself: the hundred-and-twenty-second)\n'
        s=re.sub(r"<<<<<<< ours\n(  lib: \{[^\n]*\n)=======\n(  lib: \{[^\n]*\n)>>>>>>> theirs\n",lib,s)
        s=re.sub(r"<<<<<<< ours\n((?:import [^\n]*\n)+)=======\n((?:import [^\n]*\n)+)>>>>>>> theirs\n",lambda m:m[1]+''.join(l+'\n' for l in m[2].split('\n') if l and l not in m[1]),s)
    if f.endswith('SEAMS.md') or f.endswith('README.md'): s=re.sub(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",lambda m:m[1]+''.join(l+'\n' for l in m[2].split('\n') if l and l not in m[1]),s,flags=re.S)
    if f.endswith('d_play.js'):
        def ready(m):
            a,b=m[1],m[2]
            if 'facesStand()' in b and 'ready:' in a and 'facesStand' not in a: return a.replace('filmsKept(),','filmsKept() && facesStand(),')
            return m[0]
        s=re.sub(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",ready,s,flags=re.S)
    open(p,'w',encoding='utf-8').write(s); print(f,n0,'meetings,',s.count('<<<<<<<'),'left')
