import * as THREE from 'three';

/* ============ SAMPLE ARTWORK DATA (replace with client inventory) ============ */
const ARTISTS=[
 {name:'Meera Kade',bio:'Fictional sample artist. Meera Kade works between pigment, architecture and memory, building quiet fields of colour that shift as the visitor moves.'},
 {name:'Jonas Feld',bio:'Fictional sample artist. Jonas Feld composes with grids, interruptions and found geometry, treating the canvas as a measured room.'},
 {name:'Aiko Tan',bio:'Fictional sample artist. Aiko Tan paints figures reduced to gesture and silhouette, leaving faces deliberately unresolved.'},
 {name:'Ruth Okafor',bio:'Fictional sample artist. Ruth Okafor layers textile patterns, torn paper and oil stick into dense contemporary surfaces.'},
 {name:'Elio Marchetti',bio:'Fictional sample artist. Elio Marchetti stages surreal interiors where objects behave like memories rather than things.'},
 {name:'Sana Iqbal',bio:'Fictional sample artist. Sana Iqbal explores monochrome, repetition and the single decisive mark.'},
 {name:'Tomas Lind',bio:'Fictional sample artist. Tomas Lind builds sculptural reliefs from plaster, pigment and shadow.'},
 {name:'Priya Nair',bio:'Fictional sample artist. Priya Nair illustrates coastal cities in saturated colour and flattened perspective.'}];
const STYLES=['Abstract','Expressionist','Minimalist','Geometric','Modern Portrait','Surrealist','Textured Canvas','Mixed Media','Monochromatic','Contemporary Illustration','Sculptural Relief','Conceptual'];
const TITLES=['Slow Architecture','Field of Interruptions','The Quiet Figure','Harbour Grammar','Room With No Door','One Mark, Repeated','Plaster Weather','Monsoon Postcard','Vermilion Study','Night Market','Almost a Landscape','Grid / Break','Her Profile, Turning','Floating Stair','Torn Atlas','Black on Bone','Coastal Geometry','Relief for a Wall','Instructions for Looking','Golden Hour, Interior','The Long Return'];
const MEDIUMS=['Oil and cold wax on linen','Acrylic and oil stick on canvas','Pigment and gesso on board','Enamel on aluminium panel','Oil on canvas','Mixed media on paper','Plaster, pigment and resin','Gouache and ink on paper','Charcoal and acrylic on canvas','Digital print, hand-finished'];
const ARTWORKS=TITLES.map((title,i)=>{
 const side=i===20?'end':(i%2===0?'left':'right');
 const slot=Math.floor(i/2); // 0..9 per side
 return {id:'art-'+(i+1),title,artist:ARTISTS[i%ARTISTS.length].name,style:STYLES[i%STYLES.length],
  medium:MEDIUMS[i%MEDIUMS.length],year:2018+(i%8),side,slot,
  description:`A sample ${STYLES[i%STYLES.length].toLowerCase()} work presented as demonstration content for this virtual exhibition. Its surface rewards slow looking: passages that read as flat from the entrance open into layered marks at close range.`,
  inspiration:'Drawn from the rhythm of walking a narrow gallery — glimpses caught over a shoulder, then revisited on the return journey.',
  interpretation:'The work holds two readings at once: a composed image from a distance, and a record of gestures up close. Neither cancels the other.',
  details:`Sample artwork ${i+1} of 21 · Fictional artist · Replace via the ARTWORKS data array in script.js.`,
  curator:`Placed ${side==='end'?'as the closing statement at the sealed end of the passage':('on the '+side+' wall so it is first seen obliquely, then frontally on the walk back')}, “${title}” anchors this stretch of the curve.`};
});

/* ============ PATH: gentle curve, single route ============ */
const LEN=52, HALF_W=2.25, WALL_H=3.7;
function pathPoint(u){ // u 0..1, gentle S-less bend to the right
  return new THREE.Vector3(7.5*u*u,0,-LEN*u);
}
function pathTangent(u){const a=pathPoint(Math.max(0,u-.002)),b=pathPoint(Math.min(1,u+.002));return b.sub(a).normalize();}
function pathNormal(u){const t=pathTangent(u);return new THREE.Vector3(-t.z,0,t.x);} // left normal
const SAMPLES=[];for(let i=0;i<=200;i++)SAMPLES.push(pathPoint(i/200));
function nearestU(p){let best=0,bd=1e9;for(let i=0;i<SAMPLES.length;i++){const d=SAMPLES[i].distanceToSquared(p);if(d<bd){bd=d;best=i;}}return best/200;}

/* ============ RENDERER / SCENE ============ */
const canvas=document.getElementById('scene');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xe7dfcf);
scene.fog=new THREE.Fog(0xe7dfcf,26,70);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.05,160);
let qualityMode='Auto',qualityTier=innerWidth<760?1:0; //0 high 1 balanced 2 low
function applyQuality(){
  const pr=[Math.min(devicePixelRatio,1.75),Math.min(devicePixelRatio,1.35),1][qualityTier];
  renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight);
  renderer.shadowMap.enabled=qualityTier<2;
  document.getElementById('qualityBtn').textContent='Quality: '+qualityMode+(qualityMode==='Auto'?' · '+['High','Balanced','Low'][qualityTier]:'');
  scene.traverse(o=>{if(o.material)o.material.needsUpdate=true;});
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();applyQuality();});

