const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const distDir = path.join(__dirname, 'dist');

/*
 * Must match `base` in vite.config.ts — the built index.html asks for its assets
 * under this prefix, so serving dist at "/" would 404 every script and stylesheet.
 */
const BASE = '/recreation-studio';

app.use(BASE, express.static(distDir));

app.get('/', (req, res) => res.redirect(`${BASE}/`));

app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`ReCreation Studio server running at http://localhost:${PORT}${BASE}/`);
});
