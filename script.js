import * as THREE from 'three';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';

/* ============ ARTWORK DATA — real public-domain works (Wikimedia Commons), sample exhibition ============ */
const ARTISTS=[
 {name:'Vincent van Gogh',bio:'Dutch Post-Impressionist whose swirling brushwork and intense colour reshaped modern painting.'},
 {name:'Claude Monet',bio:'Founder of Impressionism; painted light and atmosphere in series, including the Water Lilies.'},
 {name:'Georges Seurat',bio:'French artist who developed Pointillism, building images from tiny dots of pure colour.'},
 {name:'Gustav Klimt',bio:'Austrian Symbolist known for ornamental, gold-leaf figure paintings.'},
 {name:'Edvard Munch',bio:'Norwegian Expressionist; The Scream became an icon of modern anxiety.'},
 {name:'Katsushika Hokusai',bio:'Japanese ukiyo-e master; The Great Wave is among the world\'s most recognised prints.'},
 {name:'Johannes Vermeer',bio:'Dutch Golden Age painter of quiet, luminous interiors and portraits.'},
 {name:'Leonardo da Vinci',bio:'Renaissance polymath; the Mona Lisa is the most famous portrait ever painted.'},
 {name:'Rembrandt van Rijn',bio:'Dutch Baroque master of light, shadow and human character.'},
 {name:'J. M. W. Turner',bio:'British Romantic landscape painter, precursor to Impressionism.'},
 {name:'Edgar Degas',bio:'French Impressionist famed for dancers, cafés and candid modern-life scenes.'},
 {name:'Pierre-Auguste Renoir',bio:'French Impressionist celebrated for sunlit scenes of leisure.'},
 {name:'Paul Cézanne',bio:'Post-Impressionist who rebuilt landscape with geometric structure.'},
 {name:'Paul Gauguin',bio:'Post-Impressionist Symbolist known for bold colour and Tahitian subjects.'},
 {name:'Henri de Toulouse-Lautrec',bio:'French painter of Parisian nightlife and the Moulin Rouge.'},
 {name:'Franz Marc',bio:'German Expressionist (Der Blaue Reiter) known for vividly coloured animals.'},
 {name:'Piet Mondrian',bio:'Dutch pioneer of geometric abstraction and the De Stijl grid.'},
 {name:'Kazimir Malevich',bio:'Founder of Suprematism; Black Square (1915) is a landmark of abstract art.'},
 {name:'Henri Rousseau',bio:'French naive painter of dreamlike jungle and desert scenes.'},
 {name:'Sandro Botticelli',bio:'Florentine Renaissance master of mythological painting.'}];
