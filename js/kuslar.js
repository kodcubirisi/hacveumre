/* Anka kuşları ve Harem güvercinleri */
(function(){
const T=THREE,A=ARAC,K=window.KUSLAR={};
function anka(){const G=new T.Group(),y=new A.Yapi(),R=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t).getHex();
 y.ekle(A.torna([[0,-1.25],[.2,-1],[.42,-.35],[.45,.15],[.3,.7],[.17,1.05],[.15,1.4],[.19,1.6],[.12,1.82],[0,1.9]],16),'duz',0xd9541e,0,0,0,0,Math.PI/2);y.ekle(new T.ConeGeometry(.075,.36,8),'altin',0xf2c14a,0,-.05,2.05,0,Math.PI/2+.3);for(const s of[-1,1])y.ekle(A.kure(.035,8,6),'cam',0x120a06,s*.13,.08,1.68);
 const tuy=(b,e,egri=.3)=>{const g=new T.PlaneGeometry(e,b,2,8),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/b+.5;p.setXYZ(i,p.getX(i)*Math.sin(Math.PI*Math.min(1,t*.86+.14))**.6,Math.sin(t*2)*egri-Math.abs(p.getX(i))*.2,-t*b);}g.computeVertexNormals();return g;};
 for(let i=0;i<5;i++)y.ekle(tuy(.75,.07,.5),'yaprak',R(0xffd768,0xff7a2a,i/4),0,.2,1.55,(i-2)*.16,.95-Math.abs(i-2)*.1);
 for(let i=0;i<11;i++){const t=(i-5)/5;y.ekle(tuy(4.6-Math.abs(t)*1.5,.3,.55),'yaprak',R(0xffb53a,0xb3202f,Math.abs(t)),0,0,-.9,t*.42,.05);const b=4.5-Math.abs(t)*1.5;y.ekle(new T.CircleGeometry(.17,14),'yaprak',i%2?0x1d8f86:0x7a2c86,-Math.sin(t*.42)*b*.98,.56,-.9-Math.cos(t*.42)*b*.98,0,-Math.PI/2);}
 y.bitir(G,false);const kan=[];for(const s of[-1,1]){const p=new T.Group();p.position.set(s*.3,.12,.25);const w1=new A.Yapi(),w2=new A.Yapi();
  for(let i=0;i<9;i++){w1.ekle(tuy(1.5-i*.02,.34,.05),'yaprak',R(0xffc24a,0xe2481f,i/8),s*(.1+i*.2),0,.3,-s*.12);w1.ekle(tuy(.75,.32,.03),'yaprak',0xd8391f,s*(.1+i*.2),.05,.36,-s*.12);w1.ekle(tuy(.42,.3,.02),'yaprak',0xffd76a,s*(.1+i*.2),.08,.4,-s*.1);}w1.ekle(new T.CapsuleGeometry(.075,1.75,4,8),'duz',0xc93a1a,s*.95,.03,.36,0,0,Math.PI/2);
  const d=new T.Group();d.position.x=s*1.85;for(let i=0;i<11;i++){const t=i/10;w2.ekle(tuy(1.6+Math.sin(t*2.4)*.95,.28,.12),'yaprak',R(0xff8a2c,0x7d1636,t),s*(t*1.25),0,.34-t*.08,-s*(.12+t*1.15));w2.ekle(tuy(.8,.25,.05),'yaprak',R(0xffd25c,0xd8391f,t),s*(t*1.2),.05,.38-t*.08,-s*(.12+t*1.1));}w2.ekle(new T.CapsuleGeometry(.055,1.2,4,8),'duz',0xc93a1a,s*.62,.03,.34,0,0,Math.PI/2);w1.bitir(p,false);w2.bitir(d,false);p.add(d);G.add(p);kan.push([p,d,s]);}
 G.kan=kan;return G;}
