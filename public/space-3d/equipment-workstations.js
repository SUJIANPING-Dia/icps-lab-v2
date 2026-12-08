import * as THREE from './vendor/three.module.min.js';

// Mounted at floor level. Coordinates remain parallel to the room so a single
// continuous work surface can be shared by the two surgical projects.
const DARK = '#23292d', BLACK = '#161b1c', EDGE = '#41494c';
const ASH = '#e4e9e5', BLUE = '#a6cbe0', METAL = '#bcc4c4';
const screenMaterials = new Map();

function group(p, name, x = 0, y = 0, z = 0, yaw = 0) {
  const g = new THREE.Group();
  g.name = name;
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  p.add(g);
  return g;
}

function mesh(parent, geo, mat) {
  const object = new THREE.Mesh(geo, mat);
  parent.add(object);
  return object;
}

function wire(p, k, points, radius = .0025, tint = DARK) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x,y,z]) => new THREE.Vector3(x,y,z)));
  return mesh(p, new THREE.TubeGeometry(curve, points.length * 3, radius, 5, false), k.mat(tint));
}

function painted(key, fallback, width, height, draw) {
  if (screenMaterials.has(key)) return screenMaterials.get(key);
  let map;
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      draw(ctx, width, height);
      map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
    }
  }
  const mat = new THREE.MeshBasicMaterial(map ? { map, toneMapped: false } : { color: fallback });
  screenMaterials.set(key, mat);
  return mat;
}

function screenGraphic(kind) {
  return painted('display-' + kind, kind === 'TonView' ? DARK : '#c6d2d9', 512, 288, (c,w,h) => {
    if (kind === 'TonView' || kind === 'laptop') {
      const gradient = c.createLinearGradient(0,0,w,h);
      gradient.addColorStop(0, '#303c45'); gradient.addColorStop(.48, '#17232d'); gradient.addColorStop(1, '#263742');
      c.fillStyle = gradient; c.fillRect(0,0,w,h);
      if (kind === 'laptop') { c.fillStyle = '#536775'; c.fillRect(0,h-7,w,7); }
      return;
    }
    // Redrawn schematic interface without captured text, patient data, or real clinical images.
    c.fillStyle = '#f2f4f2'; c.fillRect(0,0,w,h);
    c.fillStyle = '#243844'; c.fillRect(0,0,w,31);
    c.fillStyle = '#dcf2ee'; c.font = 'bold 17px sans-serif'; c.fillText(kind,18,22);
    if (kind === 'iEar') {
      c.fillStyle = '#d5dedf'; c.fillRect(0,31,77,h-31); c.fillRect(407,31,105,h-31);
      c.fillStyle = '#4a86a0'; c.fillRect(9,58,58,8);
      c.fillStyle = '#95a7ab';
      for (let i=0;i<5;i++) c.fillRect(9,80+i*19,i%2 ? 35 : 44,4);
      c.fillStyle = '#18242e'; c.fillRect(87,50,307,212);
      const grad=c.createRadialGradient(236,153,6,236,153,91);
      grad.addColorStop(0,'#7b8395'); grad.addColorStop(.53,'#62667a'); grad.addColorStop(.88,'#454758'); grad.addColorStop(1,'#2e3240');
      c.fillStyle=grad; c.beginPath(); c.ellipse(238,155,85,91,-.15,0,2*Math.PI); c.fill();
      c.strokeStyle='#8cabb1'; c.lineWidth=2; c.strokeRect(205,118,64,73);
      c.fillStyle='#a7b8bd'; c.fillRect(421,63,66,7); c.fillRect(421,85,49,5);
    } else {
      c.fillStyle='#496574'; c.fillRect(79,67,354,24);
      for(let i=0;i<6;i++) {
        c.fillStyle=i%2 ? '#dce5e6' : '#e8ecea'; c.fillRect(79,94+i*23,354,20);
        c.fillStyle='#a2b1b3'; c.fillRect(94,103+i*23,56+(i%3)*14,3);
        c.fillStyle='#7e9698'; c.fillRect(330,103+i*23,19,3);
      }
      c.fillStyle='#d1dcdc'; c.fillRect(79,246,354,11);
    }
  });
}

