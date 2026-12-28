import sys
R=sys.argv[1].rstrip('/')+'/'
p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read()
a=" drawn(); if (F && F.light) F.light(K.camera); /* (the light in an eye stands where THIS picture's lens sees it: laid with the film's own frame he was not there yet, and had none) */ }"
assert s.count(a)==1; s=s.replace(a," drawn(); }")
b="raised(k); }"
i=s.index("raised(k); }      /* (and where he looks down"); j=s.index("\n",i)
s=s[:j]+"\n    { const F = cast(); if (F && F.light) F.light(c); }      /* (the light in an eye stands where THIS picture's lens sees it: laid with the film's own frame, he was not there yet and had none) */"+s[j:]
open(p,'w',encoding='utf-8').write(s); print('ok')
