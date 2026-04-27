/* ============================================
   INNER EARTH — Navbar (Active State, Mobile)
   ============================================ */

const Navbar = {
  init() {
    this.setActiveLink();
    this.bindMobileToggle();
    this.bindSearchToggle();
  },

  setActiveLink() {
    const currentPage = Utils.getCurrentPage();
    const links = document.querySelectorAll('.navbar-links a');
    
    links.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      const linkPage = href.replace('.html', '').replace('./', '') || 'index';
      
      if (currentPage === linkPage || 
          (currentPage === 'index' && linkPage === 'index') ||
          (currentPage === '' && linkPage === 'index')) {
        link.classList.add('active');
      }
    });
  },

  bindMobileToggle() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.navbar-links');
    
    if (toggle && navLinks) {
      toggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
        const isOpen = navLinks.classList.contains('mobile-open');
        toggle.innerHTML = isOpen ? '✕' : '☰';
        toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      });

      // Close mobile menu when clicking a link
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('mobile-open');
          toggle.innerHTML = '☰';
        });
      });
    }
  },

  bindSearchToggle() {
    const searchBtn = document.getElementById('search-toggle');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    if (searchBtn && searchOverlay) {
      searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        if (searchInput) searchInput.focus();
      });

      if (searchClose) {
        searchClose.addEventListener('click', () => {
          searchOverlay.classList.remove('active');
        });
      }

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
          searchOverlay.classList.remove('active');
        }
      });

      // Close on overlay click
      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
          searchOverlay.classList.remove('active');
        }
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => Navbar.init());