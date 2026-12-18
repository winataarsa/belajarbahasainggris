/* ==========================================================================
   js/data/grammar-tenses-1.js — 8 Tenses Pertama (4 Present + 4 Past)
   Masing-masing topik berisi materi lengkap dan 8 soal beragam (5 tipe latihan)
   ========================================================================== */

(function () {
  'use strict';

  const TOPICS = [
    /* 1. SIMPLE PRESENT */
    {
      id: 'tense-simple-present',
      title: 'Simple Present Tense',
      category: '16 Tenses (Present)',
      level: 'A1',
      summary: 'Menyatakan kebiasaan sehari-hari, fakta umum, dan jadwal tetap.',
      explanation:
        'Simple Present Tense digunakan untuk menyatakan kebiasaan berulang (routines), kebenaran umum/fakta ilmiah, perasaan tetap, dan jadwal resmi. Untuk subjek orang ketiga tunggal (He, She, It), kata kerja bentuk pertama (V1) ditambahkan akhiran -s atau -es.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + V1 (+ s/es untuk He/She/It) + O', example: 'She reads a book every night.' },
        { label: 'Negatif (-)', pattern: 'S + do/does + not + V1 + O', example: 'He does not like spicy food.' },
        { label: 'Tanya (?)', pattern: 'Do/Does + S + V1 + O?', example: 'Do you walk to school?' }
      ],
      examples: [
        { en: 'The sun rises in the east.', id: 'Matahari terbit di sebelah timur.' },
        { en: 'My father drinks coffee every morning.', id: 'Ayah saya minum kopi setiap pagi.' },
        { en: 'We do not have class on Sundays.', id: 'Kami tidak ada kelas pada hari Minggu.' }
      ],
      commonMistakes: [
        { wrong: 'She go to school by bus.', right: 'She goes to school by bus.', note: 'Subjek She (tunggal) memerlukan akhiran -es pada kata kerja go.' },
        { wrong: 'Does he plays football?', right: 'Does he play football?', note: 'Setelah kata bantu does, kata kerja kembali ke bentuk dasar (V1) tanpa -s.' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'My sister ___ to music every afternoon.',
          options: ['listen', 'listens', 'listening', 'listened'],
          answer: 1,
          explanation: 'Subjek "My sister" (She) memerlukan tambahan -s pada kata kerja bentuk pertama: listens.'
        },
        {
          type: 'mcq',
          prompt: 'Water ___ at 100 degrees Celsius.',
          options: ['boil', 'boiling', 'boils', 'boiled'],
          answer: 2,
          explanation: 'Fakta ilmiah menggunakan Simple Present. "Water" dianggap tunggal (It), sehingga memakai "boils".'
        },
        {
          type: 'fill',
          prompt: 'They ___ (not / eat) meat because they are vegetarians.',
          answers: ["don't eat", 'do not eat'],
          hint: 'Gunakan kata bantu negatif untuk subjek They + V1.',
          explanation: 'Subjek "They" memakai kata bantu "do not" atau "don\'t" diikuti V1 "eat".'
        },
        {
          type: 'fill',
          prompt: '___ your brother speak Japanese fluently?',
          answers: ['does'],
          hint: 'Kata bantu tanya untuk "your brother" (He).',
          explanation: 'Untuk kalimat tanya dengan subjek tunggal "your brother", gunakan "Does".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Simple Present yang benar:',
          words: ['always', 'brushing', 'He', 'his', 'teeth', 'brushes', 'morning.'].filter((w) => w !== 'brushing'),
          answer: 'He always brushes his teeth morning.'.replace('morning.', 'every morning.'),
          explanation: 'Kata keterangan frekuensi "always" diletakkan sebelum kata kerja utama "brushes".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Rina', 'do not', 'watch', 'television on weekdays.'],
          errorIndex: 1,
          correction: 'does not',
          explanation: 'Subjek "Rina" adalah orang ketiga tunggal (She), sehingga harus menggunakan "does not", bukan "do not".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Does', 'your mother', 'cooks', 'fried rice every Sunday?'],
          errorIndex: 2,
          correction: 'cook',
          explanation: 'Setelah kata bantu "Does", kata kerja kembali ke bentuk dasar tanpa -s ("cook").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan subjek di kiri dengan predikat Simple Present yang benar di kanan:',
          pairs: [
            { left: 'The train', right: 'leaves at 7 a.m.' },
            { left: 'Cats and dogs', right: 'need fresh water.' },
            { left: 'He', right: 'studies math every night.' }
          ],
          explanation: 'Subjek tunggal (The train, He) memakai V1+s/es, sedangkan subjek jamak (Cats and dogs) memakai V1 dasar.'
        }
      ]
    },

    /* 2. PRESENT CONTINUOUS */
    {
      id: 'tense-present-continuous',
      title: 'Present Continuous Tense',
      category: '16 Tenses (Present)',
      level: 'A1',
      summary: 'Menyatakan kejadian yang sedang berlangsung saat ini atau rencana dekat.',
      explanation:
        'Present Continuous Tense dipakai untuk aksi yang sedang terjadi tepat saat kita berbicara (now, at the moment), situasi sementara, atau rencana pasti di masa dekat. Gunakan to be (am/is/are) diikuti kata kerja berakhiran -ing (V-ing).',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + am/is/are + V-ing + O', example: 'I am reading a novel right now.' },
        { label: 'Negatif (-)', pattern: 'S + am/is/are + not + V-ing + O', example: 'They are not playing outside.' },
        { label: 'Tanya (?)', pattern: 'Am/Is/Are + S + V-ing + O?', example: 'Is she cooking dinner?' }
      ],
      examples: [
        { en: 'Look! The children are flying kites in the field.', id: 'Lihat! Anak-anak sedang bermain layang-layang di lapangan.' },
        { en: 'I am staying at my aunt\'s house this week.', id: 'Saya sedang menginap di rumah bibi minggu ini.' },
        { en: 'Are you listening to me?', id: 'Apakah kamu sedang mendengarkan saya?' }
      ],
      commonMistakes: [
        { wrong: 'She reading a book now.', right: 'She is reading a book now.', note: 'Jangan lupa menyertakan to be (am/is/are) sebelum V-ing.' },
        { wrong: 'I am knowing the answer.', right: 'I know the answer.', note: 'Stative verbs seperti know, believe, love umumnya tidak dipakai dalam bentuk continuous.' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Please be quiet! The baby ___ right now.',
          options: ['sleeps', 'is sleeping', 'slept', 'are sleeping'],
          answer: 1,
          explanation: 'Keterangan "right now" dan seruan "Please be quiet!" menunjukkan aksi sedang berlangsung: is sleeping.'
        },
        {
          type: 'mcq',
          prompt: 'Why ___ they running so fast?',
          options: ['do', 'is', 'are', 'am'],
          answer: 2,
          explanation: 'Subjek "they" diikuti V-ing "running" membutuhkan to be "are".'
        },
        {
          type: 'fill',
          prompt: 'We ___ (prepare) for our English presentation at the moment.',
          answers: ['are preparing', "'re preparing"],
          hint: 'To be untuk We + prepare + -ing (hilangkan huruf e).',
          explanation: 'Untuk subjek "We", gunakan "are preparing". Huruf "e" di akhir "prepare" dihilangkan sebelum menambah -ing.'
        },
        {
          type: 'fill',
          prompt: 'I ___ (not / watch) TV right now; I am doing my homework.',
          answers: ['am not watching', "'m not watching"],
          hint: 'Gunakan am not + V-ing.',
          explanation: 'Subjek "I" dalam bentuk negatif Present Continuous menjadi "am not watching".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Present Continuous yang tepat:',
          words: ['The', 'students', 'are', 'writing', 'an', 'essay', 'now.'],
          answer: 'The students are writing an essay now.',
          explanation: 'Pola kalimat: Subject (The students) + to be (are) + V-ing (writing) + Object (an essay) + time (now).'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My parents', 'is', 'drinking tea', 'in the living room.'],
          errorIndex: 1,
          correction: 'are',
          explanation: '"My parents" adalah subjek jamak (They), sehingga harus memakai "are", bukan "is".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Listen!', 'Someone', 'knocking', 'on the front door.'],
          errorIndex: 2,
          correction: 'is knocking',
          explanation: 'Present Continuous wajib memiliki to be ("is") sebelum "knocking".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan subjek di kiri dengan bentuk Present Continuous yang benar:',
          pairs: [
            { left: 'I', right: 'am learning English today.' },
            { left: 'The chef', right: 'is slicing fresh tomatoes.' },
            { left: 'You and Budi', right: 'are working on the same project.' }
          ],
          explanation: 'I + am, subjek tunggal + is, subjek jamak (You and Budi) + are.'
        }
      ]
    },

    /* 3. PRESENT PERFECT */
    {
      id: 'tense-present-perfect',
      title: 'Present Perfect Tense',
      category: '16 Tenses (Present)',
      level: 'B1',
      summary: 'Menyatakan pengalaman hidup atau kejadian lampau yang masih berdampak hingga sekarang.',
      explanation:
        'Present Perfect Tense menghubungkan masa lalu dengan masa kini. Dipakai untuk pengalaman tanpa waktu spesifik (ever, never), tindakan yang baru selesai (just, already, yet), atau keadaan yang dimulai di masa lalu dan masih berlanjut (for, since).',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + have/has + V3 + O', example: 'I have visited Bali twice.' },
        { label: 'Negatif (-)', pattern: 'S + have/has + not + V3 + O', example: 'She has not finished her report yet.' },
        { label: 'Tanya (?)', pattern: 'Have/Has + S + V3 + O?', example: 'Have you ever tried sushi?' }
      ],
      examples: [
        { en: 'We have lived in Bandung since 2018.', id: 'Kami sudah tinggal di Bandung sejak tahun 2018.' },
        { en: 'He has already cleaned his bedroom.', id: 'Dia sudah membersihkan kamarnya.' },
        { en: 'Have they arrived at the station yet?', id: 'Apakah mereka sudah tiba di stasiun?' }
      ],
      commonMistakes: [
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', note: 'Jangan memakai Present Perfect jika ada keterangan waktu lampau spesifik seperti yesterday atau last year.' },
        { wrong: 'She has went to the library.', right: 'She has gone to the library.', note: 'Setelah has/have wajib memakai V3 (gone), bukan V2 (went).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Nadia ___ in this school for three years.',
          options: ['study', 'studied', 'has studied', 'have studied'],
          answer: 2,
          explanation: 'Keterangan "for three years" (masih berlanjut) dengan subjek tunggal "Nadia" memakai "has studied".'
        },
        {
          type: 'mcq',
          prompt: 'Have you ___ eaten durian before?',
          options: ['ever', 'yesterday', 'ago', 'last week'],
          answer: 0,
          explanation: '"Ever" lazim digunakan dalam kalimat tanya Present Perfect untuk menanyakan pengalaman hidup.'
        },
        {
          type: 'fill',
          prompt: 'They ___ (already / finish) their science assignment.',
          answers: ['have already finished', "'ve already finished"],
          hint: 'Subjek They + have + already + V3.',
          explanation: 'Pola Present Perfect: have + already + V3 (finished).'
        },
        {
          type: 'fill',
          prompt: 'My uncle has worked as a pilot ___ 2015.',
          answers: ['since'],
          hint: 'Pilih antara "for" atau "since" untuk titik awal waktu.',
          explanation: '"Since" digunakan sebelum titik awal waktu (2015), sedangkan "for" untuk durasi.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Present Perfect yang benar:',
          words: ['She', 'has', 'never', 'seen', 'snow', 'before.'],
          answer: 'She has never seen snow before.',
          explanation: '"Never" diletakkan di antara "has" dan kata kerja bentuk ketiga "seen".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I', 'have', 'wrote', 'three emails this morning.'],
          errorIndex: 2,
          correction: 'written',
          explanation: 'Bentuk V3 dari "write" adalah "written", bukan "wrote" (V2).'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['We', 'have visited', 'Yogyakarta', 'last holiday.'],
          errorIndex: 1,
          correction: 'visited',
          explanation: 'Karena ada waktu spesifik lampau ("last holiday"), gunakan Simple Past ("visited"), bukan Present Perfect.'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata keterangan waktu dengan kalimat Present Perfect yang sesuai:',
          pairs: [
            { left: 'since Monday', right: 'It has rained non-stop ___.' },
            { left: 'for five years', right: 'She has known Dika ___.' },
            { left: 'yet', right: 'Have you read the book ___?' }
          ],
          explanation: 'Since + titik waktu (Monday), for + durasi (five years), yet di akhir kalimat tanya/negatif.'
        }
      ]
    },

    /* 4. PRESENT PERFECT CONTINUOUS */
    {
      id: 'tense-present-perfect-continuous',
      title: 'Present Perfect Continuous Tense',
      category: '16 Tenses (Present)',
      level: 'B1',
      summary: 'Menekankan durasi kegiatan yang dimulai di masa lalu dan masih berlangsung sampai sekarang.',
      explanation:
        'Present Perfect Continuous Tense menekankan proses dan lamanya waktu suatu aktivitas yang dimulai di masa lalu dan masih terus berlangsung hingga kini (atau baru saja berhenti dengan bukti nyata di masa kini).',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + have/has + been + V-ing', example: 'I have been waiting for an hour.' },
        { label: 'Negatif (-)', pattern: 'S + have/has + not + been + V-ing', example: 'He has not been sleeping well lately.' },
        { label: 'Tanya (?)', pattern: 'Have/Has + S + been + V-ing?', example: 'How long have you been studying English?' }
      ],
      examples: [
        { en: 'Your hands are dirty. Have you been gardening?', id: 'Tanganmu kotor. Apakah kamu habis berkebun?' },
        { en: 'She has been practicing the piano since 4 p.m.', id: 'Dia sudah berlatih piano sejak jam 4 sore.' },
        { en: 'It has been raining all morning.', id: 'Hujan sudah turun sepanjang pagi ini.' }
      ],
      commonMistakes: [
        { wrong: 'I am waiting here since 9 a.m.', right: 'I have been waiting here since 9 a.m.', note: 'Jika menyatakan durasi dari masa lalu hingga sekarang (since/for), gunakan Present Perfect Continuous.' },
        { wrong: 'She has been study for two hours.', right: 'She has been studying for two hours.', note: 'Setelah "has been" harus diikuti V-ing (studying).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'How long ___ you been learning to play the guitar?',
          options: ['do', 'are', 'have', 'has'],
          answer: 2,
          explanation: 'Subjek "you" menggunakan "have" dalam pola Present Perfect Continuous (have + S + been + V-ing).'
        },
        {
          type: 'mcq',
          prompt: 'Budi looks exhausted because he ___ basketball for two hours.',
          options: ['plays', 'has been playing', 'is playing', 'played'],
          answer: 1,
          explanation: 'Ada hasil nyata saat ini ("looks exhausted") dan durasi ("for two hours"), cocok memakai "has been playing".'
        },
        {
          type: 'fill',
          prompt: 'The team ___ (train) hard all week for the tournament.',
          answers: ['has been training', 'have been training'],
          hint: 'Gunakan has/have + been + V-ing.',
          explanation: '"The team" (sebagai satu kesatuan) memakai "has been training".'
        },
        {
          type: 'fill',
          prompt: 'She ___ (not / feel) well since Monday.',
          answers: ["hasn't been feeling", 'has not been feeling'],
          hint: 'Bentuk negatif untuk subjek She.',
          explanation: 'Bentuk negatif Present Perfect Continuous: has not been feeling / hasn\'t been feeling.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Present Perfect Continuous yang benar:',
          words: ['They', 'have', 'been', 'working', 'here', 'for', 'six', 'months.'],
          answer: 'They have been working here for six months.',
          explanation: 'Urutan pola: Subject + have + been + V-ing + tempat + durasi waktu.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['He', 'have been', 'reading', 'that novel all day.'],
          errorIndex: 1,
          correction: 'has been',
          explanation: 'Subjek "He" harus memakai "has been", bukan "have been".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I', 'am living', 'in Jakarta', 'since 2020.'],
          errorIndex: 1,
          correction: 'have been living',
          explanation: 'Karena ada "since 2020", gunakan Present Perfect Continuous ("have been living"), bukan Present Continuous.'
        },
        {
          type: 'match',
          prompt: 'Cocokkan situasi saat ini dengan penyebab Present Perfect Continuous-nya:',
          pairs: [
            { left: 'The streets are wet.', right: 'It has been raining heavily.' },
            { left: 'Her eyes are red.', right: 'She has been chopping onions.' },
            { left: 'He is out of breath.', right: 'He has been jogging in the park.' }
          ],
          explanation: 'Present Perfect Continuous menjelaskan aktivitas yang baru berlangsung dengan bukti yang terlihat sekarang.'
        }
      ]
    },

    /* 5. SIMPLE PAST */
    {
      id: 'tense-simple-past',
      title: 'Simple Past Tense',
      category: '16 Tenses (Past)',
      level: 'A1',
      summary: 'Menyatakan kejadian yang dimulai dan selesai sepenuhnya di masa lampau.',
      explanation:
        'Simple Past Tense dipakai untuk menceritakan peristiwa yang sudah selesai di masa lalu dengan waktu jelas (yesterday, last night, two days ago, in 2021). Kalimat positif memakai kata kerja bentuk kedua (V2), sedangkan kalimat negatif dan tanya memakai "did" + V1.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + V2 (atau was/were)', example: 'We visited the museum yesterday.' },
        { label: 'Negatif (-)', pattern: 'S + did not + V1', example: 'She did not go to the party.' },
        { label: 'Tanya (?)', pattern: 'Did + S + V1?', example: 'Did you enjoy the movie?' }
      ],
      examples: [
        { en: 'I bought a new dictionary last week.', id: 'Saya membeli kamus baru minggu lalu.' },
        { en: 'They were very happy after winning the match.', id: 'Mereka sangat senang setelah memenangkan pertandingan.' },
        { en: 'Did he call you last night?', id: 'Apakah dia meneleponmu tadi malam?' }
      ],
      commonMistakes: [
        { wrong: 'Did you went to school yesterday?', right: 'Did you go to school yesterday?', note: 'Setelah kata bantu "Did", kata kerja kembali ke V1 (go), bukan V2 (went).' },
        { wrong: 'She didn\'t saw the message.', right: 'She didn\'t see the message.', note: 'Setelah "didn\'t", gunakan kata kerja bentuk pertama (see).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'My family ___ to Surabaya two days ago.',
          options: ['go', 'goes', 'went', 'gone'],
          answer: 2,
          explanation: 'Keterangan "two days ago" menandakan Simple Past. Bentuk V2 dari "go" adalah "went".'
        },
        {
          type: 'mcq',
          prompt: 'Where ___ you born?',
          options: ['was', 'were', 'did', 'are'],
          answer: 1,
          explanation: 'Kalimat nominal pasif masa lalu dengan subjek "you" memakai to be lampau "were".'
        },
        {
          type: 'fill',
          prompt: 'She ___ (not / attend) the meeting yesterday.',
          answers: ["didn't attend", 'did not attend'],
          hint: 'Gunakan did not + V1.',
          explanation: 'Bentuk negatif Simple Past memakai "did not attend" atau "didn\'t attend".'
        },
        {
          type: 'fill',
          prompt: 'I ___ (write) a letter to my grandmother last Sunday.',
          answers: ['wrote'],
          hint: 'Bentuk V2 dari write.',
          explanation: '"Write" adalah kata kerja tidak beraturan (irregular verb), bentuk V2-nya adalah "wrote".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat tanya Simple Past yang tepat:',
          words: ['Did', 'they', 'finish', 'their', 'homework', 'last', 'night?'],
          answer: 'Did they finish their homework last night?',
          explanation: 'Kalimat tanya Simple Past diawali "Did" + subjek + V1 (finish) + objek + keterangan waktu.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['He', 'did not', 'ate', 'breakfast this morning.'],
          errorIndex: 2,
          correction: 'eat',
          explanation: 'Setelah "did not", kata kerja harus berbentuk V1 ("eat"), bukan V2 ("ate").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['The movie', 'were', 'very exciting', 'yesterday.'],
          errorIndex: 1,
          correction: 'was',
          explanation: '"The movie" adalah subjek tunggal (It), sehingga to be lampau yang benar adalah "was".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata kerja V1 di kiri dengan bentuk lampau (V2) yang benar di kanan:',
          pairs: [
            { left: 'bring', right: 'brought' },
            { left: 'teach', right: 'taught' },
            { left: 'catch', right: 'caught' }
          ],
          explanation: 'Ketiganya merupakan irregular verbs: bring-brought, teach-taught, catch-caught.'
        }
      ]
    },

    /* 6. PAST CONTINUOUS */
    {
      id: 'tense-past-continuous',
      title: 'Past Continuous Tense',
      category: '16 Tenses (Past)',
      level: 'B1',
      summary: 'Menyatakan aksi yang sedang berlangsung pada waktu tertentu di masa lampau.',
      explanation:
        'Past Continuous Tense menggambarkan kegiatan yang sedang terjadi di masa lampau, terutama saat disela oleh kejadian lain (Simple Past dengan "when") atau dua kejadian berlangsung bersamaan (dengan "while").',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + was/were + V-ing', example: 'I was studying when the lights went out.' },
        { label: 'Negatif (-)', pattern: 'S + was/were + not + V-ing', example: 'They were not watching TV at 8 p.m.' },
        { label: 'Tanya (?)', pattern: 'Was/Were + S + V-ing?', example: 'What were you doing at 7 last night?' }
      ],
      examples: [
        { en: 'While my mother was cooking, my father was washing the car.', id: 'Sementara ibu sedang memasak, ayah sedang mencuci mobil.' },
        { en: 'It was raining heavily when we left school.', id: 'Hujan sedang turun deras ketika kami pulang sekolah.' },
        { en: 'Was she sleeping when you called?', id: 'Apakah dia sedang tidur saat kamu menelepon?' }
      ],
      commonMistakes: [
        { wrong: 'They was playing chess at 5 p.m.', right: 'They were playing chess at 5 p.m.', note: 'Subjek jamak "They" memakai "were", bukan "was".' },
        { wrong: 'I was walk to school when I saw him.', right: 'I was walking to school when I saw him.', note: 'Past Continuous memerlukan V-ing (walking) setelah was/were.' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'I ___ dinner when my friend knocked on the door.',
          options: ['cook', 'cooked', 'was cooking', 'were cooking'],
          answer: 2,
          explanation: 'Aksi yang sedang berlangsung saat disela aksi Simple Past ("knocked") memakai Past Continuous: was cooking.'
        },
        {
          type: 'mcq',
          prompt: 'At 9 o\'clock last night, the students ___ for their exam.',
          options: ['are studying', 'were studying', 'was studying', 'studied'],
          answer: 1,
          explanation: 'Waktu spesifik di masa lalu ("At 9 o\'clock last night") dengan subjek jamak memakai "were studying".'
        },
        {
          type: 'fill',
          prompt: 'While Rani ___ (read) a magazine, her brother was playing chess.',
          answers: ['was reading'],
          hint: 'Subjek tunggal Rani + was + V-ing.',
          explanation: 'Dua aktivitas bersamaan di masa lalu memakai Past Continuous: was reading.'
        },
        {
          type: 'fill',
          prompt: 'We ___ (not / listen) carefully when the teacher explained the rule.',
          answers: ["weren't listening", 'were not listening'],
          hint: 'Negatif Past Continuous untuk We.',
          explanation: 'Bentuk negatif untuk "We" adalah "were not listening" atau "weren\'t listening".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Continuous yang benar:',
          words: ['What', 'were', 'you', 'doing', 'at', 'ten', 'yesterday?'],
          answer: 'What were you doing at ten yesterday?',
          explanation: 'Kalimat tanya WH-question: What + were + you + doing + keterangan waktu.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['When I arrived,', 'the children', 'was', 'drawing pictures.'],
          errorIndex: 2,
          correction: 'were',
          explanation: '"The children" adalah kata benda jamak, sehingga harus memakai "were".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She', 'was', 'drove', 'home when it started to snow.'],
          errorIndex: 2,
          correction: 'driving',
          explanation: 'Setelah "was", kata kerja harus berbentuk V-ing ("driving"), bukan V2 ("drove").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan klausa Past Continuous dengan peristiwa penyela yang logis:',
          pairs: [
            { left: 'I was crossing the street', right: 'when I dropped my keys.' },
            { left: 'They were having a picnic', right: 'when the rain suddenly began.' },
            { left: 'She was typing an essay', right: 'when her laptop battery died.' }
          ],
          explanation: 'Aksi berdurasi memakai Past Continuous dan aksi singkat penyela memakai Simple Past setelah "when".'
        }
      ]
    },

    /* 7. PAST PERFECT */
    {
      id: 'tense-past-perfect',
      title: 'Past Perfect Tense',
      category: '16 Tenses (Past)',
      level: 'B1',
      summary: 'Menyatakan kejadian yang sudah selesai sebelum kejadian lain di masa lampau.',
      explanation:
        'Past Perfect Tense menunjukkan urutan waktu di masa lalu: peristiwa yang terjadi LEBIH DULU memakai Past Perfect (had + V3), sedangkan peristiwa yang terjadi BELAKANGAN memakai Simple Past (V2). Sering disertai "before", "after", "by the time", atau "already".',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + had + V3', example: 'The train had left before we arrived.' },
        { label: 'Negatif (-)', pattern: 'S + had not + V3', example: 'She had not seen the ocean before 2022.' },
        { label: 'Tanya (?)', pattern: 'Had + S + V3?', example: 'Had they eaten before the show started?' }
      ],
      examples: [
        { en: 'By the time we got to the cinema, the movie had already started.', id: 'Saat kami tiba di bioskop, filmnya sudah mulai.' },
        { en: 'After he had finished his homework, he went to bed.', id: 'Setelah selesai mengerjakan PR, dia pergi tidur.' },
        { en: 'I realized that I had forgotten my wallet at home.', id: 'Saya sadar bahwa saya sudah melupakan dompet di rumah.' }
      ],
      commonMistakes: [
        { wrong: 'Before I went out, I have locked the door.', right: 'Before I went out, I had locked the door.', note: 'Untuk kejadian sebelum masa lampau, pakai "had" (Past Perfect), bukan "have".' },
        { wrong: 'She had ate lunch before the guest came.', right: 'She had eaten lunch before the guest came.', note: 'Gunakan V3 (eaten), bukan V2 (ate), setelah "had".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'When we reached the airport, the plane ___ already ___.',
          options: ['has / taken off', 'had / taken off', 'was / taking off', 'did / take off'],
          answer: 1,
          explanation: 'Pesawat lepas landas lebih dulu sebelum kami tiba ("reached"), sehingga memakai "had taken off".'
        },
        {
          type: 'mcq',
          prompt: 'She felt nervous because she ___ never ___ on stage before.',
          options: ['had / sung', 'has / sung', 'had / sang', 'was / singing'],
          answer: 0,
          explanation: 'Bentuk Past Perfect memakai "had" + V3 dari "sing" yaitu "sung".'
        },
        {
          type: 'fill',
          prompt: 'After they ___ (clean) the classroom, they went home.',
          answers: ['had cleaned'],
          hint: 'Gunakan had + V3 dari clean.',
          explanation: 'Aksi membersihkan kelas selesai lebih dulu sebelum pulang: had cleaned.'
        },
        {
          type: 'fill',
          prompt: 'By the time the teacher entered, the students ___ (not / finish) the quiz.',
          answers: ["hadn't finished", 'had not finished'],
          hint: 'Negatif Past Perfect.',
          explanation: 'Bentuk negatif Past Perfect memakai "had not finished" atau "hadn\'t finished".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Perfect yang benar:',
          words: ['The', 'guests', 'had', 'left', 'before', 'midnight.'],
          answer: 'The guests had left before midnight.',
          explanation: 'Pola kalimat: Subject (The guests) + had + V3 (left) + before midnight.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['He', 'told me', 'that he', 'had went to Lombok.'],
          errorIndex: 3,
          correction: 'had gone to Lombok.',
          explanation: 'Setelah "had", wajib memakai V3 ("gone"), bukan V2 ("went").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['By the time', 'I woke up,', 'my father', 'has already left for work.'],
          errorIndex: 3,
          correction: 'had already left for work.',
          explanation: 'Kejadian sebelumnya dalam konteks lampau ("woke up") harus memakai "had", bukan "has".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan klausa Past Perfect dengan akibatnya di masa lampau:',
          pairs: [
            { left: 'Because she had studied hard,', right: 'she passed the exam easily.' },
            { left: 'Because I had lost my map,', right: 'I asked a local for directions.' },
            { left: 'Because they had booked early,', right: 'they got the best seats.' }
          ],
          explanation: 'Kejadian sebab terjadi lebih dulu (Past Perfect) dan akibatnya terjadi setelahnya (Simple Past).'
        }
      ]
    },

    /* 8. PAST PERFECT CONTINUOUS */
    {
      id: 'tense-past-perfect-continuous',
      title: 'Past Perfect Continuous Tense',
      category: '16 Tenses (Past)',
      level: 'C1',
      summary: 'Menekankan durasi aktivitas yang berlangsung sebelum titik waktu tertentu di masa lampau.',
      explanation:
        'Past Perfect Continuous Tense digunakan untuk menekankan berapa lama suatu kegiatan telah berlangsung terus-menerus sebelum peristiwa lain terjadi di masa lampau. Fokusnya pada durasi dan proses yang menyebabkan suatu kondisi di masa lalu.',
      formulas: [
        { label: 'Positif (+)', pattern: 'S + had + been + V-ing', example: 'We had been waiting for an hour before the bus came.' },
        { label: 'Negatif (-)', pattern: 'S + had + not + been + V-ing', example: 'He had not been feeling well before the trip.' },
        { label: 'Tanya (?)', pattern: 'Had + S + been + V-ing?', example: 'Had she been working there long before she resigned?' }
      ],
      examples: [
        { en: 'The grass was soaking wet because it had been raining all night.', id: 'Rumput basah kuyup karena hujan turun sepanjang malam.' },
        { en: 'They had been driving for five hours when the engine broke down.', id: 'Mereka sudah menyetir selama lima jam ketika mesin mobil mogok.' },
        { en: 'How long had you been studying before the exam started?', id: 'Sudah berapa lama kamu belajar sebelum ujian dimulai?' }
      ],
      commonMistakes: [
        { wrong: 'They were waiting for two hours before the train arrived.', right: 'They had been waiting for two hours before the train arrived.', note: 'Untuk menekankan durasi sebelum kejadian lampau lain, gunakan Past Perfect Continuous.' },
        { wrong: 'She had been work hard before she won the medal.', right: 'She had been working hard before she won the medal.', note: 'Setelah "had been" wajib memakai V-ing (working).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'His shoes were muddy because he ___ in the garden all afternoon.',
          options: ['worked', 'has been working', 'had been working', 'was worked'],
          answer: 2,
          explanation: 'Kondisi lampau ("were muddy") disebabkan aktivitas berdurasi sebelumnya: had been working.'
        },
        {
          type: 'mcq',
          prompt: 'How long ___ she been living in London before she moved to Jakarta?',
          options: ['has', 'had', 'was', 'did'],
          answer: 1,
          explanation: 'Pertanyaan durasi sebelum peristiwa masa lalu ("moved") menggunakan "had".'
        },
        {
          type: 'fill',
          prompt: 'We ___ (walk) for three hours when we finally found the campsite.',
          answers: ['had been walking'],
          hint: 'Gunakan had + been + V-ing.',
          explanation: 'Menekankan durasi 3 jam sebelum kejadian lampau ("found"): had been walking.'
        },
        {
          type: 'fill',
          prompt: 'She was tired because she ___ (not / sleep) enough all week.',
          answers: ["hadn't been sleeping", 'had not been sleeping'],
          hint: 'Bentuk negatif Past Perfect Continuous.',
          explanation: 'Negatif Past Perfect Continuous: had not been sleeping / hadn\'t been sleeping.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat Past Perfect Continuous yang benar:',
          words: ['He', 'had', 'been', 'teaching', 'for', 'ten', 'years', 'before', 'retiring.'],
          answer: 'He had been teaching for ten years before retiring.',
          explanation: 'Pola: Subject + had + been + V-ing + durasi + before retiring.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['They', 'has been waiting', 'for an hour', 'before the doors opened.'],
          errorIndex: 1,
          correction: 'had been waiting',
          explanation: 'Karena klausa kedua berbentuk lampau ("opened"), gunakan "had been waiting", bukan "has been waiting".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I', 'had been', 'wait', 'since noon before she texted me.'],
          errorIndex: 2,
          correction: 'waiting',
          explanation: 'Setelah "had been", kata kerja harus dalam bentuk V-ing ("waiting").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kondisi lampau dengan durasi aktivitas sebelumnya:',
          pairs: [
            { left: 'The chef was sweating', right: 'because he had been cooking over a hot stove.' },
            { left: 'The runners collapsed', right: 'because they had been sprinting uphill.' },
            { left: 'Her voice was hoarse', right: 'because she had been singing for hours.' }
          ],
          explanation: 'Setiap akibat di masa lalu dijelaskan oleh aktivitas berdurasi yang terjadi sebelumnya.'
        }
      ]
    }
  ];

  // Perbaiki kalimat soal arrange pada topik pertama agar kata-katanya 100% cocok
  TOPICS[0].exercises[4] = {
    type: 'arrange',
    prompt: 'Susun kata berikut menjadi kalimat Simple Present yang benar:',
    words: ['He', 'always', 'brushes', 'his', 'teeth', 'every', 'morning.'],
    answer: 'He always brushes his teeth every morning.',
    explanation: 'Kata keterangan frekuensi "always" diletakkan sebelum kata kerja utama "brushes".'
  };

  window.AppData.grammar = window.AppData.grammar.concat(TOPICS);
})();
