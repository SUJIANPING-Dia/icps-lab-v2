import * as THREE from './vendor/three.module.min.js';
import {
  group, footprint, box, roundedRect, profile, panel, disc, rod, tube, surface,
  caster, quarterTurn, tau,
} from './furniture-surfaces.js';

const sides = [-1, 1];

// Close a pair of fabric surfaces along their common perimeter. Sampling the same
// points as the cloth gives the piping the creases of the cover, even at a corner.
function welt(parent, material, sample, radius, n) {
  const points = [];
  for (let i = 0; i < n; i++) points.push(sample(i/n,0));
  for (let i = 0; i < n; i++) points.push(sample(1,i/n));
  for (let i = 0; i < n; i++) points.push(sample(1-i/n,1));
  for (let i = 0; i < n; i++) points.push(sample(0,1-i/n));
  tube(parent, material, points, radius, n*5, true);
}

function fittedSheet(bed, m, phase) {
  const mattress = group(bed, 'Fitted cotton sheet');
  // Sample densely near the drop, so the top, radius and tucked edge are one surface.
  function sheet(u,v) {
    const s = Math.sin((u-.5)*Math.PI), t = Math.sin((v-.5)*Math.PI);
    const a = Math.abs(s), b = Math.abs(t);
    const drop = 1-(1-a**36)*(1-b**25);
    const gathers = .0034*Math.sin(45*s + 9*t + phase) + .0024*Math.sin(83*s - 11*t);
    const line = Math.exp(-((t + .22 + .04*Math.sin(4*s))**2)/.002);
    const crease = .0021*Math.sin(8*s + 10*t + phase) + .0016*Math.sin(15*t - 2*s) - .0038*line;
    // Shallow contact darkening at the compressed areas under the pillow and blanket.
    const contact = Math.exp(-((a-.74)**6)/.00034 - b**8/.255);
    return [
      s*(.957 - .026*b**14 - .014*a**100 + .004*b*Math.sin(17*t)),
      .563 + crease + gathers*(.25+.75*b**4) - .111*drop,
      t*(.423 - .034*a**18 - .016*b**70 + gathers),
      1-.29*contact-.046*line-.15*drop,
    ];
  }
  surface(mattress, m.sheet, 84, 48, sheet, false, 1.91,.88);
  box(mattress,m.hem,0,.472,0,1.834,.049,.778);
  // Pressed fold lines and soft edge piping.
  for (const side of sides) {
    const edge = Array.from({length:48}, (_,i) => sheet(.04+i*.92/47,side < 0 ? .047 : .953));
    tube(mattress, m.hem, edge, .0022, 48);
  }
}

function pillow(bed, m, far) {
  const cushion = group(bed, 'Pillow in cotton slip', -.727, far ? -.028 : .018, far ? -.035 : .055);
  function cover(u,v,side) {
    const a = 2*u-1, b = 2*v-1;
    const fill = Math.max(0,(1-a*a)*(1-b*b));
    const edge = 1 - fill;
    const plump = fill**.36;
    const creases = .003*Math.cos(22*b+5*a) + .002*Math.sin(15*a-9*b) + .002*Math.sin(33*a+13*b);
    const corner = .018 * (a*b)**4;
    const height = side > 0 ? .102*plump - .017*fill**8 : -.058*fill**.21;
    return [
      .207*a*(1-.035*b**6)+.009*Math.sin(3*b) + .004*edge*Math.cos(16*b),
      .608 + height + corner - .016*a + creases*edge + .006*Math.sin(4*b + a),
      .345*b*(1-.063*a*a) + .004*Math.sin(12*a + b),
      1-.065*edge + 7*creases*edge,
    ];
  }
  for (const side of sides) {
    surface(cushion, m.sheet, 32, 44, (u,v) => cover(u,v,side), side < 0,.43,.72);
  }
  welt(cushion, m.hem, (u,v) => cover(u,v,1), .003, 22);
  // Narrow overlap where the open end of the pillowcase folds in.
  const flap = Array.from({length:20}, (_,i) => cover(i/19,.94,1));
  tube(cushion, m.hem, flap, .0016, 30);
}

