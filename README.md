# 📘 PintarInggris — Aplikasi Web Belajar Bahasa Inggris Lengkap

**Penyusun:** winataarsa

Aplikasi web belajar Bahasa Inggris mandiri untuk pelajar SD–SMA dan umum menggunakan **HTML, CSS, dan JavaScript murni** (tanpa backend dan tanpa proses build). Antarmuka berbahasa Indonesia dengan materi latihan berbahasa Inggris dari level **Pemula (A1–A2)**, **Menengah (B1–B2)**, hingga **Mahir (C1)**.

---

## ✨ Ringkasan Fitur & Isi Materi

1. **Dashboard & Tes Penempatan**: 15 soal tes penempatan bertingkat (A1–C1), sapaan personal, pilihan level, target harian XP, streak belajar, level pengguna, 12 lencana, dan grafik progres SVG per keterampilan.
2. **Modul Grammar (31 Topik, 248 Soal)**:
   - Mencakup **16 Tenses lengkap** + Parts of Speech, Articles, Nouns, Pronouns, Adjectives & Adverbs, Comparison, Prepositions, Modal Verbs, Conditional (0–3), Passive Voice, Direct/Indirect Speech, Relative Clauses, Question Tags, Gerund & Infinitive, serta Conjunctions.
   - 5 jenis latihan: Pilihan Ganda, Isian, Susun Kata (Drag & Drop + Klik), Temukan Kesalahan, dan Cocokkan.
   - Kuis akhir per topik dengan batas lulus **70%**.
3. **Modul Listening (30 Materi — 10 per Level)**:
   - Suara berbasis **Web SpeechSynthesis** (pilihan aksen US/UK, kecepatan `0.75x`, `1x`, `1.25x`, putar/jeda/ulang).
   - 4 tipe latihan: Dengar & Pilih, Dictation (diff perbandingan kata), Dialog 2 pembicara, dan Lengkapi Lirik/Teks Rumpang + transkrip & terjemahan.
4. **Modul Writing (30 Tugas — 10 per Level)**:
   - Menyusun kalimat, melengkapi paragraf, paragraf, email, esai deskripsi, narasi, opini, dan teks prosedur.
   - Penghitung kata real-time, timer, pemeriksa otomatis (jumlah kata, kapitalisasi, tanda baca, kata hubung, tips), rubrik penilaian mandiri 4 aspek, dan riwayat tulisan yang bisa diedit ulang.
5. **Modul Speaking (90 Item Pelafalan + 6 Mode Latihan)**:
   - 30 kalimat pelafalan per level (total 90 item) dengan **Web SpeechRecognition** + skor kemiripan & penanda kata salah + **Mode Alternatif** ramah jika browser/mikrofon tidak mendukung.
   - Baca Paragraf (9), Tongue Twister (9), Role Play bergantian (6 skenario), Pertanyaan Lisan Q&A (9), Panduan Pelafalan Bunyi Sulit (8), dan Frasa Percakapan Sehari-hari (6 situasi).
6. **Modul Kosakata (90 Kata, 9 Tema)**:
   - Flashcard 3D bersuara, Kuis 3 mode, dan **Spaced Repetition (SRS)** yang tersimpan di `localStorage`.
7. **Rapor, Gamifikasi & Aksesibilitas**:
   - Analisis topik kuat/lemah, rekomendasi materi dinamis, papan peringkat lokal, cetak rapor (`Ctrl+P`), ekspor/impor JSON & CSV, reset progres, mode terang/gelap, pengatur ukuran huruf (`A- / A / A+`), dan navigasi keyboard.

---

## 🚀 Cara Menjalankan Aplikasi

Anda dapat memilih salah satu cara berikut:

### Cara 1 — Langsung di Browser (Paling Mudah)
1. Buka folder proyek `belajar-bahasa-inggris`.
2. Klik dua kali file `index.html` untuk membukanya langsung di **Google Chrome** atau **Microsoft Edge** (disarankan agar fitur suara `SpeechSynthesis` & mikrofon `SpeechRecognition` berfungsi penuh).

### Cara 2 — Melalui Local Server (Direkomendasikan untuk Izin Mikrofon Permanen)
Di Windows PowerShell / Terminal, jalankan salah satu perintah berikut di dalam folder proyek:
```powershell
# Menggunakan Python 3
python -m http.server 8080

# Atau menggunakan Node.js (npx)
npx serve -l 8080 .
```
Lalu buka `http://localhost:8080` di Google Chrome / Edge.

---

## ➕ Cara Menambah Soal atau Materi Baru

Seluruh data soal terpisah rapi di folder `js/data/`:

| Modul | File Data | Cara Menambah |
| :--- | :--- | :--- |
| **Tes Penempatan** | `js/data/placement-data.js` | Tambah objek soal baru ke array `window.AppData.placement`. |
| **Grammar** | `js/data/grammar-tenses-1.js`, `grammar-tenses-2.js`, `grammar-topics-1.js`, `grammar-topics-2.js` | Tambah objek soal baru (`mcq`, `fill`, `arrange`, `error`, atau `match`) ke array `exercises` pada topik yang diinginkan, atau tambah objek topik baru ke array `TOPICS`. |
| **Listening** | `js/data/listening-data.js` | Tambah objek baru bertipe `mcq`, `dictation`, `dialogue`, atau `cloze` dengan `level: 'A1' | 'B1' | 'C1'`. |
| **Writing** | `js/data/writing-data.js` | Tambah objek tugas baru ke array `window.AppData.writing` berisi `title`, `level`, `category`, `instruction`, `minWords`, `outline`, `usefulPhrases`, dan `sampleAnswer`. |
| **Speaking** | `js/data/speaking-data.js` | Tambah item baru ke `pronunciation`, `paragraphs`, `twisters`, `roleplays`, `qa`, `guide`, atau `phrases`. |
| **Kosakata** | `js/data/vocab-data.js` | Tambah objek kosakata baru (`id`, `level`, `theme`, `word`, `pos`, `ipa`, `meaning`, `example`, `exampleId`) ke array `window.AppData.vocabulary`. |
