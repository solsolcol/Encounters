/* lean.mjs · THE SAME LIGHT WITH FAR LESS TO CARRY (1 Jan 2027, Chad's R402: "it is very laggy on phones"; R341: "phones still need to be able to run it smoothly").
   MEASURED with Arm's own offline compiler, for a phone's chip (Mali-G715). A paint of his game of 26 December fetched and put away numbers some 42 times at every point; the same paint with the light layer on it 640 to 757 times: a chip keeps what it works with in its hands, 64 numbers at most, and the layer carried so many at once (each lamp a whole record of
   the surface with it, every part its own list of settings) that the rest was written to memory at every point and read back. A chip that draws 1.3 million points sixty times a second cannot do that. What costs, in its own words: a number kept over (1 a time), a place in a list of settings beyond the first thirty-two (1 each).
   So, FOR THINGS (walls, floors, furniture, cars, leaves: nearly all of every picture): the same sums written once more, in an order that lets go of each number as soon as it is used; numbers of half the width for colours and ways (a place in the world keeps the whole); each lamp's own numbers worked out once a frame on the page (pack9, index.mjs) and not at every point; and
   nothing for cases no chapter has: every place of the twenty-four has the film's light (plVq.w 1), so the older light's branch is for people alone. THE SUMS ARE THE SAME TO THE LAST (his R404 and R405: "without affecting the visuals and image quality ... not even in the slightest"; "The quality of the upgraded lighting and shadows needs to be kept and remain identical"): the library's second
   bounce of a gleam is worked out for metal alone, where it is a light one could see (for everything else it is a hundred-thousandth part of white). WATCH THE HALF-WIDTH NUMBERS: they end at 65,504 and have nothing between 0 and 0.00006: what is divided by, squared or near a lamp stays whole (highp), and a gleam is held under 4,000, far over what the next line lets through anyway. No machine here keeps
   numbers so short: a fault of that kind would be seen on a phone alone
   Held to the old one picture by picture: tools/place/leansame.mjs. `?opt=lean:0`: everything the old way. Glass, clear coats, cloth with a sheen and the like go the old way as they are */
