/* ============================================
   INNER EARTH — Theme Toggle (Dark/Light)
   ============================================ */

const Theme = {
  STORAGE_KEY: 'inner-earth-theme',
  DARK: 'dark',
  LIGHT: 'light',

  init() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? this.DARK : this.DARK); // Default dark
    this.apply(theme);
    this.bindToggle();
  },

  apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
    this.updateIcon(theme);
  },

  toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === this.DARK ? this.LIGHT : this.DARK;
    this.apply(next);
  },

  updateIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme === this.DARK ? '☀️' : '🌙';
      btn.setAttribute('aria-label', theme === this.DARK ? 'Switch to light mode' : 'Switch to dark mode');
    }
  },

  bindToggle() {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => this.toggle());
    }
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => Theme.init());