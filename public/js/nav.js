// ── NAV SCROLL ────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU ───────────────────────────────────────────────────
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const cta = document.querySelector('.nav-cta');
  if (!links) return;
  const vis = links.style.display === 'flex';
  links.style.cssText = vis ? '' : 'display:flex;flex-direction:column;position:fixed;top:60px;left:0;right:0;background:rgba(13,13,13,.97);padding:24px 28px;gap:20px;z-index:499;border-bottom:1px solid rgba(255,255,255,.08)';
}

