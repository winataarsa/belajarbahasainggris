/* ==========================================================================
   js/data/placement-data.js — 15 Soal Tes Penempatan (A1–A2, B1–B2, C1)
   Mengukur kemampuan awal pengguna untuk merekomendasikan level belajar
   ========================================================================== */

(function () {
  'use strict';

  window.AppData.placement = [
    /* 5 SOAL LEVEL PEMULA (A1–A2) */
    {
      id: 'pt-1',
      level: 'A1',
      skill: 'Grammar',
      prompt: 'My younger brother ___ football with his friends every Saturday.',
      options: ['play', 'plays', 'playing', 'played'],
      answer: 1,
      explanation: 'Kebiasaan rutin ("every Saturday") dengan subjek tunggal ("My younger brother") memakai Simple Present V1+s: plays.'
    },
    {
      id: 'pt-2',
      level: 'A1',
      skill: 'Grammar',
      prompt: 'Look! It ___ outside, so please take an umbrella.',
      options: ['rains', 'rained', 'is raining', 'rain'],
      answer: 2,
      explanation: 'Kata seru "Look!" menunjukkan kejadian yang sedang berlangsung saat ini: is raining.'
    },
    {
      id: 'pt-3',
      level: 'A1',
      skill: 'Vocabulary',
      prompt: 'Choose the best word: "I am very ___ because I didn\'t eat breakfast this morning."',
      options: ['thirsty', 'hungry', 'sleepy', 'proud'],
      answer: 1,
      explanation: '"Hungry" berarti lapar, sesuai dengan konteks tidak sarapan.'
    },
    {
      id: 'pt-4',
      level: 'A1',
      skill: 'Grammar',
      prompt: 'We ___ to the beach with our family last weekend.',
      options: ['go', 'going', 'went', 'have gone'],
      answer: 2,
      explanation: 'Keterangan waktu lampau spesifik ("last weekend") memakai Simple Past V2: went.'
    },
    {
      id: 'pt-5',
      level: 'A1',
      skill: 'Grammar',
      prompt: 'There isn\'t ___ milk left in the bottle.',
      options: ['many', 'much', 'a few', 'several'],
      answer: 1,
      explanation: '"Milk" adalah kata benda tak dapat dihitung (uncountable), sehingga memakai "much" pada kalimat negatif.'
    },

    /* 5 SOAL LEVEL MENENGAH (B1–B2) */
    {
      id: 'pt-6',
      level: 'B1',
      skill: 'Grammar',
      prompt: 'She ___ in Yogyakarta since she was ten years old.',
      options: ['lives', 'lived', 'has lived', 'is living'],
      answer: 2,
      explanation: 'Kejadian yang dimulai di masa lalu ("since she was ten") dan masih berlanjut memakai Present Perfect: has lived.'
    },
    {
      id: 'pt-7',
      level: 'B1',
      skill: 'Grammar',
      prompt: 'If I ___ more free time, I would learn how to play the violin.',
      options: ['have', 'had', 'will have', 'would have'],
      answer: 1,
      explanation: 'Conditional Type 2 untuk pengandaian sekarang memakai Simple Past ("had") di If-clause.'
    },
    {
      id: 'pt-8',
      level: 'B1',
      skill: 'Grammar',
      prompt: 'This traditional batik cloth ___ by skilled artisans in Solo.',
      options: ['makes', 'made', 'is made', 'making'],
      answer: 2,
      explanation: 'Subjek "batik cloth" dikenai pekerjaan (dibuat), sehingga memakai Passive Voice: is made.'
    },
    {
      id: 'pt-9',
      level: 'B1',
      skill: 'Grammar',
      prompt: '___ the heavy rain, the outdoor charity concert continued smoothly.',
      options: ['Although', 'Despite', 'Because', 'Whereas'],
      answer: 1,
      explanation: 'Diikuti frasa benda ("the heavy rain") tanpa kata kerja, gunakan "Despite".'
    },
    {
      id: 'pt-10',
      level: 'B1',
      skill: 'Reading',
      prompt: 'Read: "While solar panels require an upfront investment, they significantly lower electricity bills over time." What is the main idea?',
      options: [
        'Solar panels are free to install.',
        'Solar panels save money in the long run despite initial costs.',
        'Electricity bills always rise with solar panels.',
        'Solar panels only work in big cities.'
      ],
      answer: 1,
      explanation: 'Kalimat menjelaskan bahwa meski butuh biaya awal, panel surya menghemat tagihan listrik dalam jangka panjang.'
    },

    /* 5 SOAL LEVEL MAHIR (C1) */
    {
      id: 'pt-11',
      level: 'C1',
      skill: 'Grammar',
      prompt: 'Had the committee reviewed the data earlier, they ___ a more accurate policy.',
      options: ['would adopt', 'will have adopted', 'would have adopted', 'adopted'],
      answer: 2,
      explanation: 'Inversi Conditional Type 3 ("Had the committee reviewed...") berpasangan dengan "would have + V3": would have adopted.'
    },
    {
      id: 'pt-12',
      level: 'C1',
      skill: 'Grammar',
      prompt: 'Not only ___ the presentation clearly, but she also answered every critical question effortlessly.',
      options: ['she delivered', 'did she deliver', 'she did deliver', 'was she deliver'],
      answer: 1,
      explanation: 'Ketika kalimat diawali ungkapan negatif "Not only", terjadi inversi kata bantu sebelum subjek: "did she deliver".'
    },
    {
      id: 'pt-13',
      level: 'C1',
      skill: 'Vocabulary',
      prompt: 'Choose the closest meaning to "ubiquitous": "Smartphones have become ubiquitous in modern daily life."',
      options: ['rare and expensive', 'found everywhere', 'difficult to repair', 'strictly regulated'],
      answer: 1,
      explanation: '"Ubiquitous" berarti ada di mana-mana / sangat umum dijumpai (found everywhere).'
    },
    {
      id: 'pt-14',
      level: 'C1',
      skill: 'Grammar',
      prompt: 'By the time the new railway opens next December, engineers ___ on the tunnel for six years.',
      options: ['will work', 'have been working', 'will have been working', 'would be working'],
      answer: 2,
      explanation: 'Menekankan akumulasi durasi hingga titik waktu masa depan ("By the time... next December") memakai Future Perfect Continuous.'
    },
    {
      id: 'pt-15',
      level: 'C1',
      skill: 'Grammar',
      prompt: 'We truly look forward to ___ with your research team on the upcoming sustainability study.',
      options: ['collaborate', 'collaborating', 'collaborated', 'be collaborate'],
      answer: 1,
      explanation: '"Look forward to" diakhiri preposisi "to" sehingga wajib diikuti Gerund (V-ing): collaborating.'
    }
  ];
})();