function foldedLinen(bed, m, far) {
  const stack = group(bed, 'Turned-down cotton blanket', far ? .715 : .676, far ? .003 : -.016, far ? .023 : -.04);
  // Return folds sit at alternating ends and the stack compresses towards its centre.
  for (let layer = 0; layer < 3; layer++) {
    function cover(u,v,side) {
      const a = 2*u-1, b = 2*v-1;
      const t = layer * .57;
      const fill = Math.max(0, (1-a**6)*(1-b**10))**.29;
      const ripple = .006*Math.sin(5*b+2*a+t) + .003*Math.sin(13*b - 2*a)
        + .0015*Math.cos(21*b-6*a+t) + .003*Math.sin(8*a+b);
      return [
        a*(.193+.008*Math.cos(6*b+t) - .011*b**10) + .006*Math.sin(3*b+t) + .005*layer,
        .579 + .022*layer + ripple + side*(.012+.004*a**4)*fill + .008*(a*b)**4,
        b*(.348-.011*a**6)+.008*Math.sin(6*a+t) + .004*layer,
        .87 + layer*.065 + 2*ripple,
      ];
    }
    for (const side of sides) {
      surface(stack, m.linen, 19, 31, (u,v) => cover(u,v,side), side < 0,.42,.72);
    }
    welt(stack, m.hem, (u,v) => cover(u,v,1), .0026, 15);
    if (layer === 2) {
      const seam = Array.from({length:30}, (_,i) => cover(.08,i/29,1));
      tube(stack, m.piping, seam, .0016, 38);
    }
  }
}

// The near bed has a bowed ABS end with large finger openings. The further bed
// has a flatter timber-coloured surround and a horizontal-grain insert.
function endBoard(bed, m, end, far) {
  const g = group(bed, end < 0 ? 'Headboard' : 'Footboard', end * 1.008, 0, end * quarterTurn);
  const paint = far ? m.walnut : m.frame;
  const top = (end < 0 ? .864 : .824) - (far ? .042 : 0);
  const contour = new THREE.Shape();
  contour.moveTo(-.439,.344);
  contour.lineTo(-.439,top-.119);
  contour.bezierCurveTo(-.434,top-.025,-.397,top-.018,-.323,top-.011);
  contour.quadraticCurveTo(0,top+.018,.323,top-.011);
  contour.bezierCurveTo(.397,top-.018,.434,top-.025,.439,top-.119);
  contour.lineTo(.439,.344);
  contour.lineTo(.372,.344);
  contour.lineTo(.372,.404);
  contour.quadraticCurveTo(.372,.433,.337,.433);
  contour.lineTo(-.337,.433);
  contour.quadraticCurveTo(-.372,.433,-.372,.404);
  contour.lineTo(-.372,.344);
  contour.closePath();
  for (const s of sides) {
    contour.holes.push(far
      ? roundedRect(.163,.061,.015,s*.292,top-.067)
      : roundedRect(.161,.117,.039,s*.318,top-.099));
  }
  profile(g,paint,contour,0,0,0,.053,.007,12);
  const h = top - (far ? .568 : .635);
  for (const side of sides) {
    const trimY = .456+h/2;
    panel(g,paint,0,trimY,side*.024,.721,h+.019,.011,.023,.003);
    panel(g,far ? m.teak : m.amber,0,trimY,side*.029,.699,h,.007,.017,.002);
    panel(g,far ? m.toe : m.edge,0,top-.074,side*.026,.312,.047,.008,.021,.003);
    panel(g,paint,0,top-.083,side*.029,.308,.030,.007,.014,.002);
  }
  for (const s of sides) {
    panel(g,paint,s*.401,.393,.002,.083,.133,.082,.014,.004);
    for (let i=0; i<4; i++) box(g,paint,s*.401,.365+i*.018,.046,.05,.009,.006);
  }
  if (!far && end > 0) {
    // Moulded lips of the clear card holder along the lower panel.
    for (const x of [-.067,.067]) box(g,m.edge,x,.525,.036,.003,.079,.003);
    box(g,m.edge,0,.486,.036,.135,.003,.003);
  }
}

