/* Son işlem: yumuşak ortam gölgesi (AO), hafif ışıma, sıcak hava dalgası ve renk ayarı. Düşük kalitede kullanılmaz. */
(function(){
const T=THREE,V='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
window.SON=class{
 constructor(c,o){this.c=c;this.o=o;this.s=new T.Scene();this.k=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.s.add(this.q);
  const m=(f,u,x={})=>new T.ShaderMaterial(Object.assign({vertexShader:V,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false},x));
  this.ayir=m('varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)*p;c+=min(texture2D(t,u+o).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.15,2.6,l),1.);}',{t:{value:null},p:{value:new T.Vector2()}});
  this.bula=m('varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new T.Vector2()}});
  this.golge=m(`varying vec2 u;uniform sampler2D d;uniform vec4 pr;uniform vec2 yz;uniform vec2 px;
   float uz(vec2 q){float z=texture2D(d,q).x*2.-1.;return 2.*yz.x*yz.y/(yz.y+yz.x-z*(yz.y-yz.x));}
   vec3 yer(vec2 q){float z=uz(q);vec2 n=q*2.-1.;return vec3((n.x+pr.z)/pr.x*z,(n.y+pr.w)/pr.y*z,-z);}
   void main(){vec3 p=yer(u);if(-p.z>90.){gl_FragColor=vec4(1.);return;}vec3 a=yer(u+vec2(px.x,0.))-p,b=p-yer(u-vec2(px.x,0.)),c=yer(u+vec2(0.,px.y))-p,e=p-yer(u-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
   float R=.55+min(1.3,-p.z*.03),ek=min(.09,R*pr.y*.5/-p.z),h=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,o=0.;for(int i=0;i<11;i++){float f=(float(i)+.6)/11.,g=h+float(i)*2.4;vec3 w=yer(u+vec2(cos(g)*pr.x/pr.y,sin(g))*ek*f)-p;float l=length(w);o+=max(0.,dot(w,n)/(l+.001)-min(.4,.1-p.z*.012))*smoothstep(R*2.2,R*.4,l);}
   gl_FragColor=vec4(vec3(mix(clamp(1.-o/11.*1.75,0.,1.),1.,smoothstep(45.,90.,-p.z))),1.);}`,{d:{value:null},pr:{value:new T.Vector4()},yz:{value:new T.Vector2()},px:{value:new T.Vector2()}});
  this.bit=m(`varying vec2 u;uniform sampler2D t,b,g,d;uniform vec2 px,yz;uniform float ao,isi,z,canli;
   float uz(vec2 q){float z=texture2D(d,q).x*2.-1.;return 2.*yz.x*yz.y/(yz.y+yz.x-z*(yz.y-yz.x));}
   void main(){vec2 q=u;if(isi>0.){float k=smoothstep(70.,420.,uz(u))*(1.-smoothstep(900.,2000.,uz(u)));vec2 w=vec2(sin(u.y*210.-z*5.)+sin(u.y*97.-z*3.1+u.x*30.),sin(u.y*160.-z*4.3+u.x*40.))*.00055*isi*k;q+=w;}
   vec3 c=texture2D(t,q).rgb;if(ao>0.){float a=0.;for(int i=0;i<9;i++)a+=texture2D(g,u+vec2(float(i%3)-1.,float(i/3)-1.)*px*2.).r;c*=mix(1.,a/9.,ao);}
   c+=texture2D(b,q).rgb*.16;gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   vec3 r=gl_FragColor.rgb;float l=dot(r,vec3(.2126,.7152,.0722));r=mix(vec3(l),r,canli);r=mix(r,r*r*(3.-2.*r),.16);r*=mix(vec3(1.,.995,.985),vec3(1.03,1.004,.965),l);vec2 v=u-.5;r=min(r*(1.075-dot(v,v)*.22),1.);gl_FragColor=vec4(r,1.);
   #include <encodings_fragment>
   gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;}`,{t:{value:null},b:{value:null},g:{value:null},d:{value:null},px:{value:new T.Vector2()},yz:{value:new T.Vector2()},ao:{value:0},isi:{value:0},z:{value:0},canli:{value:1.05}},{toneMapped:true});
 }
 boyut(w,h){if(this.w===w&&this.h===h)return;this.w=w;this.h=h;for(const r of[this.a,this.b1,this.b2,this.g])if(r)r.dispose();const H={type:T.HalfFloatType,depthBuffer:false};
  const dt=new T.DepthTexture(w,h,T.UnsignedIntType);this.a=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:this.o.ornek,depthTexture:dt});const a=w>>2,b=h>>2;this.b1=new T.WebGLRenderTarget(a,b,H);this.b2=new T.WebGLRenderTarget(a,b,H);if(this.o.ao)this.g=new T.WebGLRenderTarget(w>>1,h>>1,{depthBuffer:false});}
 gec(m,r){this.q.material=m;this.c.setRenderTarget(r);this.c.render(this.s,this.k);}
 ciz(sahne,kam,isi,z){const c=this.c,B=c.getDrawingBufferSize(new T.Vector2());this.boyut(B.x,B.y);const{a,b1,b2,g,w,h}=this;c.setRenderTarget(a);c.render(sahne,kam);const sg=c.shadowMap.autoUpdate;c.shadowMap.autoUpdate=false;
  this.ayir.uniforms.t.value=a.texture;this.ayir.uniforms.p.value.set(1/w,1/h);this.gec(this.ayir,b1);const u=this.bula.uniforms;for(let i=0;i<2;i++){const k=(1+i*1.4)*4;u.t.value=b1.texture;u.p.value.set(k/w,0);this.gec(this.bula,b2);u.t.value=b2.texture;u.p.value.set(0,k/h);this.gec(this.bula,b1);}
  if(g){const q=this.golge.uniforms,e=kam.projectionMatrix.elements;q.d.value=a.depthTexture;q.pr.value.set(e[0],e[5],e[8],e[9]);q.yz.value.set(kam.near,kam.far);q.px.value.set(1/w,1/h);this.gec(this.golge,g);}
  const f=this.bit.uniforms;f.t.value=a.texture;f.b.value=b1.texture;f.d.value=a.depthTexture;f.g.value=g?g.texture:null;f.ao.value=g?.8:0;f.px.value.set(1/w,1/h);f.yz.value.set(kam.near,kam.far);f.isi.value=isi;f.z.value=z;this.gec(this.bit,null);c.shadowMap.autoUpdate=sg;}
};
})();
