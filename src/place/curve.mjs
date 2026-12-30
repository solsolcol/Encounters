/* curve.mjs · THE FILM'S OWN CURVE, one home for it (Chad's R340, 29 Dec 2026: "Blender still looks so much better than the actual game..."): how much light becomes how much picture. The engine's own (made for its lamps) burns a bright room to white; a place that comes with its true light, as a camera would meet it, is given the curve Blender's pictures are given: AgX with its medium-high contrast
   (config.ocio: the logarithm of the light, its contrast turned by 1.2 about middle grey, then the film's S). `k`: how long it is exposed; `s`: how much of its colour it keeps (1: Blender's to the bit). film(): the same in JavaScript, for the tools */
export const CURVE = `
vec3 plCurve( vec3 c, float k, float s ) { c = LINEAR_SRGB_TO_LINEAR_REC2020 * ( max( c, vec3( 0.0 ) ) * k ); c = mat3( 0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859 ) * c;
  c = ( log2( max( c, 1e-10 ) ) + 2.473931 ) * 1.2 - 2.473931; c = agxDefaultContrastApprox( clamp( ( c + 12.47393 ) / 16.499999, 0.0, 1.0 ) );
  { float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); c = l + ( c - l ) * s; }
  c = mat3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 ) * c; return clamp( LINEAR_REC2020_TO_LINEAR_SRGB * pow( max( c, 0.0 ), vec3( 2.2 ) ), 0.0, 1.0 ); }
`;
