import * as THREE from 'three';

export const YARD_CENTER = new THREE.Vector3(3, 0, -57);

export function grain(value: number) {
  return THREE.MathUtils.euclideanModulo(Math.sin(value * 34.137) * 9328.123, 1);
}

function distantPalmFronds() {
  const positions: number[] = [];
  const ridges: number[] = [];
  for (let i = 0; i < 7; i += 1) {
    const angle = i / 7 * Math.PI * 2;
    const direction = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const spread = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(0.38);
    const middle = direction.clone().multiplyScalar(0.98);
    middle.y = 0.25;
    const tip = direction.clone().multiplyScalar(1.9);
    tip.y = -0.49 + grain(i + 700) * 0.25;
    const first = positions.length / 3;
    positions.push(0, 0, 0, ...middle.clone().add(spread).toArray(), ...middle.toArray(), ...middle.clone().sub(spread).toArray(), ...tip.toArray());
    ridges.push(first, first + 1, first + 2, first, first + 2, first + 3, first + 1, first + 4, first + 2, first + 2, first + 4, first + 3);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(ridges);
  geometry.computeVertexNormals();
  return geometry;
}

/** Three lobes with a ragged rim read as a tree canopy instead of a ball. */
function distantCanopy() {
  const positions: number[] = [];
  const normals: number[] = [];
  const lobe = new THREE.IcosahedronGeometry(1, 0).getAttribute('position');
  const lobes: [x: number, y: number, z: number, size: number][] = [
    [0, 0.12, 0, 0.82], [-0.66, -0.24, 0.18, 0.6], [0.64, -0.18, -0.16, 0.64],
  ];
  const point = new THREE.Vector3();
  const tilt = new THREE.Vector3(0.5, 0.7, 0.5).normalize();
  for (const [x, y, z, size] of lobes) {
    for (let i = 0; i < lobe.count; i += 1) {
      point.fromBufferAttribute(lobe, i);
      // Turn each lobe differently so the hexagonal outlines do not line up.
      point.applyAxisAngle(tilt, x * 2.3 + 0.7);
      normals.push(...point.toArray());
      // Seeded by position so faces sharing a corner stay joined.
      point.multiplyScalar(size * (0.72 + grain(point.x * 3.1 + point.y * 5.3 + point.z * 7.7 + x) * 0.56));
      positions.push(point.x + x, point.y + y, point.z + z);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  return geometry;
}

export function createHorizon() {
  const hills = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 12, 5),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
    10,
  );
  const trees = 21;
  const palms = 4;
  const shrubs: [x: number, ground: number, z: number][] = [
    [-22, -1.15, -87], [-20, -1.15, -89], [-17, -1.15, -88],
    [34, 0, -82], [36, 0, -84], [36.7, 0, -87],
  ];
  const trunks = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.65, 1, 1, 5, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x4c5237, roughness: 1 }),
    trees + palms,
  );
  const crowns = new THREE.InstancedMesh(
    distantCanopy(),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
    trees + shrubs.length,
  );
  const fronds = new THREE.InstancedMesh(
    distantPalmFronds(),
    new THREE.MeshStandardMaterial({ color: 0x526944, side: THREE.DoubleSide, roughness: 1 }),
    palms,
  );

  const placement = new THREE.Object3D();
  const leaf = new THREE.Color(0x3d6244);
  const shade = new THREE.Color(0x6c8652);
  const paint = new THREE.Color();

  for (let i = 0; i < hills.count; i += 1) {
    const distant = i >= 5;
    const angle = i * Math.PI * 0.4 + Number(distant) * 0.38;
    const distance = distant ? 109 : 81;
    placement.position.set(YARD_CENTER.x + Math.cos(angle) * distance, -10, YARD_CENTER.z + Math.sin(angle) * distance);
    placement.scale.set(21 + grain(i + 110) * 9, 16 + grain(i + 42) * 9, 48 + grain(i + 14) * 14);
    placement.rotation.y = -angle;
    placement.updateMatrix();
    hills.setMatrixAt(i, placement.matrix);
    hills.setColorAt(i, paint.setHex(distant ? 0x6f859a : 0x628980));
  }

  for (let i = 0; i < trunks.count; i += 1) {
    const palm = i >= trees;
    const angle = i * 2.39996 + grain(i + 31) * 0.28;
    const distance = 46 + grain(i + 400) * 14;
    const x = YARD_CENTER.x + Math.cos(angle) * distance;
    const z = YARD_CENTER.z + Math.sin(angle) * distance;
    const height = palm ? 7.4 + grain(i + 651) * 2.0 : 3.8 + grain(i + 61) * 2.9;
    placement.rotation.set(0, angle, 0);
    placement.position.set(x, height / 2 - 1.27, z);
    placement.scale.set(palm ? 0.24 : 0.35, height, palm ? 0.24 : 0.35);
    placement.updateMatrix();
    trunks.setMatrixAt(i, placement.matrix);

    if (palm) {
      placement.position.y = height - 1.32;
      placement.scale.setScalar(1.52 + grain(i + 400) * 0.7);
      placement.updateMatrix();
      fronds.setMatrixAt(i - trees, placement.matrix);
    } else {
      const width = 2.4 + grain(i + 33) * 2.2;
      placement.position.y = height * 0.66 - 0.5;
      placement.scale.set(width, width * 0.7, width * 0.9);
      placement.updateMatrix();
      crowns.setMatrixAt(i, placement.matrix);
      crowns.setColorAt(i, paint.copy(leaf).lerp(shade, grain(i + 11)));
    }
  }

  for (const [index, [x, ground, z]] of shrubs.entries()) {
    const instance = trees + index;
    placement.position.set(x, ground + 0.35, z);
    placement.rotation.set(0, grain(index + 911) * Math.PI, 0);
    placement.scale.set(1.7 + grain(index + 334), 0.95 + grain(index + 150) * 0.43, 1.55);
    placement.updateMatrix();
    crowns.setMatrixAt(instance, placement.matrix);
    crowns.setColorAt(instance, paint.copy(leaf).lerp(shade, grain(index + 21) * 0.55));
  }

  const backdrop = new THREE.Group();
  backdrop.name = 'KampungHorizon';
  backdrop.add(hills, trunks, crowns, fronds);
  return backdrop;
}

