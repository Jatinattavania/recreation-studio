import {
  ACESFilmicToneMapping,
  AmbientLight,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PointLight,
  Scene,
  Shape,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * A few quiet 3-D objects over the site gradient.
 *
 * Three things this deliberately is not:
 *
 * - **Not scroll-driven.** Nothing here reads the scroll position. Everything
 *   moves on its own slow clock, so the page scrolls normally and the objects
 *   just drift. Earlier versions flew a camera on scroll and it dominated.
 * - **Not a background.** The renderer is transparent and there's no fog or
 *   scene background, so the CSS gradient on `body` shows through and stays the
 *   site's single continuous ground.
 * - **Not the main event.** Medium objects, held to the edges of frame, at low
 *   exposure. The centre stays empty for the type.
 */

const MAX_DPR = 1.5;

const ORANGE = 0xf68a1e;
const PURPLE = 0x7a3cff;
const PINK = 0xff26b8;

export type StageHandle = {
  /** `t` is seconds since mount. No scroll input by design. */
  frame(t: number): void;
  resize(): void;
  dispose(): void;
};

/** A rounded rectangle, extruded and bevelled — a slab, not a plane. */
function slabGeometry(w: number, h: number, radius = 0.1) {
  const shape = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + h - radius);
  shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  shape.lineTo(x + radius, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const geo = new ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 10,
  });
  geo.center();
  return geo;
}

export function createStudioStage(canvas: HTMLCanvasElement): StageHandle {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  /* ~80% of the previous 0.95. Exposure is the right single lever for "dimmer"
     — it scales the whole render, so the lights keep their relationship to
     each other instead of one hue going flat before the others. */
  renderer.toneMappingExposure = 0.76;
  /* Fully transparent clear — the body gradient is the background. */
  renderer.setClearAlpha(0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, 9);

  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;

  // ---- light --------------------------------------------------------------

  scene.add(new AmbientLight(0xffffff, 0.5));

  const key = new DirectionalLight(0xffffff, 1.1);
  key.position.set(3, 5, 6);
  scene.add(key);

  const rims = [
    { color: ORANGE, pos: [-6, 2, 3] as const, intensity: 14 },
    { color: PURPLE, pos: [6, -1, 2] as const, intensity: 12 },
    { color: PINK, pos: [0, 4, -3] as const, intensity: 8 },
  ].map(({ color, pos, intensity }) => {
    const light = new PointLight(color, intensity, 20, 2);
    light.position.set(pos[0], pos[1], pos[2]);
    scene.add(light);
    return light;
  });
  void rims;

  // ---- the objects --------------------------------------------------------

  const group = new Group();
  scene.add(group);

  /* Slightly transparent as well as dimmer, so the objects sit *into* the
     gradient rather than on top of it. They never overlap each other, so the
     usual transparency sorting problems don't arise. */
  const metal = () =>
    new MeshStandardMaterial({
      color: 0x2b2b32,
      roughness: 0.24,
      metalness: 0.95,
      transparent: true,
      opacity: 0.92,
    });

  /*
   * Held out at the edges — `x` well past ±3.5 — so the middle of the frame is
   * clear for the headline. Sized around 1–1.8 units at z ≈ 9: big enough to
   * read as objects, small enough not to be the subject.
   */
  type Drifter = { mesh: Mesh; spin: [number, number]; bobPhase: number; bobAmp: number };
  const drifters: Drifter[] = [];

  const add = (
    mesh: Mesh,
    position: [number, number, number],
    spin: [number, number],
    bobAmp = 0.12
  ) => {
    mesh.position.set(...position);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(mesh);
    drifters.push({ mesh, spin, bobPhase: Math.random() * Math.PI * 2, bobAmp });
  };

  add(new Mesh(new TorusGeometry(0.85, 0.24, 20, 64), metal()), [-4.6, 1.5, -1], [0.05, 0.08]);
  add(new Mesh(new IcosahedronGeometry(0.9, 0), metal()), [5.0, -1.4, -1.5], [0.06, 0.05]);
  add(new Mesh(slabGeometry(1.7, 1.7 * (9 / 16)), metal()), [4.5, 2.2, -2.5], [0.03, 0.07]);
  add(new Mesh(slabGeometry(1.1, 1.1 * (5 / 4)), metal()), [-5.2, -1.9, -2], [0.04, 0.06]);
  add(new Mesh(new TorusGeometry(0.55, 0.17, 16, 48), metal()), [3.0, -2.6, -3.5], [0.07, 0.04]);
  add(new Mesh(new IcosahedronGeometry(0.5, 0), metal()), [-3.2, 2.7, -3], [0.05, 0.09]);

  // ---- loop ---------------------------------------------------------------

  const resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    /* Narrow viewports have no room at the sides, so the objects pull in and
       back rather than crowding the stacked layout. */
    group.scale.setScalar(w < 900 ? 0.62 : 1);
    camera.position.z = w < 900 ? 11 : 9;
  };
  resize();

  const frame = (t: number) => {
    drifters.forEach((d) => {
      d.mesh.rotation.x += d.spin[0] * 0.01;
      d.mesh.rotation.y += d.spin[1] * 0.01;
      d.mesh.position.y += Math.sin(t * 0.35 + d.bobPhase) * d.bobAmp * 0.004;
    });
    /* A barely-there sway of the whole set, so it never looks frozen. */
    group.rotation.y = Math.sin(t * 0.06) * 0.05;
    renderer.render(scene, camera);
  };

  const dispose = () => {
    envRT.texture.dispose();
    pmrem.dispose();
    scene.traverse((obj) => {
      if (obj instanceof Mesh) {
        obj.geometry.dispose();
        (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
      }
    });
    renderer.dispose();
  };

  return { frame, resize, dispose };
}
