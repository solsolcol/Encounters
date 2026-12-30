T='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/'; p=T+'src/main.js'; m=open(p,encoding='utf-8').read()
a=m.index("  /* its border: eaten in here, drawn back there, going on by itself */"); b=m.index("}`;\nconst sight = {",a)
m=m[:a]+"""  /* its border: eaten in here, drawn back there, going on by itself; and so wide a falling off that there is nowhere it begins (the first cut had one: a torn green edge on a lit wall) */
  float b = e + 0.34 * (vn(n * 0.8 + vec2(3.1, t * 0.10)) - 0.5) + 0.10 * (vn(n * 1.9 + vec2(-t * 0.15, 7.7)) - 0.5) + 0.035 * sin(t * 1.25) + 0.10 * beat;
  float g = mix(0.30, 1.0, smoothstep(0.02, 0.17, vL));      // (the darker the picture, the less of it)
  vec2 sp = clamp(p + sg * 0.20 * min(1.0, kP * (1.0 + 0.15 * beat)) * L * mm, lo, hi); vec3 Y = vec3(0.2126, 0.7152, 0.0722);
  vec3 was = textureLod(map, sp / res, 0.0).rgb, col = was;
  if (kC > 0.0) {
    float w = smoothstep(0.12 - 0.20 * kC, 1.35 - 0.25 * kC, b) * min(1.0, 0.35 + kC);
    if (w > 0.02) { float r = w * (4.0 + 13.0 * kC) * pr, a0 = h21(floor(p)) * 6.2831853; vec3 s = col; for (int i = 0; i < 10; i++) { float a = float(i) * 2.39996323 + a0, q = r * sqrt((float(i) + 0.5) / 10.0); s += textureLod(map, clamp(sp + vec2(cos(a), sin(a)) * q, lo, hi) / res, 0.0).rgb; } col = mix(col, min(col, s / 11.0), w); }      // (what is soft has lost its lights: nothing is spread over the dark beside them)
    col = mix(col, vec3(dot(col, Y)), min(1.0, 0.25 * kC + 0.80 * w)) * mix(vec3(1.0), cT, w * min(1.0, 0.55 + 0.6 * kC)) * (1.0 - 0.08 * kC - g * 0.18 * w * kC);
  }
  if (kR > 0.0) col *= mix(vec3(1.0), rT, smoothstep(0.15, 1.25, b) * min(1.0, 1.15 * kR)) * (1.0 - g * 0.35 * kR * smoothstep(0.4, 1.3, b));
  if (kP > 0.0) { float k = min(1.0, kP * (1.0 + 0.15 * beat)), a = smoothstep(0.18 - 0.15 * k, 1.45 - 0.25 * k, b); col = mix(col, vec3(dot(col, Y)), 0.5 * a) * (1.0 - g * min(1.0, 0.42 + 0.62 * k) * a); }
  gl_FragColor = vec4(min(col, vec3(max(was.r, max(was.g, was.b)))), 1.0);
"""+m[b:]
open(p,'w',encoding='utf-8').write(m)
p=T+'fixturetest.mjs'; s=open(p,encoding='utf-8').read(); a="lighter = own.now ? Math.max(...own.now.map((c, i) => Math.max(...c.map((v, k) => v - own.was[i][k])))) : 99;"; assert s.count(a)==1; s=s.replace(a,"lighter = own.now ? Math.max(...own.now.map((c, i) => lum(c) - lum(own.was[i]))) : 99;")
open(p,'w',encoding='utf-8').write(s); print('numbers laid')
