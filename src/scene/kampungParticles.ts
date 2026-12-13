import * as THREE from 'three';
import { WIND_FIELD } from './kampungWind';

const LEAF_ORIGINS = [
  [13.2, 9.2, -43.8], [14.4, 8.4, -42.9], [12, 7.8, -43],
  [10.5, 2.7, -47.3], [12.1, 2.5, -47.8], [-5.6, 2.6, -63.0],
] as const;

export function addKampungParticles(scene: THREE.Scene, model: THREE.Object3D, time: THREE.IUniform<number>) {
  const origins: number[] = [];
  const type: number[] = [];
  const seeds: number[] = [];

  for (let i = 0; i < 12; i += 1) {
    origins.push(...LEAF_ORIGINS[i % LEAF_ORIGINS.length]);
    type.push(0);
    seeds.push(i * 0.618034);
  }

  const firewood = model.getObjectByName('Firewood_RumahSaya');
  if (firewood) {
    // Start near the cooking area beside the house, clear of the roof.
    const hearth = firewood.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(1.25, 0.38, 0.5));
    for (let i = 0; i < 10; i += 1) {
      origins.push(hearth.x, hearth.y, hearth.z);
      type.push(1);
      seeds.push(i / 10);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(origins, 3));
  geometry.setAttribute('particleType', new THREE.Float32BufferAttribute(type, 1));
  geometry.setAttribute('particleSeed', new THREE.Float32BufferAttribute(seeds, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: { kampungTime: time },
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      ${WIND_FIELD}
      attribute float particleType;
      attribute float particleSeed;
      varying float isSmoke;
      varying float opacity;
      varying float spin;
      varying float seed;

      void main() {
        isSmoke = particleType;
        seed = particleSeed;
        vec3 location = position;
        float age;
        float worldSize;
        float gust = windGust(position.xz);
        if (particleType > 0.5) {
          age = fract(kampungTime * 0.155 + particleSeed);
          float curl = sin(age * 5.6 + particleSeed * 11.0) * age;
          location.xz += windDirection * age * (0.55 + gust * 1.3)
            + vec2(0.35, 0.45) * curl;
          location.y += age * 3.45;
          worldSize = mix(5.0, 31.0, sqrt(age));
          opacity = 0.32;
          spin = particleSeed * 6.28 + age;
        } else {
          age = fract(kampungTime * (0.119 + particleSeed * 0.004) + particleSeed);
          float tumble = sin(age * 15.5 + particleSeed * 3.0);
          location.xz += windDirection * age * (1.7 + gust * 2.2)
            + vec2(0.38, 0.49) * tumble * age;
          location.y = max(0.28, position.y - age * (position.y - 0.24));
          worldSize = 8.4;
          opacity = 0.95;
          spin = particleSeed * 5.21 + age * 12.0;
        }
        opacity *= smoothstep(0.0, 1.2, kampungTime)
          * smoothstep(0.0, 0.10, age) * (1.0 - smoothstep(0.65, 1.0, age));
        vec4 viewPosition = viewMatrix * vec4(location, 1.0);
        gl_PointSize = clamp(worldSize * 17.0 / max(1.0, -viewPosition.z), 2.0, 64.0);
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float isSmoke;
      varying float opacity;
      varying float spin;
      varying float seed;

      void main() {
        vec2 center = gl_PointCoord - 0.5;
        float sine = sin(spin);
        float cosine = cos(spin);
        vec2 uv = mat2(cosine, sine, -sine, cosine) * center;
        float mask;
        vec3 color;
        if (isSmoke > 0.5) {
          float softCentre = 1.0 - smoothstep(0.03, 0.50, length(uv * vec2(1.12, 1.0)));
          float softCurl = 1.0 - smoothstep(0.02, 0.32, length(uv + vec2(0.08, 0.12)));
          mask = (softCentre * 0.74 + softCurl * 0.24) * softCentre;
          color = vec3(0.62, 0.64, 0.60);
        } else {
          float tip = abs(uv.x) * 1.62;
          float width = 0.22 * (1.0 - tip * tip);
          mask = (1.0 - smoothstep(width - 0.045, width, abs(uv.y)))
            * (1.0 - smoothstep(0.38, 0.49, abs(uv.x)));
          color = mix(vec3(0.18, 0.24, 0.047), vec3(0.42, 0.21, 0.05), fract(seed));
        }
        gl_FragColor = vec4(color, mask * opacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const particles = new THREE.Points(geometry, material);
  particles.name = 'KampungLeavesAndSmoke';
  // The GPU moves points beyond their emitter positions.
  particles.frustumCulled = false;
  scene.add(particles);
}
