import * as THREE from 'three';

const ROTATION = /* glsl */ `
  mat2 wildlifeRotation(float angle) {
    float s = sin(angle);
    float c = cos(angle);
    return mat2(c, s, -s, c);
  }
`;

const CHICKEN_MOTION = /* glsl */ `
  float phase = fract(wildlifeTime / (4.6 + wildlifeBird * 0.46) + wildlifeBird * 0.37);
  float firstPeck = 1.0 - smoothstep(0.0, 0.11, abs(phase - 0.28));
  float secondPeck = 0.81 * (1.0 - smoothstep(0.0, 0.095, abs(phase - 0.46)));
  float climb = position.y - wildlifePivot.y;
  float forward = position.z - wildlifePivot.z;
  float head = smoothstep(-0.015, 0.13, climb) * smoothstep(-0.06, 0.045, forward);
  float settle = smoothstep(0.0, 0.9, wildlifeTime);
  float angle = (firstPeck + secondPeck) * head * settle * 1.32;
  transformed.yz = wildlifePivot.yz + wildlifeRotation(angle) * (position.yz - wildlifePivot.yz);
  transformed.y += sin(wildlifeTime * 2.7 + wildlifeBird) * 0.011 * head * settle;
`;

const BUTTERFLY_MOTION = /* glsl */ `
  float phase = wildlifeTime * (0.64 + wildlifeBird * 0.11) + wildlifeBird * 2.1;
  float settle = smoothstep(0.0, 1.3, wildlifeTime);
  vec3 local = position - wildlifePivot;
  float flap = sin(wildlifeTime * 33.0 + wildlifeBird * 1.6);
  float wing = smoothstep(0.019, 0.11, abs(local.x));
  float angle = sign(local.x) * (0.29 + flap * 0.93) * wing * settle;
  local.xy = wildlifeRotation(angle) * local.xy;
  local.xz = wildlifeRotation(cos(phase) * 0.75 * settle) * local.xz;
  vec3 wander = vec3(sin(phase) * 0.93, 0.35 + sin(phase * 1.26) * 0.25, cos(phase) * 0.67);
  transformed = wildlifePivot + local + wander * settle;
`;

type AnimalPivot = { pivot: [number, number, number]; index: number };

const CHICKENS: AnimalPivot[] = [
  { pivot: [0, 0.255, 0.076], index: 0 },
  { pivot: [0.55, 0.22, -0.299], index: 1 },
  { pivot: [-0.35, 0.055, -0.3], index: 2 },
  { pivot: [0.2, 0.055, 0.349], index: 3 },
];
const BUTTERFLIES: AnimalPivot[] = [
  { pivot: [0, 0.668, 0], index: 0 },
  { pivot: [0.35, 0.84, -0.25], index: 1 },
  { pivot: [-0.3, 0.755, -0.15], index: 2 },
];

function chickenAt(center: THREE.Vector3) {
  if (center.x > 0.32) {
    return CHICKENS[1];
  }
  if (center.x < -0.24) {
    return CHICKENS[2];
  }
  if (center.x > 0.12 && center.z > 0.26) {
    return CHICKENS[3];
  }
  return CHICKENS[0];
}

function butterflyAt(center: THREE.Vector3) {
  if (center.x > 0.18) {
    return BUTTERFLIES[1];
  }
  if (center.x < -0.17) {
    return BUTTERFLIES[2];
  }
  return BUTTERFLIES[0];
}

// The export combines the animals into two meshes. Resolve each connected
// piece once so both sides of a UV seam follow the same bird or butterfly.
function assignPivots(geometry: THREE.BufferGeometry, animalAt: (center: THREE.Vector3) => AnimalPivot) {
  const positions = geometry.getAttribute('position');
  const parents = Array.from({ length: positions.count }, (_, index) => index);
  function root(index: number): number {
    while (parents[index] !== index) {
      parents[index] = parents[parents[index]];
      index = parents[index];
    }
    return index;
  }
  const points = new Map<string, number>();
  for (let vertex = 0; vertex < positions.count; vertex += 1) {
    const key = [positions.getX(vertex), positions.getY(vertex), positions.getZ(vertex)]
      .map((coordinate) => coordinate.toFixed(3)).join(',');
    const twin = points.get(key);
    if (twin === undefined) {
      points.set(key, vertex);
    } else {
      parents[root(vertex)] = root(twin);
    }
  }
  const indices = geometry.index;
  if (indices) {
    for (let face = 0; face < indices.count; face += 3) {
      const first = root(indices.getX(face));
      parents[root(indices.getX(face + 1))] = first;
      parents[root(indices.getX(face + 2))] = first;
    }
  }

  const bounds = new Map<number, THREE.Box3>();
  const point = new THREE.Vector3();
  for (let vertex = 0; vertex < positions.count; vertex += 1) {
    const part = root(vertex);
    let box = bounds.get(part);
    if (!box) {
      box = new THREE.Box3();
      bounds.set(part, box);
    }
    box.expandByPoint(point.fromBufferAttribute(positions, vertex));
  }
  const animals = new Map<number, AnimalPivot>();
  for (const [part, box] of bounds) {
    animals.set(part, animalAt(box.getCenter(point)));
  }
  const pivots = new Float32Array(positions.count * 3);
  const ids = new Float32Array(positions.count);
  for (let vertex = 0; vertex < positions.count; vertex += 1) {
    const animal = animals.get(root(vertex))!;
    pivots.set(animal.pivot, vertex * 3);
    ids[vertex] = animal.index;
  }
  geometry.setAttribute('wildlifePivot', new THREE.BufferAttribute(pivots, 3));
  geometry.setAttribute('wildlifeBird', new THREE.BufferAttribute(ids, 1));
}

export function addKampungWildlife(model: THREE.Object3D, time: THREE.IUniform<number>) {
  for (const name of ['Ayam_RumahSaya', 'RamaRama_RumahSaya']) {
    const mesh = model.getObjectByName(name);
    if (!(mesh instanceof THREE.Mesh) || !(mesh.material instanceof THREE.Material)) {
      continue;
    }
    const chicken = name === 'Ayam_RumahSaya';
    assignPivots(mesh.geometry, chicken ? chickenAt : butterflyAt);
    mesh.geometry.computeBoundingSphere();
    if (mesh.geometry.boundingSphere) {
      mesh.geometry.boundingSphere.radius += chicken ? 0.24 : 1.35;
    }

    const original = mesh.material;
    const material = original.clone();
    material.customProgramCacheKey = () => `kampung-wildlife-${name}`;
    material.onBeforeCompile = (shader, renderer) => {
      original.onBeforeCompile(shader, renderer);
      shader.uniforms.wildlifeTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          uniform float wildlifeTime;
          attribute vec3 wildlifePivot;
          attribute float wildlifeBird;
          ${ROTATION}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          ${chicken ? CHICKEN_MOTION : BUTTERFLY_MOTION}`);
    };
    mesh.material = material;
    // The yard keeps a static shadow map. A moving butterfly should not
    // leave a fixed butterfly-shaped shadow behind on the ground.
    if (!chicken) {
      mesh.castShadow = false;
    }
  }
}
