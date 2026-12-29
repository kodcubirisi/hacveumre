/* İnsanlar. Gövdeler köşe gölgelendiricisinde eklemlenir (omuz, dirsek, kalça, diz, bel, boyun, göz kapağı, dudak).
   Üç ayrıntı düzeyi vardır: 2 kafile, 1 yakındaki kalabalık, 0 uzaktaki kalabalık. */
(function(){
const T=THREE,A=ARAC,I=window.INSAN={};
const TEN=[0xe8bd98,0xd6a37c,0xb98058,0x8d5c3c,0x603d29,0x402a1f,0xc99470];
const uT={value:0};I.zaman=uT;
const GOZ=[.0312,1.682,.0628];
const sacM=(x,y,z)=>A.yumusak(-.008,.008,y-A.karistir(-.058,.064,A.yumusak(-.05,.05,z)));

/* dikiş yerinde normali birleştir */
const dikis=g=>{g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,H=new Map();for(let i=0;i<p.count;i++){const R=v=>Math.round(v*4000),k=R(p.getX(i))+','+R(p.getY(i))+','+R(p.getZ(i));let a=H.get(k);if(!a)H.set(k,a=[0,0,0,[]]);a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);a[3].push(i);}for(const[x,y,z,l]of H.values()){const q=Math.hypot(x,y,z)||1;for(const i of l)n.setXYZ(i,x/q,y/q,z/q);}return g;};
function kafa(n,m,erkek){ /* yüz hatları işlenmiş baş */
 const g=new T.SphereGeometry(1,n,m),p=g.attributes.position,G=(x,s)=>Math.exp(-x*x/(s*s));
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const alt=Math.max(0,-y),on=A.yumusak(.0,.55,z),ax=Math.abs(x);
  let X=x*.0765*(1-.30*alt*alt)*(1+.05*G(y+.12,.3)),Y=y*.117,Z=z*(z>0?.0905:.1)*(1-(z<0?.16*alt:0));
  if(on>0){Z+=on*(.0055*G(y-.24,.12)*G(x,.55)-.0105*G(ax-.40,.17)*G(y-.13,.13)+.0045*G(ax-.52,.2)*G(y+.16,.2)+.0045*G(x,.3)*G(y+.88,.2)*1.6-.004*G(ax-.42,.16)*G(y+.5,.2));
   const bu=A.yumusak(.2,-.2,y)*A.yumusak(-.36,-.24,y)+.45*G(y-.08,.14);Z+=on*.0235*bu*G(x,.115+.05*G(y+.24,.09));Z+=on*.0055*(G(y+.46,.055)+G(y+.585,.06))*G(x,.25);}
  if(erkek){const h=sacM(X,Y,Z)*.0065;X+=x*h;Y+=y*h;Z+=z*h;}
  p.setXYZ(i,X,Y,Z);}
 return dikis(g);}

