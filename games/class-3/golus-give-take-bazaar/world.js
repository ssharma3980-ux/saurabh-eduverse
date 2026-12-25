'use strict';
/* 3D village for Golu's Give and Take Bazaar. Models are made in Blender and packed in bazaar.bin (colours already hold soft shadows). */
const W3=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),GE={},scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,300);
let R=null,sun,time=0,last=0,ready=false,golu,water,confetti,picks=[],tweens=[],run=0,dyn=new THREE.Group(),clouds=[],baloons=[],sway={value:0},ratio=1,slow=0,fr=0;
scene.add(dyn);
const M={};
function mats(){
 M.v=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0});
 M.l=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
 M.g=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
 M.g.onBeforeCompile=s=>{s.uniforms.uT=sway;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\ntransformed.x+=sin(uT*1.7+instanceMatrix[3].x*1.3+instanceMatrix[3].z)*position.y*.22;\n#endif')};
}
function unpack(buf){
 const hl=new Uint32Array(buf,0,1)[0],h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl))),o=4+hl,lin=new Float32Array(256);
 for(let i=0;i<256;i++)lin[i]=Math.pow(i/255,2.2);
 for(const k in h){const e=h[k],q=new Uint16Array(buf,o+e.p,e.n*3),P=new Float32Array(e.n*3),g=new THREE.BufferGeometry();
  for(let i=0;i<P.length;i++)P[i]=q[i]*e.s+e.lo[i%3];
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(buf,o+e.nm,e.n*3),3,true));
  if(e.c!==undefined){const c=new Uint8Array(buf,o+e.c,e.n*3),C=new Float32Array(e.n*3);for(let i=0;i<C.length;i++)C[i]=lin[c[i]];g.setAttribute('color',new THREE.BufferAttribute(C,3))}
  g.setIndex(new THREE.BufferAttribute(e.w===4?new Uint32Array(buf,o+e.i,e.t):new Uint16Array(buf,o+e.i,e.t),1));GE[k]=g}
}
function mesh(n,m,p){const o=new THREE.Mesh(GE[n],m||M.v);o.castShadow=true;o.receiveShadow=true;(p||dyn).add(o);return o}
function build(){
 mats();
 scene.fog=new THREE.Fog(0xd8eef2,45,120);
 scene.add(new THREE.HemisphereLight(0xcfe9ff,0xc9a27a,.72));
 sun=new THREE.DirectionalLight(0xffe6bd,.95);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
 const sc=sun.shadow.camera;sc.left=sc.bottom=-13;sc.right=sc.top=13;sc.near=5;sc.far=70;scene.add(sun,sun.target);
 const sky=new THREE.Mesh(new THREE.SphereGeometry(200,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=clamp(p.y,0.,1.);vec3 c=mix(vec3(1.,.93,.78),vec3(.55,.84,.96),smoothstep(0.,.16,h));c=mix(c,vec3(.16,.55,.88),smoothstep(.12,.75,h));float s=max(dot(p,normalize(vec3(-.45,.42,-.8))),0.);c+=vec3(1.,.8,.45)*(pow(s,220.)*.9+pow(s,14.)*.22);c=mix(c,vec3(.45,.74,.2),smoothstep(-.02,-.05,p.y));gl_FragColor=vec4(c,1.);}'}));
 scene.add(sky);
 const g=GE.ground,p=g.attributes.position,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=(p.getX(i)+42)/84;uv[i*2+1]=(-p.getZ(i)+36)/84}
 g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 const t=new THREE.TextureLoader().load('ground.webp');t.encoding=THREE.sRGBEncoding;t.anisotropy=8;W3.groundTex=t;
 const gr=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:t}));gr.receiveShadow=true;scene.add(gr);
 const w=mesh('world',M.l,scene);w.matrixAutoUpdate=false;
 water=new THREE.Mesh(new THREE.PlaneGeometry(76,12),new THREE.ShaderMaterial({transparent:true,uniforms:{t:sway},vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:'uniform float t;varying vec3 w;void main(){float a=sin(w.x*1.9+t*1.1+sin(w.z*2.3+t*.7)*1.3),b=sin(w.z*4.1-t*1.4+sin(w.x*1.3-t*.5)*1.7);vec3 v=normalize(cameraPosition-w);vec3 n=normalize(vec3(a*.07,1.,b*.07));float f=pow(1.-max(dot(v,n),0.),3.);vec3 c=mix(vec3(.05,.5,.58),vec3(.66,.9,.97),clamp(f*1.1+.12*a*b,0.,1.));float s=pow(max(dot(reflect(-v,n),normalize(vec3(-.45,.42,-.8))),0.),60.);c+=vec3(1.,.92,.7)*s;c+=smoothstep(.93,1.,a*b)*.18;gl_FragColor=vec4(c,.93);}'}));
 water.rotation.x=-Math.PI/2;water.position.set(0,-.13,-14.6);scene.add(water);
 /* grass and flowers */
 let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,o3=new THREE.Object3D();
 const inst=(n,c,cols)=>{const m=new THREE.InstancedMesh(GE[n],M.g,c);let i=0;while(i<c){const x=rnd()*52-26,z=rnd()*19-10,r=Math.hypot(x,z+1.2);
   if(r<5.7||(Math.abs(z-1.9)<2.6&&Math.abs(x)<20)||(z<-8.6&&Math.abs(x)<2)||(Math.abs(Math.abs(x)-14)<4.6&&z<4.6&&z>-3.6)||(Math.abs(x+9.5)<2.3&&z<-5)||(Math.abs(x-8.8)<2.4&&z<-5)||(Math.abs(x-5.4)<1.2&&z<3))continue;
   o3.position.set(x,0,z);o3.rotation.y=rnd()*6.28;o3.scale.setScalar(.65+rnd()*.7);o3.updateMatrix();m.setMatrixAt(i,o3.matrix);if(cols)m.setColorAt(i,new THREE.Color(cols[i%cols.length]).convertSRGBToLinear());i++}
  m.receiveShadow=true;m.frustumCulled=false;scene.add(m)};
 inst('tuft',620);inst('flower',150,[0xff6fa3,0xffffff,0xffc93c,0xb58cff]);
 for(let i=0;i<6;i++){const c=new THREE.Mesh(GE.cloud,new THREE.MeshLambertMaterial({color:0xffffff,vertexColors:true,emissive:0x5a6470,fog:false}));c.position.set(-38+i*16,13+(i*7%5)*1.6,-38-(i*5%4)*4);c.scale.setScalar(1.7+(i%3)*.5);scene.add(c);clouds.push(c)}
 [[0xff5a4e,-13,7.6,-21,.85],[0xffae2b,9.5,9.2,-24,.95],[0x3cb7e0,17,6.6,-22,.75],[0x43c07e,-20,10,-26,.9],[0xb277e0,2.5,11.5,-30,.8]].forEach((b,i)=>{const k=balloon(b[0],scene);k.position.set(b[1],b[2],b[3]);k.scale.setScalar(b[4]);k.userData.y=b[2];baloons.push(k)});
 golu=mkGolu();scene.add(golu.g);
 const cg=new THREE.PlaneGeometry(.16,.1);confetti=new THREE.InstancedMesh(cg,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),90);confetti.frustumCulled=false;confetti.visible=false;const cc=[0xff4f6d,0xffc531,0x35c08a,0x3ba6ee,0xb277e0];for(let i=0;i<90;i++)confetti.setColorAt(i,new THREE.Color(cc[i%5]));scene.add(confetti);
}
function balloon(col,par){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,color:new THREE.Color(col).convertSRGBToLinear()});const e=mesh('balloon',m,g);e.castShadow=false;mesh('basket',M.v,g).castShadow=false;(par||dyn).add(g);g.userData.env=e;return g}
function mkGolu(){const g=new THREE.Group(),b=new THREE.Group(),hd=new THREE.Group();g.add(b);b.add(hd);mesh('g_body',M.v,b);hd.position.y=1.2;const h=mesh('g_head',M.v,hd);h.position.y=-1.2;
 const eL=mesh('g_earL',M.v,hd),eR=mesh('g_earR',M.v,hd);eL.position.set(-.4,.35,0);eR.position.set(.4,.35,0);
 const legs=[[-.24,.16],[.24,.16],[-.24,-.3],[.24,-.3]].map(p=>{const l=mesh('g_leg',M.v,g);l.position.set(p[0],.42,p[1]);return l});
 return{g,b,hd,eL,eR,legs,walk:0,shake:0,cheer:0}}
