/* Saurabh Eduverse: the 3D school behind the first question, and the short film that walks the visitor in.
   An original school, drawn in code: gate, garden, two arcaded wings, clock tower, hall, and one room for each kind of visitor.
   Loaded by opening.js only on devices that can show it. API: make(canvas) -> { play(role,title,done), still(view,role,title), stop() } */
import * as THREE from '../../games/vendor/three-r160/three.module.min.js';
const {Vector3:V3,Color}=THREE,SUN=new V3(-34,25,27),SERIF='"Playfair Display","Tiro Devanagari Hindi",Georgia,serif';
const C={cream:0xf2e2c2,trim:0xfff6e2,navy:0x294387,deep:0x1b3170,gold:0xe3a72f,wood:0x9a6236,oak:0xc08a52,dark:0x4a2c18,glass:0xffb650,leaf:0x4f7d3a,leaf2:0x6b9845,hedge:0x55883f,stone:0xd8c7a6,iron:0x1d2540,board:0x1f4a3c,paper:0xfdf8ec};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
let seed=7;const rnd=(a=1,b=0)=>{seed=(seed*16807)%2147483647;return b+(a-b)*(seed/2147483647)};

export function make(canvas,o={}){
 const R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!o.force}),scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(46,1,.1,420);
 R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
 const small=()=>canvas.clientWidth<700,junk=[];let dpr=Math.min(devicePixelRatio||1,small()?1.6:1.75);
 scene.fog=new THREE.Fog(0xe9b98c,70,230);

 /* ---------- drawing helpers: everything of one material becomes one mesh ---------- */
 const keep=x=>(junk.push(x),x);
 const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=keep(new THREE.CanvasTexture(c));t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
 const paint=keep(new THREE.MeshLambertMaterial({vertexColors:true})),glow=keep(new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));
 function kit(){const box=new Map(),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  const put=(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1,mat=paint)=>{const n=g.index?g.toNonIndexed():g.clone();m4.compose(new V3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),Array.isArray(s)?new V3(...s):new V3(s,s,s));n.applyMatrix4(m4);const k=n.attributes.position.count,c=new Color(col),a=new Float32Array(k*3);for(let i=0;i<k;i++)c.toArray(a,i*3);n.setAttribute('color',new THREE.BufferAttribute(a,3));(box.get(mat)||box.set(mat,[]).get(mat)).push(n)};
  const K={put,
   box:(w,h,d,col,x,y,z,ry=0,mat=paint)=>put(new THREE.BoxGeometry(w,h,d),col,x,y,z,0,ry,0,1,mat),
   cyl:(r1,r2,h,col,x,y,z,n=14,mat=paint)=>put(new THREE.CylinderGeometry(r1,r2,h,n),col,x,y,z,0,0,0,1,mat),
   ball:(r,col,x,y,z,mat=paint,s=1)=>put(new THREE.SphereGeometry(r,18,14),col,x,y,z,0,0,0,s,mat),
   /* a wall with openings: [x, sill, width, height to the spring of the arch, arched] */
   wall:(w,h,d,col,holes,x,y,z,ry=0)=>{const s=new THREE.Shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(p=>new THREE.Vector2(...p)));for(const [hx,hy,hw,hh,arch] of holes){const p=new THREE.Path(),r=hw/2;p.moveTo(hx-r,hy);p.lineTo(hx+r,hy);p.lineTo(hx+r,hy+hh);if(arch)p.absarc(hx,hy+hh,r,0,Math.PI,false);else p.lineTo(hx-r,hy+hh);p.closePath();s.holes.push(p)}put(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:14}),col,x,y,z,0,ry)},
   done:g=>{for(const [mat,list] of box){const n=list.reduce((a,l)=>a+l.attributes.position.count,0),geo=keep(new THREE.BufferGeometry());for(const [k,sz] of [['position',3],['normal',3],['color',3]]){const a=new Float32Array(n*sz);let i=0;for(const l of list){a.set(l.attributes[k].array,i);i+=l.attributes[k].array.length}geo.setAttribute(k,new THREE.BufferAttribute(a,sz))}list.forEach(l=>l.dispose());const m=new THREE.Mesh(geo,mat);m.castShadow=mat===paint;m.receiveShadow=mat===paint;g.add(m)}return g}};return K}
 const plane=(w,h,map,x,y,z,rx=0,ry=0,lit=true,opt={})=>{const m=new THREE.Mesh(keep(new THREE.PlaneGeometry(w,h)),keep(new (lit?THREE.MeshLambertMaterial:THREE.MeshBasicMaterial)({map,...opt})));m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=lit;return m};

 /* ---------- light and sky ---------- */
 const sun=new THREE.DirectionalLight(0xffc98a,4.3);sun.position.copy(SUN);sun.castShadow=true;sun.shadow.mapSize.setScalar(small()?2048:3072);Object.assign(sun.shadow.camera,{left:-40,right:44,top:34,bottom:-30,near:1,far:130});sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;scene.add(sun,sun.target);
 scene.add(new THREE.HemisphereLight(0xa9bdf0,0x9a7a4e,1.75));
 const hallLight=new THREE.PointLight(0xffc37a,46,17,1.6),roomLight=new THREE.PointLight(0xffdcae,40,19,1.5);hallLight.position.set(0,3.9,-7);roomLight.position.set(0,4.4,-22);scene.add(hallLight,roomLight);
 const sky=new THREE.Mesh(keep(new THREE.SphereGeometry(300,32,20)),keep(new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 p;float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 d=normalize(p);float y=d.y;vec3 c=mix(vec3(1.,.72,.42),vec3(.93,.55,.42),smoothstep(-.02,.1,y));c=mix(c,vec3(.36,.38,.62),smoothstep(.07,.26,y));c=mix(c,vec3(.075,.14,.36),smoothstep(.2,.55,y));c=mix(c,vec3(.03,.06,.2),smoothstep(.5,.95,y));
  vec2 q=d.xz/max(y+.16,.05);float k=n(q*1.3)*.5+n(q*2.9+3.)*.3+n(q*6.1+9.)*.2;float m=smoothstep(.5,.78,k)*smoothstep(.02,.12,y)*(1.-smoothstep(.34,.6,y));c=mix(c,mix(vec3(1.,.66,.42),vec3(.86,.5,.5),smoothstep(.05,.35,y)),m*.75);
  float s=step(.9975,h(floor(d.xz/max(y,.2)*150.)))*smoothstep(.42,.7,y);c+=s*.55;gl_FragColor=vec4(pow(c,vec3(1.75)),1.);\n#include <colorspace_fragment>\n}`})));scene.add(sky);

 /* ---------- the school from outside ---------- */
 const out=new THREE.Group(),K=kit();scene.add(out);
 out.add(plane(420,420,tex(256,256,(g,w,h)=>{g.fillStyle='#6f8a45';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=['#5f7c3b','#86a052','#4f6e33','#9bae5e'][i%4];g.fillRect(rnd(w),rnd(h),1.5,3.5)}},110,110),0,0,0,-Math.PI/2));
 const paving=tex(256,256,(g,w,h)=>{g.fillStyle='#b99f78';g.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=-1;c<4;c++){const v=rnd(20,-14);g.fillStyle=`rgb(${214+v},${194+v},${158+v})`;g.fillRect(c*64+(r%2)*32+1.5,r*64+1.5,61,61)}},2,16);
 out.add(plane(5.6,58,paving,0,.03,30.5,-Math.PI/2),plane(46,7,tex(256,256,(g,w,h)=>g.drawImage(paving.image,0,0),14,2),0,.035,5.2,-Math.PI/2));
 const WIN=[-7.8,-4.7,-1.6,1.5,4.6,7.7];
 for(const s of [-1,1]){const X=s*16.2,b=(...a)=>K.box(...a);
  K.wall(20.4,8.2,.45,C.cream,[...WIN.map(x=>[x,.42,2.1,1.75,1]),...WIN.map(x=>[x,4.35,2.1,1.6,1])],X,0,.1);
  b(20.4,8.2,.3,0xe4cfa6,X,4.1,-2.6);b(20.4,.3,2.8,C.trim,X,3.72,-1.2);b(20.4,.4,2.8,C.stone,X,.2,-1.2);b(20.8,.35,9.2,C.trim,X,8.35,-3.9);b(.4,8.2,8,C.cream,X+s*10.1,4.1,-4);b(20.4,8.2,.4,C.cream,X,4.1,-8);
  b(20.6,.26,.7,C.navy,X,3.95,.3);b(20.6,.2,.62,C.trim,X,4.16,.3);b(20.95,.55,1.1,C.navy,X,8.05,.3);b(20.9,.16,1,C.gold,X,8.6,.32);
  for(let i=0;i<=20;i++)K.cyl(.09,.13,.62,C.trim,X-10.1+i*1.01,8.98,.35,8);b(20.8,.14,.36,C.trim,X,9.34,.35);
  for(const x of WIN){b(1.95,.1,.1,C.trim,X+x,5.25,.3);for(let i=0;i<7;i++)b(.07,.85,.07,C.trim,X+x-.84+i*.28,4.8,.3);
   for(const y of [2,5.95]){const lit=rnd()>.25;b(1.25,1.9,.06,C.dark,X+x,y,-2.42);for(const a of [-.3,.3])for(const v of [-.46,.46])b(.5,.8,.05,lit?C.glass:0x6d86b8,X+x+a,y+v,-2.38,0,glow)}
   b(.34,.3,.62,C.trim,X+x+1.55,2.35,.24);b(.34,.3,.62,C.trim,X+x+1.55,6.1,.24)}}
 /* centre: porch, name, clock tower and dome */
 K.wall(12,11,.7,C.cream,[[0,.42,3.4,2.75,1],[-4.2,.42,1.5,2.3,1],[4.2,.42,1.5,2.3,1],[-3.3,6.5,1.5,1.7,1],[0,6.5,1.9,1.7,1],[3.3,6.5,1.5,1.7,1]],0,0,1.6);
 for(const s of [-1,1]){K.box(.5,11,10,C.cream,s*5.75,5.5,-3.2);K.box(.75,11,.95,C.trim,s*5.75,5.5,2);K.box(1,.5,1.2,C.navy,s*5.75,.6,2.05);K.box(.9,.4,1.1,C.gold,s*5.75,10.7,2.05);K.box(1.5,3.2,.08,C.glass,s*4.2,2.2,1.3,0,glow);K.cyl(.24,.3,4.6,C.trim,s*2.3,2.7,3.3,18);K.box(.8,.3,.8,C.navy,s*2.3,.55,3.3);K.box(.8,.25,.8,C.gold,s*2.3,5.05,3.3)}
 K.box(12,6,.3,0xd9b67c,0,8,-.2);for(const [x,w] of [[-3.3,1.5],[0,1.9],[3.3,1.5]]){K.box(w,3,.06,C.glass,x,7.9,1.1,0,glow);K.box(.08,3,.1,C.dark,x,7.9,1.2);K.box(w,.08,.1,C.dark,x,8,1.2)}
 K.box(6.2,.6,2.6,C.trim,0,5.45,2.9);K.box(6.5,.18,2.9,C.gold,0,5.82,2.95);K.box(12.6,.4,10.6,C.trim,0,11.1,-3);K.box(12.9,.5,1.4,C.navy,0,10.85,2);K.box(13,.16,1.6,C.gold,0,11.38,2);
 for(let i=0;i<4;i++)K.box(6.6-i*.35,.11,3-i*.45,C.stone,0,.055+i*.1,3.6-i*.2);K.box(6,.42,3,C.stone,0,.2,2);
 K.box(4.8,4.6,4.8,C.cream,0,13.5,-1);for(const x of [-2.4,2.4])for(const z of [-3.4,1.4]){K.box(.5,4.7,.5,C.trim,x,13.5,z);K.ball(.26,C.gold,x,17.05,z);K.cyl(.12,.2,.7,C.trim,x,16.6,z,8)}
 K.box(5.7,.34,5.7,C.navy,0,15.9,-1);K.box(5.4,.2,5.4,C.gold,0,16.16,-1);for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;K.cyl(.13,.15,1.9,C.trim,Math.cos(a)*1.6,17.2,-1+Math.sin(a)*1.6,10)}K.cyl(2,2,.24,C.trim,0,18.2,-1,28);K.cyl(1.2,1.2,1.7,C.glass,0,17.1,-1,20,glow);
 K.put(new THREE.SphereGeometry(1.85,28,16,0,7,0,1.62),C.navy,0,18.3,-1,0,0,0,[1,1.12,1]);K.cyl(.05,.12,1.4,C.gold,0,20.9,-1,8);K.ball(.2,C.gold,0,20.7,-1);
 const clock=tex(256,256,(g,w)=>{const r=w/2;g.fillStyle='#fffaf0';g.beginPath();g.arc(r,r,r,0,7);g.fill();g.strokeStyle='#13245a';g.lineWidth=11;g.beginPath();g.arc(r,r,r-12,0,7);g.stroke();for(let i=0;i<12;i++){g.save();g.translate(r,r);g.rotate(i*Math.PI/6);g.fillStyle='#13245a';g.fillRect(-4,-r+26,8,i%3?14:26);g.restore()}for(const [a,l,b] of [[-.95,58,12],[1.05,84,8]]){g.save();g.translate(r,r);g.rotate(a);g.fillStyle='#13245a';g.fillRect(-b/2,-l,b,l+12);g.restore()}g.fillStyle='#e3a72f';g.beginPath();g.arc(r,r,10,0,7);g.fill()});
 K.put(new THREE.TorusGeometry(1.5,.14,10,36),C.gold,0,13.7,1.5);const face=new THREE.Mesh(keep(new THREE.CircleGeometry(1.5,36)),keep(new THREE.MeshBasicMaterial({map:clock,color:0xfff0d2})));face.position.set(0,13.7,1.46);out.add(face);
 const label=(txt,w,h,bg,fg)=>tex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle='#e3a72f';g.lineWidth=5;g.strokeRect(12,12,W-24,H-24);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';let s=H*.58;do g.font=`700 ${s}px ${SERIF}`;while(g.measureText(txt).width>W*.86&&(s-=4)>20);g.fillText(txt,W/2,H*.53)});
 out.add(plane(6.1,.86,label('Saurabh Eduverse',6.1,.86,'#13245a','#ffe7b0'),0,5.46,4.24));
 /* gate and boundary */
 for(const s of [-1,1]){K.box(1.1,4.4,1.1,C.cream,s*3.6,2.2,29);K.box(1.4,.3,1.4,C.navy,s*3.6,4.45,29);K.box(1.25,.5,1.25,C.navy,s*3.6,.25,29);K.ball(.34,C.gold,s*3.6,4.95,29);
  K.box(26,.9,.4,C.cream,s*17.2,.45,29);K.box(26,.14,.55,C.trim,s*17.2,.95,29);for(let i=0;i<44;i++){K.box(.06,1.3,.06,C.iron,s*(4.6+i*.58),1.65,29)}K.box(26,.07,.08,C.iron,s*17.2,2.2,29);
  for(let i=0;i<9;i++)K.box(.06,2.7-Math.abs(4-i)*.06,.06,C.iron,s*3.02,1.5,28.6-i*.32);for(const y of [.35,1.6,2.6])K.box(.08,.08,2.8,C.iron,s*3.02,y,27.3);
  K.box(.9,.75,20,C.hedge,s*3.7,.37,16.5);K.box(.7,.9,.9,C.hedge,s*3.7,.45,6.2);
  for(const z of [9,17,24]){K.cyl(.05,.08,3.2,C.iron,s*4.7,1.6,z,8);K.ball(.24,0xffe2a0,s*4.7,3.4,z,glow);K.cyl(.02,.3,.2,C.iron,s*4.7,3.68,z,10)}
  for(let i=0;i<150;i++)K.put(new THREE.OctahedronGeometry(rnd(.12,.05),0),[0xf2b63c,0xd9487a,0xfff1d0,0xe46a4c][i%4],s*rnd(4.3,3.12),.74+rnd(.1),rnd(26.4,6.6),rnd(3),rnd(3))}
 K.put(new THREE.TorusGeometry(3.6,.09,8,30,Math.PI),C.iron,0,4.5,29,0,0,0,[1,.34,1]);
 /* trees */
 const blob=new THREE.IcosahedronGeometry(1,1);{const p=blob.attributes.position,v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=1+.13*Math.sin(v.x*5.1+v.y*3.7)*Math.cos(v.z*4.3);p.setXYZ(i,v.x*k,v.y*k,v.z*k);v.normalize();blob.attributes.normal.setXYZ(i,v.x,v.y,v.z)}}
 const tree=(x,z,s=1)=>{K.cyl(.16*s,.3*s,3*s,0x6a4a30,x,1.5*s,z,8);for(let i=0;i<15;i++){const a=i*2.4,f=i/14,r=Math.sin(Math.acos(1-1.75*f))*1.35*s;K.put(blob,[0x8bb155,0x7da64c,C.leaf2,0x5c8a40,C.leaf][Math.min(4,f*5|0)],x+Math.cos(a)*r,(5.5-2.3*f+rnd(.3))*s,z+Math.sin(a)*r,rnd(6),rnd(6),0,rnd(1.05,.78)*s)}};
 for(const s of [-1,1]){tree(s*8.4,12,.95);tree(s*10.6,20.5,1.1);tree(s*16.5,14.5,1.2);tree(s*23,18,1.3);tree(s*30,7,1.6);tree(s*33,-6,1.9);tree(s*28,25,1.2)}for(let i=0;i<13;i++)tree(-60+i*10+rnd(3),-44-rnd(8),2.6);
 const flag=new THREE.Mesh(keep(new THREE.PlaneGeometry(2.6,1.3,12,3)),keep(new THREE.MeshLambertMaterial({side:THREE.DoubleSide,map:tex(256,128,(g,w,h)=>{g.fillStyle='#13245a';g.fillRect(0,0,w,h);g.fillStyle='#e3a72f';g.fillRect(0,h*.82,w,h*.18);g.font=`700 72px ${SERIF}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe7b0';g.fillText('SE',w/2,h*.43)})})));flag.position.set(-5.5,8.4,11);out.add(flag);K.cyl(.05,.09,9.2,C.trim,-6.85,4.6,11,10);K.ball(.14,C.gold,-6.85,9.25,11);

 /* ---------- the hall ---------- */
 const tiles=tex(256,256,(g,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#efe2c8':'#24386f';g.fillRect(i*64,j*64,64,64);g.strokeStyle='rgba(20,20,40,.35)';g.strokeRect(i*64,j*64,64,64)}},2,6.6);
 out.add(plane(5.2,17.6,tiles,0,.43,-7.4,-Math.PI/2));K.box(5.6,.25,17.6,C.trim,0,5,-7.4);
 for(const s of [-1,1]){K.box(.3,4.8,17.6,C.cream,s*2.75,2.6,-7.4);K.box(.06,1.15,17.6,C.navy,s*2.58,1,-7.4);K.box(.12,.1,17.6,C.gold,s*2.57,1.6,-7.4);
  for(const z of [-3.4,-9.2]){K.box(.12,2.9,1.5,C.dark,s*2.58,1.85,z);K.box(.08,2.7,1.26,C.wood,s*2.54,1.8,z);K.box(.06,.9,.9,C.glass,s*2.5,2.5,z,0,glow);K.ball(.06,C.gold,s*2.48,1.6,z+.5)}
  for(const z of [-6.3,-12.4]){K.box(.1,1.5,2.4,C.oak,s*2.57,2.7,z);K.box(.06,1.3,2.2,s>0?0x2f6b57:0x9c3f35,s*2.53,2.7,z);for(let i=0;i<6;i++)K.box(.03,.44,.36,[0xfff7e6,0xffe19a,0xbfdcf5,0xf6c4c0][i%4],s*2.49,2.98-(i>2?.58:0),z-.68+(i%3)*.68)}
  K.box(1,3,1.9,C.cream,s*2.1,1.9,-16)}
 K.box(5.6,1.7,.4,C.cream,0,4.2,-16);for(const z of [-2.5,-7.5,-12.5]){K.cyl(.015,.015,.5,C.iron,0,4.65,z,6);K.ball(.23,0xfff0cc,0,4.3,z,glow)}
 K.done(out);
 const leaf=s=>{const g=new THREE.Group(),k=kit();k.box(1.66,2.72,.12,C.wood,s*.83,1.38,0);for(const y of [.72,1.98])for(const x of [.45,1.2])k.box(.56,1,.16,C.dark,s*x,y,0);k.ball(.08,C.gold,s*1.5,1.3,.14);k.done(g);g.position.set(-s*1.7,.42,1.75);out.add(g);return g},doorL=leaf(1),doorR=leaf(-1);
 {const f=kit();for(const [x,z] of [[-1.05,3.9]])f.box(.01,.01,.01,C.gold,x,.5,z);f.done(out)}
 /* fanlight over the doors */
 out.add(plane(3.4,1.7,tex(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);const r=g.createRadialGradient(w/2,h,10,w/2,h,h);r.addColorStop(0,'#fff2c4');r.addColorStop(1,'#f0a94a');g.fillStyle=r;g.beginPath();g.arc(w/2,h,h,Math.PI,0);g.fill();g.strokeStyle='#4a2c18';g.lineWidth=6;for(let i=1;i<6;i++){g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2-Math.cos(i*Math.PI/6)*h,h-Math.sin(i*Math.PI/6)*h);g.stroke()}g.beginPath();g.arc(w/2,h,34,Math.PI,0);g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(0,h-4);g.lineTo(w,h-4);g.stroke()}),0,4.02,1.72,0,0,false,{transparent:true,alphaTest:.4}));

 /* ---------- one room for each kind of visitor ---------- */
 let room=null;
 function build(role,title){if(room)scene.remove(room);const g=room=new THREE.Group(),k=kit();scene.add(g);
  const dado={school:C.navy,exam:0x24543f,teacher:0x5a2f3d,parent:0x9a5a34,guest:0x111c48}[role]||C.navy,wall=role==='guest'?0x2a3a78:C.cream;
  g.add(plane(12.6,14.6,tex(256,256,(c,w,h)=>{for(let i=0;i<8;i++){const v=rnd(22,-16);c.fillStyle=`rgb(${168+v},${112+v*.8},${66+v*.6})`;c.fillRect(i*32,0,32,h);c.fillStyle='rgba(60,30,10,.5)';c.fillRect(i*32,0,1.5,h);c.fillRect(i*32,rnd(h),32,1.5)}},3,3),0,.43,-23.2,-Math.PI/2));
  k.wall(14.4,5.4,.3,wall,[-4.9,-1.6,1.7,5].map(x=>[x,1.3,1.75,2.2,1]),-6.5,.2,-23.2,Math.PI/2);k.box(.3,5.4,14.4,wall,6.4,2.9,-23.2);k.box(13,5.4,.3,wall,0,2.9,-30.3);k.box(13.2,.25,14.8,role==='guest'?0x1a2658:C.trim,0,5.6,-23.2);for(const s of [-1,1])k.box(5.1,5.4,.3,wall,s*4,2.9,-16.1);k.box(3,1.7,.3,wall,0,4.6,-16.1);
  k.box(.08,1,14.2,dado,6.22,.9,-23.2);k.box(12.6,1,.08,dado,0,.9,-30.12);k.box(.12,.1,14.2,C.gold,6.2,1.44,-23.2);k.box(12.6,.1,.12,C.gold,0,1.44,-30.1);
  for(const z of [-28.1,-24.8,-21.5,-18.2]){k.box(.1,3.1,.09,C.trim,-6.35,2.9,z);k.box(.1,.09,1.75,C.trim,-6.35,2.6,z);k.box(.1,.09,1.75,C.trim,-6.35,3.7,z);k.box(.5,.1,2.1,C.trim,-6.1,1.45,z)}
  /* light falling through the windows */
  const beam=tex(64,64,(c,w,h)=>{const l=c.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(255,214,140,.55)');l.addColorStop(1,'rgba(255,214,140,0)');c.fillStyle=l;c.fillRect(0,0,w,h)}),bm=keep(new THREE.MeshBasicMaterial({map:beam,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,opacity:.34,fog:false})),d=SUN.clone().normalize().multiplyScalar(-7.2);
  for(const z of [-28.1,-24.8,-21.5,-18.2])for(const h of [1.7,2.6,3.6]){const a=new V3(-6.2,h,z-.8),b=new V3(-6.2,h+.7,z+.8),geo=keep(new THREE.BufferGeometry());geo.setAttribute('position',new THREE.Float32BufferAttribute([a,b,b.clone().add(d),a.clone().add(d)].flatMap(v=>v.toArray()),3));geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));geo.setIndex([0,1,2,0,2,3]);g.add(new THREE.Mesh(geo,bm))}
  const desk=(x,z,w=1.35,wide=1)=>{k.box(w,.07,.62,C.oak,x,1.2,z);k.box(w,.3,.05,C.wood,x,1,z-.28);for(const a of [-1,1]){k.box(.06,.74,.5,C.iron,x+a*(w/2-.08),.8,z);k.box(.06,.46,.3,C.iron,x+a*(w/2-.1),.66,z+.8)}k.box(w,.06,.36,C.oak,x,.9,z+.82);k.box(w,.4,.05,C.oak,x,1.36,z+1.02)};
  const book=(x,y,z,c,ry=0,w=.3,d=.4)=>{k.box(w,.05,d,c,x,y,z,ry);k.box(w-.03,.035,d-.03,0xfffaf0,x,y+.012,z,ry)};
  const shelf=(x,z)=>{k.box(.42,2.7,2.4,C.wood,x,1.8,z);for(let r=0;r<4;r++){k.box(.44,.52,2.2,C.dark,x-.03,.86+r*.62,z);for(let i=0;i<13;i++)k.box(.3,rnd(.48,.34),.12,[0x8c2f2b,0x23407f,0xe0a838,0x2f6b57,0xefe2c8,0x6d3f73][(i*5+r*3)%6],x-.12,.82+r*.62,z-1+i*.165)}};
  const globe=(x,y,z,r)=>{const m=new THREE.Mesh(keep(new THREE.SphereGeometry(r,32,20)),keep(new THREE.MeshLambertMaterial({map:tex(512,256,(c,w,h)=>{c.fillStyle='#2f79b8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.22)';for(let i=0;i<=12;i++){c.beginPath();c.moveTo(i*w/12,0);c.lineTo(i*w/12,h);c.stroke()}for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,i*h/6);c.lineTo(w,i*h/6);c.stroke()}c.fillStyle='#e2c581';for(const [X,Y,A,B] of [[300,95,54,34],[268,140,26,44],[352,88,62,30],[352,126,15,22],[420,170,26,16],[108,84,44,32],[142,156,22,42],[262,72,20,14],[256,248,250,9]]){c.beginPath();for(let a=0;a<6.3;a+=.35){const j=.8+.35*Math.abs(Math.sin(a*3.1+X));c.lineTo(X+Math.cos(a)*A*j,Y+Math.sin(a)*B*j)}c.fill()}})})));m.position.set(x,y,z);m.rotation.set(.2,-1.2,-.4);m.castShadow=true;m.name='globe';g.add(m);k.put(new THREE.TorusGeometry(r*1.12,r*.05,8,30),C.gold,x,y,z,0,.4,.4);k.cyl(r*.08,r*.1,r*.7,C.gold,x,y-r*1.35,z,10);k.cyl(r*.5,r*.6,r*.14,C.wood,x,y-r*1.65,z,20)};
  const frame=(z,y,w,h,map)=>{k.box(.08,h+.16,w+.16,C.oak,6.2,y,z);g.add(plane(w,h,map,6.14,y,z,0,-Math.PI/2))};
  const chart=n=>tex(256,192,(c,w,h)=>{c.fillStyle='#fdf6e4';c.fillRect(0,0,w,h);c.lineWidth=5;if(n===0){c.strokeStyle='#23407f';for(let i=0;i<3;i++){c.save();c.translate(w/2,h/2);c.rotate(i*Math.PI/3);c.beginPath();c.ellipse(0,0,86,30,0,0,7);c.stroke();c.restore()}c.fillStyle='#d9487a';c.beginPath();c.arc(w/2,h/2,13,0,7);c.fill()}else if(n===1){c.fillStyle='#e3a72f';c.beginPath();c.arc(30,h/2,34,0,7);c.fill();[[80,8,'#8a6a50'],[112,12,'#d98a4a'],[150,13,'#2f79b8'],[186,10,'#c0503a'],[226,20,'#c9a36a']].forEach(([x,r,f])=>{c.fillStyle=f;c.beginPath();c.arc(x,h/2,r,0,7);c.fill()})}else{c.strokeStyle='#2f6b57';c.beginPath();for(let x=20;x<236;x+=3)c.lineTo(x,h/2+Math.sin(x/19)*48);c.stroke();c.strokeStyle='#c0503a';c.beginPath();for(let x=20;x<236;x+=3)c.lineTo(x,h/2-Math.sin(x/19)*48);c.stroke()}});
  const teacherDesk=()=>{k.box(2,.1,.9,C.wood,4.1,1.26,-28.2);k.box(1.9,.8,.06,C.dark,4.1,.82,-27.8);for(const a of [-.92,.92])k.box(.06,.8,.8,C.dark,4.1+a,.82,-28.2);book(3.5,1.34,-28.1,0x8c2f2b);book(3.52,1.4,-28.12,0x23407f,.2)};
  if(role==='exam'){for(const x of [-4.2,-2.3,2.3,4.2])for(const z of [-18.6,-21,-23.4,-25.8]){desk(x,z,1);book(x,1.26,z,0xfffaf0,.04,.42,.52);k.cyl(.012,.012,.3,C.navy,x+.32,1.25,z,5)}const c=new THREE.Mesh(keep(new THREE.CircleGeometry(.46,30)),keep(new THREE.MeshBasicMaterial({map:clock})));c.position.set(4.7,3.9,-30.08);g.add(c);k.put(new THREE.TorusGeometry(.47,.05,8,30),C.gold,4.7,3.9,-30.08);for(let i=0;i<3;i++)frame(-20-i*3.4,3,1.6,1.2,chart(i))}
  else if(role==='parent'){k.cyl(1.15,1.15,.1,C.oak,-2.9,1.2,-24.6,30);k.cyl(.12,.3,.75,C.wood,-2.9,.82,-24.6,14);for(const a of [.5,2.5,4.4]){const x=-2.9+Math.cos(a)*1.75,z=-24.6+Math.sin(a)*1.6;k.cyl(.36,.36,.1,0xc0503a,x,.92,z,18);k.cyl(.05,.05,.5,C.dark,x,.66,z,8);k.box(.7,.62,.08,0xc0503a,x+Math.cos(a)*.34,1.3,z+Math.sin(a)*.34,Math.PI/2-a)}book(-3.1,1.28,-24.4,0x23407f,.3,.36,.5);book(-2.5,1.28,-24.8,0xe0a838,-.4,.3,.42);shelf(5.9,-26.6);shelf(5.9,-23.8);globe(3.9,1.75,-28.3,.36);k.box(1.6,.75,.8,C.wood,3.9,.8,-28.3);k.cyl(.4,.3,.6,C.navy,-4.9,.75,-28.9,16);for(let i=0;i<6;i++)k.put(blob,[C.leaf,C.leaf2][i%2],-4.9+rnd(.7,-.35),1.5+i*.16,-28.9+rnd(.6,-.3),0,i,0,.42);for(let i=0;i<2;i++)frame(-20.6+i*-.01-i*1.9+1.2,3,1.4,1.05,chart(i))}
  else if(role==='guest'){globe(-3.2,2.5,-25.4,.95);k.cyl(.9,1.05,.5,0x3a4a8c,-3.2,.68,-25.4,28);for(let i=0;i<26;i++){const a=i*.46,y=1+i*.13;for(const s of [0,Math.PI])k.ball(.105,s?C.gold:0x6fb1ea,3.3+Math.cos(a+s)*.55,y,-24.6+Math.sin(a+s)*.55);if(i%2)k.put(new THREE.CylinderGeometry(.025,.025,1.05,6),0xf2e2c2,3.3,y,-24.6,Math.PI/2,0,-a-Math.PI/2)}k.cyl(.9,1,.5,0x3a4a8c,3.3,.68,-24.6,28);k.ball(.42,0xffd06a,0,4.35,-22,glow);[[.9,.1,0x9a7a60],[1.35,.15,0xe0a060],[1.85,.17,0x3f8fd0],[2.3,.12,0xc8553d],[3,.32,0xd8b27a]].forEach(([r,s,c],i)=>{const a=i*1.9+.6;k.put(new THREE.TorusGeometry(r,.012,6,60),C.gold,0,4.35,-22,Math.PI/2);k.ball(s,c,Math.cos(a)*r,4.35,-22+Math.sin(a)*r)});for(let i=0;i<3;i++)frame(-19.5-i*3.5,2.9,1.8,1.3,chart(i));k.cyl(.05,.05,1.5,C.iron,-4.4,1.2,-20,8);k.put(new THREE.CylinderGeometry(.13,.17,1.7,16),0xf4efe2,-4.4,2.15,-20,0,0,.95);k.put(new THREE.CylinderGeometry(.18,.18,.16,16),C.gold,-5.05,2.62,-20,0,0,.95)}
  else{for(const x of [-4,-2.1,2.1,4])for(const z of [-18.8,-21.3,-23.8]){desk(x,z);book(x-.3,1.27,z,[0x8c2f2b,0x23407f,0xe0a838,0x2f6b57][Math.abs(x*z|0)%4],.12);if(rnd()>.4)book(x+.3,1.26,z+.04,0xfffaf0,-.1)}teacherDesk();globe(4.6,1.75,-28.2,.27);shelf(5.9,-24.4);frame(-20.8,3,1.7,1.25,chart(1));if(role==='teacher'){k.box(.55,.03,.4,0xc9ced8,3.95,1.33,-28.2);k.box(.55,.38,.03,0xc9ced8,3.95,1.52,-28.42)}else frame(-18.4,3,1.5,1.15,chart(0))}
  for(const z of [-20.4,-25.6])if(role!=='guest'){k.cyl(.03,.03,.7,C.iron,0,5.1,z,6);k.cyl(.16,.16,.16,C.trim,0,4.72,z,14);for(let i=0;i<3;i++){const a=i*2.094+z;k.box(1.25,.03,.2,C.trim,Math.cos(a)*.75,4.7,z-Math.sin(a)*.75,a)}}
  /* the board carries the name of the page that opens next */
  const smart=role==='teacher'||role==='guest';k.box(6.3,2.75,.1,smart?C.iron:C.oak,0,3.05,-30.06);if(!smart){k.box(6.2,.1,.24,C.oak,0,1.66,-29.95);k.box(.3,.06,.08,0xffffff,-1.6,1.74,-29.92);k.box(.3,.06,.08,0xffe19a,-1.1,1.74,-29.92)}
  g.add(plane(6,2.45,tex(1024,418,(c,w,h)=>{const l=c.createRadialGradient(w/2,h/2,60,w/2,h/2,w*.6);l.addColorStop(0,smart?'#1f3f8f':'#2a5b4a');l.addColorStop(1,smart?'#0f1d4c':'#1d4336');c.fillStyle=l;c.fillRect(0,0,w,h);if(!smart)for(let i=0;i<46;i++){c.strokeStyle=`rgba(255,255,255,${rnd(.035)})`;c.lineWidth=rnd(26,6);c.beginPath();const x=rnd(w),y=rnd(h);c.moveTo(x,y);c.lineTo(x+rnd(170),y+rnd(50,-50));c.stroke()}
   c.textAlign='center';c.textBaseline='middle';const fit=(t,s,y,f)=>{do c.font=`700 ${s}px ${SERIF}`;while(c.measureText(t).width>w*.7&&(s-=4)>24);c.fillStyle=f;c.fillText(t,w/2,y)};fit(title||'',118,h*.44,'#fff8e8');c.strokeStyle='#f0bc52';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(w*.38,h*.66);c.quadraticCurveTo(w*.5,h*.7,w*.62,h*.655);c.stroke();fit('Saurabh Eduverse',34,h*.8,'#ffe1a0')}),0,3.05,-30,0,0,false,{toneMapped:false}));
  k.done(g);R.shadowMap.needsUpdate=true}

 /* dust in the evening light */
 const dust=(()=>{const n=170,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=rnd(9,-9);a[i*3+1]=rnd(5.4,.8);a[i*3+2]=rnd(40,-29)}const g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.BufferAttribute(a,3));const p=new THREE.Points(g,keep(new THREE.PointsMaterial({color:0xffe2a6,size:.055,transparent:true,opacity:.75,depthWrite:false,map:tex(32,32,(c)=>{const r=c.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,32,32)})})));scene.add(p);return p})();

 /* ---------- camera ---------- */
 const eye=new V3(),at=new V3();let W=0,H=0,film=null,mx=0,my=0,raf=0,on=true,last=0,slow=0,frames=0;
 const tall=()=>H>W;
 function size(){W=canvas.clientWidth||innerWidth;H=canvas.clientHeight||innerHeight;R.setPixelRatio(dpr);R.setSize(W,H,false);cam.aspect=W/H}
 /* where the school stands on the first screen: above the question on a phone, beside it on a wide screen */
 function outside(t){const s=Math.sin(t*.00022),p=tall();eye.set((p?0:-1.5)+s*1.3+mx*1.6,(p?10.4:7.4)+Math.sin(t*.00031)*.25-my*.7,p?76:53);at.set(0,p?8.2:8,0)}
 function lens(k){const p=tall(),f=lerp(p?44:40,p?66:56,k);cam.fov=f;cam.clearViewOffset();if(k<1){const q=1-k;p?cam.setViewOffset(W,H,0,H*.225*q,W,H):cam.setViewOffset(W,H,-W*.2*q,H*.02*q,W,H)}cam.updateProjectionMatrix()}
 const endZ=()=>{const half=Math.tan((tall()?66:56)*Math.PI/360)*cam.aspect;return Math.min(-19.5,-30+Math.max(3.3,2.55/half))};
 const path=new THREE.CatmullRomCurve3([[0,8.4,58],[.4,5.4,41],[-.3,2.7,27],[.25,2.15,12],[0,2.1,1.5],[0,2.1,-9],[0,2.2,-16.5],[0,3.05,-22]].map(p=>new V3(...p)),false,'centripetal'),
  look=[[0,0,8.4,0],[.22,0,5,0],[.42,0,2.9,-6],[.6,0,2.3,-20],[1,0,3.05,-30]];
 function walk(k){const p=path.points;outside(film.t0);p[0].copy(eye);p[7].z=endZ();path.updateArcLengths();const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,u=lerp(k,e,.8);path.getPointAt(u,eye);let i=0;while(i<look.length-2&&u>look[i+1][0])i++;const a=look[i],b=look[i+1],q=clamp((u-a[0])/(b[0]-a[0])),w=q*q*(3-2*q);at.set(0,lerp(a[2],b[2],w),lerp(a[3],b[3],w));lens(clamp(u/.38));
  const o=ease(clamp((u-.4)/.2));doorL.rotation.y=o*1.75;doorR.rotation.y=-o*1.75}
 function draw(t){if(film){const k=clamp((t-film.t0)/film.ms);walk(k);if(k>=1&&film.done){const d=film.done;film.done=null;d()}}else{outside(t);lens(0)}
  cam.position.copy(eye);cam.lookAt(at);const p=flag.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)+1.3;p.setZ(i,Math.sin(x*2.2-t*.004)*.16*x)}p.needsUpdate=true;flag.geometry.computeVertexNormals();dust.position.y=Math.sin(t*.0004)*.3;dust.position.x=Math.sin(t*.00017)*.5;const g=room&&room.getObjectByName('globe');if(g)g.rotation.y=-1.2+t*.0003;R.render(scene,cam)}
 function loop(t){raf=on?requestAnimationFrame(loop):0;if(!film&&t-last<30)return;const d=t-last;last=t;
  /* a slow device gets fewer pixels, and in the end the still picture */
  if(d<900&&frames++>4){slow=slow*.9+d*.1;if(slow>(film?42:62)&&dpr>.7&&frames>14){dpr=Math.max(.7,dpr*.75);frames=0;size()}else if(slow>150&&!film&&frames>20&&!o.force)return api.stop(),o.weak&&o.weak()}
  draw(t)}
 const mv=e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},vis=()=>{const was=on;on=!document.hidden;if(on&&!was&&!raf){last=0;frames=0;raf=requestAnimationFrame(loop)}},rs=()=>{size();if(!raf)draw(last)};
 size();R.shadowMap.needsUpdate=true;if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',mv,{passive:true});addEventListener('resize',rs);document.addEventListener('visibilitychange',vis);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();const d=film&&film.done;api.stop();d?d():o.weak&&o.weak()});
 const api={
  start(){draw(performance.now());raf=requestAnimationFrame(loop)},
  play(role,title,ms,done){build(role,title);R.compile(scene,cam);film={t0:performance.now(),ms,done};if(!raf){on=true;raf=requestAnimationFrame(loop)}},
  /* one still frame, for the pictures in /school (tools: qa/browser/school-stills.mjs) */
  still(k,role,title){cancelAnimationFrame(raf);on=false;size();if(k<=0){film=null;draw(0)}else{build(role,title);film={t0:0,ms:1};walk(k);cam.position.copy(eye);cam.lookAt(at);R.render(scene,cam)}},
  view(role,title,e,l,f=58){cancelAnimationFrame(raf);on=false;size();build(role,title);cam.clearViewOffset();cam.fov=f;cam.updateProjectionMatrix();cam.position.set(...e);cam.lookAt(...l);dust.position.set(0,0,0);R.render(scene,cam)},
  info:()=>({calls:R.info.render.calls,tri:R.info.render.triangles,dpr}),
  stop(){on=false;cancelAnimationFrame(raf);raf=0;removeEventListener('pointermove',mv);removeEventListener('resize',rs);document.removeEventListener('visibilitychange',vis);junk.forEach(x=>x.dispose());sun.shadow.map&&sun.shadow.map.dispose();R.dispose();R.forceContextLoss()}};
 return api}
