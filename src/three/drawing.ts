import * as THREE from 'three';
import mark from './clapper-r.json';

/*
 * The hero scene as a construction drawing.
 *
 * The same objects are drawn a second time, on paper: a dark contour (each
 * mesh, inside out and pushed out by a pixel or two), the shape filled with
 * the paper's own colour so it hides what is behind it, then its edges as
 * hairlines. Because it is the same scene and the same camera, the drawing
 * and the finished piece line up exactly on either side of the divider.
 *
 * Line work lives on layer 1, so the finished pass never sees it.
 */

export const LINES = 1;

type Ring = number[][];
type Part = { outer: Ring; holes: Ring[] };

const INK = '#111522';

export interface Drawing {
  /** Lines for the board: crisp outlines of each traced part. */
  board(depth: number, bevel: number, arm: THREE.Object3D, group: THREE.Object3D): void;
  /** Lines for one floating piece, by kind. */
  piece(kind: 'tri' | 'cube' | 'sphere' | 'capsule' | 'torus', mesh: THREE.Mesh): void;
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera): void;
  resize(w: number, h: number): void;
  dispose(): void;
}

export function createDrawing(paper: string): Drawing {
  const geometries: THREE.BufferGeometry[] = [];

  const line = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.62, toneMapped: false });
  const guide = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.2, toneMapped: false });
  const fill = new THREE.MeshBasicMaterial({
    color: paper,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 2,
  });
  const contour = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { size: { value: new THREE.Vector2(1, 1) }, px: { value: 1.7 }, ink: { value: new THREE.Color(INK) } },
    vertexShader: `
      uniform vec2 size;
      uniform float px;
      void main() {
        vec4 at = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        at.xy += normalize(n.xy + vec2(1e-5)) * px / size * 2.0 * at.w;
        gl_Position = at;
      }`,
    fragmentShader: `
      uniform vec3 ink;
      void main() { gl_FragColor = vec4(ink, 1.0); }`,
  });

  const add = (g: THREE.BufferGeometry, to: THREE.Object3D, mat: THREE.Material = line) => {
    geometries.push(g);
    const l = new THREE.LineSegments(g, mat);
    l.layers.set(LINES);
    to.add(l);
    return l;
  };

  /** Closed loops as line segments, in one geometry. */
  const loops = (rings: THREE.Vector3[][]) => {
    const pts: THREE.Vector3[] = [];
    rings.forEach((r) => r.forEach((p, i) => pts.push(p, r[(i + 1) % r.length])));
    return new THREE.BufferGeometry().setFromPoints(pts);
  };

  const circle = (r: number, at: (c: number, s: number) => THREE.Vector3, n = 56) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return at(Math.cos(a) * r, Math.sin(a) * r);
    });

  /** One traced part: its outline and holes on the front and back faces, joined at the corners. */
  const outline = (part: Part, z: number) => {
    const rings = [part.outer, ...part.holes];
    const pts: THREE.Vector3[] = [];
    for (const ring of rings) {
      ring.forEach(([x, y], i) => {
        const [nx, ny] = ring[(i + 1) % ring.length];
        const [px, py] = ring[(i - 1 + ring.length) % ring.length];
        pts.push(new THREE.Vector3(x, y, z), new THREE.Vector3(nx, ny, z));
        pts.push(new THREE.Vector3(x, y, -z), new THREE.Vector3(nx, ny, -z));
        const a = Math.atan2(y - py, x - px);
        const b = Math.atan2(ny - y, nx - x);
        const turn = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)));
        if (turn > 0.5) pts.push(new THREE.Vector3(x, y, z), new THREE.Vector3(x, y, -z));
      });
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  };

  return {
    board(depth, bevel, arm, group) {
      const z = depth / 2 + bevel;
      add(outline(mark.r as Part, z), group);
      add(outline(mark.bar as Part, z), group);
      const tri = add(outline(mark.tri as Part, (depth * 0.8) / 2 + bevel * 0.8), group);
      tri.position.z = depth * 0.16;
      const armLines = add(outline(mark.arm as Part, z), arm);
      armLines.position.set(-mark.hinge.x, -mark.hinge.y, 0);

      /* the guides the mark is built on: its edges and baselines, run long,
         and the swing of the arm about its hinge */
      const far = 9;
      const v = (x: number) => [new THREE.Vector3(x, -far, 0), new THREE.Vector3(x, far, 0)];
      const h = (y: number) => [new THREE.Vector3(-far, y, 0), new THREE.Vector3(far, y, 0)];
      const guides = [v(-1.068), v(1.144), h(-1.498), h(0.268), h(0.329), h(0.677)].flat();
      const { x: hx, y: hy } = mark.hinge;
      const swing = (r: number) => {
        const n = 40;
        const p = (i: number) => {
          const a = -0.12 + (i / n) * 0.86;
          return new THREE.Vector3(hx + Math.cos(a) * r, hy + Math.sin(a) * r, 0);
        };
        for (let i = 0; i < n; i++) guides.push(p(i), p(i + 1));
      };
      swing(1.93);
      swing(2.2);
      add(new THREE.BufferGeometry().setFromPoints(guides), group, guide);
    },

    piece(kind, mesh) {
      const V = THREE.Vector3;
      if (kind === 'cube') {
        const h = 0.3; // the flat of each face: half the cube less its rounded corner
        const face = (at: (a: number, b: number) => THREE.Vector3) => [at(-h, -h), at(h, -h), at(h, h), at(-h, h)];
        const rings = [0.5, -0.5].flatMap((s) => [
          face((a, b) => new V(s, a, b)),
          face((a, b) => new V(a, s, b)),
          face((a, b) => new V(a, b, s)),
        ]);
        add(loops(rings), mesh);
      } else if (kind === 'sphere') {
        add(loops([circle(0.5, (c, s) => new V(c, 0, s)), circle(0.5, (c, s) => new V(c, s, 0))]), mesh);
      } else if (kind === 'capsule') {
        add(loops([0.36, -0.36].map((y) => circle(0.26, (c, s) => new V(c, y, s)))), mesh);
      } else if (kind === 'torus') {
        add(loops([0.15, -0.15].map((z) => circle(0.4, (c, s) => new V(c, s, z)))), mesh);
      } else {
        const z = 0.24;
        const tri = (s: number) => [new V(-0.38, 0.42, s), new V(0.4, 0, s), new V(-0.38, -0.42, s)];
        add(loops([tri(z), tri(-z)]), mesh);
      }
    },

    resize(w, h) {
      contour.uniforms.size.value.set(Math.max(1, w), Math.max(1, h));
    },

    render(renderer, scene, camera) {
      scene.overrideMaterial = contour;
      renderer.render(scene, camera);
      scene.overrideMaterial = fill;
      renderer.render(scene, camera);
      scene.overrideMaterial = null;
      camera.layers.set(LINES);
      renderer.render(scene, camera);
      camera.layers.set(0);
    },

    dispose() {
      geometries.forEach((g) => g.dispose());
      [line, guide, fill, contour].forEach((m) => m.dispose());
    },
  };
}
