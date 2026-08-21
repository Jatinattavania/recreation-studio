import {
  ACESFilmicToneMapping,
  AmbientLight,
  DirectionalLight,
  Group,
  IcosahedronGeometry,
  Mesh,
  OctahedronGeometry,
  PMREMGenerator,
  PerspectiveCamera,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  WebGLRenderer,
  type BufferGeometry,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { slabGeometry, stageMetal } from './shapes';

/**
 * The quiet 3-D accents on the inner pages.
 *
 * Two rules govern everything here:
 *
 * 1. **Never overlap the content.** Objects are placed in the *gutter* beside
 *    the 1200px content column, and the gutter is computed from the camera
 *    frustum rather than guessed — see `layout()`. When a viewport is too
 *    narrow to have a gutter at all, the canvas hides itself instead of
 *    sliding under the text.
 * 2. **A different set per page.** Each route gets its own arrangement, chosen
 *    to mean something about that page: a sequence under Process, artefacts
 *    under Projects, two forms meeting under Contact. Same palette and the
 *    same restraint throughout, so the site still reads as one thing.
 *
 * Nothing here reads the scroll position. Objects turn on their own slow clock.
 */

const MAX_DPR = 1.5;
const FOV = 42;
const CAM_Z = 9;

/** Content column width from `.container` in tokens.css, plus its gutter. */
const CONTENT_WIDTH = 1200;
/** Below this the column fills the viewport and there is nowhere safe to draw. */
const MIN_VIEWPORT = 1180;

export type StageVariant = 'services' | 'works' | 'process' | 'about' | 'contact';

type Kind = 'torus' | 'facet' | 'octa' | 'sphere' | 'slab';

type Spec = {
  kind: Kind;
  /** Radius-ish, in world units. Keep 0.4–1.0: medium, never a focal point. */
  size: number;
  /** Which gutter it lives in. */
  side: -1 | 1;
  /** Vertical placement as a fraction of the visible height, -0.5 → 0.5. */
  y: number;
  /** Push back from the content plane. Further = smaller and dimmer. */
  z: number;
  /** How far into the gutter, 0 = hard against the column edge. */
  inset: number;
  spin: [number, number];
};

/**
 * One arrangement per page. The vertical spread matters as much as the shapes:
 * objects bunched at one height read as a cluster rather than as atmosphere.
 */
const VARIANTS: Record<StageVariant, Spec[]> = {
  /* Services — the range of crafts, so no two forms alike. */
  services: [
    { kind: 'torus', size: 0.8, side: -1, y: 0.24, z: -1, inset: 0.5, spin: [0.05, 0.08] },
    { kind: 'octa', size: 0.62, side: 1, y: -0.08, z: -1.8, inset: 0.35, spin: [0.06, 0.05] },
    { kind: 'slab', size: 0.8, side: 1, y: 0.3, z: -3, inset: 0.7, spin: [0.03, 0.07] },
    { kind: 'facet', size: 0.5, side: -1, y: -0.28, z: -2.4, inset: 0.3, spin: [0.05, 0.06] },
  ],
  /* Projects — artefacts, so all slabs, in the deliverable ratios. */
  works: [
    { kind: 'slab', size: 0.95, side: -1, y: 0.28, z: -1.2, inset: 0.45, spin: [0.02, 0.06] },
    { kind: 'slab', size: 0.7, side: 1, y: 0.02, z: -2.2, inset: 0.35, spin: [0.03, 0.05] },
    { kind: 'slab', size: 0.55, side: -1, y: -0.3, z: -3.2, inset: 0.6, spin: [0.04, 0.04] },
  ],
  /* Process — a sequence: four spheres stepping down the page. */
  process: [
    { kind: 'sphere', size: 0.5, side: -1, y: 0.34, z: -1.4, inset: 0.4, spin: [0.03, 0.03] },
    { kind: 'sphere', size: 0.42, side: -1, y: 0.06, z: -2.2, inset: 0.55, spin: [0.03, 0.04] },
    { kind: 'sphere', size: 0.36, side: -1, y: -0.22, z: -3, inset: 0.7, spin: [0.04, 0.03] },
    { kind: 'torus', size: 0.6, side: 1, y: -0.05, z: -2, inset: 0.4, spin: [0.05, 0.06] },
  ],
  /* About — one larger form with two smaller ones held near it. */
  about: [
    { kind: 'facet', size: 0.95, side: 1, y: 0.12, z: -1.4, inset: 0.4, spin: [0.04, 0.05] },
    { kind: 'sphere', size: 0.34, side: 1, y: -0.24, z: -2.4, inset: 0.24, spin: [0.05, 0.04] },
    { kind: 'octa', size: 0.4, side: -1, y: 0.3, z: -2.6, inset: 0.5, spin: [0.06, 0.05] },
  ],
  /* Contact — two rings, one each side, almost meeting. */
  contact: [
    { kind: 'torus', size: 0.78, side: -1, y: 0.1, z: -1.5, inset: 0.35, spin: [0.05, 0.07] },
    { kind: 'torus', size: 0.62, side: 1, y: -0.16, z: -2.2, inset: 0.4, spin: [0.06, 0.05] },
    { kind: 'sphere', size: 0.3, side: 1, y: 0.32, z: -3, inset: 0.6, spin: [0.04, 0.04] },
  ],
};

export type AccentHandle = {
  frame(t: number): void;
  resize(): void;
  dispose(): void;
};

function geometryFor(kind: Kind, size: number): BufferGeometry {
  switch (kind) {
    case 'torus':
      return new TorusGeometry(size, size * 0.29, 18, 56);
    case 'facet':
      return new IcosahedronGeometry(size, 0);
    case 'octa':
      return new OctahedronGeometry(size, 0);
    case 'sphere':
      return new SphereGeometry(size, 40, 28);
    case 'slab':
      return slabGeometry(size * 2, size * 2 * (9 / 16));
  }
}

export function createAccentStage(canvas: HTMLCanvasElement, variant: StageVariant): AccentHandle {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  /* Dimmer than the home page's 0.76 — these sit beside body copy, and the
     home hero can carry more light than a page of paragraphs can. */
  renderer.toneMappingExposure = 0.62;
  renderer.setClearAlpha(0);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.set(0, 0, CAM_Z);

  const pmrem = new PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;

  scene.add(new AmbientLight(0xffffff, 0.45));
  const key = new DirectionalLight(0xffffff, 0.9);
  key.position.set(3, 5, 6);
  scene.add(key);

  /* One accent hue per page, from the brand tokens — a quiet way for the
     sections to differ without introducing a colour of their own. */
  const hue: Record<StageVariant, number> = {
    services: 0xf68a1e,
    works: 0x2e7bff,
    process: 0x7a3cff,
    about: 0xff26b8,
    contact: 0xf68a1e,
  };
  const rim = new PointLight(hue[variant], 11, 22, 2);
  rim.position.set(-5, 2, 3);
  scene.add(rim);

  const fill = new PointLight(0x7a3cff, 7, 20, 2);
  fill.position.set(5, -1.5, 2);
  scene.add(fill);

  const group = new Group();
  scene.add(group);

  const specs = VARIANTS[variant];
  const meshes = specs.map((spec) => {
    const mesh = new Mesh(geometryFor(spec.kind, spec.size), stageMetal());
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    group.add(mesh);
    return mesh;
  });
  const phases = specs.map(() => Math.random() * Math.PI * 2);

  /**
   * Places every object outside the content column.
   *
   * Half the visible width at the object's depth is `tan(fov/2) · dist ·
   * aspect`. The content column covers `min(1, 1200/vw)` of the viewport, so
   * its edge sits at that same fraction of the half-width. Anything beyond
   * that edge — plus the object's own radius, so its far side clears too —
   * cannot overlap the text at any viewport size.
   */
  const layout = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = vw / vh;

    specs.forEach((spec, i) => {
      const dist = CAM_Z - spec.z;
      const halfH = Math.tan((FOV * Math.PI) / 360) * dist;
      const halfW = halfH * aspect;

      const columnEdge = halfW * Math.min(1, CONTENT_WIDTH / vw);
      const free = Math.max(0, halfW - columnEdge);

      const x = columnEdge + spec.size + spec.inset * free * 0.5;
      meshes[i].position.set(x * spec.side, spec.y * halfH * 2, spec.z);
    });
  };

  const resize = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();

    /* No gutter, no drawing. Hiding beats sliding under the paragraphs. */
    canvas.style.visibility = vw < MIN_VIEWPORT ? 'hidden' : 'visible';
    layout();
  };
  resize();

  const frame = (t: number) => {
    if (canvas.style.visibility === 'hidden') return;
    meshes.forEach((mesh, i) => {
      mesh.rotation.x += specs[i].spin[0] * 0.01;
      mesh.rotation.y += specs[i].spin[1] * 0.01;
      mesh.position.y += Math.sin(t * 0.32 + phases[i]) * 0.0005;
    });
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
