import * as THREE from './vendor/three.module.min.js';

// The groups are placed in metres, with y = 0 on the exhibition floor.
// Monitor illustrations are drawn locally; no identifiable field imagery is used.
const ink = '#22272b', rubber = '#303438', chrome = '#aab3b5', ivory = '#e2dec4';
const viewMaterials = new Map();

function group(parent, name, x = 0, y = 0, z = 0, yaw = 0) {
  const part = new THREE.Group();
  part.name = name;
  part.position.set(x, y, z);
  part.rotation.y = yaw;
  parent.add(part);
  return part;
}

function path(k, parent, points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const geometry = new THREE.TubeGeometry(curve, Math.max(8, (points.length - 1) * 4), radius, 6, false);
  parent.add(new THREE.Mesh(geometry, typeof material === 'string' ? k.mat(material) : material));
}

function displayMaterial(code) {
  if (viewMaterials.has(code)) return viewMaterials.get(code);
  const c = typeof document !== 'undefined' && document.createElement('canvas');
  const ctx = c && c.getContext('2d');
  if (!ctx) return new THREE.MeshBasicMaterial({ color: 0x32434f });
  c.width = 320; c.height = 176;
  ctx.fillStyle = code === 'PsychiView' ? '#211a32' : '#e7e9eb';
  ctx.fillRect(0, 0, 320, 176);
  ctx.fillStyle = '#283642'; ctx.fillRect(0, 0, 320, 18);
  ctx.fillStyle = '#eff5ff'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(code, 9, 13);
  if (code === 'PsychiView') {
    for (let j = 0; j < 3; j++) {
      ctx.strokeStyle = '#453455';
      for (let x = 12; x < 310; x += 19) { ctx.fillStyle = '#453455'; ctx.fillRect(x, 25 + 46 * j, 1, 36); }
      ctx.strokeStyle = ['#cd8ba7', '#9e8dc8', '#83c2bc'][j];
      ctx.beginPath();
      for (let x = 0; x < 300; x += 3) {
        const amp = 1.5 + 11 * Math.exp(-((x % 81 - 36) ** 2) / 110);
        const y = 46 + 46 * j + amp * Math.sin(x * .61 + j);
        if (!x) ctx.moveTo(11, y); else ctx.lineTo(11 + x, y);
      }
      ctx.stroke();
    }
  } else {
    const depth = code === 'ToFCare';
    const grad = ctx.createLinearGradient(0, 22, 0, 155);
    grad.addColorStop(0, depth ? '#60458d' : '#aabac1');
    grad.addColorStop(.6, depth ? '#9c488c' : '#ccd0cc');
    grad.addColorStop(1, depth ? '#365c92' : '#9e9890');
    ctx.fillStyle = grad; ctx.fillRect(7, 24, 196, 133);
    ctx.fillStyle = depth ? '#3ccfda' : '#657b87';
    ctx.beginPath(); ctx.moveTo(22, 117); ctx.lineTo(90, 85); ctx.lineTo(166, 95); ctx.lineTo(100, 135); ctx.closePath(); ctx.fill();
    ctx.fillStyle = depth ? '#86e4bf' : '#bacad0'; ctx.fillRect(92, 83, 48, 9);
    ctx.fillStyle = '#768894';
    for (let i = 0; i < 8; i++) ctx.fillRect(213, 28 + i * 15, i % 3 === 0 ? 89 : 59, i % 3 === 0 ? 5 : 3);
    ctx.fillStyle = '#627e94'; ctx.fillRect(7, 162, 284, 4);
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  viewMaterials.set(code, mat);
  return mat;
}

// Local +z is the front of the monitor and its input devices.
function monitor(k, parent, code, width = .49, withKeyboard = true) {
  const h = width * .575, screenY = .099 + h / 2;
  k.box(parent, ink, [.215,.014,.14], [0,.009,.007]);
  k.box(parent, rubber, [.043,.14,.035], [0,.083,-.018]);
  const housing = group(parent, 'LCD housing', 0,screenY,-.005);
  housing.rotation.x = -.055;
  k.box(housing, ink, [width,h,.031], [0,0,0]);
  k.box(housing, '#343a3f', [width * .49,h * .55,.029], [0,-.01,-.023]);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width-.019,h-.019),displayMaterial(code));
  face.position.z = .0162; housing.add(face);
  k.box(housing, '#d4e8dc', [.008,.003,.003], [width*.4,-h/2+.006,.016]);
  if (withKeyboard) {
    k.box(parent, rubber, [.316,.014,.105], [-.027,.010,.129]);
    for (let r=0; r<4; r++) for (let col=0; col<3; col++) {
      k.box(parent, '#4f5559', [col === 0 ? .145 : .045,.002,.012], [[-.092,.028,.09][col],.018,.093+r*.022]);
    }
    k.ellipsoid(parent, ink, [.025,.017,.04], [.17,.018,.12]);
  }
}

