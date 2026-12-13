import * as THREE from 'three';

// A crest takes roughly nine seconds to repeat and moves east across the yard.
export const WIND_FIELD = /* glsl */ `
  uniform float kampungTime;
  const vec2 windDirection = vec2(0.86, -0.51);

  float windGust(vec2 groundPosition) {
    float phase = kampungTime * 0.72 - dot(groundPosition, windDirection) * 0.19;
    float crest = 0.5 + 0.5 * sin(phase);
    float rise = smoothstep(0.32, 0.94, crest);
    return rise * smoothstep(0.0, 1.8, kampungTime);
  }
`;

const PROFILES = {
  grass: { bend: 0.20, flutter: 0.026, canopy: 0 },
  reeds: { bend: 0.31, flutter: 0.036, canopy: 0 },
  palm: { bend: 0.52, flutter: 0.073, canopy: 1 },
  leaf: { bend: 0.25, flutter: 0.064, canopy: 0 },
  lily: { bend: 0.06, flutter: 0.014, canopy: 0 },
  cloth: { bend: 0.32, flutter: 0.16, canopy: 0 },
} as const;

type WindProfile = keyof typeof PROFILES;

function profileFor(name: string): WindProfile {
  if (name.startsWith('Grass')) {
    return 'grass';
  }
  if (name.startsWith('Reeds')) {
    return 'reeds';
  }
  if (name.startsWith('Palm')) {
    return 'palm';
  }
  if (name.startsWith('LilyPad')) {
    return 'lily';
  }
  if (name.startsWith('Clothesline') || name.startsWith('YardLine')) {
    return 'cloth';
  }
  return 'leaf';
}

/**
 * The export gives posts, rope and pegs the same wind weight as a free cloth
 * edge, and restarts the weight on each trouser leg and towel trim. Pin the
 * line and its fittings, then grade each garment once from its top to its hem.
 */
function weightClothesline(geometry: THREE.BufferGeometry) {
  const position = geometry.getAttribute('position');
  const weight = geometry.getAttribute('_windweight');
  const parents = Array.from({ length: position.count }, (_, i) => i);
  function find(i: number): number {
    while (parents[i] !== i) {
      parents[i] = parents[parents[i]];
      i = parents[i];
    }
    return i;
  }
  // Join the corners of each face, and split vertices that share a position.
  const seen = new Map<string, number>();
  for (let i = 0; i < position.count; i += 1) {
    const key = `${position.getX(i).toFixed(3)},${position.getY(i).toFixed(3)},${position.getZ(i).toFixed(3)}`;
    const twin = seen.get(key);
    if (twin === undefined) {
      seen.set(key, i);
    } else {
      parents[find(i)] = find(twin);
    }
  }
  const corners = geometry.index;
  const count = corners ? corners.count : position.count;
  const corner = (i: number) => (corners ? corners.getX(i) : i);
  for (let i = 0; i < count; i += 3) {
    parents[find(corner(i + 1))] = find(corner(i));
    parents[find(corner(i + 2))] = find(corner(i));
  }

  interface Part { left: number; right: number; bottom: number; top: number; free: boolean }
  const parts = new Map<number, Part>();
  for (let i = 0; i < position.count; i += 1) {
    const id = find(i);
    const x = position.getX(i);
    const y = position.getY(i);
    const part = parts.get(id) ?? { left: x, right: x, bottom: y, top: y, free: false };
    part.left = Math.min(part.left, x);
    part.right = Math.max(part.right, x);
    part.bottom = Math.min(part.bottom, y);
    part.top = Math.max(part.top, y);
    part.free ||= weight.getX(i) < 0.99;
    parts.set(id, part);
  }

  // Fittings sit entirely up at the line; posts reach it with no pinned edge.
  const hanging = [...parts.entries()]
    .filter(([, part]) => part.bottom <= 1.4 && (part.free || part.top <= 1.4))
    .sort(([, a], [, b]) => a.left - b.left);
  const garments = new Map<number, Part>();
  let garment: Part | undefined;
  for (const [id, part] of hanging) {
    if (garment && part.left <= garment.right) {
      garment.right = Math.max(garment.right, part.right);
      garment.bottom = Math.min(garment.bottom, part.bottom);
      garment.top = Math.max(garment.top, part.top);
    } else {
      garment = { ...part };
    }
    garments.set(id, garment);
  }
  for (let i = 0; i < position.count; i += 1) {
    const hung = garments.get(find(i));
    weight.setX(i, hung ? (hung.top - position.getY(i)) / (hung.top - hung.bottom) : 0);
  }
  weight.needsUpdate = true;
}

