// undecl.mjs <file> : names used and never declared anywhere in the file, and not the browser's
import { parse } from '/home/user/Encounters/node_modules/acorn/dist/acorn.mjs'; import fs from 'node:fs';
const src = fs.readFileSync(process.argv[2], 'utf8'), ast = parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true }); const decl = new Set(), used = new Map();
const pat = (n) => { if (!n) return; if (n.type === 'Identifier') decl.add(n.name); else if (n.type === 'ObjectPattern') n.properties.forEach(p => pat(p.type === 'RestElement' ? p.argument : p.value)); else if (n.type === 'ArrayPattern') n.elements.forEach(pat); else if (n.type === 'AssignmentPattern') { pat(n.left); walk(n.right); } else if (n.type === 'RestElement') pat(n.argument); };
function walk(n, par, key) { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) { n.forEach(x => walk(x, par, key)); return; } if (!n.type) return;
  if (n.type === 'VariableDeclarator') { pat(n.id); walk(n.init); if (n.id.type !== 'Identifier') walkPat(n.id); return; }
  if (/Function/.test(n.type)) { if (n.id) decl.add(n.id.name); n.params.forEach(p => { pat(p); walkPat(p); }); walk(n.body); return; }
  if (/^Class/.test(n.type)) { if (n.id) decl.add(n.id.name); walk(n.superClass); walk(n.body.body); return; }
  if (n.type === 'CatchClause') { pat(n.param); walk(n.body); return; }
  if (/^Import/.test(n.type)) { (n.specifiers || []).forEach(s => decl.add(s.local.name)); return; }
  if (n.type === 'Identifier') { if (!used.has(n.name)) used.set(n.name, n.loc.start.line); return; }
  if (n.type === 'MemberExpression') { walk(n.object); if (n.computed) walk(n.property); return; }
  if (n.type === 'Property' || n.type === 'PropertyDefinition' || n.type === 'MethodDefinition') { if (n.computed) walk(n.key); walk(n.value); return; }
  if (n.type === 'LabeledStatement') { walk(n.body); return; } if (n.type === 'BreakStatement' || n.type === 'ContinueStatement') return;
  for (const k in n) if (k !== 'type' && k !== 'loc' && k !== 'start' && k !== 'end') walk(n[k], n, k); }
function walkPat(n) { if (n && n.type === 'ObjectPattern') n.properties.forEach(p => { if (p.computed) walk(p.key); }); }
walk(ast); const G = new Set(Object.getOwnPropertyNames(globalThis)); const web = 'window document navigator location localStorage sessionStorage matchMedia requestAnimationFrame cancelAnimationFrame addEventListener removeEventListener innerWidth innerHeight devicePixelRatio Image ImageBitmap OffscreenCanvas createImageBitmap WebGL2RenderingContext WebGLRenderingContext HTMLElement getComputedStyle requestIdleCallback DeviceMotionEvent PerformanceObserver screen history IntersectionObserver ResizeObserver MutationObserver visualViewport self top parent HTMLCanvasElement Audio arguments undefined CSS dispatchEvent scrollTo open close alert confirm prompt speechSynthesis Element Node Touch PointerEvent KeyboardEvent MouseEvent'.split(' '); web.forEach(x => G.add(x));
const bad = [...used].filter(([k]) => !decl.has(k) && !G.has(k)); console.log(bad.length ? 'NEVER DECLARED: ' + bad.map(([k, l]) => k + ' (line ' + l + ')').join(', ') : 'every name declared'); process.exit(bad.length ? 1 : 0);
