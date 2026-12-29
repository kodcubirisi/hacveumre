/* Ortak araçlar: dokular, malzemeler, geometri birleştirici, gökyüzü ve ışık */
(function(){
const T=THREE, A=window.ARAC={};
A.rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
A.karistir=(a,b,t)=>a+(b-a)*t;
A.sinirla=(v,a,b)=>Math.max(a,Math.min(b,v));
A.yumusak=(a,b,x)=>{x=A.sinirla((x-a)/(b-a),0,1);return x*x*(3-2*x);};
const R=A.rng(7);
/* basit değer gürültüsü */
const P=new Float32Array(65536);for(let i=0;i<65536;i++)P[i]=R();
A.gurultu=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),f=x-xi,g=y-yi,h=(a,b)=>P[((a&255)<<8|(b&255))];const u=f*f*(3-2*f),v=g*g*(3-2*g);
 return (h(xi,yi)*(1-u)+h(xi+1,yi)*u)*(1-v)+(h(xi,yi+1)*(1-u)+h(xi+1,yi+1)*u)*v;};
A.fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*A.gurultu(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5;}return s;};

A.doku=(w,h,ciz,tekrar,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');ciz(g,w,h);
 const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=8;if(tekrar){t.wrapS=t.wrapT=T.RepeatWrapping;}return t;};

function damar(g,w,h,n,renk,al){g.lineWidth=1;for(let i=0;i<n;i++){g.strokeStyle=renk;g.globalAlpha=al*R();let x=R()*w,y=R()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<14;k++){x+=(R()-.4)*w*.07;y+=(R()-.5)*h*.07;g.lineTo(x,y);}g.stroke();}g.globalAlpha=1;}
function benek(g,w,h,n,a,b){for(let i=0;i<n;i++){g.fillStyle=R()<.5?a:b;g.globalAlpha=.05+R()*.08;g.fillRect(R()*w,R()*h,1+R()*3,1+R()*3);}g.globalAlpha=1;}

