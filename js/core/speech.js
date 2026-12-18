/* ==========================================================================
   js/core/speech.js — Pembungkus Web Speech API (SpeechSynthesis & Recognition)
   Menangani pemilihan aksen US/UK, kecepatan, dialog 2 pembicara, serta fallback ramah
   ========================================================================== */

(function () {
  'use strict';

  const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let cachedVoices = [];
  let activeRecognition = null;
  let dialogueAborted = false;

  /**
   * Memuat daftar suara browser secara asinkron
   */
  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    cachedVoices = window.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  /**
   * Memeriksa ketersediaan TTS dan STT
   */
  function isSynthesisSupported() {
    return 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }

  function isRecognitionSupported() {
    return !!SpeechRecognitionAPI;
  }

  /**
   * Memilih suara terbaik sesuai bahasa (en-US / en-GB) dan indeks variasi pembicara
   */
  function pickVoice(lang, variantIndex) {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;

    const targetLang = (lang || 'en-US').toLowerCase();
    // Cari yang cocok persis terlebih dahulu
    let matches = voices.filter((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === targetLang);
    // Jika tidak ada, cari berdasarkan prefix bahasa (misal en-)
    if (!matches.length) {
      const prefix = targetLang.split('-')[0];
      matches = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    }
    if (!matches.length) return null;

    // Utamakan suara Google/Microsoft/Natural bila ada
    matches.sort((a, b) => {
      const scoreA = /google|natural|samantha|daniel|zira|david/i.test(a.name) ? 1 : 0;
      const scoreB = /google|natural|samantha|daniel|zira|david/i.test(b.name) ? 1 : 0;
      return scoreB - scoreA;
    });

    const idx = variantIndex ? variantIndex % matches.length : 0;
    return matches[idx] || matches[0];
  }

  /**
   * Menghentikan seluruh audio TTS yang sedang diputar
   */
  function stopSpeaking() {
    dialogueAborted = true;
    if (isSynthesisSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // Abaikan jika browser menolak cancel saat idle
      }
    }
  }

  /**
   * Menjeda / melanjutkan audio TTS
   */
  function pauseSpeaking() {
    if (isSynthesisSupported()) {
      window.speechSynthesis.pause();
    }
  }

  function resumeSpeaking() {
    if (isSynthesisSupported()) {
      window.speechSynthesis.resume();
    }
  }

  /**
   * Membacakan teks bahasa Inggris dengan SpeechSynthesis
   */
  function speak(text, options) {
    const opts = options || {};
    if (!isSynthesisSupported()) {
      const msg = 'Browser Anda tidak mendukung fitur suara (SpeechSynthesis). Gunakan Chrome atau Edge terbaru, atau baca teks alternatif yang tersedia.';
      if (opts.onError) opts.onError(msg);
      else if (window.App.utils) window.App.utils.showToast(msg, 'warning');
      return false;
    }

    stopSpeaking();
    dialogueAborted = false;

    const state = window.App.storage ? window.App.storage.getState() : null;
    const lang = opts.lang || (state && state.profile.accent) || 'en-US';
    const rate = typeof opts.rate === 'number' ? opts.rate : 1;
    const pitch = typeof opts.pitch === 'number' ? opts.pitch : 1;

    try {
      const utter = new SpeechSynthesisUtterance(String(text || ''));
      utter.lang = lang;
      utter.rate = rate;
      utter.pitch = pitch;

      const voice = pickVoice(lang, opts.variantIndex || 0);
      if (voice) utter.voice = voice;

      utter.onstart = () => {
        if (opts.onStart) opts.onStart();
      };
      utter.onend = () => {
        if (opts.onEnd) opts.onEnd();
      };
      utter.onerror = (ev) => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        const msg = 'Audio tidak dapat diputar pada perangkat ini. Pastikan volume aktif atau coba gunakan browser Google Chrome.';
        if (opts.onError) opts.onError(msg);
        else if (window.App.utils) window.App.utils.showToast(msg, 'warning');
      };

      window.speechSynthesis.speak(utter);
      return true;
    } catch (err) {
      if (opts.onError) opts.onError('Gagal memulai pemutar suara browser.');
      return false;
    }
  }

  /**
   * Membacakan dialog bergantian antara 2 pembicara dengan variasi pitch/suara
   */
  function speakDialogue(lines, options) {
    const opts = options || {};
    if (!isSynthesisSupported()) {
      if (opts.onError) opts.onError('Fitur audio SpeechSynthesis tidak tersedia di browser ini.');
      return false;
    }

    stopSpeaking();
    dialogueAborted = false;

    const state = window.App.storage ? window.App.storage.getState() : null;
    const lang = opts.lang || (state && state.profile.accent) || 'en-US';
    const rate = typeof opts.rate === 'number' ? opts.rate : 1;

    let index = 0;

    function playNext() {
      if (dialogueAborted || index >= lines.length) {
        if (opts.onEnd) opts.onEnd();
        return;
      }
      const item = lines[index];
      if (opts.onLineChange) opts.onLineChange(index, item);

      const utter = new SpeechSynthesisUtterance(item.text);
      utter.lang = lang;
      utter.rate = rate;
      // Bedakan nada antara pembicara pertama dan kedua
      const isSecond = index % 2 === 1;
      utter.pitch = isSecond ? 1.15 : 0.92;
      const voice = pickVoice(lang, isSecond ? 1 : 0);
      if (voice) utter.voice = voice;

      utter.onend = () => {
        index++;
        if (!dialogueAborted) {
          setTimeout(playNext, 320);
        }
      };
      utter.onerror = (ev) => {
        if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
        if (opts.onError) opts.onError('Terjadi kendala saat memutar audio dialog.');
      };

      window.speechSynthesis.speak(utter);
    }

    if (opts.onStart) opts.onStart();
    playNext();
    return true;
  }

  /**
   * Memulai perekaman pengenalan suara (SpeechRecognition)
   */
  function startRecognition(options) {
    const opts = options || {};
    if (!isRecognitionSupported()) {
      const msg = 'Browser Anda belum mendukung SpeechRecognition (pengenalan suara). Disarankan memakai Google Chrome / Microsoft Edge, atau gunakan Mode Alternatif di bawah.';
      if (opts.onError) opts.onError(msg, 'unsupported');
      return false;
    }

    stopRecognition();
    stopSpeaking();

    try {
      const rec = new SpeechRecognitionAPI();
      const state = window.App.storage ? window.App.storage.getState() : null;
      rec.lang = opts.lang || (state && state.profile.accent) || 'en-US';
      rec.interimResults = opts.interimResults !== false;
      rec.continuous = !!opts.continuous;
      rec.maxAlternatives = 1;

      let finalTranscript = '';

      rec.onstart = () => {
        if (opts.onStart) opts.onStart();
      };

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += (finalTranscript ? ' ' : '') + piece;
          } else {
            interim += piece;
          }
        }
        if (opts.onInterim) opts.onInterim((finalTranscript + ' ' + interim).trim());
        if (finalTranscript && !rec.continuous && opts.onResult) {
          opts.onResult(finalTranscript.trim());
        }
      };

      rec.onerror = (event) => {
        const code = event ? event.error : 'unknown';
        let msg = 'Terjadi gangguan pada mikrofon. Silakan coba lagi atau gunakan Mode Alternatif.';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          msg = 'Izin mikrofon ditolak oleh browser. Klik ikon gembok/mikrofon di bilah alamat untuk mengizinkan, atau aktifkan Mode Alternatif.';
        } else if (code === 'no-speech') {
          msg = 'Suara tidak terdeteksi. Dekatkan mulut ke mikrofon dan ucapkan kalimat dengan jelas.';
        } else if (code === 'audio-capture') {
          msg = 'Mikrofon tidak ditemukan di perangkat Anda. Gunakan Mode Alternatif untuk tetap berlatih.';
        } else if (code === 'network') {
          msg = 'Pengenalan suara memerlukan koneksi internet di Chrome. Anda tetap bisa memakai Mode Alternatif tanpa mikrofon.';
        }
        if (opts.onError) opts.onError(msg, code);
      };

      rec.onend = () => {
        activeRecognition = null;
        if (rec.continuous && finalTranscript && opts.onResult) {
          opts.onResult(finalTranscript.trim());
        }
        if (opts.onEnd) opts.onEnd(finalTranscript.trim());
      };

      activeRecognition = rec;
      rec.start();
      return true;
    } catch (err) {
      if (opts.onError) {
        opts.onError('Tidak dapat mengaktifkan mikrofon. Pastikan halaman diakses melalui Chrome/Edge.', 'start-failed');
      }
      return false;
    }
  }

  /**
   * Menghentikan perekaman pengenalan suara aktif
   */
  function stopRecognition() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (e) {
        // Abaikan jika sudah berhenti
      }
      activeRecognition = null;
    }
  }

  window.App.speech = {
    isSynthesisSupported,
    isRecognitionSupported,
    speak,
    speakDialogue,
    pauseSpeaking,
    resumeSpeaking,
    stopSpeaking,
    startRecognition,
    stopRecognition
  };
})();