const ARTWORKS=[
 {id:'art-1',title:'The Starry Night',artist:'Vincent van Gogh',style:'Post-Impressionism',medium:'Oil on canvas',year:1889,side:'left',slot:0,img:'assets/art/art-01.jpg',aspect:1.253,
  description:'A landmark of Post-Impressionism by Vincent van Gogh (1889), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 1 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-2',title:'Impression, Sunrise',artist:'Claude Monet',style:'Impressionism',medium:'Oil on canvas',year:1872,side:'right',slot:0,img:'assets/art/art-02.jpg',aspect:1.289,
  description:'A landmark of Impressionism by Claude Monet (1872), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 2 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-3',title:'Water Lilies',artist:'Claude Monet',style:'Impressionism',medium:'Oil on canvas',year:1919,side:'left',slot:1,img:'assets/art/art-03.jpg',aspect:1.751,
  description:'A landmark of Impressionism by Claude Monet (1919), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 3 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-4',title:'A Sunday Afternoon on the Island of La Grande Jatte',artist:'Georges Seurat',style:'Pointillism',medium:'Oil on canvas',year:1884,side:'right',slot:1,img:'assets/art/art-04.jpg',aspect:1.502,
  description:'A landmark of Pointillism by Georges Seurat (1884), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 4 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-5',title:'The Kiss',artist:'Gustav Klimt',style:'Symbolism',medium:'Oil and gold leaf on canvas',year:1908,side:'left',slot:2,img:'assets/art/art-05.jpg',aspect:0.997,
  description:'A landmark of Symbolism by Gustav Klimt (1908), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 5 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-6',title:'The Scream',artist:'Edvard Munch',style:'Expressionism',medium:'Tempera on cardboard',year:1893,side:'right',slot:2,img:'assets/art/art-06.jpg',aspect:0.806,
  description:'A landmark of Expressionism by Edvard Munch (1893), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 6 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-7',title:'The Great Wave off Kanagawa',artist:'Katsushika Hokusai',style:'Ukiyo-e',medium:'Woodblock print',year:1831,side:'left',slot:3,img:'assets/art/art-07.jpg',aspect:1.488,
  description:'A landmark of Ukiyo-e by Katsushika Hokusai (1831), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 7 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-8',title:'Girl with a Pearl Earring',artist:'Johannes Vermeer',style:'Dutch Golden Age',medium:'Oil on canvas',year:1665,side:'right',slot:3,img:'assets/art/art-08.jpg',aspect:0.844,
  description:'A landmark of Dutch Golden Age by Johannes Vermeer (1665), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 8 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-9',title:'Mona Lisa',artist:'Leonardo da Vinci',style:'Renaissance',medium:'Oil on poplar panel',year:1506,side:'left',slot:4,img:'assets/art/art-09.jpg',aspect:0.671,
  description:'A landmark of Renaissance by Leonardo da Vinci (1506), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 9 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-10',title:'The Night Watch',artist:'Rembrandt van Rijn',style:'Baroque',medium:'Oil on canvas',year:1642,side:'right',slot:4,img:'assets/art/art-10.jpg',aspect:1.23,
  description:'A landmark of Baroque by Rembrandt van Rijn (1642), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 10 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-11',title:'The Fighting Temeraire',artist:'J. M. W. Turner',style:'Romanticism',medium:'Oil on canvas',year:1839,side:'left',slot:5,img:'assets/art/art-11.jpg',aspect:1.346,
  description:'A landmark of Romanticism by J. M. W. Turner (1839), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 11 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-12',title:'L\'Absinthe',artist:'Edgar Degas',style:'Impressionism',medium:'Oil on canvas',year:1876,side:'right',slot:5,img:'assets/art/art-12.jpg',aspect:0.729,
  description:'A landmark of Impressionism by Edgar Degas (1876), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 12 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-13',title:'Bal du moulin de la Galette',artist:'Pierre-Auguste Renoir',style:'Impressionism',medium:'Oil on canvas',year:1876,side:'left',slot:6,img:'assets/art/art-13.jpg',aspect:1.346,
  description:'A landmark of Impressionism by Pierre-Auguste Renoir (1876), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 13 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-14',title:'Mont Sainte-Victoire',artist:'Paul Cézanne',style:'Post-Impressionism',medium:'Oil on canvas',year:1904,side:'right',slot:6,img:'assets/art/art-14.jpg',aspect:1.515,
  description:'A landmark of Post-Impressionism by Paul Cézanne (1904), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 14 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-15',title:'The Yellow Christ',artist:'Paul Gauguin',style:'Symbolism',medium:'Oil on canvas',year:1889,side:'left',slot:7,img:'assets/art/art-15.jpg',aspect:0.795,
  description:'A landmark of Symbolism by Paul Gauguin (1889), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 15 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-16',title:'At the Moulin Rouge',artist:'Henri de Toulouse-Lautrec',style:'Post-Impressionism',medium:'Oil on canvas',year:1892,side:'right',slot:7,img:'assets/art/art-16.jpg',aspect:1.143,
  description:'A landmark of Post-Impressionism by Henri de Toulouse-Lautrec (1892), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 16 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-17',title:'Fate of the Animals',artist:'Franz Marc',style:'Expressionism',medium:'Oil on canvas',year:1913,side:'left',slot:8,img:'assets/art/art-17.jpg',aspect:1.372,
  description:'A landmark of Expressionism by Franz Marc (1913), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 17 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-18',title:'Victory Boogie Woogie',artist:'Piet Mondrian',style:'Geometric Abstraction',medium:'Oil and paper on canvas',year:1944,side:'right',slot:8,img:'assets/art/art-18.jpg',aspect:1.0,
  description:'A landmark of Geometric Abstraction by Piet Mondrian (1944), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 18 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-19',title:'Black Square',artist:'Kazimir Malevich',style:'Suprematism',medium:'Oil on linen',year:1915,side:'left',slot:9,img:'assets/art/art-19.jpg',aspect:1.0,
  description:'A landmark of Suprematism by Kazimir Malevich (1915), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 19 of 21.',
  curator:'Hung on the left wall of the curve in dialogue with its neighbours.'},
 {id:'art-20',title:'The Sleeping Gypsy',artist:'Henri Rousseau',style:'Naive / Surreal',medium:'Oil on canvas',year:1897,side:'right',slot:9,img:'assets/art/art-20.jpg',aspect:1.565,
  description:'A landmark of Naive / Surreal by Henri Rousseau (1897), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 20 of 21.',
  curator:'Hung on the right wall of the curve in dialogue with its neighbours.'},
 {id:'art-21',title:'The Birth of Venus',artist:'Sandro Botticelli',style:'Renaissance',medium:'Tempera on canvas',year:1485,side:'end',slot:10,img:'assets/art/art-21.jpg',aspect:1.592,
  description:'A landmark of Renaissance by Sandro Botticelli (1485), shown here as a public-domain reproduction in this sample virtual exhibition.',
  inspiration:'Presented in sequence along the curved passage so each work is first glimpsed obliquely, then seen frontally on the return walk.',
  interpretation:'Look slowly: surface, light and composition reward close inspection — use Expand and Zoom to study details.',
  details:'Public-domain reproduction via Wikimedia Commons · Sample exhibition hang 21 of 21.',
  curator:'Hung as the closing statement at the sealed end of the passage in dialogue with its neighbours.'}];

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
new RGBELoader().load('assets/env/gallery_1k.hdr',t=>{t.mapping=THREE.EquirectangularReflectionMapping;
 const pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose();});
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.05,160);
const COARSE=matchMedia('(pointer:coarse)').matches;
let qualityMode='Auto',qualityTier=(COARSE||innerWidth<900)?1:0; //0 high 1 balanced 2 low
function applyQuality(){
  const pr=(COARSE?[1.5,1.25,1]:[1.75,1.35,1]).map(v=>Math.min(devicePixelRatio,v))[qualityTier];
  renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight);
  renderer.shadowMap.enabled=qualityTier<2;
  if(typeof sun!=='undefined'){const sz=qualityTier===0?2048:1024;if(sun.shadow.mapSize.x!==sz){sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}}
  document.getElementById('qualityBtn').textContent='Quality: '+qualityMode+(qualityMode==='Auto'?' · '+['High','Balanced','Low'][qualityTier]:'');
  scene.traverse(o=>{if(o.material)o.material.needsUpdate=true;});
}
function onResize(){camera.aspect=innerWidth/innerHeight;camera.fov=innerWidth<innerHeight?72:62;camera.updateProjectionMatrix();applyQuality();}
let rzT;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(onResize,80);});
addEventListener('orientationchange',()=>setTimeout(onResize,250));
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(onResize,80);});
document.addEventListener('gesturestart',e=>e.preventDefault());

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
function pbrTex(path,srgb=false){const t=new THREE.TextureLoader().load(path);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;}
const wallMat=new THREE.MeshStandardMaterial({map:pbrTex('assets/textures/plaster_diff.jpg',true),
 roughnessMap:pbrTex('assets/textures/plaster_rough.jpg'),normalMap:pbrTex('assets/textures/plaster_nor_gl.jpg'),
 normalScale:new THREE.Vector2(.55,.55),roughness:.94,metalness:0,envMapIntensity:.35});
