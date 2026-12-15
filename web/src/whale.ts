import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Local +X points toward the nose. Cargo has its own instanced geometry
// so the number of boxes can vary independently of body detail.
export function buildWhaleGeometry(part: 'near' | 'far' | 'cargo'): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  function add(geometry: THREE.BufferGeometry, region: number) {
    geometry.deleteAttribute('uv');
    const count = geometry.getAttribute('position').count;
    geometry.setAttribute('region', new THREE.Float32BufferAttribute(new Float32Array(count).fill(region), 1));
    parts.push(geometry);
  }

  if (part === 'cargo') {
    add(new THREE.BoxGeometry(), 4);
    return parts[0];
  }
  add(new THREE.BoxGeometry(.76, .075, .38).translate(.12,.38,0), 3);
  if (part === 'far') {
    add(new THREE.SphereGeometry(1, 7, 4).scale(.76, .43, .45).translate(.1, 0, 0), 0);
    add(new THREE.ConeGeometry(.32, .76, 4).scale(1, 1, .28).rotateZ(-Math.PI/2)
      .rotateX(Math.PI/2).translate(-.76, .06, 0), 1);
    return mergeGeometries(parts);
  }

  // Cross sections from the narrow caudal peduncle to a broad, round forehead.
  // Each entry is [x, height of center, vertical radius, lateral radius].
  const sections = [
    [-1.02,.10,0,0], [-.91,.10,.08,.10], [-.70,.04,.12,.14],
    [-.43,0,.25,.27], [-.14,-.015,.38,.39], [.21,-.02,.43,.46],
    [.46,-.015,.40,.42], [.65,0,.33,.34], [.78,.02,.21,.22], [.84,.03,0,0],
  ];
  const vertices: number[] = [], indices: number[] = [];
  const sides = 14;
  sections.forEach(([x, y, h, w], i) => {
    for (let j = 0; j < sides; j++) {
      const angle = j * Math.PI * 2 / sides;
      vertices.push(x, y + h * Math.cos(angle), w * Math.sin(angle));
      if (!i) continue;
      const a = (i - 1) * sides + j, b = (i - 1) * sides + (j + 1) % sides;
      if (i > 1) indices.push(a, b, a + sides);
      if (i < sections.length - 1) indices.push(b, b + sides, a + sides);
    }
  });
  const body = new THREE.BufferGeometry();
  body.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  body.setIndex(indices);
  body.computeVertexNormals();
  // The collapsed end rings share one normal each.
  const normals = body.getAttribute('normal');
  for (let j = 0; j < sides; j++) {
    normals.setXYZ(j, -1, 0, 0);
    normals.setXYZ(normals.count - 1 - j, 1, 0, 0);
  }
  add(body, 0);

  for (const side of [-1, 1]) {
    // Sweep the flukes aft and turn up their tips.
    const fluke = new THREE.SphereGeometry(1, 8, 4);
    const points = fluke.getAttribute('position');
    for (let i = 0; i < points.count; i++) {
      const span = (1 + side * points.getZ(i)) * .5;
      points.setXYZ(i, -.90 - .29 * span ** 2 + .135 * points.getX(i),
        .10 + .06 * span ** 2 + .052 * points.getY(i), side * (.49 * span - .025));
    }
    fluke.computeVertexNormals();
    add(fluke, 1);

    const flipper = new THREE.SphereGeometry(1, 8, 4);
    flipper.scale(.12, .052, .32);
    flipper.rotateX(side * .47);
    flipper.rotateY(-side * .72);
    flipper.translate(-.09, -.19, side * .47);
    add(flipper, 2);
  }

  return mergeGeometries(parts);
}

