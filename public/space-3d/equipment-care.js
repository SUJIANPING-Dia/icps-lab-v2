import * as THREE from './vendor/three.module.min.js';
import { group } from './equipment-kit.js';
import { caster, chrome, graphite, ink, keyboard, monitor, mouse, processor } from './device-hardware.js';
import { silverPanel } from './device-mirror.js';

const ivory='#e7e2cb';

function consoleDesk(g,k,code,x,y,z,width) {
  const desk=monitor(g,k,code,x,y,z,width,Math.PI);
  keyboard(desk,k,.023,0,-.155,.335);
  mouse(desk,k,-.183,0,-.149);
  return desk;
}

function cabinet(g,k) {
  const alloy=k.mat(chrome,.7,.25), body=k.mat(ivory,.08,.48);
  for (const x of [-.19,.19]) for (const z of [-.17,.17]) caster(g,k,x,z);
  k.round(g,body,[.47,.026,.46],[0,.095,0]);
  k.round(g,body,[.468,.558,.422],[0,.545,-.016]);
  k.box(g,body,[.445,.17,.018],[0,.187,-.212]);
  k.box(g,'#817d6d',[.439,.552,.017],[0,.544,.203]);
  for(const side of [-1,1]) {
    const x=side*.228;
    k.round(g,body,[.018,.739,.455],[x,.457,0]);
    k.rod(g,alloy,[side*.239,.742,-.14],[side*.239,.742,.14],.003);
  }
  for(const [y,h] of [[.456,.367],[.698,.105],[.783,.054]]) {
    const dx=h>.3 ? -.062 : 0;
    const top=y+h/2-.028;
    k.round(g,body,[.431,h,.018],[0,y,.22]);
    k.round(g,'#b1ac92',[.125,.035,.007],[dx,top,.23]);
    k.round(g,'#797762',[.103,.019,.007],[dx,top-.002,.231]);
    k.round(g,body,[.111,.012,.014],[dx,top+.012,.234]);
  }
  k.disc(g,graphite,.023,.008,[.173,.698,.233]);
  k.disc(g,alloy,.014,.011,[.173,.698,.235]);
  k.box(g,ink,[.003,.016,.002],[.173,.698,.241]);
  k.round(g,body,[.49,.027,.477],[0,.8295,0],.010);
  return .843;
}

// Pressed seat profiles. Bend the back cushion and the slats around their
// centre line instead of rounding off a solid block at four corners.
function chair(root,k,blue) {
  const shell=blue?k.mat('#4369a3',.03,.46):k.mat('#f4f3e9',0,.41);
  const frame=blue?k.mat(ink,.39,.31):shell;
  for(const sx of [-1,1]) for(const sz of [-1,1]) {
    const foot=[sx*.194,.011,sz*.187];
    const top=[sx*(blue ? .129 : .176),.426,sz*(blue ? .122 : .151)];
    const leg=k.cylinder(root,frame,.016,blue ? .013 : .010,.42,[0,0,0]);
    const direction=new THREE.Vector3(...top).sub(new THREE.Vector3(...foot));
    leg.scale.y=direction.length()/.42;
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
    leg.position.set(...foot).lerp(new THREE.Vector3(...top),.5);
    k.cylinder(root,blue?ink:shell,.013,.012,.017,foot);
  }
  if (blue) {
    const cushion=k.cylinder(root,shell,.203,.20,.042,[0,.433,0],30);
    cushion.scale.z=.90;
    k.ellipsoid(root,shell,[.203,.026,.18],[0,.448,0]);
    k.cylinder(root,frame,.143,.141,.024,[0,.408,0],20);
    for(const side of [-1,1]) {
      const x=side*.101;
      k.cable(root,frame,[[x,.404,-.10],[x,.42,-.174],[x,.478,-.180],[x,.675,-.165]],.012,9);
    }
    const back=new THREE.SphereGeometry(1,24,16);
    const verts=back.attributes.position;
    for(let i=0;i<verts.count;i++) {
      const x=verts.getX(i), y=verts.getY(i), z=verts.getZ(i);
      verts.setXYZ(i,.186*Math.sign(x)*Math.abs(x)**.68,
        (y<0 ? .062 : .144)*Math.sign(y)*Math.abs(y)**.66-.045*x*x,
        .031*Math.sign(z)*Math.abs(z)**.58+.052*x*x);
    }
    back.computeVertexNormals();
    k.mesh(root,shell,back,[0,.713,-.181]);
  } else {
    k.round(root,shell,[.392,.036,.364],[0,.431,0],.018);
    for(const s of [-1,1]) k.cable(root,shell,[[s*.176,.413,-.151],[s*.181,.598,-.159],
      [s*.175,.763,-.19],[s*.165,.819,-.203],[s*.139,.824,-.205]],.014,8);
    for(let i=0;i<6;i++) {
      const plank=new THREE.BoxGeometry(.345,.036,.02,12);
      const pos=plank.attributes.position;
      for(let j=0;j<pos.count;j++) {
        const t=(pos.getX(j)/.173)**2;
        pos.setZ(j,pos.getZ(j)+.021*t);
        pos.setY(j,pos.getY(j)+.007*t);
      }
      plank.computeVertexNormals();
      k.mesh(root,shell,plank,[0,.555+i*.05,-.178-.009*i]);
    }
  }
}

