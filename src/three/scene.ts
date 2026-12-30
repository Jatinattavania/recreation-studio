import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createClapperR, MARK_HEIGHT, MARK_WIDTH } from './clapper';
import { createDrawing, type Drawing } from './drawing';
import { softRoom } from './room';

/*
 * The studio's 3D: the clapperboard R from the logo, lit like a product shot.
 *
 * `hero` surrounds it with glossy pieces (the palette's blues, frosted glass and
 * chrome) that drift on springs, shy away from the pointer, scatter on
 * a click and settle back. The scroll claps the board shut and turns it. It
 * can be split by a before/after divider: finished to the left of it, drawn
 * as a construction drawing (drawing.ts) to the right.
 * `mark` is the board alone, small, for the footer and the 404.
 *
 * Reduced motion renders single still frames. Off screen or in a hidden tab
 * the loop stops. Everything is disposed with the page.
 *
 * The scene knows nothing of the page: no DOM, no window. It normally runs in
 * a worker (worker.ts) on a canvas handed over by components/Stage, so starting
 * the graphics chip, building the materials and drawing every frame can never
 * hold up a scroll or a click. Where a browser can't do that, the same code
 * runs on the page itself.
 */

export type SceneVariant = 'hero' | 'mark';

export interface SceneOptions {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  variant: SceneVariant;
  /** The canvas's size on the page, in CSS pixels, and the screen's pixel ratio. */
  width: number;
  height: number;
  dpr: number;
  reduced: boolean;
  lowPower: boolean;
  /** Set to draw the scene as a line drawing, on this paper colour, right of the split. */
  paper?: string;
  /** The first frame is on the canvas. */
  onReady?: () => void;
}

export interface StudioScene {
  /** Scroll progress through the host, 0..1. */
  setProgress(p: number): void;
  /** Pointer in the canvas's own space, -1..1 on both axes (y up). */
  setPointer(x: number, y: number, inside: boolean): void;
  /** Where the finished side ends, 0..1 across the canvas. 1 is all finished. */
  setSplit(x: number): void;
  clap(delay?: number): void;
  burst(): void;
  intro(): void;
  dispose(): void;
}

/** What the canvas's host tells the scene, besides what the page does. */
export interface HostedScene extends StudioScene {
  resize(width: number, height: number, dpr: number): void;
  /** On screen, in a visible tab, and not covered by anything. */
  setActive(on: boolean): void;
}

type Body = {
  mesh: THREE.Mesh;
  home: THREE.Vector3;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  spin: THREE.Vector3;
  phase: number;
  size: number;
  grow: number;
};

type Kind = 'tri' | 'cube' | 'sphere' | 'capsule' | 'torus';
/* the palette, dark to light, plus frosted glass and chrome; the only orange
   in the scene is the play triangle on the board itself */
type Finish = 'deep' | 'steel' | 'mist' | 'ice' | 'glass' | 'chrome';

/* x, y, z, size, kind, finish. Composed for a headline at the top left: the
   pieces crowd the board and the right of the frame, and leave the words clear. */
const LAYOUT: [number, number, number, number, Kind, Finish][] = [
  [2.05, 0.95, 0.35, 0.74, 'tri', 'glass'],
  [-1.95, -0.75, 0.5, 0.6, 'cube', 'steel'],
  [1.75, -1.55, 0.7, 0.46, 'sphere', 'chrome'],
  [-2.75, -1.55, -0.6, 0.5, 'tri', 'glass'],
  [-1.45, -2.1, -0.9, 0.5, 'torus', 'mist'],
  [1.65, 2.0, -0.6, 0.5, 'sphere', 'deep'],
  [2.55, -0.45, -1.0, 0.56, 'cube', 'ice'],
  [0.35, 2.4, -2.2, 0.34, 'sphere', 'mist'],
  [-2.35, -0.05, -1.6, 0.42, 'capsule', 'chrome'],
  [2.7, 2.15, -1.8, 0.5, 'torus', 'steel'],
  [0.75, -2.35, -1.6, 0.46, 'capsule', 'deep'],
  [2.75, -2.05, -1.4, 0.4, 'sphere', 'ice'],
];

/* where the board stands in the hero, as a share of the frame, and how much of it it fills */
const HERO_WIDE = { x: 0.68, y: 0.56, height: 0.6, width: 0.38 };
const HERO_TALL = { x: 0.6, y: 0.665, height: 0.34, width: 0.58 };

