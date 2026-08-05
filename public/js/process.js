// ── PROCESS HOVER ─────────────────────────────────────────────────
document.querySelectorAll('.process-step').forEach(step => {
  step.addEventListener('mouseenter', () => {
    step.querySelector('.step-line').style.width = '100%';
  });
  step.addEventListener('mouseleave', () => {
    step.querySelector('.step-line').style.width = '0';
  });
});
