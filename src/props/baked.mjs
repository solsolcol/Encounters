/* baked.mjs · A PLACE THAT BRINGS ITS OWN LIGHT, `ctx.props.place` (29 Dec 2026, Chad's R320 to R333: "Still looks like a 2000s game"; "better to replace them with real models"): a set modelled from photographs (tools/stage/kit.py, a chapter's masters/up/<ch>/<set>/set.py),
   stood where the old one stood, lit by light that was followed once, by a machine with time for it, and kept in pictures: the sky's and what every wall and floor throws back (`light`, a page each), and how much of the sun each point sees (`shade`: one picture, a page a colour). Here the sun's own part is worked out fresh, by the relief of each surface,
   so a rib, a tile and a kerb stay crisp; dark glass gives back the street that stands before it. One plain paint, no lamp of the chapter's touches it: the same few programs however many lamps burn, and nothing for a phone to add up
     ctx.props.place(host, 'st_gmc', { light: ['st_gmca', ..] (the pages, in the order of the file's meshes a, b, c), shade: 'st_gmcs', env: 'st_gmcenv', sun: [x, y, z] toward it, warm: [r, g, b], gain, with: () => [the old things, laid aside once this stands], fog, then(group) })
       AN HOUR OF ITS OWN: `night`: the pages of a second light, worked out with the place's own lamps burning and no sky; then U.hour({ amb: [r, g, b] the day's soft light turned down and coloured, sun: 0..1, night: how much of the lamps, lamps: how bright they are drawn }) as the chapter's hour asks; a paint noted `night` (a lit window) is there only then
       INDOORS: `boxes`: [[low corner, high corner, where its surroundings were taken from], the second room's]: a polished floor gives back the lamps and the shopfronts from where they really are in that room (`env` then holds the two rooms' surroundings, one over the other)
       `film`: 1: the place's light becomes picture by the film curve Blender's pictures have (more or less: exposed longer or shorter), its lamps as bright as they are; `shine`: how many times brighter its surroundings are than their picture says (`env` taken dark, so that a lamp keeps its strength)
       `fire`: () => a lamp of the chapter's that burns before it (31 Dec 2026: the wall beside chapter 1's burner, red in his game when the fire leaps, stood grey: a place that brings its own light was touched by no lamp): that one lamp falls on it as on everything else there, as strong and as far as the chapter has it at that moment. A place that names none has the same programs as before
       `who`: how much of its light whoever stands there takes from it (0.62: the light layer's own shadow of the people near, who.mjs), where no sun draws them one
       `hours`: true: no second light, but the chapter's hour turns the one there is: U.hour({ amb: [r, g, b], sun }) lays the soft light and what is mirrored to that level and colour
     ctx.props.stood(group or mesh, { up, low, sun }) a thing of somebody else's standing in such a place: lit by the light of its spot (what comes from above, from below, how much sun), not by the chapter's lamps
   The file's paints say what they are in their own notes (`extras`): col, tex, nor, bump, glow, unlit, glass, cut */
import { WHO, WHO_HEAD } from '../place/who.mjs'; import { MIR, MIR_HEAD } from '../place/mirror.mjs'; import { AO } from '../place/ao.mjs';
const V0 = '#include <common>\n#ifdef B_BX\nvarying vec3 vLp;\nvarying vec3 vLn;\n#endif\nattribute float aOc;\nvarying float vOc;\nvarying vec3 vBn;\nvarying vec3 vBp;', V1 = `#include <project_vertex>
  { vec3 bn = normal; vec4 bp = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    bn = mat3( instanceMatrix ) * bn; bp = instanceMatrix * bp;
  #endif
  vBn = normalize( mat3( modelMatrix ) * bn ); vBp = ( modelMatrix * bp ).xyz; vOc = aOc;
  #ifdef B_BX
    vLp = transformed; vLn = normal;
  #endif
  }`;
const F0 = `#include <common>
varying float vOc; varying vec3 vBn; varying vec3 vBp; uniform vec3 uSd; uniform vec3 uSc; uniform float uTop; uniform vec4 uGl; uniform sampler2D uEnv; uniform vec3 uUp; uniform vec3 uLow; uniform float uVis;
#ifdef USE_LIGHTMAP
uniform sampler2D uSun; uniform vec3 uSel; uniform float uSi;
#endif
#ifdef B_NIGHT
uniform sampler2D uNit; uniform vec3 uAmb; uniform float uNk; uniform vec3 uNitK;
#endif
#ifdef B_TONE
uniform vec4 uTone;
#endif
#ifdef B_EVEN
uniform vec3 uEvS; uniform vec3 uEvG; uniform float uEvK;
#endif
#ifdef B_MIX
uniform mat3 uMw; uniform vec3 uMb[2];
#endif
#ifdef B_NOR
uniform sampler2D uNor; uniform float uBump;
#endif
#ifdef B_PB      /* (2 Jan 2027, Chad's R454: "There is no proper physical based rendering in our game") uRm: how rough, how much a metal, what it gives back looked at straight, how often its skin repeats; uEx: the surroundings' strength, one over their middle (the second room's last), rows of rooms; uSkin: relief and roughness */
uniform vec4 uRm; uniform vec4 uEx;
#ifdef B_SKIN
uniform sampler2D uSkin; uniform float uBump;
#endif
#ifdef B_ORM
uniform sampler2D uOrm;
#endif
#ifdef B_BX
varying vec3 vLp; varying vec3 vLn;
#endif
#ifdef B_CELL
uniform vec4 uCe;
vec3 pDice( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) ); q += dot( q, q.yxz + 33.33 ); return fract( ( q.xxy + q.yzz ) * q.zyx ); }
#endif
#ifdef B_MIR
` + MIR_HEAD + `
#endif
uniform samplerCube uRound;
#ifdef B_ROOMS
uniform samplerCube uRound2;
vec3 pRound( vec3 d, float lod, float room ) { return room > 0.5 ? textureLod( uRound2, d, lod ).rgb : textureLod( uRound, d, lod ).rgb; }
#else
vec3 pRound( vec3 d, float lod, float room ) { return textureLod( uRound, d, lod ).rgb; }
#endif
#ifdef B_BOX
vec3 pBoxed( vec3 p, vec3 q, vec3 b0, vec3 b1, vec3 be ) { vec3 t = ( mix( b0, b1, step( 0.0, q ) ) - p ) / ( q + 1e-5 ); return p + q * max( 0.0, min( t.x, min( t.y, t.z ) ) ) - be; }      /* (where the look meets the room's own walls, seen from where its picture was taken) */
#endif
#endif
#ifdef B_FIRE
uniform vec4 uFp; uniform vec4 uFc;
#endif
#ifdef B_GLINT
uniform vec4 uGp; uniform vec3 uGc; uniform vec3 uGs;
#endif
#ifdef B_HUSH
uniform vec4 uHs;
#endif
#ifdef B_DARK
uniform vec4 uDk; uniform float uDr; uniform vec3 uDc;
#endif
#ifdef B_BOX
uniform vec3 uB0[2]; uniform vec3 uB1[2]; uniform vec3 uBe[2]; uniform vec3 uBo; uniform float uBk;
#endif
#ifdef B_WHO
uniform float uWho;` + WHO_HEAD + `
#endif
vec2 bEq( vec3 d ) { return vec2( atan( d.z, d.x ) * 0.15915494 + 0.5, 0.5 - asin( clamp( d.y, -1.0, 1.0 ) ) * 0.31830989 ); }`;
/* THE FILM'S OWN CURVE (Chad's R340, 29 Dec 2026: "Blender still looks so much better than the actual game..."): how much light becomes how much picture. The engine's own (made for its lamps) burns a bright room to white; these places come with their true light, as a camera would meet it, so they are given the curve Blender's pictures are given:
   AgX with its medium-high contrast (config.ocio: the logarithm of the light, its contrast turned by 1.2 about middle grey, then the film's S), over the same numbers. One place may be exposed longer or shorter (`film`: 1 as it is) */
