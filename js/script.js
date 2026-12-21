// Scroll progress bar
const progress = document.getElementById('scrollProgress');
const hero = document.querySelector('.hero');
const scrollHint = document.querySelector('.hero__scroll');
const parallaxEls = document.querySelectorAll('[data-parallax]');

function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = pct + '%';

  if (scrollHint) scrollHint.style.opacity = window.scrollY > 80 ? '0' : '1';

  parallaxEls.forEach((el) => {
    const speed = parseFloat(el.dataset.parallax) || 0.2;
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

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