export const PLEAN = `
#if ( defined( STANDARD ) || defined( LAMBERT ) ) && ! defined( PLGLASS ) && ! defined( USE_CLEARCOAT ) && ! defined( USE_SHEEN ) && ! defined( USE_IRIDESCENCE ) && ! defined( USE_ANISOTROPY ) && ! defined( USE_TRANSMISSION ) && ! defined( USE_DISPERSION ) && ! defined( USE_LIGHTMAP ) && ! defined( USE_LIGHT_PROBES_GRID ) && NUM_POINT_LIGHT_SHADOWS == 0 && NUM_SPOT_LIGHT_SHADOWS == 0 && NUM_SPOT_LIGHT_MAPS == 0 && NUM_RECT_AREA_LIGHTS == 0
#define PLEAN
#ifdef STANDARD
#define L9METAL metalnessFactor
#else
#define L9METAL 0.0
#endif
uniform mediump vec4 l9P[ 16 ]; uniform mediump vec4 l9S[ 8 ]; uniform highp vec4 l9U[ 13 ]; mediump float l9Q = 1.0; mediump vec3 l9H = vec3( 1.0 );
/* (THE PLACE'S OWN SETTINGS, FOUR TO A LOOK: each is fetched from memory at every point, one by one or four at once at the same cost: pack9 lays them so) */
#define L9LO l9U[ 0 ].xyz
#define L9SY l9U[ 0 ].w
#define L9IN l9U[ 1 ].xyz
#define L9NEAR l9U[ 1 ].w
#define L9FAR l9U[ 2 ].x
#define L9NEARK l9U[ 2 ].y
#define L9FARK l9U[ 2 ].z
#define L9AO l9U[ 2 ].w
#define L9SB l9U[ 3 ]
#define L9EDGE l9U[ 4 ].xy
#define L9KEY l9U[ 4 ].z
#define L9FILM l9U[ 4 ].w
#define L9GO l9U[ 5 ].xyz
#define L9OFF l9U[ 5 ].w
#define L9GX l9U[ 6 ].xyz
#define L9HUE l9U[ 6 ].w
#define L9VOL l9U[ 7 ].xyz
#define L9QL l9U[ 7 ].w
#define L9SHEET l9U[ 8 ].xyz
#define L9SHEETON l9U[ 8 ].w
#define L9TOP l9U[ 9 ].x
#define L9CURVE l9U[ 9 ].yz
#define L9GLOW l9U[ 9 ].w
#define L9GONE l9U[ 10 ].xyz
#define L9BASE l9U[ 10 ].w
#define L9TWO l9U[ 12 ].x
#define L9LEE l9U[ 12 ].y
#define L9GI l9U[ 12 ].z
#define L9OVER l9U[ 12 ].w
uniform mediump vec4 l9D; uniform mediump float l9N;
mediump float l9Lum( mediump vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
mediump float l9Lobe( mediump vec3 d, mediump vec3 n ) { mediump float l = length( d ), r = min( 0.985, l ), p = 1.0 + 2.0 * r, a = ( 1.0 - r ) / ( 1.0 + r ); return a + ( 1.0 - a ) * ( p + 1.0 ) * pow( max( 0.5 + 0.5 * dot( d, n ) / max( l, 0.001 ), 0.0 ), p ); }
/* a gleam: the library's own (GGX, one bounce), in four numbers instead of a record */
vec3 l9Gleam( highp vec3 l, highp vec3 v, highp vec3 n, mediump float ro, mediump vec3 f0, mediump float f9 ) { highp float a = float( ro ) * ro, a2 = a * a; highp vec3 h = normalize( l + v ); highp float nh = max( dot( n, h ), 0.0 ), q = nh * nh * ( a2 - 1.0 ) + 1.0; mediump float nl = max( dot( n, l ), 0.0 ), nv = max( dot( n, v ), 0.0 ), vh = max( dot( v, h ), 0.0 ); mediump float fr = exp2( ( - 5.55473 * vh - 6.98316 ) * vh ); return ( f0 * ( 1.0 - fr ) + f9 * fr ) * ( 0.5 * a2 / ( 3.14159265 * q * q * max( nl * sqrt( a2 + ( 1.0 - a2 ) * nv * nv ) + nv * sqrt( a2 + ( 1.0 - a2 ) * nl * nl ), 1e-6 ) ) ); }
mediump float l9Fall( highp float d, highp float dist, mediump float decay ) { highp float t = 1.0 / max( pow( d, decay ), 0.01 ); if ( dist > 0.0 ) { dist = d / dist; dist *= dist; dist = saturate( 1.0 - dist * dist ); t *= dist * dist; } return t; }
/* the place at this point: how far inside it (plFw, plGw), how shut in (plAO), whether the sun or the key lamp sees it (plKy), its own sheet of the film's light (plFc, plFsh) */
void l9Read( highp vec3 p, mediump vec3 n ) {
  highp vec3 u = ( p - L9LO ) * L9IN; mediump vec3 e = min( u, 1.0 - u ); mediump float w = smoothstep( 0.0, L9EDGE.x, e.x ) * smoothstep( 0.0, L9EDGE.y, e.z ) * step( 0.0, e.y ), ao = 1.0, k = 1.0; if ( w <= 0.0 ) return;
  bool gi = L9GI > 0.0;
#ifdef PLFINE
  bool sh = L9SHEETON > 0.0 && vPlRc.z > vPlRc.x && vPlUv.x > vPlRc.x && vPlUv.y > vPlRc.y && vPlUv.x < vPlRc.z && vPlUv.y < vPlRc.w; if ( sh && w > 0.995 ) w = 1.0;
#endif
  if ( gi ) { plGw = w; plWb = L9GI * w; l9Q = 1.0 + ( L9OVER - 1.0 ) * plWb; } if ( L9FILM > 0.0 ) { plFw = L9FILM * w; l9Q = mix( l9Q, 1.0, plFw ); plWb *= 1.0 - plFw; }
#ifdef PLFINE
  if ( ! sh || w < 1.0 )
#endif
  { mediump vec4 b = texture( plT, u + n * L9FAR * L9IN ); ao = clamp( 1.0 - 0.5 * ( 1.0 - min( 1.0, texture( plT, u + n * L9NEAR * L9IN ).r * L9NEARK + 0.03 ) ) - 0.44 * ( 1.0 - min( 1.0, b.r * L9FARK + 0.02 ) ), 0.0, 1.0 ); k = smoothstep( 0.02, 0.98, b.g );
    if ( w < 1.0 || ! gi ) { mediump vec4 S = l9U[ 11 ]; plOp = smoothstep( 0.02, 0.4, b.b ); plSk = mix( mix( 1.0, clamp( ( b.b + 0.1 ) * S.x, 0.42, 1.35 ), S.w * w * ( 0.65 + 0.35 * n.y ) ), 1.0, plGw ); if ( ! gi ) ao = mix( 1.0, ao * mix( 1.0, clamp( b.a * S.y, 0.0, 1.15 ), 0.6 ), S.z * w ); } if ( gi ) ao = mix( 1.0, ao, L9AO * w ); }
#ifdef PLFINE
  if ( sh ) { mediump vec4 fl = texture2D( plFm, vPlUv ); plFc = fl.r * fl.r * vec3( fl.g, max( 0.0, 1.0 - fl.g - fl.b ), fl.b ) * L9SHEET; k = fl.a; plFw = L9SHEETON * w; plFsh = 1.0; ao = mix( ao, mix( 0.55, 1.0, smoothstep( 0.04, 0.36, fl.r ) ), smoothstep( 0.6, 0.99, w ) ); }
#endif
  plAO = ao; k = mix( 1.0, k, L9KEY * w ); if ( n.y > 0.8 && abs( p.y - L9SY ) < 0.07 ) { highp vec4 B = L9SB; highp vec2 sb = min( p.xz - B.xy, B.zw - p.xz ); k = mix( k, 1.0, smoothstep( 0.0, 1.2, min( sb.x, sb.y ) ) ); } plKy = k; l9Q *= mix( 1.0, L9QL, plFw ); }
#endif
`;
export const LREAD = '\n#ifdef PLEAN\nhighp vec3 plP = ( vec4( - vViewPosition, 0.0 ) * viewMatrix ).xyz + cameraPosition; mediump vec3 plN = inverseTransformDirection( nonPerturbedNormal, viewMatrix ), plNo = vec3( 0.0 );\n#if ! defined( PLLEAF ) && ! defined( USE_ALPHATEST )\n{ vec3 g9 = cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ); float l9 = length( g9 ); if ( l9 > 1e-14 ) { mediump vec3 w9 = inverseTransformDirection( g9 / l9, viewMatrix ); mediump float k9 = smoothstep( 0.80, 0.55, dot( w9, plN ) ); if ( k9 > 0.0 ) { w9 = normalize( mix( plN, w9, k9 ) ); plNo = w9 - plN; plN = w9; } } }\n#endif\nl9Read( plP, plN ); plWs = plWho( plP, plN ); plPa = diffuseColor.rgb;\n#else\n';
/* (the second bounce of a gleam: for metal always; for the rest it is a hundred-thousandth part of the light, and where the light itself is a hundred times white, a hand's breadth from a lamp, that could be seen: the red pool round his red torch in the forest, 6 of 255. 1 Jan 2027) */
/* one lamp: how strong here (t), from where (l), how much of it is mine: F: its light on what is dull, its gleam, what the sheet has of it, how much of that still burns (pack9) */
const gleam = `gl += min( c * l9Gleam( l, gv, gn, ro, f0, f9 ), 4000.0 ); if ( material.metalness > 0.0 || max( c.r, max( c.g, c.b ) ) > 4.0 ) { mediump vec2 fb = texture2D( dfgLUT, vec2( ro, nl ) ).rg; mediump float em = ( 1.0 - fab.x - fab.y ) * ( 1.0 - fb.x - fb.y ); mediump vec3 fg = f0 + ( 1.0 - f0 ) * 0.047619; gl += min( c * ( f0 * fab.x + f9 * fab.y ) * ( f0 * fb.x + f9 * fb.y ) * fg / ( 1.0 - em * fg ) * em, 1000.0 ); }`;
const lamp = (col, pe) => `mediump float nl = saturate( dot( gn, l ) ); if ( L9GONE.x > 0.0 ) { mediump vec3 p = ${pe} * ( ( 0.35 + 0.65 * nl ) * t ); sa += p * step( 0.0, F.z ); sb += p * max( F.z, 0.0 ); }
    mediump vec3 c = ${col} * ( t * nl ); hu += c; mediump float dk = 1.0 - plFw * F.x; if ( gs || F.w > 0.5 ) { c *= mix( 1.0, d * d / ( d * d + 0.28 ), plGw ) * l9Q * mix( 1.0, F.y, plGw ) * ( F.z < 0.0 && plFw > 0.0 ? 1.0 : plHim( l ) ); di += c * dk;
#ifdef STANDARD
      ${gleam}
#endif
    }`;