/* ============ PROCEDURAL TEXTURES ============ */
function seeded(seed){let s=seed*9973+12345;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function makeCanvas(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c;}
function grain(ctx,w,h,r,n,alpha){for(let i=0;i<n;i++){const g=200+r()*55|0;ctx.fillStyle=`rgba(${g},${g-8},${g-22},${alpha})`;ctx.fillRect(r()*w,r()*h,1.4,1.4);}}
const concreteTex=new THREE.CanvasTexture(makeCanvas(512,512,(x,w,h)=>{const r=seeded(7);
  x.fillStyle='#e8e0d0';x.fillRect(0,0,w,h);
  for(let i=0;i<46;i++){const gx=r()*w,gy=r()*h,gr=40+r()*150;const gr2=x.createRadialGradient(gx,gy,0,gx,gy,gr);
    gr2.addColorStop(0,`rgba(${205+r()*30|0},${195+r()*25|0},${170+r()*25|0},.16)`);gr2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr2;x.fillRect(0,0,w,h);}
  grain(x,w,h,r,26000,.10);
  x.strokeStyle='rgba(120,108,88,.20)';x.lineWidth=1;
  for(let i=0;i<7;i++){x.beginPath();let px=r()*w,py=0;x.moveTo(px,py);while(py<h){py+=30+r()*40;px+=(r()-.5)*22;x.lineTo(px,py);}x.stroke();}
  // formwork tie holes
  x.fillStyle='rgba(105,95,78,.35)';for(const px of[128,384])for(const py of[128,384]){x.beginPath();x.arc(px,py,5,0,7);x.fill();}
}));
concreteTex.wrapS=concreteTex.wrapT=THREE.RepeatWrapping;concreteTex.colorSpace=THREE.SRGBColorSpace;concreteTex.anisotropy=8;
const floorTex=new THREE.CanvasTexture(makeCanvas(512,512,(x,w,h)=>{const r=seeded(21);
  x.fillStyle='#9b968c';x.fillRect(0,0,w,h);
  for(let i=0;i<60;i++){const gx=r()*w,gy=r()*h,gr=30+r()*130;const g=x.createRadialGradient(gx,gy,0,gx,gy,gr);
    g.addColorStop(0,`rgba(${140+r()*50|0},${135+r()*45|0},${125+r()*40|0},.18)`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,w,h);}
  grain(x,w,h,r,30000,.09);
  x.strokeStyle='rgba(70,66,60,.55)';x.lineWidth=3;x.strokeRect(0,0,w,h);
  x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=1;x.strokeRect(3,3,w-6,h-6);
}));
floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.colorSpace=THREE.SRGBColorSpace;floorTex.anisotropy=8;

/* ---- artwork painting generator: 12 distinct styles ---- */
const PALETTES=[['#a4552f','#d9b26a','#43513f','#ece2cf','#2c2620'],['#274156','#c96f3b','#e5d7bd','#7d8b74','#171512'],
 ['#e9e1d1','#b7ab93','#3a352c','#a4552f','#f6f1e6'],['#1f3a3d','#d9a441','#e8ddc8','#9c3d2e','#f2ead8'],
 ['#d8c6a5','#8c4a32','#2e2a26','#c9a86a','#f0e7d6'],['#3d4a63','#d9b26a','#b5542f','#e6dcc6','#14161c'],
 ['#7a6a52','#cbbaa5','#ece2cf','#4c4234','#a4552f'],['#e4d8c2','#a4552f','#43513f','#274156','#d9b26a'],
 ['#111110','#e9e4d8','#5a574f','#2b2b28','#cfc9ba'],['#e2703a','#f2c14e','#2e6f73','#f4ead8','#7c2d3e'],
 ['#ddd3bf','#8a7a5c','#3a352c','#b09a72','#f4efe2'],['#ece5d8','#1c1a17','#a4552f','#8a7a5c','#d9cdb2']];
function paintArtwork(art,index){
 const r=seeded(index*31+5),pal=PALETTES[index%PALETTES.length];
 const W=640,H=480;
 return makeCanvas(W,H,(x,w,h)=>{
  x.fillStyle=pal[4];x.fillRect(0,0,w,h);
  const style=index%12;
  if(style===0){for(let i=0;i<9;i++){x.fillStyle=pal[i%4];x.globalAlpha=.75;x.beginPath();
    x.ellipse(r()*w,r()*h,60+r()*190,40+r()*130,r()*3,0,7);x.fill();}x.globalAlpha=1;}
  else if(style===1){x.lineCap='round';for(let i=0;i<130;i++){x.strokeStyle=pal[i%4];x.globalAlpha=.5+r()*.5;
    x.lineWidth=4+r()*26;x.beginPath();const sx=r()*w,sy=r()*h;x.moveTo(sx,sy);
    x.quadraticCurveTo(sx+(r()-.5)*300,sy+(r()-.5)*220,sx+(r()-.5)*420,sy+(r()-.5)*300);x.stroke();}x.globalAlpha=1;}
  else if(style===2){x.fillStyle=pal[0];x.fillRect(0,0,w,h);x.fillStyle=pal[3];
    x.fillRect(w*.18,h*.62,w*.64,5);x.beginPath();x.arc(w*.68,h*.34,54,0,7);x.fill();
    x.fillStyle=pal[2];x.fillRect(w*.18,h*.2,3,h*.42);}
  else if(style===3){for(let i=0;i<26;i++){x.fillStyle=pal[i%4];x.globalAlpha=.9;
    if(i%3===0){x.beginPath();x.arc(r()*w,r()*h,24+r()*90,0,7);x.fill();}
    else if(i%3===1)x.fillRect(r()*w*.85,r()*h*.85,40+r()*190,26+r()*120);
    else{x.beginPath();const px=r()*w,py=r()*h;x.moveTo(px,py);x.lineTo(px+90+r()*160,py+40+r()*90);x.lineTo(px+20,py+120+r()*110);x.fill();}}x.globalAlpha=1;}
  else if(style===4){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,pal[0]);g.addColorStop(1,pal[3]);
    x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle=pal[2];
    x.beginPath();x.ellipse(w*.52,h*.4,86,118,-.08,0,7);x.fill(); // head
    x.beginPath();x.ellipse(w*.52,h*1.02,215,170,0,Math.PI,0);x.fill(); // shoulders
    x.fillStyle=pal[1];x.beginPath();x.ellipse(w*.60,h*.36,58,96,.15,0,7);x.globalAlpha=.55;x.fill();x.globalAlpha=1;
    x.strokeStyle=pal[4];x.lineWidth=5;x.beginPath();x.arc(w*.52,h*.4,132,Math.PI*1.15,Math.PI*1.75);x.stroke();}
  else if(style===5){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,pal[0]);g.addColorStop(.65,pal[3]);g.addColorStop(1,pal[2]);
    x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle=pal[1];x.beginPath();x.arc(w*.72,h*.26,58,0,7);x.fill();
    x.fillStyle=pal[4];for(let i=0;i<5;i++){x.fillRect(w*(.12+i*.16),h*(.55+((i*37)%20)/100),54,h*.4);}
    x.strokeStyle=pal[4];x.lineWidth=7;x.beginPath();x.moveTo(w*.1,h*.78);
    for(let i=1;i<=8;i++)x.lineTo(w*(.1+i*.1),h*(.78-((i%2)?.16:0)));x.stroke();
    x.fillStyle=pal[2];x.beginPath();x.ellipse(w*.3,h*.3,70,26,-.4,0,7);x.fill();}
  else if(style===6){for(let i=0;i<2400;i++){x.fillStyle=pal[i%4];x.globalAlpha=.25+r()*.6;
      x.fillRect(r()*w,r()*h,8+r()*46,3+r()*10);}x.globalAlpha=1;
    x.strokeStyle=pal[3];x.lineWidth=14;x.beginPath();x.moveTo(0,h*.72);
    x.bezierCurveTo(w*.3,h*.4,w*.65,h*.95,w,h*.55);x.stroke();}
  else if(style===7){for(let i=0;i<34;i++){x.save();x.translate(r()*w,r()*h);x.rotate((r()-.5)*.9);
      x.fillStyle=pal[i%5];x.globalAlpha=.82;x.fillRect(-70,-46,70+r()*150,46+r()*100);x.restore();}
    x.globalAlpha=1;x.fillStyle=pal[4];x.font='700 44px Archivo,sans-serif';x.fillText('ATLAS',34,h-36);}
  else if(style===8){x.fillStyle=pal[1];x.fillRect(0,0,w,h);x.strokeStyle=pal[0];x.lineCap='round';
    for(let i=0;i<17;i++){x.lineWidth=3+i*1.6;x.globalAlpha=.16+i*.045;x.beginPath();
      x.moveTo(w*.14,h*(.14+i*.045));x.bezierCurveTo(w*.4,h*(.02+i*.05),w*.62,h*(.3+i*.04),w*.88,h*(.12+i*.045));x.stroke();}
    x.globalAlpha=1;x.fillStyle=pal[0];x.beginPath();x.arc(w*.8,h*.78,34,0,7);x.fill();}
  else if(style===9){x.fillStyle=pal[2];x.fillRect(0,0,w,h*.62);x.fillStyle=pal[3];x.fillRect(0,h*.62,w,h*.38);
    x.fillStyle=pal[1];x.beginPath();x.arc(w*.78,h*.24,64,0,7);x.fill();
    for(let i=0;i<8;i++){x.fillStyle=pal[i%2?0:4];const bw=52+r()*60,bh=90+r()*170;
      x.fillRect(28+i*76,h*.62-bh,bw,bh);x.fillStyle=pal[3];
      for(let wy=0;wy<5;wy++)for(let wx=0;wx<3;wx++)if(r()>.4)x.fillRect(38+i*76+wx*20,h*.62-bh+14+wy*30,9,13);}
    x.strokeStyle=pal[4];x.lineWidth=6;x.beginPath();x.moveTo(0,h*.8);
    for(let i=1;i<=10;i++)x.lineTo(w*i/10,h*(.8-((i%2)?.05:0)));x.stroke();}
  else if(style===10){x.fillStyle=pal[0];x.fillRect(0,0,w,h);
    for(let i=0;i<12;i++){const cx=w*(.14+ (i%4)*.24),cy=h*(.22+Math.floor(i/4)*.28);
      const g=x.createRadialGradient(cx-16,cy-18,4,cx,cy,74);g.addColorStop(0,pal[4]);g.addColorStop(.7,pal[1]);g.addColorStop(1,pal[2]);
      x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,58,44,r()*.8,0,7);x.fill();
      x.strokeStyle='rgba(40,34,26,.45)';x.lineWidth=3;x.stroke();}}
  else{x.fillStyle=pal[0];x.fillRect(0,0,w,h);x.strokeStyle=pal[1];x.lineWidth=2;
    for(let i=0;i<9;i++){x.strokeRect(46+i*22,42+i*18,w-92-i*44,h-84-i*36);}
    x.fillStyle=pal[2];x.beginPath();x.arc(w/2,h/2,44,0,7);x.fill();
    x.fillStyle=pal[1];x.font='600 25px Archivo,sans-serif';x.textAlign='center';
    x.fillText('LOOK  ·  WALK  ·  RETURN',w/2,h-34);x.textAlign='left';}
  // canvas weave + vignette for realism
  grain(x,w,h,r,9000,.05);
  const v=x.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,w*.72);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,24,16,.20)');x.fillStyle=v;x.fillRect(0,0,w,h);
 });
}

