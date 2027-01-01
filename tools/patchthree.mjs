/* v24.29 · THREE HONOURS A MATERIAL'S SHINE (Chad, 2 Nov 2026: "Can you update the 3d library so that it does not ignore
   the metal shine").

   three r185 draws every material lit by the SCENE's environment (its own envMap left null) at the scene's
   environmentIntensity and IGNORES the material's own envMapIntensity: WebGLRenderer's setProgram writes the uniform
   from the scene, and refreshUniformsStandard writes the material's value only when the material has an envMap of its
   own. Every lift the game wrote against the scene's environment therefore did nothing — the torch's 30 and the rifle's
   1.6 (main.js), the item views' 1.4, the shop's bronze 10, the gold trim's 6 and the pickup's 14 (e4c1) — measured in
   the program's own uniforms at v24.28 (every one 0.05; at 100x not one pixel changed).

   This rewrites that one line of three's module so the material's envMapIntensity MULTIPLIES the scene's — the meaning
   main.js's torch comment always gave it ("the scene's environmentIntensity is 0.025 and a material's envMapIntensity
   MULTIPLIES it"). A material left at 1 — every material three makes and every one a GLB brings — draws exactly as
   before, bit for bit; a material with its own envMap (episode 3's statues and trays) is not touched by this line at
   all and keeps its absolute value.

   v34.0 (24 Dec 2026, H-SPEED; R157: "do not cause sudden stutter, pauses or performance drops") · TWO THINGS THREE DOES AGAIN EVERY FRAME, DONE ONCE. Neither changes a number that is drawn: the same pictures to the pixel (tools/gpu/hsame.mjs).
   THE ARRAYS. A single number, a vector or a matrix is sent to a program only when it is not what that program was last sent (three keeps a copy, `cache`); a LIST of them (a light volume's boxes, a body's six directions of light, a face's weights) was sent
     whole every time its material came round: 600 lists a frame in the finale's rooms, 1,580 with a mirror in the picture. Now a list is held against its own copy too.
   THE PROGRAM ASKED FOR AGAIN. A mirror's picture is drawn in the middle of the screen's own, by other lights' lists and without the screen's tone, so every material in both goes from one of its two programs to the other and back each frame, and each time
     three worked all hundred and fifty of its parameters out again, wrote them into one long text (our own keys carry whole functions' text) and looked the program up by it: 308 times a frame before a mirror, 2 ms of its 9.4 on a strong machine.
     Now a material keeps the last few answers beside everything they were made from: the same version, the same counts of lights and shadows, the same target, fog, sky, kind of body, and the same of its own switches and maps; where every one of them is
     the same the answer is the same, and only the wiring to this drawing's own lights is done, as three does it. Anything else goes three's own way. And a see-through thing with two sides, drawn back then front, no longer counts as a new material twice a drawing.

   WHO STANDS IN FRONT IS DRAWN FIRST. three draws the solid things in the order their materials were made: the room before the person in it, for a person lands last. So every point a person covers was first painted as wall, glass and street, and then painted
     over: in the finale's close shots 1.5 to 3.4 times over for each point seen, 1.2 where the people are drawn first (counted, tools/gpu/q/overdraw.js). Now, where the engine asks for it (`renderer.encFront`; main.js, `render: { frontFirst }`, a chapter's own word: one that says nothing keeps three's order whole, for where a skin and a thing meet to the last bit the last drawn is seen: 14 of 286 moments of thirteen older chapters had 1 to 6 such points of 1.3 million), a body with bones is drawn before the rest; and a thing may say its own place: `encFirst` on it, lower is
     sooner (a body is -2, everything else 0; -3 for a glass that draws a picture of its own, so that picture is made before the frame is begun and not in the middle of it, which a phone's card pays for with the whole frame stored and fetched again). The picture is
     the same to the point: solid things hide one another by their depth, never by their turn. Where that does not hold (a solid thing in the same list that takes no depth, keeps none, or adds itself to what is there), that whole drawing keeps three's own order.
     A phone or a card that leaves out what stands behind (all but Apple's do it only for what is drawn after) is spared the rest.
     AND THE NEAR BEFORE THE FAR (`renderer.encFront` is how far, in metres): the things that end nearer than that are drawn by how deep they reach, the furthest point of their own sphere from the lens, those of one paint together:
     a cup before its table, the table before the floor and the wall it stands by; whatever reaches further keeps three's order after them. Of seven rules tried over twelve chapters this was the cheapest everywhere (1.47 paintings for each point seen, people first; 1.14 so)

   v35.0 (25 Dec 2026, H-SPEED) · WHAT RESTED IS WALKED THE MOMENT IT IS DRAWN. In a chapter that declares `render: { restHidden: true }` the frame's walk over every thing's place leaves hidden things out and marks them (`encRest`, main.js). A thing shown after that walk, in the drawing itself, is met here still marked: its place, and all that
     hangs on it, is worked out before the renderer asks whether it stands in the picture. In any other chapter nothing is ever marked, and this asks one question of each thing and goes on.

   v35.0 (25 Dec 2026, H-SPEED) · WHAT CANNOT BE SEEN IS NOT SENT. three asks of each thing whether the ball round it touches the picture's cone, and that is all it asks: a street under a hotel room is drawn whatever way one looks in the room, behind its walls. Where the engine gives it one (`renderer.encSee`, main.js; a chapter's
     word, `render: { onlySeen: true }`), every thing that passes three's question is asked a second: `begin( lens, its cone )` once a drawing, then `may( thing, part )` of each. `encPart` on a group says through which openings the lens of THIS drawing sees it: null, as ever; 0, through none: nothing under it is gone through or drawn;
     a list of cones: only what stands in one of them. No `encSee`, and nothing is asked. `encSee.range`, after a yes: null, all of it; or the stretch of its index to be drawn ({ start, count }: main.js, `cellsOf`).

   `npm run build` runs it before esbuild bundles three. It is idempotent (an already-patched file is left as it is),
   and it STOPS THE BUILD if one of three's lines is not there — an upgrade that moves it must have the patch redone, never
   dropped in silence (proven at v24.29 on a copy with the line changed).
     node tools/patchthree.mjs [three.module.js]   (default: the one esbuild bundles, beside require.resolve('three')) */
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';

