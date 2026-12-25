# the endings' third way in: the opening skipped after five seconds, then straight to the question
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]); s=s.replace(a,b)
rep("    for (const w of want) { const back = {}; try { p = await comeTo(key, 'continue', { phase: END[key] || undefined, at: place || undefined }); await shoot(w, back, 'back'); } catch (e) { log(key, w, 'by Continue BROKE OFF', String(e.message).split('\\n')[0].slice(0, 200)); bad++; } await p.close().catch(() => {});",
"""    for (const w of want) for (const [tag, say] of [['back', 'by Continue at the question'], ['skipped', 'with the opening skipped at five seconds']]) { const back = {}; try { if (tag === 'back') p = await comeTo(key, 'continue', { phase: END[key] || undefined, at: place || undefined }); else { p = await comeTo(key, 'address'); if (await p.evaluate(() => window.__enc.getState()) !== 'cine') { await p.close(); continue; } await p.evaluate(() => { const c = window.__enc.cine; c.seek(4.6); c.resume(); }); await p.evaluate(() => window.__roll(24)); await stand(END[key] || null); } await shoot(w, back, tag); } catch (e) { log(key, w, say, 'BROKE OFF', String(e.message).split('\\n')[0].slice(0, 200)); bad++; } await p.close().catch(() => {});""")
rep("if (!c) { log('NOT', key, n, ': by Continue it never came'); bad++; continue; }","if (!c) { log('NOT', key, n, say + ': it never came'); bad++; continue; }")
rep("log(P || NOPIC ? 'NOT' : 'ok ', key, n, 'by Continue at the question:', [","log(P || NOPIC ? 'NOT' : 'ok ', key, n, say + ':', [")
rep("} else log('ok ', key, n, 'by Continue at the question'); } } }","} else log('ok ', key, n, say); } } }")
rep("each ending by Continue at its question against the same ending after everything before it","each ending by Continue at its question, and with the opening skipped at five seconds, against the same ending after everything before it")
open(p,'w',encoding='utf-8').write(s); print('ok')