/* ============ CORRIDOR GEOMETRY ============ */
const SEG=104;
function stripGeometry(offsetA,yA,offsetB,yB,uvScale=1){
 const pos=[],nor=[],uv=[],idx=[];
 for(let i=0;i<=SEG;i++){const u=i/SEG,c=pathPoint(u),n=pathNormal(u);
  const a=c.clone().addScaledVector(n,offsetA);a.y=yA;
  const b=c.clone().addScaledVector(n,offsetB);b.y=yB;
  pos.push(a.x,a.y,a.z,b.x,b.y,b.z);
  const t=pathTangent(u);let normal;
  if(yA===yB)normal=new THREE.Vector3(0,yA===0?1:-1,0);
  else normal=n.clone().multiplyScalar(offsetA>0?-1:1);
  nor.push(normal.x,normal.y,normal.z,normal.x,normal.y,normal.z);
  uv.push(u*LEN/3*uvScale,0,u*LEN/3*uvScale,Math.abs(yB-yA||offsetB-offsetA)/3*uvScale);
  if(i<SEG){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}}
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g;
}
const wallMat=new THREE.MeshStandardMaterial({map:concreteTex,roughness:.92,metalness:0});
const wallMat2=wallMat.clone();wallMat2.color=new THREE.Color(0xf3ecdd);
const floorMat=new THREE.MeshPhysicalMaterial({map:floorTex,roughness:.32,metalness:.05,clearcoat:.55,clearcoatRoughness:.28,envMapIntensity:.7});
const ceilMat=new THREE.MeshStandardMaterial({color:0xf1eadc,roughness:.95});
function addStrip(geo,mat,shadow=true){const m=new THREE.Mesh(geo,mat);m.receiveShadow=shadow;scene.add(m);return m;}
addStrip(stripGeometry(-HALF_W,0,HALF_W,0),floorMat);
addStrip(stripGeometry(HALF_W,0,HALF_W,WALL_H),wallMat);       // left wall (normal inward)
addStrip(stripGeometry(-HALF_W,WALL_H,-HALF_W,0),wallMat2);   // right wall
addStrip(stripGeometry(HALF_W,WALL_H,-HALF_W,WALL_H),ceilMat,false);
// skirting + ceiling cove strips + centre floor inlay line
const darkMat=new THREE.MeshStandardMaterial({color:0x35302a,roughness:.6,metalness:.25});
const brassMat=new THREE.MeshStandardMaterial({color:0xa98a54,roughness:.32,metalness:.9});
addStrip(stripGeometry(HALF_W-.02,0,HALF_W-.02,.14),darkMat,false);
addStrip(stripGeometry(-HALF_W+.02,.14,-HALF_W+.02,0),darkMat,false);
addStrip(stripGeometry(-.035,.012,.035,.012),brassMat,false);
// end wall (closed) + entrance wall with opening glow
function endWall(u,flip){
 const c=pathPoint(u),n=pathNormal(u),t=pathTangent(u);
 const g=new THREE.Group();g.position.copy(c);g.rotation.y=Math.atan2(t.x,t.z)+(flip?Math.PI:0);
 const wall=new THREE.Mesh(new THREE.BoxGeometry(HALF_W*2+.6,WALL_H,.25),wallMat);
 wall.position.y=WALL_H/2;wall.receiveShadow=true;g.add(wall);scene.add(g);return g;
}
const endGroup=endWall(1,false);
const startGroup=endWall(0,true);
// entrance doorway glow + title on entrance wall (inside face)
(function(){const glow=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.9),
  new THREE.MeshBasicMaterial({color:0xfff3da}));
 glow.position.set(0,1.45,.14);startGroup.add(glow);
 const frame=new THREE.Mesh(new THREE.BoxGeometry(2.3,3.05,.08),darkMat);
 frame.position.set(0,1.52,.1);startGroup.add(frame);glow.position.z=.15;})();