K.Suru=class{constructor(sahne){this.G=new T.Group();sahne.add(this.G);this.k=[];for(let i=0;i<3;i++){const a=anka();a.scale.setScalar(i?1.5:1.95);this.G.add(a);this.k.push(a);}this.G.visible=false;this.t=-1;this.bekle=75;
  this.N=240;this.P=new Float32Array(this.N*3).fill(-999);this.Y=new Float32Array(this.N);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(this.P,3));g.setAttribute('o',new T.BufferAttribute(this.Y,1));
  this.iz=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{m:{value:A.d.parla}},vertexShader:'attribute float o;varying float v;void main(){v=o;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(26.,190.*o/-p.z);gl_Position=projectionMatrix*p;}',fragmentShader:'varying float v;uniform sampler2D m;void main(){gl_FragColor=vec4(mix(vec3(.9,.15,.05),vec3(1.,.75,.25),v),texture2D(m,gl_PointCoord).a*v*.75);}'}));this.iz.frustumCulled=false;sahne.add(this.iz);this.n=0;}
 cagir(p){this.t=0;this.o={x:p.x,z:p.z};this.a=Math.random()*6.283;this.G.visible=true;}
 guncelle(dt,t,p){for(let i=0;i<this.N;i++)if(this.Y[i]>0){this.Y[i]-=dt*.55;this.P[i*3+1]-=dt*.7;}this.iz.geometry.attributes.position.needsUpdate=this.iz.geometry.attributes.o.needsUpdate=true;
  if(this.t<0){this.bekle-=dt;if(this.bekle<0){this.cagir(p);}return;}
  this.t+=dt/24;if(this.t>1){this.t=-1;this.G.visible=false;this.bekle=95+Math.random()*60;return;}
  this.o.x+=(p.x-this.o.x)*dt*.5;this.o.z+=(p.z-this.o.z)*dt*.5;const yer=(q)=>{const s=(q-.5)*2,u=s*130,yan=34+Math.sin(q*6.283)*16,h=38+s*s*26+Math.sin(q*9)*1.6,c=Math.cos(this.a),n=Math.sin(this.a);return[this.o.x+c*u-n*yan,h,this.o.z+n*u+c*yan];};
  this.k.forEach((a,i)=>{const q=this.t-i*.028,A0=yer(q),B=yer(q+.004),ox=(i===1?6.4:i===2?-6.8:0);a.position.set(A0[0]+Math.sin(this.a)*ox,A0[1]+i*.7,A0[2]-Math.cos(this.a)*ox);const dx=B[0]-A0[0],dy=B[1]-A0[1],dz=B[2]-A0[2];a.rotation.order='YXZ';a.rotation.y=Math.atan2(dx,dz);a.rotation.x=-Math.atan2(dy,Math.hypot(dx,dz))*.7;a.rotation.z=Math.cos(q*6.283)*.3;
   const f=t*2.7+i*1.3,g=.35+.65*Math.max(0,Math.sin(t*.8+i));for(const[k1,k2,s]of a.kan){k1.rotation.z=s*(Math.sin(f)*.6*g+.1);k2.rotation.z=s*(Math.sin(f-.9)*.62*g+.04);}
   if(Math.random()<dt*22){const j=this.n++%this.N;this.P[j*3]=a.position.x-dx*30+(Math.random()-.5);this.P[j*3+1]=a.position.y-.2;this.P[j*3+2]=a.position.z-dz*30+(Math.random()-.5);this.Y[j]=1;}});}
};
/* güvercinler */
K.Guvercin=class{constructor(n=46){const g=new T.BufferGeometry(),v=[0,0,.2, -.05,0,-.18, .05,0,-.18, 0,0,.08, .34,0,-.02, 0,0,-.1, 0,0,.08, 0,0,-.1, -.34,0,-.02];g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('kn',new T.Float32BufferAttribute([0,0,0,0,1,0,0,0,1],1));this.u={t:{value:0}};const m=new T.MeshBasicMaterial({color:0x59626c,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.t=this.u.t;s.vertexShader='attribute float kn;uniform float t;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.y+=kn*sin(t*13.+float(gl_InstanceID))*.24;');};this.m=new T.InstancedMesh(g,m,n);this.m.frustumCulled=false;const r=A.rng(4);this.n=n;this.x=new T.Matrix4();this.q=new T.Quaternion();this.e=new T.Euler(0,0,0,'YXZ');this.v1=new T.Vector3();this.v2=new T.Vector3(1,1,1);
  this.P=[];for(let i=0;i<n;i++){const s=i%2,a=s*3.1+r()*.7;this.P.push({s,x:Math.cos(a)*30+r()*6,y:16+r()*8,z:Math.sin(a)*30+r()*6,a:-Math.sin(a)*6,b:0,c:Math.cos(a)*6});}}
 /* sürü davranışı: ayrılma, hizalanma, birlikte kalma; Kâbe'nin üstünden uzak durur */
 guncelle(dt,t,mer){this.u.t.value=t;const L=this.P,h=Math.min(dt,.05);for(const p of L){let sx=0,sy=0,sz=0,ax=0,ay=0,az=0,mx=0,my=0,mz=0,n=0;for(const q of L){if(q===p||q.s!==p.s)continue;const dx=p.x-q.x,dy=p.y-q.y,dz=p.z-q.z,d=dx*dx+dy*dy+dz*dz;if(d>90)continue;n++;mx+=q.x;my+=q.y;mz+=q.z;ax+=q.a;ay+=q.b;az+=q.c;if(d<3.2){const k=1/(d+.2);sx+=dx*k;sy+=dy*k;sz+=dz*k;}}
   let fx=sx*9,fy=sy*7,fz=sz*9;if(n){fx+=(mx/n-p.x)*.5+(ax/n-p.a)*.8;fy+=(my/n-p.y)*.5+(ay/n-p.b)*.8;fz+=(mz/n-p.z)*.5+(az/n-p.c)*.8;}
   const g=t*.13*(p.s?1:-1)+p.s*2.6,R=30+Math.sin(t*.11+p.s*2)*8,hx=mer[0]+Math.cos(g)*R,hz=mer[1]+Math.sin(g)*R,hy=18+Math.sin(t*.21+p.s*3)*6;fx+=(hx-p.x)*.22;fy+=(hy-p.y)*.5;fz+=(hz-p.z)*.22;const k=Math.hypot(p.x,p.z);if(k<17){fx+=p.x/k*(17-k)*4;fz+=p.z/k*(17-k)*4;}
   p.a+=fx*h;p.b+=fy*h;p.c+=fz*h;const v=Math.hypot(p.a,p.b,p.c)||1,w=A.sinirla(v,5.5,10)/v;p.a*=w;p.b*=w;p.c*=w;}
  L.forEach((p,i)=>{p.x+=p.a*h;p.y+=p.b*h;p.z+=p.c*h;this.e.set(-Math.atan2(p.b,Math.hypot(p.a,p.c))*.7,Math.atan2(p.a,p.c),0);this.x.compose(this.v1.set(p.x,p.y,p.z),this.q.setFromEuler(this.e),this.v2);this.m.setMatrixAt(i,this.x);});this.m.instanceMatrix.needsUpdate=true;}
};
})();
