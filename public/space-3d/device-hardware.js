import * as THREE from './vendor/three.module.min.js';
import { group } from './equipment-kit.js';

export const ink = '#181d23', graphite = '#30363c', chrome = '#c9ced0';
const screens = new Map();

// Original schematic drawings only. No captured text or field imagery is transmitted.
function painted(key, draw) {
  if (screens.has(key)) return screens.get(key);
  const canvas = typeof document !== 'undefined' && document.createElement('canvas');
  const c = canvas && canvas.getContext('2d');
  if (!c) return new THREE.MeshBasicMaterial({ color: '#354454' });
  canvas.width = 640;
  canvas.height = 360;
  draw(c);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  const mat = new THREE.MeshBasicMaterial({ map, toneMapped: false });
  screens.set(key, mat);
  return mat;
}

function display(code) {
  return painted(code, c => {
    const rect = (color, ...dims) => { c.fillStyle = color; c.fillRect(...dims); };
    const label = (text, x, y, size, color) => {
      c.fillStyle = color;
      c.font = '600 ' + size + 'px sans-serif';
      c.fillText(text, x, y);
    };
    const grad = c.createLinearGradient(0,0,430,520);
    grad.addColorStop(0, '#374759');
    grad.addColorStop(.42, '#152130');
    grad.addColorStop(1, '#283445');
    rect(grad,0,0,640,360);
    if (code === 'notebook') {
      rect('#647786',0,349,640,11);
      return;
    }
    const dark = code === 'PsychiView' || code === 'TonView';
    if (!dark) rect('#eef0ef',0,0,640,360);
    rect('#162431',0,0,640,35);
    rect('#56bcb4',13,11,4,14);
    label(code,26,24,18,'#e3f1fc');
    label('iCPS Lab',547,23,14,'#becacf');
    if (code === 'TonView') {
      // Idle application on the curved display.
      const glow = c.createRadialGradient(320,185,0,320,185,150);
      glow.addColorStop(0,'#214e6d'); glow.addColorStop(1,'#1f354300');
      rect(glow,0,40,640,300);
      c.lineWidth=4;
      for (let i=0; i<3; i++) {
        c.strokeStyle=['#4fb3c2','#c5e7ee','#6091c1'][i];
        c.beginPath(); c.arc(320,151,28+i*12,.8+i,5.1+i); c.stroke();
      }
      c.textAlign='center';
      label(code,320,251,32,'#ecf2f7');
      return;
    }
    if (code === 'PsychiView') {
      for(let r=0;r<3;r++) {
        for(let x=19;x<630;x+=20) rect('#38435a',x,51+r*99,1,80);
        c.strokeStyle=['#65d4bc','#efa39b','#7da6fe'][r];
        c.lineWidth=2; c.beginPath();
        for(let x=0;x<601;x+=2) {
          const amp=5+23*Math.exp(-((x%139-67)**2)/210);
          c.lineTo(x+19,92+99*r+amp*Math.sin(x*.3+r));
        }
        c.stroke();
      }
      return;
    }
    if(code === 'iOP') {
      rect('#fff',100,55,440,273);
      rect('#324455',138,78,364,28);
      for(let i=0;i<7;i++) {
        const y=108+26*i;
        rect(i%2 ? '#f6f6f8' : '#e6e9ee',138,y,364,23);
        rect('#818991',156,y+9,71+(i%3)*21,4);
        rect('#a5aebc',380,y+9,16,4);
        rect('#82959d',455,y+9,10,4);
      }
      rect('#283646',138,292,364,22);
      label('iOP',307,308,14,'#f2cb82');
      return;
    }
    rect('#dce4eb',0,35,101,325);
    for(let i=0;i<6;i++) rect(i===2?'#426fb3':'#a8b5bd',10,64+26*i,78,i===2?12:6);
    rect('#12202d',116,66,343,265);
    if (code === 'iEar') {
      const circle = c.createRadialGradient(335,159,5,283,201,130);
      circle.addColorStop(0,'#aeabb7'); circle.addColorStop(.58,'#847f92');
      circle.addColorStop(.8,'#48495e'); circle.addColorStop(1,'#272c3e');
      c.fillStyle=circle; c.beginPath(); c.arc(288,196,123,0,2*Math.PI); c.fill();
      c.strokeStyle='#a9d6d7'; c.lineWidth=2; c.strokeRect(265,114,90,94);
    } else {
      const tof=code==='ToFCare';
      const scale=c.createLinearGradient(120,80,420,291);
      scale.addColorStop(0,tof?'#4a357e':'#80959f');
      scale.addColorStop(.56,tof?'#d45791':'#e8ecf0');
      scale.addColorStop(1,tof?'#304589':'#928f84');
      rect(scale,116,66,343,265);
      c.fillStyle=tof?'#4fd3ce':'#7e969d';
      c.beginPath(); c.moveTo(138,254); c.lineTo(273,171); c.lineTo(432,193);
      c.lineTo(322,289); c.closePath(); c.fill();
      rect(tof?'#79eba4':'#dce4ea',281,161,126,24);
    }
    for(let i=0;i<10;i++) rect(i%3?'#b8c2ca':'#728496',483,67+23*i,78+i%3*18,i%3?4:8);
    rect('#517caf',483,304,108,20);
  });
}