/* ceiling track + fixtures */
const fixtureGeo=new THREE.CylinderGeometry(.045,.06,.16,12);
const fixtureMat=new THREE.MeshStandardMaterial({color:0x24211d,roughness:.45,metalness:.6});
const bulbMat=new THREE.MeshBasicMaterial({color:0xffe9c4});
const coneMat=new THREE.MeshBasicMaterial({color:0xffdfae,transparent:true,opacity:.055,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
const coneGeo=new THREE.ConeGeometry(.85,2.5,24,1,true);
for(let i=0;i<=26;i++){const u=i/26,c=pathPoint(u),n=pathNormal(u);
 const rail=new THREE.Mesh(new THREE.BoxGeometry(.07,.05,2.1),darkMat);
 rail.position.copy(c).addScaledVector(n,0);rail.position.y=WALL_H-.06;
 rail.rotation.y=Math.atan2(pathTangent(u).x,pathTangent(u).z)+Math.PI/2;scene.add(rail);
 for(const s of[-1,1]){const f=new THREE.Mesh(fixtureGeo,fixtureMat);
   f.position.copy(c).addScaledVector(n,s*1.15);f.position.y=WALL_H-.16;
   f.rotation.z=s*.5;scene.add(f);
   const bulb=new THREE.Mesh(new THREE.SphereGeometry(.032,10,8),bulbMat);
   bulb.position.copy(f.position);bulb.position.y-=.08;scene.add(bulb);
   if(i%2===0){const cone=new THREE.Mesh(coneGeo,coneMat);
     cone.position.copy(c).addScaledVector(n,s*1.55);cone.position.y=WALL_H-1.35;
     cone.rotation.z=s*.28;scene.add(cone);}}
}
/* benches (2, minimal) */
for(const u of[.34,.68]){const c=pathPoint(u),t=pathTangent(u);
 const bench=new THREE.Group();bench.position.copy(c);bench.rotation.y=Math.atan2(t.x,t.z);
 const seat=new THREE.Mesh(new THREE.BoxGeometry(.55,.09,2.2),
   new THREE.MeshStandardMaterial({color:0x8a6f4d,roughness:.55}));
 seat.position.y=.45;seat.castShadow=seat.receiveShadow=true;bench.add(seat);
 for(const dz of[-.9,.9]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.48,.42,.07),darkMat);
   leg.position.set(0,.21,dz);bench.add(leg);}
 scene.add(bench);}