function playPrism(): THREE.BufferGeometry {
  // a rounded play triangle, pointing right, like the logo's
  const s = new THREE.Shape();
  const r = 0.12;
  const pts = [new THREE.Vector2(-0.42, 0.5), new THREE.Vector2(0.5, 0), new THREE.Vector2(-0.42, -0.5)];
  for (let i = 0; i < 3; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % 3];
    const c = pts[(i + 2) % 3];
    const ab = b.clone().sub(a).normalize();
    const bc = c.clone().sub(b).normalize();
    const p1 = b.clone().sub(ab.clone().multiplyScalar(r));
    const p2 = b.clone().add(bc.clone().multiplyScalar(r));
    if (i === 0) s.moveTo(a.x + ab.x * r, a.y + ab.y * r);
    s.lineTo(p1.x, p1.y);
    s.quadraticCurveTo(b.x, b.y, p2.x, p2.y);
  }
  const g = new THREE.ExtrudeGeometry(s, {
    depth: 0.34,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 10,
  });
  g.center();
  return g;
}

function dustTexture() {
  const c = typeof OffscreenCanvas === 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(64, 64);
  c.width = c.height = 64;
  const g = c.getContext('2d') as CanvasRenderingContext2D;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.5)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const smooth = THREE.MathUtils.smoothstep;
const clamp = THREE.MathUtils.clamp;

/*
 * How sharp the canvas may be, as a share of the screen's own pixels. A laptop
 * can pair a 1440p screen with a small graphics chip, so the scene starts at
 * the pixel budget and steps down if frames arrive late (see `pace`).
 */
const BUDGET = { hero: 2_500_000, mark: 900_000 };
const STEPS = [1, 0.8, 0.64, 0.5];

