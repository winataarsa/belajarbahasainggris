/* ==========================================================================
   js/data/grammar-topics-2.js — 7 Topik Grammar Lanjutan (56 Soal Lengkap)
   Conditionals 0-3, Passive Voice, Direct/Indirect Speech, Relative Clauses,
   Question Tags, Gerund & Infinitive, Conjunctions
   ========================================================================== */

(function () {
  'use strict';

  const TOPICS = [
    /* 25. CONDITIONAL SENTENCES (0–3) */
    {
      id: 'conditionals',
      title: 'Conditional Sentences (Tipe 0, 1, 2, & 3)',
      category: 'Kalimat Kompleks',
      level: 'B1',
      summary: 'Menyusun kalimat pengandaian fakta ilmiah, kemungkinan nyata, khayalan sekarang, dan penyesalan lampau.',
      explanation:
        'Kalimat pengandaian terdiri dari If-clause (syarat) dan Main clause (akibat). Tipe 0: fakta umum (Present + Present). Tipe 1: kemungkinan nyata di masa depan (Present + will V1). Tipe 2: khayalan/tidak nyata sekarang (Past + would V1; gunakan "were" untuk semua subjek). Tipe 3: penyesalan masa lampau (Past Perfect + would have V3).',
      formulas: [
        { label: 'Tipe 0 & Tipe 1', pattern: 'T0: If + V1, V1 | T1: If + V1, will + V1', example: 'If you heat ice, it melts. / If it rains, we will stay home.' },
        { label: 'Tipe 2 (Sekarang)', pattern: 'If + V2 (atau were), S + would + V1', example: 'If I were you, I would take the scholarship.' },
        { label: 'Tipe 3 (Lampau)', pattern: 'If + had + V3, S + would + have + V3', example: 'If she had left earlier, she would have caught the bus.' }
      ],
      examples: [
        { en: 'If plants do not get sunlight, they die.', id: 'Jika tanaman tidak mendapat sinar matahari, mereka mati. (Tipe 0)' },
        { en: 'If you study consistently, you will improve quickly.', id: 'Jika kamu belajar konsisten, kamu akan cepat berkembang. (Tipe 1)' },
        { en: 'If I had more free time, I would learn to paint.', id: 'Andai saya punya lebih banyak waktu luang, saya akan belajar melukis. (Tipe 2)' }
      ],
      commonMistakes: [
        { wrong: 'If it will rain tomorrow, we will cancel the trip.', right: 'If it rains tomorrow, we will cancel the trip.', note: 'Pada Tipe 1, jangan pakai "will" di dalam If-clause; gunakan Simple Present.' },
        { wrong: 'If I would have known, I would have helped.', right: 'If I had known, I would have helped.', note: 'Pada Tipe 3, If-clause memakai "had + V3", bukan "would have".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'If you mix blue and yellow paint, you ___ green.',
          options: ['get', 'got', 'would get', 'would have gotten'],
          answer: 0,
          explanation: 'Fakta ilmiah yang selalu benar menggunakan Conditional Type 0 (Present + Present): get.'
        },
        {
          type: 'mcq',
          prompt: 'If I ___ taller, I would join the national basketball team.',
          options: ['am', 'were', 'had been', 'will be'],
          answer: 1,
          explanation: 'Conditional Type 2 untuk pengandaian sekarang secara baku menggunakan "were" untuk subjek "I".'
        },
        {
          type: 'fill',
          prompt: 'If Budi finishes his homework early, he ___ (play) football with us.',
          answers: ['will play', "'ll play"],
          hint: 'Conditional Type 1 (kemungkinan nyata).',
          explanation: 'If + Simple Present ("finishes") berpasangan dengan "will + V1": will play.'
        },
        {
          type: 'fill',
          prompt: 'If they ___ (check) the map, they wouldn\'t have gotten lost yesterday.',
          answers: ['had checked'],
          hint: 'Conditional Type 3 di dalam If-clause.',
          explanation: 'Klausa utama memakai "wouldn\'t have gotten" (Tipe 3), maka If-clause memakai Past Perfect: had checked.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Conditional Type 2 yang benar:',
          words: ['If', 'I', 'were', 'you,', 'I', 'would', 'accept', 'the', 'offer.'],
          answer: 'If I were you, I would accept the offer.',
          explanation: 'Ungkapan saran klasik Tipe 2: If I were you, I would + V1.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['If she', 'will pass', 'the entrance test,', 'her parents will be proud.'],
          errorIndex: 1,
          correction: 'passes',
          explanation: 'Di dalam If-clause Tipe 1 tidak memakai "will"; gunakan Simple Present ("passes").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['If we', 'had invited', 'Rina,', 'she would come to the party yesterday.'],
          errorIndex: 3,
          correction: 'she would have come to the party yesterday.',
          explanation: 'Karena If-clause Past Perfect dan waktunya lampau ("yesterday"), gunakan Tipe 3: would have come.'
        },
        {
          type: 'match',
          prompt: 'Cocokkan jenis Conditional dengan contoh kalimatnya:',
          pairs: [
            { left: 'Type 0 (Fakta)', right: 'If water freezes, it expands.' },
            { left: 'Type 1 (Nyata)', right: 'If it is sunny, we will go hiking.' },
            { left: 'Type 2 (Khayalan)', right: 'If I owned a boat, I would sail to Flores.' },
            { left: 'Type 3 (Lampau)', right: 'If he had trained, he would have won.' }
          ],
          explanation: 'Setiap tipe memiliki kombinasi tense yang khas untuk membedakan tingkat kenyataannya.'
        }
      ]
    },

    /* 26. PASSIVE VOICE */
    {
      id: 'passive-voice',
      title: 'Passive Voice (Kalimat Pasif)',
      category: 'Kalimat Kompleks',
      level: 'B1',
      summary: 'Mengubah fokus kalimat dari pelaku ke objek yang dikenai tindakan (be + V3).',
      explanation:
        'Kalimat pasif digunakan saat objek atau hasil tindakan lebih penting daripada pelakunya, atau pelakunya tidak diketahui. Rumus inti semua bentuk pasif adalah: "be (sesuai tense) + V3 (Past Participle)". Pelaku dapat ditambahkan dengan "by ..." jika diperlukan.',
      formulas: [
        { label: 'Present / Past Simple Passive', pattern: 'S + am/is/are / was/were + V3', example: 'Batik is made in Indonesia. / The bridge was built in 1998.' },
        { label: 'Continuous Passive', pattern: 'S + am/is/are/was/were + being + V3', example: 'The road is being repaired now.' },
        { label: 'Perfect & Modal Passive', pattern: 'has/have/had + been + V3 | Modal + be + V3', example: 'The report has been sent. / Rules must be followed.' }
      ],
      examples: [
        { en: 'English is spoken in more than fifty countries.', id: 'Bahasa Inggris digunakan di lebih dari lima puluh negara.' },
        { en: 'The Mona Lisa was painted by Leonardo da Vinci.', id: 'Mona Lisa dilukis oleh Leonardo da Vinci.' },
        { en: 'All assignments must be submitted before Friday.', id: 'Semua tugas harus dikumpulkan sebelum hari Jumat.' }
      ],
      commonMistakes: [
        { wrong: 'The cake was ate by my brother.', right: 'The cake was eaten by my brother.', note: 'Kalimat pasif selalu menggunakan V3 (eaten), bukan V2 (ate).' },
        { wrong: 'The car is repairing right now.', right: 'The car is being repaired right now.', note: 'Mobil tidak bisa memperbaiki dirinya sendiri; gunakan bentuk pasif continuous (is being repaired).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Thousands of tons of coffee ___ by Indonesia every year.',
          options: ['export', 'exported', 'are exported', 'is exporting'],
          answer: 2,
          explanation: 'Kopi diekspor (pasif) secara rutin (Simple Present) dengan subjek jamak "Thousands of tons": are exported.'
        },
        {
          type: 'mcq',
          prompt: 'The classroom ___ when the principal walked in.',
          options: ['was cleaning', 'was being cleaned', 'is cleaned', 'has cleaned'],
          answer: 1,
          explanation: 'Aksi pasif yang sedang berlangsung di masa lampau memakai Past Continuous Passive: was being cleaned.'
        },
        {
          type: 'fill',
          prompt: 'The telephone ___ (invent) by Alexander Graham Bell in 1876.',
          answers: ['was invented'],
          hint: 'Past Simple Passive untuk subjek tunggal.',
          explanation: 'Peristiwa lampau pasif tunggal: was + V3 (was invented).'
        },
        {
          type: 'fill',
          prompt: 'This problem can ___ (solve) if we work together.',
          answers: ['be solved'],
          hint: 'Modal Passive: be + V3.',
          explanation: 'Setelah modal "can", bentuk pasifnya adalah "be + V3": be solved.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Passive Voice yang benar:',
          words: ['The', 'invitations', 'have', 'already', 'been', 'sent', 'out.'],
          answer: 'The invitations have already been sent out.',
          explanation: 'Present Perfect Passive: Subject + have + already + been + V3 (sent out).'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['The old museum', 'was', 'build', 'over a century ago.'],
          errorIndex: 2,
          correction: 'built',
          explanation: 'Kalimat pasif wajib menggunakan V3 ("built"), bukan V1 ("build").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Our order', 'has', 'being delivered', 'to the front desk.'],
          errorIndex: 2,
          correction: 'been delivered',
          explanation: 'Present Perfect Passive memakai "has + been + V3" ("been delivered"), bukan "being".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kalimat aktif di kiri dengan bentuk pasifnya yang tepat di kanan:',
          pairs: [
            { left: 'Chef Rino cooks the soup.', right: 'The soup is cooked by Chef Rino.' },
            { left: 'Chef Rino cooked the soup.', right: 'The soup was cooked by Chef Rino.' },
            { left: 'Chef Rino will cook the soup.', right: 'The soup will be cooked by Chef Rino.' }
          ],
          explanation: 'Perubahan tense aktif tercermin pada bentuk "be" (is / was / will be) diikuti V3 tetap ("cooked").'
        }
      ]
    },

    /* 27. DIRECT & INDIRECT SPEECH */
    {
      id: 'reported-speech',
      title: 'Direct & Indirect Speech (Reported Speech)',
      category: 'Kalimat Kompleks',
      level: 'B1',
      summary: 'Melaporkan ucapan, pertanyaan, dan perintah orang lain dengan penyesuaian tense dan kata ganti.',
      explanation:
        'Saat mengubah Direct Speech (kalimat langsung bertanda kutip) menjadi Indirect/Reported Speech dengan kata kerja pelapor lampau (said, told, asked), terjadi mundur tense (backshift): Present→Past, Past→Past Perfect, will→would, can→could. Kata keterangan waktu juga berubah (now→then, today→that day, tomorrow→the next day, yesterday→the day before). Pada pertanyaan tak langsung, urutan kata kembali normal (S + V), bukan urutan tanya!',
      formulas: [
        { label: 'Pernyataan', pattern: 'S + said (that) / told O (that) + klausa (backshift)', example: '"I am tired." → She said that she was tired.' },
        { label: 'Pertanyaan Yes/No & WH', pattern: 'asked + if/whether / WH-word + S + V (tanpa do/did)', example: '"Where do you live?" → He asked where I lived.' },
        { label: 'Perintah / Permintaan', pattern: 'told / asked + O + (not) to + V1', example: '"Don\'t run!" → The teacher told us not to run.' }
      ],
      examples: [
        { en: 'Direct: "I will finish it tomorrow." → Indirect: He said he would finish it the next day.', id: 'Dia berkata bahwa ia akan menyelesaikannya keesokan harinya.' },
        { en: 'Direct: "Have you seen my keys?" → Indirect: She asked me if I had seen her keys.', id: 'Dia bertanya apakah saya telah melihat kuncinya.' },
        { en: 'Direct: "Please open the window." → Indirect: He asked me to open the window.', id: 'Dia meminta saya untuk membuka jendela.' }
      ],
      commonMistakes: [
        { wrong: 'She asked me where did I go.', right: 'She asked me where I had gone.', note: 'Dalam kalimat tanya tak langsung, jangan gunakan "did" sebelum subjek; pakai urutan kalimat pernyataan.' },
        { wrong: 'He said me that he was busy.', right: 'He told me that he was busy.', note: '"Tell" diikuti objek orang (told me); "say" tidak langsung diikuti objek orang (said to me / said that).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Dika said, "I am reading a great book." → Dika said that he ___ a great book.',
          options: ['is reading', 'was reading', 'reads', 'has read'],
          answer: 1,
          explanation: 'Present Continuous ("am reading") mundur satu langkah menjadi Past Continuous ("was reading").'
        },
        {
          type: 'mcq',
          prompt: 'She asked me ___ I could help her carry the box.',
          options: ['that', 'what', 'whether', 'did'],
          answer: 2,
          explanation: 'Pertanyaan Yes/No dalam reported speech dihubungkan menggunakan "if" atau "whether".'
        },
        {
          type: 'fill',
          prompt: 'The librarian told the students ___ (not / talk) loudly in the reading room.',
          answers: ['not to talk'],
          hint: 'Larangan dalam reported speech: not to + V1.',
          explanation: 'Kalimat perintah negatif berubah menjadi "told + objek + not to + V1": not to talk.'
        },
        {
          type: 'fill',
          prompt: '"I can swim well," Rani said. → Rani said that she ___ swim well.',
          answers: ['could'],
          hint: 'Bentuk lampau (backshift) dari can.',
          explanation: 'Modal "can" pada Direct Speech berubah menjadi "could" pada Indirect Speech.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi Reported Question yang benar:',
          words: ['He', 'asked', 'me', 'what', 'time', 'the', 'bus', 'left.'],
          answer: 'He asked me what time the bus left.',
          explanation: 'Urutan pertanyaan tak langsung: He asked me + WH-word (what time) + Subjek (the bus) + Verb (left).'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My friend', 'said me', 'that', 'he had won the contest.'],
          errorIndex: 1,
          correction: 'told me',
          explanation: 'Jika langsung diikuti objek orang ("me"), gunakan "told me", bukan "said me".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['The tourist', 'asked', 'where', 'was the nearest station.'],
          errorIndex: 3,
          correction: 'the nearest station was.',
          explanation: 'Pertanyaan tidak langsung memakai urutan pernyataan (Subjek dulu lalu Verb): the nearest station was.'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata waktu Direct Speech dengan bentuk Indirect Speech-nya:',
          pairs: [
            { left: 'today', right: 'that day' },
            { left: 'tomorrow', right: 'the next day' },
            { left: 'yesterday', right: 'the day before' },
            { left: 'here', right: 'there' }
          ],
          explanation: 'Penanda waktu dan tempat berubah sesuai sudut pandang pelapor: today→that day, tomorrow→the next day, yesterday→the day before, here→there.'
        }
      ]
    },

    /* 28. RELATIVE CLAUSES */
    {
      id: 'relative-clauses',
      title: 'Relative Clauses (who, whom, whose, which, that, where)',
      category: 'Kalimat Kompleks',
      level: 'B1',
      summary: 'Menggabungkan dua kalimat untuk menjelaskan kata benda menggunakan kata ganti penghubung.',
      explanation:
        'Relative clause memberi informasi tambahan tentang kata benda di depannya. Gunakan "who" untuk orang (subjek), "whom" untuk orang (objek/formal), "whose" untuk kepemilikan, "which" untuk benda/hewan, "that" untuk orang atau benda (hanya pada defining clause tanpa koma!), dan "where" untuk tempat.',
      formulas: [
        { label: 'Orang (Subjek/Objek/Milik)', pattern: 'who (subjek) | whom (objek) | whose + noun (kepemilikan)', example: 'The girl whose painting won is my cousin.' },
        { label: 'Benda, Tempat, Waktu', pattern: 'which / that (benda) | where (tempat) | when (waktu)', example: 'This is the café where we first met.' },
        { label: 'Non-Defining (Berkoma)', pattern: 'Informasi tambahan diapit koma — JANGAN pakai "that"!', example: 'Bali, which is famous for its beaches, attracts millions.' }
      ],
      examples: [
        { en: 'The scientist who discovered penicillin changed modern medicine.', id: 'Ilmuwan yang menemukan penisilin mengubah dunia kedokteran modern.' },
        { en: 'I love the backpack that you gave me.', id: 'Saya suka tas ransel yang kamu berikan kepadaku.' },
        { en: 'The man whose car broke down called a mechanic.', id: 'Pria yang mobilnya mogok itu menelepon montir.' }
      ],
      commonMistakes: [
        { wrong: 'The student which won the medal is from Surabaya.', right: 'The student who won the medal is from Surabaya.', note: 'Untuk orang, gunakan "who" (atau "that"), bukan "which".' },
        { wrong: 'My hometown, that is near Mount Bromo, is cool.', right: 'My hometown, which is near Mount Bromo, is cool.', note: 'Pada non-defining relative clause (diapit koma), tidak boleh memakai "that"; gunakan "which".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'That is the author ___ novel won the national literature award.',
          options: ['who', 'whom', 'whose', 'which'],
          answer: 2,
          explanation: 'Menyatakan kepemilikan ("novel milik penulis itu") menggunakan "whose".'
        },
        {
          type: 'mcq',
          prompt: 'Yogyakarta, ___ is known as a student city, has rich cultural heritage.',
          options: ['that', 'which', 'who', 'where'],
          answer: 1,
          explanation: 'Karena diapit koma (non-defining clause) dan menjadi subjek kata kerja "is known", wajib memakai "which".'
        },
        {
          type: 'fill',
          prompt: 'Do you remember the park ___ we used to play hide-and-seek?',
          answers: ['where'],
          hint: 'Relative adverb untuk tempat.',
          explanation: '"Where" menggantikan "in the park" untuk menjelaskan lokasi kejadian.'
        },
        {
          type: 'fill',
          prompt: 'The doctor ___ treated my grandfather is very patient.',
          answers: ['who', 'that'],
          hint: 'Relative pronoun subjek untuk orang.',
          explanation: 'Sebagai subjek yang merujuk pada orang ("The doctor"), gunakan "who" atau "that".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Relative Clause yang tepat:',
          words: ['The', 'book', 'which', 'I', 'borrowed', 'yesterday', 'is', 'fascinating.'],
          answer: 'The book which I borrowed yesterday is fascinating.',
          explanation: 'Relative clause "which I borrowed yesterday" langsung mengikuti kata benda "The book".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['The musician', 'which', 'composed this song', 'lives in Bandung.'],
          errorIndex: 1,
          correction: 'who',
          explanation: '"The musician" adalah orang, sehingga tidak memakai "which" melainkan "who".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My bicycle,', 'that', 'I bought last year,', 'still looks brand new.'],
          errorIndex: 1,
          correction: 'which',
          explanation: 'Setelah koma pada non-defining relative clause, "that" tidak diperbolehkan; gunakan "which".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan relative pronoun dengan fungsinya:',
          pairs: [
            { left: 'who', right: 'The teacher ___ teaches biology' },
            { left: 'whose', right: 'The boy ___ dog ran away' },
            { left: 'where', right: 'The village ___ I grew up' },
            { left: 'when', right: 'The day ___ we graduated' }
          ],
          explanation: 'who = orang, whose = kepemilikan, where = tempat, when = waktu.'
        }
      ]
    },

    /* 29. QUESTION TAGS */
    {
      id: 'question-tags',
      title: 'Question Tags (Pertanyaan Penegas)',
      category: 'Kalimat Kompleks',
      level: 'B1',
      summary: 'Menambahkan pertanyaan singkat di akhir kalimat untuk meminta konfirmasi ("..., bukan?").',
      explanation:
        'Aturan emas Question Tags: Kalimat POSITIF memakai tag NEGATIF; kalimat NEGATIF (termasuk yang mengandung never, seldom, hardly, nobody) memakai tag POSITIF. Gunakan kata bantu (auxiliary) yang sama dan pronoun subjek. Pengecualian penting: "I am..." → ", aren\'t I?", "Let\'s..." → ", shall we?", dan kalimat perintah → ", will you?".',
      formulas: [
        { label: 'Positif → Tag Negatif', pattern: 'Kalimat positif, + auxiliary + n\'t + pronoun?', example: 'She is a nurse, isn\'t she? / You like tea, don\'t you?' },
        { label: 'Negatif → Tag Positif', pattern: 'Kalimat negatif, + auxiliary + pronoun?', example: 'They haven\'t left, have they? / He never lies, does he?' },
        { label: 'Pengecualian Khusus', pattern: 'I am → aren\'t I? | Let\'s → shall we? | Everyone → they', example: 'I am early, aren\'t I? / Let\'s start, shall we?' }
      ],
      examples: [
        { en: 'You finished the project, didn\'t you?', id: 'Kamu sudah menyelesaikan proyeknya, bukan?' },
        { en: 'She rarely drinks soda, does she?', id: 'Dia jarang minum soda, kan?' },
        { en: 'Let\'s practice English together, shall we?', id: 'Ayo berlatih bahasa Inggris bersama, ya?' }
      ],
      commonMistakes: [
        { wrong: 'I am on the right bus, amn\'t I?', right: 'I am on the right bus, aren\'t I?', note: 'Tag negatif untuk "I am" yang baku adalah "aren\'t I?", bukan "amn\'t I?".' },
        { wrong: 'He never comes late, doesn\'t he?', right: 'He never comes late, does he?', note: 'Kata "never" sudah bermakna negatif, sehingga tagnya harus positif ("does he?").' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'I am responsible for this report, ___?',
          options: ['am not I', 'aren\'t I', 'don\'t I', 'isn\'t it'],
          answer: 1,
          explanation: 'Pengecualian baku untuk "I am..." dalam Question Tag adalah "aren\'t I?".'
        },
        {
          type: 'mcq',
          prompt: 'Nobody called while I was out, ___?',
          options: ['didn\'t they', 'did he', 'did they', 'wasn\'t it'],
          answer: 2,
          explanation: '"Nobody" bermakna negatif dan kata gantinya dalam tag adalah "they", sehingga menjadi "did they?".'
        },
        {
          type: 'fill',
          prompt: 'Let\'s go to the bookstore after class, ___?',
          answers: ['shall we'],
          hint: 'Pengecualian khusus untuk ajakan "Let\'s...".',
          explanation: 'Kalimat ajakan diawali "Let\'s" selalu memakai tag "shall we?".'
        },
        {
          type: 'fill',
          prompt: 'Your sister can play the piano beautifully, ___?',
          answers: ["can't she"],
          hint: 'Modal can (positif) → tag negatif + pronoun untuk sister.',
          explanation: 'Kalimat positif dengan modal "can" dan subjek "Your sister" (she) menjadi "can\'t she?".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan Question Tag yang benar:',
          words: ['They', 'have', 'visited', 'Borobudur', 'before,', 'haven\'t', 'they?'],
          answer: 'They have visited Borobudur before, haven\'t they?',
          explanation: 'Present Perfect positif ("have visited") memakai tag negatif "haven\'t they?".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She', 'hardly ever', 'eats fast food,', 'doesn\'t she?'],
          errorIndex: 3,
          correction: 'does she?',
          explanation: '"Hardly ever" sudah bernilai negatif, sehingga tag harus positif: "does she?".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Budi', 'likes', 'playing badminton,', 'isn\'t he?'],
          errorIndex: 3,
          correction: 'doesn\'t he?',
          explanation: 'Kata kerja utama Simple Present ("likes") memakai kata bantu "does", bukan "is", jadi "doesn\'t he?".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan pernyataan dengan Question Tag yang sesuai:',
          pairs: [
            { left: 'Open the door,', right: 'will you?' },
            { left: 'There is a pharmacy nearby,', right: 'isn\'t there?' },
            { left: 'You wouldn\'t tell a lie,', right: 'would you?' },
            { left: 'Everyone enjoyed the show,', right: 'didn\'t they?' }
          ],
          explanation: 'Perintah→will you?, There is→isn\'t there?, wouldn\'t→would you?, Everyone→they.'
        }
      ]
    },

    /* 30. GERUND & INFINITIVE */
    {
      id: 'gerund-infinitive',
      title: 'Gerund (V-ing) & Infinitive (to + V1)',
      category: 'Kalimat Lanjutan',
      level: 'C1',
      summary: 'Menentukan kapan menggunakan V-ing (gerund) atau to + V1 (infinitive) setelah kata kerja dan preposisi.',
      explanation:
        'Gerund (V-ing berfungsi sebagai kata benda) dipakai sebagai subjek kalimat, setelah SEMUA preposisi (interested in swimming, look forward to meeting), dan setelah kata kerja tertentu (enjoy, avoid, finish, mind, suggest, keep, practice). To-Infinitive dipakai untuk menyatakan tujuan, setelah kata sifat (happy to help), dan setelah kata kerja tertentu (decide, hope, plan, refuse, promise, want, agree). Beberapa kata kerja (stop, remember, forget, try) BERUBAH MAKNA tergantung memakai gerund atau infinitive!',
      formulas: [
        { label: 'Wajib Gerund (V-ing)', pattern: 'enjoy, avoid, mind, finish, suggest, practice + V-ing | Preposisi + V-ing', example: 'I enjoy reading. / Thank you for helping me.' },
        { label: 'Wajib To-Infinitive', pattern: 'decide, promise, refuse, hope, afford, manage + to V1 | Adj + to V1', example: 'She decided to apply. / It is easy to learn.' },
        { label: 'Berubah Makna', pattern: 'stop V-ing (berhenti melakukan) vs stop to V1 (berhenti sejenak demi melakukan)', example: 'He stopped smoking. vs He stopped to buy coffee.' }
      ],
      examples: [
        { en: 'Swimming in the morning keeps my body energized.', id: 'Berenang di pagi hari membuat tubuhku tetap berenergi.' },
        { en: 'We look forward to hearing from you soon.', id: 'Kami menantikan kabar dari Anda segera.' },
        { en: 'She refused to give up despite the obstacles.', id: 'Dia menolak menyerah meskipun menghadapi rintangan.' }
      ],
      commonMistakes: [
        { wrong: 'I look forward to meet you.', right: 'I look forward to meeting you.', note: '"To" dalam "look forward to" adalah preposisi, sehingga wajib diikuti Gerund (meeting).' },
        { wrong: 'He enjoys to play chess.', right: 'He enjoys playing chess.', note: 'Kata kerja "enjoy" selalu diikuti Gerund (playing), bukan to-infinitive.' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Would you mind ___ the air conditioner? It is quite warm in here.',
          options: ['turn on', 'to turn on', 'turning on', 'turned on'],
          answer: 2,
          explanation: 'Kata kerja "mind" selalu diikuti Gerund (V-ing): turning on.'
        },
        {
          type: 'mcq',
          prompt: 'They managed ___ the summit before the storm arrived.',
          options: ['reach', 'to reach', 'reaching', 'reached'],
          answer: 1,
          explanation: 'Kata kerja "manage" selalu diikuti to-infinitive: to reach.'
        },
        {
          type: 'fill',
          prompt: 'She apologized for ___ (be) late to the seminar.',
          answers: ['being'],
          hint: 'Setelah preposisi "for", gunakan Gerund.',
          explanation: 'Setiap kata kerja setelah preposisi ("for") harus berbentuk Gerund: being.'
        },
        {
          type: 'fill',
          prompt: 'Don\'t forget ___ (lock) the back door before going to bed!',
          answers: ['to lock'],
          hint: 'Mengingatkan tugas yang belum dilakukan memakai to-infinitive.',
          explanation: '"Forget + to V1" berarti lupa melakukan suatu kewajiban/tugas.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan Gerund yang tepat:',
          words: ['She', 'suggested', 'taking', 'the', 'earlier', 'train', 'tomorrow.'],
          answer: 'She suggested taking the earlier train tomorrow.',
          explanation: 'Kata kerja "suggest" langsung diikuti Gerund ("taking"), bukan "to take".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I am', 'really looking forward', 'to see', 'you next month.'],
          errorIndex: 2,
          correction: 'to seeing',
          explanation: 'Ungkapan "look forward to" diakhiri preposisi "to", sehingga wajib diikuti Gerund ("seeing").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['He promised', 'helping', 'me repair', 'the broken bookshelf.'],
          errorIndex: 1,
          correction: 'to help',
          explanation: 'Kata kerja "promise" wajib diikuti to-infinitive ("to help"), bukan Gerund.'
        },
        {
          type: 'match',
          prompt: 'Cocokkan perbedaan makna Gerund vs Infinitive yang tepat:',
          pairs: [
            { left: 'I stopped drinking soda.', right: 'Saya berhenti total dari kebiasaan minum soda.' },
            { left: 'I stopped to drink water.', right: 'Saya berhenti berjalan sejenak untuk minum air.' },
            { left: 'I remember locking the door.', right: 'Saya punya ingatan bahwa tadi sudah mengunci pintu.' }
          ],
          explanation: 'stop + V-ing = menghentikan kebiasaan; stop + to V1 = berhenti demi tujuan; remember + V-ing = mengingat kejadian lalu.'
        }
      ]
    },

    /* 31. CONJUNCTIONS */
    {
      id: 'conjunctions',
      title: 'Conjunctions (Kata Hubung)',
      category: 'Kalimat Lanjutan',
      level: 'B1',
      summary: 'Menghubungkan kata, frasa, dan klausa dengan coordinating, subordinating, dan correlative conjunctions.',
      explanation:
        'Ada tiga kelompok Conjunction: (1) Coordinating (FANBOYS: For, And, Nor, But, Or, Yet, So) untuk menghubungkan unsur setara; (2) Subordinating (because, although, while, unless, since, whereas) untuk anak kalimat — bedakan "although + klausa (S+V)" vs "despite/in spite of + noun/V-ing"; (3) Correlative berpasangan tetap: both...and, either...or, neither...nor, not only...but also.',
      formulas: [
        { label: 'FANBOYS (Setara)', pattern: 'For, And, Nor, But, Or, Yet, So', example: 'I was tired, yet I finished my essay.' },
        { label: 'Pertentangan & Sebab', pattern: 'Although/Even though + S+V | Despite/In spite of + Noun/V-ing | Because + S+V vs Because of + Noun', example: 'Although it rained, we played. / Despite the rain, we played.' },
        { label: 'Correlative (Berpasangan)', pattern: 'both...and | either...or | neither...nor | not only...but also', example: 'Neither Raka nor Dika was absent.' }
      ],
      examples: [
        { en: 'We canceled the hike because of the heavy fog.', id: 'Kami membatalkan pendakian karena kabut tebal.' },
        { en: 'Not only does she speak English, but she also speaks French.', id: 'Dia tidak hanya berbicara bahasa Inggris, tetapi juga bahasa Prancis.' },
        { en: 'You will not pass unless you practice regularly.', id: 'Kamu tidak akan lulus kecuali kamu berlatih secara rutin.' }
      ],
      commonMistakes: [
        { wrong: 'Although it was raining, but we went out.', right: 'Although it was raining, we went out.', note: 'Jangan memakai "although" dan "but" bersamaan dalam satu kalimat!' },
        { wrong: 'Despite he was sick, he attended class.', right: 'Although he was sick, he attended class.', note: '"Despite" harus diikuti noun/V-ing (Despite being sick), sedangkan klausa (he was sick) memakai "Although".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: '___ the heavy traffic, we arrived at the venue on time.',
          options: ['Although', 'Despite', 'Because', 'Even though'],
          answer: 1,
          explanation: '"The heavy traffic" adalah frasa benda (bukan klausa S+V), sehingga memakai preposisi pertentangan "Despite".'
        },
        {
          type: 'mcq',
          prompt: 'You can choose ___ the chocolate cake ___ the fruit salad for dessert.',
          options: ['neither / or', 'either / or', 'both / or', 'not only / or'],
          answer: 1,
          explanation: 'Pasangan correlative conjunction yang baku untuk pilihan adalah "either ... or".'
        },
        {
          type: 'fill',
          prompt: 'The match was postponed ___ (because / because of) the lightning storm.',
          answers: ['because of'],
          hint: 'Diikuti frasa benda "the lightning storm".',
          explanation: 'Karena diikuti kata benda tanpa kata kerja, gunakan "because of".'
        },
        {
          type: 'fill',
          prompt: 'We won\'t leave ___ (unless / if) everyone is ready.',
          answers: ['unless'],
          hint: 'Bermakna "kecuali jika / jika tidak".',
          explanation: '"Unless" berarti "if not" — kami tidak akan berangkat kecuali semua orang sudah siap.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan Correlative Conjunction yang tepat:',
          words: ['Neither', 'the', 'bus', 'nor', 'the', 'train', 'was', 'delayed.'],
          answer: 'Neither the bus nor the train was delayed.',
          explanation: 'Pasangan "neither ... nor" dengan subjek kedua tunggal ("the train") memakai kata kerja tunggal ("was").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Although', 'the test was difficult,', 'but', 'most students passed.'],
          errorIndex: 2,
          correction: '(hapus kata "but")',
          explanation: 'Dalam bahasa Inggris, "although" dan "but" tidak boleh muncul bersamaan dalam satu kalimat.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She is', 'not only', 'a talented singer', 'and also a great pianist.'],
          errorIndex: 3,
          correction: 'but also a great pianist.',
          explanation: 'Pasangan baku dari "not only" adalah "but also", bukan "and also".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata hubung dengan hubungannya dalam kalimat:',
          pairs: [
            { left: 'whereas', right: 'Menunjukkan perbandingan kontras' },
            { left: 'so that', right: 'Menunjukkan tujuan (purpose)' },
            { left: 'unless', right: 'Menunjukkan syarat negatif (if not)' },
            { left: 'therefore', right: 'Menunjukkan akibat/kesimpulan' }
          ],
          explanation: 'whereas = kontras, so that = tujuan, unless = syarat negatif, therefore = akibat.'
        }
      ]
    }
  ];

  window.AppData.grammar = window.AppData.grammar.concat(TOPICS);
})();
