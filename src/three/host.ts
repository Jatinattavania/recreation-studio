import type { FromScene, ToScene } from './protocol';
import type { HostedScene, SceneOptions } from './scene';

type Options = Omit<SceneOptions, 'canvas' | 'onReady'>;
type Handlers = {
  /** The scene can take orders. */
  onScene: (s: HostedScene) => void;
  /** Its first frame is on the canvas. */
  onReady: () => void;
  /** This browser can't draw it at all. */
  onFail: () => void;
};

const CAN_HAND_OVER =
  typeof window !== 'undefined' &&
  typeof Worker !== 'undefined' &&
  typeof OffscreenCanvas !== 'undefined' &&
  'transferControlToOffscreen' in HTMLCanvasElement.prototype;

/* a canvas can be handed over only once, so each attempt gets a new one */
function addCanvas(box: HTMLElement) {
  const c = document.createElement('canvas');
  box.append(c);
  return c;
}

/**
 * Starts the 3D in `box`: in a worker where the browser allows it, on the page
 * otherwise. Returns a function that takes it all away again.
 */
export function hostScene(box: HTMLElement, options: Options, on: Handlers): () => void {
  let stop = () => {};
  let gone = false;

  const onPage = () => {
    const canvas = addCanvas(box);
    let scene: HostedScene | null = null;
    stop = () => {
      scene?.dispose();
      canvas.remove();
    };
    import('./scene')
      .then(({ createScene }) => {
        if (gone) return;
        scene = createScene({ ...options, canvas, onReady: () => !gone && on.onReady() });
        on.onScene(scene);
      })
      .catch(() => {
        if (gone) return;
        canvas.remove();
        on.onFail();
      });
  };

  const inWorker = () => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module', name: 'studio-3d' });
    const canvas = addCanvas(box);
    const send = (m: ToScene, move?: Transferable[]) => worker.postMessage(m, move ?? []);
    let up = false;
    const fallBack = () => {
      if (gone || up) return;
      worker.terminate();
      canvas.remove();
      onPage();
    };
    worker.onerror = fallBack;
    worker.onmessage = ({ data }: MessageEvent<FromScene>) => {
      if (gone) return;
      if (data === 'failed') return fallBack();
      up = true;
      on.onReady();
    };
    const off = canvas.transferControlToOffscreen();
    send({ do: 'init', options: { ...options, canvas: off } }, [off]);
    stop = () => {
      send({ do: 'dispose' });
      canvas.remove();
    };
    on.onScene({
      resize: (width, height, dpr) => send({ do: 'resize', width, height, dpr }),
      setActive: (a) => send({ do: 'active', on: a }),
      setProgress: (p) => send({ do: 'progress', p }),
      setPointer: (x, y, inside) => send({ do: 'pointer', x, y, inside }),
      setSplit: (x) => send({ do: 'split', x }),
      clap: (delay = 0) => send({ do: 'clap', delay }),
      burst: () => send({ do: 'burst' }),
      intro: () => send({ do: 'intro' }),
      dispose: () => {},
    });
  };

  if (CAN_HAND_OVER) {
    try {
      inWorker();
    } catch {
      box.querySelector('canvas')?.remove();
      onPage();
    }
  } else onPage();

  return () => {
    gone = true;
    stop();
  };
}
