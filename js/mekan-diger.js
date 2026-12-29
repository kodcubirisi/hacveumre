/* Mikat, Mina + Cemerat, Arafat, Müzdelife ve 3B güzergâh haritası */
(function(){
const T=THREE,A=ARAC,MEKAN=window.MEKAN=window.MEKAN||{};
const yer=(G,mat,renk,R,olc=14)=>{const g=new T.CircleGeometry(R,64);g.rotateX(-Math.PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/olc,p.getZ(i)/olc);const y=new A.Yapi();y.ekle(g,mat,renk,0,-.03,0);y.bitir(G,false);};
const daglar=(G,l)=>{const t=new A.Yapi();l.forEach(([x,z,rx,rz,h],i)=>t.ekle(A.tepe(rx,rz,h,i*11+3,44),'kaya',undefined,x,-6,z));t.bitir(G,false);};
const serp=(n,r,f)=>{const L=[];let d=0;while(L.length<n&&d++<n*12){const q=f(r);if(q)L.push(A.mat4(q[0],q[3]||0,q[1],r()*6.28,q[2]||1));}return L;};
const isikHale=(G,L,renk,boy,op)=>{const P=new Float32Array(L.length*3);L.forEach((p,i)=>P.set(p,i*3));const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));const m=new T.PointsMaterial({map:A.d.parla,color:renk,size:boy,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending,fog:false});const p=new T.Points(g,m);p.frustumCulled=false;G.add(p);return p;};

/* ---------- MİKAT ---------- */
MEKAN.mikat={ad:'Mikat',kur(){
 const G=new T.Group(),y=new A.Yapi(),bj=0xe9d9b9,bj2=0xd7c39c;yer(G,'kum',0xcdb891,700,18);
 const as=A.kutu(150,.06,46,10);y.ekle(as,'asfalt',0x6b6b6c,0,0,34);y.ekle(A.kutu(16,.09,80,10),'asfalt',0x77736c,0,.01,0);y.ekle(A.kutu(60,.14,16,5),'mermer',0xe8e0cf,0,.02,4);
 for(let i=-9;i<=9;i++)if(Math.abs(i)>1)y.ekle(A.kutu(.18,.02,6),'duz',0xf2f2ee,i*6,.05,46);
 /* mescit */
 y.ekle(A.kutu(9,17,9),'duz',bj,-10.5,8.5,-12);y.ekle(A.kutu(9,17,9),'duz',bj,10.5,8.5,-12);y.ekle(A.kemer(12.4,17,7.4,12,9,.4),'duz',bj,0,0,-12);y.ekle(A.kemer(9.4,14,7.2,12,.6,.4),'duz',bj2,0,0,-7.4);
 for(let i=0;i<19;i++)y.ekle(A.kutu(1,1.5,.8),'duz',bj,-14.4+i*1.6,17.6,-7.8);
 for(const s of[-1,1]){y.ekle(A.kutu(6.6,6,6.6),'duz',bj2,s*10.5,20,-12);for(let k=0;k<5;k++)for(const w of[-1,1]){y.ekle(A.kutu(.8,1.1,.6),'duz',bj,s*10.5-2.6+k*1.3,23.4,-12+w*3);y.ekle(A.kutu(.6,1.1,.8),'duz',bj,s*10.5+w*3,23.4,-14.6+k*1.3);}
  y.ekle(A.sil(1.9,1.9,5.6,8),'duz',0xcdb68b,s*10.5,26,-12);for(let k=0;k<8;k++){const a=k/8*6.283+.39;y.ekle(A.kutu(.6,5.8,.6),'duz',0xf2e6cc,s*10.5+Math.cos(a)*2.4,26,-12+Math.sin(a)*2.4,-a);}y.ekle(A.sil(3,2.8,.7,8),'duz',0xf2e6cc,s*10.5,29.2,-12);y.ekle(new T.SphereGeometry(2.6,20,12,0,6.283,0,1.7),'duz',0xf7f1e3,s*10.5,30.3,-12,0,0,0,1,1.12,1);y.ekle(A.torna([[.1,0],[.3,.4],[.12,.8],[.25,1.2],[.05,2]],8),'altin',0xe0b04a,s*10.5,33,-12);
  y.ekle(A.kutu(62,10,3),'duz',bj,s*46,5,-12);for(let i=0;i<9;i++){const x=s*(20+i*6.6);y.ekle(A.kemer(3.6,5.2,2.6,4.2,.3,.2),'duz',0xf6ecd7,x,2.4,-10.4);y.ekle(A.kutu(2.6,4,.1),'cam',0x5d6e66,x,4.4,-10.45);}for(let i=0;i<38;i++)y.ekle(A.kutu(.9,1.3,.8),'duz',bj,s*(16+i*1.62),10.6,-10.9);y.ekle(A.kutu(62,.5,3.2),'duz',bj2,s*46,8.6,-12);}
 for(let i=0;i<9;i++)y.ekle(A.kemer(12.4,11,7.4,9.6,.5,.4),'duz',i%2?0xb8794e:0xe2cba0,0,0,-19-i*5);y.ekle(A.kutu(1.2,11,46),'duz',bj2,-6.6,5.5,-39);y.ekle(A.kutu(1.2,11,46),'duz',bj2,6.6,5.5,-39);y.ekle(A.kutu(14,.5,46),'duz',bj2,0,11.2,-39);y.ekle(A.kutu(150,9,60),'duz',0xe2d0aa,0,4,-93);for(let i=0;i<14;i++)for(let k=0;k<5;k++)y.ekle(new T.SphereGeometry(3.2,12,6,0,6.283,0,1.5),'duz',0xf0e5cb,-66+i*10.1,8.5,-116+k*11,0,0,0,1,.7,1);
 /* minare */
 y.ekle(A.kutu(7,20,7),'duz',bj,34,10,-30);y.ekle(A.sil(2.6,3,24,8),'duz',bj2,34,32,-30);for(let i=0;i<16;i++)y.ekle(A.kutu(.5,.6,.9),'duz',0xf7efdc,34+Math.cos(i*.8)*2.8,21+i*1.4,-30+Math.sin(i*.8)*2.8,-i*.8);y.ekle(A.sil(3.7,2.8,1.4,8),'duz',0xf2e6cc,34,44.5,-30);y.ekle(A.sil(1.8,1.8,6,8),'duz',bj,34,48,-30);y.ekle(new T.SphereGeometry(2.2,16,10,0,6.283,0,1.7),'duz',0xf7f1e3,34,51.6,-30,0,0,0,1,1.2,1);y.ekle(A.torna([[.1,0],[.3,.5],[.1,1.2],[.05,2.4]],8),'altin',0xe0b04a,34,54,-30);
 /* yıkanma yerleri */
 y.ekle(A.kutu(18,4.4,8),'duz',0xefe5cf,-34,2.2,6);y.ekle(A.kutu(18.6,.4,8.6),'duz',bj2,-34,4.6,6);for(let i=0;i<5;i++)y.ekle(A.kutu(1.4,2.6,.1),'duz',0x0c7a57,-41+i*3.5,1.3,10.05);
 for(let i=0;i<40;i++)y.ekle(A.kutu(2.2,.3,.35),'duz',i%2?0x222222:0xf2f2ee,-44+i*2.25,.12,11.6);
 y.bitir(G);
 A.levha(G,A.yazi([{t:'دورات المياه',b:60,y:.32,ar:1,k:700},{t:'Gusül ve abdest yerleri',b:38,y:.76}],{w:640,h:170,zemin:'#00604a'}),6.4,1.7,-34,3.6,10.15,0,false);
 A.levha(G,A.yazi([{t:'الميقات',b:90,y:.32,ar:1,k:700},{t:'ZÜLHULEYFE MİKATI · ihrama girilen yer',b:40,y:.78}],{w:720,h:210,zemin:'#00604a'}),9,2.6,0,13.9,-7,0,false);
 const r=A.rng(8);A.palmiye().ornekle(G,[[-15,-3],[15,-3],[-24,-4],[24,-4],[-33,-5],[33,-5],[-42,-5],[43,-4],[-53,-4],[54,-5],[-20,14],[20,14],[60,14],[-60,15],[68,-2],[-70,-3]].map(([x,z])=>A.mat4(x,0,z,r()*6,.85+r()*.35)));A.agac().ornekle(G,serp(16,r,r=>{const x=(r()-.5)*130,z=12+r()*3;return Math.abs(x)<12?null:[x,z,.8+r()*.4];}));
 A.otobus(0xffffff,0x0c7a57).ornekle(G,[-46,-34,-22,24,36,48].map(x=>A.mat4(x,0,47,Math.PI)));A.otobus(0xb5343c,0xffd27a).ornekle(G,[A.mat4(60,0,47,Math.PI),A.mat4(-58,0,47,Math.PI)]);A.direk(13).ornekle(G,[-56,-28,28,56].map(x=>A.mat4(x,0,22)),false);
 daglar(G,[[-260,-330,300,190,70],[190,-380,340,210,90],[420,-60,190,320,70],[-430,60,200,330,60]]);
 /* uçak */
 const u=new T.Group(),uy=new A.Yapi();uy.ekle(new T.CapsuleGeometry(1.9,26,6,16),'duz',0xffffff,0,0,0,0,Math.PI/2);const kn=(x1,x2,z1,z2,z3,z4)=>{const s=new T.Shape();s.moveTo(x1,z1);s.lineTo(x2,z2);s.lineTo(x2,z3);s.lineTo(x1,z4);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false});g.rotateX(Math.PI/2);return g;};for(const s of[-1,1]){uy.ekle(kn(0,s*17,4,-5,-7,-2.5),'duz',0xdfe4e8,0,-.6,0);uy.ekle(kn(0,s*6,-12,-15,-16.4,-15),'duz',0xdfe4e8,0,.7,0);uy.ekle(A.sil(.95,.8,3.6,12),'duz',0xd62839,s*6,-1.7,1.6,0,Math.PI/2);}uy.ekle(kn(0,6,-11,-15,-17,-16),'duz',0xd62839,0,1.2,0,0,0,Math.PI/2);uy.bitir(u,false);G.add(u);
 return{grup:G,kesit:[],ad:'Mikat',sinir:80,nokta:{},yuk:()=>0,bakis:Math.PI,
  yuru:(x,z)=>(Math.abs(x)<70&&z>-6.2&&z<42&&!(x<-24&&x>-44&&z>1&&z<11)&&!(Math.abs(x)>4.8&&z<-5))||(Math.abs(x)<4&&z>-30&&z<0),
  engel:(x,y,z)=>y<.35||(z<-6&&y<17&&Math.abs(x)>3.7),kapi:0,
  guncelle(dt,t){const p=(t*.028)%1;u.position.set(-420+p*900,95+p*85,-170);u.rotation.set(0,Math.PI/2,0);u.rotation.x=-.07;},
  plan(g){g.fillStyle='#d9c9a6';g.fillRect(-200,-200,400,400);g.fillStyle='#8b8b8a';g.fillRect(-75,11,150,46);g.fillRect(-8,-40,16,80);g.fillStyle='#f0e4c8';g.fillRect(-77,-13.5,62,3);g.fillRect(15,-13.5,62,3);g.fillRect(-15,-16,9,9);g.fillRect(6,-16,9,9);g.fillRect(-75,-123,150,60);g.fillStyle='#0c7a57';g.fillRect(-43,2,18,8);},
  adlar:[['Mikat mescidi',0,-24],['Abdest yerleri',-34,-3],['Otobüsler',34,54]],
  kalabalik(K,o){const r=A.rng(5);for(let i=0;i<120*o;i++){const x=(r()-.5)*110,x2=x+(r()-.5)*60;K.ekle({hal:'git',don:1,serit:.5,yol:[[x,12+r()*26],[x2,-1+r()*12]].map(p=>p[0]<-22&&p[0]>-46?[p[0]-26,p[1]]:p),t:r(),ihram:.7});}for(let i=0;i<34*o;i++)K.ekle({x:(r()<.5?-1:1)*(8+r()*10),z:-3+r()*6,ry:Math.PI+.2,durus:['kiyam','otur','ruku','dua'][r()*4|0],ihram:.8});},
  gruplar:[{u:'Endonezya',b:['#ce1126','#fff'],yat:1,x:-14,z:20,ortu:0x2f8f9a},{u:'Fransa',b:['#0055a4','#fff','#ef4135'],x:18,z:25,ortu:0x3a5a9c}]};
}};