A.dokular=()=>{const d=A.d={};
 d.mermer=A.doku(512,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=246+R()*9|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x*128,y*128,128,128);}damar(g,w,h,60,'#8b949c',.22);g.strokeStyle='rgba(120,128,132,.5)';g.lineWidth=1.6;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke();}},true);
 d.blok=A.doku(512,512,(g,w,h)=>{g.fillStyle='#c9ccca';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=-1;x<5;x++){const o=y%2*64,v=.86+R()*.14;g.fillStyle=`rgb(${218*v|0},${221*v|0},${218*v|0})`;g.fillRect(x*128+o+1,y*64+1,126,62);}damar(g,w,h,150,'#6d7472',.35);benek(g,w,h,5000,'#fff','#4d5552');},true);
 d.kum=A.doku(512,512,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=.82+.1*A.gurultu(x/9%57,y/9%57)+R()*.12,i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255*Math.min(1,n);im.data[i+3]=255;}g.putImageData(im,0,0);},true);
 d.kaya=A.doku(512,512,(g,w,h)=>{const im=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=.5+.55*A.fbm(x/40,y/22,5)+R()*.06,i=(y*w+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255*Math.min(1,n);im.data[i+3]=255;}g.putImageData(im,0,0);damar(g,w,h,60,'#222',.5);},true);
 d.asfalt=A.doku(256,256,(g,w,h)=>{g.fillStyle='#ddd';g.fillRect(0,0,w,h);benek(g,w,h,9000,'#fff','#555');},true);
 d.bez=A.doku(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.strokeStyle='rgba(120,130,150,.18)';for(let i=0;i<64;i++){g.beginPath();g.moveTo(i*4,0);g.lineTo(i*4,h);g.moveTo(0,i*4);g.lineTo(w,i*4);g.stroke();}},true);
 d.tasduvar=A.doku(512,512,(g,w,h)=>{g.fillStyle='#8d8a7c';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const v=.55+R()*.5,c=[178,170,140];g.fillStyle=`rgb(${c[0]*v|0},${c[1]*v|0},${c[2]*v|0})`;g.strokeStyle='#6e6b5c';g.lineWidth=2;const x=R()*w,y=R()*h,r=9+R()*15,n=5+(R()*3|0),a0=R()*6;for(const[dx,dy]of[[0,0],[w,0],[-w,0],[0,h],[0,-h]]){g.beginPath();for(let k=0;k<n;k++){const a=a0+k/n*6.283;g.lineTo(x+dx+Math.cos(a)*r,y+dy+Math.sin(a)*r*.8);}g.closePath();g.fill();g.stroke();}}},true);
 d.pencere=A.doku(256,512,(g,w,h)=>{g.fillStyle='#d9c9ad';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++){g.fillStyle=R()<.25?'#8fb4b4':'#5f8584';g.fillRect(x*32+7,y*32+7,18,20);g.fillStyle='#c3b08e';g.fillRect(x*32+7,y*32+25,18,3);}},true);
 d.pencereIsik=A.doku(256,512,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<8;x++)if(R()<.42){g.fillStyle=R()<.7?'#ffd9a0':'#cfe6ff';g.fillRect(x*32+7,y*32+7,18,20);}},true);
 d.parla=A.doku(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.2,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
};
A.malzemeler=()=>{const d=A.d,S=o=>new T.MeshStandardMaterial(Object.assign({vertexColors:true},o));
 A.m={mermer:S({map:d.mermer,color:0xe4e7e8,roughness:.32,metalness:0}),blok:S({map:d.blok,roughness:.6}),duz:S({roughness:.72}),altin:S({roughness:.26,metalness:1}),metal:S({roughness:.35,metalness:.9}),
 kum:S({map:d.kum,roughness:1}),kaya:S({map:d.kaya,roughness:.95}),asfalt:S({map:d.asfalt,roughness:.95}),bez:S({map:d.bez,roughness:.9,side:T.DoubleSide}),tasduvar:S({map:d.tasduvar,roughness:.95}),
 cam:S({roughness:.08,metalness:.5}),yaprak:S({roughness:.85,side:T.DoubleSide}),
 pencere:S({map:d.pencere,roughness:.6,emissive:0xffffff,emissiveMap:d.pencereIsik,emissiveIntensity:0}),
 isik:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),
 lamba:S({roughness:.4,emissive:0xfff2d0,emissiveIntensity:.15})};
 const ay=(m,k)=>{m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 dnq=vec4(position,1.);\n#ifdef USE_INSTANCING\ndnq=instanceMatrix*dnq;\n#endif\nvDn=(modelMatrix*dnq).xyz;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vDn;float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float gr(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <color_fragment>',`#include <color_fragment>
 float ayu=length(vViewPosition);float g1=gr(vDn*${k?'.045':'.06'}),g2=gr(vDn*${k?'.21':'.5'}+7.),g3=mix(gr(vDn*${k?'1.7':'3.1'}),.5,smoothstep(60.,240.,ayu));float ayb=${k?'(g1*.5+abs(g2-.5)*.7+g3*.22)':'(g1*.6+g2*.3+g3*.16)'};diffuseColor.rgb*=${k?'.52+ayb*.88':'.76+ayb*.42'};${k?'diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.13,.95,.82),g1);':''}`).replace('#include <lights_fragment_begin>',`{float hh=ayb*${k?'min(1.1,.16+ayu*.0045)':'.05*smoothstep(40.,6.,ayu)'};vec3 X=dFdx(-vViewPosition),Y=dFdy(-vViewPosition),r1=cross(Y,normal),r2=cross(normal,X);float dt=dot(X,r1);vec3 gd=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gd);}
