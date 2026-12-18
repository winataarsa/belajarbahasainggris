/* ==========================================================================
   js/core/utils.js — Fungsi Utilitas Umum, Perbandingan Teks, Toast, & Modal
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Mengamankan string HTML untuk mencegah XSS saat merender input pengguna
   */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Normalisasi teks bahasa Inggris (huruf kecil, hapus tanda baca kecuali apostrof di dalam kata)
   */
  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9'\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Memecah teks menjadi daftar kata bersih
   */
  function tokenizeWords(text) {
    const clean = normalizeText(text);
    return clean ? clean.split(' ') : [];
  }

  /**
   * Jarak Levenshtein untuk mengukur kemiripan dua kata
   */
  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  /**
   * Membandingkan kalimat target dengan jawaban pengguna (Dictation & Speaking)
   * Menggunakan algoritma LCS (Longest Common Subsequence) tingkat kata
   * Mengembalikan skor kemiripan (0-100) serta daftar token berstatus: ok, wrong, miss
   */
  function compareSentences(targetText, userText) {
    const targetRaw = String(targetText || '').trim().split(/\s+/).filter(Boolean);
    const targetWords = tokenizeWords(targetText);
    const userWords = tokenizeWords(userText);

    if (targetWords.length === 0) {
      return { score: 0, tokens: [], matchedCount: 0, totalTarget: 0 };
    }
    if (userWords.length === 0) {
      return {
        score: 0,
        tokens: targetRaw.map((w) => ({ word: w, status: 'miss' })),
        matchedCount: 0,
        totalTarget: targetWords.length
      };
    }

    // Tabel LCS antara targetWords dan userWords
    const m = targetWords.length;
    const n = userWords.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (targetWords[i] === userWords[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    // Rekonstruksi diff
    const tokens = [];
    let i = 0;
    let j = 0;
    let exactMatches = 0;
    let fuzzyBonus = 0;

    while (i < m && j < n) {
      if (targetWords[i] === userWords[j]) {
        tokens.push({ word: targetRaw[i] || targetWords[i], status: 'ok' });
        exactMatches++;
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        // Cek apakah ini salah eja tipis terhadap userWords[j] jika panjang mirip
        const dist = levenshtein(targetWords[i], userWords[j]);
        const maxLen = Math.max(targetWords[i].length, userWords[j].length);
        if (maxLen >= 4 && dist <= 1 && dp[i + 1][j + 1] === dp[i + 1][j]) {
          tokens.push({
            word: userWords[j],
            expected: targetRaw[i] || targetWords[i],
            status: 'wrong'
          });
          fuzzyBonus += 0.45;
          i++;
          j++;
        } else {
          tokens.push({ word: targetRaw[i] || targetWords[i], status: 'miss' });
          i++;
        }
      } else {
        tokens.push({ word: userWords[j], status: 'wrong' });
        j++;
      }
    }

    while (i < m) {
      tokens.push({ word: targetRaw[i] || targetWords[i], status: 'miss' });
      i++;
    }
    while (j < n) {
      tokens.push({ word: userWords[j], status: 'wrong' });
      j++;
    }

    // Penalti ringan jika pengguna menambahkan banyak kata ekstra
    const extraWords = Math.max(0, userWords.length - targetWords.length);
    const rawRatio = (exactMatches + fuzzyBonus) / (targetWords.length + extraWords * 0.5);
    const score = Math.max(0, Math.min(100, Math.round(rawRatio * 100)));

    return {
      score: score,
      tokens: tokens,
      matchedCount: exactMatches,
      totalTarget: targetWords.length
    };
  }

  /**
   * Merender hasil diff kata ke HTML yang ramah dibaca
   */
  function renderDiffHtml(tokens) {
    if (!tokens || tokens.length === 0) return '';
    return (
      '<div class="diff-box" aria-label="Hasil perbandingan kata">' +
      tokens
        .map((t) => {
          if (t.status === 'ok') {
            return `<span class="diff-word diff-ok" title="Tepat">${escapeHtml(t.word)}</span>`;
          }
          if (t.status === 'miss') {
            return `<span class="diff-word diff-miss" title="Terlewat / kurang tepat">${escapeHtml(t.word)}</span>`;
          }
          const hint = t.expected ? ` (seharusnya: ${escapeHtml(t.expected)})` : ' (kata ekstra/salah)';
          return `<span class="diff-word diff-wrong" title="${hint}">${escapeHtml(t.word)}</span>`;
        })
        .join('') +
      '</div>'
    );
  }

  /**
   * Mengacak salinan array (Fisher-Yates)
   */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Mendapatkan tanggal lokal format YYYY-MM-DD
   */
  function getTodayKey(offsetDays) {
    const d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  /**
   * Format tanggal ramah Bahasa Indonesia
   */
  function formatDateID(isoString) {
    if (!isoString) return '-';
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm}`;
  }

  /**
   * Sapaan sesuai jam lokal
   */
  function getGreetingID() {
    const h = new Date().getHours();
    if (h >= 4 && h < 11) return 'Selamat Pagi';
    if (h >= 11 && h < 15) return 'Selamat Siang';
    if (h >= 15 && h < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  }

  /**
   * Label & kelas badge untuk tiap level
   */
  function getLevelLabel(level) {
    if (level === 'A1') return 'Pemula (A1–A2)';
    if (level === 'B1') return 'Menengah (B1–B2)';
    if (level === 'C1') return 'Mahir (C1)';
    return 'Semua Level';
  }

  function getLevelShort(level) {
    if (level === 'A1') return 'A1–A2';
    if (level === 'B1') return 'B1–B2';
    if (level === 'C1') return 'C1';
    return level || 'A1–A2';
  }

  function getLevelBadgeClass(level) {
    if (level === 'A1') return 'badge-a1';
    if (level === 'B1') return 'badge-b1';
    if (level === 'C1') return 'badge-c1';
    return 'badge-neutral';
  }

  /**
   * Menampilkan notifikasi Toast ringan
   */
  function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type ? 'toast-' + type : '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.3s ease';
      setTimeout(() => el.remove(), 320);
    }, 3400);
  }

  /**
   * Modal Global dengan manajemen fokus untuk aksesibilitas
   */
  let lastFocusedEl = null;

  function openModal(options) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    const footerEl = document.getElementById('modal-footer');
    if (!overlay || !titleEl || !bodyEl || !footerEl) return;

    lastFocusedEl = document.activeElement;
    titleEl.textContent = options.title || 'Informasi';
    bodyEl.innerHTML = options.bodyHtml || '';
    footerEl.innerHTML = '';

    const buttons = options.buttons || [{ label: 'Tutup', className: 'btn-primary', onClick: closeModal }];
    buttons.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ' + (b.className || 'btn-secondary');
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        if (typeof b.onClick === 'function') b.onClick();
        if (b.closeOnClick !== false) closeModal();
      });
      footerEl.appendChild(btn);
    });

    overlay.hidden = false;
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  /**
   * Memicu unduhan berkas teks (JSON / CSV / TXT)
   */
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  // Ekspos ke namespace global App.utils
  window.App.utils = {
    escapeHtml,
    normalizeText,
    tokenizeWords,
    levenshtein,
    compareSentences,
    renderDiffHtml,
    shuffleArray,
    getTodayKey,
    formatDateID,
    getGreetingID,
    getLevelLabel,
    getLevelShort,
    getLevelBadgeClass,
    showToast,
    openModal,
    closeModal,
    downloadFile
  };
})();
