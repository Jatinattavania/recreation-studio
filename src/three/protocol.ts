import type { SceneOptions } from './scene';

/** What the page sends to the scene's worker. */
export type ToScene =
  | { do: 'init'; options: Omit<SceneOptions, 'canvas' | 'onReady'> & { canvas: OffscreenCanvas } }
  | { do: 'resize'; width: number; height: number; dpr: number }
  | { do: 'active'; on: boolean }
  | { do: 'progress'; p: number }
  | { do: 'pointer'; x: number; y: number; inside: boolean }
  | { do: 'split'; x: number }
  | { do: 'clap'; delay: number }
  | { do: 'burst' }
  | { do: 'intro' }
  | { do: 'dispose' };

/** What the worker answers: the first frame is drawn, or there is no 3D here. */
export type FromScene = 'ready' | 'failed';
