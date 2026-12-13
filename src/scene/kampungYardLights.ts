import * as THREE from 'three';

type WindowPane = [x: number, y: number, z: number, rotation: number];

const RUMAH_SAYA_PANES: WindowPane[] = [
  [-1.75, 2.83, 2.352, 0], [1.75, 2.83, 2.352, 0],
  [-3.041, 2.83, 0, -Math.PI / 2], [3.041, 2.83, 0, Math.PI / 2],
];

const NEIGHBOR_PANES: WindowPane[] = [
  [-1.456, 2.50, 1.981, 0], [1.456, 2.50, 1.981, 0],
  [-2.462, 2.50, 0.30, -Math.PI / 2], [2.462, 2.50, -0.30, Math.PI / 2],
];

function addWindowPanes(model: THREE.Object3D) {
  const warmLight = { value: 0 };
  const material = new THREE.MeshBasicMaterial({ color: 0xeeb36b, visible: false });
  const geometry = new THREE.PlaneGeometry(1, 1);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.warmLight = warmLight;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 paneUV;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\npaneUV = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 paneUV;\nuniform float warmLight;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float edge = min(paneUV.x, 1.0 - paneUV.x);
        float mullion = smoothstep(0.008, 0.035, abs(paneUV.x - 0.5));
        float interior = (0.48 + smoothstep(0.02, 0.25, edge) * 0.38 + paneUV.y * 0.18) * (0.25 + 0.75 * mullion);
        diffuseColor.rgb *= warmLight * interior;`);
  };

  for (const name of ['RumahSaya', 'Rumah_02', 'Rumah_13']) {
    const house = model.getObjectByName(name);
    if (!house) {
      continue;
    }
    const panes = name === 'RumahSaya' ? RUMAH_SAYA_PANES : NEIGHBOR_PANES;
    for (const [x, y, z, rotation] of panes) {
      const pane = new THREE.Mesh(geometry, material);
      pane.position.set(x, y, z);
      pane.rotation.y = rotation;
      pane.scale.set(0.84, 0.90, 1);
      house.add(pane);
    }
  }
  return (strength: number) => {
    warmLight.value = strength;
    material.visible = strength > 0;
  };
}

function addPelitaTrail(scene: THREE.Scene) {
  const bamboo = new THREE.MeshStandardMaterial({ color: 0x735039, roughness: 0.9 });
  const flameMaterial = new THREE.MeshStandardMaterial({ color: 0xc46025, emissive: 0xff9e37 });
  const postShape = new THREE.CylinderGeometry(0.044, 0.065, 1.16, 5);
  const bowlShape = new THREE.CylinderGeometry(0.125, 0.078, 0.10, 6);
  const flameShape = new THREE.SphereGeometry(1, 6, 4);
  const shineShape = new THREE.PlaneGeometry(5.6, 5.6);
  shineShape.rotateX(-Math.PI / 2);
  const strength = { value: 0 };
  const glowMaterial = new THREE.ShaderMaterial({
    uniforms: { strength },
    visible: false,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 glowUV;
      void main() {
        glowUV = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float strength;
      varying vec2 glowUV;
      void main() {
        float falloff = 1.0 - smoothstep(0.0, 0.5, length(glowUV - 0.5));
        gl_FragColor = vec4(0.75, 0.32, 0.085, falloff * falloff * strength * 0.27);
      }
    `,
  });

  const trail = new THREE.Group();
  trail.name = 'PelitaTrail';
  for (const [x, z] of [[7.25, -52.5], [4.65, -42.9], [1.55, -37.1]]) {
    const post = new THREE.Mesh(postShape, bamboo);
    post.position.set(x, 0.55, z);
    const bowl = new THREE.Mesh(bowlShape, bamboo);
    bowl.position.set(x, 1.15, z);
    const flame = new THREE.Mesh(flameShape, flameMaterial);
    flame.position.set(x, 1.25, z);
    flame.scale.set(0.05, 0.11, 0.05);
    trail.add(post, bowl, flame);
  }
  for (const [x, z] of [[7.25, -52.5], [4.65, -42.9], [1.55, -37.1]]) {
    const shine = new THREE.Mesh(shineShape, glowMaterial);
    shine.position.set(x, -0.043, z);
    trail.add(shine);
  }
  const lamp = new THREE.PointLight(0xffa552, 0, 11, 2);
  lamp.position.set(7.25, 1.46, -52.5);
  trail.add(lamp);
  scene.add(trail);

  return (brightness: number, highlight: boolean) => {
    flameMaterial.emissiveIntensity = brightness * 2.7;
    lamp.intensity = brightness * 35 + (highlight ? 48 : 0);
    glowMaterial.visible = brightness > 0;
    strength.value = brightness;
  };
}

export function addKampungYardLights(model: THREE.Object3D, scene: THREE.Scene) {
  const lightWindows = addWindowPanes(model);
  const lightPelita = addPelitaTrail(scene);
  return (brightness: number, highlight: boolean) => {
    lightWindows(brightness);
    lightPelita(brightness, highlight);
  };
}
