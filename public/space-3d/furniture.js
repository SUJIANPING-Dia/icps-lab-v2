import * as THREE from './vendor/three.module.min.js';
import { batchEquipment } from './equipment-kit.js';
import { makeBed, privacyCurtain } from './furniture-beds.js';
import {
  finishes, group, footprint, box, roundedRect, profile, panel, disc, rod, tube,
  surface, caster, quarterTurn, halfTurn, tau,
} from './furniture-surfaces.js';

const sides = [-1, 1];

// The editor and published layouts use these original plan coordinates in metres.
// The two convex parts leave the chair side of the L open to visitors.
const counterPlan = {
  edge: 2.522,
  depth: 0.421,
  returnInside: 1.918,
  returnLength: 1.60,
  radius: 0.228,
};

function counterFootprint(inset = 0) {
  const left = 0.009 + inset;
  const edge = counterPlan.edge - inset;
  const front = -counterPlan.depth + inset;
  const rear = -inset;
  const returnInside = counterPlan.returnInside + inset;
  const returnEnd = counterPlan.returnLength - inset;
  const radius = counterPlan.radius - inset;
  const footprint = new THREE.Shape();
  footprint.moveTo(left, rear);
  footprint.lineTo(returnInside, rear);
  footprint.lineTo(returnInside, returnEnd);
  footprint.lineTo(edge - 0.035, returnEnd);
  footprint.quadraticCurveTo(edge, returnEnd, edge, returnEnd - 0.035);
  footprint.lineTo(edge, front + radius);
  footprint.quadraticCurveTo(edge, front, edge - radius, front);
  footprint.lineTo(left, front);
  footprint.closePath();
  return footprint;
}

function counter(parent, m) {
  const desk = group(parent,'Blue and white reception counter',3.493,-1.291,halfTurn);
  const points = counterFootprint().getPoints(12);
  if (points.at(-1).equals(points[0])) points.pop();
  const outline = points.map(({ x, y }) => ({ x, z: -y }));
  const corner = outline.findIndex(({ x, z }) => x === counterPlan.returnInside && z === 0);
  const front = outline.findIndex(({ z }) => z > 0);
  const divider = { x: counterPlan.edge, z: 0 };
  desk.userData.placement = {
    label:'接待櫃臺', outline,
    id: 'counter',
    parts: [
      [...outline.slice(0, corner + 1), divider, ...outline.slice(front)],
      [...outline.slice(corner, front), divider],
    ],
  };

  function slab(material, shape, base, thickness, bevel) {
    profile(desk,material,shape,0,base+thickness/2,0,thickness,bevel,24).rotation.x=-quarterTurn;
  }
  slab(m.shadow,counterFootprint(.018),0,.058,.002);
  slab(m.steel,counterFootprint(.016),.011,.042,.001);
  slab(m.white,counterFootprint(.004),.058,.109,.003);
  slab(m.edge,counterFootprint(.008),.167,.006,.001);
  // Continuous blue laminate wraps the outside corner all the way down the return.
  const skin = new THREE.Shape();
  skin.moveTo(1.13,-.411);
  skin.lineTo(2.287,-.411);
  skin.quadraticCurveTo(2.509,-.411,2.509,-.191);
  skin.lineTo(2.509,1.558);
  skin.lineTo(2.467,1.558);
  skin.lineTo(2.467,-.189);
  skin.quadraticCurveTo(2.467,-.368,2.283,-.368);
  skin.lineTo(1.13,-.368);
  skin.closePath();
  slab(m.teal,skin,.173,.658,.002);
  slab(m.edge,counterFootprint(.015),.828,.009,.002);
  slab(m.white,counterFootprint(.004),.837,.038,.003);
  // Raised privacy shroud with a continuous rolled transition into the low worktop.
  const wing = new THREE.Shape();
  wing.moveTo(.014,.117);
  wing.lineTo(1.674,.117);
  wing.lineTo(1.464,.849);
  wing.bezierCurveTo(1.419,1.005,1.367,1.115,1.177,1.115);
  wing.lineTo(.014,1.115);
  wing.closePath();
  profile(desk,m.white,wing,0,0,.36,.13,.005,18);
  box(desk,m.white,.055,.629,.151,.083,.966,.291);
  panel(desk,m.white,2.22,.499,-1.571,.59,.663,.048,.014,.004);
  box(desk,m.interior,1.202,.495,.284,2.324,.654,.024);
  box(desk,m.interior,2.456,.495,-.666,.026,.654,1.736);

  function cabinetRun(run, edges, kneeSpaces) {
    for (const x of edges) box(run,m.white,x,.496,.134,.019,.655,.267);
    for (let i=1; i<edges.length; i++) {
      const x = (edges[i]+edges[i-1])/2;
      const w = edges[i]-edges[i-1]-.008;
      if (kneeSpaces.includes(i)) {
        box(run,m.interior,x,.749,.268,w-.021,.122,.022);
        box(run,m.white,x,.689,.118,w-.014,.023,.231);
        continue;
      }
      for (const [y,h] of [[.423,.49],[.746,.143]]) {
        panel(run,m.white,x,y,.016,w,h,.024,.008);
      }
      panel(run,m.shadow,x,.731,.004,.105,.033,.009,.009);
      box(run,m.edge,x,.738,-.002,.09,.012,.011);
      disc(run,m.chrome,x,.786,.003,.01,.006).rotation.x=quarterTurn;
      const hx=x+(i%2 ? 1 : -1)*(w/2-.054);
      tube(run,m.steel,[[hx,.58,.004],[hx,.568,-.018],[hx,.49,-.018],[hx,.478,.004]],.006,10);
    }
  }
  cabinetRun(desk,[.09,.47,.95,1.423,1.918],[2,3]);
  cabinetRun(group(desk,'Return cabinetry',1.918,-.014,quarterTurn),[0,.501,1.009,1.533],[]);
  // The side of the corner cupboard is visible through the knee space.
  box(desk,m.white,1.957,.492,.14,.049,.666,.302);
  for (const x of [.53,1.23]) {
    disc(desk,m.steel,x,.876,.202,.024,.003);
    disc(desk,m.rubber,x,.878,.202,.017,.003);
  }
}

