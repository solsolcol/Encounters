# a line of a chapter's is the chapter's own to ask again (sayLine, 0.2 s by its own clock): the late one is for sounds, and for a film's cues, which are asked for once
import sys
p=sys.argv[1]+'src/main.js'; s=open(p,encoding='utf-8').read()
a="  if (!buf || !actx || actx.state !== 'running') { if (!buf && actx && actx.state === 'running') sndLateAsk(name, [vol, rate, pan, offset]); return null; }"
assert s.count(a)==1,s.count(a)
s=s.replace(a,"  if (!buf || !actx || actx.state !== 'running') { if (!buf && actx && actx.state === 'running' && (cine || !isVoice(name))) sndLateAsk(name, [vol, rate, pan, offset]); return null; }      // (a line in play is not one of them: every chapter asks for its line again after 0.2 s by its own clock, sayLine, and with a late one begun meanwhile it was said twice: H-OWED heard it on a real clock)")
open(p,'w',encoding='utf-8').write(s); print('a line in play is the chapter\'s own to ask again')