function caster(k, parent, x, z) {
  const metal = k.mat(chrome,.48,.36);
  k.rod(parent,metal,[x,.039,z],[x,.09,z],.012);
  const wheel = k.cylinder(parent,rubber,.035,.035,.022,[x,.036,z],14);
  wheel.rotation.z = Math.PI/2;
}

function cabinet(k, parent, height = .83) {
  const w=.47, d=.46;
  for (const x of [-.19,.19]) for (const z of [-.17,.17]) caster(k,parent,x,z);
  k.box(parent,ivory,[w,height-.09,d],[0,(height+.09)/2,0]);
  k.box(parent,'#ece8d4',[w+.015,.026,d+.018],[0,height,0]);
  k.box(parent,'#777766',[w-.05,.062,.005],[0,.14,d/2+.004]);
  for (const [y,h] of [[height-.066,.078],[height-.179,.126],[(height-.064)/2,.365]]) {
    k.box(parent,'#d8d6bd',[w-.031,h,.014],[0,y,d/2+.006]);
    k.box(parent,'#94947f',[.115,.015,.011],[0,y+h*.26,d/2+.018]);
  }
  return height+.013;
}

function chair(k, root, blue) {
  const shell = blue ? '#416996' : '#eaece3', frame = blue ? rubber : shell;
  for (const x of [-1,1]) for (const z of [-1,1]) {
    k.rod(root,frame,[x*.20,.018,z*.187],[x*.145,.42,z*.132],blue?.013:.016);
    k.cylinder(root,blue ? '#22262a' : shell,.018,.018,.027,[x*.20,.022,z*.187]);
  }
  if (blue) {
    k.ellipsoid(root,shell,[.214,.049,.192],[0,.435,0]);
    for (const x of [-.118,.118]) k.rod(root,frame,[x,.415,-.135],[x,.72,-.178],.016);
    k.ellipsoid(root,shell,[.202,.125,.035],[0,.738,-.18]);
  } else {
    k.box(root,shell,[.39,.041,.362],[0,.431,0]);
    for(const x of [-.181,.181]) k.rod(root,shell,[x,.435,-.151],[x,.823,-.205],.021);
    for(let i=0;i<5;i++) k.box(root,shell,[.35,.039,.034],[0,.532+i*.065,-.164-i*.008]);
  }
}

function lens(k, root, white = false) {
  const body = white ? '#e7e5db' : '#393e41';
  k.box(root,body,white ? [.145,.084,.061] : [.092,.064,.054],[0,0,0]);
  k.box(root,ink,white ? [.095,.044,.008] : [.077,.049,.008],[0,0,white?.032:.029]);
  const lensFace = k.cylinder(root,k.mat('#356079',.28,.19),.017,.019,.012,[white?.021:0,0,.039],16);
  lensFace.rotation.x=Math.PI/2;
  if(white) k.box(root,'#bac6bb',[.022,.032,.009],[-.025,0,.037]);
}

function tripod(k, parent, height, spread, blue = false) {
  const hub = height*.72, paint = blue ? '#2858a0' : '#393e42';
  for (let i=0;i<3;i++) {
    const a=2*Math.PI*i/3+.33, x=Math.cos(a), z=Math.sin(a);
    const foot=[spread*x,.015,spread*z], knee=[spread*.54*x,hub*.48,spread*.54*z];
    k.rod(parent,paint,foot,knee,.011);
    k.rod(parent,paint,knee,[.022*x,hub,.022*z],.017);
    k.ellipsoid(parent,ink,[.02,.026,.02],knee);
    k.ellipsoid(parent,rubber,[.019,.014,.019],foot);
    k.rod(parent,rubber,[0,hub*.36,0],[spread*.54*x,hub*.48,spread*.54*z],.006);
  }
  k.cylinder(parent,ink,.04,.048,.059,[0,hub,0]);
  k.rod(parent,paint,[0,hub+.01,0],[0,height-.052,0],.015);
  k.cylinder(parent,ink,.029,.028,.041,[0,height-.054,0]);
}