function cameraHead(p,k,type) {
  const white=type==='ToFCare';
  const shell=white?ivory:graphite;
  const glass=k.mat('#213d50',.55,.1);
  if(white) {
    k.round(p,shell,[.134,.09,.074],[0,0,0],.025);
    k.round(p,'#5a666d',[.057,.045,.009],[0,0,.037]);
    for(const x of [-.017,0,.017]) {
      k.round(p,ink,[.012,.038,.006],[x,0,.042]);
      k.disc(p,glass,.005,.004,[x,.003,.046]);
    }
    k.cable(p,ink,[[-.044,.02,-.025],[-.041,.073,-.026],[-.049,.122,-.024]],.004);
    return;
  }
  if(type==='SmartPTR') {
    k.round(p,ink,[.086,.066,.009],[0,0,-.023]);
    for(const x of [-.03,.03]) for(const y of [-.02,.02]) {
      k.rod(p,chrome,[x,y,-.022],[x,y,.016],.0025);
    }
    k.round(p,'#456766',[.067,.046,.005],[0,0,.013]);
  } else {
    k.round(p,shell,[.103,.054,.044],[0,0,0],.012);
    k.round(p,ink,[.092,.043,.009],[0,0,.022]);
    k.disc(p,'#7faaa8',.003,.002,[.033,.006,.027]);
  }
  k.disc(p,ink,.017,.015,[0,0,.03]);
  k.disc(p,k.mat(chrome,.73,.23),.013,.003,[0,0,.038]);
  k.disc(p,glass,.011,.005,[0,0,.039]);
}