/* ============ LIGHTS ============ */
scene.add(new THREE.HemisphereLight(0xfff4e0,0x8a7f6c,.95));
const sun=new THREE.DirectionalLight(0xffe8c8,1.1);
sun.position.set(14,18,10);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
sun.shadow.camera.left=-30;sun.shadow.camera.right=30;sun.shadow.camera.top=40;sun.shadow.camera.bottom=-40;
scene.add(sun);scene.add(sun.target);
for(let i=0;i<5;i++){const u=.08+i*.21,c=pathPoint(u);
 const p=new THREE.PointLight(0xffe2b8,14,15,1.9);p.position.set(c.x,WALL_H-.5,c.z);scene.add(p);}
// entrance daylight spill
const doorLight=new THREE.PointLight(0xfff0d4,20,13,1.8);
doorLight.position.copy(pathPoint(0)).y=2.2;scene.add(doorLight);

/* ============ ARTWORKS IN 3D ============ */
const frameMats=[0x211e1a,0x6e5636,0xf2ecdf,0x35302a].map(c=>
 new THREE.MeshStandardMaterial({color:c,roughness:.42,metalness:c===0x6e5636?.55:.1}));
const mountMat=new THREE.MeshStandardMaterial({color:0xf7f2e6,roughness:.9});
const labelMatBase=new THREE.MeshStandardMaterial({color:0xfbf8f1,roughness:.85});
const artMeshes=[];
function labelTexture(art){return new THREE.CanvasTexture(makeCanvas(256,160,(x,w,h)=>{
 x.fillStyle='#fbf8f1';x.fillRect(0,0,w,h);x.fillStyle='#a4552f';x.fillRect(18,16,34,3);
 x.fillStyle='#1c1a17';x.font='600 21px Archivo,sans-serif';
 const words=art.title.split(' ');let line='',ly=52;
 for(const wd of words){if((line+' '+wd).length>20){x.fillText(line,18,ly);ly+=25;line=wd;}else line=line?line+' '+wd:wd;}
 x.fillText(line,18,ly);x.fillStyle='#6d6250';x.font='15px Archivo,sans-serif';
 x.fillText(art.artist+' · '+art.year,18,ly+28);x.fillText(art.style,18,ly+50);}));}
ARTWORKS.forEach((art,i)=>{
 const canvasArt=paintArtwork(art,i);art._img=canvasArt.toDataURL('image/jpeg',.88);
 const tex=new THREE.CanvasTexture(canvasArt);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
 const big=art.side==='end';
 const w=big?2.5:(1.05+((i*37)%50)/100),h=w*(big?.62:.78);
 const group=new THREE.Group();
 const frame=new THREE.Mesh(new THREE.BoxGeometry(w+.14,h+.14,.075),frameMats[i%frameMats.length]);
 frame.castShadow=true;group.add(frame);
 const mount=new THREE.Mesh(new THREE.PlaneGeometry(w+.05,h+.05),mountMat);
 mount.position.z=.041;group.add(mount);
 const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
   new THREE.MeshStandardMaterial({map:tex,roughness:.82}));
 pic.position.z=.052;pic.userData.artIndex=i;group.add(pic);artMeshes.push(pic);
 // wall label
 const lab=new THREE.Mesh(new THREE.PlaneGeometry(.34,.21),
   new THREE.MeshStandardMaterial({map:labelTexture(art),roughness:.85}));
 lab.position.set(w/2+.30,-h/2+.12,.03);group.add(lab);
 // picture light bar
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,w*.8,10),brassMat);
 bar.rotation.z=Math.PI/2;bar.position.set(0,h/2+.16,.14);group.add(bar);
 for(const sx of[-1,1]){const arm=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.16,8),brassMat);
   arm.rotation.x=Math.PI/2.4;arm.position.set(sx*w*.32,h/2+.1,.07);group.add(arm);}
 const glow=new THREE.Mesh(new THREE.PlaneGeometry(w*1.5,h*1.7),
   new THREE.MeshBasicMaterial({color:0xffe6bb,transparent:true,opacity:.10,depthWrite:false,blending:THREE.AdditiveBlending}));
 glow.position.z=.02;group.add(glow);
 if(big){const c=pathPoint(1),t=pathTangent(1);
   group.position.set(c.x,1.85,c.z).addScaledVector(t,-.22);
   group.rotation.y=Math.atan2(-t.x,-t.z);
   art._u=1;art._pos=group.position.clone();
 }else{
   const u=.07+art.slot*.093;art._u=u;
   const c=pathPoint(u),n=pathNormal(u),s=art.side==='left'?1:-1;
   group.position.copy(c).addScaledVector(n,s*(HALF_W-.07));group.position.y=1.68;
   const facing=n.clone().multiplyScalar(-s);
   group.rotation.y=Math.atan2(facing.x,facing.z);
   art._pos=group.position.clone();art._facing=facing;
 }
 scene.add(group);art._group=group;
});

