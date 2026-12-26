/* Realistic living scenes for MyPath labs: RealLife.open(box, scene, options) -> Promise(handle) or rejects (the lab then keeps its drawing).
   One "living tissue" shader does the look: soft moving surface, light passing through, wet shine, glowing edge, depth haze.
   Original code, Saurabh Eduverse, 2026-12-26. Uses the three.js r128 copy that the games already use. */
window.RealLife=(function(){
let T,lib,cur;const SRC='../../games/vendor/three-r128/three.min.js',PI=Math.PI,TAU=PI*2;
const load=()=>window.THREE?Promise.resolve():lib||(lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src=SRC;s.onload=ok;s.onerror=()=>{lib=null;s.remove();no()};document.head.append(s)}));
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,R=(a,b)=>a+(b-a)*rnd(),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k*k*(3-2*k);
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/* the living surface */
const VS=NOISE+`uniform float t,amp,freq,wave,k;varying vec3 vN,vV,vP,vG;varying mat3 vM;
#ifdef MORPH
attribute vec3 p1,n1,p2,n2;
#endif
float d(vec3 p){return (ns(p*freq+vec3(0,t*.25,t*.1))-.5)*amp;}
void main(){vec3 p=position,n=normal;
#ifdef MORPH
float a=max(k,0.),b=max(-k,0.);p=mix(mix(p,p1,a),p2,b);n=normalize(mix(mix(n,n1,a),n2,b));
#endif
vP=p;if(amp>0.){vec3 u=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),v=cross(n,u);float e=.06,o=d(p),x=d(p+u*e)-o,y=d(p+v*e)-o;p+=n*o;n=normalize(n-(u*x+v*y)/e);}
if(wave>0.)p.y+=sin(p.x*5.-t*7.)*.16*smoothstep(0.,.5,p.x)*wave;
mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec4 w=m*vec4(p,1.);vG=w.xyz;w=viewMatrix*w;vV=w.xyz;vM=mat3(viewMatrix)*mat3(m);vN=normalize(vM*n);gl_Position=projectionMatrix*w;}`;
const FS=NOISE+`uniform float t,bump,bf,shine,a0,a1,hi,dim,holes,far,sss,mot;uniform vec3 col,deep,haze;uniform vec4 cut;uniform vec3 oc[4];uniform float on,me;varying vec3 vN,vV,vP,vG;varying mat3 vM;
void main(){if(dot(vG,cut.xyz)>cut.w)discard;
if(holes>0.&&ns(vP*5.+9.)<holes)discard;
if(on>0.){float s=distance(vG,oc[int(me)]);for(int i=0;i<4;i++){if(float(i)<me&&distance(vG,oc[i])<=s+.0006)discard;if(float(i)>me&&distance(vG,oc[i])<s-.0006)discard;}}
vec3 n=normalize(vN),v=normalize(-vV);if(!gl_FrontFacing)n=-n;float q=ns(vP*bf)+.5*ns(vP*bf*2.3);
if(bump>0.){vec3 b=vP*bf*1.25+3.;float e=.22,o=ns(b);vec3 g=vM*vec3(ns(b+vec3(e,0,0))-o,ns(b+vec3(0,e,0))-o,ns(b+vec3(0,0,e))-o)/e;g/=max(length(vM[0]),.001);n=normalize(n-(g-n*dot(g,n))*bump*8.);}
vec3 L=normalize(vec3(-.45,.75,.62)),L2=normalize(vec3(.8,-.25,.3));float nv=clamp(dot(n,v),0.,1.),f=pow(1.-nv,2.6),dl=clamp((dot(n,L)+.45)/1.45,0.,1.);dl*=dl;
vec3 base=mix(mix(deep,col,.82),mix(deep,col,smoothstep(.3,1.05,q)),mot);vec3 c=mix(deep*.35,base,dl)+base*clamp(dot(n,L2),0.,1.)*.16*vec3(.6,.85,1.2);
c+=col*sss*pow(clamp(dot(v,-normalize(L-n*.4))*.5+.5,0.,1.),2.)*.7;c+=mix(col,vec3(.75,.93,1.),.55)*f*.75;
vec3 hv=normalize(L+v);float s=clamp(dot(n,hv),0.,1.);c+=vec3(1.,.97,.9)*(pow(s,70.)*shine+pow(s,14.)*shine*.16);
if(!gl_FrontFacing)c*=.62;c+=col*hi*(.35+.25*sin(t*5.))+vec3(1)*hi*f*.8;c*=1.-dim*.55;
float z=clamp((-vV.z-far)/3.4,0.,1.);c=mix(c,haze,z*z*.8);c=c/(c+.82)*1.7;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.22);gl_FragColor=vec4(pow(c,vec3(.92)),mix(a0,a1,f));}`;
const v3=h=>{const c=new T.Color(h);return new T.Vector3(c.r,c.g,c.b)};
let W; // the open scene: {time, mats, haze, far}
function flesh(col,deep,o){o=o||{};const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:o.side===1?T.FrontSide:T.DoubleSide,transparent:o.a0!=null,depthWrite:o.a0==null||!!o.dw,defines:o.morph?{MORPH:1}:{},extensions:{derivatives:true},uniforms:{t:W.time,amp:{value:o.amp||0},freq:{value:o.freq||2},wave:{value:o.wave||0},k:o.k||{value:0},bump:{value:o.bump==null?.05:o.bump},bf:{value:o.bf||7},shine:{value:o.shine==null?.55:o.shine},a0:{value:o.a0==null?1:o.a0},a1:{value:o.a1==null?1:o.a1},hi:{value:0},dim:{value:0},holes:{value:o.holes||0},far:W.far,sss:{value:o.sss==null?.35:o.sss},mot:{value:o.mot==null?.75:o.mot},col:{value:v3(col)},deep:{value:v3(deep)},haze:W.haze,cut:{value:o.cut||new T.Vector4(0,0,0,1)},oc:o.oc||{value:[0,0,0,0].map(()=>new T.Vector3())},on:{value:o.oc?1:0},me:{value:o.me||0}}});W.mats.push(m);return m}
const add=(g,geo,m,x,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);if(p)o.userData.p=p;g.add(o);return o};
const many=(g,geo,m,list,p)=>{const o=new T.InstancedMesh(geo,m,list.length),d=new T.Object3D();list.forEach((a,i)=>{d.position.set(a[0],a[1],a[2]);d.scale.setScalar(a[3]||1);if(a[4])d.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),a[4]);else d.rotation.set(0,0,0);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.frustumCulled=false;if(p)o.userData.p=p;g.add(o);return o};
/* shapes: a ball, or (n>2) a box with soft corners */
function blob(a,b,c,n,s){const g=new T.SphereGeometry(1,s||96,Math.round((s||96)*.66)),p=g.attributes.position;n=n||2;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.pow(Math.pow(Math.abs(x),n)+Math.pow(Math.abs(y),n)+Math.pow(Math.abs(z),n),-1/n);p.setXYZ(i,x*k*a,y*k*b,z*k*c)}g.computeVertexNormals();return seam(g,s||96)}
function seam(g,s){const n=g.attributes.normal,h=Math.round(s*.66);for(let j=0;j<=h;j++){const a=j*(s+1),b=a+s,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}return g}
const tube=(pts,r,closed,seg)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed),seg||pts.length*6,r,8,!!closed);
/* the cut edge of a shell: the rim where the surface meets the plane z = h */
function rim(a,b,c,n,h,r){const k=Math.pow(Math.max(0,1-Math.pow(Math.abs(h)/c,n)),1/n),P=[];for(let i=0;i<72;i++){const t=i/72*TAU,x=Math.cos(t),y=Math.sin(t),m=Math.pow(Math.pow(Math.abs(x),n)+Math.pow(Math.abs(y),n),-1/n);P.push([x*m*a*k,y*m*b*k,h])}return tube(P,r,true,200)}
const bowl=(g,a,b,c,n,h,col,deep,o,p,edge)=>{add(g,blob(a,b,c,n),flesh(col,deep,Object.assign({cut:new T.Vector4(0,0,1,h)},o)),0,0,0,p);if(edge)add(g,rim(a,b,c,n,h,edge),flesh(col,deep,{bump:.09,bf:16,shine:.7}),0,0,0,p)};
const local=(o,x,y,z,h)=>{o.updateMatrixWorld(true);const n=new T.Vector3(x,y,z).transformDirection(o.matrixWorld),q=new T.Vector3(0,0,0).applyMatrix4(o.matrixWorld);return new T.Vector4(n.x,n.y,n.z,n.dot(q)+h)};
const cuts=[];/* organelles that are cut open keep their cut while the cell turns */
function mito(g,x,y,z,s,r){const o=new T.Group();o.position.set(x,y,z);o.rotation.set(.15,.1,r);o.scale.setScalar(s);g.add(o);const cv=new T.Vector4(0,0,0,1);cuts.push([o,cv,0,.25,1,.05*s]);
 const bend=ge=>{const p=ge.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.16*p.getX(i)*p.getX(i));ge.computeVertexNormals();return seam(ge,48)};
 add(o,bend(blob(.62,.27,.27,2.6,48)),flesh(0xff8a4a,0xa3290f,{cut:cv,amp:.035,freq:5,bump:.05,bf:12}),0,0,0,'mit');add(o,bend(blob(.57,.225,.225,2.6,48)),flesh(0xffc07a,0xb8451a,{cut:cv,bump:.06,bf:14}),0,0,0,'mit');
 const f=flesh(0xffb060,0xc4501c,{amp:.05,freq:7,bump:.05,bf:15}),P=blob(.028,.17,.17,2.4,20);for(let i=0;i<9;i++){const u=-.45+i*.1125,q=add(o,P,f,u,.16*u*u+(i%2?.05:-.05),-.03,'mit');q.scale.y=Math.sqrt(1-Math.pow(u/.6,2))*.95;q.rotation.z=.35*u}return o}