function goluTick(dt){const G=golu,t=time;G.b.position.y=Math.sin(t*2.2)*.018;const f=Math.sin(t*2.6)*.16+Math.max(0,Math.sin(t*.7))*.12;G.eL.rotation.y=.35-f;G.eR.rotation.y=-.35+f;
 G.hd.rotation.set(Math.sin(t*1.1)*.03+(G.cheer>0?-.14:0),Math.sin(t*.6)*.09+(G.shake>0?Math.sin(t*16)*.28*G.shake:0),Math.sin(t*.9)*.03);
 G.shake=Math.max(0,G.shake-dt*1.4);if(G.cheer>0){G.cheer=Math.max(0,G.cheer-dt);G.b.position.y+=Math.abs(Math.sin(G.cheer*9))*.32}
 G.legs.forEach((l,i)=>{l.rotation.x=G.walk?Math.sin(t*11+(i%3?Math.PI:0))*.5:0;l.position.y=.42+(G.cheer>0?Math.abs(Math.sin(G.cheer*9))*.2:0)})}
/* tweens: dropped when a new round or mission starts */
const ease=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
function tw(d,f,done,delay){const e={t:-(delay||0),d,f,done,run};tweens.push(e);return e}
function move(o,to,d,opt){opt=opt||{};const a=o.position.clone(),s=o.scale.x,s2=opt.s===undefined?s:opt.s,r=o.rotation.y,r2=opt.r===undefined?r:opt.r,arc=opt.arc||0;return tw(d,k=>{const e=ease(k);o.position.lerpVectors(a,to,e);o.position.y+=Math.sin(k*Math.PI)*arc;o.scale.setScalar(s+(s2-s)*e);o.rotation.y=r+(r2-r)*e},opt.done,opt.delay)}
function clear(){run++;picks=[];while(dyn.children.length){const c=dyn.children[0];dyn.remove(c);c.traverse(o=>{if(!o.userData.own&&!o.isSprite)return;if(!o.isSprite)o.geometry.dispose();[].concat(o.material).forEach(m=>{m.map&&m.map.dispose();m.dispose()})})}}
/* text signs drawn on a canvas */
function sign(txt,o){o=o||{};const c=document.createElement('canvas'),h=128,x=c.getContext('2d'),font='900 '+(o.fs||84)+'px Nunito,"Noto Sans Devanagari",sans-serif';x.font=font;const w=Math.ceil(Math.max(o.min||0,x.measureText(txt).width+56));c.width=w;c.height=h;x.font=font;
 if(o.bg!==null){x.fillStyle=o.bd||'#7a4a22';rr(x,2,2,w-4,h-4,30);x.fillStyle=o.bg||'#fff6df';rr(x,10,10,w-20,h-20,23)}
 x.fillStyle=o.fg||'#3a2316';x.textAlign='center';x.textBaseline='middle';if(o.bg===null){x.lineWidth=16;x.lineJoin='round';x.strokeStyle=o.bd||'#3a2316';x.strokeText(txt,w/2,h/2+5)}x.fillText(txt,w/2,h/2+5);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const H=o.h||.5;
 const m=o.flat?new THREE.Mesh(new THREE.PlaneGeometry(H*w/h,H),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false,side:THREE.DoubleSide})):new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,fog:false,depthTest:!o.top}));
 if(!o.flat){m.scale.set(H*w/h,H,1);if(o.top)m.renderOrder=9}else m.userData.own=1;return m}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.fill()}
