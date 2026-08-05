// ── SCROLL REVEAL ─────────────────────────────────────────────────
function revealAll() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}


// kick off reveal immediately for above-the-fold content
setTimeout(revealAll, 100);
