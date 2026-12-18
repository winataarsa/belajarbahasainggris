/* ==========================================================================
   js/data/speaking-data.js — Data Lengkap Modul Speaking
   Berisi:
   - 90 item pelafalan (30 A1–A2, 30 B1–B2, 30 C1)
   - 9 paragraf latihan membaca bersuara (3 per level)
   - 9 tongue twister (3 per level)
   - 6 skenario percakapan peran (Role Play) bergantian
   - 9 pertanyaan lisan (Q&A)
   - 8 panduan pelafalan bunyi sulit bagi penutur Indonesia
   - 6 situasi frasa percakapan sehari-hari (Restoran, Bandara, Sekolah, Belanja, dll.)
   ========================================================================== */

(function () {
  'use strict';

  window.AppData.speaking = {
    /* ----------------------------------------------------------------------
       1. LATIHAN PELAFALAN (30 ITEM PER LEVEL = 90 ITEM)
       ---------------------------------------------------------------------- */
    pronunciation: [
      /* LEVEL PEMULA A1–A2 (30 ITEM) */
      { id: 'sp-a1-1', level: 'A1', text: 'Good morning, how are you today?', ipa: '/ɡʊd ˈmɔːrnɪŋ haʊ ɑːr juː təˈdeɪ/', idMeaning: 'Selamat pagi, apa kabarmu hari ini?', focus: 'Intonasi sapaan ramah' },
      { id: 'sp-a1-2', level: 'A1', text: 'My name is Budi and I live in Indonesia.', ipa: '/maɪ neɪm ɪz ˈbudi ænd aɪ lɪv ɪn ˌɪndəˈniːʒə/', idMeaning: 'Nama saya Budi dan saya tinggal di Indonesia.', focus: 'Vokal pendek /ɪ/ pada live' },
      { id: 'sp-a1-3', level: 'A1', text: 'Thank you very much for your help.', ipa: '/θæŋk juː ˈveri mʌtʃ fɔːr jʊr help/', idMeaning: 'Terima kasih banyak atas bantuanmu.', focus: 'Bunyi /θ/ (thank) & /v/ (very)' },
      { id: 'sp-a1-4', level: 'A1', text: 'Please speak slowly so I can understand.', ipa: '/pliːz spiːk ˈsloʊli soʊ aɪ kæn ˌʌndərˈstænd/', idMeaning: 'Tolong bicara pelan agar saya bisa mengerti.', focus: 'Vokal panjang /iː/ (please, speak)' },
      { id: 'sp-a1-5', level: 'A1', text: 'I wake up at six every morning.', ipa: '/aɪ weɪk ʌp æt sɪks ˈevri ˈmɔːrnɪŋ/', idMeaning: 'Saya bangun pukul enam setiap pagi.', focus: 'Bunyi /v/ pada every' },
      { id: 'sp-a1-6', level: 'A1', text: 'This is my favorite English book.', ipa: '/ðɪs ɪz maɪ ˈfeɪvərɪt ˈɪŋɡlɪʃ bʊk/', idMeaning: 'Ini buku bahasa Inggris favoritku.', focus: 'Bunyi /ð/ (this) & /v/ (favorite)' },
      { id: 'sp-a1-7', level: 'A1', text: 'Where is the nearest bus stop?', ipa: '/wer ɪz ðə ˈnɪrɪst bʌs stɑːp/', idMeaning: 'Di mana halte bus terdekat?', focus: 'Intonasi tanya menurun (WH-question)' },
      { id: 'sp-a1-8', level: 'A1', text: 'I would like a glass of cold water.', ipa: '/aɪ wʊd laɪk ə ɡlæs ʌv koʊld ˈwɔːtər/', idMeaning: 'Saya ingin segelas air dingin.', focus: 'Huruf l bisu pada would' },
      { id: 'sp-a1-9', level: 'A1', text: 'Three thin thieves thought of thirty things.', ipa: '/θriː θɪn θiːvz θɔːt ʌv ˈθɜːrti θɪŋz/', idMeaning: 'Tiga pencuri kurus memikirkan tiga puluh hal.', focus: 'Bunyi th tanpa suara /θ/' },
      { id: 'sp-a1-10', level: 'A1', text: 'She sells fresh vegetables at the market.', ipa: '/ʃiː selz freʃ ˈvedʒtəbəlz æt ðə ˈmɑːrkɪt/', idMeaning: 'Dia menjual sayuran segar di pasar.', focus: 'Bunyi /ʃ/ (she, fresh) & /v/ (vegetables)' },
      { id: 'sp-a1-11', level: 'A1', text: 'The sheep is sleeping on the ship.', ipa: '/ðə ʃiːp ɪz ˈsliːpɪŋ ɑːn ðə ʃɪp/', idMeaning: 'Domba itu sedang tidur di atas kapal.', focus: 'Vokal panjang /iː/ (sheep) vs pendek /ɪ/ (ship)' },
      { id: 'sp-a1-12', level: 'A1', text: 'My father drives a very fast van.', ipa: '/maɪ ˈfɑːðər draɪvz ə ˈveri fæst væn/', idMeaning: 'Ayahku mengemudikan mobil van yang sangat cepat.', focus: 'Kontras /f/ (father, fast) & /v/ (very, van)' },
      { id: 'sp-a1-13', level: 'A1', text: 'Can I borrow your blue pencil?', ipa: '/kæn aɪ ˈbɑːroʊ jʊr bluː ˈpensəl/', idMeaning: 'Bolehkah aku meminjam pensil birumu?', focus: 'Intonasi naik pada kalimat tanya Yes/No' },
      { id: 'sp-a1-14', level: 'A1', text: 'We have English class on Wednesday.', ipa: '/wiː hæv ˈɪŋɡlɪʃ klæs ɑːn ˈwenzdeɪ/', idMeaning: 'Kami ada pelajaran bahasa Inggris hari Rabu.', focus: 'Silent d pada Wednesday (/ˈwenzdeɪ/)' },
      { id: 'sp-a1-15', level: 'A1', text: 'Excuse me, what time is it now?', ipa: '/ɪkˈskjuːz miː wʌt taɪm ɪz ɪt naʊ/', idMeaning: 'Permisi, jam berapa sekarang?', focus: 'Pelafalan sopan excuse me' },
      { id: 'sp-a1-16', level: 'A1', text: 'Today is sunny, warm, and bright.', ipa: '/təˈdeɪ ɪz ˈsʌni wɔːrm ænd braɪt/', idMeaning: 'Hari ini cerah, hangat, dan terang.', focus: 'Silent gh pada bright (/braɪt/)' },
      { id: 'sp-a1-17', level: 'A1', text: 'I love listening to happy songs.', ipa: '/aɪ lʌv ˈlɪsənɪŋ tuː ˈhæpi sɔːŋz/', idMeaning: 'Saya suka mendengarkan lagu ceria.', focus: 'Silent t pada listening (/ˈlɪsənɪŋ/)' },
      { id: 'sp-a1-18', level: 'A1', text: 'They walked to the park yesterday.', ipa: '/ðeɪ wɔːkt tuː ðə pɑːrk ˈjestərdeɪ/', idMeaning: 'Mereka berjalan kaki ke taman kemarin.', focus: 'Akhiran -ed dibaca /t/ pada walked' },
      { id: 'sp-a1-19', level: 'A1', text: 'Open your notebook and write the date.', ipa: '/ˈoʊpən jʊr ˈnoʊtbʊk ænd raɪt ðə deɪt/', idMeaning: 'Buka buku catatanmu dan tulis tanggalnya.', focus: 'Silent w pada write (/raɪt/)' },
      { id: 'sp-a1-20', level: 'A1', text: 'My mother cooks delicious chicken soup.', ipa: '/maɪ ˈmʌðər kʊks dɪˈlɪʃəs ˈtʃɪkɪn suːp/', idMeaning: 'Ibu saya memasak sup ayam yang lezat.', focus: 'Kontras /ʃ/ (delicious) & /tʃ/ (chicken)' },
      { id: 'sp-a1-21', level: 'A1', text: 'How much does this red shirt cost?', ipa: '/haʊ mʌtʃ dʌz ðɪs red ʃɜːrt kɔːst/', idMeaning: 'Berapa harga kemeja merah ini?', focus: 'Kontras /tʃ/ (much) & /ʃ/ (shirt)' },
      { id: 'sp-a1-22', level: 'A1', text: 'Turn right after the big white bridge.', ipa: '/tɜːrn raɪt ˈæftər ðə bɪɡ waɪt brɪdʒ/', idMeaning: 'Belok kanan setelah jembatan putih besar.', focus: 'Bunyi /r/ lembut di awal right' },
      { id: 'sp-a1-23', level: 'A1', text: 'Do you have any brothers or sisters?', ipa: '/duː juː hæv ˈeni ˈbrʌðərz ɔːr ˈsɪstərz/', idMeaning: 'Apakah kamu punya saudara laki-laki atau perempuan?', focus: 'Bunyi /ð/ bersuara pada brothers' },
      { id: 'sp-a1-24', level: 'A1', text: 'I am hungry, let us eat lunch together.', ipa: '/aɪ æm ˈhʌŋɡri let ʌs iːt lʌntʃ təˈɡeðər/', idMeaning: 'Aku lapar, ayo makan siang bersama.', focus: 'Bunyi /ð/ pada together' },
      { id: 'sp-a1-25', level: 'A1', text: 'The children are playing in the garden.', ipa: '/ðə ˈtʃɪldrən ɑːr ˈpleɪɪŋ ɪn ðə ˈɡɑːrdən/', idMeaning: 'Anak-anak sedang bermain di taman.', focus: 'Bunyi /tʃ/ pada children' },
      { id: 'sp-a1-26', level: 'A1', text: 'Please wash your hands before eating.', ipa: '/pliːz wɑːʃ jʊr hændz bɪˈfɔːr ˈiːtɪŋ/', idMeaning: 'Harap cuci tanganmu sebelum makan.', focus: 'Bunyi /ʃ/ di akhir kata wash' },
      { id: 'sp-a1-27', level: 'A1', text: 'This green apple tastes sweet and fresh.', ipa: '/ðɪs ɡriːn ˈæpəl teɪsts swiːt ænd freʃ/', idMeaning: 'Apel hijau ini rasanya manis dan segar.', focus: 'Vokal panjang /iː/ (green, sweet)' },
      { id: 'sp-a1-28', level: 'A1', text: 'He knows the right answer already.', ipa: '/hiː noʊz ðə raɪt ˈænsər ɔːlˈredi/', idMeaning: 'Dia sudah tahu jawaban yang benar.', focus: 'Silent k pada knows & silent w pada answer' },
      { id: 'sp-a1-29', level: 'A1', text: 'See you tomorrow at eight in the morning.', ipa: '/siː juː təˈmɑːroʊ æt eɪt ɪn ðə ˈmɔːrnɪŋ/', idMeaning: 'Sampai jumpa besok jam delapan pagi.', focus: 'Diftong /eɪ/ pada eight' },
      { id: 'sp-a1-30', level: 'A1', text: 'Learning English every day is fun.', ipa: '/ˈlɜːrnɪŋ ˈɪŋɡlɪʃ ˈevri deɪ ɪz fʌn/', idMeaning: 'Belajar bahasa Inggris setiap hari itu menyenangkan.', focus: 'Bunyi /ɜːr/ pada learning' },

      /* LEVEL MENENGAH B1–B2 (30 ITEM) */
      { id: 'sp-b1-1', level: 'B1', text: 'Could you recommend a quiet place to study nearby?', ipa: '/kʊd juː ˌrekəˈmend ə ˈkwaɪət pleɪs tuː ˈstʌdi ˌnɪrˈbaɪ/', idMeaning: 'Bisakah Anda merekomendasikan tempat tenang untuk belajar di sekitar sini?', focus: 'Tekanan kata pada re-com-MEND' },
      { id: 'sp-b1-2', level: 'B1', text: 'Although it rained heavily, we enjoyed our weekend trip.', ipa: '/ɔːlˈðoʊ ɪt reɪnd ˈhevɪli wiː ɪnˈdʒɔɪd ˈaʊər ˈwiːkend trɪp/', idMeaning: 'Meskipun hujan deras, kami menikmati liburan akhir pekan.', focus: 'Silent gh pada although & -ed /d/ pada rained' },
      { id: 'sp-b1-3', level: 'B1', text: 'I have been practicing English pronunciation for three months.', ipa: '/aɪ hæv biːn ˈpræktɪsɪŋ ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃən fɔːr θriː mʌnθs/', idMeaning: 'Saya sudah berlatih pelafalan bahasa Inggris selama tiga bulan.', focus: 'Gugus konsonan akhir -nths pada months' },
      { id: 'sp-b1-4', level: 'B1', text: 'Would you mind repeating that last sentence, please?', ipa: '/wʊd juː maɪnd rɪˈpiːtɪŋ ðæt læst ˈsentəns pliːz/', idMeaning: 'Apakah Anda keberatan mengulang kalimat terakhir itu?', focus: 'Permintaan sopan & intonasi naik' },
      { id: 'sp-b1-5', level: 'B1', text: 'Our flight was delayed because of thick morning fog.', ipa: '/ˈaʊər flaɪt wʌz dɪˈleɪd bɪˈkɔːz ʌv θɪk ˈmɔːrnɪŋ fɔːɡ/', idMeaning: 'Penerbangan kami tertunda karena kabut pagi yang tebal.', focus: 'Kontras /θ/ (thick) & /f/ (fog, flight)' },
      { id: 'sp-b1-6', level: 'B1', text: 'She decided to apply for an international scholarship.', ipa: '/ʃiː dɪˈsaɪdɪd tuː əˈplaɪ fɔːr æn ˌɪntərˈnæʃənəl ˈskɑːlərʃɪp/', idMeaning: 'Dia memutuskan mendaftar beasiswa internasional.', focus: 'Akhiran -ed dibaca /ɪd/ pada decided' },
      { id: 'sp-b1-7', level: 'B1', text: 'Regular exercise improves both physical and mental health.', ipa: '/ˈreɡjələr ˈeksərsaɪz ɪmˈpruːvz boʊθ ˈfɪzɪkəl ænd ˈmentəl helθ/', idMeaning: 'Olahraga rutin meningkatkan kesehatan fisik dan mental.', focus: 'Bunyi /θ/ di akhir both & health' },
      { id: 'sp-b1-8', level: 'B1', text: 'Let us schedule a brief meeting on Thursday afternoon.', ipa: '/let ʌs ˈskedʒuːl ə briːf ˈmiːtɪŋ ɑːn ˈθɜːrzdeɪ ˌæftərˈnuːn/', idMeaning: 'Mari jadwalkan rapat singkat pada Kamis sore.', focus: 'Pelafalan schedule & Thursday' },
      { id: 'sp-b1-9', level: 'B1', text: 'I genuinely appreciate your thoughtful feedback on my essay.', ipa: '/aɪ ˈdʒenjuɪnli əˈpriːʃieɪt jʊr ˈθɔːtfəl ˈfiːdbæk ɑːn maɪ ˈeseɪ/', idMeaning: 'Saya sangat menghargai masukan bijak Anda atas esai saya.', focus: 'Tekanan kata ap-PRE-ci-ate & /θ/ thoughtful' },
      { id: 'sp-b1-10', level: 'B1', text: 'If I had more vacation days, I would visit Raja Ampat.', ipa: '/ɪf aɪ hæd mɔːr veɪˈkeɪʃən deɪz aɪ wʊd ˈvɪzɪt ˈrɑːdʒɑː ˈɑːmpɑːt/', idMeaning: 'Andai punya cuti lebih banyak, saya akan mengunjungi Raja Ampat.', focus: 'Bunyi /v/ pada vacation & visit' },
      { id: 'sp-b1-11', level: 'B1', text: 'The museum exhibition showcases centuries of traditional crafts.', ipa: '/ðə mjuːˈziːəm ˌeksɪˈbɪʃən ˈʃoʊkeɪsɪz ˈsentʃəriz ʌv trəˈdɪʃənəl kræfts/', idMeaning: 'Pameran museum itu menampilkan kerajinan tradisional berabad-abad.', focus: 'Silent h pada exhibition (/ˌeksɪˈbɪʃən/)' },
      { id: 'sp-b1-12', level: 'B1', text: 'Please fasten your seatbelt before the aircraft takes off.', ipa: '/pliːz ˈfæsən jʊr ˈsiːtbelt bɪˈfɔːr ði ˈerkræft teɪks ɔːf/', idMeaning: 'Harap kencangkan sabuk pengaman sebelum pesawat lepas landas.', focus: 'Silent t pada fasten (/ˈfæsən/)' },
      { id: 'sp-b1-13', level: 'B1', text: 'Reading diverse books expands your vocabulary and empathy.', ipa: '/ˈriːdɪŋ daɪˈvɜːrs bʊks ɪkˈspændz jʊr voʊˈkæbjəleri ænd ˈempəθi/', idMeaning: 'Membaca beragam buku memperluas kosakata dan empatimu.', focus: 'Tekanan kata vo-CAB-u-lar-y & /θ/ empathy' },
      { id: 'sp-b1-14', level: 'B1', text: 'We should reduce plastic waste by carrying reusable bottles.', ipa: '/wiː ʃʊd rɪˈduːs ˈplæstɪk weɪst baɪ ˈkæriɪŋ ˌriːˈjuːzəbəl ˈbɑːtəlz/', idMeaning: 'Kita harus mengurangi sampah plastik dengan membawa botol pakai ulang.', focus: 'Kejelasan suku kata re-US-a-ble' },
      { id: 'sp-b1-15', level: 'B1', text: 'Neither the subway nor the ferry is running due to the storm.', ipa: '/ˈniːðər ðə ˈsʌbweɪ nɔːr ðə ˈferi ɪz ˈrʌnɪŋ duː tuː ðə stɔːrm/', idMeaning: 'Baik kereta bawah tanah maupun feri tidak beroperasi karena badai.', focus: 'Bunyi /ð/ pada neither' },
      { id: 'sp-b1-16', level: 'B1', text: 'Could I exchange this jacket for a medium size instead?', ipa: '/kʊd aɪ ɪksˈtʃeɪndʒ ðɪs ˈdʒækɪt fɔːr ə ˈmiːdiəm saɪz ɪnˈsted/', idMeaning: 'Bisakah saya menukar jaket ini dengan ukuran sedang saja?', focus: 'Kontras /tʃ/ (exchange) & /dʒ/ (jacket)' },
      { id: 'sp-b1-17', level: 'B1', text: 'I look forward to collaborating with your design team.', ipa: '/aɪ lʊk ˈfɔːrwərd tuː kəˈlæbəreɪtɪŋ wɪð jʊr dɪˈzaɪn tiːm/', idMeaning: 'Saya menantikan kerja sama dengan tim desain Anda.', focus: 'Tekanan kata col-LAB-o-rat-ing' },
      { id: 'sp-b1-18', level: 'B1', text: 'The documentary about volcanic islands was truly fascinating.', ipa: '/ðə ˌdɑːkjəˈmentəri əˈbaʊt vɑːlˈkænɪk ˈaɪləndz wʌz ˈtruːli ˈfæsɪneɪtɪŋ/', idMeaning: 'Dokumenter tentang pulau-pulau vulkanik itu sungguh memukau.', focus: 'Silent s pada islands (/ˈaɪləndz/)' },
      { id: 'sp-b1-19', level: 'B1', text: 'Make sure you double-check the receipt before leaving the counter.', ipa: '/meɪk ʃʊr juː ˈdʌbəl tʃek ðə rɪˈsiːt bɪˈfɔːr ˈliːvɪŋ ðə ˈkaʊntər/', idMeaning: 'Pastikan memeriksa struk sebelum meninggalkan kasir.', focus: 'Silent p pada receipt (/rɪˈsiːt/)' },
      { id: 'sp-b1-20', level: 'B1', text: 'She spoke with remarkable clarity during the debate competition.', ipa: '/ʃiː spoʊk wɪð rɪˈmɑːrkəbəl ˈklærəti ˈdʊrɪŋ ðə dɪˈbeɪt ˌkɑːmpəˈtɪʃən/', idMeaning: 'Dia berbicara dengan kejernihan luar biasa saat lomba debat.', focus: 'Ritme suku kata com-pe-TI-tion' },
      { id: 'sp-b1-21', level: 'B1', text: 'Comfortable shoes are essential when exploring historic neighborhoods.', ipa: '/ˈkʌmftərbəl ʃuːz ɑːr ɪˈsenʃəl wen ɪkˈsplɔːrɪŋ hɪˈstɔːrɪk ˈneɪbərhʊdz/', idMeaning: 'Sepatu nyaman sangat penting saat menjelajahi kawasan bersejarah.', focus: 'Pelafalan alami comfortable (/ˈkʌmftərbəl/)' },
      { id: 'sp-b1-22', level: 'B1', text: 'The restaurant serves authentic regional dishes at reasonable prices.', ipa: '/ðə ˈrestrɑːnt sɜːrvz ɔːˈθentɪk ˈriːdʒənəl ˈdɪʃɪz æt ˈriːzənəbəl ˈpraɪsɪz/', idMeaning: 'Restoran itu menyajikan hidangan daerah autentik dengan harga wajar.', focus: 'Pelafalan restaurant & authentic (/ɔːˈθentɪk/)' },
      { id: 'sp-b1-23', level: 'B1', text: 'He apologized sincerely for arriving fifteen minutes behind schedule.', ipa: '/hiː əˈpɑːlədʒaɪzd sɪnˈsɪrli fɔːr əˈraɪvɪŋ ˌfɪfˈtiːn ˈmɪnɪts bɪˈhaɪnd ˈskedʒuːl/', idMeaning: 'Dia meminta maaf tulus karena tiba 15 menit terlambat dari jadwal.', focus: 'Akhiran -ed /d/ pada apologized' },
      { id: 'sp-b1-24', level: 'B1', text: 'Would you prefer sitting by the window or near the aisle?', ipa: '/wʊd juː prɪˈfɜːr ˈsɪtɪŋ baɪ ðə ˈwɪndoʊ ɔːr nɪr ði aɪl/', idMeaning: 'Anda lebih suka duduk dekat jendela atau lorong?', focus: 'Silent s pada aisle (/aɪl/)' },
      { id: 'sp-b1-25', level: 'B1', text: 'Learning from constructive criticism accelerates personal growth.', ipa: '/ˈlɜːrnɪŋ frʌm kənˈstrʌktɪv ˈkrɪtɪsɪzəm ækˈseləreɪts ˈpɜːrsənəl ɡroʊθ/', idMeaning: 'Belajar dari kritik membangun mempercepat pertumbuhan pribadi.', focus: 'Bunyi /θ/ di akhir growth' },
      { id: 'sp-b1-26', level: 'B1', text: 'The library database provides free access to scientific journals.', ipa: '/ðə ˈlaɪbreri ˈdeɪtəbeɪs prəˈvaɪdz friː ˈækses tuː ˌsaɪənˈtɪfɪk ˈdʒɜːrnəlz/', idMeaning: 'Basis data perpustakaan memberi akses gratis ke jurnal ilmiah.', focus: 'Pelafalan library & scientific' },
      { id: 'sp-b1-27', level: 'B1', text: 'We watched a breathtaking sunrise from the mountain ridge.', ipa: '/wiː wɑːtʃt ə ˈbreθteɪkɪŋ ˈsʌnraɪz frʌm ðə ˈmaʊntən rɪdʒ/', idMeaning: 'Kami menyaksikan matahari terbit yang memukau dari punggung gunung.', focus: 'Akhiran -ed /t/ pada watched & /θ/ breath' },
      { id: 'sp-b1-28', level: 'B1', text: 'Please remember to attach your resume before sending the email.', ipa: '/pliːz rɪˈmembər tuː əˈtætʃ jʊr ˈrezəmeɪ bɪˈfɔːr ˈsendɪŋ ði ˈiːmeɪl/', idMeaning: 'Harap ingat melampirkan daftar riwayat hidup sebelum mengirim email.', focus: 'Pelafalan attach & resume (/ˈrezəmeɪ/)' },
      { id: 'sp-b1-29', level: 'B1', text: 'Teamwork requires active listening, patience, and mutual respect.', ipa: '/ˈtiːmwɜːrk rɪˈkwaɪərz ˈæktɪv ˈlɪsənɪŋ ˈpeɪʃəns ænd ˈmjuːtʃuəl rɪˈspekt/', idMeaning: 'Kerja tim menuntut menyimak aktif, kesabaran, dan saling menghormati.', focus: 'Intonasi daftar berurutan (naik, naik, turun)' },
      { id: 'sp-b1-30', level: 'B1', text: 'By next semester, I will have completed all intermediate lessons.', ipa: '/baɪ nekst səˈmestər aɪ wɪl hæv kəmˈpliːtɪd ɔːl ˌɪntərˈmiːdiət ˈlesənz/', idMeaning: 'Menjelang semester depan, saya akan sudah menuntaskan semua pelajaran menengah.', focus: 'Akhiran -ed /ɪd/ pada completed' },

      /* LEVEL MAHIR C1 (30 ITEM) */
      { id: 'sp-c1-1', level: 'C1', text: 'Empirical evidence strongly substantiates the urgency of climate adaptation.', ipa: '/ɪmˈpɪrɪkəl ˈevɪdəns ˈstrɔːŋli səbˈstænʃieɪts ði ˈɜːrdʒənsi ʌv ˈklaɪmət ˌædæpˈteɪʃən/', idMeaning: 'Bukti empiris secara kuat meneguhkan urgensi adaptasi iklim.', focus: 'Tekanan kata sub-STAN-ti-ates & em-PIR-i-cal' },
      { id: 'sp-c1-2', level: 'C1', text: 'Not only did the prototype exceed expectations, but it also reduced costs.', ipa: '/nɑːt ˈoʊnli dɪd ðə ˈproʊtətaɪp ɪkˈsiːd ˌekspekˈteɪʃənz bʌt ɪt ˈɔːlsoʊ rɪˈduːst kɔːsts/', idMeaning: 'Purwarupa itu tidak hanya melampaui ekspektasi, tetapi juga menekan biaya.', focus: 'Penekanan ritmis struktur inversi' },
      { id: 'sp-c1-3', level: 'C1', text: 'Nuanced diplomacy often yields more durable solutions than confrontation.', ipa: '/ˈnuːɑːnst dɪˈploʊməsi ˈɔːfən jiːldz mɔːr ˈdʊrəbəl səˈluːʃənz ðæn ˌkɑːnfrənˈteɪʃən/', idMeaning: 'Diplomasi bernuansa sering menghasilkan solusi lebih langgeng dibanding konfrontasi.', focus: 'Pelafalan nuanced & diplomacy' },
      { id: 'sp-c1-4', level: 'C1', text: 'The entrepreneur pivoted swiftly to capitalize on emerging market trends.', ipa: '/ði ˌɑːntrəprəˈnɜːr ˈpɪvətɪd ˈswɪftli tuː ˈkæpɪtəlaɪz ɑːn ɪˈmɜːrdʒɪŋ ˈmɑːrkɪt trendz/', idMeaning: 'Wirausahawan itu beradaptasi cepat memanfaatkan tren pasar baru.', focus: 'Pelafalan entrepreneur (/ˌɑːntrəprəˈnɜːr/)' },
      { id: 'sp-c1-5', level: 'C1', text: 'Had we anticipated the bottleneck, we would have allocated extra resources.', ipa: '/hæd wiː ænˈtɪsɪpeɪtɪd ðə ˈbɑːtəlnek wiː wʊd hæv ˈæləkeɪtɪd ˈekstrə ˈriːsɔːrsɪz/', idMeaning: 'Andai kami mengantisipasi hambatan itu, kami pasti mengalokasikan sumber daya ekstra.', focus: 'Inversi kondisional tipe 3 & akhiran -ed /ɪd/' },
      { id: 'sp-c1-6', level: 'C1', text: 'Interdisciplinary research bridges the gap between theory and practical impact.', ipa: '/ˌɪntərˈdɪsəpləneri rɪˈsɜːrtʃ ˈbrɪdʒɪz ðə ɡæp bɪˈtwiːn ˈθɪri ænd ˈpræktɪkəl ˈɪmpækt/', idMeaning: 'Riset lintas disiplin menjembatani kesenjangan teori dan dampak nyata.', focus: 'Keakuratan suku kata in-ter-DIS-ci-pli-na-ry' },
      { id: 'sp-c1-7', level: 'C1', text: 'Unprecedented urban growth necessitates resilient public transportation networks.', ipa: '/ʌnˈpresɪdentɪd ˈɜːrbən ɡroʊθ nəˈsesɪteɪts rɪˈzɪljənt ˈpʌblɪk ˌtrænspərˈteɪʃən ˈnetwɜːrks/', idMeaning: 'Pertumbuhan kota yang belum pernah terjadi menuntut jaringan transportasi tangguh.', focus: 'Pelafalan unprecedented & necessitates' },
      { id: 'sp-c1-8', level: 'C1', text: 'Critical thinkers scrutinize underlying assumptions before endorsing conclusions.', ipa: '/ˈkrɪtɪkəl ˈθɪŋkərz ˈskruːtənaɪz ˌʌndərˈlaɪɪŋ əˈsʌmpʃənz bɪˈfɔːr ɪnˈdɔːrsɪŋ kənˈkluːʒənz/', idMeaning: 'Pemikir kritis menelaah asumsi mendasar sebelum menyetujui kesimpulan.', focus: 'Pelafalan scrutinize & assumptions' },
      { id: 'sp-c1-9', level: 'C1', text: 'Transparent governance fosters civic trust and sustainable institutional reform.', ipa: '/trænsˈpærənt ˈɡʌvərnəns ˈfɔːstərz ˈsɪvɪk trʌst ænd səˈsteɪnəbəl ˌɪnstɪˈtuːʃənəl rɪˈfɔːrm/', idMeaning: 'Tata kelola transparan menumbuhkan kepercayaan publik dan reformasi berkelanjutan.', focus: 'Tekanan kata trans-PAR-ent & sus-TAIN-a-ble' },
      { id: 'sp-c1-10', level: 'C1', text: 'Algorithmic bias can inadvertently perpetuate existing socioeconomic disparities.', ipa: '/ˌælɡəˈrɪðmɪk ˈbaɪəs kæn ˌɪnədˈvɜːrtəntli pərˈpetʃueɪt ɪɡˈzɪstɪŋ ˌsoʊsioʊˌekəˈnɑːmɪk dɪˈspærətiz/', idMeaning: 'Bias algoritme dapat secara tak sengaja melanggengkan kesenjangan sosial ekonomi.', focus: 'Pelafalan algorithmic, bias, perpetuate' },
      { id: 'sp-c1-11', level: 'C1', text: 'Although the hypothesis sounded plausible, subsequent experiments refuted it.', ipa: '/ɔːlˈðoʊ ðə haɪˈpɑːθəsɪs ˈsaʊndɪd ˈplɔːzəbəl ˈsʌbsɪkwənt ɪkˈsperɪmənts rɪˈfjuːtɪd ɪt/', idMeaning: 'Meski hipotesisnya terdengar masuk akal, eksperimen lanjutan membantahnya.', focus: 'Pelafalan hypothesis (/haɪˈpɑːθəsɪs/) & plausible' },
      { id: 'sp-c1-12', level: 'C1', text: 'Preserving coastal mangroves simultaneously mitigates erosion and sequesters carbon.', ipa: '/prɪˈzɜːrvɪŋ ˈkoʊstəl ˈmæŋɡroʊvz ˌsaɪməlˈteɪniəsli ˈmɪtɪɡeɪts ɪˈroʊʒən ænd sɪˈkwestərz ˈkɑːrbən/', idMeaning: 'Melestarikan bakau pesisir sekaligus meredam abrasi dan menyerap karbon.', focus: 'Pelafalan simultaneously & erosion (/ɪˈroʊʒən/)' },
      { id: 'sp-c1-13', level: 'C1', text: 'Her eloquent keynote address resonated deeply with delegates from thirty nations.', ipa: '/hɜːr ˈeləkwənt ˈkiːnoʊt əˈdres ˈrezəneɪtɪd ˈdiːpli wɪð ˈdeləɡəts frʌm ˈθɜːrti ˈneɪʃənz/', idMeaning: 'Pidato utamanya yang fasih menggema kuat di hati delegasi dari tiga puluh negara.', focus: 'Pelafalan eloquent & resonated' },
      { id: 'sp-c1-14', level: 'C1', text: 'Subtle nonverbal cues frequently convey more nuance than literal transcripts.', ipa: '/ˈsʌtəl ˌnɑːnˈvɜːrbəl kjuːz ˈfriːkwəntli kənˈveɪ mɔːr ˈnuːɑːns ðæn ˈlɪtərəl ˈtrænskrɪpts/', idMeaning: 'Isyarat nonverbal yang halus sering menyampaikan nuansa lebih kaya daripada transkrip literal.', focus: 'Silent b pada subtle (/ˈsʌtəl/)' },
      { id: 'sp-c1-15', level: 'C1', text: 'Diversifying regional supply chains enhances resilience against geopolitical shocks.', ipa: '/daɪˈvɜːrsɪfaɪɪŋ ˈriːdʒənəl səˈplaɪ tʃeɪnz ɪnˈhænsɪz rɪˈzɪljəns əˈɡenst ˌdʒiːoʊpəˈlɪtɪkəl ʃɑːks/', idMeaning: 'Diversifikasi rantai pasok regional meningkatkan ketahanan terhadap guncangan geopolitik.', focus: 'Tekanan kata di-VER-si-fy-ing & re-SIL-ience' },
      { id: 'sp-c1-16', level: 'C1', text: 'The symposium examined ethical frameworks governing autonomous vehicles.', ipa: '/ðə sɪmˈpoʊziəm ɪɡˈzæmɪnd ˈeθɪkəl ˈfreɪmwɜːrks ˈɡʌvərnɪŋ ɔːˈtɑːnəməs ˈviːəkəlz/', idMeaning: 'Simposium itu mengkaji kerangka etika yang mengatur kendaraan otonom.', focus: 'Silent h pada vehicles (/ˈviːəkəlz/) & autonomous' },
      { id: 'sp-c1-17', level: 'C1', text: 'Conscientious editing transforms a cluttered draft into persuasive prose.', ipa: '/ˌkɑːnʃiˈenʃəs ˈedɪtɪŋ trænsˈfɔːrmz ə ˈklʌtərd dræft ˈɪntuː pərˈsweɪsɪv proʊz/', idMeaning: 'Penyuntingan cermat mengubah draf berantakan menjadi prosa yang persuasif.', focus: 'Pelafalan conscientious (/ˌkɑːnʃiˈenʃəs/)' },
      { id: 'sp-c1-18', level: 'C1', text: 'Ubiquitous connectivity blurs the boundary between leisure and professional duty.', ipa: '/juːˈbɪkwɪtəs ˌkɑːnekˈtɪvəti blɜːrz ðə ˈbaʊndəri bɪˈtwiːn ˈliːʒər ænd prəˈfeʃənəl ˈduːti/', idMeaning: 'Konektivitas di mana-mana mengaburkan batas antara waktu santai dan tugas kerja.', focus: 'Pelafalan ubiquitous (/juːˈbɪkwɪtəs/) & leisure' },
      { id: 'sp-c1-19', level: 'C1', text: 'Notwithstanding initial skepticism, the pilot program achieved remarkable adoption.', ipa: '/ˌnɑːtwɪθˈstændɪŋ ɪˈnɪʃəl ˈskeptɪsɪzəm ðə ˈpaɪlət ˈproʊɡræm əˈtʃiːvd rɪˈmɑːrkəbəl əˈdɑːpʃən/', idMeaning: 'Terlepas dari skeptisisme awal, program percontohan itu mencapai adopsi luar biasa.', focus: 'Pelafalan notwithstanding & skepticism' },
      { id: 'sp-c1-20', level: 'C1', text: 'Architects increasingly prioritize passive ventilation to curb urban energy demand.', ipa: '/ˈɑːrkɪtekts ɪnˈkriːsɪŋli praɪˈɔːrətaɪz ˈpæsɪv ˌventəˈleɪʃən tuː kɜːrb ˈɜːrbən ˈenərdʒi dɪˈmænd/', idMeaning: 'Arsitek makin memprioritaskan ventilasi pasif untuk menekan kebutuhan energi kota.', focus: 'Bunyi /k/ pada architects (/ˈɑːrkɪtekts/)' },
      { id: 'sp-c1-21', level: 'C1', text: 'Bilingual education cultivates cognitive flexibility and cross-cultural empathy.', ipa: '/baɪˈlɪŋɡwəl ˌedʒuˈkeɪʃən ˈkʌltɪveɪts ˈkɑːɡnətɪv ˌfleksəˈbɪləti ænd krɔːs ˈkʌltʃərəl ˈempəθi/', idMeaning: 'Pendidikan dwibahasa menumbuhkan keluwesan kognitif dan empati lintas budaya.', focus: 'Pelafalan bilingual & cognitive' },
      { id: 'sp-c1-22', level: 'C1', text: 'Pragmatic policymakers weigh immediate fiscal constraints against generational equity.', ipa: '/præɡˈmætɪk ˈpɑːləsimeɪkərz weɪ ɪˈmiːdiət ˈfɪskəl kənˈstreɪnts əˈɡenst ˌdʒenəˈreɪʃənəl ˈekwəti/', idMeaning: 'Pembuat kebijakan pragmatis menimbang batas fiskal langsung terhadap keadilan antargenerasi.', focus: 'Silent gh pada weigh (/weɪ/) & equity' },
      { id: 'sp-c1-23', level: 'C1', text: 'The archaeologist meticulously cataloged fragments of fourteenth-century porcelain.', ipa: '/ði ˌɑːrkiˈɑːlədʒɪst məˈtɪkjələsli ˈkætəlɔːɡd ˈfræɡmənts ʌv ˌfɔːrˈtiːnθ ˈsentʃəri ˈpɔːrsəlɪn/', idMeaning: 'Arkeolog itu mengatalogkan fragmen porselen abad ke-14 dengan amat teliti.', focus: 'Pelafalan archaeologist & meticulously' },
      { id: 'sp-c1-24', level: 'C1', text: 'Constructive dissent strengthens organizations by exposing blind spots early.', ipa: '/kənˈstrʌktɪv dɪˈsent ˈstreŋθənz ˌɔːrɡənəˈzeɪʃənz baɪ ɪkˈspoʊzɪŋ blaɪnd spɑːts ˈɜːrli/', idMeaning: 'Perbedaan pendapat yang konstruktif memperkuat organisasi dengan mengungkap titik buta sejak dini.', focus: 'Gugus konsonan -ngth- pada strengthens' },
      { id: 'sp-c1-25', level: 'C1', text: 'Decentralized microgrids empower remote archipelagic villages with reliable electricity.', ipa: '/diːˈsentrəlaɪzd ˈmaɪkroʊɡrɪdz ɪmˈpaʊər rɪˈmoʊt ˌɑːrkɪpəˈlædʒɪk ˈvɪlɪdʒɪz wɪð rɪˈlaɪəbəl ɪˌlekˈtrɪsəti/', idMeaning: 'Jaringan mikro terdesentralisasi memberdayakan desa kepulauan terpencil dengan listrik andal.', focus: 'Pelafalan archipelagic & electricity' },
      { id: 'sp-c1-26', level: 'C1', text: 'A compelling narrative anchors abstract statistics in relatable human experience.', ipa: '/ə kəmˈpelɪŋ ˈnærətɪv ˈæŋkərz ˈæbstrækt stəˈtɪstɪks ɪn rɪˈleɪtəbəl ˈhjuːmən ɪkˈspɪriəns/', idMeaning: 'Narasi yang memikat menambatkan statistik abstrak pada pengalaman manusia yang dekat.', focus: 'Pelafalan anchors (/ˈæŋkərz/) & statistics' },
      { id: 'sp-c1-27', level: 'C1', text: 'Rigorous peer review safeguards scientific literature from premature claims.', ipa: '/ˈrɪɡərəs pɪr rɪˈvjuː ˈseɪfɡɑːrdz ˌsaɪənˈtɪfɪk ˈlɪtərətʃər frʌm ˌpriːməˈtʃʊr kleɪmz/', idMeaning: 'Telaah sejawat yang ketat menjaga literatur ilmiah dari klaim prematur.', focus: 'Pelafalan rigorous & literature' },
      { id: 'sp-c1-28', level: 'C1', text: 'Sustained curiosity matters more than innate talent when mastering complex skills.', ipa: '/səˈsteɪnd ˌkjʊriˈɑːsəti ˈmætərz mɔːr ðæn ɪˈneɪt ˈtælənt wen ˈmæstərɪŋ ˈkɑːmpleks skɪlz/', idMeaning: 'Rasa ingin tahu berkelanjutan lebih penting daripada bakat bawaan saat menguasai keahlian rumit.', focus: 'Pelafalan curiosity & innate' },
      { id: 'sp-c1-29', level: 'C1', text: 'Equitable access to preventive healthcare dramatically lowers national mortality rates.', ipa: '/ˈekwɪtəbəl ˈækses tuː prɪˈventɪv ˈhelθker drəˈmætɪkli ˈloʊərz ˈnæʃənəl mɔːrˈtæləti reɪts/', idMeaning: 'Akses setara ke layanan kesehatan preventif secara drastis menurunkan angka kematian nasional.', focus: 'Pelafalan equitable & preventive' },
      { id: 'sp-c1-30', level: 'C1', text: 'By cultivating intellectual humility, leaders invite candid dialogue and lasting innovation.', ipa: '/baɪ ˈkʌltɪveɪtɪŋ ˌɪntəˈlektʃuəl hjuːˈmɪləti ˈliːdərz ɪnˈvaɪt ˈkændɪd ˈdaɪəlɔːɡ ænd ˈlæstɪŋ ˌɪnəˈveɪʃən/', idMeaning: 'Dengan memupuk kerendahan hati intelektual, pemimpin mengundang dialog jujur dan inovasi lestari.', focus: 'Ritme kalimat kompleks & pelafalan dialogue' }
    ],

    /* ----------------------------------------------------------------------
       2. LATIHAN BACA PARAGRAF (3 PER LEVEL = 9 PARAGRAF)
       ---------------------------------------------------------------------- */
    paragraphs: [
      {
        id: 'par-a1-1',
        level: 'A1',
        title: 'My Favorite Park',
        text: 'Near my house, there is a small green park with tall trees and colorful flowers. Every Sunday morning, many families walk and jog along the clean path. Children laugh happily on the swings while older people sit on wooden benches and chat. I love visiting this park because the air feels cool and peaceful.'
      },
      {
        id: 'par-a1-2',
        level: 'A1',
        title: 'A Busy School Library',
        text: 'Our school library is a bright and quiet room on the second floor. Hundreds of storybooks, encyclopedias, and comics sit neatly on wooden shelves. During lunch break, my friends and I like to read science magazines together. Our librarian, Mrs. Sari, always smiles and helps us find interesting books.'
      },
      {
        id: 'par-a1-3',
        level: 'A1',
        title: 'Helping in the Kitchen',
        text: 'On Saturday evenings, I enjoy cooking dinner with my parents. My job is washing fresh carrots, slicing tomatoes, and setting the table neatly. While the soup simmers on the stove, the kitchen fills with a warm, savory smell. Cooking together makes every meal taste even more delicious.'
      },
      {
        id: 'par-b1-1',
        level: 'B1',
        title: 'Why Sleep Matters for Students',
        text: 'Getting enough quality sleep is one of the smartest study habits any student can build. While we sleep, our brain organizes new vocabulary, strengthens memory, and repairs tired muscles. Although staying up late before an exam feels productive, exhaustion actually slows down concentration the next morning. Aiming for eight hours of rest keeps your mind sharp and ready to learn.'
      },
      {
        id: 'par-b1-2',
        level: 'B1',
        title: 'Exploring Traditional Markets',
        text: 'Walking through a traditional Indonesian market early in the morning is a vivid sensory adventure. Vendors arrange pyramids of tropical fruit, fragrant spices, and freshly wrapped snacks beneath colorful umbrellas. Shoppers exchange friendly greetings and bargain politely with warm smiles. Beyond buying groceries, traditional markets preserve community bonds that modern supermarkets rarely match.'
      },
      {
        id: 'par-b1-3',
        level: 'B1',
        title: 'Small Habits, Big Results',
        text: 'Many people wait for sudden bursts of motivation before starting a difficult goal, yet steady daily habits usually create greater progress. Studying English for just fifteen focused minutes every day adds up to more than ninety hours in a single year. Even when progress feels invisible at first, consistent practice quietly builds lasting fluency and confidence.'
      },
      {
        id: 'par-c1-1',
        level: 'C1',
        title: 'The Architecture of Listening',
        text: 'Genuine communication depends far less on delivering dazzling speeches than on practicing attentive listening. When we listen merely to formulate our next rebuttal, we overlook subtle emotions and unspoken priorities embedded in another person\'s message. Conversely, asking thoughtful follow-up questions signals respect, clarifies misunderstandings early, and transforms routine conversations into meaningful collaboration.'
      },
      {
        id: 'par-c1-2',
        level: 'C1',
        title: 'Designing Walkable Cities',
        text: 'Forward-thinking urban planners increasingly measure a city\'s livability not by the width of its highways, but by the safety and charm of its sidewalks. Shaded pedestrian boulevards, reliable rail transit, and accessible neighborhood parks encourage daily physical activity while dramatically reducing carbon emissions. Ultimately, cities designed around human comfort cultivate healthier residents and more vibrant local economies.'
      },
      {
        id: 'par-c1-3',
        level: 'C1',
        title: 'Curiosity in the Age of Instant Answers',
        text: 'When search engines deliver definitions within milliseconds, it is tempting to mistake rapid access to information for deep understanding. True mastery still requires patience: testing competing theories, tolerating ambiguity, and synthesizing disparate ideas into original insights. Cultivating deliberate curiosity ensures that technology amplifies human wisdom rather than replacing it.'
      }
    ],

    /* ----------------------------------------------------------------------
       3. TONGUE TWISTERS (3 PER LEVEL = 9 ITEM)
       ---------------------------------------------------------------------- */
    twisters: [
      { id: 'tt-a1-1', level: 'A1', sound: '/s/ & /ʃ/', text: 'She sells seashells by the seashore.', tip: 'Bedakan bunyi mendesis tajam /s/ (sells, sea) dan lembut membulat /ʃ/ (she, shells, shore).' },
      { id: 'tt-a1-2', level: 'A1', sound: '/p/ berhembus', text: 'Peter Piper picked a peck of pickled peppers.', tip: 'Berikan hembusan udara ringan (aspirasi) pada setiap bunyi /p/ di awal kata.' },
      { id: 'tt-a1-3', level: 'A1', sound: '/r/ & /l/', text: 'Red lorry, yellow lorry, red lorry, yellow lorry.', tip: 'Pada /r/, ujung lidah tidak menyentuh langit-langit; pada /l/, ujung lidah menyentuh pangkal gigi atas.' },
      { id: 'tt-b1-1', level: 'B1', sound: '/θ/ & /ð/', text: 'Thirty-three thirsty thieves thrilled the throne throughout Thursday.', tip: 'Letakkan ujung lidah tipis di antara gigi atas dan bawah untuk bunyi "th".' },
      { id: 'tt-b1-2', level: 'B1', sound: '/w/ & /tʃ/', text: 'How much wood would a woodchuck chuck if a woodchuck could chuck wood?', tip: 'Bulatkan bibir pada /w/ dan ucapkan /tʃ/ (chuck) dengan tegas.' },
      { id: 'tt-b1-3', level: 'B1', sound: '/b/ & /t/', text: 'Betty Botter bought some butter, but she said the butter is bitter.', tip: 'Jaga kejelasan vokal berbeda pada Botter, bought, butter, dan bitter.' },
      { id: 'tt-c1-1', level: 'C1', sound: '/s/ & /θ/', text: 'The sixth sick sheik\'s sixth sheep is sick.', tip: 'Latihan gugus konsonan ekstrem! Mulai perlahan di kecepatan 0.75x sebelum mempercepat.' },
      { id: 'tt-c1-2', level: 'C1', sound: '/p/, /b/, /k/', text: 'Pad kid poured curd pulled cod.', tip: 'Fokus pada perpindahan cepat vokal pendek dan konsonan letup akhir /d/.' },
      { id: 'tt-c1-3', level: 'C1', sound: '/ʃ/, /s/, /t/', text: 'I slit the sheet, the sheet I slit, and on the slitted sheet I sit.', tip: 'Jaga perbedaan vokal panjang /iː/ (sheet) dan pendek /ɪ/ (slit, sit).' }
    ],

    /* ----------------------------------------------------------------------
       4. ROLE PLAY (PERCAKAPAN PERAN BERGANTIAN — 6 SKENARIO)
       ---------------------------------------------------------------------- */
    roleplays: [
      {
        id: 'rp-restaurant',
        level: 'A1',
        situation: 'Restoran',
        title: 'Memesan Makanan di Restoran',
        aiRole: 'Waiter (Pelayan)',
        userRole: 'Customer (Pembeli)',
        turns: [
          { ai: 'Good evening! Welcome to Nusantara Bistro. Would you like a table for one or two?', user: 'Good evening! A table for two near the window, please.', userId: 'Selamat malam! Meja untuk dua orang dekat jendela, ya.' },
          { ai: 'Right this way. Here is the menu. Are you ready to order drinks first?', user: 'Yes, I would like one iced tea and one glass of fresh orange juice.', userId: 'Ya, saya pesan satu es teh dan satu gelas jus jeruk segar.' },
          { ai: 'Great choice! And what would you like for your main course?', user: 'I will have the grilled chicken with rice and mixed vegetables, please.', userId: 'Saya pesan ayam panggang dengan nasi dan sayur campur.' },
          { ai: 'Certainly! Your food will be ready in fifteen minutes.', user: 'Thank you very much! That sounds wonderful.', userId: 'Terima kasih banyak! Kedengarannya luar biasa.' }
        ]
      },
      {
        id: 'rp-shopping',
        level: 'A1',
        situation: 'Belanja',
        title: 'Membeli Sepatu di Toko',
        aiRole: 'Shop Assistant',
        userRole: 'Shopper',
        turns: [
          { ai: 'Hello! Welcome to Urban Step. How can I help you today?', user: 'Hi! I am looking for a pair of comfortable running shoes.', userId: 'Hai! Saya sedang mencari sepasang sepatu lari yang nyaman.' },
          { ai: 'We have a great blue pair right here. What size do you wear?', user: 'I usually wear size forty. Could I try them on, please?', userId: 'Saya biasanya pakai ukuran 40. Bolehkah saya mencobanya?' },
          { ai: 'Of course! How do they feel?', user: 'They fit perfectly and feel very light. How much are they?', userId: 'Pas sekali dan terasa sangat ringan. Berapa harganya?' },
          { ai: 'They are on sale today for three hundred thousand rupiah.', user: 'That is a fair price. I will take them, thank you!', userId: 'Harganya wajar. Saya ambil sepatu ini, terima kasih!' }
        ]
      },
      {
        id: 'rp-airport',
        level: 'B1',
        situation: 'Bandara',
        title: 'Check-In Bagasi di Bandara',
        aiRole: 'Check-In Staff',
        userRole: 'Passenger',
        turns: [
          { ai: 'Good morning! May I see your passport and booking confirmation, please?', user: 'Good morning! Here are my passport and e-ticket for the flight to Singapore.', userId: 'Selamat pagi! Ini paspor dan e-tiket saya untuk penerbangan ke Singapura.' },
          { ai: 'Thank you. Are you checking in any luggage today, or just carrying hand baggage?', user: 'I have one suitcase to check in and this small backpack as carry-on.', userId: 'Saya punya satu koper untuk bagasi tercatat dan ransel kecil ini untuk kabin.' },
          { ai: 'Your suitcase weighs fourteen kilograms, well within the limit. Would you prefer a window or aisle seat?', user: 'I would prefer a window seat if one is still available, please.', userId: 'Saya lebih suka kursi dekat jendela jika masih tersedia.' },
          { ai: 'You are in seat 14A. Boarding starts at Gate C3 at nine thirty. Have a pleasant flight!', user: 'Thank you so much for your help. Have a great day!', userId: 'Terima kasih banyak atas bantuannya. Semoga harimu menyenangkan!' }
        ]
      },
      {
        id: 'rp-school',
        level: 'B1',
        situation: 'Sekolah',
        title: 'Diskusi Tugas Kelompok dengan Guru',
        aiRole: 'English Teacher',
        userRole: 'Student',
        turns: [
          { ai: 'Hi there! How is your group coming along with the environmental poster project?', user: 'We are making steady progress, though we have a quick question about the layout.', userId: 'Kami mengalami kemajuan stabil, namun kami punya pertanyaan singkat soal tata letak.' },
          { ai: 'Sure, go ahead. What would you like to clarify?', user: 'Should we include a short data chart alongside our three main tips for recycling?', userId: 'Haruskah kami menyertakan grafik data singkat di samping tiga tips daur ulang utama?' },
          { ai: 'Yes, a simple visual chart will make your argument much stronger and easier to read.', user: 'That makes sense! When is the final deadline to submit our digital copy?', userId: 'Masuk akal! Kapan batas akhir pengumpulan salinan digitalnya?' },
          { ai: 'Please upload it by Friday at four p.m. I look forward to seeing your creative work!', user: 'Understood, we will submit it on time. Thank you for the guidance!', userId: 'Dimengerti, kami akan mengumpulkannya tepat waktu. Terima kasih atas bimbingannya!' }
        ]
      },
      {
        id: 'rp-interview',
        level: 'C1',
        situation: 'Wawancara',
        title: 'Wawancara Beasiswa / Magang Internasional',
        aiRole: 'Interviewer',
        userRole: 'Candidate',
        turns: [
          { ai: 'Thank you for joining us today. Could you briefly highlight a project you are particularly proud of?', user: 'Certainly. Last year I led a student initiative that digitized our local library catalog and increased youth membership by forty percent.', userId: 'Tentu. Tahun lalu saya memimpin inisiatif siswa mendigitalkan katalog perpustakaan lokal dan menaikkan anggota muda 40%.' },
          { ai: 'Impressive! What was the biggest obstacle your team encountered, and how did you resolve it?', user: 'Initially, our volunteers had conflicting schedules, so I introduced clear weekly milestones and short online check-ins to keep everyone aligned.', userId: 'Awalnya jadwal sukarelawan bentrok, jadi saya terapkan target mingguan jelas dan koordinasi singkat daring.' },
          { ai: 'How do you expect this fellowship to contribute to your long-term goals?', user: 'It will expose me to global best practices in civic technology, which I plan to adapt for underserved schools back home.', userId: 'Program ini akan mengenalkan praktik terbaik global teknologi sipil yang ingin saya terapkan untuk sekolah tertinggal di tanah air.' }
        ]
      },
      {
        id: 'rp-seminar',
        level: 'C1',
        situation: 'Akademik',
        title: 'Tanya Jawab Diskusi Panel Ilmiah',
        aiRole: 'Panel Moderator',
        userRole: 'Speaker',
        turns: [
          { ai: 'Welcome to our panel on sustainable cities. In your view, what single policy yields the fastest environmental benefit?', user: 'Expanding affordable, reliable public transit yields the most immediate impact by cutting daily private vehicle emissions.', userId: 'Memperluas transportasi umum yang terjangkau dan andal memberi dampak tercepat dalam menekan emisi kendaraan pribadi.' },
          { ai: 'Some critics argue that infrastructure upgrades cost too much upfront. How would you respond?', user: 'While initial investment is substantial, long-term savings in public health, reduced congestion, and fuel imports far outweigh the capital cost.', userId: 'Meski investasi awal besar, penghematan jangka panjang kesehatan publik, kemacetan, dan impor BBM jauh melampaui biayanya.' },
          { ai: 'Thank you for that clear perspective. Any final takeaway for our young audience?', user: 'Start locally: civic engagement and everyday sustainable choices collectively shape national momentum.', userId: 'Mulailah dari lokal: keterlibatan warga dan pilihan berkelanjutan sehari-hari bersama-sama membentuk momentum nasional.' }
        ]
      }
    ],

    /* ----------------------------------------------------------------------
       5. PERTANYAAN LISAN (Q&A SPEAKING PROMPTS — 3 PER LEVEL)
       ---------------------------------------------------------------------- */
    qa: [
      {
        id: 'qa-a1-1',
        level: 'A1',
        question: 'Introduce yourself! Tell me your name, where you live, and your favorite hobby.',
        idHint: 'Perkenalkan dirimu: sebutkan nama, tempat tinggal, aktivitas/sekolah, dan hobimu.',
        keywords: ['name', 'live', 'hobby', 'like', 'favorite'],
        minWords: 15,
        sample: 'Hello! My name is Rani. I live in Semarang with my family. I am a student, and my favorite hobby is drawing cartoons and listening to music.'
      },
      {
        id: 'qa-a1-2',
        level: 'A1',
        question: 'What is your favorite food and why do you like it?',
        idHint: 'Ceritakan makanan kesukaanmu, rasanya, dan kapan kamu biasa memakannya.',
        keywords: ['favorite', 'food', 'delicious', 'because', 'eat'],
        minWords: 15,
        sample: 'My favorite food is fried rice with chicken and egg. I like it because it tastes savory and delicious. My mother makes the best fried rice on Sunday mornings.'
      },
      {
        id: 'qa-a1-3',
        level: 'A1',
        question: 'What do you usually do on weekends?',
        idHint: 'Sebutkan 2–3 kegiatan yang biasa kamu lakukan pada hari Sabtu atau Minggu.',
        keywords: ['weekend', 'usually', 'morning', 'family', 'friends'],
        minWords: 15,
        sample: 'On weekends, I usually wake up at seven and help clean the house. In the afternoon, I ride my bike with my friends or watch a funny movie with my family.'
      },
      {
        id: 'qa-b1-1',
        level: 'B1',
        question: 'Describe a memorable trip or holiday you have taken.',
        idHint: 'Ceritakan ke mana kamu pergi, bersama siapa, kegiatan paling seru, dan kesanmu.',
        keywords: ['went', 'visited', 'memorable', 'enjoyed', 'because'],
        minWords: 25,
        sample: 'Two years ago, I visited Yogyakarta with my classmates on a school study tour. We explored Borobudur Temple at sunrise and tried making batik by hand. It was unforgettable because I learned a lot about history while bonding with my friends.'
      },
      {
        id: 'qa-b1-2',
        level: 'B1',
        question: 'Why is learning English important for your future?',
        idHint: 'Sebutkan minimal 2 manfaat menguasai Bahasa Inggris untuk pendidikan, karier, atau pergaulan global.',
        keywords: ['important', 'future', 'learn', 'communication', 'opportunities'],
        minWords: 25,
        sample: 'Learning English is very important for my future because it opens doors to international scholarships and global career opportunities. Besides, most scientific articles and online tutorials are written in English, so mastering it helps me keep learning independently.'
      },
      {
        id: 'qa-b1-3',
        level: 'B1',
        question: 'Who is someone you admire and what qualities make them inspiring?',
        idHint: 'Pilih tokoh/keluarga/guru yang kamu kagumi dan jelaskan sifat teladannya.',
        keywords: ['admire', 'inspiring', 'hard', 'kind', 'learned'],
        minWords: 25,
        sample: 'I deeply admire my grandmother because she is remarkably patient and hardworking. Despite facing many challenges when raising her children, she never stopped encouraging us to pursue education. From her, I learned to stay kind and resilient.'
      },
      {
        id: 'qa-c1-1',
        level: 'C1',
        question: 'How do you think artificial intelligence will change education in the next decade?',
        idHint: 'Bahas peluang personalisasi belajar, tantangan berpikir kritis, dan peran guru yang tetap tak tergantikan.',
        keywords: ['education', 'technology', 'personalized', 'critical', 'teachers'],
        minWords: 35,
        sample: 'Over the next decade, artificial intelligence will likely make education far more personalized, adapting practice materials to each learner\'s pace. However, schools must actively cultivate critical thinking and ethical judgment so students do not over-rely on automated answers. Ultimately, human teachers will remain irreplaceable as mentors who inspire empathy and creativity.'
      },
      {
        id: 'qa-c1-2',
        level: 'C1',
        question: 'What practical steps can young people take to combat climate change in their own communities?',
        idHint: 'Berikan langkah nyata individu maupun komunitas (transportasi, limbah, edukasi lokal).',
        keywords: ['climate', 'sustainable', 'community', 'reduce', 'impact'],
        minWords: 35,
        sample: 'Young people can drive meaningful climate action by combining everyday sustainable habits with local advocacy. Reducing single-use plastic, choosing public transport or cycling, and organizing neighborhood tree-planting drives create tangible local impact. When youth also engage school boards and local leaders, small initiatives grow into lasting policy change.'
      },
      {
        id: 'qa-c1-3',
        level: 'C1',
        question: 'Do you agree that failure is a better teacher than success? Explain your perspective.',
        idHint: 'Sampaikan argumen seimbang mengapa kegagalan memicu refleksi mendalam dibanding kesuksesan semata.',
        keywords: ['failure', 'success', 'learn', 'resilience', 'experience'],
        minWords: 35,
        sample: 'I largely agree that failure often provides sharper lessons than immediate success. When everything goes smoothly, we rarely question our assumptions, whereas setbacks force us to examine blind spots and refine our strategy. That said, reflecting deliberately on both successes and failures is what truly builds lasting wisdom and resilience.'
      }
    ],

    /* ----------------------------------------------------------------------
       6. PANDUAN PELAFALAN SEDERHANA (8 BUNYI SULIT BAGI PENUTUR INDONESIA)
       ---------------------------------------------------------------------- */
    guide: [
      {
        id: 'g-th-unvoiced',
        symbol: '/θ/ — "th" Tanpa Suara',
        title: 'Bunyi "th" Lembut (think, thank, three)',
        howTo: 'Selipkan sedikit ujung lidah di antara gigi atas dan bawah, lalu hembuskan udara lembut TANPA menggetarkan tenggorokan. Jangan dibaca "t" atau "s"!',
        pairs: [
          { a: 'think', b: 'sink', note: 'think (/θ/) vs sink (/s/)' },
          { a: 'three', b: 'tree', note: 'three (/θ/) vs tree (/t/)' },
          { a: 'bath', b: 'bat', note: 'bath (/θ/) vs bat (/t/)' }
        ]
      },
      {
        id: 'g-th-voiced',
        symbol: '/ð/ — "th" Bersuara',
        title: 'Bunyi "th" Bergetar (this, that, mother)',
        howTo: 'Posisi lidah sama dengan /θ/ (ujung lidah di antara gigi), tetapi kali ini GETARKAN pita suara di tenggorokan. Rasakan getarannya dengan menyentuh leher!',
        pairs: [
          { a: 'they', b: 'day', note: 'they (/ð/) vs day (/d/)' },
          { a: 'breathe', b: 'breed', note: 'breathe (/ð/) vs breed (/d/)' },
          { a: 'other', b: 'udder', note: 'other (/ð/) vs udder (/d/)' }
        ]
      },
      {
        id: 'g-v-f',
        symbol: '/v/ vs /f/',
        title: 'Membedakan V (bergetar) dan F (hembusan)',
        howTo: 'Keduanya menempelkan gigi atas ke bibir bawah. Pada /f/ (fan, fine) cukup hembuskan udara tanpa getaran; pada /v/ (van, vine, very) WAJIB menggetarkan tenggorokan! Jangan menyamakan /v/ dengan /p/ atau /f/.',
        pairs: [
          { a: 'van', b: 'fan', note: 'van (/v/) vs fan (/f/)' },
          { a: 'very', b: 'ferry', note: 'very (/v/) vs ferry (/f/)' },
          { a: 'save', b: 'safe', note: 'save (/v/) vs safe (/f/)' }
        ]
      },
      {
        id: 'g-vowel-i',
        symbol: '/iː/ vs /ɪ/',
        title: 'Vokal Panjang vs Pendek (sheep vs ship)',
        howTo: 'Untuk /iː/ (sheep, leave, seat), tarik sudut bibir seperti tersenyum dan panjangkan bunyi "ii". Untuk /ɪ/ (ship, live, sit), rilekskan bibir dan ucapkan cepat di antara "i" dan "e".',
        pairs: [
          { a: 'sheep', b: 'ship', note: 'domba (/iː/) vs kapal (/ɪ/)' },
          { a: 'leave', b: 'live', note: 'berangkat (/iː/) vs tinggal (/ɪ/)' },
          { a: 'seat', b: 'sit', note: 'tempat duduk (/iː/) vs duduk (/ɪ/)' }
        ]
      },
      {
        id: 'g-vowel-u',
        symbol: '/uː/ vs /ʊ/',
        title: 'Vokal Panjang /uː/ vs Pendek /ʊ/ (fool vs full)',
        howTo: 'Untuk /uː/ (food, pool, fool), bulatkan bibir rapat ke depan dan panjangkan. Untuk /ʊ/ (good, pull, full), bibir lebih rileks dan bunyinya singkat.',
        pairs: [
          { a: 'fool', b: 'full', note: 'bodoh (/uː/) vs penuh (/ʊ/)' },
          { a: 'pool', b: 'pull', note: 'kolam (/uː/) vs tarik (/ʊ/)' },
          { a: 'Luke', b: 'look', note: 'Luke (/uː/) vs lihat (/ʊ/)' }
        ]
      },
      {
        id: 'g-ed',
        symbol: 'Akhiran -ed (/t/, /d/, /ɪd/)',
        title: '3 Cara Membaca Kata Kerja Berakhiran -ed',
        howTo: 'Akhiran -ed TIDAK selalu dibaca "ed"! (1) Dibaca /ɪd/ HANYA setelah bunyi t/d (wanted, needed). (2) Dibaca /t/ setelah bunyi tak bersuara p, k, s, sh, ch, f (walked, watched). (3) Dibaca /d/ setelah bunyi bersuara lainnya (played, cleaned).',
        pairs: [
          { a: 'worked', b: 'needed', note: 'worked (/t/) vs needed (/ɪd/)' },
          { a: 'watched', b: 'played', note: 'watched (/t/) vs played (/d/)' },
          { a: 'decided', b: 'cleaned', note: 'decided (/ɪd/) vs cleaned (/d/)' }
        ]
      },
      {
        id: 'g-sh-ch',
        symbol: '/ʃ/ vs /tʃ/',
        title: 'Membedakan "sh" dan "ch" (shoe vs chew)',
        howTo: '/ʃ/ (she, wash, sugar) adalah aliran udara halus terus-menerus seperti menyuruh diam ("ssshh"). /tʃ/ (chair, watch, cheese) diawali hentakan lidah seperti "c" cepat lalu lepas.',
        pairs: [
          { a: 'shoe', b: 'chew', note: 'sepatu (/ʃ/) vs mengunyah (/tʃ/)' },
          { a: 'wash', b: 'watch', note: 'mencuci (/ʃ/) vs menonton (/tʃ/)' },
          { a: 'share', b: 'chair', note: 'berbagi (/ʃ/) vs kursi (/tʃ/)' }
        ]
      },
      {
        id: 'g-silent',
        symbol: 'Silent Letters (Huruf Bisu)',
        title: 'Huruf yang Ditulis tetapi Tidak Dibaca',
        howTo: 'Banyak kata bahasa Inggris memiliki huruf sejarah yang tidak dilafalkan: k pada know/knife, w pada write/answer, h pada hour/honest, t pada listen/castle, b pada climb/subtle, p pada receipt.',
        pairs: [
          { a: 'knife', b: 'honest', note: 'silent k (/naɪf/) & silent h (/ˈɑːnɪst/)' },
          { a: 'listen', b: 'island', note: 'silent t (/ˈlɪsən/) & silent s (/ˈaɪlənd/)' },
          { a: 'receipt', b: 'Wednesday', note: 'silent p (/rɪˈsiːt/) & silent d (/ˈwenzdeɪ/)' }
        ]
      }
    ],

    /* ----------------------------------------------------------------------
       7. FRASA PERCAKAPAN SEHARI-HARI BERDASARKAN SITUASI
       ---------------------------------------------------------------------- */
    phrases: [
      {
        situation: 'Restoran',
        icon: '🍽️',
        items: [
          { en: 'A table for two, please.', id: 'Meja untuk dua orang, tolong.' },
          { en: 'Could we see the menu, please?', id: 'Bolehkah kami melihat menunya?' },
          { en: 'What is your house specialty?', id: 'Apa menu andalan di sini?' },
          { en: 'I am allergic to peanuts.', id: 'Saya alergi kacang tanah.' },
          { en: 'Could I have the bill, please?', id: 'Boleh minta tagihannya?' },
          { en: 'Everything was delicious, thank you!', id: 'Semuanya lezat, terima kasih!' }
        ]
      },
      {
        situation: 'Bandara',
        icon: '✈️',
        items: [
          { en: 'Where is the check-in counter for this flight?', id: 'Di mana loket check-in untuk penerbangan ini?' },
          { en: 'I would like a window seat, please.', id: 'Saya ingin kursi dekat jendela.' },
          { en: 'Which gate does my flight depart from?', id: 'Penerbangan saya berangkat dari pintu (gate) mana?' },
          { en: 'Is the flight on schedule or delayed?', id: 'Apakah penerbangan tepat waktu atau tertunda?' },
          { en: 'Where can I collect my baggage?', id: 'Di mana saya bisa mengambil bagasi saya?' },
          { en: 'I am here for tourism and will stay for five days.', id: 'Saya di sini untuk wisata dan menginap selama lima hari.' }
        ]
      },
      {
        situation: 'Sekolah',
        icon: '🏫',
        items: [
          { en: 'Excuse me, could you explain that point again?', id: 'Permisi, bisakah Anda menjelaskan poin itu lagi?' },
          { en: 'May I ask a question about the homework?', id: 'Bolehkah saya bertanya tentang PR-nya?' },
          { en: 'How do you pronounce this word?', id: 'Bagaimana cara melafalkan kata ini?' },
          { en: 'Could we work together on this assignment?', id: 'Bisakah kita mengerjakan tugas ini bersama?' },
          { en: 'When is the deadline for the essay?', id: 'Kapan batas waktu pengumpulan esainya?' },
          { en: 'Thank you for your helpful feedback!', id: 'Terima kasih atas masukan Anda yang membantu!' }
        ]
      },
      {
        situation: 'Belanja',
        icon: '🛍️',
        items: [
          { en: 'I am just looking around, thank you.', id: 'Saya hanya melihat-lihat dulu, terima kasih.' },
          { en: 'How much does this item cost?', id: 'Berapa harga barang ini?' },
          { en: 'Do you have this in a larger size?', id: 'Apakah ada ukuran yang lebih besar?' },
          { en: 'Where is the fitting room?', id: 'Di mana ruang pas / kamar ganti?' },
          { en: 'Can I pay by card or QR code?', id: 'Bisakah saya bayar dengan kartu atau kode QR?' },
          { en: 'Could I get a receipt, please?', id: 'Boleh saya minta struk belanjanya?' }
        ]
      },
      {
        situation: 'Perkenalan & Salam',
        icon: '🤝',
        items: [
          { en: 'Nice to meet you! My name is...', id: 'Senang bertemu denganmu! Nama saya...' },
          { en: 'Where are you originally from?', id: 'Anda aslinya berasal dari mana?' },
          { en: 'What do you enjoy doing in your spare time?', id: 'Apa yang suka kamu lakukan di waktu luang?' },
          { en: 'It was lovely talking to you.', id: 'Menyenangkan sekali berbincang denganmu.' },
          { en: 'Let us stay in touch!', id: 'Mari tetap saling berhubungan!' },
          { en: 'Have a wonderful weekend ahead!', id: 'Semoga akhir pekanmu menyenangkan!' }
        ]
      },
      {
        situation: 'Kesehatan & Bantuan',
        icon: '🩺',
        items: [
          { en: 'Excuse me, I think I am lost. Could you help me?', id: 'Permisi, sepertinya saya tersesat. Bisakah Anda membantu?' },
          { en: 'Where is the nearest pharmacy?', id: 'Di mana apotek terdekat?' },
          { en: 'I have a sore throat and a mild fever.', id: 'Saya sakit tenggorokan dan demam ringan.' },
          { en: 'Could you please call a doctor?', id: 'Tolong panggilkan dokter.' },
          { en: 'How often should I take this medicine?', id: 'Seberapa sering saya harus minum obat ini?' },
          { en: 'Thank you so much for your kindness.', id: 'Terima kasih banyak atas kebaikan Anda.' }
        ]
      }
    ]
  };
})();