function tripod(g,k,height,spread,blue=false) {
  const paint=k.mat(blue?'#2c65ad':'#23282c',.46,.34);
  const clamp=k.mat(ink,.18,.42);
  const hub=blue?height-.189:.424;
  for(let i=0;i<3;i++) {
    const a=2*Math.PI*i/3+.33;
    const leg=group(g,'Telescopic leg',0,0,0,-a);
    const point=t=>[spread+(.024-spread)*t,.011+(hub-.011)*t,0];
    for(const [t,u,r] of [[0,.32,.008],[.32,.66,.009],[.66,1,.011]]) {
      k.rod(leg,paint,point(t),point(u),r,9);
    }
    if(blue) {
      for(const t of [.32,.66]) k.rod(leg,clamp,point(t-.012),point(t+.012),.016);
      k.rod(leg,clamp,point(.86),point(.998),.016);
    }
    k.rod(leg,clamp,point(-.004),point(.018),.012);
    k.rod(leg,paint,[0,blue ? hub*.78 : .054,0],point(blue ? .66 : .43),.0055);
    k.disc(leg,chrome,.004,.026,point(.985));
  }
  k.cylinder(g,clamp,.034,.039,.048,[0,hub,0]);
  k.cylinder(g,paint,.013,.014,hub-.043,[0,(hub+.043)/2,0]);
  k.cylinder(g,clamp,.018,.018,.033,[0,blue ? hub*.78 : .055,0]);
  k.cylinder(g,paint,.011,.012,height-hub-.049,[0,(height+hub-.049)/2,0]);
  if(!blue) {
    for(const y of [.755,1.124]) {
      k.cylinder(g,clamp,.016,.016,.038,[0,y,0]);
      k.rod(g,clamp,[0,y,0],[.027,y+.005,0],.006);
      k.round(g,graphite,[.01,.03,.014],[.025,y,0]);
    }
    k.cylinder(g,ivory,.014,.014,.114,[0,.646,0]);
    k.cylinder(g,'#962837',.015,.015,.022,[0,.173,0]);
  }
  k.cylinder(g,chrome,.013,.016,.048,[0,height-.063,0]);
  k.cylinder(g,clamp,.024,.023,.035,[0,height-.027,0]);
  k.disc(g,clamp,.021,.032,[0,height-.011,0]);
  k.disc(g,chrome,.007,.036,[0,height-.011,0],8);
}

function smartPTR(g,k) {
  const cart=group(g,'Bedside measurement console',-.78,0,.82,Math.PI/2);
  const h=cabinet(cart,k);
  consoleDesk(cart,k,'SmartPTR',0,h,-.062,.49);
  processor(cart,k,-.153,h,-.031,.095);
  k.cable(cart,ink,[[-.161,h+.024,-.068],[-.25,.836,-.128],[-.26,.448,-.177],[-.23,.125,-.208]],.004);

  const rig=group(g,'Bedside observation frame',.12,0,.77);
  tripod(rig,k,1.65,.254);
  const head=group(rig,'Camera',0,1.66,0,Math.PI);
  head.rotation.x=.40;
  cameraHead(head,k,'SmartPTR');
  const steel=k.mat(chrome,.74,.28);
  k.rod(rig,ink,[-.048,.877,0],[.54,.877,0],.013,10);
  k.cylinder(rig,graphite,.021,.021,.025,[0,.877,0]);
  k.disc(rig,ink,.017,.036,[.51,.877,0]);
  k.disc(rig,steel,.007,.043,[.51,.877,0]);
  const arm=group(rig,'Suspended measurement scale',.51,.877,-.018);
  arm.rotation.x=.194;
  k.round(arm,steel,[.021,.226,.005],[0,-.112,0],.002);
  for(let i=0;i<20;i++) k.box(arm,graphite,[i%5 ? .005 : .01,.0008,.001],[-.004,-.01-i*.010,-.0026]);
  k.cylinder(arm,steel,.003,.003,.058,[0,-.248,0]);
  k.disc(arm,graphite,.013,.027,[0,-.277,0]);
  k.cable(rig,ink,[[.034,1.64,0],[.055,1.49,.008],[.029,1.37,.014],[.047,1.46,.016],[.026,1.51,.014],[.04,1.25,.012],[.023,1.114,.016]],.002);
  const low=group(g,'Low tracking sensor',-.54,0,.54);
  k.cylinder(low,ink,.078,.09,.02,[0,.011,0],20);
  k.cylinder(low,graphite,.009,.011,.531,[0,.284,0]);
  k.cylinder(low,ink,.013,.013,.022,[0,.37,0]);
  const sensor=group(low,'Tracking camera',0,.57,0,Math.PI);
  sensor.scale.setScalar(.78);
  cameraHead(sensor,k,'tracking');
  k.cable(low,ink,[[.028,.563,0],[.043,.442,-.017],[.104,.177,.05],[.101,.01,.04],[.061,.006,.04]],.002);
  chair(group(g,'Padded side chair',-.68,0,-.83,.97),k,true);
}