/* camera: fits a box of w x h around target t into the free part of the screen */
let view={t:V(0,2,0),w:16,h:8,el:14,az:0},cur=null,free={x:0,y:0,w:1,h:1},SW=1,SH=1;
function want(){const f=Math.tan(cam.fov*Math.PI/360)*2,ppu=Math.min(free.w*.95/view.w,free.h*.95/view.h),d=SH/(f*ppu),e=view.el*Math.PI/180,a=view.az*Math.PI/180;
 return{t:view.t.clone(),p:V(view.t.x+d*Math.cos(e)*Math.sin(a),Math.max(.7,view.t.y+d*Math.sin(e)),view.t.z+d*Math.cos(e)*Math.cos(a)),ox:SW/2-(free.x+free.w/2),oy:SH/2-(free.y+free.h/2)}}
function look(v,cut){view=Object.assign({el:20,az:0},v);if(cut||!cur)cur=want()}
function size(f){SW=innerWidth;SH=innerHeight;free=f||{x:0,y:0,w:SW,h:SH};if(R){R.setPixelRatio(Math.min(devicePixelRatio||1,1.6)*ratio);R.setSize(SW,SH,false)}cam.aspect=SW/SH}
function cheer(p){golu.cheer=1.4;confetti.visible=true;const P=p||golu.g.position.clone().setY(golu.g.position.y+2.2),q=[],o=new THREE.Object3D();for(let i=0;i<90;i++)q.push([(Math.random()-.5)*5,2+Math.random()*4,(Math.random()-.5)*4,Math.random()*6]);
 tw(1.9,k=>{const t=k*1.9;for(let i=0;i<90;i++){const v=q[i];o.position.set(P.x+v[0]*t,P.y+v[1]*t-3.6*t*t,P.z+v[2]*t);o.rotation.set(v[3]+t*7,v[3]*2+t*5,0);o.scale.setScalar(1-k*k*k);o.updateMatrix();confetti.setMatrixAt(i,o.matrix)}confetti.instanceMatrix.needsUpdate=true},()=>confetti.visible=false).run=-1}
