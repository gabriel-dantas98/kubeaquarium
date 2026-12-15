import * as THREE from 'three';

// A camera-centered enclosure keeps the light field continuous at every
// zoom level. Only the suspended particles exhibit close-range parallax.
export function createWater() {
  const time = { value: 0 };
  const water = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    uniforms: { time },
    vertexShader: /* glsl */ `
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 direction;
      uniform float time;
      void main() {
        vec3 d = normalize(direction);
        float height = smoothstep(-.73,.74,d.y);
        vec3 deep = vec3(.009,.028,.085);
        vec3 water = mix(deep, vec3(.018,.25,.41), height);
        vec3 sun = normalize(vec3(-.36,.84,-.45));
        float light = max(dot(d,sun),0.);
        // Bands converge toward the surface and diffuse into deeper water.
        vec2 uv = (d.xz - sun.xz * d.y / sun.y) / max(.32, 1.12 - d.y);
        float u = uv.x + .38 * uv.y;
        float drift = time * .16;
        float wide = .5 + .5 * sin(18. * u + drift + sin(8. * u - drift));
        float thin = .5 + .5 * cos(47. * u - drift + 2. * sin(13. * u + drift));
        float beams = (.68 * wide * wide + .32 * thin * thin) * height * 1.38;
        water += vec3(.045,.30,.32) * (beams * (.27 + .73 * light) + pow(light, 6.));
        gl_FragColor = vec4(water, 1.);
      }
    `,
  }));
  water.frustumCulled = false;
  water.renderOrder = -1;

  // Wrap a fixed volume around the eye. Fade near the boundary to hide
  // recycling and near the camera to keep instruments and labels clear.
  const positions = new Float32Array(3600 * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = Math.random() * 64;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const motes = new THREE.Points(geometry, new THREE.ShaderMaterial({
    uniforms: { time },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float time;
      varying float alpha;
      varying float bubble;
      void main() {
        float seed = fract(position.x * 13.3);
        bubble = step(.91, seed);
        vec3 p = position + vec3(.38 * sin(position.y + time * .6),
          time * (.09 + .22 * seed + .56 * bubble), time * .075);
        vec3 relative = mod(p - cameraPosition + 32., 64.) - 32.;
        float dist = length(relative);
        alpha = (.24 + seed * .48) * smoothstep(1.5,5.,dist) * (1. - smoothstep(17.,32.,dist));
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * relative, 1.);
        gl_PointSize = clamp((23. + 27. * seed + 60. * bubble) / max(dist,1.), 1., 14.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float alpha;
      varying float bubble;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r = length(p);
        float fleck = 1. - smoothstep(.03,1.,r);
        float edge = .55 * (1. - smoothstep(.02,.27,abs(r - .70)));
        float glint = 1. - smoothstep(.02,.32,length(p + vec2(.39,.42)));
        gl_FragColor = vec4(.54,.92,1.,alpha * mix(fleck,edge + glint,bubble));
      }
    `,
  }));
  motes.frustumCulled = false;
  return { water, motes, time };
}