const file = process.argv[2] || path.join(path.dirname(createRequire(import.meta.url).resolve('three')), 'three.module.js');
const T = '\t';
/* each: what it is; three's own words; ours; and, where the words alone do not say which place it is, what must stand just before them */
const PATCHES = [
  /* v35.0 (1 Jan 2027, MAIN; Chad's R410: "How sure are you there are no more missed name clashes or such similar issues"). three keeps one program under one key and never looks whether the words are the same: two DIFFERENT paints that answer one key are drawn with the first one's program, and nothing says so. A check may look (tools/place/paintkeys.mjs sets globalThis.encPaint before the page's first line); in the game nobody has set it and this asks one question as a program is made, never in a frame */
  { what: 'a check may see every paint that asks for a program',
    orig: '\t\t\tprogramsMap.set( cacheKey, program );\n\n\t\t}\n\n\t\treturn program;\n',
    ours: '\t\t\tprogramsMap.set( cacheKey, program );\n\n\t\t}\n\n\t\tif ( globalThis.encPaint !== undefined ) globalThis.encPaint( program, parameters, cacheKey );      // encounters v35.0 (tools/patchthree.mjs)\n\n\t\treturn program;\n' },
  /* v35.0 (29 Dec 2026, MAIN; R316). A program is made for a paint AND for how many lamps burn. A paint no lamp touches (a sky, a card of light, a far block at night, a sun's shade) was made again for every number of them: chapter 1, whose prologue has four lightings, made 196 programs before play, 57 of them such copies; a third of a phone's wait. It is the same program: the counts are not in its text */
  { what: 'a paint no lamp touches is one program, however many lamps burn',
    orig: '\t\t_activeChannels.clear();\n\n\t\treturn parameters;\n',
    ours: '\t\t_activeChannels.clear();\n\n\t\t/* encounters v35.0 (tools/patchthree.mjs) */\n\t\tif ( ! ( material.isMeshLambertMaterial || material.isMeshToonMaterial || material.isMeshPhongMaterial || material.isMeshStandardMaterial || material.isShadowMaterial || ( material.isShaderMaterial && material.lights === true ) ) ) { parameters.numDirLights = parameters.numPointLights = parameters.numSpotLights = parameters.numSpotLightMaps = parameters.numRectAreaLights = parameters.numHemiLights = parameters.numDirLightShadows = parameters.numPointLightShadows = parameters.numSpotLightShadows = parameters.numSpotLightShadowsWithMaps = parameters.numLightProbes = parameters.numLightProbeGrids = 0; parameters.shadowMapEnabled = false; }\n\n\t\treturn parameters;\n' },
  { what: 'a thing that rested, hidden, is walked as it is met shown',
    orig: '\t\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\n\n\t\t\tif ( object.visible === false ) return;\n',
    ours: '\t\tfunction projectObject( object, camera, groupOrder, sortObjects ) {\n\n\t\t\tif ( object.visible === false ) return;\n\t\t\tif ( object.encRest === true ) object.updateMatrixWorld();      // encounters v35.0 (tools/patchthree.mjs)\n' },
  { what: 'what cannot be seen is not sent: whom to ask, and through what this part of the scene is seen',
    orig: '\t\tconst _projScreenMatrix = new Matrix4();\n',
    ours: '\t\tconst _projScreenMatrix = new Matrix4();\n\t\tlet _encSee = null, _encPart = null;      // encounters v35.0 (tools/patchthree.mjs)\n' },
  { what: 'asked anew as each drawing begins',
    orig: '\t\t\tprojectObject( scene, camera, 0, _this.sortObjects );\n',
    ours: '\t\t\t_encSee = _this.encSee || null; _encPart = null; if ( _encSee !== null ) _encSee.begin( camera, _frustum );      // encounters v35.0 (tools/patchthree.mjs)\n\t\t\tprojectObject( scene, camera, 0, _this.sortObjects );\n' },
  { what: 'a group seen through no opening is passed by, one seen through some says which',
    orig: '\t\t\tconst visible = object.layers.test( camera.layers );\n\n\t\t\tif ( visible ) {\n\n\t\t\t\tif ( object.isGroup ) {\n\n\t\t\t\t\tgroupOrder = object.renderOrder;\n',
    ours: '\t\t\tconst encPart0 = _encPart;      // encounters v35.0 (tools/patchthree.mjs)\n\t\t\tif ( _encSee !== null && object.encPart !== null && object.encPart !== undefined ) { if ( object.encPart === 0 ) return; _encPart = object.encPart; }\n\n\t\t\tconst visible = object.layers.test( camera.layers );\n\n\t\t\tif ( visible ) {\n\n\t\t\t\tif ( object.isGroup ) {\n\n\t\t\t\t\tgroupOrder = object.renderOrder;\n' },
  { what: 'a card of light, asked',
    orig: '\t\t\t\t\tif ( ! object.frustumCulled || _frustum.intersectsSprite( object ) ) {\n',
    ours: '\t\t\t\t\tif ( ( ! object.frustumCulled || _frustum.intersectsSprite( object ) ) && ( _encSee === null || _encSee.may( object, _encPart ) ) ) {      // encounters v35.0 (tools/patchthree.mjs)\n' },
  { what: 'and every other thing',
    orig: '\t\t\t\t\tif ( ! object.frustumCulled || _frustum.intersectsObject( object ) ) {\n',
    ours: '\t\t\t\t\tif ( ( ! object.frustumCulled || _frustum.intersectsObject( object ) ) && ( _encSee === null || _encSee.may( object, _encPart ) ) ) {      // encounters v35.0 (tools/patchthree.mjs)\n' },
  { what: 'of a long thing, the stretch of it that can be seen goes into the list with it (a drawing inside a drawing has its own)',
    orig: '\t\t\t\t\t\t} else if ( material.visible ) {\n\n\t\t\t\t\t\t\tcurrentRenderList.push( object, geometry, material, groupOrder, _vector4.z, null );\n',
    ours: '\t\t\t\t\t\t} else if ( material.visible ) {\n\n\t\t\t\t\t\t\tcurrentRenderList.push( object, geometry, material, groupOrder, _vector4.z, _encSee === null ? null : _encSee.range );      // encounters v35.0 (tools/patchthree.mjs)\n' },
  { what: 'and the group\'s own openings given back as it is left',
    orig: '\t\t\t\tprojectObject( children[ i ], camera, groupOrder, sortObjects );\n\n\t\t\t}\n\n\t\t}\n',
    ours: '\t\t\t\tprojectObject( children[ i ], camera, groupOrder, sortObjects );\n\n\t\t\t}\n\n\t\t\t_encPart = encPart0;      // encounters v35.0 (tools/patchthree.mjs)\n\n\t\t}\n' },
  /* v35.0 (25 Dec 2026, H-SPEED; found by H-LIGHT: "copyTexSubImage2D: no texture bound to target" all through endings B and C in the lab). three does nothing when a place already holds the picture it is asked to bind, not even choose that place: so a picture copied twice with nothing drawn between
     (the finishing pass's, on a frame that draws no world) was copied into whatever place had been chosen last: into nothing, or into another picture. The place is chosen first */
  { what: 'the picture is copied into the place it was meant for',
    orig: '\t\t\ttextures.setTexture2D( texture, 0 );\n\n\t\t\t_gl.copyTexSubImage2D( _gl.TEXTURE_2D, level, 0, 0, x, y, width, height );\n',
    ours: '\t\t\tstate.activeTexture( _gl.TEXTURE0 ); textures.setTexture2D( texture, 0 );      // encounters v35.0 (tools/patchthree.mjs)\n\n\t\t\t_gl.copyTexSubImage2D( _gl.TEXTURE_2D, level, 0, 0, x, y, width, height );\n' },
  { what: 'a material\'s envMapIntensity multiplies the scene\'s environmentIntensity',
    orig: '\t\t\t\tm_uniforms.envMapIntensity.value = scene.environmentIntensity;\n',
    ours: '\t\t\t\t/* encounters v24.29 (tools/patchthree.mjs): a material\'s envMapIntensity multiplies the scene\'s */\n\t\t\t\tm_uniforms.envMapIntensity.value = scene.environmentIntensity * material.envMapIntensity;\n',
    before: /material\.envMap === null && scene\.environment !== null \) \{\s*$/ },
  { what: 'a list of numbers is sent only when it is not what the program was last sent',
    orig: 'function setValueV1fArray( gl, v ) {\n\n\tgl.uniform1fv( this.addr, v );\n',
    ours: `/* encounters v34.0 (tools/patchthree.mjs): is this list, number for number, what this program was last sent at this address? If not, it is kept as what it is sent now */
function listKept( uniform, data ) {

	const n = data.length, kept = uniform.kept;

	if ( kept === undefined || kept.length !== n ) {

		uniform.kept = Float64Array.from( data );
		return false;

	}

	let i = 0;
	while ( i < n && kept[ i ] === data[ i ] ) i ++;
	if ( i === n ) return true;
	for ( ; i < n; i ++ ) kept[ i ] = data[ i ];
	return false;

}

/* the same asked of a list of vectors or colours as they stand, before anything is copied out of them (what is sent is kept in single precision, so that is what each is held against) */
function vectorsKept( uniform, v, size ) {

	const k = uniform.kept, n = uniform.size, f = v[ 0 ];
	if ( k === undefined || k.length !== n * size || v.length < n || typeof f !== 'object' || f === null ) return false;

	if ( size === 3 && f.isVector3 === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 3 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.x ) || k[ o + 1 ] !== Math.fround( e.y ) || k[ o + 2 ] !== Math.fround( e.z ) ) return false; }
		return true;

	}

	if ( size === 3 && f.isColor === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 3 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.r ) || k[ o + 1 ] !== Math.fround( e.g ) || k[ o + 2 ] !== Math.fround( e.b ) ) return false; }
		return true;

	}

	if ( size === 4 && f.isVector4 === true ) {

		for ( let i = 0, o = 0; i < n; i ++, o += 4 ) { const e = v[ i ]; if ( k[ o ] !== Math.fround( e.x ) || k[ o + 1 ] !== Math.fround( e.y ) || k[ o + 2 ] !== Math.fround( e.z ) || k[ o + 3 ] !== Math.fround( e.w ) ) return false; }
		return true;

	}

	return false;

}

function setValueV1fArray( gl, v ) {

	if ( listKept( this, v ) ) return;
	gl.uniform1fv( this.addr, v );
` },
  ...[[2, 'V2f', 'gl.uniform2fv( this.addr, data )'], [3, 'V3f', 'gl.uniform3fv( this.addr, data )'], [4, 'V4f', 'gl.uniform4fv( this.addr, data )'], [4, 'M2', 'gl.uniformMatrix2fv( this.addr, false, data )'], [9, 'M3', 'gl.uniformMatrix3fv( this.addr, false, data )'], [16, 'M4', 'gl.uniformMatrix4fv( this.addr, false, data )']].map(([n, k, call]) => ({
    what: `and so ${k} lists`, orig: `function setValue${k}Array( gl, v ) {\n\n\tconst data = flatten( v, this.size, ${n} );\n\n\t${call};\n`, ours: `function setValue${k}Array( gl, v ) {\n\n${k === 'V3f' || k === 'V4f' ? `\tif ( vectorsKept( this, v, ${n} ) ) return;\n` : ''}\tconst data = flatten( v, this.size, ${n} );\n\n\tif ( listKept( this, data ) ) return;\n\t${call};\n` })),
  { what: 'a material keeps the last programs it was answered with, beside everything the answers were made from',
    orig: '\t\tfunction getProgram( material, scene, object ) {\n',
    ours: `		/* encounters v34.0 (tools/patchthree.mjs): THE PROGRAM ASKED FOR AGAIN. What an answer of getProgram is made from: the counts of this drawing's lights and shadows... */
		function lightsKey( ls ) {

			if ( ls.encKeyOf !== ls.version ) {

				ls.encKeyOf = ls.version;
				ls.encKey = ls.directional.length + ',' + ls.point.length + ',' + ls.spot.length + ',' + ls.spotLightMap.length + ',' + ls.rectArea.length + ',' + ls.hemi.length + ',' + ls.directionalShadowMap.length + ',' + ls.pointShadowMap.length + ',' + ls.spotShadowMap.length + ',' + ls.numSpotLightShadowsWithMaps + ',' + ls.numLightProbes;

			}

			return ls.encKey;

		}

		/* ...and everything else, each as it stood when the answer was given (a physical or raw material goes three's own way, and so does anything batched or clipped) */
		function answerFits( a, material, scene, object, key, shadows, grids ) {

			const g = object.geometry, at = g.attributes, mo = g.morphAttributes, list = mo.position || mo.normal || mo.color, target = _currentRenderTarget;
			return a.version === material.version && a.key === key && a.shadows === shadows && a.grids === grids && a.xr === ( target !== null && target.isXRRenderTarget === true ) && a.screen === ( target === null )
				&& a.space === _this.outputColorSpace && a.tone === _this.toneMapping && a.sm === _this.shadowMap.enabled && a.smt === _this.shadowMap.type && a.reversed === state.buffers.depth.getReversed()
				&& a.fog === scene.fog && a.environment === scene.environment && a.envMap === material.envMap
				&& a.instanced === ( object.isInstancedMesh === true ) && a.instanceColor === ( object.isInstancedMesh === true && object.instanceColor !== null ) && a.instanceMorph === ( object.isInstancedMesh === true && object.morphTexture !== null )
				&& a.skinned === ( object.isSkinnedMesh === true ) && a.points === ( object.isPoints === true ) && a.uv === ( at.uv !== undefined ) && a.normal === ( at.normal !== undefined ) && a.position === ( at.position !== undefined )
				&& a.tangent === ( at.tangent !== undefined ) && a.alphas === ( at.color !== undefined && at.color.itemSize === 4 )
				&& a.mp === ( mo.position !== undefined ) && a.mn === ( mo.normal !== undefined ) && a.mc === ( mo.color !== undefined ) && a.mt === ( list !== undefined ? list.length : 0 )
				&& a.side === material.side && a.transparent === material.transparent && a.blending === material.blending && a.a2c === material.alphaToCoverage && a.alphaTest === ( material.alphaTest > 0 ) && a.alphaHash === material.alphaHash
				&& a.toneMapped === material.toneMapped && a.foggy === material.fog && a.vertexColors === material.vertexColors && a.flat === material.flatShading && a.wire === material.wireframe && a.dither === material.dithering && a.premultiplied === material.premultipliedAlpha
				&& a.map === material.map && a.alphaMap === material.alphaMap && a.normalMap === material.normalMap && a.bumpMap === material.bumpMap && a.emissiveMap === material.emissiveMap && a.roughnessMap === material.roughnessMap && a.metalnessMap === material.metalnessMap
				&& a.aoMap === material.aoMap && a.lightMap === material.lightMap && a.displacementMap === material.displacementMap && a.specularMap === material.specularMap && a.gradientMap === material.gradientMap && a.matcap === material.matcap
				&& a.vs === material.vertexShader && a.fs === material.fragmentShader && a.defines === material.defines && a.keyOf === material.customProgramCacheKey && a.hook === material.onBeforeCompile;

		}

		function answerKept( material, materialProperties, scene, object, program, parameters ) {

			if ( material.isMeshPhysicalMaterial === true || material.isRawShaderMaterial === true || material.isNodeMaterial === true || object.isBatchedMesh === true || clipping.numPlanes !== 0 || object.geometry === undefined ) return;

			const lights = currentRenderState.state.lights.state, g = object.geometry, at = g.attributes, mo = g.morphAttributes, list = mo.position || mo.normal || mo.color, target = _currentRenderTarget, keep = materialProperties.encAnswers || ( materialProperties.encAnswers = [] );
			/* (a material whose version goes up at every drawing, three's own two-sided see-through ones, is never answered from here: after two dozen such it is left alone) */
			if ( keep.length > 0 && keep[ 0 ].version !== material.version ) { keep.length = 0; materialProperties.encTurned = ( materialProperties.encTurned || 0 ) + 1; }
			if ( materialProperties.encTurned > 24 ) return;
			if ( keep.length > 23 || ( keep.length > 0 && keep[ 0 ].uniforms !== materialProperties.uniforms ) ) keep.length = 0;
			const p = {};
			for ( const k of ANSWER_COMMON ) p[ k ] = parameters[ k ];
			keep.push( { version: material.version, key: lightsKey( lights ), shadows: currentRenderState.state.shadowsArray.length, grids: currentRenderState.state.lightProbeGridArray.length, xr: target !== null && target.isXRRenderTarget === true, screen: target === null,
				space: _this.outputColorSpace, tone: _this.toneMapping, sm: _this.shadowMap.enabled, smt: _this.shadowMap.type, reversed: state.buffers.depth.getReversed(), fog: scene.fog, environment: scene.environment, envMap: material.envMap,
				instanced: object.isInstancedMesh === true, instanceColor: object.isInstancedMesh === true && object.instanceColor !== null, instanceMorph: object.isInstancedMesh === true && object.morphTexture !== null,
				skinned: object.isSkinnedMesh === true, points: object.isPoints === true, uv: at.uv !== undefined, normal: at.normal !== undefined, position: at.position !== undefined, tangent: at.tangent !== undefined, alphas: at.color !== undefined && at.color.itemSize === 4,
				mp: mo.position !== undefined, mn: mo.normal !== undefined, mc: mo.color !== undefined, mt: list !== undefined ? list.length : 0,
				side: material.side, transparent: material.transparent, blending: material.blending, a2c: material.alphaToCoverage, alphaTest: material.alphaTest > 0, alphaHash: material.alphaHash,
				toneMapped: material.toneMapped, foggy: material.fog, vertexColors: material.vertexColors, flat: material.flatShading, wire: material.wireframe, dither: material.dithering, premultiplied: material.premultipliedAlpha,
				map: material.map, alphaMap: material.alphaMap, normalMap: material.normalMap, bumpMap: material.bumpMap, emissiveMap: material.emissiveMap, roughnessMap: material.roughnessMap, metalnessMap: material.metalnessMap,
				aoMap: material.aoMap, lightMap: material.lightMap, displacementMap: material.displacementMap, specularMap: material.specularMap, gradientMap: material.gradientMap, matcap: material.matcap,
				vs: material.vertexShader, fs: material.fragmentShader, defines: material.defines, keyOf: material.customProgramCacheKey, hook: material.onBeforeCompile, sky: materialProperties.envMap, program: program, parameters: p, uniforms: materialProperties.uniforms, uniformsList: null } );

		}

		/* the answer given before to the very same question: its program, wired to this drawing's own lights as getProgram wires it; null where there is none */
		function answerAgain( material, materialProperties, scene, object ) {

			const keep = materialProperties.encAnswers;
			if ( keep === undefined || clipping.numPlanes !== 0 || object.isBatchedMesh === true ) return null;

			const rs = currentRenderState.state, lights = rs.lights, key = lightsKey( lights.state ), shadows = rs.shadowsArray.length, grids = rs.lightProbeGridArray.length;
			const environment = ( material.isMeshStandardMaterial || material.isMeshLambertMaterial || material.isMeshPhongMaterial ) ? scene.environment : null;
			const usePMREM = material.isMeshStandardMaterial || ( material.isMeshLambertMaterial && ! material.envMap ) || ( material.isMeshPhongMaterial && ! material.envMap );
			const sky = environments.get( material.envMap || environment, usePMREM );
			let a = null;
			for ( let i = 0; i < keep.length; i ++ ) if ( keep[ i ].uniforms === materialProperties.uniforms && keep[ i ].sky === sky && answerFits( keep[ i ], material, scene, object, key, shadows, grids ) ) { a = keep[ i ]; break; }
			if ( a === null ) return null;

			materialProperties.environment = environment;
			materialProperties.fog = scene.fog;
			materialProperties.envMap = sky;
			materialProperties.envMapRotation = ( materialProperties.environment !== null && material.envMap === null ) ? scene.environmentRotation : material.envMapRotation;

			const uniforms = materialProperties.uniforms;
			if ( ! material.isShaderMaterial || material.clipping === true ) uniforms.clippingPlanes = clipping.uniform;
			updateCommonMaterialProperties( material, a.parameters );
			materialProperties.needsLights = materialNeedsLights( material );
			materialProperties.lightsStateVersion = lights.state.version;
			if ( materialProperties.needsLights ) wireLights( uniforms, lights.state );
			materialProperties.lightProbeGrid = grids > 0;
			materialProperties.currentProgram = a.program;
			if ( a.uniformsList === null ) a.uniformsList = WebGLUniforms.seqWithValue( a.program.getUniforms().seq, uniforms );
			materialProperties.uniformsList = a.uniformsList;

			return a.program;

		}

		/* a see-through thing with two sides is drawn twice, its back and then its front, and three calls it a new material each time (its version goes up, so its program is worked out from nothing, twice a drawing, for ever). Once it has answers kept, its program is only
		   asked for again, by the side it now shows: the colour space it was drawn for is forgotten, which is one of three's own reasons to ask */
		function sideTurned( material ) {

			const p = properties.get( material );
			if ( p.encAnswers !== undefined && p.__version === material.version ) p.outputColorSpace = ''; else material.needsUpdate = true;

		}

		function wireLights( uniforms, ls ) {

			uniforms.ambientLightColor.value = ls.ambient;
			uniforms.lightProbe.value = ls.probe;
			uniforms.directionalLights.value = ls.directional;
			uniforms.directionalLightShadows.value = ls.directionalShadow;
			uniforms.spotLights.value = ls.spot;
			uniforms.spotLightShadows.value = ls.spotShadow;
			uniforms.rectAreaLights.value = ls.rectArea;
			uniforms.ltc_1.value = ls.rectAreaLTC1;
			uniforms.ltc_2.value = ls.rectAreaLTC2;
			uniforms.pointLights.value = ls.point;
			uniforms.pointLightShadows.value = ls.pointShadow;
			uniforms.hemisphereLights.value = ls.hemi;
			uniforms.directionalShadowMatrix.value = ls.directionalShadowMatrix;
			uniforms.spotLightMatrix.value = ls.spotLightMatrix;
			uniforms.spotLightMap.value = ls.spotLightMap;
			uniforms.pointShadowMatrix.value = ls.pointShadowMatrix;

		}

		function getProgram( material, scene, object ) {
` },
  { what: 'the answer kept as it is given',
    orig: '\t\t\tmaterialProperties.currentProgram = program;\n\t\t\tmaterialProperties.uniformsList = null;\n\n\t\t\treturn program;\n',
    ours: '\t\t\tmaterialProperties.currentProgram = program;\n\t\t\tmaterialProperties.uniformsList = null;\n\n\t\t\tanswerKept( material, materialProperties, scene, object, program, parameters );      // encounters v34.0 (tools/patchthree.mjs)\n\n\t\t\treturn program;\n' },
  { what: 'and asked before three works it out again',
    orig: '\t\t\t\tprogram = getProgram( material, scene, object );\n\n\t\t\t\t// notify the node builder',
    ours: '\t\t\t\tprogram = answerAgain( material, materialProperties, scene, object ) || getProgram( material, scene, object );      // encounters v34.0 (tools/patchthree.mjs)\n\n\t\t\t\t// notify the node builder' },
  { what: 'what stands wholly outside the part of a picture that will be looked at is not sent',
    orig: '\t\t\t_frustum.setFromProjectionMatrix( _projScreenMatrix, WebGLCoordinateSystem, camera.reversedDepth );\n',
    ours: '\t\t\t_frustum.setFromProjectionMatrix( camera.encSeen ? seenPartOf( camera.encSeen, _projScreenMatrix ) : _projScreenMatrix, WebGLCoordinateSystem, camera.reversedDepth );      // encounters v34.0 (tools/patchthree.mjs)\n' },
  { what: 'one number for every list begun',
    orig: 'function WebGLRenderList() {\n',
    ours: '/* encounters v34.0 (tools/patchthree.mjs): one number for every list begun, whichever scene\'s it is */\nlet _encTurn = 0;\n\nfunction WebGLRenderList() {\n' },
  { what: 'who stands in front is drawn first: the list begun',
    orig: '\tfunction init() {\n\n\t\trenderItemsIndex = 0;\n\n\t\topaque.length = 0;\n',
    ours: '\tfunction init( front ) {\n\n\t\trenderItemsIndex = 0;\n\t\tranked = plain = false; limit = front > 0 ? front : 0; turn = ++ _encTurn;      // encounters v34.0 (tools/patchthree.mjs)\n\n\t\topaque.length = 0;\n' },
  { what: 'and how far the near reaches, if the engine asks for that order too',
    orig: '\t\t\tcurrentRenderList.init();\n',
    ours: '\t\t\tcurrentRenderList.init( _this.encFront );      // encounters v34.0 (tools/patchthree.mjs)\n' },
  { what: 'its place in the list',
    orig: '\tconst opaque = [];\n\tconst transmissive = [];\n\tconst transparent = [];\n',
    ours: `\tconst opaque = [];
\tconst transmissive = [];
\tconst transparent = [];

\t/* encounters v34.0 (tools/patchthree.mjs): WHO STANDS IN FRONT IS DRAWN FIRST: each solid thing's own place among those of one renderOrder. \`plain\`: something here is painted by its turn and not by its depth, so the whole drawing keeps three's order */
\tlet ranked = false, plain = false, limit = 0, turn = 0;

\tfunction placeOf( item, object, material ) {

\t\titem.first = 0; item.reach = Infinity;
\t\tif ( object.renderOrder !== 0 ) return;
\t\tif ( material.depthTest !== true || material.depthWrite !== true || material.colorWrite !== true || material.blending > 1 || material.stencilWrite === true || material.depthFunc !== 3 ) { plain = true; return; }      // (blending 0, 1: none, the plain one. depthFunc 3: LessEqualDepth)
\t\tconst own = object.encFirst;
\t\titem.first = own !== undefined ? own : limit > 0 && object.isSkinnedMesh === true ? - 2 : 0;
\t\tif ( item.first !== 0 ) ranked = true;
\t\telse if ( limit > 0 ) {

\t\t\tconst ball = object.boundingSphere || item.geometry.boundingSphere, reach = ball ? item.z + ball.radius * object.matrixWorld.getMaxScaleOnAxis() : Infinity;
\t\t\tif ( reach < limit ) {

\t\t\t\titem.reach = reach; ranked = true;
\t\t\t\tif ( material.encTurn !== turn ) { material.encTurn = turn; material.encReach = reach; } else if ( reach > material.encReach ) material.encReach = reach;

\t\t\t}

\t\t}

\t}

\tfunction painterFirst( a, b ) {

\t\treturn a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || a.first - b.first || byReach( a, b ) || a.material.id - b.material.id || a.materialVariant - b.materialVariant || a.reach - b.reach || a.z - b.z || a.id - b.id;

\t}

\tfunction byReach( a, b ) {

\t\tif ( a.reach === Infinity ) return b.reach === Infinity ? 0 : 1;
\t\treturn b.reach === Infinity ? - 1 : a.material.encReach - b.material.encReach;

\t}
` },
  { what: 'each solid thing given it',
    orig: '\t\t\topaque.push( renderItem );\n',
    ours: '\t\t\tplaceOf( renderItem, object, material );      // encounters v34.0 (tools/patchthree.mjs)\n\t\t\topaque.push( renderItem );\n' },
  { what: 'and the list laid by it',
    orig: '\t\tif ( opaque.length > 1 ) opaque.sort( customOpaqueSort || painterSortStable );\n',
    ours: '\t\tif ( opaque.length > 1 ) opaque.sort( customOpaqueSort || ( ranked === true && plain === false ? painterFirst : painterSortStable ) );      // encounters v34.0 (tools/patchthree.mjs)\n' },
  { what: 'a two-sided see-through thing turned over is not a new material',
    orig: '\t\t\t\tmaterial.side = BackSide;\n\t\t\t\tmaterial.needsUpdate = true;\n\t\t\t\t_this.renderBufferDirect( camera, scene, geometry, material, object, group );\n\n\t\t\t\tmaterial.side = FrontSide;\n\t\t\t\tmaterial.needsUpdate = true;\n',
    ours: '\t\t\t\tmaterial.side = BackSide;\n\t\t\t\tsideTurned( material );      // encounters v34.0 (tools/patchthree.mjs)\n\t\t\t\t_this.renderBufferDirect( camera, scene, geometry, material, object, group );\n\n\t\t\t\tmaterial.side = FrontSide;\n\t\t\t\tsideTurned( material );\n' },
  { what: 'what three copies of an answer onto its material',
    orig: 'class WebGLRenderer {\n',
    ours: '/* encounters v34.0 (tools/patchthree.mjs): the parameters updateCommonMaterialProperties copies onto a material: all of an answer that is kept */\nconst ANSWER_COMMON = [ \'outputColorSpace\', \'batching\', \'batchingColor\', \'instancing\', \'instancingColor\', \'instancingMorph\', \'skinning\', \'morphTargets\', \'morphNormals\', \'morphColors\', \'morphTargetsCount\', \'numClippingPlanes\', \'numClipIntersection\', \'vertexAlphas\', \'vertexTangents\', \'toneMapping\' ];\n\n/* encounters v34.0: a drawing of which only a part will be looked at (a mirror\'s picture behind its glass, a film between its bars) says which: `camera.encSeen` { x0, y0, x1, y1 }, 0 to 1 across and up. The picture\'s own numbers are not touched; only what is looked for in it is that part */\nconst _encSeen = new Matrix4();\nfunction seenPartOf( s, m ) {\n\n\tconst hx = Math.max( 1e-4, s.x1 - s.x0 ), hy = Math.max( 1e-4, s.y1 - s.y0 );\n\treturn _encSeen.set( 1 / hx, 0, 0, ( 1 - s.x0 - s.x1 ) / hx, 0, 1 / hy, 0, ( 1 - s.y0 - s.y1 ) / hy, 0, 0, 1, 0, 0, 0, 0, 1 ).multiply( m );\n\n}\n\nclass WebGLRenderer {\n' },
  { what: 'what is the same for all is sent to a program once',
    orig: '\t\t\tconst u = seq[ i ],\n\t\t\t\tv = values[ u.id ];\n\n\t\t\tif ( v.needsUpdate !== false ) {\n',
    ours: '\t\t\tconst u = seq[ i ],\n\t\t\t\tv = values[ u.id ];\n\n\t\t\tif ( v.encVer !== undefined ) { if ( u.encVer === v.encVer ) continue; u.encVer = v.encVer; }      // encounters v35.0 (tools/patchthree.mjs): the place\'s light (src/place) is the same thirty numbers for every thing of a picture; whoever keeps such numbers gives them a version, a new one when they change, and a program that has it is not sent them again\n\t\t\tif ( v.needsUpdate !== false ) {\n' },
];
let src = fs.readFileSync(file, 'utf8'); const count = (s, t) => s.split(t).length - 1, did = [], had = [];
for (const P of PATCHES) {
  const o = count(src, P.orig), u = count(src, P.ours);
  if (u === 1 && o === (P.ours.includes(P.orig) ? count(P.ours, P.orig) : 0)) { had.push(P.what); continue; }
  if (o !== 1 || u !== 0) throw new Error(`patchthree: "${P.what}": three's own lines not found exactly once in ${file} (theirs ${o}, ours ${u}) — three changed; redo the patch, never drop it`);
  if (P.before) { const at = src.indexOf(P.orig); if (!P.before.test(src.slice(Math.max(0, at - 400), at))) throw new Error('patchthree: "' + P.what + '": the line no longer stands where it stood in ' + file + ' — redo the patch for this three'); }
  src = src.replace(P.orig, () => P.ours); did.push(P.what);
}
if (did.length) { const tmp = file + '.enc'; fs.writeFileSync(tmp, src); fs.renameSync(tmp, file); }      // (a new file laid over the old one, never written into it: a kept copy of the project may share its bytes)
console.log(did.length ? 'patchthree: patched — ' + path.basename(file) + ': ' + did.length + ' places (' + did.join('; ') + ')' : 'patchthree: already patched — ' + path.basename(file));
