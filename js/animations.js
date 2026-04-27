/* ============================================
   INNER EARTH — Animations (Parallax, Scroll)
   ============================================ */

const Animations = {
  init() {
    this.setupScrollAnimations();
    this.setupParallax();
    this.generateStarfield();
  },

  // ── Intersection Observer for fade-in animations ──
  setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — allows re-triggering if needed
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all animated elements
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
      observer.observe(el);
    });
  },

  // ── Parallax on scroll ──
  setupParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-layer');
    if (parallaxElements.length === 0) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.pageYOffset;
          parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed) || 0.3;
            el.style.transform = `translateY(${scrollY * speed}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  },

  // ── Generate starfield for hero sections ──
  generateStarfield() {
    const containers = document.querySelectorAll('.starfield');
    containers.forEach(container => {
      const count = 80;
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star' + (Math.random() > 0.85 ? ' large' : '');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
        star.style.setProperty('--delay', (Math.random() * 3) + 's');
        fragment.appendChild(star);
      }

      container.appendChild(fragment);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => Animations.init());