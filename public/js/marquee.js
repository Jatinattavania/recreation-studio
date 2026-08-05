// ── MARQUEE ───────────────────────────────────────────────────────
const items = ['Branding','Design','Web Development','UI/UX','Motion Graphics','Packaging','Social Media','Brand Strategy','Typography','Visual Identity'];
const track = document.getElementById('marqueeTrack');
const html = items.map(i => `<div class="marquee-item">${i}</div>`).join('');
track.innerHTML = html + html;

