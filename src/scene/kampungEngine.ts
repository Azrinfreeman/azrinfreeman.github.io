import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { KAMPUNG_STOPS, type KampungStop } from './cameraPresets';
import { addKampungScenery, type KampungLighting } from './kampungScenery';
import { addKampungWind } from './kampungWind';
import { addKampungWildlife } from './kampungWildlife';
import { addKampungParticles } from './kampungParticles';
import { KAMPUNG_LANDMARKS, type LandmarkId, type LandmarkPosition } from './kampungNavigation';

const MODEL_URL = '/models/kampung-menu.glb';
const FLIGHT_DURATION = 1050;

export interface KampungViewerStats {
  fps: number;
  triangles: number;
}

export interface KampungViewerHandle {
  dispose: () => void;
  flyTo: (id: string) => void;
  setLighting: (lighting: KampungLighting) => void;
  setPaused: (paused: boolean) => void;
  highlightProjects: (active: boolean) => void;
}

interface CameraPose {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

interface Flight {
  from: CameraPose;
  to: CameraPose;
  startedAt: number;
}

function countTriangles(root: THREE.Object3D) {
  let triangles = 0;
  root.traverse((node) => {
    if (node instanceof THREE.Mesh) {
      const vertexCount = node.geometry.index?.count ?? node.geometry.getAttribute('position').count;
      const copies = node instanceof THREE.InstancedMesh ? node.count : 1;
      triangles += Math.floor(vertexCount / 3) * copies;
    }
  });
  return triangles;
}

function findLandmark(root: THREE.Object3D, fragments: string[]) {
  for (const fragment of fragments) {
    const exact = root.getObjectByName(fragment);
    if (exact) {
      return exact;
    }

    const normalized = fragment.toLowerCase();
    let largest: THREE.Object3D | null = null;
    let largestVolume = 0;
    const dimensions = new THREE.Vector3();
    root.traverse((node) => {
      if (node.name.toLowerCase().includes(normalized)) {
        new THREE.Box3().setFromObject(node).getSize(dimensions);
        const volume = dimensions.x * dimensions.y * dimensions.z;
        if (volume > largestVolume) {
          largestVolume = volume;
          largest = node;
        }
      }
    });
    if (largest) {
      return largest;
    }
  }
  return root;
}

function getStopPose(model: THREE.Object3D, stop: KampungStop, aspect: number): CameraPose {
  const bounds = new THREE.Box3().setFromObject(findLandmark(model, stop.match));
  const target = bounds.getCenter(new THREE.Vector3());
  target.y = THREE.MathUtils.lerp(bounds.min.y, bounds.max.y, 0.45);
  if (stop.aim) {
    target.add(new THREE.Vector3(...stop.aim));
  }
  const direction = new THREE.Vector3(...stop.dir).normalize();
  const portraitScale = THREE.MathUtils.clamp(1.36 / aspect, 1, 1.65);
  return { target, position: target.clone().addScaledVector(direction, stop.dist * portraitScale) };
}

/** The atlas reds render hotter on the web than in Blender, so ease them back. */
function softenReds(material: THREE.MeshStandardMaterial) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      float redness = smoothstep(0.04, 0.2, diffuseColor.r - max(diffuseColor.g, diffuseColor.b));
      float luminance = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
      diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(luminance), diffuseColor.rgb, 0.76), redness);`);
  };
}

function prepareModel(model: THREE.Object3D) {
  model.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) {
      return;
    }
    node.castShadow = true;
    node.receiveShadow = true;
    if (!(node.material instanceof THREE.MeshStandardMaterial)) {
      return;
    }
    if (node.name === 'Boulder_03') {
      const stone = node.material.clone();
      stone.color.setHex(0x827b62);
      node.material = stone;
    } else if (/^(SteppingPath|Titian)_/.test(node.name)) {
      const slab = node.material.clone();
      slab.color.setHex(0xc4ae8c);
      node.material = slab;
    } else if (/^M_KC_Kampung(Trim|Props)$/.test(node.material.name)) {
      softenReds(node.material);
    }
  });
}

function sceneResources() {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  return {
    collect(root: THREE.Object3D) {
      root.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Points) {
          geometries.add(node.geometry);
          const entries = Array.isArray(node.material) ? node.material : [node.material];
          for (const material of entries) {
            materials.add(material);
          }
        }
      });
    },
    dispose() {
      const textures = new Set<THREE.Texture>();
      const bitmaps = new Set<ImageBitmap>();
      for (const geometry of geometries) {
        geometry.dispose();
      }
      for (const material of materials) {
        for (const value of Object.values(material)) {
          if (value instanceof THREE.Texture) {
            textures.add(value);
          }
        }
        material.dispose();
      }
      for (const texture of textures) {
        if (typeof ImageBitmap !== 'undefined' && texture.image instanceof ImageBitmap) {
          bitmaps.add(texture.image);
        }
        texture.dispose();
      }
      for (const bitmap of bitmaps) {
        bitmap.close();
      }
    },
  };
}

async function loadModel(signal: AbortSignal) {
  const response = await fetch(MODEL_URL, { signal });
  const data = await response.arrayBuffer();
  if (!response.ok || data.byteLength < 12 || new DataView(data).getUint32(0, true) !== 0x46546c67) {
    throw new Error('The local Kampung model is missing. Reuse the Blender export from the viewer plan.');
  }
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(data, '/models/');
  return gltf.scene;
}

export async function createKampungViewer(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  callbacks: {
    onStats: (stats: KampungViewerStats) => void;
    onStop: (id: string) => void;
    onError: (error: Error) => void;
    onLandmarks?: (positions: LandmarkPosition[]) => void;
    onLandmarkPress?: (id: LandmarkId) => void;
  },
): Promise<KampungViewerHandle> {
  // Let React's development cleanup cancel the discarded setup before creating a context.
  await Promise.resolve();
  signal.throwIfAborted();
  let renderer: THREE.WebGLRenderer;
  try {
    const context = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!context) {
      throw new Error('No WebGL 2 context');
    }
    renderer = new THREE.WebGLRenderer({ canvas, context });
  } catch {
    throw new Error('WebGL is unavailable in this browser.');
  }
  const resources = sceneResources();
  let model: THREE.Object3D;
  try {
    model = await loadModel(signal);
    resources.collect(model);
    signal.throwIfAborted();
  } catch (error) {
    resources.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    throw error;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const time = { value: 0 };
  const scene = new THREE.Scene();
  prepareModel(model);
  const scenery = addKampungScenery(scene, model, time);
  scene.add(model);
  addKampungWind(model, scene, time);
  addKampungWildlife(model, time);
  addKampungParticles(scene, model, time);
  resources.collect(scene);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 180);
  const labelAnchors = callbacks.onLandmarks
    ? KAMPUNG_LANDMARKS.flatMap(({ id, node }) => {
        const object = model.getObjectByName(node);
        if (!object) {
          return [];
        }
        const bounds = new THREE.Box3().setFromObject(object);
        const anchor = bounds.getCenter(new THREE.Vector3());
        anchor.y = bounds.max.y + 0.32;
        return [{ id, anchor, object }];
      })
    : [];
  const projected = new THREE.Vector3();
  const labelRay = new THREE.Raycaster();
  const labelDirection = new THREE.Vector3();
  const labelView = new THREE.Matrix4().makeScale(0, 0, 0);
  let labelWidth = 0;
  let labelAspect = 0;
  const labelBlockers = ['RumahSaya', 'Rumah_02', 'Rumah_13', 'PintuGerbangKampung'].flatMap((name) => {
    const object = model.getObjectByName(name);
    return object ? [object] : [];
  });
  const pickRay = new THREE.Raycaster();
  const pickPoint = new THREE.Vector2();
  const pickObjects = [...labelAnchors.map(({ object }) => object), ...labelBlockers];
  let press: { pointer: number; x: number; y: number } | null = null;
  const controls = new OrbitControls(camera, canvas);
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  controls.enableDamping = !motionPreference.matches;
  controls.enablePan = false;
  controls.dampingFactor = 0.1;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 3.5;
  controls.maxDistance = 52;

  let activeStop = KAMPUNG_STOPS[0];
  let flight: Flight | null = null;
  let userOrbited = false;
  let frame = 0;
  let previousFrame = 0;
  let statsTime = 0;
  let frames = 0;
  let disposed = false;
  let contextLost = false;
  let paused = false;
  const triangles = countTriangles(scene);

  function requestFrame() {
    if (!frame && !paused && !document.hidden && !disposed && !contextLost) {
      frame = requestAnimationFrame(tick);
    }
  }

  function tick(now: number) {
    const elapsed = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0;
    previousFrame = now;

    if (!paused && !motionPreference.matches) {
      time.value += elapsed;
    }
    if (flight && !paused) {
      const progress = Math.min((now - flight.startedAt) / FLIGHT_DURATION, 1);
      const eased = THREE.MathUtils.smoothstep(progress, 0, 1);
      camera.position.lerpVectors(flight.from.position, flight.to.position, eased);
      controls.target.lerpVectors(flight.from.target, flight.to.target, eased);
      if (progress === 1) {
        flight = null;
      }
    }
    controls.update();
    renderer.render(scene, camera);
    const width = canvas.clientWidth;
    if (callbacks.onLandmarks && (!labelView.equals(camera.matrixWorld) || labelWidth !== width || labelAspect !== camera.aspect)) {
      labelView.copy(camera.matrixWorld);
      labelWidth = width;
      labelAspect = camera.aspect;
      const positions: LandmarkPosition[] = [];
      for (const { id, anchor } of labelAnchors) {
        projected.copy(anchor).project(camera);
        if (Math.abs(projected.x) < 0.87 && projected.y < 0.76 && projected.y > -0.78 && Math.abs(projected.z) < 1) {
          labelDirection.subVectors(anchor, camera.position);
          labelRay.far = labelDirection.length() - 0.12;
          labelRay.set(camera.position, labelDirection.normalize());
          if (!labelRay.intersectObjects(labelBlockers, true).length) {
            positions.push({ id, x: (projected.x + 1) * 50, y: (1 - projected.y) * 50 });
          }
        }
      }
      callbacks.onLandmarks(positions);
    }
    frame = 0;

    if (!paused && !motionPreference.matches) {
      frames += 1;
      if (!statsTime) {
        statsTime = now;
      } else if (now - statsTime >= 1000) {
        callbacks.onStats({ fps: Math.round(frames * 1000 / (now - statsTime)), triangles });
        statsTime = now;
        frames = 0;
      }
      requestFrame();
    }
  }

  function snapTo(pose: CameraPose) {
    flight = null;
    camera.position.copy(pose.position);
    controls.target.copy(pose.target);
    controls.update();
    requestFrame();
  }

  function flyTo(id: string) {
    const stop = KAMPUNG_STOPS.find((candidate) => candidate.id === id);
    if (!stop) {
      return;
    }
    activeStop = stop;
    callbacks.onStop(id);
    userOrbited = false;
    const pose = getStopPose(model, stop, camera.aspect);
    if (motionPreference.matches) {
      snapTo(pose);
      return;
    }
    flight = {
      from: { position: camera.position.clone(), target: controls.target.clone() },
      to: pose,
      startedAt: performance.now(),
    };
    requestFrame();
  }

  function resize() {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    const pixelRatioLimit = width < 720 ? 1.25 : 1.5;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, pixelRatioLimit));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (!userOrbited) {
      snapTo(getStopPose(model, activeStop, camera.aspect));
    }
    requestFrame();
  }

  function startOrbit() {
    userOrbited = true;
    flight = null;
  }

  function updateMotion() {
    controls.enableDamping = !motionPreference.matches;
    previousFrame = 0;
    statsTime = 0;
    frames = 0;
    if (motionPreference.matches) {
      time.value = 0;
      callbacks.onStats({ fps: 0, triangles });
      if (flight) {
        snapTo(flight.to);
      }
    }
    requestFrame();
  }

  function updateVisibility() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousFrame = 0;
    statsTime = 0;
    frames = 0;
    requestFrame();
  }

  function onContextLost(event: Event) {
    event.preventDefault();
    contextLost = true;
    cancelAnimationFrame(frame);
    callbacks.onError(new Error('The browser lost the 3D context. Try 3D again to reload the yard.'));
  }

  function startLandmarkPress(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) {
      press = null;
      return;
    }
    press = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function moveLandmarkPress(event: PointerEvent) {
    if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 7) {
      press = null;
    }
  }

  function finishLandmarkPress(event: PointerEvent) {
    moveLandmarkPress(event);
    if (!press || press.pointer !== event.pointerId || paused || contextLost) {
      press = null;
      return;
    }
    press = null;
    const bounds = canvas.getBoundingClientRect();
    pickPoint.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
    pickRay.setFromCamera(pickPoint, camera);
    let hit: THREE.Object3D | null | undefined = pickRay.intersectObjects(pickObjects, true)[0]?.object;
    while (hit) {
      const landmark = labelAnchors.find(({ object }) => object === hit);
      if (landmark) {
        callbacks.onLandmarkPress?.(landmark.id);
        return;
      }
      hit = hit.parent;
    }
  }

  function cancelLandmarkPress() {
    press = null;
  }

  scenery.setLighting('day', renderer);
  resize();
  callbacks.onStats({ fps: 0, triangles });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  controls.addEventListener('start', startOrbit);
  controls.addEventListener('change', requestFrame);
  motionPreference.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateVisibility);
  canvas.addEventListener('webglcontextlost', onContextLost);
  if (callbacks.onLandmarkPress) {
    canvas.addEventListener('pointerdown', startLandmarkPress);
    canvas.addEventListener('pointermove', moveLandmarkPress);
    canvas.addEventListener('pointerup', finishLandmarkPress);
    canvas.addEventListener('pointercancel', cancelLandmarkPress);
  }

  return {
    flyTo,
    highlightProjects(active) {
      scenery.highlightProjects(active);
      requestFrame();
    },
    setLighting(lighting) {
      scenery.setLighting(lighting, renderer);
      requestFrame();
    },
    setPaused(next) {
      if (next === paused) {
        return;
      }
      paused = next;
      updateVisibility();
      if (paused && !document.hidden && !contextLost) {
        tick(performance.now());
      } else if (flight) {
        flight.from.position.copy(camera.position);
        flight.from.target.copy(controls.target);
        flight.startedAt = performance.now();
      }
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      controls.dispose();
      motionPreference.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('pointerdown', startLandmarkPress);
      canvas.removeEventListener('pointermove', moveLandmarkPress);
      canvas.removeEventListener('pointerup', finishLandmarkPress);
      canvas.removeEventListener('pointercancel', cancelLandmarkPress);
      scenery.dispose();
      resources.dispose();
      renderer.dispose();
      if (!contextLost) {
        renderer.forceContextLoss();
      }
    },
  };
}
