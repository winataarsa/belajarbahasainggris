/* ==========================================================================
   js/modules/placement.js — Tes Penempatan Singkat (15 Soal A1–C1)
   Menentukan level awal (Pemula A1–A2, Menengah B1–B2, Mahir C1) otomatis
   ========================================================================== */

(function () {
  'use strict';

  let session = null;

  function startNewSession() {
    session = {
      started: true,
      index: 0,
      answers: [],
      finished: false
    };
  }

  function evaluateLevel(scoreCount, total) {
    const pct = Math.round((scoreCount / total) * 100);
    if (scoreCount <= 6) {
      return {
        level: 'A1',
        pct,
        summary: 'Kamu cocok memulai di level Pemula (A1–A2) untuk membangun fondasi tenses dasar, kosakata harian, dan pelafalan percaya diri.'
      };
    }
    if (scoreCount <= 11) {
      return {
        level: 'B1',
        pct,
        summary: 'Dasar Bahasa Inggrismu sudah baik! Level Menengah (B1–B2) sangat tepat untuk mematangkan kalimat kompleks, listening dialog, dan menulis esai.'
      };
    }
    return {
      level: 'C1',
      pct,
      summary: 'Luar biasa! Kamu siap mendalami level Mahir (C1): struktur lanjutan, diksi akademik, analisis kuliah singkat, dan presentasi profesional.'
    };
  }

  function render(container) {
    const u = window.App.utils;
    const store = window.App.storage;
    const questions = window.AppData.placement || [];
    const state = store.getState();

    // Layar Pengantar
    if (!session || !session.started) {
      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">🎯 Tes Penempatan (Placement Test)</h1>
            <p class="page-subtitle">Ukur kemampuan awalmu secara cepat untuk mendapatkan rekomendasi level terbaik.</p>
          </div>
          <button type="button" class="btn btn-secondary" id="pt-back-home">← Kembali ke Beranda</button>
        </div>

        <div class="card" style="max-width:740px;">
          <h2>Siap Mengetahui Level Bahasa Inggrismu?</h2>
          <p class="text-muted">Tes ini terdiri dari <strong>${questions.length} soal pilihan ganda</strong> bertingkat dari level Pemula (A1–A2), Menengah (B1–B2), hingga Mahir (C1).</p>
          <ul style="line-height:1.8;margin-bottom:20px;">
            <li>Mencakup Tata Bahasa (Grammar), Kosakata, dan Pemahaman Bacaan singkat.</li>
            <li>Tidak ada batas waktu kaku — jawablah dengan jujur tanpa membuka kamus agar hasil akurat.</li>
            <li>Di akhir tes, kamu akan menerima analisis skor per level, pembahasan lengkap, serta tombol menerapkan level rekomendasi.</li>
          </ul>
          ${
            state.profile.placementDone
              ? `<div class="alert alert-success">✅ Kamu sudah pernah mengikuti tes penempatan dengan skor terakhir <strong>${state.profile.placementScore}%</strong> (Level aktif: ${u.getLevelLabel(state.profile.level)}). Kamu boleh mengulanginya kapan saja!</div>`
              : ''
          }
          <button type="button" id="pt-start-btn" class="btn btn-primary">Mulai Tes Penempatan Sekarang →</button>
        </div>
      `;

      container.querySelector('#pt-back-home').addEventListener('click', () => window.App.navigate('dashboard'));
      container.querySelector('#pt-start-btn').addEventListener('click', () => {
        startNewSession();
        render(container);
      });
      return;
    }

    // Layar Hasil Akhir Tes
    if (session.finished) {
      let correctTotal = 0;
      const byLevel = { A1: { c: 0, t: 0 }, B1: { c: 0, t: 0 }, C1: { c: 0, t: 0 } };

      questions.forEach((q, idx) => {
        const userAns = session.answers[idx];
        const ok = userAns === q.answer;
        if (ok) correctTotal++;
        if (byLevel[q.level]) {
          byLevel[q.level].t++;
          if (ok) byLevel[q.level].c++;
        }
      });

      const result = evaluateLevel(correctTotal, questions.length);

      const reviewHtml = questions
        .map((q, idx) => {
          const userAns = session.answers[idx];
          const ok = userAns === q.answer;
          return `
            <div class="card mb-1" style="border-left:4px solid ${ok ? 'var(--success)' : 'var(--error)'};padding:14px;">
              <div class="flex-between mb-1">
                <strong>Soal ${idx + 1} (${q.skill})</strong>
                <span class="badge ${u.getLevelBadgeClass(q.level)}">${u.getLevelShort(q.level)}</span>
              </div>
              <p style="margin-bottom:6px;">${u.escapeHtml(q.prompt)}</p>
              <div style="font-size:0.9rem;">
                <div>Jawabanmu: <strong style="color:${ok ? 'var(--success)' : 'var(--error)'};">${u.escapeHtml(q.options[userAns] || '-')}</strong> ${ok ? '✓' : '✗'}</div>
                ${!ok ? `<div>Kunci Benar: <strong style="color:var(--success);">${u.escapeHtml(q.options[q.answer])}</strong></div>` : ''}
                <div class="text-muted mt-1">💡 ${u.escapeHtml(q.explanation)}</div>
              </div>
            </div>
          `;
        })
        .join('');

      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">🎉 Hasil Tes Penempatan</h1>
            <p class="page-subtitle">Berikut rekomendasi level belajar dan rincian pembahasan soalmu.</p>
          </div>
        </div>

        <div class="card mb-3" style="border-top:5px solid var(--primary);">
          <div class="grid-2" style="align-items:center;">
            <div>
              <span class="badge ${u.getLevelBadgeClass(result.level)} mb-1">Rekomendasi Level</span>
              <h2 style="font-size:1.7rem;margin-bottom:8px;">${u.getLevelLabel(result.level)}</h2>
              <p class="text-muted">${u.escapeHtml(result.summary)}</p>
              <div class="btn-group mt-2">
                <button type="button" id="pt-apply-level" class="btn btn-primary">✅ Terapkan Level ${u.getLevelShort(result.level)} &amp; Mulai Belajar</button>
                <button type="button" id="pt-retake" class="btn btn-secondary">🔄 Ulangi Tes</button>
              </div>
            </div>
            <div class="card" style="background:var(--surface-alt);">
              <div class="text-center mb-2">
                <div style="font-size:2.4rem;font-weight:800;color:var(--primary);">${correctTotal} / ${questions.length}</div>
                <div class="text-muted">Skor Total: <strong>${result.pct}%</strong></div>
              </div>
              <div class="flex-between mb-1"><span>Pemula (A1–A2)</span><strong>${byLevel.A1.c}/${byLevel.A1.t}</strong></div>
              <div class="flex-between mb-1"><span>Menengah (B1–B2)</span><strong>${byLevel.B1.c}/${byLevel.B1.t}</strong></div>
              <div class="flex-between"><span>Mahir (C1)</span><strong>${byLevel.C1.c}/${byLevel.C1.t}</strong></div>
            </div>
          </div>
        </div>

        <h3 class="mb-2">📋 Pembahasan Lengkap 15 Soal</h3>
        ${reviewHtml}
      `;

      container.querySelector('#pt-apply-level').addEventListener('click', () => {
        store.updateProfile({ level: result.level, placementDone: true, placementScore: result.pct });
        u.showToast(`Level belajarmu ditetapkan ke ${u.getLevelLabel(result.level)}!`, 'success');
        session = null;
        window.App.navigate('dashboard');
      });

      container.querySelector('#pt-retake').addEventListener('click', () => {
        startNewSession();
        render(container);
      });
      return;
    }

    // Layar Pengerjaan Soal
    const q = questions[session.index];
    const selected = session.answers[session.index];
    const progressPct = Math.round(((session.index + 1) / questions.length) * 100);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">🎯 Tes Penempatan — Soal ${session.index + 1} dari ${questions.length}</h1>
          <p class="page-subtitle">Kategori: ${u.escapeHtml(q.skill)}</p>
        </div>
        <button type="button" id="pt-cancel" class="btn btn-secondary btn-sm">Batalkan</button>
      </div>

      <div class="progress-track mb-3">
        <div class="progress-fill" style="width:${progressPct}%;"></div>
      </div>

      <div class="card" style="max-width:760px;">
        <h2 style="font-size:1.22rem;margin-bottom:16px;">${u.escapeHtml(q.prompt)}</h2>
        <div class="option-list" role="radiogroup" aria-label="Pilihan jawaban">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="option-btn ${selected === idx ? 'selected' : ''}" data-opt="${idx}" aria-pressed="${selected === idx}">
              <span class="badge badge-neutral">${String.fromCharCode(65 + idx)}</span>
              <span>${u.escapeHtml(opt)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="flex-between mt-3">
          <button type="button" id="pt-prev" class="btn btn-secondary" ${session.index === 0 ? 'disabled' : ''}>← Sebelumnya</button>
          <button type="button" id="pt-next" class="btn btn-primary" ${selected === undefined ? 'disabled' : ''}>
            ${session.index === questions.length - 1 ? 'Lihat Hasil Tes →' : 'Soal Berikutnya →'}
          </button>
        </div>
      </div>
    `;

    container.querySelector('#pt-cancel').addEventListener('click', () => {
      session = null;
      window.App.navigate('dashboard');
    });

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.answers[session.index] = Number(btn.getAttribute('data-opt'));
        render(container);
      });
    });

    container.querySelector('#pt-prev').addEventListener('click', () => {
      if (session.index > 0) {
        session.index--;
        render(container);
      }
    });

    container.querySelector('#pt-next').addEventListener('click', () => {
      if (session.answers[session.index] === undefined) return;
      if (session.index < questions.length - 1) {
        session.index++;
        render(container);
      } else {
        session.finished = true;
        // Simpan pencapaian tes penempatan dan beri XP
        let correctCount = 0;
        questions.forEach((item, idx) => {
          if (session.answers[idx] === item.answer) correctCount++;
        });
        const res = evaluateLevel(correctCount, questions.length);
        store.updateProfile({ placementDone: true, placementScore: res.pct });
        store.recordResult({
          skill: 'grammar',
          itemId: 'placement-test',
          title: 'Tes Penempatan (15 Soal)',
          level: res.level,
          score: res.pct,
          passed: true,
          xp: 40
        });
        render(container);
      }
    });
  }

  window.App.modules.placement = { render };
})();
