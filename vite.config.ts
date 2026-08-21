import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  /*
   * The site deploys to GitHub Pages at jatinattavania.github.io/recreation-studio/,
   * so the build has to request assets under that prefix rather than the domain
   * root. Dev stays at "/" so `npm run dev` keeps serving http://localhost:5173/.
   *
   * `src/main.tsx` passes this through to the router as its basename via
   * import.meta.env.BASE_URL, and `server.js` mounts `dist` at the same prefix —
   * change all three together or none.
   */
  base: command === 'build' ? '/recreation-studio/' : '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
  server: {
    port: 5173,
  },
}));
