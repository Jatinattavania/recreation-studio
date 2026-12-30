import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** The two materials three.js uses to soften the room; it keeps them private. */
type Inside = {
  _setSize?: (size: number) => void;
  _allocateTargets?: () => THREE.WebGLRenderTarget;
  _blurMaterial?: THREE.Material | null;
  _ggxMaterial?: THREE.Material | null;
};

const SIZE = 256;

/**
 * The room the pieces reflect. Its softening shaders take the graphics chip
 * most of a second to build, and three.js asks for them and uses them in the
 * same breath, which freezes the whole browser window meanwhile. So they are
 * ordered first and built in the background; by the time the room is drawn
 * they are ready. If a later three.js names its parts differently, this only
 * loses the head start.
 */
export async function softRoom(renderer: THREE.WebGLRenderer, alive: () => boolean) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const inside = pmrem as unknown as Inside;
  const orders = new THREE.Scene();
  /* a shader is only reused for the same kind of shape: three.js softens the
     room on planes without normals, and paints its backdrop on a box with them */
  const plane = new THREE.PlaneGeometry().deleteAttribute('normal');
  const box = new THREE.BoxGeometry();
  const backdrop = new THREE.MeshBasicMaterial({ side: THREE.BackSide, depthTest: false, depthWrite: false });
  let target: THREE.WebGLRenderTarget | null = null;

  try {
    inside._setSize?.(SIZE);
    target = inside._allocateTargets?.() ?? null;
    if (target) {
      [inside._blurMaterial, inside._ggxMaterial].forEach((m) => m && orders.add(new THREE.Mesh(plane, m)));
      orders.add(new THREE.Mesh(box, backdrop));
      const camera = new THREE.PerspectiveCamera(90, 1, 0.1, 100);
      renderer.setRenderTarget(target);
      const ready = Promise.all([renderer.compileAsync(orders, camera), renderer.compileAsync(room, camera)]);
      renderer.setRenderTarget(null);
      await ready;
    }
  } catch {
    renderer.setRenderTarget(null);
  }

  const env = alive() ? pmrem.fromScene(room, 0.04, 0.1, 100, { size: SIZE }).texture : null;
  target?.dispose();
  backdrop.dispose();
  plane.dispose();
  box.dispose();
  room.dispose();
  pmrem.dispose();
  return env;
}