function tofCare(g,k) {
  const cart=group(g,'Sensor trolley behind divider',2.83,0,-.70,Math.PI/2);
  const h=cabinet(cart,k);
  const tower=group(cart,'Blue telescoping tripod',0,h,0,.34);
  tripod(tower,k,1.79,.207,true);
  const head=group(tower,'Depth sensor',0,1.78,.0,-Math.PI-.34);
  head.rotation.x=.36;
  cameraHead(head,k,'ToFCare');
  k.cable(tower,ivory,[[.042,1.77,0],[.074,1.65,.015],[.069,1.49,.01],[.08,1.12,.02],[.131,.66,.05],[.181,.026,.02]],.0035);
  k.cylinder(tower,ivory,.011,.009,.059,[.07,1.54,.012]);
  const desk=group(g,'Depth camera workstation',2.09,0,-.70,-Math.PI/2);
  const steel=k.mat(ink,.5,.34);
  k.round(desk,'#f1eee8',[.58,.027,.48],[0,.7615,0],.01);
  for(const s of [-1,1]) {
    for(const z of [-.20,.20]) {
      k.round(desk,steel,[.024,.737,.024],[.248*s,.381,z],.002);
      k.round(desk,graphite,[.03,.015,.03],[.248*s,.009,z]);
    }
    k.round(desk,steel,[.021,.022,.397],[.248*s,.215,0],.002);
  }
  k.round(desk,steel,[.491,.022,.023],[0,.215,-.20],.002);
  consoleDesk(desk,k,'ToFCare',0,.775,-.055,.492);
  processor(desk,k,-.176,.775,-.031,.114);
  k.round(desk,ivory,[.264,.021,.041],[.114,.79,-.182]);
  k.cable(desk,'#eeeae2',[[.234,.79,-.183],[.288,.792,-.173],[.334,.489,-.196],
    [.371,.064,-.195],[.378,.009,-.175],[.324,.005,.058],[.334,.004,.267]],.004);
  chair(group(g,'Care station chair',1.27,0,-.47,-Math.PI/2),k,true);
}

function psychiView(g,k) {
  const desk=group(g,'Circular glass workstation',.79,0,1.23,Math.PI);
  const metal=k.mat(chrome,.76,.22);
  const glass=new THREE.MeshStandardMaterial({ color:'#9ababc',metalness:.18,roughness:.11,
    opacity:.38,transparent:true,depthWrite:false });
  for(let i=0;i<4;i++) {
    const leg=group(desk,'Chromed leg',0,0,0,Math.PI*(.25+.5*i));
    k.rod(leg,metal,[.261,.012,0],[.202,.742,0],.012,10);
    k.cylinder(leg,graphite,.014,.011,.017,[.261,.01,0]);
    k.cylinder(leg,metal,.019,.014,.022,[.202,.738,0]);
    k.rod(leg,metal,[.202,.645,0],[.168,.735,0],.007);
  }
  for(const [y,r] of [[.432,.227],[.642,.219],[.753,.29]]) {
    k.ring(desk,metal,r,.006,[0,y,0],40).rotation.x=Math.PI/2;
    if(y!==.642) {
      k.cylinder(desk,glass,r-.004,r-.004,.012,[0,y,0],40);
      k.ring(desk,'#5a7879',r-.003,.002,[0,y+.006,0],40).rotation.x=Math.PI/2;
    }
  }
  for(let i=0;i<8;i++) {
    const t=Math.PI*i/4;
    k.ring(desk,metal,.046,.003,[.212*Math.sin(t),.697,.212*Math.cos(t)]).rotation.y=t;
  }
  consoleDesk(desk,k,'PsychiView',0,.763,-.026,.39);
  processor(desk,k,.136,.763,-.048,.09);
  k.cable(desk,ink,[[.135,.79,-.01],[.18,.77,-.192],[.208,.731,-.245],[.174,.531,-.167],
    [.10,.47,-.167],[.12,.35,-.222],[.072,.015,-.253]],.003);
  const rig=group(g,'Thermal sensor stand',-.85,0,1.42,Math.PI+.55);
  tripod(rig,k,1.91,.245);
  k.rod(rig,graphite,[0,1.89,0],[0,1.94,.081],.011);
  const head=group(rig,'Thermal camera',0,1.925,.091);
  head.rotation.x=.27;
  cameraHead(head,k,'thermal');
  k.cable(rig,ink,[[.04,1.92,.096],[.083,1.855,.071],[.051,1.816,-.012],
    [-.026,1.81,-.015],[.015,1.72,.012],[.014,1.06,.016],[.012,.444,.018]],.003);
}