export const LLIGHT = `
#ifdef PLEAN
{ /* (WHOLE, not half: the two ways a gleam and a mirror are worked out from. Steel is so sharp a mirror that the rounding of half-width numbers stood in it as little steps: the pot on his altar, 20 of 255. 1 Jan 2027) */ highp vec3 gn = normal, gv = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition ); mediump vec3 hu = vec3( 0.0 ), di = vec3( 0.0 ), gl = vec3( 0.0 ), sa = vec3( 0.0 ), sb = vec3( 0.0 );
#ifdef STANDARD
  mediump vec3 f0 = material.specularColorBlended, gs9 = vec3( 0.0 ); mediump float ro = material.roughness, ge = 0.0, f9 = material.specularF90; mediump vec2 fab = texture2D( dfgLUT, vec2( ro, saturate( dot( gn, gv ) ) ) ).rg; bool gs = plFw < 0.995 || ro < 0.62 || l9Lum( diffuseColor.rgb ) < 0.05;      // (which of the lamps the sheet already has are gone through for their gleam alone; a sun, and a lamp it has not, leave theirs on everything)
#else
  const bool gs = false;
#endif
#ifdef STANDARD
  /* WHAT IS POLISHED gives back the designed lamps, as far as their light gets there (told further down by what the place has here, against what they would give with nothing in the way: ge). First of all, while the chip's hands are empty */
  if ( gfF.w > 0.0 && ( plN.y > 0.9 || ro < 0.45 ) ) { mediump float wet = smoothstep( 0.9, 0.98, plN.y ) * gfK.w, rw = mix( ro, min( ro, 0.24 ), clamp( wet, 0.0, 1.0 ) );
    for ( int i = 0; i < 4; i ++ ) { if ( float( i ) >= gfF.w ) break; highp vec4 A = gfA[ i ], B = gfB[ i ]; highp float tt = dot( B.xyz, B.xyz ); highp vec3 q = A.xyz - plP; if ( A.w >= 0.0 && tt > 1e-6 ) q += B.xyz * clamp( - dot( q, B.xyz ) / tt, 0.0, 1.0 ); highp float d2 = dot( q, q ); highp vec3 l = q / sqrt( max( d2, 1e-4 ) ); mediump float nl = max( dot( plN, l ), 0.0 ); mediump vec3 e = gfC[ i ].rgb * ( ( A.w < 0.0 ? smoothstep( - A.w, mix( - A.w, 1.0, 0.55 ), - dot( l, B.xyz ) ) : 1.0 ) / max( d2, 0.1 ) ); ge += l9Lum( e ) * nl; if ( nl > 0.0 ) { l = normalize( ( viewMatrix * vec4( l, 0.0 ) ).xyz ); gs9 += min( e * max( dot( gn, l ), 0.0 ) * l9Gleam( l, gv, gn, rw, f0, f9 ), 4000.0 ); } }
    gs9 *= 1.0 + 1.6 * wet; }
#endif
#if NUM_POINT_LIGHTS > 0
  for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) { mediump vec4 F = l9P[ i ]; if ( F.y < 0.0 ) continue; highp vec3 q = pointLights[ i ].position + vViewPosition; highp float d = length( q ); highp vec3 l = q / max( d, 1e-4 ); mediump float t = l9Fall( d, pointLights[ i ].distance, pointLights[ i ].decay );
    ${lamp('pointLights[ i ].color', 'plPe[ i ].rgb')} }
#endif
#if NUM_SPOT_LIGHTS > 0
  for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) { mediump vec4 F = l9S[ i ]; if ( F.y < 0.0 ) continue; highp vec3 q = spotLights[ i ].position + vViewPosition; highp float d = length( q ); highp vec3 l = q / max( d, 1e-4 ); mediump float t = l9Fall( d, spotLights[ i ].distance, spotLights[ i ].decay ) * smoothstep( spotLights[ i ].coneCos, spotLights[ i ].penumbraCos, dot( vec3( l ), spotLights[ i ].direction ) ); if ( t <= 0.0 ) continue;
    ${lamp('spotLights[ i ].color', 'plSe[ i ].rgb')} }
#endif
#if NUM_DIR_LIGHTS > 0
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
  { highp vec3 l = directionalLights[ i ].direction; mediump float nl = saturate( dot( gn, l ) ); mediump vec3 c = directionalLights[ i ].color * nl; hu += c; mediump float k = l9D[ i ], a = abs( k ), s = l9Q * ( k < 0.0 ? plKy : 1.0 ); if ( a > 50.0 ) { a -= 100.0; s *= mix( 1.0, mix( L9LEE, 1.0, plOp ), plWb ); } s *= mix( 1.0, a, plGw ); if ( L9FILM > 0.0 ) s *= mix( 1.0, l9N * ( k < 0.0 ? 1.0 : plKy ), plFw ); c *= s * plHim( l );
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
    if ( receiveShadow ) c *= getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, directionalLightShadows[ i ].shadowIntensity, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] );
#endif
    di += c;
#ifdef STANDARD
    ${gleam}
#endif
  }
  }
  #pragma unroll_loop_end
#endif
  mediump vec3 ev = ambientLightColor, ib = vec3( 0.0 );
#if NUM_HEMI_LIGHTS > 0
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
  ev += mix( hemisphereLights[ i ].groundColor, hemisphereLights[ i ].skyColor, 0.5 * dot( gn, hemisphereLights[ i ].direction ) + 0.5 );
  }
  #pragma unroll_loop_end
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  ib = EVENLIGHT9;
#endif
  /* (his own light, all of it: what stands over the film's hue, and what his picture is made of) */ mediump vec3 hh = hu + ev + ib; mediump float oc = 1.0 - 0.74 * vOc; mediump vec3 h9 = plPa * ( RECIPROCAL_PI * ( 1.0 - L9METAL ) ) * hh + totalEmissiveRadiance;
  /* THE FILM'S LIGHT HERE */
  mediump vec3 ir = ev * mix( 1.0, plWs, 0.55 * ( 1.0 - plGw ) );
  if ( plFw > 0.0 ) { mediump vec3 fl; highp vec3 g = ( plP + plN * L9OFF - L9GO ) * L9GX;
#ifdef PLFINE
    if ( plFsh > 0.0 ) { fl = plFc;
#if defined( PLSKIN ) || defined( USE_NORMALMAP ) || defined( USE_BUMPMAP )
      mediump vec3 d = texture( plG1, g ).xyz * 2.0 - 1.0; fl *= clamp( l9Lobe( d, plNw ) / max( l9Lobe( d, plN ), 0.05 ), 0.6, 1.5 );
#endif
    } else
#endif
    { mediump vec4 A = texture( plG0, g ), B = texture( plG1, g ); mediump vec3 d = B.xyz * 2.0 - 1.0; fl = A.rgb * A.rgb; if ( L9TWO > 0.5 ) { mediump vec3 s = fl * vec3( A.a * A.a * 4.0, 1.0, B.a * B.a * 4.0 ); s *= l9Lum( fl ) / max( l9Lum( s ), 0.0001 ); fl = mix( s, fl, smoothstep( -0.45, 0.55, dot( d, plNw ) / max( length( d ), 0.001 ) ) ); } fl *= L9VOL * l9Lobe( d, plNw ); }
    if ( L9GONE.x > 0.0 ) fl *= clamp( ( sb + plEv.rgb * plEv.w ) / ( sa + plEv.w ) / plOg, 0.0, 8.0 );
    fl *= mix( 1.0, plWs, 0.72 ); mediump float fm = l9Lum( fl ), hl = l9Lum( hh ); if ( hl > 0.0001 ) { highp float r = fm / hl; fl = mix( fl, hh * r, L9HUE ); }
#if defined( PLSKIN ) || defined( USE_NORMALMAP ) || defined( USE_BUMPMAP )
    if ( rlB[ 0 ].w > 0.0 && dot( plNw, plN ) < 0.9998 ) { mediump float k = gfRelief( plNw, plN, plP, fm ); fl *= k; fm *= k; }
#endif
    hl = L9TOP; if ( fm > hl ) fl *= ( hl + ( fm - hl ) / ( 1.0 + ( fm - hl ) / ( hl * 1.6 ) ) ) / fm; fm = max( fl.r, max( fl.g, fl.b ) ); hl *= 0.72; if ( fm > hl ) fl *= ( hl + ( fm - hl ) / ( 1.0 + ( fm - hl ) / ( hl * 0.8 ) ) ) / fm;
    hu = ( ev + 1.5 * hu ) * ( L9QL * ( plFsh > 0.0 ? 0.3 * plAO : 0.62 * mix( 1.0, plAO, 0.7 ) ) ); { highp vec3 x = fl, y = hu; ir = mix( ir, sqrt( x * x + y * y ), plFw ); }
    totalEmissiveRadiance *= mix( 1.0, L9GLOW, plFw * smoothstep( 0.5, 1.1, l9Lum( totalEmissiveRadiance ) ) ); }
  ir *= oc; di *= 1.0 - 0.42 * vOc;
  mediump vec3 pb = clamp( diffuseColor.rgb, 0.0, 1.0 ) * 0.9; pb = mix( max( vec3( plAO ), ( ( plAO * ( 2.0404 * pb - 0.3324 ) + ( 0.6417 - 4.7951 * pb ) ) * plAO + ( 2.7552 * pb + 0.6903 ) ) * plAO ) * plSk, vec3( 1.0 ), plFw * plFsh );
#ifdef STANDARD
  gl = gl * ( 1.0 - 0.75 * vOc ) + gs9 * ( ge > 0.0001 ? clamp( l9Lum( ir ) / ge * 1.3 - 0.12, 0.0, 1.0 ) : 0.0 );
  mediump vec3 ss = f0 * fab.x + f9 * fab.y, ra = vec3( 0.0 );
#if defined( USE_ENVMAP )
  RADIANCE9
  ra *= 1.0 - 0.8 * vOc;
#endif
  ra *= ss;
  /* (the even light of his own room, where the film's has not taken its place) */ mediump vec3 dc = material.diffuseContribution; hu = vec3( 0.0 );
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
  if ( plFw < 1.0 ) { ib *= oc * mix( 1.0, L9BASE, plGw ) * mix( 1.0, plWs, 0.5 ) * ( 1.0 - plFw ) * RECIPROCAL_PI; mediump float es = 1.0 - fab.x - fab.y; mediump vec3 sd = material.specularColor * fab.x + f9 * fab.y, sm = material.diffuseColor * fab.x + f9 * fab.y, a = material.specularColor * 0.952381 + 0.047619, b = material.diffuseColor * 0.952381 + 0.047619; a = sd * a / ( 1.0 - es * a ) * es; b = sm * b / ( 1.0 - es * b ) * es; ra += mix( a, b, material.metalness ) * ib; hu = dc * ( 1.0 - sd - a ) * ib; }
#endif
  hu += ir * dc * RECIPROCAL_PI; di *= dc * RECIPROCAL_PI;
#else
  mediump vec3 ra = vec3( 0.0 ); hu = ( ir + ib ) * material.diffuseColor * RECIPROCAL_PI; di *= material.diffuseColor * RECIPROCAL_PI;
#endif
#ifdef USE_AOMAP
  { mediump float ao = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0; h9 += hu * ( ao - 1.0 ); hu *= ao;
#if defined( USE_ENVMAP ) && defined( STANDARD )
    { highp float n9 = saturate( dot( vec3( gn ), vec3( gv ) ) ), a9 = ao, r9 = ro; ra *= computeSpecularOcclusion( n9, a9, r9 ); }      /* (handed over whole, never at half the width: NVIDIA's own compiler ends with a fault of its own on that one call, and the whole page's chip is gone with it: nine chapters of twenty-four, every model with a shade map of its own. 1 Jan 2027: tools/gpu/paintcrash.mjs tries every paint of a chapter alone) */
#endif
  }
#endif
  hu *= pb; ra *= plAO; di *= mix( 1.0, plAO, 0.45 );
#ifdef STANDARD
  gl *= mix( 1.0, plAO, 0.6 ); gl /= 1.0 + mix( ( 1.0 - 0.9 * smoothstep( 0.42, 0.6, ro ) ) / ( 0.07 + 1.4 * max( 0.0, l9Lum( di + hu ) ) ), 1.8, smoothstep( 0.2, 0.6, metalnessFactor ) ) * plGw * max( 0.0, l9Lum( gl ) );
#endif
#ifdef PLLEAF
  { mediump vec3 kl = vec3( 0.0 );
#if NUM_DIR_LIGHTS > 0
    kl = directionalLights[ 0 ].color * plKy;
#endif
    hu += diffuseColor.rgb * RECIPROCAL_PI * ( kl * 0.42 * vec3( 1.0, 1.1, 0.6 ) + ambientLightColor * 0.5 ) * mix( 1.0, plAO, 0.5 ); }
#endif
  /* (his picture of this point, as a share of mine: what a chapter does to a thing's light after this, a night that dims its trees, is done to both) */ h9 += gl + ra; di += hu + gl + ra; reflectedLight.directDiffuse = di; l9H = clamp( ( vec3( h9 ) + 1e-5 ) / ( vec3( di ) + totalEmissiveRadiance + 1e-5 ), 0.0, 60.0 ); }
#else
`;
/* (the mirror of a room, or the room's own even picture: shine.mjs; word for word, into \`ra\`) */
/* (the even light of the engine's own small room: two numbers, for everything that is shown its own room instead. What brings an environment of its own, a row of images on an altar, was never shown one and keeps the library's reading of it: in the lean words it stood darker, 1 Jan 2027) */
export const evenly = (shine) => shine ? 'vec3( envMapIntensity * ( 3.515 + 1.565 * plNw.y ) )' : 'getIBLIrradiance( vec3( gn ) )';
export const radiance = (shine) => shine ? `{ shW = plP; mediump float q = plInRoom(), me = smoothstep( 0.15, 0.5, metalnessFactor ); if ( q < 0.999 || me > 0.0 ) ra = getIBLRadiance( gv, gn, ro );
#ifdef PLMAPPED
  q *= 1.0 - 0.75 * metalnessFactor * step( 0.001, me );
#else
  q *= 1.0 - 0.45 * me;
#endif
  if ( q > 0.0 ) { mediump vec3 rm = shM * shC, rr = ro > 0.93 ? rm : plRoom( gv, gn, ro ); if ( metalnessFactor > 0.0 ) rr *= mix( 1.0, clamp( PLENV / max( 0.001, l9Lum( rm ) ), 0.12, 2.0 ), 0.85 * metalnessFactor ); ra = mix( ra, rr, q ); } ra = mix( ra, vec3( l9Lum( ra ) ), min( 1.0, 1.5 * metalnessFactor ) ) * mix( 1.0, plAO, 0.6 ); }` : 'ra = getIBLRadiance( gv, gn, ro );';