function smartPTR(g,k) {
  const cart=group(g,'Bedside measurement console',-.78,0,.82,Math.PI/2);
  const h=cabinet(k,cart);
  monitor(k,group(cart,'Reflex display',0,h,-.062),'SmartPTR',.49);
  k.box(cart,ink,[.089,.044,.071],[-.151,h+.022,.016]);
  path(k,cart,[[-.19,h+.02,-.1],[-.245,.63,-.16],[-.246,.19,-.14],[-.212,.13,-.19]],.006,ink);
  const rig=group(g,'Bedside camera and pendulum',.12,0,.77);
  tripod(k,rig,1.65,.254);
  const head=group(rig,'Camera',0,1.66,0,Math.PI);
  head.rotation.x=.24; lens(k,head);
  // Horizontal support and the suspended probe are beside the mattress.
  k.rod(rig,ink,[-.10,.877,0],[.54,.877,0],.015);
  k.ellipsoid(rig,'#4f595e',[.035,.035,.032],[0,.877,0]);
  k.rod(rig,k.mat(chrome,.55,.32),[.51,.877,0],[.51,.609,-.072],.006);
  k.ellipsoid(rig,'#575957',[.02,.026,.022],[.51,.602,-.074]);
  path(k,rig,[[.034,1.64,0],[.055,1.49,.008],[-.018,1.45,.011],[.003,.96,.016]],.004,ink);
  const low=group(g,'Low tracking sensor',-.54,0,.54);
  k.cylinder(low,ink,.078,.09,.02,[0,.015,0],20);
  k.rod(low,ink,[0,.025,0],[0,.55,0],.009);
  lens(k,group(low,'Low camera',0,.57,0,Math.PI));
  chair(k,group(g,'Padded side chair',-.68,0,-.83,.97),true);
}

function tofCare(g,k) {
  const cart=group(g,'Sensor trolley behind divider',2.83,0,-.70,Math.PI/2);
  const h=cabinet(k,cart,.83);
  const tower=group(cart,'Blue telescoping tripod',0,h,0,.34);
  tripod(k,tower,1.79,.207,true);
  const head=group(tower,'Depth sensor',0,1.78,0,-Math.PI-.34);
  head.rotation.x=.28; lens(k,head,true);
  path(k,tower,[[.042,1.77,0],[.093,1.50,.01],[.08,1.12,.02],[.131,.66,.05],[.181,.15,.02]],.004,'#d8d9d0');
  const desk=group(g,'Workstation beside divider',2.09,0,-.70,-Math.PI/2);
  k.box(desk,'#e7e4d8',[.58,.027,.48],[0,.76,0]);
  for (const x of [-.248,.248]) for (const z of [-.20,.20])
    k.box(desk,rubber,[.028,.743,.028],[x,.374,z]);
  for(const z of [-.20,.20]) k.box(desk,ink,[.519,.024,.024],[0,.216,z]);
  k.box(desk,ink,[.026,.021,.41],[-.248,.216,0]);
  monitor(k,group(desk,'Depth-processing display',0,.775,-.055),'ToFCare',.492);
  chair(k,group(g,'Care station chair',1.27,0,-.47,-Math.PI/2),true);
}

let glassShelf;
function psychiView(g,k) {
  const table=group(g,'Circular glass workstation',.79,0,1.23,Math.PI);
  const alloy=k.mat(chrome,.58,.32);
  glassShelf ??= new THREE.MeshStandardMaterial({ color:'#b0c8ca', metalness:.12, roughness:.2, opacity:.36, transparent:true, depthWrite:false });
  for (let i=0;i<3;i++) {
    const a=i*2*Math.PI/3, x=Math.cos(a), z=Math.sin(a);
    k.rod(table,alloy,[x*.264,.019,z*.264],[x*.197,.76,z*.197],.012);
    k.ellipsoid(table,rubber,[.016,.011,.016],[x*.264,.012,z*.264]);
  }
  for(const [y,r] of [[.285,.212],[.462,.222],[.75,.29]]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r,.008,6,32),alloy);
    rim.rotation.x=Math.PI/2; rim.position.y=y; table.add(rim);
    if(y!==.462) k.cylinder(table,glassShelf,r-.004,r-.004,.012,[0,y,0],32);
  }
  monitor(k,group(table,'Thermal monitoring display',0,.762,-.026),'PsychiView',.39,false);
  k.box(table,ink,[.102,.036,.077],[.075,.78,.118]);
  path(k,table,[[.135,.79,-.01],[.18,.7,-.08],[.173,.53,-.14],[.1,.47,-.16],[.19,.31,-.09]],.005,ink);
  const camera=group(g,'Thermal sensor stand',-.85,0,1.42,Math.PI+.55);
  tripod(k,camera,1.91,.245);
  k.rod(camera,ink,[0,1.88,0],[0,1.94,.081],.011);
  const head=group(camera,'Thermal camera',0,1.925,.091);
  head.rotation.x=.27; lens(k,head);
  path(k,camera,[[.04,1.92,.096],[.089,1.85,.077],[.065,1.73,.033],[.011,1.70,.015],[.014,1.06,.016]],.004,ink);
}