function bedFrame(bed, m, far) {
  const frame = group(bed, 'Scissor lift, deck and folding rails');
  panel(frame,m.frame,0,.422,0,1.978,.873,.056,.057,.007).rotation.x = -quarterTurn;
  for (const side of sides) {
    const x = .796*side;
    box(frame,m.frame,x,.166,0,.051,.052,.737);
    for (const z of [-.356,.356]) {
      caster(frame,m,x-.023,z,.047,side*.38);
      disc(frame,m.frame,x,.153,z,.025,.078);
      disc(frame,m.rubber,x,.196,z,.024,.007);
    }
    const z = .313*side;
    box(frame,m.frame,0,.164,z,1.575,.046,.041);
    box(frame,m.frame,0,.368,z,1.876,.051,.041);
    for (const s of sides) {
      box(frame,m.frame,s*.353,.263,z,.548,.055,.035).rotation.z = -.356*s;
      for (const x of [s*.106,s*.610]) {
        disc(frame,m.steel,x,Math.abs(x)>.4 ? .17 : .354,z,.016,.051).rotation.x = quarterTurn;
      }
    }
    const rail = group(frame, 'Collapsed side guard',0,side*.438);
    panel(rail,m.frame,0,.365,0,1.747,.045,.035,.011).rotation.x = quarterTurn;
    for (const y of [.414,.479]) {
      rod(rail,m.chrome,[-.865,y,0],[.865,y,0],.013);
    }
    for (let i=0; i<6; i++) {
      const x = -.796+.294*i;
      rod(rail,m.frame,[x,.391,0],[x+.095,.474,0],.013);
      disc(rail,m.steel,x,.395,0,.018,.032).rotation.x = quarterTurn;
    }
    panel(rail,far ? m.teak : m.edge,0,.463,.012*side,1.676,.033,.012,.011);
    for (const x of [-.837,.837]) box(rail,m.frame,x,.448,0,.037,.082,.044);
  }
  // Wired bed controls hang over the near guard on the aisle-facing side.
  const remote = group(frame,'Bed controls',.47,.456);
  panel(remote,m.white,0,.395,0,.067,.132,.017,.012);
  for (let row=0; row<4; row++) {
    for (const x of [-.014,.014]) disc(remote,row === 3 ? m.teal : m.edge,x,.425-row*.02,.009,.008,.004).rotation.x=quarterTurn;
  }
  tube(remote,m.interior,[[0,.331,0],[.011,.254,-.041],[-.071,.249,-.129],[-.175,.36,-.196]],.004);
}

export function makeBed(parent, m, z, id, label) {
  const far = id === 'farBed';
  const bed = group(parent, 'Adjustable care bed', -2.376, z);
  bed.scale.set(.948,1,1.071);
  footprint(bed,label,-1.054,-.467,1.054,.467,id);
  bedFrame(bed,m,far);
  fittedSheet(bed,m,far ? .9 : 2.9);
  pillow(bed,m,far);
  foldedLinen(bed,m,far);
  for (const end of sides) endBoard(bed,m,end,far);
}

export function privacyCurtain(parent, m) {
  const rail = group(parent,'Ceiling track with curved return');
  box(rail,m.edge,-2.137,2.879,3.193,2.717,.032,.026);
  box(rail,m.edge,-.592,2.879,4.117,.026,.032,1.476);
  tube(rail,m.edge,[[-.779,2.879,3.193],[-.689,2.879,3.216],[-.615,2.879,3.288],[-.592,2.879,3.379]],.015);
  const g = group(parent,'Pleated privacy curtain', -3.25,3.193);
  footprint(g,'隱私簾',-.195,-.047,.195,.047);
  function fold(u,v) {
    const pinch = 1-.54*Math.exp(-((v-.528)**2)/.037);
    const wave = 8*tau*u + .59*Math.sin(4*tau*u+v*4) + .35*Math.cos(10*v+u);
    // Folds fan out from the narrow hooks above and below the tieback.
    const turn = .76*(1-Math.exp(-v*19));
    const across = .39*(u-.5)*pinch + .004*Math.sin(wave);
    const depth = pinch*(.036+.032*turn)*(Math.cos(wave)+.16*Math.sin(wave*2+v));
    return [
      across*Math.cos(turn)+depth*Math.sin(turn)+.009*Math.sin(v*6+u),
      2.807-2.555*v - .011*Math.sin(8*tau*u)**2 + v**3*.013*Math.sin(7*tau*u+3*v),
      depth*Math.cos(turn)-across*Math.sin(turn)+.006*Math.sin(v*8+u*5),
      .84+.16*Math.cos(wave),
    ];
  }
  surface(g,m.curtain,84,38,fold,false,.86,2.55);
  for (const v of [.012,.984,1]) {
    const points = Array.from({length:85},(_,i) => fold(i/84,v));
    tube(g,m.tie,points,.0026,96);
  }
  for (let i=0; i<=8; i++) {
    const [x,y,z] = fold(i/8,0);
    tube(g,m.white,[[x,2.866,0],[x,2.837,.006],[x,y-.013,z]],.004,6);
    disc(g,m.edge,x,2.858,0,.009,.015);
  }
  disc(g,m.tie,0,1.46,0,.116,.061,.115);
  disc(g,m.curtain,0,1.46,0,.117,.048);
}