export const LTONE = `
#ifdef PLEAN
  l9H *= gl_FragColor.rgb; if ( gfK.x + gfF.w + gfF.x > 0.0 ) { highp float gT = length( plP - cameraPosition ); gl_FragColor.rgb = gl_FragColor.rgb * exp( - gfK.y * 2.0 * gT ) + ( gfAir( cameraPosition, plP ) + gfF.rgb * ( 1.0 - exp( - min( gT, 60.0 ) * 0.05 ) ) ) * gl_FragColor.a; }
  gl_FragColor.rgb = plHis( plFw <= 0.0 || L9CURVE.y < 0.0 ? toneMapping( gl_FragColor.rgb ) : plFw > 0.995 ? plCurve( gl_FragColor.rgb, L9CURVE.x, L9CURVE.y ) : mix( toneMapping( gl_FragColor.rgb ), plCurve( gl_FragColor.rgb, L9CURVE.x, L9CURVE.y ), plFw ), l9H, L9HUE, plFsh > 0.0 ? 1.0 : 0.5 );
#else
`;
/* FOR PEOPLE, so far, his lamps alone: gone through without a record a lamp (their own soft light, their skin, the designed lamps' edge on them stay word for word) */
export const LEAN_HEAD = `
#ifndef PLG9
#define PLG9
vec3 plG( vec3 l, vec3 v, vec3 n, float ro, vec3 f0 ) { float a = ro * ro, a2 = a * a; vec3 h = normalize( l + v ); float nl = max( dot( n, l ), 0.0 ), nv = max( dot( n, v ), 0.0 ), nh = max( dot( n, h ), 0.0 ), vh = max( dot( v, h ), 0.0 ), q = nh * nh * ( a2 - 1.0 ) + 1.0; return ( f0 + ( 1.0 - f0 ) * exp2( ( - 5.55473 * vh - 6.98316 ) * vh ) ) * ( 0.5 * a2 / ( 3.14159265 * q * q * max( nl * sqrt( a2 + ( 1.0 - a2 ) * nv * nv ) + nv * sqrt( a2 + ( 1.0 - a2 ) * nl * nl ), 1e-6 ) ) ); }
#endif
`;
const gloss = `
#ifdef STANDARD
  gls9 += c9 * plG( l9, geometryViewDir, n9, ro9, f9 );
#endif
`;
const lay = `c9 *= plBlood( geometryNormal, l9 ); vec3 n9 = plBend( geometryNormal, l9 ); c9 *= saturate( dot( n9, l9 ) ); dif9 += c9 * ( 1.0 - plKeep );${gloss}`;
const lampP = (k, a, p) => `float a9 = ${a}; if ( a9 <= -5.0 ) continue; nl9 = saturate( dot( geometryNormal, l9 ) ); plHu += c9 * nl9;
    if ( plEv.w > 0.0 && a9 >= 0.0 ) { vec3 p9 = ${p} * ( ( 0.35 + 0.65 * nl9 ) * t9 ); plSs += p9; plSr += p9 * ( a9 - 2.0 * floor( a9 * 0.5 ) ); }
    c9 *= plWay( plKnow( ${k}, a9 ) ) * plFree( a9, l9 ) * plTube( q9 ); plKeep *= 1.0 - 0.01 * floor( max( a9, 0.0 ) * 0.5 ); ${lay}`;
