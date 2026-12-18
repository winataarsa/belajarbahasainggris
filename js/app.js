/* ==========================================================================
   js/app.js — Inisialisasi Utama, Router Halaman, Tema, Aksesibilitas & Chrome UI
   ========================================================================== */

(function () {
  'use strict';

  let currentView = 'dashboard';

  /**
   * Menerapkan tema terang/gelap dan skala ukuran huruf ke root HTML
   */
  function applyPreferences() {
    const state = window.App.storage.getState();
    const theme = state.profile.theme === 'dark' ? 'dark' : 'light';
    const fontSize = state.profile.fontSize || 'normal';

    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-font-size', fontSize);

    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';

    document.querySelectorAll('[data-font]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-font') === fontSize);
    });

    const accentSel = document.getElementById('global-accent-select');
    if (accentSel && state.profile.accent) {
      accentSel.value = state.profile.accent;
    }
  }

  /**
   * Memperbarui angka XP, streak, level, dan penghitung navigasi sidebar
   */
  function updateChromeUI() {
    const store = window.App.storage;
    const u = window.App.utils;
    const state = store.getState();
    const stats = store.getSkillStats();

    const streakEl = document.getElementById('header-streak');
    const xpEl = document.getElementById('header-xp');
    const lvlEl = document.getElementById('header-level-badge');

    if (streakEl) streakEl.textContent = String(state.streak || 0);
    if (xpEl) xpEl.textContent = String(state.xp || 0);
    if (lvlEl) lvlEl.textContent = u.getLevelShort(state.profile.level);

    const gMeta = document.getElementById('nav-meta-grammar');
    const lMeta = document.getElementById('nav-meta-listening');
    const wMeta = document.getElementById('nav-meta-writing');
    const sMeta = document.getElementById('nav-meta-speaking');

    if (gMeta) gMeta.textContent = `${stats.grammar.completed}/${stats.grammar.total}`;
    if (lMeta) lMeta.textContent = `${stats.listening.completed}/${stats.listening.total}`;
    if (wMeta) wMeta.textContent = `${stats.writing.completed}/${stats.writing.total}`;
    if (sMeta) sMeta.textContent = String(stats.speaking.completed);
  }

  /**
   * Menutup sidebar drawer pada tampilan mobile
   */
  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar-nav');
    const backdrop = document.getElementById('sidebar-backdrop');
    const toggleBtn = document.getElementById('btn-menu-toggle');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
  }

  /**
   * Berpindah antar halaman modul aplikasi dengan pembersihan audio/timer aman
   */
  function navigate(viewName, params) {
    const prevMod = window.App.modules[currentView];
    if (prevMod && typeof prevMod.cleanup === 'function') {
      prevMod.cleanup();
    }
    window.App.speech.stopSpeaking();
    window.App.speech.stopRecognition();

    const targetView = window.App.modules[viewName] ? viewName : 'dashboard';
    currentView = targetView;

    // Perbarui status tombol aktif pada sidebar dan navigasi bawah mobile
    document.querySelectorAll('[data-nav]').forEach((el) => {
      const isMatch = el.getAttribute('data-nav') === targetView;
      el.classList.toggle('active', isMatch);
      if (el.tagName === 'BUTTON') {
        el.setAttribute('aria-current', isMatch ? 'page' : 'false');
      }
    });

    closeMobileSidebar();

    const root = document.getElementById('view-root');
    if (root) {
      window.App.modules[targetView].render(root, params);
    }

    // Gulir ke atas dan kembalikan fokus untuk aksesibilitas keyboard
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateChromeUI();
  }

  /**
   * Inisialisasi seluruh listener global saat halaman selesai dimuat
   */
  function init() {
    window.App.storage.load();
    applyPreferences();
    updateChromeUI();

    // Navigasi klik sidebar, brand, & bottom nav
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.getAttribute('data-nav'));
      });
    });

    // Tombol toggle tema terang/gelap
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = window.App.storage.getState().profile.theme;
        const next = cur === 'dark' ? 'light' : 'dark';
        window.App.storage.updateProfile({ theme: next });
        applyPreferences();
        window.App.utils.showToast(`Mode ${next === 'dark' ? 'Gelap' : 'Terang'} diaktifkan.`, 'info');
      });
    }

    // Tombol kontrol ukuran huruf (A- / A / A+)
    document.querySelectorAll('[data-font]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sz = btn.getAttribute('data-font');
        window.App.storage.updateProfile({ fontSize: sz });
        applyPreferences();
      });
    });

    // Pemilih aksen audio global (US / UK)
    const accentSel = document.getElementById('global-accent-select');
    if (accentSel) {
      accentSel.addEventListener('change', (e) => {
        window.App.storage.updateProfile({ accent: e.target.value });
        window.App.utils.showToast(
          `Aksen audio default diubah ke ${e.target.value === 'en-GB' ? 'Inggris (UK)' : 'Amerika (US)'}.`,
          'info'
        );
      });
    }

    // Menu mobile drawer
    const menuBtn = document.getElementById('btn-menu-toggle');
    const sidebar = document.getElementById('sidebar-nav');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (menuBtn && sidebar && backdrop) {
      menuBtn.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('open');
        backdrop.hidden = !isOpen;
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
      backdrop.addEventListener('click', closeMobileSidebar);
    }

    // Penutupan Modal Global (tombol X, klik luar, tombol Escape)
    const modalClose = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('modal-overlay');
    if (modalClose) modalClose.addEventListener('click', window.App.utils.closeModal);
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) window.App.utils.closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        window.App.utils.closeModal();
        closeMobileSidebar();
      }
    });

    // Render halaman awal (Dashboard)
    navigate('dashboard');
  }

  window.App.navigate = navigate;
  window.App.updateChromeUI = updateChromeUI;

  document.addEventListener('DOMContentLoaded', init);
})();