/* (2 Jan 2027: AND DRAWN INTO A PICTURE THAT IS SHOWN LATER: his spirit sight, whatever draws the world first and lays it on the screen after. There three gives a paint no curve, and none of the curve's own words: this one's would not compile, no check said so, and the whole of Grandmaster Pho's upstairs room was missing from his sight, the sky in its place. So its words come
   with it there, and what it gives is taken back through the engine's own curve (ACES at 1.42, src/main.js), so that the curve laid on the finished picture gives this place's light again, to the fourth digit) */
const BACK = `
#ifndef TONE_MAPPING
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3( vec3( 1.6605, - 0.1246, - 0.0182 ), vec3( - 0.5876, 1.1329, - 0.1006 ), vec3( - 0.0728, - 0.0083, 1.1187 ) );
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3( vec3( 0.6274, 0.0691, 0.0164 ), vec3( 0.3293, 0.9195, 0.0880 ), vec3( 0.0433, 0.0113, 0.8956 ) );
vec3 agxDefaultContrastApprox( vec3 x ) { vec3 x2 = x * x, x4 = x2 * x2; return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
vec3 pBack( vec3 y ) { y = clamp( mat3( 0.643038249, 0.059268690, 0.005961901, 0.311186752, 0.931436487, 0.063929016, 0.045775457, 0.009294916, 0.930118384 ) * y, 0.0, 0.9990 ); vec3 A = 1.0 - 0.983729 * y, B = 0.0245786 - 0.4329510 * y, C = - ( 0.000090537 + 0.238081 * y ), v = ( - B + sqrt( max( B * B - 4.0 * A * C, 0.0 ) ) ) / ( 2.0 * A );
  return max( mat3( 1.764740972, -0.147027852, -0.036336830, -0.675777678, 1.160251512, -0.162436437, -0.088963294, -0.013223660, 1.198773267 ) * v * ( 0.6 / 1.42 ), 0.0 ); }
#endif
`;
const FILM = BACK + `
uniform float uFilm;
vec3 pFilm( vec3 c ) { c = LINEAR_SRGB_TO_LINEAR_REC2020 * ( c * uFilm ); c = mat3( 0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859 ) * c;
  c = ( log2( max( c, 1e-10 ) ) + 2.473931 ) * 1.2 - 2.473931; c = agxDefaultContrastApprox( clamp( ( c + 12.47393 ) / 16.499999, 0.0, 1.0 ) );
  c = mat3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 ) * c; return clamp( LINEAR_REC2020_TO_LINEAR_SRGB * pow( max( c, 0.0 ), vec3( 2.2 ) ), 0.0, 1.0 ); }`;
/* (the last step to the screen, a 255th of white wide: a soft shade is never seen in steps; films have a grain of their own, and draw into a picture first) */
export const FINEST = '\n#ifdef TONE_MAPPING\n  gl_FragColor.rgb += ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) / 255.0;\n#endif\n';
const filmed = (f) => f.replace('#include <colorspace_fragment>', '#include <colorspace_fragment>' + FINEST).replace('void main() {', FILM + '\nvoid main() {').replace('#include <tonemapping_fragment>', '#ifdef TONE_MAPPING\n  gl_FragColor.rgb = pFilm( gl_FragColor.rgb );\n#else\n  gl_FragColor.rgb = pBack( pFilm( gl_FragColor.rgb ) );\n#endif');
/* his own even light, once a frame (index.mjs `frame`): what his hemispheres and ambient lamps send from above and from below, and a fifth of his unshadowed fills. Held against his curve (ACES at 1.42) and the film's: the same number shows the same small light in both, to a tenth */
/* WHILE HIS SIGHT IS OPEN THE SUN STANDS BACK (2 Jan 2027, Chad's R440, "What's with the black missing things"). What he sees then is a negative: the patch of sun on a floor, the brightest thing in a real room, is the blackest thing in it, and in Marcus's flat at first light half the picture was a black hole where he has his pale, even ground. The sun of a rebuilt place, and by half its lamps at night (the patch a lit room throws on its balcony), goes down to a quarter as his sight opens and comes back as it closes, never at a stroke */
export const SIGHT = { value: 1 };
export const EVEN = { s: null, g: null, L: [], n: 0, run: -1 };
export function evenFrame(THREE, scene, run) { if (!EVEN.s) { EVEN.s = { value: new THREE.Vector3() }; EVEN.g = { value: new THREE.Vector3() }; } if (EVEN.run !== run || !EVEN.L.length || EVEN.n++ > 900 || EVEN.L.some(o => !o.parent)) { EVEN.run = run; EVEN.n = 0; EVEN.L = []; scene.traverse(o => { if (o.isHemisphereLight || o.isAmbientLight || (o.isDirectionalLight && !o.castShadow)) EVEN.L.push(o); }); }
  const S = EVEN.s.value.set(0, 0, 0), G = EVEN.g.value.set(0, 0, 0); for (const o of EVEN.L) { let q = o, on = o.intensity > 0; while (q && on) { on = q.visible; q = q.parent; } if (!on) continue; const c = o.color, k = o.intensity * 0.31831 * (o.isDirectionalLight ? 0.2 : 1), d = o.isHemisphereLight ? o.groundColor : c; S.x += c.r * k; S.y += c.g * k; S.z += c.b * k; G.x += d.r * k; G.y += d.g * k; G.z += d.b * k; } }