#include <lights_fragment_begin>`);};m.customProgramCacheKey=()=>'arazi'+k;};if(A.ayrinti){ay(A.m.kaya,1);ay(A.m.kum,0);}
};
/* metre cinsinden doku ölçeği olan kutu */
A.kutu=(w,h,d,o=4)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,s=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){const f=s[i>>2];u.setXY(i,u.getX(i)*f[0]/o,u.getY(i)*f[1]/o);}return g;};
A.sil=(r1,r2,h,n=12,acik=false)=>new T.CylinderGeometry(r1,r2,h,n,1,acik);
A.kure=(r,a=12,b=8)=>new T.SphereGeometry(r,a,b);
A.torna=(p,n=16,a0,a1)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n,a0,a1);
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(),_c=new T.Color();
A.Yapi=class{
 constructor(){this.k={};}
 ekle(g,mat,renk,x=0,y=0,z=0,ry=0,rx=0,rz=0,sx=1,sy,sz){const n=(g.index?g.toNonIndexed():g.clone());sy=sy===undefined?sx:sy;sz=sz===undefined?sx:sz;
  _e.set(rx,ry,rz,'YXZ');_m.compose(_p.set(x,y,z),_q.setFromEuler(_e),_s.set(sx,sy,sz));n.applyMatrix4(_m);
  (this.k[mat]=this.k[mat]||[]).push([n,renk]);return this;}
 geo(l){let n=0;for(const[g]of l)n+=g.attributes.position.count;const p=new Float32Array(n*3),nn=new Float32Array(n*3),u=new Float32Array(n*2),c=new Float32Array(n*3);let o=0;
  for(const[g,r]of l){const k=g.attributes.position.count;p.set(g.attributes.position.array.subarray(0,k*3),o*3);nn.set(g.attributes.normal.array.subarray(0,k*3),o*3);if(g.attributes.uv)u.set(g.attributes.uv.array.subarray(0,k*2),o*2);
   if(g.attributes.color)c.set(g.attributes.color.array.subarray(0,k*3),o*3);else{_c.set(r===undefined?0xffffff:r).convertSRGBToLinear();for(let i=0;i<k;i++){c[(o+i)*3]=_c.r;c[(o+i)*3+1]=_c.g;c[(o+i)*3+2]=_c.b;}}o+=k;}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(p,3));G.setAttribute('normal',new T.BufferAttribute(nn,3));G.setAttribute('uv',new T.BufferAttribute(u,2));G.setAttribute('color',new T.BufferAttribute(c,3));return G;}
 bitir(ust,golge=true){const cik=[];for(const m in this.k){const M=new T.Mesh(this.geo(this.k[m]),A.m[m]);M.castShadow=golge&&m!=='isik';M.receiveShadow=m!=='isik';ust.add(M);cik.push(M);}return cik;}
 ornekle(ust,mats,golge=true){const cik=[];for(const m in this.k){const M=new T.InstancedMesh(this.geo(this.k[m]),A.m[m],mats.length);mats.forEach((x,i)=>M.setMatrixAt(i,x));M.castShadow=golge&&m!=='isik';M.receiveShadow=m!=='isik';M.frustumCulled=false;ust.add(M);cik.push(M);}return cik;}
};
A.mat4=(x,y,z,ry=0,s=1,sy)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ry),new T.Vector3(s,sy||s,s));
/* sivri kemerli duvar: W×H levha, w×h açıklık */
A.kemer=(W,H,w,h,d,sivri=.35)=>{const s=new T.Shape();s.moveTo(-W/2,0);s.lineTo(-w/2,0);const yk=h-w*(.5+sivri*.5);s.lineTo(-w/2,yk);s.quadraticCurveTo(-w/2,h-w*.16,0,h);s.quadraticCurveTo(w/2,h-w*.16,w/2,yk);s.lineTo(w/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.closePath();
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:7});g.translate(0,0,-d/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/4,u.getY(i)/4);return g;};
/* halka levha */
A.halka=(r1,r2,h,a0=0,a1=Math.PI*2,n=96)=>{const s=new T.Shape();s.moveTo(Math.cos(a0)*r2,Math.sin(a0)*r2);const N=Math.max(3,Math.round(n*(a1-a0)/6.283));for(let i=0;i<=N;i++){const a=a0+(a1-a0)*i/N;s.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);}for(let i=N;i>=0;i--){const a=a0+(a1-a0)*i/N;s.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);}
 const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false});g.rotateX(Math.PI/2);g.translate(0,h,0);const u=g.attributes.uv,p=g.attributes.position;const nn=g.attributes.normal;for(let i=0;i<u.count;i++){if(Math.abs(nn.getY(i))>.5)u.setXY(i,p.getX(i)/4,p.getZ(i)/4);else{let q=Math.atan2(p.getZ(i),p.getX(i));if(q<-1.9)q+=6.283;u.setXY(i,q*r2/4,p.getY(i)/4);}}return g;};
