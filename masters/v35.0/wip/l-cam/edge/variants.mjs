// variants.mjs: the soft focus's gathering, written several ways, each a change of the shader's own text
const G0 = 'float zc = fViewZ(uv), rc = fCoc(zc);\n    if (rc > 0.5) {', E0 = 'col = mix(col, acc / wsum, smoothstep(0.5, 2.0, rc));';
export const V = {
  today: s => s,
  none: s => s.replace('if (focusOn > 1.5) {', 'if (focusOn > 9.5) {').replace('if (focusOn > 0.5) {', 'if (focusOn > 9.5) {'),
  // the engine as it is now; its soft focus as it was before the outline was kept; its look without the skin's own colour
  now: s => s, old: s => s.replace('if (focusOn > 1.5) {', 'if (focusOn > 9.5) {'), noskin: s => s.replace('if (skin > 0.0) {', 'if (skin > 9.0) {'),
  // the picture as it comes out of the game, no look on it at all
  asis: s => s.replace('gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);', 'gl_FragColor = vec4(textureLod(map, uv, 0.0).rgb, 1.0);'),
  // A: the four texels round the point, each its own circle, shared out by how near the point is to each
  soft: s => s.replace(G0, `vec2 ds = vec2(textureSize(depthTex, 0)), dq = uv * ds - 0.5, df = fract(dq), db = (floor(dq) + 0.5) / ds, dd = 1.0 / ds; float zz[4]; zz[0] = fViewZ(db); zz[1] = fViewZ(db + vec2(dd.x, 0.0)); zz[2] = fViewZ(db + vec2(0.0, dd.y)); zz[3] = fViewZ(db + dd);
    float ww[4]; ww[0] = (1.0 - df.x) * (1.0 - df.y); ww[1] = df.x * (1.0 - df.y); ww[2] = (1.0 - df.x) * df.y; ww[3] = df.x * df.y; float kk = 0.0, zc = 0.0, rc = 0.0; for (int j = 0; j < 4; j++) { float r = fCoc(zz[j]); kk += ww[j] * smoothstep(0.5, 2.0, r); if (r > rc) { rc = r; zc = zz[j]; } }
    if (rc > 0.5) {`).replace(E0, 'col = mix(col, acc / wsum, kk);'),
  // B: soft only where every texel round about is soft: an outline and the hair's breadth beside it stay the picture's own
  keep: s => s.replace(G0, `vec2 dd = 1.0 / vec2(textureSize(depthTex, 0)); float zc = fViewZ(uv), rc = fCoc(zc); for (int j = 0; j < 8; j++) { float a = float(j) * 0.7853982; vec2 o = vec2(cos(a), sin(a)); o = sign(o) * step(0.3, abs(o)); rc = min(rc, fCoc(fViewZ(uv + o * dd))); }
    if (rc > 0.5) {`),
  // C: as B, and shared out between the four texels so the band's own edge is no stair either
  keepsoft: s => s.replace(G0, `vec2 ds = vec2(textureSize(depthTex, 0)), dq = uv * ds - 0.5, df = fract(dq), db = (floor(dq) + 0.5) / ds, dd = 1.0 / ds; float R4[16]; for (int j = 0; j < 16; j++) R4[j] = fCoc(fViewZ(db + vec2(float(j & 3) - 1.0, float(j >> 2) - 1.0) * dd));
    float zc = fViewZ(uv), rc = 0.0, kk = 0.0; for (int j = 0; j < 4; j++) { int x = j & 1, y = j >> 1; float r = 1e3; for (int b = 0; b < 3; b++) for (int a = 0; a < 3; a++) r = min(r, R4[(y + b) * 4 + x + a]); float w = (x == 1 ? df.x : 1.0 - df.x) * (y == 1 ? df.y : 1.0 - df.y); kk += w * smoothstep(0.5, 2.0, r); rc = max(rc, r); }
    if (rc > 0.5) {`).replace(E0, 'col = mix(col, acc / wsum, kk);'),
};