const F1 = `vec3 outgoingLight;
  { vec3 N = normalize( vBn ); 
  #ifdef B_TWO
    N *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  vec3 V = normalize( cameraPosition - vBp );
  #ifdef B_NOR
    vec3 q0 = dFdx( vBp ), q1 = dFdy( vBp ); vec2 s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv ); vec3 p1 = cross( q1, N ), p0 = cross( N, q0 ); vec3 T = p1 * s0.x + p0 * s1.x, B = p1 * s0.y + p0 * s1.y; float dt = max( dot( T, T ), dot( B, B ) ), k = dt == 0.0 ? 0.0 : inversesqrt( dt );
    vec3 nm = texture2D( uNor, vMapUv ).xyz * 2.0 - 1.0; nm.xy *= uBump; nm.y = -nm.y; N = normalize( T * ( nm.x * k ) + B * ( nm.y * k ) + N * nm.z );
  #endif
  #ifdef B_PB
    vec3 Ng = N; float ro = uRm.x, me = uRm.y, tn = 1.0;
    #ifdef B_ORM      /* (a borrowed model's own two pictures of it) */
      { vec3 om = texture2D( uOrm, vMapUv ).xyz; ro *= om.y; me *= om.z; }
    #endif
    #if defined( B_SKIN ) || defined( B_CELL )
      #ifdef B_BX
        vec3 an = abs( vLn ); vec2 su = ( an.y > 0.7 ? vLp.xz : an.x > an.z ? vLp.zy : vLp.xy ) * uRm.w;
      #else
        vec2 su = vMapUv * uRm.w;
      #endif
      vec3 e0 = dFdx( vBp ), e1 = dFdy( vBp ); vec2 t0 = dFdx( su ), t1 = dFdy( su ); vec3 c1 = cross( e1, N ), c0 = cross( N, e0 ); vec3 Tu = c1 * t0.x + c0 * t1.x, Tv = c1 * t0.y + c0 * t1.y; float td = max( dot( Tu, Tu ), dot( Tv, Tv ) ), tk = td == 0.0 ? 0.0 : inversesqrt( td ); vec2 ln = vec2( 0.0 );
      #ifdef B_SKIN
        vec3 sk = texture2D( uSkin, su ).xyz; ln = ( sk.xy * 2.0 - 1.0 ) * vec2( uBump, - uBump );
        #if ! defined( B_ORM ) && ! defined( B_NOR9 )
          ro *= sk.z * 2.0;
        #endif
      #endif
      #ifdef B_CELL      /* (no two tiles lie quite alike: each leans a hair its own way, is a shade lighter or darker, a little more or less worn) */
        vec2 cu = vMapUv * uCe.xy; vec3 dc = pDice( floor( cu + 1e-3 ) + 17.0 ); vec2 cw = fwidth( cu ); float cf = clamp( 1.5 - max( cw.x, cw.y ) * 7.0, 0.0, 1.0 ); ln += ( dc.xy - 0.5 ) * uCe.z * 2.0 * cf; tn = 1.0 + ( dc.z - 0.5 ) * uCe.w * cf;      /* (where a tile is a few points wide it is the floor again: nothing crawls as he walks) */ ro *= 0.86 + 0.28 * fract( dc.z * 7.31 );
      #endif
      N = normalize( ( Tu * ln.x + Tv * ln.y ) * tk + N * sqrt( max( 0.1, 1.0 - dot( ln, ln ) ) ) );
    #endif
    ro = clamp( ro, 0.045, 1.0 );
    #ifndef B_DULL
    { vec3 w0 = dFdx( N ), w1 = dFdy( N ); float r4 = ro * ro; r4 *= r4; ro = sqrt( sqrt( min( 1.0, r4 + min( 0.18, 0.5 * ( dot( w0, w0 ) + dot( w1, w1 ) ) ) ) ) ); }      /* (a relief too fine for the picture's points is a rougher surface, not a glitter) */
    #endif
    diffuseColor.rgb *= tn; float nv = clamp( dot( N, V ), 0.0, 1.0 ); vec3 F0 = mix( vec3( uRm.z ), diffuseColor.rgb, me ), al = diffuseColor.rgb * ( 1.0 - me );
    #ifdef B_DULL      /* (plaster, concrete, cloth: a breath of it, more at a slant) */
    float fv = 1.0 - nv; vec3 sp = vec3( uRm.z * 0.55 + 0.016 * fv * fv * fv );
    #else
    vec4 rk = ro * vec4( -1.0, -0.0275, -0.572, 0.022 ) + vec4( 1.0, 0.0425, 1.04, -0.04 ); float a4 = min( rk.x * rk.x, exp2( -9.28 * nv ) ) * rk.x + rk.y; vec2 ab = vec2( -1.04, 1.04 ) * a4 + rk.zw; vec3 sp = F0 * ab.x + ab.y;      /* (how much of what is round it a surface gives back, by its slant and its roughness, and no more than comes to it: what goes there is taken from what lies on it) */
    #endif
  #endif
  #ifdef USE_LIGHTMAP
    vec3 ind = lightMapTexel.rgb * uTop;
  #ifdef B_MIX
    vec3 mx = texture2D( uSun, vLightMapUv ).rgb; ind *= uMw * ( mx * mx ); float vis = 0.0;
  #else
    float vis = dot( texture2D( uSun, vLightMapUv ).rgb, uSel ) * uSi;
  #endif
  #ifdef B_NIGHT
    ind = ind * uAmb + texture2D( uNit, vLightMapUv ).rgb * ( uNk * uNitK * ( 0.3 + 0.7 * uSi ) );
  #endif
  #ifdef B_TONE
    ind *= uTone.rgb;
  #endif
  #else
    vec3 ind = mix( uLow, uUp, N.y * 0.5 + 0.5 ); float vis = uVis;
  #endif
  #ifdef B_EVEN      /* NO CORNER FALLS BELOW HIS OWN EVEN LIGHT (2 Jan 2027, Chad's R440: "What's with the black missing things"): each scene of his has a light that comes from everywhere (its hemisphere, its ambient), which a worked-out light knows nothing of: where no lamp reached, a desk's side, a shut mall's floor, a room at night was black where he had a dark one could see into. So much of that light (even) lies under every modelled place, in his own colour and at his own hour, and the two are joined softly: what is lit is as it was */
    { vec3 ev = mix( uEvG, uEvS, N.y * 0.5 + 0.5 ) * uEvK; ind = sqrt( ind * ind + ev * ev ); }
  #endif
  #ifdef B_WHO
    ind *= mix( 1.0, plWho( vBp, N ), uWho );
  #endif
  ind *= 1.0 - 0.92 * vOc; vis *= 1.0 - 0.42 * vOc;      /* (a borrowed model's own shade: src/place/ao.mjs) */
  float nl = max( dot( N, uSd ), 0.0 );
  #ifdef B_PB
    outgoingLight = al * ( 1.0 - sp ) * ( ind + uSc * ( nl * vis ) ); { vec3 back = ind;
    #ifndef B_DULL      /* (past a certain roughness what comes back is what lies there: the worked-out light itself, and no picture is asked) */
      float sh = 1.0 - smoothstep( 0.62, 0.86, ro );
      if ( sh > 0.0 ) { vec3 R = reflect( - V, N ); float lod = 7.0 * ro * ( 0.38 + 0.62 * ro ), rw = 0.0, hz = clamp( 1.0 + 1.6 * dot( R, Ng ), 0.0, 1.0 ); vec3 hour = vec3( 1.0 ), got = vec3( 0.0 );
        #ifdef B_BOX
          vec3 lp = vBp - uBo; vec3 b0 = uB0[0], b1 = uB1[0], be = uBe[0]; if ( all( greaterThan( lp, uB0[1] ) ) && all( lessThan( lp, uB1[1] ) ) ) { b0 = uB0[1]; b1 = uB1[1]; be = uBe[1]; rw = 1.0; }
          #ifdef B_LONG      /* (a polished floor is a hair uneven every way: seen low, a lamp in it is drawn out toward him: three looks along that line) */
            vec3 S = V - N * dot( N, V ); S *= ( 0.5 * ro * ro + 0.006 ) / max( 1e-3, length( S ) );
            got = 0.5 * pRound( pBoxed( lp, R, b0, b1, be ), lod, rw ) + 0.25 * ( pRound( pBoxed( lp, reflect( - V, normalize( N + S ) ), b0, b1, be ), lod, rw ) + pRound( pBoxed( lp, reflect( - V, normalize( N - S ) ), b0, b1, be ), lod, rw ) );
          #else
            got = pRound( pBoxed( lp, R, b0, b1, be ), lod, rw );
          #endif
          #ifdef B_MIX
            hour = rw > 0.0 ? uMb[1] : uMb[0];
          #endif
        #else
          got = pRound( R, lod, 0.0 );
        #endif
        #ifdef B_NIGHT
          hour *= uAmb + uNk * uNitK * 0.5;
        #endif
        #ifdef B_TONE
          hour *= uTone.rgb;
        #endif
        float lum = dot( ind, vec3( 0.2126, 0.7152, 0.0722 ) ), q = lum * ( rw > 0.0 ? uEx.w : uEx.y ) / max( 1e-4, dot( hour, vec3( 0.2126, 0.7152, 0.0722 ) ) ); got *= hour * ( uEx.x * hz * hz * mix( min( 1.0, 0.04 + q * 1.5 ), min( 1.3, q ), smoothstep( 0.12, 0.5, ro ) ) );      /* (a dark corner gives back little of a bright room: how light the spot is, against the middle of what was seen from there) */
        #ifdef B_MIR      /* (whoever stands on it stands in it: their own colours, in the light that lies here) */
          { vec4 hm = plMirror( vBp, N.xz - Ng.xz, ro ); got = mix( got, hm.rgb * ind, hm.a ); }
        #endif
        back = mix( ind, got, sh ); }
    #endif
    #ifdef B_PANE      /* (glass: what is behind it comes through as it did; what it gives back of the room is there whole, a lamp in it as white as a lamp, however thin the pane) */
      { vec3 gl = back * sp * uGl.z; float ga = diffuseColor.a, gw = clamp( ga + sp.g * 1.4 + 0.5 * dot( gl, vec3( 0.2126, 0.7152, 0.0722 ) ), 0.0, 1.0 ); outgoingLight = ( outgoingLight * 0.6 * ga + gl ) / max( gw, 1e-3 ); diffuseColor.a = gw; }
    #else
    outgoingLight += back * sp * ( 1.0 - 0.85 * vOc );
    #endif
    #ifdef B_GLINT
      { vec3 R = reflect( - V, N ), gv = uGp.xyz - vBp; float gd = max( length( gv.xz ), 1e-3 ), up = smoothstep( 0.5, 0.95, N.y ), rl = max( length( R.xz ), 1e-3 ), oc = clamp( dot( ind, vec3( 0.7 ) ), 0.0, 1.0 ), fr = 0.04 + 0.96 * pow( 1.0 - nv, 5.0 ); vec2 gh = gv.xz / gd, rh = R.xz / rl; float ax = gh.x * rh.y - gh.y * rh.x, ay = atan( R.y, rl ) - atan( gv.y, gd );
        outgoingLight += uGc * ( uGp.w * up * oc * ( 0.35 + fr * 5.0 ) * step( 0.0, dot( gh, rh ) ) * exp( - ax * ax / ( uGs.x * uGs.x ) - ay * ay / ( uGs.y * uGs.y ) ) * smoothstep( uGs.z, uGs.z * 2.4, gd ) ); }
    #endif
    #ifdef B_SUNNY
      { vec3 hv = normalize( uSd + V ); float rs = max( ro, 0.13 ), a2 = rs * rs * rs * rs, nh = max( dot( N, hv ), 0.0 ), lh = max( dot( uSd, hv ), 0.0 ), dd = ( nh * a2 - nh ) * nh + 1.0; outgoingLight += uSc * ( nl * vis * smoothstep( 0.95, 0.55, ro ) ) * ( F0 + ( 1.0 - F0 ) * pow( 1.0 - lh, 5.0 ) ) * min( 14.0, a2 / ( 4.0 * dd * dd * max( 0.1, lh * lh ) * ( rs + 0.5 ) ) ); }
    #endif
    }
  #else
    outgoingLight = diffuseColor.rgb * ( ind + uSc * ( nl * vis ) );
  #endif
  #ifdef B_FIRE
    if ( uFc.x + uFc.y + uFc.z > 0.0 ) { vec3 fv = uFp.xyz - vBp; float fd = max( length( fv ), 1e-3 ), fa = 1.0 / max( pow( fd, uFc.w ), 0.01 ); if ( uFp.w > 0.0 ) fa *= pow2( clamp( 1.0 - pow4( fd / uFp.w ), 0.0, 1.0 ) ); outgoingLight += diffuseColor.rgb * uFc.rgb * ( fa * max( dot( N, fv / fd ), 0.0 ) * RECIPROCAL_PI ); }
  #endif
  #ifdef B_SHINE
    vec3 R = reflect( -V, N ); float fr = uGl.x + ( 1.0 - uGl.x ) * pow( 1.0 - clamp( dot( N, V ), 0.0, 1.0 ), 5.0 ), oc = clamp( dot( ind, vec3( 0.7 ) ) + vis * 0.6, 0.0, 1.0 );
  #ifdef B_PANE
    oc = 1.0; diffuseColor.a = clamp( diffuseColor.a + fr * 1.4, 0.0, 1.0 ); outgoingLight *= 0.6;
  #endif
  #ifdef B_BOX
    vec3 lp = vBp - uBo; vec3 b0 = uB0[0], b1 = uB1[0], be = uBe[0]; float rw = 0.0;
    if ( all( greaterThan( lp, uB0[1] ) ) && all( lessThan( lp, uB1[1] ) ) ) { b0 = uB0[1]; b1 = uB1[1]; be = uBe[1]; rw = 0.5; }
    vec3 back = vec3( 0.0 ), S = V - N * dot( N, V ); S /= max( 1e-3, length( S ) ); float wt = 0.0;
    for ( int i = 0; i < B_BOX; i ++ ) { float d = float( i ) - float( B_BOX / 2 ); d = sign( d ) * ( abs( d ) * 0.011 + d * d * 0.0042 ); float w = 1.0 / ( 1.0 + d * d * 700.0 ); w *= w * ( 1.0 + abs( d ) * 30.0 ); vec3 Q = reflect( -V, normalize( N + S * d ) );      /* (a polished floor is a hair uneven every way: seen low, a lamp in it is drawn out toward him: nine looks along that line) */
      vec3 iv = 1.0 / ( Q + vec3( 1e-5 ) ), fa = max( ( b1 - lp ) * iv, ( b0 - lp ) * iv ); vec2 eu = bEq( normalize( lp + Q * max( 0.0, min( fa.x, min( fa.y, fa.z ) ) ) - be ) );
      back += w * textureLod( uEnv, vec2( eu.x, clamp( eu.y, 0.012, 0.988 ) * 0.5 + rw ), uGl.y + float( B_BOX > 1 ) * 2.1 + abs( d ) * 16.0 ).rgb; wt += w; }
    back *= uBk / wt;
  #ifdef B_MIX
    back *= rw > 0.0 ? uMb[1] : uMb[0];
  #endif
  #else
    vec3 back = textureLod( uEnv, bEq( R ), uGl.y ).rgb;
  #endif
  #ifdef B_NIGHT
    back *= uAmb;
  #endif
  #ifdef B_TONE
    back *= uTone.rgb * uTone.a;
  #endif
    outgoingLight += back * ( fr * uGl.z * oc ) + uSc * ( vis * fr * pow( max( dot( R, uSd ), 0.0 ), uGl.w ) * uGl.w * 0.02 );
  #ifdef B_GLINT      /* (a fire seen in a polished floor: drawn out long toward whoever looks, as a flame is in old tiles; not from where the drum stands before it) */
    { vec3 gv = uGp.xyz - vBp; float gd = max( length( gv.xz ), 1e-3 ), up = smoothstep( 0.5, 0.95, N.y ), rl = max( length( R.xz ), 1e-3 ); vec2 gh = gv.xz / gd, rh = R.xz / rl; float ax = gh.x * rh.y - gh.y * rh.x, ay = atan( R.y, rl ) - atan( gv.y, gd );
      outgoingLight += uGc * ( uGp.w * up * oc * ( 0.35 + fr * 5.0 ) * step( 0.0, dot( gh, rh ) ) * exp( - ax * ax / ( uGs.x * uGs.x ) - ay * ay / ( uGs.y * uGs.y ) ) * smoothstep( uGs.z, uGs.z * 2.4, gd ) ); }
  #endif
  #endif
  #ifdef B_HUSH      /* (2 Jan 2027, R360: with a room's ceiling lamps off its upper walls and its ceiling stood twelve times brighter than his, by what its lit cases throw up) */
    outgoingLight *= mix( 1.0, uHs.z, smoothstep( uHs.x, uHs.y, vBp.y ) );
  #endif
  #ifdef B_DARK      /* (a place remembered: it goes out into the dark round it) */
    outgoingLight = mix( outgoingLight, uDc, smoothstep( uDk.w, uDr, distance( vBp, uDk.xyz ) ) );
  #endif
  }`;