export function placard(p,k,code,x,y,z,w=.21) {
  const g=group(p,'Printed exhibition placard',x,y,z);
  k.round(g,'#e7edf1',[w,.56*w,.003],[0,0,0],.001);
  const surface=painted('card'+code,c=>{
    const shade=c.createLinearGradient(0,0,0,360);
    for(const [t,tone] of [[0,'#7bb2de'],[.25,'#fff'],[.8,'#fff'],[1,'#9ec9e3']]) shade.addColorStop(t,tone);
    c.fillStyle=shade; c.fillRect(0,0,640,360);
    c.fillStyle='#23689d'; c.beginPath(); c.moveTo(0,0);
    c.bezierCurveTo(320,170,260,1,640,78); c.lineTo(640,0); c.fill();
    c.textAlign='center'; c.fillStyle='#1a344f';
    c.font='bold 73px sans-serif'; c.fillText(code,320,199);
    c.font='600 30px sans-serif'; c.fillText('iCPS Lab',320,309);
  });
  k.mesh(g,surface,new THREE.PlaneGeometry(w,.56*w),[0,0,-.0017]).rotation.y=Math.PI;
  return g;
}

// Displays look along local -z. All dimensions below are relative to the desk.
export function monitor(p,k,code,x,y,z,w,yaw=0) {
  const g=group(p,code+' display',x,y,z,yaw), curved=code==='TonView';
  const h=w*.575, base=w*.216;
  const shell=k.mat(ink,.16,.38), edge=k.mat(graphite,.36,.36);
  if (curved) {
    k.cable(g,edge,[[-.165,.01,-.067],[-.12,.014,-.006],[0,.018,.041],[.12,.014,-.006],[.165,.01,-.067]],.010,8)
      .scale.y=.8;
  } else {
    k.round(g,ink,[w*.433,.008,w*.297],[0,.005,0]);
    k.round(g,edge,[w*.43,.015,w*.293],[0,.012,0],.007);
  }
  k.round(g,shell,[w*.089,base+.063,.037],[0,(base+.063)/2+.014,.034],.007).rotation.x=.11;
  k.round(g,edge,[w*.12,.028,.044],[0,base+.047,.038]);
  const head=group(g,'LCD housing',0,base+h/2,0);
  head.rotation.x=.062;
  // The left-hand monitor has a shallow cylindrical section and an open bow-foot.
  const bow=geo=>{
    if(curved) {
      const pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++) pos.setZ(i,pos.getZ(i)-.024*(pos.getX(i)*2/w)**2);
      geo.computeVertexNormals();
    }
    return geo;
  };
  if(curved) k.mesh(head,shell,bow(new THREE.BoxGeometry(w,h,.019,20)),[0,0,0]);
  else k.round(head,shell,[w,h,.019],[0,0,0],.004);
  k.round(head,graphite,[w*.67,h*.66,.029],[0,-.019,.015],.012);
  const face=bow(new THREE.PlaneGeometry(w-.012,h-.018,curved?20:1).rotateY(Math.PI));
  k.mesh(head,display(code),face,[0,.003,-.0103]);
  const strip=bow(new THREE.BoxGeometry(w-.006,.009,.003,curved?20:1));
  k.mesh(head,edge,strip,[0,-h/2+.0055,-.009]);
  k.box(head,'#a1dadb',[.004,.002,.001],[w*-.438,-h/2+.005,curved ? -.03 : -.011]);
  for(let i=0;i<13;i++) k.box(head,ink,[.003,.022,.002],[(i-6)*.009,h*.14,.0295]);
  if(code==='iEar'||code==='iOP'||curved) placard(head,k,code,w*.264,h/2+.052,-(curved ? .029 : .012),.21);
  k.cable(g,ink,[[.03,base+.014,.027],[.046,.034,.086],[.002,.008,.098],[-.052,.006,.076],[-.117,.005,.084]]);
  return g;
}

