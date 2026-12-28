# where two lanes' pieces meet on one line: how they are joined in my copy
import re,sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/dir/tree/'
p=R+'masters/v32.0/parts/d_play.js'; s=open(p,encoding='utf-8').read()
m=re.search(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",s,re.S)
if m and 'facesStand()' in m[2] and 'preroll' in m[1]:
    s=s[:m.start()]+m[1].replace('ready: () => worldReady() && filmsKept(),','ready: () => worldReady() && filmsKept() && facesStand(),')+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('d_play.js: both kept')
p=R+'src/main.js'; s=open(p,encoding='utf-8').read()
m=re.search(r"<<<<<<< ours\n(  lib: \{[^\n]*\n)=======\n(  lib: \{[^\n]*\n)>>>>>>> theirs\n",s)
if m:
    parts=[]
    for g in (m[1],m[2]):
        for q in re.findall(r"(\w+): (\(T, K\) => \w+(?:\.\w+)?\(T, K\))",g):
            if q not in parts: parts.append(q)
    s=s[:m.start()]+'  lib: { '+', '.join('%s: %s'%q for q in parts)+' },      // v35.0 (seams 112, 118, 119)\n'+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('main.js: every library kept:', [q[0] for q in parts])
# HIM's own library beside the others (his row is longer than the pattern above reads)
p=R+'src/main.js'; s=open(p,encoding='utf-8').read()
HIML="  lib: { people: (T, K) => PEOPLE.people(T, K), light: (T, K) => LIGHT.light(T, K), himself: Object.assign((T, K) => himselfOf(T, FACES, K), { body: HIMBODY, self: HIMSELF_ }) },      // v35.0 (seams 112, 121, 122)\n"
if 'himselfOf, BODY as HIMBODY' in s and 'himself: Object.assign' not in s:
    m=re.search(r"^  lib: \{[^\n]*\n",s,re.M); s=s[:m.start()]+HIML+s[m.end():]; open(p,'w',encoding='utf-8').write(s); print('main.js: his library beside the others')
# a_twins.js: a table by file (BODY's rows for the files he made anew, HEADS' for the faces only he has)
for VV in ('v32.0','v31.0'):
  p=R+'masters/%s/parts/a_twins.js'%VV
  try: s=open(p,encoding='utf-8').read()
  except FileNotFoundError: s=''
  n=0
  while True:
      m=re.search(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n",s,re.S)
      if not m: break
      a,b=m[1],m[2]
      if 'THE FILES IT WAS MADE FROM' in a:
          q=lambda t: re.findall(r"(p\w+) ([0-9a-f]{12})",t); A=dict(q(a)); B=dict(q(b)); U={**B,**A}; head=a[:a.index(q(a)[0][0]+' ')]; last=re.search(r"[0-9a-f]{12}([^0-9a-f].*)?$",a.rstrip('\n'),re.S); tail=a.rstrip('\n')[a.rstrip('\n').rindex(q(a)[-1][1])+12:]
          out=head+', '.join('%s %s'%(k,U[k]) for k in sorted(U))+tail+'\n'
      else:
          row=lambda t: [(re.match(r"\s*(\w+):",l)[1],l.rstrip().rstrip(',')) for l in t.split('\n') if l.strip()]; A=dict(row(a)); B=dict(row(b)); U={**B,**A}; end='' if a.rstrip().endswith(',') and b.rstrip().endswith(',') else None
          ks=sorted(U); out=',\n'.join(U[k] for k in ks)+(',' if end=='' else '')+'\n'
      s=s[:m.start()]+out+s[m.end():]; n+=1
  if n: open(p,'w',encoding='utf-8').write(s); print('a_twins.js: %d tables joined'%n)
