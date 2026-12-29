/* Mescid-i Harâm: Kâbe, Hatîm, Makâm-ı İbrâhim, revaklar, galeriler, minareler, saat kulesi, Mes'â
   Eksenler: +x doğu, -z kuzey. Kâbe'nin köşeleri dört ana yöne bakar; Hacerülesved doğu köşesindedir. 1 birim = 1 metre. */
(function(){
const T=THREE,A=ARAC,MEKAN=window.MEKAN=window.MEKAN||{};
const S2=Math.SQRT1_2,KX=5.05,KZ=5.85,KY=13.1;               /* yarım ölçüler, yükseklik */
const dunya=(lx,lz)=>[(lx+lz)*S2,(lz-lx)*S2], yerel=(x,z)=>[(x-z)*S2,(x+z)*S2];
const MAKAM=dunya(KX+11,1.2),MR=Math.hypot(...MAKAM),MA=Math.atan2(MAKAM[1],MAKAM[0]);

/* Kâbe örtüsü: siyah ipek üstüne gerçek fotoğraflardan düzleştirilmiş kuşak ve levhalar (doku.js). Hiçbir yazı burada çizilmez. */
const metalHar=(c,zem,taban)=>{const w=c.width,h=c.height,o=c.getContext('2d').getImageData(0,0,w,h),d=o.data;for(let i=0;i<d.length;i+=4){const L=Math.max(d[i],d[i+1]),m=taban+Math.min(1,Math.max(0,(L-34)/120))*(1-taban);d[i]=0;d[i+1]=zem-m*(zem-112);d[i+2]=m*205;d[i+3]=255;}
 const e=document.createElement('canvas');e.width=w;e.height=h;e.getContext('2d').putImageData(o,0,0);const t=new T.CanvasTexture(e);t.anisotropy=8;return t;};
function kiswaCiz(yuz,hac){const F=A.foto,f=A.tf||1,W=2048*f,H=2048*f;
 const a=A.doku(W,H,(g,w,h)=>{g.scale(f,f);g.fillStyle='#0b0b0d';g.fillRect(0,0,2048,2048);
  /* jakar dokuma: okunmayan sade zikzak desen */
  for(let r=0;r<67;r++){const y=r*31;g.strokeStyle=r%2?'#151518':'#121215';g.lineWidth=r%2?11:5;g.beginPath();for(let x=-32;x<=2080;x+=32)g.lineTo(x,y+((x/32)&1?10:-10));g.stroke();}
  for(let x=0;x<2048;x+=341){g.fillStyle='rgba(0,0,0,.34)';g.fillRect(x,0,2,2048);}
  g.globalCompositeOperation='lighter';g.drawImage(F['kisve'+yuz],0,0,2048,2048);if(hac&&yuz===1)g.drawImage(F.serit,0,2048-8.6*149.5,60*3.1,3.6*149.5);g.globalCompositeOperation='source-over';});
 return[a,metalHar(a.image,205,0)];}
/* kapı ve perdesi tek fotoğraftan: 1,2–4,8 m genişlik, 1,95–8,95 m yükseklik */
function kapiCiz(){const F=A.foto.kapi,w=F.width,h=F.height;const cik=(yol)=>{const a=A.doku(w,h,g=>{g.beginPath();yol(g);g.clip('evenodd');g.drawImage(F,0,0);});a.premultiplyAlpha=false;return a;};
 const cok=(g,l)=>{l.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();};
 const perde=cik(g=>{cok(g,[[62,60],[440,52],[823,66],[812,700],[793,1448],[583,1450],[560,1330],[500,1010],[436,772],[372,1010],[300,1330],[270,1452],[24,1447],[44,700]]);});
 const kapi=cik(g=>g.rect(196,770,446,838));return{perde,pm:metalHar(perde.image,200,0),kapi,km:metalHar(kapi.image,120,.45),w,h};}
const tasDoku=()=>A.doku(1024,1024,(g,w,h)=>{const r=A.rng(3);g.fillStyle='#b08f55';g.fillRect(0,0,w,h);let y=0,s=0;while(y<h){const bh=[92,78,104,86,96][s++%5];let x=-r()*130;while(x<w){const bw=100+r()*120,v=.75+r()*.45;g.fillStyle=`rgb(${66*v|0},${64*v|0},${60*v|0})`;g.fillRect(x+4,y+4,bw-7,bh-7);for(let i=0;i<60;i++){g.fillStyle=r()<.5?'#8a867c':'#1f1e1c';g.globalAlpha=.16;g.fillRect(x+6+r()*(bw-14),y+6+r()*(bh-14),2+r()*8,2+r()*4);}g.globalAlpha=1;x+=bw;}y+=bh;}},true);

/* örtünün çok yavaş dalgalanması */
function dalga(m,faz,k=1){m.onBeforeCompile=q=>{q.uniforms.uT=INSAN.zaman;q.vertexShader='uniform float uT;\n'+q.vertexShader.replace('#include <beginnormal_vertex>',`vec3 objectNormal=normal;float al=1.-smoothstep(0.,.75,uv.y),fx=position.x*1.7+uT*.55+${faz.toFixed(1)},fy=position.y*.8-uT*.32;objectNormal.x-=cos(fx+sin(fy))*.052*al*${k.toFixed(2)};`).replace('#include <begin_vertex>',`vec3 transformed=position;transformed.z+=(sin(fx+sin(fy))+1.)*.028*al*${k.toFixed(2)};`);};m.customProgramCacheKey=()=>'dalga'+faz+k;return m;}
/* metâf mermerinde Kâbe'nin hafif yansıması: ışın-kutu kesişimi */
function yansit(m,hac){m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvDn=(modelMatrix*vec4(position,1.)).xyz;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 vDn;`).replace('#include <output_fragment>',`{vec3 v=normalize(vDn-cameraPosition);vec3 d=vec3(v.x,-v.y,v.z);vec3 o=vDn;const float s=.70710678;o=vec3((o.x-o.z)*s,o.y,(o.x+o.z)*s);d=vec3((d.x-d.z)*s,d.y,(d.x+d.z)*s);
 vec3 id=1./(d+vec3(1e-5)),b=vec3(${KX.toFixed(2)},13.6,${KZ.toFixed(2)});vec3 t0=(-b-o)*id,t1=(b-o)*id,a=min(t0,t1),c=max(t0,t1);float tn=max(a.x,a.z),tf=min(c.x,c.z);if(tf>tn&&tn>0.){float kn=smoothstep(0.,2.2+tn*.05,tf-tn);float y=o.y+d.y*tn;vec3 p=o+d*tn;float f=pow(1.-max(-v.y,0.),3.);float bl=.35+tn*.03;float ic=1.-smoothstep(13.6-bl,13.6+bl,y);
  float ku=smoothstep(9.-bl*.5,9.+bl*.5,y)*(1.-smoothstep(9.95-bl*.5,9.95+bl*.5,y));float kp=a.x>a.z&&p.x>0.?smoothstep(1.7,1.4,abs(p.z-${(KZ-3).toFixed(2)}))*smoothstep(2.,2.7,y)*smoothstep(9.,8.4,y)*.6:0.;
  float alt=1.-smoothstep(${hac?'5.':'.3'},${hac?'5.5':'.6'},y);vec3 r=mix(vec3(.012),vec3(.5,.32,.09),max(ku*.75,kp));r=mix(r,${hac?'vec3(.62)':'vec3(.12)'},alt);outgoingLight=mix(outgoingLight,r*(outgoingLight+.12),(1.-smoothstep(36.,49.,length(vDn.xz)))*kn*ic*(.08+.5*f));}}
 #include <output_fragment>`);};m.customProgramCacheKey=()=>'yansit'+hac;return m;}
const tasYama=(w,h)=>{const g=new T.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*w/6,u.getY(i)*h/6);return g;};
function kabe(hac){
 const K=new T.Group(),y=new A.Yapi();
 const tas=tasDoku(),taM=new T.MeshStandardMaterial({map:tas,roughness:.75,envMapIntensity:.5});const tg=A.kutu(KX*2,KY,KZ*2,6);const tk=new T.Mesh(tg,taM);tk.position.y=KY/2;tk.castShadow=tk.receiveShadow=true;K.add(tk);
 /* şâzervân: eğimli mermer etek (Hatîm tarafında alçak) */
 const etek=(w,x,z,ry)=>{const s=new T.Shape();s.moveTo(0,0);s.lineTo(.62,0);s.lineTo(.58,.13);s.lineTo(.1,.56);s.lineTo(0,.56);const g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);y.ekle(g,'mermer',0xe9dfcf,x,0,z,ry);};
 etek(KZ*2+.6,KX,0,0);etek(KX*2+.6,0,KZ,-Math.PI/2);etek(KZ*2+.6,-KX,0,Math.PI);y.ekle(A.kutu(KX*2,.16,.5),'mermer',0xe9dfcf,0,.08,-KZ-.25);
 /* halkalar */
 for(let i=0;i<9;i++){y.ekle(new T.TorusGeometry(.07,.02,5,10),'altin',0xe3b655,KX+.62,.12,-KZ+1.2+i*1.3,Math.PI/2);y.ekle(new T.TorusGeometry(.07,.02,5,10),'altin',0xe3b655,-KX-.62,.12,-KZ+1.2+i*1.3,Math.PI/2);}
 /* örtü */
 const alt=hac?5.25:.55,ust=13.55,e=.09;
 const yuzler=[[KZ*2,KX+e,0,Math.PI/2],[KX*2,0,KZ+e,0],[KZ*2,-KX-e,0,-Math.PI/2],[KX*2,0,-KZ-e,Math.PI]];
 yuzler.forEach(([w,x,z,ry],i)=>{const W=w+e*2,h=ust-alt,g=new T.PlaneGeometry(W,h,72,30),p=g.attributes.position,u=g.attributes.uv;for(let k=0;k<p.count;k++){const Y=u.getY(k)*h+alt,X=p.getX(k),kenar=Math.min(1,(W/2-Math.abs(X))/.7);p.setZ(k,(Math.sin(X*5.2+i)*.02+Math.sin(X*2.1+i*2)*.016+Math.sin(X*13+Y)*.006)*kenar*(1-(Y-alt)/h*.72));u.setY(k,Y/13.7);}g.computeVertexNormals();
  const[a,b]=kiswaCiz(i,hac),m=new T.Mesh(g,dalga(parlat(new T.MeshStandardMaterial({map:a,metalnessMap:b,roughnessMap:b,metalness:.6,roughness:1,envMapIntensity:.42})),i));m.position.set(x,(alt+ust)/2,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;K.add(m);
  if(hac){const bg=new T.PlaneGeometry(W+.04,2.15,60,5),q=bg.attributes.position;for(let k=0;k<q.count;k++){const X=q.getX(k),Y=q.getY(k);q.setZ(k,.03+Math.abs(Math.sin(X*2.1+Y))*.05+(Y<-1?.05:0));}bg.computeVertexNormals();const bm=new T.Mesh(bg,A.m.bez.clone());bm.material.vertexColors=false;bm.material.color.set(0xf8f8f5);bm.position.set(x,4.2,z);bm.rotation.y=ry;bm.receiveShadow=true;K.add(bm);}});
 /* üst kenar ve dam */
 for(const[w,d,x,z]of[[KX*2+.36,.36,0,KZ],[KX*2+.36,.36,0,-KZ],[.36,KZ*2+.36,KX,0],[.36,KZ*2+.36,-KX,0]])y.ekle(A.kutu(w,.5,d),'duz',0x0c0c0d,x,13.42,z);
 y.ekle(A.kutu(KX*2-.3,.14,KZ*2-.3),'mermer',0xf3f0e8,0,13.12,0);for(const[w,d,x,z]of[[KX*2-.36,.3,0,KZ-.3],[KX*2-.36,.3,0,-KZ+.3],[.3,KZ*2-.36,KX-.3,0],[.3,KZ*2-.36,-KX+.3,0]])y.ekle(A.kutu(w,.4,d),'mermer',0xefe9dc,x,13.4,z);y.ekle(A.kutu(1.3,.35,1.3),'mermer',0xf6f3ea,2.4,13.35,-3.4);
 /* Mîzâb (altın oluk) */
 y.ekle(A.kutu(.26,.06,1.95),'altin',0xe8bb58,0,12.72,-KZ-.85,0,-.05);for(const s of[-1,1])y.ekle(A.kutu(.035,.25,1.95),'altin',0xe8bb58,s*.13,12.82,-KZ-.85,0,-.05);y.ekle(A.kutu(.24,.5,.03),'altin',0xf0ca70,0,12.5,-KZ-1.82,0,-.12);
 /* kapı: yerden 2,2 m yukarıda, Hacerülesved'e yakın */
 const kz=KZ-3.0,KD=kapiCiz(),ky=5.45;
 const kpM=parlat(new T.MeshStandardMaterial({map:KD.kapi,metalnessMap:KD.km,roughnessMap:KD.km,metalness:.6,roughness:1,alphaTest:.5,envMapIntensity:1.1})),kd=new T.Mesh(new T.PlaneGeometry(3.6,7),kpM);kd.position.set(KX+.225,ky,kz);kd.rotation.y=Math.PI/2;K.add(kd);
 for(const[w,h,yy,zz]of[[.12,3.3,3.95,1.0],[.12,3.3,3.95,-1.0]])y.ekle(A.kutu(.2,h,w),'altin',0xd9a441,KX+.14,yy,kz+zz);y.ekle(A.kutu(.3,.26,1.95),'duz',0x57544d,KX+.18,2.1,kz);
 const pg=new T.PlaneGeometry(3.6,7,28,28),pp=pg.attributes.position;for(let i=0;i<pp.count;i++)pp.setZ(i,Math.sin(pp.getX(i)*4.4)*.022+(pp.getY(i)<0?-pp.getY(i)*.016:0));pg.computeVertexNormals();const pe=new T.Mesh(pg,dalga(parlat(new T.MeshStandardMaterial({map:KD.perde,metalnessMap:KD.pm,roughnessMap:KD.pm,metalness:.6,roughness:1,alphaTest:.5,side:T.DoubleSide,envMapIntensity:.6})),7,.5));pe.position.set(KX+.31,ky,kz);pe.rotation.y=Math.PI/2;pe.castShadow=true;pe.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:KD.perde,alphaTest:.5});K.add(pe);
 /* Hacerülesved: gümüş mahfaza */
 const hk=new T.Group();hk.position.set(KX+.02,1.32,KZ+.02);hk.rotation.y=Math.PI/4;const hy=new A.Yapi();hy.ekle(new T.SphereGeometry(.4,28,14),'metal',0xd9dcdf,0,0,.0,0,0,0,.86,1.16,.52);hy.ekle(new T.TorusGeometry(.215,.05,14,36),'metal',0xf0f2f3,0,0,.185,0,0,0,.94,1.24,1);hy.ekle(new T.TorusGeometry(.33,.022,8,36),'metal',0xb9bdc1,0,0,.1,0,0,0,.9,1.2,1);const g1=A.kure(.23,24,18),g1p=g1.attributes.position;for(let i=0;i<g1p.count;i++){const n=1-.13*A.gurultu(g1p.getX(i)*17+9,g1p.getY(i)*17+4);g1p.setXYZ(i,g1p.getX(i)*n,g1p.getY(i)*n,g1p.getZ(i)*n);}g1.computeVertexNormals();hy.ekle(g1,'cam',0x1a100c,0,0,.17,0,0,0,.93,1.24,.3);hy.bitir(hk);K.add(hk);
 /* Rükn-i Yemânî: örtünün açıldığı köşe */
 if(!hac){for(const[x,z,ry]of[[-KX-.11,KZ-.32,-Math.PI/2],[-KX+.32,KZ+.11,0]]){const m=new T.Mesh(tasYama(.62,1.65),taM);m.position.set(x,1.4,z);m.rotation.y=ry;K.add(m);}y.ekle(A.kutu(.05,1.75,.05),'altin',0xd9a441,-KX-.12,1.42,KZ-.66);y.ekle(A.kutu(.05,1.75,.05),'altin',0xd9a441,-KX+.66,1.42,KZ+.12);
  for(const[x,z,ry]of[[KX+.115,KZ-.36,Math.PI/2],[KX-.36,KZ+.115,0]]){const m=new T.Mesh(tasYama(.7,1.7),taM);m.position.set(x,1.4,z);m.rotation.y=ry;K.add(m);}}
 /* Hatîm */
 const ic=4.65,dis=6.15,mz=-KZ-2.3,s=new T.Shape();s.moveTo(dis,0);const HN=40;for(let i=0;i<=HN;i++){const a=Math.PI*i/HN;s.lineTo(Math.cos(a)*dis,Math.sin(a)*(dis+1));}for(let i=HN;i>=0;i--){const a=Math.PI*i/HN;s.lineTo(Math.cos(a)*ic,Math.sin(a)*(ic+1));}s.closePath();
 const hg=new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:4});hg.rotateX(-Math.PI/2);y.ekle(hg,'mermer',0xffffff,0,.05,mz);
 const s2=new T.Shape();s2.moveTo(ic,0);for(let i=0;i<=HN;i++){const a=Math.PI*i/HN;s2.lineTo(Math.cos(a)*ic,Math.sin(a)*(ic+1));}s2.lineTo(-ic,-2.2);s2.lineTo(ic,-2.2);const hz=new T.ShapeGeometry(s2);hz.rotateX(-Math.PI/2);y.ekle(hz,'mermer',0xe5ece6,0,.02,mz);
 const kd1=new A.Yapi();kd1.ekle(A.torna([[.34,0],[.36,.08],[.14,.2],[.1,.5],[.17,.62],[.1,.75],[.24,.9]],14),'altin',0xe3b047);kd1.ekle(A.sil(.27,.24,.85,8),'lamba',0x3fc46a,0,1.36,0);for(let i=0;i<8;i++){const a=i/8*6.283+.39;kd1.ekle(A.sil(.025,.025,.9,5),'altin',0xe3b047,Math.cos(a)*.28,1.36,Math.sin(a)*.28);}kd1.ekle(A.torna([[.33,0],[.34,.07],[.2,.2],[.17,.3],[.06,.42],[.02,.62]],12),'altin',0xe9bb58,0,1.8,0);
 kd1.ornekle(K,[[-5.4,mz+.0],[0,mz-6.35],[5.4,mz+.0]].map(([x,z])=>A.mat4(x,1.28,z)));
 y.bitir(K);K.rotation.y=Math.PI/4;return K;
}
function makam(){const G=new T.Group(),y=new A.Yapi();y.ekle(A.sil(1.18,1.25,.75,8),'mermer',0xf4f2ec,0,.375,0,.39);y.ekle(A.sil(1.05,1.05,.12,8),'altin',0xd9aa4c,0,.8,0,.39);for(let i=0;i<8;i++){const a=i/8*6.283;y.ekle(A.kutu(.1,1.75,.1),'altin',0xdcae52,Math.cos(a+.39)*.98,1.7,Math.sin(a+.39)*.98,-a);}
 y.ekle(A.torna([[1.12,0],[1.14,.12],[.98,.22],[.46,.72],[.46,.78]],8),'altin',0xe7c273,0,2.55,0,.39);y.ekle(A.torna([[.42,0],[.44,.35],[.42,.5],[.3,.72],[.1,.86],[.05,.95],[.09,1.03],[.04,1.12],[.02,1.3]],18),'altin',0xe9bf62,0,3.3,0);y.ekle(new T.TorusGeometry(.09,.02,5,14,4.6),'altin',0xe9bf62,0,4.68,0,.78,0,-.72);
 y.ekle(A.kure(.42,14,10),'altin',0xcf9f45,0,1.0,0,0,0,0,1,1.3,1);y.bitir(G);
 const kf=A.doku(256,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#d9a94c';g.lineWidth=7;for(let r=0;r<11;r++)for(let c=0;c<6;c++){const x=c*51+(r%2?25:0),yy=r*50;g.beginPath();for(let k=0;k<=6;k++){const a=k/6*6.283+.52;g.lineTo(x+Math.cos(a)*28,yy+Math.sin(a)*28);}g.stroke();}g.lineWidth=12;g.strokeRect(5,5,w-10,h-10);});
 const km=new T.MeshStandardMaterial({map:kf,metalness:.9,roughness:.35,alphaTest:.4,side:T.DoubleSide});const cm=new T.MeshStandardMaterial({color:0xcfe0d8,roughness:.05,metalness:.2,transparent:true,opacity:.22});
 for(let i=0;i<8;i++){const a=i/8*6.283+.0;const r=.9;for(const m of[km,cm]){const p=new T.Mesh(new T.PlaneGeometry(.72,1.7),m);p.position.set(Math.cos(a)*r*(m===cm?.98:1),1.7,Math.sin(a)*r*(m===cm?.98:1));p.rotation.y=Math.PI/2-a;G.add(p);}}
 G.position.set(MAKAM[0],0,MAKAM[1]);G.rotation.y=Math.PI/4;return G;}

const GA=Math.PI*.75, SA=Math.atan2(44,104);   /* kapı koridoru (güneybatı) ve Safâ geçidi açıları */
const uv=(x,z)=>[(-x+z)*S2,(x+z)*S2];           /* koridor ekseni */
const acikAci=(a,r,pay=0)=>{const f=(d)=>{let q=Math.abs(((a-d+Math.PI*3)%(Math.PI*2))-Math.PI);return q*r;};return f(GA)<9.5+pay||f(SA)<8+pay;};

function yapi(G,hac,kesit){
 const y=new A.Yapi();
 /* metâf zemini */
 const zem=A.doku(2048,2048,(g,w,h)=>{const c=w/2,r=A.rng(9);g.fillStyle='#f6f7f6';g.fillRect(0,0,w,h);const o=w/2/50;for(let R1=50;R1>5;R1-=1.35){const n=Math.max(16,Math.round(R1*4.2));for(let i=0;i<n;i++){const v=232+r()*23|0;g.fillStyle=`rgb(${v},${v},${v-1})`;g.beginPath();g.arc(c,c,R1*o,i/n*6.283,(i+1)/n*6.283);g.arc(c,c,(R1-1.35)*o,(i+1)/n*6.283,i/n*6.283,true);g.fill();}}
  g.strokeStyle='rgba(112,114,112,.75)';g.lineWidth=1.3;for(let R1=50;R1>5;R1-=1.35){g.beginPath();g.arc(c,c,R1*o,0,7);g.stroke();}for(let i=0;i<120;i++){const a=i/120*6.283;g.beginPath();g.moveTo(c+Math.cos(a)*9*o,c+Math.sin(a)*9*o);g.lineTo(c+Math.cos(a)*50*o,c+Math.sin(a)*50*o);g.stroke();}
  for(const[R1,l]of[[16.4,4],[29,4],[42,5],[48.8,9]]){g.strokeStyle='rgba(96,98,98,.7)';g.lineWidth=l;g.beginPath();g.arc(c,c,R1*o,0,7);g.stroke();}});
 const mz=new T.Mesh(new T.CircleGeometry(50,96),yansit(new T.MeshStandardMaterial({map:zem,color:0xcfcfca,roughness:.24,envMapIntensity:.75}),hac));mz.rotation.x=-Math.PI/2;mz.position.y=.012;mz.receiveShadow=true;G.add(mz);
 /* geniş avlu zemini */
 const av=new T.CircleGeometry(235,80);av.rotateX(-Math.PI/2);const u=av.attributes.uv,p=av.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/9,p.getZ(i)/9);y.ekle(av,'mermer',0xe3e6e4,0,-.02,0);const dz=new T.CircleGeometry(1500,40);dz.rotateX(-Math.PI/2);const du=dz.attributes.uv,dp=dz.attributes.position;for(let i=0;i<du.count;i++)du.setXY(i,dp.getX(i)/20,dp.getZ(i)/20);y.ekle(dz,'kum',0xa89a86,0,-.35,0);
 y.bitir(G,false);
 /* Osmanlı revakı */
 const rb=new A.Yapi(),n1=72,bw=2*Math.PI*53/n1,tn=0xd9a873,tn2=0xf0dcb8;rb.ekle(A.kemer(bw+.12,6.1,bw*.74,4.9,.7,.4),'duz',tn2,0,1.0,1.6);rb.ekle(A.kutu(bw+.12,.16,.9),'duz',tn,0,7.1,1.6);rb.ekle(A.kutu(bw+.12,.5,.8),'duz',tn,0,6.55,1.6);
 for(let i=0;i<5;i++)rb.ekle(new T.ConeGeometry(.24,.5,4),'duz',tn2,-bw/2+bw/5*(i+.5),7.42,1.6,.78);rb.ekle(A.kutu(bw+.12,6.1,.4),'duz',0xd8c6a4,0,20,0);rb.k.duz.pop();
 rb.ekle(A.sil(.3,.34,3.4,10),'mermer',0xe5e7e4,-bw/2,2.2,1.6);rb.ekle(A.torna([[.34,0],[.62,.45],[.62,.62],[0,.62]],10),'mermer',0xf4f2ea,-bw/2,3.8,1.6);rb.ekle(A.kutu(.95,.6,.95),'mermer',0xb9bdb9,-bw/2,.3,1.6);rb.ekle(A.sil(.3,.34,3.4,8),'mermer',0xe5e7e4,-bw/2,2.2,-1.7);rb.ekle(A.kemer(bw+.12,6.1,bw*.74,4.9,.5,.4),'duz',0xe7cfa6,0,1.0,-1.7);
 const kb=new T.SphereGeometry(1.75,16,7,0,6.283,0,1.45);rb.ekle(kb,'duz',0xefe7d6,0,6.75,0,0,0,0,1,.72,1);rb.ekle(A.kutu(bw+.12,.2,3.9),'duz',0xe2d5bb,0,6.95,0);rb.ekle(new T.ConeGeometry(.1,.7,6),'altin',0xe0b04a,0,8.25,0);
 for(const s of[-.5,.5])for(let k=0;k<5;k++)0;
 const L=[];for(let i=0;i<n1;i++){const a=(i+.5)/n1*6.283;if(acikAci(a,53))continue;L.push(A.mat4(Math.cos(a)*53,0,Math.sin(a)*53,-Math.PI/2-a+0));}rb.ornekle(G,L);
 /* büyük galeriler */
 const gb=new A.Yapi(),n2=44,gw=2*Math.PI*64/n2,k1=0xf1ece0,k2=0xe2dccd;gb.ekle(A.kemer(gw+.15,13,gw*.72,10.6,1.6,.3),'mermer',k1,0,0,0);gb.ekle(A.kutu(gw*.74,1.15,.25),'mermer',0xffffff,0,5.6,.5);gb.ekle(A.kutu(gw*.74,.35,7),'duz',k2,0,4.95,-3);gb.ekle(A.kutu(gw*.74,.12,.3),'altin',0xcfa24e,0,6.22,.5);
 gb.ekle(A.kutu(gw+.15,1.3,2.6),'mermer',0xf8f5ec,0,13.6,.7);gb.ekle(A.kutu(gw+.15,.3,3.2),'duz',0xd7ccb4,0,12.95,.8);gb.ekle(A.kutu(gw+.15,1.1,.16),'metal',0xe7e9e8,0,14.75,1.85);
 for(const s of[-1,1])gb.ekle(A.torna([[.1,0],[.55,.7],[.75,1.5],[.75,1.7]],8),'duz',k2,s*gw/2,11.3,1.1);gb.ekle(A.sil(.95,1.05,10.5,12),'mermer',0xd9dcd8,-gw/2,5.2,-7.5);gb.ekle(A.sil(.95,1.05,10.5,12),'mermer',0xd9dcd8,-gw/2,5.2,-15);
 gb.ekle(A.kutu(gw+.9,.5,18),'duz',0xe9dfca,0,12.75,-9.5);gb.ekle(A.kure(.5,8,6),'lamba',0xfff3d6,0,11.4,-4);gb.ekle(A.kure(.5,8,6),'lamba',0xfff3d6,0,11.4,-11);
 gb.ekle(A.kemer(gw+.35,10,gw*.62,7.6,1.2,.3),'mermer',0xede7d9,0,13.2,-4);gb.ekle(A.kutu(gw+.5,1.2,2.2),'mermer',0xf8f5ec,0,23.6,-3.6);gb.ekle(A.kutu(gw+1.6,.5,16),'duz',0xe6dfcf,0,23,-11);gb.ekle(A.kutu(gw+.3,.95,.14),'metal',0xe7e9e8,0,24.6,-2.7);
 gb.ekle(A.sil(.07,.1,3.6,6),'metal',0xd5d8da,0,16.8,1.4);gb.ekle(A.kutu(.9,.25,.5),'lamba',0xffffff,0,18.6,1.6);
 const L2=[];for(let i=0;i<n2;i++){const a=(i+.5)/n2*6.283;if(acikAci(a,64,1))continue;L2.push(A.mat4(Math.cos(a)*64,0,Math.sin(a)*64,Math.PI/2-a));}
 for(const m of L2){const e=new T.Matrix4().makeRotationY(Math.PI);m.multiply(e);}gb.ornekle(G,L2);
 /* arka duvar + dam */
 const y2=new A.Yapi();const ad=A.doku(1024,256,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#c5ad84');q.addColorStop(1,'#8f7a5c');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<32;i++){g.fillStyle='#e6d6b3';g.fillRect(i*32+12,20,8,h);g.fillStyle='#fff3cf';g.beginPath();g.arc(i*32,60,6,0,7);g.fill();}const r=A.rng(4);for(let i=0;i<1100;i++){g.fillStyle=['#fff','#f2efe6','#222','#d8d2c2'][r()*4|0];const yy=h-6-r()*34;g.fillRect(r()*w,yy,4,9);}},true);ad.repeat.set(12,1);
 const dm=new T.MeshStandardMaterial({map:ad,side:T.DoubleSide,roughness:.8,emissive:0xffffff,emissiveMap:ad,emissiveIntensity:.35});
 const bol=[[SA+.16,GA-.2],[GA+.2,SA+Math.PI*2-.16]];
 for(const[a0,a1]of bol){const g=new T.CylinderGeometry(86,86,13,60,1,true,Math.PI/2-a1,a1-a0);const m=new T.Mesh(g,dm);m.position.y=6.5;G.add(m);
  y2.ekle(A.halka(84,101,23.4,a0,a1,110),'blok',0xd9dcd6);y2.ekle(A.halka(70,101,.5,a0,a1,110),'mermer',0xf2f0e8,0,23.4,0);y2.ekle(A.halka(100,101.4,1.4,a0,a1,110),'mermer',0xf6f3ea,0,23.8,0);}
 for(const a of[.95,1.6,3.3,4.0,4.7,5.4]){const x=Math.cos(a)*90,z=Math.sin(a)*90;y2.ekle(A.sil(6,6,2,20),'mermer',0xeee9db,x,24.8,z);y2.ekle(new T.SphereGeometry(5.8,24,10,0,6.283,0,1.57),'duz',0xcbb98f,x,25.6,z,0,0,0,1,.85,1);y2.ekle(new T.ConeGeometry(.2,2,6),'altin',0xe0b04a,x,31.4,z);}
 /* Hacerülesved hizasını gösteren yeşil ışık */
 y2.ekle(A.kutu(.3,1.6,.5),'isik',0x18e07a,61.6,14.9,0);y2.ekle(A.kutu(.3,1.6,.5),'isik',0x18e07a,50.9,7.6,0);
 /* kapı koridoru */
 const ax=-S2,az=S2;for(let k=0;k<7;k++){const d=60+k*9.5;const g=A.kemer(20,12.5,12.5,10.4,1.2,.35);y2.ekle(g,'mermer',k%2?0xf3efe4:0xe9e3d3,ax*d,0,az*d,-Math.PI/4);for(const s of[-1,1]){y2.ekle(A.kure(.34,10,8),'lamba',0xfff0c8,ax*d+s*4.2*S2,8.1,az*d+s*4.2*S2);}}
 for(const s of[-1,1]){const cx=ax*91+s*9.6*S2,cz=az*91+s*9.6*S2;y2.ekle(A.kutu(1.2,12.5,72),'blok',0xdcdfd9,cx,6.25,cz,-Math.PI/4);y2.ekle(A.kutu(1.3,1,72),'mermer',0xcdb98f,cx,3.2,cz,-Math.PI/4);}
 y2.bitir(G);const cat=new A.Yapi();cat.ekle(A.kutu(20.5,.6,74),'mermer',0xf4f1e6,ax*92,12.9,az*92,-Math.PI/4);
 /* avizeler */
 const av2=new A.Yapi();av2.ekle(A.sil(.03,.03,2.2,5),'altin',0xd9a94c,0,2.6,0);for(const[r,h,n]of[[1.25,1.1,14],[.85,1.5,10],[.45,1.85,6]]){av2.ekle(new T.TorusGeometry(r,.045,6,28),'altin',0xe0b050,0,h,0,0,Math.PI/2);for(let i=0;i<n;i++){const q=i/n*6.283;av2.ekle(A.torna([[.02,0],[.07,.1],[.06,.24],[.02,.3]],6),'lamba',0xfff4d6,Math.cos(q)*r,h,Math.sin(q)*r);}}av2.ekle(A.kure(.2,10,8),'altin',0xe0b050,0,.95,0);
 av2.ornekle(G,[64.7,74.2,83.7,93.2,102.7,112.2].map(d=>A.mat4(ax*d,7.7,az*d)),false);
 /* halı */
 const y3=new A.Yapi();for(const s of[-1,1])y3.ekle(A.kutu(4,.03,66),'duz',0x8d2430,ax*92+s*4.6*S2,.02,az*92+s*4.6*S2,-Math.PI/4);
 /* dış kapı */
 const kp=new T.Group(),ky=new A.Yapi(),dT=0xd2d6d0;for(const s of[-1,1]){ky.ekle(A.kutu(16,27,13),'blok',dT,s*18.5,13.5,0);ky.ekle(A.kutu(16.4,1.2,13.4),'mermer',0xf3efe4,s*18.5,9.6,0);ky.ekle(A.kutu(16.4,1.2,13.4),'mermer',0xf3efe4,s*18.5,16.5,0);ky.ekle(A.kutu(16.6,1.6,13.6),'mermer',0xf6f2e8,s*18.5,27.3,0);ky.ekle(A.kemer(5,9,3,7.4,.4),'mermer',0xcbb98f,s*18.5,17.6,6.7);ky.ekle(A.kutu(3,7,.2),'cam',0x2a3a3a,s*18.5,21,6.55);}
 for(let i=-1;i<=1;i++){ky.ekle(A.kemer(7,13,5,11.4,2,.4),'mermer',0xf5f0e2,i*7,0,5.2);ky.ekle(A.kemer(5.5,7.5,3.4,6,.6,.3),'duz',0xcdb07a,i*7,14.4,6.3);ky.ekle(A.kutu(3.4,6,.15),'cam',0x35423e,i*7,17.3,6);}
 for(let i=0;i<4;i++)ky.ekle(A.sil(.55,.6,8,14),'mermer',0xffffff,-10.5+i*7,4,6.6);ky.ekle(A.kutu(21,9.4,2.2),'blok',0xe3dcc8,0,17.7,5);ky.ekle(A.kutu(22,1.4,3),'mermer',0xf6f2e8,0,13.6,5.4);ky.ekle(A.kutu(24,2,4),'mermer',0xf6f2e8,0,24,4.6);ky.ekle(A.kutu(21,1.2,13),'mermer',0xeae5d6,0,13.1,-2);
 for(let i=0;i<22;i++)ky.ekle(new T.ConeGeometry(.45,1.4,4),'duz',0xf6f2e8,-11+i*1.05,25.7,6.2,.78);for(let i=0;i<9;i++)for(const s of[-1,1])ky.ekle(new T.ConeGeometry(.6,1.8,4),'duz',0xf6f2e8,s*(11.4+i*1.78),29,6.4,.78);
 ky.bitir(kp);A.levha(kp,A.yazi([{t:'باب الملك عبد العزيز',b:64,y:.3,ar:1,k:700},{t:"Melik Abdülaziz Kapısı · 1",b:34,y:.74}],{w:640,h:170,zemin:'#00604a'}),7,1.86,0,12.4,7.7,0,false);kp.position.set(ax*128,0,az*128);kp.rotation.y=-Math.PI/4;G.add(kp);
 /* minareler */
 const mn=A.minare(80),my=[];for(const s of[-1,1])my.push(A.mat4(ax*126+s*26*S2,8,az*126+s*26*S2,-Math.PI/4));for(const[a,r]of[[Math.PI-.14,112],[Math.PI+.14,112],[-1.95,112],[-1.68,112],[-1.0,118],[-.75,118],[1.55,113]])my.push(A.mat4(Math.cos(a)*r,0,Math.sin(a)*r,-a));mn.ornekle(G,my);
 /* Mes'â */
 mesa(y3,cat,G);
 y3.bitir(G,false);kesit.push(...cat.bitir(G,false));
 /* avlu lambaları, şemsiyeler */
 const dl=A.direk(17),dL=[];for(let i=0;i<9;i++)for(const s of[-1,1]){const d=146+i*9.5,o=s*(26);dL.push(A.mat4(ax*d+o*S2,0,az*d+o*S2));}dl.ornekle(G,dL,false);
 /* Safâ geçidi */
 const sg=new A.Yapi();for(const s of[-1,1])sg.ekle(A.kutu(44,12.5,1.2),'blok',0xdcdfd9,Math.cos(SA)*81-Math.sin(SA)*s*8.4,6.25,Math.sin(SA)*81+Math.cos(SA)*s*8.4,-SA);for(let k=0;k<4;k++){const d=61+k*11;sg.ekle(A.kemer(17.5,12.5,11,10.2,1,.35),'mermer',0xf0ebdd,Math.cos(SA)*d,0,Math.sin(SA)*d,Math.PI/2-SA);}sg.bitir(G);
 A.levha(G,A.yazi([{t:'الصفا والمروة',b:60,y:.32,ar:1,k:700},{t:"Safâ – Merve →",b:38,y:.76}],{w:560,h:170,zemin:'#00604a'}),6,1.8,Math.cos(SA)*59.6,11.2,Math.sin(SA)*59.6,-Math.PI/2-SA,false);
 sehir(G);
}
const MX0=102.5,MX1=121.5,MZ0=-80,MZ1=66,YE0=-10,YE1=22;
function mesa(y3,cat,G){
 const orta=(MX0+MX1)/2,boy=MZ1-MZ0,y=new A.Yapi();const zg=A.kutu(19,.1,boy,5);y3.ekle(zg,'mermer',0xffffff,orta,0,(MZ0+MZ1)/2);for(const x of[MX0+1.4,MX1-1.4,orta])y3.ekle(A.kutu(.16,.02,boy),'duz',0x39423f,x,.062,(MZ0+MZ1)/2);
 const n=20,bw=boy/n;const b=new A.Yapi();b.ekle(A.kemer(bw+.05,10.6,bw*.66,8.4,1,.35),'mermer',0xf0e6cf,0,0,0,Math.PI/2);b.ekle(A.kutu(.12,8,bw*.7),'cam',0x4f6a70,.35,4,0);for(let i=-2;i<=2;i++)b.ekle(A.kutu(.2,8.2,.12),'duz',0x1e2422,.2,4.1,i*bw*.13);for(let i=1;i<4;i++)b.ekle(A.kutu(.2,.12,bw*.68),'duz',0x1e2422,.2,i*2,0);b.ekle(A.kutu(1.3,9.2,1.25),'mermer',0xd7dcdb,0,4.6,bw/2);b.ekle(A.kutu(1.36,.8,1.31),'duz',0x232827,0,.4,bw/2);
 b.ornekle(G,Array.from({length:n},(_,i)=>A.mat4(MX1+.6,0,MZ0+bw*(i+.5))));
 const c=new A.Yapi();c.ekle(A.kutu(1.3,10.6,1.3),'mermer',0xd7dcdb,0,5.3,bw/2);c.ekle(A.kutu(1.36,.8,1.36),'duz',0x232827,0,.4,bw/2);c.ekle(A.kutu(.8,1.2,bw),'mermer',0xf0e9d8,0,5.9,0);c.ekle(A.kutu(.3,1,bw-1.2),'duz',0x2a2c28,0,7,0);c.ekle(A.kutu(1,2.6,bw),'mermer',0xe8dcc2,0,9.3,0);for(const s of[-1,1])c.ekle(A.torna([[.1,0],[.5,.6],[.7,1.6]],6),'duz',0xf4eedf,0,4.0,s*bw/2);c.ekle(A.kutu(.26,.9,bw-1.3),'duz',0x3a372c,0,.45,0);c.ekle(A.kutu(.3,.08,bw-1.3),'altin',0xcfa24e,0,.94,0);
 const cm=[];for(let i=0;i<n;i++){const z=MZ0+bw*(i+.5);if(z>34&&z<56)continue;if(z>-72&&z<-62&&0)continue;cm.push(A.mat4(MX0-.6,0,z));}c.ornekle(G,cm);
 for(const z of[34,56]){y.ekle(A.kutu(1.3,10.6,1.3),'mermer',0xd7dcdb,MX0-.6,5.3,z);}
 /* tavan */
 cat.ekle(A.kutu(21.5,.5,boy+18),'duz',0xe9ddc4,orta,10.9,(MZ0+MZ1)/2);const t=new A.Yapi();t.ekle(A.kutu(19,.8,.7),'duz',0xf3ead6,0,10.3,0);for(const s of[-6,0,6])t.ekle(A.kutu(4.6,.15,bw-2),'duz',0xd9c49c,s,10.6,bw/2);for(const s of[-6,0,6]){t.ekle(A.sil(.03,.03,1.5,5),'altin',0xcfa24e,s,9.7,bw/2);t.ekle(A.sil(.2,.38,.45,10),'lamba',0xfffaf0,s,8.9,bw/2);}
 const tl=t.ornekle(G,Array.from({length:n},(_,i)=>A.mat4(orta,0,MZ0+bw*i)),false);cat.ek=tl;
 /* yeşil ışıklar (hervele bölgesi) */
 const yb=YE1-YE0,g=new A.Yapi();for(const s of[-5.4,-1.8,1.8,5.4]){g.ekle(A.kutu(.34,.4,yb),'duz',0x4a2f22,orta+s,8.3,(YE0+YE1)/2);g.ekle(A.kutu(.12,.08,yb),'isik',0x1bf07f,orta+s,8.06,(YE0+YE1)/2);}for(const z of[YE0,YE1]){g.ekle(A.kutu(14,.7,.5),'duz',0x4a2f22,orta,8.4,z);for(const s of[-5.4,-1.8,1.8,5.4]){g.ekle(A.kure(.2,8,6),'isik',0x1bf07f,orta+s,7.95,z);g.ekle(A.sil(.04,.04,2,5),'altin',0xcfa24e,orta+s,9.6,z);}for(const x of[MX0+.3,MX1-.3])g.ekle(A.kutu(.12,4.6,.4),'isik',0x1bf07f,x,3,z);g.ekle(A.kutu(19,.03,.5),'isik',0x2bbd76,orta,.07,z);}
 kesitEk.push(...g.bitir(G,false).filter(m=>0));
 /* Safâ ve Merve kayaları */
 const kaya=(z,yon)=>{for(let i=0;i<9;i++){const r=A.rng(i+z*3|0),k=new T.IcosahedronGeometry(1,3),p=k.attributes.position;for(let q=0;q<p.count;q++){const f=.72+.62*A.fbm(p.getX(q)*2.2+i*9,p.getY(q)*2.2+p.getZ(q)*2,4);p.setXYZ(q,p.getX(q)*f,p.getY(q)*f,p.getZ(q)*f);}k.computeVertexNormals();const x=orta-8+i*2+(r()-.5);y.ekle(k,'kaya',i%2?0x8a7763:0x9b8874,x,.3,z+yon*(2.2+r()*2.4),r()*6,0,0,2.2+r()*1.1,1.9+r()*2.1,2.4);}
  y.ekle(A.kutu(18,1.1,.07),'cam',0xaec4c4,orta,.65,z-yon*1.6);y.ekle(A.sil(.05,.05,18,8),'metal',0xd9dcde,orta,1.24,z-yon*1.6,0,0,Math.PI/2);for(let i=0;i<=6;i++)y.ekle(A.sil(.05,.05,1.25,8),'metal',0xd9dcde,orta-9+i*3,.62,z-yon*1.6);
  y.ekle(A.kutu(23,11,1),'blok',0xe6dfcd,orta,5.5,z+yon*7.6);};kaya(MZ1-1,1);kaya(MZ0+1,-1);
 A.levha(G,A.yazi([{t:'الصفا',b:88,y:.32,ar:1,k:700},{t:"SAFÂ · sa'yin başlangıcı",b:38,y:.78}],{w:560,h:200,zemin:'#00604a'}),5.6,2,orta,6.2,MZ1-2.5,Math.PI);
 A.levha(G,A.yazi([{t:'المروة',b:88,y:.32,ar:1,k:700},{t:"MERVE · sa'yin bitişi",b:38,y:.78}],{w:560,h:200,zemin:'#00604a'}),5.6,2,orta,6.2,MZ0+2.5,0);
 y.bitir(G);
 /* berber avlusu */
 const br=new A.Yapi();for(let i=0;i<4;i++){const z=-86+i*11;br.ekle(A.kutu(8,5,10.6),'duz',i%2?0xe9e0cf:0xdcd3c0,161,2.5,z);br.ekle(A.kutu(.2,3,7.6),'cam',0x4a6468,156.95,1.9,z);br.ekle(A.kutu(1.8,.14,9.6),'duz',[0x0c7a57,0x2b5f8d,0x8a3546,0xb07a2e][i],156.2,3.75,z,0,0,.14);A.levha(G,A.yazi([{t:'حلاق',b:62,y:.34,ar:1,k:700},{t:'Berber · Barber',b:36,y:.76}],{w:460,h:160,zemin:'#00604a'}),4,1.4,156.85,4.6,z,-Math.PI/2,false);
  for(const s of[-2,2]){br.ekle(A.kutu(.6,.12,.6),'duz',0x2b2b2e,153.6,.55,z+s);br.ekle(A.kutu(.1,.75,.6),'duz',0x2b2b2e,153.92,.95,z+s);br.ekle(A.sil(.05,.24,.5,10),'metal',0xc9ccce,153.6,.25,z+s);}}br.bitir(G);
}
let kesitEk=[],isikli=[];const parlat=m=>{m.emissive=new T.Color(0xffffff);m.emissiveMap=m.map;isikli.push(m);return m;};
function sehir(G){
 /* saat kulesi */
 const K=new T.Group(),y=new A.Yapi(),bj=0xe6d5b4;const kule=(x,z,w,d,h)=>{const g=A.kutu(w,h,d,18);y.ekle(g,'pencere',bj,x,h/2,z);y.ekle(A.kutu(w+1.5,3,d+1.5),'duz',0xcdb88f,x,h,z);y.ekle(A.kutu(w*.6,8,d*.6),'pencere',bj,x,h+4,z);};
 kule(0,0,46,46,215);for(const s of[-1,1])for(const t of[-1,1])y.ekle(A.sil(3.5,3.5,226,10),'duz',0xd8c49b,s*23,113,t*23);kule(-52,-14,34,44,128);kule(52,-14,34,44,128);kule(-86,8,34,40,108);kule(86,8,34,40,108);kule(-34,34,40,34,120);kule(34,34,40,34,120);y.ekle(A.kutu(210,34,80),'pencere',0xeadfc8,0,17,0);
 y.ekle(A.kutu(50,46,50),'duz',0xd9c79e,0,238,0);y.ekle(A.torna([[27,0],[24,8],[15,22],[9,34],[6,44],[5,58]],8),'duz',0x3c8f86,0,261,0,.39);y.ekle(A.torna([[5,0],[4,20],[2,44],[.8,60]],10),'altin',0xe3b24c,0,317,0);y.ekle(new T.TorusGeometry(8,1.6,8,30,4.7),'altin',0xf0c35e,0,386,0,0,0,-.78);
 y.bitir(K,false);const sa=A.doku(512,512,(g,w)=>{g.fillStyle='#0c6b4e';g.fillRect(0,0,w,w);g.fillStyle='#f4f7f1';g.beginPath();g.arc(256,256,226,0,7);g.fill();g.strokeStyle='#0c6b4e';g.lineWidth=10;g.beginPath();g.arc(256,256,204,0,7);g.stroke();for(let i=0;i<60;i++){const a=i/60*6.283;g.lineWidth=i%5?4:15;g.beginPath();g.moveTo(256+Math.cos(a)*(i%5?192:165),256+Math.sin(a)*(i%5?192:165));g.lineTo(256+Math.cos(a)*200,256+Math.sin(a)*200);g.stroke();}const kol=(a,l,k)=>{g.lineWidth=k;g.lineCap='round';g.beginPath();g.moveTo(256,256);g.lineTo(256+Math.sin(a)*l,256-Math.cos(a)*l);g.stroke();};const n=new Date();kol((n.getHours()%12+n.getMinutes()/60)/12*6.283,112,20);kol(n.getMinutes()/60*6.283,168,12);});
 for(let i=0;i<4;i++){const a=i*Math.PI/2,m=new T.Mesh(new T.PlaneGeometry(42,42),new T.MeshBasicMaterial({map:sa,toneMapped:false}));m.position.set(Math.sin(a)*25.4,238,Math.cos(a)*25.4);m.rotation.y=a;K.add(m);}
 K.position.set(-26,0,330);K.rotation.y=.05;K.scale.setScalar(.92);G.add(K);
 /* binalar */
 const r=A.rng(21),b=new A.Yapi();for(let i=0;i<150;i++){const a=r()*6.283,d=255+r()*230,x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.abs(x+26)<130&&z>230)continue;if(uv(x,z)[0]>120&&Math.abs(uv(x,z)[1])<60&&d<290)continue;const h=16+r()*r()*85,w=16+r()*22;b.ekle(A.kutu(w,h,w*(.7+r()*.6),18),'pencere',[0xe8dcc6,0xd9c8aa,0xf0ebe0,0xcbb494,0xd8cfc4][r()*5|0],x,h/2-1,z,r()*3);}b.bitir(G,false);
 const t=new A.Yapi();for(const[x,z,rx,rz,h,s]of[[430,-120,240,330,150,1],[330,-430,330,230,135,2],[-420,-330,330,280,165,3],[-560,120,280,330,140,4],[-240,-640,420,240,170,5],[260,560,360,260,130,6],[560,240,260,340,150,7],[-420,560,360,280,140,8]])t.ekle(A.tepe(rx,rz,h,s*13,40),'kaya',undefined,x,-8,z);t.bitir(G,false);
}