function iMirror(g,k) {
  const mirror=group(g,'Full-length examination mirror',.27,0,.64,-Math.PI/2);
  const black=k.mat('#25292d',.42,.31), steel=k.mat(chrome,.75,.23);
  for(const x of [-.246,.246]) for(const z of [-.105,.105]) caster(mirror,k,x,z);
  k.round(mirror,black,[.594,.024,.312],[0,.091,0],.011);
  const body=group(mirror,'Silvered panel',0,.101,-.045);
  body.rotation.x=-.023;
  k.round(body,black,[.554,1.68,.025],[0,.84,0],.006);
  k.round(body,steel,[.549,1.673,.005],[0,.84,.013],.002);
  k.mesh(body,silverPanel(),new THREE.PlaneGeometry(.543,1.667),[0,.84,.016]);
  k.round(body,graphite,[.548,.024,.034],[0,.011,.003]);
  const rails=group(g,'Parallel gait bars',-.97,0,-.24,Math.PI/2);
  for(const z of [-.74,.74]) {
    k.round(rails,black,[.74,.027,.088],[0,.015,z],.009);
    k.round(rails,graphite,[.728,.013,.049],[0,.032,z]);
    for(const side of [-1,1]) {
      const x=side*.268, foot=side*.206;
      k.cable(rails,steel,[[foot,.046,z],[foot,.164,z],[foot+side*.008,.204,z],[x,.303,z],[x,.344,z],[x,.44,z]],.012,9);
      for(const [px,y] of [[x,.434],[foot,.081]]) {
        k.cylinder(rails,black,.018,.018,.083,[px,y,z]);
        k.rod(rails,steel,[px,y, z],[px,y,z+.032],.006);
        k.disc(rails,ink,.021,.014,[px,y,z+.031],10);
      }
      k.cylinder(rails,black,.018,.018,.316,[x,.578,z]);
      const d=Math.sign(z);
      k.cable(rails,black,[[x,.707,z],[x,.752,d*.732],[x,.781,d*.686],
        [x,.783,d*.622],[x,.783,d*.211]],.018,10);
      k.disc(rails,graphite,.019,.012,[x,.783,d*.211]);
    }
  }
  for (const x of [-.268,.268]) k.rod(rails,steel,[x,.783,-.21],[x,.783,.21],.016,12);
  chair(group(g,'Slatted exercise chair',.129,0,-.255,-Math.PI/2),k,false);
  for(const [i,col] of ['#94c4d9','#94c4d9','#c2adcf','#c2adcf'].entries()) {
    const weight=group(g,'Neoprene hand weight',.08,.037,-.57-i*.082,.041);
    k.rod(weight,col,[-.075,0,0],[.075,0,0],.013,10);
    for(const side of [-1,1]) {
      const bell=group(weight,'Bevelled grip end',.068*side);
      bell.rotation.z=-side*Math.PI/2;
      k.cylinder(bell,col,.037,.037,.026,[0,0,0],8);
      k.cylinder(bell,col,.037,.024,.009,[0,-.017,0],8);
      k.cylinder(bell,col,.032,.037,.006,[0,.016,0],8);
    }
  }
}

export function buildCareStation(code,g,k) {
  switch(code) {
    case 'SmartPTR': smartPTR(g,k); break;
    case 'ToFCare': tofCare(g,k); break;
    case 'PsychiView': psychiView(g,k); break;
    case 'iMirror': iMirror(g,k); break;
    default: return false;
  }
  return true;
}