/* yüz yüzeyinin derinliği: göz ve dudak tam yerine otursun */
let YZ=null;const yuzZ=(x,y)=>{if(!YZ)YZ=kafa(64,60,false).attributes.position;let e=9,z=0;for(let i=0;i<YZ.count;i++){if(YZ.getZ(i)<0)continue;const q=(YZ.getX(i)-x)**2+(YZ.getY(i)-y)**2;if(q<e){e=q;z=YZ.getZ(i);}}return z+.004;};
function govde(tip,det){
 const N=[8,18,34][det],parc=[];
 const ek=(g,renk,par,tur,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)));parc.push([g,new T.Color(renk).convertSRGBToLinear(),par,tur]);};
 const aralik=(p,k)=>{if(!det)return p;const o=[];for(let i=0;i<p.length-1;i++)for(let j=0;j<k;j++){const t=j/k;o.push([p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t]);}o.push(p[p.length-1]);return o;};
 /* kumaş kıvrımı: aşağı indikçe derinleşen, düzensiz dalgalar */
 const kumas=(p,k,ust,altY)=>{const g=A.torna(aralik(p,det+1),k?Math.round(N*[1,1.6,2.1][det]):N),q=g.attributes.position;if(k)for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),y=q.getY(i),a=Math.atan2(x,z),t=A.sinirla((ust-y)/(ust-altY),.12,1),f=1+k*t*(Math.sin(a*7+y*2.2)+.6*Math.sin(a*13-y*3.1+1.3)+.35*Math.sin(a*19+2.1));q.setX(i,x*f);q.setZ(i,z*f);}return dikis(g);};
 const B=0xffffff;
 const kol=(L,ust,on,r=.05,genis=0)=>{ust=ust===2?2.2:ust;on=on===2?2.2:on;const s=[4,8,14][det];const u=A.torna([[.0005,1.463],[r*.62,1.45],[r*1.0,1.418],[r*1.08,1.36],[r*.96,1.25],[r*.86,1.15],[r*.6,1.108],[.0005,1.095]],s);ek(u,B,L>0?3:4,ust,L*.203,0,0,1,1,1.04);
  const f=A.torna(genis?[[.0005,1.2],[r*.66,1.185],[r*.9,1.145],[r*1.05,1.03],[r*1.22,.945],[r*1.12,.94]]:[[.0005,1.198],[r*.55,1.185],[r*.84,1.145],[r*.82,1.06],[r*.58,.955],[r*.5,.93]],s);ek(f,B,L>0?5:6,on,L*.21,0,0);
  const P=L>0?5:6;ek(A.kure(1,det?10:5,det?8:4),B,P,2.2,L*.21,.89,.004,.022,.05,.041);if(det){for(let i=0;i<4;i++)ek(new T.CapsuleGeometry(.0088,.045-.006*Math.abs(i-1.3),2,det>1?6:4),B,P,2.2,L*.21,.826+.004*Math.abs(i-1.4),-.024+i*.0175);ek(new T.CapsuleGeometry(.0098,.032,2,det>1?6:4),B,P,2.2,L*.194,.872,.043,1,1,1,-.6);}};
 const ayak=(renk,ten,r=.041)=>{for(const L of[1,-1]){const P=L>0?1:2;if(ten){ek(A.torna([[r*.86,.05],[r*.82,.1],[r*1.1,.26],[r*1.25,.38],[r*1.1,.5]],[5,9,14][det]),B,P,2.2,L*.09,0,0);ek(A.kure(1,det?10:5,det?6:4),B,P,2.2,L*.092,.042,.045,.042,.036,.115);ek(A.kutu(.095,.022,.262),renk,P,0,L*.092,.011,.045);if(det)ek(new T.TorusGeometry(.044,.011,5,10,Math.PI),renk,P,0,L*.092,.042,.078,1,.85,1);}
   else{ek(A.kure(1,det?10:6,det?7:4),renk,P,0,L*.092,.045,.05,.052,.05,.135);}}};
 const bas=(sac)=>{ek(A.torna([[.066,1.455],[.054,1.5],[.05,1.55],[.053,1.61]],[6,12,18][det]),B,9.5,2.2,0,0,-.008);ek(kafa([10,26,48][det],[8,22,40][det],sac),B,9,sac?2:2.2,0,1.665,.004);
  if(det){GOZ[2]=yuzZ(GOZ[0],GOZ[1]-1.665)-.0098;const DZ=yuzZ(0,-.0605);for(const L of[1,-1]){ek(A.kure(.0132,det>1?16:8,det>1?12:6),0xd9d2c8,9,0,L*GOZ[0],GOZ[1],GOZ[2]);ek(A.kure(.0066,det>1?14:7,8),0x2b1a10,9,0,L*GOZ[0]*.985,GOZ[1],GOZ[2]+.0098,1,1,.62);
    const kp=new T.SphereGeometry(.0146,det>1?16:8,det>1?8:5,0,6.283,0,1.15);ek(kp,B,L>0?11:12,2.2,L*GOZ[0],GOZ[1],GOZ[2],1.08,1,1,.42);
    ek(A.kure(1,det>1?12:7,det>1?10:5),B,9,2.2,L*.0775,1.655,-.004,.0085,.029,.017,0,L*.35);}
   ek(A.kure(1,12,8),0x4a1d1a,9,0,0,1.6035,DZ-.0035,.0165,.0032,.0045);ek(new T.CapsuleGeometry(.0033,.024,4,12),0xa8695b,9,0,0,1.6072,DZ-.0022,.9,1,.8,0,0,Math.PI/2);ek(new T.CapsuleGeometry(.0042,.019,4,12),0xb0705f,10,0,0,1.5992,DZ-.003,.9,1,.8,0,0,Math.PI/2);}};
 const torso=(tur,k=1)=>ek(A.torna(aralik([[.158,.9],[.16,1.0],[.166,1.08],[.185,1.2],[.196,1.31],[.188,1.385],[.15,1.445],[.075,1.492],[.052,1.5]],det>1?2:1),N),B,0,tur,0,0,0,1.09*k,1,.68*k);
 const izar=()=>{ek(kumas([[.212,.12],[.216,.35],[.206,.6],[.196,.84],[.18,1.0]],.024,1.02,.12),B,7,1,0,0,0,1.02,1,.82);if(det){ek(A.torna([[.186,.955],[.193,.965],[.193,1.012],[.186,1.022]],N),0xcfc4ae,0,0,0,0,0,1.06,1,.8);const s=new T.PlaneGeometry(.13,.8,3,9),q=s.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*30+q.getY(i)*2)*.008);s.computeVertexNormals();ek(s,0xf4f2ec,7,1,-.06,.545,.183,1,1,1,-.035,-.25);}ayak(0x6b5a48,true);};
 const kart=()=>{ek(A.kutu(.07,.1,.006),B,0,6,0,1.13,.168);if(det){ek(A.kutu(.056,.035,.007),0xffffff,0,7,0,1.14,.1685);ek(new T.TorusGeometry(.09,.0035,4,14,Math.PI),B,0,6,0,1.3,.13,1,-1.45,1,.22);}};
 if(tip==='ihram'||tip==='iztiba'){
  izar();torso(2.2);bas(1);
  if(tip==='ihram'){ek(kumas([[.246,.79],[.244,.93],[.238,1.1],[.232,1.26],[.222,1.37],[.176,1.462],[.1,1.522],[.078,1.522]],.026,1.6,.8),B,0,1,0,0,0,1.06,1,.79);kol(1,1,2,.071);kol(-1,1,2,.071);if(det){const s=new T.PlaneGeometry(.2,.6,5,9),q=s.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*38)*.012);s.computeVertexNormals();ek(s,0xf8f6f1,0,1,.12,1.13,.183,1,1,1,-.06,.32,.12);}}
  else{const M=N*2,K=5+det*4,g=new T.PlaneGeometry(1,1,M,K),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)+.5,v=p.getY(i)+.5,a=u*6.283,sol=.5+.5*Math.sin(a),ust=A.karistir(1.2,1.485,A.yumusak(.3,.86,sol)),y=A.karistir(.8,ust,v),r=(y<1.33?.218:A.karistir(.218,.1,(y-1.33)/.17))*(1+(Math.sin(a*8+y*7)*.017+Math.sin(a*15-y*9)*.01))+.007;p.setXYZ(i,Math.sin(a)*r*1.08,y,Math.cos(a)*r*.77);}dikis(g);ek(g,B,0,1);
   kol(1,1,2,.071);kol(-1,2,2,.048);if(det)ek(A.kure(1,16,10),B,0,1,.112,1.398,0,.115,.05,.125,0,0,-.42);}
 }else if(tip==='kadin'){
  ek(kumas([[.305,.035],[.29,.25],[.255,.6],[.22,.88],[.2,1.02]],.026,1.05,.04),B,7,1,0,0,0,1,1,.84);torso(1,1.12);kol(1,3,1,.057,1);kol(-1,3,1,.057,1);ayak(0x2d2926,false);bas(0);
  /* başörtüsü: yüz açık */
  if(det){const g=kafa(det>1?44:26,det>1?36:22),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)*1.17,q.getY(i)*1.1,q.getZ(i)*(q.getZ(i)>0?1.045:1.3));dikis(g);ek(g,B,9,3.2,0,1.668,0);ek(new T.TorusGeometry(1,.09,6,N),B,9,3,0,1.656,.05,.0625,.0885,.09,-.1);}
  else{ek(A.kure(1,8,6),B,9,3,0,1.672,-.022,.094,.13,.106);}
  ek(kumas([[.282,1.1],[.272,1.2],[.256,1.32],[.2,1.425],[.112,1.5],[.088,1.565],[.082,1.6]],.022,1.62,1.1),B,0,3,0,0,0,1.02,1,.86);
 }else if(tip==='kandura'){
  ek(kumas([[.225,.07],[.22,.35],[.206,.65],[.194,.88],[.182,1.03]],.016,1.05,.07),B,7,1,0,0,0,1,1,.84);torso(1,1.08);kol(1,1,1,.06,1);kol(-1,1,1,.06,1);ayak(0x4b3a2c,true);bas(1);
  ek(A.torna([[.0855,1.7],[.088,1.73],[.084,1.772],[.06,1.792],[0,1.796]],N),B,9,3,0,.003,-.012,1,1,1.16);if(det)ek(A.kutu(.02,.24,.006),0xffffff,0,1,0,1.33,.142);
 }else{ /* gomlek: gömlek, yelek, pantolon */
  for(const L of[1,-1]){const P=L>0?1:2;ek(A.torna(aralik([[.056,.06],[.06,.2],[.066,.42],[.069,.5],[.078,.66],[.09,.88],[.075,.98]],2),[7,12,18][det]),B,P,3,L*.088,0,0,1,1,1.1);}ayak(0x2e2622,false);
  ek(A.torna([[.172,.88],[.17,.96],[.166,1.0]],N),B,0,3,0,0,0,1.08,1,.72);torso(1,1.08);kol(1,1,1,.058);kol(-1,1,1,.058);bas(1);
  if(det){ek(A.torna([[.178,.94],[.183,1.08],[.202,1.2],[.213,1.31],[.204,1.385],[.166,1.448]],N,.36,5.56),0x1c5140,0,0,0,0,0,1.12,1,.76);for(const L of[1,-1])ek(A.kutu(.05,.028,.02),B,0,1,L*.03,1.488,.052,1,1,1,-.3,L*.4,L*.35);for(let i=0;i<4;i++)ek(A.kure(.005,6,5),0xf6f2e8,0,0,0,1.06+i*.095,.146);}
 }
 kart();
 let n=0;for(const[g]of parc)n+=g.attributes.position.count;const P=new Float32Array(n*3),Q=new Float32Array(n*3),C=new Float32Array(n*3),K=new Float32Array(n*2);let o=0;
 for(const[g,c,p,t]of parc){const k=g.attributes.position.count;P.set(g.attributes.position.array.subarray(0,k*3),o*3);Q.set(g.attributes.normal.array.subarray(0,k*3),o*3);for(let i=0;i<k;i++){C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b;K[(o+i)*2]=p;K[(o+i)*2+1]=t;}o+=k;}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(Q,3));G.setAttribute('renk',new T.BufferAttribute(C,3));G.setAttribute('par',new T.BufferAttribute(K,2));return G;
}
const ORTAK=`attribute vec2 par;attribute vec3 renk;attribute vec4 iA,iB,iC;attribute vec3 iS;attribute vec4 iK,iT,iL;
#define iD vec3(iK.w,iT.w,iL.w)
varying vec3 vR,vP,vSc;varying float vTur,vSk;
void ev(inout vec2 q,float a){float c=cos(a),s=sin(a);q=vec2(q.x*c+q.y*s,q.y*c-q.x*s);}
void poz(inout vec3 p,inout vec3 n){float P=par.x,f=iA.x,ad=iA.y,s=sin(f)*ad;
 float cap=clamp(iA.w,0.,1.),skm=clamp(iA.w-1.,0.,1.);if(iA.w>1.)cap=0.;
 if(par.y>1.9&&par.y<2.1&&P>8.5){float u=smoothstep(1.603,1.56,p.y)*smoothstep(.02,.055,p.z)*max(iD.x-.6,0.);p.y-=u*.045;p.z+=u*.012;}
 if(par.y>5.5&&iD.z<.5)p=vec3(0.,1.1,0.);
 if(P>8.5){p.x*=mix(1.,iD.y,step(1.56,p.y));
  if(P>9.8&&P<10.5)p.y-=iC.z*.0125;
  if(P>10.5){vec3 e=vec3(P<11.5?.0315:-.0315,1.683,.0755);vec2 q=p.yz-e.yz;ev(q,(.2+iC.w*1.05));p.yz=q+e.yz;ev(n.yz,(.2+iC.w*1.05));}
  float w=P>9.3&&P<9.7?smoothstep(1.49,1.6,p.y):1.;p.y-=1.56;ev(p.yz,-iC.y*w);ev(n.yz,-iC.y*w);float yw=iC.x*w,c=cos(yw),k=sin(yw);p.xz=vec2(p.x*c+p.z*k,p.z*c-p.x*k);n.xz=vec2(n.x*c+n.z*k,n.z*c-n.x*k);p.y+=1.56;}
 else if(P>2.5&&P<6.5){float L=(P<3.5||(P>4.5&&P<5.5))?1.:-1.;
  if(P>4.5){float e=(L>0.?iB.z:iB.w)+.16+abs(s)*.22;p.y-=1.15;ev(p.yz,e);ev(n.yz,e);p.y+=1.15;p.x-=L*clamp(e-.9,0.,.8)*.13;}
  if(P>4.5){float ku=L>0.?iB.x:iB.y,fo=(1.-smoothstep(.22,.36,ku))*smoothstep(1.,1.3,L>0.?iB.z:iB.w)*.98*L,cc=cos(fo),ss=sin(fo);p.x-=L*.21;p.xz=vec2(p.x*cc-p.z*ss,p.z*cc+p.x*ss);n.xz=vec2(n.x*cc-n.z*ss,n.z*cc+n.x*ss);p.x+=L*.21;}
  float a=(L>0.?iB.x:iB.y)-L*s*.5;p.x-=L*.203;p.y-=1.41;ev(p.yz,a);ev(n.yz,a);float ac=L*.09;p.xy=vec2(p.x*cos(ac)-p.y*sin(ac),p.y*cos(ac)+p.x*sin(ac));p.y+=1.41;p.x+=L*.203;}
 else if(P>.5&&P<2.5){float g=P<1.5?f:f+3.14159,a=sin(g)*ad*.52;float fl=(.06+max(0.,cos(g))*.95)*min(1.,ad),w=smoothstep(.56,.44,p.y);p.y-=.5;ev(p.yz,-fl*w);ev(n.yz,-fl*w);p.y+=.5;p.y-=.92;ev(p.yz,a);ev(n.yz,a);p.y+=.92;}
 else if(P>6.5&&P<7.5){float w=clamp(p.x*6.,-1.,1.),k=clamp((1.-p.y)/.9,0.,1.);p.z+=w*s*.34*k+sin(p.x*20.+f)*.012*ad*k;p.x*=1.+abs(s)*.06*k;}
 bool alt=(P>.5&&P<2.5)||(P>6.5&&P<7.5);
 if(alt){p.y*=mix(1.,.2,cap);p.xz*=mix(1.,1.5,cap);p.z+=cap*.1;
  if(skm>0.){float y=p.y,z=p.z;vec3 o=p;if(y>.5){o.y=.53+z*.72;o.z=(.98-y)*.98;n=vec3(n.x,n.z,-n.y);}else{o.z=.46+z*.8;o.y=y;}p=mix(p,o,skm);}}
 else{p.y-=.95;ev(p.yz,-iA.z);ev(n.yz,-iA.z);p.y+=.95;p.y-=.75*cap+.42*skm;}
 p.y+=(1.-cos(f*2.))*ad*.012;
}
vec3 rengi(){float t=par.y;return t<.5?renk:t<1.5?iK.rgb*renk:t<2.5?iT.rgb*renk:t<3.5?iL.rgb:t<5.5?iS:t<6.5?iL.rgb*.6+.2:renk;}`;
function malzeme(det){const m=new T.MeshStandardMaterial({roughness:.84,envMapIntensity:.45,side:T.DoubleSide});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+ORTAK).replace('#include <beginnormal_vertex>','vec3 pp=position,objectNormal=normal;poz(pp,objectNormal);vR=rengi();vTur=par.y;vP=position;vSc=iS;vSk=iD.x;').replace('#include <begin_vertex>','vec3 transformed=pp;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vR,vP,vSc;varying float vTur,vSk;
vec3 sacli(vec3 c){if(vTur>1.9&&vTur<2.3&&vP.y>1.6&&vP.z>.03){float bx=abs(vP.x),by=vP.y-1.665-(.0355+.004*(1.-pow((bx-.034)/.02,2.)));c=mix(c,vec3(.035,.022,.016),.85*smoothstep(.0038,.0012,abs(by)-.0008*step(bx,.035))*smoothstep(.0135,.0175,bx)*smoothstep(.053,.044,bx));}if(vTur<1.9||vTur>2.1)return c;vec3 q=vP-vec3(0.,1.665,.004);float ax=abs(q.x),n=sin(q.x*900.+q.y*300.)*sin(q.y*700.-q.z*500.)*.0025+sin(q.y*190.+ax*140.)*.002;
 float h=smoothstep(-.004,.004,q.y-mix(-.058,.064,smoothstep(-.05,.05,q.z))+n);float sb=smoothstep(.05,.062,ax)*smoothstep(-.012,.0,q.z)*smoothstep(.034,.024,q.z)*step(-.06,q.y);h=max(h,sb*min(1.,vSk));
 float L=mix(-.05,-.004,smoothstep(.046,.07,ax));float b=smoothstep(.005,-.004,q.y-L+n)*smoothstep(-.02,.0,q.z+(q.y+.05)*.2);b=max(b,smoothstep(.0035,-.002,abs(q.y+.0445)-.0052)*smoothstep(.031,.026,ax)*step(.05,q.z));
 vec2 e=vec2(ax/.0235,(q.y+.0608)/.0085);b*=smoothstep(.85,1.15,dot(e,e));float t=.86+.14*sin(q.x*1500.)*sin(q.y*1100.+q.z*600.);
 return mix(mix(c,vSc*t,min(1.,vSk*1.4)*b+(vSk<.1?.1*b:0.)),vSc*t,h);}`).replace('#include <color_fragment>',det?`if(vTur>3.1&&vTur<3.3&&vP.z>.012){vec2 fe=vec2(vP.x/.064,(vP.y-1.659)/.086);if(dot(fe,fe)<1.)discard;}diffuseColor.rgb*=sacli(vR);float uzk=length(vViewPosition);
   if(vTur>.5&&vTur<1.5){float an=atan(vP.x,vP.z)*.2;vec2 q=vec2(an,vP.y)*vec2(420.,420.);float dk=sin(q.x)*sin(q.y);diffuseColor.rgb*=1.-(.055-.055*dk)*smoothstep(1.9,.6,uzk);}
   if(vTur>1.5&&vTur<2.5&&vP.y>1.56){float yk=smoothstep(.05,.0,abs(vP.y-1.625))*smoothstep(.0,.05,vP.z)*smoothstep(.02,.045,abs(vP.x));diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,.93,.9),yk);}`:'if(vTur>3.1&&vTur<3.3&&vP.z>.012){vec2 fe=vec2(vP.x/.064,(vP.y-1.659)/.086);if(dot(fe,fe)<1.)discard;}diffuseColor.rgb*=sacli(vR);')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(vTur>1.5&&vTur<2.5)roughnessFactor=.56;if(vTur<.5)roughnessFactor=.5;');
  if(det)s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',`if(vTur>.5&&vTur<1.5){float an2=atan(vP.x,vP.z)*.2;float hh=sin(an2*420.)*sin(vP.y*420.)*.0007*smoothstep(1.8,.6,length(vViewPosition));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);normal=normalize(abs(dt)*normal-gr);}\n#include <lights_fragment_begin>`);};
 m.customProgramCacheKey=()=>'insan'+(det?1:0);
 const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+ORTAK).replace('#include <begin_vertex>','vec3 pn=normal,transformed=position;poz(transformed,pn);vR=vec3(1.);vP=pn;vTur=0.;vSc=vR;vSk=0.;');};d.customProgramCacheKey=()=>'insanG';
 return[m,d];}
