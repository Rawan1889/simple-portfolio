// Mobile menu
const menu = document.getElementById('mobileMenu');
const openBtn = document.getElementById('hamburger');
const closeBtn = document.getElementById('menuClose');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', open ? 'false' : 'true');
  openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}
openBtn.addEventListener('click', () => setMenu(true));
closeBtn.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Reveal on scroll
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Torchlight mosaic — cursor is a small lantern that reveals colour over the studio grid
const torch = document.getElementById('torch');

if (!reduce) {
  let px = 0.5, py = 0.42;          // current (eased) position, as fractions
  let gx = 0.5, gy = 0.42;          // goal position
  let r = 0, gr = 0;                // current / goal radius (px)
  let touched = false;
  let t0 = performance.now();

  // Tight spotlight — smaller than the previous scene mode
  const maxR = () => Math.min(torch.clientWidth, torch.clientHeight) * 0.16;

  torch.addEventListener('pointermove', (e) => {
    const b = torch.getBoundingClientRect();
    gx = (e.clientX - b.left) / b.width;
    gy = (e.clientY - b.top) / b.height;
    gr = maxR();
    if (!touched) { touched = true; torch.classList.add('is-touched'); }
  });
  torch.addEventListener('pointerleave', () => { gr = 0; });
  torch.addEventListener('focus', () => { gx = 0.5; gy = 0.45; gr = maxR(); });
  torch.addEventListener('blur', () => { gr = 0; });

  (function loop(now) {
    // idle: the lantern wanders the mosaic on its own until first touch
    if (!touched) {
      const t = (now - t0) / 1000;
      gx = 0.5 + Math.sin(t * 0.35) * 0.32;
      gy = 0.45 + Math.cos(t * 0.27) * 0.22;
      gr = maxR() * 0.85;
    }
    px += (gx - px) * 0.09;
    py += (gy - py) * 0.09;
    r  += (gr - r) * 0.08;
    torch.style.setProperty('--tx', (px * 100).toFixed(2) + '%');
    torch.style.setProperty('--ty', (py * 100).toFixed(2) + '%');
    torch.style.setProperty('--tr', r.toFixed(1) + 'px');
    requestAnimationFrame(loop);
  })(t0);
}

// Articles use CSS-only hover-reveal — no JS needed.

// Architecture strips — prev/next scroll by one frame
document.querySelectorAll('[data-strip-prev], [data-strip-next]').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.stripPrev || btn.dataset.stripNext;
    const strip = document.querySelector(`[data-strip="${key}"]`);
    if (!strip) return;
    const slide = strip.querySelector('.strip-slide');
    const step = (slide?.getBoundingClientRect().width || 400) + 12;
    strip.scrollBy({ left: btn.dataset.stripNext ? step : -step, behavior: 'smooth' });
  });
});