const fall = (L) => `d9 = length( q9 ); l9 = q9 / max( d9, 1e-5 ); t9 = 1.0 / max( pow( d9, ${L}.decay ), 0.01 ); u9 = ${L}.distance; if ( u9 > 0.0 ) { u9 = d9 / u9; u9 *= u9; u9 = saturate( 1.0 - u9 * u9 ); t9 *= u9 * u9; }`;
export const LEAN = (c) => { const i = c.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )'); if (i < 0) return null; const rest = c.slice(i); return [`
vec3 geometryPosition = - vViewPosition, geometryNormal = normal, geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition ), geometryClearcoatNormal = vec3( 0.0 );
{ vec3 c9, l9, q9, dif9 = vec3( 0.0 ), gls9 = vec3( 0.0 ); float nl9, d9, t9, u9; plAll = true;
#ifdef STANDARD
  float ro9 = material.roughness; vec3 f9 = material.specularColorBlended;
#endif
#if NUM_POINT_LIGHTS > 0
  for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) { q9 = pointLights[ i ].position - geometryPosition; ${fall('pointLights[ i ]')} c9 = pointLights[ i ].color * t9; ${lampP('plPi[ i ]', 'plPe[ i ].a', 'plPe[ i ].rgb')} }
#endif
#if NUM_SPOT_LIGHTS > 0
  for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) { q9 = spotLights[ i ].position - geometryPosition; ${fall('spotLights[ i ]')} c9 = spotLights[ i ].color * ( t9 * smoothstep( spotLights[ i ].coneCos, spotLights[ i ].penumbraCos, dot( l9, spotLights[ i ].direction ) ) ); ${lampP('plSi[ i ]', 'plSe[ i ].a', 'plSe[ i ].rgb')} }
