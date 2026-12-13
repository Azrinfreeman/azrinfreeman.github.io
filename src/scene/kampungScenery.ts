import * as THREE from 'three';
import { addKampungAtmosphere, type KampungSkyPalette } from './kampungAtmosphere';
import { createHorizon, createSawah, grain, YARD_CENTER } from './kampungLandscape';
import { addKampungSigns } from './kampungSigns';
import { addKampungYardLights } from './kampungYardLights';

export type KampungLighting = 'day' | 'petang' | 'night';

interface LightingPreset {
  sky: KampungSkyPalette;
  haze: number;
  fill: number;
  bounce: number;
  fillIntensity: number;
  sun: number;
  sunIntensity: number;
  sunOffset: [number, number, number];
  exposure: number;
  water: number;
  lanterns: number;
}

const LIGHTING: Record<KampungLighting, LightingPreset> = {
  day: {
    sky: {
      zenith: 0x65a6cc, horizon: 0xcee3d3, cloud: 0xfff4df, glow: 0xffd99c, body: 0xfff5c5,
      direction: [0.48, 0.114, -0.87], cloudOpacity: 0.80, night: false,
    },
    haze: 0xb5cfc6, fill: 0xd7eafa, bounce: 0xb49b6b,
    fillIntensity: 1.58, sun: 0xffdda4, sunIntensity: 2.3, sunOffset: [-24, 35, 22], exposure: 1.06,
    water: 0x3b9585, lanterns: 0,
  },
  petang: {
    sky: {
      zenith: 0x728ca6, horizon: 0xf1b47d, cloud: 0xffd4a8, glow: 0xffba67, body: 0xffc470,
      direction: [0.30, 0.096, -0.95], cloudOpacity: 0.77, night: false,
    },
    haze: 0xc29d84, fill: 0xcbd0dc, bounce: 0xbd7e4a,
    fillIntensity: 1.40, sun: 0xffa85d, sunIntensity: 2.4, sunOffset: [-38, 19, 12], exposure: 1.05,
    water: 0x508b79, lanterns: 0.33,
  },
  night: {
    sky: {
      zenith: 0x142543, horizon: 0x586d82, cloud: 0x56617c, glow: 0xa9b9cc, body: 0xf8eccc,
      direction: [0.28, 0.106, -0.95], cloudOpacity: 0.30, night: true,
    },
    haze: 0x4a5b70, fill: 0xb4cef2, bounce: 0x93806f,
    fillIntensity: 1.72, sun: 0xb8cef8, sunIntensity: 1.12, sunOffset: [-22, 32, 12], exposure: 1.02,
    water: 0x3e6679, lanterns: 1,
  },
};

function groundNoise(x: number, y: number, cells: number) {
  const column = Math.floor(x);
  const row = Math.floor(y);
  const left = column % cells;
  const right = (column + 1) % cells;
  const top = row % cells * cells;
  const bottom = (row + 1) % cells * cells;
  const blendX = THREE.MathUtils.smoothstep(x - column, 0, 1);
  const blendY = THREE.MathUtils.smoothstep(y - row, 0, 1);
  const upper = THREE.MathUtils.lerp(grain(top + left + cells), grain(top + right + cells), blendX);
  const lower = THREE.MathUtils.lerp(grain(bottom + left + cells), grain(bottom + right + cells), blendX);
  return THREE.MathUtils.lerp(upper, lower, blendY);
}

function createGroundTexture() {
  const size = 192;
  const rgba = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const index = y * size + x;
      const speckle = grain(index + 2);
      const coarse = groundNoise(x / 16, y / 16, 12);
      const fine = groundNoise(x / 4, y / 4, 48);
      const shade = Math.round(206 + coarse * 16 + fine * 21 + speckle * 17);
      rgba.set([shade, shade, shade, 255], index * 4);
    }
  }
  const texture = new THREE.DataTexture(rgba, size, size);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(14, 14);
  texture.anisotropy = 4;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function riverCenter(z: number) {
  return 24 + Math.sin((z + 56) * 0.085) * 3;
}

function terrainHeight(x: number, z: number) {
  const westSlope = 1 - THREE.MathUtils.smoothstep(x, -10, -0.5);
  const riverDepth = 1 - THREE.MathUtils.smoothstep(Math.abs(x - riverCenter(z)), 2.8, 6.7);
  return -0.05 - westSlope * 1.18 - riverDepth * 0.78;
}

function dressYard(model: THREE.Object3D) {
  // Keep the stepping stones and one crossing. The two open drain meshes sit
  // above this smaller terrain and read as loose concrete in the yard.
  for (const name of ['Longkang_01', 'Longkang_02', 'Titian_02']) {
    model.getObjectByName(name)?.removeFromParent();
  }
  const plants: [name: string, x: number, z: number][] = [
    ['Grass_0189', 18.1, -46.1], ['Grass_0190', 18.4, -47.1],
    ['Grass_0191', 18.0, -48.4], ['Grass_0192', 18.9, -56.7],
    ['Grass_0442', 17.8, -58.0], ['Grass_0443', 17.2, -59.1],
    ['Grass_2403', 3.1, -60.2], ['Grass_2404', 2.4, -61.4],
    ['Grass_2405', -1.7, -61.4], ['Grass_2406', 5.1, -55.3],
  ];
  for (const [name, x, z] of plants) {
    model.getObjectByName(name)?.position.set(x, terrainHeight(x, z) - 0.075, z);
  }
}