/* ---------- MİNA + CEMERAT ---------- */
MEKAN.mina={ad:'Mina',kur(){
 const G=new T.Group(),kesit=[],y=new A.Yapi();yer(G,'asfalt',0xb3aa9b,900,16);
 /* çadır */
 const cd=new A.Yapi();{const g=new T.LatheGeometry([[5.66,0],[4.3,.55],[2.9,1.35],[1.55,2.5],[.75,3.6],[.32,4.3]].map(p=>new T.Vector2(...p)),4);g.rotateY(Math.PI/4);const n=g.toNonIndexed();n.computeVertexNormals();cd.ekle(n,'bez',0xf6f3ea,0,2.5,0);cd.ekle(new T.ConeGeometry(1.0,1.5,4),'bez',0xe9e2d0,0,7.3,0,Math.PI/4);cd.ekle(A.kutu(7.9,2.5,7.9),'bez',0xefeade,0,1.25,0);cd.ekle(A.kutu(7.96,.3,7.96),'duz',0xbfb59d,0,2.42,0);cd.ekle(A.kutu(1.2,1.3,1.2),'duz',0xc9b48f,2.7,3.6,2.9);cd.ekle(A.kutu(1.9,2.1,.06),'duz',0xd8cdb2,-1.5,1.05,3.98);}
 const L=[];const bizim=(x,z)=>Math.abs(x)<13&&z>4&&z<34;for(let i=-9;i<=26;i++)for(let k=-13;k<=13;k++){const x=i*8.1+Math.floor((i+100)/6)*5-82,z=k*8.1+Math.floor((k+100)/4)*6.5-164;if(Math.abs(z-46)<7||bizim(x,z)||Math.abs(z)>118||x<-62||x>200)continue;L.push(A.mat4(x,0,z));}cd.ornekle(G,L);
 /* kafilemizin çadırı: önü açık */
 const c2=new A.Yapi();for(const dx of[-6,6])c2.ekle(cd.geo(cd.k.bez.slice(0,2)),'bez',undefined,dx,1.2,8,0,0,0,1.48);c2.ekle(A.kutu(24,4.9,.12),'bez',0xefeade,0,2.45,2.1);for(const s of[-1,1]){c2.ekle(A.kutu(.12,4.9,12),'bez',0xefeade,s*12,2.45,8);for(const z of[2.2,13.9])c2.ekle(A.sil(.1,.1,4.9,8),'metal',0xc5cacc,s*11.9,2.45,z);}c2.ekle(A.kutu(23.6,.05,11.6,3),'duz',0x8a2632,0,.03,8);for(let i=0;i<8;i++)for(let k=0;k<2;k++){c2.ekle(A.kutu(2.1,.2,.85),'duz',i%2?0x2e6b73:0x7f8a94,-10+i*2.85,.14,4+k*2.4,Math.PI/2);c2.ekle(A.kutu(.6,.14,.4),'duz',0xffffff,-10+i*2.85,.3,3.2+k*2.4);}c2.bitir(G);
 A.levha(G,A.yazi([{t:'TÜRKİYE · 1. KAFİLE',b:62,y:.36},{t:'Çadır 14 · Sokak 62',b:38,y:.76}],{w:760,h:190,zemin:'#c8202f'}),7,1.75,0,5.6,14.1,0,true);
 /* yollar */
 y.ekle(A.kutu(520,.05,13,10),'asfalt',0x77726b,-60,.02,46);y.ekle(A.kutu(12,.05,240,10),'asfalt',0x77726b,-68,.02,0);for(let i=0;i<50;i++)y.ekle(A.kutu(3,.02,.18),'duz',0xf4f2ea,-300+i*10,.06,46);
 /* Hayf Mescidi */
 const hx=-40,hz=96;y.ekle(A.kutu(60,8,30),'blok',0xeee6d4,hx+80,4,hz+28);y.ekle(new T.SphereGeometry(6,20,10,0,6.283,0,1.57),'duz',0xf6f1e4,hx+80,8,hz+28);A.minare(38).ornekle(G,[[52,86],[108,86],[52,112],[108,112]].map(([x,z])=>A.mat4(hx+x,0,hz-68+z-2)));
 /* Cemerat köprüsü: x -120..-330, z 20..72 */
 const kz=46;y.ekle(A.kutu(250,.12,58,6),'mermer',0xd9d5ca,-235,.02,kz);for(const s of[-1,1]){y.ekle(A.kutu(236,1.25,.5),'duz',0xe6dfcd,-238,.62,kz+s*28.6);for(let i=0;i<13;i++){const x=-128-i*18;y.ekle(A.kutu(3.4,11.6,2.4),'duz',0xd5cbb5,x,5.8,kz+s*30.8);}y.ekle(A.kutu(240,2,7),'duz',0xe2d8c1,-236,12.4,kz+s*32);y.ekle(A.kutu(240,1.2,.4),'duz',0xf1ead9,-236,14,kz+s*28.6);y.ekle(A.kutu(240,2,7),'duz',0xe2d8c1,-236,24.4,kz+s*32);for(let i=0;i<13;i++)y.ekle(A.kutu(3.2,10,2.2),'duz',0xd5cbb5,-128-i*18,18.4,kz+s*32);}
 const cat=new A.Yapi();
 const cemre=[['kucuk',-160,'Küçük Cemre','الجمرة الصغرى'],['orta',-225,'Orta Cemre','الجمرة الوسطى'],['buyuk',-296,'Büyük Cemre (Akabe)','جمرة العقبة']];
 cemre.forEach(([k,x,ad,ar])=>{const sh=new T.Shape();sh.absellipse(0,0,13,1.7,0,Math.PI*2);const g=new T.ExtrudeGeometry(sh,{depth:16,bevelEnabled:false,curveSegments:28});g.rotateX(-Math.PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/4+p.getZ(i)/4,p.getY(i)/4);y.ekle(g,'tasduvar',0xd9d3bf,x,0,kz);
  const hv=(r1,r2,h,re,m,yy)=>{const s=new T.Shape();s.absellipse(0,0,13+r2,1.7+r2,0,Math.PI*2);const d=new T.Path();d.absellipse(0,0,13+r1,1.7+r1,0,Math.PI*2,true);s.holes.push(d);const q=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:40});q.rotateX(-Math.PI/2);y.ekle(q,m,re,x,yy,kz);};hv(2.7,3.25,1.15,0xe9ddba,'duz',0);hv(2.6,3.4,.16,0xf6efd8,'duz',1.15);hv(0,2.7,.5,0x9b9484,'kum',0);
  /* tente */
  const tn=new T.LatheGeometry([[22,0],[15,2.2],[9,5.2],[6,8]].map(p=>new T.Vector2(...p)),28);cat.ekle(tn,'bez',0xf3ecdc,x,24.5,kz,0,0,0,1.25,1,1.15);cat.ekle(new T.TorusGeometry(6.2,.3,8,30),'metal',0xe6e8ea,x,32.6,kz,0,Math.PI/2,0,1.25,1.15,1);for(let i=0;i<12;i++){const a=i/12*6.283;cat.ekle(A.kutu(.18,.18,15),'metal',0xe6e8ea,x,32.7,kz,a);}
  for(const s of[-1,1])A.levha(G,A.yazi([{t:ar,b:74,y:.33,ar:1,k:700},{t:ad,b:44,y:.77}],{w:640,h:190,zemin:'#00604a'}),8,2.4,x+(s>0?16.5:-16.5),7.4,kz,s*Math.PI/2);});
 kesit.push(...cat.bitir(G,false));
 /* kurban / tıraş alanı */
 y.ekle(A.kutu(26,5,10),'duz',0xeee6d4,-362,2.5,14);y.ekle(A.kutu(27,.5,11),'duz',0x0c7a57,-362,5.2,14);y.ekle(A.kutu(24,3,.1),'cam',0x44605f,-362,2,19.05);A.levha(G,A.yazi([{t:'KURBAN VEKÂLET · TIRAŞ',b:56,y:.36},{t:'الهدي والأضاحي · حلاقة',b:54,y:.76,ar:1,k:700}],{w:860,h:190,zemin:'#00604a'}),12,2.6,-362,6.7,19.2,0,true);
 for(let i=0;i<6;i++){y.ekle(A.kutu(.6,.12,.6),'duz',0x2b2b2e,-371+i*3.4,.55,21.6);y.ekle(A.kutu(.6,.75,.1),'duz',0x2b2b2e,-371+i*3.4,.95,21.25);y.ekle(A.sil(.05,.24,.5,10),'metal',0xc9ccce,-371+i*3.4,.25,21.6);}
 for(let i=0;i<=10;i++){y.ekle(A.sil(.06,.06,1.2,6),'duz',0x8a6b48,-392+i*1.6,.6,24);y.ekle(A.sil(.06,.06,1.2,6),'duz',0x8a6b48,-392+i*1.6,.6,12);}for(const z of[12,24])for(const h of[.5,1.05])y.ekle(A.kutu(16,.08,.06),'duz',0x8a6b48,-384,h,z);for(const x of[-392,-376])for(const h of[.5,1.05])y.ekle(A.kutu(.06,.08,12),'duz',0x8a6b48,x,h,18);
 const ky=new A.Yapi();ky.ekle(new T.IcosahedronGeometry(.34,2),'duz',0xf1ebdc,0,.62,0,0,0,0,.85,.85,1.45);for(let i=0;i<14;i++)ky.ekle(new T.IcosahedronGeometry(.15,1),'duz',0xe9e1cd,Math.sin(i*2.4)*.24,.68+Math.cos(i*1.7)*.18,-.42+i*.062);ky.ekle(A.kure(.14,10,8),'duz',0x4a3a2e,0,.92,.56,0,.5,0,.8,.85,1.3);for(const s of[-1,1]){ky.ekle(A.kure(.07,7,5),'duz',0x4a3a2e,s*.13,.95,.45,0,0,s*.6,1.5,.5,.8);for(const z of[-.28,.28])ky.ekle(A.sil(.035,.03,.5,6),'duz',0x4a3a2e,s*.15,.25,z);}
 const r=A.rng(12);ky.ornekle(G,serp(17,r,r=>[-390+r()*12,14+r()*8.5,.9+r()*.2]));
 y.bitir(G);A.direk(24).ornekle(G,[...Array(9)].map((_,i)=>A.mat4(-40+i*30,0,i%2?-32:60)).concat([...Array(8)].map((_,i)=>A.mat4(-120-i*32,0,i%2?82:10))),false);
 A.otobus().ornekle(G,[A.mat4(-68,0,-20),A.mat4(-68,0,-50),A.mat4(-66,0,78)]);
 daglar(G,[[80,-250,300,130,105],[-190,-190,230,130,120],[-420,-160,220,150,130],[100,260,300,130,95],[-190,235,240,140,125],[-440,220,220,150,120],[330,20,150,260,90],[-640,30,200,260,110]]);
 const S={grup:G,kesit,ad:'Mina',sinir:420,yuk:()=>0,cemre:{},nokta:{cemreBas:[-116,kz],akabe:[-277.5,kz],kucuk:[-141.5,kz],kurban:[-362,24]},bak:{akabe:[-296,kz],kucuk:[-160,kz],kurban:[-362,14]},bakis:Math.PI,
  yuru(x,z){for(const[,cx]of cemre)if(Math.hypot((x-cx)/17.1,(z-kz)/5.9)<1)return false;if(x<-108&&x>-358&&Math.abs(z-kz)<27.6)return true;if(x>-395&&x<=-350&&z>20.6&&z<72&&!(x<-375&&z<25))return true;if(x>-300&&x<200&&Math.abs(z-kz)<6.2)return true;if(Math.abs(x)<11.4&&z>2.8&&z<46)return true;if(Math.abs(x+68)<6&&Math.abs(z)<110)return true;return false;},
  engel(x,y,z){for(const[,cx]of cemre)if(Math.abs(x-cx)<13&&Math.abs(z-kz)<1.9&&y<16)return true;return y<.35||(Math.abs(x)<12&&z>2&&z<14&&y>5.2&&y<9)||(z<2.1&&z>1.9&&Math.abs(x)<12&&y<5);},
  plan(g){g.fillStyle='#cbbd9f';g.fillRect(-700,-400,1200,800);g.fillStyle='#8b8b8a';g.fillRect(-320,39,520,14);g.fillRect(-74,-120,12,240);g.fillStyle='#e9e4d6';g.fillRect(-360,18,250,56);g.fillStyle='#fff';for(const m of L){const e=m.elements;g.fillRect(e[12]-3.6,e[14]-3.6,7.2,7.2);}g.fillStyle='#c8202f';g.fillRect(-12,2,24,12);g.fillStyle='#6e6b5c';for(const[,x]of cemre){g.beginPath();g.ellipse(x,kz,15,4.5,0,0,7);g.fill();}g.fillStyle='#0c7a57';g.fillRect(-375,9,26,10);},
  adlar:[['Kafile çadırımız',0,-2],['Küçük',-160,34],['Orta',-225,34],['Büyük (Akabe)',-296,34],['Kurban · Tıraş',-362,4],['Hayf Mescidi',40,122]],
  kalabalik(K,o,op){const r=A.rng(31);for(let i=0;i<330*o;i++){const v=(r()<.5?-1:1)*(8+r()*18);K.ekle({hal:'git',yol:[[-100,kz+v*.3],[-356,kz+v]],t:r(),ihram:.55});}for(const[,cx]of cemre)for(let i=0;i<56*o;i++){const a=r()*6.283;K.ekle({x:cx+Math.cos(a)*(18.4+r()*3),z:kz+Math.sin(a)*(7+r()*3),ry:Math.atan2(-Math.cos(a)*.6,-Math.sin(a)),durus:r()<.6?'taskur':'tasat',ihram:.6});}
   for(let i=0;i<120*o;i++)K.ekle({hal:'git',don:1,serit:2+r()*2.4,yol:[[190,kz],[-105,kz]],t:r(),ihram:.75});for(let i=0;i<12;i++)K.ekle({x:-9+i%6*3.4,z:5+(i/6|0)*2.4,durus:'otur',ihram:.9});for(let i=0;i<3;i++)K.ekle({x:-371+i*3.4,z:21.75,durus:'otur',ihram:1,tip:'ihram'});for(let i=0;i<3;i++)K.ekle({x:-370.6+i*3.4,z:20.95,durus:[.1,0,1,1.2,.9,.9],tip:'kandura'});},
  gruplar:[{u:'Endonezya',b:['#ce1126','#fff'],yat:1,x:22,z:43,ortu:0x2f8f9a},{u:'Bangladeş',b:['#006a4e'],daire:'#f42a41',hal:'git',yol:[[-110,28],[-350,26]],ortu:0x8a4a9a,ten:0x9c6a44},{u:'Nijerya',b:['#008751','#fff','#008751'],hal:'git',yol:[[-110,64],[-350,66]],ortu:0x2b8a4e,ten:0x4a2f20}]};
 cemre.forEach(([k,x,ad])=>S.cemre[k]={x,z:kz,ad,dur:[x+18.5,kz]});return S;
}};

