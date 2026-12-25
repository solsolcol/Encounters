import sys,os,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
i=s.index('  if ! passed; then n='); j=s.index('return 1; fi\n',i)+len('return 1; fi\n')
s=s[:i]+'''  if ! passed; then (nohup bash $K/owed.sh watch > $O/watch.txt 2>&1 &); say "no passed build yet: out of the queue until there is one"; return 1; fi
'''+s[j:]
a='''case $J in
put) '''; assert s.count(a)==1
s=s.replace(a,'''case $J in
watch) exec 9> $O/watch.lock; flock -n 9 || exit 0; rm -f /root/jobs/5[0-4]-owed-?.sh; echo "waiting $(date -u +%H:%M:%S)"; until passed; do sleep 10; done; echo "a build has passed $(date -u +%H:%M:%S)"; bash $K/owed.sh put;;   # (outside the queue, so that nothing waits behind a wait)
put) ''')
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('mended')