function storage(parent, m) {
  const station = group(parent,'Woodgrain storage cabinet',-2.37,.33);
  footprint(station,'木紋矮櫃',-1.092,-.275,.975,.225,'woodCabinet');
  // The blue head-display cart uses the remaining width at the same anchor.
  const unit = group(station,'Double-sided oak cabinet',.20);
  box(unit,m.toe,0,.033,-.005,1.47,.066,.399);
  box(unit,m.oak,0,.085,-.005,1.514,.038,.42);
  box(unit,m.oak,0,.474,-.194,1.494,.747,.031);
  for (const x of [-.741,-.208,.208,.741]) {
    box(unit,m.oak,x,.476,-.002,.024,.744,.411);
  }
  for (const y of [.33,.585]) {
    box(unit,m.crosscut,0,y,.01,.393,.021,.38);
    box(unit,m.oak,0,y,.202,.393,.021,.008);
  }
  for (const side of sides) {
    const x = side*.475;
    box(unit,m.toe,x,.476,.174,.51,.748,.036);
    panel(unit,m.oak,x,.476,.208,.513,.735,.024,.004,.0015);
    const hx = side*.27;
    tube(unit,m.steel,[[hx,.65,.219],[hx,.639,.238],[hx,.531,.238],[hx,.52,.219]],.005,12);
  }
  box(unit,m.toe,0,.846,0,1.51,.008,.419);
  panel(unit,m.crosscut,0,.87,0,1.55,.45,.04,.008,.003).rotation.x=-quarterTurn;
}

function divider(parent,m,x,z,width,yaw = 0) {
  const g = group(parent,'Upholstered privacy partition',x,z,yaw);
  footprint(g,'灰色隔板',-width/2,-.041,width/2,.041);
  box(g,m.trim,0,.616,0,width,1.224,.078);
  for (const s of sides) {
    panel(g,m.partition,0,.621,s*.037,width-.013,1.214,.008,.006,.002);
  }
  panel(g,m.trim,0,1.236,0,width,.082,.016,.008,.002).rotation.x=quarterTurn;
}

