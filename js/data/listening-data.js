/* ==========================================================================
   js/data/listening-data.js — 30 Materi Listening Lengkap (10 per Level)
   Mencakup 4 jenis latihan di setiap level:
   - mcq (dengar lalu pilih jawaban)
   - dictation (ketik apa yang didengar + perbandingan kata)
   - dialogue (dialog pendek 2 pembicara + pertanyaan pemahaman)
   - cloze (lengkapi lirik/teks rumpang)
   ========================================================================== */

(function () {
  'use strict';

  window.AppData.listening = [
    /* ======================================================================
       LEVEL PEMULA (A1–A2) — 10 MATERI
       ====================================================================== */
    {
      id: 'lis-a1-1',
      level: 'A1',
      type: 'mcq',
      title: 'Morning Routine (Rutinitas Pagi)',
      instruction: 'Dengarkan rekaman singkat berikut, lalu pilih jawaban yang benar.',
      audioText: 'Hello! My name is Budi. Every morning, I wake up at six o clock. I brush my teeth, take a shower, and eat fried rice for breakfast. At seven, I ride my bicycle to school.',
      transcript: 'Hello! My name is Budi. Every morning, I wake up at six o\'clock. I brush my teeth, take a shower, and eat fried rice for breakfast. At seven, I ride my bicycle to school.',
      translation: 'Halo! Nama saya Budi. Setiap pagi, saya bangun jam enam. Saya menggosok gigi, mandi, dan makan nasi goreng untuk sarapan. Jam tujuh, saya naik sepeda ke sekolah.',
      questions: [
        {
          prompt: 'How does Budi go to school?',
          options: ['By bus', 'By bicycle', 'On foot', 'By motorcycle'],
          answer: 1,
          explanation: 'Budi berkata "At seven, I ride my bicycle to school" (naik sepeda).'
        },
        {
          prompt: 'What does Budi eat for breakfast?',
          options: ['Noodles', 'Bread', 'Fried rice', 'Pancakes'],
          answer: 2,
          explanation: 'Ia mengatakan "eat fried rice for breakfast" (nasi goreng).'
        }
      ]
    },
    {
      id: 'lis-a1-2',
      level: 'A1',
      type: 'mcq',
      title: 'School Library Announcement',
      instruction: 'Dengarkan pengumuman perpustakaan sekolah berikut dengan saksama.',
      audioText: 'Attention, students! The school library will close early today at three thirty in the afternoon because of a book fair preparation. Please return your borrowed books to the front desk before three o clock.',
      transcript: 'Attention, students! The school library will close early today at 3:30 in the afternoon because of a book fair preparation. Please return your borrowed books to the front desk before 3:00.',
      translation: 'Perhatian, para siswa! Perpustakaan sekolah akan tutup lebih awal hari ini pukul 15.30 karena persiapan pameran buku. Harap kembalikan buku pinjaman ke meja depan sebelum pukul 15.00.',
      questions: [
        {
          prompt: 'Why is the library closing early today?',
          options: ['It is a holiday', 'Book fair preparation', 'Cleaning the floor', 'Teacher meeting'],
          answer: 1,
          explanation: 'Pengumuman menyebutkan "because of a book fair preparation".'
        },
        {
          prompt: 'When will the library close today?',
          options: ['At 2:30 p.m.', 'At 3:00 p.m.', 'At 3:30 p.m.', 'At 4:00 p.m.'],
          answer: 2,
          explanation: 'Perpustakaan tutup pukul 3:30 sore ("at three thirty in the afternoon").'
        }
      ]
    },
    {
      id: 'lis-a1-3',
      level: 'A1',
      type: 'mcq',
      title: 'My Pet Cat Milo',
      instruction: 'Dengarkan deskripsi hewan peliharaan berikut dan jawab pertanyaannya.',
      audioText: 'I have a small orange cat named Milo. He has green eyes and a very fluffy tail. Milo loves sleeping on the sofa near the window and chasing red paper balls.',
      transcript: 'I have a small orange cat named Milo. He has green eyes and a very fluffy tail. Milo loves sleeping on the sofa near the window and chasing red paper balls.',
      translation: 'Saya punya kucing kecil berwarna oranye bernama Milo. Dia bermata hijau dan berekor sangat lebat. Milo suka tidur di sofa dekat jendela dan mengejar bola kertas merah.',
      questions: [
        {
          prompt: 'What color are Milo\'s eyes?',
          options: ['Blue', 'Brown', 'Green', 'Yellow'],
          answer: 2,
          explanation: 'Teks audio menyebutkan "He has green eyes".'
        },
        {
          prompt: 'Where does Milo love sleeping?',
          options: ['Under the bed', 'On the sofa near the window', 'In the kitchen', 'On the carpet'],
          answer: 1,
          explanation: 'Milo suka tidur di sofa dekat jendela.'
        }
      ]
    },
    {
      id: 'lis-a1-4',
      level: 'A1',
      type: 'dictation',
      title: 'Dictation 1: Weather Today',
      instruction: 'Dengarkan kalimat berikut (boleh diulang atau diperlambat 0.75x), lalu ketik persis seperti yang Anda dengar.',
      audioText: 'Today is sunny and warm so we can play in the park.',
      transcript: 'Today is sunny and warm, so we can play in the park.',
      translation: 'Hari ini cerah dan hangat, jadi kita bisa bermain di taman.'
    },
    {
      id: 'lis-a1-5',
      level: 'A1',
      type: 'dictation',
      title: 'Dictation 2: Favorite Hobby',
      instruction: 'Dengarkan dengan teliti lalu ketik kembali kalimat yang diucapkan.',
      audioText: 'My little sister loves drawing colorful flowers in her notebook.',
      transcript: 'My little sister loves drawing colorful flowers in her notebook.',
      translation: 'Adik perempuanku suka menggambar bunga warna-warni di buku catatannya.'
    },
    {
      id: 'lis-a1-6',
      level: 'A1',
      type: 'dictation',
      title: 'Dictation 3: At the Market',
      instruction: 'Ketik kalimat belanja sederhana yang Anda dengar.',
      audioText: 'Mother bought three sweet apples and a loaf of fresh bread.',
      transcript: 'Mother bought three sweet apples and a loaf of fresh bread.',
      translation: 'Ibu membeli tiga apel manis dan sepotong roti segar.'
    },
    {
      id: 'lis-a1-7',
      level: 'A1',
      type: 'dialogue',
      title: 'Dialog: Buying Ice Cream',
      instruction: 'Dengarkan percakapan pendek antara Pembeli dan Penjual es krim, lalu jawab pertanyaannya.',
      dialogue: [
        { speaker: 'Seller', text: 'Good afternoon! Welcome to Sweet Scoop. What flavor would you like?' },
        { speaker: 'Rani', text: 'Hi! Do you have chocolate and strawberry ice cream?' },
        { speaker: 'Seller', text: 'Yes, we have both. Would you like a cup or a cone?' },
        { speaker: 'Rani', text: 'One scoop of chocolate in a cone, please. How much is it?' },
        { speaker: 'Seller', text: 'That will be fifteen thousand rupiah.' }
      ],
      translation: 'Penjual: Selamat siang! Mau rasa apa? Rani: Halo! Apakah ada cokelat dan stroberi? Penjual: Ya, keduanya ada. Mau cup atau cone? Rani: Satu scoop cokelat di cone. Berapa harganya? Penjual: Lima belas ribu rupiah.',
      questions: [
        {
          prompt: 'Which flavor does Rani order?',
          options: ['Vanilla', 'Strawberry', 'Chocolate', 'Mango'],
          answer: 2,
          explanation: 'Rani memesan "One scoop of chocolate in a cone".'
        },
        {
          prompt: 'How does Rani want her ice cream served?',
          options: ['In a cup', 'In a cone', 'In a bowl', 'In a box'],
          answer: 1,
          explanation: 'Ia memilih disajikan menggunakan cone.'
        }
      ]
    },
    {
      id: 'lis-a1-8',
      level: 'A1',
      type: 'dialogue',
      title: 'Dialog: Asking the Way to the Post Office',
      instruction: 'Dengarkan dialog menanyakan arah jalan berikut.',
      dialogue: [
        { speaker: 'Tourist', text: 'Excuse me, could you tell me how to get to the post office?' },
        { speaker: 'Dika', text: 'Sure! Go straight down this street for two blocks.' },
        { speaker: 'Tourist', text: 'Two blocks straight. And then?' },
        { speaker: 'Dika', text: 'Turn left at the traffic light. The post office is right next to the bank.' },
        { speaker: 'Tourist', text: 'Thank you so much for your help!' }
      ],
      translation: 'Turis: Permisi, bisakah beri tahu arah ke kantor pos? Dika: Tentu! Jalan lurus dua blok. Turis: Lurus dua blok, lalu? Dika: Belok kiri di lampu lalu lintas. Kantor pos persis di sebelah bank. Turis: Terima kasih banyak!',
      questions: [
        {
          prompt: 'Where should the tourist turn left?',
          options: ['At the hospital', 'At the traffic light', 'At the school', 'At the market'],
          answer: 1,
          explanation: 'Dika mengatakan "Turn left at the traffic light".'
        },
        {
          prompt: 'What building is next to the post office?',
          options: ['A bakery', 'A museum', 'A bank', 'A park'],
          answer: 2,
          explanation: 'Kantor pos berada persis di sebelah bank ("next to the bank").'
        }
      ]
    },
    {
      id: 'lis-a1-9',
      level: 'A1',
      type: 'cloze',
      title: 'Lirik Pendek: Bright New Day',
      instruction: 'Dengarkan lirik lagu ceria berikut, lalu lengkapi kata-kata yang kosong!',
      audioText: 'Wake up early, see the bright blue sky. Little birds are singing as they fly. Take a deep breath and share a warm smile. Walking together for a happy mile.',
      transcript: 'Wake up early, see the bright blue sky. Little birds are singing as they fly. Take a deep breath and share a warm smile. Walking together for a happy mile.',
      translation: 'Bangun pagi, lihat langit biru cerah. Burung-burung kecil bernyanyi sambil terbang. Tarik napas dalam dan bagikan senyum hangat. Berjalan bersama menempuh perjalanan bahagia.',
      clozeTemplate: 'Wake up early, see the bright blue [0]. Little birds are [1] as they fly. Take a deep breath and share a warm [2]. Walking [3] for a happy mile.',
      blanks: ['sky', 'singing', 'smile', 'together']
    },
    {
      id: 'lis-a1-10',
      level: 'A1',
      type: 'cloze',
      title: 'Teks Rumpang: Weekend Picnic',
      instruction: 'Dengarkan cerita piknik akhir pekan dan isi 4 kata rumpang di bawah ini.',
      audioText: 'On Sunday morning, my family packed sandwiches and cold juice. We drove to a quiet lake near the hills. The water was very clean, and we watched ducks swimming slowly.',
      transcript: 'On Sunday morning, my family packed sandwiches and cold juice. We drove to a quiet lake near the hills. The water was very clean, and we watched ducks swimming slowly.',
      translation: 'Pada Minggu pagi, keluargaku mengemas roti lapis dan jus dingin. Kami berkendara ke danau tenang dekat perbukitan. Airnya sangat bersih, dan kami melihat bebek berenang pelan.',
      clozeTemplate: 'On Sunday morning, my family packed [0] and cold juice. We drove to a quiet [1] near the hills. The water was very [2], and we watched ducks swimming [3].',
      blanks: ['sandwiches', 'lake', 'clean', 'slowly']
    },

    /* ======================================================================
       LEVEL MENENGAH (B1–B2) — 10 MATERI
       ====================================================================== */
    {
      id: 'lis-b1-1',
      level: 'B1',
      type: 'mcq',
      title: 'Airport Gate Change Announcement',
      instruction: 'Dengarkan pengumuman bandara berikut dan tangkap informasi pentingnya.',
      audioText: 'May I have your attention, please? Passengers traveling on Garuda flight 408 to Denpasar, please note that the departure gate has been changed from gate B4 to gate C7. Boarding will begin in twenty minutes. Please have your boarding pass and passport ready.',
      transcript: 'May I have your attention, please? Passengers traveling on Garuda flight 408 to Denpasar, please note that the departure gate has been changed from Gate B4 to Gate C7. Boarding will begin in twenty minutes. Please have your boarding pass and passport ready.',
      translation: 'Mohon perhatian! Penumpang penerbangan Garuda 408 tujuan Denpasar, pintu keberangkatan berpindah dari Gate B4 ke Gate C7. Boarding dimulai 20 menit lagi. Harap siapkan boarding pass dan paspor Anda.',
      questions: [
        {
          prompt: 'Which gate should passengers go to now?',
          options: ['Gate B4', 'Gate B7', 'Gate C4', 'Gate C7'],
          answer: 3,
          explanation: 'Pintu keberangkatan dipindah dari B4 ke Gate C7.'
        },
        {
          prompt: 'When will boarding start?',
          options: ['In 10 minutes', 'In 15 minutes', 'In 20 minutes', 'In 40 minutes'],
          answer: 2,
          explanation: 'Pengumuman menyatakan "Boarding will begin in twenty minutes".'
        }
      ]
    },
    {
      id: 'lis-b1-2',
      level: 'B1',
      type: 'mcq',
      title: 'Benefits of Cycling to School',
      instruction: 'Dengarkan ulasan singkat tentang manfaat bersepeda berikut.',
      audioText: 'More students are choosing to cycle to school instead of riding in cars. Not only does cycling improve heart health and build leg strength, it also reduces air pollution around school zones. However, riders must always wear helmets and use designated bike lanes for safety.',
      transcript: 'More students are choosing to cycle to school instead of riding in cars. Not only does cycling improve heart health and build leg strength, it also reduces air pollution around school zones. However, riders must always wear helmets and use designated bike lanes for safety.',
      translation: 'Semakin banyak siswa memilih bersepeda ke sekolah dibanding naik mobil. Bersepeda tidak hanya menyehatkan jantung dan menguatkan kaki, tetapi juga mengurangi polusi udara di sekitar sekolah. Namun pengendara wajib memakai helm dan jalur sepeda demi keselamatan.',
      questions: [
        {
          prompt: 'What environmental benefit of cycling is mentioned?',
          options: ['Saves water', 'Reduces air pollution', 'Cools the weather', 'Protects trees'],
          answer: 1,
          explanation: 'Disebutkan bahwa bersepeda mengurangi polusi udara ("reduces air pollution").'
        },
        {
          prompt: 'What safety reminder does the speaker give?',
          options: ['Ride very fast', 'Wear helmets and use bike lanes', 'Only cycle at night', 'Avoid bringing backpacks'],
          answer: 1,
          explanation: 'Pembicara mengingatkan agar selalu memakai helm dan jalur sepeda khusus.'
        }
      ]
    },
    {
      id: 'lis-b1-3',
      level: 'B1',
      type: 'mcq',
      title: 'Weather Forecast for the Weekend',
      instruction: 'Dengarkan prakiraan cuaca akhir pekan berikut.',
      audioText: 'Good evening! Here is your weekend weather forecast. Saturday morning will start off bright and breezy with temperatures around twenty eight degrees. By late afternoon, expect heavy showers across the southern coast. Sunday will clear up completely, making it ideal for outdoor sports.',
      transcript: 'Good evening! Here is your weekend weather forecast. Saturday morning will start off bright and breezy with temperatures around 28 degrees. By late afternoon, expect heavy showers across the southern coast. Sunday will clear up completely, making it ideal for outdoor sports.',
      translation: 'Selamat malam! Berikut prakiraan cuaca akhir pekan. Sabtu pagi cerah dan sejuk sekitar 28 derajat. Menjelang sore, diperkirakan hujan deras di pesisir selatan. Minggu akan cerah sepenuhnya, cocok untuk olahraga luar ruangan.',
      questions: [
        {
          prompt: 'When are heavy showers expected?',
          options: ['Saturday morning', 'Saturday late afternoon', 'Sunday morning', 'Sunday night'],
          answer: 1,
          explanation: 'Hujan deras diperkirakan terjadi pada Sabtu sore ("By late afternoon").'
        },
        {
          prompt: 'Which day is best for outdoor sports?',
          options: ['Friday', 'Saturday afternoon', 'Sunday', 'Monday'],
          answer: 2,
          explanation: 'Hari Minggu cerah sepenuhnya sehingga ideal untuk olahraga luar ruangan.'
        }
      ]
    },
    {
      id: 'lis-b1-4',
      level: 'B1',
      type: 'dictation',
      title: 'Dictation 4: Managing Study Time',
      instruction: 'Dengarkan kalimat berikut dan ketik kembali dengan ejaan yang tepat.',
      audioText: 'Creating a weekly schedule helps students avoid stress before final exams.',
      transcript: 'Creating a weekly schedule helps students avoid stress before final exams.',
      translation: 'Membuat jadwal mingguan membantu siswa menghindari stres sebelum ujian akhir.'
    },
    {
      id: 'lis-b1-5',
      level: 'B1',
      type: 'dictation',
      title: 'Dictation 5: Protecting Coral Reefs',
      instruction: 'Dengarkan dengan cermat lalu ketik kalimat yang Anda dengar.',
      audioText: 'Tourists should never touch coral reefs while snorkeling in tropical waters.',
      transcript: 'Tourists should never touch coral reefs while snorkeling in tropical waters.',
      translation: 'Wisatawan tidak boleh menyentuh terumbu karang saat snorkeling di perairan tropis.'
    },
    {
      id: 'lis-b1-6',
      level: 'B1',
      type: 'dictation',
      title: 'Dictation 6: Online Learning Habit',
      instruction: 'Ketik kembali kalimat berikut secara lengkap.',
      audioText: 'Although online courses are flexible, learners still need strong self discipline.',
      transcript: 'Although online courses are flexible, learners still need strong self-discipline.',
      translation: 'Meskipun kursus daring fleksibel, pelajar tetap membutuhkan disiplin diri yang kuat.'
    },
    {
      id: 'lis-b1-7',
      level: 'B1',
      type: 'dialogue',
      title: 'Dialog: Ordering at a Restaurant',
      instruction: 'Dengarkan percakapan di restoran berikut lalu jawab pertanyaannya.',
      dialogue: [
        { speaker: 'Waiter', text: 'Good evening! Are you ready to order, or do you need a few more minutes?' },
        { speaker: 'Nadia', text: 'We are ready, thank you. Could I have the grilled salmon with steamed vegetables?' },
        { speaker: 'Waiter', text: 'Certainly. Do you have any food allergies we should know about?' },
        { speaker: 'Nadia', text: 'Yes, I am allergic to peanuts, so please make sure the sauce is peanut-free.' },
        { speaker: 'Waiter', text: 'Noted! I will inform the chef immediately. And what would you like to drink?' },
        { speaker: 'Nadia', text: 'Just warm lemon tea with less sugar, please.' }
      ],
      translation: 'Pelayan: Selamat malam, sudah siap memesan? Nadia: Sudah. Saya pesan salmon panggang dengan sayur kukus. Pelayan: Apakah ada alergi makanan? Nadia: Ya, saya alergi kacang tanah, pastikan saus bebas kacang. Pelayan: Baik, saya sampaikan ke koki. Minumnya? Nadia: Teh lemon hangat sedikit gula.',
      questions: [
        {
          prompt: 'What is Nadia allergic to?',
          options: ['Seafood', 'Dairy', 'Peanuts', 'Lemon'],
          answer: 2,
          explanation: 'Nadia menyatakan "I am allergic to peanuts".'
        },
        {
          prompt: 'How does Nadia want her lemon tea?',
          options: ['Iced and very sweet', 'Warm with less sugar', 'Hot with honey', 'Cold without sugar'],
          answer: 1,
          explanation: 'Ia memesan "warm lemon tea with less sugar".'
        }
      ]
    },
    {
      id: 'lis-b1-8',
      level: 'B1',
      type: 'dialogue',
      title: 'Dialog: Planning a Science Project',
      instruction: 'Dengarkan diskusi dua siswa tentang proyek sains mereka.',
      dialogue: [
        { speaker: 'Bima', text: 'Hey Sinta, have you decided on our topic for the science fair next month?' },
        { speaker: 'Sinta', text: 'I was thinking about building a simple water filter using sand, charcoal, and gravel.' },
        { speaker: 'Bima', text: 'That sounds practical! We can test how clear muddy water becomes after filtering.' },
        { speaker: 'Sinta', text: 'Exactly. Could you bring two clear plastic bottles tomorrow so we can build a prototype?' },
        { speaker: 'Bima', text: 'Sure, I will also prepare a chart to record our test results.' }
      ],
      translation: 'Bima: Hai Sinta, sudah tentukan topik pameran sains bulan depan? Sinta: Aku terpikir membuat penyaring air sederhana dari pasir, arang, dan kerikil. Bima: Praktis sekali! Kita bisa uji kejernihan air keruh. Sinta: Betul. Bisa bawa dua botol plastik bening besok? Bima: Tentu, aku juga siapkan tabel pencatat hasil uji.',
      questions: [
        {
          prompt: 'What materials will they use for the water filter?',
          options: ['Paper and glue', 'Sand, charcoal, and gravel', 'Metal pipes and glass', 'Cotton and salt'],
          answer: 1,
          explanation: 'Sinta menyebutkan "sand, charcoal, and gravel".'
        },
        {
          prompt: 'What will Bima bring tomorrow?',
          options: ['Charcoal and sand', 'Two clear plastic bottles', 'A microscope', 'Muddy water only'],
          answer: 1,
          explanation: 'Bima menyanggupi membawa dua botol plastik bening dan menyiapkan tabel hasil.'
        }
      ]
    },
    {
      id: 'lis-b1-9',
      level: 'B1',
      type: 'cloze',
      title: 'Lirik Pendek: Chase Your Horizon',
      instruction: 'Dengarkan lirik inspiratif ini dan lengkapi 4 kata yang hilang.',
      audioText: 'Every mountain starts with a single brave step. Keep the quiet promise that you always kept. Even when the heavy clouds cover up the light, hold onto your courage and continue the fight.',
      transcript: 'Every mountain starts with a single brave step. Keep the quiet promise that you always kept. Even when the heavy clouds cover up the light, hold onto your courage and continue the fight.',
      translation: 'Setiap gunung dimulai dari satu langkah berani. Pegang janji tenang yang selalu kau jaga. Bahkan saat awan tebal menutupi cahaya, genggam keberanianmu dan teruskan perjuangan.',
      clozeTemplate: 'Every mountain starts with a single brave [0]. Keep the quiet [1] that you always kept. Even when the heavy clouds cover up the [2], hold onto your [3] and continue the fight.',
      blanks: ['step', 'promise', 'light', 'courage']
    },
    {
      id: 'lis-b1-10',
      level: 'B1',
      type: 'cloze',
      title: 'Teks Rumpang: Coffee Culture in Indonesia',
      instruction: 'Dengarkan teks informatif singkat berikut lalu lengkapi bagian rumpang.',
      audioText: 'Indonesia is famous worldwide for its rich volcanic soil, which produces unique coffee beans. From Aceh Gayo to Toraja, each region offers a distinct aroma and flavor. Local farmers carefully harvest ripe cherries by hand to maintain high quality.',
      transcript: 'Indonesia is famous worldwide for its rich volcanic soil, which produces unique coffee beans. From Aceh Gayo to Toraja, each region offers a distinct aroma and flavor. Local farmers carefully harvest ripe cherries by hand to maintain high quality.',
      translation: 'Indonesia terkenal di seluruh dunia karena tanah vulkaniknya yang subur penghasil biji kopi unik. Dari Aceh Gayo hingga Toraja, tiap daerah menawarkan aroma dan cita rasa khas. Petani lokal memanen buah kopi matang secara manual demi menjaga mutu tinggi.',
      clozeTemplate: 'Indonesia is famous worldwide for its rich volcanic [0], which produces unique coffee beans. From Aceh Gayo to Toraja, each region offers a distinct [1] and flavor. Local farmers carefully [2] ripe cherries by hand to maintain high [3].',
      blanks: ['soil', 'aroma', 'harvest', 'quality']
    },

    /* ======================================================================
       LEVEL MAHIR (C1) — 10 MATERI
       ====================================================================== */
    {
      id: 'lis-c1-1',
      level: 'C1',
      type: 'mcq',
      title: 'Mini Lecture: Cognitive Load & Multitasking',
      instruction: 'Dengarkan kutipan kuliah singkat tentang multitasking dan jawab pertanyaan pemahaman mendalam.',
      audioText: 'Although many professionals pride themselves on multitasking, cognitive neuroscience reveals that the human brain does not truly perform two complex tasks simultaneously. Instead, it rapidly switches attention back and forth, incurring a measurable switching cost. Over an hour, this fragmented focus can reduce productivity by up to forty percent while increasing mental fatigue.',
      transcript: 'Although many professionals pride themselves on multitasking, cognitive neuroscience reveals that the human brain does not truly perform two complex tasks simultaneously. Instead, it rapidly switches attention back and forth, incurring a measurable switching cost. Over an hour, this fragmented focus can reduce productivity by up to forty percent while increasing mental fatigue.',
      translation: 'Meski banyak profesional membanggakan multitasking, ilmu saraf kognitif mengungkap otak manusia tidak sungguh-sungguh menjalankan dua tugas kompleks bersamaan. Otak hanya berpindah fokus cepat dan menimbulkan biaya peralihan yang bisa menurunkan produktivitas hingga 40% serta memicu kelelahan mental.',
      questions: [
        {
          prompt: 'According to the lecture, what does the brain actually do during "multitasking"?',
          options: [
            'Processes both complex tasks in parallel seamlessly',
            'Rapidly switches attention back and forth between tasks',
            'Shuts down short-term memory completely',
            'Increases creativity by forty percent'
          ],
          answer: 1,
          explanation: 'Dosen menjelaskan otak "rapidly switches attention back and forth", bukan benar-benar paralel.'
        },
        {
          prompt: 'What is the main consequence of fragmented focus over an hour?',
          options: [
            'Lower productivity and higher mental fatigue',
            'Faster completion of reports',
            'Better long-term retention',
            'Reduced need for sleep'
          ],
          answer: 0,
          explanation: 'Fokus yang terpecah menurunkan produktivitas hingga 40% dan meningkatkan kelelahan mental.'
        }
      ]
    },
    {
      id: 'lis-c1-2',
      level: 'C1',
      type: 'mcq',
      title: 'Podcast Excerpt: Urban Micro-Forests',
      instruction: 'Dengarkan cuplikan siniar (podcast) mengenai hutan mikro perkotaan berikut.',
      audioText: 'Pioneered by Japanese botanist Akira Miyawaki, urban micro-forests pack dozens of native tree species into tiny plots no larger than a tennis court. Because the saplings compete for sunlight, they grow up to ten times faster than conventional plantations. Cities adopting this method report noticeable drops in ambient heat and significant gains in local biodiversity.',
      transcript: 'Pioneered by Japanese botanist Akira Miyawaki, urban micro-forests pack dozens of native tree species into tiny plots no larger than a tennis court. Because the saplings compete for sunlight, they grow up to ten times faster than conventional plantations. Cities adopting this method report noticeable drops in ambient heat and significant gains in local biodiversity.',
      translation: 'Dipelopori botanis Jepang Akira Miyawaki, hutan mikro perkotaan menanam puluhan spesies pohon asli di lahan sekecil lapangan tenis. Karena saling bersaing mencari sinar matahari, bibit tumbuh hingga 10 kali lebih cepat. Kota yang menerapkannya mencatat penurunan suhu sekitar dan lonjakan keanekaragaman hayati.',
      questions: [
        {
          prompt: 'Why do trees in Miyawaki micro-forests grow much faster?',
          options: [
            'They receive synthetic chemical fertilizers daily',
            'They compete closely for sunlight',
            'They are genetically modified',
            'They are planted in greenhouses'
          ],
          answer: 1,
          explanation: 'Persaingan alami antar bibit demi sinar matahari ("compete for sunlight") mempercepat pertumbuhan.'
        },
        {
          prompt: 'Which two urban benefits are highlighted?',
          options: [
            'Lower housing costs and faster traffic',
            'Lower ambient heat and higher local biodiversity',
            'More parking space and timber exports',
            'Cleaner tap water and lower taxes'
          ],
          answer: 1,
          explanation: 'Podcast menyoroti penurunan suhu sekitar ("drops in ambient heat") dan peningkatan biodiversitas lokal.'
        }
      ]
    },
    {
      id: 'lis-c1-3',
      level: 'C1',
      type: 'mcq',
      title: 'Economic Briefing: Circular Economy',
      instruction: 'Dengarkan ringkasan ekonomi sirkular berikut dengan saksama.',
      audioText: 'Unlike the traditional linear model of take, make, and dispose, a circular economy designs products for durability, repairability, and full material recovery. Companies shifting toward modular electronics not only curb electronic waste but also build lasting customer loyalty by offering affordable component upgrades instead of forcing frequent replacements.',
      transcript: 'Unlike the traditional linear model of take, make, and dispose, a circular economy designs products for durability, repairability, and full material recovery. Companies shifting toward modular electronics not only curb electronic waste but also build lasting customer loyalty by offering affordable component upgrades instead of forcing frequent replacements.',
      translation: 'Berbeda dari model linear tradisional (ambil-buat-buang), ekonomi sirkular merancang produk agar tahan lama, mudah diperbaiki, dan bahannya dapat dipulihkan. Perusahaan elektronik modular tak hanya menekan limbah elektronik, tetapi juga membangun loyalitas pelanggan lewat pembaruan komponen yang terjangkau.',
      questions: [
        {
          prompt: 'How does the speaker characterize the traditional linear economic model?',
          options: [
            'Repair, reuse, and recycle',
            'Take, make, and dispose',
            'Share, rent, and upgrade',
            'Design, preserve, and recover'
          ],
          answer: 1,
          explanation: 'Model linear tradisional digambarkan sebagai "take, make, and dispose".'
        },
        {
          prompt: 'How do modular electronics foster customer loyalty?',
          options: [
            'By offering affordable component upgrades instead of full replacements',
            'By lowering battery life',
            'By selling limited-edition colors',
            'By removing warranties'
          ],
          answer: 0,
          explanation: 'Loyalitas terbangun melalui pembaruan komponen yang terjangkau tanpa memaksa beli perangkat baru.'
        }
      ]
    },
    {
      id: 'lis-c1-4',
      level: 'C1',
      type: 'dictation',
      title: 'Dictation 7: Scientific Integrity',
      instruction: 'Dengarkan kalimat akademik berikut dan ketik kembali dengan presisi tinggi.',
      audioText: 'Transparent methodology allows independent researchers to replicate experimental findings accurately.',
      transcript: 'Transparent methodology allows independent researchers to replicate experimental findings accurately.',
      translation: 'Metodologi yang transparan memungkinkan peneliti independen mereplikasi temuan eksperimen secara akurat.'
    },
    {
      id: 'lis-c1-5',
      level: 'C1',
      type: 'dictation',
      title: 'Dictation 8: Digital Literacy',
      instruction: 'Dengarkan dan tuliskan kalimat tingkat mahir berikut.',
      audioText: 'Critical evaluation of online sources is essential to prevent the spread of misinformation.',
      transcript: 'Critical evaluation of online sources is essential to prevent the spread of misinformation.',
      translation: 'Evaluasi kritis terhadap sumber daring sangat penting untuk mencegah penyebaran misinformasi.'
    },
    {
      id: 'lis-c1-6',
      level: 'C1',
      type: 'dictation',
      title: 'Dictation 9: Renewable Grid Transition',
      instruction: 'Ketik kalimat berikut dengan ejaan akademik yang akurat.',
      audioText: 'Modernizing energy storage infrastructure remains the cornerstone of a reliable renewable grid.',
      transcript: 'Modernizing energy storage infrastructure remains the cornerstone of a reliable renewable grid.',
      translation: 'Modernisasi infrastruktur penyimpanan energi tetap menjadi fondasi utama jaringan energi terbarukan yang andal.'
    },
    {
      id: 'lis-c1-7',
      level: 'C1',
      type: 'dialogue',
      title: 'Dialog: Academic Thesis Consultation',
      instruction: 'Dengarkan konsultasi skripsi antara Mahasiswa dan Dosen Pembimbing berikut.',
      dialogue: [
        { speaker: 'Advisor', text: 'Your literature review is comprehensive, Raka, yet your research question still feels slightly too broad.' },
        { speaker: 'Raka', text: 'I see. Should I narrow the scope to a single province rather than analyzing national data?' },
        { speaker: 'Advisor', text: 'Precisely. Focusing on coastal communities in East Java will yield richer qualitative insights within your timeline.' },
        { speaker: 'Raka', text: 'That makes total sense. I will revise the proposal and incorporate semi-structured interviews by Friday.' },
        { speaker: 'Advisor', text: 'Excellent. Send me the revised draft, and we will finalize your methodology next week.' }
      ],
      translation: 'Pembimbing: Tinjauan pustakamu komprehensif, Raka, namun rumusan masalahmu masih agak terlalu luas. Raka: Haruskah saya persempit ke satu provinsi saja? Pembimbing: Tepat sekali. Fokus ke masyarakat pesisir Jawa Timur akan memberi wawasan kualitatif lebih kaya sesuai jadwalmu. Raka: Masuk akal, saya akan revisi proposal dengan wawancara semi-terstruktur sebelum Jumat.',
      questions: [
        {
          prompt: 'What weakness does the advisor point out in Raka\'s current draft?',
          options: [
            'The literature review is missing citations',
            'The research question is slightly too broad',
            'The grammar contains too many mistakes',
            'The budget is unrealistic'
          ],
          answer: 1,
          explanation: 'Dosen pembimbing menyampaikan "your research question still feels slightly too broad".'
        },
        {
          prompt: 'What data collection method will Raka add to his revised proposal?',
          options: ['Online polls', 'Laboratory tests', 'Semi-structured interviews', 'Satellite imaging'],
          answer: 2,
          explanation: 'Raka berencana menambahkan "semi-structured interviews".'
        }
      ]
    },
    {
      id: 'lis-c1-8',
      level: 'C1',
      type: 'dialogue',
      title: 'Dialog: Negotiating a Project Deadline',
      instruction: 'Dengarkan negosiasi profesional mengenai tenggat waktu peluncuran produk.',
      dialogue: [
        { speaker: 'Manager', text: 'Given the unexpected supplier delay, can we still meet the October fifteenth launch?' },
        { speaker: 'Lead', text: 'To be candid, rushing the final quality assurance phase would risk releasing defective units.' },
        { speaker: 'Manager', text: 'We certainly cannot compromise reliability. What alternative timeline do you propose?' },
        { speaker: 'Lead', text: 'If we shift the public release by ten days, we can complete stress testing and still satisfy our retail partners.' },
        { speaker: 'Manager', text: 'Let us draft a proactive briefing for stakeholders today so expectations stay aligned.' }
      ],
      translation: 'Manajer: Dengan keterlambatan pemasok, apakah kita masih bisa rilis 15 Oktober? Ketua Tim: Terus terang, memaksakan fase QA berisiko merilis unit cacat. Manajer: Kita tak boleh kompromi soal keandalan. Alternatif jadwalnya? Ketua Tim: Geser rilis publik 10 hari agar uji ketahanan tuntas. Manajer: Mari susun pemberitahuan proaktif ke pemangku kepentingan hari ini.',
      questions: [
        {
          prompt: 'Why does the team lead advise against keeping the October 15th launch?',
          options: [
            'Marketing posters are not printed yet',
            'Rushing quality assurance risks releasing defective units',
            'The retail stores are closed in October',
            'Staff members are on annual leave'
          ],
          answer: 1,
          explanation: 'Mempercepat fase QA berisiko menghasilkan unit yang cacat ("defective units").'
        },
        {
          prompt: 'How many days does the lead suggest delaying the public release?',
          options: ['Three days', 'Five days', 'Ten days', 'Thirty days'],
          answer: 2,
          explanation: 'Ia mengusulkan menggeser peluncuran selama 10 hari ("by ten days").'
        }
      ]
    },
    {
      id: 'lis-c1-9',
      level: 'C1',
      type: 'cloze',
      title: 'Monolog Rumpang: The Paradox of Choice',
      instruction: 'Dengarkan analisis psikologi tentang "Paradox of Choice" dan lengkapi 4 kata akademik yang hilang.',
      audioText: 'While abundant options initially seem liberating, excessive choices frequently trigger decision paralysis. Consumers overwhelmed by dozens of nearly identical products often experience lingering regret after purchasing, constantly wondering whether another alternative might have delivered greater satisfaction.',
      transcript: 'While abundant options initially seem liberating, excessive choices frequently trigger decision paralysis. Consumers overwhelmed by dozens of nearly identical products often experience lingering regret after purchasing, constantly wondering whether another alternative might have delivered greater satisfaction.',
      translation: 'Meski pilihan melimpah awalnya terasa membebaskan, pilihan berlebihan sering memicu kelumpuhan keputusan. Konsumen yang kewalahan oleh puluhan produk nyaris identik kerap merasakan penyesalan berkepanjangan setelah membeli, bertanya-tanya apakah opsi lain memberi kepuasan lebih besar.',
      clozeTemplate: 'While abundant options initially seem liberating, excessive choices frequently trigger decision [0]. Consumers overwhelmed by dozens of nearly [1] products often experience lingering [2] after purchasing, constantly wondering whether another alternative might have delivered greater [3].',
      blanks: ['paralysis', 'identical', 'regret', 'satisfaction']
    },
    {
      id: 'lis-c1-10',
      level: 'C1',
      type: 'cloze',
      title: 'Monolog Rumpang: Cultural Preservation',
      instruction: 'Dengarkan kutipan esai pelestarian bahasa daerah dan isi 4 kata rumpang berikut.',
      audioText: 'Every endangered language encapsulates centuries of ecological wisdom, folklore, and community identity. By archiving oral histories through digital platforms and empowering younger generations to speak ancestral tongues proudly, societies safeguard irreplaceable intellectual heritage.',
      transcript: 'Every endangered language encapsulates centuries of ecological wisdom, folklore, and community identity. By archiving oral histories through digital platforms and empowering younger generations to speak ancestral tongues proudly, societies safeguard irreplaceable intellectual heritage.',
      translation: 'Setiap bahasa terancam punah merangkum kearifan ekologis, cerita rakyat, dan identitas komunitas selama berabad-abad. Dengan mengarsipkan sejarah lisan lewat platform digital dan memberdayakan generasi muda berbahasa leluhur dengan bangga, masyarakat menjaga warisan intelektual yang tak tergantikan.',
      clozeTemplate: 'Every endangered language encapsulates centuries of ecological [0], folklore, and community identity. By archiving oral histories through digital platforms and [1] younger generations to speak ancestral tongues proudly, societies safeguard irreplaceable intellectual [2] for future [3].'.replace(' for future [3].', ' and [3].'),
      blanks: ['wisdom', 'empowering', 'heritage', 'identity']
    }
  ];

  // Pastikan cloze terakhir 100% sinkron antara audioText dan clozeTemplate
  window.AppData.listening[29].audioText =
    'Every endangered language encapsulates centuries of ecological wisdom, folklore, and community identity. By archiving oral histories through digital platforms and empowering younger generations to speak ancestral tongues proudly, societies safeguard irreplaceable intellectual heritage and identity.';
  window.AppData.listening[29].transcript = window.AppData.listening[29].audioText;
  window.AppData.listening[29].clozeTemplate =
    'Every endangered language encapsulates centuries of ecological [0], folklore, and community identity. By archiving oral histories through digital platforms and [1] younger generations to speak ancestral tongues proudly, societies safeguard irreplaceable intellectual [2] and [3].';
})();
