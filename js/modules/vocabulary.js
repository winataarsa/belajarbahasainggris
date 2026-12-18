/* ==========================================================================
   js/modules/vocabulary.js — Modul Kosakata Pendukung (90 Kata, 9 Tema)
   Flashcard 3D ber-audio, Kuis 3 Mode, dan Pengulangan Berjarak (Spaced Repetition)
   ========================================================================== */

(function () {
  'use strict';

  const ui = {
    tab: 'flashcard', // 'flashcard' | 'quiz' | 'srs'
    levelFilter: 'ALL',
    themeFilter: 'ALL',
    cardIndex: 0,
    flipped: false,
    // State Kuis Kosakata
    quizMode: 'en-id', // 'en-id' | 'id-en' | 'audio'
    quiz: null,
    // State SRS
    srsFlipped: false,
    srsReviewedToday: 0
  };

  function getFilteredWords() {
    const all = window.AppData.vocabulary || [];
    return all.filter((w) => {
      if (ui.levelFilter !== 'ALL' && w.level !== ui.levelFilter) return false;
      if (ui.themeFilter !== 'ALL' && w.theme !== ui.themeFilter) return false;
      return true;
    });
  }

  /**
   * Mengambil antrean kartu SRS yang jatuh tempo hari ini (atau kartu baru)
   */
  function getDueSrsCards() {
    const state = window.App.storage.getState();
    const srsMap = state.progress.vocabulary.srs || {};
    const now = Date.now();
    const pool = getFilteredWords();

    // Urutkan: kartu jatuh tempo dulu, lalu kartu baru
    const overdue = [];
    const fresh = [];

    pool.forEach((w) => {
      const rec = srsMap[w.id];
      if (!rec) {
        fresh.push(w);
      } else if (new Date(rec.nextReview).getTime() <= now) {
        overdue.push(w);
      }
    });

    return overdue.concat(fresh);
  }

  function startQuiz() {
    const u = window.App.utils;
    const pool = getFilteredWords();
    const source = pool.length >= 4 ? pool : window.AppData.vocabulary || [];
    const picked = u.shuffleArray(source).slice(0, Math.min(10, source.length));

    const questions = picked.map((target) => {
      const distractors = u.shuffleArray(source.filter((w) => w.id !== target.id)).slice(0, 3);
      const opts = u.shuffleArray([target].concat(distractors));
      return {
        target: target,
        options: opts,
        answerIdx: opts.findIndex((o) => o.id === target.id)
      };
    });

    ui.quiz = {
      questions: questions,
      index: 0,
      correct: 0,
      answered: false,
      selected: null,
      finished: false
    };
  }

  function renderFlashcardTab(container, words) {
    const u = window.App.utils;
    const state = window.App.storage.getState();
    const srsMap = state.progress.vocabulary.srs || {};

    if (!words.length) {
      return '<div class="card text-center">Tidak ada kosakata untuk filter ini.</div>';
    }
    if (ui.cardIndex >= words.length) ui.cardIndex = 0;
    const card = words[ui.cardIndex];
    const srsInfo = srsMap[card.id];
    const masteryLabel = !srsInfo ? 'Baru' : srsInfo.box >= 3 ? 'Dikuasai ✓' : 'Sedang Dipelajari';

    return `
      <div class="card">
        <div class="flex-between mb-1">
          <span class="badge ${u.getLevelBadgeClass(card.level)}">${u.getLevelShort(card.level)} · ${u.escapeHtml(card.theme)}</span>
          <span class="badge ${srsInfo && srsInfo.box >= 3 ? 'badge-success' : 'badge-neutral'}">Kartu ${ui.cardIndex + 1}/${words.length} · ${masteryLabel}</span>
        </div>

        <div class="flashcard-stage">
          <div id="vc-flashcard" class="flashcard ${ui.flipped ? 'flipped' : ''}" tabindex="0" role="button" aria-label="Klik atau tekan Spasi untuk membalik kartu kosakata">
            <!-- Sisi Depan (Bahasa Inggris) -->
            <div class="flashcard-face">
              <span class="badge badge-info">${u.escapeHtml(card.pos)}</span>
              <div class="flashcard-word">${u.escapeHtml(card.word)}</div>
              <div class="target-ipa">${u.escapeHtml(card.ipa)}</div>
              <button type="button" id="vc-speak-word" class="btn btn-primary btn-sm mt-1">🔊 Dengarkan Kata</button>
              <small class="text-muted mt-2">Klik kartu untuk melihat arti &amp; contoh kalimat ↻</small>
            </div>

            <!-- Sisi Belakang (Arti Indonesia & Contoh) -->
            <div class="flashcard-face flashcard-back">
              <span class="badge badge-success">Arti Bahasa Indonesia</span>
              <div style="font-size:1.7rem;font-weight:800;color:var(--text);">${u.escapeHtml(card.meaning)}</div>
              <div style="margin-top:6px;">
                <strong>Contoh Kalimat:</strong>
                <p style="margin:4px 0;">"${u.escapeHtml(card.example)}"</p>
                <small class="text-muted">${u.escapeHtml(card.exampleId)}</small>
              </div>
              <button type="button" id="vc-speak-example" class="btn btn-secondary btn-sm mt-1">🔊 Dengar Contoh</button>
            </div>
          </div>
        </div>

        <div class="flex-between mt-2">
          <button type="button" id="vc-prev" class="btn btn-secondary" ${ui.cardIndex === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <button type="button" id="vc-flip-btn" class="btn btn-outline">🔄 Balik Kartu</button>
          <button type="button" id="vc-next" class="btn btn-primary" ${ui.cardIndex >= words.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
        </div>
      </div>
    `;
  }

  function renderQuizTab() {
    const u = window.App.utils;

    if (!ui.quiz) {
      return `
        <div class="card" style="max-width:700px;">
          <h2>🧠 Mode Kuis Kosakata (10 Soal)</h2>
          <p class="text-muted">Uji daya ingat kosakatamu sesuai filter level &amp; tema di atas dengan 3 pilihan mode kuis:</p>
          <div class="filter-pills mb-3" role="group" aria-label="Pilih mode kuis kosakata">
            <button type="button" class="filter-pill ${ui.quizMode === 'en-id' ? 'active' : ''}" data-qmode="en-id">🇬🇧 Inggris → 🇮🇩 Indonesia</button>
            <button type="button" class="filter-pill ${ui.quizMode === 'id-en' ? 'active' : ''}" data-qmode="id-en">🇮🇩 Indonesia → 🇬🇧 Inggris</button>
            <button type="button" class="filter-pill ${ui.quizMode === 'audio' ? 'active' : ''}" data-qmode="audio">🔊 Dengar Audio → Pilih Arti</button>
          </div>
          <button type="button" id="vc-start-quiz" class="btn btn-primary">Mulai Kuis Sekarang →</button>
        </div>
      `;
    }

    const qz = ui.quiz;
    if (qz.finished) {
      const pct = Math.round((qz.correct / qz.questions.length) * 100);
      return `
        <div class="card text-center" style="max-width:600px;margin:0 auto;">
          <div style="font-size:3rem;">${pct >= 70 ? '🎉' : '💪'}</div>
          <h2>Kuis Kosakata Selesai!</h2>
          <div style="font-size:2.5rem;font-weight:800;color:${pct >= 70 ? 'var(--success)' : 'var(--warning)'};">${pct}%</div>
          <p>Jawaban benar: <strong>${qz.correct} dari ${qz.questions.length}</strong> kata.</p>
          <div class="btn-group mt-2" style="justify-content:center;">
            <button type="button" id="vc-start-quiz" class="btn btn-primary">🔄 Main Kuis Lagi</button>
            <button type="button" id="vc-reset-quiz" class="btn btn-secondary">Ganti Mode Kuis</button>
          </div>
        </div>
      `;
    }

    const item = qz.questions[qz.index];
    const pctBar = Math.round(((qz.index + 1) / qz.questions.length) * 100);
    let promptHtml = '';
    if (ui.quizMode === 'en-id') {
      promptHtml = `
        <div class="text-center mb-2">
          <div style="font-size:1.85rem;font-weight:800;color:var(--primary);">${u.escapeHtml(item.target.word)}</div>
          <div class="target-ipa">${u.escapeHtml(item.target.ipa)} (${u.escapeHtml(item.target.pos)})</div>
          <button type="button" id="vc-quiz-audio" class="btn btn-secondary btn-sm mt-1">🔊 Dengar</button>
        </div>
      `;
    } else if (ui.quizMode === 'id-en') {
      promptHtml = `
        <div class="text-center mb-2">
          <small class="text-muted">Pilih padanan Bahasa Inggris untuk kata:</small>
          <div style="font-size:1.7rem;font-weight:800;color:var(--primary);margin-top:4px;">"${u.escapeHtml(item.target.meaning)}"</div>
        </div>
      `;
    } else {
      promptHtml = `
        <div class="text-center mb-2">
          <p class="text-muted">Dengarkan pengucapan kata berikut lalu pilih artinya yang benar:</p>
          <button type="button" id="vc-quiz-audio" class="btn btn-primary">🔊 Putar Audio Kata</button>
        </div>
      `;
    }

    return `
      <div class="card" style="max-width:720px;">
        <div class="flex-between mb-1">
          <span class="badge badge-info">Soal ${qz.index + 1} / ${qz.questions.length}</span>
          <span class="badge badge-success">Benar: ${qz.correct}</span>
        </div>
        <div class="progress-track mb-2"><div class="progress-fill" style="width:${pctBar}%;"></div></div>

        ${promptHtml}

        <div class="option-list">
          ${item.options
            .map((opt, idx) => {
              let cls = '';
              if (qz.answered) {
                if (idx === item.answerIdx) cls = 'correct';
                else if (idx === qz.selected) cls = 'wrong';
              }
              const label = ui.quizMode === 'id-en' ? `${opt.word} (${opt.pos})` : opt.meaning;
              return `
                <button type="button" class="option-btn ${cls}" data-vc-opt="${idx}" ${qz.answered ? 'disabled' : ''}>
                  <span class="badge badge-neutral">${String.fromCharCode(65 + idx)}</span>
                  <span>${u.escapeHtml(label)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          qz.answered
            ? `
              <div class="alert ${qz.selected === item.answerIdx ? 'alert-success' : 'alert-error'}">
                <div>
                  <strong>${qz.selected === item.answerIdx ? '✅ Tepat!' : '❌ Kurang tepat.'}</strong>
                  <strong>${u.escapeHtml(item.target.word)}</strong> = ${u.escapeHtml(item.target.meaning)}<br/>
                  <em>"${u.escapeHtml(item.target.example)}"</em>
                </div>
              </div>
              <button type="button" id="vc-quiz-next" class="btn btn-primary">
                ${qz.index === qz.questions.length - 1 ? 'Lihat Hasil Kuis →' : 'Soal Berikutnya →'}
              </button>
            `
            : ''
        }
      </div>
    `;
  }

  function renderSrsTab() {
    const u = window.App.utils;
    const state = window.App.storage.getState();
    const allVocab = window.AppData.vocabulary || [];
    const srsMap = state.progress.vocabulary.srs || {};
    const dueCards = getDueSrsCards();

    const mastered = Object.values(srsMap).filter((v) => v.box >= 3).length;
    const learning = Object.values(srsMap).filter((v) => v.box >= 1 && v.box < 3).length;
    const freshCount = allVocab.length - Object.keys(srsMap).length;

    const current = dueCards[0];

    return `
      <div class="grid-4 mb-2">
        <div class="card stat-card"><span class="stat-card-label">PERLU DIULANG</span><div class="stat-card-value" style="color:var(--primary);">${dueCards.length}</div></div>
        <div class="card stat-card"><span class="stat-card-label">DIKUASAI (BOX 3+)</span><div class="stat-card-value" style="color:var(--success);">${mastered}</div></div>
        <div class="card stat-card"><span class="stat-card-label">DIPELAJARI</span><div class="stat-card-value" style="color:var(--warning);">${learning}</div></div>
        <div class="card stat-card"><span class="stat-card-label">KATA BARU</span><div class="stat-card-value">${freshCount}</div></div>
      </div>

      ${
        !current
          ? `<div class="card text-center">
              <div style="font-size:2.6rem;">🎉</div>
              <h2>Semua Kartu SRS Hari Ini Sudah Tuntas!</h2>
              <p class="text-muted">Hebat! Kembalilah besok untuk mengulang kartu sesuai jadwal pengulangan berjarak, atau ubah filter level/tema di atas.</p>
            </div>`
          : `
            <div class="card" style="max-width:680px;margin:0 auto;">
              <div class="flex-between mb-2">
                <span class="badge ${u.getLevelBadgeClass(current.level)}">${u.getLevelShort(current.level)} · ${u.escapeHtml(current.theme)}</span>
                <span class="badge badge-info">Sesi Hari Ini: ${ui.srsReviewedToday} kartu diulas</span>
              </div>

              <div class="target-phrase-box">
                <span class="badge badge-neutral mb-1">${u.escapeHtml(current.pos)}</span>
                <div class="flashcard-word">${u.escapeHtml(current.word)}</div>
                <div class="target-ipa">${u.escapeHtml(current.ipa)}</div>
                <button type="button" id="srs-speak" class="btn btn-secondary btn-sm mt-1">🔊 Dengarkan</button>

                ${
                  ui.srsFlipped
                    ? `
                      <div class="mt-2" style="padding-top:14px;border-top:1px solid var(--border);">
                        <div style="font-size:1.45rem;font-weight:800;color:var(--success);">${u.escapeHtml(current.meaning)}</div>
                        <p class="mt-1" style="margin-bottom:4px;">"${u.escapeHtml(current.example)}"</p>
                        <small class="text-muted">${u.escapeHtml(current.exampleId)}</small>
                      </div>
                    `
                    : `
                      <div class="mt-3">
                        <button type="button" id="srs-reveal" class="btn btn-primary">👁️ Tampilkan Arti &amp; Contoh</button>
                      </div>
                    `
                }
              </div>

              ${
                ui.srsFlipped
                  ? `
                    <div class="mt-2 text-center">
                      <p class="text-muted" style="font-size:0.88rem;margin-bottom:10px;">Seberapa mudah kamu mengingat kata ini? Jadwal ulang akan diatur otomatis:</p>
                      <div class="btn-group" style="justify-content:center;">
                        <button type="button" class="btn btn-danger btn-sm" data-srs-rate="again">🔄 Ulangi Sekarang</button>
                        <button type="button" class="btn btn-secondary btn-sm" data-srs-rate="hard">😓 Sulit (1 Hari)</button>
                        <button type="button" class="btn btn-primary btn-sm" data-srs-rate="good">👍 Bagus (3 Hari)</button>
                        <button type="button" class="btn btn-success btn-sm" data-srs-rate="easy">🚀 Mudah (7+ Hari)</button>
                      </div>
                    </div>
                  `
                  : ''
              }
            </div>
          `
      }
    `;
  }

  function render(container) {
    const u = window.App.utils;
    const store = window.App.storage;
    const all = window.AppData.vocabulary || [];
    const themes = ['ALL'].concat(Array.from(new Set(all.map((w) => w.theme))));
    const words = getFilteredWords();

    let tabHtml = '';
    if (ui.tab === 'flashcard') tabHtml = renderFlashcardTab(container, words);
    else if (ui.tab === 'quiz') tabHtml = renderQuizTab();
    else tabHtml = renderSrsTab();

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🃏 Modul Kosakata (${all.length} Kata Pilihan)</h1>
          <p class="page-subtitle">Hafalkan kosakata per tema dengan flashcard 3D bersuara, kuis, dan sistem pengulangan berjarak (SRS).</p>
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button type="button" role="tab" class="tab-btn ${ui.tab === 'flashcard' ? 'active' : ''}" data-vtab="flashcard">🃏 Flashcard 3D</button>
        <button type="button" role="tab" class="tab-btn ${ui.tab === 'quiz' ? 'active' : ''}" data-vtab="quiz">🧠 Kuis Kosakata</button>
        <button type="button" role="tab" class="tab-btn ${ui.tab === 'srs' ? 'active' : ''}" data-vtab="srs">🔁 Pengulangan Berjarak (SRS)</button>
      </div>

      <div class="card mb-2">
        <div class="filter-bar" style="margin-bottom:0;">
          <div class="filter-pills" role="group" aria-label="Filter level kosakata">
            <button type="button" class="filter-pill ${ui.levelFilter === 'ALL' ? 'active' : ''}" data-vlvl="ALL">Semua Level</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'A1' ? 'active' : ''}" data-vlvl="A1">A1–A2</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'B1' ? 'active' : ''}" data-vlvl="B1">B1–B2</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'C1' ? 'active' : ''}" data-vlvl="C1">C1</button>
          </div>
          <select id="vc-theme-select" class="form-select compact" style="max-width:240px;" aria-label="Filter tema kosakata">
            ${themes.map((t) => `<option value="${u.escapeHtml(t)}" ${ui.themeFilter === t ? 'selected' : ''}>${t === 'ALL' ? 'Semua Tema (9 Tema)' : u.escapeHtml(t)}</option>`).join('')}
          </select>
        </div>
      </div>

      ${tabHtml}
    `;

    // Bind tabs & filter
    container.querySelectorAll('[data-vtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.tab = btn.getAttribute('data-vtab');
        ui.flipped = false;
        ui.srsFlipped = false;
        render(container);
      });
    });

    container.querySelectorAll('[data-vlvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.levelFilter = btn.getAttribute('data-vlvl');
        ui.cardIndex = 0;
        ui.flipped = false;
        ui.srsFlipped = false;
        render(container);
      });
    });

    container.querySelector('#vc-theme-select').addEventListener('change', (e) => {
      ui.themeFilter = e.target.value;
      ui.cardIndex = 0;
      ui.flipped = false;
      ui.srsFlipped = false;
      render(container);
    });

    // Event Flashcard
    if (ui.tab === 'flashcard' && words.length) {
      const card = words[ui.cardIndex];
      const fcEl = container.querySelector('#vc-flashcard');
      const doFlip = () => {
        ui.flipped = !ui.flipped;
        render(container);
      };
      if (fcEl) {
        fcEl.addEventListener('click', (e) => {
          if (e.target.closest('button')) return;
          doFlip();
        });
        fcEl.addEventListener('keydown', (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            doFlip();
          }
        });
      }
      const flipBtn = container.querySelector('#vc-flip-btn');
      if (flipBtn) flipBtn.addEventListener('click', doFlip);

      const speakWord = container.querySelector('#vc-speak-word');
      if (speakWord) speakWord.addEventListener('click', () => window.App.speech.speak(card.word));

      const speakEx = container.querySelector('#vc-speak-example');
      if (speakEx) speakEx.addEventListener('click', () => window.App.speech.speak(card.example));

      const prevBtn = container.querySelector('#vc-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          ui.cardIndex = Math.max(0, ui.cardIndex - 1);
          ui.flipped = false;
          render(container);
        });
      }
      const nextBtn = container.querySelector('#vc-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          ui.cardIndex = Math.min(words.length - 1, ui.cardIndex + 1);
          ui.flipped = false;
          render(container);
        });
      }
    }

    // Event Kuis Kosakata
    if (ui.tab === 'quiz') {
      container.querySelectorAll('[data-qmode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ui.quizMode = btn.getAttribute('data-qmode');
          render(container);
        });
      });
      const startBtn = container.querySelector('#vc-start-quiz');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          startQuiz();
          render(container);
          if (ui.quizMode === 'audio' && ui.quiz && ui.quiz.questions[0]) {
            window.App.speech.speak(ui.quiz.questions[0].target.word);
          }
        });
      }
      const resetBtn = container.querySelector('#vc-reset-quiz');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          ui.quiz = null;
          render(container);
        });
      }

      if (ui.quiz && !ui.quiz.finished) {
        const curItem = ui.quiz.questions[ui.quiz.index];
        const audioBtn = container.querySelector('#vc-quiz-audio');
        if (audioBtn) audioBtn.addEventListener('click', () => window.App.speech.speak(curItem.target.word));

        container.querySelectorAll('[data-vc-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-vc-opt'));
            ui.quiz.selected = idx;
            ui.quiz.answered = true;
            if (idx === curItem.answerIdx) ui.quiz.correct++;
            render(container);
          });
        });

        const nextBtn = container.querySelector('#vc-quiz-next');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (ui.quiz.index < ui.quiz.questions.length - 1) {
              ui.quiz.index++;
              ui.quiz.answered = false;
              ui.quiz.selected = null;
              render(container);
              if (ui.quizMode === 'audio') {
                window.App.speech.speak(ui.quiz.questions[ui.quiz.index].target.word);
              }
            } else {
              ui.quiz.finished = true;
              const pct = Math.round((ui.quiz.correct / ui.quiz.questions.length) * 100);
              store.recordResult({
                skill: 'vocabulary',
                itemId: 'vocab-quiz-' + ui.quizMode,
                title: `Kuis Kosakata (${ui.quizMode.toUpperCase()})`,
                level: ui.levelFilter === 'ALL' ? store.getState().profile.level : ui.levelFilter,
                score: pct,
                passed: pct >= 70,
                xp: pct >= 70 ? 30 : 15
              });
              render(container);
            }
          });
        }
      }
    }

    // Event SRS
    if (ui.tab === 'srs') {
      const dueCards = getDueSrsCards();
      const current = dueCards[0];
      if (current) {
        const srsSpeak = container.querySelector('#srs-speak');
        if (srsSpeak) srsSpeak.addEventListener('click', () => window.App.speech.speak(current.word));

        const srsReveal = container.querySelector('#srs-reveal');
        if (srsReveal) {
          srsReveal.addEventListener('click', () => {
            ui.srsFlipped = true;
            render(container);
          });
        }

        container.querySelectorAll('[data-srs-rate]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const quality = btn.getAttribute('data-srs-rate');
            store.updateVocabSRS(current.id, quality);
            ui.srsFlipped = false;
            ui.srsReviewedToday++;
            render(container);
          });
        });
      }
    }
  }

  window.App.modules.vocabulary = { render };
})();