const GEO={},MAL={};const geo=(t,d)=>GEO[t+d]||(GEO[t+d]=govde(t,d)),mal=d=>MAL[d]||(MAL[d]=malzeme(d));

const _c=new T.Color();
class Kume{
 constructor(tip,kap,det,golge){const g=geo(tip,det),G=new T.InstancedBufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);
  const at=(n,s)=>{const b=new T.InstancedBufferAttribute(new Float32Array(kap*s),s);b.setUsage(T.DynamicDrawUsage);G.setAttribute(n,b);return b;};
  this.A=at('iA',4);this.B=at('iB',4);this.C=at('iC',4);this.K=at('iK',4);this.Te=at('iT',4);this.L=at('iL',4);this.S=at('iS',3);
  const[m,d]=mal(det);this.ag=new T.InstancedMesh(G,m,kap);this.ag.customDepthMaterial=d;this.ag.castShadow=golge;this.ag.receiveShadow=true;this.ag.frustumCulled=false;this.ag.instanceMatrix.setUsage(T.DynamicDrawUsage);this.ag.count=0;this.kap=kap;this.M=this.ag.instanceMatrix.array;}
 yer(i,x,y,z,ry,s=1){const o=i*16,M=this.M,c=Math.cos(ry)*s,n=Math.sin(ry)*s;M[o]=c;M[o+1]=0;M[o+2]=-n;M[o+3]=0;M[o+4]=0;M[o+5]=s;M[o+6]=0;M[o+7]=0;M[o+8]=n;M[o+9]=0;M[o+10]=c;M[o+11]=0;M[o+12]=x;M[o+13]=y;M[o+14]=z;M[o+15]=1;}
 gorunum(i,g){const f=(b,h,w)=>{_c.set(h).convertSRGBToLinear();b.setXYZ(i,_c.r,_c.g,_c.b);if(w!==undefined)b.setW(i,w);b.needsUpdate=true;};f(this.K,g.kumas,g.sakal===undefined?1:g.sakal);f(this.Te,g.ten,g.yuz||1);f(this.L,g.ortu,g.kart?1:0);f(this.S,g.sac);}
 bitti(){this.ag.instanceMatrix.needsUpdate=true;}
}
I.Kume=Kume;I.TEN=TEN;
/* adım uzunluğu ile faz uyumu: ayak kaymasın */
const fazHizi=ad=>6.2832/(3.68*Math.sin(.52*Math.max(.25,ad))*1.04);I.fazHizi=fazHizi;