function chloro(g,x,y,z,s,r){const o=new T.Group();o.position.set(x,y,z);o.rotation.set(.1,.1,r);o.scale.setScalar(s);g.add(o);const cv=new T.Vector4(0,0,0,1);cuts.push([o,cv,0,.35,1,.06*s]);
 add(o,blob(.6,.3,.3,2.3,48),flesh(0x86d64a,0x1d6a1c,{cut:cv,amp:.03,freq:4,bump:.04,bf:10}),0,0,0,'chl');add(o,blob(.555,.26,.26,2.3,40),flesh(0x4a9a2c,0x123f12,{cut:cv,bump:.04}),0,0,0,'chl');
 const d=new T.CylinderGeometry(.075,.075,.026,18),L=[];[-.38,-.19,0,.19,.38].forEach((u,i)=>{const n=i%4?5:3;for(let k=0;k<n;k++)L.push([u,(k-(n-1)/2)*.042+(i%2?.03:-.02),.0])});many(o,d,flesh(0x6ee03c,0x0f5a18,{bump:.03,shine:.9}),L,'chl');const th=flesh(0x58b838,0x15561a,{});[-.06,.05].forEach(h=>add(o,blob(.44,.008,.1,2,20),th,0,h,-.02,'chl'));return o}
function golgi(g,x,y,z,s,r){const o=new T.Group();o.position.set(x,y,z);o.rotation.set(.3,.1,r);o.scale.setScalar(s);g.add(o);for(let i=0;i<6;i++){const w=.62-.05*Math.abs(i-2),ge=blob(w,.036,.3,2.2,56),p=ge.attributes.position;for(let k=0;k<p.count;k++){const a=p.getX(k)/w,e=Math.pow(Math.abs(a),6);p.setY(k,p.getY(k)*(1+1.3*e)+.32*a*a*w)}ge.computeVertexNormals();seam(ge,56);add(o,ge,flesh(0xff86b0,0xa02458,{amp:.03,freq:5,bump:.03,bf:8,mot:.4}),0,i*.135-.36,0,'gol')}
 const L=[];for(let i=0;i<16;i++)L.push([R(-.8,.8),R(.35,.62)*(i%3?1:-1),R(-.25,.3),R(.6,1.3)]);many(o,new T.SphereGeometry(.05,16,12),flesh(0xffa3c2,0x8e1d4c,{}),L,'gol');return o}
