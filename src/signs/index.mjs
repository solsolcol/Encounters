/* index.mjs · EVERY SIGN KEEPS ITS LETTERS, ON ANY DEVICE (31 Dec 2026, Chad's R389: "Also whats all these squares for"). A sign's words are drawn into its picture by the browser; where the device has no Thai or no Chinese typeface each letter came out an empty box. The game carries those letters itself (letters.mjs, cut by tools/signfonts.py), and every picture that is written on, here or in a chapter, asks for
   them after its own typeface: a letter its own has is drawn as ever, one it has not is drawn with these. Handed over as bytes, so they stand before the first world is built */
import { THAI, HAN, HANSERIF } from './letters.mjs';
export function signLetters() {
  if (typeof document === 'undefined' || !document.fonts || typeof FontFace !== 'function' || typeof CanvasRenderingContext2D !== 'function') return false;
  const bytes = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
  try { for (const [n, s] of [['EncThai', THAI], ['EncHan', HAN], ['EncHanSerif', HANSERIF]]) { const f = new FontFace(n, bytes(s), { weight: '100 900' }); document.fonts.add(f); f.load().catch(() => {}); } } catch (e) { console.warn('signs: the letters could not be laid', e); return false; }
  for (const C of [CanvasRenderingContext2D, typeof OffscreenCanvasRenderingContext2D === 'function' ? OffscreenCanvasRenderingContext2D : null]) { const d = C && Object.getOwnPropertyDescriptor(C.prototype, 'font'); if (!d || !d.set || !d.configurable) continue;
    Object.defineProperty(C.prototype, 'font', { configurable: true, enumerable: d.enumerable, get() { return d.get.call(this); }, set(v) { const s = String(v); d.set.call(this, s.includes('EncThai') ? s : s + (/\bserif/.test(s.replace(/sans-serif/g, '')) ? ', EncHanSerif' : '') + ', EncThai, EncHan'); } }); }
  return true;
}
