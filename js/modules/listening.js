/* ==========================================================================
   js/modules/listening.js — Modul Listening (30 Materi, 4 Tipe Latihan)
   Pemutar Web SpeechSynthesis (US/UK, 0.75x/1x/1.25x, Putar/Jeda/Ulang),
   MCQ, Dictation (diff kata), Dialog 2 pembicara, Lirik/Teks Rumpang, Transkrip
   ========================================================================== */

(function () {
  'use strict';

  const ui = {
    levelFilter: 'ALL',
    typeFilter: 'ALL',
    selectedId: null,
    rate: 1,
    accent: 'en-US',
    isPlaying: false,
    isPaused: false,
    activeLineIndex: -1,
    // State jawaban item aktif
    mcqAnswers: {},
    dictationText: '',
    clozeValues: [],
    submitted: false,
    lastScore: 0,
    lastDiff: null,
    showTranscript: false
  };

  function getTypeName(type) {
    const map = {
      mcq: '🎧 Dengar & Pilih',
      dictation: '⌨️ Dictation (Tulis Ulang)',
      dialogue: '💬 Dialog Pemahaman',
      cloze: '🎵 Lengkapi Lirik/Teks'
    };
    return map[type] || type;
  }

  function resetItemState(item) {
    window.App.speech.stopSpeaking();
    ui.isPlaying = false;
    ui.isPaused = false;
    ui.activeLineIndex = -1;
    ui.mcqAnswers = {};
    ui.dictationText = '';
    ui.clozeValues = item && item.blanks ? item.blanks.map(() => '') : [];
    ui.submitted = false;
    ui.lastScore = 0;
    ui.lastDiff = null;
    ui.showTranscript = false;
  }

  function renderList(container) {
    const u = window.App.utils;
    const state = window.App.storage.getState();
    const list = window.AppData.listening || [];

    const filtered = list.filter((item) => {
      if (ui.levelFilter !== 'ALL' && item.level !== ui.levelFilter) return false;
      if (ui.typeFilter !== 'ALL' && item.type !== ui.typeFilter) return false;
      return true;
    });

    const doneCount = Object.keys(state.progress.listening).length;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🎧 Modul Listening (${list.length} Materi)</h1>
          <p class="page-subtitle">Latih pemahaman mendengar dengan suara aksen Amerika/Inggris, pengatur kecepatan, dan transkrip.</p>
        </div>
        <div class="stat-pill stat-xp">✅ Selesai: ${doneCount} / ${list.length}</div>
      </div>

      ${
        !window.App.speech.isSynthesisSupported()
          ? `<div class="alert alert-warning">⚠️ Browser Anda tidak mendukung Web SpeechSynthesis (audio otomatis). Disarankan memakai Google Chrome / Edge. Anda tetap dapat menggunakan tombol Teks Alternatif di dalam materi.</div>`
          : ''
      }

      <div class="card mb-3">
        <div class="filter-bar">
          <div class="filter-pills" role="group" aria-label="Filter level listening">
            <button type="button" class="filter-pill ${ui.levelFilter === 'ALL' ? 'active' : ''}" data-lvl="ALL">Semua Level</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'A1' ? 'active' : ''}" data-lvl="A1">Pemula (A1–A2)</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'B1' ? 'active' : ''}" data-lvl="B1">Menengah (B1–B2)</button>
            <button type="button" class="filter-pill ${ui.levelFilter === 'C1' ? 'active' : ''}" data-lvl="C1">Mahir (C1)</button>
          </div>
          <select id="lis-type-filter" class="form-select compact" style="max-width:240px;" aria-label="Filter jenis latihan listening">
            <option value="ALL" ${ui.typeFilter === 'ALL' ? 'selected' : ''}>Semua Jenis Latihan</option>
            <option value="mcq" ${ui.typeFilter === 'mcq' ? 'selected' : ''}>Dengar &amp; Pilih Jawaban</option>
            <option value="dictation" ${ui.typeFilter === 'dictation' ? 'selected' : ''}>Dictation (Tulis Ulang)</option>
            <option value="dialogue" ${ui.typeFilter === 'dialogue' ? 'selected' : ''}>Dialog Pendek</option>
            <option value="cloze" ${ui.typeFilter === 'cloze' ? 'selected' : ''}>Lengkapi Lirik / Teks Rumpang</option>
          </select>
        </div>
      </div>

      <div class="grid-3">
        ${filtered
          .map((item) => {
            const prog = state.progress.listening[item.id];
            return `
              <article class="card topic-card ${prog && prog.passed ? 'completed' : ''}" tabindex="0" role="button" data-open-lis="${item.id}">
                <div>
                  <div class="flex-between mb-1">
                    <span class="badge ${u.getLevelBadgeClass(item.level)}">${u.getLevelShort(item.level)}</span>
                    <span class="badge ${prog ? (prog.passed ? 'badge-success' : 'badge-warning') : 'badge-neutral'}">
                      ${prog ? `Skor ${prog.bestScore}%` : 'Baru'}
                    </span>
                  </div>
                  <h3 style="font-size:1.05rem;margin-bottom:6px;">${u.escapeHtml(item.title)}</h3>
                  <small style="color:var(--clr-listening);font-weight:700;">${getTypeName(item.type)}</small>
                </div>
                <div class="flex-between mt-1" style="font-size:0.84rem;font-weight:700;color:var(--primary);">
                  <span>Mulai Dengarkan</span>
                  <span aria-hidden="true">→</span>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelectorAll('[data-lvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.levelFilter = btn.getAttribute('data-lvl');
        render(container);
      });
    });

    container.querySelector('#lis-type-filter').addEventListener('change', (e) => {
      ui.typeFilter = e.target.value;
      render(container);
    });

    container.querySelectorAll('[data-open-lis]').forEach((card) => {
      const open = () => {
        const id = card.getAttribute('data-open-lis');
        const found = list.find((x) => x.id === id);
        ui.selectedId = id;
        ui.accent = state.profile.accent || 'en-US';
        resetItemState(found);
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

  function playItemAudio(item, container) {
    const speech = window.App.speech;
    const u = window.App.utils;

    const updateWave = (playing) => {
      ui.isPlaying = playing;
      const wave = container.querySelector('#lis-wave');
      const status = container.querySelector('#lis-audio-status');
      if (wave) wave.classList.toggle('playing', playing);
      if (status) status.textContent = playing ? 'Sedang memutar audio...' : 'Siap diputar';
    };

    if (item.type === 'dialogue' && Array.isArray(item.dialogue)) {
      speech.speakDialogue(item.dialogue, {
        lang: ui.accent,
        rate: ui.rate,
        onStart: () => updateWave(true),
        onLineChange: (idx, line) => {
          ui.activeLineIndex = idx;
          const status = container.querySelector('#lis-audio-status');
          if (status) status.textContent = `Berbicara: ${line.speaker} (Baris ${idx + 1}/${item.dialogue.length})`;
        },
        onEnd: () => {
          ui.isPaused = false;
          ui.activeLineIndex = -1;
          updateWave(false);
        },
        onError: (msg) => {
          updateWave(false);
          u.showToast(msg, 'warning');
        }
      });
    } else {
      speech.speak(item.audioText, {
        lang: ui.accent,
        rate: ui.rate,
        onStart: () => updateWave(true),
        onEnd: () => {
          ui.isPaused = false;
          updateWave(false);
        },
        onError: (msg) => {
          updateWave(false);
          u.showToast(msg, 'warning');
        }
      });
    }
  }

  function renderDetail(container, item) {
    const u = window.App.utils;
    const store = window.App.storage;
    const speechSupported = window.App.speech.isSynthesisSupported();

    // Bangun bagian soal sesuai jenis latihan
    let exerciseHtml = '';

    if (item.type === 'mcq' || item.type === 'dialogue') {
      exerciseHtml = item.questions
        .map((q, qIdx) => {
          const picked = ui.mcqAnswers[qIdx];
          return `
            <div class="card mb-2">
              <h3 style="font-size:1.08rem;margin-bottom:10px;">Pertanyaan ${qIdx + 1}: ${u.escapeHtml(q.prompt)}</h3>
              <div class="option-list">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = '';
                    if (ui.submitted) {
                      if (oIdx === q.answer) cls = 'correct';
                      else if (oIdx === picked) cls = 'wrong';
                    } else if (oIdx === picked) {
                      cls = 'selected';
                    }
                    return `
                      <button type="button" class="option-btn ${cls}" data-q="${qIdx}" data-o="${oIdx}" ${ui.submitted ? 'disabled' : ''}>
                        <span class="badge badge-neutral">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${u.escapeHtml(opt)}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
              ${
                ui.submitted
                  ? `<div class="alert ${picked === q.answer ? 'alert-success' : 'alert-error'} mt-1" style="margin-bottom:0;">
                      ${picked === q.answer ? '✅ Benar!' : `❌ Kurang tepat. Kunci: <strong>${u.escapeHtml(q.options[q.answer])}</strong>.`}
                      <br/>💡 ${u.escapeHtml(q.explanation)}
                    </div>`
                  : ''
              }
            </div>
          `;
        })
        .join('');
    } else if (item.type === 'dictation') {
      exerciseHtml = `
        <div class="card mb-2">
          <label for="lis-dictation-input" style="font-weight:700;display:block;margin-bottom:8px;">
            Ketik kalimat yang kamu dengar di kotak bawah:
          </label>
          <textarea id="lis-dictation-input" class="form-textarea" style="min-height:110px;" placeholder="Dengarkan audio lalu ketik kalimat bahasa Inggris di sini..." ${ui.submitted ? 'disabled' : ''}>${u.escapeHtml(ui.dictationText)}</textarea>
          ${
            ui.submitted && ui.lastDiff
              ? `
                <div class="mt-2">
                  <h4>Hasil Perbandingan Kata (Akurasi: ${ui.lastScore}%)</h4>
                  <p class="text-muted" style="font-size:0.86rem;">
                    <span class="diff-word diff-ok">Hijau = Tepat</span>
                    <span class="diff-word diff-wrong">Merah = Salah/Berlebih</span>
                    <span class="diff-word diff-miss">Kuning = Terlewat</span>
                  </p>
                  ${u.renderDiffHtml(ui.lastDiff.tokens)}
                  <div class="mt-2"><strong>Teks Target Benar:</strong> ${u.escapeHtml(item.transcript)}</div>
                </div>
              `
              : ''
          }
        </div>
      `;
    } else if (item.type === 'cloze') {
      // Ganti penanda [0], [1], dst dengan kotak input
      const renderedPassage = u.escapeHtml(item.clozeTemplate).replace(/\[(\d+)\]/g, (_, numStr) => {
        const idx = Number(numStr);
        const val = ui.clozeValues[idx] || '';
        const expected = item.blanks[idx] || '';
        let cls = '';
        let suffix = '';
        if (ui.submitted) {
          const ok = u.normalizeText(val) === u.normalizeText(expected);
          cls = ok ? 'correct' : 'wrong';
          if (!ok) {
            suffix = ` <strong style="color:var(--success);font-size:0.9rem;">(${u.escapeHtml(expected)})</strong>`;
          }
        }
        return `<input type="text" class="cloze-input ${cls}" data-cloze-idx="${idx}" value="${u.escapeHtml(val)}" placeholder="kata ${idx + 1}" aria-label="Isian rumpang nomor ${idx + 1}" ${ui.submitted ? 'disabled' : ''} />${suffix}`;
      });

      exerciseHtml = `
        <div class="card mb-2">
          <h3 style="margin-bottom:10px;">Lengkapi Kata yang Hilang Sambil Mendengarkan:</h3>
          <div class="cloze-passage">${renderedPassage}</div>
        </div>
      `;
    }

    // Siapkan HTML Transkrip (hanya dapat dibuka setelah menjawab atau jika TTS tidak didukung)
    const transcriptBody =
      item.type === 'dialogue'
        ? item.dialogue
            .map((line) => `<p style="margin-bottom:6px;"><strong>${u.escapeHtml(line.speaker)}:</strong> ${u.escapeHtml(line.text)}</p>`)
            .join('')
        : `<p>${u.escapeHtml(item.transcript)}</p>`;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <button type="button" id="lis-back" class="btn btn-secondary btn-sm mb-1">← Daftar Materi Listening</button>
          <h1 class="page-title">${u.escapeHtml(item.title)}</h1>
          <div class="flex-row">
            <span class="badge ${u.getLevelBadgeClass(item.level)}">${u.getLevelLabel(item.level)}</span>
            <span class="badge badge-info">${getTypeName(item.type)}</span>
          </div>
        </div>
      </div>

      <p class="mb-2">${u.escapeHtml(item.instruction)}</p>

      <!-- Pemutar Audio Web SpeechSynthesis -->
      <section class="audio-player-card" aria-label="Kontrol pemutar audio listening">
        <div class="flex-between mb-2">
          <div class="flex-row">
            <strong>🔊 Pemutar Audio Latihan</strong>
            <span id="lis-wave" class="sound-wave ${ui.isPlaying ? 'playing' : ''}" aria-hidden="true">
              <span></span><span></span><span></span><span></span>
            </span>
          </div>
          <span id="lis-audio-status" class="text-muted" style="font-size:0.86rem;font-weight:700;">
            ${speechSupported ? 'Siap diputar' : 'Audio tidak didukung browser'}
          </span>
        </div>

        <div class="audio-controls">
          <button type="button" id="lis-play" class="btn btn-primary">▶ Putar</button>
          <button type="button" id="lis-pause" class="btn btn-secondary">⏸ Jeda/Lanjut</button>
          <button type="button" id="lis-replay" class="btn btn-secondary">🔄 Ulang</button>
          <button type="button" id="lis-stop" class="btn btn-secondary">⏹ Stop</button>

          <div class="filter-pills" role="group" aria-label="Kecepatan suara">
            <button type="button" class="filter-pill ${ui.rate === 0.75 ? 'active' : ''}" data-rate="0.75">0.75x</button>
            <button type="button" class="filter-pill ${ui.rate === 1 ? 'active' : ''}" data-rate="1">1x</button>
            <button type="button" class="filter-pill ${ui.rate === 1.25 ? 'active' : ''}" data-rate="1.25">1.25x</button>
          </div>

          <select id="lis-accent" class="form-select compact" style="width:auto;" aria-label="Pilih aksen bahasa Inggris">
            <option value="en-US" ${ui.accent === 'en-US' ? 'selected' : ''}>🇺🇸 Amerika (US)</option>
            <option value="en-GB" ${ui.accent === 'en-GB' ? 'selected' : ''}>🇬🇧 Inggris (UK)</option>
          </select>
        </div>
      </section>

      ${exerciseHtml}

      <!-- Tombol Periksa / Ulangi & Hasil -->
      <div class="card mb-2">
        ${
          ui.submitted
            ? `
              <div class="alert ${ui.lastScore >= 70 ? 'alert-success' : 'alert-warning'}">
                <span aria-hidden="true">${ui.lastScore >= 70 ? '🎉' : '💪'}</span>
                <div>
                  <strong>Skor Kamu: ${ui.lastScore}%</strong> —
                  ${ui.lastScore >= 70 ? 'Hebat! Pemahaman mendengarmu sangat baik.' : 'Terus berlatih! Dengarkan lagi sambil membaca transkrip di bawah.'}
                </div>
              </div>
              <div class="btn-group">
                <button type="button" id="lis-retry" class="btn btn-primary">🔄 Coba Lagi</button>
                <button type="button" id="lis-toggle-transcript" class="btn btn-outline">
                  ${ui.showTranscript ? '🙈 Sembunyikan Transkrip' : '📄 Buka Transkrip & Terjemahan'}
                </button>
              </div>
            `
            : `
              <div class="flex-between">
                <button type="button" id="lis-submit" class="btn btn-primary">✅ Periksa Jawaban</button>
                ${
                  !speechSupported
                    ? `<button type="button" id="lis-toggle-transcript" class="btn btn-secondary btn-sm">📄 Mode Alternatif: Lihat Teks</button>`
                    : `<small class="text-muted">🔒 Transkrip &amp; terjemahan dapat dibuka setelah kamu memeriksa jawaban.</small>`
                }
              </div>
            `
        }

        ${
          ui.showTranscript
            ? `
              <div class="mt-2" style="padding:14px;border-radius:var(--radius-sm);background:var(--surface-alt);border:1px solid var(--border);">
                <h4 style="margin-bottom:8px;">📄 Transkrip Bahasa Inggris</h4>
                ${transcriptBody}
                <h4 class="mt-2" style="margin-bottom:6px;">🇮🇩 Terjemahan Bahasa Indonesia</h4>
                <p class="text-muted" style="margin:0;">${u.escapeHtml(item.translation)}</p>
              </div>
            `
            : ''
        }
      </div>
    `;

    // Bind navigasi kembali
    container.querySelector('#lis-back').addEventListener('click', () => {
      window.App.speech.stopSpeaking();
      ui.selectedId = null;
      render(container);
    });

    // Bind kontrol audio
    container.querySelector('#lis-play').addEventListener('click', () => playItemAudio(item, container));
    container.querySelector('#lis-replay').addEventListener('click', () => playItemAudio(item, container));
    container.querySelector('#lis-stop').addEventListener('click', () => {
      window.App.speech.stopSpeaking();
      ui.isPlaying = false;
      ui.isPaused = false;
      const wave = container.querySelector('#lis-wave');
      if (wave) wave.classList.remove('playing');
      const status = container.querySelector('#lis-audio-status');
      if (status) status.textContent = 'Dihentikan';
    });
    container.querySelector('#lis-pause').addEventListener('click', () => {
      if (!ui.isPlaying) return;
      if (ui.isPaused) {
        window.App.speech.resumeSpeaking();
        ui.isPaused = false;
        const wave = container.querySelector('#lis-wave');
        if (wave) wave.classList.add('playing');
      } else {
        window.App.speech.pauseSpeaking();
        ui.isPaused = true;
        const wave = container.querySelector('#lis-wave');
        if (wave) wave.classList.remove('playing');
      }
    });

    container.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.rate = Number(btn.getAttribute('data-rate'));
        render(container);
      });
    });

    container.querySelector('#lis-accent').addEventListener('change', (e) => {
      ui.accent = e.target.value;
    });

    // Bind interaksi jawaban sesuai tipe
    if (item.type === 'mcq' || item.type === 'dialogue') {
      container.querySelectorAll('[data-q]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qIdx = Number(btn.getAttribute('data-q'));
          const oIdx = Number(btn.getAttribute('data-o'));
          ui.mcqAnswers[qIdx] = oIdx;
          render(container);
        });
      });
    } else if (item.type === 'dictation') {
      const ta = container.querySelector('#lis-dictation-input');
      if (ta) {
        ta.addEventListener('input', () => {
          ui.dictationText = ta.value;
        });
      }
    } else if (item.type === 'cloze') {
      container.querySelectorAll('[data-cloze-idx]').forEach((inp) => {
        inp.addEventListener('input', () => {
          ui.clozeValues[Number(inp.getAttribute('data-cloze-idx'))] = inp.value;
        });
      });
    }

    // Bind Submit Jawaban
    const submitBtn = container.querySelector('#lis-submit');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        let score = 0;

        if (item.type === 'mcq' || item.type === 'dialogue') {
          const answeredAll = item.questions.every((_, i) => ui.mcqAnswers[i] !== undefined);
          if (!answeredAll) {
            u.showToast('Jawab semua pertanyaan terlebih dahulu sebelum memeriksa.', 'warning');
            return;
          }
          const right = item.questions.filter((q, i) => ui.mcqAnswers[i] === q.answer).length;
          score = Math.round((right / item.questions.length) * 100);
        } else if (item.type === 'dictation') {
          if (!ui.dictationText.trim()) {
            u.showToast('Ketik kalimat yang kamu dengar terlebih dahulu.', 'warning');
            return;
          }
          const cmp = u.compareSentences(item.transcript, ui.dictationText);
          ui.lastDiff = cmp;
          score = cmp.score;
        } else if (item.type === 'cloze') {
          const right = item.blanks.filter(
            (expected, i) => u.normalizeText(ui.clozeValues[i]) === u.normalizeText(expected)
          ).length;
          score = Math.round((right / item.blanks.length) * 100);
        }

        ui.submitted = true;
        ui.lastScore = score;
        store.recordResult({
          skill: 'listening',
          itemId: item.id,
          title: `Listening: ${item.title}`,
          level: item.level,
          score: score,
          passed: score >= 70,
          xp: score >= 70 ? 35 : 15
        });
        render(container);
      });
    }

    const retryBtn = container.querySelector('#lis-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        resetItemState(item);
        render(container);
      });
    }

    const trBtn = container.querySelector('#lis-toggle-transcript');
    if (trBtn) {
      trBtn.addEventListener('click', () => {
        ui.showTranscript = !ui.showTranscript;
        render(container);
      });
    }
  }

  function render(container, params) {
    if (params && params.itemId) {
      const found = (window.AppData.listening || []).find((x) => x.id === params.itemId);
      if (found) {
        ui.selectedId = found.id;
        resetItemState(found);
      }
    }

    if (ui.selectedId) {
      const item = (window.AppData.listening || []).find((x) => x.id === ui.selectedId);
      if (item) {
        renderDetail(container, item);
        return;
      }
      ui.selectedId = null;
    }

    renderList(container);
  }

  window.App.modules.listening = { render };
})();
