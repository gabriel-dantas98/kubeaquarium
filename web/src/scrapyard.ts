import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Point = [number, number, number];
const navy = 0x102139, black = 0x081120, cream = 0xffedbd, steel = 0x80abbc;
const brass = 0xffad32, mint = 0x63ffdf;
const sides = [-1, 1];

// Bake paint and local transforms once. A rivet or stripe doesn't need a
// separate material or draw call. Only articulated parts get their own mesh.
class Parts {
  private pieces: THREE.BufferGeometry[] = [];

  private add(shape: THREE.BufferGeometry, paint: number, [x,y,z]: Point) {
    const g = shape.index ? shape.toNonIndexed() : shape;
    g.deleteAttribute('uv');
    g.translate(x,y,z);
    // Compensate for the blue water and dark underside of the cockpit.
    const color = new THREE.Color(paint).multiplyScalar(paint === mint ? 3.3 : 1.43);
    const count = g.getAttribute('position').count;
    const colors = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    for (let i = 0; i < count; i++) colors.setXYZ(i, color.r, color.g, color.b);
    g.setAttribute('color', colors);
    this.pieces.push(g);
  }

  box(color: number, pos: Point, [w,h,d]: Point, bevel = 0, angle = 0) {
    const g = bevel ? new RoundedBoxGeometry(w,h,d,1,bevel) : new THREE.BoxGeometry(w,h,d);
    this.add(g.rotateZ(angle), color, pos);
  }

  oval(color: number, pos: Point, [w,h,d]: Point, tilt = 0) {
    this.add(new THREE.SphereGeometry(1,18,12).scale(w,h,d).rotateZ(tilt), color, pos);
  }

  ring(color: number, pos: Point, radius: number, thickness: number) {
    this.add(new THREE.TorusGeometry(radius, thickness, 6, 24), color, pos);
  }

  pipe(color: number, points: Point[], radius: number) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    this.add(new THREE.TubeGeometry(curve, points.length * 3, radius, 7, false), color, [0,0,0]);
  }

  mount(parent: THREE.Group, name: string) {
    const mesh = new THREE.Mesh(mergeGeometries(this.pieces), new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: .52, metalness: .15,
    }));
    mesh.name = name;
    parent.add(mesh);
    return mesh;
  }
}

export class SalvageHull extends THREE.Group {
  animate: (seconds: number, thrust: number) => void = () => {};

  constructor() {
    super();
    this.position.y = .035;
    this.scale.setScalar(.91);
  }
}

// Positive Z faces the pilot. Ducts belong to the static hull and each fan
// doubles as a wake emitter, just like the original fleet.
function fan(hull: SalvageHull, body: Parts, x: number, y: number, z: number, r: number, color: number) {
  body.oval(navy,[x,y,z-.25],[r*1.12,r*1.12,.33]);
  body.oval(black,[x,y,z],[r,r,.025]);
  body.ring(color,[x,y,z+.02],r,.027);
  const rotor = new THREE.Group();
  rotor.name = 'rotor';
  rotor.position.set(x,y,z+.04);
  hull.add(rotor);
  const blades = new Parts();
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * 2 / 5;
    blades.box(steel,[-.51*r*Math.sin(angle),.51*r*Math.cos(angle),0],[.29*r,.71*r,.018],0,angle-.23);
  }
  blades.oval(color,[0,0,.016],[r*.29,r*.29,r*.23]);
  blades.mount(rotor,'impeller');
}

export function buildChimp() {
  const hull = new SalvageHull(), body = new Parts();
  const rust = 0xb54821, copper = 0xe47832;
  body.oval(rust,[0,0,-.18],[.56,.44,.88]);
  body.oval(copper,[0,.04,.21],[.52,.45,.43]);
  body.ring(navy,[0,.02,.23],.47,.036);
  body.oval(cream,[0,-.13,.58],[.38,.213,.14]);
  for (const s of sides) {
    // Salvaged ear turbines, mismatched goggles and a bolted jaw.
    body.oval(rust,[s*.592,.04,.385],[.29,.28,.30]);
    body.ring(copper,[s*.605,.04,.69],.223,.055);
    fan(hull,body,s*.605,.04,.72,.167,s < 0 ? mint : brass);
    body.oval(cream,[s*.169,.112,.537],[.245,.241,.092]);
    body.ring(navy,[s*.181,.137,.622],.147,.046);
    body.ring(s < 0 ? brass : steel,[s*.181,.137,.667],.142,.023);
    body.oval(black,[s*.181,.137,.65],[.137,.137,.064]);
    body.oval(mint,[s*.168,.133,.708],[.047,.071,.018]);
    body.oval(0xffffff,[s*.168-.03,.171,.725],[.022,.022,.011]);
    body.oval(rust,[s*.06,-.052,.72],[.034,.021,.018],s*.36);
    body.box(navy,[s*.324,-.30,.43],[.15,.07,.22],.02,s*.18);
    body.oval(steel,[s*.307,-.28,.651],[.026,.026,.018]);
  }
  body.box(black,[0,-.167,.713],[.37,.103,.04],.019,.085);
  for (let i = -2; i <= 2; i++) {
    body.box(i === 1 ? brass : 0xfffaf0,[i*.066,-.157+.006*i,.742],[.055,.069,.022],.008,.085);
  }
  body.box(steel,[.276,.35,.463],[.222,.092,.085],.015,-.47);
  for (const s of sides) body.oval(navy,[.276+s*.07,.35-s*.033,.51],[.017,.017,.012]);
  body.box(navy,[0,.457,.08],[.225,.087,.24],.026);
  body.mount(hull,'patched-boiler');

  const key = new Parts();
  key.box(brass,[0,.116,0],[.064,.25,.064]);
  for (const s of sides) key.ring(brass,[s*.104,.259,0],.105,.036);
  const winder = key.mount(hull,'clockwork');
  winder.position.set(0,.47,.08);
  hull.animate = (t, thrust) => {
    winder.rotation.z = -.25 + .09 * Math.sin(t * 5) + .12 * thrust;
    winder.rotation.y = t * 1.7 + .18 * Math.sin(t * 9);
  };
  return hull;
}

