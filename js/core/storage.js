/* ==========================================================================
   js/core/storage.js — Penyimpanan localStorage, XP, Level, Streak, & Lencana
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'pintaringgris_state_v1';

  // Definisi Lencana (Badges) beserta syarat pembukaannya
  const BADGES = [
    { id: 'first_step', icon: '🌱', title: 'Langkah Pertama', desc: 'Selesaikan 1 latihan pertama', check: (s) => s.history.length >= 1 },
    { id: 'placement_done', icon: '🎯', title: 'Penjelajah Level', desc: 'Selesaikan Tes Penempatan', check: (s) => !!s.profile.placementDone },
    { id: 'xp_200', icon: '⭐', title: 'Bintang Pemula', desc: 'Kumpulkan 200 XP', check: (s) => s.xp >= 200 },
    { id: 'xp_1000', icon: '🏆', title: 'Pejuang XP', desc: 'Kumpulkan 1.000 XP', check: (s) => s.xp >= 1000 },
    { id: 'streak_3', icon: '🔥', title: 'Api Semangat', desc: 'Capai streak belajar 3 hari', check: (s) => s.streak >= 3 },
    { id: 'streak_7', icon: '⚡', title: 'Konsisten 7 Hari', desc: 'Capai streak belajar 7 hari', check: (s) => s.streak >= 7 },
    { id: 'grammar_5', icon: '📚', title: 'Ahli Tata Bahasa', desc: 'Lulus 5 topik Grammar (>=70%)', check: (s) => Object.values(s.progress.grammar).filter((g) => g.passed).length >= 5 },
    { id: 'listening_5', icon: '🎧', title: 'Pendengar Andal', desc: 'Selesaikan 5 materi Listening', check: (s) => Object.keys(s.progress.listening).length >= 5 },
    { id: 'writing_3', icon: '✍️', title: 'Penulis Produktif', desc: 'Simpan 3 tulisan di modul Writing', check: (s) => s.progress.writing.submissions.length >= 3 },
    { id: 'speaking_5', icon: '🎙️', title: 'Percaya Diri Bicara', desc: 'Selesaikan 5 latihan Speaking', check: (s) => Object.keys(s.progress.speaking).length >= 5 },
    { id: 'vocab_15', icon: '🃏', title: 'Kolektor Kata', desc: 'Latih 15 kosakata dengan SRS', check: (s) => Object.keys(s.progress.vocabulary.srs).length >= 15 },
    { id: 'perfect_100', icon: '💯', title: 'Sempurna 100%', desc: 'Raih nilai 100% di salah satu latihan', check: (s) => s.history.some((h) => h.score === 100) }
  ];

  // Daftar pelajar simulasi lokal untuk Papan Peringkat Lokal
  const DEFAULT_PEERS = [
    { name: 'Nadia Putri (SMA)', xp: 1450, level: 'C1', streak: 12 },
    { name: 'Bima Pratama (SMP)', xp: 920, level: 'B1', streak: 8 },
    { name: 'Raka Wijaya (Umum)', xp: 640, level: 'B1', streak: 5 },
    { name: 'Siti Aisyah (SD)', xp: 340, level: 'A1', streak: 4 },
    { name: 'Daffa Maulana (SMP)', xp: 180, level: 'A1', streak: 2 }
  ];

  // State awal bawaan
  function createDefaultState() {
    return {
      profile: {
        name: 'Pelajar Hebat',
        level: 'A1',
        dailyGoalXP: 100,
        theme: 'light',
        fontSize: 'normal',
        accent: 'en-US',
        placementDone: false,
        placementScore: null
      },
      xp: 0,
      streak: 0,
      lastActiveDate: null,
      activityLog: {},
      unlockedBadges: [],
      progress: {
        grammar: {},
        listening: {},
        writing: {
          submissions: []
        },
        speaking: {},
        vocabulary: {
          srs: {},
          quizScores: []
        }
      },
      history: [],
      localPeers: DEFAULT_PEERS.slice()
    };
  }

  let state = createDefaultState();

  /**
   * Memuat state dari localStorage dengan aman
   */
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        state = createDefaultState();
        return state;
      }
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      state = {
        ...def,
        ...parsed,
        profile: { ...def.profile, ...(parsed.profile || {}) },
        progress: {
          grammar: (parsed.progress && parsed.progress.grammar) || {},
          listening: (parsed.progress && parsed.progress.listening) || {},
          writing: {
            submissions: (parsed.progress && parsed.progress.writing && parsed.progress.writing.submissions) || []
          },
          speaking: (parsed.progress && parsed.progress.speaking) || {},
          vocabulary: {
            srs: (parsed.progress && parsed.progress.vocabulary && parsed.progress.vocabulary.srs) || {},
            quizScores: (parsed.progress && parsed.progress.vocabulary && parsed.progress.vocabulary.quizScores) || []
          }
        },
        activityLog: parsed.activityLog || {},
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
        localPeers: Array.isArray(parsed.localPeers) && parsed.localPeers.length > 0 ? parsed.localPeers : DEFAULT_PEERS.slice()
      };
      refreshStreakValidity();
    } catch (err) {
      console.warn('Gagal membaca localStorage, menggunakan data baru:', err);
      state = createDefaultState();
    }
    return state;
  }

  /**
   * Menyimpan state ke localStorage
   */
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage:', err);
      if (window.App.utils) {
        window.App.utils.showToast('Penyimpanan browser penuh atau dibatasi. Progres sementara aktif di sesi ini.', 'warning');
      }
    }
    if (window.App.updateChromeUI) {
      window.App.updateChromeUI();
    }
  }

  /**
   * Memeriksa apakah streak masih berlanjut atau sudah terputus (>1 hari tidak aktif)
   */
  function refreshStreakValidity() {
    if (!state.lastActiveDate) return;
    const today = window.App.utils.getTodayKey(0);
    const yesterday = window.App.utils.getTodayKey(-1);
    if (state.lastActiveDate !== today && state.lastActiveDate !== yesterday) {
      state.streak = 0;
    }
  }

  /**
   * Memperbarui streak harian saat pengguna menyelesaikan aktivitas belajar
   */
  function touchDailyActivity(xpAmount) {
    const today = window.App.utils.getTodayKey(0);
    const yesterday = window.App.utils.getTodayKey(-1);

    if (state.lastActiveDate !== today) {
      if (state.lastActiveDate === yesterday) {
        state.streak = (state.streak || 0) + 1;
      } else {
        state.streak = 1;
      }
      state.lastActiveDate = today;
    }

    state.activityLog[today] = (state.activityLog[today] || 0) + (xpAmount || 0);
  }

  /**
   * Memeriksa dan membuka lencana baru yang memenuhi syarat
   */
  function checkBadges() {
    const newlyUnlocked = [];
    BADGES.forEach((b) => {
      if (!state.unlockedBadges.includes(b.id) && b.check(state)) {
        state.unlockedBadges.push(b.id);
        newlyUnlocked.push(b);
      }
    });
    if (newlyUnlocked.length > 0 && window.App.utils) {
      newlyUnlocked.forEach((b) => {
        window.App.utils.showToast(`🏅 Lencana baru terbuka: ${b.icon} ${b.title}!`, 'success');
      });
    }
  }

  /**
   * Menambah poin XP dan memperbarui streak serta badge
   */
  function addXP(amount, reason) {
    const gain = Math.max(0, Math.round(amount || 0));
    if (gain <= 0) return;
    state.xp += gain;
    touchDailyActivity(gain);
    checkBadges();
    save();
    if (reason && window.App.utils) {
      window.App.utils.showToast(`+${gain} XP — ${reason}`, 'success');
    }
  }

  /**
   * Mencatat hasil latihan/kuis ke progres modul & riwayat nilai
   */
  function recordResult({ skill, itemId, title, level, score, passed, xp }) {
    const cleanScore = Math.max(0, Math.min(100, Math.round(score || 0)));
    const isPassed = typeof passed === 'boolean' ? passed : cleanScore >= 70;
    const xpGain = typeof xp === 'number' ? xp : Math.max(10, Math.round(cleanScore * 0.35));
    const now = new Date().toISOString();

    // Simpan ke progres spesifik keterampilan
    if (skill === 'grammar' && itemId) {
      const prev = state.progress.grammar[itemId] || { bestScore: 0, attempts: 0, passed: false };
      state.progress.grammar[itemId] = {
        bestScore: Math.max(prev.bestScore, cleanScore),
        attempts: prev.attempts + 1,
        passed: prev.passed || isPassed,
        lastAt: now
      };
    } else if (skill === 'listening' && itemId) {
      const prev = state.progress.listening[itemId] || { bestScore: 0, attempts: 0, passed: false };
      state.progress.listening[itemId] = {
        bestScore: Math.max(prev.bestScore, cleanScore),
        attempts: prev.attempts + 1,
        passed: prev.passed || isPassed,
        lastAt: now
      };
    } else if (skill === 'speaking' && itemId) {
      const prev = state.progress.speaking[itemId] || { bestScore: 0, attempts: 0 };
      state.progress.speaking[itemId] = {
        bestScore: Math.max(prev.bestScore, cleanScore),
        attempts: prev.attempts + 1,
        lastAt: now
      };
    } else if (skill === 'vocabulary') {
      state.progress.vocabulary.quizScores.push({ score: cleanScore, date: now });
    }

    // Tambahkan ke riwayat nilai
    state.history.unshift({
      id: 'h_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      date: now,
      skill: skill,
      itemId: itemId || '',
      title: title || 'Latihan',
      level: level || state.profile.level,
      score: cleanScore,
      passed: isPassed,
      xpEarned: xpGain
    });
    if (state.history.length > 250) {
      state.history = state.history.slice(0, 250);
    }

    state.xp += xpGain;
    touchDailyActivity(xpGain);
    checkBadges();
    save();
    return xpGain;
  }

  /**
   * Menyimpan atau memperbarui tulisan pengguna pada modul Writing
   */
  function saveWritingSubmission(entry) {
    const list = state.progress.writing.submissions;
    const now = new Date().toISOString();
    const existingIdx = entry.id ? list.findIndex((item) => item.id === entry.id) : -1;
    let saved;

    if (existingIdx >= 0) {
      saved = { ...list[existingIdx], ...entry, updatedAt: now };
      list[existingIdx] = saved;
    } else {
      saved = {
        id: 'w_' + Date.now(),
        createdAt: now,
        updatedAt: now,
        ...entry
      };
      list.unshift(saved);
    }

    // Catat skor ke riwayat
    const combinedScore = entry.rubricScore
      ? Math.round((entry.autoScore + entry.rubricScore) / 2)
      : entry.autoScore;
    recordResult({
      skill: 'writing',
      itemId: entry.taskId,
      title: entry.title,
      level: entry.level,
      score: combinedScore,
      passed: combinedScore >= 70,
      xp: existingIdx >= 0 ? 15 : 35
    });
    return saved;
  }

  /**
   * Menghapus tulisan dari riwayat Writing
   */
  function deleteWritingSubmission(id) {
    state.progress.writing.submissions = state.progress.writing.submissions.filter((item) => item.id !== id);
    save();
  }

  /**
   * Memperbarui jadwal Spaced Repetition (SRS) untuk sebuah kosakata
   * quality: 'again' (0 hari), 'hard' (1 hari), 'good' (3 hari), 'easy' (7 hari)
   */
  function updateVocabSRS(wordId, quality) {
    const srs = state.progress.vocabulary.srs;
    const prev = srs[wordId] || { box: 0, reviews: 0, correct: 0 };
    let nextBox = prev.box;
    let days = 1;

    if (quality === 'again') {
      nextBox = 0;
      days = 0;
    } else if (quality === 'hard') {
      nextBox = Math.max(1, prev.box);
      days = 1;
    } else if (quality === 'good') {
      nextBox = Math.min(5, prev.box + 1);
      days = nextBox <= 1 ? 1 : nextBox === 2 ? 3 : nextBox === 3 ? 6 : 12;
    } else if (quality === 'easy') {
      nextBox = Math.min(5, prev.box + 2);
      days = nextBox <= 2 ? 4 : nextBox === 3 ? 8 : 16;
    }

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);

    srs[wordId] = {
      box: nextBox,
      reviews: prev.reviews + 1,
      correct: prev.correct + (quality === 'again' ? 0 : 1),
      nextReview: nextDate.toISOString(),
      lastQuality: quality
    };

    const xp = quality === 'again' ? 3 : 8;
    state.xp += xp;
    touchDailyActivity(xp);
    checkBadges();
    save();
  }

  /**
   * Menghitung level pengguna (Level 1 - 10) berdasarkan total XP
   */
  function getUserRankLevel() {
    const thresholds = [
      { lvl: 1, min: 0, title: 'Pemula Antusias' },
      { lvl: 2, min: 150, title: 'Pelajar Aktif' },
      { lvl: 3, min: 350, title: 'Penjelajah Kata' },
      { lvl: 4, min: 650, title: 'Perangkai Kalimat' },
      { lvl: 5, min: 1000, title: 'Komunikator Muda' },
      { lvl: 6, min: 1500, title: 'Pembelajar Tangguh' },
      { lvl: 7, min: 2100, title: 'Cendekia Bahasa' },
      { lvl: 8, min: 2900, title: 'Pakar Ekspresi' },
      { lvl: 9, min: 3900, title: 'Duta Bahasa' },
      { lvl: 10, min: 5000, title: 'Master Bahasa Inggris' }
    ];
    let current = thresholds[0];
    let next = thresholds[1];
    for (let i = 0; i < thresholds.length; i++) {
      if (state.xp >= thresholds[i].min) {
        current = thresholds[i];
        next = thresholds[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((state.xp - current.min) / (next.min - current.min)) * 100))
      : 100;
    return {
      level: current.lvl,
      title: current.title,
      currentXP: state.xp,
      nextMinXP: next ? next.min : current.min,
      progressPct: pct
    };
  }

  /**
   * Menghitung rata-rata skor dan persentase penyelesaian per keterampilan
   */
  function getSkillStats() {
    const grammarTopics = window.AppData.grammar || [];
    const listeningItems = window.AppData.listening || [];
    const writingItems = window.AppData.writing || [];
    const vocabItems = window.AppData.vocabulary || [];
    const speakingPron = (window.AppData.speaking && window.AppData.speaking.pronunciation) || [];

    const grammarEntries = Object.values(state.progress.grammar);
    const grammarPassed = grammarEntries.filter((g) => g.passed).length;
    const grammarAvg = grammarEntries.length
      ? Math.round(grammarEntries.reduce((a, b) => a + b.bestScore, 0) / grammarEntries.length)
      : 0;

    const listeningEntries = Object.values(state.progress.listening);
    const listeningDone = listeningEntries.length;
    const listeningAvg = listeningDone
      ? Math.round(listeningEntries.reduce((a, b) => a + b.bestScore, 0) / listeningDone)
      : 0;

    const writingSubs = state.progress.writing.submissions;
    const uniqueWritingTasks = new Set(writingSubs.map((w) => w.taskId)).size;
    const writingAvg = writingSubs.length
      ? Math.round(
          writingSubs.reduce((a, b) => a + (b.rubricScore ? Math.round((b.autoScore + b.rubricScore) / 2) : b.autoScore), 0) /
            writingSubs.length
        )
      : 0;

    const speakingEntries = Object.values(state.progress.speaking);
    const speakingDone = speakingEntries.length;
    const speakingAvg = speakingDone
      ? Math.round(speakingEntries.reduce((a, b) => a + b.bestScore, 0) / speakingDone)
      : 0;

    const vocabSrsEntries = Object.values(state.progress.vocabulary.srs);
    const vocabMastered = vocabSrsEntries.filter((v) => v.box >= 2).length;
    const vocabQuizzes = state.progress.vocabulary.quizScores;
    const vocabAvg = vocabQuizzes.length
      ? Math.round(vocabQuizzes.reduce((a, b) => a + b.score, 0) / vocabQuizzes.length)
      : vocabSrsEntries.length
      ? Math.min(100, Math.round((vocabMastered / Math.max(1, vocabSrsEntries.length)) * 100))
      : 0;

    return {
      grammar: {
        label: 'Grammar',
        avgScore: grammarAvg,
        completed: grammarPassed,
        total: grammarTopics.length,
        completionPct: grammarTopics.length ? Math.round((grammarPassed / grammarTopics.length) * 100) : 0
      },
      listening: {
        label: 'Listening',
        avgScore: listeningAvg,
        completed: listeningDone,
        total: listeningItems.length,
        completionPct: listeningItems.length ? Math.round((listeningDone / listeningItems.length) * 100) : 0
      },
      writing: {
        label: 'Writing',
        avgScore: writingAvg,
        completed: uniqueWritingTasks,
        total: writingItems.length,
        completionPct: writingItems.length ? Math.round((uniqueWritingTasks / writingItems.length) * 100) : 0
      },
      speaking: {
        label: 'Speaking',
        avgScore: speakingAvg,
        completed: speakingDone,
        total: speakingPron.length,
        completionPct: speakingPron.length ? Math.min(100, Math.round((speakingDone / speakingPron.length) * 100)) : 0
      },
      vocabulary: {
        label: 'Kosakata',
        avgScore: vocabAvg,
        completed: vocabSrsEntries.length,
        total: vocabItems.length,
        completionPct: vocabItems.length ? Math.round((vocabSrsEntries.length / vocabItems.length) * 100) : 0
      }
    };
  }

  /**
   * Mendapatkan XP hari ini
   */
  function getTodayXP() {
    const today = window.App.utils.getTodayKey(0);
    return state.activityLog[today] || 0;
  }

  /**
   * Ekspor seluruh data progres dalam format JSON
   */
  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  /**
   * Impor data progres dari JSON cadangan
   */
  function importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
      throw new Error('Format file cadangan tidak valid.');
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    load();
    save();
  }

  /**
   * Ekspor riwayat nilai dalam format CSV
   */
  function exportCSV() {
    const rows = [['Tanggal', 'Keterampilan', 'Judul', 'Level', 'Skor (%)', 'Status', 'XP']];
    state.history.forEach((h) => {
      rows.push([
        window.App.utils.formatDateID(h.date),
        h.skill,
        `"${String(h.title || '').replace(/"/g, '""')}"`,
        h.level,
        h.score,
        h.passed ? 'Lulus' : 'Perlu Latihan',
        h.xpEarned
      ]);
    });
    return rows.map((r) => r.join(',')).join('\n');
  }

  /**
   * Mengatur ulang seluruh progres ke kondisi awal
   */
  function resetAll() {
    const theme = state.profile.theme;
    const fontSize = state.profile.fontSize;
    state = createDefaultState();
    state.profile.theme = theme;
    state.profile.fontSize = fontSize;
    save();
  }

  // Ekspos API penyimpanan global
  window.App.storage = {
    BADGES,
    load,
    save,
    getState: () => state,
    updateProfile: (patch) => {
      state.profile = { ...state.profile, ...patch };
      checkBadges();
      save();
    },
    addXP,
    recordResult,
    saveWritingSubmission,
    deleteWritingSubmission,
    updateVocabSRS,
    getUserRankLevel,
    getSkillStats,
    getTodayXP,
    exportJSON,
    importJSON,
    exportCSV,
    resetAll
  };
})();