// In the silver panel the view direction controls the bands of floor, wall, and ceiling.
// This inexpensive room-coloured reflection does not require a second render of the scene.
let mirrorSurface;
function silverPanel() {
  if (!mirrorSurface) mirrorSurface = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vWorld;
      varying vec3 vFacing;
      void main(){
        vec4 world = modelMatrix * vec4(position,1.0);
        vWorld = world.xyz;
        vFacing = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec3 vFacing;
      void main(){
        vec3 dir = reflect(normalize(vWorld-cameraPosition), normalize(vFacing));
        vec3 lo = vec3(-3.5,.001,-5.275), hi = vec3(3.5,2.92,5.275);
        vec3 inv = 1.0 / (dir + vec3(.00001));
        vec3 farT = max((lo-vWorld)*inv,(hi-vWorld)*inv);
        float t = min(min(farT.x,farT.y),farT.z);
        vec3 p = vWorld + dir * t;
        vec3 col = mix(vec3(.36,.36,.33),vec3(.76,.80,.78),smoothstep(.79,.84,p.y));
        if(farT.y <= min(farT.x,farT.z)){
          if(dir.y<0.0){
            float strip=floor(p.z*8.2);
            float grain=fract(sin(strip*27.6)*518.7);
            col=mix(vec3(.40,.277,.159),vec3(.52,.378,.236),grain*.57+.25);
          } else {
            vec2 tile=abs(fract(p.xz*1.55)-.5);
            float edge=smoothstep(.468,.492,max(tile.x,tile.y));
            col=mix(vec3(.82,.84,.80),vec3(.64,.66,.63),edge);
          }
        }
        col=mix(col,vec3(.60,.72,.75),.14);
        gl_FragColor=vec4(col,1.0);
        #include <colorspace_fragment>
      }`,
    toneMapped:false,
  });
  return mirrorSurface;
}

function iMirror(g,k) {
  const mirror=group(g,'Full-length examination mirror',.27,0,.64,-Math.PI/2);
  for(const x of [-.197,.197]) for(const z of [-.078,.078]) caster(k,mirror,x,z);
  k.box(mirror,ink,[.59,.065,.30],[0,.083,0]);
  const body=group(mirror,'Silvered panel',0,.101,-.045);
  body.rotation.x=-.023;
  k.box(body,'#5c6665',[.554,1.68,.036],[0,.84,0]);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(.543,1.667),silverPanel());
  face.position.set(0,.84,.0188); body.add(face);
  k.box(body,'#515d60',[.544,.042,.037],[0,.022,.006]);
  // Rails run away from the white chair into the room. Walkers enter between the two feet.
  const rails=group(g,'Parallel gait bars',-.97,0,-.24,Math.PI/2);
  const metal=k.mat(chrome,.54,.32);
  for(const z of [-.74,.74]) {
    k.box(rails,ink,[.74,.042,.088],[0,.025,z]);
    for (const side of [-1,1]) {
      const x=side*.268;
      k.rod(rails,metal,[x,.046,z],[x,.44,z],.013);
      k.rod(rails,rubber,[x,.422,z],[x,.733,z],.02);
      k.ellipsoid(rails,ink,[.025,.032,.025],[x,.417,z]);
    }
  }
  for(const side of [-1,1]) {
    const x=side*.268;
    path(k,rails,[[x,.708,-.74],[x,.748,-.73],[x,.778,-.69],[x,.783,-.62],[x,.783,-.22]],.019,ink);
    k.rod(rails,metal,[x,.783,-.22],[x,.783,.22],.018);
    path(k,rails,[[x,.783,.22],[x,.783,.62],[x,.778,.69],[x,.748,.73],[x,.708,.74]],.019,ink);
  }
  chair(k,group(g,'Slatted exercise chair',.129,0,-.255,-Math.PI/2),false);
  for(const [dx,dz,col] of [[.08,-.57,'#9ac3d1'],[.08,-.665,'#93bdca'],[.06,-.76,'#baabc4']]) {
    const wt=group(g,'Hand weight',dx,.041,dz,.05);
    k.rod(wt,col,[-.072,0,0],[.072,0,0],.014);
    for(const x of [-.064,.064]) {
      const bell=k.cylinder(wt,col,.039,.039,.042,[x,0,0],8);
      bell.rotation.z=Math.PI/2;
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