function nucleus(g,x,y,z,r){const o=new T.Group();o.position.set(x,y,z);g.add(o);const cv=new T.Vector4(0,0,0,1);cuts.push([o,cv,.45,.42,.79,r*.42]);
 add(o,new T.SphereGeometry(r,80,56),flesh(0xa87be0,0x3c1a78,{cut:cv,amp:.03,freq:3,bump:.05,bf:9}),0,0,0,'nuc');add(o,new T.SphereGeometry(r*.94,64,44),flesh(0x7a4fc0,0x2a1058,{cut:cv,bump:.05}),0,0,0,'nuc');
 const L=[];for(let i=0;i<130;i++){const a=i*2.39996,h=1-2*(i+.5)/130,q=Math.sqrt(1-h*h),n=new T.Vector3(q*Math.cos(a),h,q*Math.sin(a));L.push([n.x*r*1.004,n.y*r*1.004,n.z*r*1.004,1,n])}many(o,new T.TorusGeometry(r*.042,r*.016,8,14),flesh(0xe0c4ff,0x4a2390,{cut:cv}),L,'nuc');
 for(let s=0;s<5;s++){const P=[];for(let i=0;i<26;i++){const a=R(0,TAU),h=R(-1,1),q=Math.sqrt(1-h*h),d=r*R(.45,.86);P.push([d*q*Math.cos(a),d*h,d*q*Math.sin(a)])}add(o,tube(P,r*.02,true,260),flesh(0xd59cff,0x5a2a9c,{cut:cv,bump:.06,bf:26}),0,0,0,'nuc')}
 add(o,new T.SphereGeometry(r*.33,40,28),flesh(0xff86c8,0x6a1450,{amp:.07,freq:5,bump:.12,bf:12}),r*.12,r*.1,r*.08,'nol');return o}
function rough(g,x,y,z,r,a,b){const o=new T.Group();o.position.set(x,y,z);g.add(o);const D=[];for(let i=0;i<4;i++){const q=r*(1.2+i*.16),s=new T.SphereGeometry(q,72,40,a,b,.75,1.5);add(o,s,flesh(0x6fa8ff,0x1c3f9a,{amp:.17,freq:3.2,bump:.04,bf:9,holes:.3}),0,0,0,'er');for(let k=0;k<70;k++){const u=a+b*rnd(),v=.8+1.4*rnd();D.push([-(q+.03)*Math.cos(u)*Math.sin(v),(q+.03)*Math.cos(v),(q+.03)*Math.sin(u)*Math.sin(v),R(.8,1.2)])}}many(o,new T.SphereGeometry(.026,10,8),flesh(0xffe08a,0x9c6410,{bump:0}),D,'er');return o}
function smooth(g,x,y,z,s){const o=new T.Group();o.position.set(x,y,z);o.scale.setScalar(s);g.add(o);const m=flesh(0x7fe0e8,0x13607a,{amp:.03,freq:6});for(let i=0;i<6;i++){const P=[];let p=[R(-.3,.3),R(-.3,.3),R(-.15,.15)];for(let k=0;k<8;k++){P.push(p.slice());p=[p[0]+R(-.28,.28),p[1]+R(-.24,.24),R(-.16,.16)]}add(o,tube(P,.045,i%2,90),m,0,0,0,'ser')}return o}
function lyso(g,x,y,z,r){const o=new T.Group();o.position.set(x,y,z);g.add(o);const L=[];for(let i=0;i<14;i++)L.push([R(-.5,.5)*r,R(-.5,.5)*r,R(-.5,.5)*r,R(.6,1.4)]);many(o,new T.SphereGeometry(r*.15,12,10),flesh(0xc6f26a,0x3f6a12,{}),L,'lys');add(o,new T.SphereGeometry(r,36,26),flesh(0x7fe6b4,0x127a5c,{a0:.42,a1:.95,amp:.04,freq:5,side:1}),0,0,0,'lys');return o}
const dust=(g,n,f,s,col,p)=>many(g,new T.SphereGeometry(s,8,6),flesh(col||0xffdf8c,0x8a5a14,{bump:0}),Array.from({length:n},f),p);
const threads=(g,n,f)=>{const m=flesh(0x9fc6c8,0x2a5a66,{a0:.22,a1:.5,bump:0});for(let i=0;i<n;i++)add(g,tube(f(),.009,false,24),m)};