/* kayalık tepe */
A.tepe=(rx,rz,h,tohum,detay=48,sert=1)=>{const g=new T.PlaneGeometry(2,2,detay,detay);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=new Float32Array(p.count*3),u=g.attributes.uv;
 for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i);const r=Math.hypot(x,z),n=A.fbm(x*3+tohum,z*3+tohum*1.7,5),k=Math.max(0,1-r);let y=Math.pow(k,1.15)*h*(.55+n*.9*sert)-(r>.94?h*.06:0);p.setXYZ(i,x*rx,y,z*rz);const t=.62+n*.6;c[i*3]=.44*t;c[i*3+1]=.33*t;c[i*3+2]=.245*t;u.setXY(i,x*rx/17+y/40,z*rz/17);}
 g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();return g;};
A.yazi=(satirlar,o={})=>{const w=o.w||512,h=o.h||128;return A.doku(w,h,g=>{if(o.zemin){g.fillStyle=o.zemin;g.beginPath();const r=o.r===undefined?18:o.r;g.moveTo(r,0);g.arcTo(w,0,w,h,r);g.arcTo(w,h,0,h,r);g.arcTo(0,h,0,0,r);g.arcTo(0,0,w,0,r);g.fill();}g.textAlign='center';g.textBaseline='middle';satirlar.forEach(s=>{g.fillStyle=s.renk||'#fff';let b=s.b;const F=s.ar?'Amiri':'Alexandria';do{g.font=`${s.k||600} ${b}px ${F}, sans-serif`;b-=2;}while(g.measureText(s.t).width>w*.92&&b>8);g.fillText(s.t,w/2,s.y*h);});});};
A.levha=(ust,tex,w,h,x,y,z,ry=0,cift=true)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness:.6,transparent:true,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.16}));m.position.set(x,y,z);m.rotation.y=ry;ust.add(m);if(cift){const n=m.clone();n.rotation.y=ry+Math.PI;n.position.x-=Math.sin(ry)*.04;n.position.z-=Math.cos(ry)*.04;ust.add(n);}return m;};
A.etiket=(t,o={})=>{const tex=A.yazi([{t,b:o.b||54,y:.52,renk:o.renk||'#fff'}],{w:o.w||512,h:96,zemin:o.zemin||'rgba(0,78,58,.92)',r:26});const s=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:!o.ust,depthWrite:false,toneMapped:false,fog:false}));s.scale.set((o.olcek||3)*(o.w||512)/512,(o.olcek||3)*96/512,1);return s;};
/* palmiye */
A.palmiye=()=>{const y=new A.Yapi();for(let i=0;i<7;i++)y.ekle(A.sil(.17-.008*i,.2-.008*i,1,7),'duz',i%2?0x8a6b48:0x79593a,Math.sin(i*.4)*.08,.5+i*.95,0);
 for(let k=0;k<13;k++){const a=k/13*6.283,g=new T.PlaneGeometry(.55,3.2,1,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/3.2+.5;p.setXYZ(i,p.getX(i)*(1-t*.7),(k%2?.9:.45)*Math.sin(t*2.2)*1.1-t*t*1.6,t*2.7);}g.computeVertexNormals();y.ekle(g,'yaprak',k%2?0x4e7a34:0x3f6a2d,0,6.6,0,a);}return y;};
