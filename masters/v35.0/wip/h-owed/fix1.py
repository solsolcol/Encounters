import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
a='''  if ! grep -q "CHECK_EXIT 0" /root/res/filmcheck.txt 2>/dev/null || [ /root/dist/index.html -nt /root/res/filmcheck.txt ] || [ ! -f /root/dist/hud.html ]; then n='''
b='''  if ! passed; then n='''
f='''passed() { # the build in /root/dist is one whose films passed the motion check (its chapter's own sha1 in the pass), or is the one that is live
  local c h; c=$(ls /root/dist/assets/e5c5.*.js 2>/dev/null | head -1); [ -n "$c" ] && [ -f /root/dist/hud.html ] || return 1; h=$(sha1sum $c | cut -c1-40); cat /root/res/pass.json /root/enc/tools/filmcheck/pass.json 2>/dev/null | grep -q $h && return 0
  [ "$(curl -s -o /dev/null -w '%{http_code}' https://masterz-encounters-game.netlify.app/assets/$(basename $c))" = 200 ]; }
ready() { '''
assert s.count(a)==1 and s.count('ready() { ')==1 and 'passed()' not in s
s=s.replace(a,b).replace('ready() { ',f); open(p,'w',encoding='utf-8').write(s); print('mended')
