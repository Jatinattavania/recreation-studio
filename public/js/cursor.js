// ── CURSOR ────────────────────────────────────────────────────────
const cursorOuter = document.getElementById('cursor-outer');
const cursorDot = document.getElementById('cursor-dot');
const cursorLabel = document.getElementById('cursor-label');
let mx = 0, my = 0, ox = 0, oy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top = my + 'px';
  cursorLabel.style.left = mx + 'px';
  cursorLabel.style.top = my + 'px';
});

function lerpCursor() {
  ox += (mx - ox) * 0.12;
  oy += (my - oy) * 0.12;
  cursorOuter.style.left = ox + 'px';
  cursorOuter.style.top = oy + 'px';
  requestAnimationFrame(lerpCursor);
}
lerpCursor();

document.querySelectorAll('[data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('cursor-hover');
    const lbl = el.dataset.cursor;
    cursorLabel.textContent = lbl.toUpperCase();
    cursorLabel.style.opacity = '1';
  });
  el.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-hover');
    cursorLabel.style.opacity = '0';
  });
});