export function createSawah(time: THREE.IUniform<number>) {
  const field = new THREE.Group();
  field.name = 'Sawah';
  field.position.set(-22, -1.205, -66);
  field.rotation.y = -0.11;
  const width = 19;
  const depth = 16;
  const plotLength = depth / 3;

  const surface = new THREE.PlaneGeometry(width, depth);
  surface.rotateX(-Math.PI / 2);
  const floodedSoil = new THREE.MeshStandardMaterial({ color: 0x6f8859, roughness: 0.76 });
  floodedSoil.onBeforeCompile = (shader) => {
    shader.uniforms.fieldTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 plotUV;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nplotUV = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 plotUV;\nuniform float fieldTime;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float row = abs(fract(plotUV.y * 3.0) - 0.5);
        float borderX = min(plotUV.x, 1.0 - plotUV.x);
        float bund = max(smoothstep(0.40, 0.48, row), 1.0 - smoothstep(0.025, 0.068, borderX));
        float shimmer = 0.024 * sin(plotUV.x * 53.0 + plotUV.y * 81.0 - fieldTime * 1.15);
        diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.59, 0.96, 0.96) + shimmer, diffuseColor.rgb * vec3(1.27, 1.02, 0.65), bund);`);
  };
  field.add(new THREE.Mesh(surface, floodedSoil));

  const foliage = new THREE.BufferGeometry();
  foliage.setAttribute('position', new THREE.Float32BufferAttribute([
    -0.055, 0, 0, 0.04, 0, 0, -0.16, 0.51, 0.18,
    -0.02, 0, 0, 0.07, 0, 0, 0.22, 0.67, -0.08,
    0, 0, -0.04, 0, 0, 0.055, -0.03, 0.46, -0.25,
  ], 3));
  foliage.computeVertexNormals();
  const riceLeaves = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide, roughness: 1 });
  riceLeaves.onBeforeCompile = (shader) => {
    shader.uniforms.fieldTime = time;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float fieldTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float ripple = sin(instanceMatrix[3].x * 0.92 - instanceMatrix[3].z * 0.38 - fieldTime * 1.7);
        transformed.x += ripple * position.y * position.y * 0.48 * smoothstep(0.0, 1.0, fieldTime);`);
  };
  const rice = new THREE.InstancedMesh(foliage, riceLeaves, 3 * 3 * 14);
  const tuft = new THREE.Object3D();
  const young = new THREE.Color(0x97b65a);
  const mature = new THREE.Color(0x5d8036);
  const color = new THREE.Color();
  for (let i = 0; i < rice.count; i += 1) {
    const column = i % 14;
    const row = Math.floor(i / 14);
    const plot = Math.floor(row / 3);
    const x = (column / 13 - 0.5) * 16.2 + grain(i + 601) * 0.23;
    const z = (plot - 1) * plotLength + (row % 3 - 1) * 1.17;
    tuft.position.set(x, 0.016, z);
    tuft.rotation.y = grain(i + 36) * Math.PI * 2;
    tuft.scale.setScalar(0.8 + grain(i + 326) * 0.55);
    tuft.updateMatrix();
    rice.setMatrixAt(i, tuft.matrix);
    rice.setColorAt(i, color.copy(mature).lerp(young, grain(i + 180)));
  }
  field.add(rice);
  return field;
}
