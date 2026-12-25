import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/filmcheck.mjs',[
 ("const LEAN = QUICK && process.env.LEAN, bare = async (_, i) => { const port = i < 16 ? 9500 + (process.pid % 400) * 16 + i : 17000 + (process.pid * 97 + i * 613) % 30000, q = spawn(",
  "const LEAN = QUICK && process.env.LEAN, bare = async (_, i) => { for (let a = 0; ; a++) try { return await bare1(i < 16 && !a ? 9500 + (process.pid % 400) * 16 + i : 17000 + (process.pid * 97 + (i + a * 1009) * 613) % 15000); } catch (x) { if (a > 3) throw x; } }, bare1 = async (port) => { const q = spawn("),
 ("catch (x) { if (gone || n > 100) throw x; await new Promise(o => setTimeout(o, 50)); } } };", "catch (x) { if (gone || n > 400) { q.kill(); throw x; } await new Promise(o => setTimeout(o, 50)); } } };"),
 ("} catch (e) { dnf++; log(f.padEnd(9), 'DID NOT FINISH:'", "} catch (e) { if (GAME && !twice.has(f) && /closed|disconnect|ECONN|crash/i.test(e.message)) { twice.add(f); order.push(f); log(f.padEnd(9), 'its browser died: played again in another'); return; } dnf++; log(f.padEnd(9), 'DID NOT FINISH:'"),
 ("const LIMIT = GAME ? 900 : PLANT ? 400 : 120, one = async (f, p) => {", "const twice = new Set(), LIMIT = GAME ? 900 : PLANT ? 400 : 120, one = async (f, p) => {"),
 ("if (GAME) process.setMaxListeners(0);\n", "if (GAME) process.setMaxListeners(0); const page1 = async (i, anew) => { for (let a = 0; ; a++) try { if (BARE1 && (anew || a)) { await BS[i].off(); BS[i] = await bare(0, NEXTB++); } return await open1(0, i); } catch (x) { if (!GAME || a > 2) throw x; log('a browser died as it opened: another'); } };\n"),
 ("let p = await open1(_, i); P.push(p); await list(p);", "let p = await page1(i); P.push(p); await list(p);"),
 ("if (BARE1) { await BS[i].off(); BS[i] = await bare(_, NEXTB++); } else await c.close().catch(() => {}); p = await open1(_, i); P[k] = p; } } }));", "if (!BARE1) await c.close().catch(() => {}); p = await page1(i, true); P[k] = p; } } }));"),
])