function breezeMaterial(material: THREE.Material, profile: WindProfile, time: THREE.IUniform<number>) {
  const { bend, flutter, canopy } = PROFILES[profile];
  const animated = material.clone();
  animated.customProgramCacheKey = () => `kampung-wind-${profile}`;
  animated.onBeforeCompile = (shader) => {
    shader.uniforms.kampungTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        ${WIND_FIELD}
        attribute float _windweight;
        vec3 windInLocalSpace(vec3 movement) {
          mat3 axes = mat3(modelMatrix);
          vec3 squaredScale = vec3(dot(axes[0], axes[0]), dot(axes[1], axes[1]), dot(axes[2], axes[2]));
          return transpose(axes) * movement / squaredScale;
        }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float gust = windGust(modelMatrix[3].xz);
        float flutter = sin(position.x * 6.1 + position.z * 4.7 + kampungTime * 4.6);
        float heightMask = mix(1.0, smoothstep(5.2, 9.0, position.y), ${canopy.toFixed(1)});
        float weight = clamp(_windweight, 0.0, 1.0) * heightMask;
        vec2 horizontal = windDirection * (${bend.toFixed(3)} + flutter * ${flutter.toFixed(3)} * 0.35);
        vec3 movement = vec3(horizontal.x, flutter * ${flutter.toFixed(3)}, horizontal.y);
        transformed += windInLocalSpace(movement) * gust * weight;`);
  };
  return animated;
}

function cageMaterial(material: THREE.Material, time: THREE.IUniform<number>) {
  // The cage and its stand share a mesh. These local coordinates isolate the
  // hanging part and pin the top of the hook to the crossarm.
  const animated = material.clone();
  animated.customProgramCacheKey = () => 'kampung-cage-swing';
  animated.onBeforeCompile = (shader) => {
    shader.uniforms.kampungTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        ${WIND_FIELD}
        vec2 swingCage(vec2 value, float angle) {
          float s = sin(angle);
          float c = cos(angle);
          return mat2(c, s, -s, c) * value;
        }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        float hangingPart = step(0.14, position.x) * (1.0 - smoothstep(1.68, 1.75, position.y));
        float swing = windGust(modelMatrix[3].xz) * (0.065 + 0.050 * sin(kampungTime * 3.2));
        objectNormal.xy = swingCage(objectNormal.xy, swing * hangingPart);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec2 hook = vec2(0.44, 1.75);
        transformed.xy = hook + swingCage(position.xy - hook, swing * hangingPart);`);
  };
  return animated;
}

function addUtilityLines(model: THREE.Object3D, scene: THREE.Scene, time: THREE.IUniform<number>) {
  const nearPole = model.getObjectByName('TiangElektrik_01');
  const farPole = model.getObjectByName('TiangElektrik_05');
  if (!nearPole || !farPole) {
    return;
  }

  // Keep the wires on the west verge and leave the gate approach open.
  nearPole.position.set(-9.25, -1.18, -51);
  // Reuse the second pole as the corner so nothing stands in front of the gate.
  farPole.position.set(-15.7, -1.23, -42);

  const positions: number[] = [];
  const spans: number[] = [];
  const indices: number[] = [];
  const segments = 20;
  const point = new THREE.Vector3();
  const crossSection = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  function appendSpan(start: THREE.Vector3, end: THREE.Vector3) {
    crossSection.subVectors(end, start).cross(up).normalize();
    const base = positions.length / 3;
    for (let step = 0; step <= segments; step += 1) {
      const progress = step / segments;
      point.lerpVectors(start, end, progress);
      point.y -= 0.58 * Math.sin(Math.PI * progress);
      for (let corner = 0; corner < 3; corner += 1) {
        const angle = corner * Math.PI * 2 / 3;
        const sideOffset = Math.cos(angle) * 0.016;
        positions.push(point.x + crossSection.x * sideOffset, point.y + Math.sin(angle) * 0.016, point.z + crossSection.z * sideOffset);
        spans.push(progress);
        if (step < segments) {
          const current = base + step * 3 + corner;
          const next = base + step * 3 + (corner + 1) % 3;
          indices.push(current, next, current + 3, next, next + 3, current + 3);
        }
      }
    }
  }

  for (const side of [-1, 1]) {
    // The original poles face in opposite directions.
    const start = nearPole.localToWorld(new THREE.Vector3(-0.92 * side, 6.51, 0));
    const corner = farPole.localToWorld(new THREE.Vector3(0.92 * side, 6.51, 0));
    appendSpan(start, corner);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('wireSpan', new THREE.Float32BufferAttribute(spans, 1));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  if (geometry.boundingSphere) {
    geometry.boundingSphere.radius += 0.12;
  }
  const material = new THREE.MeshBasicMaterial({ color: 0x383d34 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.kampungTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        ${WIND_FIELD}
        attribute float wireSpan;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float flex = sin(wireSpan * 3.14159265) * windGust(position.xz);
        transformed.xz += windDirection * flex * 0.075;
        transformed.y += sin(kampungTime * 2.3) * flex * 0.028;`);
  };
  const lines = new THREE.Mesh(geometry, material);
  lines.name = 'KampungUtilityLines';
  scene.add(lines);
}

export function addKampungWind(model: THREE.Object3D, scene: THREE.Scene, time: THREE.IUniform<number>) {
  // Both clotheslines share one geometry, and weighting it twice would undo it.
  const weighted = new Set<THREE.BufferGeometry>();
  const materialsByProfile = new Map<string, Map<THREE.Material, THREE.Material>>();
  model.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) {
      return;
    }
    const cage = node.name === 'Birdcage_RumahSaya';
    if (!cage && !node.geometry.hasAttribute('_windweight')) {
      return;
    }
    const profile = profileFor(node.name);
    if (profile === 'cloth' && !weighted.has(node.geometry)) {
      weighted.add(node.geometry);
      weightClothesline(node.geometry);
    }
    const key = cage ? 'cage' : profile;
    let materials = materialsByProfile.get(key);
    if (!materials) {
      materials = new Map<THREE.Material, THREE.Material>();
      materialsByProfile.set(key, materials);
    }
    const variants = materials;
    function animated(material: THREE.Material) {
      let variant = variants.get(material);
      if (!variant) {
        variant = cage ? cageMaterial(material, time) : breezeMaterial(material, profile, time);
        variants.set(material, variant);
      }
      return variant;
    }
    node.material = Array.isArray(node.material) ? node.material.map(animated) : animated(node.material);
  });

  addUtilityLines(model, scene, time);
}