/* ---------- ARAFAT ---------- */
MEKAN.arafat={ad:'Arafat',kur(){
 const G=new T.Group(),y=new A.Yapi();yer(G,'kum',0xc9b28a,1000,18);const RX=0,RZ=-70;
 const yuk=(x,z)=>{const r=Math.hypot((x-RX)/46,(z-RZ)/38);if(r>=1)return 0;const k=1-r;return Math.pow(k,.85)*23*(.86+.22*A.fbm(x*.07+5,z*.07+3,3))*A.yumusak(0,.12,k);};
 const mrd=(x)=>Math.abs(x-RX)<3.6; /* basamaklı yol */
 const g=new T.PlaneGeometry(100,84,90,76);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=new Float32Array(p.count*3),u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),Y=yuk(x+RX,z+RZ);const n=A.fbm(x*.4+9,z*.4,4);p.setY(i,Y+(mrd(x+RX)&&z>0?-.15:(n-.5)*1.1*Math.min(1,Y/3))-(Y<=0?.12:0));const t=.75+n*.55;c[i*3]=.4*t;c[i*3+1]=.32*t;c[i*3+2]=.25*t;u.setXY(i,x/7,z/7);}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();y.ekle(g,'kaya',undefined,RX,0,RZ);
 for(let i=0;i<64;i++){const z=RZ+36.5-i*.55,Y=yuk(RX,z);if(Y>21.6)break;y.ekle(A.kutu(6.6,.6,.6),'mermer',i%2?0xc9cbca:0xb9bcbb,RX,Y-.2,z);}for(const s of[-1,1])for(let i=0;i<17;i++){const z=RZ+36-i*2.1,Y=yuk(RX,z);y.ekle(A.kutu(.6,1.4,2.15),'duz',0xe6cdae,RX+s*3.7,Y+.5,z);}for(const s of[-1,1]){y.ekle(A.kutu(1.1,3.6,1.1),'duz',0xe6cdae,s*4.4,1.8,RZ+38);y.ekle(new T.ConeGeometry(.8,1.2,4),'duz',0xe6cdae,s*4.4,4.2,RZ+38,.78);}
 /* dikilitaş */
 const ty=yuk(RX,RZ);y.ekle(A.kutu(12,1,10),'duz',0xe2cfae,RX,ty-.1,RZ-1);y.ekle(A.kutu(1.8,2.2,1.8),'duz',0x2b69b5,RX,ty+1.4,RZ-2);y.ekle(A.kutu(1.75,6,1.75),'duz',0xfbfbf8,RX,ty+5.4,RZ-2);y.ekle(new T.ConeGeometry(1.25,.9,4),'duz',0xfbfbf8,RX,ty+8.8,RZ-2,.78);
 /* Nemire Mescidi */
 const NX=150,NZ=60;y.ekle(A.kutu(112,11,62),'blok',0xeee1c8,NX,5.5,NZ);y.ekle(A.kutu(113,1.4,63),'duz',0xd9c49c,NX,11.4,NZ);for(let i=0;i<14;i++){const x=NX-52+i*8;y.ekle(A.kemer(6.6,8.6,4.2,7,.6,.35),'duz',0xf8f0df,x,0,NZ-31.4);y.ekle(A.kutu(4.2,6.4,.12),'cam',0x4e6157,x,3.2,NZ-31.15);}for(let i=0;i<8;i++){const z=NZ-27+i*7.7;y.ekle(A.kemer(6.6,8.6,4.2,7,.6,.35),'duz',0xf8f0df,NX-56.4,0,z,Math.PI/2);y.ekle(A.kutu(.12,6.4,4.2),'cam',0x4e6157,NX-56.1,3.2,z);}
 for(const[x,z,r]of[[NX-22,NZ,8.5],[NX+8,NZ,8.5],[NX+34,NZ,6.5]]){y.ekle(A.sil(r+.4,r+.4,3,24),'duz',0xe8dabd,x,13,z);y.ekle(A.torna([[r,0],[r*1.02,r*.25],[r*.85,r*.62],[r*.5,r*.93],[r*.12,r*1.12],[0,r*1.15]],26),'duz',0xd2c094,x,14.4,z);y.ekle(new T.ConeGeometry(.25,3,6),'altin',0xe0b04a,x,14.4+r*1.15+1.3,z);}
 y.bitir(G);A.minare(62).ornekle(G,[[-52,-27],[-52,27],[0,31],[52,27],[52,-27],[0,-33]].slice(0,5).map(([x,z])=>A.mat4(NX+x,0,NZ+z)));
 A.levha(G,A.yazi([{t:'مسجد نمرة',b:88,y:.33,ar:1,k:700},{t:'NEMİRE MESCİDİ',b:44,y:.78}],{w:640,h:200,zemin:'#00604a'}),9,2.8,NX-56.9,10,NZ,-Math.PI/2,false);
 const lv=A.yazi([{t:'نهاية عرفات',b:80,y:.3,ar:1,k:700},{t:'Arafat burada biter',b:44,y:.62},{t:'Arafat ends here',b:32,y:.86}],{w:640,h:260,zemin:'#e8b51f'});const lb=A.yazi([{t:'بداية عرفات',b:80,y:.3,ar:1,k:700},{t:'Arafat burada başlar',b:44,y:.62},{t:'Arafat starts here',b:32,y:.86}],{w:640,h:260,zemin:'#e8b51f'});const ld=new A.Yapi();
 for(const[x,z]of[[118,8],[118,-60],[70,112]]){A.levha(G,x===118&&z===8?lb:lv,7,2.9,x,6,z,x===70?0:-Math.PI/2,true);for(const s of[-1,1])ld.ekle(A.sil(.12,.12,7.4,8),'metal',0xc9ccce,x+(x===70?s*3:.15),3.7,z+(x===70?-.1:s*3));}
 /* çadırlar */
 const cd=new A.Yapi();cd.ekle(A.kutu(15.8,3,11.8),'bez',0xf4f1e8,0,1.5,0);{const s=new T.Shape();s.moveTo(-6.1,0);s.lineTo(0,2.3);s.lineTo(6.1,0);const q=new T.ExtrudeGeometry(s,{depth:16.2,bevelEnabled:false});q.translate(0,0,-8.1);cd.ekle(q,'bez',0xfbf9f2,0,3,0,Math.PI/2);}cd.ekle(A.kutu(3,2.4,.1),'duz',0xcabf9f,0,1.2,5.95);const L=[];for(let i=0;i<13;i++)for(let k=0;k<7;k++){const x=-215+i*20,z=26+k*17;if(x>74||(Math.abs(x)<17&&z<62))continue;L.push(A.mat4(x,0,z));}for(let i=0;i<7;i++)for(let k=0;k<9;k++)L.push(A.mat4(-230+i*20,0,-190+k*17));cd.ornekle(G,L);
 /* gölgelik */
 for(const s of[-1,1])ld.ekle(A.kutu(13,.12,9),'bez',0xf4f1e8,s*9.5,3.4,32,0,0,s*.06);for(const x of[-15.5,-3.5,3.5,15.5])for(const z of[28,36])ld.ekle(A.sil(.07,.07,3.4,6),'metal',0xc9ccce,x,1.7,z);for(const s of[-1,1])ld.ekle(A.kutu(12,.04,8,3),'duz',s>0?0x1f6b5a:0x8a2632,s*9.5,.03,32);ld.bitir(G);
 A.levha(G,A.yazi([{t:'TÜRKİYE · 1. KAFİLE · VAKFE ALANI',b:52,y:.52}],{w:960,h:110,zemin:'#c8202f'}),9,1.03,0,4.4,36.4,0,true);
 const r=A.rng(17);A.agac().ornekle(G,serp(150,r,r=>{const x=(r()-.5)*230-30,z=(r()-.5)*250;if(Math.hypot(x,z+70)<54||(Math.abs(x)<17&&z>-34&&z<64)||(x>60&&z>0)||(x>-226&&x<82&&z>18&&z<140&&r()<.8)||x<-95&&z<-50||(x>14&&z>-20&&z<22))return null;return[x,z,.85+r()*.6];}));
 A.direk(20).ornekle(G,[[-24,14],[24,14],[-70,8],[60,-20],[-60,-60],[70,-90],[90,30]].map(([x,z])=>A.mat4(x,0,z)),false);
 const ms=new A.Yapi();ms.ekle(A.sil(.06,.1,9,6),'metal',0xd5d8da,0,4.5,0);for(const s of[-1,1])ms.ekle(new T.TorusGeometry(2.4,.04,5,16,1.4),'metal',0xd5d8da,s*2.35,6.6,0,s>0?0:Math.PI,0,1.4);ms.ornekle(G,[[-14,8],[14,8],[-14,-14],[14,-14],[-38,14],[38,0]].map(([x,z])=>A.mat4(x,0,z)),false);
 {const tk=new A.Yapi(),ig=new T.IcosahedronGeometry(1,2),ip=ig.attributes.position;for(let i=0;i<ip.count;i++){const n=.62+.7*A.fbm(ip.getX(i)*1.9+7,ip.getY(i)*1.9+ip.getZ(i)*1.3+9,3);ip.setXYZ(i,ip.getX(i)*n,ip.getY(i)*n*.8,ip.getZ(i)*n);}ig.computeVertexNormals();tk.ekle(ig,'kaya',0xa48f74,0,0,0);
  tk.ornekle(G,serp(520,r,r=>{const a=r()*6.283,q=.12+r()*1.0,x=RX+Math.cos(a)*47*q,z=RZ+Math.sin(a)*39*q;return Math.abs(x)<5.2&&z>RZ-7?null:[x,z,.3+r()*r()*1.5,yuk(x,z)-.12];}));tk.ornekle(G,serp(700,r,r=>[(r()-.5)*230-20,(r()-.5)*150-5,.03+r()*r()*.16,.02]),false);}
 daglar(G,[[-60,-400,420,150,110],[360,-330,280,200,120],[470,150,200,320,100],[-470,-60,200,330,95],[-100,430,460,160,85]]);
 return{grup:G,kesit:[],ad:'Arafat',sinir:200,yuk:(x,z)=>yuk(x,z),nokta:{nemire:[84,42],nemireBas:[72,4],vakfe:[0,22],vakfeBas:[0,46]},bak:{nemire:[NX,42],vakfe:[0,-70]},bakis:Math.PI,
  yuru(x,z){if(Math.hypot((x-RX)/46,(z-RZ)/38)<1)return Math.abs(x)<3.1&&z>RZ-5||Math.hypot(x,z-RZ)<6;if(Math.abs(x)<15&&z>=RZ+30&&z<62)return true;if(x>=-15&&x<92&&z>-32&&z<20)return true;if(x>58&&x<92&&z>=0&&z<96)return true;if(x<-10&&x>-90&&z>-32&&z<17)return true;return false;},
  engel:(x,y,z)=>y<yuk(x,z)+.4||(x>94&&x<206&&z>29&&z<91&&y<12),
  plan(g){g.fillStyle='#d6c39c';g.fillRect(-500,-500,1000,1000);g.fillStyle='#fff';for(const m of L){const e=m.elements;g.fillRect(e[12]-7,e[14]-5,14,10);}g.fillStyle='#8d775c';g.beginPath();g.ellipse(RX,RZ,44,36,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-3,RZ,6,38);g.beginPath();g.arc(RX,RZ,3,0,7);g.fill();g.fillStyle='#efe2c7';g.fillRect(NX-56,NZ-31,112,62);g.strokeStyle='#e8b51f';g.lineWidth=2;g.setLineDash([6,4]);g.beginPath();g.moveTo(118,-150);g.lineTo(118,28);g.stroke();g.setLineDash([]);},
  adlar:[['Cebel-i Rahme',0,-112],['Nemire Mescidi',150,60],['Vakfe alanı',0,50],['Arafat sınırı',128,-40]],
  kalabalik(K,o){const r=A.rng(41);for(let i=0;i<260*o;i++){const a=r()*6.283,q=.25+r()*.72,x=RX+Math.cos(a)*46*q,z=RZ+Math.sin(a)*38*q;if(Math.abs(x)<4)continue;K.ekle({x,z,y:yuk(x,z)-.1,ry:Math.atan2(-x+60,z<-70?1:-.4)+(r()-.5),durus:['dua','dua','otur','dik'][r()*4|0],ihram:.95});}
   for(let i=0;i<260*o;i++){const x=(r()-.5)*150,z=-28+r()*46;if(Math.abs(x)<7)continue;K.ekle({x,z,ry:Math.PI/2*3+(r()-.5)*.6,durus:['dua','dua','otur','dik','otur'][r()*5|0],ihram:.95});}for(let i=0;i<90*o;i++){const z=-26+r()*42;K.ekle({hal:'git',don:1,serit:.6,yol:[[-85,z],[88,z+(r()-.5)*20]],t:r(),ihram:.95});}for(let i=0;i<90*o;i++)K.ekle({x:60+r()*30,z:22+r()*70,ry:-Math.PI/2,durus:['kiyam','otur','dua','dik'][r()*4|0],ihram:.95});for(let i=0;i<34*o;i++)K.ekle({hal:'git',don:1,serit:1.6,yol:[[0,-32],[0,-64]],t:r(),ihram:.9});for(let i=0;i<20;i++)K.ekle({x:(i%2?1:-1)*(5.5+r()*8),z:29+r()*6,ry:Math.PI,durus:i%3?'otur':'dua',ihram:.95});},
  gruplar:[{u:'Endonezya',b:['#ce1126','#fff'],yat:1,x:-24,z:4,ortu:0x2f8f9a},{u:'Nijerya',b:['#008751','#fff','#008751'],x:28,z:-8,ortu:0x2b8a4e,ten:0x4a2f20},{u:'Fransa',b:['#0055a4','#fff','#ef4135'],x:66,z:12,ortu:0x3a5a9c}]};
}};