A.agac=()=>{const y=new A.Yapi();y.ekle(A.sil(.09,.17,2.3,7),'duz',0x6d5338,0,1.1,0);for(const s of[-1,1])y.ekle(A.sil(.04,.07,1.2,5),'duz',0x6d5338,s*.3,2.4,0,0,0,-s*.6);const r=A.rng(3);for(let i=0;i<11;i++){const a=i*2.4,q=i?.45+r()*.85:0,R=.5+r()*.42,g=new T.IcosahedronGeometry(R,2),p=g.attributes.position;for(let k=0;k<p.count;k++){const n=.72+.62*A.gurultu(p.getX(k)*5+i*7+40,p.getY(k)*5+p.getZ(k)*4+40);p.setXYZ(k,p.getX(k)*n,p.getY(k)*n*.72,p.getZ(k)*n);}g.computeVertexNormals();y.ekle(g,'yaprak',[0x4c6a35,0x5b7a40,0x3f5c2c][i%3],Math.cos(a)*q,2.75+r()*.75-q*.25,Math.sin(a)*q);}return y;};
A.otobus=(renk=0xffffff,serit=0x0c7a57)=>{const y=new A.Yapi();y.ekle(A.kutu(2.6,2.7,11.5),'duz',renk,0,1.95,0);y.ekle(A.kutu(2.66,.35,11.52),'duz',serit,0,1.15,0);y.ekle(A.kutu(2.64,1,10.2),'cam',0x20303a,0,2.55,-.2);y.ekle(A.kutu(2.3,1.3,.1),'cam',0x20303a,0,2.4,5.76);for(const z of[-3.8,3.8])for(const x of[-1.2,1.2])y.ekle(A.sil(.5,.5,.35,14),'duz',0x1b1b1d,x,.5,z,0,0,Math.PI/2);return y;};
A.direk=(h=16)=>{const y=new A.Yapi();y.ekle(A.sil(.12,.25,h,8),'metal',0x9aa0a4,0,h/2,0);y.ekle(A.sil(.9,.9,.25,12),'lamba',0xfff4dc,0,h,0);return y;};
/* minare */
A.minare=(h=78)=>{const y=new A.Yapi(),b=0xe9e4d8,g=0xb9bfba,k=h/78;y.ekle(A.kutu(8,26*k,8),'blok',g,0,13*k,0);y.ekle(A.sil(3.7,4.4,9*k,8),'blok',g,0,30*k,0);
 y.ekle(A.torna([[3.8,0],[6.2,2.6],[6.2,4.2],[5.7,4.2],[5.7,3]],8),'duz',b,0,33.5*k,0);for(let i=0;i<8;i++){const a=i/8*6.283+.39;y.ekle(A.sil(.32,.32,5.4,6),'duz',0xf6f2e8,Math.cos(a)*4.3,40.2*k,Math.sin(a)*4.3);}y.ekle(A.sil(3,3,5.6,8),'duz',0xcfc4ab,0,40.2*k,0);y.ekle(A.sil(5.9,4.8,1.3,8),'duz',b,0,43.6*k,0);
 y.ekle(A.sil(2.5,3.1,17*k,8),'duz',0xe2dccb,0,52.6*k,0);for(let i=0;i<8;i++){const a=i/8*6.283;y.ekle(A.kutu(.35,15*k,.12),'duz',0xc8bfa6,Math.sin(a)*2.64,52.6*k,Math.cos(a)*2.64,a);}
 y.ekle(A.torna([[2.5,0],[4.1,1.7],[4.1,2.8],[3.7,2.8],[3.7,2]],8),'duz',b,0,60.4*k,0);for(let i=0;i<8;i++){const a=i/8*6.283;y.ekle(A.sil(.2,.2,3.8,6),'duz',0xf6f2e8,Math.cos(a)*2.4,65*k,Math.sin(a)*2.4);}y.ekle(A.sil(1.6,1.6,4,8),'duz',0xcfc4ab,0,65*k,0);y.ekle(A.sil(3.2,2.7,.8,8),'duz',b,0,67.4*k,0);
 y.ekle(A.torna([[2.3,0],[2.5,1.4],[2.1,3],[1.1,4.6],[.45,5.6],[.3,6.6]],14),'duz',0xf3efe4,0,68*k,0);y.ekle(A.kure(.55),'altin',0xe0b04a,0,75*k,0);y.ekle(new T.TorusGeometry(.75,.16,6,18,4.6),'altin',0xe0b04a,0,76.6*k,0,0,0,-.72);
 for(const[h2,r]of[[34.5,5.4],[61.4,3.6]])for(let i=0;i<4;i++){const a=i/4*6.283+.78;y.ekle(A.kure(.32,6,5),'lamba',0xffffff,Math.cos(a)*r,h2*k+3,Math.sin(a)*r);}return y;};

