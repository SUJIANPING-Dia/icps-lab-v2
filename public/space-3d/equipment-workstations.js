import * as THREE from './vendor/three.module.min.js';
import { group } from './equipment-kit.js';
import { caster, chrome, graphite, ink, keyboard, monitor, mouse, notebook, processor } from './device-hardware.js';

// The two glossy resin forms in the cart share a single sculpt. Cross sections
// are [height, half width, front, back] in mm, from foot to crown, facing -z.
function bustGeometry() {
  const sections=[
    [0,92,-63,67],[4,94,-64,68],[21,94,-64,68],[38,89,-56,62],
    [51,68,-44,54],[62,53,-36,51],[82,46,-33,51],[95,45,-34,54],
    [100,43,-53,56],[103,43,-72,58],[108,44,-79,61],[118,49,-80,67],
    [125,53,-78,70],[130,55,-78,72],[135,57,-78,74],[138,58,-78,76],
    [141,60,-78,77],[147,62,-78,78],[153,64,-77,79],[157,66,-76,80],
    [162,68,-76,80],[167,69,-77,81],[174,70,-77,81],[181,71,-76,81],
    [189,71,-75,81],[196,72,-78,81],[202,72,-79,81],[211,72,-78,81],
    [223,71,-75,79],[235,68,-72,75],[246,63,-65,70],[256,54,-56,60],
    [264,43,-45,48],[270,30,-32,35],[274,14,-15,18],[275,0,0,0],
  ];
  const vertices=[], idx=[], n=64;
  for (const [j,[y,w,front,back]] of sections.entries()) {
    for(let i=0;i<n;i++) {
      const a=2*Math.PI*i/n;
      const corner=t=>y<40?Math.sign(t)*Math.abs(t)**.46:t;
      const x=w*corner(Math.sin(a));
      let z=(back+front)/2-(back-front)/2*corner(Math.cos(a));
      if (Math.cos(a)>0&&y>=100) {
        const bulge=(xc,yc,sx,sy)=>Math.exp(-(((Math.abs(x)-xc)/sx)**2+((y-yc)/sy)**2));
        z-=21*bulge(0,163,9,12)+12*bulge(0,179,8,21)+7*bulge(9,158,8,5);
        z-=6*bulge(39,165,17,15)+4*bulge(31,201,19,8);
        z+=6*bulge(29,186,18,10)+3*bulge(19,139,4,4);
        z-=4*bulge(5,141,10,2.3)+4*bulge(3,135,13,3)+2*bulge(0,113,15,7);
      }
      vertices.push(x*.001,y*.001,z*.001);
      const id=j*n+i, next=j*n+(i+1)%n;
      if(j) idx.push(id-n,id,next-n,next-n,id,next);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function glassesDisplay(p,k,shape,x,z,tilt) {
  const g=group(p,'Resin AR display',x,0,z,tilt);
  const porcelain=k.mat('#f6f6f1',.065,.104), frame=k.mat('#11151b',.22,.27);
  porcelain.envMapIntensity=1.28;
  const lens=new THREE.MeshStandardMaterial({color:'#7d9cab',roughness:.055,metalness:.35,
    opacity:.32,transparent:true,depthWrite:false});
  k.mesh(g,porcelain,shape,[0,0,0]);
  for (const s of [-1,1]) {
    k.ellipsoid(g,porcelain,[.01,.024,.014],[s*.068,.167,.002]);
    k.ellipsoid(g,'#d4d8d5',[.005,.014,.009],[s*.074,.169,.001]);
    const eye=group(g,'Optical combiner',s*.037,.186,-.089,s*-.15);
    k.round(eye,lens,[.056,.018,.003],[0,0,0],.001);
    for(const y of [-.010,.010]) k.round(eye,frame,[.061,.004,.009],[0,y,0],.0018);
    for(const x of [-.029,.029]) k.round(eye,frame,[.004,.020,.009],[x,0,0],.0019);
    k.box(eye,chrome,[.002,.016,.001],[s*.008,0,-.002]);
    k.round(eye,graphite,[.012,.017,.006],[s*.024,0,.006],.002);
    k.round(eye,frame,[.019,.026,.042],[s*.037,.001,.014]);
    k.round(g,frame,[.011,.018,.067],[s*.076,.188,-.038]).rotation.x=.06;
    k.cable(g,frame,[[s*.076,.19,-.022],[s*.077,.193,0],[s*.075,.184,.025],[s*.072,.168,.04]],.004);
  }
  k.cable(g,'#c7c7c2',[[-.017,.139,-.076],[-.008,.138,-.080],[0,.138,-.08],[.008,.138,-.08],[.017,.139,-.076]],.0008);
  k.round(g,frame,[.025,.007,.011],[0,.193,-.094],.003);
  k.cable(g,ink,[[-.077,.185,.019],[-.089,.118,.018],[-.098,.067,.033],[-.103,.006,.048]],.0017);
}

function earCart(p,k) {
  const g=group(p,'Instrument trolley',-.706,0,-.022);
  const blue=k.mat('#96c3e3',.16,.31), enamel=k.mat('#e6e5dc',.13,.38);
  const metal=k.mat(chrome,.68,.28);
  for(const x of [-.207,.207]) for(const z of [-.167,.167]) caster(g,k,x,z);
  k.round(g,enamel,[.49,.746,.419],[0,.457,.009]);
  k.box(g,graphite,[.458,.689,.018],[0,.451,-.203]);
  for(const s of [-1,1]) {
    k.round(g,enamel,[.021,.733,.031],[s*.236,.45,-.207],.003);
    k.round(g,enamel,[.061,.064,.027],[s*.197,.651,-.214],.002);
  }
  k.round(g,enamel,[.475,.03,.025],[0,.797,-.212]);
  k.round(g,metal,[.008,.097,.036],[.246,.674,-.131]);
  k.rod(g,metal,[.25,.648,-.132],[.26,.648,-.132],.012);
  for(const [low,high] of [[.111,.304],[.308,.438],[.442,.498],[.53,.585],[.690,.779]]) {
    const h=high-low;
    k.round(g,blue,[.451,h,.037],[0,low+h*.5,-.215],.011);
    k.round(g,'#6794ad',[.116,.033,.005],[0,high-.026,-.234],.002);
    k.round(g,metal,[.114,.014,.014],[0,high-.018,-.24],.003);
  }
  for(const y of [.514,.603]) for(let i=0;i<4;i++) {
    const x=(i-1.5)*.112;
    k.box(g,'#d6e0e4',[.105,.021,.01],[x,y,-.22]);
    k.box(g,'#345f82',[.022,.021,.0012],[x+.041,y,-.225]);
  }
  for(const s of [-1,0,1]) {
    k.round(g,'#bcd1d6',[.107,.061,.024],[s*.111,.652,-.216]);
    k.round(g,'#7c8f92',[.084,.014,.005],[s*.111,.640,-.228],.002);
  }
  k.round(g,graphite,[.5,.019,.437],[0,.827,0]);
  k.round(g,blue,[.5,.021,.438],[0,.852,0],.008);
  for(const s of [-1,1]) {
    k.round(g,blue,[.013,.021,.436],[s*.244,.866,0]);
    k.round(g,blue,[.488,.021,.013],[0,.866,s*.214]);
    k.round(g,graphite,[.167,.019,.014],[s*.162,.844,-.263]);
    for(const dx of [-.076,.076]) {
      k.round(g,graphite,[.016,.02,.054],[s*.162+dx,.844,-.242]);
      k.disc(g,metal,.004,.003,[s*.162+dx,.844,-.271]);
    }
  }
  const tray=group(g,'Optical accessories',0,.863);
  const shape=bustGeometry();
  glassesDisplay(tray,k,shape,-.108,.095,-.10);
  glassesDisplay(tray,k,shape,.108,.084,.05);
  processor(tray,k,-.145,0,-.055,.105).rotation.y=.24;
  k.cable(tray,ink,[[-.161,.015,-.101],[-.178,.008,-.155],[-.114,.006,-.174],[-.107,.009,-.115],
    [-.179,.011,-.132],[-.181,.004,-.188],[-.058,.012,-.159],[-.028,.010,-.166],[-.016,.008,-.170]]);
  const box=group(tray,'Open optical case',.036,0,-.052);
  k.round(box,ink,[.167,.027,.095],[0,.015,0],.012);
  k.round(box,ink,[.165,.083,.018],[0,.062,.048],.009).rotation.x=.29;
  for(const x of [-.038,.038]) k.round(box,graphite,[.043,.027,.079],[x,.039,.003],.008).rotation.x=-.15;
  const scope=group(tray,'Hand-held display',.071,.021,-.159,-.13);
  scope.rotation.z=.18;
  k.round(scope,graphite,[.021,.012,.012],[-.088,0,0],.003);
  k.round(scope,enamel,[.168,.025,.031],[0,0,0]);
  k.round(scope,metal,[.061,.067,.015],[.07,.008,-.007]).rotation.x=.22;
  k.round(scope,ink,[.055,.061,.004],[.07,.009,-.016],.002).rotation.x=.22;
  k.disc(scope,metal,.008,.003,[.018,0,-.016]);
}

function ear(p,k) {
  monitor(p,k,'iEar',-.030,.89,.060,.454);
  mouse(p,k,.160,.89,-.113);
  k.round(p,'#e9e9df',[.211,.018,.037],[-.065,.901,.18]);
  k.cable(p,'#e4e4dd',[[-.138,.9,.177],[-.247,.897,.139],[-.344,.896,.118],[-.407,.897,.04],
    [-.417,.896,-.116],[-.432,.895,-.214],[-.437,.879,-.241],
    [-.439,.786,-.252],[-.425,.613,-.258],[-.453,.277,-.259]],.004);
  earCart(p,k);
}

function tongue(p,k) {
  monitor(p,k,'TonView',.077,.89,.065,.432);
  keyboard(p,k,.08,.89,-.117,.268);
  mouse(p,k,-.105,.89,-.116);
  notebook(p,k);
  k.cable(p,ink,[[.05,.99,.09],[.12,.90,.14],[.18,.893,.08],[.16,.896,-.05]]);
  k.cable(p,ink,[[-.105,.9,-.09],[-.121,.894,-.063],[-.069,.894,-.062],[.026,.895,.03],[.11,.897,.123]]);
}

// The two independently selectable stations share a cloth. Sample the ripples
// in room coordinates to keep both halves aligned along the seam at z=-.34.
function linenMaterial() {
  const size=256, pixels=new Uint8Array(size*size*4);
  // Tileable low ridges interrupted by short cross-grain creases.
  for(let j=0;j<size;j++) for(let i=0;i<size;i++) {
    const x=i*Math.PI*2/size, z=j*Math.PI*2/size;
    const u=x+.06*Math.sin(4*z-2*x)+.012*Math.cos(13*z+7*x);
    const v=z+.04*Math.sin(7*x+z);
    const weave=Math.sin(23*u+9*v)*Math.cos(16*v-9*u)+Math.cos(39*u-11*v)*.6;
    const fold=Math.abs(Math.sin(6*u+5*v+.65*Math.cos(9*v)));
    const thread=.02*Math.sin(i*73+j*89);
    const value=.85+.045*weave-.14*Math.exp(-fold*10)+thread;
    const offset=(j*size+i)*4;
    pixels[offset]=pixels[offset+1]=pixels[offset+2]=Math.round(value*255);
    pixels[offset+3]=255;
  }
  const textile=new THREE.DataTexture(pixels,size,size);
  textile.wrapS=textile.wrapT=THREE.RepeatWrapping;
  textile.magFilter=THREE.LinearFilter;
  textile.minFilter=THREE.LinearMipmapLinearFilter;
  textile.generateMipmaps=true;
  textile.needsUpdate=true;
  return new THREE.MeshStandardMaterial({ color:'#269a76',map:textile,bumpMap:textile,bumpScale:.0018,
    roughness:.96,side:THREE.DoubleSide,vertexColors:true });
}
const linen=linenMaterial();
function drape(p,k,learning) {
  const origin=learning?0:-1.20;
  const start=learning ? -.34 : .156, end=learning ? .295 : .86;
  const xs=[-.309,-.306,-.302,-.295,-.287,...Array.from({length:31},(_,i)=>-.277+i*.0182),.278,.288,.293,.298,.301];
  const pos=[], colors=[], uv=[], idx=[], rows=40;
  for(let j=0;j<=rows;j++) for(let i=0;i<xs.length;i++){
    const x=xs[i], z=start+(end-start)*j/rows, wz=z+origin;
    const over=Math.max(0,Math.abs(x+.004)-.282);
    const far=Math.max(0,wz-.267);
    const v=.48*Math.sin(x*62+wz*41)+.32*Math.sin(x*107-wz*54)+.2*Math.sin(x*35+wz*117);
    const drop=over*2.15+far*2.9;
    uv.push((x+Math.sign(x)*over)*2.28,(wz+far*2)*2.28);
    const y=.882+.0022*v-drop*(1+.16*Math.sin(wz*36+x*22));
    pos.push(x+over*.19*v,y,z+far*.17*v);
    const val=(i===1||i===xs.length-2 ? .58 : 1)*(.934+.061*v);
    colors.push(val,val,val);
    if(j<rows&&i<xs.length-1) {
      const a=j*xs.length+i, b=a+xs.length;
      idx.push(a,b,a+1,a+1,b,b+1);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  k.mesh(p,linen,geo,[0,0,0]).name='Draped green linen';
}

function arm(p,k,z,withBand) {
  const g=group(p,'Overhead camera boom',.247,.882,z);
  const black=k.mat(ink,.41,.34), metal=k.mat(chrome,.72,.25);
  k.round(g,black,[.065,.009,.056],[0,.005,0]);
  k.cylinder(g,black,.013,.013,.399,[0,.202,0]);
  k.cylinder(g,graphite,.009,.009,withBand ? .285 : .229,[0,withBand ? .548 : .52,0]);
  for(const y of [.402,.617]) {
    k.cylinder(g,black,.019,.018,.046,[0,y,0]);
    k.cylinder(g,metal,.015,.015,.004,[0,y-.023,0]);
    k.rod(g,ink,[0,y,0],[.033,y+.007,0],.006);
    k.rod(g,ink,[.029,y-.008,0],[.031,y+.018,0],.008);
  }
  if(withBand) {
    k.cylinder(g,'#af203c',.014,.014,.014,[0,.365,0]);
    k.cylinder(g,black,.015,.017,.047,[0,.700,0]);
    k.cylinder(g,metal,.005,.005,.017,[0,.731,0]);
    k.cylinder(g,black,.017,.017,.006,[0,.739,0]);
  }
  k.rod(g,black,[.026,.617,0],[-.321,.605,.044],.012);
  k.rod(g,graphite,[-.131,.612,.017],[-.139,.612,.018],.015);
  const joint=group(g,'Angle bracket',-.317,.604,.044);
  k.disc(joint,black,.016,.025,[0,0,0]);
  k.disc(joint,metal,.005,.027,[0,0,0],8);
  k.cylinder(joint,black,.006,.010,.03,[0,-.02,0]);
  k.round(joint,graphite,[.061,.01,.029],[0,-.033,0]);
  k.round(joint,ink,[.022,.063,.032],[-.02,-.064,0]);
  k.round(joint,black,[.087,.024,.043],[-.02,-.096,0],.012);
  k.cylinder(joint,graphite,.017,.014,.008,[-.02,-.109,0],20);
  k.cylinder(joint,k.mat('#33556a',.64,.12),.011,.011,.004,[-.02,-.114,0],18);
  const lead=withBand
    ? [[.016,.005,-.114],[.011,.005,-.405],[.015,.006,-.459],[.025,.009,-.536],[.026,.014,-.644]]
    : [[-.014,.005,-.087],[-.065,.005,-.168],[-.099,.005,-.25],[-.106,.022,-.317]];
  k.cable(g,ink,[[-.348,.51,.042],[-.348,.578,.04],[-.328,.616,.054],[-.201,.612,.031],
    [-.132,.598,.022],[-.058,.471,.014],[.005,.201,.021],[.019,.016,.017],...lead],.002);
}

function instrument(p,k,x,z,yaw,type) {
  const g=group(p,type,x,.886,z,yaw);
  const steel=k.mat('#d7d8d5',.83,.21);
  const shadow=k.mat('#879396',.68,.32);
  if(type==='Tissue forceps') {
    for(const s of [-1,1]) {
      k.round(g,steel,[.003,.005,.077],[.004*s,0,-.043],.001).rotation.y=.097*s;
      k.cable(g,steel,[[s*.008,0,-.006],[s*.007,.001,.024],[s*.004,.002,.069],[s*.003,.004,.079]],.0018);
      for(let i=0;i<7;i++) k.box(g,shadow,[.0035,.001,.001],[s*(.007-i*.0003),.0025,-.012-i*.003]);
    }
    return;
  }
  for(const s of [-1,1]) {
    const hoop=k.ring(g,steel,.012,.002,[s*.0122,.001,-.062],16);
    hoop.rotation.x=Math.PI/2;
    hoop.scale.set(.84,1.19,1);
    k.cable(g,steel,[[s*.011,0,-.049],[s*.008,0,-.042],[s*.0025,s*.0007,.008],[-s*.002,0,.024]],.002,6);
    if(type==='Curved clamp') {
      k.cable(g,steel,[[-s*.002,0,.021],[-s*.0018,0,.057],[-s*.0015,.004,.076],[-s*.001,.009,.085]],.0016);
    } else {
      k.round(g,steel,[.003,.0025,.056],[-s*.002,0,.048],.001);
    }
  }
  k.cylinder(g,shadow,.0035,.0035,.0045,[0,.001,.017]);
}

function surgical(p,k,learning) {
  drape(p,k,learning);
  arm(p,k,learning ? .143 : .597,!learning);
  if(learning) {
    instrument(p,k,-.072,.133,.88,'Curved clamp');
    instrument(p,k,.055,-.05,1.03,'Surgical scissors');
    instrument(p,k,-.113,-.225,.45,'Tissue forceps');
    processor(p,k,.141,.881,-.222,.123);
  } else {
    instrument(p,k,-.061,.656,.92,'Curved clamp');
    instrument(p,k,.038,.429,.44,'Tissue forceps');
    instrument(p,k,-.116,.286,.69,'Surgical scissors');
    const m=monitor(p,k,'iOP',.055,.875,-.061,.414,.42);
    keyboard(m,k,0,0,-.138,.279);
    mouse(m,k,-.177,0,-.118);
    processor(p,k,.273,.875,-.085,.098);
    k.cable(p,ink,[[.12,.965,-.031],[.20,.89,-.042],[.18,.885,.061],[.10,.887,.074],
      [.077,.882,.014],[.176,.881,-.01],[.284,.894,-.055]]);
  }
}

export function buildWorkstation(code,g,k) {
  switch(code) {
    case 'iEar': ear(g,k); break;
    case 'TonView': tongue(g,k); break;
    case 'iSLM': surgical(g,k,true); break;
    case 'iOP': surgical(g,k,false); break;
    default: return false;
  }
  return true;
}
