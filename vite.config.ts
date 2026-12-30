import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * `VITE_TARGET=artifact` makes the preview build for a claude.ai artifact:
 * relative asset paths, routing kept in the hash (see `src/lib/routes.ts`),
 * nothing sent anywhere. It builds into `dist-artifact` and skips the
 * post-build steps, which are for GitHub Pages only.
 */
const ARTIFACT = process.env.VITE_TARGET === 'artifact';

export default defineConfig(({ command }) => ({
  /*
   * The site deploys to GitHub Pages at jatinattavania.github.io/recreation-studio/,
   * so the build requests assets under that prefix. Dev stays at "/".
   * `src/main.tsx` hands this to the router as its basename, and `server.cjs`
   * mounts `dist` at the same prefix — change all three together or none.
   */
  base: ARTIFACT ? './' : command === 'build' ? '/recreation-studio/' : '/',
  plugins: [react()],
  /* the 3D runs in its own thread (src/three/worker.ts) */
  worker: { format: 'es' },
  build: {
    outDir: ARTIFACT ? 'dist-artifact' : 'dist',
    /* read by scripts/prerender.mjs, which then removes it */
    manifest: !ARTIFACT,
    /*
     * three.js is one ~600KB chunk (~150KB gzipped) the stage can't split
     * further. It is loaded after first paint, so it never blocks the page;
     * naming it keeps that visible in the build output.
     */
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('/node_modules/three/')) return 'three';
          if (id.includes('/node_modules/gsap/') || id.includes('/node_modules/lenis/')) return 'motion';
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
  },
}));