function createGround() {
  const geometry = new THREE.PlaneGeometry(156, 156, 46, 46);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(YARD_CENTER.x, 0, YARD_CENTER.z);

  const positions = geometry.getAttribute('position');
  const colors = new Float32Array(positions.count * 3);
  const grass = new THREE.Color(0x6f8952);
  const moss = new THREE.Color(0x91a266);
  const dirt = new THREE.Color(0xbb915d);
  const sand = new THREE.Color(0xc0ae7e);
  const wornSoil = new THREE.Color(0x8d8155);
  const paint = new THREE.Color();
  const smoothstep = THREE.MathUtils.smoothstep;

  for (let i = 0; i < positions.count; i += 1) {
    const gridX = positions.getX(i);
    const z = positions.getZ(i);
    // Bend grid columns with the river so the shoreline stays smooth.
    const follow = 1 - smoothstep(Math.abs(gridX - 24), 8, 20);
    const x = gridX + (riverCenter(z) - 24) * follow;
    positions.setX(i, x);
    const noise = Math.sin(x * 0.43 + z * 0.19) * Math.cos(z * 0.26 - x * 0.16);
    const distanceToRiver = Math.abs(x - riverCenter(z));
    const riverBank = 1 - smoothstep(distanceToRiver, 2.8, 6.7);
    positions.setY(i, terrainHeight(x, z));

    const pathCenter = 2.8 + Math.sin((z + 51) * 0.21) * 1.55;
    const pathEdge = Math.abs(x - pathCenter) + noise * 0.45;
    const mainPath = (1 - smoothstep(pathEdge, 1.3, 3.35)) * smoothstep(z, -63, -55);
    const yardEdge = Math.abs(z + 54 + x * 0.25) + noise * 0.45;
    const sidePath = (1 - smoothstep(yardEdge, 0.7, 2.2)) * smoothstep(x, -5.8, -2.4) * (1 - smoothstep(x, 1.1, 4));
    paint.copy(grass).lerp(moss, 0.4 + noise * 0.38);
    const houseWear = 1 - smoothstep(Math.hypot((x + 0.8) * 0.85, z + 57), 2.2, 8.7);
    paint.lerp(wornSoil, houseWear * 0.55);
    paint.lerp(dirt, Math.max(mainPath, sidePath * 0.75)).lerp(sand, riverBank * 0.86);
    paint.toArray(colors, i * 3);
  }

  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeVertexNormals();

  const ground = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    map: createGroundTexture(),
    vertexColors: true,
    roughness: 1,
  }));
  ground.receiveShadow = true;
  return ground;
}

function createRiver(time: THREE.IUniform<number>) {
  const vertices: number[] = [];
  const faces: number[] = [];
  for (let segment = 0; segment <= 36; segment += 1) {
    const z = -133 + segment * 4.2;
    const x = riverCenter(z);
    vertices.push(x - 4.7, -0.39, z, x + 4.7, -0.39, z);
    if (segment > 0) {
      const previous = (segment - 1) * 2;
      faces.push(previous, previous + 2, previous + 1, previous + 2, previous + 3, previous + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({ roughness: 0.62 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.kampungTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 yardPosition;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nyardPosition = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float kampungTime;\nvarying vec2 yardPosition;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float wave = sin(yardPosition.y * 1.7 + sin(yardPosition.x * 1.3 + kampungTime * 0.4) * 1.6 + kampungTime * 0.8);
        float cross = sin(yardPosition.x * 2.3 - yardPosition.y * 0.6 + sin(yardPosition.y * 0.7) + kampungTime * 0.5);
        diffuseColor.rgb *= 0.96 + smoothstep(0.35, 0.95, wave * cross) * 0.17;
        float middle = 24.0 + sin((yardPosition.y + 56.0) * 0.085) * 3.0;
        float shallow = smoothstep(2.6, 4.7, abs(yardPosition.x - middle));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.55 + vec3(0.17, 0.19, 0.11), shallow);`);
  };
  return new THREE.Mesh(geometry, material);
}

export function addKampungScenery(scene: THREE.Scene, model: THREE.Object3D, time: THREE.IUniform<number>) {
  const fog = new THREE.Fog(0xb5cfc6, 35, 133);
  scene.fog = fog;

  const fill = new THREE.HemisphereLight();
  const sun = new THREE.DirectionalLight();
  sun.target.position.copy(YARD_CENTER);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -23;
  sun.shadow.camera.right = 23;
  sun.shadow.camera.top = 24;
  sun.shadow.camera.bottom = -24;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 108;
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.035;
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;

  const river = createRiver(time);
  const ground = createGround();
  dressYard(model);
  addKampungSigns(model);
  const setSky = addKampungAtmosphere(scene, time);
  const setYardLights = addKampungYardLights(model, scene);
  scene.add(ground, river, createHorizon(), createSawah(time), fill, sun, sun.target);
  let activeLighting: KampungLighting | undefined;
  let highlightProjects = false;

  return {
    highlightProjects(active: boolean) {
      highlightProjects = active;
      setYardLights(LIGHTING[activeLighting ?? 'day'].lanterns, active);
    },
    setLighting(lighting: KampungLighting, renderer: THREE.WebGLRenderer) {
      if (lighting === activeLighting) {
        return;
      }
      activeLighting = lighting;
      const preset = LIGHTING[lighting];
      setSky(preset.sky);
      fog.color.setHex(preset.haze);
      fill.color.setHex(preset.fill);
      fill.groundColor.setHex(preset.bounce);
      fill.intensity = preset.fillIntensity;
      sun.color.setHex(preset.sun);
      sun.intensity = preset.sunIntensity;
      sun.position.set(...preset.sunOffset).add(YARD_CENTER);
      sun.shadow.needsUpdate = true;
      river.material.color.setHex(preset.water);
      setYardLights(preset.lanterns, highlightProjects);
      renderer.toneMappingExposure = preset.exposure;
    },
    dispose() {
      sun.shadow.dispose();
    },
  };
}
