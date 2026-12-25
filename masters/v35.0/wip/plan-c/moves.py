# moves.py <chapter's file> <film function> ... · a film's own lens, line by line: every move, turn, fade and spoken line with its seconds
import sys,re
f,names=sys.argv[1],sys.argv[2:]
s=open(f,encoding='utf-8').read().split('\n'); on=None
for i,l in enumerate(s):
    m=re.match(r'  (?:async )?function (\w+)\(',l) or re.match(r'  const (\w+) = (?:function|\()',l)
    if m: on=m[1] if m[1] in names else None
    if on and (m or re.search(r'\b(camTo|yawTo|pitchTo|lens|fade|rollTo|shake|bob|fLens|title)\(|CUT|cut to|sfx\([^)]*\'(v|n)\w*\'|^\s*const [A-Z]\w* = \{ x',l)): print(re.sub(r'\s+',' ',l)[:190])