/* ============ PLAYER ============ */
const player={pos:pathPoint(.015).clone(),vel:new THREE.Vector3(),yaw:0,pitch:0,bob:0};
player.pos.y=1.65;
(function(){const t=pathTangent(.015);player.yaw=Math.atan2(-t.x,-t.z);})();
const keys={};let joy={x:0,y:0};
let mode='opening'; // opening | walk | tour
let tween=null;
function moveToArtwork(art,dur=1600){
 const target=art.side==='end'
   ? pathPoint(.94)
   : pathPoint(art._u).addScaledVector(pathNormal(art._u),art.side==='left'?.55:-.55);
 const look=art._pos.clone();
 tween={t0:performance.now(),dur,fromP:player.pos.clone(),toP:new THREE.Vector3(target.x,1.65,target.z),
   fromYaw:player.yaw,fromPitch:player.pitch,look};
}
function clampPlayer(){
 const u=nearestU(player.pos),c=pathPoint(u),n=pathNormal(u);
 const rel=player.pos.clone().sub(c);const lat=rel.dot(n);
 const maxLat=HALF_W-.55;
 if(Math.abs(lat)>maxLat)player.pos.addScaledVector(n,(Math.sign(lat)*maxLat)-lat);
 const uu=nearestU(player.pos);
 if(uu<.008)player.pos.lerp(pathPoint(.012).setY(1.65),.6);
 if(uu>.985)player.pos.lerp(pathPoint(.978).setY(1.65),.6);
 player.pos.y=1.65;
 return uu;
}

/* drag look + click select */
let dragging=false,lastX=0,lastY=0,dragDist=0,downT=0;
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;dragDist=0;downT=performance.now();canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging||mode==='opening')return;
 const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;dragDist+=Math.abs(dx)+Math.abs(dy);
 if(tour.active&&!tour.paused)return;
 player.yaw-=dx*.0032;player.pitch=THREE.MathUtils.clamp(player.pitch-dy*.0032,-1.15,1.15);});
canvas.addEventListener('pointerup',e=>{dragging=false;
 if(dragDist<7&&performance.now()-downT<450&&mode!=='opening')pickArtwork(e);});
const ray=new THREE.Raycaster();
function pickArtwork(e){
 const m=new THREE.Vector2((e.clientX/innerWidth)*2-1,-(e.clientY/innerHeight)*2+1);
 ray.setFromCamera(m,camera);
 const hit=ray.intersectObjects(artMeshes,false)[0];
 if(hit)openPanel(hit.object.userData.artIndex);
}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;
 if(e.key==='Escape'){closePanel();closeExpand();closeCollection();if(tour.active)stopTour();}});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
/* joystick */
const joyEl=document.getElementById('joystick'),knob=document.getElementById('joyKnob');
let joyId=null;
joyEl.addEventListener('pointerdown',e=>{joyId=e.pointerId;joyEl.setPointerCapture(joyId);joyMove(e);});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e);});
const joyEnd=()=>{joyId=null;joy={x:0,y:0};knob.style.transform='translate(-50%,-50%)';};
joyEl.addEventListener('pointerup',joyEnd);joyEl.addEventListener('pointercancel',joyEnd);
function joyMove(e){const r=joyEl.getBoundingClientRect();
 let dx=(e.clientX-(r.left+r.width/2))/(r.width/2),dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}joy={x:dx,y:dy};
 knob.style.transform=`translate(calc(-50% + ${dx*34}px),calc(-50% + ${dy*34}px))`;}

/* ============ UI ============ */
const $=id=>document.getElementById(id);
let currentArt=-1;
function openPanel(i){currentArt=i;const a=ARTWORKS[i];
 $('pStyle').textContent=a.style.toUpperCase()+' · SAMPLE WORK';
 $('pTitle').textContent=a.title;$('pArtist').textContent=a.artist;
 $('pImg').src=a._img;$('pMedium').textContent=a.medium;$('pYear').textContent=a.year;
 $('pDesc').textContent=a.description;$('pInsp').textContent=a.inspiration;
 $('pInterp').textContent=a.interpretation;$('pNote').textContent=a.curator;
 $('pDetails').textContent=a.details;$('artistBox').classList.add('hidden');
 $('panel').classList.remove('hidden');}
function closePanel(){$('panel').classList.add('hidden');stopAudio();}
$('panelClose').onclick=closePanel;
$('artistBtn').onclick=()=>{const a=ARTWORKS[currentArt];
 const artist=ARTISTS.find(x=>x.name===a.artist);const box=$('artistBox');
 box.innerHTML=`<h3>Artist profile</h3><p><strong>${artist.name}</strong></p><p>${artist.bio}</p><h3>Other sample works</h3>`+
  ARTWORKS.map((w,i)=>w.artist===a.artist&&i!==currentArt?`<button data-art="${i}">${w.title} · ${w.year}</button>`:'').join('');
 box.classList.remove('hidden');
 box.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{const i=+b.dataset.art;moveToArtwork(ARTWORKS[i]);openPanel(i);});};
/* expand + zoom */
let zoom=1,panX=0,panY=0;
function setZoom(){$('expandImg').style.transform=`translate(${panX}px,${panY}px) scale(${zoom})`;
 $('zoomLabel').textContent=Math.round(zoom*100)+'%';}
$('expandBtn').onclick=()=>{const a=ARTWORKS[currentArt];
 $('expandImg').src=a._img;$('expandTitle').textContent=a.title+' — '+a.artist;
 zoom=1;panX=panY=0;setZoom();$('expand').classList.remove('hidden');};