/* duruşlar: egil, cok, solKol, sagKol, solDirsek, sagDirsek. cok: 0-1 bağdaş, 1-2 sandalye */
I.DURUS={dik:[0,0,0,0,0,0],dua:[.03,0,.5,.5,1.8,1.8],istilam:[0,0,1.25,1.25,1.25,1.25],selam:[0,0,0,1.9,0,.9],kiyam:[.05,0,.2,.2,1.35,1.35],ruku:[1.45,0,.95,.95,0,0],secde:[1.42,.92,1.9,1.9,.5,.5],otur:[.12,.95,.35,.35,.9,.9],taskur:[0,0,.3,2.5,.4,1.2],tasat:[.12,0,.2,1.4,.3,.05],icme:[-.08,0,.1,1.0,.1,1.9],topla:[1.15,.45,.5,1.0,.1,.0],it:[.12,0,.62,.62,.75,.75],sandalye:[-.02,2,.42,.42,.95,.95],yat:[-1.46,1,.12,.12,.05,.05]};

const KKIYAM=[.03,0,.2,.2,1.75,1.75];
I.Kadro=class{
 constructor(sahne){this.kume={};for(const t of['ihram','iztiba','kadin','kandura','gomlek']){const k=new Kume(t,16,2,true);this.kume[t]=k;sahne.add(k.ag);}this.kisiler=[];}
 kisi(o){const k=Object.assign({cins:'e',x:0,y:0,z:0,ry:0,faz:Math.random()*6,adim:0,hiz:0,d:[0,0,0,0,0,0],hedefD:'dik',ten:TEN[1],sac:0x241a14,kumas:0xffffff,ortu:0xe9e2d2,boy:1,kiyafet:'gunluk',gorunur:true,sakal:1,yuz:1,kart:true,bak:[0,0],agiz:0,kirpT:Math.random()*4,kirp:0},o);this.kisiler.push(k);return k;}
 tip(k){if(k.cins==='k')return'kadin';return k.kiyafet==='ihram'?'ihram':k.kiyafet==='iztiba'?'iztiba':k.gunlukTip||'gomlek';}
 guncelle(dt){const say={};for(const t in this.kume)say[t]=0;const e=1-Math.exp(-dt*7);
  for(const k of this.kisiler){let h=typeof k.hedefD==='string'?(k.hedefD==='kiyam'&&k.cins==='k'?KKIYAM:I.DURUS[k.hedefD]):k.hedefD;
   if(k.tekerli){const s=I.DURUS.sandalye,q=h[1]>.5||k.hedefD==='ruku';h=[q?.55:Math.min(.12,h[0])*(k.hedefD==='dik'?0:1),2,h===I.DURUS.dik||q?s[2]:h[2],h===I.DURUS.dik||q?s[3]:h[3],h===I.DURUS.dik||q?s[4]:h[4],h===I.DURUS.dik||q?s[5]:h[5]];if(k.d[1]<1.9)k.d[1]=2;}
   for(let i=0;i<6;i++)k.d[i]+=(h[i]-k.d[i])*e;const v=k.tekerli?0:k.hiz,ad=A.sinirla(v/1.35,0,1.2);k.adim+=(ad-k.adim)*(1-Math.exp(-dt*9));k.faz+=v*dt*fazHizi(k.adim);
   k.kirpT-=dt;if(k.kirpT<0){k.kirpT=2.2+Math.random()*3.6;k.kirpS=.17;}k.kirpS=Math.max(0,(k.kirpS||0)-dt);k.kirp=k.kirpS>0?Math.sin(k.kirpS/.17*3.14):0;
   if(!k.gorunur||k.gizli)continue;
   const t=this.tip(k),K=this.kume[t],i=say[t]++;K.yer(i,k.x,k.y,k.z,k.ry,k.boy);K.A.setXYZW(i,k.faz,k.adim,k.d[0]+k.adim*.045,k.d[1]);K.B.setXYZW(i,k.d[2],k.d[3],k.d[4],k.d[5]);K.C.setXYZW(i,k.bak[0],k.bak[1],k.agiz,k.kirp);
   const beyaz=t==='ihram'||t==='iztiba';const imza=t+k.kumas+k.sac+k.no;if(K['i'+i]!==imza){K['i'+i]=imza;K.gorunum(i,{kumas:beyaz?0xfaf8f3:k.kumas,ten:k.ten,ortu:k.ortu,sac:k.sac,sakal:k.sakal,yuz:k.yuz,kart:k.kart});}}
  for(const t in this.kume){const K=this.kume[t];K.ag.count=say[t];K.A.needsUpdate=K.B.needsUpdate=K.C.needsUpdate=true;K.bitti();}}
};

