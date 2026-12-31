import"./three.module-CoZXNtwY.js";import{M as B,C as k,W as N,a6 as G,S as H,ao as L,o as A,n as b,aX as X,I as F,m as q}from"./three.core-EANdkXKp.js";class _ extends B{constructor(r,a={}){super(r),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const c=this,w=a.color!==void 0?new k(a.color):new k(8355711),t=a.textureWidth||512,g=a.textureHeight||512,v=a.clipBias||0,p=a.shader||_.ReflectorShader,e=a.multisample!==void 0?a.multisample:4,d=new X,x=new b,y=new b,m=new b,z=new A,n=new b(0,0,-1),i=new F,f=new b,o=new b,M=new F,U=new A,C=new N(t,g,{samples:e,type:G}),P=new H({name:p.name!==void 0?p.name:"unspecified",uniforms:L.clone(p.uniforms),fragmentShader:p.fragmentShader,vertexShader:p.vertexShader});P.uniforms.tDiffuse.value=C.texture,P.uniforms.color.value=w,P.uniforms.textureMatrix.value=U,this.material=P,this.onBeforeRender=function(s,S,R){const l=this.getReflectionCamera(R);if(y.setFromMatrixPosition(c.matrixWorld),m.setFromMatrixPosition(R.matrixWorld),z.extractRotation(c.matrixWorld),x.set(0,0,1),x.applyMatrix4(z),f.subVectors(y,m),f.dot(x)>0===!0&&this.forceUpdate===!1)return;f.reflect(x).negate(),f.add(y),z.extractRotation(R.matrixWorld),n.set(0,0,-1),n.applyMatrix4(z),n.add(m),o.subVectors(y,n),o.reflect(x).negate(),o.add(y),l.position.copy(f),l.up.set(0,1,0),l.up.applyMatrix4(z),l.up.reflect(x),l.lookAt(o),l.far=R.far,l.updateMatrixWorld(),l.projectionMatrix.copy(R.projectionMatrix),l.projectionMatrix.elements[8]*=-1,l.projectionMatrix.elements[12]*=-1,U.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),U.multiply(l.projectionMatrix),U.multiply(l.matrixWorldInverse),U.multiply(c.matrixWorld),d.setFromNormalAndCoplanarPoint(x,y),d.applyMatrix4(l.matrixWorldInverse),i.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const u=l.projectionMatrix;l.isOrthographicCamera?(M.x=(Math.sign(i.x)+u.elements[8])/u.elements[0],M.y=(Math.sign(i.y)+u.elements[9])/u.elements[5],M.z=-R.far,M.w=1):(M.x=(Math.sign(i.x)+u.elements[8])/u.elements[0],M.y=(Math.sign(i.y)+u.elements[9])/u.elements[5],M.z=-1,M.w=(1+u.elements[10])/u.elements[14]),i.multiplyScalar(2/i.dot(M)),u.elements[2]=i.x,u.elements[6]=i.y,l.isOrthographicCamera?(u.elements[10]=i.z-v,u.elements[14]=i.w-1):(u.elements[10]=i.z+1-v,u.elements[14]=i.w),c.visible=!1;const D=s.getRenderTarget(),I=s.xr.enabled,V=s.shadowMap.autoUpdate;s.xr.enabled=!1,s.shadowMap.autoUpdate=!1,s.setRenderTarget(C),s.state.buffers.depth.setMask(!0),s.autoClear===!1&&s.clear(),s.render(S,l),s.xr.enabled=I,s.shadowMap.autoUpdate=V,s.setRenderTarget(D);const j=R.viewport;j!==void 0&&s.state.viewport(j),c.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),c.material.dispose()},this.getReflectionCamera=function(s){let S=this._reflectionCameras.get(s);return S===void 0&&(S=s.clone(),this._reflectionCameras.set(s,S)),S}}}_.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const W=new b;function h(O,r,a,c,w,t){const g=2*Math.PI*w/4,v=Math.max(t-2*w,0),p=Math.PI/4;W.copy(r),W[c]=0,W.normalize();const e=.5*g/(g+v),d=1-W.angleTo(O)/p;return Math.sign(W[a])===1?d*e:v/(g+v)+e+e*(1-d)}class T extends q{constructor(r=1,a=1,c=1,w=2,t=.1){const g=w*2+1;if(t=Math.min(r/2,a/2,c/2,t),super(1,1,1,g,g,g),this.type="RoundedBoxGeometry",this.parameters={width:r,height:a,depth:c,segments:w,radius:t},g===1)return;const v=this.toNonIndexed();this.index=null,this.attributes.position=v.attributes.position,this.attributes.normal=v.attributes.normal,this.attributes.uv=v.attributes.uv;const p=new b,e=new b,d=new b(r,a,c).divideScalar(2).subScalar(t),x=this.attributes.position.array,y=this.attributes.normal.array,m=this.attributes.uv.array,z=x.length/6,n=new b,i=.5/g;for(let f=0,o=0;f<x.length;f+=3,o+=2)switch(p.fromArray(x,f),e.copy(p),e.x-=Math.sign(e.x)*i,e.y-=Math.sign(e.y)*i,e.z-=Math.sign(e.z)*i,e.normalize(),x[f+0]=d.x*Math.sign(p.x)+e.x*t,x[f+1]=d.y*Math.sign(p.y)+e.y*t,x[f+2]=d.z*Math.sign(p.z)+e.z*t,y[f+0]=e.x,y[f+1]=e.y,y[f+2]=e.z,Math.floor(f/z)){case 0:n.set(1,0,0),m[o+0]=h(n,e,"z","y",t,c),m[o+1]=1-h(n,e,"y","z",t,a);break;case 1:n.set(-1,0,0),m[o+0]=1-h(n,e,"z","y",t,c),m[o+1]=1-h(n,e,"y","z",t,a);break;case 2:n.set(0,1,0),m[o+0]=1-h(n,e,"x","z",t,r),m[o+1]=h(n,e,"z","x",t,c);break;case 3:n.set(0,-1,0),m[o+0]=1-h(n,e,"x","z",t,r),m[o+1]=1-h(n,e,"z","x",t,c);break;case 4:n.set(0,0,1),m[o+0]=1-h(n,e,"x","y",t,r),m[o+1]=1-h(n,e,"y","x",t,a);break;case 5:n.set(0,0,-1),m[o+0]=h(n,e,"x","y",t,r),m[o+1]=1-h(n,e,"y","x",t,a);break}}static fromJSON(r){return new T(r.width,r.height,r.depth,r.segments,r.radius)}}export{T as R,_ as a};
