/**
 * Resolves once the home page's 3D has drawn its first frame (or given up),
 * so the intro can wait for it. Pages without 3D resolve it straight away.
 */
let resolve: () => void = () => {};

export const sceneReady = new Promise<void>((r) => {
  resolve = r;
});

export function markSceneReady() {
  resolve();
}
