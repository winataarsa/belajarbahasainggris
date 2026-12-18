/* ==========================================================================
   js/modules/dashboard.js — Halaman Utama (Dashboard)
   Sapaan, level, target harian, streak, XP, lencana, kartu menu, & grafik SVG
   ========================================================================== */

(function () {
  'use strict';

  /**
   * Merender grafik batang SVG responsif untuk progres 5 keterampilan
   */
  function renderSkillChartSVG(stats) {
    const items = [
      { key: 'grammar', label: 'Grammar', score: stats.grammar.avgScore, pct: stats.grammar.completionPct, color: '#4338ca' },
      { key: 'listening', label: 'Listening', score: stats.listening.avgScore, pct: stats.listening.completionPct, color: '#0e7490' },
      { key: 'writing', label: 'Writing', score: stats.writing.avgScore, pct: stats.writing.completionPct, color: '#b45309' },
      { key: 'speaking', label: 'Speaking', score: stats.speaking.avgScore, pct: stats.speaking.completionPct, color: '#be123c' },
      { key: 'vocabulary', label: 'Kosakata', score: stats.vocabulary.avgScore, pct: stats.vocabulary.completionPct, color: '#047857' }
    ];

    const width = 560;
    const height = 220;
    const padLeft = 42;
    const padBottom = 38;
    const padTop = 22;
    const chartH = height - padTop - padBottom;
    const barGap = (width - padLeft - 20) / items.length;

    const gridLines = [0, 25, 50, 75, 100]
      .map((val) => {
        const y = padTop + chartH - (val / 100) * chartH;
        return `
          <line x1="${padLeft}" y1="${y}" x2="${width - 12}" y2="${y}" stroke="var(--border)" stroke-dasharray="4 4" />
          <text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${val}%</text>
        `;
      })
      .join('');

    const bars = items
      .map((item, idx) => {
        const cx = padLeft + idx * barGap + barGap / 2;
        const barW = 28;
        const valScore = Math.max(2, item.score);
        const valPct = Math.max(2, item.pct);
        const hScore = (valScore / 100) * chartH;
        const hPct = (valPct / 100) * chartH;
        const yScore = padTop + chartH - hScore;
        const yPct = padTop + chartH - hPct;
        return `
          <g>
            <rect x="${cx - barW - 3}" y="${yScore}" width="${barW}" height="${hScore}" rx="6" fill="${item.color}">
              <title>${item.label} — Rata-rata Nilai: ${item.score}%</title>
            </rect>
            <text x="${cx - barW / 2 - 3}" y="${yScore - 5}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">${item.score}%</text>

            <rect x="${cx + 3}" y="${yPct}" width="${barW}" height="${hPct}" rx="6" fill="${item.color}" opacity="0.35">
              <title>${item.label} — Penyelesaian Materi: ${item.pct}%</title>
            </rect>
            <text x="${cx + barW / 2 + 3}" y="${yPct - 5}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${item.pct}%</text>

            <text x="${cx}" y="${height - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">${item.label}</text>
          </g>
        `;
      })
      .join('');

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${width} ${height}" width="100%" height="220" role="img" aria-label="Grafik skor rata-rata dan progres penyelesaian per keterampilan">
          ${gridLines}
          ${bars}
        </svg>
        <div class="flex-row mt-1" style="font-size:0.82rem;color:var(--text-muted);justify-content:center;">
          <span>■ Warna penuh = Rata-rata Nilai (%)</span>
          <span>■ Warna lembut = Progres Materi Selesai (%)</span>
        </div>
      </div>
    `;
  }

  /**
   * Merender 7 titik aktivitas harian selama 7 hari terakhir
   */
  function renderLast7Days(activityLog) {
    const u = window.App.utils;
    const dayNames = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];
    const dots = [];
    for (let offset = -6; offset <= 0; offset++) {
      const key = u.getTodayKey(offset);
      const d = new Date();
      d.setDate(d.getDate() + offset);
      const label = dayNames[d.getDay()];
      const active = (activityLog[key] || 0) > 0;
      dots.push(
        `<span class="streak-dot ${active ? 'done' : ''}" title="${key}: ${activityLog[key] || 0} XP">${label}</span>`
      );
    }
    return `<div class="streak-dots" aria-label="Aktivitas belajar 7 hari terakhir">${dots.join('')}</div>`;
  }

  function render(container) {
    const store = window.App.storage;
    const u = window.App.utils;
    const state = store.getState();
    const stats = store.getSkillStats();
    const rank = store.getUserRankLevel();
    const todayXP = store.getTodayXP();
    const goalXP = state.profile.dailyGoalXP || 100;
    const dailyPct = Math.min(100, Math.round((todayXP / goalXP) * 100));

    const badgePreview = store.BADGES.slice(0, 6)
      .map((b) => {
        const unlocked = state.unlockedBadges.includes(b.id);
        return `
          <div class="badge-item ${unlocked ? 'unlocked' : ''}">
            <span class="badge-item-icon" aria-hidden="true">${b.icon}</span>
            <span class="badge-item-title">${u.escapeHtml(b.title)}</span>
            <span class="badge-item-desc">${u.escapeHtml(b.desc)}</span>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <!-- Banner Sapaan & Pilihan Level -->
      <section class="hero-banner" aria-label="Ringkasan selamat datang">
        <div class="hero-top">
          <div>
            <h1 class="hero-greeting">${u.getGreetingID()}, ${u.escapeHtml(state.profile.name)}! 👋</h1>
            <p class="hero-sub">
              Level aktif: <strong>${u.getLevelLabel(state.profile.level)}</strong> ·
              Peringkat XP: <strong>Lv. ${rank.level} (${rank.title})</strong>
            </p>
          </div>
          <div class="btn-group">
            <button type="button" id="btn-edit-name" class="btn btn-sm hero-btn-light">✏️ Ubah Nama</button>
            <button type="button" class="btn btn-sm hero-btn-light" data-go="placement">
              🎯 ${state.profile.placementDone ? 'Ulangi Tes Penempatan' : 'Ikuti Tes Penempatan (15 Soal)'}
            </button>
          </div>
        </div>

        <div class="hero-level-switcher" role="group" aria-label="Pilih level belajar aktif">
          <button type="button" class="hero-level-btn ${state.profile.level === 'A1' ? 'active' : ''}" data-set-level="A1">🌱 Pemula (A1–A2)</button>
          <button type="button" class="hero-level-btn ${state.profile.level === 'B1' ? 'active' : ''}" data-set-level="B1">🚀 Menengah (B1–B2)</button>
          <button type="button" class="hero-level-btn ${state.profile.level === 'C1' ? 'active' : ''}" data-set-level="C1">👑 Mahir (C1)</button>
        </div>
      </section>

      ${
        !state.profile.placementDone
          ? `<div class="alert alert-info">
              <span aria-hidden="true">🎯</span>
              <div style="flex:1;">
                <strong>Belum yakin mulai dari level mana?</strong> Ikuti Tes Penempatan singkat (15 soal) untuk menentukan apakah kamu cocok di level Pemula (A1–A2), Menengah (B1–B2), atau Mahir (C1).
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-go="placement">Mulai Tes</button>
            </div>`
          : ''
      }

      <!-- 4 Kartu Statistik Utama -->
      <section class="grid-4 mb-3" aria-label="Statistik harian dan progres">
        <div class="card stat-card">
          <div class="flex-between">
            <span class="stat-card-label">🎯 TARGET HARIAN</span>
            <select id="select-daily-goal" class="form-select compact" style="width:auto;" aria-label="Ubah target XP harian">
              <option value="50" ${goalXP === 50 ? 'selected' : ''}>50 XP</option>
              <option value="100" ${goalXP === 100 ? 'selected' : ''}>100 XP</option>
              <option value="150" ${goalXP === 150 ? 'selected' : ''}>150 XP</option>
              <option value="200" ${goalXP === 200 ? 'selected' : ''}>200 XP</option>
            </select>
          </div>
          <div class="stat-card-value">${todayXP} / ${goalXP} XP</div>
          <div class="progress-track"><div class="progress-fill" style="width:${dailyPct}%;background:var(--success);"></div></div>
          <small class="text-muted">${dailyPct >= 100 ? '🎉 Target hari ini tercapai!' : `Kurang ${Math.max(0, goalXP - todayXP)} XP lagi`}</small>
        </div>

        <div class="card stat-card">
          <span class="stat-card-label">🔥 STREAK BELAJAR</span>
          <div class="stat-card-value">${state.streak} Hari</div>
          ${renderLast7Days(state.activityLog)}
          <small class="text-muted">Belajar tiap hari agar streak terus menyala</small>
        </div>

        <div class="card stat-card">
          <span class="stat-card-label">⭐ TOTAL POIN XP</span>
          <div class="stat-card-value">${state.xp} XP</div>
          <div class="progress-track"><div class="progress-fill" style="width:${rank.progressPct}%;"></div></div>
          <small class="text-muted">Level ${rank.level}: ${rank.title} (${rank.progressPct}%)</small>
        </div>

        <div class="card stat-card">
          <span class="stat-card-label">🏅 LENCANA (BADGE)</span>
          <div class="stat-card-value">${state.unlockedBadges.length} / ${store.BADGES.length}</div>
          <small class="text-muted">Selesaikan berbagai latihan untuk membuka semua lencana</small>
          <button type="button" class="btn btn-secondary btn-sm mt-1" data-go="report">Lihat Koleksi</button>
        </div>
      </section>

      <!-- Kartu Menu 6 Modul Utama -->
      <section class="mb-3" aria-label="Menu modul pembelajaran">
        <div class="card-header">
          <h2 class="card-title">Pilih Modul Belajar</h2>
          <span class="text-muted" style="font-size:0.9rem;">Semua materi &amp; latihan disesuaikan dengan level pilihanmu</span>
        </div>

        <div class="grid-3">
          <button type="button" class="card skill-card skill-grammar" data-go="grammar">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">📚</span>
              <span class="badge badge-info">${stats.grammar.completed}/${stats.grammar.total} Topik</span>
            </div>
            <h3>Grammar</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">31 topik lengkap (16 Tenses &amp; inti tata bahasa), 5 tipe latihan interaktif, dan kuis lulus 70%.</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stats.grammar.completionPct}%;background:var(--clr-grammar);"></div></div>
          </button>

          <button type="button" class="card skill-card skill-listening" data-go="listening">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">🎧</span>
              <span class="badge badge-info">${stats.listening.completed}/${stats.listening.total} Materi</span>
            </div>
            <h3>Listening</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">Audio US/UK (0.75x–1.25x): Pilihan Ganda, Dictation diff kata, Dialog, &amp; Lirik Rumpang.</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stats.listening.completionPct}%;background:var(--clr-listening);"></div></div>
          </button>

          <button type="button" class="card skill-card skill-writing" data-go="writing">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">✍️</span>
              <span class="badge badge-info">${stats.writing.completed}/${stats.writing.total} Tugas</span>
            </div>
            <h3>Writing</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">30 tugas terbimbing, penghitung kata, timer, pemeriksa otomatis, rubrik mandiri &amp; riwayat.</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stats.writing.completionPct}%;background:var(--clr-writing);"></div></div>
          </button>

          <button type="button" class="card skill-card skill-speaking" data-go="speaking">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">🎙️</span>
              <span class="badge badge-info">${stats.speaking.completed} Selesai</span>
            </div>
            <h3>Speaking</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">90 latihan pelafalan SpeechRecognition, paragraf, tongue twister, role play, panduan &amp; frasa.</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stats.speaking.completionPct}%;background:var(--clr-speaking);"></div></div>
          </button>

          <button type="button" class="card skill-card skill-vocab" data-go="vocabulary">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">🃏</span>
              <span class="badge badge-info">${stats.vocabulary.completed}/${stats.vocabulary.total} Kata</span>
            </div>
            <h3>Kosakata</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">90 flashcard 3D per tema dengan audio, kuis 3 mode, dan pengulangan berjarak (SRS).</p>
            <div class="progress-track"><div class="progress-fill" style="width:${stats.vocabulary.completionPct}%;background:var(--clr-vocab);"></div></div>
          </button>

          <button type="button" class="card skill-card skill-report" data-go="report">
            <div class="flex-between" style="width:100%;">
              <span class="skill-card-icon" aria-hidden="true">📊</span>
              <span class="badge badge-info">${state.history.length} Catatan</span>
            </div>
            <h3>Riwayat Nilai &amp; Rapor</h3>
            <p class="text-muted" style="margin:0;font-size:0.9rem;">Analisis topik kuat/lemah, rekomendasi materi, papan peringkat lokal, cetak &amp; ekspor rapor.</p>
            <div class="progress-track"><div class="progress-fill" style="width:100%;background:var(--clr-report);opacity:0.45;"></div></div>
          </button>
        </div>
      </section>

      <!-- Grafik Progres & Lencana -->
      <section class="grid-2" aria-label="Grafik progres dan koleksi lencana">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">📈 Grafik Progres per Keterampilan</h2>
          </div>
          ${renderSkillChartSVG(stats)}
        </div>

        <div class="card">
          <div class="card-header">
            <h2 class="card-title">🏅 Lencana Pilihan</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-go="report">Semua (${store.BADGES.length})</button>
          </div>
          <div class="badge-grid">
            ${badgePreview}
          </div>
        </div>
      </section>
    `;

    // Bind event tombol navigasi di dashboard
    container.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => {
        window.App.navigate(el.getAttribute('data-go'));
      });
    });

    // Bind pilihan level cepat
    container.querySelectorAll('[data-set-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const newLvl = btn.getAttribute('data-set-level');
        store.updateProfile({ level: newLvl });
        u.showToast(`Level aktif diubah ke ${u.getLevelLabel(newLvl)}`, 'success');
        render(container);
      });
    });

    // Bind target XP harian
    const goalSel = container.querySelector('#select-daily-goal');
    if (goalSel) {
      goalSel.addEventListener('change', () => {
        store.updateProfile({ dailyGoalXP: Number(goalSel.value) });
        u.showToast(`Target harian diperbarui menjadi ${goalSel.value} XP`, 'success');
        render(container);
      });
    }

    // Bind ubah nama pelajar
    const editBtn = container.querySelector('#btn-edit-name');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        u.openModal({
          title: 'Ubah Nama Profil Pelajar',
          bodyHtml: `
            <label for="input-profile-name" style="display:block;font-weight:700;margin-bottom:8px;">Nama Panggilan Anda:</label>
            <input type="text" id="input-profile-name" class="form-input" maxlength="32" value="${u.escapeHtml(state.profile.name)}" placeholder="Contoh: Nadia Putri" />
          `,
          buttons: [
            { label: 'Batal', className: 'btn-secondary' },
            {
              label: 'Simpan Nama',
              className: 'btn-primary',
              onClick: () => {
                const inp = document.getElementById('input-profile-name');
                const val = inp ? inp.value.trim() : '';
                if (val) {
                  store.updateProfile({ name: val });
                  u.showToast(`Halo, ${val}! Profil diperbarui.`, 'success');
                  render(container);
                }
              }
            }
          ]
        });
      });
    }
  }

  window.App.modules.dashboard = { render };
})();
