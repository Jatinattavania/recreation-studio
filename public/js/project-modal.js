function openProject(index) {
  const p = projects[index];
  const modal = document.getElementById('project-modal');
  const box   = modal.querySelector('.modal-box');

  // ── Full case study mode ──────────────────────────────────────
  if (p.fullContent) {
    box.classList.add('full-cs');
    const body = modal.querySelector('.modal-body');
    // Use project-specific styles if available, fallback to global CS styles
    const styles = p.fullStyles || window._CS_STYLES || '';
    body.innerHTML = '<style id="cs-injected-styles"></style><div id="cs-full-wrap">' + p.fullContent + '</div>';
    document.getElementById('cs-injected-styles').textContent = styles;
    body.querySelectorAll('#cs-full-wrap .r').forEach(el => el.classList.add('show'));
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Scroll the modal-body (not box) to top for full case study
    setTimeout(() => { body.scrollTop = 0; }, 50);
    return;
  }

  // ── Standard summary mode ─────────────────────────────────────
  box.classList.remove('full-cs');
  const body = modal.querySelector('.modal-body');
  body.innerHTML = `
    <div class="modal-cat" id="modal-cat"></div>
    <div class="modal-title" id="modal-title"></div>
    <div class="modal-tags" id="modal-tags"></div>
    <div class="modal-cols">
      <div>
        <div class="modal-section-label">The Challenge</div>
        <div class="modal-text" id="modal-challenge"></div>
      </div>
      <div>
        <div class="modal-section-label">Our Solution</div>
        <div class="modal-text" id="modal-solution"></div>
      </div>
    </div>
    <div class="modal-results" id="modal-results"></div>
    <a href="/contact" class="modal-cta" onclick="closeModal()" data-cursor="click" id="modal-cta"></a>
  `;

  document.getElementById('modal-visual-bg').style.background = p.bg;
  document.getElementById('modal-cat').textContent = p.cat;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-tags').innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
  document.getElementById('modal-challenge').textContent = p.challenge;
  document.getElementById('modal-solution').textContent = p.solution;
  document.getElementById('modal-results').innerHTML = p.results.map(r =>
    `<div class="modal-result"><div class="modal-result-val" style="color:${r.color}">${r.val}</div><div class="modal-result-lbl">${r.lbl}</div></div>`
  ).join('');
  document.getElementById('modal-cta').textContent = p.cta;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('open');
  modal.querySelector('.modal-box').classList.remove('full-cs');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