export function keyboard(p,k,x,y,z,w,laptop=false) {
  const g=group(p,'Keyboard',x,y,z);
  const h=laptop ? .001 : .012;
  k.round(g,ink,[w,h,.361*w],[0,h/2,0]);
  const pitch=w/19;
  // Physical keycaps, including separate arrow and numerical sections.
  for (let row=0;row<6;row++) {
    for (let col=0;col<18;col++) {
      if(row===5&&col>3&&col<9) continue;
      if(col===14 && row<4) continue;
      const width=row===5&&col===3?6:1;
      const pos=[(9-col-width/2)*pitch,h+.0015,(2.5-row)*pitch*1.05];
      k.box(g,'#3a4148',[(width-.12)*pitch,laptop ? .002 : .004,.87*pitch],pos);
      if(width===1) k.box(g,'#adb2b6',[.21*pitch,.00045,.088*pitch],[pos[0]+pitch*.16,h+(laptop ? .0026 : .0036),pos[2]+pitch*.14]);
    }
  }
}

export function mouse(p,k,x,y,z) {
  const body=group(p,'Optical mouse',x,y,z,.095);
  k.ellipsoid(body,ink,[.021,.010,.032],[0,.009,0]);
  k.ellipsoid(body,graphite,[.021,.012,.032],[0,.014,0]);
  k.box(body,ink,[.001,.005,.02],[0,.021,.011]);
  k.rod(body,ink,[-.002,.024,.011],[.002,.024,.011],.005);
}

export function notebook(p,k) {
  const g=group(p,'Notebook computer',-.230,.89,-.015,-.025);
  const alloy=k.mat('#69717b',.65,.38);
  k.round(g,alloy,[.265,.011,.171],[0,.006,0]);
  keyboard(g,k,0,.011,.019,.224,true);
  k.round(g,graphite,[.078,.001,.044],[0,.012,-.051]);
  for(const x of [-.087,.087]) k.rod(g,ink,[x-.019,.013,.073],[x+.019,.013,.073],.005);
  const lid=group(g,'Notebook panel',0,.013,.073);
  lid.rotation.x=.207;
  k.round(lid,graphite,[.266,.158,.007],[0,.079,0]);
  k.mesh(lid,display('notebook'),new THREE.PlaneGeometry(.252,.141),[0,.08,-.004]).rotation.y=Math.PI;
  k.disc(lid,ink,.002,.001,[0,.154,-.0038]);
}

export function processor(p,k,x,y,z,w=.13) {
  const g=group(p,'Finned edge computer',x,y,z);
  k.round(g,ink,[w,.042,w*.83],[0,.024,0],.003);
  const alloy=k.mat('#41484f',.57,.34);
  for(let i=0;i<16;i++) k.box(g,alloy,[w*.035,.008,w*.81],[(i-7.5)*w*.061,.048,0]);
  for(let i=0;i<3;i++) {
    const px=w*(i*.18-.31);
    k.box(g,chrome,[.013,.007,.003],[px,.022,-w*.418]);
    k.box(g,'#0c1721',[.011,.004,.002],[px,.022,-w*.433]);
  }
  k.disc(g,'#69cfcb',.002,.003,[w*.33,.022,-w*.418]);
  return g;
}

export function caster(p,k,x,z) {
  const g=group(p,'Swivel caster',x,0,z,x>0 ? .24 : -.58);
  const metal=k.mat(chrome,.7,.27);
  k.cylinder(g,metal,.015,.012,.037,[0,.074,0]);
  k.rod(g,graphite,[-.011,.033,.012],[.011,.033,.012],.033,18);
  for(const s of [-1,1]) {
    k.rod(g,metal,[.009*s,.033,.012],[.012*s,.033,.012],.021);
    k.rod(g,metal,[.014*s,.033,.012],[.014*s,.064,0],.007);
    k.rod(g,ink,[.013*s,.033,.012],[.022*s,.033,.012],.006);
  }
}