export function bakedOf(THREE, { pic, load, has, keep, live, told, aside, dice, gl, cells = null }) {
  const _c = new THREE.Color(); const pics = new Map(), white = () => { const t = keep(new THREE.DataTexture(new Uint8Array([128, 140, 150, 255]), 1, 1)); t.needsUpdate = true; return t; }; let WH = null; const plainPic = () => WH || (WH = white()); let SK0 = null; const plainSkin = () => SK0 || (SK0 = (() => { const t = keep(new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1)); t.needsUpdate = true; return t; })());
  const tex = (k, how = {}) => { const id = k + (how.data ? '#' : ''); if (!pics.has(id)) pics.set(id, !has(k) ? Promise.resolve(null) : pic(k).then(dice((t) => { if (!live() || !t) return null; t = t.clone(); keep(t); t.flipY = false; t.wrapS = t.wrapT = how.edge ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.colorSpace = how.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; if (how.flat) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } else t.anisotropy = how.an || 4; t.needsUpdate = true; return t; }))); return pics.get(id); };
  /* THE SURROUNDINGS AS STRONG AS THEY ARE (2 Jan 2027, Chad's R454; made by tools/stage/kit.py `surround`): the logarithm of the light, fifteen stops in a byte, eight of them from sharp to as soft as a wall gives back, each half the size of the one before: taken into the card's own short numbers for strong light (nine bits a colour, one exponent), four bytes a point, every size given as it was worked out */
  const round = (k) => { const id = '~' + k; if (!pics.has(id)) pics.set(id, !has(k) ? Promise.resolve(null) : pic(k).then(dice((t) => { if (!live() || !t || !t.image) return null; const im = t.image, w = im.width, h = im.height, Z = w / 6, band = Z * 1.5, rows = Math.round(h / band), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const D = g.getImageData(0, 0, w, h).data, val = new Float32Array(256), ex = new Uint8Array(256), one = new Float32Array(32); for (let i = 0; i < 32; i++) one[i] = Math.pow(2, 24 - i);
      for (let i = 1; i < 256; i++) { val[i] = Math.pow(2, i / 255 * 15 - 9); let e = Math.floor(Math.log2(val[i])) + 16; if (Math.round(val[i] * one[e]) > 511) e++; ex[i] = e; }
      const side = (x, y, z) => { const A = new Uint32Array(z * z); for (let j = 0, o = 0; j < z; j++) { let i = ((y + j) * w + x) * 4; for (let n = 0; n < z; n++, i += 4, o++) { const r = D[i], gr = D[i + 1], bl = D[i + 2], e = ex[Math.max(r, gr, bl)], m = one[e]; A[o] = ((e << 27) | (Math.round(val[bl] * m) << 18) | (Math.round(val[gr] * m) << 9) | Math.round(val[r] * m)) >>> 0; } } return new THREE.DataTexture(A, z, z, THREE.RGBFormat, THREE.UnsignedInt5999Type); }, L = [];
      for (let r = 0; r < rows; r++) { const six = (x, y, z) => [0, 1, 2, 3, 4, 5].map(f => side(x + f * z, y, z)), T = keep(new THREE.CubeTexture(six(0, r * band, Z), THREE.CubeReflectionMapping, THREE.ClampToEdgeWrapping, THREE.ClampToEdgeWrapping, THREE.LinearFilter, THREE.LinearMipmapLinearFilter, THREE.RGBFormat, THREE.UnsignedInt5999Type, 1, THREE.NoColorSpace)); T.generateMipmaps = false; let x = 0, mid = 0; T.mipmaps = []; for (let q = 1; (Z >> q) >= 1; q++) { const z = Z >> q; T.mipmaps.push({ image: six(x, r * band + Z, z) }); if (z === 1) for (let f = 0; f < 6; f++) { const i = ((r * band + Z) * w + x + f) * 4; mid += (val[D[i]] * 0.2126 + val[D[i + 1]] * 0.7152 + val[D[i + 2]] * 0.0722) / 6; } x += z * 6; } T.needsUpdate = true; T.userData = { mid }; L.push(T); } c.width = c.height = 0; return L; })).catch(e => { console.warn('props: surroundings ' + k, e); return null; })); return pics.get(id); };
  let CB0 = null; const plainCube = () => CB0 || (CB0 = (() => { const A = () => new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1), t = keep(new THREE.CubeTexture([0, 1, 2, 3, 4, 5].map(A))); t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })());
  /* the one paint. e: what the file says of it; L: its light's picture, or null for a thing lit by its spot */
  function paintOf(e, L, U, name, page = 0) {
    const m = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(...(e.col || [1, 1, 1])) })); m.name = 'place:' + name; m.userData.fromFile = 1; m.userData.placeOff = 1; if (U.paints && U.paints[name] != null) { const k = U.paints[name]; m.color.r *= k.length ? k[0] : k; m.color.g *= k.length ? k[1] : k; m.color.b *= k.length ? k[2] : k; }      /* (2 Jan 2027, R360: ONE WALL AT HIS LEVEL: `paints: { walln: 0.16 }`. His rooms held each wall at a strength of its own, a dark one behind the telephone, a pale floor: a place that one worked-out light lies on evenly is brought to it paint by paint, by the chapter that says so) */ if (e.vc) m.vertexColors = true;      /* (many plain paints in one drawing, each point with its own colour: tools/stage/pack.mjs MERGE) */ if (U.fog === false) m.fog = false;
    if (U.film && e.unlit) { m.onBeforeCompile = (s) => { s.uniforms.uFilm = U.film; s.fragmentShader = filmed(s.fragmentShader); }; m.customProgramCacheKey = () => 'baked-film'; } const lum = (U.film && e.lamp) || e.glow || 1;
    if (e.unlit) { m.userData.full = m.color.clone().multiplyScalar(lum); m.userData.night = e.night ? 1 : 0; if (e.lg) m.userData.lg = e.lg; U.lit.push(m); m.color.multiplyScalar(lum * U.lamp); m.userData.of = U; if (e.tex) { m.userData.wants = 1; m.visible = false; tex(e.tex, { an: 8 }).then(t => { if (t) { m.map = t; m.visible = !(m.userData.day && m.userData.night); m.needsUpdate = true; } }); } return m; }      /* (a lit window's picture lands when it lands: what the hour said before it came is kept in `day`, or the evening's windows stood lit all afternoon on every phone, 2 Jan 2027: tools/place/nightwin.mjs) */
    const u = { uSd: U.sd, uSc: U.sc, uTop: U.top, uEnv: U.env, uGl: { value: new THREE.Vector4(e.f0 == null ? 0.04 : e.f0, e.lod == null ? 3 : e.lod, e.env == null ? 1 : e.env, e.pow || 40) }, uUp: U.up, uLow: U.low, uVis: U.vis, uNor: { value: plainPic() }, uBump: { value: e.bump == null ? 1 : e.bump } };
    const pb = !!(e.pb && U.round); if (pb) { u.uRound = U.round.pic; u.uRound2 = U.round.pic2; u.uEx = U.round.ex; u.uRm = { value: new THREE.Vector4(e.pb[0], e.pb[1], e.f0 == null || e.f0 > 0.2 ? 0.04 : e.f0, e.su || 1) }; if (e.sf) { u.uSkin = { value: plainSkin() }; u.uBump = { value: e.bk == null ? 1 : e.bk }; } if (e.ce) u.uCe = { value: new THREE.Vector4(...e.ce) }; if (e.nmap) { u.uSkin = { value: e.nmap }; u.uBump = { value: e.bk == null ? 1 : e.bk }; } if (e.orm) u.uOrm = { value: e.orm }; }
    if (e.glow) m.color.multiplyScalar(1 + e.glow);
    if (L && U.nit) { m.userData.nit = 1; u.uNit = { value: U.nit[Math.min(page, U.nit.length - 1)] }; u.uAmb = U.amb; u.uNk = U.nk; u.uNitK = { value: new THREE.Vector3(...U.nitT).multiplyScalar(U.nitK ? U.nitK[Math.min(page, U.nitK.length - 1)] : 1) }; } if (L) { m.lightMap = L; m.lightMap.channel = 1; u.uSi = SIGHT; u.uSun = U.sun; u.uSel = { value: new THREE.Vector3(+(page % 3 === 0), +(page % 3 === 1), +(page % 3 === 2)) }; }
    m.defines = {}; if (U.even.value > 0) { m.defines.B_EVEN = 1; u.uEvS = EVEN.s; u.uEvG = EVEN.g; u.uEvK = U.even; } if (U.who && WHO.plWt && L) { m.defines.B_WHO = 1; u.uWho = { value: U.who }; u.plWt = WHO.plWt; u.plWr = WHO.plWr; u.plWk = WHO.plWk; u.plWv = WHO.plWv; u.plWn = WHO.plWn; } if (m.userData.nit) m.defines.B_NIGHT = 1; if (U.fire && L) { m.defines.B_FIRE = 1; u.uFp = U.fire.p; u.uFc = U.fire.c; } if (pb) { const D = m.defines; D.B_PB = 1; if (e.sf || (e.nmap && e.map)) D.B_SKIN = 1; if (e.orm && e.map) D.B_ORM = 1; else if (e.nmap && e.map) D.B_NOR9 = 1; if (e.bx) D.B_BX = 1; if (e.ce && e.tex) D.B_CELL = 1; if (e.pb[0] > 0.74 && !(e.pb[1] > 0)) D.B_DULL = 1; if (U.sunny) D.B_SUNNY = 1; if (e.ce && e.pb[0] < 0.36) D.B_LONG = 1; if (U.round.two) D.B_ROOMS = 1; if (e.pb[0] < 0.36 && MIR.plMt && L && (e.ce || /floor|terr|tile|gran|marb/.test(name))) { D.B_MIR = 1; for (const k of ['plMt', 'plMm', 'plMk', 'plMf']) u[k] = MIR[k]; m.userData.mir = 1; } } else { if (e.nor) m.defines.B_NOR = 1; if (e.shine) m.defines.B_SHINE = 1; } if (U.glint && e.shine && !e.pane && L) { m.defines.B_GLINT = 1; u.uGp = U.glint.p; u.uGc = U.glint.c; u.uGs = U.glint.s; } if (U.tone && L) { m.defines.B_TONE = 1; u.uTone = U.tone; } if (U.mix && L) { m.defines.B_MIX = 1; u.uSun = { value: U.mix.pic[Math.min(page, U.mix.pic.length - 1)] }; u.uMw = U.mix.w[Math.min(page, U.mix.w.length - 1)]; u.uMb = U.mix.back; } if (U.hush && U.hush.of.includes(name)) { m.defines.B_HUSH = 1; u.uHs = U.hush; } if (U.dark) { m.defines.B_DARK = 1; u.uDk = U.dark.k; u.uDr = U.dark.r; u.uDc = U.dark.c; } if (e.two) { m.side = THREE.DoubleSide; m.defines.B_TWO = 1; } if (e.cut) { m.alphaTest = 0.34; } if (U.box) { m.defines.B_BOX = e.lod < 2 && !e.pane ? 9 : 1; u.uBk = { value: U.box.k }; u.uB0 = U.box.b0; u.uB1 = U.box.b1; u.uBe = U.box.eye; u.uBo = U.box.at; } if (e.pane) { m.transparent = true; m.opacity = e.pane; m.depthWrite = false; m.defines.B_PANE = 1; }
    if (e.map) m.map = e.map; else if (e.tex) { const t0 = plainPic(); m.map = t0; tex(e.tex, { an: e.an || 4 }).then(t => { if (t) m.map = t; }); } if (pb && e.sf) tex(e.sf, { data: 1, an: e.an || (e.ce ? 8 : 4) }).then(t => { if (t) u.uSkin.value = t; }); else if (e.nor && !pb) tex(e.nor, { data: 1 }).then(t => { if (t) u.uNor.value = t; });
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', V0).replace('#include <project_vertex>', V1); s.fragmentShader = s.fragmentShader.replace('#include <common>', F0).replace('vec3 outgoingLight = reflectedLight.indirectDiffuse;', F1); if (U.film) { s.uniforms.uFilm = U.film; s.fragmentShader = filmed(s.fragmentShader); } }; m.customProgramCacheKey = () => 'baked2' + (U.film ? 'f' : '') + Object.entries(m.defines).join(); return m; }
  if (!EVEN.s) { EVEN.s = { value: new THREE.Vector3() }; EVEN.g = { value: new THREE.Vector3() }; }
  const light = (how) => { if (how.boxes && how.boxes.length === 1) how = { ...how, boxes: [how.boxes[0], how.boxes[0]] };      /* (the paint asks for two rooms to mirror: a place of one room gives it twice: with one only, none of it was drawn, 2 Jan 2027) */
    const d = new THREE.Vector3(...(how.sun || [0, 1, 0])).normalize(), g = how.gain || 1, w = how.warm || [1, 0.93, 0.82], U = { sd: { value: d }, sc: { value: new THREE.Vector3(...w).multiplyScalar((how.power || 1.46) * g) }, top: { value: (how.top || 1.7) * g }, env: { value: plainPic() }, up: { value: new THREE.Vector3(0.5, 0.55, 0.62).multiplyScalar(g) }, low: { value: new THREE.Vector3(0.3, 0.28, 0.26).multiplyScalar(g) }, vis: { value: 1 }, /* hush: { of: [its paints], from, to }: those surfaces go down with the height, from so high to so high (metres of the world), to U.hush.value.z of themselves: what a room does whose ceiling lamps are off; its keeper turns it (1: nothing is changed) */ hush: how.hush ? { of: how.hush.of, value: new THREE.Vector4(how.hush.from, how.hush.to, 1, 0) } : null, lamp: how.lamp || 1, fog: how.fog, who: how.who || 0, paints: how.paints || null, even: { value: how.even == null ? 0.55 : how.even }, box: how.boxes ? { b0: { value: how.boxes.map(b => new THREE.Vector3(...b[0])) }, b1: { value: how.boxes.map(b => new THREE.Vector3(...b[1])) }, eye: { value: how.boxes.map(b => new THREE.Vector3(...b[2])) }, at: { value: new THREE.Vector3() }, k: how.shine || 1 } : null, film: how.film ? { value: how.film } : null, /* tone: [r, g, b, mirrors]: a place lit by one kind of lamp, its worked-out light laid to the level and the warmth he had there (1 Jan 2027, R360): three numbers it is multiplied by, and how much of them what a polished thing gives back takes (a third) */ tone: how.hours ? { value: new THREE.Vector4(1, 1, 1, 1) } : how.tone ? { value: new THREE.Vector4(how.tone[0], how.tone[1], how.tone[2], how.tone[3] == null ? 0.33 : how.tone[3]) } : null, fire: how.fire ? { of: how.fire, p: { value: new THREE.Vector4(0, -99, 0, 1) }, c: { value: new THREE.Vector4(0, 0, 0, 2) } } : null, lit: [], amb: { value: new THREE.Vector3(1, 1, 1) }, nk: { value: 0 }, nitK: Array.isArray(how.nightTop) ? how.nightTop : null, /* glint: { at, col, wide, tall, from }: a fire seen in the floor, as strong as U.glint.p.value.w; dark: { at, from, to, col }: the place goes out into the dark, at so many metres (both in the world's metres) */ nitT: how.nightTint || [1, 1, 1], glint: how.glint ? { p: { value: new THREE.Vector4(...how.glint.at, 0) }, c: { value: new THREE.Vector3(...(how.glint.col || [1, 0.34, 0.06])) }, s: { value: new THREE.Vector3(how.glint.wide || 0.13, how.glint.tall || 0.5, how.glint.from || 0.9) } } : null, dark: how.dark ? { k: { value: new THREE.Vector4(...how.dark.at, how.dark.from) }, r: { value: how.dark.to }, c: { value: (() => { const c = new THREE.Color(how.dark.col || 0x000000); return new THREE.Vector3(c.r, c.g, c.b); })() } } : null };      /* (a night whose sheets were kept at levels of their own, one a page: a deck in the dark and what lies at the fire's foot) */ { const s0 = U.sc.value.clone(); U.hour = ({ amb = [1, 1, 1], sun = 1, night = 0, lamps = 1 } = {}) => { U.amb.value.set(...amb); if (how.hours && U.tone) U.tone.value.set(amb[0], amb[1], amb[2], 1); /* (`hours`: a place with no night sheets of its own whose hour turns all the same: 2 Jan 2027, the yard and the flat stood at one level whatever the hour) */ U.sc.value.copy(s0).multiplyScalar(sun); U.nk.value = night * (Array.isArray(how.nightTop) ? 1 : how.nightTop || 1); for (const m of U.lit) { m.color.copy(m.userData.full).multiplyScalar(lamps); if (m.userData.night) { m.userData.day = !(night > 0); m.visible = night > 0 && !(m.userData.wants && !m.map); } } }; } if (how.env && (how.pb === false || !has(how.env + 'x'))) tex(how.env, { an: 1 }).then(t => { if (t) U.env.value = t; }); if (how.env && how.pb !== false && has(how.env + 'x')) { U.round = { two: !!(how.boxes && how.boxes.length > 1 && how.boxes[0] !== how.boxes[1]), pic: { value: plainCube() }, pic2: { value: plainCube() }, ex: { value: new THREE.Vector4(0, 1, 1, 1) } }; U.sunny = (how.power == null ? 1.46 : how.power) * g > 0.01; round(how.env + 'x').then(L => { if (!L) return; const [a, b = a] = L; U.round.pic.value = a; U.round.pic2.value = b; U.round.ex.value.set(g * (how.back == null ? 1 : how.back), 1 / Math.max(1e-3, a.userData.mid * g), L.length, 1 / Math.max(1e-3, b.userData.mid * g)); }); } return U; };
  /* the whole place */
  function place(host, key, how = {}) { if (!has(key)) return null; const U = light(how), P = [].concat(how.light || []); if (!told.lights) Object.defineProperty(told, 'lights', { value: new Map(), enumerable: false }); told.lights.set(key, U);      /* (tools/place/see.mjs TUNE=: a place's light turned while it is looked at) */ const NP = [].concat(how.night || []), XP = [].concat(how.mix || []);      /* mix: THE PARTS OF SEVERAL LAMPS (1 Jan 2027, his own shop: its cases, its ceiling, the mall by day, the corridor at night): a picture a page beside its light, each colour one lamp's part of it; U.lamps({ pages: [[[r, g, b] of the first, the second, the third], .. a page], back: [the shop's mirrors, the corridor's], lit: { led: 1, .. } }) turns each up and down */
    if (XP.length) { U.mix = { pic: [], w: XP.map(() => ({ value: new THREE.Matrix3() })), back: { value: [new THREE.Vector3(1, 1, 1), new THREE.Vector3(1, 1, 1)] } }; U.lamps = ({ pages, back, lit }) => { pages.forEach((p, i) => { const e = U.mix.w[i].value.elements; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) e[c * 3 + r] = p[c][r]; }); if (back) back.forEach((b, i) => U.mix.back.value[i].set(...b)); if (lit) for (const m of U.lit) { const k = lit[m.userData.lg]; if (k != null) Array.isArray(k) ? m.color.copy(m.userData.full).multiply(_c.setRGB(...k)) : m.color.copy(m.userData.full).multiplyScalar(k); } }; }
    return Promise.all([load(key), tex(how.shade, { flat: 1, edge: 1, data: 1 }), ...P.map(k => tex(k, { flat: 1, edge: 1 })), ...NP.map(k => tex(k, { flat: 1, edge: 1 })), ...XP.map(k => tex(k, { flat: 1, edge: 1, data: 1 }))]).then(dice(([g, sn, ...LL]) => { if (!live() || !g || !sn || LL.some(l => !l)) return null; const L = LL.slice(0, P.length); U.nit = NP.length ? LL.slice(P.length, P.length + NP.length) : null; if (U.mix) U.mix.pic = LL.slice(P.length + NP.length); U.sun = { value: sn }; const made = new Map(), out = [], fv = new THREE.Vector3(), burns = U.fire && (() => { const F = U.fire, l = F.of(); let on = l && l.visible && l.intensity > 0; for (let q = l && l.parent; on && q; q = q.parent) on = q.visible; if (!on) { F.c.value.set(0, 0, 0, 2); return; } l.getWorldPosition(fv); F.p.value.set(fv.x, fv.y, fv.z, l.distance || 0); F.c.value.set(l.color.r * l.intensity, l.color.g * l.intensity, l.color.b * l.intensity, l.decay == null ? 2 : l.decay); }); g.updateMatrixWorld(true);
      g.traverse(q => { if (!q.isMesh) return; let o = q, pg = -1; while (o && pg < 0) { const a = /_([a-h])$/.exec(o.name || '') || /_([a-h])(?:_\d+)?$/.exec(o.name || ''); if (a) pg = a[1].charCodeAt(0) - 97; o = o.parent; } if (pg < 0) pg = 0; const n = (q.material.name || '').replace('mat:', ''), id = pg + n; if (!made.has(id)) made.set(id, paintOf(q.material.userData || {}, L[Math.min(pg, L.length - 1)], U, n, pg)); q.material = made.get(id); q.castShadow = q.receiveShadow = false; if (how.still !== false) q.matrixAutoUpdate = false; if (/lane/.test(n)) { q.material.polygonOffset = true; q.material.polygonOffsetFactor = -2; q.material.polygonOffsetUnits = -4; } q.name = 'place:' + n; if (burns) q.onBeforeRender = burns; out.push(q); told.tris += (q.geometry.index ? q.geometry.index.count : q.geometry.attributes.position.count) / 3; told.drawn++; });
      const was = how.with ? how.with() : null;      /* (asked before the new one stands among them) */ g.name = 'place:' + key; host.add(g); g.updateWorldMatrix(true, true);
      /* A LONG PLACE IS DRAWN STRETCH BY STRETCH (2 Jan 2027, Chad's R402, R404: faster, with not a point of the picture changed; main.js cellsOf, which the finale's street has had since 25 December): a row of houses ninety metres long is one piece a paint, and some of it was always in the picture, so all of it was drawn. Its triangles are laid in order along it, eight metres to a stretch, each in
         a box of its own, and from the first that may be in the picture to the last is what is sent */
      if (cells) for (const q of out) { const e = q.matrixWorld.elements, s = Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10])); if (s > 0 && !Object.prototype.hasOwnProperty.call(q, 'onBeforeRender') && cells(q, 8 / s)) told.long = (told.long || 0) + 1; } if (U.box) U.box.at.value.setFromMatrixPosition(g.matrixWorld); told.files++; if (was) { const W = [], stays = (q) => { if (!/^dress:/.test(q.name)) return false; for (let p = q.parent; p; p = p.parent) if (/^fill:/.test(p.name)) return true; return false; };      /* (what was hung there to fill the place stays, whichever of the two lands first: entered from the title, where its file was there already, a picture on a wall was laid aside with the old wall, and by the address it hung: waystest.mjs, 2 Jan 2027) */ for (const o of was) if (o) o.traverse(q => { if ((q.isMesh || q.isSprite || q.isPoints || q.isLine) && !stays(q)) W.push(q); }); aside(W); } if (MIR.add) for (const q of out) if (q.material.userData.mir) MIR.add(q, key); if (how.then) how.then(g, U); if (U.follow) { if (!told.follows) Object.defineProperty(told, 'follows', { value: [], enumerable: false }); told.follows.push([live, U]); } return g; })).catch(e => { console.warn('props: ' + key, e); return null; }); }
  /* somebody else's model, lit by its spot */
  function stood(root, how = {}) { const U = { ...light(how), up: { value: new THREE.Vector3(...(how.up || [0.5, 0.55, 0.62])) }, low: { value: new THREE.Vector3(...(how.low || [0.3, 0.28, 0.26])) }, vis: { value: how.vis == null ? 1 : how.vis } }, made = new Map(); root.traverse(q => { if (!q.isMesh || q.isSkinnedMesh) return; AO.know(THREE, q); const one = (m) => { if (!m || m.userData.placeOff) return m; if (!made.has(m)) { const c = m.color || new THREE.Color(1, 1, 1), gl2 = /glass|window|windscreen|windshield/i.test(m.name || ''), met = m.metalnessMap ? 0 : m.metalness || 0;      /* (where a picture says what is metal, the paint round it is paint) */ made.set(m, paintOf({ col: [c.r, c.g, c.b], map: m.map || undefined, shine: (met > 0.35 || m.roughness < 0.45 || gl2 || m.metalnessMap) ? 1 : 0, f0: gl2 ? 0.07 : met > 0.35 ? 0.35 : 0.05, lod: m.roughness > 0.3 ? 3 : 1, pb: gl2 || (m.transparent && m.opacity < 0.95) ? null : [m.roughness == null ? 0.8 : m.roughness, m.metalnessMap ? m.metalness : met > 0.35 ? met : 0], nmap: m.normalMap || null, orm: m.roughnessMap || m.metalnessMap || null, bk: m.normalScale ? Math.abs(m.normalScale.x) : 1, two: m.side === THREE.DoubleSide ? 1 : 0, cut: m.alphaTest > 0 ? 1 : 0 }, null, U, 'stood')); if (m.transparent && m.opacity < 0.95) { const k = made.get(m); k.transparent = true; k.opacity = Math.max(m.opacity, 0.35); k.depthWrite = false; } } return made.get(m); }; q.material = Array.isArray(q.material) ? q.material.map(one) : one(q.material); q.castShadow = q.receiveShadow = false; }); return U; }
  return { place, stood }; }
