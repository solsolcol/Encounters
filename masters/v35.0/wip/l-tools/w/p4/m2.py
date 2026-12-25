import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a="        h = next((h for h in homes if t == 'S' and f.startswith(h)), None); m = h and"
assert s.count(a)==1
s=s.replace(a,"        h = next((h for h in homes if t == 'S' and f.endswith(('.js', '.json', '.py')) and f.startswith(h)), None); m = h and")
open(p,'w',encoding='utf-8').write(s); print('mended')
