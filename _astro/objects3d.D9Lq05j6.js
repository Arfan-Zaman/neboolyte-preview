import{B as e,C as t,D as n,E as r,F as i,G as a,H as o,I as s,N as c,O as l,P as u,S as d,T as f,U as p,V as m,W as h,_ as g,b as ee,c as _,d as v,f as y,g as te,h as b,i as x,j as S,k as ne,l as C,m as re,n as ie,o as ae,p as oe,r as se,s as ce,t as le,u as w,v as T,w as E,x as D,y as ue,z as O}from"./three.module.DnD-bZ6c.js";var k=new h;function A(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;k.copy(t),k[r]=0,k.normalize();let l=.5*o/(o+s),u=1-k.angleTo(e)/c;return Math.sign(k[n])===1?u*l:s/(o+s)+l+l*(1-u)}var de=class e extends se{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new h,c=new h,l=new h(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new h,g=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=A(m,c,`z`,`y`,i,n),f[a+1]=1-A(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-A(m,c,`z`,`y`,i,n),f[a+1]=1-A(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-A(m,c,`x`,`z`,i,e),f[a+1]=A(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-A(m,c,`x`,`z`,i,e),f[a+1]=1-A(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-A(m,c,`x`,`y`,i,e),f[a+1]=1-A(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=A(m,c,`x`,`y`,i,e),f[a+1]=1-A(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},j={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},M=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},N=new r(-1,1,1,-1,0,1),P=new class extends x{constructor(){super(),this.setAttribute(`position`,new b([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new b([0,2,0,0,2,0],2))}},F=class{constructor(e){this._mesh=new D(P,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,N)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},I=class extends M{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof u?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=o.clone(e.uniforms),this.material=new u({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new F(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},L=class extends M{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},R=class extends M{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},fe=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new p);this._width=n.width,this._height=n.height,t=new a(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:T}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new I(j),this.copyPass.material.blending=0,this.timer=new O}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}L!==void 0&&(r instanceof L?n=!0:r instanceof R&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new p);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},pe=class extends M{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},z={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},B=class e extends M{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new p(256,256):new p(e.x,e.y),this.clearColor=new _(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new a(i,s,{type:T,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new a(i,s,{type:T,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new a(i,s,{type:T,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),s=Math.round(s/2)}let c=z;this.highPassUniforms=o.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new u({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new p(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new h(1,1,1),new h(1,1,1),new h(1,1,1),new h(1,1,1),new h(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=o.clone(j.uniforms),this.blendMaterial=new u({uniforms:this.copyUniforms,vertexShader:j.vertexShader,fragmentShader:j.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _,this._oldClearAlpha=1,this._basic=new d,this._fsQuad=new F(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new p(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new u({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new p(.5,.5)},direction:{value:new p(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new u({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};B.BlurDirectionX=new p(1,0),B.BlurDirectionY=new p(0,1);var V={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},me=class extends M{constructor(){super(),this.isOutputPass=!0,this.uniforms=o.clone(V.uniforms),this.material=new S({name:V.name,uniforms:this.uniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader}),this._fsQuad=new F(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},C.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},he=[`websites`,`search`,`social`,`ads`,`automation`,`ai-agents`,`custom-systems`,`reporting`];function ge(r,o={}){let u;try{u=new ie({canvas:r,antialias:!1,alpha:!1,powerPreference:`high-performance`})}catch{return null}let b=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.documentElement.classList.contains(`calm`),x=o.small??innerWidth<760;u.setPixelRatio(Math.min(devicePixelRatio,x?1.5:2)),u.toneMapping=4,u.toneMappingExposure=1.55,u.shadowMap.enabled=!0,u.shadowMap.type=2;let S=new c,C=new c;S.background=new _(923168),S.fog=new te(923168,7,13),C.add(new D(new s(20,32,16),new d({color:2898248,side:1})));let O=(e,t,n,r,i)=>{let a=new D(new ne(e,t),new d({color:new _(r).multiplyScalar(i),side:2}));a.position.set(...n),a.lookAt(0,0,0),C.add(a)};O(16,6,[0,12,6],0xffffff,3.6),O(3,14,[-13,1,5],0xbcd0ea,2.2),O(2.5,10,[13,-2,3],0xe8edf3,1.4),O(10,2,[0,-11,6],9413306,.9),O(18,9,[0,1,15],0xdde3ea,.9),O(4,3,[9,8,7],0xdfff3c,1.4);let k=new le(u);S.environment=k.fromScene(C,.04).texture,k.dispose();let A=new l(28,1.6,.1,50);A.position.set(0,.45,5.2),A.lookAt(0,-.05,0);let j=new y(0xffffff,2.2);j.position.set(-3,5,4),j.castShadow=!0,j.shadow.mapSize.set(x?1024:2048,x?1024:2048),Object.assign(j.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:1,far:14}),j.shadow.bias=-6e-4,j.shadow.radius=6,S.add(j);let M=new y(0x9fb4d0,1.6);M.position.set(4,1,-4),S.add(M),S.add(new ue(0xe6eef6,1844786,1.3));let N=new y(0xcfe0f2,.9);N.position.set(3,2,5),S.add(N);let P=new D(new ce(5,64),new E({color:1515563,metalness:.8,roughness:.4,envMapIntensity:.8}));P.rotation.x=-Math.PI/2,P.position.y=-1.12,P.receiveShadow=!0,S.add(P);let F=new D(new e(1.62,.006,8,160),new d({color:new _(0xdfff3c).multiplyScalar(1.3)}));F.rotation.x=Math.PI/2,F.position.y=-1.112,S.add(F);let I=new D(new e(1.82,.012,10,160),new E({color:0xd3d9e1,metalness:1,roughness:.2}));I.rotation.x=Math.PI/2,I.position.y=-1.112,S.add(I);for(let e=0;e<48;e++){let t=e/48*Math.PI*2,n=new D(new se(e%4?.03:.07,.004,.006),I.material);n.position.set(Math.cos(t)*1.72,-1.115,Math.sin(t)*1.72),n.rotation.y=-t,S.add(n)}let L={chrome:new t({color:0xd3d9e1,metalness:1,roughness:.16,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:1.5}),graphite:new t({color:4608607,metalness:.85,roughness:.32,clearcoat:.4,clearcoatRoughness:.3,envMapIntensity:1}),screen:new t({color:1186340,metalness:.5,roughness:.14,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.1}),glass:new t({color:0xeaf2fa,metalness:0,roughness:.05,transmission:.86,thickness:.25,ior:1.45,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3}),lemon:new E({color:1382410,emissive:0xdfff3c,emissiveIntensity:1.5,roughness:.3,metalness:.2})},R=(e,t,n,r=.02)=>new de(e,t,n,4,Math.min(r,e/2,t/2,n/2)),z=(e,t)=>{let n=new D(e,t);return n.castShadow=!0,n.receiveShadow=t!==L.glass,n},V=(e,t,n,r,i)=>(t.position.set(n,r,i),e.add(t),t),ge=new v(.014,.014,.012,12),H=new s(.014,12,8),_e=(e,t,n,r)=>{for(let i of[-1,1])for(let a of[-1,1]){let o=z(ge,L.chrome);o.rotation.x=Math.PI/2,V(e,o,i*(t/2-.045),a*(n/2-.045),r)}},U=(e,t,n,r,i,a,o=.045,s=L.chrome)=>{for(let c=0;c<t;c++){let l=c===t-1;V(e,z(R(n*(l?.6:1),.014,.008,.004),s),r-(l?n*.2:0),i-c*o,a)}},W=(e,t,n,r,i,a=.045)=>{for(let o=0;o<t;o++)V(e,z(H,o===0?L.lemon:L.chrome),n+o*a,r,i)},ve=(e,t,r)=>{let a=new i,o=t*4;for(let t=0;t<=o;t++){let n=t/o*Math.PI*2,r=t%4<2?e*1.14:e*.9;t?a.lineTo(Math.cos(n)*r,Math.sin(n)*r):a.moveTo(Math.cos(n)*r,Math.sin(n)*r)}let s=new n;s.absarc(0,0,e*.3,0,Math.PI*2,!0),a.holes.push(s);for(let t=0;t<5;t++){let r=t/5*Math.PI*2,i=new n;i.absarc(Math.cos(r)*e*.6,Math.sin(r)*e*.6,e*.14,0,Math.PI*2,!0),a.holes.push(i)}let c=new re(a,{depth:r,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:3,curveSegments:24});return c.translate(0,0,-r/2),c},ye=()=>{let e=new i;e.moveTo(0,-.16),e.bezierCurveTo(-.28,.02,-.16,.24,0,.1),e.bezierCurveTo(.16,.24,.28,.02,0,-.16);let t=new re(e,{depth:.06,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:4,curveSegments:24});return t.translate(0,0,-.03),t},be=t=>{let n=new g,r=[],i,a=(e,t,i=[0,0,0],a=0,o=[0,0,0],s={})=>{e.position.set(...t),n.add(e);let c={o:e,home:new h(...t),off:new h(...i),rot:new oe(...o),delay:a,...s};return r.push(c),e},o=e=>{let t=a(z(R(.74,1.5,.08,.09),L.graphite),[e,0,0],[-.8,0,0],0,[0,-.9,0]);V(t,z(R(.014,.18,.03,.006),L.chrome),.374,.3,0),V(t,z(R(.014,.09,.03,.006),L.chrome),-.374,.4,0),V(t,z(R(.014,.09,.03,.006),L.chrome),-.374,.26,0),V(t,z(R(.22,.012,.012,.005),L.chrome),0,-.68,.056),V(t,z(R(.12,.012,.03,.005),L.screen),0,-.752,0),a(z(R(.66,1.4,.02,.06),L.screen),[e,0,.04],[-.8,0,.3],.08,[0,-.9,0]),a(z(R(.2,.03,.02,.01),L.graphite),[e,.64,.052],[0,.4,.2],.2)};if(t===`websites`){let t=a(z(R(1.76,.07,1.14,.035),L.graphite),[0,-.56,.3],[0,-.7,.2],0);for(let e of[-1,1]){for(let n of[-1,1])V(t,z(new v(.04,.04,.02,16),L.screen),e*.74,-.04,n*.44);V(t,z(R(.012,.022,.1,.004),L.screen),e*.878,0,-.25),V(t,z(R(.012,.022,.05,.004),L.screen),e*.878,0,-.08)}V(t,z(R(1.5,.006,.006,.002),L.chrome),0,.036,.52),W(t,3,.66,.036,.5);let n=z(new v(.03,.03,1.4,24),L.chrome);n.rotation.z=Math.PI/2,a(n,[0,-.515,-.25],[0,.4,-.6],.06);let r=new ee(R(.105,.022,.08,.01),L.chrome,52),o=new f;r.castShadow=!0;for(let e=0;e<4;e++)for(let t=0;t<13;t++)o.position.set(-.75+t*.125,0,-.16+e*.105),o.updateMatrix(),r.setMatrixAt(e*13+t,o.matrix);a(r,[0,-.512,.2],[0,.6,0],.25),a(z(R(.52,.012,.3,.02),L.screen),[0,-.52,.66],[0,.4,.3],.3);{let e=a(z(R(1.76,1.14,.05,.035),L.graphite),[0,.05,-.27],[0,.5,-.9],.08,[-.9,0,0]);V(e,z(R(1.76,.014,.056,.006),L.chrome),0,.565,0),V(e,z(new s(.012,12,8),L.chrome),0,.535,.03)}a(z(R(1.62,1,.02,.02),L.screen),[0,.05,-.24],[0,.5,-.5],.14,[-.9,0,0]);{let t=a(z(R(1.46,.07,.02,.012),L.chrome),[0,.46,-.215],[0,.2,1.3],.34);for(let e=0;e<3;e++)V(t,z(H,e?L.screen:L.lemon),-.68+e*.045,0,.012);for(let e=0;e<3;e++)V(t,z(R(.12,.016,.008,.004),L.screen),.3+e*.16,0,.012);let n=a(z(R(.78,.5,.03,.02),L.glass),[-.34,.11,-.2],[-.7,.1,1.5],.42,[0,.6,0]);V(n,z(new e(.05,.012,10,28),L.chrome),-.24,.13,.02);for(let[e,t,r]of[[.08,-.13,.2],[-.14,-.17,.14]]){let i=z(new w(r,r*1.1,4),L.chrome);i.scale.z=.08,V(n,i,e,t,.02)}}a(z(R(.5,.05,.02,.01),L.chrome),[.44,.3,-.215],[.6,.2,1.2],.5),a(z(R(.38,.05,.02,.01),L.chrome),[.38,.2,-.215],[.6,.1,1.3],.54);let c=a(z(R(.44,.14,.05,.03),L.lemon),[.41,0,-.195],[.5,0,1.9],.72);for(let e=0;e<3;e++){let t=a(z(R(.44,.2,.02,.015),L.glass),[-.5+e*.5,-.3,-.21],[(e-1)*.5,-.3,1.2+e*.2],.56+e*.05);U(t,3,.3,0,.045,.014)}{let e=z(new w(.04,.11,3),L.chrome);e.rotation.set(0,0,.6),a(e,[.6,-.1,-.13],[.9,-.6,1.4],.92)}i=(e,t)=>{c.scale.setScalar(t*(1+Math.sin(e*2.4)*.04))}}else if(t===`search`){for(let e=0;e<4;e++){let t=a(z(R(1.6,.2,.05,.03),e===0?L.glass:L.graphite),[.12,.62-e*.32,-.5],[1.4,0,-.4],.05+e*.07);V(t,z(new s(.05,16,12),e===0?L.lemon:L.chrome),-.64,0,.03),U(t,2,.66,-.16,.03,.03,.06);for(let n=0;n<5;n++)V(t,z(H,e===0?L.lemon:L.chrome),.48+n*.05,0,.03);e===0&&a(z(R(.04,.2,.07,.015),L.lemon),[-.68,.62,-.5],[1.4,0,-.4],.12)}{let t=a(z(new e(.58,.07,28,96),L.chrome),[-.15,.14,.15],[-.6,.5,1.4],.3,[.8,.8,0]);V(t,z(new e(.5,.012,10,96),L.graphite),0,0,.05),V(t,z(new e(.66,.008,8,96),L.graphite),0,0,0)}let t=z(new v(.53,.53,.035,72),L.glass);t.rotation.x=Math.PI/2,a(t,[-.15,.14,.15],[-.6,.5,1.8],.38);let n=new g,r=z(new v(.075,.085,.72,40),L.graphite);r.position.y=-.36,n.add(r);for(let t=0;t<5;t++){let r=z(new e(.086,.012,10,40),L.chrome);r.rotation.x=Math.PI/2,r.position.y=-.16-t*.1,n.add(r)}{let e=z(new s(.092,24,16),L.chrome);e.position.y=-.74,n.add(e);let t=z(new v(.1,.082,.1,32),L.chrome);t.position.y=-.04,n.add(t)}n.rotation.z=.75,a(n,[.28,-.29,.15],[.8,-.8,.6],.46);let o=new g,c=z(new s(.17,40,28),L.lemon),l=z(new w(.135,.3,40),L.lemon);l.rotation.x=Math.PI,l.position.y=-.22,o.add(c,l);let u=z(new s(.06,24,16),L.screen);u.position.z=.14,o.add(u),a(o,[-.15,.3,.16],[0,1.6,0],.72),i=(e,t)=>{o.position.y+=Math.abs(Math.sin(e*1.6))*.035*t}}else if(t===`social`){o(-.62);{let t=a(z(R(.56,.56,.02,.03),L.glass),[-.62,.22,.062],[-.4,0,1.2],.28);V(t,z(new e(.06,.012,10,28),L.chrome),-.15,.13,.014);for(let[e,n,r]of[[.06,-.12,.17],[-.12,-.15,.12]]){let i=z(new w(r,r*1.1,4),L.chrome);i.scale.z=.08,V(t,i,e,n,.014)}}a(z(R(.5,.045,.015,.01),L.chrome),[-.65,-.22,.058],[0,-.3,.8],.34),a(z(R(.36,.045,.015,.01),L.chrome),[-.72,-.32,.058],[0,-.3,.9],.38);let t=[];for(let e=0;e<5;e++){let n=e/4,r=-.05+n*1.05,i=-.35+Math.sin(n*Math.PI)*.75-n*.1,o=.25+Math.sin(n*3)*.2;t.push(a(z(R(.34,.34,.045,.04),e===4?L.lemon:L.glass),[r,i,o],[-.6-n,0,0],.4+e*.09,[0,0,1.2])),t[e].rotation.set(.1,-.35+n*.3,.12-n*.2);let s=e===4?L.screen:L.chrome;V(t[e],z(R(.24,.13,.01,.01),s),0,.06,.026),U(t[e],2,.22,0,-.06,.026,.04,s),V(t[e],z(H,e===4?L.screen:L.lemon),.12,.135,.026)}let n=a(z(ye(),L.lemon),[.98,.78,.35],[.4,.8,.4],.86);i=(e,r)=>{t.forEach((t,n)=>{t.position.y+=Math.sin(e*1.3+n)*.025*r}),n.scale.setScalar(r*(1+Math.max(0,Math.sin(e*3.2))*.14))}}else if(t===`ads`){let t=z(new v(.95,.95,.05,96),L.graphite);t.rotation.x=Math.PI/2;for(let e=0;e<48;e++){let n=e/48*Math.PI*2,r=z(R(e%4?.04:.08,.012,.012,.004),L.chrome);r.rotation.y=-n,V(t,r,Math.cos(n)*.9,.03,Math.sin(n)*.9)}a(t,[0,.12,-.06],[0,0,-1.2],0),[.84,.57,.3].forEach((t,n)=>a(z(new e(t,.05,24,96),L.chrome),[0,.12,0],[0,0,1.2+n*.5],.14+n*.1,[0,0,1.5*(n%2?1:-1)]));let n=a(z(new s(.12,40,28),L.lemon),[0,.12,.02],[0,0,1.6],.46);a(z(new v(.05,.07,.3,32),L.graphite),[0,-.96,-.1],[0,-.5,0],.05),a(z(R(.8,.06,.46,.03),L.graphite),[0,-1.08,-.1],[0,-.5,0],.02);let r=new g,o=z(new v(.022,.022,1.15,20),L.chrome);o.position.y=.6,r.add(o);let c=z(new w(.055,.2,28),L.lemon);c.rotation.x=Math.PI,c.position.y=.08,r.add(c);for(let e=0;e<3;e++){let t=z(R(.012,.26,.12,.005),L.lemon);t.position.y=1.08,t.rotation.y=e/3*Math.PI*2,t.position.x=Math.sin(t.rotation.y)*.05,t.position.z=Math.cos(t.rotation.y)*.05,r.add(t)}r.rotation.set(1,0,-.55),a(r,[0,.12,.1],[1.7,1.3,3.2],.74),i=(e,t)=>{n.scale.setScalar(t*(1+Math.sin(e*2.6)*.06)),r.rotation.z=-.55+Math.sin(e*9)*.006*t}}else if(t===`automation`){{let e=a(z(R(2,.07,.6,.03),L.graphite),[0,-1.02,0],[0,-.5,0],0);W(e,5,-.9,.04,.26,.06),V(e,z(R(1.9,.008,.008,.003),L.chrome),0,.038,.2),V(e,z(R(1.9,.008,.008,.003),L.chrome),0,.038,-.2),_e(e,2,.6,0)}let t=[[-.56,-.12,.46,14,0],[.24,.37,.3,9,.18],[.73,-.22,.25,8,.36]],n=[];t.forEach(([t,r,i,o,s],c)=>{a(z(new v(.045,.045,.9+r,24),L.graphite),[t,(r-1)/2-.05,-.14],[0,-.8,0],.06+s),n.push(a(z(ve(i,o,.13),L.chrome),[t,r,0],[0,.2,1.6+c*.4],.2+s,[0,0,2.5]));for(let e=0;e<6;e++){let t=e/6*Math.PI*2,r=z(new v(i*.035,i*.035,.16,10),L.graphite);r.rotation.x=Math.PI/2,V(n[c],r,Math.cos(t)*i*.4,Math.sin(t)*i*.4,0)}V(n[c],z(new e(i*.82,.008,8,64),L.graphite),0,0,.07);let l=z(new v(i*.24,i*.24,.17,40),c===0?L.lemon:L.graphite);l.rotation.x=Math.PI/2,a(l,[t,r,.01],[0,0,2.2],.44+s)}),i=(e,t)=>{let r=e*.7*t;n[0].rotation.z=r,n[1].rotation.z=-r*(14/9)+.2,n[2].rotation.z=r*1.75+.05}}else if(t===`ai-agents`){o(-.72);let t=a(z(new e(.1,.024,16,48),L.lemon),[-.72,-.46,.06],[0,-.4,.8],.3);a(z(R(.5,.05,.015,.01),L.chrome),[-.72,.3,.058],[0,.3,.8],.26),a(z(R(.36,.05,.015,.01),L.chrome),[-.72,.2,.058],[0,.3,.9],.3);let n=[];for(let t=0;t<3;t++){let r=z(new e(.3+t*.22,.03,16,64,1.7),L.chrome);r.rotation.z=-.85,n.push(a(r,[-.36,.05,.08],[-.5,0,0],.4+t*.1))}let r=new g,c=z(R(.66,.44,.12,.12),L.lemon),l=z(new w(.09,.2,4),L.lemon);l.position.set(-.2,-.28,0),l.rotation.z=2.6,r.add(c,l);for(let e=0;e<3;e++){let t=z(new s(.045,20,14),L.screen);t.position.set(-.17+e*.17,0,.07),r.add(t)}a(r,[.7,.44,.12],[.8,.6,.6],.66);{let t=a(z(R(.62,.54,.05,.04),L.glass),[.74,-.36,.06],[.9,-.5,.4],.72);V(t,z(R(.62,.07,.06,.02),L.chrome),0,.235,0);for(let n of[-1,1])V(t,z(new e(.03,.008,8,20),L.graphite),n*.18,.28,0)}for(let e=0;e<3;e++)for(let t=0;t<3;t++)a(z(R(.14,.11,.03,.02),e===1&&t===2?L.lemon:L.chrome),[.56+t*.18,-.22-e*.14,.1],[.9,-.5,.9],.78+(e*3+t)*.012);i=(e,i)=>{n.forEach((t,n)=>{let r=1+Math.max(0,Math.sin(e*3-n*.9))*.07;t.scale.setScalar(i*r)}),t.scale.setScalar(i*(1+Math.sin(e*6)*.08)),r.position.y+=Math.sin(e*1.4)*.02*i}}else if(t===`custom-systems`){{let e=a(z(R(2.1,.07,.9,.03),L.graphite),[0,-.72,0],[0,-.5,0],0);W(e,6,-.95,.04,.4,.06),V(e,z(R(2,.008,.008,.003),L.chrome),0,.038,.34);for(let t of[-1,1])V(e,z(new v(.05,.05,.03,16),L.screen),t*.9,-.05,0)}let t=[L.chrome,L.graphite,L.glass,L.graphite,L.chrome,L.graphite];for(let n=0;n<2;n++)for(let r=0;r<3;r++){let i=n*3+r,o=-.6+r*.6,s=.32-n*.6,c=[(r-1)*1.1,n?-.3:.9,.5+i%2*.6],l=.1+i*.08;{let e=a(z(R(.54,.54,.54,.07),t[i]),[o,s,0],c,l,[.8*(i%2?1:-1),1.2,0]);t[i]!==L.glass&&(_e(e,.54,.54,.272),W(e,2,-.19,.215,.272)),V(e,z(R(.5,.008,.008,.003),L.chrome),0,-.22,.272)}let u=(e,t=0,n=0)=>a(e,[o+t,s+n,.28],[c[0],c[1],c[2]+.9],l+.22);if(i===0)u(z(new e(.14,.028,16,48),L.graphite));else if(i===1)u(z(R(.32,.32,.03,.04),L.lemon));else if(i===3)for(let e=0;e<3;e++)u(z(R(.07,.24,.04,.02),L.chrome),-.13+e*.13);else if(i===4){let e=z(new v(.15,.15,.05,48),L.screen);e.rotation.x=Math.PI/2,u(e)}else if(i===5)for(let e=0;e<3;e++)u(z(R(.32,.045,.04,.015),L.chrome),0,.12-e*.12);if(r<2){let e=z(new v(.035,.035,.07,20),L.lemon);e.rotation.z=Math.PI/2,a(e,[o+.3,s,0],[0,0,1.4],.86)}}for(let e of[-.6,0,.6])a(z(new v(.035,.035,.07,20),L.lemon),[e,.02,0],[0,0,1.4],.9)}else{{let e=a(z(R(2.1,.07,.8,.03),L.graphite),[0,-.78,0],[0,-.5,0],0);for(let t=0;t<6;t++)V(e,z(R(.16,.008,.012,.003),L.chrome),-.78+t*.31,.038,.3);W(e,4,.78,.04,.32,.06),V(e,z(R(2,.008,.008,.003),L.chrome),0,.038,-.3)}let e=[.34,.5,.44,.72,.94,1.24],t=[];e.forEach((e,n)=>{let r=-.78+n*.31,i=R(.23,e,.23,.035);i.translate(0,e/2,0),a(z(i,L.glass),[r,-.745,0],[0,0,0],.12+n*.09,[0,0,0],{grow:!0}),a(z(R(.25,.03,.25,.012),L.chrome),[r,-.745+e+.015,0],[0,.9,0],.3+n*.09),t.push(new h(r,-.745+e+.16,.12))}),t.push(new h(1,.86,.12));let n=new ae(t,!1,`catmullrom`,.2),r=z(new m(n,160,.024,14),L.lemon);a(r,[0,0,0],[0,0,0],.5,[0,0,0],{draw:r.geometry.index.count}),t.slice(0,6).forEach((e,t)=>a(z(new s(.05,24,16),L.lemon),[e.x,e.y,e.z],[0,.5,.5],.52+t*.07));let i=n.getTangent(1),o=z(new w(.07,.18,24),L.lemon);o.quaternion.setFromUnitVectors(new h(0,1,0),i),a(o,[1.02,.88,.12],[.5,.5,0],.94);for(let e=0;e<4;e++)a(z(R(2,.006,.006,.002),L.graphite),[0,-.5+e*.4,-.3],[0,0,-.8],.04+e*.04)}return{group:n,parts:r,tick:i}},G=new g;S.add(G);let xe=new a(4,4,{type:T,samples:x?2:4}),K=new fe(u,xe),Se=new B(new p(4,4),.24,.4,.96);K.addPass(new pe(S,A)),K.addPass(Se),K.addPass(new me);let Ce=new Map,we=e=>{let t=he.includes(e)?e:`websites`,n=Ce.get(t);return n||(n=be(t),n.group.visible=!1,G.add(n.group),Ce.set(t,n)),n},Te=(e,t,n)=>{for(let n of e.parts){let e=Math.min(1,Math.max(0,(t-n.delay*.62)/.38)),r=1-(1-e)**3,i=e<1?Math.sin(e*Math.PI)*.06:0;n.grow?(n.o.scale.set(1,Math.max(.001,r),1),n.o.position.copy(n.home)):n.draw?n.o.geometry.setDrawRange(0,Math.floor(n.draw*r/3)*3):(n.o.position.copy(n.home).addScaledVector(n.off,1-r-i),(n.rot.x||n.rot.y||n.rot.z)&&n.o.rotation.set(n.o.userData.rx+n.rot.x*(1-r),n.o.userData.ry+n.rot.y*(1-r),n.o.userData.rz+n.rot.z*(1-r)),n.o.scale.setScalar(.001+e**.5*.999))}e.tick?.(n,t)},Ee=e=>{for(let t of e.parts)t.o.userData.rx===void 0&&(t.o.userData.rx=t.o.rotation.x,t.o.userData.ry=t.o.rotation.y,t.o.userData.rz=t.o.rotation.z)},q=null,J=null,Y=0,X=.5,Z=1,De=0,Q=0,Oe=!0,ke=0,Ae=0,je=0,Me=0,Ne=``,Pe=e=>{let t=b(),n=t?0:e/1e3,r=Math.min(.05,(e-De)/1e3||.016);De=e,J?(Y=Math.max(0,Y-r*Z/.5),(Y<=0||!q)&&(q&&(q.group.visible=!1),q=J,J=null,q.group.visible=!0,Y=0)):q&&Y<1&&(Y=Math.min(1,Y+r*Z/2.6)),t||(X+=r*.2*Z),je+=(ke-je)*.06,Me+=(Ae-Me)*.06,G.rotation.set(t?.04:.04+Me*.22,t?.42:Math.sin(X)*.38+.26+je*.5,0),q&&Te(q,t?1:Y,n),K.render()},Fe=e=>{Q=0,Pe(e),Oe&&!b()&&!document.hidden&&(Q=requestAnimationFrame(Fe))},$=()=>{Q||=requestAnimationFrame(Fe)},Ie=()=>{let e=r.clientWidth||640,t=r.clientHeight||400;u.setSize(e,t,!1),K.setSize(e,t),A.aspect=e/t,A.position.z=e/t<1.3?6.4:5.2,A.updateProjectionMatrix(),$()},Le=new ResizeObserver(Ie);Le.observe(r);let Re=new IntersectionObserver(([e])=>{Oe=e.isIntersecting,Oe&&$()});Re.observe(r);let ze=e=>{if(e.pointerType===`touch`)return;let t=r.getBoundingClientRect();ke=(e.clientX-t.left)/t.width-.5,Ae=(e.clientY-t.top)/t.height-.5};return addEventListener(`pointermove`,ze,{passive:!0}),document.addEventListener(`visibilitychange`,$),Ie(),{show(e,t=!1){if(e===Ne)return;Ne=e;let n=we(e);Ee(n),t||b()||!q?(q&&(q.group.visible=!1),q=n,J=null,q.group.visible=!0,Y=t||b()?1:0):J=n,$()},setSpeed(e){Z=e},still(e){let t=we(e);Ee(t);let n=q,i=Y,a=X;n&&(n.group.visible=!1),t.group.visible=!0,q=t,Y=1,X=.3,Te(t,1,1.2),G.rotation.set(.04,.42,0),K.render();let o=r.toDataURL(`image/jpeg`,.9);return t.group.visible=!1,q=n,n&&(n.group.visible=!0),Y=i,X=a,o},progress(e){Y=e,J=null,Pe(performance.now())},destroy(){cancelAnimationFrame(Q),Le.disconnect(),Re.disconnect(),removeEventListener(`pointermove`,ze),u.dispose()}}}export{ge as t};