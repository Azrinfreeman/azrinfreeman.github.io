import * as THREE from 'three';

const WIDTH = 512;
const HEIGHT = 128;

function board(text: string, width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const font = "700 60px 'IBM Plex Sans Variable', system-ui, sans-serif";
  const paint = () => {
    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }
    context.fillStyle = '#c9b489';
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.strokeStyle = '#5b3d27';
    context.lineWidth = 10;
    context.strokeRect(5, 5, WIDTH - 10, HEIGHT - 10);
    context.fillStyle = '#33241a';
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, WIDTH / 2, HEIGHT / 2 + 4, WIDTH - 36);
    texture.needsUpdate = true;
  };
  paint();
  void document.fonts.load(font).then(paint);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.95 }),
  );
}

/** The exported boards are blank, so lettered faces sit just in front of them. */
export function addKampungSigns(model: THREE.Object3D) {
  const signpost = model.getObjectByName('Signpost_Padang');
  if (signpost) {
    // Turn the lettering toward the Experience camera.
    signpost.rotateY(Math.PI);
    for (const [text, x, y] of [['EXPERIENCE →', 0.3, 1.95], ['← STACK', -0.3, 1.55]] as const) {
      const face = board(text, 1.12, 0.3);
      face.position.set(x, y, -0.135);
      face.rotation.y = Math.PI;
      signpost.add(face);
    }
  }
  const plaque = model.getObjectByName('Plaque_RumahSaya');
  if (plaque) {
    plaque.rotation.set(0, 0, 0);
    const face = board('RUMAH SAYA', 1.13, 0.4);
    face.position.set(0, 0.95, 0.068);
    plaque.add(face);
  }
}
