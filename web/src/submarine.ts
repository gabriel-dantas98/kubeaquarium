import * as THREE from 'three';
import { buildChimp, buildSquid, buildToaster, SalvageHull } from './scrapyard';

// Docker-blue palette shared with the rest of the aquarium.
const HULL_BLUE = 0x1d63ed;
const TRIM_DARK = 0x0b1f3f;
const GLOW_CYAN = 0x8fe8ff;

export const SUBMARINE_MODELS = [
  { id: 'nautilus', name: 'Nautilus', description: 'Classic exploration hull', color: '#5b9bff' },
  { id: 'manta', name: 'Manta', description: 'Swept wings · cyan canopy', color: '#63edcf' },
  { id: 'atlas', name: 'Atlas', description: 'Twin pods · industrial frame', color: '#ffbc69' },
  { id: 'prometoast', name: 'Prometoast', description: 'Hot metrics. Extra crispy.', color: '#ff9783' },
  { id: 'argo-squid', name: 'Argo Squid', description: 'Six arms. Always in sync.', color: '#dcacff' },
  { id: 'chaos-chimp', name: 'Chaos Chimp', description: 'Wind it up. What could go wrong?', color: '#ffcd63' },
] as const;
export type SubmarineModelId = typeof SUBMARINE_MODELS[number]['id'];
export function isSubmarineModel(value: unknown): value is SubmarineModelId {
  return SUBMARINE_MODELS.some(model => model.id === value);
}

export function buildSubmarineCockpit(model: SubmarineModelId = 'nautilus'): Cockpit {
  const root = new Cockpit();
  root.name = 'submarine-cockpit';
  root.position.set(0, -.855, -2.98);
  root.scale.setScalar(0.60);
  setSubmarineModel(root, model);
  return root;
}

/** Replace only the hull; camera pose, recoil and navigation remain intact. */
export function setSubmarineModel(root: Cockpit, model: SubmarineModelId): void {
  if (root.userData.model === model) return;
  const geometry = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  root.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    geometry.add(object.geometry);
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material);
  });
  root.clear();
  root.rotors.length = 0;
  geometry.forEach(item => item.dispose());
  materials.forEach(item => item.dispose());
  const hull = builders[model]();
  root.salvage = hull instanceof SalvageHull ? hull : undefined;
  root.salvage?.animate(0, 0);
  hull.name = model;
  // A short-range deck light travels with the vessel so its silhouette remains
  // readable when the player turns away from the aquarium's world lighting.
  const deckLight = new THREE.PointLight(0xc9e8ff, 5, 5, 2);
  deckLight.position.set(-1.2, 2.5, 1.5);
  hull.add(deckLight);
  hull.traverse(object => {
    if (object instanceof THREE.Group && object.name === 'rotor') root.rotors.push(object);
    if (!(object instanceof THREE.Mesh)) return;
    const material = object.material as THREE.MeshStandardMaterial;
    if (material instanceof THREE.MeshStandardMaterial && !material.vertexColors && material.emissive.getHex() === 0) {
      material.emissive.copy(material.color);
      material.emissiveIntensity = .18;
    }
  });
  root.add(hull);
  root.userData.model = model;
}

const builders = {
  nautilus: buildNautilus, manta: buildManta, atlas: buildAtlas,
  prometoast: buildToaster, 'argo-squid': buildSquid, 'chaos-chimp': buildChimp,
} satisfies Record<SubmarineModelId, () => THREE.Group>;

// The aft (+Z) face is the player's primary view of each vessel.
export class Cockpit extends THREE.Group {
  readonly rotors: THREE.Group[] = [];
  salvage?: SalvageHull;
}

function addDrive(hull: THREE.Group, x: number, y: number, z: number, radius: number, glow: THREE.Material) {
  const duct = new THREE.Group();
  duct.position.set(x, y, z);
  duct.scale.setScalar(radius);
  hull.add(duct);
  const metal = surface(0x192f48);
  part(duct, new THREE.CylinderGeometry(1, 1.06, .45, 24), metal, [0,0,-.24]).rotation.x = Math.PI / 2;
  part(duct, new THREE.TorusGeometry(.91,.075,6,28), glow, [0,0,.04]);
  const rotor = new THREE.Group();
  rotor.name = 'rotor';
  duct.add(rotor);
  const blade = new THREE.BoxGeometry(.16,.62,.055).translate(0,.49,0);
  const bladeMetal = surface(0x82b1ce);
  for (let i = 0; i < 5; i++) {
    const vane = part(rotor, blade, bladeMetal, [0,0,.05]);
    vane.rotation.z = i * Math.PI * 2 / 5;
  }
  part(rotor, new THREE.SphereGeometry(.23,10,6), glow, [0,0,.03]);
}