const CELLS={
animal(g){const a=2.25,b=1.72,c=1.35,h=.3;bowl(g,a,b,c,2.15,h,0xffb27a,0x9a3f3a,{amp:.05,freq:2,bump:.07,bf:20},'mem',.055);add(g,blob(a*.965,b*.955,c*.955,2.15),flesh(0xc05a62,0x4d1830,{cut:new T.Vector4(0,0,1,h-.02),bump:.09,bf:5,shine:.2,sss:.1}),0,0,0,'cyt');
 const S=[];S.push(nucleus(g,-.42,.18,-.12,.74));rough(g,-.42,.18,-.12,.74,PI*.82,PI*.95);[[-1.45,-.72,.05,.62,.5],[1.42,.82,-.05,.66,-.45],[.25,-1.2,.1,.6,.08],[-1.35,.98,-.25,.5,-.7],[1.75,-.1,-.2,.45,1.3]].forEach(q=>S.push(mito(g,...q)));S.push(golgi(g,1.02,-.55,.05,.8,.25));smooth(g,.82,.75,-.1,.95);[[-.7,-1.12,.12,.15],[1.6,-.75,.0,.13],[.3,1.28,-.1,.14],[-1.78,.12,.0,.12]].forEach(q=>S.push(lyso(g,...q)));
 const v=add(g,new T.SphereGeometry(.17,30,22),flesh(0x9fdcff,0x2a6fa8,{a0:.4,a1:.95,side:1}),.68,-1.12,.12,'vac');S.push(v);const cen=new T.Group();cen.position.set(.52,.12,.18);g.add(cen);const cy=new T.CylinderGeometry(.018,.018,.24,8),cm=flesh(0xf4f0c0,0x8a7a30,{});for(let s=0;s<2;s++){const q=new T.Group();if(s){q.rotation.z=PI/2;q.position.set(.2,-.02,.02)}for(let i=0;i<9;i++)add(q,cy,cm,.065*Math.cos(i*TAU/9),0,.065*Math.sin(i*TAU/9),'cen');cen.add(q)}S.push(cen);
 dust(g,240,()=>{const t=R(0,TAU),q=Math.sqrt(rnd())*.88;return[a*q*Math.cos(t),b*q*Math.sin(t),R(-.55,.12)*(1-q*.4),R(.7,1.2)]},.02,0,'rib');threads(g,16,()=>{const t=R(0,TAU),u=t+R(1.6,3.4);return[[a*.88*Math.cos(t),b*.88*Math.sin(t),-.35],[R(-.8,.8),R(-.6,.6),-.6],[a*.88*Math.cos(u),b*.88*Math.sin(u),-.3]]});return S},
plant(g){const a=2.3,b=1.72,c=1.2,h=.32,n=5;bowl(g,a,b,c,n,h,0xa9d860,0x3c6a1c,{bump:.14,bf:16,shine:.25},'wall',.1);bowl(g,a*.94,b*.92,c*.92,n,h-.01,0xffd27a,0xa05a1c,{bump:.05,bf:20},'mem',.035);add(g,blob(a*.92,b*.9,c*.9,n),flesh(0x5f9a48,0x17361c,{cut:new T.Vector4(0,0,1,h-.03),bump:.09,bf:5,shine:.15,sss:.1}),0,0,0,'cyt');
 const S=[];const v=add(g,blob(.92,1.18,.72,2.7),flesh(0x9fdcff,0x2f78b4,{a0:.5,a1:.96,amp:.05,freq:1.6,bump:.015,shine:1.1,side:1}),.86,-.08,-.12,'vac');S.push(nucleus(g,-1.22,.6,-.05,.56));rough(g,-1.22,.6,-.05,.56,PI*.75,PI*1.0);[[-1.3,-1.18,.05,.62,.06],[-.32,-1.22,.05,.55,-.12],[.9,1.36,.1,.55,.02],[-.18,1.28,0,.52,.15],[2.0,.5,.0,.46,1.5]].forEach(q=>S.push(chloro(g,...q)));[[-1.75,-.6,.05,.5,1.2],[-.3,.62,.05,.46,.5],[1.98,-.75,0,.4,1.45]].forEach(q=>S.push(mito(g,...q)));S.push(golgi(g,-.68,-.62,.08,.6,.3));smooth(g,-.35,.05,-.05,.6);
 dust(g,190,()=>[R(-2,2),R(-1.45,1.45),R(-.6,.1),R(.7,1.2)],.019,0,'rib');S.push(v);return S},
bacteria(g){const a=1.75,b=.86,c=.86,h=.2,n=3;bowl(g,a,b,c,n,h,0x7fd08a,0x1f5a3c,{amp:.04,freq:3,bump:.12,bf:14},'wall',.075);bowl(g,a*.93,b*.88,c*.88,n,h-.01,0xffcf7a,0xa05a1c,{bump:.05,bf:20},'mem',.035);add(g,blob(a*.9,b*.85,c*.85,n),flesh(0x4a8a78,0x123a36,{cut:new T.Vector4(0,0,1,h-.03),bump:.08,bf:6,shine:.15,sss:.1}),0,0,0,'cyt');
 const P=[];for(let i=0;i<70;i++){const u=i/70*TAU;P.push([Math.cos(u)*.62+.3*Math.sin(u*9)+R(-.09,.09),Math.sin(u)*.18+.2*Math.cos(u*11)+R(-.05,.05),.14*Math.sin(u*7)-.1])}const d=add(g,tube(P,.028,true,700),flesh(0xe79bff,0x6a1f9c,{bump:.06,bf:30}),0,0,0,'nd');
 dust(g,330,()=>{const t=R(0,TAU),q=Math.sqrt(rnd())*.8;return[a*q*Math.cos(t),b*q*Math.sin(t),R(-.5,.05)*(1-q*.5),R(.8,1.3)]},.026,0,'rib');
 const F=new T.CylinderGeometry(.035,.02,1.5,10,60);F.rotateZ(-PI/2);F.translate(.75,0,0);[[1.68,.12,-.05,.1],[1.62,-.28,-.2,-.25]].forEach(([x,y,z,r])=>{const o=add(g,F,flesh(0xd8f0a8,0x5a7a2c,{wave:1}),x,y,z,'fla');o.rotation.z=r});
 const H=new T.CylinderGeometry(.007,.004,.3,5);H.rotateX(PI/2);H.translate(0,0,.15);many(g,H,flesh(0xbfe8b0,0x3a6a4a,{a0:.7,a1:.9}),Array.from({length:150},()=>{const t=R(0,TAU),u=R(-.92,.92),q=Math.pow(1-Math.pow(Math.abs(u),n),1/n),m=new T.Vector3(u*.5,Math.cos(t),-Math.abs(Math.sin(t))*.9).normalize();return[u*a,q*b*Math.cos(t),-q*c*Math.abs(Math.sin(t)),1,m]}));return[d]}};