export function buildWhaleMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uReducedMotion: { value: 0 },
    },
    transparent: true,
    vertexShader: /* glsl */ `
      attribute vec4 tintAndState;
      attribute float swimPhase;
      attribute float region;
      uniform float uTime;
      uniform float uReducedMotion;
      varying vec3 vNormal, vColor, vLocal, vView;
      flat varying float vRegion, vState;

      void main() {
        vLocal = position;
        vRegion = region;
        float instanceState = tintAndState.w;
        vState = instanceState;
        vColor = tintAndState.rgb;
        vec3 p = position;
        vec3 n = normal;
        float speed = instanceState == 1.0 ? .45 : (instanceState == 3.0 ? 0.0 : 1.0);
        float motion = (1.0 - uReducedMotion) * speed;
        float phase = uTime * 3.15 * speed + swimPhase;
        // A wave travels from the shoulders to the flukes. Keep cargo rigid.
        float tail = region < 2. ? max(0., -p.x - .18) : 0.;
        float wave = phase - tail * 1.7;
        p.y += .24 * motion * tail * tail * sin(wave);
        n.x += .24 * motion * tail * (2. * sin(wave) - 1.7 * tail * cos(wave)) * n.y;
        if (region == 2.) {
          float beat = .27 * motion * sin(phase - .7);
          p.y += beat * max(0., abs(p.z) - .31);
          n.z -= beat * sign(p.z) * n.y;
        }

        vec4 world = instanceMatrix * vec4(p, 1.);
        vView = cameraPosition - world.xyz;
        vNormal = normalize(mat3(instanceMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal, vColor, vLocal, vView;
      flat varying float vRegion, vState;
      uniform float uTime, uReducedMotion;

      void main() {
        vec3 n = normalize(vNormal);
        vec3 view = normalize(vView);
        float light = max(0., dot(n, normalize(vec3(.35,1.,.42))));
        float rim = pow(1. - max(0., dot(n,view)), 3.);
        float visibility = smoothstep(.24, .49, max(max(vColor.r,vColor.g),vColor.b));
        vec3 skin = mix(vColor, sqrt(vColor), .32 * visibility);
        vec3 paint = skin;
        if (vRegion == 0.) {
          float x = vLocal.x;
          float jaw = vLocal.y + .16 - .10 * smoothstep(.42,.84,x) + .13 * max(0.,-x);
          paint = mix(paint, vec3(.72,.88,.96), (1. - smoothstep(-.022,.012,jaw)) * visibility);
          // Eyes and smile follow the actual curvature on both sides.
          if (x > .32) {
            vec2 eye = vLocal.xy - vec2(.49,.046);
            float smile = (1. - smoothstep(.006,.017,abs(jaw))) * smoothstep(.46,.52,x);
            float pupil = 1. - smoothstep(.064,.074,length(eye));
            paint = mix(paint, vec3(.008,.021,.065), max(pupil,smile));
            paint += visibility * (1. - smoothstep(.014,.021,length(eye - vec2(.018,.022))));
          }
        } else if (vRegion == 3.) {
          paint *= .35;
        } else if (vRegion == 4.) {
          // Raised frame, corrugated sides and a small corner plate.
          vec3 a = abs(vLocal);
          vec2 face = a.z >= .499 ? vLocal.xy : (a.x >= .499 ? vLocal.zy : vLocal.xz);
          float edge = smoothstep(.42, .45, max(abs(face.x), abs(face.y)));
          float ribs = smoothstep(.35, .65, cos(face.x * 38.)) * (1. - edge);
          float plate = step(.18, face.x) * step(.23, face.y) * (1. - edge);
          paint = mix(skin, vec3(.65,.9,1.), .23 * visibility);
          paint *= 1. - .24 * ribs - .52 * edge;
          paint += vec3(.8,.85,.75) * visibility * plate;
        }
        float pulse = vState == 2. ? .055 * (1. + sin(uTime * 5.2)) * (1. - uReducedMotion) : 0.;
        vec3 color = paint * (.69 + .45 * light + pulse);
        color += visibility * rim * vec3(.22,.42,.5);
        gl_FragColor = vec4(color,1.);
      }
    `,
  });
}


// Pack only this frame's visible whales. Their UID-derived phase stays stable
// as they enter the view, leave it, or cross the level-of-detail boundary.
export class WhaleBatch extends THREE.InstancedMesh {
  private readonly tint: THREE.InstancedBufferAttribute;
  private readonly phase: THREE.InstancedBufferAttribute;

  constructor(material: THREE.ShaderMaterial, capacity: number, part: 'near' | 'far' | 'cargo') {
    super(buildWhaleGeometry(part), material, capacity);
    this.count = 0;
    this.frustumCulled = false;
    this.tint = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4);
    this.phase = new THREE.InstancedBufferAttribute(new Float32Array(capacity), 1);
    this.geometry.setAttribute('tintAndState', this.tint);
    this.geometry.setAttribute('swimPhase', this.phase);
    for (const attribute of [this.instanceMatrix, this.tint, this.phase]) {
      attribute.setUsage(THREE.DynamicDrawUsage);
    }
  }

  append(matrix: THREE.Matrix4, color: THREE.Color, state: number, seed: number) {
    this.setMatrixAt(this.count, matrix);
    this.tint.setXYZW(this.count, color.r, color.g, color.b, state);
    this.phase.setX(this.count, (seed % 1024) * (Math.PI / 512));
    this.count++;
  }

  upload() {
    this.visible = this.count > 0;
    if (!this.visible) return;
    for (const attribute of [this.instanceMatrix, this.tint, this.phase]) {
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(0, this.count * attribute.itemSize);
      attribute.needsUpdate = true;
    }
  }
}

// Grow by whole batches only when a frame exceeds the previous peak.
// A single cargo draw call covers most clusters, including distant pods.
export class Cargo extends THREE.Group {
  private readonly box = new THREE.Matrix4();
  private readonly batches: WhaleBatch[] = [];
  private readonly paint = new THREE.Color();
  private used = 0;

  constructor(private material: THREE.ShaderMaterial, private capacity: number) {
    super();
  }

  reset() {
    this.used = 0;
    for (const batch of this.batches) batch.count = 0;
  }

  append(body: THREE.Matrix4, count: number, tint: THREE.Color, state: number, seed: number) {
    const columns = Math.ceil(Math.sqrt(count));
    const width = Math.min(.39, .74 / columns);
    const height = Math.min(.21, .59 / Math.ceil(count / columns));
    for (let i = 0; i < count; i++) {
      const index = Math.floor(this.used++ / this.capacity);
      if (!this.batches[index]) {
        const batch = new WhaleBatch(this.material, this.capacity, 'cargo');
        this.batches.push(batch);
        this.add(batch);
      }
      const row = Math.floor(i / columns);
      const inRow = Math.min(columns, count - row * columns);
      const x = .12 + (i % columns - (inRow - 1) / 2) * width;
      this.box.makeScale(width * .94, height * .96, .32);
      this.box.setPosition(x, .418 + (row + .5) * height, 0).premultiply(body);
      this.paint.copy(tint).multiplyScalar(i % 3 === 0 ? 1 : i % 3 === 1 ? .69 : 1.32);
      this.batches[index].append(this.box, this.paint, state, seed);
    }
  }

  upload() {
    for (const batch of this.batches) batch.upload();
  }
}