const wallMat2=wallMat.clone();wallMat2.color=new THREE.Color(0xf3ecdd);
const floorMat=new THREE.MeshPhysicalMaterial({map:pbrTex('assets/textures/marble_diff.jpg',true),
 roughnessMap:pbrTex('assets/textures/marble_rough.jpg'),normalMap:pbrTex('assets/textures/marble_nor_gl.jpg'),
 normalScale:new THREE.Vector2(.35,.35),roughness:.38,metalness:.04,clearcoat:.8,clearcoatRoughness:.18,envMapIntensity:1.0});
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
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0003;sun.shadow.normalBias=.025;sun.shadow.radius=4;
sun.shadow.camera.left=-16;sun.shadow.camera.right=16;sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;sun.shadow.camera.far=45;
scene.add(sun);scene.add(sun.target);
for(let i=0;i<5;i++){const u=.08+i*.21,c=pathPoint(u);
 const p=new THREE.PointLight(0xffe2b8,14,15,1.9);p.position.set(c.x,WALL_H-.5,c.z);scene.add(p);}
// entrance daylight spill
const doorLight=new THREE.PointLight(0xfff0d4,20,13,1.8);
doorLight.position.copy(pathPoint(0)).y=2.2;scene.add(doorLight);

/* ============ ARTWORKS IN 3D ============ */
const frameMats=[ // black metal, gilt, pale wood, walnut
 new THREE.MeshStandardMaterial({color:0x1b1917,roughness:.38,metalness:.75,envMapIntensity:.8}),
 new THREE.MeshStandardMaterial({color:0xa9823f,roughness:.34,metalness:.95,envMapIntensity:1.1}),
 new THREE.MeshStandardMaterial({color:0xcbb894,roughness:.58,metalness:0,envMapIntensity:.4}),
 new THREE.MeshStandardMaterial({color:0x4a3421,roughness:.5,metalness:.05,envMapIntensity:.5})];
