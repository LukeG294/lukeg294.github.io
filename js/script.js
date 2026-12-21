// Scroll progress bar
const progress = document.getElementById('scrollProgress');
const hero = document.querySelector('.hero');
const scrollHint = document.querySelector('.hero__scroll');
const parallaxEls = document.querySelectorAll('[data-parallax]');
const enableParallax = window.matchMedia('(min-width: 761px)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let ticking = false;

function updateScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const scrollY = window.scrollY;
  const pct = max > 0 ? (scrollY / max) * 100 : 0;
  if (progress) progress.style.width = pct + '%';

  if (scrollHint) scrollHint.style.opacity = scrollY > 80 ? '0' : '1';

  if (enableParallax) {
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
    });
  }
  ticking = false;
}

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(updateScroll);
    ticking = true;
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
updateScroll();

// Reveal-on-scroll with stagger
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = parseInt(entry.target.dataset.index || '0', 10);
      entry.target.style.transitionDelay = `${Math.min(idx, 4) * 90}ms`;
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach((el) => io.observe(el));