export function createScene(o: SceneOptions): HostedScene {
  const hero = o.variant === 'hero';
  let width = Math.max(1, o.width);
  let height = Math.max(1, o.height);
  let dpr = o.dpr;
  let sharp = 0;
  const renderer = new THREE.WebGLRenderer({
    canvas: o.canvas,
    antialias: !o.lowPower,
    alpha: true,
    /* 'high-performance' wakes a laptop's second graphics chip, which takes
       seconds, and then copies every frame back to the first one */
    powerPreference: 'default',
  });
  /* asking for the log waits for the compiler; the shaders are three.js's own */
  renderer.debug.checkShaderErrors = false;
  const ratio = () => {
    const most = Math.min(dpr || 1, o.lowPower ? 1.25 : 1.75);
    const afford = Math.sqrt((hero ? BUDGET.hero : BUDGET.mark) / (width * height));
    return Math.max(0.6, Math.min(most, afford) * STEPS[sharp]);
  };
  renderer.setPixelRatio(ratio());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.environmentIntensity = 0.6;

  const camera = new THREE.PerspectiveCamera(hero ? 30 : 26, 1, 0.1, 100);

  // Light: a near-white key high left, so the board stays as white as the logo,
  // a cool fill, then the room's own blue: a hard rim behind and a glow underneath.
  const key = new THREE.SpotLight('#f6f9ff', 64, 40, Math.PI / 6, 0.8, 1.2);
  key.position.set(-5, 7, 8);
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#98a9c4', 0.7);
  fill.position.set(6, 1, 6);
  scene.add(fill);
  const rim = new THREE.DirectionalLight('#9bc2ff', 3.6);
  rim.position.set(4, 4, -7);
  scene.add(rim);
  const bounce = new THREE.PointLight('#79a1ea', hero ? 9 : 5, 8, 1.5);
  bounce.position.set(0.4, -2.2, 1.6);
  scene.add(bounce);

  const mark = createClapperR({ quality: o.lowPower ? 'low' : 'high' });
  const pivot = new THREE.Group();
  pivot.add(mark.group);
  scene.add(pivot);

  // ------------------------------------------------------------ hero pieces
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const bodies: Body[] = [];
  let dust: THREE.Points | null = null;
  const drawing: Drawing | null = hero && o.paper ? createDrawing(o.paper) : null;
  drawing?.board(0.36, 0.032, mark.arm, mark.group);

  if (hero) {
    const geo: Record<Kind, THREE.BufferGeometry> = {
      tri: playPrism(),
      cube: new RoundedBoxGeometry(1, 1, 1, o.lowPower ? 2 : 4, 0.2),
      sphere: new THREE.SphereGeometry(0.5, o.lowPower ? 24 : 48, o.lowPower ? 16 : 32),
      capsule: new THREE.CapsuleGeometry(0.26, 0.72, 8, o.lowPower ? 16 : 28),
      torus: new THREE.TorusGeometry(0.4, 0.15, o.lowPower ? 14 : 24, o.lowPower ? 36 : 64),
    };
    geometries.push(...Object.values(geo));
    const finish: Record<Finish, THREE.Material> = {
      deep: new THREE.MeshPhysicalMaterial({ color: '#1e263b', roughness: 0.2, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.06 }),
      steel: new THREE.MeshPhysicalMaterial({ color: '#536684', roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.08 }),
      mist: new THREE.MeshPhysicalMaterial({ color: '#98a9c4', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12 }),
      ice: new THREE.MeshPhysicalMaterial({ color: '#dce3ef', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.18 }),
      /* reads as glass from its bright edges and what shows through it; real
         transmission would render the whole scene twice */
      glass: new THREE.MeshPhysicalMaterial({
        color: '#79a1ea',
        roughness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        transparent: true,
        opacity: 0.42,
        envMapIntensity: 2.2,
      }),
      chrome: new THREE.MeshPhysicalMaterial({ color: '#c9d6ec', metalness: 1, roughness: 0.1 }),
    };
    materials.push(...Object.values(finish));

    const layout = o.lowPower ? LAYOUT.filter((_, i) => i % 2 === 0 || i === 6) : LAYOUT;
    layout.forEach(([x, y, z, size, kind, fin], i) => {
      const mesh = new THREE.Mesh(geo[kind], finish[fin]);
      const home = new THREE.Vector3(x, y, z);
      mesh.scale.setScalar(size);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      drawing?.piece(kind, mesh);
      scene.add(mesh);
      bodies.push({
        mesh,
        home,
        pos: home.clone(),
        vel: new THREE.Vector3(),
        spin: new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4),
        phase: i * 1.7,
        size,
        grow: 1,
      });
    });

    const count = o.lowPower ? 140 : 360;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = -1 - Math.random() * 6;
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dm = new THREE.PointsMaterial({
      size: 0.05,
      map: dustTexture(),
      color: '#9bc2ff',
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      sizeAttenuation: true,
    });
    dust = new THREE.Points(dg, dm);
    scene.add(dust);
    geometries.push(dg);
    materials.push(dm);
  }

  // ------------------------------------------------------------ state
  let progress = 0;
  let split = 1;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, inside: false };
  const pointerWorld = new THREE.Vector3(99, 99, 0);
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const ndc = new THREE.Vector2();
  let clapAt = -1;
  let introAt = -1;
  let spreadX = 1;
  let spreadY = 1;
  let dist = 10;
  let running = false;
  let active = false;
  let compiled = false;
  let dead = false;
  const clock = new THREE.Clock();

  const ARM_STRIKE = 0.14;
  const ARM_HOLD = 0.16;
  const ARM_OPEN = 0.75;
  const clapValue = (t: number) => {
    if (clapAt < 0 || t < clapAt) return 0;
    const u = t - clapAt;
    if (u < ARM_STRIKE) return (u / ARM_STRIKE) ** 2;
    if (u < ARM_STRIKE + ARM_HOLD) return 1;
    const v = (u - ARM_STRIKE - ARM_HOLD) / ARM_OPEN;
    if (v >= 1) {
      clapAt = -1;
      return 0;
    }
    return Math.pow(1 - v, 3);
  };

  function frame() {
    const w = width;
    const h = height;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const fovV = THREE.MathUtils.degToRad(camera.fov);
    const t = Math.tan(fovV / 2);
    if (hero) {
      const at = w / h > 1 ? HERO_WIDE : HERO_TALL;
      const needH = MARK_HEIGHT / at.height;
      const needW = MARK_WIDTH / at.width;
      dist = Math.max(needH / 2 / t, needW / 2 / (t * camera.aspect));
      /* the pieces keep their distance from the board; a tall frame pulls them in */
      spreadX = w / h > 1 ? clamp(camera.aspect / 1.6, 0.8, 1.15) : 0.72;
      spreadY = 1;
      /* slide the picture so the board stands where the frame wants it */
      camera.setViewOffset(w, h, -(at.x - 0.5) * w, -(at.y - 0.5) * h, w, h);
    } else {
      const needH = MARK_HEIGHT / 0.82;
      const needW = 2.6 / 0.82;
      dist = Math.max(needH / 2 / t, needW / 2 / (t * camera.aspect));
    }
  }

  const target = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  function step(dt: number, t: number) {
    const intro = introAt >= 0 ? clamp((t - introAt) / 1.6, 0, 1) : 1;

    // pointer, damped
    const k = o.reduced ? 1 : 1 - Math.pow(0.001, dt);
    pointer.sx += (pointer.x - pointer.sx) * k * 0.9;
    pointer.sy += (pointer.y - pointer.sy) * k * 0.9;

    // the board: a slow breath, a tilt toward the pointer, and the scroll turn
    const idle = o.reduced ? 0 : Math.sin(t * 0.4) * 0.07;
    pivot.rotation.y = -0.34 + idle + pointer.sx * (hero ? 0.32 : 0.5) + progress * (hero ? 1.25 : 0);
    pivot.rotation.x = 0.03 - pointer.sy * (hero ? 0.12 : 0.2) + progress * 0.12;
    pivot.position.y = (o.reduced ? 0 : Math.sin(t * 0.8) * 0.035) - progress * 0.4;
    const shutByScroll = hero ? smooth(progress, 0.08, 0.42) : 0;
    mark.setArm(Math.max(clapValue(t), shutByScroll));

    camera.position.set(0.25 + pointer.sx * 0.15, 0.25 + pointer.sy * 0.1, dist * (1 + progress * 0.22));
    camera.lookAt(0, hero ? -0.05 : 0, 0);

    if (!hero) return;

    if (pointer.inside) {
      ndc.set(pointer.x, pointer.y);
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(plane, pointerWorld);
    } else pointerWorld.set(99, 99, 0);

    for (const b of bodies) {
      const depth = b.home.z;
      target.set(
        b.home.x * spreadX,
        b.home.y * spreadY + (o.reduced ? 0 : Math.sin(t * 0.55 + b.phase) * 0.14) + progress * (2.2 + depth * 0.5),
        b.home.z,
      );
      /* they gather at the board and spread out from it, never across the words */
      if (intro < 1) target.multiplyScalar(0.5 + 0.5 * easeOut(intro));

      // spring home
      tmp.copy(target).sub(b.pos).multiplyScalar(14);
      b.vel.addScaledVector(tmp, dt);
      // shy of the pointer
      const dx = b.pos.x - pointerWorld.x;
      const dy = b.pos.y - pointerWorld.y;
      const d = Math.hypot(dx, dy);
      const reach = 1.55;
      if (d < reach && d > 0.0001) {
        const f = (1 - d / reach) * 38 * dt;
        b.vel.x += (dx / d) * f;
        b.vel.y += (dy / d) * f;
        b.vel.z += f * 0.25;
      }
      b.vel.multiplyScalar(Math.pow(0.02, dt));
      b.pos.addScaledVector(b.vel, dt);
      b.mesh.position.copy(b.pos);

      const sp = o.reduced ? 0 : 1;
      b.mesh.rotation.x += (b.spin.x + b.vel.y * 0.6) * dt * sp;
      b.mesh.rotation.y += (b.spin.y + b.vel.x * 0.6) * dt * sp;
      b.mesh.rotation.z += b.spin.z * dt * sp;

      const s = b.size * (0.55 + 0.45 * easeBack(intro));
      b.mesh.scale.setScalar(s);
    }

    if (dust && !o.reduced) {
      dust.rotation.y = t * 0.01 + pointer.sx * 0.05;
      dust.position.y = progress * 1.2;
    }
  }

  function render(dt = 0) {
    step(dt, clock.elapsedTime);
    if (!drawing || split >= 0.999) {
      renderer.render(scene, camera);
      return;
    }
    /* one scene, two finishes, met at the divider */
    const w = width;
    const h = height;
    const x = Math.round(w * split);
    renderer.autoClear = false;
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    if (x > 0) {
      renderer.setScissor(0, 0, x, h);
      renderer.render(scene, camera);
      renderer.clearDepth();
    }
    renderer.setScissor(x, 0, w - x, h);
    if (dust) dust.visible = false;
    drawing.render(renderer, scene, camera);
    if (dust) dust.visible = true;
    renderer.setScissorTest(false);
    renderer.autoClear = true;
  }

  /*
   * Pace. The pieces only drift, so 60 frames a second is plenty: on a faster
   * screen every second or third refresh is drawn, evenly. While the divider
   * or the scroll is moving, every refresh is drawn, so the canvas keeps up
   * with the page. If the chip still can't keep up, the picture loses a step
   * of sharpness; if that didn't help (a browser saving battery holds the
   * whole page to 30), the step is given back and left alone.
   */
  let last = 0;
  let refresh = 1000 / 60;
  let skip = 1;
  let turn = 0;
  let urgent = 0;
  let sum = 0;
  let seen = 0;
  let before = 0;
  let settled = false;

  function pace(gap: number) {
    if (settled || gap > 250) return;
    sum += gap;
    if (++seen < 48) return;
    const mean = sum / seen;
    sum = 0;
    seen = 0;
    if (before) {
      /* the step down made no difference: it isn't the picture that is slow */
      if (mean > before * 0.88) {
        sharp -= 1;
        settled = true;
        size();
      }
      before = 0;
      return;
    }
    refresh = Math.min(refresh, Math.max(4, mean));
    skip = Math.max(1, Math.round(1000 / 60 / refresh));
    if (mean > 21 && sharp < STEPS.length - 1) {
      before = mean;
      sharp += 1;
      size();
    }
  }

  function loop(now: number) {
    if (!running) return;
    requestAnimationFrame(loop);
    if (last) pace(now - last);
    last = now;
    turn += 1;
    if (now > urgent && turn % skip) return;
    render(Math.min(clock.getDelta(), 1 / 30));
  }

  const hurry = () => {
    urgent = performance.now() + 120;
  };

  function setRunning(on: boolean) {
    if (!compiled) return;
    if (o.reduced) {
      if (on) render(0);
      return;
    }
    if (on && !running) {
      running = true;
      last = 0;
      clock.getDelta();
      requestAnimationFrame(loop);
    } else if (!on) running = false;
  }

  function size() {
    renderer.setPixelRatio(ratio());
    renderer.setSize(width, height, false);
    frame();
    drawing?.resize(width, height);
  }
  size();

  /* the materials are built off to the side, so nothing waits for them */
  const start = async () => {
    try {
      scene.environment = await softRoom(renderer, () => !dead);
      if (dead) return;
      await renderer.compileAsync(scene, camera);
    } catch {
      /* the first frame builds them instead */
    }
    if (dead) return;
    compiled = true;
    render(0);
    o.onReady?.();
    setRunning(active);
  };
  void start();

  return {
    resize(w, h, ratioNow) {
      width = Math.max(1, w);
      height = Math.max(1, h);
      dpr = ratioNow;
      size();
      if (compiled && !running) render(0);
    },
    setActive(on) {
      active = on;
      setRunning(on);
    },
    setProgress(p) {
      progress = clamp(p, 0, 1);
      hurry();
      if (o.reduced && compiled) render(0);
    },
    setPointer(x, y, inside) {
      pointer.x = clamp(x, -1, 1);
      pointer.y = clamp(y, -1, 1);
      pointer.inside = inside;
    },
    setSplit(x) {
      split = clamp(x, 0, 1);
      hurry();
      if (o.reduced && compiled) render(0);
    },
    clap(delay = 0) {
      if (o.reduced) return;
      clapAt = clock.elapsedTime + delay;
    },
    burst() {
      if (o.reduced) return;
      for (const b of bodies) {
        tmp.copy(b.pos).setZ(0);
        if (tmp.lengthSq() < 0.01) tmp.set(1, 0, 0);
        tmp.normalize().multiplyScalar(5 + Math.random() * 4);
        b.vel.add(tmp);
        b.vel.z += (Math.random() - 0.3) * 3;
        b.spin.multiplyScalar(-1);
      }
    },
    intro() {
      if (o.reduced) return;
      introAt = clock.elapsedTime;
      for (const b of bodies) b.pos.copy(b.home).multiplyScalar(0.35);
      clapAt = clock.elapsedTime + 0.55;
    },
    dispose() {
      dead = true;
      running = false;
      mark.dispose();
      drawing?.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => {
        const mm = m as THREE.PointsMaterial;
        mm.map?.dispose();
        m.dispose();
      });
      scene.environment?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

function easeOut(x: number) {
  return 1 - Math.pow(1 - x, 3);
}

function easeBack(x: number) {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}