/* gökyüzü + ışık */
A.saatler={
 gunduz:{ust:'#2f77b5',uf:'#cfe3ea',gunes:'#fff3da',yer:'#b9ac96',yon:[.45,.8,.35],gi:2.0,hi:.26,sis:'#d5e2e4',sisY:900,gece:0,poz:.64},
 ikindi:{ust:'#3a6f9f',uf:'#f0d3a2',gunes:'#ffd49a',yer:'#b69a75',yon:[-.75,.42,.35],gi:2.1,hi:.26,sis:'#dcbf92',sisY:900,gece:.05,poz:.68},
 aksam:{ust:'#23345e',uf:'#e79a68',gunes:'#ff9e62',yer:'#6f5a52',yon:[-.85,.2,.25],gi:1.5,hi:.5,sis:'#a3777a',sisY:650,gece:.75,poz:.92},
 gece:{ust:'#04070f',uf:'#1d2437',gunes:'#a9c0ec',yer:'#2b2620',yon:[.3,.8,-.4],gi:.55,hi:.33,sis:'#141a28',sisY:560,gece:1,poz:1.1},
 seher:{ust:'#16213f',uf:'#7f86a8',gunes:'#b9c6ea',yer:'#3a3843',yon:[.8,.3,.2],gi:.75,hi:.5,sis:'#4d5470',sisY:600,gece:.85,poz:1.1},
 safak:{ust:'#33457e',uf:'#d9a3a4',gunes:'#e6c2d6',yer:'#57506a',yon:[.8,.24,.2],gi:1.0,hi:.62,sis:'#8a7a99',sisY:620,gece:.6,poz:1.05}};