function plate(p,k,code,x,y,z,w=.19) {
  const g=group(p,'Project placard',x,y,z);
  const h=w*.57;
  k.box(g, '#d7e0e4', [w,.57*w,.003],[0,0,0]);
  const m=painted('placard-'+code,'#ebf0ee',384,218,(c,sw,sh)=>{
    c.fillStyle='#f1f5f4'; c.fillRect(0,0,sw,sh);
    c.fillStyle='#c2dae6'; c.beginPath(); c.moveTo(0,0); c.lineTo(sw,0); c.lineTo(sw,13); c.bezierCurveTo(sw*.55,4,sw*.35,57,0,31); c.closePath(); c.fill();
    c.fillStyle='#264d65'; c.textAlign='center'; c.font='bold 48px sans-serif'; c.fillText(code,sw/2,sh*.58);
    c.fillStyle='#365d71'; c.font='16px sans-serif'; c.fillText('iCPS LAB',sw/2,sh*.84);
  });
  const f=mesh(g,new THREE.PlaneGeometry(w,h),m);
  f.position.z=-.002; f.rotation.y=Math.PI;
  return g;
}

function keyboard(p,k,x,y,z,w) {
  const g=group(p,'Keyboard',x,y,z);
  k.box(g,'#2a3033',[w,.014,w*.355],[0,.007,0]);
  const keys=painted('keyboard','#414b4c',512,174,(c,sw,sh)=>{
    c.fillStyle='#282d30'; c.fillRect(0,0,sw,sh);
    for(let row=0;row<5;row++) for(let col=0;col<18;col++) {
      if(row===4 && col>3 && col<9) continue;
      const x=6+col*28, y=6+row*32, w=(row===4 && col===3 ? 165 : 24);
      c.fillStyle='#41474a'; c.fillRect(x,y,w,26);
      c.fillStyle='#8d9597'; c.fillRect(x+5,y+5,5,2);
    }
  });
  const top=mesh(g,new THREE.PlaneGeometry(w*.97,w*.335),keys);
  top.position.y=.0145; top.rotation.x=-Math.PI/2; top.rotation.z=Math.PI;
}

function monitor(p,k,code,x,y,z,w,yaw=0,placard=true) {
  const g=group(p,code+' display',x,y,z,yaw), h=w*.572, baseH=w*.23;
  k.box(g,DARK,[w*.40,.018,w*.26],[0,.009,0]);
  k.box(g,'#323a3d',[w*.105,baseH,w*.065],[0,baseH/2,.018]);
  const head=group(g,'Monitor housing',0,baseH+h*.5,0);
  head.rotation.x=.055;
  k.box(head,BLACK,[w,h,.022],[0,0,0]); k.box(head,DARK,[w*.73,h*.73,.028],[0,0,.018]);
  const face=mesh(head,new THREE.PlaneGeometry(w-.018,h-.018),screenGraphic(code));
  face.rotation.y=Math.PI; face.position.z=-.0117;
  for(let i=0;i<7;i++) k.box(head,EDGE,[w*.21,.003,.004],[-w*.19,h*.12-i*.008,.0332]);
  if(placard) plate(g,k,code,0,baseH+h+.048,-.003);
  return g;
}

function processor(p,k,x,y,z,w=.13) {
  const g=group(p,'Finned edge computer',x,y,z);
  k.box(g,BLACK,[w,.048,w*.83],[0,.024,0]);
  for(let i=0;i<9;i++) k.box(g,EDGE,[w*.044,.006,w*.79],[(i-4)*w*.10,.050,0]);
  k.box(g,'#65a7a8',[.010,.003,.002],[w*.27,.024,-w*.42]);
}

function notebook(p,k,x,y,z) {
  const g=group(p,'Notebook computer',x,y,z,-.025);
  k.box(g,'#38414a',[.265,.012,.171],[0,.006,0]); keyboard(g,k,0,.008,-.003,.218);
  const lid=group(g,'Laptop screen',0,.012,.073);
  lid.rotation.x=.18;
  k.box(lid,'#353b44',[.266,.158,.007],[0,.079,0]);
  const f=mesh(lid,new THREE.PlaneGeometry(.25,.142),screenGraphic('laptop'));
  f.position.set(0,.081,-.0038); f.rotation.y=Math.PI;
}

