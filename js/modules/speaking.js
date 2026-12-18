/* ==========================================================================
   js/modules/speaking.js — Modul Speaking Lengkap
   Pelafalan (90 item = 30/level), Baca Paragraf, Tongue Twister, Role Play,
   Pertanyaan Lisan (Q&A), Panduan Pelafalan, & Frasa Sehari-hari + Mode Alternatif
   ========================================================================== */

(function () {
  'use strict';

  const ui = {
    subTab: 'pronunciation', // 'pronunciation' | 'paragraphs' | 'twisters' | 'roleplay' | 'qa' | 'guide' | 'phrases'
    levelFilter: null,
    pronIndex: 0,
    parIndex: 0,
    twIndex: 0,
    rpId: 'rp-restaurant',
    rpTurnIndex: 0,
    rpTurnScores: [],
    qaIndex: 0,
    phraseSitIndex: 0,
    // State perekaman / penilaian
    isRecording: false,
    interimText: '',
    lastSpoken: '',
    lastResult: null,
    speechError: '',
    altMode: false,
    altInput: '',
    showQaSample: false
  };

  function clearSpeechFeedback() {
    window.App.speech.stopRecognition();
    window.App.speech.stopSpeaking();
    ui.isRecording = false;
    ui.interimText = '';
    ui.lastSpoken = '';
    ui.lastResult = null;
    ui.speechError = '';
    ui.altInput = '';
  }

  /**
   * Memulai perekaman SpeechRecognition dan mengevaluasi terhadap targetText atau mode QA
   */
  function startVoiceCapture(container, { targetText, itemId, title, level, qaItem, onDone }) {
    const speech = window.App.speech;
    const u = window.App.utils;
    const store = window.App.storage;

    if (ui.isRecording) {
      speech.stopRecognition();
      ui.isRecording = false;
      render(container);
      return;
    }

    ui.speechError = '';
    ui.interimText = 'Mendengarkan... Silakan mulai berbicara.';
    ui.lastResult = null;
    ui.isRecording = true;
    render(container);

    const started = speech.startRecognition({
      continuous: !!qaItem || (targetText && targetText.length > 120),
      interimResults: true,
      onInterim: (txt) => {
        ui.interimText = txt || 'Mendengarkan...';
        const el = document.getElementById('sp-live-transcript');
        if (el) el.textContent = ui.interimText;
      },
      onResult: (finalText) => {
        ui.lastSpoken = finalText;
        evaluateSpokenText(finalText, { targetText, itemId, title, level, qaItem, onDone });
      },
      onError: (msg, code) => {
        ui.isRecording = false;
        ui.speechError = msg;
        if (code === 'unsupported' || code === 'not-allowed' || code === 'audio-capture') {
          ui.altMode = true;
        }
        u.showToast(msg, 'warning');
        render(container);
      },
      onEnd: (finalText) => {
        ui.isRecording = false;
        if (finalText && !ui.lastResult) {
          ui.lastSpoken = finalText;
          evaluateSpokenText(finalText, { targetText, itemId, title, level, qaItem, onDone });
        }
        render(container);
      }
    });

    if (!started) {
      ui.isRecording = false;
      ui.altMode = true;
      render(container);
    }
  }

  /**
   * Mengevaluasi teks hasil suara (atau mode alternatif) terhadap target
   */
  function evaluateSpokenText(spokenText, { targetText, itemId, title, level, qaItem, onDone }) {
    const u = window.App.utils;
    const store = window.App.storage;

    if (qaItem) {
      const words = u.tokenizeWords(spokenText);
      const matchedKw = qaItem.keywords.filter((k) => words.includes(k.toLowerCase()));
      const lenScore = Math.min(60, Math.round((words.length / qaItem.minWords) * 60));
      const kwScore = Math.min(40, Math.round((matchedKw.length / Math.max(1, qaItem.keywords.length - 1)) * 40));
      const totalScore = Math.min(100, Math.max(20, lenScore + kwScore));
      ui.lastResult = {
        isQa: true,
        score: totalScore,
        wordCount: words.length,
        matchedKw: matchedKw
      };
      store.recordResult({
        skill: 'speaking',
        itemId: itemId,
        title: title,
        level: level,
        score: totalScore,
        passed: totalScore >= 70,
        xp: totalScore >= 70 ? 30 : 15
      });
    } else if (targetText) {
      const cmp = u.compareSentences(targetText, spokenText);
      ui.lastResult = cmp;
      store.recordResult({
        skill: 'speaking',
        itemId: itemId,
        title: title,
        level: level,
        score: cmp.score,
        passed: cmp.score >= 70,
        xp: cmp.score >= 75 ? 25 : 12
      });
      if (typeof onDone === 'function') onDone(cmp.score);
    }
  }

  /**
   * Komponen kotak evaluasi suara & mode alternatif yang dipakai lintas sub-tab
   */
  function renderRecorderBox({ targetText, qaItem }) {
    const u = window.App.utils;
    const recSupported = window.App.speech.isRecognitionSupported();

    return `
      <div class="card mt-2" style="background:var(--surface-alt);">
        <div class="flex-between mb-2">
          <strong>🎙️ Latihan Ucapkan &amp; Cek Kemiripan</strong>
          <button type="button" id="sp-toggle-alt" class="btn btn-secondary btn-sm">
            ${ui.altMode ? '🎙️ Kembali ke Mode Mikrofon' : '⌨️ Mode Alternatif (Tanpa Mikrofon)'}
          </button>
        </div>

        ${
          !recSupported || ui.speechError
            ? `<div class="alert alert-warning" style="margin-bottom:12px;">
                <span aria-hidden="true">ℹ️</span>
                <div>
                  ${u.escapeHtml(ui.speechError || 'Browser ini belum mendukung SpeechRecognition otomatis. Gunakan Google Chrome / Edge agar mikrofon bekerja, atau pakai Mode Alternatif di bawah!')}
                </div>
              </div>`
            : ''
        }

        ${
          !ui.altMode
            ? `
              <div class="text-center" style="padding:10px 0;">
                <button type="button" id="sp-mic-btn" class="mic-btn ${ui.isRecording ? 'recording' : ''}" aria-label="${ui.isRecording ? 'Hentikan rekaman suara' : 'Mulai rekam suara'}">
                  ${ui.isRecording ? '⏹' : '🎙️'}
                </button>
                <p id="sp-live-transcript" class="mt-1" style="font-weight:600;min-height:24px;">
                  ${u.escapeHtml(ui.isRecording ? ui.interimText : ui.lastSpoken ? `Hasil suara terdeteksi: "${ui.lastSpoken}"` : 'Tekan tombol mikrofon lalu ucapkan kalimat dengan jelas.')}
                </p>
              </div>
            `
            : `
              <div>
                <p class="text-muted" style="font-size:0.9rem;">
                  <strong>Mode Alternatif Aktif:</strong> Dengarkan contoh audio di atas lalu ucapkan keras-keras secara mandiri. Kamu bisa mengetik apa yang kamu ucapkan untuk uji perbandingan kata, atau klik <em>"Saya Sudah Melafalkan"</em> untuk mencatat latihanmu.
                </p>
                <div class="flex-row">
                  <input type="text" id="sp-alt-input" class="form-input" style="flex:1;min-width:220px;" value="${u.escapeHtml(ui.altInput)}" placeholder="Ketik latihan kalimatmu di sini..." aria-label="Input mode alternatif speaking" />
                  <button type="button" id="sp-alt-check" class="btn btn-primary">Periksa Teks</button>
                  <button type="button" id="sp-alt-self" class="btn btn-success">✅ Saya Sudah Melafalkan</button>
                </div>
              </div>
            `
        }

        ${
          ui.lastResult
            ? ui.lastResult.isQa
              ? `
                <div class="alert ${ui.lastResult.score >= 70 ? 'alert-success' : 'alert-warning'} mt-2" style="margin-bottom:0;">
                  <div>
                    <strong>Skor Kelancaran &amp; Isi: ${ui.lastResult.score}%</strong> (${ui.lastResult.wordCount} kata terucap)<br/>
                    Kata kunci terpakai: ${ui.lastResult.matchedKw.length ? ui.lastResult.matchedKw.join(', ') : 'Belum ada (coba masukkan lebih banyak kata kunci panduan)'}.
                  </div>
                </div>
              `
              : `
                <div class="mt-2">
                  <div class="flex-between mb-1">
                    <strong>Skor Kemiripan Pelafalan:</strong>
                    <span class="badge ${ui.lastResult.score >= 75 ? 'badge-success' : 'badge-warning'}" style="font-size:1rem;">${ui.lastResult.score}%</span>
                  </div>
                  <p class="text-muted" style="font-size:0.84rem;margin-bottom:6px;">
                    <span class="diff-word diff-ok">Hijau = Tepat</span>
                    <span class="diff-word diff-miss">Kuning = Terlewat / Kurang Jelas</span>
                    <span class="diff-word diff-wrong">Merah = Kata Berbeda</span>
                  </p>
                  ${u.renderDiffHtml(ui.lastResult.tokens)}
                </div>
              `
            : ''
        }
      </div>
    `;
  }

  function bindRecorderEvents(container, opts) {
    const u = window.App.utils;
    const toggleAlt = container.querySelector('#sp-toggle-alt');
    if (toggleAlt) {
      toggleAlt.addEventListener('click', () => {
        window.App.speech.stopRecognition();
        ui.isRecording = false;
        ui.altMode = !ui.altMode;
        render(container);
      });
    }

    const micBtn = container.querySelector('#sp-mic-btn');
    if (micBtn) {
      micBtn.addEventListener('click', () => startVoiceCapture(container, opts));
    }

    const altInp = container.querySelector('#sp-alt-input');
    if (altInp) {
      altInp.addEventListener('input', () => {
        ui.altInput = altInp.value;
      });
    }

    const altCheck = container.querySelector('#sp-alt-check');
    if (altCheck) {
      altCheck.addEventListener('click', () => {
        if (!ui.altInput.trim()) {
          u.showToast('Ketik teks latihan terlebih dahulu.', 'warning');
          return;
        }
        ui.lastSpoken = ui.altInput.trim();
        evaluateSpokenText(ui.lastSpoken, opts);
        render(container);
      });
    }

    const altSelf = container.querySelector('#sp-alt-self');
    if (altSelf) {
      altSelf.addEventListener('click', () => {
        const refText = opts.targetText || (opts.qaItem ? opts.qaItem.sample : 'Good practice');
        ui.lastSpoken = '(Latihan lisan mandiri selesai)';
        evaluateSpokenText(refText, opts);
        u.showToast('Latihan pelafalan mandiri tercatat!', 'success');
        render(container);
      });
    }
  }

  function render(container) {
    const u = window.App.utils;
    const data = window.AppData.speaking || {};
    const state = window.App.storage.getState();
    if (!ui.levelFilter) {
      ui.levelFilter = state.profile.level || 'A1';
    }

    // Filter level untuk sub-tab berbasis level
    const pronList = (data.pronunciation || []).filter((x) => x.level === ui.levelFilter);
    const parList = (data.paragraphs || []).filter((x) => x.level === ui.levelFilter);
    const twList = (data.twisters || []).filter((x) => x.level === ui.levelFilter);
    const qaList = (data.qa || []).filter((x) => x.level === ui.levelFilter);

    if (ui.pronIndex >= pronList.length) ui.pronIndex = 0;
    if (ui.parIndex >= parList.length) ui.parIndex = 0;
    if (ui.twIndex >= twList.length) ui.twIndex = 0;
    if (ui.qaIndex >= qaList.length) ui.qaIndex = 0;

    let tabBody = '';
    let activeRecOpts = null;

    /* --- 1. SUB-TAB PELAFALAN (30 ITEM PER LEVEL = 90 ITEM) --- */
    if (ui.subTab === 'pronunciation' && pronList.length) {
      const item = pronList[ui.pronIndex];
      const prog = state.progress.speaking[item.id];
      activeRecOpts = { targetText: item.text, itemId: item.id, title: `Pelafalan: ${item.text.slice(0, 32)}`, level: item.level };

      tabBody = `
        <div class="card">
          <div class="flex-between mb-2">
            <span class="badge ${u.getLevelBadgeClass(item.level)}">Kalimat ${ui.pronIndex + 1} dari ${pronList.length} (${u.getLevelShort(item.level)})</span>
            ${prog ? `<span class="badge badge-success">Skor Terbaik: ${prog.bestScore}%</span>` : '<span class="badge badge-neutral">Belum Dilatih</span>'}
          </div>

          <div class="target-phrase-box">
            <div class="target-english">${u.escapeHtml(item.text)}</div>
            <div class="target-ipa">${u.escapeHtml(item.ipa)}</div>
            <div class="text-muted">${u.escapeHtml(item.idMeaning)}</div>
            <div class="mt-1"><span class="badge badge-info">🎯 Fokus: ${u.escapeHtml(item.focus)}</span></div>
            <div class="btn-group mt-2" style="justify-content:center;">
              <button type="button" id="sp-listen-norm" class="btn btn-primary">🔊 Dengar Contoh (1x)</button>
              <button type="button" id="sp-listen-slow" class="btn btn-secondary">🐢 Dengar Pelan (0.75x)</button>
            </div>
          </div>

          ${renderRecorderBox({ targetText: item.text })}

          <div class="flex-between mt-3">
            <button type="button" id="sp-prev" class="btn btn-secondary" ${ui.pronIndex === 0 ? 'disabled' : ''}>← Sebelumnya</button>
            <select id="sp-jump-select" class="form-select compact" style="max-width:260px;" aria-label="Pilih nomor kalimat pelafalan">
              ${pronList.map((p, i) => `<option value="${i}" ${i === ui.pronIndex ? 'selected' : ''}>#${i + 1}: ${u.escapeHtml(p.text.slice(0, 34))}...</option>`).join('')}
            </select>
            <button type="button" id="sp-next" class="btn btn-primary" ${ui.pronIndex >= pronList.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
          </div>
        </div>
      `;
    }

    /* --- 2. SUB-TAB BACA PARAGRAF --- */
    else if (ui.subTab === 'paragraphs' && parList.length) {
      const par = parList[ui.parIndex];
      activeRecOpts = { targetText: par.text, itemId: par.id, title: `Baca Paragraf: ${par.title}`, level: par.level };
      tabBody = `
        <div class="card">
          <div class="flex-between mb-2">
            <h2 style="margin:0;">📖 ${u.escapeHtml(par.title)}</h2>
            <span class="badge ${u.getLevelBadgeClass(par.level)}">Paragraf ${ui.parIndex + 1}/${parList.length}</span>
          </div>
          <p style="font-size:1.12rem;line-height:1.85;background:var(--surface-alt);padding:18px;border-radius:var(--radius-sm);">${u.escapeHtml(par.text)}</p>
          <div class="btn-group">
            <button type="button" id="sp-listen-norm" class="btn btn-primary">🔊 Dengar Model Bacaan</button>
            <button type="button" id="sp-listen-slow" class="btn btn-secondary">🐢 Versi Lambat (0.8x)</button>
          </div>
          ${renderRecorderBox({ targetText: par.text })}
          <div class="flex-between mt-3">
            <button type="button" id="sp-prev" class="btn btn-secondary" ${ui.parIndex === 0 ? 'disabled' : ''}>← Paragraf Sebelumnya</button>
            <button type="button" id="sp-next" class="btn btn-primary" ${ui.parIndex >= parList.length - 1 ? 'disabled' : ''}>Paragraf Berikutnya →</button>
          </div>
        </div>
      `;
    }

    /* --- 3. SUB-TAB TONGUE TWISTER --- */
    else if (ui.subTab === 'twisters' && twList.length) {
      const tw = twList[ui.twIndex];
      activeRecOpts = { targetText: tw.text, itemId: tw.id, title: `Tongue Twister (${tw.sound})`, level: tw.level };
      tabBody = `
        <div class="card">
          <div class="flex-between mb-2">
            <span class="badge badge-info">🌪️ Fokus Bunyi: ${u.escapeHtml(tw.sound)}</span>
            <span class="badge ${u.getLevelBadgeClass(tw.level)}">Tantangan ${ui.twIndex + 1}/${twList.length}</span>
          </div>
          <div class="target-phrase-box">
            <div class="target-english">${u.escapeHtml(tw.text)}</div>
            <p class="text-muted mt-1" style="margin-bottom:0;">💡 ${u.escapeHtml(tw.tip)}</p>
            <div class="btn-group mt-2" style="justify-content:center;">
              <button type="button" id="sp-listen-slow" class="btn btn-secondary">🐢 Pelan (0.75x)</button>
              <button type="button" id="sp-listen-norm" class="btn btn-primary">🔊 Normal (1x)</button>
              <button type="button" id="sp-listen-fast" class="btn btn-outline">⚡ Cepat (1.25x)</button>
            </div>
          </div>
          ${renderRecorderBox({ targetText: tw.text })}
          <div class="flex-between mt-3">
            <button type="button" id="sp-prev" class="btn btn-secondary" ${ui.twIndex === 0 ? 'disabled' : ''}>← Sebelumnya</button>
            <button type="button" id="sp-next" class="btn btn-primary" ${ui.twIndex >= twList.length - 1 ? 'disabled' : ''}>Tantangan Berikutnya →</button>
          </div>
        </div>
      `;
    }

    /* --- 4. SUB-TAB ROLE PLAY (PERCAKAPAN PERAN BERGANTIAN) --- */
    else if (ui.subTab === 'roleplay') {
      const scenarios = data.roleplays || [];
      const rp = scenarios.find((s) => s.id === ui.rpId) || scenarios[0];
      const finishedRp = ui.rpTurnIndex >= rp.turns.length;
      const turn = !finishedRp ? rp.turns[ui.rpTurnIndex] : null;

      if (turn) {
        activeRecOpts = {
          targetText: turn.user,
          itemId: `${rp.id}-t${ui.rpTurnIndex}`,
          title: `Role Play: ${rp.title}`,
          level: rp.level,
          onDone: (sc) => {
            ui.rpTurnScores[ui.rpTurnIndex] = sc;
          }
        };
      }

      tabBody = `
        <div class="card mb-2">
          <div class="filter-bar" style="margin-bottom:0;">
            <label for="rp-select" style="font-weight:700;">Pilih Skenario Percakapan:</label>
            <select id="rp-select" class="form-select" style="max-width:360px;">
              ${scenarios.map((s) => `<option value="${s.id}" ${s.id === rp.id ? 'selected' : ''}>[${u.getLevelShort(s.level)}] ${u.escapeHtml(s.situation)}: ${u.escapeHtml(s.title)}</option>`).join('')}
            </select>
            <button type="button" id="rp-restart" class="btn btn-secondary btn-sm">🔄 Ulangi Dialog</button>
          </div>
        </div>

        <div class="card">
          <div class="flex-between mb-2">
            <div>
              <h2 style="margin:0;">🎭 ${u.escapeHtml(rp.title)}</h2>
              <small class="text-muted">Peran Komputer: <strong>${u.escapeHtml(rp.aiRole)}</strong> · Peran Kamu: <strong>${u.escapeHtml(rp.userRole)}</strong></small>
            </div>
            <span class="badge badge-info">Giliran ${Math.min(ui.rpTurnIndex + 1, rp.turns.length)} / ${rp.turns.length}</span>
          </div>

          <div class="roleplay-chat">
            ${rp.turns
              .slice(0, Math.min(ui.rpTurnIndex + 1, rp.turns.length))
              .map((t, idx) => {
                const doneTurn = idx < ui.rpTurnIndex || ui.rpTurnScores[idx] !== undefined;
                return `
                  <div class="chat-bubble ai">
                    <div class="flex-between mb-1">
                      <strong>🤖 ${u.escapeHtml(rp.aiRole)}</strong>
                      <button type="button" class="btn btn-secondary btn-sm" data-rp-speak="${idx}">🔊 Dengar</button>
                    </div>
                    <div>${u.escapeHtml(t.ai)}</div>
                  </div>
                  <div class="chat-bubble user">
                    <strong>🧑 Giliranmu (${u.escapeHtml(rp.userRole)}):</strong>
                    <div style="font-size:1.05rem;font-weight:700;margin-top:4px;">"${u.escapeHtml(t.user)}"</div>
                    <small class="text-muted">Arti: ${u.escapeHtml(t.userId)}</small>
                    ${doneTurn && ui.rpTurnScores[idx] !== undefined ? `<div class="mt-1"><span class="badge badge-success">Skor giliran ini: ${ui.rpTurnScores[idx]}%</span></div>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>

          ${
            !finishedRp
              ? `
                ${renderRecorderBox({ targetText: turn.user })}
                <div class="flex-between mt-2">
                  <button type="button" id="rp-play-ai" class="btn btn-secondary">🔊 Putar Dialog ${u.escapeHtml(rp.aiRole)}</button>
                  <button type="button" id="rp-next-turn" class="btn btn-primary">
                    ${ui.rpTurnIndex === rp.turns.length - 1 ? 'Selesaikan Role Play ✓' : 'Lanjut Giliran Berikutnya →'}
                  </button>
                </div>
              `
              : `
                <div class="alert alert-success mt-2">
                  🎉 <strong>Role Play Selesai!</strong> Kamu berhasil menuntaskan seluruh percakapan "${u.escapeHtml(rp.title)}". Coba skenario lain untuk menambah kelancaran!
                </div>
              `
          }
        </div>
      `;
    }

    /* --- 5. SUB-TAB PERTANYAAN LISAN (Q&A) --- */
    else if (ui.subTab === 'qa' && qaList.length) {
      const qa = qaList[ui.qaIndex];
      activeRecOpts = { qaItem: qa, itemId: qa.id, title: `Q&A Speaking: ${qa.question.slice(0, 30)}`, level: qa.level };

      tabBody = `
        <div class="card">
          <div class="flex-between mb-2">
            <span class="badge ${u.getLevelBadgeClass(qa.level)}">Pertanyaan ${ui.qaIndex + 1}/${qaList.length} (${u.getLevelShort(qa.level)})</span>
            <span class="badge badge-neutral">Target: Min. ${qa.minWords} kata</span>
          </div>
          <div class="target-phrase-box">
            <div class="target-english">${u.escapeHtml(qa.question)}</div>
            <p class="text-muted mt-1">💡 Panduan: ${u.escapeHtml(qa.idHint)}</p>
            <div class="mt-1">
              <strong>Kata kunci yang disarankan:</strong>
              ${qa.keywords.map((k) => `<span class="badge badge-info" style="margin:2px;">${u.escapeHtml(k)}</span>`).join('')}
            </div>
            <div class="btn-group mt-2" style="justify-content:center;">
              <button type="button" id="sp-listen-norm" class="btn btn-primary">🔊 Dengarkan Pertanyaan</button>
              <button type="button" id="qa-toggle-sample" class="btn btn-outline">${ui.showQaSample ? '🙈 Sembunyikan Contoh' : '💡 Lihat Contoh Jawaban'}</button>
            </div>
          </div>

          ${
            ui.showQaSample
              ? `<div class="alert alert-info mt-2">
                  <div>
                    <strong>Contoh Jawaban:</strong><br/>"${u.escapeHtml(qa.sample)}"
                    <div class="mt-1"><button type="button" id="qa-speak-sample" class="btn btn-secondary btn-sm">🔊 Dengar Contoh Jawaban</button></div>
                  </div>
                </div>`
              : ''
          }

          ${renderRecorderBox({ qaItem: qa })}

          <div class="flex-between mt-3">
            <button type="button" id="sp-prev" class="btn btn-secondary" ${ui.qaIndex === 0 ? 'disabled' : ''}>← Pertanyaan Sebelumnya</button>
            <button type="button" id="sp-next" class="btn btn-primary" ${ui.qaIndex >= qaList.length - 1 ? 'disabled' : ''}>Pertanyaan Berikutnya →</button>
          </div>
        </div>
      `;
    }

    /* --- 6. SUB-TAB PANDUAN PELAFALAN BUNYI SULIT --- */
    else if (ui.subTab === 'guide') {
      const guides = data.guide || [];
      tabBody = `
        <div class="grid-2">
          ${guides
            .map(
              (g) => `
            <div class="card">
              <span class="badge badge-info mb-1">${u.escapeHtml(g.symbol)}</span>
              <h3 style="margin-bottom:6px;">${u.escapeHtml(g.title)}</h3>
              <p class="text-muted" style="font-size:0.92rem;">${u.escapeHtml(g.howTo)}</p>
              <strong style="font-size:0.86rem;display:block;margin-bottom:6px;">Pasangan Minimal (Klik untuk Bandingkan Bunyi):</strong>
              ${g.pairs
                .map(
                  (p) => `
                <div class="example-row" style="margin-bottom:6px;">
                  <div>
                    <strong>${u.escapeHtml(p.a)}</strong> vs <strong>${u.escapeHtml(p.b)}</strong>
                    <div class="text-muted" style="font-size:0.82rem;">${u.escapeHtml(p.note)}</div>
                  </div>
                  <div class="btn-group">
                    <button type="button" class="btn btn-secondary btn-sm" data-say-word="${u.escapeHtml(p.a)}">🔊 ${u.escapeHtml(p.a)}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-say-word="${u.escapeHtml(p.b)}">🔊 ${u.escapeHtml(p.b)}</button>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    /* --- 7. SUB-TAB FRASA PERCAKAPAN SEHARI-HARI --- */
    else if (ui.subTab === 'phrases') {
      const groups = data.phrases || [];
      const cur = groups[ui.phraseSitIndex] || groups[0];
      tabBody = `
        <div class="filter-pills mb-2" role="group" aria-label="Pilih situasi percakapan">
          ${groups
            .map(
              (g, idx) => `
            <button type="button" class="filter-pill ${idx === ui.phraseSitIndex ? 'active' : ''}" data-phrase-sit="${idx}">
              ${g.icon} ${u.escapeHtml(g.situation)}
            </button>
          `
            )
            .join('')}
        </div>
        <div class="card">
          <h2 class="mb-2">${cur.icon} Frasa Penting di Situasi: ${u.escapeHtml(cur.situation)}</h2>
          ${cur.items
            .map(
              (item) => `
            <div class="example-row">
              <div>
                <strong style="font-size:1.03rem;">${u.escapeHtml(item.en)}</strong>
                <div class="text-muted" style="font-size:0.9rem;">${u.escapeHtml(item.id)}</div>
              </div>
              <div class="btn-group">
                <button type="button" class="btn btn-primary btn-sm" data-say-word="${u.escapeHtml(item.en)}">🔊 Dengar</button>
                <button type="button" class="btn btn-secondary btn-sm" data-say-slow="${u.escapeHtml(item.en)}">🐢 Pelan</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    const needsLevelFilter = ['pronunciation', 'paragraphs', 'twisters', 'qa'].includes(ui.subTab);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🎙️ Modul Speaking</h1>
          <p class="page-subtitle">Latih pelafalan, intonasi, kelancaran, role play, dan percakapan sehari-hari dengan Web Speech API.</p>
        </div>
      </div>

      <div class="tabs" role="tablist" aria-label="Kategori latihan speaking">
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'pronunciation' ? 'active' : ''}" data-stab="pronunciation">🗣️ Pelafalan (90)</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'paragraphs' ? 'active' : ''}" data-stab="paragraphs">📖 Paragraf</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'twisters' ? 'active' : ''}" data-stab="twisters">🌪️ Tongue Twister</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'roleplay' ? 'active' : ''}" data-stab="roleplay">🎭 Role Play</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'qa' ? 'active' : ''}" data-stab="qa">💬 Tanya Jawab</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'guide' ? 'active' : ''}" data-stab="guide">🔤 Panduan Bunyi</button>
        <button type="button" role="tab" class="tab-btn ${ui.subTab === 'phrases' ? 'active' : ''}" data-stab="phrases">🌍 Frasa Harian</button>
      </div>

      ${
        needsLevelFilter
          ? `
            <div class="filter-pills mb-2" role="group" aria-label="Pilih level speaking">
              <button type="button" class="filter-pill ${ui.levelFilter === 'A1' ? 'active' : ''}" data-slvl="A1">🌱 Pemula (A1–A2)</button>
              <button type="button" class="filter-pill ${ui.levelFilter === 'B1' ? 'active' : ''}" data-slvl="B1">🚀 Menengah (B1–B2)</button>
              <button type="button" class="filter-pill ${ui.levelFilter === 'C1' ? 'active' : ''}" data-slvl="C1">👑 Mahir (C1)</button>
            </div>
          `
          : ''
      }

      ${tabBody}
    `;

    // Bind perpindahan sub-tab
    container.querySelectorAll('[data-stab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearSpeechFeedback();
        ui.subTab = btn.getAttribute('data-stab');
        render(container);
      });
    });

    // Bind filter level speaking
    container.querySelectorAll('[data-slvl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearSpeechFeedback();
        ui.levelFilter = btn.getAttribute('data-slvl');
        ui.pronIndex = 0;
        ui.parIndex = 0;
        ui.twIndex = 0;
        ui.qaIndex = 0;
        render(container);
      });
    });

    // Bind tombol audio model
    const listenNorm = container.querySelector('#sp-listen-norm');
    const listenSlow = container.querySelector('#sp-listen-slow');
    const listenFast = container.querySelector('#sp-listen-fast');
    const getModelText = () => {
      if (ui.subTab === 'pronunciation') return pronList[ui.pronIndex].text;
      if (ui.subTab === 'paragraphs') return parList[ui.parIndex].text;
      if (ui.subTab === 'twisters') return twList[ui.twIndex].text;
      if (ui.subTab === 'qa') return qaList[ui.qaIndex].question;
      return '';
    };
    if (listenNorm) listenNorm.addEventListener('click', () => window.App.speech.speak(getModelText(), { rate: 1 }));
    if (listenSlow) listenSlow.addEventListener('click', () => window.App.speech.speak(getModelText(), { rate: 0.75 }));
    if (listenFast) listenFast.addEventListener('click', () => window.App.speech.speak(getModelText(), { rate: 1.25 }));

    // Bind navigasi prev / next / jump
    const prevBtn = container.querySelector('#sp-prev');
    const nextBtn = container.querySelector('#sp-next');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        clearSpeechFeedback();
        if (ui.subTab === 'pronunciation') ui.pronIndex = Math.max(0, ui.pronIndex - 1);
        else if (ui.subTab === 'paragraphs') ui.parIndex = Math.max(0, ui.parIndex - 1);
        else if (ui.subTab === 'twisters') ui.twIndex = Math.max(0, ui.twIndex - 1);
        else if (ui.subTab === 'qa') {
          ui.qaIndex = Math.max(0, ui.qaIndex - 1);
          ui.showQaSample = false;
        }
        render(container);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        clearSpeechFeedback();
        if (ui.subTab === 'pronunciation') ui.pronIndex = Math.min(pronList.length - 1, ui.pronIndex + 1);
        else if (ui.subTab === 'paragraphs') ui.parIndex = Math.min(parList.length - 1, ui.parIndex + 1);
        else if (ui.subTab === 'twisters') ui.twIndex = Math.min(twList.length - 1, ui.twIndex + 1);
        else if (ui.subTab === 'qa') {
          ui.qaIndex = Math.min(qaList.length - 1, ui.qaIndex + 1);
          ui.showQaSample = false;
        }
        render(container);
      });
    }
    const jumpSel = container.querySelector('#sp-jump-select');
    if (jumpSel) {
      jumpSel.addEventListener('change', () => {
        clearSpeechFeedback();
        ui.pronIndex = Number(jumpSel.value);
        render(container);
      });
    }

    // Event Role Play
    const rpSel = container.querySelector('#rp-select');
    if (rpSel) {
      rpSel.addEventListener('change', () => {
        clearSpeechFeedback();
        ui.rpId = rpSel.value;
        ui.rpTurnIndex = 0;
        ui.rpTurnScores = [];
        render(container);
      });
    }
    const rpRestart = container.querySelector('#rp-restart');
    if (rpRestart) {
      rpRestart.addEventListener('click', () => {
        clearSpeechFeedback();
        ui.rpTurnIndex = 0;
        ui.rpTurnScores = [];
        render(container);
      });
    }
    const rpPlayAi = container.querySelector('#rp-play-ai');
    if (rpPlayAi) {
      rpPlayAi.addEventListener('click', () => {
        const rp = (data.roleplays || []).find((s) => s.id === ui.rpId) || data.roleplays[0];
        if (rp && rp.turns[ui.rpTurnIndex]) {
          window.App.speech.speak(rp.turns[ui.rpTurnIndex].ai);
        }
      });
    }
    container.querySelectorAll('[data-rp-speak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rp = (data.roleplays || []).find((s) => s.id === ui.rpId) || data.roleplays[0];
        const idx = Number(btn.getAttribute('data-rp-speak'));
        if (rp && rp.turns[idx]) window.App.speech.speak(rp.turns[idx].ai);
      });
    });
    const rpNext = container.querySelector('#rp-next-turn');
    if (rpNext) {
      rpNext.addEventListener('click', () => {
        clearSpeechFeedback();
        ui.rpTurnIndex++;
        const rp = (data.roleplays || []).find((s) => s.id === ui.rpId) || data.roleplays[0];
        if (rp && ui.rpTurnIndex < rp.turns.length) {
          window.App.speech.speak(rp.turns[ui.rpTurnIndex].ai);
        }
        render(container);
      });
    }

    // Event QA Sample
    const qaToggle = container.querySelector('#qa-toggle-sample');
    if (qaToggle) {
      qaToggle.addEventListener('click', () => {
        ui.showQaSample = !ui.showQaSample;
        render(container);
      });
    }
    const qaSpeak = container.querySelector('#qa-speak-sample');
    if (qaSpeak) {
      qaSpeak.addEventListener('click', () => {
        window.App.speech.speak(qaList[ui.qaIndex].sample);
      });
    }

    // Event Panduan & Frasa
    container.querySelectorAll('[data-say-word]').forEach((btn) => {
      btn.addEventListener('click', () => window.App.speech.speak(btn.getAttribute('data-say-word'), { rate: 1 }));
    });
    container.querySelectorAll('[data-say-slow]').forEach((btn) => {
      btn.addEventListener('click', () => window.App.speech.speak(btn.getAttribute('data-say-slow'), { rate: 0.75 }));
    });
    container.querySelectorAll('[data-phrase-sit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.phraseSitIndex = Number(btn.getAttribute('data-phrase-sit'));
        render(container);
      });
    });

    if (activeRecOpts) {
      bindRecorderEvents(container, activeRecOpts);
    }
  }

  window.App.modules.speaking = {
    render,
    cleanup: clearSpeechFeedback
  };
})();