function slice(hull: SalvageHull, side: number) {
  const toast = new Parts();
  for (const [color, size, z] of [[0x9f411c,1,0],[0xffd076,.82,.036]]) {
    toast.box(color,[0,.15,z],[.395*size,.362*size,.07],.033);
    toast.oval(color,[0,.313,z],[.242*size,.123*size,.04]);
  }
  // One burnt time series per slice.
  toast.pipe(0x8a3217,[[-.134,.115,.075],[-.06,.216,.075],[.019,.163,.075],[.13,.305,.075]],.018);
  const bread = toast.mount(hull,'toast');
  bread.position.set(side*.243,.17,.23);
  return bread;
}

export function buildToaster() {
  const hull = new SalvageHull(), body = new Parts();
  const enamel = 0xec3932;
  body.box(navy,[0,-.259,0],[1.18,.17,1.41],.076);
  body.box(enamel,[0,0,0],[1.25,.58,1.4],.142);
  body.box(cream,[0,.238,0],[1.19,.131,1.31],.065);
  body.box(black,[0,.296,.23],[1.025,.022,.21],.011);
  body.box(steel,[0,.146,.685],[1.08,.043,.043],.02);
  body.box(navy,[0,-.067,.701],[.584,.23,.06],.03);
  for (let i = -2; i <= 2; i++) {
    const h = [.08,.133,.074,.111,.166][i+2];
    body.box(i === 2 ? 0xff5032 : brass,[i*.098,-.151+h/2,.737],[.056,h,.024]);
  }
  for (const s of sides) {
    body.box(steel,[s*.681,-.026,.13],[.38,.109,.58],.04);
    body.oval(cream,[s*.738,-.072,.21],[.207,.205,.573]);
    body.ring(enamel,[s*.738,-.072,.644],.174,.033);
    fan(hull,body,s*.738,-.072,.799,.158,brass);
    body.oval(navy,[s*.419,-.064,.698],[.081,.081,.04]);
    body.box(cream,[s*.419,-.064,.74],[.025,.095,.019],0,-.67);
  }
  body.mount(hull,'enamel');
  const slices = sides.map(s => slice(hull,s));
  hull.animate = (t, thrust) => {
    slices.forEach((bread,i) => {
      const phase = (t * .67 + i * .42 + .21) % 1;
      // Ballistic pop, followed by a short rest in the slot.
      const jump = Math.max(0, 1 - ((phase - .31) / .31) ** 2);
      bread.position.y = .157 + jump * (.279 + thrust * .082);
      bread.rotation.z = sides[i] * (.03 + jump * .137);
    });
  };
  return hull;
}

export function buildSquid() {
  const hull = new SalvageHull(), body = new Parts();
  const plum = 0x7439d5, orchid = 0xc685ff, pink = 0xfa7dce;
  body.oval(plum,[0,.105,-.24],[.514,.444,.89]);
  body.oval(orchid,[0,.134,.171],[.544,.45,.45]);
  body.oval(navy,[0,.11,.483],[.479,.272,.183]);
  body.oval(black,[0,.11,.525],[.438,.225,.159]);
  for (const s of sides) {
    body.oval(plum,[s*.457,.317,-.41],[.33,.111,.355],s*.56);
    body.oval(pink,[s*.62,.402,-.37],[.144,.055,.217],s*.56);
    body.oval(mint,[s*.163,.116,.678],[.048,.086,.026]);
    for (let i = 0; i < 3; i++) body.oval(pink,[s*(.259+i*.033),.047,.652-i*.012],[.01,.027,.014],-.35);
    body.oval(plum,[s*.494,-.019,.227],[.18,.178,.514]);
    fan(hull,body,s*.509,-.019,.714,.119,mint);
  }
  body.mount(hull,'mantle');
  const arms = [-3,-2,-1,1,2,3].map(i => {
    const arm = new Parts(), s = Math.sign(i);
    const outer = Math.abs(i) === 3;
    const inner = Math.abs(i) === 1;
    const tip: Point = [s*(outer ? .397 : inner ? -.047 : .137),outer ? -.066 : inner ? -.301 : -.241,.28];
    arm.pipe(outer ? orchid : plum,[[0,0,0],[inner ? 0 : s*.076,-.16,.115],[tip[0]*.73,tip[1]-.10,.224],tip],.064);
    arm.oval(pink,tip,[.069,.069,.069]);
    arm.oval(mint,[tip[0],tip[1],tip[2]+.054],[.042,.042,.022]);
    const mesh = arm.mount(hull,'sync-arm');
    mesh.position.set(i*.126,-.091,.358);
    return mesh;
  });
  hull.animate = (t, thrust) => {
    arms.forEach((arm,i) => {
      const side = i < 3 ? -1 : 1;
      const wave = Math.sin(4*t - Math.abs(i-2.5)*1.35);
      arm.rotation.z = side * (.18 + thrust*.12) * wave;
      arm.rotation.x = .19 * Math.cos(t*4 - Math.abs(i-2.5));
    });
  };
  return hull;
}
