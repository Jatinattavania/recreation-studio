import {
  ExtrudeGeometry,
  MeshStandardMaterial,
  Shape,
  type BufferGeometry,
} from 'three';

/** A rounded rectangle, extruded and bevelled — a slab, not a plane. */
export function slabGeometry(w: number, h: number, radius = 0.1): BufferGeometry {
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

/**
 * The one material every stage object uses. Dark and highly metallic, so what
 * you see is almost entirely reflected environment and rim light rather than
 * surface colour — that's what keeps these reading as quiet objects instead of
 * coloured blobs. Slightly transparent so they sit into the page gradient.
 */
export function stageMetal() {
  return new MeshStandardMaterial({
    color: 0x2b2b32,
    roughness: 0.24,
    metalness: 0.95,
    transparent: true,
    opacity: 0.9,
  });
}
