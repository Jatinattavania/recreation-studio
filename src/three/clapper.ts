import * as THREE from 'three';
import mark from './clapper-r.json';

/*
 * The clapperboard R, extruded from the traced logo (see split-mark.py).
 *
 * Parts: the clapper arm (pivots at its hinge), the base bar, the R and the
 * orange play triangle. The stripes and bolts are holes in the white parts; a
 * glossy black plate sits inside each clapper piece so the holes read as black
 * inlays, like the flat logo.
 *
 * `setArm(t)` moves the arm between the logo pose (t = 0, open) and shut
 * (t = 1), so a timeline or the scroll can clap it.
 */

type Ring = number[][];
interface Part {
  outer: Ring;
  holes: Ring[];
}

const ring = (r: Ring) => r.map(([x, y]) => new THREE.Vector2(x, y));

function shapeOf(part: Part, withHoles = true): THREE.Shape {
  const shape = new THREE.Shape(ring(part.outer));
  if (withHoles) shape.holes = part.holes.map((h) => new THREE.Path(ring(h)));
  return shape;
}

export interface ClapperOptions {
  /** Extrusion depth in scene units (the mark is 3 units tall). */
  depth?: number;
  /** Rounded edge size. */
  bevel?: number;
  /** Fewer bevel segments on weak devices. */
  quality?: 'high' | 'low';
}

export interface ClapperR {
  /** The whole mark, centred on the origin, facing +z. */
  group: THREE.Group;
  /** The arm, rotating about its hinge. */
  arm: THREE.Group;
  /** 0 = logo pose (open), 1 = shut. */
  setArm(t: number): void;
  materials: { white: THREE.MeshPhysicalMaterial; ink: THREE.MeshPhysicalMaterial; orange: THREE.MeshPhysicalMaterial };
  dispose(): void;
}

export const MARK_HEIGHT = mark.units.height;
export const MARK_WIDTH = mark.units.width;

export function createClapperR(opts: ClapperOptions = {}): ClapperR {
  const depth = opts.depth ?? 0.36;
  const bevel = opts.bevel ?? 0.032;
  const bevelSegments = opts.quality === 'low' ? 2 : 5;
  const geometries: THREE.BufferGeometry[] = [];

  /*
   * three.js triangulates a bevelled cap on the outline moved by bevelOffset,
   * so the offset stays 0: an inset outline of the traced curves can cross
   * itself and fill the R's counter. The bevel grows outward by half its
   * thickness instead, a few logo pixels, which keeps the bolt holes open.
   */
  const extrude = (part: Part, d: number, b = bevel, holes = true) => {
    const g = new THREE.ExtrudeGeometry(shapeOf(part, holes), {
      depth: d,
      bevelEnabled: b > 0,
      bevelThickness: b,
      bevelSize: b * 0.5,
      bevelOffset: 0,
      bevelSegments,
      curveSegments: 1,
    });
    g.translate(0, 0, -d / 2);
    geometries.push(g);
    return g;
  };

  const white = new THREE.MeshPhysicalMaterial({
    color: '#f3f5f9',
    roughness: 0.36,
    metalness: 0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.28,
  });
  const ink = new THREE.MeshPhysicalMaterial({
    color: '#0c101b',
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  });
  const orange = new THREE.MeshPhysicalMaterial({
    /* deeper than the logo's #f68a1e, so that under the lights it reads as it */
    color: '#de7400',
    roughness: 0.6,
    metalness: 0,
    clearcoat: 0.12,
    clearcoatRoughness: 0.3,
    specularIntensity: 0.35,
  });

  const group = new THREE.Group();
  group.name = 'clapper-r';

  // The R and its play triangle, standing slightly proud.
  const r = new THREE.Mesh(extrude(mark.r as Part, depth), white);
  const tri = new THREE.Mesh(extrude(mark.tri as Part, depth * 0.8, bevel * 0.8), orange);
  tri.position.z = depth * 0.16;
  group.add(r, tri);

  // A clapper piece: white body with holes plus a black inlay plate inside it.
  const piece = (part: Part) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(extrude(part, depth), white));
    const inlay = new THREE.Mesh(extrude(part, depth * 0.35, 0, false), ink);
    inlay.position.z = -depth * 0.18;
    g.add(inlay);
    return g;
  };

  const bar = piece(mark.bar as Part);
  group.add(bar);

  // The arm hangs from its hinge so rotation.z claps it.
  const { x: hx, y: hy, openAngle } = mark.hinge;
  const arm = new THREE.Group();
  arm.position.set(hx, hy, 0);
  const armBody = piece(mark.arm as Part);
  armBody.position.set(-hx, -hy, 0);
  arm.add(armBody);
  group.add(arm);

  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  return {
    group,
    arm,
    setArm(t: number) {
      arm.rotation.z = -openAngle * THREE.MathUtils.clamp(t, 0, 1);
    },
    materials: { white, ink, orange },
    dispose() {
      geometries.forEach((g) => g.dispose());
      white.dispose();
      ink.dispose();
      orange.dispose();
    },
  };
}
