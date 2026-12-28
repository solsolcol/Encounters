# mend70.py <folder>/ : the whole night's driver also reads what a phone pays for it, every so many seconds
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('tools/probes/e5c5whole.mjs',[
("   (DPR=1 VIRT=50 plays the exchange in about a quarter of an hour on this box; at two pixels a point, an hour.)\n",
 "   (DPR=1 VIRT=50 plays the exchange in about a quarter of an hour on this box; at two pixels a point, an hour.)\n   WHAT A PHONE PAYS FOR THE NIGHT (H-SPEED, 25 Dec 2026): METER=10 [SLOW=4] [OPEN=whole] [NOSHOT=1], on the card: every ten seconds a line in OUT/night.jsonl (tools/gpu/q/held.js: the frame's own time, the card's, megabytes of pictures, targets and shapes, programs, the page's memory), and at the\n   card every picture and shape still held, with what drew it first and last (OUT/held.json; read by tools/gpu/q/held.py). SLOW: the page's processor so many times slower. OPEN=whole: the opening to its end, not skipped.\n"),
("const b = await chromium.launch(LAUNCH);\n","const METER = +process.env.METER || 0, b = await chromium.launch(METER ? { ...LAUNCH, args: [...LAUNCH.args, '--enable-webgl-developer-extensions', '--enable-webgl-draft-extensions', '--enable-privileged-webgl-extension', '--enable-precise-memory-info'] } : LAUNCH);\n"),
("const shot = async (n) => { try {","const shot = async (n) => { if (process.env.NOSHOT) return; try {"),
("await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 2400000 });\n",
 "/* what the night costs, read beside it: never waited on by the play */\nlet meterOn = false, meterCdp = null; const label = (s) => METER ? p.evaluate((s) => { if (window.__held) window.__held.label = s; }, s).catch(() => {}) : null;\nconst meterRead = async () => { const r = await p.evaluate(() => { if (window.__enc && window.__enc.renderer) window.__held.hook(); return window.__held.read(); }); const M = Object.fromEntries((await meterCdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value])); r.page = +(M.JSHeapUsedSize / 1048576).toFixed(1); r.pageHeld = +(M.JSHeapTotalSize / 1048576).toFixed(1); r.nodes = M.Nodes; r.listeners = M.JSEventListeners; fs.appendFileSync(OUT + '/night.jsonl', JSON.stringify(r) + '\\n'); return r; };\nif (METER) { fs.writeFileSync(OUT + '/night.jsonl', ''); await p.addInitScript({ path: 'tools/gpu/q/held.js' }); meterCdp = await ctx.newCDPSession(p); await meterCdp.send('Performance.enable'); if (+process.env.SLOW > 1) await meterCdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.SLOW });\n  meterOn = true; (async () => { while (meterOn) { await sleep(METER * 1000); if (meterOn) await meterRead().catch(() => {}); } })(); }\nawait p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 2400000 });\n"),
("await sleep(6000); await shot('open-a');\n","await label('opening'); await sleep(6000); await shot('open-a');\n"),
("await toPlay(p, 900000);\n","if (process.env.OPEN === 'whole') await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 1200000, polling: 300 });\nawait toPlay(p, 900000); await label('his room');\n"),
("await press('rack');\n","await standAt('rack'); await press('rack');      // (since 25 Dec 2026 the rack is offered once he is past the wardrobe: he is walked there first)\n"),
("if (G) await glimpse('g1', 'glimpse1');\n","if (G) { await label('glimpse 1'); await glimpse('g1', 'glimpse1'); await label('his room'); }\n"),
("await sleep(3500); await shot('knock-a');\n","await label('the knock'); await sleep(3500); await shot('knock-a');\n"),
("await sleep(1500); await shot('hers');\nif (G) { await glimpse('g2', 'glimpse2'); await glimpse('g3', 'glimpse3'); }\n","await label('her room'); await sleep(1500); await shot('hers');\nif (G) { await label('glimpse 2'); await glimpse('g2', 'glimpse2'); await label('glimpse 3'); await glimpse('g3', 'glimpse3'); await label('her room'); }\n"),
("await sleep(4000); await shot('mirror-a');\n","await label('the mirror'); await sleep(4000); await shot('mirror-a');\n"),
("await sleep(1500); await shot('decide');\n","await label('the question'); await sleep(1500); await shot('decide');\n"),
("await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 });\nif (VIRT)","await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 }); await label('ending ' + K);\nif (VIRT)"),
("await sleep(2000); await shot('card');\n","await label('the last card'); await sleep(2000); await shot('card');\nif (METER) { await sleep(METER * 1500); meterOn = false; await meterRead(); fs.writeFileSync(OUT + '/held.json', JSON.stringify(await p.evaluate(() => window.__held.list()))); log('the meter is read'); }\n"),
])