/* ---- kalabalık ---- */
const KUMAS={kadin:[0x17171a,0x17171a,0x1c1d22,0x202634,0xefebe3,0xe4dccd,0x3b5148,0x57404a,0xb9ab93,0x33425a,0x5c5348],ortu:[0x151517,0x151517,0xefebe2,0xe2d8c6,0x7d4350,0x3f6c69,0x56698c,0xa98a55,0x655374],kandura:[0xf1eee6,0xeae5da,0xddd2bd,0xbfc3c7,0xa0aa97,0x7a848d,0xcab79b]};
I.Kalabalik=class{
 constructor(grup,n,o={},tohum=5){this.r=A.rng(tohum);this.grup=grup;this.n=n;this.kume={};this.yakin={};this.liste=[];this.hepsi=[];this.golge=!!o.golge;this.say={};this.yk=o.yakin||0;this.ym=o.yakinM||15;this.t=0;}
 k(t){if(!this.kume[t]){this.kume[t]=new Kume(t,this.n,0,this.golge);this.say[t]=0;this.grup.add(this.kume[t].ag);if(this.yk){const y=this.yakin[t]=new Kume(t,this.yk,1,true);y.sahip=new Array(this.yk).fill(null);y.ag.count=this.yk;for(let i=0;i<this.yk;i++)y.yer(i,0,-50,0,0,0);this.grup.add(y.ag);}}return this.kume[t];}
 ekle(o){const r=this.r;let t=o.tip;if(!t){const q=r();const ih=o.ihram===undefined?.5:o.ihram;t=q<.38?'kadin':r()<ih?(o.iz?'iztiba':'ihram'):'kandura';}
  const K=this.k(t);if(this.say[t]>=K.kap)return null;const i=this.say[t]++;K.ag.count=this.say[t];const p=(l)=>l[r()*l.length|0];const ten=o.ten||p(TEN);const yasli=r()<.22;
  const g={kumas:o.kumas||(t==='kadin'?p(KUMAS.kadin):t==='kandura'?p(KUMAS.kandura):0xf6f4ee),ten,ortu:o.ortu||(t==='kandura'?(r()<.7?0xf3f0e8:0x3a3f45):p(KUMAS.ortu)),sac:yasli?0xb9b5ad:0x1a1310,sakal:r()<.4?0:.8+r()*.5,yuz:.93+r()*.15,kart:o.kart};
  K.gorunum(i,g);const s=.92+r()*.13,k=Object.assign({K,i,tp:t,g,bo:s,x:0,z:0,y:0,ry:0,faz:r()*6.28,h:.75+r()*.5,hd:-1,ad:0},o);const d=I.DURUS[o.durus||'dik']||o.durus;k.d=d.slice();if(o.durus!=='yat'){k.d[2]+=(r()-.5)*.1;k.d[3]+=(r()-.5)*.1;}K.A.setXYZW(i,k.faz,0,k.d[0],k.d[1]);K.B.setXYZW(i,k.d[2],k.d[3],k.d[4],k.d[5]);K.C.setXYZW(i,(r()-.5)*.7,(r()-.5)*.2,0,0);K.yer(i,k.x,k.y,k.z,k.ry,s);K.bitti();if(k.hal)this.liste.push(k);this.hepsi.push(k);return k;}
 baslat(){}
 /* kapalı şerit: aynı hız, eşit aralık; kimse kimsenin içinden geçmez */
 tavafSeridi(r,adet,v,o={}){const a0=this.r()*6.283,ara=6.2832/adet;for(let i=0;i<adet;i++){if(o.bosluk&&this.r()<o.bosluk||o.atla&&o.atla(a0+i*ara))continue;this.ekle(Object.assign({hal:'tavaf',r,a:a0+i*ara+(this.r()-.5)*Math.max(0,ara-.85/r)*.8,v},o));}}
 mesaSeridi(s,adet,v,o={}){const P=2*o.boy+2*Math.PI*s*.8,a0=this.r();for(let i=0;i<adet;i++)this.ekle(Object.assign({hal:'dongu',s,u:(a0+i/adet)*P,v,P},o));}
 yaz(k,v,dt){const K=k.K,ad=v>.05?A.sinirla(v/1.35,.35,1.1):0;if(ad){k.faz+=v*dt*fazHizi(ad);if(k.faz>628)k.faz-=628.3185;}k.ad=ad;
  if(k.hd>=0){const Y=this.yakin[k.tp];Y.yer(k.hd,k.x,k.y,k.z,k.ry,k.bo);const o=k.hd*4,q=Y.A.array;q[o]=k.faz;q[o+1]=ad;}else{K.yer(k.i,k.x,k.y,k.z,k.ry,k.bo);const o=k.i*4,q=K.A.array;q[o]=k.faz;q[o+1]=ad;}}
 lod(kx,kz){if(!this.yk)return;const m2=this.ym*this.ym,ad={};for(const t in this.yakin)ad[t]=[];for(const k of this.hepsi){const dx=k.x-kx,dz=k.z-kz,d=dx*dx+dz*dz-(k.hd>=0?14:0);if(d<m2)ad[k.tp].push([d,k]);}
  for(const t in ad){const Y=this.yakin[t],l=ad[t].sort((a,b)=>a[0]-b[0]).slice(0,this.yk),yeni=new Set(l.map(q=>q[1]));for(let i=0;i<this.yk;i++){const s=Y.sahip[i];if(s&&!yeni.has(s)){s.hd=-1;Y.sahip[i]=null;Y.yer(i,0,-50,0,0,0);s.K.yer(s.i,s.x,s.y,s.z,s.ry,s.bo);s.K.A.setX(s.i,s.faz);s.K.A.setY(s.i,s.ad);}}
   let j=0;for(const[,k]of l){if(k.hd>=0)continue;while(j<this.yk&&Y.sahip[j])j++;if(j>=this.yk)break;Y.sahip[j]=k;k.hd=j;k.K.yer(k.i,0,-50,0,0,0);Y.yer(j,k.x,k.y,k.z,k.ry,k.bo);Y.A.setXYZW(j,k.faz,k.ad,k.d[0],k.d[1]);Y.B.setXYZW(j,k.d[2],k.d[3],k.d[4],k.d[5]);const C=k.K.C;Y.C.setXYZW(j,C.getX(k.i),C.getY(k.i),0,0);Y.gorunum(j,k.g);Y.B.needsUpdate=Y.C.needsUpdate=true;}}}
 guncelle(dt,oy,sahne,kam){const iv=oy&&oy.engel;const it=(k,x,z)=>{ /* kafileye yol ver */
   let ex=0,ez=0;if(iv)for(const e of iv){const dx=x-e.x,dz=z-e.z,d2=dx*dx+dz*dz;if(d2<.95){const d=Math.sqrt(d2)||.05,w=(.975-d)/d;ex+=dx*w;ez+=dz*w;}}const q=Math.min(1,dt*6);k.ex=(k.ex||0)+(ex-(k.ex||0))*q;k.ez=(k.ez||0)+(ez-(k.ez||0))*q;return[x+k.ex,z+k.ez];};
  const yk=[];
  for(const k of this.liste){let x,z;const x0=k.x,z0=k.z;
   if(k.hal==='tavaf'){k.a-=k.v*dt/k.r;const r=sahne.tavafR(k.r,k.a);x=Math.cos(k.a)*r;z=Math.sin(k.a)*r;}
   else if(k.hal==='dongu'){k.u=(k.u+k.v*dt)%k.P;[x,z]=sahne.donguYer(k);}
   else{const p=k.yol[0],q=k.yol[1],u=k.uz||(k.uz=Math.hypot(q[0]-p[0],q[1]-p[1]));k.t+=k.h*1.25*dt/u*(k.yon||1);if(k.t>1){if(k.don){k.t=1;k.yon=-1;}else{k.t-=1;k.ilk=0;}}else if(k.t<0){k.t=0;k.yon=1;}const y=k.yon||1;x=p[0]+(q[0]-p[0])*k.t;z=p[1]+(q[1]-p[1])*k.t;if(k.don){x+=-(q[1]-p[1])/u*k.serit*y;z+=(q[0]-p[0])/u*k.serit*y;}}
   if(iv&&Math.abs(x-oy.x)<9&&Math.abs(z-oy.z)<9){[x,z]=it(k,x,z);if(k.hal==='git')yk.push(k);}else if(k.ex||k.ez){k.ex*=.9;k.ez*=.9;x+=k.ex;z+=k.ez;if(Math.abs(k.ex)+Math.abs(k.ez)<.01)k.ex=k.ez=0;}
   if(!k.ilk){k.x=x;k.z=z;k.ilk=1;}const s=k.don?Math.min(1,dt*5):1;k.x+=(x-k.x)*s;k.z+=(z-k.z)*s;const dx=k.x-x0,dz=k.z-z0,m=Math.hypot(dx,dz);if(m>1e-5&&m<2){const h=Math.atan2(dx,dz);let d=h-k.ry;d=((d+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;k.ry+=d*Math.min(1,dt*(k.son?6:60));k.son=1;}
   k.y=sahne.yuk&&k.hal==='git'?sahne.yuk(k.x,k.z):k.y;this.yaz(k,dt>0?Math.min(2,m<2?m/dt:0):0,dt);}
  for(let i=0;i<yk.length;i++)for(let j=i+1;j<yk.length;j++){const a=yk[i],b=yk[j],dx=a.x-b.x,dz=a.z-b.z,d=dx*dx+dz*dz;if(d<.5&&d>1e-4){const q=Math.sqrt(d),w=(.71-q)/q*.25;a.ex=(a.ex||0)+dx*w;a.ez=(a.ez||0)+dz*w;b.ex=(b.ex||0)-dx*w;b.ez=(b.ez||0)-dz*w;}}
  this.t-=dt;if(kam&&this.t<0){this.t=.25;this.lod(kam.x,kam.z);for(const t in this.kume)this.kume[t].A.needsUpdate=true;}
  for(const t in this.kume){const K=this.kume[t];K.bitti();K.A.needsUpdate=true;if(this.yakin[t]){this.yakin[t].bitti();this.yakin[t].A.needsUpdate=true;}}}
};
})();
