/* ============================================================
   engine.js — Stage 1B Profile Card
   - Live millisecond timestamp (updates every second)
   - Dark/light mode toggle with localStorage persistence
   ============================================================ */

(function () {
  'use strict';

  /* ── 1. Live timestamp ─────────────────────────────────── */
  const timeEl = document.querySelector('[data-testid="test-user-time"]');

  function updateTime() {
    if (timeEl) {
      timeEl.textContent = Date.now();
    }
  }

  // Render immediately, then refresh every second
  updateTime();
  setInterval(updateTime, 1000);


  /* ── 2. Dark mode toggle ───────────────────────────────── */
  const STORAGE_KEY = 'profile-card-theme';
  const toggleBtn   = document.getElementById('theme-toggle');
  const iconEl      = toggleBtn ? toggleBtn.querySelector('.toggle-icon') : null;

  /**
   * Apply a theme ('dark' | 'light') to <body> and update
   * the toggle button's accessible label + icon.
   */
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('dark');
      if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to light mode');
      if (iconEl)    iconEl.textContent = '☀️';
    } else {
      document.body.classList.remove('dark');
      if (toggleBtn) toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
      if (iconEl)    iconEl.textContent = '🌙';
    }
  }

  /**
   * Determine initial theme:
   *   1. Stored preference in localStorage
   *   2. OS-level prefers-color-scheme
   *   3. Default to 'light'
   */
  function getInitialTheme() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'dark' || stored === 'light') return stored;
    } catch (_) { /* private browsing — ignore */ }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  // Boot with correct theme (no flash)
  applyTheme(getInitialTheme());

  // Toggle on click
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const isDark  = document.body.classList.contains('dark');
      const newTheme = isDark ? 'light' : 'dark';
      applyTheme(newTheme);
      try {
        localStorage.setItem(STORAGE_KEY, newTheme);
      } catch (_) { /* private browsing — ignore */ }
    });
  }

  // Sync if OS preference changes while the tab is open
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      // Only follow OS if the user hasn't set an explicit preference
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      } catch (_) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

})();