/* ---- scenes ---- */
const SC={
cell(g,o){cuts.length=0;const parts=CELLS[o.kind](g),B=parts.map(p=>[p,p.position.clone(),p.rotation.clone(),R(0,9)]);return{cam:[0,.35,o.kind==='bacteria'?5.6:6.3],haze:0x0a2430,far:5.4,turn:.6,cuts:cuts.slice(),tick(t){B.forEach(([p,q,r,s])=>{p.position.set(q.x+.025*Math.sin(t*.6+s),q.y+.025*Math.cos(t*.5+s*2),q.z);p.rotation.z=r.z+.04*Math.sin(t*.45+s)})},
 light(p){W.mats.forEach(m=>{m.uniforms.hi.value=0;m.uniforms.dim.value=p?1:0});if(p)g.traverse(x=>{if(x.userData.p===p&&x.material.uniforms){x.material.uniforms.hi.value=1;x.material.uniforms.dim.value=0}})}}},
/* red blood cells: a flat dimpled disc, a swollen ball, or a shrunken spiky ball */
blood(g){const s=new T.SphereGeometry(1,72,48),N=s.attributes.position.count,sp=[];for(let i=0;i<30;i++){const a=i*2.39996,y=1-2*(i+.5)/30,q=Math.sqrt(1-y*y);sp.push(new T.Vector3(q*Math.cos(a),y,q*Math.sin(a)))}
 const make=f=>{const x=new T.SphereGeometry(1,72,48),p=x.attributes.position,v=new T.Vector3();for(let i=0;i<N;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}x.computeVertexNormals();return seam(x,72)};
 const disc=make(v=>{const r=Math.min(1,Math.hypot(v.x,v.z)),q=r*r,e=Math.sign(v.y)*Math.sqrt(Math.max(0,1-q))*(.115+1.0*q-.56*q*q);v.y=e}),ball=make(v=>v.multiplyScalar(.93).setY(v.y*.9)),spk=make(v=>{let m=0;sp.forEach(q=>{m=Math.max(m,Math.exp(-(1-v.dot(q))*42))});v.multiplyScalar(.56+.2*m);v.y*=.86});
 disc.setAttribute('p1',ball.attributes.position);disc.setAttribute('n1',ball.attributes.normal);disc.setAttribute('p2',spk.attributes.position);disc.setAttribute('n2',spk.attributes.normal);
 const k={value:0},m=flesh(0xf0433a,0x7c0a12,{morph:1,k,bump:.016,bf:7,shine:.75,sss:.5,mot:.22}),B=[];[[0,0,0,1.18],[-2.5,1.2,-1.6,1],[2.5,-.9,-1.5,1],[2.3,1.5,-2.8,1],[-2.2,-1.5,-2.2,1],[.3,2.1,-3.2,1],[-3.8,-.1,-3.6,1],[4,.4,-4,1],[.5,-2.4,-3.4,1],[-1.2,.6,-5,1],[1.6,.2,-5.2,1]].forEach(([x,y,z,q],i)=>{const o=add(g,disc,m,x,y,z);o.scale.setScalar(q);o.rotation.set(i?R(-1,1):.95,0,i?R(-1,1):-.32);B.push([o,o.rotation.x,o.rotation.z,y,i])});
 /* water drops go in or out of the front cell */
 const wm=flesh(0xb8ecff,0x3a9ad0,{a0:.75,a1:1,shine:1.2,bump:0}),D=[];for(let i=0;i<46;i++){const a=i*2.39996,y=1-2*(i+.5)/46,q=Math.sqrt(1-y*y),o=add(g,D.length?D[0][0].geometry:new T.SphereGeometry(.045,12,10),wm);D.push([o,new T.Vector3(q*Math.cos(a),y,Math.abs(q*Math.sin(a))*.9+.15).normalize(),rnd()])}
 const salt=flesh(0xffffff,0x9fb4c8,{shine:1,bump:0}),X=[];for(let i=0;i<70;i++){const o=add(g,X.length?X[0][0].geometry:new T.BoxGeometry(.06,.06,.06),salt,R(-3.2,3.2),R(-2.1,2.1),R(-1.4,1));if(Math.hypot(o.position.x,o.position.y)<1.35)o.position.x+=2.2;o.rotation.set(R(0,3),R(0,3),0);X.push([o,rnd()])}
 let goal=0,dir=0,n=0;return{cam:[0,.1,5.2],haze:0x2a0a10,far:5,turn:.5,tick(t,dt,still){k.value=still?goal:mix(k.value,goal,1-Math.exp(-dt*1.3));B.forEach(([o,x,z,y,i])=>{o.rotation.x=x+.1*Math.sin(t*.35+i);o.rotation.z=z+.08*Math.cos(t*.3+i);o.position.y=y+.07*Math.sin(t*.5+i*2)});D.forEach(([o,v,s],i)=>{o.visible=!!dir;if(!dir)return;let u=(t*.42+s)%1;const inn=dir===2?i%2:dir>0;const r=inn?mix(2.05,.75,u):mix(.75,2.05,u);o.position.copy(v).multiplyScalar(r);o.scale.setScalar(Math.sin(u*PI)*1.15+.01)});X.forEach(([o,s],i)=>{o.visible=i<n;o.position.y+=Math.sin(t*.6+s*9)*.0009;o.rotation.y+=.004})},
 set(q){n={weak:2,same:18,strong:70}[q]||0;goal=0;dir=0;k.value=0},run(q){goal={weak:1,same:0,strong:-1}[q];dir={weak:1,same:2,strong:-1}[q]}}},
/* a cell dividing: four soft bodies that share one skin until they part */
divide(g,o){const oc={value:[0,0,0,0].map(()=>new T.Vector3())},bod=[],nuc=[],ch=[],A=[0xff5a4e,0xff5a4e,0x4aa2ff,0x4aa2ff],Dk=[0x7a0f14,0x7a0f14,0x0c2f7c,0x0c2f7c],S=new T.SphereGeometry(1,72,52);
 for(let i=0;i<4;i++){bod.push(add(g,S,flesh(0x8fe0d8,0x14707c,{a0:.1,a1:.95,amp:.05,freq:2.2,bump:.04,bf:9,shine:.7,side:1,oc,me:i})));nuc.push(add(g,S,flesh(0xb79bff,0x4a2ca0,{a0:.07,a1:.6,side:1,oc,me:i})));const c=new T.Group(),m=flesh(A[i],Dk[i],{amp:.05,freq:13,bump:.09,bf:22,shine:.5});add(c,tube([[0,-.33,0],[.035,-.17,0],[0,0,0],[.03,.17,0],[0,.33,0]],.074,false,50),m);[-.33,.33].forEach(y=>add(c,new T.SphereGeometry(.074,18,14),m,0,y,0));g.add(c);ch.push(c)}
 const fm=flesh(0x9dff9a,0x2f9a4a,{a0:.55,a1:.8,bump:0}),cyl=new T.CylinderGeometry(.009,.009,1,6),fib=Array.from({length:26},()=>add(g,cyl,fm)),pol=[0,1].map(()=>add(g,new T.SphereGeometry(.06,16,12),flesh(0xf6ffb0,0x8a9a30,{})));
 const gr=dust(g,70,()=>{const a=R(0,TAU),h=R(-1,1),q=Math.sqrt(1-h*h),d=R(.6,.9);return[d*q*Math.cos(a),d*h,d*q*Math.sin(a)*.8,R(.6,1.3)]},.016,0xcfeee8);
 /* body: 4 centres and radii · threads: x,y,turn,shown · spindle 0-1 · nucleus 0-1 */
 const J=(x,r)=>[[x[0],0,r],[x[1],0,r],[x[2],0,r],[x[3],0,r]],X0=[[-.28,0,.12,1],[-.28,0,.12,0],[.28,0,-.12,1],[.28,0,-.12,0]],X1=[[-.32,0,.45,1],[-.32,0,-.45,1],[.32,0,.45,1],[.32,0,-.45,1]],O=[0,0,0,0];
 const F={mitosis:[[J(O,1.15),X0,0,1],[J(O,1.15),X1,0,.75],[J(O,1.2),[[0,.42,.45,1],[0,.42,-.45,1],[0,-.42,.45,1],[0,-.42,-.45,1]],1,0],[J([-.42,-.42,.42,.42],1.08),[[-.92,.34,.5,1],[.92,.34,-.5,1],[-.92,-.34,-.5,1],[.92,-.34,.5,1]],1,0],[J([-1.05,-1.05,1.05,1.05],.92),[[-1.25,0,.1,1],[.85,0,.1,1],[-.85,0,-.1,1],[1.25,0,-.1,1]],0,1]],
 meiosis:[[J(O,1.15),X0,0,1],[J(O,1.15),X1,0,.75],[J(O,1.2),[[-.19,0,.45,1],[-.19,0,-.45,1],[.19,0,.45,1],[.19,0,-.45,1]],1,0],[J([-1.05,-1.05,1.05,1.05],.92),[[-1.05,0,.45,1],[-1.05,0,-.45,1],[1.05,0,.45,1],[1.05,0,-.45,1]],0,.5],[J([-1.62,-.54,.54,1.62],.5),[[-1.62,0,.1,1],[-.54,0,-.1,1],[.54,0,.1,1],[1.62,0,-.1,1]],0,1]]};
 let f=F[o.kind][0],c=f.map(x=>Array.isArray(x)?x.map(y=>y.slice()):x);const up=new T.Vector3(0,1,0),d=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),q=new T.Vector3(),link=(m,p,r)=>{d.subVectors(r,p);const l=d.length();m.position.addVectors(p,r).multiplyScalar(.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(up,d.normalize())};
 return{cam:[0,.25,4.9],haze:0x061c26,far:4.6,turn:.45,tick(t,dt,still){const e=still?1:1-Math.exp(-dt*2.1);for(const i of[0,1])c[i].forEach((x,j)=>x.forEach((_,k)=>x[k]=mix(x[k],f[i][j][k],e)));c[2]=mix(c[2],f[2],e);c[3]=mix(c[3],f[3],e);
  g.updateMatrixWorld();c[0].forEach((x,i)=>{bod[i].position.set(x[0],x[1]+.01*Math.sin(t),0);bod[i].scale.set(x[2],x[2]*.94,x[2]*.94);oc.value[i].copy(bod[i].position).applyMatrix4(g.matrixWorld);nuc[i].position.copy(bod[i].position);nuc[i].scale.setScalar(x[2]*.58*(.6+.4*c[3]));nuc[i].visible=c[3]>.04;nuc[i].material.uniforms.a0.value=.07*c[3];nuc[i].material.uniforms.a1.value=.6*c[3]});
  c[1].forEach((x,i)=>{ch[i].position.set(x[0],x[1]+.012*Math.sin(t*1.3+i),(i%2?-.03:.03));ch[i].rotation.z=x[2]+.03*Math.sin(t*.9+i);ch[i].scale.setScalar(Math.max(.001,x[3])*(c[0][0][2]<.75?.72:1));ch[i].visible=x[3]>.03});
  const s=c[2],px=mix(.75,1.0,s)+Math.abs(c[0][3][0])*.55;pol.forEach((m,i)=>{m.position.set(i?px:-px,0,0);m.scale.setScalar(Math.max(.001,s));m.visible=s>.03});fib.forEach((m,i)=>{m.visible=s>.03;if(!m.visible)return;const sd=i%2?1:-1;a.set(sd*px,0,0);if(i<8){b.copy(ch[i>>1].position);if(Math.abs(b.x)>.5&&Math.sign(b.x)!==sd){m.visible=false;return}}else{const w=(i>>1)*2.4,r=.25+.5*((i*7)%5)/5;b.set(-sd*.18,r*Math.cos(w),r*Math.sin(w)*.8)}q.copy(a).lerp(b,s);link(m,a,q)});gr.visible=c[0][3][0]<.3},
 step(k,i){f=F[k][i];if(!i&&c[0][3][0]>.6){c=f.map(x=>Array.isArray(x)?x.map(y=>y.slice()):x)}}}}};

