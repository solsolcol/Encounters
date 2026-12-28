# the recorder waits for room on the card instead of dying
import sys
p=sys.argv[1]+'tools/gpu/rec.mjs'; s=open(p,encoding='utf-8').read()
a="const run = (a) => new Promise((ok, no) => { const c = spawn('ffmpeg', ['-loglevel', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }); c.on('close', x => x ? no(new Error('ffmpeg ' + x)) : ok()); }), PRESS = [],"
assert s.count(a)==1
b="""/* (24 Dec 2026, DESK B: THE CARD'S MEMORY IS SHARED WITH EVERY PAGE OPEN ON IT. A press that found none left died, and its recorder with it: build 207's films stopped at 25 of 33. It waits and asks again, every five seconds for five minutes; never another encoder, for a film's pieces are laid end to end as they are) */
const once = (a) => new Promise(ok => { let e = ''; const c = spawn('ffmpeg', ['-loglevel', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'pipe'] }); c.stderr.on('data', x => { e += x; }); c.on('error', x => ok(String(x.message))); c.on('close', x => ok(x ? e.trim().slice(0, 600) || 'ffmpeg ' + x : '')); });
const run = async (a) => { let e = ''; for (let i = 0; i < 60; i++) { e = await once(a); if (!e) return; if (!/nvenc|memory|No capable devices/i.test(e)) break; if (!i) log('no room for one more encoder on the card: waiting for it'); await new Promise(r => setTimeout(r, 5000)); } throw new Error('ffmpeg: ' + e); }, PRESS = [],"""
s=s.replace(a,b); open(p,'w',encoding='utf-8').write(s); print('rec.mjs waits')
