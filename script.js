// ====== EDIT THESE ======
const CONFIG={
  name:"Her Name",            // her name
  from:"Your Name",           // your name
  title:"pov: I wrote “I love you” 22,000 times in 117 languages…",
  caption:"Love has no language,<br>yet every language knows how to express it."
};
// ========================
(function(){
const PH=["I love you", "Te amo", "Je t’aime", "Ich liebe dich", "Ti amo", "Eu te amo", "Ik hou van je", "Jag älskar dig", "Jeg elsker deg", "Jeg elsker dig", "Rakastan sinua", "Kocham cię", "Miluji tě", "Ľúbim ťa", "Szeretlek", "Te iubesc", "Σ’ αγαπώ", "Я тебя люблю", "Я тебе кохаю", "Я цябе кахаю", "Обичам те", "Волим те", "Volim te", "Ljubim te", "Mīlu tevi", "Aš tave myliu", "Ma armastan sind", "Seni seviyorum", "أحبك", "אני אוהב אותך", "دوستت دارم", "مجھے تم سے محبت ہے", "मैं तुमसे प्यार करता हूँ", "আমি তোমাকে ভালোবাসি", "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", "હું તને પ્રેમ કરું છું", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "मी तुझ्यावर प्रेम करतो", "म तिमीलाई माया गर्छु", "මම ඔබට ආදරෙයි", "ฉันรักคุณ", "Tôi yêu bạn", "Aku cinta kamu", "Saya cintakan awak", "Mahal kita", "我爱你", "我愛你", "愛してる", "사랑해", "Би чамд хайртай", "Мен сені жақсы көремін", "Men seni sevaman", "Мен сени сүйөм", "Ek is lief vir jou", "Nakupenda", "Ngiyakuthanda", "Ndinokuda", "Ndiyakuthanda", "Ahụrụ m gị n’anya", "Mo nifẹ rẹ", "Ina son ka", "Ndagukunda", "እወድሻለሁ", "Waan ku jeclahay", "Tiako ianao", "Aloha au iā ʻoe", "Aroha ahau ki a koe", "Ou te alofa ia te oe", "ʻOku ou ʻofa ʻiate koe", "Au domoni iko", "Tá grá agam duit", "Rwy’n dy garu di", "Tha gaol agam ort", "Maite zaitut", "T’estimo", "Quérote", "Ég elska þig", "Të dua", "Inħobbok", "მიყვარხარ", "Ես քեզ սիրում եմ", "Səni sevirəm", "Те сакам", "Ech hunn dech gär", "Ik hâld fan dy", "Mi amas vin", "Amo te", "Mwen renmen w", "Munani", "Rohayhu", "Nimitztlazohtla", "איך האב דיך ליב", "Ez te hez dikim", "زه تا سره مینه کوم", "Ман туро дўст медорам", "Men seni söýýärin", "Мин сине яратам", "ကျွန်တော် မင်းကို ချစ်တယ်", "ខ្ញុំស្រលាញ់អ្នក", "ຂ້ອຍຮັກເຈົ້າ", "Kuv hlub koj", "Gihigugma tika", "Ay-ayaten ka", "Aku tresna karo kowe", "Abdi bogoh ka anjeun", "ମୁଁ ତୁମକୁ ଭଲ ପାଏ", "মই তোমাক ভাল পাওঁ", "مان توکي پيار ڪريان ٿو", "अहं त्वां प्रेम करोमि", "Ndimakukonda", "Maa ngi lay bëgg", "Nalingi yo", "Ke a go rata", "Ke a o rata"];
const N=22186,COLS=6,ROWS=Math.ceil(PH.length/COLS),CW=512,CH=128;
document.getElementById('lang').firstChild.nodeValue=PH.length;

// text atlas
const cv=document.createElement('canvas');cv.width=CW*COLS;cv.height=CH*ROWS;
const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.textAlign='center';cx.textBaseline='middle';
PH.forEach((t,i)=>{let s=84;const f=()=>cx.font='600 '+s+'px "Noto Sans","Segoe UI",system-ui,sans-serif';f();
  while(cx.measureText(t).width>CW-30&&s>20){s-=4;f();}
  cx.fillText(t,(i%COLS)*CW+CW/2,Math.floor(i/COLS)*CH+CH/2);});
const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;

// petal-by-petal rose (golden-angle phyllotaxis, tight bud in the middle, open ruffled outer petals)
const PI=Math.PI,GA=2.39996;
const A=new THREE.Vector3(),B=new THREE.Vector3(),P=new THREE.Vector3(),Ts=new THREE.Vector3(),Tw=new THREE.Vector3();
const X=new THREE.Vector3(),Y=new THREE.Vector3(),Z=new THREE.Vector3(),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),LD=new THREE.Vector3(.4,.8,.5).normalize();
const col=new THREE.Color();
const aF=new Float32Array(N*3),aS=new Float32Array(N*3),aQ=new Float32Array(N*4),aK=new Float32Array(N),aC=new Float32Array(N*3),aZ=new Float32Array(N),aT=new Float32Array(N);
let idx=0;
function put(i,p,xa,za,c,sz){
  aF.set([p.x,p.y,p.z],i*3);Y.crossVectors(za,xa).normalize();M.makeBasis(xa,Y,za);Q.setFromRotationMatrix(M);
  aQ.set([Q.x,Q.y,Q.z,Q.w],i*4);aC.set([c.r,c.g,c.b],i*3);aZ[i]=sz;
}
function emit(fn,s,w,h,sa,l,along){
  const e=.004;fn(s,w,P);fn(s+e,w,A);Ts.subVectors(A,P);fn(s,w+e,B);Tw.subVectors(B,P);
  if(Ts.lengthSq()<1e-12)Ts.set(0,1,0);if(Tw.lengthSq()<1e-12)Tw.set(1,0,0);
  Z.crossVectors(Tw,Ts).normalize();X.copy(along?Ts:Tw).normalize();
  if(Math.random()<.5)X.negate();
  const lit=.7+.55*Math.abs(Z.dot(LD));col.setHSL(h,sa,Math.min(.88,l*lit));
  put(idx++,P,X,Z,col,.7+Math.random()*.7);
}
function surf(par,s,w,o){
  const n=10;let r=par.r0,y=par.y0;
  for(let j=0;j<n;j++){const t=(j+.5)/n*s,tl=par.t0+par.cu*t*t;r+=par.L*s/n*Math.sin(tl);y+=par.L*s/n*Math.cos(tl);}
  r=Math.max(r,.02);const hw=par.pt?par.hw*Math.pow(Math.max(1-s,0),.6)+.03:par.hw*Math.pow(Math.sin(PI*(.15+.7*Math.min(s,1.1))),.6);
  const ph=par.a+w*hw,ru=par.ru*s*s;
  r+=ru*Math.sin(7*w+par.a*3)*.5;y+=ru*Math.cos(5*w+par.a)*.6+par.cp*w*w*s;
  return o.set(r*Math.cos(ph),y,r*Math.sin(ph));
}
const K=44,roseN=Math.floor(N*.8),pars=[],Wt=[];let sum=0;
for(let k=0;k<K;k++){const f=k/(K-1);
  pars.push({a:k*GA,L:.8+.7*f,t0:.1+.55*f,cu:-1.5+2.6*Math.pow(f,2.2),r0:.04+.22*f,y0:.12*(1-f),hw:1.3,ru:.08*f*f,cp:0,pt:0});
  const wt=Math.pow(.4+1.2*f,1.4);Wt.push(wt);sum+=wt;}
for(let k=0;k<K;k++){
  const f=k/(K-1),par=pars[k],fn=(s,w,o)=>surf(par,s,w,o);
  const c=k==K-1?roseN-idx:Math.round(roseN*Wt[k]/sum);
  for(let j=0;j<c&&idx<roseN;j++){const s=Math.pow(Math.random(),.8),w=Math.random()*2-1;
    // darker/saturated at the base, pale pink rim
    emit(fn,s,w,.965+.02*Math.random(),.8-.35*Math.pow(s,3),(.3+.38*Math.pow(s,1.3))*(.8+.2*f),false);}
}
// sepals under the bloom
const sepN=roseN+Math.floor(N*.03);
for(let j=0;idx<sepN;j++){const par={a:(j%5)*1.2566,L:.7,t0:.6,cu:.9,r0:.05,y0:-.05,hw:.3,ru:0,cp:0,pt:1};
  emit((s,w,o)=>surf(par,s,w,o),Math.random(),Math.random()*2-1,.38,.7,.3+.2*Math.random(),false);}
// stem
const stemP=(s,o)=>o.set(.3*s*Math.sin(s*2.4),-.05-s*3.4,.12*Math.sin(s*3));
const stemFn=(s,w,o)=>{stemP(Math.max(s,0),o);const r=.045*(1-.3*s),a=w*PI;o.x+=r*Math.cos(a);o.z+=r*Math.sin(a);return o;};
const stemN=sepN+Math.floor(N*.09);
while(idx<stemN)emit(stemFn,Math.random(),Math.random()*2-1,.38+.04*Math.random(),.7,.3+.2*Math.random(),true);
// leaves
const leaves=[[.3,1,1.1],[.5,-1,1.3],[.72,1,.9],[.62,-1,.8]];
let li=0;
while(idx<N){const [sp,side,len]=leaves[li++%4];const base=stemP(sp,new THREE.Vector3());
  const fn=(s,w,o)=>{const wd=.3*len*Math.pow(Math.sin(PI*Math.min(Math.max(s*.9+.08,0),1)),.8);
    return o.set(base.x+side*len*s,base.y+len*(.45*s-.55*s*s),base.z+w*wd*(.6+.4*(1-s)));};
  emit(fn,Math.random(),Math.random()*2-1,.37+.05*Math.random(),.75,.28+.22*Math.random(),true);}
for(let i=0;i<N;i++){aT[i]=i/N;aK[i]=Math.random()<.45?0:Math.floor(Math.random()*PH.length);aS.set([(Math.random()-.5)*14,(Math.random()-.5)*9,(Math.random()-.5)*4],i*3);}

const g=new THREE.InstancedBufferGeometry();
const q=new THREE.PlaneBufferGeometry(1,0.25);
g.index=q.index;g.attributes.position=q.attributes.position;g.attributes.uv=q.attributes.uv;
g.setAttribute('aF',new THREE.InstancedBufferAttribute(aF,3));
g.setAttribute('aS',new THREE.InstancedBufferAttribute(aS,3));
g.setAttribute('aQ',new THREE.InstancedBufferAttribute(aQ,4));
g.setAttribute('aK',new THREE.InstancedBufferAttribute(aK,1));
g.setAttribute('aC',new THREE.InstancedBufferAttribute(aC,3));
g.setAttribute('aZ',new THREE.InstancedBufferAttribute(aZ,1));
g.setAttribute('aT',new THREE.InstancedBufferAttribute(aT,1));
g.instanceCount=N;

const mat=new THREE.ShaderMaterial({
  uniforms:{uTex:{value:tex},uP:{value:0},uBase:{value:0.06}},
  transparent:false,depthWrite:true,blending:THREE.NormalBlending,side:THREE.DoubleSide,
  vertexShader:`
  attribute vec3 aF;attribute vec3 aS;attribute vec4 aQ;attribute float aK;attribute vec3 aC;attribute float aZ;attribute float aT;
  uniform float uP,uBase;varying vec2 vUv;varying vec3 vC;varying float vA;
  const vec2 G=vec2(${COLS}.,${ROWS}.);
  void main(){
    float k=clamp((uP-aT*0.75)/0.25,0.,1.);k=k*k*(3.-2.*k);
    vec3 v=position*aZ*uBase*7.;
    v=v+2.*cross(aQ.xyz,cross(aQ.xyz,v)+aQ.w*v);
    vec3 p=mix(aS,aF,k);
    // scattered text stays screen-aligned, settles onto the surface
    vec3 flat_=position*aZ*uBase*7.;
    v=mix(flat_,v,k);
    float c=floor(mod(aK,G.x)),r=floor(aK/G.x);
    vUv=(vec2(c,G.y-1.-r)+uv)/G;vC=aC;vA=mix(.55,1.,k)*step(.001,uP);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p+v,1.);}`,
  fragmentShader:`
  uniform sampler2D uTex;varying vec2 vUv;varying vec3 vC;varying float vA;
  void main(){float a=texture2D(uTex,vUv).a;if(a<.45)discard;gl_FragColor=vec4(vC*1.1,1.);}`
});
const mesh=new THREE.Mesh(g,mat);mesh.frustumCulled=false;

const scene=new THREE.Scene();const grp=new THREE.Group();grp.add(mesh);scene.add(grp);
const cam=new THREE.PerspectiveCamera(45,1,0.05,60);
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setClearColor(0x000000);
document.body.prepend(R.domElement);
function rs(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();}
addEventListener('resize',rs);rs();

document.getElementById('ttl').textContent=CONFIG.title;document.getElementById('cap').innerHTML=CONFIG.caption;
const cnt=document.getElementById('cnt').firstChild,cap=document.getElementById('cap'),ttl=document.getElementById('ttl');
const ease=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t);};
const LOOP=30;let t0=performance.now();
R.setAnimationLoop(()=>{
  const t=((performance.now()-t0)/1000)%LOOP;
  const p=ease(0,9,t)*1.0;mat.uniforms.uP.value=p;
  cnt.nodeValue=Math.floor(p*N).toLocaleString('en-US');
  // camera: wide -> push into petals -> pull back to full flower
  const portrait=cam.aspect<1,base=portrait?8.2:6.2;
  const zoom=ease(9,15,t)-ease(20,26,t);
  const dist=base-zoom*(base-1.9),ly=-1.0*(1-zoom)+.7*zoom;
  cam.position.set(0,ly+.9*(1-zoom),dist);cam.lookAt(0,ly,0);
  grp.rotation.y=t*0.35;grp.rotation.x=0.3*(1-zoom*0.4);
  ttl.style.opacity=t<22?1:0;cap.style.opacity=t>23.5?1:0;
  R.render(scene,cam);
});
})();