/* onion skin under a light microscope, drawn pixel by pixel */
const ONION=NOISE+`precision highp float;uniform vec2 res;uniform float t,n,pl,tone,sc;varying vec2 u;
float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 p=(u-.5)*vec2(res.x/res.y,1.);float k=n/sc;vec2 g=p*k;float fine=smoothstep(34.,8.,n);
g+=(vec2(ns(vec3(g*.55,1.)),ns(vec3(g*.55,7.)))-.5)*.32*vec2(.6,.55);float asp=.52,row=floor(g.y/asp);float jx=h3(vec3(row,3.,1.));g.x+=jx+mod(row,2.)*.5;float id=floor(g.x);vec2 c=vec2(fract(g.x)-.5,(fract(g.y/asp)-.5)*asp);float r=h3(vec3(id,row,5.)),r2=h3(vec3(row,id,2.));
float px=k/res.y;float w=bx(c,vec2(.482,asp*.5-.018),.07);
float wob=(ns(vec3(c*5.+r*9.,t*.12+r*5.))-.5);float sh=pl*(.8+.4*r2);vec2 pb=mix(vec2(.476,asp*.5-.024),vec2(.30,asp*.5-.095),sh);vec2 pc=c-vec2((r-.5)*.16,(r2-.5)*.05)*sh;float pr=bx(pc,pb,mix(.07,.15,sh))+wob*.1*sh;
float gr=ns(vec3(c*42.+id*3.,row+t*.15))*.6+ns(vec3(c*95.,row))*.4;vec3 bg=vec3(.93,.90,.86)-.03*gr;
vec3 pu=mix(vec3(.80,.50,.70),vec3(.62,.24,.50),clamp(.25+r*.6+sh*.55,0.,1.));pu=mix(pu,pu*1.12,smoothstep(-.02,-.2,pr));pu-=(gr-.5)*.14*fine;vec3 col=mix(pu,bg,smoothstep(-px*1.2-.004,px*1.2+.004,pr));
col*=1.-.30*exp(-pow(pr/(.010+px),2.))*step(.02,sh+.03);
vec2 nc=pc-vec2((r2-.5)*.42*(1.-.45*sh),(r-.5)*.16);nc.x*=.86;float nr=length(nc)-.062*(.9+.3*r)-(ns(vec3(nc*20.,r*9.))-.5)*.012;vec3 nk=mix(vec3(.42,.14,.36),vec3(.55,.24,.46),ns(vec3(nc*70.,2.)));nk=mix(vec3(.27,.06,.24),nk,smoothstep(.012,.02,length(nc-vec2(.016,.01))));col=mix(nk,col,smoothstep(-.006-px,.008+px,nr));col+=.12*exp(-pow((nr-.012)/.007,2.))*fine;
float wl=smoothstep(-px*1.3,px*1.3+.003,w);vec3 wc=mix(vec3(.52,.30,.34),vec3(.97,.93,.86),smoothstep(.004,.016,w)*fine);col=mix(col,wc,wl);col*=1.-.22*exp(-pow((w+.012)/.014,2.))*fine;
float l=1.06-.55*dot(p,p)*1.25;col*=l;col=mix(col,col*vec3(1.03,1.,.93),.8);col+=(h3(vec3(u*res,t))-.5)*.022;gl_FragColor=vec4(col,1.);}`;