// The white exhibition heads in photos 7–9 have smooth blank faces and optical see-through glasses.
function glassesDisplay(p,k,x,z,tilt=0) {
  const g=group(p,'Display bust with optical glasses',x,0,z,tilt);
  g.scale.setScalar(1.25);
  const resin=k.mat('#f2f0e4',.01,.30);
  const rings=[[.003,.071],[.016,.075],[.034,.060],[.047,.035],[.076,.028],[.094,.034],
    [.105,.041],[.123,.054],[.147,.065],[.173,.070],[.198,.067],[.218,.057],[.232,.038],[.237,.006]];
  const shell=mesh(g,new THREE.LatheGeometry(rings.map(([h,r])=>new THREE.Vector2(r,h)),18),resin);
  shell.scale.z=.87;
  k.ellipsoid(g,resin,[.012,.021,.018],[0,.14,-.051]);
  for(const side of [-1,1]) {
    k.ellipsoid(g,resin,[.010,.016,.010],[side*.063,.15,.002]);
    k.box(g,BLACK,[.055,.010,.014],[side*.032,.172,-.052]);
    k.box(g,'#759091',[.046,.018,.004],[side*.032,.157,-.055]);
    for(const e of [-1,1]) k.box(g,DARK,[.005,.023,.007],[side*.032+e*.025,.158,-.055]);
    k.box(g,DARK,[.054,.004,.007],[side*.032,.146,-.055]);
    k.rod(g,k.mat(BLACK),[side*.061,.166,-.048],[side*.066,.156,.043],.005);
  }
  k.box(g,DARK,[.02,.008,.009],[0,.167,-.055]);
}

function earCart(p,k) {
  const g=group(p,'Blue instrument cart',-.706,0,-.022);
  const w=.50,d=.442,top=.862;
  const metal=k.mat(METAL,.48,.38);
  for(const x of [-.211,.211]) for(const z of [-.162,.162]){
    k.cylinder(g,metal,.015,.013,.043,[x,.065,z]);
    const wheel=k.cylinder(g,'#58656b',.035,.035,.022,[x,.036,z]); wheel.rotation.z=Math.PI/2;
  }
  k.box(g,'#ced5d5',[w-.014,.735,d-.018],[0,.449,0]);
  k.box(g,'#435359',[w,.032,d],[0,.107,0]);
  k.box(g,'#5b6c71',[w-.024,.69,.014],[0,.46,-d/2+.002]);
  const rows=[[.237,.211],[.410,.118],[.530,.094],[.642,.084],[.75,.094]];
  for(const [cy,h] of rows){
    k.box(g,BLUE,[w-.034,h,.022],[0,cy,-d/2-.004]);
    k.box(g,'#658392',[w*.30,.012,.009],[0,cy+h*.29,-d/2-.017]);
    k.box(g,'#c0cdd0',[w*.31,.008,.010],[0,cy+h*.24,-d/2-.021]);
  }
  k.box(g,DARK,[w,.017,d],[0,top-.046,0]);
  k.box(g,'#a8ccdc',[w,.040,d],[0,top-.019,0]);
  for(const side of [-1,1]) k.box(g,'#bdd7dd',[.010,.019,d],[side*(w/2-.005),top+.006,0]);
  const shelf=group(g,'Device tray',0,top+.001,0);
  glassesDisplay(shelf,k,-.108,.095,-.10); glassesDisplay(shelf,k,.108,.084,.05);
  processor(shelf,k,-.079,0,-.103,.091);
  k.box(shelf,'#e9e8db',[.078,.018,.033],[.049,.010,-.087]);
  const visorCase=group(shelf,'Optical equipment case',.067,.007,-.034);
  k.box(visorCase,DARK,[.111,.017,.054],[0,.008,0]);
  k.box(visorCase,BLACK,[.108,.048,.012],[0,.028,.024]).rotation.x=.18;
}

function ear(p,k) {
  monitor(p,k,'iEar',-.030,.89,.060,.454);
  k.ellipsoid(p,DARK,[.022,.013,.032],[.160,.903,-.113]);
  wire(p,k,[[0,.98,.09],[-.10,.90,.15],[-.25,.904,.16],[-.37,.887,.13],[-.44,.81,.06],[-.46,.85,-.03]],.003,'#dadbd4');
  earCart(p,k);
}

function tongue(p,k) {
  monitor(p,k,'TonView',.077,.89,.065,.432);
  keyboard(p,k,.08,.89,-.117,.268);
  k.ellipsoid(p,DARK,[.02,.013,.029],[-.105,.903,-.116]);
  notebook(p,k,-.230,.89,-.015);
  wire(p,k,[[.05,.99,.09],[.12,.90,.14],[.18,.893,.08],[.16,.896,-.05]],.0026);
}

function cloth(p,k,zStart,zEnd,worldOrigin) {
  const xs=[-.304,-.291,-.23,-.09,.07,.19,.29,.316,.323];
  const zs=Math.round((zEnd-zStart)/.065);
  const pos=[], idx=[];
  for(let j=0;j<=zs;j++) for(let i=0;i<xs.length;i++){
    const x=xs[i], z=zStart+(zEnd-zStart)*j/zs, wz=z+worldOrigin;
    const undulation=.0014*Math.sin(21*x+13*wz)+.0012*Math.cos(30*wz-14*x);
    let y=.886+undulation;
    if(i===0) y-=.035+.009*Math.sin(22*wz);
    if(i===xs.length-1) y-=.034+.005*Math.cos(23*wz);
    pos.push(x,y,z);
    if(j<zs && i<xs.length-1){ const n=j*xs.length+i; idx.push(n,n+xs.length,n+1,n+1,n+xs.length,n+xs.length+1); }
  }
  const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geom.setIndex(idx);geom.computeVertexNormals();
  mesh(p,geom,k.mat('#239672',0,.95)).name='Green instrument drape';
}