function closeExpand(){$('expand').classList.add('hidden');}
$('expandClose').onclick=closeExpand;
$('zoomIn').onclick=()=>{zoom=Math.min(4,zoom*1.3);setZoom();};
$('zoomOut').onclick=()=>{zoom=Math.max(1,zoom/1.3);if(zoom===1)panX=panY=0;setZoom();};
$('zoomReset').onclick=()=>{zoom=1;panX=panY=0;setZoom();};
(function(){const stage=$('expandStage');let drag=null;const pts=new Map();let pinchD=0;
 stage.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   drag={x:e.clientX,y:e.clientY};stage.setPointerCapture(e.pointerId);});
 stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pts.size===2){const[a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);
     if(pinchD)zoom=THREE.MathUtils.clamp(zoom*d/pinchD,1,4);pinchD=d;setZoom();return;}
   if(drag&&zoom>1){panX+=e.clientX-drag.x;panY+=e.clientY-drag.y;setZoom();}
   drag={x:e.clientX,y:e.clientY};});
 const end=e=>{pts.delete(e.pointerId);pinchD=0;drag=null;};
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('wheel',e=>{e.preventDefault();
   zoom=THREE.MathUtils.clamp(zoom*(e.deltaY<0?1.12:.89),1,4);setZoom();},{passive:false});})();
/* audio guide */
let speaking=false;
function stopAudio(){if(speechSynthesis)speechSynthesis.cancel();speaking=false;$('audioBtn').textContent='▶ AUDIO GUIDE';}
$('audioBtn').onclick=()=>{if(speaking){stopAudio();return;}
 const a=ARTWORKS[currentArt];
 const u=new SpeechSynthesisUtterance(`${a.title}, by ${a.artist}. ${a.style}, ${a.year}. ${a.description} Curator's note. ${a.curator}`);
 u.rate=.96;u.onend=stopAudio;speechSynthesis.speak(u);speaking=true;$('audioBtn').textContent='■ STOP AUDIO';};
/* ambient sound */
let audioCtx=null,ambientOn=false,ambientNodes=null;
$('soundBtn').onclick=()=>{ambientOn=!ambientOn;
 $('soundBtn').textContent=ambientOn?'Sound on':'Sound off';
 $('soundBtn').setAttribute('aria-pressed',ambientOn);
 if(ambientOn){audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
   audioCtx.resume();
   const len=audioCtx.sampleRate*3,buf=audioCtx.createBuffer(1,len,audioCtx.sampleRate);
   const d=buf.getChannelData(0);let last=0;
   for(let i=0;i<len;i++){const white=Math.random()*2-1;last=(last+.02*white)/1.02;d[i]=last*2.4;}
   const src=audioCtx.createBufferSource();src.buffer=buf;src.loop=true;
   const filt=audioCtx.createBiquadFilter();filt.type='lowpass';filt.frequency.value=420;
   const gain=audioCtx.createGain();gain.gain.value=.05;
   src.connect(filt).connect(gain).connect(audioCtx.destination);src.start();
   ambientNodes={src,gain};
 }else if(ambientNodes){ambientNodes.gain.gain.linearRampToValueAtTime(0,audioCtx.currentTime+.4);
   const n=ambientNodes;setTimeout(()=>n.src.stop(),500);ambientNodes=null;}};
/* collection */
function closeCollection(){$('collection').classList.add('hidden');}
$('collClose').onclick=closeCollection;
(function(){const styles=['All',...new Set(ARTWORKS.map(a=>a.style))];
 $('filters').innerHTML=styles.map((s,i)=>`<button class="chip${i===0?' accent':''}" data-f="${s}">${s}</button>`).join('');
 const render=f=>{$('grid').innerHTML=ARTWORKS.map((a,i)=>f==='All'||a.style===f?
   `<button class="card" data-art="${i}"><img src="${a._img}" alt=""><strong>${a.title}</strong><span>${a.artist} · ${a.style} · ${a.year}</span></button>`:'').join('');
   $('grid').querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{
     const i=+b.dataset.art;closeCollection();enterGallery();moveToArtwork(ARTWORKS[i],2200);openPanel(i);});};
 render('All');
 $('filters').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{
   $('filters').querySelectorAll('.chip').forEach(c=>c.classList.remove('accent'));
   b.classList.add('accent');render(b.dataset.f);});})();
/* enter / exit */
function enterGallery(){mode='walk';
 $('opening').classList.add('hidden');$('topbar').classList.remove('hidden');
 $('bottombar').classList.remove('hidden');$('hint').classList.remove('hidden');
 if(matchMedia('(pointer:coarse)').matches)$('joystick').classList.remove('hidden');
 setTimeout(()=>$('hint').classList.add('hidden'),6000);}
$('enterBtn').onclick=enterGallery;
$('exploreBtn').onclick=()=>$('collection').classList.remove('hidden');
$('exitBtn').onclick=()=>{stopTour();closePanel();mode='opening';
 $('opening').classList.remove('hidden');$('topbar').classList.add('hidden');
 $('bottombar').classList.add('hidden');$('joystick').classList.add('hidden');
 player.pos.copy(pathPoint(.015));player.pos.y=1.65;
 const t=pathTangent(.015);player.yaw=Math.atan2(-t.x,-t.z);player.pitch=0;};
$('qualityBtn').onclick=()=>{const modes=['Auto','High','Low'];
 qualityMode=modes[(modes.indexOf(qualityMode)+1)%3];
 if(qualityMode==='High')qualityTier=0;if(qualityMode==='Low')qualityTier=2;
 applyQuality();};
/* prev / next */
function nearestArtIndex(){const u=nearestU(player.pos);let best=0,bd=9;
 ARTWORKS.forEach((a,i)=>{const d=Math.abs(a._u-u);if(d<bd){bd=d;best=i;}});return best;}
$('prevArt').onclick=()=>{const i=Math.max(0,nearestArtIndex()-1);moveToArtwork(ARTWORKS[i]);openPanel(i);};
$('nextArt').onclick=()=>{const i=Math.min(ARTWORKS.length-1,nearestArtIndex()+1);moveToArtwork(ARTWORKS[i]);openPanel(i);};
$('prompt').onclick=()=>{const i=+$('prompt').dataset.art;openPanel(i);};

