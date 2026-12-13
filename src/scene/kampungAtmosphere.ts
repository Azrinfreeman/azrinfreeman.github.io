import * as THREE from 'three';

export interface KampungSkyPalette {
  zenith: number;
  horizon: number;
  cloud: number;
  glow: number;
  body: number;
  direction: [number, number, number];
  cloudOpacity: number;
  night: boolean;
}

function createSky(time: THREE.IUniform<number>) {
  const uniforms = {
    time,
    zenith: { value: new THREE.Color() },
    horizon: { value: new THREE.Color() },
    cloudColor: { value: new THREE.Color() },
    glow: { value: new THREE.Color() },
    body: { value: new THREE.Color() },
    bodyDirection: { value: new THREE.Vector3() },
    cloudOpacity: { value: 0 },
    night: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    toneMapped: false,
    vertexShader: /* glsl */ `
      varying vec3 skyDirection;

      void main() {
        skyDirection = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 skyDirection;
      uniform float time;
      uniform vec3 zenith;
      uniform vec3 horizon;
      uniform vec3 cloudColor;
      uniform vec3 glow;
      uniform vec3 body;
      uniform vec3 bodyDirection;
      uniform float cloudOpacity;
      uniform float night;

      float hash(vec2 cell) {
        vec3 seed = fract(vec3(cell.xyx) * 0.1031);
        seed += dot(seed, seed.yzx + 19.19);
        return fract((seed.x + seed.y) * seed.z);
      }

      float noise(vec2 samplePoint) {
        vec2 cell = floor(samplePoint);
        vec2 weight = smoothstep(0.0, 1.0, fract(samplePoint));
        float a = mix(hash(cell), hash(cell + vec2(1.0, 0.0)), weight.x);
        float b = mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), weight.x);
        return mix(a, b, weight.y);
      }

      void main() {
        vec3 dir = normalize(skyDirection);
        float height = max(dir.y, 0.0);
        vec3 color = mix(horizon, zenith, 1.0 - exp(-height * 6.1));
        float facing = max(dot(dir, bodyDirection), 0.0);
        float glowStrength = pow(facing, 12.0) * (0.28 - night * 0.18);
        color = mix(color, glow, glowStrength);

        vec2 cloudPlane = dir.xz / max(0.12, height + 0.16);
        vec2 cloudSample = cloudPlane * vec2(1.4, 2.3) + vec2(5.0 - time * 0.020, 2.4);
        float cloudNoise = noise(cloudSample) * 0.58 + noise(cloudSample * 2.07) * 0.27 + noise(cloudSample * 4.9) * 0.15;
        float clouds = smoothstep(0.50, 0.90, cloudNoise) * smoothstep(0.018, 0.10, height) * cloudOpacity;

        if (night > 0.5) {
          vec2 skyGrid = vec2(atan(dir.z, dir.x), height) * vec2(80.0, 92.0);
          vec2 cell = floor(skyGrid);
          float seed = hash(cell);
          vec2 starCenter = vec2(0.25 + seed * 0.5, 0.30 + hash(cell + 3.19) * 0.4);
          float star = 1.0 - smoothstep(0.045, 0.13, length(fract(skyGrid) - starCenter));
          color += vec3(0.63, 0.76, 0.98) * star * step(0.84, seed) * smoothstep(0.018, 0.10, height) * 0.58;
        }

        float disc = smoothstep(0.99976, 0.99988, facing);
        color = mix(color, body, disc);
        color = mix(color, cloudColor, clouds);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), material);
  sky.name = 'KampungSky';
  sky.frustumCulled = false;
  sky.renderOrder = -100;

  return {
    sky,
    setPalette(palette: KampungSkyPalette) {
      uniforms.zenith.value.setHex(palette.zenith);
      uniforms.horizon.value.setHex(palette.horizon);
      uniforms.cloudColor.value.setHex(palette.cloud);
      uniforms.glow.value.setHex(palette.glow);
      uniforms.body.value.setHex(palette.body);
      uniforms.bodyDirection.value.set(...palette.direction).normalize();
      uniforms.cloudOpacity.value = palette.cloudOpacity;
      uniforms.night.value = Number(palette.night);
    },
  };
}

function createFireflies(time: THREE.IUniform<number>) {
  const positions: number[] = [];
  const phases: number[] = [];
  for (let i = 0; i < 22; i += 1) {
    const phase = i * 2.39996;
    const alongBank = i >= 8;
    const centerX = alongBank ? 18.3 : 6.8;
    const centerZ = alongBank ? -49 : -53;
    positions.push(centerX + Math.sin(phase) * 2.7, 0.6 + i % 5 * 0.35, centerZ + Math.cos(phase) * (alongBank ? 13 : 5));
    phases.push(phase);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('phase', new THREE.Float32BufferAttribute(phases, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { time },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float time;
      attribute float phase;
      varying float glow;
      void main() {
        vec3 drift = vec3(sin(time * 0.56 + phase), sin(time * 0.87 + phase * 2.0), cos(time * 0.4 + phase));
        vec4 viewPosition = modelViewMatrix * vec4(position + drift * vec3(0.8, 0.32, 0.67), 1.0);
        glow = 0.17 + 0.82 * pow(0.5 + 0.5 * sin(time * 1.4 + phase), 4.0);
        gl_PointSize = clamp(190.0 / -viewPosition.z, 3.5, 12.0);
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float glow;
      void main() {
        float centre = 1.0 - smoothstep(0.0, 0.5, length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(0.88, 0.97, 0.38, centre * centre * glow);
        #include <colorspace_fragment>
      }
    `,
  });
  const fireflies = new THREE.Points(geometry, material);
  fireflies.name = 'KampungFireflies';
  fireflies.visible = false;
  return fireflies;
}

export function addKampungAtmosphere(scene: THREE.Scene, time: THREE.IUniform<number>) {
  const { sky, setPalette } = createSky(time);
  const fireflies = createFireflies(time);
  scene.add(sky, fireflies);
  return (palette: KampungSkyPalette) => {
    setPalette(palette);
    fireflies.visible = palette.night;
  };
}
