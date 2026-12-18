/* ==========================================================================
   js/modules/writing.js — Modul Writing Lengkap (30 Tugas Terbimbing)
   Editor + penghitung kata + timer, pemeriksa otomatis (kata, kapitalisasi,
   tanda baca, kata hubung, tips), rubrik mandiri (4 kriteria), & riwayat edit ulang
   ========================================================================== */

(function () {
  'use strict';

  // Daftar kata hubung (linking words) yang dideteksi pemeriksa otomatis
  const CONNECTORS = [
    'first', 'firstly', 'second', 'secondly', 'third', 'next', 'then', 'after that', 'finally',
    'and', 'but', 'or', 'so', 'because', 'since', 'although', 'even though', 'though', 'while',
    'whereas', 'unless', 'however', 'therefore', 'moreover', 'furthermore', 'in addition', 'besides',
    'for example', 'for instance', 'nevertheless', 'consequently', 'on the other hand', 'in conclusion',
    'to sum up', 'overall', 'ultimately', 'meanwhile', 'fortunately', 'unfortunately', 'despite'
  ];

  // 4 Kriteria Rubrik Penilaian Mandiri
  const RUBRIC_CRITERIA = [
    {
      key: 'content',
      label: '1. Isi & Relevansi (Content)',
      desc: 'Apakah tulisan menjawab topik/petunjuk secara lengkap, jelas, dan memuat ide atau contoh pendukung?'
    },
    {
      key: 'organization',
      label: '2. Organisasi & Alur (Organization)',
      desc: 'Apakah struktur (pembuka, isi, penutup) runtut dan menggunakan kata hubung dengan alami?'
    },
    {
      key: 'grammar',
      label: '3. Tata Bahasa & Tanda Baca (Grammar)',
      desc: 'Apakah tenses, subjek-predikat, huruf kapital, dan tanda titik/koma sudah akurat?'
    },
    {
      key: 'vocabulary',
      label: '4. Kosakata & Variasi Kata (Vocabulary)',
      desc: 'Apakah pilihan kata tepat sesuai konteks dan tidak terlalu berulang?'
    }
  ];

  const ui = {
    viewTab: 'tasks', // 'tasks' | 'history'
    levelFilter: 'ALL',
    catFilter: 'ALL',
    selectedTaskId: null,
    editingSubmissionId: null,
    draftText: '',
    showSample: false,
    analysis: null,
    rubric: { content: 3, organization: 3, grammar: 3, vocabulary: 3 },
    // Timer
    timerSeconds: 0,
    timerRunning: false,
    timerInterval: null
  };

  function stopTimer() {
    if (ui.timerInterval) {
      clearInterval(ui.timerInterval);
      ui.timerInterval = null;
    }
    ui.timerRunning = false;
  }

  function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function countWords(text) {
    const clean = String(text || '').trim();
    if (!clean) return 0;
    return clean.split(/\s+/).filter(Boolean).length;
  }

  /**
   * Pemeriksa Tulisan Otomatis: jumlah kata, kapitalisasi, tanda baca, kata hubung, & tips
   */
  function analyzeWriting(text, task) {
    const trimmed = String(text || '').trim();
    const words = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const sentences = trimmed ? trimmed.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0) : [];
    const lower = trimmed.toLowerCase();

    // 1. Cek jumlah kata
    const wordOk = wordCount >= task.minWords;

    // 2. Cek kapitalisasi
    const capIssues = [];
    if (trimmed && /^[a-z]/.test(trimmed)) {
      capIssues.push('Huruf pertama teks sebaiknya diawali huruf kapital.');
    }
    const lowerStartSentences = sentences.filter((s) => /^[a-z]/.test(s.trim())).length;
    if (lowerStartSentences > 0) {
      capIssues.push(`Ditemukan ${lowerStartSentences} kalimat yang belum diawali huruf kapital.`);
    }
    const lowerPronounI = (trimmed.match(/(?:^|\s)i(?:\s|'m|'ve|'ll|'d|[.,!?])/g) || []).length;
    if (lowerPronounI > 0) {
      capIssues.push(`Kata ganti "I" (saya) harus selalu huruf kapital (ditemukan ${lowerPronounI} huruf kecil "i").`);
    }

    // 3. Cek tanda baca
    const punctIssues = [];
    if (trimmed && !/[.!?"]$/.test(trimmed)) {
      punctIssues.push('Akhir tulisan belum ditutup tanda baca (titik ".", tanya "?", atau seru "!").');
    }
    if (/[.,!?][A-Za-z]/.test(trimmed)) {
      punctIssues.push('Tambahkan satu spasi setelah tanda baca titik atau koma.');
    }
    if (/[!?]{3,}|\.{4,}/.test(trimmed)) {
      punctIssues.push('Hindari penggunaan tanda baca berulang berlebihan (misalnya "!!!" atau "....").');
    }

    // 4. Deteksi kata hubung (connectors) yang dipakai
    const foundConnectors = CONNECTORS.filter((conn) => {
      const escaped = conn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`\\b${escaped}\\b`, 'i');
      return regex.test(lower);
    });

    // 5. Keragaman kosakata
    const cleanTokens = words.map((w) => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean);
    const uniqueCount = new Set(cleanTokens).size;
    const diversityPct = cleanTokens.length ? Math.round((uniqueCount / cleanTokens.length) * 100) : 0;
    const avgWordsPerSentence = sentences.length ? Math.round(wordCount / sentences.length) : wordCount;

    // Hitung skor otomatis (0 - 100)
    let score = 0;
    // Poin jumlah kata (maks 35)
    score += Math.min(35, Math.round((wordCount / Math.max(1, task.minWords)) * 35));
    // Poin kapitalisasi (maks 20)
    score += Math.max(0, 20 - capIssues.length * 8);
    // Poin tanda baca (maks 20)
    score += Math.max(0, 20 - punctIssues.length * 8);
    // Poin kata hubung (maks 15)
    score += Math.min(15, foundConnectors.length * 4);
    // Poin keragaman kosakata (maks 10)
    score += diversityPct >= 55 ? 10 : diversityPct >= 40 ? 7 : 4;
    score = Math.max(0, Math.min(100, score));

    // Susun tips perbaikan konkret dalam Bahasa Indonesia
    const tips = [];
    if (!wordOk) {
      tips.push(`Tambahkan minimal ${task.minWords - wordCount} kata lagi agar memenuhi target (${task.minWords} kata).`);
    } else {
      tips.push(`Target jumlah kata sudah terpenuhi (${wordCount} kata). Bagus!`);
    }
    capIssues.forEach((c) => tips.push(c));
    punctIssues.forEach((p) => tips.push(p));
    if (foundConnectors.length < 2) {
      tips.push('Gunakan lebih banyak kata hubung (seperti "because", "however", "firstly", "therefore", atau "for example") agar alur paragraf mengalir mulus.');
    }
    if (sentences.length <= 2 && wordCount >= 40) {
      tips.push('Kalimatmu terlihat terlalu panjang; pecah menjadi beberapa kalimat yang lebih ringkas dan jelas.');
    }
    if (diversityPct < 45 && wordCount >= 30) {
      tips.push('Variasi kosakata masih bisa diperkaya — coba ganti kata yang terlalu sering diulang dengan sinonimnya.');
    }

    return {
      wordCount,
      sentenceCount: sentences.length,
      wordOk,
      capIssues,
      punctIssues,
      foundConnectors,
      diversityPct,
      avgWordsPerSentence,
      score,
      tips
    };
  }

  function getRubricPct() {
    const total =
      ui.rubric.content + ui.rubric.organization + ui.rubric.grammar + ui.rubric.vocabulary;
    return Math.round((total / 16) * 100);
  }

  /**
   * Merender halaman utama modul Writing (Daftar Tugas atau Riwayat Tulisan)
   */
  function renderOverview(container) {
    const u = window.App.utils;
    const store = window.App.storage;
    const state = store.getState();
    const tasks = window.AppData.writing || [];
    const submissions = state.progress.writing.submissions || [];

    const categories = ['ALL', 'Menyusun Kalimat', 'Melengkapi Paragraf', 'Paragraf', 'Email', 'Deskripsi', 'Narasi', 'Opini', 'Prosedur'];
    const completedIds = new Set(submissions.map((s) => s.taskId));

    const filtered = tasks.filter((t) => {
      if (ui.levelFilter !== 'ALL' && t.level !== ui.levelFilter) return false;
      if (ui.catFilter !== 'ALL' && t.category !== ui.catFilter) return false;
      return true;
    });

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">✍️ Modul Writing (${tasks.length} Tugas Terbimbing)</h1>
          <p class="page-subtitle">Latih menulis kalimat, paragraf, email, hingga esai lengkap dengan pemeriksa otomatis dan rubrik mandiri.</p>
        </div>
        <div class="stat-pill stat-xp">📄 Tersimpan: ${submissions.length} Tulisan</div>
      </div>

      <div class="tabs" role="tablist">
        <button type="button" role="tab" class="tab-btn ${ui.viewTab === 'tasks' ? 'active' : ''}" data-wtab="tasks">📝 Daftar Tugas Writing (${tasks.length})</button>
        <button type="button" role="tab" class="tab-btn ${ui.viewTab === 'history' ? 'active' : ''}" data-wtab="history">📂 Riwayat Tulisan Saya (${submissions.length})</button>
      </div>

      ${
        ui.viewTab === 'tasks'
          ? `
            <div class="card mb-3">
              <div class="filter-bar">
                <div class="filter-pills" role="group" aria-label="Filter level writing">
                  <button type="button" class="filter-pill ${ui.levelFilter === 'ALL' ? 'active' : ''}" data-lvl="ALL">Semua Level</button>
                  <button type="button" class="filter-pill ${ui.levelFilter === 'A1' ? 'active' : ''}" data-lvl="A1">Pemula (A1–A2)</button>
                  <button type="button" class="filter-pill ${ui.levelFilter === 'B1' ? 'active' : ''}" data-lvl="B1">Menengah (B1–B2)</button>
                  <button type="button" class="filter-pill ${ui.levelFilter === 'C1' ? 'active' : ''}" data-lvl="C1">Mahir (C1)</button>
                </div>
                <select id="wrt-cat-filter" class="form-select compact" style="max-width:230px;" aria-label="Filter jenis teks writing">
                  ${categories
                    .map((c) => `<option value="${u.escapeHtml(c)}" ${ui.catFilter === c ? 'selected' : ''}>${c === 'ALL' ? 'Semua Jenis Tulisan' : u.escapeHtml(c)}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid-3">
              ${filtered
                .map(
                  (t) => `
                <article class="card topic-card ${completedIds.has(t.id) ? 'completed' : ''}" tabindex="0" role="button" data-open-task="${t.id}">
                  <div>
                    <div class="flex-between mb-1">
                      <span class="badge ${u.getLevelBadgeClass(t.level)}">${u.getLevelShort(t.level)}</span>
                      <span class="badge ${completedIds.has(t.id) ? 'badge-success' : 'badge-neutral'}">
                        ${completedIds.has(t.id) ? '✓ Pernah Ditulis' : `Min. ${t.minWords} kata`}
                      </span>
                    </div>
                    <h3 style="font-size:1.05rem;margin-bottom:4px;">${u.escapeHtml(t.title)}</h3>
                    <small style="color:var(--clr-writing);font-weight:700;display:block;margin-bottom:6px;">${u.escapeHtml(t.category)}</small>
                    <p class="text-muted" style="font-size:0.86rem;margin:0;">${u.escapeHtml(t.instruction.slice(0, 105))}...</p>
                  </div>
                  <div class="flex-between mt-1" style="font-size:0.84rem;font-weight:700;color:var(--primary);">
                    <span>Mulai Menulis</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </article>
              `
                )
                .join('')}
            </div>
          `
          : renderHistoryList(submissions)
      }
    `;

    container.querySelectorAll('[data-wtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.viewTab = btn.getAttribute('data-wtab');
        render(container);
      });
    });

    container.querySelectorAll('[data-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.levelFilter = btn.getAttribute('data-lvl');
        render(container);
      });
    });

    const catSel = container.querySelector('#wrt-cat-filter');
    if (catSel) {
      catSel.addEventListener('change', (e) => {
        ui.catFilter = e.target.value;
        render(container);
      });
    }

    container.querySelectorAll('[data-open-task]').forEach((card) => {
      const open = () => {
        stopTimer();
        ui.selectedTaskId = card.getAttribute('data-open-task');
        ui.editingSubmissionId = null;
        ui.draftText = '';
        ui.showSample = false;
        ui.analysis = null;
        ui.timerSeconds = 0;
        ui.rubric = { content: 3, organization: 3, grammar: 3, vocabulary: 3 };
        render(container);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    // Event tombol riwayat (Edit Ulang, Unduh TXT, Hapus)
    container.querySelectorAll('[data-edit-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-edit-sub');
        const sub = submissions.find((s) => s.id === subId);
        if (!sub) return;
        stopTimer();
        ui.selectedTaskId = sub.taskId;
        ui.editingSubmissionId = sub.id;
        ui.draftText = sub.text;
        ui.showSample = false;
        ui.timerSeconds = 0;
        ui.rubric = sub.rubricDetails ? { ...sub.rubricDetails } : { content: 3, organization: 3, grammar: 3, vocabulary: 3 };
        const task = tasks.find((t) => t.id === sub.taskId);
        ui.analysis = task ? analyzeWriting(sub.text, task) : null;
        render(container);
      });
    });

    container.querySelectorAll('[data-dl-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = submissions.find((s) => s.id === btn.getAttribute('data-dl-sub'));
        if (!sub) return;
        const content = `Judul: ${sub.title}\nKategori: ${sub.category} (${sub.level})\nTanggal: ${u.formatDateID(sub.updatedAt)}\nJumlah Kata: ${sub.wordCount}\nSkor Pemeriksa: ${sub.autoScore}% | Rubrik Mandiri: ${sub.rubricScore}%\n\n${sub.text}`;
        u.downloadFile(`tulisan-${sub.taskId}.txt`, content, 'text/plain;charset=utf-8');
      });
    });

    container.querySelectorAll('[data-del-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const subId = btn.getAttribute('data-del-sub');
        u.openModal({
          title: 'Hapus Tulisan?',
          bodyHtml: '<p>Tulisan ini akan dihapus permanen dari riwayat penyimpanan lokal browsermu.</p>',
          buttons: [
            { label: 'Batal', className: 'btn-secondary' },
            {
              label: 'Ya, Hapus',
              className: 'btn-danger',
              onClick: () => {
                store.deleteWritingSubmission(subId);
                u.showToast('Tulisan dihapus dari riwayat.', 'info');
                render(container);
              }
            }
          ]
        });
      });
    });
  }

  function renderHistoryList(submissions) {
    const u = window.App.utils;
    if (!submissions.length) {
      return `
        <div class="card text-center">
          <p class="text-muted">Kamu belum menyimpan tulisan apa pun. Pilih salah satu tugas menulis lalu klik <strong>Simpan ke Riwayat</strong>!</p>
        </div>
      `;
    }

    return submissions
      .map(
        (sub) => `
      <div class="card mb-2">
        <div class="flex-between mb-1">
          <div>
            <h3 style="margin:0;font-size:1.1rem;">${u.escapeHtml(sub.title)}</h3>
            <small class="text-muted">${u.escapeHtml(sub.category)} · ${u.getLevelShort(sub.level)} · Disimpan ${u.formatDateID(sub.updatedAt)}</small>
          </div>
          <div class="flex-row">
            <span class="badge badge-info">${sub.wordCount} kata</span>
            <span class="badge badge-success">Otomatis: ${sub.autoScore}%</span>
            <span class="badge badge-neutral">Rubrik: ${sub.rubricScore}%</span>
          </div>
        </div>
        <p style="white-space:pre-line;background:var(--surface-alt);padding:12px;border-radius:var(--radius-sm);font-size:0.93rem;">${u.escapeHtml(sub.text)}</p>
        <div class="btn-group">
          <button type="button" class="btn btn-primary btn-sm" data-edit-sub="${sub.id}">✏️ Edit Ulang</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dl-sub="${sub.id}">⬇️ Unduh .TXT</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-sub="${sub.id}">🗑️ Hapus</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  /**
   * Merender studio editor tugas menulis
   */
  function renderStudio(container, task) {
    const u = window.App.utils;
    const store = window.App.storage;
    const wordsNow = countWords(ui.draftText);
    const wordPct = Math.min(100, Math.round((wordsNow / task.minWords) * 100));
    const rubricPct = getRubricPct();

    container.innerHTML = `
      <div class="page-header">
        <div>
          <button type="button" id="wrt-back" class="btn btn-secondary btn-sm mb-1">← Daftar Tugas Writing</button>
          <h1 class="page-title">${u.escapeHtml(task.title)}</h1>
          <div class="flex-row">
            <span class="badge ${u.getLevelBadgeClass(task.level)}">${u.getLevelLabel(task.level)}</span>
            <span class="badge badge-info">${u.escapeHtml(task.category)}</span>
            <span class="badge badge-neutral">Target: ${task.minWords}–${task.maxWords} kata</span>
            ${ui.editingSubmissionId ? '<span class="badge badge-success">Mode Edit Ulang</span>' : ''}
          </div>
        </div>
      </div>

      <div class="writing-layout">
        <!-- Kolom Kiri: Petunjuk, Editor, & Hasil Analisis -->
        <div>
          <div class="card mb-2">
            <h2 class="card-title mb-1">📋 Petunjuk Tugas</h2>
            <p style="white-space:pre-line;margin-bottom:0;">${u.escapeHtml(task.instruction)}</p>
          </div>

          <!-- Editor Teks + Penghitung Kata + Timer -->
          <div class="mb-2">
            <div class="editor-toolbar">
              <div class="flex-row" style="font-size:0.88rem;font-weight:700;">
                <span id="wrt-word-badge" class="badge ${wordsNow >= task.minWords ? 'badge-success' : 'badge-neutral'}">
                  📝 ${wordsNow} / ${task.minWords} kata
                </span>
                <span id="wrt-char-count" class="text-muted">${ui.draftText.length} karakter</span>
              </div>
              <div class="flex-row">
                <span id="wrt-timer-display" class="badge badge-info">⏱️ ${formatTimer(ui.timerSeconds)}</span>
                <button type="button" id="wrt-timer-toggle" class="btn btn-secondary btn-sm">${ui.timerRunning ? '⏸ Jeda' : '▶ Mulai Timer'}</button>
                <button type="button" id="wrt-timer-reset" class="btn btn-secondary btn-sm">🔄</button>
              </div>
            </div>
            <textarea id="wrt-editor" class="form-textarea editor-area" placeholder="Mulailah menulis jawaban bahasa Inggrismu di sini..." aria-label="Editor tulisan bahasa Inggris">${u.escapeHtml(ui.draftText)}</textarea>
            <div class="progress-track mt-1">
              <div id="wrt-word-progress" class="progress-fill" style="width:${wordPct}%;background:${wordsNow >= task.minWords ? 'var(--success)' : 'var(--clr-writing)'};"></div>
            </div>
          </div>

          <div class="btn-group mb-2">
            <button type="button" id="wrt-analyze" class="btn btn-primary">🔍 Periksa Tulisan</button>
            <button type="button" id="wrt-save" class="btn btn-success">💾 Simpan ke Riwayat</button>
            <button type="button" id="wrt-toggle-sample" class="btn btn-outline">
              ${ui.showSample ? '🙈 Sembunyikan Contoh' : '💡 Lihat Contoh Jawaban'}
            </button>
          </div>

          ${
            ui.showSample
              ? `
                <div class="card mb-2" style="background:var(--surface-alt);">
                  <div class="flex-between mb-1">
                    <h3 style="margin:0;">💡 Contoh Jawaban Referensi</h3>
                    <button type="button" id="wrt-listen-sample" class="btn btn-secondary btn-sm">🔊 Dengarkan</button>
                  </div>
                  <p style="white-space:pre-line;margin-bottom:0;">${u.escapeHtml(task.sampleAnswer)}</p>
                </div>
              `
              : ''
          }

          ${
            ui.analysis
              ? `
                <div class="card mb-2" style="border-left:5px solid ${ui.analysis.score >= 70 ? 'var(--success)' : 'var(--warning)'};">
                  <div class="flex-between mb-2">
                    <h3 style="margin:0;">🔍 Hasil Pemeriksa Otomatis</h3>
                    <span class="badge ${ui.analysis.score >= 70 ? 'badge-success' : 'badge-warning'}" style="font-size:0.95rem;">Skor Otomatis: ${ui.analysis.score}%</span>
                  </div>
                  <div class="grid-4 mb-2">
                    <div class="card" style="padding:10px;background:var(--surface-alt);">
                      <small class="text-muted">Jumlah Kata</small>
                      <div><strong>${ui.analysis.wordCount}</strong> ${ui.analysis.wordOk ? '✅' : '⚠️'}</div>
                    </div>
                    <div class="card" style="padding:10px;background:var(--surface-alt);">
                      <small class="text-muted">Jumlah Kalimat</small>
                      <div><strong>${ui.analysis.sentenceCount}</strong> (rata ${ui.analysis.avgWordsPerSentence} kata)</div>
                    </div>
                    <div class="card" style="padding:10px;background:var(--surface-alt);">
                      <small class="text-muted">Variasi Kata</small>
                      <div><strong>${ui.analysis.diversityPct}%</strong> unik</div>
                    </div>
                    <div class="card" style="padding:10px;background:var(--surface-alt);">
                      <small class="text-muted">Kata Hubung</small>
                      <div><strong>${ui.analysis.foundConnectors.length}</strong> dipakai</div>
                    </div>
                  </div>
                  <div class="mb-2">
                    <strong>Kata Hubung Terdeteksi:</strong>
                    ${
                      ui.analysis.foundConnectors.length
                        ? ui.analysis.foundConnectors.map((c) => `<span class="badge badge-info" style="margin:2px;">${u.escapeHtml(c)}</span>`).join('')
                        : '<span class="text-muted">Belum ada kata hubung terdeteksi.</span>'
                    }
                  </div>
                  <div>
                    <strong>Tips Perbaikan:</strong>
                    <ul style="margin:6px 0 0;padding-left:20px;">
                      ${ui.analysis.tips.map((tip) => `<li>${u.escapeHtml(tip)}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              `
              : ''
          }
        </div>

        <!-- Kolom Kanan: Struktur Kerangka, Frasa Berguna, & Rubrik Mandiri -->
        <div>
          <div class="card mb-2">
            <h3 class="mb-1">🧭 Struktur / Kerangka Tulisan</h3>
            <ol style="padding-left:20px;margin:0;line-height:1.7;">
              ${task.outline.map((step) => `<li>${u.escapeHtml(step)}</li>`).join('')}
            </ol>

            <h4 class="mt-2 mb-1">✨ Frasa &amp; Kata Hubung Berguna (Klik untuk Sisipkan)</h4>
            <div class="btn-group">
              ${task.usefulPhrases
                .map(
                  (ph) => `
                <button type="button" class="btn btn-secondary btn-sm" data-insert-phrase="${u.escapeHtml(ph)}">+ ${u.escapeHtml(ph)}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <div class="flex-between mb-1">
              <h3 style="margin:0;">✅ Checklist Rubrik Penilaian Mandiri</h3>
              <span class="badge badge-info">Skor Rubrik: ${rubricPct}%</span>
            </div>
            <p class="text-muted" style="font-size:0.86rem;">Nilai tulisanmu sendiri dengan jujur (1 = Perlu Latihan, 2 = Cukup, 3 = Baik, 4 = Sangat Baik):</p>

            ${RUBRIC_CRITERIA.map(
              (c) => `
              <div class="rubric-row">
                <strong>${u.escapeHtml(c.label)}</strong>
                <div class="text-muted" style="font-size:0.82rem;">${u.escapeHtml(c.desc)}</div>
                <div class="rubric-scores" role="group" aria-label="Skor ${u.escapeHtml(c.label)}">
                  ${[1, 2, 3, 4]
                    .map(
                      (val) => `
                    <button type="button" class="rubric-btn ${ui.rubric[c.key] === val ? 'active' : ''}" data-rubric-key="${c.key}" data-rubric-val="${val}">
                      ${val} — ${['Kurang', 'Cukup', 'Baik', 'Sangat Baik'][val - 1]}
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind kembali
    container.querySelector('#wrt-back').addEventListener('click', () => {
      stopTimer();
      ui.selectedTaskId = null;
      render(container);
    });

    // Bind editor real-time word count tanpa me-render ulang seluruh DOM
    const editor = container.querySelector('#wrt-editor');
    editor.addEventListener('input', () => {
      ui.draftText = editor.value;
      const wCount = countWords(ui.draftText);
      const badge = container.querySelector('#wrt-word-badge');
      const charEl = container.querySelector('#wrt-char-count');
      const bar = container.querySelector('#wrt-word-progress');
      if (badge) {
        badge.textContent = `📝 ${wCount} / ${task.minWords} kata`;
        badge.className = 'badge ' + (wCount >= task.minWords ? 'badge-success' : 'badge-neutral');
      }
      if (charEl) charEl.textContent = `${ui.draftText.length} karakter`;
      if (bar) {
        bar.style.width = Math.min(100, Math.round((wCount / task.minWords) * 100)) + '%';
        bar.style.background = wCount >= task.minWords ? 'var(--success)' : 'var(--clr-writing)';
      }
    });

    // Bind Timer
    container.querySelector('#wrt-timer-toggle').addEventListener('click', () => {
      if (ui.timerRunning) {
        stopTimer();
      } else {
        ui.timerRunning = true;
        ui.timerInterval = setInterval(() => {
          ui.timerSeconds++;
          const disp = document.getElementById('wrt-timer-display');
          if (disp) disp.textContent = `⏱️ ${formatTimer(ui.timerSeconds)}`;
        }, 1000);
      }
      const btn = container.querySelector('#wrt-timer-toggle');
      if (btn) btn.textContent = ui.timerRunning ? '⏸ Jeda' : '▶ Mulai Timer';
    });

    container.querySelector('#wrt-timer-reset').addEventListener('click', () => {
      stopTimer();
      ui.timerSeconds = 0;
      const disp = container.querySelector('#wrt-timer-display');
      if (disp) disp.textContent = '⏱️ 00:00';
      const btn = container.querySelector('#wrt-timer-toggle');
      if (btn) btn.textContent = '▶ Mulai Timer';
    });

    // Sisipkan frasa berguna ke editor
    container.querySelectorAll('[data-insert-phrase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const phrase = btn.getAttribute('data-insert-phrase');
        const sep = ui.draftText && !ui.draftText.endsWith(' ') && !ui.draftText.endsWith('\n') ? ' ' : '';
        ui.draftText = ui.draftText + sep + phrase + ' ';
        editor.value = ui.draftText;
        editor.dispatchEvent(new Event('input'));
        editor.focus();
      });
    });

    // Pemeriksa Otomatis
    container.querySelector('#wrt-analyze').addEventListener('click', () => {
      if (!ui.draftText.trim()) {
        u.showToast('Tulis minimal beberapa kalimat terlebih dahulu sebelum memeriksa.', 'warning');
        return;
      }
      ui.analysis = analyzeWriting(ui.draftText, task);
      render(container);
    });

    // Simpan ke Riwayat
    container.querySelector('#wrt-save').addEventListener('click', () => {
      if (!ui.draftText.trim()) {
        u.showToast('Tulisan masih kosong. Ketik jawabanmu terlebih dahulu.', 'warning');
        return;
      }
      const res = analyzeWriting(ui.draftText, task);
      ui.analysis = res;
      const saved = store.saveWritingSubmission({
        id: ui.editingSubmissionId,
        taskId: task.id,
        title: task.title,
        level: task.level,
        category: task.category,
        text: ui.draftText.trim(),
        wordCount: res.wordCount,
        autoScore: res.score,
        rubricScore: getRubricPct(),
        rubricDetails: { ...ui.rubric }
      });
      ui.editingSubmissionId = saved.id;
      u.showToast('💾 Tulisan berhasil disimpan ke Riwayat Writing (+XP)!', 'success');
      render(container);
    });

    // Toggle Contoh Jawaban
    container.querySelector('#wrt-toggle-sample').addEventListener('click', () => {
      ui.showSample = !ui.showSample;
      render(container);
    });

    const listenSample = container.querySelector('#wrt-listen-sample');
    if (listenSample) {
      listenSample.addEventListener('click', () => {
        window.App.speech.speak(task.sampleAnswer);
      });
    }

    // Bind tombol rubrik mandiri
    container.querySelectorAll('[data-rubric-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-rubric-key');
        const val = Number(btn.getAttribute('data-rubric-val'));
        ui.rubric[key] = val;
        render(container);
      });
    });
  }

  function render(container, params) {
    if (params && params.taskId) {
      stopTimer();
      ui.selectedTaskId = params.taskId;
      ui.editingSubmissionId = null;
      ui.draftText = '';
      ui.analysis = null;
    }

    if (ui.selectedTaskId) {
      const task = (window.AppData.writing || []).find((t) => t.id === ui.selectedTaskId);
      if (task) {
        renderStudio(container, task);
        return;
      }
      ui.selectedTaskId = null;
    }

    renderOverview(container);
  }

  window.App.modules.writing = { render, cleanup: stopTimer };
})();