// Each ring describes height, width radius, fore/aft radius and offset.
function porcelain(parent, material, sections, exponent = 1) {
  const s = n => Math.sign(n)*Math.abs(n)**exponent;
  const segments = 48;
  const bowl = surface(parent,material,segments,sections.length-1,(u,v,j) => {
    const [y,rx,rz,z] = sections[j];
    return [rx*s(Math.sin(tau*u)), y, z+rz*s(Math.cos(tau*u))];
  },true);
  // Smooth the shared edge of the first and last segments through the glaze.
  const normals = bowl.geometry.attributes.normal;
  for (let i=0; i<normals.count; i+=segments+1) {
    const a = new THREE.Vector3().fromBufferAttribute(normals,i);
    const b = new THREE.Vector3().fromBufferAttribute(normals,i+segments);
    a.add(b).normalize();
    normals.setXYZ(i,a.x,a.y,a.z);
    normals.setXYZ(i+segments,a.x,a.y,a.z);
  }
}

function washroom(parent,m) {
  const basin = group(parent,'Bathroom washbasin',.565,4.57,-quarterTurn);
  footprint(basin,'洗手盆',-.324,-.262,.324,.274);
  const rim = roundedRect(.632,.508,.043);
  rim.holes.push(roundedRect(.465,.32,.112,0,.052));
  profile(basin,m.porcelain,rim,0,.824,0,.106,.005).rotation.x=-quarterTurn;
  porcelain(basin,m.porcelain,[
    [.685,0,0,-.052],[.69,.102,.088,-.052],[.728,.212,.135,-.052],
    [.817,.255,.175,-.052],[.876,.243,.169,-.052],[.876,.226,.157,-.052],
    [.864,.215,.151,-.052],[.802,.193,.127,-.052],[.748,.142,.101,-.052],
    [.734,.103,.079,-.052],[.726,.034,.03,-.052],[.724,0,0,-.052],
  ],.78);
  disc(basin,m.steel,0,.729,-.052,.031,.005);
  disc(basin,m.dark,0,.732,-.052,.022,.003);
  disc(basin,m.chrome,0,.881,.173,.027,.009);
  disc(basin,m.dark,0,.966,.173,.021,.169);
  tube(basin,m.dark,[[0,1.024,.173],[0,1.024,.116],[0,1.021,.036],[0,1.008,.023]],.013);
  panel(basin,m.dark,0,1.057,.149,.023,.092,.009,.006).rotation.x=-quarterTurn;
  tube(basin,m.chrome,[[0,.686,-.05],[0,.512,-.05],[0,.494,.04],[0,.586,.075],[0,.587,.221]],.018);
  for (const x of [-.29,.29]) {
    for (const z of [-.222,.222]) box(basin,m.dark,x,.387,z,.024,.773,.024);
    box(basin,m.dark,x,.092,0,.024,.024,.453);
  }
  box(basin,m.dark,0,.092,.222,.6,.024,.024);
  const wc = group(parent,'Bathroom toilet',3.149,3.433,-quarterTurn);
  footprint(wc,'馬桶',-.199,-.282,.199,.344);
  porcelain(wc,m.porcelain,[
    [.003,0,0,-.015],[.003,.137,.231,-.012],[.013,.145,.236,-.012],
    [.077,.147,.238,-.011],[.18,.152,.249,-.004],[.28,.178,.286,.018],
    [.361,.19,.302,.028],[.388,.19,.302,.028],[.396,.185,.298,.028],
    [.398,.144,.214,.076],[.393,.14,.203,.076],[.348,.126,.182,.076],
    [.275,.099,.122,.074],[.236,.063,.076,.061],[.225,0,0,.061],
  ],.8);
  disc(wc,m.edge,0,.253,.063,.078,.003).scale.z=1.19;
  porcelain(wc,m.white,[
    [.401,.137,.207,.082],[.401,.184,.254,.082],[.409,.187,.258,.082],
    [.42,.184,.255,.082],[.424,.168,.239,.082],[.422,.13,.2,.082],
    [.414,.126,.193,.082],[.404,.129,.194,.082],[.401,.137,.207,.082],
  ],.91);
  panel(wc,m.porcelain,0,.519,-.207,.357,.272,.14,.029,.009);
  panel(wc,m.white,0,.662,-.207,.364,.147,.024,.026,.005).rotation.x=-quarterTurn;
  disc(wc,m.chrome,.095,.675,-.207,.022,.006);
  const lid = group(wc,'Raised seat cover',0,-.067);
  lid.position.y=.42;
  lid.rotation.x=-.149;
  panel(lid,m.white,0,.211,0,.353,.422,.027,.164,.007);
  for (const s of sides) {
    disc(lid,m.edge,s*.083,.009,0,.019,.072).rotation.z=quarterTurn;
    panel(lid,m.frame,s*.126,.188,.015,.018,.037,.006,.008);
  }
}