/* ---------- MÜZDELİFE ---------- */
MEKAN.muzdelife={ad:'Müzdelife',kur(){
 const G=new T.Group(),y=new A.Yapi();yer(G,'kum',0xb59f7c,1000,15);y.ekle(A.kutu(500,.05,14,10),'asfalt',0x5f5b55,0,.01,-46);
 /* Meş'ar-i Harâm Mescidi */
 const mx=66,mz=-18;y.ekle(A.kutu(52,8,34),'blok',0xeadfc9,mx,4,mz);y.ekle(A.kutu(53,1,35),'duz',0xd6c6a2,mx,8.4,mz);for(let i=0;i<5;i++){y.ekle(A.kemer(6.4,7.4,4.2,6,.5,.35),'duz',0xf7efdd,mx-26.3,0,mz-13.5+i*6.7,Math.PI/2);y.ekle(A.kutu(.1,5.6,4.2),'lamba',0xf5d9a0,mx-26.05,2.8,mz-13.5+i*6.7);}for(let i=0;i<8;i++){y.ekle(A.kemer(6,7.4,4,6,.5,.35),'duz',0xf7efdd,mx-22.4+i*6.4,0,mz+17.3);y.ekle(A.kutu(4,5.6,.1),'lamba',0xf5d9a0,mx-22.4+i*6.4,2.8,mz+17.05);}
 y.bitir(G);A.minare(34).ornekle(G,[A.mat4(mx-24,0,mz-19),A.mat4(mx+24,0,mz-19)]);A.levha(G,A.yazi([{t:'مسجد المشعر الحرام',b:78,y:.33,ar:1,k:700},{t:"MEŞ'AR-İ HARÂM MESCİDİ",b:40,y:.78}],{w:760,h:200,zemin:'#00604a'}),8,2.1,mx-26.8,8,mz,-Math.PI/2,false);
 const md=A.yazi([{t:'بداية مزدلفة',b:80,y:.3,ar:1,k:700},{t:'Müzdelife burada başlar',b:44,y:.62},{t:'Muzdalifah starts here',b:32,y:.86}],{w:680,h:260,zemin:'#6d3f8f'});A.levha(G,md,6.6,2.5,-34,5.6,-36,.5,true);
 /* yaygılar, taşlar */
 const r=A.rng(23),h=new A.Yapi(),hr=[0x8a2632,0x1f6b5a,0x2f4f7d,0xb98a3e,0x6b4a78,0xd9d2c0];const yy=[];for(let i=0;i<150;i++){const x=(r()-.5)*190,z=(r()-.5)*96+16;if((Math.abs(x)<16&&z>-14&&z<40)||(x>34&&z<4)||z<-36)continue;const a=(r()-.5)*.5;h.ekle(A.kutu(3+r()*2,.03,1.8+r()),'duz',hr[r()*6|0],x,.02,z,a);yy.push([x,z,a]);}h.ekle(A.kutu(13,.03,7),'duz',0x1f6b5a,-9.5,.02,14,Math.PI/2);h.ekle(A.kutu(13,.03,7),'duz',0x8a2632,9.5,.02,14,Math.PI/2);h.bitir(G,false);
 const tk=new A.Yapi();const ig=new T.IcosahedronGeometry(1,1),ip=ig.attributes.position;for(let i=0;i<ip.count;i++){const n=.75+.5*A.gurultu(ip.getX(i)*3+7,ip.getY(i)*3+ip.getZ(i)+9);ip.setXYZ(i,ip.getX(i)*n,ip.getY(i)*n,ip.getZ(i)*n);}ig.computeVertexNormals();tk.ekle(ig,'kaya',0xb7a78e,0,0,0);tk.ornekle(G,serp(900,r,r=>[(r()-.5)*150,(r()-.5)*110+14,.03+r()*r()*.16,.02]),false);tk.ornekle(G,serp(70,r,r=>{const x=(r()-.5)*220,z=(r()-.5)*150;return Math.abs(x)<30&&Math.abs(z-12)<40||(x>30&&z<8)?null:[x,z,.3+r()*.7,.1];}),true);
 A.otobus().ornekle(G,[...Array(10)].map((_,i)=>A.mat4(-92+i*15,0,-46,Math.PI/2)));A.otobus(0x2f5f8d,0xffffff).ornekle(G,[A.mat4(72,0,-54,Math.PI/2),A.mat4(-104,0,-54,Math.PI/2)]);
 const dl=[[-26,-8],[26,-10],[-40,30],[38,34],[0,46],[-78,4],[84,30],[-70,56],[62,62],[-110,30],[120,-6],[-20,72],[20,76]];A.direk(19).ornekle(G,dl.map(([x,z])=>A.mat4(x,0,z)),false);const ha=isikHale(G,dl.map(([x,z])=>[x,19,z]),0xffb45c,13,.3);
 const uz=[];for(let i=0;i<260;i++){const a=r()*6.283,d=170+r()*300;uz.push([Math.cos(a)*d,3+r()*16,Math.sin(a)*d]);}const h2=isikHale(G,uz,0xffc27a,7,.85);
 /* sıcak ışık */
 const pl=[[-26,-8],[26,-10],[0,46]].map(([x,z])=>{const l=new T.PointLight(0xffa850,1.1,95,1.4);l.position.set(x,17,z);G.add(l);return l;});
 /* uzakta saat kulesi */
 const k=new A.Yapi();k.ekle(A.kutu(16,230,16),'duz',0xd9c7a0,-430,60,-230);k.ekle(A.kutu(18,18,18),'isik',0x9be8c0,-430,184,-230);k.ekle(new T.ConeGeometry(9,46,8),'duz',0x3c8f86,-430,216,-230);k.bitir(G,false);
 daglar(G,[[-300,-260,330,190,105],[70,-320,340,170,90],[380,-150,240,270,115],[-420,120,190,300,100],[330,250,260,220,95],[-120,380,380,170,80]]);
 return{grup:G,kesit:[],ad:'Müzdelife',sinir:110,yuk:()=>0,nokta:{mesar:[33.5,-14]},bak:{mesar:[66,-18]},bakis:Math.PI,isiklar:pl,
  saat(g){const v=g>.9?1:g*.7;pl.forEach(l=>l.intensity=1.1*v);ha.material.opacity=.3*v;h2.material.opacity=.85*v;},
  yuru:(x,z)=>Math.abs(x)<92&&z>-37&&z<62&&!(x>38.5&&z<1),engel:(x,y,z)=>y<.35||(x>40&&x<92&&z>-35&&z<-1&&y<9),
  plan(g){g.fillStyle='#c6b18c';g.fillRect(-500,-500,1000,1000);g.fillStyle='#7f7a72';g.fillRect(-250,-53,500,14);g.fillStyle='#efe2c7';g.fillRect(mx-26,mz-17,52,34);yy.forEach(([x,z])=>{g.fillStyle='#93806a';g.fillRect(x-1.8,z-1,3.6,2);});g.fillStyle='#1f6b5a';g.fillRect(-13,7.5,7,13);g.fillStyle='#8a2632';g.fillRect(6,7.5,7,13);},
  adlar:[["Meş'ar-i Harâm",66,-44],['Kafilemiz',0,30],['Otobüsler',-50,-58]],
  kalabalik(K,o){yy.forEach(([x,z],i)=>{for(let q=0;q<2;q++)K.ekle({x:x+(q?1:-1)*.9,z:z+(r()-.5)*.8,ry:r()*6.28,durus:r()<.42?'yat':r()<.7?'otur':r()<.5?'dua':'dik',ihram:.95});});for(let i=0;i<150*o;i++){const x=(r()-.5)*180,z=(r()-.5)*90+14;if(x>32&&z<6||Math.abs(x)<15)continue;K.ekle({x,z,ry:Math.PI*1.3+(r()-.5),durus:['otur','dua','dik','otur','topla'][r()*5|0],ihram:.95});}for(let i=0;i<60*o;i++){const z=-30+r()*85;K.ekle({hal:'git',don:1,serit:.6,yol:[[-88,z],[32,z+(r()-.5)*30]],t:r(),ihram:.95});}for(let i=0;i<14;i++)K.ekle({x:(i%2?1:-1)*(7+r()*5),z:9+r()*10,ry:r()*6,durus:'otur',ihram:.95});},
  gruplar:[{u:'Bangladeş',b:['#006a4e'],daire:'#f42a41',x:-30,z:8,ortu:0x8a4a9a,ten:0x9c6a44},{u:'Endonezya',b:['#ce1126','#fff'],yat:1,x:24,z:30,ortu:0x2f8f9a}]};
}};