function open(el,name,o){o=o||{};return load().then(()=>{if(!el.isConnected)throw 0;T=window.THREE;stop();seed=7;
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=Math.min(innerWidth,innerHeight)<700,r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});let pr=Math.min(devicePixelRatio||1,small?1.75:1.5);
 const scene=new T.Scene(),root=new T.Group(),g=new T.Group();root.add(g);scene.add(root);W={time:{value:0},mats:[],haze:{value:null},far:{value:5}};W.haze.value=new T.Vector3();
 const cam=name==='onion'?new T.OrthographicCamera(-1,1,1,-1,0,1):new T.PerspectiveCamera(42,1.4,.1,40),me={dead:0};let s;
 if(name==='onion'){const U={res:{value:new T.Vector2(1,1)},t:W.time,n:{value:o.n||3},pl:{value:0},tone:{value:0},sc:{value:o.sc||1}};let goal=0;g.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:ONION,uniforms:U,depthTest:false})));s={flat:1,U,cam:[0,0,1],tick(t,dt){U.pl.value=still?goal:mix(U.pl.value,goal,1-Math.exp(-dt*1.1))},n(x){U.n.value=x},set(){goal=0;U.pl.value=0},run(q){goal=q==='strong'?1:0}}}else s=SC[name](g,o);
 if(s.haze!=null){W.haze.value.copy(v3(s.haze));W.far.value=s.far}
 const cv=r.domElement;cv.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y';cv.setAttribute('aria-hidden','true');el.prepend(cv);
 const size=()=>{const w=el.clientWidth||320,h=el.clientHeight||240,p=Math.min(pr,Math.sqrt(1.3e6/(w*h)));r.setPixelRatio(p);r.setSize(w,h,false);if(s.flat){s.U.res.value.set(w*p,h*p)}else{cam.aspect=w/h;const k=Math.max(1,1.18/cam.aspect);cam.position.set(s.cam[0]*k,s.cam[1]*k,s.cam[2]*k);cam.lookAt(0,0,0);cam.updateProjectionMatrix()}draw(0)};
 let t=1,yaw=0,want=0,drag=null,moved=0,raf=0,last=0,slow=0,seen=true;
 const draw=dt=>{t+=dt;W.time.value=t;if(!s.flat){yaw=mix(yaw,want,still?1:.12);root.rotation.set(.04*Math.sin(t*.31),yaw+(still?0:.13*Math.sin(t*.23)),0);root.updateMatrixWorld(true)}s.tick(t,dt,still);if(s.cuts){root.updateMatrixWorld(true);s.cuts.forEach(([q,c,x,y,z,h])=>c.copy(local(q,x,y,z,h)));W.mats.forEach(m=>{const c=m.uniforms.cut.value;if(c.home===undefined)c.home=(c.x===0&&c.y===0&&c.z===1)?c.w:null;if(c.home!=null){const n=new T.Vector3(0,0,1).transformDirection(g.matrixWorld);c.set(n.x,n.y,n.z,c.home)}})}r.render(scene,cam)};
 const io=window.IntersectionObserver&&new IntersectionObserver(x=>{seen=x[0].isIntersecting});if(io)io.observe(el);
 const loop=now=>{if(me.dead)return;if(!el.isConnected)return stop();raf=requestAnimationFrame(loop);if(!seen||document.hidden){last=now;return}const dt=Math.min(.05,(now-last)/1000);if(now-last<15)return;slow=now-last>45?slow+1:Math.max(0,slow-1);last=now;if(slow>24&&pr>.7){pr*=.75;slow=0;size()}draw(dt)};
 cv.onpointerdown=e=>{drag=e.clientX;moved=0};cv.onpointermove=e=>{if(drag==null)return;const d=e.clientX-drag;drag=e.clientX;moved+=Math.abs(d);if(!s.flat){want=Math.max(-s.turn,Math.min(s.turn,want+d*.006));if(still)draw(0)}};cv.onpointerleave=cv.onpointercancel=()=>drag=null;
 cv.onpointerup=e=>{drag=null;if(moved>8||!o.pick||s.flat)return;const b=cv.getBoundingClientRect(),y=new T.Raycaster(),at=(dx,dy)=>{y.setFromCamera(new T.Vector2((e.clientX+dx-b.left)/b.width*2-1,1-(e.clientY+dy-b.top)/b.height*2),cam);const h=y.intersectObject(g,true).find(x=>{const m=x.object.material.uniforms;if(!x.object.userData.p||!m)return false;const c=m.cut.value;return x.point.x*c.x+x.point.y*c.y+x.point.z*c.z<=c.w+1e-3});return h&&h.object.userData.p};
  let p=at(0,0);if(!p||p==='cyt')for(let i=0;i<8;i++){const q=at(13*Math.cos(i*PI/4),13*Math.sin(i*PI/4));if(q&&q!=='cyt'){p=q;break}}if(p)o.pick(p)};
 const lost=()=>stop();cv.addEventListener('webglcontextlost',lost);
 me.end=()=>{me.dead=1;cancelAnimationFrame(raf);if(io)io.disconnect();removeEventListener('resize',size);cv.removeEventListener('webglcontextlost',lost);scene.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material)x.material.dispose()});r.dispose();if(r.forceContextLoss)r.forceContextLoss();cv.remove()};
 cur=me;addEventListener('resize',size);size();if(!still)raf=requestAnimationFrame(loop);const H={parts:()=>{const a=new Set();g.traverse(x=>x.userData.p&&a.add(x.userData.p));return[...a]}};['light','set','run','step','n'].forEach(k=>H[k]=(...a)=>{if(me.dead)return;if(s[k])s[k](...a);if(still)draw(0)});H.shot=(x)=>{for(let i=0;i<x*30;i++)s.tick(t+=1/30,1/30,still);draw(0)};return H})}
function stop(){if(cur){const c=cur;cur=null;c.end()}}
return{open,stop};
})();
