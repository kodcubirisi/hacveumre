/* Seslendirme: hazır MP3 kayıtları ya da cihazın kendi sesi. Dualarda önce Arapça, sonra Türkçe. */
(function(){
const S=window.SES={mod:'kayit',hiz:1,acik:true,sira:[],i:-1,oynuyor:false,olay:()=>{}};
const el=new Audio();el.preload='auto';let bitti=null,kon=null,ctx=null,zam=0;
const sesBul=d=>{const v=(window.speechSynthesis?speechSynthesis.getVoices():[]).filter(v=>v.lang.toLowerCase().startsWith(d));return v.find(v=>/natural|online|google|siri|premium/i.test(v.name))||v[0]||null;};
S.cihazSesi=d=>!!sesBul(d);
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>S.olay('sesler');
let t0=0,tS=1;
function dur(){clearTimeout(zam);el.onended=el.onerror=null;el.pause();if(window.speechSynthesis)speechSynthesis.cancel();kon=null;}
function metinSure(m){return Math.min(24000,1400+m.length*62)/S.hiz;}
function konus(m,dil,son){const v=sesBul(dil);if(!v||!window.speechSynthesis){zam=setTimeout(son,metinSure(m));return;}const u=new SpeechSynthesisUtterance(m);u.voice=v;u.lang=v.lang;u.rate=(dil==='ar'?.8:.95)*S.hiz;u.pitch=.95;let b=0;const f=()=>{if(!b){b=1;clearTimeout(zam);son();}};u.onend=f;u.onerror=f;kon=u;speechSynthesis.speak(u);zam=setTimeout(f,metinSure(m)*2.2+3000);}
function cal(o,son){dur();t0=performance.now();tS=metinSure(o.metin);if(!S.acik){zam=setTimeout(son,metinSure(o.metin));return;}
 if(S.mod==='cihaz'&&sesBul(o.dil)){konus(o.metin,o.dil,son);return;}
 el.src='ses/'+o.dosya+'.mp3';el.playbackRate=S.hiz;el.onended=son;el.onerror=()=>konus(o.metin,o.dil,son);const p=el.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError'){S.oynuyor=false;S.olay('izin');}});}
const git=()=>{const o=S.sira[S.i];if(!o){S.oynuyor=false;S.olay('son');if(bitti){const f=bitti;bitti=null;f();}return;}S.oynuyor=true;S.olay('parca',o);cal(o,()=>{S.i++;git();});};
S.baslat=(liste,son)=>{S.sira=liste;S.i=0;bitti=son||null;git();};
S.durdur=()=>{dur();S.oynuyor=false;S.olay('dur');};
S.sus=()=>{dur();S.oynuyor=false;S.sira=[];S.i=-1;bitti=null;};
S.surdur=()=>{if(S.sira[S.i])git();};
S.atla=n=>{if(!S.sira.length)return;S.i=Math.max(0,Math.min(S.sira.length,S.i+n));git();};
/* okunan cümlenin neresindeyiz: 0-1 */
S.oran=()=>{if(!S.oynuyor)return 0;if(S.acik&&S.mod!=='cihaz'&&el.duration>0)return el.currentTime/el.duration;return Math.min(1,(performance.now()-t0)/tS);};
S.gecis=()=>S.oynuyor?S.durdur():S.surdur();
S.hizAyarla=h=>{S.hiz=h;el.playbackRate=h;};
S.dua=(k,yalniz)=>{const d=VERI.dualar[k],l=[{dosya:`d_${k}_ar`,metin:d.ar,dil:'ar',dua:k}];if(yalniz!=='ar')l.push({dosya:`d_${k}_tr`,metin:d.tr,dil:'tr',dua:k});return l;};
S.adim=a=>a.anlatim.map((m,i)=>({dosya:`${a.id}_${i}`,metin:m,dil:'tr',anlatim:i})).concat(...a.dualar.map(k=>S.dua(k)));
/* kafilenin birlikte söylemesi: aynı kaydın hafif gecikmeli kopyaları */
S.koro=k=>{if(!S.acik||S.mod==='cihaz')return;[[90,.94,.3],[210,1.05,.26],[330,.9,.22]].forEach(([g,h,v])=>setTimeout(()=>{const a=new Audio(`ses/d_${k}_ar.mp3`);a.volume=v;a.playbackRate=h;if('preservesPitch'in a)a.preservesPitch=false;a.play().catch(()=>{});},g));};
/* ortam: uğultu, rüzgâr, kuş ve ayak sesi. Hepsi tarayıcıda üretilir ve yönüne göre sağdan soldan gelir; dua ve anlatımda kendiliğinden kısılır. */
let O=null;const kaynak=(b,tur,fr,Q)=>{const s=ctx.createBufferSource();s.buffer=b;s.loop=true;const f=ctx.createBiquadFilter();f.type=tur;f.frequency.value=fr;f.Q.value=Q;const g=ctx.createGain();g.gain.value=0;const p=ctx.createStereoPanner?ctx.createStereoPanner():null;s.connect(f).connect(g);if(p)g.connect(p).connect(O.ana);else g.connect(O.ana);s.start(0,Math.random()*3);return{f,g,p};};
function kur(){ctx=new(window.AudioContext||window.webkitAudioContext)();O={ana:ctx.createGain(),ku:4,ad:0};O.ana.gain.value=0;O.ana.connect(ctx.destination);const n=ctx.sampleRate*6,gur=(k)=>{const b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let q=0;for(let i=0;i<n;i++){q=q*k+(Math.random()*2-1)*.05;d[i]=q*(.72+.28*Math.sin(i/n*6.283*5)*Math.sin(i/n*6.283*11));}for(let i=0;i<6000;i++){const w=i/6000;d[i]=d[i]*w+d[n-6000+i]*(1-w);}return b;};
 const a=gur(.985),b=gur(.9);O.gur=b;O.kal=kaynak(a,'bandpass',420,.5);O.kal2=kaynak(a,'bandpass',760,.9);O.ruz=kaynak(b,'lowpass',260,.6);}
S.ortam=ac=>{S.ortamAcik=ac;if(ac&&!ctx){try{kur();}catch(e){ctx=null;return;}}if(ctx&&ac&&ctx.state==='suspended')ctx.resume();if(O&&!ac)O.ana.gain.setTargetAtTime(0,ctx.currentTime,.2);};
const ayak=(v,p)=>{const s=ctx.createBufferSource();s.buffer=O.gur;s.playbackRate.value=.8+Math.random()*.4;const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=O.sert?900:480;f.Q.value=.8;const g=ctx.createGain(),t=ctx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+.13);s.connect(f).connect(g).connect(O.ana);s.start(t,Math.random()*4,.16);};
const kus=(p,v)=>{const t0=ctx.currentTime,n=2+Math.random()*4|0;for(let i=0;i<n;i++){const o=ctx.createOscillator(),g=ctx.createGain(),t=t0+i*(.09+Math.random()*.07),f=2300+Math.random()*1500;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(.72+Math.random()*.5),t+.07);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+.08);let u=g;o.connect(g);if(ctx.createStereoPanner){u=ctx.createStereoPanner();u.pan.value=p;g.connect(u);}u.connect(O.ana);o.start(t);o.stop(t+.1);}};
/* k: {yer, faz, hiz, yan (-1..1), yakin (0..1), gece} */
S.kare=(dt,k)=>{if(!O||!S.ortamAcik||ctx.state!=='running')return;const t=ctx.currentTime,L=(p,v,s=.6)=>p.setTargetAtTime(v,t,s);O.t=(O.t||0)-dt;O.sert=k.yer==='harem';if(O.t<0){O.t=.15;L(O.ana.gain,S.acik?(S.oynuyor?.28:1):0,S.oynuyor?.25:.9);const h=k.yer==='harem',m=(h?.22:.13)*(.35+.65*k.yakin);L(O.kal.g.gain,m);L(O.kal2.g.gain,m*.55);if(O.kal.p){L(O.kal.p.pan,k.yan*.7*(1-k.yakin*.5));L(O.kal2.p.pan,k.yan*.7);}L(O.ruz.g.gain,h?.05:.2+.08*Math.sin(t*.4));if(O.ruz.p)L(O.ruz.p.pan,Math.sin(t*.13)*.6);}
 const a=Math.floor(k.faz/Math.PI);if(a!==O.ad){O.ad=a;if(k.hiz>.4)ayak(Math.min(.5,.2+k.hiz*.05));}O.ku-=dt;if(O.ku<0){O.ku=3+Math.random()*9;if(!k.gece&&!S.oynuyor)kus(Math.random()*1.6-.8,.012+Math.random()*.02);}};
})();
