/* ==========================================================================
   js/modules/grammar.js — Modul Grammar Lengkap (31 Topik, 5 Tipe Latihan, Kuis 70%)
   Mendukung: Pilihan Ganda, Isian, Susun Kata (Drag & Drop + Klik), Temukan Kesalahan, Cocokkan
   ========================================================================== */

(function () {
  'use strict';

  const ui = {
    levelFilter: 'ALL',
    catFilter: 'ALL',
    search: '',
    selectedTopicId: null,
    activeTab: 'lesson', // 'lesson' | 'practice' | 'quiz'
    // State latihan / kuis aktif
    runner: null
  };

  /**
   * Membuat state sesi latihan atau kuis untuk satu topik
   */
  function initRunner(topic, mode) {
    const u = window.App.utils;
    const list = mode === 'quiz' ? u.shuffleArray(topic.exercises) : topic.exercises.slice();
    ui.runner = {
      mode: mode, // 'practice' atau 'quiz'
      topicId: topic.id,
      questions: list,
      index: 0,
      results: [], // array boolean
      answered: false,
      lastCorrect: false,
      lastFeedback: '',
      finished: false,
      // State interaktif per soal
      arrangeBank: [],
      arrangeAnswer: [],
      matchLeft: [],
      matchRight: [],
      matchSelectedLeft: null,
      matchPairs: {} // leftIdx -> rightIdx
    };
    setupQuestionState(ui.runner.questions[0]);
  }

  function setupQuestionState(q) {
    const u = window.App.utils;
    ui.runner.answered = false;
    ui.runner.lastCorrect = false;
    ui.runner.lastFeedback = '';
    if (!q) return;

    if (q.type === 'arrange') {
      ui.runner.arrangeBank = u.shuffleArray(
        q.words.map((w, i) => ({ id: 'w_' + i, text: w }))
      );
      ui.runner.arrangeAnswer = [];
    } else if (q.type === 'match') {
      ui.runner.matchLeft = q.pairs.map((p, i) => ({ idx: i, text: p.left }));
      ui.runner.matchRight = u.shuffleArray(
        q.pairs.map((p, i) => ({ idx: i, text: p.right }))
      );
      ui.runner.matchSelectedLeft = null;
      ui.runner.matchPairs = {};
    }
  }

  function getTypeLabel(type) {
    const map = {
      mcq: 'Pilihan Ganda',
      fill: 'Isian Singkat',
      arrange: 'Susun Kata (Drag & Drop)',
      error: 'Temukan Kesalahan',
      match: 'Cocokkan Pasangan'
    };
    return map[type] || type;
  }

  /**
   * Merender daftar seluruh 31 topik grammar dengan filter & pencarian
   */
  function renderTopicList(container) {
    const u = window.App.utils;
    const store = window.App.storage;
    const state = store.getState();
    const topics = window.AppData.grammar || [];

    const categories = ['ALL', '16 Tenses (Present)', '16 Tenses (Past)', '16 Tenses (Future)', '16 Tenses (Past Future)', 'Dasar Tata Bahasa', 'Struktur Kalimat', 'Kalimat Kompleks', 'Kalimat Lanjutan'];

    const filtered = topics.filter((t) => {
      if (ui.levelFilter !== 'ALL' && t.level !== ui.levelFilter) return false;
      if (ui.catFilter !== 'ALL' && t.category !== ui.catFilter) return false;
      if (ui.search) {
        const q = ui.search.toLowerCase();
        const hay = (t.title + ' ' + t.summary + ' ' + t.category).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const passedCount = topics.filter((t) => state.progress.grammar[t.id] && state.progress.grammar[t.id].passed).length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">📚 Modul Grammar (${topics.length} Topik)</h1>
          <p class="page-subtitle">Pelajari penjelasan ringkas, rumus, contoh kalimat, kesalahan umum, 5 jenis latihan, dan kuis lulus 70%.</p>
        </div>
        <div class="stat-pill stat-xp">✅ Lulus: ${passedCount} / ${topics.length} Topik</div>
      </div>

      <div class="card mb-3">
        <div class="filter-bar">
          <div class="filter-pills" role="group" aria-label="Filter level Grammar">
            <button type="button" class="filter-pill ${ui.levelFilter === 'ALL' ? 'active' : ''}" data-lvl="ALL">Semua Level</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'A1' ? 'active' : ''}" data-lvl="A1">Pemula (A1–A2)</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'B1' ? 'active' : ''}" data-lvl="B1">Menengah (B1–B2)</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'C1' ? 'active' : ''}" data-lvl="C1">Mahir (C1)</button>
          </div>
          <select id="grammar-cat-select" class="form-select compact" style="max-width:240px;" aria-label="Filter kategori grammar">
            ${categories
              .map((c) => `<option value="${u.escapeHtml(c)}" ${ui.catFilter === c ? 'selected' : ''}>${c === 'ALL' ? 'Semua Kategori' : u.escapeHtml(c)}</option>`)
              .join('')}
          </select>
          <input type="search" id="grammar-search" class="form-input" style="max-width:240px;" placeholder="Cari topik grammar..." value="${u.escapeHtml(ui.search)}" aria-label="Cari topik grammar" />
        </div>
      </div>

      <div class="grid-3">
        ${
          filtered.length
            ? filtered
                .map((t) => {
                  const prog = state.progress.grammar[t.id];
                  const passed = prog && prog.passed;
                  return `
                    <article class="card topic-card ${passed ? 'completed' : ''}" tabindex="0" role="button" data-open-topic="${t.id}">
                      <div>
                        <div class="flex-between mb-1">
                          <span class="badge ${u.getLevelBadgeClass(t.level)}">${u.getLevelShort(t.level)}</span>
                          <span class="badge ${passed ? 'badge-success' : 'badge-neutral'}">
                            ${passed ? `✓ Lulus (${prog.bestScore}%)` : prog ? `Skor ${prog.bestScore}%` : `${t.exercises.length} Soal`}
                          </span>
                        </div>
                        <h3 style="margin-bottom:4px;font-size:1.06rem;">${u.escapeHtml(t.title)}</h3>
                        <small style="color:var(--primary);font-weight:700;display:block;margin-bottom:6px;">${u.escapeHtml(t.category)}</small>
                        <p class="text-muted" style="font-size:0.88rem;margin:0;">${u.escapeHtml(t.summary)}</p>
                      </div>
                      <div class="flex-between mt-1" style="font-size:0.84rem;font-weight:700;color:var(--primary);">
                        <span>Buka Materi &amp; Kuis</span>
                        <span aria-hidden="true">→</span>
                      </div>
                    </article>
                  `;
                })
                .join('')
            : `<div class="card" style="grid-column:1/-1;">Tidak ada topik grammar yang cocok dengan filter pencarianmu.</div>`
        }
      </div>
    `;

    container.querySelectorAll('[data-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.levelFilter = btn.getAttribute('data-lvl');
        render(container);
      });
    });

    container.querySelector('#grammar-cat-select').addEventListener('change', (e) => {
      ui.catFilter = e.target.value;
      render(container);
    });

    const searchInp = container.querySelector('#grammar-search');
    searchInp.addEventListener('input', (e) => {
      ui.search = e.target.value;
      render(container);
      const nextInp = container.querySelector('#grammar-search');
      if (nextInp) {
        nextInp.focus();
        nextInp.setSelectionRange(nextInp.value.length, nextInp.value.length);
      }
    });

    container.querySelectorAll('[data-open-topic]').forEach((card) => {
      const open = () => {
        ui.selectedTopicId = card.getAttribute('data-open-topic');
        ui.activeTab = 'lesson';
        ui.runner = null;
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
  }

  /**
   * Merender isi tab Materi & Contoh
   */
  function renderLessonTab(topic) {
    const u = window.App.utils;
    return `
      <div class="card mb-2">
        <h2>📖 Penjelasan Materi</h2>
        <p style="font-size:1.02rem;">${u.escapeHtml(topic.explanation)}</p>

        <h3 class="mt-2 mb-1">📐 Rumus &amp; Pola Kalimat</h3>
        ${topic.formulas
          .map(
            (f) => `
          <div class="formula-box">
            <strong>${u.escapeHtml(f.label)}</strong><br/>
            <span class="formula-pattern">${u.escapeHtml(f.pattern)}</span>
            <div class="text-muted" style="font-size:0.9rem;">Contoh: <em>${u.escapeHtml(f.example)}</em></div>
          </div>
        `
          )
          .join('')}

        <h3 class="mt-3 mb-1">💬 Contoh Kalimat (Klik 🔊 untuk Mendengar)</h3>
        ${topic.examples
          .map(
            (ex, i) => `
          <div class="example-row">
            <div>
              <strong>${u.escapeHtml(ex.en)}</strong>
              <div class="text-muted" style="font-size:0.9rem;">${u.escapeHtml(ex.id)}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-speak-example="${i}" aria-label="Dengar contoh kalimat ${i + 1}">🔊 Dengar</button>
          </div>
        `
          )
          .join('')}

        <h3 class="mt-3 mb-1">⚠️ Kesalahan Umum yang Harus Dihindari</h3>
        ${topic.commonMistakes
          .map(
            (m) => `
          <div class="mistake-card">
            <div class="mistake-wrong">❌ Salah: ${u.escapeHtml(m.wrong)}</div>
            <div class="mistake-right">✅ Benar: ${u.escapeHtml(m.right)}</div>
            <div class="text-muted mt-1" style="font-size:0.9rem;">Catatan: ${u.escapeHtml(m.note)}</div>
          </div>
        `
          )
          .join('')}

        <div class="btn-group mt-3">
          <button type="button" class="btn btn-primary" data-switch-tab="practice">✏️ Mulai Latihan Interaktif (${topic.exercises.length} Soal)</button>
          <button type="button" class="btn btn-success" data-switch-tab="quiz">🏆 Langsung Kuis Akhir Topik (Lulus 70%)</button>
        </div>
      </div>
    `;
  }

  /**
   * Merender soal aktif pada Mode Latihan atau Mode Kuis
   */
  function renderExerciseRunner(topic) {
    const u = window.App.utils;
    const r = ui.runner;
    const total = r.questions.length;

    // Layar Selesai Latihan / Kuis
    if (r.finished) {
      const correctCount = r.results.filter(Boolean).length;
      const pct = Math.round((correctCount / total) * 100);
      const passed = pct >= 70;
      const allTopics = window.AppData.grammar || [];
      const curIdx = allTopics.findIndex((t) => t.id === topic.id);
      const nextTopic = curIdx >= 0 && curIdx < allTopics.length - 1 ? allTopics[curIdx + 1] : null;

      return `
        <div class="card text-center" style="max-width:680px;margin:0 auto;">
          <div style="font-size:3rem;">${passed ? '🎉' : '💪'}</div>
          <h2>${r.mode === 'quiz' ? 'Hasil Kuis Akhir Topik' : 'Latihan Selesai!'}</h2>
          <p class="text-muted">${u.escapeHtml(topic.title)}</p>
          <div style="font-size:2.6rem;font-weight:800;color:${passed ? 'var(--success)' : 'var(--warning)'};margin:10px 0;">
            ${pct}%
          </div>
          <p>Kamu menjawab benar <strong>${correctCount} dari ${total} soal</strong>.</p>
          ${
            r.mode === 'quiz'
              ? `<div class="alert ${passed ? 'alert-success' : 'alert-warning'}" style="justify-content:center;">
                  ${passed ? '✅ SELAMAT! Kamu LULUS topik ini (batas lulus 70%)!' : '⚠️ Belum mencapai batas lulus 70%. Baca kembali materi lalu coba kuis sekali lagi!'}
                </div>`
              : ''
          }
          <div class="btn-group mt-2" style="justify-content:center;">
            <button type="button" class="btn btn-primary" id="gr-restart-runner">🔄 Ulangi ${r.mode === 'quiz' ? 'Kuis' : 'Latihan'}</button>
            ${r.mode === 'practice' ? `<button type="button" class="btn btn-success" data-switch-tab="quiz">🏆 Lanjut ke Kuis Akhir</button>` : ''}
            ${nextTopic ? `<button type="button" class="btn btn-secondary" id="gr-next-topic" data-next-id="${nextTopic.id}">Topik Berikutnya: ${u.escapeHtml(nextTopic.title)} →</button>` : ''}
          </div>
        </div>
      `;
    }

    const q = r.questions[r.index];
    const progressPct = Math.round(((r.index + 1) / total) * 100);
    let bodyHtml = '';

    // 1. PILIHAN GANDA
    if (q.type === 'mcq') {
      bodyHtml = `
        <div class="option-list">
          ${q.options
            .map((opt, idx) => {
              let cls = '';
              if (r.answered) {
                if (idx === q.answer) cls = 'correct';
                else if (idx === r.selectedMcq) cls = 'wrong';
              }
              return `
                <button type="button" class="option-btn ${cls}" data-mcq-opt="${idx}" ${r.answered ? 'disabled' : ''}>
                  <span class="badge badge-neutral">${String.fromCharCode(65 + idx)}</span>
                  <span>${u.escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    // 2. ISIAN (FILL IN THE BLANK)
    else if (q.type === 'fill') {
      bodyHtml = `
        ${q.hint ? `<p class="text-muted" style="font-size:0.9rem;">💡 Petunjuk: ${u.escapeHtml(q.hint)}</p>` : ''}
        <div class="flex-row mt-2">
          <input type="text" id="gr-fill-input" class="form-input" style="max-width:340px;" placeholder="Ketik jawabanmu di sini..." value="${u.escapeHtml(r.fillValue || '')}" ${r.answered ? 'disabled' : ''} aria-label="Kotak isian jawaban" />
          <button type="button" id="gr-fill-check" class="btn btn-primary" ${r.answered ? 'disabled' : ''}>Periksa Jawaban</button>
        </div>
      `;
    }
    // 3. SUSUN KATA (DRAG AND DROP + KLIK AKSESIBEL)
    else if (q.type === 'arrange') {
      bodyHtml = `
        <p class="text-muted" style="font-size:0.88rem;">Seret kata (drag &amp; drop) ke kotak jawaban di bawah, atau cukup <strong>klik</strong> kata untuk memindahkannya.</p>
        <label style="font-weight:700;font-size:0.86rem;display:block;margin-bottom:6px;">Kotak Jawabanmu:</label>
        <div id="gr-dropzone" class="arrange-dropzone" aria-label="Area susunan kalimat jawaban">
          ${
            r.arrangeAnswer.length
              ? r.arrangeAnswer
                  .map(
                    (w, i) => `
                  <button type="button" class="word-chip in-answer" draggable="${!r.answered}" data-drag-from="answer" data-drag-idx="${i}" ${r.answered ? 'disabled' : ''}>
                    ${u.escapeHtml(w.text)}
                  </button>
                `
                  )
                  .join('')
              : '<span class="text-muted" style="font-size:0.88rem;">Letakkan atau klik kata-kata dari bank kata di bawah...</span>'
          }
        </div>
        <label style="font-weight:700;font-size:0.86rem;display:block;margin-bottom:6px;">Bank Kata:</label>
        <div id="gr-wordbank" class="word-bank" aria-label="Bank kata">
          ${
            r.arrangeBank.length
              ? r.arrangeBank
                  .map(
                    (w, i) => `
                  <button type="button" class="word-chip" draggable="${!r.answered}" data-drag-from="bank" data-drag-idx="${i}" ${r.answered ? 'disabled' : ''}>
                    ${u.escapeHtml(w.text)}
                  </button>
                `
                  )
                  .join('')
              : '<span class="text-muted" style="font-size:0.86rem;">Semua kata sudah dipindahkan.</span>'
          }
        </div>
        <div class="btn-group mt-2">
          <button type="button" id="gr-arrange-check" class="btn btn-primary" ${r.answered || r.arrangeAnswer.length === 0 ? 'disabled' : ''}>Periksa Susunan</button>
          <button type="button" id="gr-arrange-reset" class="btn btn-secondary" ${r.answered ? 'disabled' : ''}>Reset Susunan</button>
        </div>
      `;
    }
    // 4. TEMUKAN KESALAHAN
    else if (q.type === 'error') {
      bodyHtml = `
        <p class="text-muted" style="font-size:0.9rem;">Klik salah satu kotak potongan kalimat di bawah yang mengandung kesalahan tata bahasa:</p>
        <div class="error-segments" role="group" aria-label="Potongan kalimat untuk diperiksa">
          ${q.segments
            .map((seg, idx) => {
              let cls = '';
              if (r.answered) {
                if (idx === q.errorIndex) cls = 'correct';
                else if (idx === r.selectedError) cls = 'wrong';
              }
              return `
                <button type="button" class="segment-btn ${cls}" data-err-idx="${idx}" ${r.answered ? 'disabled' : ''}>
                  ${u.escapeHtml(seg)}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }
    // 5. COCOKKAN PASANGAN
    else if (q.type === 'match') {
      const pairCount = Object.keys(r.matchPairs).length;
      bodyHtml = `
        <p class="text-muted" style="font-size:0.9rem;">Klik satu item di kolom <strong>Kiri</strong>, lalu klik pasangannya di kolom <strong>Kanan</strong>.</p>
        <div class="match-grid">
          <div class="match-col">
            ${r.matchLeft
              .map((item) => {
                const isSelected = r.matchSelectedLeft === item.idx;
                const pairedRight = r.matchPairs[item.idx];
                let cls = '';
                if (r.answered) {
                  cls = pairedRight === item.idx ? 'correct' : 'wrong';
                } else if (isSelected) {
                  cls = 'selected';
                } else if (pairedRight !== undefined) {
                  cls = 'paired';
                }
                const pairBadge = pairedRight !== undefined ? `<span class="badge badge-info">#${item.idx + 1}</span> ` : '';
                return `
                  <button type="button" class="match-item ${cls}" data-match-left="${item.idx}" ${r.answered ? 'disabled' : ''}>
                    ${pairBadge}${u.escapeHtml(item.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
          <div class="match-col">
            ${r.matchRight
              .map((item) => {
                const pairedLeftEntry = Object.entries(r.matchPairs).find((e) => Number(e[1]) === item.idx);
                let cls = '';
                if (r.answered && pairedLeftEntry) {
                  cls = Number(pairedLeftEntry[0]) === item.idx ? 'correct' : 'wrong';
                } else if (pairedLeftEntry) {
                  cls = 'paired';
                }
                const pairBadge = pairedLeftEntry ? `<span class="badge badge-info">#${Number(pairedLeftEntry[0]) + 1}</span> ` : '';
                return `
                  <button type="button" class="match-item ${cls}" data-match-right="${item.idx}" ${r.answered ? 'disabled' : ''}>
                    ${pairBadge}${u.escapeHtml(item.text)}
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
        <div class="btn-group mt-2">
          <button type="button" id="gr-match-check" class="btn btn-primary" ${r.answered || pairCount < q.pairs.length ? 'disabled' : ''}>Periksa Pasangan (${pairCount}/${q.pairs.length})</button>
          <button type="button" id="gr-match-reset" class="btn btn-secondary" ${r.answered ? 'disabled' : ''}>Reset Pasangan</button>
        </div>
      `;
    }

    // Kotak umpan balik instan + pembahasan
    const feedbackHtml = r.answered
      ? `
        <div class="alert ${r.lastCorrect ? 'alert-success' : 'alert-error'} mt-2">
          <span aria-hidden="true">${r.lastCorrect ? '✅' : '❌'}</span>
          <div>
            <strong>${r.lastCorrect ? 'Benar sekali!' : 'Kurang tepat.'}</strong> ${r.lastFeedback}
            <div class="mt-1"><strong>Pembahasan:</strong> ${u.escapeHtml(q.explanation)}</div>
          </div>
        </div>
        <div class="mt-2">
          <button type="button" id="gr-next-q" class="btn btn-primary">
            ${r.index === total - 1 ? 'Lihat Skor Akhir →' : 'Soal Berikutnya →'}
          </button>
        </div>
      `
      : '';

    return `
      <div class="card" style="max-width:820px;">
        <div class="flex-between mb-1">
          <span class="badge badge-info">${r.mode === 'quiz' ? '🏆 Kuis Akhir' : '✏️ Latihan'} · Soal ${r.index + 1}/${total}</span>
          <span class="badge badge-neutral">${getTypeLabel(q.type)}</span>
        </div>
        <div class="progress-track mb-2"><div class="progress-fill" style="width:${progressPct}%;"></div></div>

        <h3 style="font-size:1.18rem;margin-bottom:10px;">${u.escapeHtml(q.prompt)}</h3>
        ${bodyHtml}
        ${feedbackHtml}
      </div>
    `;
  }

  /**
   * Mendaftarkan seluruh event handler pada runner soal
   */
  function bindRunnerEvents(container, topic) {
    const u = window.App.utils;
    const store = window.App.storage;
    const r = ui.runner;
    if (!r) return;

    if (r.finished) {
      const restartBtn = container.querySelector('#gr-restart-runner');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          initRunner(topic, r.mode);
          render(container);
        });
      }
      const nextTopicBtn = container.querySelector('#gr-next-topic');
      if (nextTopicBtn) {
        nextTopicBtn.addEventListener('click', () => {
          ui.selectedTopicId = nextTopicBtn.getAttribute('data-next-id');
          ui.activeTab = 'lesson';
          ui.runner = null;
          render(container);
        });
      }
      return;
    }

    const q = r.questions[r.index];

    function finalizeAnswer(isCorrect, feedbackText) {
      r.answered = true;
      r.lastCorrect = isCorrect;
      r.lastFeedback = feedbackText || '';
      r.results[r.index] = isCorrect;
      render(container);
    }

    // Event MCQ
    if (q.type === 'mcq') {
      container.querySelectorAll('[data-mcq-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.getAttribute('data-mcq-opt'));
          r.selectedMcq = picked;
          const ok = picked === q.answer;
          finalizeAnswer(ok, ok ? '' : `Jawaban yang benar adalah: "${u.escapeHtml(q.options[q.answer])}".`);
        });
      });
    }

    // Event Fill
    if (q.type === 'fill') {
      const inp = container.querySelector('#gr-fill-input');
      const checkBtn = container.querySelector('#gr-fill-check');
      const doCheck = () => {
        const val = inp ? inp.value.trim() : '';
        if (!val) {
          u.showToast('Ketik jawabanmu terlebih dahulu.', 'warning');
          return;
        }
        r.fillValue = val;
        const norm = u.normalizeText(val);
        const ok = q.answers.some((ans) => u.normalizeText(ans) === norm);
        finalizeAnswer(ok, ok ? '' : `Kunci jawaban yang tepat: "${u.escapeHtml(q.answers[0])}".`);
      };
      if (checkBtn) checkBtn.addEventListener('click', doCheck);
      if (inp) {
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') doCheck();
        });
      }
    }

    // Event Arrange (Drag & Drop + Klik)
    if (q.type === 'arrange') {
      let dragState = null;

      container.querySelectorAll('.word-chip').forEach((chip) => {
        const from = chip.getAttribute('data-drag-from');
        const idx = Number(chip.getAttribute('data-drag-idx'));

        // Dukungan klik/keyboard (super ramah mobile & keyboard)
        chip.addEventListener('click', () => {
          if (r.answered) return;
          if (from === 'bank') {
            const [item] = r.arrangeBank.splice(idx, 1);
            r.arrangeAnswer.push(item);
          } else {
            const [item] = r.arrangeAnswer.splice(idx, 1);
            r.arrangeBank.push(item);
          }
          render(container);
        });

        // Dukungan HTML5 Drag and Drop
        chip.addEventListener('dragstart', (e) => {
          dragState = { from, idx };
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', `${from}:${idx}`);
          }
        });
      });

      const dropzone = container.querySelector('#gr-dropzone');
      const bankzone = container.querySelector('#gr-wordbank');

      if (dropzone) {
        dropzone.addEventListener('dragover', (e) => {
          e.preventDefault();
          dropzone.classList.add('drag-over');
        });
        dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('drag-over');
          if (!dragState || r.answered) return;
          if (dragState.from === 'bank') {
            const [item] = r.arrangeBank.splice(dragState.idx, 1);
            r.arrangeAnswer.push(item);
            render(container);
          } else if (dragState.from === 'answer') {
            // Geser ke ujung akhir saat di-drop ulang di dropzone
            const [item] = r.arrangeAnswer.splice(dragState.idx, 1);
            r.arrangeAnswer.push(item);
            render(container);
          }
        });
      }

      if (bankzone) {
        bankzone.addEventListener('dragover', (e) => e.preventDefault());
        bankzone.addEventListener('drop', (e) => {
          e.preventDefault();
          if (!dragState || r.answered) return;
          if (dragState.from === 'answer') {
            const [item] = r.arrangeAnswer.splice(dragState.idx, 1);
            r.arrangeBank.push(item);
            render(container);
          }
        });
      }

      const checkBtn = container.querySelector('#gr-arrange-check');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          const built = r.arrangeAnswer.map((w) => w.text).join(' ');
          const ok = u.normalizeText(built) === u.normalizeText(q.answer);
          finalizeAnswer(ok, ok ? '' : `Susunan kalimat yang benar: "${u.escapeHtml(q.answer)}".`);
        });
      }

      const resetBtn = container.querySelector('#gr-arrange-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          setupQuestionState(q);
          render(container);
        });
      }
    }

    // Event Find the Error
    if (q.type === 'error') {
      container.querySelectorAll('[data-err-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-err-idx'));
          r.selectedError = idx;
          const ok = idx === q.errorIndex;
          finalizeAnswer(
            ok,
            `Bagian salah: "<strong>${u.escapeHtml(q.segments[q.errorIndex])}</strong>" → Seharusnya: "<strong>${u.escapeHtml(q.correction)}</strong>".`
          );
        });
      });
    }

    // Event Match Pairs
    if (q.type === 'match') {
      container.querySelectorAll('[data-match-left]').forEach((btn) => {
        btn.addEventListener('click', () => {
          r.matchSelectedLeft = Number(btn.getAttribute('data-match-left'));
          render(container);
        });
      });
      container.querySelectorAll('[data-match-right]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (r.matchSelectedLeft === null) {
            u.showToast('Pilih salah satu kotak di sebelah KIRI terlebih dahulu.', 'warning');
            return;
          }
          const rightIdx = Number(btn.getAttribute('data-match-right'));
          // Hapus jika rightIdx sudah dipakai item kiri lain
          Object.keys(r.matchPairs).forEach((k) => {
            if (r.matchPairs[k] === rightIdx) delete r.matchPairs[k];
          });
          r.matchPairs[r.matchSelectedLeft] = rightIdx;
          r.matchSelectedLeft = null;
          render(container);
        });
      });

      const checkBtn = container.querySelector('#gr-match-check');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          let allRight = true;
          q.pairs.forEach((p, idx) => {
            if (r.matchPairs[idx] !== idx) allRight = false;
          });
          const keySummary = q.pairs.map((p) => `"${u.escapeHtml(p.left)}" → "${u.escapeHtml(p.right)}"`).join('; ');
          finalizeAnswer(allRight, allRight ? '' : `Pasangan benar: ${keySummary}.`);
        });
      }

      const resetBtn = container.querySelector('#gr-match-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          r.matchPairs = {};
          r.matchSelectedLeft = null;
          render(container);
        });
      }
    }

    // Event Lanjut Soal / Selesai
    const nextBtn = container.querySelector('#gr-next-q');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (r.index < r.questions.length - 1) {
          r.index++;
          r.selectedMcq = undefined;
          r.selectedError = undefined;
          r.fillValue = '';
          setupQuestionState(r.questions[r.index]);
          render(container);
        } else {
          r.finished = true;
          const correctCount = r.results.filter(Boolean).length;
          const pct = Math.round((correctCount / r.questions.length) * 100);
          const passed = pct >= 70;
          if (r.mode === 'quiz') {
            store.recordResult({
              skill: 'grammar',
              itemId: topic.id,
              title: `Kuis Grammar: ${topic.title}`,
              level: topic.level,
              score: pct,
              passed: passed,
              xp: passed ? 40 : 15
            });
          } else {
            store.addXP(Math.max(10, Math.round(pct * 0.25)), `Latihan ${topic.title}`);
          }
          render(container);
        }
      });
    }
  }

  /**
   * Merender tampilan detail topik yang dipilih
   */
  function renderTopicDetail(container, topic) {
    const u = window.App.utils;
    const state = window.App.storage.getState();
    const prog = state.progress.grammar[topic.id];

    let tabContent = '';
    if (ui.activeTab === 'lesson') {
      tabContent = renderLessonTab(topic);
    } else {
      if (!ui.runner || ui.runner.topicId !== topic.id || ui.runner.mode !== ui.activeTab) {
        initRunner(topic, ui.activeTab);
      }
      tabContent = renderExerciseRunner(topic);
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <button type="button" id="gr-back-list" class="btn btn-secondary btn-sm mb-1">← Daftar Topik Grammar</button>
          <h1 class="page-title">${u.escapeHtml(topic.title)}</h1>
          <div class="flex-row">
            <span class="badge ${u.getLevelBadgeClass(topic.level)}">${u.getLevelLabel(topic.level)}</span>
            <span class="badge badge-neutral">${u.escapeHtml(topic.category)}</span>
            ${prog ? `<span class="badge ${prog.passed ? 'badge-success' : 'badge-warning'}">Skor Terbaik: ${prog.bestScore}%</span>` : ''}
          </div>
        </div>
      </div>

      <div class="tabs" role="tablist" aria-label="Bagian modul topik grammar">
        <button type="button" role="tab" class="tab-btn ${ui.activeTab === 'lesson' ? 'active' : ''}" data-switch-tab="lesson" aria-selected="${ui.activeTab === 'lesson'}">📖 Materi &amp; Contoh</button>
        <button type="button" role="tab" class="tab-btn ${ui.activeTab === 'practice' ? 'active' : ''}" data-switch-tab="practice" aria-selected="${ui.activeTab === 'practice'}">✏️ Latihan (${topic.exercises.length} Soal)</button>
        <button type="button" role="tab" class="tab-btn ${ui.activeTab === 'quiz' ? 'active' : ''}" data-switch-tab="quiz" aria-selected="${ui.activeTab === 'quiz'}">🏆 Kuis Akhir (Lulus 70%)</button>
      </div>

      ${tabContent}
    `;

    container.querySelector('#gr-back-list').addEventListener('click', () => {
      ui.selectedTopicId = null;
      ui.runner = null;
      render(container);
    });

    container.querySelectorAll('[data-switch-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-switch-tab');
        ui.activeTab = target;
        if (target === 'practice' || target === 'quiz') {
          initRunner(topic, target);
        }
        render(container);
      });
    });

    // Audio contoh kalimat
    container.querySelectorAll('[data-speak-example]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-speak-example'));
        const ex = topic.examples[idx];
        if (ex) window.App.speech.speak(ex.en);
      });
    });

    if (ui.activeTab !== 'lesson') {
      bindRunnerEvents(container, topic);
    }
  }

  function render(container, params) {
    if (params && params.topicId) {
      ui.selectedTopicId = params.topicId;
      ui.activeTab = 'lesson';
    }

    if (ui.selectedTopicId) {
      const topic = (window.AppData.grammar || []).find((t) => t.id === ui.selectedTopicId);
      if (topic) {
        renderTopicDetail(container, topic);
        return;
      }
      ui.selectedTopicId = null;
    }

    renderTopicList(container);
  }

  window.App.modules.grammar = { render };
})();
