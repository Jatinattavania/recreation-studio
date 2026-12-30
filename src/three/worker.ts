import type { FromScene, ToScene } from './protocol';
import { createScene, type HostedScene } from './scene';

/*
 * The 3D's own thread. It is handed the canvas, builds the scene and draws it;
 * the page only sends short notes about the scroll, the pointer and clicks.
 */
let scene: HostedScene | null = null;
const say = (m: FromScene) => (self as unknown as Worker).postMessage(m);

self.onmessage = ({ data: m }: MessageEvent<ToScene>) => {
  switch (m.do) {
    case 'init':
      try {
        scene = createScene({ ...m.options, onReady: () => say('ready') });
      } catch {
        say('failed');
      }
      return;
    case 'resize':
      return scene?.resize(m.width, m.height, m.dpr);
    case 'active':
      return scene?.setActive(m.on);
    case 'progress':
      return scene?.setProgress(m.p);
    case 'pointer':
      return scene?.setPointer(m.x, m.y, m.inside);
    case 'split':
      return scene?.setSplit(m.x);
    case 'clap':
      return scene?.clap(m.delay);
    case 'burst':
      return scene?.burst();
    case 'intro':
      return scene?.intro();
    case 'dispose':
      scene?.dispose();
      scene = null;
      self.close();
  }
};