A.Gok=class{
 constructor(sahne,cizici){this.sahne=sahne;this.pm=new T.PMREMGenerator(cizici);this.onbellek={};
  this.u={ust:{value:new T.Color()},uf:{value:new T.Color()},yer:{value:new T.Color()},yon:{value:new T.Vector3()},gun:{value:new T.Color()},gece:{value:0},fiz:{value:0}};
  const mk=()=>new T.ShaderMaterial({uniforms:this.u,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 v;uniform vec3 ust,uf,yer,yon,gun;uniform float gece,fiz;
   /* Preetham gün ışığı modeli */
   vec3 gok(vec3 d,vec3 s){float T=3.2,ry=1.4,mc=.006,G=.8;float se=1000.*max(0.,1.-exp(-((1.6110731556870734-acos(clamp(s.y,-1.,1.)))/1.5)));float sf=1.-clamp(1.-exp(s.y*.45),0.,1.);
    vec3 bR=vec3(5.804542996261093e-6,1.3562911419845635e-5,3.0265902468824876e-5)*(ry-(1.-sf)*0.);vec3 bM=.434*(.2*T*1e-17)*vec3(1.8399918514433978e14,2.7798023919660528e14,4.0790479543861094e14)*mc;
    float z=acos(max(0.,d.y)),iv=1./(cos(z)+.15*pow(93.885-z*57.29578,-1.253));vec3 F=exp(-(bR*8.4e3*iv+bM*1.25e3*iv));float c=dot(d,s);float rp=.0596831*(1.+pow(c*.5+.5,2.)),mp=.0795775*(1.-G*G)/pow(1.-2.*G*c+G*G,1.5);
    vec3 q=(bR*rp+bM*mp)/(bR+bM);vec3 L=pow(se*q*(1.-F),vec3(1.5));L*=mix(vec3(1.),pow(se*q*F,vec3(.5)),clamp(pow(1.-s.y,5.),0.,1.));return pow(max((L+vec3(.1)*F)*.04+vec3(0.,.0003,.00075),0.),vec3(1./2.2));}
   float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
   void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(uf,ust,pow(smoothstep(0.,.62,y),.62));if(fiz>0.&&d.y>0.){vec3 p=gok(d,normalize(yon));c=mix(c,p*p*1.25,fiz*.62);}float g=max(dot(d,normalize(yon)),0.);c+=gun*(pow(g,900.)*3.*(1.-gece*.6)+pow(g,14.)*.22+pow(g,3.)*.07);
   vec3 k=floor(d*170.);float s=h(k);if(d.y>.03&&s>.9965)c+=gece*vec3(.8,.85,1.)*smoothstep(.45,.0,length(fract(d*170.)-.5))*(.4+.6*h(k+3.));
   if(d.y<0.)c=mix(uf,yer,smoothstep(0.,-.12,d.y));gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <encodings_fragment>
   }`});
  this.kubbe=new T.Mesh(new T.SphereGeometry(2200,32,20),mk());this.kubbe.frustumCulled=false;sahne.add(this.kubbe);
  this.hemi=new T.HemisphereLight(0xffffff,0x998877,.7);sahne.add(this.hemi);this.gun=new T.DirectionalLight(0xffffff,2);this.gun.castShadow=true;const s=this.gun.shadow;s.mapSize.set(2048,2048);s.camera.near=1;s.camera.far=320;s.bias=-.0004;s.normalBias=.11;this.golgeAlan(42);sahne.add(this.gun,this.gun.target);sahne.fog=new T.Fog(0xffffff,100,900);}
 golgeAlan(a){const c=this.gun.shadow.camera;c.left=c.bottom=-a;c.right=c.top=a;c.updateProjectionMatrix();this.alan=a;}
 ayarla(ad,cizici,ek={}){const s=Object.assign({},A.saatler[ad],ek);this.s=s;this.ad=ad;const u=this.u;u.ust.value.set(s.ust).convertSRGBToLinear();u.uf.value.set(s.uf).convertSRGBToLinear();u.yer.value.set(s.yer).convertSRGBToLinear();u.yon.value.set(...s.yon).normalize();u.gun.value.set(s.gunes).convertSRGBToLinear();u.gece.value=s.gece>.9?1:s.gece*.3;u.fiz.value=s.gece>.9||ek.projektor?0:1-s.gece*.5;
  this.hemi.color.set(s.hemiUst||s.uf);this.hemi.groundColor.set(s.yer);this.hemi.intensity=s.hi;this.gun.color.set(s.gunes);this.gun.intensity=s.gi;this.sahne.fog.color.set(s.sis);this.sahne.fog.near=s.sisY*.18;this.sahne.fog.far=s.sisY*2.2;cizici.toneMappingExposure=s.poz;
  const k=ad+(ek.k||'');if(!this.onbellek[k]){const t=new T.Scene(),m=new T.Mesh(new T.SphereGeometry(50,24,16),this.kubbe.material);t.add(m);if(ek.projektor){const b=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({color:new T.Color(3,3,2.9)}));b.position.y=30;b.rotation.x=Math.PI/2;t.add(b);}const tm=cizici.toneMapping;cizici.toneMapping=T.NoToneMapping;this.onbellek[k]=this.pm.fromScene(t,.02).texture;cizici.toneMapping=tm;}this.sahne.environment=this.onbellek[k];
  const g=s.gece;A.m.lamba.emissiveIntensity=.12+g*2.6;A.m.pencere.emissiveIntensity=g*.9;for(const k in A.m)if(A.m[k].isMeshStandardMaterial)A.m[k].envMapIntensity=k==='altin'||k==='metal'?1.15:.27;}
 izle(p,kam){this.kubbe.position.copy(kam.position);const y=this.u.yon.value;this.gun.target.position.set(p.x,0,p.z);this.gun.position.set(p.x+y.x*150,Math.max(40,y.y*150),p.z+y.z*150);}
};
})();