#endif
#if NUM_DIR_LIGHTS > 0
  #pragma unroll_loop_start
  for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
  { l9 = directionalLights[ i ].direction; c9 = directionalLights[ i ].color; nl9 = saturate( dot( geometryNormal, l9 ) ); plHu += c9 * nl9; int k9 = plDi[ i ];
    c9 *= ( k9 == 9 ? plKy * plWay( 4 ) : plWay( k9 ) ) * plHim( l9 ); if ( plVq.w > 0.0 ) { plKeep = 0.0; c9 *= mix( 1.0, plVs.w / plQu * ( k9 != 9 ? plKy : 1.0 ), plFw ); }
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
    if ( receiveShadow ) c9 *= getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, directionalLightShadows[ i ].shadowIntensity, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] );
#endif
    ${lay} }
  }
  #pragma unroll_loop_end
#endif
#ifdef STANDARD
  reflectedLight.directDiffuse += dif9 * BRDF_Lambert( material.diffuseContribution ); reflectedLight.directSpecular += gls9;
#else
  reflectedLight.directDiffuse += dif9 * BRDF_Lambert( material.diffuseColor );
#endif
}
`, rest]; };
export const LEAN_IF = '\n#if ( defined( STANDARD ) || defined( LAMBERT ) ) && ! defined( USE_CLEARCOAT ) && ! defined( USE_SHEEN ) && ! defined( USE_IRIDESCENCE ) && ! defined( USE_ANISOTROPY ) && NUM_POINT_LIGHT_SHADOWS == 0 && NUM_SPOT_LIGHT_SHADOWS == 0 && NUM_SPOT_LIGHT_MAPS == 0\n';
/* WHAT IS NEVER SO FOR PEOPLE IS SAID, AND NOT ASKED AT EVERY POINT OF THEM: they take no share of the film's light (looks.json has never asked it: `body`), and nobody's shadow is laid on them. The same words of the layer with those cases settled, and colours in numbers of half the width. (`keep`: a chapter that did ask it: as it was) */
export const folkOf = (c) => c.replace(/plPw < 0\.0/g, 'true').replace(/plPw >= 0\.0/g, 'false').replace('plFw = 0.0, plFsh = 0.0;', 'plDq0 = 0.0; const float plFw = 0.0, plFsh = 0.0;').replace('if ( plVq.w > 0.0 ) { plFw = plVq.w * w * plBw; plWa = mix( plWa, 1.0, plFw ); plWb *= 1.0 - plFw; }', '').replace('plWs = plWho( plP, plN );', '')
  .replace(/(^|[\s;])vec3 (plSs|plHu|plDd|plNw|plFc)\b/g, '$1mediump vec3 $2').replace(/(^|[\s;])vec4 plGa\b/g, '$1mediump vec4 plGa').replace(/(^|[\s;])vec2 plHb\b/g, '$1mediump vec2 plHb').replace(/(^|[\s;])float (plAO|plOp|plKeep)\b/g, '$1mediump float $2');
export const FOLK_WHO = '\nconst float plWs = 1.0; float plHim( vec3 d ) { return 1.0; }\n';
/* the designed lamps on a person: gaffer.mjs GF_FOLK, each lamp's three numbers fetched once */
export const folkLamps = (c) => c.replace('vec3 l = gfNear( i, plP ) - plP; float d2', 'vec4 A9 = gfA[ i ], B9 = gfB[ i ], C9 = gfC[ i ]; float q9 = dot( B9.xyz, B9.xyz ); vec3 l = A9.xyz - plP; if ( A9.w >= 0.0 && q9 > 1e-6 ) l += B9.xyz * clamp( - dot( l, B9.xyz ) / q9, 0.0, 1.0 ); float d2').replace('vec3 e = gfC[ i ].rgb * gfK.z * gfCone( i, l ) / d2;', 'mediump vec3 e = C9.rgb * ( gfK.z * ( A9.w < 0.0 ? smoothstep( - A9.w, mix( - A9.w, 1.0, 0.55 ), - dot( l, B9.xyz ) ) : 1.0 ) / d2 );').replace('wv = normalize( cameraPosition - plP ), ga = vec3( 0.0 ), gh = vec3( 0.0 );', 'wv = normalize( cameraPosition - plP ); mediump vec3 ga = vec3( 0.0 ), gh = vec3( 0.0 );');