const mountMat=new THREE.MeshStandardMaterial({color:0xf7f2e6,roughness:.9});
const labelMatBase=new THREE.MeshStandardMaterial({color:0xfbf8f1,roughness:.85});
const artMeshes=[];
function labelTexture(art){return new THREE.CanvasTexture(makeCanvas(512,320,(x,w,h)=>{
 x.fillStyle='#fbf8f1';x.fillRect(0,0,w,h);x.fillStyle='#a4552f';x.fillRect(36,32,68,6);
 x.fillStyle='#1c1a17';x.font='600 42px Archivo,sans-serif';
 const words=art.title.split(' ');let line='',ly=104;
 for(const wd of words){if((line+' '+wd).length>22){x.fillText(line,36,ly);ly+=50;line=wd;}else line=line?line+' '+wd:wd;}
 x.fillText(line,36,ly);x.fillStyle='#6d6250';x.font='30px Archivo,sans-serif';
 x.fillText(art.artist+' · '+art.year,36,ly+56);x.fillText(art.style,36,ly+100);}));}
const weaveTex=new THREE.CanvasTexture(makeCanvas(256,256,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);
 for(let i=0;i<w;i+=2){x.fillStyle=i%4?'#8a8a8a':'#767676';x.fillRect(i,0,1,h);x.fillRect(0,i,w,1);}}));
weaveTex.wrapS=weaveTex.wrapT=THREE.RepeatWrapping;weaveTex.repeat.set(6,6);
const texLoader=new THREE.TextureLoader();const artLoadQueue=[];
function loadArtTexture(art){if(art._texState)return;art._texState='loading';
 texLoader.load(art.img,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  art._picMat.map=t;art._picMat.color.set(0xffffff);art._picMat.needsUpdate=true;art._texState='done';},
  undefined,()=>{art._texState='error';});}
ARTWORKS.forEach((art,i)=>{
 art._img=art.img;
 const big=art.side==='end';
 let h=big?1.55:(1.05+((i*37)%45)/100),w=h*art.aspect;
 if(w>(big?2.7:1.85)){w=big?2.7:1.85;h=w/art.aspect;}
 const group=new THREE.Group();
 const frame=new THREE.Mesh(new THREE.BoxGeometry(w+.14,h+.14,.075),frameMats[i%frameMats.length]);
 frame.castShadow=true;group.add(frame);
 const mount=new THREE.Mesh(new THREE.PlaneGeometry(w+.05,h+.05),mountMat);
 mount.position.z=.041;group.add(mount);
 const picMat=new THREE.MeshStandardMaterial({color:0xd8d0bf,roughness:.78,bumpMap:weaveTex,bumpScale:.6,envMapIntensity:.45});
 art._picMat=picMat;
 const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),picMat);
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
 const sens=COARSE?.0044:.0032;player.yaw-=dx*sens;player.pitch=THREE.MathUtils.clamp(player.pitch-dy*sens,-1.15,1.15);});
canvas.addEventListener('pointerup',e=>{dragging=false;
 if(dragDist<(COARSE?12:7)&&performance.now()-downT<500&&mode!=='opening')pickArtwork(e);});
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
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}const dz=.12;joy=m<dz?{x:0,y:0}:{x:dx,y:dy};
 const tr=r.width/2-30;knob.style.transform=`translate(calc(-50% + ${dx*tr}px),calc(-50% + ${dy*tr}px))`;}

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
 $('panel').scrollTop=0;$('panel').classList.remove('hidden');document.body.classList.add('panel-open');}
function closePanel(){$('panel').classList.add('hidden');document.body.classList.remove('panel-open');stopAudio();}
/* swipe-down to dismiss bottom sheet (mobile) */
(function(){const p=$('panel');let sy=null;
 p.addEventListener('pointerdown',e=>{if(innerWidth<=760&&p.scrollTop<=0)sy=e.clientY;});
 p.addEventListener('pointermove',e=>{if(sy!==null&&e.clientY-sy>90){sy=null;closePanel();}});
 p.addEventListener('pointerup',()=>sy=null);p.addEventListener('pointercancel',()=>sy=null);})();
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
 if(COARSE){$('joystick').classList.remove('hidden');$('hint').textContent='Drag to look · joystick to walk · tap an artwork';}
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
 // real soft shadows follow visitor (snapped to avoid shimmer)
 const sx=Math.round(player.pos.x*2)/2,sz=Math.round(player.pos.z*2)/2;
 sun.position.set(sx+10,16,sz+7);sun.target.position.set(sx,0,sz);
 if((elapsed*2|0)!==animate._lq){animate._lq=elapsed*2|0;
   ARTWORKS.filter(a=>!a._texState).sort((a,b)=>a._pos.distanceToSquared(player.pos)-b._pos.distanceToSquared(player.pos))
    .slice(0,4).forEach(loadArtTexture);}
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
 $('loadBar').style.width=loadP+'%';$('loadTxt').textContent='Preparing the exhibition… '+loadP+'%';
 if(loadP>=100){clearInterval(loadInt);
   setTimeout(()=>$('loader').classList.add('hidden'),250);}},160);
animate();