function frame(ms){const dt=Math.min(.05,(ms-last)/1000||0);const raw=ms-last;last=ms;step(dt);
 if(R&&ready){fr++;if(raw<400)slow+=(raw-slow)*.05;if(fr>90&&slow>30){fr=0;if(ratio>.95)ratio=.75;else if(sun.castShadow&&R.shadowMap.enabled){sun.castShadow=false}else if(ratio>.6)ratio=.55;size(free);slow=16}}
 requestAnimationFrame(frame)}
function step(dt){time+=dt;sway.value=time;if(!ready)return;
 for(let i=0;i<tweens.length;i++){const e=tweens[i];if(e.run!==run&&e.run!==-1){tweens.splice(i--,1);continue}e.t+=dt;if(e.t<0)continue;const k=Math.min(1,e.t/e.d);e.f&&e.f(k);if(k>=1){tweens.splice(i--,1);e.done&&e.done()}}
 goluTick(dt);clouds.forEach(c=>{c.position.x+=dt*.22;if(c.position.x>56)c.position.x=-56});baloons.forEach((b,i)=>b.position.y=b.userData.y+Math.sin(time*.5+i*2)*.35);
 if(W3.tick)W3.tick(dt,time);
 const w=want(),k=1-Math.exp(-dt*3.4);cur=cur||w;cur.p.lerp(w.p,k);cur.t.lerp(w.t,k);cur.ox+=(w.ox-cur.ox)*k;cur.oy+=(w.oy-cur.oy)*k;
 {const d=cur.p.distanceTo(cur.t);scene.fog.near=d+22;scene.fog.far=d+95}
 cam.position.copy(cur.p);cam.lookAt(cur.t);cam.setViewOffset(SW,SH,cur.ox,cur.oy,SW,SH);
 sun.target.position.copy(cur.t).setY(0);sun.position.set(cur.t.x-11,24,cur.t.z+15);
 if(R)R.render(scene,cam)}
const ray=new THREE.Raycaster();
function tap(x,y){if(!ready||!picks.length)return;cam.updateMatrixWorld();ray.setFromCamera({x:x/SW*2-1,y:1-y/SH*2},cam);let best=null;picks.forEach(p=>{const h=ray.intersectObject(p.o,true)[0];if(h&&(!best||h.distance<best.d))best={d:h.distance,f:p.f}});if(best)best.f()}
async function init(){
 const c=document.getElementById('gl');try{R=new THREE.WebGLRenderer({canvas:c,antialias:true,powerPreference:'high-performance'});R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap}catch(e){R=null}
 const r=await fetch('bazaar.bin');if(!r.ok)throw Error('bazaar '+r.status);unpack(await r.arrayBuffer());build();ready=true;size();look(view,true);
 let dn=null;c.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);c.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<14)tap(e.clientX,e.clientY);dn=null});
 requestAnimationFrame(frame);return !!R}
return{V,GE,M,scene,cam,dyn,mesh,sign,balloon,tw,move,clear,look,size,cheer,init,step,tap,pick:(o,f)=>picks.push({o,f}),unpick:o=>{picks=picks.filter(p=>p.o!==o)},get ready(){return ready},get golu(){return golu},get R(){return R},set R(v){R=v},bg:baloons}
})();