MEKAN.harem={ad:'Mescid-i Harâm',kur(o){
 const G=new T.Group(),kesit=[];kesitEk=[];isikli=[];G.add(kabe(o.hac),makam());yapi(G,o.hac,kesit);
 /* zemzem */
 const z=new A.Yapi(),za=Math.atan2(30,37);const zg=new T.Group();z.ekle(A.kutu(11,2.5,.8),'mermer',0xeae6da,0,1.25,0);z.ekle(A.kutu(11.4,.35,1.1),'mermer',0xcdb98f,0,2.65,0);z.ekle(A.kutu(10.6,.3,.7),'metal',0xc7cbcd,0,.75,-.7);for(let i=0;i<9;i++){z.ekle(A.sil(.035,.035,.3,6),'metal',0xe6e8ea,-4.4+i*1.1,1.35,-.5,0,Math.PI/2);z.ekle(A.kutu(.16,.05,.05),'metal',0xe6e8ea,-4.4+i*1.1,1.44,-.6);}for(let i=0;i<4;i++){z.ekle(A.sil(.42,.36,1.25,16),'duz',0xd8b98a,-7.2-i*1,.62,-.2);z.ekle(A.sil(.44,.44,.12,16),'duz',0xf4f0e4,-7.2-i,1.3,-.2);}z.bitir(zg);
 A.levha(zg,A.yazi([{t:'ماء زمزم',b:70,y:.34,ar:1,k:700},{t:'ZEMZEM · Zamzam water',b:34,y:.78}],{w:600,h:170,zemin:'#00604a'}),5.4,1.5,0,3.65,-.1,Math.PI,false);zg.position.set(Math.cos(za)*47.2,0,Math.sin(za)*47.2);zg.rotation.y=Math.PI/2-za;G.add(zg);
 const hz=-KZ-2.3;
 const S={grup:G,kesit,ad:'Mescid-i Harâm',sinir:240,makam:MAKAM,SA,GA,mesa:{MX0,MX1,MZ0,MZ1,YE0,YE1},
  nokta:{avlu:[-S2*172,S2*172],avluMerkez:[-S2*156,S2*156],kapi:[-S2*113,S2*113],metafGiris:[-S2*42,S2*42],hacer:[20,0],tavaf:[20,0],makam:dunya(KX+18.5,2.6),zemzem:[Math.cos(za)*44.4,Math.sin(za)*44.4],safa:[112,59.5],say:[112,59.5],merve:[112,-73],berber:[150.5,-69]},
  bak:{kapi:[0,0],metafGiris:[0,0],hacer:[0,0],tavaf:[0,0],makam:[0,0],zemzem:[Math.cos(za)*50,Math.sin(za)*50],safa:[0,0],say:[112,0],merve:[0,0],berber:[160,-69],avlu:[-90,90],avluMerkez:[-90,90]},
  basYon:{avlu:[0,0]},
  yuru(x,z){const r=Math.hypot(x,z);if(r<49.2){const[lx,lz]=yerel(x,z);if(Math.abs(lx)<KX+1&&Math.abs(lz)<KZ+1)return false;if(lz<-KZ+.5&&Math.abs(lx)<7&&Math.hypot(lx,Math.max(0,-(lz-hz))*6.6/7.6)<6.6)return false;if(Math.hypot(x-MAKAM[0],z-MAKAM[1])<1.75)return false;const zx=x-Math.cos(za)*47.2,zz=z-Math.sin(za)*47.2;const c=Math.cos(za),s=Math.sin(za);const d=zx*c+zz*s,t=-zx*s+zz*c;if(d>-1.3&&Math.abs(t)<11)return false;return true;}
   const[u,v]=uv(x,z);if(u>40&&u<137&&Math.abs(v)<(u>118?9.8:7.4))return true;if(u>=134&&u<205&&Math.abs(v)<46)return true;
   const d=x*Math.cos(SA)+z*Math.sin(SA),t=-x*Math.sin(SA)+z*Math.cos(SA);if(d>45&&d<116&&Math.abs(t)<6.8&&x<MX1-1)return true;
   if(x>MX0+.6&&x<MX1-.6&&z>MZ0+3.4&&z<MZ1-3.4)return true;if(x>=MX1-1&&x<137&&Math.abs(z+68)<2.4)return true;if(x>=135&&x<153&&z>-92&&z<-46)return true;return false;},
  kapiGecis:true,yuk(){return 0;},saat(g){for(const m of isikli){m.emissiveIntensity=g>.5?.5:.07;}},
  engel(x,y,z,ic){const r=Math.hypot(x,z);if(y<13.8){const[lx,lz]=yerel(x,z);if(Math.abs(lx)<KX+.3&&Math.abs(lz)<KZ+.3)return true;}if(ic&&r>50.4&&r<101&&y<(r<57?8.6:r<66?14.2:25)&&!acikAci(Math.atan2(z,x),r,-1.5))return true;return y<.35;},
  /* şeritlerin Hatîm ve Makâm çevresinde sırası bozulmadan açılması */
  tavafR(r,a){let t=a+Math.PI*.75;t=((t%6.2832)+6.2832+Math.PI)%6.2832-Math.PI;const c=Math.abs(t)<1.082?Math.cos(t*1.4516):0,ic=9+7.4*c*c;let R=ic+(r-9)*(42-ic)/33;let m=(a-MA)%6.2832;if(m>Math.PI)m-=6.2832;if(m<-Math.PI)m+=6.2832;const y=Math.abs(m)*MR;if(y<5.4){const q=Math.cos(y/5.4*1.5708),w=1.85*q*q,d=R-MR,u=Math.abs(d);if(u<7)R=MR+(d<0?-1:1)*(w+u*(7-w)/7);}return R;},
  donguYer(k){const B=MZ1-MZ0-22,z1=MZ1-11,z0=MZ0+11,s=k.s,D=Math.PI*s*.8;let u=k.u;if(u<B)return[112+s,z1-u];u-=B;if(u<D){const q=u/D*Math.PI;return[112+Math.cos(q)*s,z0-Math.sin(q)*Math.min(5.4,s*.8)];}u-=D;if(u<B)return[112-s,z0+u];u-=B;const q=u/D*Math.PI;return[112-Math.cos(q)*s,z1+Math.sin(q)*Math.min(5.4,s*.8)];},
  plan(g,s){g.fillStyle='#e9ece8';g.beginPath();g.arc(0,0,235,0,7);g.fill();g.fillStyle='#c9cfc8';g.beginPath();g.arc(0,0,101,0,7);g.fill();g.save();g.rotate(Math.PI*.75);g.fillStyle='#f7f8f6';g.fillRect(45,-8,92,16);g.fillRect(135,-46,70,92);g.restore();g.save();g.rotate(SA);g.fillStyle='#f7f8f6';g.fillRect(45,-7,66,14);g.restore();g.fillStyle='#fff';g.fillRect(MX0,MZ0,MX1-MX0,MZ1-MZ0);g.fillRect(121,-71,16,6);g.fillRect(135,-92,20,46);g.fillStyle='#7fd8a8';g.fillRect(MX0,YE0,MX1-MX0,YE1-YE0);g.fillStyle='#fdfdfc';g.beginPath();g.arc(0,0,50,0,7);g.fill();g.strokeStyle='#c39a55';g.lineWidth=3;g.beginPath();g.arc(0,0,53,0,7);g.stroke();
   g.save();g.rotate(-Math.PI/4);g.fillStyle='#141414';g.fillRect(-KX,-KZ,KX*2,KZ*2);g.strokeStyle='#8f9b97';g.lineWidth=1.5;g.beginPath();g.ellipse(0,hz,5.4,6.4,0,Math.PI,0);g.stroke();g.fillStyle='#d3a546';g.fillRect(KX,KZ-4,1,2);g.restore();g.fillStyle='#c0c6ca';g.beginPath();g.arc(7.8,0,1.6,0,7);g.fill();g.fillStyle='#d3a546';g.beginPath();g.arc(MAKAM[0],MAKAM[1],1.8,0,7);g.fill();g.fillStyle='#5aa9c9';g.save();g.translate(Math.cos(za)*47.2,Math.sin(za)*47.2);g.rotate(za);g.fillRect(-.6,-6,1.4,12);g.restore();g.fillStyle='#8a7763';g.fillRect(MX0,MZ1-3,19,5);g.fillRect(MX0,MZ0-2,19,5);},
  adlar:[['Kâbe',-3,19],['Makâm-ı İbrâhim',24,-20],['Zemzem',30,32],['Safâ',112,74],['Merve',112,-88],['Kapı',-92,92],['Berberler',150,-98],["Mes'â",131,10]],
  /* kalabalık */
  kalabalik(K,olcek,o){const r=A.rng(77),sk=1/Math.sqrt(olcek);
   for(let R=10.2,q=0;R<(o.hac?41.5:36);R+=(o.hac?.98:1.12)*Math.max(1,sk*.8),q++){if(R>25.2&&R<28.8)continue;const ic=Math.max(0,1-(R-10)/30),ara=(o.hac?A.karistir(2.1,1.12,ic):A.karistir(3.3,1.4,ic))*Math.max(1,sk*.92);K.tavafSeridi(R,Math.floor(6.2832*R/ara),A.karistir(1.18,.82,ic)*(.95+r()*.1),{ihram:o.hac?.42:.75,iz:!o.hac,bosluk:.08});}
   for(const R of[25.95,27,28.05])K.tavafSeridi(R,Math.floor(6.2832*R/((o.hac?1.35:2.3)*Math.max(1,sk*.92))),.033*R,{ihram:o.hac?.42:.75,iz:!o.hac,bosluk:.08,atla:a=>[2,4.2,5.6].some(g=>{const q=((a-g)%6.2832+6.2832+1)%6.2832-1;return q>-.06&&q<.2;})});
   for(let s=1.5;s<8.2;s+=1.05)K.mesaSeridi(s,Math.round((o.hac?62:34)*olcek*(1.15-s*.04)),1.0+s*.045,{ihram:o.hac?.42:.8,boy:MZ1-MZ0-22});
   for(let i=0;i<150*olcek;i++){const a=r()*6.283,rr=43+r()*5.5;if(acikAci(a,48,2)||Math.abs(a-za)<.32)continue;const d=['kiyam','otur','otur','dua','dik','secde'][r()*6|0];K.ekle({x:Math.cos(a)*rr,z:Math.sin(a)*rr,ry:Math.atan2(-Math.cos(a),-Math.sin(a)),durus:d,ihram:.4});}
   for(let i=0;i<110*olcek;i++){const v=(r()-.5)*70,v2=(r()-.5)*70,f=(u,v)=>[-S2*u+S2*v,S2*u+S2*v];K.ekle({hal:'git',yol:[f(140+r()*60,v),f(140+r()*60,v2)],don:1,serit:.4,t:r(),ihram:.4});}
   for(let i=0;i<46*olcek;i++){const s=r()<.5?-1:1,f=(u,v)=>[-S2*u+S2*v,S2*u+S2*v];K.ekle({hal:'git',yol:s>0?[f(132,4.6),f(46,4.6)]:[f(46,-4.6),f(132,-4.6)],t:r(),ihram:.5});}
   for(let i=0;i<10;i++)K.ekle({x:154+(r()-.5),z:-88+i*3.6,ry:Math.PI/2,durus:i%2?'dik':'otur',ihram:.9});},
  gruplar:[{u:'Endonezya',b:['#ce1126','#fff'],yat:1,hal:'tavaf',r:27,a:2,ortu:0x2f8f9a},{u:'Nijerya',b:['#008751','#fff','#008751'],hal:'tavaf',r:27,a:4.2,ortu:0x2b8a4e,ten:0x4a2f20},{u:'Bangladeş',b:['#006a4e'],daire:'#f42a41',hal:'tavaf',r:27,a:5.6,ortu:0x8a4a9a,ten:0x9c6a44},{u:'Fransa',b:['#0055a4','#fff','#ef4135'],x:-S2*160-14,z:S2*160-8,ortu:0x3a5a9c}]
 };return S;}};
})();