function arm(p,k,z,withBand=false) {
  const g=group(p,'Overhead instrument camera',.247,.885,z);
  const post=k.mat('#2e3639',.40,.45), black=k.mat(BLACK,.18,.50);
  k.box(g,black,[.065,.009,.056],[0,.005,0]);
  k.cylinder(g,post,.011,.014,.47,[0,.242,0]);
  k.cylinder(g,post,.009,.009,.255,[0,.558,0]);
  k.cylinder(g,black,.018,.018,.045,[0,.406,0]);
  if(withBand) k.cylinder(g,'#a43237',.014,.014,.012,[0,.377,0]);
  k.rod(g,post,[.030,.617,0],[-.270,.610,.030],.012);
  k.rod(g,post,[-.183,.612,.022],[-.340,.589,.044],.008);
  for(const [x,y,z0] of [[0,.62,0],[-.338,.588,.044]]) k.ellipsoid(g,black,[.019,.021,.016],[x,y,z0]);
  k.box(g,BLACK,[.030,.047,.029],[-.339,.562,.044]);
  k.ellipsoid(g,'#282e32',[.049,.016,.029],[-.338,.536,.044]);
  k.cylinder(g,'#496471',.01,.011,.006,[-.338,.521,.044]);
  wire(g,k,[[-.338,.561,.056],[-.315,.594,.048],[-.16,.594,.026],[-.01,.575,.008],[.015,.425,.018],[.027,.08,.018]],.0022);
}

function ringTool(p,k,x,z,angle,tweezer=false) {
  const g=group(p,tweezer?'Forceps':'Ring-handled instrument',x,.893,z,angle);
  const metal=k.mat('#b8c3be',.65,.36);
  if(tweezer) {
    for(const s of [-1,1]) {
      k.rod(g,metal,[0,0,-.079],[.008*s,.001,-.018],.0028,5);
      k.rod(g,metal,[.008*s,.001,-.018],[.004*s,.002,.079],.0024,5);
    }
    return;
  }
  for(const s of [-1,1]) {
    const ring=mesh(g,new THREE.TorusGeometry(.012,.0018,5,14),metal);
    ring.position.set(s*.0125,.0023,-.062); ring.rotation.x=Math.PI/2; ring.scale.set(.85,1.15,1);
    k.rod(g,metal,[s*.011,.002,-.049],[-s*.002,.002,.018],.0021,5);
    k.rod(g,metal,[-s*.002,.002,.018],[-s*.0025,.002,.077],.0017,5);
  }
}

function surgical(p,k,learning) {
  // Photos 1 and 19–21 show one L-counter worktop, two down-facing cameras and a common monitor.
  if(learning){
    cloth(p,k,-.34,.273,0); arm(p,k,.143);
    ringTool(p,k,-.072,.133,.88); ringTool(p,k,.055,-.05,1.03);
    ringTool(p,k,-.113,-.225,.45,true);
    processor(p,k,.141,.896,-.222,.123);
  } else {
    cloth(p,k,.156,.86,-1.20); arm(p,k,.597,true);
    ringTool(p,k,-.061,.656,.92); ringTool(p,k,.038,.429,.44,true); ringTool(p,k,-.116,.286,.69);
    const m=monitor(p,k,'iOP',.055,.875,-.061,.414,.42,false);
    keyboard(m,k,0,0,-.138,.279);
    k.ellipsoid(m,DARK,[.022,.013,.031],[-.177,.014,-.118]);
    processor(p,k,.273,.875,-.085,.098);
    plate(p,k,'iOP',.170,1.475,.602).rotation.y=Math.PI/2;
    wire(p,k,[[.12,.965,-.031],[.20,.89,-.042],[.18,.885,.061],[.10,.887,.074]],.0025);
  }
}

export function buildWorkstation(code,g,k) {
  if(code==='iEar') ear(g,k);
  else if(code==='TonView') tongue(g,k);
  else if(code==='iSLM') surgical(g,k,true);
  else if(code==='iOP') surgical(g,k,false);
  else return false;
  return true;
}
