/* ==========================================================================
   js/data/writing-data.js — 30 Tugas Writing Terbimbing (10 per Level)
   Mencakup: Menyusun Kalimat, Melengkapi Paragraf, Paragraf, Email,
   Esai Deskripsi, Narasi, Opini, dan Teks Prosedur
   ========================================================================== */

(function () {
  'use strict';

  window.AppData.writing = [
    /* ======================================================================
       LEVEL PEMULA (A1–A2) — 10 TUGAS
       ====================================================================== */
    {
      id: 'wrt-a1-1',
      level: 'A1',
      category: 'Menyusun Kalimat',
      title: 'Introduce Yourself in 5 Sentences',
      instruction: 'Tulislah 5 kalimat sederhana untuk memperkenalkan diri Anda dalam Bahasa Inggris (nama, usia/kelas, tempat tinggal, hobi, dan cita-cita). Gunakan huruf kapital dan tanda titik yang tepat.',
      minWords: 35,
      maxWords: 80,
      outline: [
        'Kalimat 1: Sapaan dan nama lengkap (Hello, my name is...).',
        'Kalimat 2: Umur atau kelas/pekerjaan (I am ... years old / I am a student...).',
        'Kalimat 3: Tempat tinggal dan keluarga (I live in... with...).',
        'Kalimat 4: Hobi atau kegiatan favorit (In my free time, I like...).',
        'Kalimat 5: Harapan atau cita-cita (I want to be...).'
      ],
      usefulPhrases: ['My name is...', 'I live in...', 'In my free time', 'My favorite hobby is...', 'because'],
      sampleAnswer:
        'Hello! My name is Daffa Pratama, and I am thirteen years old. I am a junior high school student in Bandung. I live with my parents and my little sister near a quiet park. In my free time, I love playing badminton and reading comic books. In the future, I want to become an architect because I enjoy designing buildings.'
    },
    {
      id: 'wrt-a1-2',
      level: 'A1',
      category: 'Melengkapi Paragraf',
      title: 'Complete the Story: My Sunday Morning',
      instruction: 'Lanjutkan paragraf pembuka berikut menjadi cerita pagi hari Minggu yang utuh. Salin pembuka di bawah lalu tambahkan minimal 4 kalimat lanjutan:\n\n"Last Sunday morning, I woke up early because the weather was very sunny. First, I helped my mother..."',
      minWords: 45,
      maxWords: 90,
      outline: [
        'Mulai dengan kalimat pembuka yang diberikan.',
        'Tambahkan 2 kegiatan yang kamu lakukan bersama keluarga.',
        'Gunakan kata penghubung urutan: First, Then, After that, Finally.',
        'Tutup dengan perasaanmu di akhir pagi itu.'
      ],
      usefulPhrases: ['First,', 'Then,', 'After that,', 'Finally,', 'We felt very happy because...'],
      sampleAnswer:
        'Last Sunday morning, I woke up early because the weather was very sunny. First, I helped my mother water the flowers in our front yard. Then, my father cooked delicious banana pancakes for breakfast. After that, we rode our bicycles to the city park and bought fresh orange juice. Finally, we went home at eleven o\'clock and felt very refreshed.'
    },
    {
      id: 'wrt-a1-3',
      level: 'A1',
      category: 'Paragraf',
      title: 'My Daily Routine on School Days',
      instruction: 'Tulis satu paragraf utuh tentang kegiatan harianmu dari pagi hingga malam hari pada hari sekolah. Gunakan Simple Present Tense dan keterangan waktu.',
      minWords: 55,
      maxWords: 110,
      outline: [
        'Kalimat topik: Gambaran umum rutinitasmu.',
        'Kegiatan pagi: bangun, sarapan, berangkat sekolah.',
        'Kegiatan siang/sore: belajar, ekstrakurikuler, makan siang.',
        'Kegiatan malam: mengerjakan PR dan waktu tidur.'
      ],
      usefulPhrases: ['Every weekday,', 'Usually,', 'At seven o\'clock,', 'In the afternoon,', 'Before going to bed,'],
      sampleAnswer:
        'I have a busy but enjoyable routine on school days. Every morning, I wake up at 5:30 a.m., tidy my bed, and eat breakfast with my family. School starts at 7:00 a.m., and my favorite lessons are English and science. In the afternoon, I take a short rest and do my homework carefully. Then, I have dinner at seven and read a storybook before going to bed at 9:30 p.m.'
    },
    {
      id: 'wrt-a1-4',
      level: 'A1',
      category: 'Email',
      title: 'Email to a Pen Pal',
      instruction: 'Tulis email singkat dan ramah kepada sahabat pena barumu di Australia. Ceritakan tentang sekolahmu dan tanyakan dua hal tentang dirinya.',
      minWords: 60,
      maxWords: 110,
      outline: [
        'Subject & Salam pembuka (Dear Leo,).',
        'Paragraf 1: Ungkapan senang berkenalan dan info singkat tentang sekolahmu.',
        'Paragraf 2: Dua pertanyaan tentang hobi atau makanannya.',
        'Penutup ramah (Best wishes, + namamu).'
      ],
      usefulPhrases: ['Dear ...,', 'I am very happy to write to you.', 'How about you?', 'Please write back soon.', 'Best wishes,'],
      sampleAnswer:
        'Subject: Hello from Indonesia!\n\nDear Leo,\n\nI am very happy to be your new pen pal! My name is Siti, and I live in Yogyakarta. My school is quite big, and it has a green garden and a cozy library. After school, I usually practice traditional dance with my classmates.\n\nWhat subjects do you enjoy at school? Also, what is your favorite food in Australia? Please write back soon!\n\nBest wishes,\nSiti'
    },
    {
      id: 'wrt-a1-5',
      level: 'A1',
      category: 'Deskripsi',
      title: 'Describe Your Favorite Room',
      instruction: 'Deskripsikan ruangan favoritmu di rumah (misalnya kamar tidur atau ruang keluarga). Jelaskan warna, benda-benda di dalamnya, dan alasan kamu menyukainya.',
      minWords: 60,
      maxWords: 120,
      outline: [
        'Pengenalan ruangan favoritmu.',
        'Deskripsi visual: ukuran, warna dinding, pencahayaan.',
        'Letak benda memakai preposisi (next to, on, near, under).',
        'Alasan kamu merasa nyaman di ruangan tersebut.'
      ],
      usefulPhrases: ['My favorite room is...', 'There is / There are...', 'Next to the window,', 'I love this room because...'],
      sampleAnswer:
        'My favorite room in my house is my bedroom. It is not very large, but it is bright and clean because the walls are painted light blue. Near the window, there is a wooden study desk with a small lamp and my favorite books. Next to the desk stands a comfortable bed with two soft pillows. I love spending time in my bedroom because it is quiet and helps me focus when I study.'
    },
    {
      id: 'wrt-a1-6',
      level: 'A1',
      category: 'Deskripsi',
      title: 'My Best Friend',
      instruction: 'Tulis deskripsi singkat tentang sahabat terbaikmu: ciri fisik, sifat kepribadian, dan kegiatan yang sering kalian lakukan bersama.',
      minWords: 60,
      maxWords: 115,
      outline: [
        'Nama sahabat dan sejak kapan kalian berteman.',
        'Ciri fisik sederhana (rambut, senyum, tinggi badan).',
        'Sifat baik yang kamu kagumi (kind, funny, helpful).',
        'Kegiatan bersama dan alasan ia berarti bagimu.'
      ],
      usefulPhrases: ['My best friend is...', 'She/He has...', 'What I admire most is...', 'Whenever we meet,'],
      sampleAnswer:
        'My best friend is Rani, and we have been classmates since fifth grade. She has short black hair, bright eyes, and a warm smile. Rani is very kind, patient, and funny, so everyone likes talking to her. Every weekend, we often study English together or buy mango juice near the library. I am grateful to have her as my friend because she always supports me.'
    },
    {
      id: 'wrt-a1-7',
      level: 'A1',
      category: 'Narasi',
      title: 'A Fun Day at the Zoo',
      instruction: 'Ceritakan pengalaman seru saat berkunjung ke kebun binatang atau taman satwa menggunakan Simple Past Tense (went, saw, took, felt).',
      minWords: 65,
      maxWords: 125,
      outline: [
        'Orientation: Kapan dan bersama siapa kamu pergi.',
        'Events: Hewan apa saja yang kamu lihat dan lakukan.',
        'Momen paling berkesan/lucu.',
        'Re-orientation: Perasaanmu saat pulang.'
      ],
      usefulPhrases: ['Last month,', 'First, we saw...', 'Then,', 'The funniest part was...', 'In the end,'],
      sampleAnswer:
        'Last holiday, I went to the city zoo with my cousins. First, we visited the elephant area and watched two big elephants spray water with their trunks. Then, we walked to the bird park and took many photos of colorful parrots. The funniest moment was when a playful monkey waved at us while eating a banana. At four o\'clock, we went home feeling tired but very happy.'
    },
    {
      id: 'wrt-a1-8',
      level: 'A1',
      category: 'Prosedur',
      title: 'How to Make a Cup of Warm Tea',
      instruction: 'Tulis teks prosedur singkat tentang cara membuat secangkir teh hangat yang nikmat. Sertakan bahan (Ingredients) dan langkah bernomor dengan kata kerja perintah (Boil, Put, Pour, Stir).',
      minWords: 55,
      maxWords: 110,
      outline: [
        'Judul & tujuan singkat.',
        'Daftar bahan dan alat (tea bag, hot water, sugar, cup, spoon).',
        'Langkah berurutan memakai First, Next, Then, Finally.',
        'Saran penyajian singkat.'
      ],
      usefulPhrases: ['Ingredients:', 'First, boil...', 'Next, put...', 'Then, pour...', 'Finally, stir well and serve.'],
      sampleAnswer:
        'How to Make a Cup of Sweet Warm Tea\n\nIngredients: one tea bag, one cup of hot water, two teaspoons of sugar, and a clean spoon.\n\nFirst, boil clean water in a kettle until it is hot. Second, place the tea bag into a clean mug. Next, pour the hot water carefully into the mug and wait for three minutes until the color turns brown. Then, remove the tea bag and add two teaspoons of sugar. Finally, stir the tea well and enjoy it while it is warm.'
    },
    {
      id: 'wrt-a1-9',
      level: 'A1',
      category: 'Opini',
      title: 'Why I Like Reading Books',
      instruction: 'Tulis pendapat sederhanamu tentang mengapa membaca buku (atau buku favoritmu) itu menyenangkan dan bermanfaat. Berikan minimal 2 alasan.',
      minWords: 60,
      maxWords: 115,
      outline: [
        'Pendapat utama (I think reading books is...).',
        'Alasan 1 + contoh sederhana.',
        'Alasan 2 + contoh sederhana.',
        'Kesimpulan singkat mengajak teman membaca.'
      ],
      usefulPhrases: ['In my opinion,', 'First of all,', 'In addition,', 'For example,', 'Therefore,'],
      sampleAnswer:
        'In my opinion, reading books is one of the best hobbies for students. First of all, books help us learn many new words and improve our imagination. For example, adventure stories let us explore new places without leaving home. In addition, reading helps me relax after a busy day at school. Therefore, I think everyone should read at least fifteen minutes every day.'
    },
    {
      id: 'wrt-a1-10',
      level: 'A1',
      category: 'Menyusun Kalimat',
      title: 'My Favorite Indonesian Food',
      instruction: 'Tulislah 5–6 kalimat yang menjelaskan makanan khas Indonesia favoritmu (rasa, bahan utama, kapan biasa dimakan, dan mengapa kamu menyukainya).',
      minWords: 50,
      maxWords: 100,
      outline: [
        'Sebutkan nama makanannya (Nasi Goreng, Rendang, Sate, Soto, dll.).',
        'Jelaskan rasa dan aromanya.',
        'Sebutkan 3–4 bahan utamanya.',
        'Kapan dan bersama siapa kamu suka memakannya.'
      ],
      usefulPhrases: ['My favorite food is...', 'It tastes...', 'It is made of...', 'I usually eat it...', 'because'],
      sampleAnswer:
        'My favorite Indonesian food is chicken satay. It tastes savory, smoky, and slightly sweet because of the rich peanut sauce. The dish is made of tender grilled chicken pieces served on bamboo skewers with sliced shallots and rice cakes. I usually eat chicken satay on Friday nights with my family at our neighborhood food stall. I love it so much because the aroma is always mouthwatering.'
    },

    /* ======================================================================
       LEVEL MENENGAH (B1–B2) — 10 TUGAS
       ====================================================================== */
    {
      id: 'wrt-b1-1',
      level: 'B1',
      category: 'Menyusun Kalimat',
      title: 'Combining Ideas with Linking Words',
      instruction: 'Tulis 6 kalimat kompleks (masing-masing menggabungkan 2 gagasan) tentang kehidupan pelajar menggunakan kata hubung: although, because, however, while, unless, dan therefore.',
      minWords: 75,
      maxWords: 140,
      outline: [
        'Kalimat 1: Gunakan "although" (pertentangan).',
        'Kalimat 2: Gunakan "because" (alasan).',
        'Kalimat 3: Gunakan "however" (kontras antar kalimat).',
        'Kalimat 4: Gunakan "while" (dua kegiatan bersamaan).',
        'Kalimat 5–6: Gunakan "unless" (syarat) dan "therefore" (akibat).'
      ],
      usefulPhrases: ['Although...', 'because...', 'However,', 'While...', 'unless...', 'Therefore,'],
      sampleAnswer:
        'Although mathematics can be challenging, practicing every day makes it much easier to understand. I joined the English club because I wanted to speak more confidently in public. Many students prefer digital notes; however, writing by hand helps me remember vocabulary better. While my sister listens to soft instrumental music, she finishes her science essays calmly. You will not improve your pronunciation unless you practice speaking aloud regularly. Therefore, setting aside twenty minutes daily is a smart habit.'
    },
    {
      id: 'wrt-b1-2',
      level: 'B1',
      category: 'Melengkapi Paragraf',
      title: 'Complete the Paragraph: A Power Outage',
      instruction: 'Lanjutkan paragraf cerita berikut dengan ketegangan ringan, solusi kreatif, dan pelajaran yang didapat:\n\n"Last Friday evening, right as I was typing the final paragraph of my English essay, the entire neighborhood suddenly went dark..."',
      minWords: 85,
      maxWords: 150,
      outline: [
        'Salin pembuka lalu jelaskan reaksimu saat listrik padam.',
        'Ceritakan bagaimana kamu dan keluargamu mengatasi situasi tersebut.',
        'Gunakan Past Continuous & Past Simple secara tepat.',
        'Akhiri dengan hikmah positif dari malam tanpa listrik itu.'
      ],
      usefulPhrases: ['At first,', 'Fortunately,', 'Meanwhile,', 'Eventually,', 'I realized that...'],
      sampleAnswer:
        'Last Friday evening, right as I was typing the final paragraph of my English essay, the entire neighborhood suddenly went dark. At first, I panicked because I thought I had lost my work, yet fortunately my laptop battery was still half full and auto-save worked properly. Meanwhile, my parents lit several candles in the living room and invited everyone to gather together. Since the Wi-Fi was off, we played board games and shared funny stories from my parents\' childhood. Eventually, the power returned at ten o\'clock, and I realized that disconnecting from screens occasionally brings families much closer.'
    },
    {
      id: 'wrt-b1-3',
      level: 'B1',
      category: 'Email',
      title: 'Semi-Formal Email: Asking for Leave of Absence',
      instruction: 'Tulis email semi-formal kepada guru bahasa Inggrismu (Mr./Ms. ...) untuk meminta izin tidak masuk kelas besok karena menghadiri acara keluarga atau lomba. Tanyakan juga materi dan tugas yang harus kamu susul.',
      minWords: 85,
      maxWords: 150,
      outline: [
        'Subject email yang jelas dan sopan.',
        'Salam pembuka formal/semi-formal (Dear Ms. Kartika,).',
        'Paragraf 1: Tujuan email, tanggal izin, dan alasan jelas.',
        'Paragraf 2: Komitmen menyusul materi/PR dan permohonan info tugas.',
        'Penutup sopan (Sincerely / Best regards, + nama & kelas).'
      ],
      usefulPhrases: ['I am writing to inform you that...', 'Unfortunately, I will not be able to attend...', 'Could you kindly let me know...', 'Thank you for your understanding.', 'Best regards,'],
      sampleAnswer:
        'Subject: Absence Notification — Bima Pratama (Grade 10B)\n\nDear Ms. Kartika,\n\nI hope this email finds you well. I am writing to inform you that I will not be able to attend your English class tomorrow, Thursday, October 12th, because I have been selected to represent our school at the regional robotics competition.\n\nI will ask my classmates for their notes so that I do not fall behind. However, could you kindly let me know if there are any assignments or worksheets I should complete before Monday\'s lesson?\n\nThank you very much for your understanding and support.\n\nBest regards,\nBima Pratama\nGrade 10B'
    },
    {
      id: 'wrt-b1-4',
      level: 'B1',
      category: 'Paragraf',
      title: 'How Technology Helps Me Learn English',
      instruction: 'Tulis satu paragraf terstruktur (Topic sentence, 3 supporting sentences dengan contoh, dan Concluding sentence) tentang peran teknologi dalam membantu belajarmu.',
      minWords: 90,
      maxWords: 160,
      outline: [
        'Topic Sentence: Kalimat utama yang merangkum peran teknologi.',
        'Supporting 1: Manfaat untuk Listening / Speaking + contoh.',
        'Supporting 2: Manfaat untuk Kosakata / Grammar + contoh.',
        'Concluding Sentence: Kesimpulan yang menegaskan manfaat jika dipakai bijak.'
      ],
      usefulPhrases: ['Modern technology has transformed...', 'Firstly,', 'Moreover,', 'For instance,', 'In conclusion,'],
      sampleAnswer:
        'Modern technology has dramatically transformed the way students learn English independently at home. Firstly, educational podcasts, audiobooks, and interactive videos allow learners to hear natural pronunciation, everyday idioms, and different global accents anytime they want. Moreover, modern web applications provide instant feedback on grammar exercises, listening dictation, and vocabulary flashcards, which speeds up long-term memorization. For instance, practicing twenty minutes of listening and speaking online each evening helped me become noticeably more confident during classroom discussions and presentations. In conclusion, when used with discipline and clear goals, digital tools make mastering a foreign language both accessible and deeply enjoyable.'
    },
    {
      id: 'wrt-b1-5',
      level: 'B1',
      category: 'Deskripsi',
      title: 'A Tourist Destination Worth Visiting in Indonesia',
      instruction: 'Tulis teks deskriptif 2–3 paragraf tentang satu tempat wisata terkenal di Indonesia (misal Borobudur, Danau Toba, Raja Ampat, Bromo, atau kota asalmu).',
      minWords: 110,
      maxWords: 180,
      outline: [
        'Paragraf 1 (Identification): Nama tempat, lokasi, dan daya tarik utamanya.',
        'Paragraf 2 (Description): Suasana, pemandangan, budaya/kuliner khas.',
        'Paragraf 3 (Recommendation): Waktu terbaik berkunjung dan tips untuk wisatawan.'
      ],
      usefulPhrases: ['Located in...', 'is renowned for...', 'Visitors can enjoy...', 'In addition to...', 'Overall, it is a must-visit destination.'],
      sampleAnswer:
        'Located in East Java, Mount Bromo is one of Indonesia\'s most breathtaking natural landmarks. Known for its dramatic volcanic crater and vast sea of sand, it attracts both local hikers and international photographers throughout the year.\n\nEarly in the morning, visitors climb to the viewpoint at Penanjakan to witness a golden sunrise slowly illuminating the misty valley below. Besides the unforgettable scenery, travelers can ride local horses across the sandy plains and experience the warm hospitality of the Tenggerese community.\n\nThe best time to visit Mount Bromo is during the dry season between May and September when the skies are clearest. Because dawn temperatures can be freezing, bringing a thick jacket is essential. Overall, Mount Bromo offers a magical adventure that everyone should experience at least once.'
    },
    {
      id: 'wrt-b1-6',
      level: 'B1',
      category: 'Narasi',
      title: 'An Unexpected Lesson from a Mistake',
      instruction: 'Tulis cerita narasi singkat (2–3 paragraf) tentang kesalahan kecil yang pernah kamu alami (atau kisah fiksi) yang justru memberimu pelajaran berharga.',
      minWords: 115,
      maxWords: 190,
      outline: [
        'Orientation: Latar belakang kejadian dan situasi awal.',
        'Complication: Kesalahan yang terjadi dan masalah yang muncul.',
        'Resolution: Bagaimana kamu memperbaikinya dan pelajaran yang dipetik.'
      ],
      usefulPhrases: ['A few months ago,', 'Unfortunately,', 'At that moment,', 'Instead of giving up,', 'From that experience, I learned that...'],
      sampleAnswer:
        'A few months ago, I was chosen to deliver a three-minute speech during our school\'s English Day celebration. Feeling overconfident because I had written a good script, I barely practiced speaking aloud before the event.\n\nWhen I stepped onto the stage and saw hundreds of students looking at me, my mind suddenly went blank after the second sentence. My hands trembled, and I stood silently for several painful seconds. Instead of running off the stage, I took a slow breath, smiled honestly at the audience, and spoke naturally using my own simple words rather than trying to recall memorized sentences.\n\nTo my surprise, the audience applauded warmly when I finished. From that experience, I learned that real confidence comes from thorough preparation and staying calm when plans do not go perfectly.'
    },
    {
      id: 'wrt-b1-7',
      level: 'B1',
      category: 'Opini',
      title: 'Should Students Have Less Homework?',
      instruction: 'Tulis esai opini pendek (3 paragraf) yang menjawab: Haruskah siswa mendapat lebih sedikit pekerjaan rumah (PR)? Dukung pendapatmu dengan 2 argumen logis.',
      minWords: 120,
      maxWords: 200,
      outline: [
        'Paragraf 1 (Introduction): Konteks topik + pernyataan posisi (thesis statement).',
        'Paragraf 2 (Body): Dua alasan pendukung dengan kata hubung dan contoh nyata.',
        'Paragraf 3 (Conclusion): Ringkasan pendapat dan saran seimbang.'
      ],
      usefulPhrases: ['In recent years,', 'I strongly believe that...', 'First of all,', 'Furthermore,', 'On the other hand,', 'To sum up,'],
      sampleAnswer:
        'Homework has long been a standard part of school life, yet many educators and parents debate whether students receive too much of it. I believe that students should be given lighter, more meaningful homework rather than heavy daily workloads.\n\nFirst of all, excessive homework leaves young learners with very little time for rest, exercise, and family interaction. When students stay up late completing repetitive worksheets, they feel exhausted and struggle to concentrate in class the next day. Furthermore, quality matters far more than quantity. A single creative project or ten well-chosen practice questions can reinforce understanding much better than fifty mechanical exercises.\n\nTo sum up, homework is still useful for building independent study habits, provided it remains balanced. Reducing unnecessary assignments will allow students to stay healthy while enjoying learning.'
    },
    {
      id: 'wrt-b1-8',
      level: 'B1',
      category: 'Prosedur',
      title: 'How to Prepare for an Effective Presentation',
      instruction: 'Tulis panduan prosedur langkah demi langkah (5–6 langkah jelas) tentang cara mempersiapkan presentasi kelas berbahasa Inggris yang menarik.',
      minWords: 100,
      maxWords: 175,
      outline: [
        'Pengantar singkat mengapa persiapan penting.',
        'Langkah 1–2: Menentukan poin inti & merancang slide visual yang bersih.',
        'Langkah 3–4: Berlatih pelafalan, intonasi, dan pengaturan waktu.',
        'Langkah 5: Menyiapkan sesi tanya jawab dan kontak mata.'
      ],
      usefulPhrases: ['To deliver a memorable presentation,', 'Step 1:', 'Make sure that...', 'Avoid...', 'Finally,'],
      sampleAnswer:
        'Delivering a clear presentation in English becomes much easier when you follow a structured preparation routine.\n\nFirst, organize your topic into three main sections: an engaging opening, key supporting points, and a clear conclusion. Second, design clean slides using short bullet points and relevant images instead of long paragraphs. Third, practice speaking aloud in front of a mirror or record your voice to check your pronunciation and pacing. Next, time your rehearsal so your talk fits comfortably within the allotted limit. Finally, anticipate two or three questions the audience might ask and prepare concise answers. By following these steps, you will step forward with calm confidence.'
    },
    {
      id: 'wrt-b1-9',
      level: 'B1',
      category: 'Opini',
      title: 'Social Media: Helpful Tool or Distraction?',
      instruction: 'Tulis esai opini seimbang (3 paragraf) mengenai dampak positif dan tantangan media sosial bagi remaja, lalu nyatakan kesimpulan pribadimu.',
      minWords: 120,
      maxWords: 200,
      outline: [
        'Pendahuluan: Peran besar media sosial saat ini.',
        'Paragraf 2: Manfaat positif (informasi, komunitas belajar) sekaligus risikonya (distraksi, perbandingan sosial).',
        'Paragraf 3: Kesimpulan tentang cara menggunakan media sosial secara bijak.'
      ],
      usefulPhrases: ['Undoubtedly,', 'On the one hand,', 'On the other hand,', 'Nevertheless,', 'Ultimately,'],
      sampleAnswer:
        'Undoubtedly, social media plays a central role in how teenagers communicate, relax, and discover new ideas today. Whether it acts as a helpful educational tool or a harmful distraction depends largely on how intentionally we manage our daily habits.\n\nOn the one hand, social platforms connect young learners with inspiring educators, international study communities, and global news within seconds. Many students actively expand their English vocabulary and cultural awareness by following thoughtful science, art, and language accounts. On the other hand, endless late-night scrolling can easily waste hours of valuable study time, disrupt healthy sleep schedules, and trigger unrealistic comparisons with others.\n\nUltimately, social media is neither completely beneficial nor entirely harmful. By setting clear daily screen limits and curating positive content, students can enjoy its educational advantages without losing focus on their real-world goals.'
    },
    {
      id: 'wrt-b1-10',
      level: 'B1',
      category: 'Email',
      title: 'Email Recommending a Book or Movie to a Friend',
      instruction: 'Tulis email kepada temanmu yang sedang mencari rekomendasi buku atau film bagus untuk mengisi liburan. Jelaskan ringkasan singkat tanpa spoiler dan alasan kamu merekomendasikannya.',
      minWords: 95,
      maxWords: 165,
      outline: [
        'Subject & sapaan akrab.',
        'Judul buku/film dan genrenya.',
        'Ringkasan singkat alur (tanpa membocorkan akhir cerita).',
        'Alasan rekomendasi + ajakan berdiskusi setelah ia selesai membaca/menonton.'
      ],
      usefulPhrases: ['I just finished reading/watching...', 'It tells the story of...', 'What makes it special is...', 'I highly recommend it because...', 'Let me know what you think!'],
      sampleAnswer:
        'Subject: A Fantastic Book Recommendation for Your Holiday!\n\nHi Nadya,\n\nHow is your holiday going so far? Since you asked for a book recommendation last week, I want to suggest reading "The Rainbow Troops" (Laskar Pelangi) in its English edition.\n\nIt tells the inspiring story of ten determined children growing up on Belitung Island and their devoted teachers who fight to keep their tiny village school open. What makes the book truly special is its mix of humor, warmth, and powerful lessons about friendship and perseverance. Even better, the English translation uses expressive yet accessible vocabulary that is great for practicing reading.\n\nLet me know if you decide to read it so we can discuss our favorite chapters together!\n\nCheers,\nRaka'
    },

    /* ======================================================================
       LEVEL MAHIR (C1) — 10 TUGAS
       ====================================================================== */
    {
      id: 'wrt-c1-1',
      level: 'C1',
      category: 'Opini',
      title: 'Artificial Intelligence in Education: Opportunity or Threat?',
      instruction: 'Tulis esai argumentatif terstruktur (3–4 paragraf) yang mengevaluasi peran kecerdasan buatan (AI) di dunia pendidikan. Bahas peluang personalisasi belajar, risiko ketergantungan/plagiarisme, dan rekomendasi kebijakan sekolah.',
      minWords: 160,
      maxWords: 280,
      outline: [
        'Introduction: Konteks pesatnya adopsi AI + Thesis Statement bernuansa.',
        'Body 1: Keunggulan AI sebagai tutor personal dan akselerator riset.',
        'Body 2: Tantangan integritas akademik dan erosi kemampuan berpikir kritis.',
        'Conclusion: Sintesis dan pedoman etis penggunaan AI di kelas.'
      ],
      usefulPhrases: ['In an increasingly digitized landscape,', 'Proponents argue that...', 'Conversely,', 'Notwithstanding these advantages,', 'Consequently, educators must...'],
      sampleAnswer:
        'In an increasingly digitized educational landscape, generative artificial intelligence has sparked an urgent debate among educators, students, and policymakers. Rather than viewing AI strictly as a threat or a miracle cure, schools should treat it as a powerful tool whose value depends on thoughtful governance.\n\nProponents rightly highlight that AI can democratize personalized tutoring. Students who struggle with complex grammar structures or calculus concepts can receive immediate, tailored explanations at their own pace. Moreover, teachers can automate repetitive administrative tasks, freeing more time for mentoring and creative classroom discussions.\n\nConversely, unguided reliance on AI poses legitimate risks to intellectual development. When learners outsource drafting and problem-solving entirely to algorithms, they bypass the productive struggle necessary to cultivate analytical thinking and original voice. Furthermore, inaccurate outputs can mislead students who lack strong verification skills.\n\nConsequently, educational institutions should integrate AI literacy into the curriculum instead of imposing blanket bans. By emphasizing transparent citation, process-based assessment, and critical evaluation, schools can harness innovation while safeguarding authentic human learning.'
    },
    {
      id: 'wrt-c1-2',
      level: 'C1',
      category: 'Email',
      title: 'Formal Email: Scholarship Motivation Inquiry',
      instruction: 'Tulis email formal kepada panitia program pertukaran pelajar internasional untuk menanyakan persyaratan dokumen beasiswa serta memperkenalkan latar belakang akademikmu secara ringkas dan profesional.',
      minWords: 130,
      maxWords: 210,
      outline: [
        'Subject formal & Salam pembuka resmi (Dear Admissions Committee,).',
        'Paragraf 1: Perkenalan singkat & tujuan korespondensi.',
        'Paragraf 2: Dua pertanyaan spesifik mengenai kriteria seleksi/dokumen.',
        'Paragraf 3: Apresiasi dan penutup formal (Yours faithfully / Sincerely).'
      ],
      usefulPhrases: ['Dear Admissions Committee,', 'I am writing to inquire about...', 'Having reviewed the program guidelines,', 'I would greatly appreciate clarification regarding...', 'Thank you in advance for your time and assistance.'],
      sampleAnswer:
        'Subject: Inquiry Regarding Documentation Requirements — Global Youth Exchange Scholarship 2027\n\nDear Admissions Committee,\n\nI am writing to express my strong interest in the Global Youth Exchange Scholarship and to seek clarification on two application requirements. I am currently a final-year senior high school student in Surabaya with a keen focus on environmental science and youth leadership.\n\nHaving carefully reviewed the official program guidelines, I would greatly appreciate confirmation on two points. First, may applicants submit an official school-issued English proficiency assessment if their standardized test results are still pending? Second, should recommendation letters be uploaded directly by referees through the portal, or attached within the candidate\'s application package?\n\nThank you in advance for your valuable time and guidance. I look forward to submitting a thorough application before the November deadline.\n\nYours sincerely,\nNadia Putri'
    },
    {
      id: 'wrt-c1-3',
      level: 'C1',
      category: 'Opini',
      title: 'Balancing Economic Growth and Environmental Conservation',
      instruction: 'Tulis esai analitis yang membahas apakah pertumbuhan ekonomi negara berkembang dapat berjalan selaras dengan pelestarian lingkungan. Berikan contoh konkret (misal ekowisata atau energi terbarukan).',
      minWords: 160,
      maxWords: 270,
      outline: [
        'Pendahuluan: Dilema klasik antara pembangunan dan konservasi + tesis.',
        'Argumen 1: Mengapa eksploitasi jangka pendek justru merugikan ekonomi jangka panjang.',
        'Argumen 2: Contoh model pembangunan berkelanjutan (ekowisata, ekonomi hijau).',
        'Kesimpulan: Visi kolaborasi pemerintah, bisnis, dan masyarakat.'
      ],
      usefulPhrases: ['For decades,', 'Short-term gains often mask...', 'A compelling alternative lies in...', 'For example,', 'Ultimately, sustainable prosperity requires...'],
      sampleAnswer:
        'For decades, rapid economic expansion and environmental stewardship have frequently been framed as competing national priorities. However, mounting climate evidence clearly demonstrates that sustainable long-term prosperity is impossible without preserving the natural ecosystems upon which modern economies fundamentally rely.\n\nShort-term industrial gains derived from unchecked deforestation, river pollution, or careless resource extraction often mask severe hidden liabilities. Degraded watersheds, extreme weather disruptions, damaged harvests, and declining public health eventually drain national budgets far more heavily than preventative conservation measures would ever have cost.\n\nA compelling and proven alternative lies in green innovation and community-based ecotourism. In regions such as Raja Ampat, protecting fragile marine biodiversity has simultaneously generated stable livelihoods for local residents and elevated international tourism revenue. Similarly, investing in solar, wind, and geothermal infrastructure creates skilled domestic jobs while lowering dependence on volatile imported fossil fuel markets.\n\nUltimately, economic progress and ecological integrity are mutually reinforcing goals. Through forward-looking regulation and responsible investment, nations can achieve resilient growth that honors both current citizens and future generations.'
    },
    {
      id: 'wrt-c1-4',
      level: 'C1',
      category: 'Deskripsi',
      title: 'A Place Where Tradition Meets Modernity',
      instruction: 'Tulis esai deskriptif kaya kosakata (sensory details, kiasan halus, variasi struktur kalimat) tentang sebuah kota, pasar, atau kawasan di mana tradisi dan modernitas hidup berdampingan.',
      minWords: 145,
      maxWords: 240,
      outline: [
        'Pembukaan atmosferik yang langsung membawa pembaca ke lokasi.',
        'Kontras visual, suara, dan aroma antara unsur tradisional dan modern.',
        'Refleksi makna keharmonisan kedua dunia tersebut.'
      ],
      usefulPhrases: ['At dusk,', 'Just steps away from...', 'The air carries a blend of...', 'Rather than clashing,', 'This quiet harmony reminds visitors that...'],
      sampleAnswer:
        'At dusk along Yogyakarta\'s historic corridors, centuries-old Javanese heritage and contemporary urban energy intertwine with remarkable grace. Beneath the warm amber glow of ornate iron streetlamps, traditional horse-drawn carriages glide smoothly past sleek electric scooters waiting patiently at the busy intersection.\n\nJust steps away from minimalist coffee roasteries filled with university students collaborating on laptops, veteran batik artisans carefully apply molten beeswax to crisp cotton cloth using copper canting techniques passed down faithfully through generations. The evening air carries a captivating blend of freshly brewed espresso, roasted sweet corn, warm clove spices, and faint jasmine blossoms drifting from a nearby courtyard. Occasionally, the gentle metallic resonance of gamelan rehearsals mingles harmoniously with acoustic indie melodies drifting from a neighboring rooftop terrace.\n\nRather than clashing, these contrasting worlds enrich and illuminate one another. This quiet harmony reminds every attentive passerby that embracing technological progress does not require abandoning the cultural roots that give a vibrant community its unmistakable soul.'
    },
    {
      id: 'wrt-c1-5',
      level: 'C1',
      category: 'Narasi',
      title: 'A Turning Point That Changed My Perspective',
      instruction: 'Tulis esai narasi reflektif tentang sebuah momen titik balik yang mengubah cara pandangmu terhadap kesuksesan, kegagalan, atau empati. Gunakan variasi tense dan diksi ekspresif.',
      minWords: 150,
      maxWords: 250,
      outline: [
        'Latar awal: Keyakinan lama sebelum peristiwa terjadi.',
        'Momen kunci: Deskripsi adegan dan percakapan/pengamatan yang menggugah.',
        'Refleksi mendalam: Bagaimana cara pandang dan tindakanmu berubah setelahnya.'
      ],
      usefulPhrases: ['For years, I equated success with...', 'Everything shifted when...', 'Had I not witnessed...', 'Looking back,', 'Today, I understand that...'],
      sampleAnswer:
        'For years, I narrowly equated personal success with flawless exam scores, spotless transcripts, and gleaming trophies lined neatly on a wooden shelf. Every slight setback felt like an unbearable defeat rather than a completely natural stage of intellectual growth.\n\nEverything shifted during my sophomore year when I volunteered to tutor younger children at a lively neighborhood community center. One rainy afternoon, I watched an eight-year-old boy spend twenty determined minutes sounding out a single English paragraph without showing a trace of embarrassment whenever he stumbled over tricky words. When he finally read the last sentence smoothly, his radiant pride moved me far more deeply than any academic medal I had ever won. Had I not met him that day, I might have continued fearing imperfection above all else.\n\nLooking back, that quiet afternoon permanently dismantled my rigid definition of achievement. Today, I understand that genuine excellence lies not in avoiding mistakes, but in possessing the resilience and curiosity to keep learning with humility.'
    },
    {
      id: 'wrt-c1-6',
      level: 'C1',
      category: 'Prosedur',
      title: 'Framework for Evaluating Online News Credibility',
      instruction: 'Tulis panduan sistematis (prosedur analitis) bagi pembaca muda untuk memverifikasi kebenaran berita daring sebelum membagikannya.',
      minWords: 140,
      maxWords: 230,
      outline: [
        'Pengantar urgensi literasi informasi di era digital.',
        'Langkah 1: Periksa kredibilitas sumber dan penulis.',
        'Langkah 2: Cek tanggal terbit, konteks visual, dan bukti data.',
        'Langkah 3: Lakukan verifikasi silang (cross-checking) ke media tepercaya.',
        'Penutup: Etika "pikir sebelum bagikan".'
      ],
      usefulPhrases: ['In an era of rapid information sharing,', 'Begin by scrutinizing...', 'Next, cross-reference...', 'Be particularly cautious of...', 'By adopting this verification habit,'],
      sampleAnswer:
        'In an era of rapid digital information sharing, verifying online claims before forwarding them to friends or family is an indispensable civic skill. Following a systematic four-step evaluation framework significantly lowers the risk of unintentionally amplifying misinformation or manipulated rumors.\n\nFirst, scrutinize the publication\'s credibility by checking its "About" page, editorial ownership, author credentials, and whether the outlet adheres to recognized journalistic standards. Second, resist reacting solely to sensational or emotionally charged headlines: read the entire article carefully to confirm that the cited data genuinely supports the main claim. Third, examine publication dates and perform reverse image searches on dramatic photographs or short video clips, as outdated visuals are frequently recycled completely out of context. Finally, cross-reference extraordinary statements against at least two independent, reputable news organizations, fact-checking portals, or official academic reports.\n\nBy adopting this disciplined verification habit every day, young readers transform from passive consumers into thoughtful, responsible guardians of healthy public discourse.'
    },
    {
      id: 'wrt-c1-7',
      level: 'C1',
      category: 'Melengkapi Paragraf',
      title: 'Extend the Academic Argument: Lifelong Learning',
      instruction: 'Lanjutkan paragraf akademik berikut dengan 2 paragraf pengembangan (contoh industri modern, peran rasa ingin tahu, serta kesimpulan tajam):\n\n"In a rapidly evolving global economy, a university degree can no longer serve as the final milestone of one\'s education..."',
      minWords: 145,
      maxWords: 240,
      outline: [
        'Salin kalimat pembuka dan kembangkan alasannya.',
        'Berikan ilustrasi nyata perubahan keterampilan di tempat kerja modern.',
        'Tutup dengan argumen mengapa kebiasaan belajar mandiri menjadi keunggulan jangka panjang.'
      ],
      usefulPhrases: ['As automation reshapes...', 'Consequently,', 'Beyond technical competencies,', 'Furthermore,', 'In essence,'],
      sampleAnswer:
        'In a rapidly evolving global economy, a university degree can no longer serve as the final milestone of one\'s education. As automation, artificial intelligence, and emerging clean technologies reshape entire industries within a single decade, professionals at every career stage must continually refresh their competencies to remain adaptable, creative, and genuinely relevant.\n\nFor instance, fields ranging from preventive healthcare and architecture to journalism and creative design now integrate data analytics, digital modeling, and cross-cultural remote collaboration that barely existed twenty years ago. Beyond mastering new technical skills, committed lifelong learners actively cultivate intellectual humility and interdisciplinary curiosity, enabling them to connect fresh insights across diverse domains and solve complex, unfamiliar problems effectively.\n\nIn essence, formal schooling provides an invaluable intellectual foundation, yet sustained personal and professional growth depends heavily on self-directed inquiry. Embracing continuous learning empowers individuals not merely to survive disruptive technological change, but to contribute meaningfully and ethically to an uncertain future.'
    },
    {
      id: 'wrt-c1-8',
      level: 'C1',
      category: 'Paragraf',
      title: 'Synthesizing Cause & Effect: Sleep Deprivation in Teens',
      instruction: 'Tulis satu paragraf akademik padat (kohesif & koheren) yang menganalisis penyebab utama kurang tidur pada remaja beserta dampak kognitif dan emosionalnya.',
      minWords: 120,
      maxWords: 200,
      outline: [
        'Kalimat topik merangkum fenomena kurang tidur pada remaja.',
        'Jelaskan 2 penyebab (paparan layar biru, jadwal padat/biologis).',
        'Jelaskan dampak pada memori, konsentrasi, dan regulasi emosi.',
        'Kalimat penutup menyarankan intervensi praktis.'
      ],
      usefulPhrases: ['Chronic sleep deprivation among adolescents stems from...', 'Primarily,', 'Compounding this issue,', 'As a direct consequence,', 'Addressing this trend demands...'],
      sampleAnswer:
        'Chronic sleep deprivation among adolescents stems from a powerful convergence of natural biological shifts and relentless modern lifestyle pressures. Primarily, late-night exposure to bright blue light emitted by smartphones, tablets, and gaming screens suppresses evening melatonin production, pushing the body\'s internal sleep cycle well past midnight. Compounding this physiological challenge, demanding academic workloads, evening tutoring sessions, and early morning school start times consistently cut total nightly rest far short of the medically recommended eight to ten hours. As a direct consequence, chronically sleep-deprived teenagers suffer from weakened memory consolidation, noticeably slower reaction times, lower classroom focus, and heightened emotional reactivity during stressful situations. Addressing this widespread public health trend therefore demands both healthier personal digital boundaries at home and more thoughtful, science-informed scheduling policies by families and schools.'
    },
    {
      id: 'wrt-c1-9',
      level: 'C1',
      category: 'Menyusun Kalimat',
      title: 'Mastering Advanced Sentence Variety',
      instruction: 'Tulis satu teks koheren berisi 5–6 kalimat bertema "The Power of Multilingualism" yang menggunakan struktur lanjutan: Inversi (Not only...), Participle clause (Having learned...), Relative clause non-defining, dan Conditional Type 2/3.',
      minWords: 115,
      maxWords: 195,
      outline: [
        'Gunakan "Not only does..." untuk inversi penekanan.',
        'Gunakan Participle Clause ("Having acquired..." / "Speaking more than one language...").',
        'Sertakan Non-defining Relative Clause (", which...,").',
        'Sertakan kalimat pengandaian (If / Had...).'
      ],
      usefulPhrases: ['Not only does...', 'Having acquired...', ', which fosters...', 'Were more young people to...', 'Ultimately,'],
      sampleAnswer:
        'Not only does learning a second language dramatically expand international career opportunities, but it also reshapes the way we understand diverse cultures and human perspectives. Having acquired even a solid conversational grasp of English, students immediately unlock direct access to global scientific journals, educational podcasts, classic literature, and lasting cross-border friendships. Bilingualism, which cognitive neuroscientists consistently associate with stronger executive attention and mental agility, trains the brain to shift viewpoints and solve unfamiliar problems effortlessly. Were more schools to integrate authentic speaking workshops alongside systematic grammar study, young graduates would step onto the global stage with remarkable clarity and assurance. Ultimately, every new language we commit to mastering opens an irreplaceable window onto wider human experience.'
    },
    {
      id: 'wrt-c1-10',
      level: 'C1',
      category: 'Opini',
      title: 'Remote Work & Study: Freedom or Isolation?',
      instruction: 'Tulis esai reflektif-argumentatif tentang budaya kerja/belajar jarak jauh (remote/hybrid): bandingkan fleksibilitas dan penghematan waktu perjalanan dengan tantangan isolasi sosial dan kolaborasi.',
      minWords: 160,
      maxWords: 270,
      outline: [
        'Introduction: Perubahan lanskap kerja & belajar pasca-digitalisasi.',
        'Body 1: Keuntungan nyata (efisiensi waktu, inklusivitas geografis, fokus mandiri).',
        'Body 2: Kelemahan (kelelahan layar, minim interaksi spontan, batas waktu kabur).',
        'Conclusion: Mengapa model hibrida (hybrid) sering menjadi jalan tengah terbaik.'
      ],
      usefulPhrases: ['The widespread shift toward remote arrangements...', 'Admittedly,', 'Nevertheless,', 'A hybrid framework offers...', 'In conclusion,'],
      sampleAnswer:
        'The widespread shift toward remote work and online study has fundamentally redefined how people organize their daily lives. While this flexibility offers undeniable convenience, it also introduces subtle psychological challenges that merit careful consideration.\n\nAdmittedly, eliminating daily commutes saves hours of energy and significantly lowers urban traffic emissions. Remote platforms also create equitable opportunities for talented individuals living outside major metropolitan centers, allowing them to collaborate globally without relocating. For deep independent tasks, working in a quiet personal environment often enhances concentration.\n\nNevertheless, prolonged physical separation can gradually erode a sense of belonging. Spontaneous hallway conversations—which frequently spark creative ideas and strengthen trust among teammates—are notoriously difficult to replicate through scheduled video calls. Moreover, when home and workspace occupy the same room, setting healthy boundaries between productivity and rest becomes challenging.\n\nIn conclusion, a thoughtfully designed hybrid framework often delivers the best of both worlds. Combining focused remote days with purposeful in-person collaboration preserves both individual autonomy and genuine human connection.'
    }
  ];
})();
