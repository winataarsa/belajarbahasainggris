/* ==========================================================================
   js/data/grammar-tenses-2.js — 8 Tenses Berikutnya (4 Future + 4 Past Future)
   Melengkapi seluruh 16 Tenses bahasa Inggris dengan 8 soal beragam per topik
   ========================================================================== */

(function () {
  'use strict';

  const TOPICS = [
    /* 9. SIMPLE FUTURE */
    {
      id: 'tense-simple-future',
      title: 'Simple Future Tense',
      category: '16 Tenses (Future)',
      level: 'A1',
      summary: 'Menyatakan rencana, prediksi, keputusan spontan, dan janji di masa depan.',
      explanation:
        'Simple Future Tense menggunakan "will + V1" untuk keputusan spontan, janji, tawaran, dan prediksi; atau "be going to + V1" untuk rencana yang sudah diputuskan sebelumnya dan prediksi berdasarkan bukti nyata.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + will + V1 / S + am/is/are + going to + V1', example: 'I will help you carry the bags.' },
        { label: 'Negatif (-)', pattern: 'S + will not (won\'t) + V1', example: 'She will not forget your birthday.' },
        { label: 'Tanya (?)', pattern: 'Will + S + V1?', example: 'Will you join the camping trip tomorrow?' }
      ],
      examples: [
        { en: 'Look at those dark clouds! It is going to rain.', id: 'Lihat awan gelap itu! Sebentar lagi akan hujan.' },
        { en: 'I promise I will call you as soon as I arrive.', id: 'Saya berjanji akan meneleponmu segera setelah tiba.' },
        { en: 'They will graduate from high school next June.', id: 'Mereka akan lulus SMA bulan Juni depan.' }
      ],
      commonMistakes: [
        { wrong: 'She will goes to Bali next month.', right: 'She will go to Bali next month.', note: 'Setelah modal "will", kata kerja selalu berbentuk V1 dasar tanpa -s/-es.' },
        { wrong: 'I going to visit my cousin.', right: 'I am going to visit my cousin.', note: 'Pola "going to" wajib diawali to be (am/is/are).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'The phone is ringing. I ___ it!',
          options: ['answer', 'will answer', 'answered', 'am answered'],
          answer: 1,
          explanation: 'Keputusan spontan saat berbicara menggunakan "will + V1": will answer.'
        },
        {
          type: 'mcq',
          prompt: 'Look at the traffic jam! We ___ be late for the concert.',
          options: ['are going to', 'will going to', 'were going to', 'going to'],
          answer: 0,
          explanation: 'Prediksi dengan bukti visual yang jelas ("traffic jam") menggunakan "be going to": are going to.'
        },
        {
          type: 'fill',
          prompt: 'Don\'t worry, I ___ (not / tell) anyone your secret.',
          answers: ["won't tell", 'will not tell'],
          hint: 'Gunakan bentuk negatif dari will + V1.',
          explanation: 'Janji dalam bentuk negatif memakai "will not tell" atau "won\'t tell".'
        },
        {
          type: 'fill',
          prompt: '___ you attend the science fair tomorrow?',
          answers: ['will'],
          hint: 'Kata bantu Simple Future untuk kalimat tanya.',
          explanation: 'Kalimat tanya Simple Future diawali "Will" + subjek + V1.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Simple Future yang benar:',
          words: ['We', 'will', 'visit', 'our', 'grandparents', 'next', 'Sunday.'],
          answer: 'We will visit our grandparents next Sunday.',
          explanation: 'Struktur: Subject + will + V1 (visit) + Object + waktu masa depan.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My brother', 'will', 'buys', 'a new bicycle next week.'],
          errorIndex: 2,
          correction: 'buy',
          explanation: 'Setelah "will", kata kerja harus berbentuk V1 dasar ("buy"), bukan "buys".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She', 'going to', 'study medicine', 'next year.'],
          errorIndex: 1,
          correction: 'is going to',
          explanation: 'Pola "be going to" wajib menyertakan to be "is" untuk subjek "She".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan situasi dengan respons Simple Future yang tepat:',
          pairs: [
            { left: 'It is cold in here.', right: 'I will close the window.' },
            { left: 'This box looks heavy.', right: 'I will help you lift it.' },
            { left: 'We bought tickets yesterday.', right: 'We are going to watch the play tonight.' }
          ],
          explanation: 'Tawaran spontan memakai "will", sedangkan rencana yang sudah dipersiapkan memakai "be going to".'
        }
      ]
    },

    /* 10. FUTURE CONTINUOUS */
    {
      id: 'tense-future-continuous',
      title: 'Future Continuous Tense',
      category: '16 Tenses (Future)',
      level: 'B1',
      summary: 'Menyatakan aksi yang akan sedang berlangsung pada waktu spesifik di masa depan.',
      explanation:
        'Future Continuous Tense menggambarkan kejadian yang akan sedang terjadi pada jam/momen tertentu di masa depan (misalnya "at 8 p.m. tomorrow" atau "this time next week"). Polanya selalu memakai "will be + V-ing".',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + will + be + V-ing', example: 'This time tomorrow, I will be flying to Bali.' },
        { label: 'Negatif (-)', pattern: 'S + will not + be + V-ing', example: 'They won\'t be working on Sunday.' },
        { label: 'Tanya (?)', pattern: 'Will + S + be + V-ing?', example: 'Will you be using your laptop tonight?' }
      ],
      examples: [
        { en: 'At 7 p.m. tonight, we will be having dinner together.', id: 'Jam 7 malam ini, kami akan sedang makan malam bersama.' },
        { en: 'Don\'t call her at 9; she will be taking an exam.', id: 'Jangan meneleponnya jam 9; dia akan sedang ujian.' },
        { en: 'Will you be waiting for me at the gate?', id: 'Apakah kamu akan sedang menungguku di gerbang?' }
      ],
      commonMistakes: [
        { wrong: 'Tomorrow at 8, I will working.', right: 'Tomorrow at 8, I will be working.', note: 'Jangan lupa menyertakan "be" di antara "will" dan V-ing.' },
        { wrong: 'She will be sleep when you arrive.', right: 'She will be sleeping when you arrive.', note: 'Setelah "will be" wajib memakai V-ing (sleeping).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'This time next week, we ___ on the beach in Lombok.',
          options: ['relax', 'will relax', 'will be relaxing', 'are relaxed'],
          answer: 2,
          explanation: 'Frasa "This time next week" menunjukkan aksi akan sedang berlangsung: will be relaxing.'
        },
        {
          type: 'mcq',
          prompt: 'Don\'t disturb Dika at 3 p.m. He ___ his online class.',
          options: ['will be attending', 'will attended', 'attends', 'was attending'],
          answer: 0,
          explanation: 'Pada waktu spesifik di masa depan (at 3 p.m.), gunakan Future Continuous: will be attending.'
        },
        {
          type: 'fill',
          prompt: 'At midnight tonight, most people ___ (sleep).',
          answers: ['will be sleeping', "'ll be sleeping"],
          hint: 'Gunakan will + be + V-ing.',
          explanation: 'Aksi yang akan sedang terjadi pada tengah malam nanti: will be sleeping.'
        },
        {
          type: 'fill',
          prompt: 'She ___ (not / drive) tomorrow morning because her car is at the garage.',
          answers: ["won't be driving", 'will not be driving'],
          hint: 'Negatif Future Continuous.',
          explanation: 'Bentuk negatif Future Continuous: will not be driving / won\'t be driving.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Future Continuous yang benar:',
          words: ['Will', 'you', 'be', 'staying', 'at', 'this', 'hotel', 'tomorrow?'],
          answer: 'Will you be staying at this hotel tomorrow?',
          explanation: 'Kalimat tanya Future Continuous: Will + S + be + V-ing + keterangan tempat & waktu.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['At 10 a.m. tomorrow,', 'the principal', 'will giving', 'a welcome speech.'],
          errorIndex: 2,
          correction: 'will be giving',
          explanation: 'Pola Future Continuous harus menyertakan "be" sebelum V-ing ("will be giving").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['When you arrive,', 'I', 'will be', 'cook pasta in the kitchen.'],
          errorIndex: 3,
          correction: 'cooking pasta in the kitchen.',
          explanation: 'Setelah "will be", kata kerja harus berbentuk V-ing ("cooking").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan waktu masa depan dengan aktivitas Future Continuous yang tepat:',
          pairs: [
            { left: 'At 6 a.m. tomorrow', right: 'the bakers will be baking fresh bread.' },
            { left: 'This time next year', right: 'she will be studying at university.' },
            { left: 'At 8 p.m. tonight', right: 'we will be watching the final match.' }
          ],
          explanation: 'Setiap penanda titik waktu spesifik di masa depan berpasangan dengan "will be + V-ing".'
        }
      ]
    },

    /* 11. FUTURE PERFECT */
    {
      id: 'tense-future-perfect',
      title: 'Future Perfect Tense',
      category: '16 Tenses (Future)',
      level: 'B1',
      summary: 'Menyatakan aksi yang akan SUDAH selesai sebelum batas waktu tertentu di masa depan.',
      explanation:
        'Future Perfect Tense melihat ke depan menuju suatu batas waktu (by tomorrow, by 2030, by the time you arrive) dan menyatakan bahwa suatu pekerjaan akan sudah tuntas sebelum waktu itu tiba.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + will + have + V3', example: 'I will have finished the book by Friday.' },
        { label: 'Negatif (-)', pattern: 'S + will not + have + V3', example: 'They won\'t have arrived by noon.' },
        { label: 'Tanya (?)', pattern: 'Will + S + have + V3?', example: 'Will you have completed the task by 5 p.m.?' }
      ],
      examples: [
        { en: 'By next month, she will have saved enough money for a laptop.', id: 'Menjelang bulan depan, dia akan sudah menabung cukup uang untuk laptop.' },
        { en: 'We will have cleaned the entire hall before the guests arrive.', id: 'Kami akan sudah membersihkan seluruh aula sebelum tamu datang.' },
        { en: 'By 2030, electric cars will have become much more common.', id: 'Pada tahun 2030, mobil listrik akan sudah menjadi jauh lebih umum.' }
      ],
      commonMistakes: [
        { wrong: 'By 6 p.m., she will has finished.', right: 'By 6 p.m., she will have finished.', note: 'Setelah "will", selalu gunakan "have", bukan "has", bahkan untuk subjek He/She/It.' },
        { wrong: 'I will have finish the project tomorrow.', right: 'I will have finished the project by tomorrow.', note: 'Gunakan V3 (finished) setelah "will have" dan penanda batas waktu "by".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'By the end of this year, Raka ___ all thirty grammar topics.',
          options: ['master', 'will master', 'will have mastered', 'has mastered'],
          answer: 2,
          explanation: 'Penanda batas waktu masa depan "By the end of this year" memakai Future Perfect: will have mastered.'
        },
        {
          type: 'mcq',
          prompt: 'Will the workers ___ the bridge by December?',
          options: ['have built', 'has built', 'have build', 'building'],
          answer: 0,
          explanation: 'Pola tanya Future Perfect: Will + S + have + V3 (built).'
        },
        {
          type: 'fill',
          prompt: 'By the time you wake up, I ___ (already / leave) for the airport.',
          answers: ['will have already left', 'will already have left', "'ll have already left"],
          hint: 'Gunakan will + have + already + V3 dari leave.',
          explanation: 'V3 dari "leave" adalah "left", sehingga menjadi "will have already left".'
        },
        {
          type: 'fill',
          prompt: 'She ___ (not / complete) the painting before the exhibition opens.',
          answers: ["won't have completed", 'will not have completed'],
          hint: 'Bentuk negatif Future Perfect.',
          explanation: 'Negatif Future Perfect memakai "will not have completed" atau "won\'t have completed".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Future Perfect yang benar:',
          words: ['They', 'will', 'have', 'graduated', 'by', 'next', 'July.'],
          answer: 'They will have graduated by next July.',
          explanation: 'Urutan: Subject + will + have + V3 (graduated) + batas waktu (by next July).'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['By 8 p.m.,', 'he', 'will has', 'written the whole report.'],
          errorIndex: 2,
          correction: 'will have',
          explanation: 'Setelah modal "will", kata bantu selalu berbentuk dasar "have", tidak pernah "has".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Before you return,', 'we', 'will have', 'eat all the cake.'],
          errorIndex: 3,
          correction: 'eaten all the cake.',
          explanation: 'Setelah "will have" wajib menggunakan V3 ("eaten"), bukan V1 ("eat").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan batas waktu masa depan dengan pencapaian Future Perfect:',
          pairs: [
            { left: 'By 9 a.m. tomorrow,', right: 'the parcel will have arrived.' },
            { left: 'By the end of the course,', right: 'you will have learned 500 new words.' },
            { left: 'Before sunset,', right: 'the hikers will have reached the summit.' }
          ],
          explanation: 'Keterangan "By..." atau "Before..." di masa depan berpasangan tepat dengan Future Perfect.'
        }
      ]
    },

    /* 12. FUTURE PERFECT CONTINUOUS */
    {
      id: 'tense-future-perfect-continuous',
      title: 'Future Perfect Continuous Tense',
      category: '16 Tenses (Future)',
      level: 'C1',
      summary: 'Menekankan total durasi suatu aktivitas hingga titik waktu tertentu di masa depan.',
      explanation:
        'Future Perfect Continuous Tense menyatakan berapa lama sebuah kegiatan akan sudah berlangsung terus-menerus pada saat suatu titik waktu di masa depan tiba. Biasanya menggabungkan "by + waktu depan" dan "for + durasi".',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + will + have + been + V-ing', example: 'By June, I will have been living here for five years.' },
        { label: 'Negatif (-)', pattern: 'S + will not + have + been + V-ing', example: 'He won\'t have been working long by then.' },
        { label: 'Tanya (?)', pattern: 'Will + S + have + been + V-ing?', example: 'How long will you have been studying by 10 p.m.?' }
      ],
      examples: [
        { en: 'By 5 o\'clock, we will have been waiting for three hours.', id: 'Pada jam 5 nanti, kami akan sudah menunggu selama tiga jam.' },
        { en: 'Next month, my aunt will have been teaching at that school for twenty years.', id: 'Bulan depan, bibi saya akan sudah mengajar di sekolah itu selama dua puluh tahun.' },
        { en: 'Will they have been traveling for a full day when they land?', id: 'Apakah mereka akan sudah bepergian seharian penuh saat mendarat?' }
      ],
      commonMistakes: [
        { wrong: 'By next year, she will have be working here for 10 years.', right: 'By next year, she will have been working here for 10 years.', note: 'Gunakan "been" (V3 dari be), bukan "be", setelah "will have".' },
        { wrong: 'By noon, I will have been drive for four hours.', right: 'By noon, I will have been driving for four hours.', note: 'Setelah "will have been" harus diikuti V-ing (driving).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'By next Friday, the researchers ___ this vaccine for two years.',
          options: ['will test', 'will have tested', 'will have been testing', 'have been testing'],
          answer: 2,
          explanation: 'Kombinasi batas waktu depan ("By next Friday") dan durasi berlangsung ("for two years") memakai Future Perfect Continuous.'
        },
        {
          type: 'mcq',
          prompt: 'At 11 p.m., she ___ nonstop for six hours.',
          options: ['will have been studying', 'will has been studying', 'will be studied', 'had been studying'],
          answer: 0,
          explanation: 'Menekankan durasi 6 jam nonstop hingga jam 11 malam: will have been studying.'
        },
        {
          type: 'fill',
          prompt: 'By 2028, my father ___ (work) at the hospital for twenty-five years.',
          answers: ['will have been working'],
          hint: 'Gunakan will + have + been + V-ing.',
          explanation: 'Pola Future Perfect Continuous: will have been working.'
        },
        {
          type: 'fill',
          prompt: 'By 8 o\'clock, the passengers ___ (wait) at the gate for two hours.',
          answers: ['will have been waiting', "'ll have been waiting"],
          hint: 'Gunakan will + have + been + V-ing.',
          explanation: 'Menyatakan durasi tunggu hingga jam 8: will have been waiting.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Future Perfect Continuous yang benar:',
          words: ['By', 'noon,', 'they', 'will', 'have', 'been', 'running', 'for', 'two', 'hours.'],
          answer: 'By noon, they will have been running for two hours.',
          explanation: 'Struktur: By noon, + S + will + have + been + V-ing + durasi.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['By next week,', 'I', 'will have be', 'learning coding for a year.'],
          errorIndex: 2,
          correction: 'will have been',
          explanation: 'Setelah "have", bentuk to be yang benar adalah "been", bukan "be".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['In October,', 'she', 'will has been', 'living in Tokyo for five years.'],
          errorIndex: 2,
          correction: 'will have been',
          explanation: 'Setelah "will", selalu gunakan "have", bukan "has".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan batas waktu dengan kalimat Future Perfect Continuous yang tepat:',
          pairs: [
            { left: 'By 9 p.m.,', right: 'the band will have been playing for three hours.' },
            { left: 'By the end of the month,', right: 'he will have been training for the marathon for 60 days.' },
            { left: 'When the flight lands,', right: 'we will have been flying for twelve hours.' }
          ],
          explanation: 'Semuanya menekankan akumulasi durasi hingga momen masa depan tercapai.'
        }
      ]
    },

    /* 13. SIMPLE PAST FUTURE */
    {
      id: 'tense-simple-past-future',
      title: 'Simple Past Future Tense',
      category: '16 Tenses (Past Future)',
      level: 'B1',
      summary: 'Menyatakan rencana masa depan dari sudut pandang masa lalu, janji lampau, dan pengandaian tipe 2.',
      explanation:
        'Simple Past Future Tense menggunakan "would + V1" atau "was/were going to + V1". Dipakai untuk menceritakan masa depan yang dilihat dari masa lalu (terutama dalam kalimat tidak langsung / reported speech) serta dalam kalimat pengandaian (Conditional Type 2).',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + would + V1 / S + was/were going to + V1', example: 'He said he would visit us soon.' },
        { label: 'Negatif (-)', pattern: 'S + would not (wouldn\'t) + V1', example: 'She promised she wouldn\'t be late.' },
        { label: 'Tanya (?)', pattern: 'Would + S + V1?', example: 'Would you help me if I asked?' }
      ],
      examples: [
        { en: 'I knew that you would succeed.', id: 'Saya tahu bahwa kamu akan berhasil.' },
        { en: 'We were going to have a picnic, but it rained.', id: 'Kami tadinya akan piknik, tetapi hujan turun.' },
        { en: 'If I had wings, I would fly around the world.', id: 'Seandainya saya punya sayap, saya akan terbang keliling dunia.' }
      ],
      commonMistakes: [
        { wrong: 'She told me she will come.', right: 'She told me she would come.', note: 'Karena induk kalimat lampau ("told"), "will" berubah menjadi "would".' },
        { wrong: 'He would bought a car if he were rich.', right: 'He would buy a car if he were rich.', note: 'Setelah "would" wajib menggunakan V1 dasar (buy).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Rani promised that she ___ return my book the next day.',
          options: ['will', 'would', 'is going to', 'can'],
          answer: 1,
          explanation: 'Induk kalimat berbentuk lampau ("promised"), sehingga rencana masa depan setelahnya memakai "would".'
        },
        {
          type: 'mcq',
          prompt: 'I ___ call you last night, but my phone ran out of battery.',
          options: ['am going to', 'was going to', 'will', 'have'],
          answer: 1,
          explanation: 'Rencana masa lalu yang batal terlaksana diungkapkan dengan "was/were going to".'
        },
        {
          type: 'fill',
          prompt: 'If I won the lottery, I ___ (build) a free library.',
          answers: ['would build', "'d build"],
          hint: 'Gunakan would + V1.',
          explanation: 'Conditional Type 2 memakai "would + V1": would build.'
        },
        {
          type: 'fill',
          prompt: 'He assured us that he ___ (not / give up) easily.',
          answers: ["wouldn't give up", 'would not give up'],
          hint: 'Negatif dari would + give up.',
          explanation: 'Bentuk negatif Simple Past Future: would not give up / wouldn\'t give up.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Simple Past Future yang benar:',
          words: ['She', 'said', 'she', 'would', 'join', 'our', 'club.'],
          answer: 'She said she would join our club.',
          explanation: 'Reported speech masa lalu: She said + she would + V1 (join) + object.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My uncle', 'said that', 'he', 'would visited us on Sunday.'],
          errorIndex: 3,
          correction: 'would visit us on Sunday.',
          explanation: 'Setelah modal "would", kata kerja harus V1 dasar ("visit"), bukan V2 ("visited").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['They', 'was going to', 'travel to Bali,', 'but the flight was canceled.'],
          errorIndex: 1,
          correction: 'were going to',
          explanation: 'Subjek "They" memakai to be lampau "were", bukan "was".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan konteks lampau dengan kelanjutan Simple Past Future yang tepat:',
          pairs: [
            { left: 'The teacher announced', right: 'that the test would begin at 8 a.m.' },
            { left: 'We were going to swim,', right: 'but the pool was closed.' },
            { left: 'If he knew the truth,', right: 'he would apologize immediately.' }
          ],
          explanation: 'Ketiganya menunjukkan fungsi Simple Past Future: ucapan tidak langsung, rencana batal, dan pengandaian.'
        }
      ]
    },

    /* 14. PAST FUTURE CONTINUOUS */
    {
      id: 'tense-past-future-continuous',
      title: 'Past Future Continuous Tense',
      category: '16 Tenses (Past Future)',
      level: 'C1',
      summary: 'Menyatakan aksi yang seharusnya sedang berlangsung pada waktu tertentu dilihat dari masa lalu.',
      explanation:
        'Past Future Continuous Tense menggunakan "would be + V-ing". Dipakai untuk menyatakan kejadian yang diprediksi atau direncanakan akan sedang berlangsung dari sudut pandang masa lalu, atau dalam pengandaian situasi yang sedang terjadi sekarang.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + would + be + V-ing', example: 'He said he would be waiting at the station.' },
        { label: 'Negatif (-)', pattern: 'S + would not + be + V-ing', example: 'I wouldn\'t be working now if I were on vacation.' },
        { label: 'Tanya (?)', pattern: 'Would + S + be + V-ing?', example: 'Would you be attending the conference if invited?' }
      ],
      examples: [
        { en: 'She told me she would be studying at the library at 4 p.m.', id: 'Dia bilang padaku bahwa dia akan sedang belajar di perpustakaan jam 4 sore.' },
        { en: 'If I weren\'t sick, I would be playing in the finals right now.', id: 'Kalau saya tidak sakit, saya akan sedang bermain di final sekarang.' },
        { en: 'They knew the storm would be hitting the coast by nightfall.', id: 'Mereka tahu badai akan sedang menerjang pantai saat malam tiba.' }
      ],
      commonMistakes: [
        { wrong: 'He said he would waiting for us.', right: 'He said he would be waiting for us.', note: 'Jangan lupa kata "be" antara "would" dan V-ing.' },
        { wrong: 'If I had a car, I would be drive right now.', right: 'If I had a car, I would be driving right now.', note: 'Gunakan V-ing (driving) setelah "would be".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Dina mentioned that she ___ for her flight at 6 p.m.',
          options: ['would board', 'would be boarding', 'will be boarding', 'was boarded'],
          answer: 1,
          explanation: 'Sudut pandang lampau ("mentioned") + aksi sedang berlangsung pada jam 6 memakai "would be boarding".'
        },
        {
          type: 'mcq',
          prompt: 'If we lived near the sea, we ___ every weekend.',
          options: ['would be surfing', 'will be surfing', 'would surfing', 'were surfing'],
          answer: 0,
          explanation: 'Pengandaian aksi berulang/berlangsung memakai "would be + V-ing": would be surfing.'
        },
        {
          type: 'fill',
          prompt: 'He promised that he ___ (wait) outside the gate when we finished.',
          answers: ['would be waiting'],
          hint: 'Gunakan would + be + V-ing.',
          explanation: 'Pola Past Future Continuous: would be waiting.'
        },
        {
          type: 'fill',
          prompt: 'If it were Sunday, I ___ (not / sit) in this office right now.',
          answers: ["wouldn't be sitting", 'would not be sitting'],
          hint: 'Negatif Past Future Continuous.',
          explanation: 'Bentuk negatif pengandaian saat ini: would not be sitting / wouldn\'t be sitting.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Future Continuous yang benar:',
          words: ['They', 'thought', 'it', 'would', 'be', 'raining', 'all', 'evening.'],
          answer: 'They thought it would be raining all evening.',
          explanation: 'Struktur: They thought + it + would + be + V-ing (raining) + all evening.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She said', 'that she', 'would working', 'from home on Monday.'],
          errorIndex: 2,
          correction: 'would be working',
          explanation: 'Past Future Continuous wajib menyertakan "be" sebelum V-ing ("would be working").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['If I were in Paris,', 'I', 'would be', 'eat croissants right now.'],
          errorIndex: 3,
          correction: 'eating croissants right now.',
          explanation: 'Setelah "would be", kata kerja harus berbentuk V-ing ("eating").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan klausa pembuka dengan Past Future Continuous yang sesuai:',
          pairs: [
            { left: 'The guide explained', right: 'that we would be hiking through pine forests.' },
            { left: 'If my leg weren\'t injured,', right: 'I would be running in the marathon today.' },
            { left: 'I assumed', right: 'you would be sleeping at midnight.' }
          ],
          explanation: 'Semua pasangan menunjukkan aksi yang sedang berlangsung dari perspektif lampau atau pengandaian.'
        }
      ]
    },

    /* 15. PAST FUTURE PERFECT */
    {
      id: 'tense-past-future-perfect',
      title: 'Past Future Perfect Tense',
      category: '16 Tenses (Past Future)',
      level: 'C1',
      summary: 'Menyatakan hal yang SEHARUSNYA sudah terjadi di masa lampau (Conditional Type 3).',
      explanation:
        'Past Future Perfect Tense (would have + V3) sangat penting untuk menyatakan penyesalan atau hasil hipotesis dari peristiwa masa lalu yang sebenarnya TIDAK terjadi (Conditional Type 3), serta reported speech dari Future Perfect.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + would + have + V3', example: 'If you had called me, I would have helped you.' },
        { label: 'Negatif (-)', pattern: 'S + would not + have + V3', example: 'We wouldn\'t have missed the bus if we had left earlier.' },
        { label: 'Tanya (?)', pattern: 'Would + S + have + V3?', example: 'Would she have accepted the job offer?' }
      ],
      examples: [
        { en: 'If he had studied harder, he would have passed the scholarship test.', id: 'Seandainya dia belajar lebih giat, dia pasti sudah lulus tes beasiswa.' },
        { en: 'I would have bought that jacket, but I didn\'t have enough cash.', id: 'Saya tadinya akan membeli jaket itu, tetapi uang tunai saya tidak cukup.' },
        { en: 'She said she would have finished the draft by Friday.', id: 'Dia berkata bahwa dia akan sudah menyelesaikan draf itu pada hari Jumat.' }
      ],
      commonMistakes: [
        { wrong: 'If I had known, I would told you.', right: 'If I had known, I would have told you.', note: 'Conditional Type 3 memerlukan "would have + V3", bukan "would + V2".' },
        { wrong: 'He would has won if he hadn\'t fallen.', right: 'He would have won if he hadn\'t fallen.', note: 'Setelah "would", selalu gunakan "have", bukan "has".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'If they had left ten minutes earlier, they ___ the train.',
          options: ['would catch', 'would have caught', 'will have caught', 'caught'],
          answer: 1,
          explanation: 'Conditional Type 3 (If + Past Perfect) berpasangan dengan "would have + V3": would have caught.'
        },
        {
          type: 'mcq',
          prompt: 'Without your advice, I ___ a huge mistake.',
          options: ['would make', 'would have made', 'will make', 'had made'],
          answer: 1,
          explanation: 'Fakta masa lalu yang berlawanan (berkat nasihatmu saya tidak salah) memakai "would have made".'
        },
        {
          type: 'fill',
          prompt: 'If she had seen the warning sign, she ___ (not / enter) the cave.',
          answers: ["wouldn't have entered", 'would not have entered'],
          hint: 'Negatif Past Future Perfect: would not + have + V3.',
          explanation: 'Hasil pengandaian negatif masa lampau: would not have entered.'
        },
        {
          type: 'fill',
          prompt: 'I ___ (bring) an umbrella if I had checked the forecast.',
          answers: ['would have brought', "'d have brought"],
          hint: 'Gunakan would + have + V3 dari bring.',
          explanation: 'V3 dari "bring" adalah "brought", menjadi "would have brought".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Future Perfect yang benar:',
          words: ['We', 'would', 'have', 'won', 'with', 'more', 'practice.'],
          answer: 'We would have won with more practice.',
          explanation: 'Pola: Subject + would + have + V3 (won) + keterangan syarat.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['If you had asked,', 'he', 'would has', 'lent you his notes.'],
          errorIndex: 2,
          correction: 'would have',
          explanation: 'Setelah modal "would", wajib memakai "have", tidak pernah "has".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I', 'would have', 'wrote', 'back sooner if I had seen your email.'],
          errorIndex: 2,
          correction: 'written',
          explanation: 'Setelah "would have", gunakan V3 ("written"), bukan V2 ("wrote").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan syarat lampau (If-clause) dengan akibat Past Future Perfect-nya:',
          pairs: [
            { left: 'If I had set my alarm,', right: 'I would have woken up on time.' },
            { left: 'If we had saved the file,', right: 'we wouldn\'t have lost our work.' },
            { left: 'If she had practiced speaking,', right: 'she would have felt more confident.' }
          ],
          explanation: 'Seluruh pasangan mengikuti rumus Conditional Type 3: If + had + V3, S + would have + V3.'
        }
      ]
    },

    /* 16. PAST FUTURE PERFECT CONTINUOUS */
    {
      id: 'tense-past-future-perfect-continuous',
      title: 'Past Future Perfect Continuous Tense',
      category: '16 Tenses (Past Future)',
      level: 'C1',
      summary: 'Menyatakan durasi aktivitas yang seharusnya sudah berlangsung pada titik waktu lampau.',
      explanation:
        'Past Future Perfect Continuous Tense (would have been + V-ing) dipakai untuk membayangkan berapa lama suatu kegiatan akan sudah terus berlangsung di masa lampau seandainya kondisi tertentu berbeda, atau dalam reported speech dari Future Perfect Continuous.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + would + have + been + V-ing', example: 'By last May, I would have been living in Solo for five years if I hadn\'t moved.' },
        { label: 'Negatif (-)', pattern: 'S + would not + have + been + V-ing', example: 'He wouldn\'t have been waiting so long if the bus had been on time.' },
        { label: 'Tanya (?)', pattern: 'Would + S + have + been + V-ing?', example: 'Would you have been working there for ten years by 2025?' }
      ],
      examples: [
        { en: 'She said that by July she would have been working at the bank for six years.', id: 'Dia berkata bahwa pada bulan Juli dia akan sudah bekerja di bank selama enam tahun.' },
        { en: 'If the power hadn\'t gone out, we would have been streaming the match for two hours.', id: 'Andai listrik tidak padam, kami akan sudah menonton siaran pertandingan selama dua jam.' },
        { en: 'Had he not resigned, he would have been leading the team for a decade.', id: 'Andai ia tidak mengundurkan diri, ia akan sudah memimpin tim itu selama satu dekade.' }
      ],
      commonMistakes: [
        { wrong: 'She said she would have be studying for three hours.', right: 'She said she would have been studying for three hours.', note: 'Setelah "would have" wajib memakai "been", bukan "be".' },
        { wrong: 'They would have been wait for hours if we hadn\'t called.', right: 'They would have been waiting for hours if we hadn\'t called.', note: 'Setelah "would have been" gunakan V-ing (waiting).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'If I hadn\'t changed jobs, I ___ at that company for ten years by last month.',
          options: ['would work', 'would have been working', 'will have been working', 'had been working'],
          answer: 1,
          explanation: 'Pengandaian durasi di masa lampau ("for ten years by last month") memakai "would have been working".'
        },
        {
          type: 'mcq',
          prompt: 'He mentioned that by 8 p.m. he ___ nonstop for five hours.',
          options: ['would have been driving', 'would has been driving', 'would be driven', 'will have been driving'],
          answer: 0,
          explanation: 'Reported speech masa lalu dari Future Perfect Continuous berubah menjadi "would have been driving".'
        },
        {
          type: 'fill',
          prompt: 'If the rain hadn\'t stopped us, we ___ (play) tennis for two hours by 5 p.m.',
          answers: ['would have been playing'],
          hint: 'Gunakan would + have + been + V-ing.',
          explanation: 'Pola Past Future Perfect Continuous: would have been playing.'
        },
        {
          type: 'fill',
          prompt: 'She ___ (not / wait) in the cold if you had texted her earlier.',
          answers: ["wouldn't have been waiting", 'would not have been waiting'],
          hint: 'Negatif Past Future Perfect Continuous.',
          explanation: 'Negatif: would not have been waiting / wouldn\'t have been waiting.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Future Perfect Continuous yang tepat:',
          words: ['He', 'would', 'have', 'been', 'teaching', 'for', 'a', 'decade.'],
          answer: 'He would have been teaching for a decade.',
          explanation: 'Urutan: Subject + would + have + been + V-ing (teaching) + durasi.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['By last June,', 'they', 'would have be', 'building the road for two years.'],
          errorIndex: 2,
          correction: 'would have been',
          explanation: 'Bentuk V3 dari "be" setelah "have" adalah "been", bukan "be".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She said', 'she would have been', 'study', 'for six hours by midnight.'],
          errorIndex: 2,
          correction: 'studying',
          explanation: 'Setelah "would have been" harus menggunakan V-ing ("studying").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kondisi hipotesis dengan durasi Past Future Perfect Continuous:',
          pairs: [
            { left: 'If the flight hadn\'t been canceled,', right: 'we would have been flying over Japan by noon.' },
            { left: 'If she hadn\'t moved abroad,', right: 'she would have been living in Malang for 15 years.' },
            { left: 'He explained that by Friday,', right: 'his team would have been coding for 40 hours.' }
          ],
          explanation: 'Ketiganya menekankan durasi aktivitas dalam sudut pandang masa lalu atau pengandaian lampau.'
        }
      ]
    }
  ];

  window.AppData.grammar = window.AppData.grammar.concat(TOPICS);
})();
