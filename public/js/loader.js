// ── LOADER ────────────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.transition = 'opacity .6s ease';
    loader.style.opacity = '0';
    setTimeout(() => { loader.style.display = 'none'; revealAll(); }, 600);
  }, 2000);
});