function buildNautilus(): THREE.Group {
  const root = new THREE.Group();
  const hull = surface(HULL_BLUE), navy = surface(TRIM_DARK), porcelain = surface(0xe5f3ff);
  const glow = surface(GLOW_CYAN, 0x42cdfa), stripe = surface(0xffaa32);
  const shell = part(root, new THREE.CapsuleGeometry(.32,1.22,8,24), hull, [0,0,0]);
  shell.rotation.x = Math.PI / 2;
  for (const z of [-.53,.49]) {
    part(root, new THREE.TorusGeometry(.319,.035,8,28), porcelain, [0,0,z]);
  }
  // Raised observation blister, with a wrap-around glass band.
  part(root, new THREE.CylinderGeometry(.155,.21,.29,20), navy, [0,.37,-.29], [1,1,1.48]);
  part(root, new THREE.CylinderGeometry(.155,.17,.095,20), glow, [0,.51,-.29], [1,1,1.48]);
  part(root, new THREE.SphereGeometry(.171,16,8), porcelain, [0,.56,-.29], [1,.45,1.5]);
  part(root, new THREE.BoxGeometry(.85,.044,.14), porcelain, [0,.42,-.32]);
  part(root, new THREE.BoxGeometry(.08,.025,.45), stripe, [0,.316,.22]);
  for (const side of [-1,1]) {
    const foil = part(root, new THREE.BoxGeometry(.43,.055,.25), porcelain, [side*.4,0,.43]);
    foil.rotation.y = -side * .35;
    const pod = part(root, new THREE.CapsuleGeometry(.107,.52,6,12), navy, [side*.51,0,.47]);
    pod.rotation.x = Math.PI / 2;
    part(root, new THREE.TorusGeometry(.109,.018,6,16), stripe, [side*.51,0,.56]);
    part(root, new THREE.SphereGeometry(.045,8,6), glow, [side*.51,0,.12]);
    for (let i = 0; i < 3; i++) {
      part(root, new THREE.SphereGeometry(.032,8,6), glow, [side*.272,.16,-.37 + .24*i]);
    }
  }
  addDrive(root,0,0,.97,.245,glow);
  return root;
}

function surface(color: number, emissive = 0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({color, roughness: .38, metalness: .4, emissive, emissiveIntensity: emissive ? 1.5 : 0});
}

function part(root: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material,
  position: [number, number, number], scale: [number, number, number] = [1, 1, 1]): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position); mesh.scale.set(...scale); root.add(mesh); return mesh;
}

function buildManta(): THREE.Group {
  const root = new THREE.Group();
  const hull = surface(0x167c79), edge = surface(0x63edcf), dark = surface(0x102f40);
  const glow = surface(0xaffff4, 0x35bfaa);
  part(root, new THREE.SphereGeometry(.4, 24, 16), hull, [0, 0, -.18], [1, .56, 2.5]);
  part(root, new THREE.SphereGeometry(.25, 20, 12), glow, [0, .18, -.48], [.82, .5, 1.5]);
  part(root, new THREE.SphereGeometry(.21,16,10), dark, [0, .22, -.48], [.76,.51,1.55]);
  for (let i = 0; i < 4; i++) {
    const z = .03 + i * .126;
    part(root, new THREE.BoxGeometry(.37 - i * .052,.032,.054), i === 0 ? glow : edge,
      [0, .223 * Math.sqrt(1 - (z + .18)**2), z]).rotation.x = .25 * (z + .18);
  }
  const outline = new THREE.Shape();
  outline.moveTo(-.24, -.7); outline.lineTo(-1.12, .6); outline.lineTo(-.3, .4);
  outline.lineTo(0, .72); outline.lineTo(.3, .4); outline.lineTo(1.12, .6); outline.lineTo(.24, -.7); outline.closePath();
  const wing = part(root, new THREE.ExtrudeGeometry(outline, {depth: .065, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 1}), hull, [0, 0, 0]);
  wing.rotation.x = Math.PI / 2;
  for (const side of [-1, 1]) {
    const engine = part(root, new THREE.CapsuleGeometry(.115, .65, 6, 12), dark, [side * .6, -.01, .3]);
    engine.rotation.x = Math.PI / 2;
    addDrive(root, side * .6, -.01, .76, .116, glow);
    const tip = part(root, new THREE.BoxGeometry(.051,.24,.19), edge, [side*1.02,.065,.47]);
    tip.rotation.z = -side * .52;
    part(root, new THREE.SphereGeometry(.037,8,6), glow, [side*1.08,.17,.51]);
    part(root, new THREE.BoxGeometry(.05, .035, .62), edge, [side * .34, .12, .02]);
  }
  return root;
}

function buildAtlas(): THREE.Group {
  const root = new THREE.Group();
  const hull = surface(0xdf7d28), trim = surface(0x243447), accent = surface(0xffd18c);
  const glow = surface(0xb8edff, 0x45b4ec);
  part(root, new THREE.BoxGeometry(.64, .36, .95), trim, [0, .02, 0]);
  part(root, new THREE.SphereGeometry(.28, 16, 12), glow, [0, .2, -.22], [1, .8, 1.35]);
  part(root, new THREE.TorusGeometry(.275,.035,8,20), hull,[0,.245,-.22],[1,1.36,1]).rotation.x = Math.PI / 2;
  part(root, new THREE.BoxGeometry(.53,.08,.06), glow, [0,.005,.48]);
  part(root, new THREE.BoxGeometry(1.42, .09, .18), accent, [0, .12, .45]);
  for (const side of [-1, 1]) {
    const pod = part(root, new THREE.CapsuleGeometry(.25, 1.38, 8, 16), hull, [side * .53, -.05, 0]);
    pod.rotation.x = Math.PI / 2;
    for (const z of [-.48, .43]) {
      part(root, new THREE.TorusGeometry(.253, .034, 8, 16), trim, [side * .53, -.05, z]);
    }
    part(root, new THREE.SphereGeometry(.12, 12, 8), glow, [side * .53, -.05, -.94], [1, 1, .3]);
    addDrive(root,side * .53,-.05,.96,.21,glow);
    part(root, new THREE.BoxGeometry(.065,.036,.82), accent, [side*.53,.20,0]);
    for (let i = 0; i < 3; i++) {
      part(root, new THREE.BoxGeometry(.125,.036,.057), trim, [side*.53,.22,.08 + i*.11]);
    }
    part(root, new THREE.BoxGeometry(.055, .44, .27), accent, [side * .53, .17, .65]);
  }
  return root;
}
