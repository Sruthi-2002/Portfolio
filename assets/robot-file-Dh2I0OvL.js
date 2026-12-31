import{M as V,C as F,W as N,a6 as G,S as L,ao as H,o as C,n as A,b2 as J,I as O,m as K,B as Y,a as j,a9 as $,l as Q,a7 as X,G as Z,b3 as q,b4 as ee,b5 as te,a8 as ne}from"./three.module-mfa9gYbq.js";import{unzlibSync as ae}from"./fflate.module-cEvIm6_F.js";class W extends V{constructor(c,l={}){super(c),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const f=this,S=l.color!==void 0?new F(l.color):new F(8355711),o=l.textureWidth||512,g=l.textureHeight||512,w=l.clipBias||0,u=l.shader||W.ReflectorShader,t=l.multisample!==void 0?l.multisample:4,b=new J,m=new A,v=new A,e=new A,a=new C,n=new A(0,0,-1),s=new O,r=new A,i=new A,y=new O,d=new C,z=new N(o,g,{samples:t,type:G}),T=new L({name:u.name!==void 0?u.name:"unspecified",uniforms:H.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});T.uniforms.tDiffuse.value=z.texture,T.uniforms.color.value=S,T.uniforms.textureMatrix.value=d,this.material=T,this.onBeforeRender=function(p,U,k){const x=this.getReflectionCamera(k);if(v.setFromMatrixPosition(f.matrixWorld),e.setFromMatrixPosition(k.matrixWorld),a.extractRotation(f.matrixWorld),m.set(0,0,1),m.applyMatrix4(a),r.subVectors(v,e),r.dot(m)>0===!0&&this.forceUpdate===!1)return;r.reflect(m).negate(),r.add(v),a.extractRotation(k.matrixWorld),n.set(0,0,-1),n.applyMatrix4(a),n.add(e),i.subVectors(v,n),i.reflect(m).negate(),i.add(v),x.position.copy(r),x.up.set(0,1,0),x.up.applyMatrix4(a),x.up.reflect(m),x.lookAt(i),x.far=k.far,x.updateMatrixWorld(),x.projectionMatrix.copy(k.projectionMatrix),x.projectionMatrix.elements[8]*=-1,x.projectionMatrix.elements[12]*=-1,d.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),d.multiply(x.projectionMatrix),d.multiply(x.matrixWorldInverse),d.multiply(f.matrixWorld),b.setFromNormalAndCoplanarPoint(m,v),b.applyMatrix4(x.matrixWorldInverse),s.set(b.normal.x,b.normal.y,b.normal.z,b.constant);const h=x.projectionMatrix;x.isOrthographicCamera?(y.x=(Math.sign(s.x)+h.elements[8])/h.elements[0],y.y=(Math.sign(s.y)+h.elements[9])/h.elements[5],y.z=-k.far,y.w=1):(y.x=(Math.sign(s.x)+h.elements[8])/h.elements[0],y.y=(Math.sign(s.y)+h.elements[9])/h.elements[5],y.z=-1,y.w=(1+h.elements[10])/h.elements[14]),s.multiplyScalar(2/s.dot(y)),h.elements[2]=s.x,h.elements[6]=s.y,x.isOrthographicCamera?(h.elements[10]=s.z-w,h.elements[14]=s.w-1):(h.elements[10]=s.z+1-w,h.elements[14]=s.w),f.visible=!1;const D=p.getRenderTarget(),E=p.xr.enabled,I=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(z),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(U,x),p.xr.enabled=E,p.shadowMap.autoUpdate=I,p.setRenderTarget(D);const _=k.viewport;_!==void 0&&p.state.viewport(_),f.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return z},this.dispose=()=>{super.dispose(),z.dispose(),f.material.dispose()},this.getReflectionCamera=function(p){let U=this._reflectionCameras.get(p);return U===void 0&&(U=p.clone(),this._reflectionCameras.set(p,U)),U}}}W.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const R=new A;function M(P,c,l,f,S,o){const g=2*Math.PI*S/4,w=Math.max(o-2*S,0),u=Math.PI/4;R.copy(c),R[f]=0,R.normalize();const t=.5*g/(g+w),b=1-R.angleTo(P)/u;return Math.sign(R[l])===1?b*t:w/(g+w)+t+t*(1-b)}class B extends K{constructor(c=1,l=1,f=1,S=2,o=.1){const g=S*2+1;if(o=Math.min(c/2,l/2,f/2,o),super(1,1,1,g,g,g),this.type="RoundedBoxGeometry",this.parameters={width:c,height:l,depth:f,segments:S,radius:o},g===1)return;const w=this.toNonIndexed();this.index=null,this.attributes.position=w.attributes.position,this.attributes.normal=w.attributes.normal,this.attributes.uv=w.attributes.uv;const u=new A,t=new A,b=new A(c,l,f).divideScalar(2).subScalar(o),m=this.attributes.position.array,v=this.attributes.normal.array,e=this.attributes.uv.array,a=m.length/6,n=new A,s=.5/g;for(let r=0,i=0;r<m.length;r+=3,i+=2)switch(u.fromArray(m,r),t.copy(u),t.x-=Math.sign(t.x)*s,t.y-=Math.sign(t.y)*s,t.z-=Math.sign(t.z)*s,t.normalize(),m[r+0]=b.x*Math.sign(u.x)+t.x*o,m[r+1]=b.y*Math.sign(u.y)+t.y*o,m[r+2]=b.z*Math.sign(u.z)+t.z*o,v[r+0]=t.x,v[r+1]=t.y,v[r+2]=t.z,Math.floor(r/a)){case 0:n.set(1,0,0),e[i+0]=M(n,t,"z","y",o,f),e[i+1]=1-M(n,t,"y","z",o,l);break;case 1:n.set(-1,0,0),e[i+0]=1-M(n,t,"z","y",o,f),e[i+1]=1-M(n,t,"y","z",o,l);break;case 2:n.set(0,1,0),e[i+0]=1-M(n,t,"x","z",o,c),e[i+1]=M(n,t,"z","x",o,f);break;case 3:n.set(0,-1,0),e[i+0]=1-M(n,t,"x","z",o,c),e[i+1]=1-M(n,t,"z","x",o,f);break;case 4:n.set(0,0,1),e[i+0]=1-M(n,t,"x","y",o,c),e[i+1]=1-M(n,t,"y","x",o,l);break;case 5:n.set(0,0,-1),e[i+0]=M(n,t,"x","y",o,c),e[i+1]=1-M(n,t,"y","x",o,l);break}}static fromJSON(c){return new B(c.width,c.height,c.depth,c.segments,c.radius)}}const re=[Int8Array,Uint8Array,Int16Array,Uint16Array,Uint32Array,Float32Array];async function le(P="./assets/crew.dat"){const c=await fetch(P);if(!c.ok)throw new Error("robot data "+c.status);const l=new Uint8Array(await c.arrayBuffer());for(let e=0;e<l.length;e++)l[e]^=e*73+41&255;const f=ae(l),S=new DataView(f.buffer,f.byteOffset).getUint32(0,!0),{N:o,clips:g}=JSON.parse(new TextDecoder().decode(f.subarray(4,4+S)));let w=4+S;const u=([e,a,n])=>{const s=re[e],r=s.BYTES_PER_ELEMENT,i=new Uint8Array(a*r);for(let d=0;d<r;d++)for(let z=0;z<a;z++)i[z*r+d]=f[w+d*a+z];w+=a*r;const y=new s(i.buffer);if(e<5)for(let d=n;d<a;d++)y[d]+=y[d-n];return y},t={},b=[],m=o.map(e=>{let a;if(e.g){const n=new Y;for(const[r,[i,y,d]]of Object.entries(e.g))n.setAttribute(r,new j(u(i),y,d));n.setIndex(new j(u(e.i),1)),a=new $(n,t[e.look]||=new Q({name:e.look}));const s=u(e.k.inv);b.push(()=>a.bind(new ne(e.k.bones.map(r=>m[r]),e.k.bones.map((r,i)=>new C().fromArray(s,i*16))),new C().fromArray(e.k.bind)))}else a=e.b?new X:new Z;return a.name=e.n,a.position.fromArray(e.t),a.quaternion.fromArray(e.r),a.scale.fromArray(e.s),a});o.forEach((e,a)=>{e.p>=0&&m[e.p].add(m[a])});for(const e of b)e();const v=g.map(e=>new q(e.n,e.d,e.T.map(a=>{const n=u(a.t),s=u(a.v);return a.w==="quaternion"?new ee(a.n+".quaternion",n,Float32Array.from(s,r=>r/32767)):new te(`${a.n}.${a.w}`,n,s)})));return{scene:m[0],animations:v}}export{B as R,W as a,le as r};
