/* ==========================================================================
   js/data/grammar-topics-1.js — 8 Topik Grammar Inti (64 Soal Lengkap)
   Parts of Speech, Articles, Nouns, Pronouns, Adj/Adv, Comparison, Prepositions, Modals
   ========================================================================== */

(function () {
  'use strict';

  const TOPICS = [
    /* 17. PARTS OF SPEECH */
    {
      id: 'parts-of-speech',
      title: 'Parts of Speech (Kelas Kata)',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Mengenali 8 kelas kata utama bahasa Inggris dan fungsinya dalam kalimat.',
      explanation:
        'Setiap kata dalam bahasa Inggris tergolong ke dalam salah satu dari 8 kelas kata (Parts of Speech): Noun (kata benda), Pronoun (kata ganti), Verb (kata kerja), Adjective (kata sifat), Adverb (kata keterangan), Preposition (kata depan), Conjunction (kata hubung), dan Interjection (kata seru).',
      formulas: [
        { label: 'Noun / Pronoun', pattern: 'Menamai orang/benda/ide (book, happiness) atau menggantinya (he, they)', example: 'Teachers inspire students.' },
        { label: 'Verb / Adjective / Adverb', pattern: 'Aksi (run), sifat benda (smart), keterangan aksi/sifat (quickly, very)', example: 'The smart boy runs very quickly.' },
        { label: 'Preposition / Conjunction / Interjection', pattern: 'Posisi (in, on), penghubung (and, because), seruan (Wow!)', example: 'Wow! She sat on the bench and smiled.' }
      ],
      examples: [
        { en: 'Honesty (noun) is always (adverb) important (adjective).', id: 'Kejujuran selalu penting.' },
        { en: 'The dog jumped (verb) over (preposition) the fence.', id: 'Anjing itu melompat melewati pagar.' },
        { en: 'Bravo! (interjection) You played brilliantly (adverb).', id: 'Hebat! Kamu bermain dengan cemerlang.' }
      ],
      commonMistakes: [
        { wrong: 'She sings beautiful.', right: 'She sings beautifully.', note: 'Untuk menerangkan kata kerja (sings), gunakan adverb (beautifully), bukan adjective (beautiful).' },
        { wrong: 'He is a decide person.', right: 'He is a decisive person.', note: 'Sebelum kata benda (person), gunakan adjective (decisive), bukan verb (decide).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'What part of speech is the word "quickly" in "She finished the test quickly"?',
          options: ['Adjective', 'Adverb', 'Noun', 'Preposition'],
          answer: 1,
          explanation: '"Quickly" menerangkan cara ia menyelesaikan tes (kata kerja "finished"), sehingga termasuk Adverb.'
        },
        {
          type: 'mcq',
          prompt: 'Which word in "Kindness makes the world brighter" is a NOUN?',
          options: ['Kindness', 'makes', 'brighter', 'the'],
          answer: 0,
          explanation: '"Kindness" (kebaikan) adalah abstract noun (kata benda abstrak) yang berfungsi sebagai subjek.'
        },
        {
          type: 'fill',
          prompt: 'Ubah kata benda "beauty" menjadi kata sifat (adjective): What a ___ (beauty) sunset!',
          answers: ['beautiful'],
          hint: 'Akhiran -ful membentuk kata sifat.',
          explanation: 'Bentuk adjective dari "beauty" untuk menerangkan "sunset" adalah "beautiful".'
        },
        {
          type: 'fill',
          prompt: 'Ubah kata sifat "careful" menjadi kata keterangan (adverb): Please drive ___ (careful).',
          answers: ['carefully'],
          hint: 'Tambahkan -ly pada adjective.',
          explanation: 'Untuk menerangkan kata kerja "drive", gunakan adverb "carefully".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan urutan kelas kata yang benar:',
          words: ['The', 'clever', 'girl', 'solved', 'the', 'puzzle', 'easily.'],
          answer: 'The clever girl solved the puzzle easily.',
          explanation: 'Urutan alami: Article + Adjective + Noun + Verb + Article + Noun + Adverb.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH kelas katanya:',
          segments: ['Our coach', 'always', 'speaks', 'very loud during practice.'],
          errorIndex: 3,
          correction: 'very loudly during practice.',
          explanation: 'Untuk menerangkan kata kerja "speaks", bentuk adverb yang tepat secara formal adalah "loudly".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH kelas katanya:',
          segments: ['Happiness', 'is', 'more', 'importance than wealth.'],
          errorIndex: 3,
          correction: 'important than wealth.',
          explanation: 'Setelah "is more", diperlukan kata sifat (adjective) "important", bukan kata benda "importance".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata di kiri dengan kelas kata (Part of Speech) yang tepat:',
          pairs: [
            { left: 'although', right: 'Conjunction (Kata Hubung)' },
            { left: 'underneath', right: 'Preposition (Kata Depan)' },
            { left: 'courage', right: 'Noun (Kata Benda)' },
            { left: 'generous', right: 'Adjective (Kata Sifat)' }
          ],
          explanation: 'although = conjunction, underneath = preposition, courage = noun, generous = adjective.'
        }
      ]
    },

    /* 18. ARTICLES */
    {
      id: 'articles',
      title: 'Articles (a, an, the, Zero Article)',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Penggunaan kata sandang a, an, the, dan kapan tidak perlu memakai artikel.',
      explanation:
        'Artikel "a" dipakai sebelum kata benda tunggal berbunyi konsonan; "an" sebelum bunyi vokal (ingat: berdasarkan BUNYI, bukan huruf, misal "an hour", "a university"). "The" dipakai untuk benda spesifik/sudah diketahui atau unik (the sun). Tanpa artikel (zero article) dipakai untuk hal umum jamak/tak terhitung, nama bahasa, dan sebagian besar nama negara.',
      formulas: [
        { label: 'a / an (Indefinite)', pattern: 'a + bunyi konsonan | an + bunyi vokal (tunggal)', example: 'a university, an honest man, an umbrella' },
        { label: 'the (Definite)', pattern: 'the + benda spesifik / unik / superlatif', example: 'the moon, the tallest building, the book you lent me' },
        { label: 'Zero Article (Ø)', pattern: 'Tanpa artikel untuk benda umum jamak/uncountable & bahasa', example: 'I love music. She speaks English.' }
      ],
      examples: [
        { en: 'She waited for an hour at the station.', id: 'Dia menunggu selama satu jam di stasiun itu.' },
        { en: 'He wants to study at a European university.', id: 'Dia ingin kuliah di sebuah universitas Eropa.' },
        { en: 'Milk is rich in calcium.', id: 'Susu kaya akan kalsium.' }
      ],
      commonMistakes: [
        { wrong: 'He is a honest student.', right: 'He is an honest student.', note: 'Huruf "h" pada "honest" tidak dibaca (bunyi vokal /ɒ/), sehingga memakai "an".' },
        { wrong: 'I study in an university.', right: 'I study in a university.', note: '"University" diawali bunyi konsonan /juː/, sehingga memakai "a", bukan "an".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'My father is ___ engineer at a renewable energy company.',
          options: ['a', 'an', 'the', '— (tanpa artikel)'],
          answer: 1,
          explanation: 'Profesi tunggal yang diawali bunyi vokal /e/ ("engineer") menggunakan artikel "an".'
        },
        {
          type: 'mcq',
          prompt: 'Could you please close ___ door behind you?',
          options: ['a', 'an', 'the', '— (tanpa artikel)'],
          answer: 2,
          explanation: 'Pintu yang dimaksud sudah jelas dan spesifik (pintu di belakangmu), maka memakai "the".'
        },
        {
          type: 'fill',
          prompt: 'She wore ___ uniform to the ceremony.',
          answers: ['a'],
          hint: 'Perhatikan bunyi awal "uniform" (/juː/).',
          explanation: 'Kata "uniform" diawali bunyi konsonan /j/ ("yoo"), jadi menggunakan "a".'
        },
        {
          type: 'fill',
          prompt: 'Mount Everest is ___ highest mountain in the world.',
          answers: ['the'],
          hint: 'Artikel wajib sebelum bentuk superlatif (-est).',
          explanation: 'Bentuk superlatif ("highest") selalu diawali dengan artikel "the".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat berartikel yang tepat:',
          words: ['An', 'apple', 'a', 'day', 'keeps', 'the', 'doctor', 'away.'],
          answer: 'An apple a day keeps the doctor away.',
          explanation: 'Peribahasa terkenal: An apple (bunyi vokal) + a day (per hari) + the doctor.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['We arrived', 'at the airport', 'a hour', 'before departure.'],
          errorIndex: 2,
          correction: 'an hour',
          explanation: 'Huruf "h" pada "hour" bisu (silent h), diawali bunyi vokal, maka harus "an hour".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She speaks', 'the Indonesian', 'and English', 'very well.'],
          errorIndex: 1,
          correction: 'Indonesian',
          explanation: 'Nama bahasa tidak memakai artikel "the" (kecuali diikuti kata "language").'
        },
        {
          type: 'match',
          prompt: 'Cocokkan artikel di kiri dengan frasa benda yang tepat di kanan:',
          pairs: [
            { left: 'a', right: 'useful tip' },
            { left: 'an', right: 'honorary degree' },
            { left: 'the', right: 'Pacific Ocean' },
            { left: 'Ø (tanpa artikel)', right: 'playing football' }
          ],
          explanation: 'useful (/juː/) -> a; honorary (silent h) -> an; nama samudra -> the; nama olahraga -> tanpa artikel.'
        }
      ]
    },

    /* 19. NOUNS */
    {
      id: 'nouns',
      title: 'Nouns (Singular/Plural & Countable/Uncountable)',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Membedakan kata benda tunggal-jamak (beraturan & tidak beraturan) serta benda dapat/tak dapat dihitung.',
      explanation:
        'Countable nouns dapat dihitung dan punya bentuk jamak (book -> books, child -> children, tooth -> teeth). Uncountable nouns tidak bisa diberi angka langsung atau -s (information, advice, furniture, luggage, water) dan selalu dianggap tunggal serta menggunakan "much / a little" (bukan "many / a few").',
      formulas: [
        { label: 'Jamak Tak Beraturan', pattern: 'child→children, mouse→mice, foot→feet, person→people, leaf→leaves', example: 'The children brushed their teeth.' },
        { label: 'Countable Quantifiers', pattern: 'many, a few, several + Plural Countable Noun', example: 'There are many books on the shelf.' },
        { label: 'Uncountable Quantifiers', pattern: 'much, a little, a piece of + Uncountable Noun (selalu tunggal)', example: 'She gave me a piece of good advice.' }
      ],
      examples: [
        { en: 'How much sugar do you put in your tea?', id: 'Berapa banyak gula yang kamu taruh di tehmu?' },
        { en: 'The news about the competition is very exciting.', id: 'Berita tentang lomba itu sangat menggembirakan.' },
        { en: 'We saw three deer and five sheep at the farm.', id: 'Kami melihat tiga rusa dan lima domba di peternakan.' }
      ],
      commonMistakes: [
        { wrong: 'He gave me many informations.', right: 'He gave me a lot of information.', note: '"Information" adalah uncountable noun — tidak pernah ditambah -s dan tidak memakai "many".' },
        { wrong: 'The furnitures in this room are new.', right: 'The furniture in this room is new.', note: '"Furniture" adalah uncountable noun, selalu berbentuk tunggal dan memakai "is".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'How ___ luggage are you taking on this trip?',
          options: ['many', 'much', 'a few', 'several'],
          answer: 1,
          explanation: '"Luggage" (bagasi) adalah uncountable noun, sehingga menggunakan "much", bukan "many".'
        },
        {
          type: 'mcq',
          prompt: 'The ___ in the village are playing near the river.',
          options: ['child', 'childs', 'children', 'childrens'],
          answer: 2,
          explanation: 'Bentuk jamak tidak beraturan dari "child" adalah "children" (tanpa akhiran -s).'
        },
        {
          type: 'fill',
          prompt: 'Tuliskan bentuk jamak dari "knife": Please put the sharp ___ (knife) in the drawer.',
          answers: ['knives'],
          hint: 'Kata berakhiran -fe berubah menjadi -ves.',
          explanation: 'Kata benda berakhiran -f/-fe seperti knife berubah menjadi "knives" dalam bentuk jamak.'
        },
        {
          type: 'fill',
          prompt: 'My teacher gave me some helpful ___ (advice) before the speech.',
          answers: ['advice'],
          hint: 'Ingat apakah advice termasuk uncountable noun.',
          explanation: '"Advice" adalah uncountable noun sehingga tetap ditulis "advice" (tanpa -s).'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan kata benda yang benar:',
          words: ['There', 'is', 'a', 'little', 'milk', 'in', 'the', 'fridge.'],
          answer: 'There is a little milk in the fridge.',
          explanation: '"Milk" adalah uncountable noun, sehingga menggunakan "There is" dan "a little".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I need', 'to buy', 'some new', 'equipments for camping.'],
          errorIndex: 3,
          correction: 'equipment for camping.',
          explanation: '"Equipment" adalah uncountable noun dan tidak boleh diberi akhiran -s.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Only', 'a little', 'students', 'attended the workshop today.'],
          errorIndex: 1,
          correction: 'a few',
          explanation: '"Students" adalah countable noun jamak, sehingga harus menggunakan "a few", bukan "a little".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata benda tunggal dengan bentuk jamaknya yang tepat:',
          pairs: [
            { left: 'goose', right: 'geese' },
            { left: 'mouse', right: 'mice' },
            { left: 'sheep', right: 'sheep' },
            { left: 'tomato', right: 'tomatoes' }
          ],
          explanation: 'goose→geese, mouse→mice, sheep tetap sheep, dan tomato→tomatoes.'
        }
      ]
    },

    /* 20. PRONOUNS */
    {
      id: 'pronouns',
      title: 'Pronouns (Kata Ganti)',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Menggunakan subject, object, possessive adjective, possessive pronoun, dan reflexive pronoun.',
      explanation:
        'Pronoun menggantikan kata benda agar kalimat tidak berulang-ulang. Perhatikan posisinya: Subject (I, she, they) di depan kata kerja; Object (me, her, them) setelah kata kerja/preposisi; Possessive Adjective (my, her, their) diikuti kata benda; Possessive Pronoun (mine, hers, theirs) berdiri sendiri; Reflexive (myself, herself, themselves) ketika subjek dan objek sama.',
      formulas: [
        { label: 'Subject → Object', pattern: 'I→me, You→you, He→him, She→her, It→it, We→us, They→them', example: 'She invited us to dinner.' },
        { label: 'Possessive Adj → Pronoun', pattern: 'my→mine, your→yours, his→his, her→hers, our→ours, their→theirs', example: 'This is my bag. That one is yours.' },
        { label: 'Reflexive Pronouns', pattern: 'myself, yourself, himself, herself, itself, ourselves, themselves', example: 'He fixed the bike himself.' }
      ],
      examples: [
        { en: 'Between you and me, this exam was quite easy.', id: 'Antara kamu dan aku, ujian ini cukup mudah.' },
        { en: 'That blue umbrella is hers, not mine.', id: 'Payung biru itu miliknya, bukan milikku.' },
        { en: 'The cat cleaned itself after eating.', id: 'Kucing itu membersihkan dirinya sendiri setelah makan.' }
      ],
      commonMistakes: [
        { wrong: 'This pen is my.', right: 'This pen is mine.', note: 'Tanpa diikuti kata benda, gunakan possessive pronoun (mine), bukan possessive adjective (my).' },
        { wrong: 'Me and Andi went to the mall.', right: 'Andi and I went to the mall.', note: 'Pada posisi subjek, gunakan subject pronoun "I", bukan object pronoun "me".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Is this notebook yours or ___?',
          options: ['her', 'she', 'hers', 'herself'],
          answer: 2,
          explanation: 'Karena tidak diikuti kata benda setelahnya, gunakan possessive pronoun "hers".'
        },
        {
          type: 'mcq',
          prompt: 'The students organized the charity event all by ___.',
          options: ['them', 'their', 'theirs', 'themselves'],
          answer: 3,
          explanation: '"By themselves" (sendirian/tanpa bantuan) menggunakan reflexive pronoun untuk subjek jamak "The students".'
        },
        {
          type: 'fill',
          prompt: 'Please give the message to ___ (they) as soon as possible.',
          answers: ['them'],
          hint: 'Object pronoun dari they.',
          explanation: 'Setelah preposisi "to", gunakan object pronoun "them".'
        },
        {
          type: 'fill',
          prompt: 'The dog wagged ___ (it) tail happily when I came home.',
          answers: ['its'],
          hint: 'Possessive adjective dari it (tanpa apostrof!).',
          explanation: 'Kata ganti milik untuk "it" adalah "its" (tanpa tanda petik; "it\'s" berarti "it is").'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan kata ganti yang benar:',
          words: ['She', 'taught', 'herself', 'how', 'to', 'bake', 'bread.'],
          answer: 'She taught herself how to bake bread.',
          explanation: 'Subjek "She" mengajar dirinya sendiri memakai reflexive pronoun "herself".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My sister', 'and me', 'love visiting', 'the botanical garden.'],
          errorIndex: 1,
          correction: 'and I',
          explanation: 'Sebagai bagian dari subjek kalimat, gunakan "I", bukan "me".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Our house', 'is smaller', 'than', 'their.'],
          errorIndex: 3,
          correction: 'theirs.',
          explanation: 'Di akhir kalimat tanpa diikuti kata benda ("house"), harus memakai possessive pronoun "theirs".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan jenis pronoun dengan contoh kalimat yang sesuai:',
          pairs: [
            { left: 'Object Pronoun', right: 'The coach praised him.' },
            { left: 'Possessive Pronoun', right: 'The victory is ours.' },
            { left: 'Reflexive Pronoun', right: 'Did you paint this yourself?' }
          ],
          explanation: 'him = object pronoun, ours = possessive pronoun, yourself = reflexive pronoun.'
        }
      ]
    },

    /* 21. ADJECTIVES & ADVERBS */
    {
      id: 'adjectives-adverbs',
      title: 'Adjectives & Adverbs',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Membedakan kata sifat (penerang benda) dan kata keterangan (penerang aksi/sifat) serta bentuk -ed vs -ing.',
      explanation:
        'Adjective menerangkan kata benda atau mengikuti linking verb (be, look, feel, taste, sound, seem). Adverb menerangkan kata kerja, kata sifat, atau adverb lain. Hati-hati pada irregular adverbs seperti good→well, fast→fast, hard→hard (hardly artinya hampir tidak!). Juga bedakan adjective -ing (penyebab rasa: boring) dan -ed (yang merasakan: bored).',
      formulas: [
        { label: 'Adjective + Noun / Linking Verb', pattern: 'be / look / taste / sound + Adjective', example: 'The soup tastes delicious.' },
        { label: 'Verb + Adverb', pattern: 'Adjective + -ly (kecuali well, fast, hard, late)', example: 'She plays the violin well.' },
        { label: 'Participle Adjectives', pattern: '-ing (sifat penyebab) vs -ed (perasaan seseorang)', example: 'The movie was exciting, so I felt excited.' }
      ],
      examples: [
        { en: 'He works very hard to achieve his dream.', id: 'Dia bekerja sangat keras untuk meraih mimpinya.' },
        { en: 'This puzzle is confusing; I am really confused.', id: 'Teka-teki ini membingungkan; saya benar-benar bingung.' },
        { en: 'Your new perfume smells wonderful.', id: 'Parfum barumu harum sekali.' }
      ],
      commonMistakes: [
        { wrong: 'He speaks English very good.', right: 'He speaks English very well.', note: '"Good" adalah adjective; untuk menerangkan kata kerja "speaks", gunakan adverb "well".' },
        { wrong: 'I am very boring in this class.', right: 'I am very bored in this class.', note: '"Bored" berarti merasa bosan, sedangkan "boring" berarti membosankan.' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Sinta answered every question ___ during the interview.',
          options: ['confident', 'confidently', 'confidence', 'confide'],
          answer: 1,
          explanation: 'Untuk menerangkan kata kerja "answered", gunakan adverb "confidently".'
        },
        {
          type: 'mcq',
          prompt: 'After hiking for six hours, we were completely ___.',
          options: ['exhausting', 'exhausted', 'exhaust', 'exhaustively'],
          answer: 1,
          explanation: 'Menyatakan perasaan yang dialami subjek ("we") memakai akhiran -ed: exhausted.'
        },
        {
          type: 'fill',
          prompt: 'Bima can swim very ___ (good) because he practices every week.',
          answers: ['well'],
          hint: 'Bentuk adverb tidak beraturan dari good.',
          explanation: 'Adverb dari "good" adalah "well" untuk menerangkan kata kerja "swim".'
        },
        {
          type: 'fill',
          prompt: 'The horror story was so ___ (frighten) that I couldn\'t sleep.',
          answers: ['frightening'],
          hint: 'Cerita itu adalah PENYEBAB rasa takut (-ing).',
          explanation: 'Karena "the horror story" menyebabkan rasa takut, gunakan adjective berakhiran -ing: frightening.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan posisi adverb yang alami:',
          words: ['The', 'flowers', 'in', 'the', 'garden', 'smell', 'sweet.'],
          answer: 'The flowers in the garden smell sweet.',
          explanation: '"Smell" adalah linking verb sehingga diikuti adjective "sweet" (bukan "sweetly").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['The cheetah', 'can run', 'extremely', 'fastly across the savanna.'],
          errorIndex: 3,
          correction: 'fast across the savanna.',
          explanation: '"Fast" adalah irregular adverb — bentuk adverbnya tetap "fast" (tidak ada kata "fastly").'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['We were', 'very', 'surprising', 'to see snow in April.'],
          errorIndex: 2,
          correction: 'surprised',
          explanation: 'Untuk menggambarkan perasaan kami ("we"), gunakan "surprised", bukan "surprising".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kalimat dengan penggunaan adjective/adverb yang tepat:',
          pairs: [
            { left: 'She studied ___ for the finals.', right: 'hard (bekerja keras)' },
            { left: 'I could ___ hear him in the noisy room.', right: 'hardly (hampir tidak)' },
            { left: 'That documentary was truly ___.', right: 'inspiring (menginspirasi)' }
          ],
          explanation: '"hard" = keras/giat; "hardly" = hampir tidak; "inspiring" = bersifat menginspirasi.'
        }
      ]
    },

    /* 22. COMPARISON */
    {
      id: 'comparison',
      title: 'Degrees of Comparison (Perbandingan)',
      category: 'Dasar Tata Bahasa',
      level: 'A1',
      summary: 'Membentuk kalimat perbandingan setara (as...as), lebih (-er / more), dan paling (-est / most).',
      explanation:
        'Ada tiga tingkat perbandingan: Positive (as + adj + as), Comparative untuk membandingkan 2 hal (-er + than untuk 1 suku kata; more + adj + than untuk 2+ suku kata), dan Superlative untuk membandingkan 3+ hal (the + -est / the most + adj). Ingat bentuk tak beraturan: good–better–best, bad–worse–worst, far–farther/further–farthest/furthest.',
      formulas: [
        { label: 'Positive (Setara)', pattern: 'as + adjective/adverb + as', example: 'Rani is as tall as her brother.' },
        { label: 'Comparative (Lebih)', pattern: 'adj-er + than / more + adj + than', example: 'This bag is lighter / more durable than that one.' },
        { label: 'Superlative (Paling)', pattern: 'the + adj-est / the most + adj', example: 'She is the smartest / the most creative student.' }
      ],
      examples: [
        { en: 'Today is hotter than yesterday.', id: 'Hari ini lebih panas daripada kemarin.' },
        { en: 'Health is more valuable than gold.', id: 'Kesehatan lebih berharga daripada emas.' },
        { en: 'That was the best vacation we have ever had.', id: 'Itu adalah liburan terbaik yang pernah kami alami.' }
      ],
      commonMistakes: [
        { wrong: 'He is more taller than me.', right: 'He is taller than me.', note: 'Jangan menggabungkan "more" dan akhiran "-er" sekaligus (double comparative).' },
        { wrong: 'This is the most bad movie ever.', right: 'This is the worst movie ever.', note: 'Bentuk superlatif tidak beraturan dari "bad" adalah "the worst".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Which planet is ___ to the Sun, Mercury or Venus?',
          options: ['close', 'closer', 'closest', 'more close'],
          answer: 1,
          explanation: 'Membandingkan dua planet (Mercury dan Venus) memakai comparative satu suku kata: closer.'
        },
        {
          type: 'mcq',
          prompt: 'In my opinion, math is ___ challenging subject this semester.',
          options: ['more', 'most', 'the most', 'the more'],
          answer: 2,
          explanation: 'Superlative kata panjang ("challenging") wajib memakai "the most".'
        },
        {
          type: 'fill',
          prompt: 'Her English is much ___ (good) now than it was last year.',
          answers: ['better'],
          hint: 'Bentuk comparative tidak beraturan dari good.',
          explanation: 'Comparative dari "good" adalah "better".'
        },
        {
          type: 'fill',
          prompt: 'A bicycle is not as ___ (fast) as a motorcycle.',
          answers: ['fast'],
          hint: 'Di antara as ... as gunakan bentuk dasar (positive).',
          explanation: 'Pola "as + adjective dasar + as": as fast as.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat superlatif yang benar:',
          words: ['The', 'blue', 'whale', 'is', 'the', 'largest', 'animal', 'on', 'Earth.'],
          answer: 'The blue whale is the largest animal on Earth.',
          explanation: 'Superlative tunggal: the + largest + noun + on Earth.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My new laptop', 'is', 'more faster', 'than my old one.'],
          errorIndex: 2,
          correction: 'faster',
          explanation: 'Hindari double comparative! Cukup gunakan "faster", bukan "more faster".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['This traffic jam', 'is', 'the baddest', 'I have seen all month.'],
          errorIndex: 2,
          correction: 'the worst',
          explanation: '"Bad" adalah irregular adjective; bentuk superlatifnya adalah "the worst".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata sifat dengan bentuk comparative dan superlative-nya:',
          pairs: [
            { left: 'happy', right: 'happier / the happiest' },
            { left: 'expensive', right: 'more expensive / the most expensive' },
            { left: 'little (jumlah)', right: 'less / the least' }
          ],
          explanation: 'happy→happier/happiest, expensive→more/most expensive, little→less/least.'
        }
      ]
    },

    /* 23. PREPOSITIONS */
    {
      id: 'prepositions',
      title: 'Prepositions (Waktu, Tempat, & Arah)',
      category: 'Struktur Kalimat',
      level: 'B1',
      summary: 'Menguasai preposisi in, on, at untuk waktu & tempat serta preposisi arah dan kolokasi umum.',
      explanation:
        'Aturan segitiga waktu & tempat: "AT" untuk titik spesifik (at 7 a.m., at night, at the bus stop); "ON" untuk hari, tanggal, dan permukaan (on Monday, on July 4th, on the table); "IN" untuk ruang tertutup, bulan, tahun, dan wilayah luas (in August, in 2026, in the box, in Indonesia).',
      formulas: [
        { label: 'Preposisi Waktu', pattern: 'at (jam/night) | on (hari/tanggal) | in (bulan/tahun/pagi-sore)', example: 'The exam is at 8 a.m. on Monday in May.' },
        { label: 'Preposisi Tempat', pattern: 'at (titik alamat) | on (permukaan/jalan) | in (dalam ruang/kota)', example: 'She lives in Bandung, on Jalan Braga.' },
        { label: 'Preposisi Arah & Kolokasi', pattern: 'into, through, across, interested in, good at, depend on', example: 'He is very good at solving riddles.' }
      ],
      examples: [
        { en: 'Indonesia celebrates Independence Day on August 17th.', id: 'Indonesia merayakan Hari Kemerdekaan pada 17 Agustus.' },
        { en: 'The train passed through a long dark tunnel.', id: 'Kereta itu melintasi terowongan panjang yang gelap.' },
        { en: 'She is interested in learning astronomy.', id: 'Dia tertarik mempelajari astronomi.' }
      ],
      commonMistakes: [
        { wrong: 'My birthday is in Friday.', right: 'My birthday is on Friday.', note: 'Untuk nama hari dan tanggal lengkap, gunakan "on", bukan "in".' },
        { wrong: 'He is good in mathematics.', right: 'He is good at mathematics.', note: 'Kolokasi yang benar untuk keahlian adalah "good at", bukan "good in".' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Our school concert will take place ___ Saturday evening.',
          options: ['in', 'on', 'at', 'by'],
          answer: 1,
          explanation: 'Jika ada nama hari ("Saturday evening"), selalu gunakan preposisi "on".'
        },
        {
          type: 'mcq',
          prompt: 'The success of this project depends ___ teamwork.',
          options: ['in', 'at', 'on', 'with'],
          answer: 2,
          explanation: 'Kata kerja "depend" selalu berpasangan dengan preposisi "on" (depend on).'
        },
        {
          type: 'fill',
          prompt: 'The library opens ___ 8:00 a.m. every weekday.',
          answers: ['at'],
          hint: 'Preposisi untuk jam tepat.',
          explanation: 'Untuk menyatakan jam spesifik, gunakan "at".'
        },
        {
          type: 'fill',
          prompt: 'We walked ___ the wooden bridge to reach the waterfall.',
          answers: ['across', 'over'],
          hint: 'Menyeberangi dari satu sisi ke sisi lain.',
          explanation: '"Across" (atau "over") menyatakan gerakan menyeberangi jembatan.'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi kalimat dengan preposisi yang tepat:',
          words: ['The', 'keys', 'are', 'between', 'the', 'lamp', 'and', 'the', 'clock.'],
          answer: 'The keys are between the lamp and the clock.',
          explanation: '"Between" digunakan untuk posisi di antara dua benda yang jelas.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['She was born', 'at', '2009', 'in Semarang.'],
          errorIndex: 1,
          correction: 'in',
          explanation: 'Untuk tahun ("2009"), preposisi yang benar adalah "in", bukan "at".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['I am', 'really excited', 'to', 'the upcoming robotics camp.'],
          errorIndex: 2,
          correction: 'about',
          explanation: 'Kolokasi yang benar sebelum kata benda adalah "excited about".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan kata sifat/kerja dengan preposisi pasangannya yang tepat:',
          pairs: [
            { left: 'afraid', right: 'of spiders' },
            { left: 'proud', right: 'of her achievement' },
            { left: 'apologize', right: 'for the delay' },
            { left: 'listen', right: 'to the podcast' }
          ],
          explanation: 'Pasangan kolokasi baku: afraid of, proud of, apologize for, listen to.'
        }
      ]
    },

    /* 24. MODAL VERBS */
    {
      id: 'modal-verbs',
      title: 'Modal Verbs (can, could, may, must, should...)',
      category: 'Struktur Kalimat',
      level: 'B1',
      summary: 'Menyatakan kemampuan, izin, saran, keharusan, larangan, dan kemungkinan.',
      explanation:
        'Modal verbs (can, could, may, might, must, should, ought to, have to) memberi makna tambahan pada kata kerja utama. Setelah modal verb, kata kerja SELALU berbentuk dasar (V1 tanpa "to" dan tanpa -s). Perhatikan perbedaan "mustn\'t" (larangan keras) vs "don\'t have to" (tidak wajib).',
      formulas: [
        { label: 'Pola Dasar Modal', pattern: 'S + Modal + V1 (tanpa to / -s)', example: 'You should drink more water.' },
        { label: 'Keharusan vs Tidak Wajib', pattern: 'must / have to (wajib) | mustn\'t (dilarang) | don\'t have to (tidak perlu)', example: 'You mustn\'t smoke here. You don\'t have to pay.' },
        { label: 'Deduksi / Kemungkinan', pattern: 'must be (pasti) | might/may be (mungkin) | can\'t be (mustahil)', example: 'The lights are off; nobody must be home.' }
      ],
      examples: [
        { en: 'Could you please speak a little more slowly?', id: 'Bisakah Anda berbicara sedikit lebih pelan?' },
        { en: 'Students must wear their ID cards inside the laboratory.', id: 'Siswa wajib mengenakan kartu identitas di dalam laboratorium.' },
        { en: 'It might rain later, so take a raincoat.', id: 'Nanti mungkin hujan, jadi bawalah jas hujan.' }
      ],
      commonMistakes: [
        { wrong: 'She can swims very fast.', right: 'She can swim very fast.', note: 'Setelah modal "can", kata kerja harus V1 dasar tanpa -s (swim).' },
        { wrong: 'You must to finish this today.', right: 'You must finish this today.', note: 'Modal "must" tidak boleh diikuti "to"; gunakan langsung V1 (finish).' }
      ],
      exercises: [
        {
          type: 'mcq',
          prompt: 'Entrance to the museum is free on Sundays, so you ___ buy a ticket.',
          options: ['mustn\'t', 'don\'t have to', 'should', 'can\'t'],
          answer: 1,
          explanation: 'Gratis berarti "tidak perlu/tidak wajib" membeli tiket -> "don\'t have to" (bukan larangan "mustn\'t").'
        },
        {
          type: 'mcq',
          prompt: 'You look pale and have a fever. You ___ see a doctor today.',
          options: ['should', 'might not', 'couldn\'t', 'don\'t have to'],
          answer: 0,
          explanation: 'Memberikan nasihat atau saran yang baik menggunakan "should".'
        },
        {
          type: 'fill',
          prompt: 'Visitors ___ (must / not) feed the wild animals at the zoo.',
          answers: ["mustn't", 'must not'],
          hint: 'Larangan keras.',
          explanation: 'Untuk menyatakan larangan keras, gunakan "must not" atau "mustn\'t".'
        },
        {
          type: 'fill',
          prompt: 'When I was five years old, I ___ (can) already ride a bicycle.',
          answers: ['could'],
          hint: 'Bentuk lampau dari can untuk kemampuan masa lalu.',
          explanation: 'Kemampuan umum di masa lalu dinyatakan dengan "could".'
        },
        {
          type: 'arrange',
          prompt: 'Susun kata berikut menjadi permintaan sopan menggunakan modal verb:',
          words: ['May', 'I', 'borrow', 'your', 'dictionary', 'for', 'a', 'moment?'],
          answer: 'May I borrow your dictionary for a moment?',
          explanation: 'Meminta izin secara sopan: May + I + V1 (borrow) + objek.'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['Everyone', 'must', 'to obey', 'the traffic lights.'],
          errorIndex: 2,
          correction: 'obey',
          explanation: 'Modal "must" langsung diikuti V1 ("obey"), tanpa kata "to".'
        },
        {
          type: 'error',
          prompt: 'Temukan bagian kalimat yang SALAH:',
          segments: ['My little brother', 'can', 'reads', 'English stories quite well.'],
          errorIndex: 2,
          correction: 'read',
          explanation: 'Setelah modal "can", kata kerja tidak pernah ditambah -s; harus "read".'
        },
        {
          type: 'match',
          prompt: 'Cocokkan modal verb dengan fungsi maknanya yang paling tepat:',
          pairs: [
            { left: 'You should stretch before jogging.', right: 'Saran (Advice)' },
            { left: 'She might arrive late due to rain.', right: 'Kemungkinan (Possibility)' },
            { left: 'Passengers must fasten seatbelts.', right: 'Kewajiban (Obligation)' },
            { left: 'He can play three instruments.', right: 'Kemampuan (Ability)' }
          ],
          explanation: 'should = saran, might = kemungkinan, must = kewajiban, can = kemampuan.'
        }
      ]
    }
  ];

  window.AppData.grammar = window.AppData.grammar.concat(TOPICS);
})();