/* ---------- 3B GÜZERGÂH HARİTASI ---------- */
const OLC=5.2; /* 1 km = 5,2 birim */
MEKAN.konum=k=>{const n=VERI.noktalar[k],[a,b]=n.sema||n.k,m=VERI.noktalar.harem.k;return[(b-m[1])*103.6*OLC,-(a-m[0])*110.6*OLC];};
MEKAN.mesafe=(a,b)=>{const p=VERI.noktalar[a].k,q=VERI.noktalar[b].k;return Math.hypot((p[1]-q[1])*103.6,(p[0]-q[0])*110.6);};
MEKAN.yollar={umre:['mikat','harem'],hac:['harem','mina','arafat','muzdelife','cemerat','harem']};
MEKAN.harita3b={kur(){
 const G=new T.Group(),y=new A.Yapi();const N=['mikat','harem','cemerat','mina','muzdelife','arafat'].map(k=>[k,...MEKAN.konum(k)]);const P={};N.forEach(n=>P[n[0]]=[n[1],n[2]]);
 const segm=[];for(const m in MEKAN.yollar){const l=MEKAN.yollar[m];for(let i=1;i<l.length;i++)segm.push([P[l[i-1]],P[l[i]]]);}
 const uz=(x,z)=>{let d=1e9;for(const[a,b]of segm){const dx=b[0]-a[0],dz=b[1]-a[1],t=A.sinirla(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1);d=Math.min(d,Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t));}for(const n of N)d=Math.min(d,Math.hypot(x-n[1],z-n[2])-(n[0]==='arafat'?12:n[0]==='harem'?10:7));return Math.max(0,d);};
 const W=190,D=122,CX=19,CZ=7,g=new T.PlaneGeometry(W,D,190,124);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=new Float32Array(p.count*3),u=g.attributes.uv;for(let i=0;i<p.count;i++){const x=p.getX(i)+CX,z=p.getZ(i)+CZ,n=A.fbm(x*.075+4,z*.075+8,5),k=A.yumusak(1.2,10,uz(x,z));const Y=Math.max(0,(n-.33)*24*k);p.setY(i,Y);const t=.72+n*.6,kaya=A.sinirla(Y/6,0,1);c[i*3]=A.karistir(.56,.3,kaya)*t;c[i*3+1]=A.karistir(.4,.19,kaya)*t;c[i*3+2]=A.karistir(.23,.115,kaya)*t;u.setXY(i,x/12,z/12);}g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();y.ekle(g,'kum',undefined,CX,0,CZ);
 y.ekle(A.kutu(W+6,5,D+6),'duz',0x00604a,CX,-2.7,CZ);y.ekle(A.kutu(W+8,1,D+8),'altin',0xcfa24e,CX,-5,CZ);
 /* maketler */
 const h=P.harem;y.ekle(A.sil(5.6,5.6,.5,40),'mermer',0xffffff,h[0],.3,h[1]);y.ekle(new T.TorusGeometry(5.4,.55,8,40),'mermer',0xf1ead8,h[0],.8,h[1],0,Math.PI/2);y.ekle(A.kutu(2.2,2.5,2.4),'duz',0x0c0c0d,h[0],1.8,h[1],.78);y.ekle(A.kutu(2.26,.24,2.46),'altin',0xd9a441,h[0],2.4,h[1],.78);for(let i=0;i<7;i++){const a=i/7*6.283;y.ekle(A.sil(.16,.22,4.4,8),'duz',0xf3efe4,h[0]+Math.cos(a)*6.2,2.4,h[1]+Math.sin(a)*6.2);y.ekle(new T.ConeGeometry(.24,.7,8),'altin',0xe0b04a,h[0]+Math.cos(a)*6.2,4.9,h[1]+Math.sin(a)*6.2);}y.ekle(A.kutu(2,9,2),'duz',0xe6d5b4,h[0]-1,4.5,h[1]+9.5);y.ekle(new T.ConeGeometry(1.3,4,8),'duz',0x3c8f86,h[0]-1,11,h[1]+9.5);y.ekle(A.kutu(1.4,.9,9),'mermer',0xf1ead8,h[0]+6.4,.9,h[1]-.6);
 const m=P.mina;for(let i=-4;i<=4;i++)for(let k=-2;k<=2;k++)y.ekle(new T.ConeGeometry(.85,1.1,4),'bez',0xffffff,m[0]+i*1.55,.7,m[1]+k*1.55,.78);
 const cc=P.cemerat;y.ekle(A.kutu(9,.5,3),'duz',0xe6dfcd,cc[0]-1.5,.6,cc[1]);for(const x of[-4,-1.4,1.4])y.ekle(A.kutu(1.5,2.6,.4),'tasduvar',0xd9d3bf,cc[0]-1.5+x,2,cc[1]);
 const mz=P.muzdelife;y.ekle(A.kutu(4,1.2,2.6),'duz',0xeadfc9,mz[0],.9,mz[1]);for(const s of[-1,1])y.ekle(A.sil(.15,.2,4,8),'duz',0xf7efdd,mz[0]+s*2.2,2.2,mz[1]-1.4);const rr=A.rng(3);for(let i=0;i<26;i++)y.ekle(new T.IcosahedronGeometry(.2+rr()*.25,0),'kaya',0xa89780,mz[0]+(rr()-.5)*11,.35,mz[1]+(rr()-.5)*9);
 const a=P.arafat;y.ekle(A.tepe(6,5,5,4,22),'kaya',undefined,a[0],0,a[1]-4);y.ekle(A.kutu(.5,1.8,.5),'duz',0xffffff,a[0],5.4,a[1]-4);y.ekle(A.kutu(4.6,1.3,2.8),'duz',0xeee1c8,a[0]-9,.9,a[1]+5);for(const s of[-1,1])y.ekle(A.sil(.14,.2,4,8),'duz',0xf7efdd,a[0]-9+s*2.3,2.2,a[1]+5);for(let i=0;i<24;i++)y.ekle(new T.ConeGeometry(.75,1,4),'bez',0xffffff,a[0]-3+(i%8)*1.7,.6,a[1]+4+(i/8|0)*1.8,.78);
 const mk=P.mikat;y.ekle(A.kutu(4.4,1.6,2.8),'duz',0xf2ead6,mk[0],.95,mk[1]);y.ekle(A.kutu(.6,4.4,.6),'duz',0xf7f1e3,mk[0]+2.6,2.4,mk[1]);for(const s of[-3.6,-2.8,3.8])y.ekle(new T.ConeGeometry(.5,1.6,6),'yaprak',0x4e7a34,mk[0]+s,1,mk[1]+1.6);
 y.bitir(G);
 const AD={mikat:'Zülhuleyfe mikatı (kuzeyde, ~330 km)',harem:'Mescid-i Harâm',cemerat:'Cemerat',mina:'Mina',muzdelife:'Müzdelife',arafat:'Arafat'};const boyY={harem:12,arafat:9.5,mina:5,cemerat:7.5,muzdelife:8,mikat:8,cidde:8};for(const k in P){const e=A.etiket(AD[k],{olcek:k==='mikat'?17:k==='harem'?14:11,b:k==='mikat'?36:50,ust:true});e.position.set(P[k][0]+(k==='cemerat'?-3:k==='mina'?4:0),boyY[k],P[k][1]);e.renderOrder=5;G.add(e);}
 const yol={};for(const q in MEKAN.yollar){const pts=[];const l=MEKAN.yollar[q];l.forEach((k,i)=>{const n=P[k];pts.push(new T.Vector3(n[0],1.1,n[1]));if(i<l.length-1){const b=P[l[i+1]],mx=(n[0]+b[0])/2,mz2=(n[1]+b[1])/2,ox=-(b[1]-n[1])*.12,oz=(b[0]-n[0])*.12;pts.push(new T.Vector3(mx+ox,1.6,mz2+oz));}});const cv=new T.CatmullRomCurve3(pts);const t=new T.Mesh(new T.TubeGeometry(cv,160,.34,8),new T.MeshBasicMaterial({color:q==='umre'?0x18b98a:0xff5a3c,toneMapped:false}));G.add(t);yol[q]={cv,t};}
 const im=new T.Group(),iy=new A.Yapi();iy.ekle(A.kutu(1.5,1.3,3.4),'duz',0xffffff,0,1,0);iy.ekle(A.kutu(1.55,.4,3),'cam',0x20303a,0,1.3,0);iy.ekle(A.kutu(1.54,.2,3.44),'duz',0xc8202f,0,.6,0);iy.bitir(im);G.add(im);
 return{grup:G,P,yol,arac:im,merkez:[CX+4,0,CZ]};
}};
})();