/* ============ GUIDED TOUR ============ */
const tour={active:false,paused:false,stop:0,phase:'move',t:0};
const TOUR_STOPS=[0,3,6,9,12,15,18,20];
function startTour(){enterGallery();tour.active=true;tour.paused=false;tour.stop=0;tour.phase='move';
 $('tourBar').classList.remove('hidden');$('tourPause').textContent='Pause';
 goTourStop();}
function goTourStop(){const a=ARTWORKS[TOUR_STOPS[tour.stop]];
 $('tourTitle').textContent=`Guided tour · ${tour.stop+1} / ${TOUR_STOPS.length}`;
 $('tourCaption').textContent=`${a.title} — ${a.artist}. ${a.curator}`;
 moveToArtwork(a,3400);tour.phase='move';}
function stopTour(){if(!tour.active)return;tour.active=false;tween=null;
 $('tourBar').classList.add('hidden');}
$('tourBtn').onclick=()=>tour.active?stopTour():startTour();
$('tourExit').onclick=stopTour;
$('tourPause').onclick=()=>{tour.paused=!tour.paused;
 $('tourPause').textContent=tour.paused?'Resume':'Pause';};
$('tourNext').onclick=()=>{tour.stop++;
 if(tour.stop>=TOUR_STOPS.length){stopTour();return;}goTourStop();};

/* ============ MAIN LOOP ============ */
const clock=new THREE.Clock();let elapsed=0,fpsAcc=0,fpsN=0,fpsT=0,goodT=0;
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function animate(){requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.05);elapsed+=dt;
 if(document.hidden)return;
 // opening slow dolly preview
 if(mode==='opening'){const u=.03+.05*(.5+.5*Math.sin(elapsed*.12));
   const c=pathPoint(u);camera.position.set(c.x,1.68,c.z);
   const look=pathPoint(Math.min(1,u+.12));camera.lookAt(look.x,1.55,look.z);
   renderer.render(scene,camera);return;}
 // tween (nav / tour)
 if(tween&&!(tour.active&&tour.paused)){
   const k=Math.min(1,(performance.now()-tween.t0)/tween.dur),e=ease(k);
   player.pos.lerpVectors(tween.fromP,tween.toP,e);
   const dir=tween.look.clone().sub(player.pos);
   const targetYaw=Math.atan2(-dir.x,-dir.z);
   let dy=targetYaw-tween.fromYaw;while(dy>Math.PI)dy-=Math.PI*2;while(dy<-Math.PI)dy+=Math.PI*2;
   player.yaw=tween.fromYaw+dy*e;
   player.pitch=tween.fromPitch+(Math.atan2(dir.y,Math.hypot(dir.x,dir.z))-tween.fromPitch)*e;
   if(k>=1){tween=null;
     if(tour.active){tour.phase='dwell';tour.t=0;}}}
 else if(tour.active&&!tour.paused&&tour.phase==='dwell'){
   tour.t+=dt;player.yaw+=Math.sin(elapsed*.5)*.0006;
   if(tour.t>5){tour.stop++;
     if(tour.stop>=TOUR_STOPS.length)stopTour();else goTourStop();}}
 // walking
 if(!tween&&!(tour.active&&!tour.paused)){
   const f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;
   const s=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
   const sin=Math.sin(player.yaw),cos=Math.cos(player.yaw);
   const wish=new THREE.Vector3(-sin*f+cos*s,0,-cos*f-sin*s);
   if(wish.lengthSq()>1)wish.normalize();
   player.vel.lerp(wish.multiplyScalar(2.05),1-Math.exp(-dt*7));
   player.pos.addScaledVector(player.vel,dt);
   player.bob+=player.vel.length()*dt*3.4;
 } else player.vel.multiplyScalar(.8);
 const u=clampPlayer();
 const bobY=Math.sin(player.bob)*.018*Math.min(1,player.vel.length()/1.6);
 camera.position.set(player.pos.x,1.65+bobY,player.pos.z);
 camera.rotation.order='YXZ';camera.rotation.y=player.yaw;camera.rotation.x=player.pitch;
 // progress + prompt
 $('progBar').style.width=Math.round(u*100)+'%';
 $('progLabel').textContent=Math.round(u*100)+'%';
 $('zoneLabel').textContent=u<.06?'Entrance':u>.93?'The Long Return · End wall':
   'Gallery passage · '+(u<.5?'outward':'returning');
 let near=-1,nd=3.4;
 ARTWORKS.forEach((a,i)=>{const d=a._pos.distanceTo(player.pos);if(d<nd){nd=d;near=i;}});
 if(near>=0&&$('panel').classList.contains('hidden')&&!tour.active){
   $('prompt').textContent='View “'+ARTWORKS[near].title+'”';
   $('prompt').dataset.art=near;$('prompt').classList.remove('hidden');
 }else $('prompt').classList.add('hidden');
 renderer.render(scene,camera);
 // fps + adaptive quality
 fpsAcc+=dt;fpsN++;fpsT+=dt;
 if(fpsT>.6){const fps=Math.round(fpsN/fpsAcc);
   $('fps').textContent=fps+' fps';
   if(qualityMode==='Auto'){
     if(fps<42&&qualityTier<2){qualityTier++;applyQuality();goodT=0;}
     else if(fps>57&&qualityTier>0){goodT+=fpsT;
       if(goodT>6){qualityTier--;applyQuality();goodT=0;}}
     else goodT=0;}
   fpsAcc=0;fpsN=0;fpsT=0;}
}
applyQuality();
let loadP=0;const loadInt=setInterval(()=>{loadP=Math.min(100,loadP+25);
 $('loadBar').style.width=loadP+'%';
 if(loadP>=100){clearInterval(loadInt);
   setTimeout(()=>$('loader').classList.add('hidden'),250);}},160);
animate();
