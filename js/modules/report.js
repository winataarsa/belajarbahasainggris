/* ==========================================================================
   js/modules/report.js — Halaman Rapor, Riwayat Nilai, Lencana, & Leaderboard Lokal
   Analisis topik kuat/lemah, rekomendasi materi selanjutnya, cetak/ekspor, & reset
   ========================================================================== */

(function () {
  'use strict';

  const ui = {
    historyFilter: 'ALL'
  };

  /**
   * Menganalisis topik terkuat (>= 80%) dan topik terlemah (< 70%) dari data progres
   */
  function analyzeStrengthsWeaknesses(state) {
    const strong = [];
    const weak = [];

    const grammarMap = {};
    (window.AppData.grammar || []).forEach((t) => {
      grammarMap[t.id] = t;
    });
    const listeningMap = {};
    (window.AppData.listening || []).forEach((t) => {
      listeningMap[t.id] = t;
    });

    Object.entries(state.progress.grammar).forEach(([id, p]) => {
      const topic = grammarMap[id];
      if (!topic) return;
      const entry = { skill: 'Grammar', title: topic.title, score: p.bestScore, nav: 'grammar', params: { topicId: id } };
      if (p.bestScore >= 80) strong.push(entry);
      else if (p.bestScore < 70) weak.push(entry);
    });

    Object.entries(state.progress.listening).forEach(([id, p]) => {
      const item = listeningMap[id];
      if (!item) return;
      const entry = { skill: 'Listening', title: item.title, score: p.bestScore, nav: 'listening', params: { itemId: id } };
      if (p.bestScore >= 80) strong.push(entry);
      else if (p.bestScore < 70) weak.push(entry);
    });

    state.progress.writing.submissions.forEach((sub) => {
      const sc = sub.rubricScore ? Math.round((sub.autoScore + sub.rubricScore) / 2) : sub.autoScore;
      const entry = { skill: 'Writing', title: sub.title, score: sc, nav: 'writing', params: { taskId: sub.taskId } };
      if (sc >= 80) strong.push(entry);
      else if (sc < 70) weak.push(entry);
    });

    strong.sort((a, b) => b.score - a.score);
    weak.sort((a, b) => a.score - b.score);

    return { strong: strong.slice(0, 6), weak: weak.slice(0, 6) };
  }

  /**
   * Menghasilkan rekomendasi materi selanjutnya secara dinamis sesuai level & progres
   */
  function buildRecommendations(state) {
    const recs = [];
    const lvl = state.profile.level || 'A1';

    if (!state.profile.placementDone) {
      recs.push({
        icon: '🎯',
        title: 'Ikuti Tes Penempatan (15 Soal)',
        reason: 'Agar aplikasi mengetahui level awal terbaik untukmu.',
        nav: 'placement'
      });
    }

    // Cari topik grammar level aktif yang belum lulus
    const nextGrammar = (window.AppData.grammar || []).find(
      (t) => t.level === lvl && !(state.progress.grammar[t.id] && state.progress.grammar[t.id].passed)
    );
    if (nextGrammar) {
      recs.push({
        icon: '📚',
        title: `Pelajari Grammar: ${nextGrammar.title}`,
        reason: `Topik sesuai level ${window.App.utils.getLevelShort(lvl)} yang belum kamu luluskan.`,
        nav: 'grammar',
        params: { topicId: nextGrammar.id }
      });
    }

    // Cari materi listening level aktif yang belum dikerjakan
    const nextLis = (window.AppData.listening || []).find(
      (x) => x.level === lvl && !state.progress.listening[x.id]
    );
    if (nextLis) {
      recs.push({
        icon: '🎧',
        title: `Latihan Listening: ${nextLis.title}`,
        reason: 'Asah pendengaran dengan audio US/UK dan transkrip.',
        nav: 'listening',
        params: { itemId: nextLis.id }
      });
    }

    // Cari tugas writing level aktif yang belum ditulis
    const doneWriteIds = new Set(state.progress.writing.submissions.map((s) => s.taskId));
    const nextWrt = (window.AppData.writing || []).find((x) => x.level === lvl && !doneWriteIds.has(x.id));
    if (nextWrt) {
      recs.push({
        icon: '✍️',
        title: `Tugas Writing: ${nextWrt.title}`,
        reason: `Berlatih menulis jenis ${nextWrt.category} dengan pemeriksa otomatis.`,
        nav: 'writing',
        params: { taskId: nextWrt.id }
      });
    }

    return recs.slice(0, 4);
  }

  function render(container) {
    const u = window.App.utils;
    const store = window.App.storage;
    const state = store.getState();
    const stats = store.getSkillStats();
    const rank = store.getUserRankLevel();
    const sw = analyzeStrengthsWeaknesses(state);
    const recs = buildRecommendations(state);

    // Susun Papan Peringkat Lokal (gabungkan profil pengguna + daftar pelajar lokal)
    const leaderboard = state.localPeers
      .map((p) => ({ ...p, isMe: false }))
      .concat([{ name: `${state.profile.name} (Kamu)`, xp: state.xp, level: state.profile.level, streak: state.streak, isMe: true }])
      .sort((a, b) => b.xp - a.xp);

    // Filter riwayat nilai
    const filteredHistory = state.history.filter(
      (h) => ui.historyFilter === 'ALL' || h.skill === ui.historyFilter
    );

    const skillCards = Object.values(stats)
      .map(
        (s) => `
        <div class="card stat-card">
          <div class="flex-between">
            <span class="stat-card-label">${s.label.toUpperCase()}</span>
            <span class="badge ${s.avgScore >= 70 ? 'badge-success' : 'badge-neutral'}">${s.avgScore}%</span>
          </div>
          <div class="stat-card-value">${s.completed} / ${s.total}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${s.completionPct}%;"></div></div>
          <small class="text-muted">Progres selesai: ${s.completionPct}%</small>
        </div>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">📊 Rapor Belajar, Riwayat Nilai &amp; Peringkat</h1>
          <p class="page-subtitle">Pantau perkembangan 4 keterampilan utama, analisis kekuatan/kelemahan, dan ekspor rapor belajarmu.</p>
        </div>
        <div class="btn-group no-print">
          <button type="button" id="rp-print" class="btn btn-primary btn-sm">🖨️ Cetak Rapor</button>
          <button type="button" id="rp-export-csv" class="btn btn-secondary btn-sm">📊 Ekspor CSV</button>
          <button type="button" id="rp-export-json" class="btn btn-secondary btn-sm">📥 Cadangkan JSON</button>
          <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
            📤 Impor JSON
            <input type="file" id="rp-import-file" accept=".json,application/json" hidden />
          </label>
          <button type="button" id="rp-reset" class="btn btn-danger btn-sm">🗑️ Reset Progres</button>
        </div>
      </div>

      <!-- Ringkasan Identitas Rapor -->
      <section class="card mb-3">
        <div class="flex-between">
          <div>
            <h2 style="margin-bottom:4px;">Rapor Kemajuan — ${u.escapeHtml(state.profile.name)}</h2>
            <p class="text-muted" style="margin:0;">
              Level Aktif: <strong>${u.getLevelLabel(state.profile.level)}</strong> ·
              Peringkat: <strong>Lv. ${rank.level} (${rank.title})</strong> ·
              Total XP: <strong>${state.xp} XP</strong> ·
              Streak: <strong>${state.streak} Hari</strong>
            </p>
          </div>
          <div style="text-align:right;">
            <small class="text-muted" style="display:block;">Dicetak: ${u.formatDateID(new Date().toISOString())}</small>
            <small class="text-muted">Penyusun: <strong>winataarsa</strong></small>
          </div>
        </div>
      </section>

      <!-- Skor Tiap Keterampilan -->
      <section class="grid-3 mb-3" aria-label="Skor tiap keterampilan">
        ${skillCards}
      </section>

      <!-- Topik Kuat, Topik Lemah, & Rekomendasi Selanjutnya -->
      <section class="grid-2 mb-3">
        <div class="card">
          <h3 class="mb-2">💪 Topik Kuat &amp; Topik yang Perlu Diperkuat</h3>
          <div class="mb-2">
            <strong style="color:var(--success);">🌟 Topik Kuat (Skor ≥ 80%):</strong>
            ${
              sw.strong.length
                ? `<ul style="margin:6px 0 0;padding-left:20px;">${sw.strong
                    .map((x) => `<li><strong>[${x.skill}]</strong> ${u.escapeHtml(x.title)} — <span style="color:var(--success);font-weight:700;">${x.score}%</span></li>`)
                    .join('')}</ul>`
                : '<p class="text-muted mt-1" style="font-size:0.9rem;">Belum ada topik dengan skor ≥ 80%. Ayo selesaikan kuis pertama!</p>'
            }
          </div>
          <div>
            <strong style="color:var(--warning);">📌 Perlu Latihan Tambahan (Skor &lt; 70%):</strong>
            ${
              sw.weak.length
                ? `<ul style="margin:6px 0 0;padding-left:20px;">${sw.weak
                    .map((x) => `<li><strong>[${x.skill}]</strong> ${u.escapeHtml(x.title)} — <span style="color:var(--error);font-weight:700;">${x.score}%</span></li>`)
                    .join('')}</ul>`
                : '<p class="text-muted mt-1" style="font-size:0.9rem;">Tidak ada topik bermasalah saat ini. Pertahankan konsistensimu!</p>'
            }
          </div>
        </div>

        <div class="card no-print">
          <h3 class="mb-2">🚀 Rekomendasi Materi Selanjutnya</h3>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${recs
              .map(
                (r, idx) => `
              <div class="example-row" style="margin:0;">
                <div>
                  <strong>${r.icon} ${u.escapeHtml(r.title)}</strong>
                  <div class="text-muted" style="font-size:0.84rem;">${u.escapeHtml(r.reason)}</div>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-rec-idx="${idx}">Buka →</button>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Koleksi Lencana & Papan Peringkat Lokal -->
      <section class="grid-2 mb-3">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🏅 Koleksi Semua Lencana (${state.unlockedBadges.length}/${store.BADGES.length})</h3>
          </div>
          <div class="badge-grid">
            ${store.BADGES.map((b) => {
              const ok = state.unlockedBadges.includes(b.id);
              return `
                <div class="badge-item ${ok ? 'unlocked' : ''}">
                  <span class="badge-item-icon">${b.icon}</span>
                  <span class="badge-item-title">${u.escapeHtml(b.title)}</span>
                  <span class="badge-item-desc">${u.escapeHtml(b.desc)}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title">🏆 Papan Peringkat Lokal</h3>
            <span class="badge badge-info">Berdasarkan Total XP</span>
          </div>
          ${leaderboard
            .map(
              (row, i) => `
            <div class="leaderboard-row ${row.isMe ? 'is-me' : ''}">
              <div class="flex-row">
                <span class="rank-badge">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
                <div>
                  <div>${u.escapeHtml(row.name)}</div>
                  <small class="text-muted">Level ${u.getLevelShort(row.level)} · 🔥 ${row.streak} hari</small>
                </div>
              </div>
              <strong>⭐ ${row.xp} XP</strong>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Tabel Riwayat Nilai Lengkap -->
      <section class="card">
        <div class="card-header">
          <h3 class="card-title">📜 Riwayat Nilai &amp; Aktivitas (${filteredHistory.length})</h3>
          <div class="filter-pills no-print" role="group" aria-label="Filter riwayat berdasarkan modul">
            <button type="button" class="filter-pill ${ui.historyFilter === 'ALL' ? 'active' : ''}" data-hfil="ALL">Semua</button>
            <button type="button" class="filter-pill ${ui.historyFilter === 'grammar' ? 'active' : ''}" data-hfil="grammar">Grammar</button>
            <button type="button" class="filter-pill ${ui.historyFilter === 'listening' ? 'active' : ''}" data-hfil="listening">Listening</button>
            <button type="button" class="filter-pill ${ui.historyFilter === 'writing' ? 'active' : ''}" data-hfil="writing">Writing</button>
            <button type="button" class="filter-pill ${ui.historyFilter === 'speaking' ? 'active' : ''}" data-hfil="speaking">Speaking</button>
            <button type="button" class="filter-pill ${ui.historyFilter === 'vocabulary' ? 'active' : ''}" data-hfil="vocabulary">Kosakata</button>
          </div>
        </div>

        ${
          filteredHistory.length
            ? `
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Modul</th>
                      <th>Materi / Aktivitas</th>
                      <th>Level</th>
                      <th>Skor</th>
                      <th>Status</th>
                      <th>XP</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filteredHistory
                      .slice(0, 60)
                      .map(
                        (h) => `
                      <tr>
                        <td>${u.formatDateID(h.date)}</td>
                        <td style="text-transform:capitalize;font-weight:700;">${u.escapeHtml(h.skill)}</td>
                        <td>${u.escapeHtml(h.title)}</td>
                        <td><span class="badge ${u.getLevelBadgeClass(h.level)}">${u.getLevelShort(h.level)}</span></td>
                        <td><strong>${h.score}%</strong></td>
                        <td><span class="badge ${h.passed ? 'badge-success' : 'badge-warning'}">${h.passed ? 'Lulus' : 'Berlatih'}</span></td>
                        <td>+${h.xpEarned} XP</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
            : '<p class="text-muted">Belum ada catatan nilai pada filter ini. Selesaikan kuis atau latihan untuk mulai mencatat riwayat!</p>'
        }
      </section>
    `;

    // Bind tombol rekomendasi
    container.querySelectorAll('[data-rec-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = recs[Number(btn.getAttribute('data-rec-idx'))];
        if (rec) window.App.navigate(rec.nav, rec.params);
      });
    });

    // Bind filter riwayat
    container.querySelectorAll('[data-hfil]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.historyFilter = btn.getAttribute('data-hfil');
        render(container);
      });
    });

    // Cetak Rapor
    container.querySelector('#rp-print').addEventListener('click', () => window.print());

    // Ekspor CSV
    container.querySelector('#rp-export-csv').addEventListener('click', () => {
      u.downloadFile(`rapor-pintaringgris-${u.getTodayKey(0)}.csv`, store.exportCSV(), 'text/csv;charset=utf-8');
      u.showToast('Riwayat nilai diekspor sebagai CSV.', 'success');
    });

    // Ekspor JSON
    container.querySelector('#rp-export-json').addEventListener('click', () => {
      u.downloadFile(`cadangan-pintaringgris-${u.getTodayKey(0)}.json`, store.exportJSON(), 'application/json;charset=utf-8');
      u.showToast('Cadangan progres lengkap berhasil diunduh (JSON).', 'success');
    });

    // Impor JSON
    const impFile = container.querySelector('#rp-import-file');
    impFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importJSON(reader.result);
          u.showToast('Data progres berhasil dipulihkan dari file JSON!', 'success');
          render(container);
        } catch (err) {
          u.showToast('Gagal mengimpor file: pastikan format cadangan JSON valid.', 'error');
        }
      };
      reader.readAsText(file);
    });

    // Reset Progres
    container.querySelector('#rp-reset').addEventListener('click', () => {
      u.openModal({
        title: 'Reset Seluruh Progres Belajar?',
        bodyHtml:
          '<p>Semua poin XP, streak harian, lencana, skor kuis, jadwal kosakata SRS, dan riwayat tulisan Writing akan dihapus kembali ke nol.</p><p><strong>Saran:</strong> Unduh <em>Cadangkan JSON</em> terlebih dahulu jika ingin menyimpannya.</p>',
        buttons: [
          { label: 'Batal', className: 'btn-secondary' },
          {
            label: 'Ya, Reset Semua',
            className: 'btn-danger',
            onClick: () => {
              store.resetAll();
              u.showToast('Seluruh progres belajar telah diatur ulang.', 'info');
              render(container);
            }
          }
        ]
      });
    });
  }

  window.App.modules.report = { render };
})();
