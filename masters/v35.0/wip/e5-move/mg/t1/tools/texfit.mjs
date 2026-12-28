/* v33.0 · A MODEL'S PICTURES MADE THE SIZE THEY ARE SEEN AT (23 Dec 2026, R157 of episode 5 chapter 5: "do not cause sudden stutter, pauses or performance drops": the finale's street had put 112 MB more of
   pictures into a phone's graphics memory, 829 MB in all, and a saucer seen across a room held three sheets of 1,024 pixels, 16 MB). Only the pictures named are drawn again smaller; the file's shapes, takes,
   materials and every other byte of it stay as they are (the pictures are swapped inside the GLB, nothing is parsed and written again).
     node tools/texfit.mjs <in.glb> <out.glb> [c=1024] [n=512] [mr=512] [e=512] [o=512]      (a slot not named is left; a picture already as small is left; a picture used by two slots takes the larger)
   A normal map is averaged as directions and made unit length again; colours are averaged in linear light; metal and roughness as they are. Written as near-lossless webp, or as the kind it was. */
import fs from 'node:fs';
import sharp from 'sharp';
const [IN, OUT, ...rest] = process.argv.slice(2), want = Object.fromEntries(rest.map(a => { const [k, v] = a.split('='); return [k, +v]; }));
const b = fs.readFileSync(IN); if (b.readUInt32LE(0) !== 0x46546C67) throw new Error('not a GLB');
const jl = b.readUInt32LE(12), j = JSON.parse(b.slice(20, 20 + jl).toString('utf8')), b0 = 20 + jl + 8, bl = b.readUInt32LE(20 + jl), bin = b.slice(b0, b0 + bl);
const src = (ti) => { const t = j.textures[ti]; return t.source !== undefined ? t.source : (Object.values(t.extensions || {}).find(e => e && e.source !== undefined) || {}).source; };
const use = new Map(), put = (o, s) => { if (!o) return; const i = src(o.index); if (i === undefined) return; (use.get(i) || use.set(i, new Set()).get(i)).add(s); };
for (const m of j.materials || []) { const p = m.pbrMetallicRoughness || {}; put(p.baseColorTexture, 'c'); put(p.metallicRoughnessTexture, 'mr'); put(m.normalTexture, 'n'); put(m.occlusionTexture, 'o'); put(m.emissiveTexture, 'e'); }
const lin = new Float32Array(256).map((_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }), srgb = (v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
async function smaller(buf, slots, to) {                         // (box averages by whole steps of two, then the last step by a plain area average)
  const im = sharp(buf), meta = await im.metadata(), { data, info } = await im.raw().toBuffer({ resolveWithObject: true }); const W = info.width, H = info.height, C = info.channels, k = Math.max(W, H) / to; if (k <= 1.001) return null;
  const w = Math.max(1, Math.round(W / k)), h = Math.max(1, Math.round(H / k)), out = Buffer.alloc(w * h * C), nrm = slots.has('n'), col = !nrm && !slots.has('mr') && !slots.has('o');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const x0 = Math.floor(x * W / w), x1 = Math.max(x0 + 1, Math.floor((x + 1) * W / w)), y0 = Math.floor(y * H / h), y1 = Math.max(y0 + 1, Math.floor((y + 1) * H / h)), s = new Float64Array(C); let n = 0;
    for (let v = y0; v < y1; v++) for (let u = x0; u < x1; u++) { const i = (v * W + u) * C; n++; for (let c = 0; c < C; c++) s[c] += c === 3 ? data[i + c] : nrm ? data[i + c] / 127.5 - 1 : col ? lin[data[i + c]] : data[i + c]; }
    const o = (y * w + x) * C; if (nrm) { const L = Math.hypot(s[0], s[1], s[2]) || 1; for (let c = 0; c < 3; c++) out[o + c] = Math.round((s[c] / L + 1) * 127.5); if (C === 4) out[o + 3] = Math.round(s[3] / n); }
    else for (let c = 0; c < C; c++) out[o + c] = c === 3 ? Math.round(s[c] / n) : col ? srgb(s[c] / n) : Math.round(s[c] / n); }
  const r = sharp(out, { raw: { width: w, height: h, channels: C } }); const f = meta.format === 'png' ? r.png({ compressionLevel: 9 }) : meta.format === 'jpeg' ? r.jpeg({ quality: 96, chromaSubsampling: '4:4:4' }) : r.webp(nrm || !col ? { nearLossless: true, quality: 70, effort: 6 } : { quality: 94, effort: 6, smartSubsample: true });
  return { bytes: await f.toBuffer(), from: W + 'x' + H, to: w + 'x' + h }; }
const swap = new Map(); for (const [i, slots] of use) { const im = j.images[i]; if (im.bufferView === undefined) continue; const to = Math.max(...[...slots].map(s => want[s] || Infinity)); if (!Number.isFinite(to)) continue;
  const v = j.bufferViews[im.bufferView], r = await smaller(bin.slice(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), slots, to); if (r) { swap.set(im.bufferView, r.bytes); console.log(' ', [...slots].join('+'), r.from, '->', r.to, v.byteLength, '->', r.bytes.length, 'bytes'); } }
/* the binary laid out again: every view in the order it stands, its own bytes, the swapped ones their new; the four-byte steps kept */
const order = j.bufferViews.map((v, i) => i).filter(i => !(j.bufferViews[i].extensions && !Object.prototype.hasOwnProperty.call(j.bufferViews[i], 'byteLength'))).sort((a, c) => (j.bufferViews[a].byteOffset || 0) - (j.bufferViews[c].byteOffset || 0));
for (const v of j.bufferViews) if ((v.buffer || 0) !== 0 && !(v.extensions && v.extensions.EXT_meshopt_compression)) throw new Error('a view of another buffer');
const parts = []; let at = 0; const lay = (buf) => { const p = (4 - at % 4) % 4; if (p) { parts.push(Buffer.alloc(p)); at += p; } const o = at; parts.push(buf); at += buf.length; return o; };
for (const i of order) { const v = j.bufferViews[i], x = v.extensions && v.extensions.EXT_meshopt_compression; const own = x || v; if ((own.buffer || 0) !== 0) throw new Error('bytes in another buffer');
  const o0 = own.byteOffset || 0, by = swap.get(i) || bin.slice(o0, o0 + own.byteLength); own.byteOffset = lay(by); own.byteLength = by.length; }
j.buffers[0].byteLength = at; const J = Buffer.from(JSON.stringify(j), 'utf8'), Jp = Buffer.concat([J, Buffer.alloc((4 - J.length % 4) % 4, 0x20)]), Bp = Buffer.concat([...parts, Buffer.alloc((4 - at % 4) % 4)]);
const head = Buffer.alloc(20); head.writeUInt32LE(0x46546C67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(20 + Jp.length + 8 + Bp.length, 8); head.writeUInt32LE(Jp.length, 12); head.writeUInt32LE(0x4E4F534A, 16);
const bh = Buffer.alloc(8); bh.writeUInt32LE(Bp.length, 0); bh.writeUInt32LE(0x004E4942, 4); const TMP = OUT + '.tmp'; fs.writeFileSync(TMP, Buffer.concat([head, Jp, bh, Bp])); fs.renameSync(TMP, OUT); console.log(IN, b.length, '->', OUT, fs.statSync(OUT).size, 'bytes');