function seating(parent,m) {
  function seat(x,z,yaw,padded) {
    const chair = group(parent,padded ? 'Ochre chair' : 'Slatted chair',x,z,yaw);
    footprint(chair,'櫃檯座椅',-.216,-.23,.216,.231);
    const frame = padded ? m.dark : m.white;
    const finish = padded ? m.gold : m.white;
    panel(chair,finish,0,.441,0,.412,.398,padded ? .07 : .035,.079,padded ? .024 : .011).rotation.x=-quarterTurn;
    for (const s of sides) {
      const x=s*.168;
      tube(chair,frame,[[x*1.13,.006,-.181],[x,.401,-.132],[x,.417,.117],[x*1.13,.006,.187]],.012,19);
      rod(chair,frame,[x,.401,-.136],[x,.745,-.21],.012);
      for (const z of [-.181,.187]) disc(chair,m.edge,x*1.13,.009,z,.013,.018);
    }
    if (padded) {
      panel(chair,m.gold,0,.738,-.188,.372,.242,.067,.107,.023).rotation.x=-.105;
    } else {
      for (let i=0;i<5;i++) {
        const z=-.18-.011*i;
        const slat=panel(chair,m.white,0,.545+.048*i,z,.37,.036,.023,.012,.005);
        slat.rotation.x=-.195;
      }
    }
  }
  seat(3.219,.135,-1.36,true);
  seat(2.603,-.072,-2.75,false);
  const panelStand=group(parent,'Stored panel against partition',2.95,1.632);
  footprint(panelStand,'展示板',-.35,-.08,.35,.088);
  panel(panelStand,m.wrapped,0,.658,0,.695,1.318,.03,.01).rotation.x=.113;
}

function television(parent,m) {
  const tv=group(parent,'Television and wheeled stand',.55,-4.62);
  footprint(tv,'移動電視',-.857,-.325,.857,.268,'tv');
  panel(tv,m.dark,0,1.476,-.002,1.714,.985,.054,.017,.006);
  panel(tv,m.screen,0,1.48,.026,1.676,.936,.006,.005,.001);
  box(tv,m.steel,0,1.001,.027,1.68,.004,.004);
  box(tv,m.teal,.758,.998,.03,.009,.004,.002);
  panel(tv,m.rubber,0,1.386,-.051,1.296,.689,.079,.04,.02);
  for (let i=0;i<29;i++) box(tv,m.dark,(i-14)*.036,1.676,-.091,.012,.054,.004);
  for (const y of [1.264,1.56]) box(tv,m.dark,0,y,-.104,.754,.068,.029);
  for (const s of sides) {
    box(tv,m.dark,s*.098,.864,-.137,.053,1.491,.055);
    box(tv,m.rubber,s*.098,.515,-.106,.034,.728,.008);
    for (const z of [-.276,.222]) {
      const x=s*.338;
      tube(tv,m.dark,[[0,.134,-.136],[x*.37,.131,-.12+z*.33],[x*.76,.103,z*.69],[x,.078,z]],.022,12);
      caster(tv,m,x,z,.032,s*.475);
    }
  }
  for(const y of [.153,.759]) box(tv,m.dark,0,y,-.138,.25,.053,.046);
  panel(tv,m.dark,0,.533,.03,.435,.29,.027,.039,.006).rotation.x=-quarterTurn;
  tube(tv,m.rubber,[[.405,1.118,-.082],[.21,.73,-.144],[.05,.311,-.17],[-.177,.013,-.303]],.006);
}

