import json,pathlib,subprocess,time,importlib.util,sys,os
T=pathlib.Path(sys.argv[1]); s=importlib.util.spec_from_file_location('card',str(T/'card.py')); c=importlib.util.module_from_spec(s); s.loader.exec_module(c); F=c.F; c.JOBS.mkdir(parents=True,exist_ok=True)
a={'id':'build-9999','by':'a test','commit':'deadbeef00','jobs':[{'name':'hud a test that stands','run':'sleep 300 & sleep 301; true','want':''},{'name':'text','run':'true','want':''},{'name':'hud a red one','run':'echo reading; exit 1','want':''},{'name':'inventory ch1','run':'exit 1','want':''}],'take':[1,2,3,4]}
(F/'asks/build-9999').mkdir(parents=True); (F/'asks/build-9999/ask.json').write_text(json.dumps(a)); (F/'w/build-9999/tools/filmcheck').mkdir(parents=True); (F/'w/build-9999/.ready').write_text('0'); (F/'w/build-9999/tools/filmcheck/filmcheck.mjs').write_text('')
go=lambda n: subprocess.Popen(['python3','-I',str(T/'card.py'),'job','build-9999',str(n)],start_new_session=True,stdout=open(T/f'say{n}.txt','a'),stderr=subprocess.STDOUT)
V=lambda n: (lambda f: json.loads(f.read_text())['verdict'] if f.exists() else None)(F/f'out/build-9999/{n:02d}/verdict.json')
for k in (1,2): p=go(3); p.wait(); print('a red browser test, go',k,':',V(3),'| waiting again:',[x.name for x in c.JOBS.iterdir()]); [x.unlink() for x in c.JOBS.iterdir()]
p=go(4); p.wait(); print('a red one that reads no clock:',V(4),'| waiting again:',len(list(c.JOBS.iterdir())))
p=go(1); (c.JOBS/'9.900000000_build-9999_02').write_text(''); time.sleep(2); kids=c.family([p.pid]); print('at work, with',len(kids),'of its own')
c.back('9999 aaaaaaaa another commit of that number\n'); time.sleep(1); print('another commit of the number: still at work', p.poll() is None)
c.back('9999 deadbeef refused, a test\n'); time.sleep(3); print('its own commit: ended', p.poll() is not None,'| its own left:',[q for q in kids if os.path.exists(f'/proc/{q}') and open(f'/proc/{q}/stat').read().rsplit(')',1)[1].split()[0]!='Z'],'| says',V(1),'| waiting left',len(list(c.JOBS.iterdir())))
