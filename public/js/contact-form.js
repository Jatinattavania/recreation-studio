// ── FORM SUBMIT ───────────────────────────────────────────────────
function handleSubmit(btn) {
  btn.textContent = '✓ Brief Sent! We\'ll be in touch within 24 hours.';
  btn.style.background = '#4caf50';
  btn.style.color = '#fff';
  btn.disabled = true;
}