function entrance(parent,m) {
  const bench=group(parent,'Workstation by the entrance window',2.42,-5.01);
  footprint(bench,'入口工作臺',-.93,-.205,.93,.205);
  for(const x of [-.863,-.507,.504,.872]) {
    for (const z of [-.142,.142]) caster(bench,m,x,z,.03);
  }
  panel(bench,m.dark,-.687,.404,0,.42,.671,.384,.016);
  box(bench,m.dark,-.141,.696,0,1.538,.077,.395);
  box(bench,m.dark,.696,.701,0,.457,.057,.39);
  for (const x of [.491,.893]) {
    for (const z of [-.173,.173]) box(bench,m.dark,x,.377,z,.034,.615,.03);
    box(bench,m.dark,x,.089,0,.034,.034,.378);
  }
  box(bench,m.dark,.696,.089,.172,.406,.034,.04);
  panel(bench,m.interior,.694,.383,.167,.364,.556,.021,.008);
  const fascia=new THREE.Shape();
  fascia.moveTo(-.895,.735);
  fascia.lineTo(.483,.735);
  fascia.lineTo(.483,1.028);
  fascia.lineTo(-.399,1.028);
  fascia.lineTo(-.895,.816);
  fascia.closePath();
  profile(bench,m.dark,fascia,0,0,0,.364,.005);
  for (const x of [-.39,.06]) {
    panel(bench,m.rubber,x+.175,.889,.183,.394,.253,.014,.008);
  }
  panel(bench,m.steel,.328,.898,.194,.034,.106,.008,.008);
  box(bench,m.dark,.328,.898,.2,.01,.064,.004);
  panel(bench,m.dark,.529,1.19,-.095,.497,.291,.03,.01);
  panel(bench,m.screen,.529,1.195,-.078,.477,.265,.005,.003,.001);
  box(bench,m.rubber,.528,.912,-.112,.048,.382,.065);
  panel(bench,m.dark,.528,.746,-.098,.191,.126,.032,.016).rotation.x=quarterTurn;
  disc(bench,m.white,-.396,1.039,0,.043,.015);
  disc(bench,m.chrome,-.396,1.074,0,.011,.056);
  disc(bench,m.white,-.396,1.17,0,.023,.145);
  disc(bench,m.dark,-.396,1.206,.023,.012,.003).rotation.x=quarterTurn;
  const board=group(parent,'Wrapped panel behind television',1.19,-5.157);
  footprint(board,'展示板',-.236,-.035,.236,.068);
  panel(board,m.white,0,.783,0,.469,1.472,.057,.025).rotation.x=-.043;
  box(board,m.dark,0,.041,.015,.471,.056,.106);
}

export function buildFurniture() {
  const furniture = new THREE.Group();
  furniture.name = 'Room furniture';
  const m = finishes();
  counter(furniture,m);
  television(furniture,m);
  entrance(furniture,m);
  seating(furniture,m);
  makeBed(furniture,m,4.239,'farBed','靠內側病床');
  makeBed(furniture,m,1.892,'nearBed','靠入口病床');
  storage(furniture,m);
  privacyCurtain(furniture,m);
  divider(furniture,m,.233,4.13,2.276,quarterTurn);
  divider(furniture,m,1.846,1.788,3.278);
  washroom(furniture,m);
  // Batch only within a rigid root. The editor and the station close-ups rely on
  // these pivots remaining independent, including after loading a saved pose.
  for (const root of furniture.children) batchEquipment(root);
  return furniture;
}
