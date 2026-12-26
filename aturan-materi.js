const grammarRules = {
  "1a": {
    "functions": [
      "Identitas formal",
      "pertanyaan identitas formal"
    ],
    "attachment": "N",
    "subject": "one",
    "first": "none",
    "second": "cop",
    "ending": "Q",
    "note": "학생이었습니다 menyatakan identitas lampau. Untuk perintah dengan kopula, gunakan pola lain seperti 학생이 되세요."
  },
  "1b": {
    "functions": [
      "Menandai topik",
      "membangun kontras"
    ],
    "attachment": "N",
    "subject": "topic",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "은/는 tidak otomatis menandai pelaku. 저는 책이 있어요 memuat topik 저는 dan subjek gramatikal 책이."
  },
  "2a": {
    "functions": [
      "Menamai benda atau orang",
      "menanyakan identitas lewat intonasi"
    ],
    "attachment": "N",
    "subject": "one",
    "first": "none",
    "second": "cop",
    "ending": "Q",
    "note": "학생이에요? tetap memakai bentuk yang sama. Untuk lampau, gunakan 학생이었어요."
  },
  "2b": {
    "functions": [
      "Menyangkal identitas"
    ],
    "attachment": "N+A",
    "subject": "one",
    "first": "none",
    "second": "free",
    "ending": "Q",
    "note": "아니다 berkonjugasi sebagai 아니다 → 아니에요 → 아니었어요. Nomina yang disangkal lazim memakai 이/가."
  },
  "3a": {
    "functions": [
      "Menyatakan keberadaan",
      "menyatakan kepemilikan"
    ],
    "attachment": "N+V/A",
    "subject": "exist",
    "first": "none",
    "second": "free",
    "ending": "Q",
    "note": "Keberadaan dapat berubah menurut waktu. 열쇠가 있었어요 = kuncinya dulu ada. Untuk instruksi “simpan kuncinya” pakai 두세요."
  },
  "3b": {
    "functions": [
      "Menandai lokasi keberadaan",
      "menandai tujuan gerak"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "집에 오세요 dan 집에 갑시다 sah karena 에 hanya menandai tujuan. Lokasi tindakan aktif memakai 에서."
  },
  "4a": {
    "functions": [
      "Pernyataan dan pertanyaan sopan",
      "instruksi atau ajakan lewat konteks"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "B",
    "note": "Sekadar mengganti intonasi bisa mengubah 가요 menjadi pertanyaan. 가요 juga bisa mengajak. Adjektiva keadaan tidak otomatis menjadi instruksi."
  },
  "4b": {
    "functions": [
      "Menandai objek tindakan"
    ],
    "attachment": "N",
    "subject": "obj",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "책을 읽으세요 tetap bisa menjadi perintah. Batasannya ada pada predikat yang menerima objek, bukan pada partikel."
  },
  "5a": {
    "functions": [
      "Menandai tanggal, jam, dan waktu tertentu"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "어제·오늘·내일 umumnya tanpa 에. 두 시간 lebih sering berarti durasi, bukan titik waktu."
  },
  "5b": {
    "functions": [
      "Menyatakan peristiwa lampau atau keadaan yang sudah terjadi"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "past",
    "ending": "Q",
    "note": "Pada perintah langsung, jangan tempelkan lampau ke tindakan yang diminta. 했어요? sah sebagai pertanyaan lampau."
  },
  "6a": {
    "functions": [
      "Pernyataan formal",
      "pertanyaan formal"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "Formal tidak sama dengan memerintah. 보고합니다 adalah laporan. 보고하십시오 adalah instruksi."
  },
  "6b": {
    "functions": [
      "Tempat aktivitas",
      "asal perjalanan"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "회사에서 나왔어요 bisa berarti keluar dari kantor. 회사에서 일해요 memakai tempat aktivitas. Verba menentukan bacaannya."
  },
  "7a": {
    "functions": [
      "Perubahan bentuk sejumlah dasar kata berakhiran ㅂ"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "inf",
    "ending": "B",
    "note": "Batasannya ditentukan oleh kata dasar dan akhiran yang menyusul. 도와주세요 berfungsi sebagai permintaan karena adanya -아/어 주세요."
  },
  "7b": {
    "functions": [
      "Negasi tindakan",
      "negasi keadaan"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "Untuk larangan, pilih -지 마세요. 안 했어요 menyatakan suatu aksi tidak dilakukan pada waktu lampau."
  },
  "8a": {
    "functions": [
      "Menghormati subjek",
      "dasar bagi beberapa bentuk permintaan sopan"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "B",
    "note": "Guru bisa menjadi penerima yang dihormati dalam 선생님께 드려요 tanpa menjadi subjek. -시- menghormati subjek, bukan objek."
  },
  "8b": {
    "functions": [
      "Menyambung sifat",
      "menyambung tindakan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "Dalam daftar fakta, depan dapat membawa -았/었-. Dalam rangkaian tindakan, waktu sering cukup di akhir. Untuk ajakan: 밥을 먹고 갑시다."
  },
  "9a": {
    "functions": [
      "Meminta barang",
      "meminta jumlah tertentu"
    ],
    "attachment": "N",
    "subject": "hear",
    "first": "none",
    "second": "request",
    "ending": "C",
    "note": "주세요 sendiri merupakan permintaan atas barang. Untuk menyatakan sudah memberi, gunakan 줬어요 atau 드렸어요 sesuai pihak."
  },
  "9b": {
    "functions": [
      "Menghubungkan nomina",
      "menandai pendamping kegiatan"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "Dalam 문장 친구하고 가세요, yang menerima perintah adalah lawan bicara. 친구 adalah pendamping, bukan subjek tambahan."
  },
  "10a": {
    "functions": [
      "Reaksi atas temuan baru",
      "penilaian spontan"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "-았/었네요 bisa bereaksi terhadap kejadian lampau. Gunakan -거든요 untuk memberi alasan, -잖아요 untuk mengingatkan."
  },
  "10b": {
    "functions": [
      "Meminta tindakan",
      "meminta bantuan untuk orang lain"
    ],
    "attachment": "V",
    "subject": "hear",
    "first": "bare",
    "second": "request",
    "ending": "C",
    "note": "Kata kerja sebelum 주다 menyebut bantuan yang diminta. 열어 줬어요 sah sebagai laporan, tetapi sudah bukan bentuk permintaan -아/어 주세요."
  },
  "11a": {
    "functions": [
      "Keharusan",
      "kewajiban sesuai aturan atau kebutuhan"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "Waktu kewajiban muncul di 되다 seperti 해야 됐어요. Untuk hal yang dulu seharusnya dilakukan tetapi terlewat, cek 했어야 했는데."
  },
  "11b": {
    "functions": [
      "Janji",
      "kesediaan spontan pembicara"
    ],
    "attachment": "V",
    "subject": "speaker",
    "first": "bare",
    "second": "future",
    "ending": "X",
    "note": "Dalam jawaban berupa janji, pelaku harus saya atau kami. 제가 할게요 berarti “Saya yang akan melakukannya”. Untuk menanyakan kesediaan lawan bicara, gunakan 해 주시겠어요?"
  },
  "12a": {
    "functions": [
      "Sarana",
      "alat atau cara"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "버스로 갔어요 dan 버스로 가세요 sama-sama sah. Nomina sarana sendiri tidak punya penanda waktu."
  },
  "12b": {
    "functions": [
      "Menjelaskan penyebab suatu hasil"
    ],
    "attachment": "V/A",
    "subject": "either",
    "first": "cause",
    "second": "free",
    "ending": "reasonEPS",
    "note": "Dalam soal EPS, pisahkan sebab dari urutan. 비가 와서 늦었어요 menjelaskan sebab. Untuk perintah atau ajakan berdasarkan alasan, gunakan -(으)니까. Bandingkan Bab 19 untuk urutan."
  },
  "13a": {
    "functions": [
      "Rencana",
      "perkiraan keadaan atau peristiwa"
    ],
    "attachment": "V/A",
    "subject": "plan",
    "first": "forecast",
    "second": "future",
    "ending": "Q",
    "note": "Pada versi lampau, -(으)ㄹ 거였어요 menggambarkan rencana yang dulu ada. -ㄹ게요 dipilih untuk komitmen pembicara kepada lawan bicara."
  },
  "13b": {
    "functions": [
      "Tidak mampu",
      "tindakan terhalang keadaan"
    ],
    "attachment": "V",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "못 갔어요 menaruh waktu di predikat. Larangan langsung biasanya 가지 마세요, bukan bentuk laporan 못 가요."
  },
  "14a": {
    "functions": [
      "Menandai arah",
      "orientasi gerak"
    ],
    "attachment": "N",
    "subject": "freeS",
    "first": "none",
    "second": "free",
    "ending": "B",
    "note": "오른쪽으로 가세요 menunjukkan arah. 오른쪽에 있어요 menunjukkan posisi."
  },
  "14b": {
    "functions": [
      "Permintaan atau instruksi sopan",
      "pernyataan yang menghormati subjek"
    ],
    "attachment": "V/A",
    "subject": "hear",
    "first": "bare",
    "second": "honorific",
    "ending": "C",
    "note": "Dalam fungsi instruksi, -세요 meminta tindakan sekarang atau nanti. 바쁘세요? dan 오셨어요? menunjukkan penggunaan -시- pada pertanyaan atau pernyataan hormat dengan acuan waktu berbeda."
  },
  "15a": {
    "functions": [
      "Keadaan masih memakai atau membawa sesuatu"
    ],
    "attachment": "V",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "양복을 입고 있었어요 menunjukkan keadaan lampau. Perintah untuk mengenakan atau mempertahankan keadaan memakai bentuk seperti 입으세요 atau 입고 계세요 sesuai maksud."
  },
  "15b": {
    "functions": [
      "Mewatasi nomina dengan sifat",
      "membedakan ciri benda"
    ],
    "attachment": "A",
    "subject": "mod",
    "first": "adj",
    "second": "free",
    "ending": "B",
    "note": "작은 상자를 고르세요 sah. Jika yang dimaksud keadaan lampau, bentuk seperti 작았던 dapat dipakai dengan fungsi berbeda."
  },
  "16a": {
    "functions": [
      "Keinginan pembicara",
      "pertanyaan tentang keinginan lawan bicara"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "Keinginan orang ketiga lazim dilaporkan dengan -고 싶어 하다. 가고 싶었어요 adalah keinginan lampau, bukan peristiwa pergi."
  },
  "16b": {
    "functions": [
      "Kontras",
      "pengakuan sebelum menyampaikan hal lain"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "피곤하지만 같이 갑시다 sah. Periksa apakah kontras ada atau dua ciri sekadar ditambahkan dengan -고."
  },
  "17a": {
    "functions": [
      "Waktu suatu tindakan/keadaan",
      "titik atau rentang acuan"
    ],
    "attachment": "V/A",
    "subject": "either",
    "first": "when",
    "second": "free",
    "ending": "B",
    "note": "도착할 때 dan 도착했을 때 punya fokus berbeda. Tidak perlu menambahkan -겠- untuk menyatakan waktu mendatang."
  },
  "17b": {
    "functions": [
      "Niat",
      "rencana dalam pertimbangan atau pernah direncanakan"
    ],
    "attachment": "V",
    "subject": "linked",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "가려고 했어요 menempatkan lampau pada 하다. Maknanya tidak menjamin bahwa orang itu benar-benar pergi."
  },
  "18a": {
    "functions": [
      "Menominalkan tindakan",
      "menjadikan kegiatan sebagai subjek atau objek"
    ],
    "attachment": "V",
    "subject": "noun",
    "first": "relative",
    "second": "free",
    "ending": "B",
    "note": "Untuk tindakan selesai, bentuknya -(으)ㄴ 것, dan untuk rencana/dampak yang diproyeksikan -(으)ㄹ 것. Pilih berdasarkan waktu relatif."
  },
  "18b": {
    "functions": [
      "Ajakan",
      "tawaran",
      "pertanyaan perkiraan"
    ],
    "attachment": "V/A",
    "subject": "question",
    "first": "forecast",
    "second": "future",
    "ending": "C",
    "note": "같이 갈까요? berfungsi sebagai ajakan. 제가 갈까요? tawaran. 비가 올까요? pertanyaan perkiraan. Ketiganya berakhir dalam bentuk tanya."
  },
  "19a": {
    "functions": [
      "Mencoba melakukan tindakan",
      "mengecek hasil lewat percobaan"
    ],
    "attachment": "V",
    "subject": "linked",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "먹어 보세요 sah sebagai permintaan mencoba. 먹어 봤어요 menyatakan pengalaman lampau."
  },
  "19b": {
    "functions": [
      "Merangkai langkah",
      "memakai hasil atau cara dari langkah pertama"
    ],
    "attachment": "V",
    "subject": "sequence",
    "first": "cause",
    "second": "free",
    "ending": "B",
    "note": "Instruksi cuci lalu potong dapat memakai 씻어서 자르세요. Untuk arti alasan gunakan aturan 12b. Waktu biasa di predikat akhir."
  },
  "20a": {
    "functions": [
      "Tindakan sedang berlangsung pada waktu acuan"
    ],
    "attachment": "V",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "읽고 있었어요 menempatkan proses di masa lampau. Untuk menyuruh mempertahankan kegiatan, bentuk seperti 계속 읽고 계세요 dapat muncul."
  },
  "20b": {
    "functions": [
      "Pilihan diri",
      "pertanyaan tentang pilihan lawan bicara"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "bare",
    "second": "future",
    "ending": "choice",
    "note": "저는 갈래요? biasanya tidak dimaksudkan untuk menanyakan pilihan sendiri. Dalam pertanyaan pemilihan, pelakunya lazim lawan bicara."
  },
  "21a": {
    "functions": [
      "Syarat",
      "pemicu yang berulang atau mungkin terjadi"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "끝났으면 연락하세요 memakai lampau untuk syarat yang mungkin sudah terpenuhi. Dalam syarat mendatang biasa, pakai 끝나면 tanpa -겠-."
  },
  "21b": {
    "functions": [
      "Larangan langsung yang sopan"
    ],
    "attachment": "V",
    "subject": "hear",
    "first": "bare",
    "second": "request",
    "ending": "C",
    "note": "-지 말자 adalah ajakan untuk tidak melakukan sesuatu. -지 마세요 menujukan larangan pada lawan bicara."
  },
  "22a": {
    "functions": [
      "Alasan",
      "setelah mencoba lalu menemukan sesuatu"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "Pada fungsi alasan, lampau bisa seperti 끝났으니까. Pada fungsi temuan, fokus ada pada peristiwa di akhir seperti 가 보니까 문이 닫혀 있었어요."
  },
  "22b": {
    "functions": [
      "Urutan sesudah tindakan A selesai",
      "sesudah suatu waktu"
    ],
    "attachment": "V/N",
    "subject": "either",
    "first": "complete",
    "second": "free",
    "ending": "B",
    "note": "A tetap memakai bentuk pewatas selesai meski B akan terjadi besok. 밥을 먹은 후에 갑시다 sah."
  },
  "23a": {
    "functions": [
      "Memberi latar sebelum permintaan, pertanyaan, atau penjelasan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "어제 갔는데 … dapat memberi latar lampau. Nomina memakai -인데. Kejadian pertama tidak harus menjadi penyebab kedua."
  },
  "23b": {
    "functions": [
      "Konfirmasi",
      "mengajak menyepakati informasi"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "갔지요? mengonfirmasi lampau. 가겠지요? dapat mengonfirmasi perkiraan. Instruksi langsung memiliki akhiran tersendiri."
  },
  "24a": {
    "functions": [
      "Tujuan dari tindakan utama"
    ],
    "attachment": "V",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "R",
    "note": "Rencana yang akan tercapai sudah tersirat, sehingga gunakan 받으려고, bukan 받겠으려고. Untuk menyuruh orang melakukan sesuatu demi tujuan, -기 위해(서) sering lebih alami."
  },
  "24b": {
    "functions": [
      "Syarat cukup",
      "prosedur sederhana",
      "izin praktis"
    ],
    "attachment": "V/A",
    "subject": "freeS",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "이것만 제출하면 돼요 menjawab prosedur. Perintah langsung cukup 제출하세요. 제출하면 됐어요 dapat merujuk aturan yang cukup di masa lalu."
  },
  "25a": {
    "functions": [
      "Tujuan perpindahan"
    ],
    "attachment": "V",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Predikat utama mesti menunjukkan gerak yang sesuai, seperti 가다/오다. 같이 밥 먹으러 갑시다 sah."
  },
  "25b": {
    "functions": [
      "Sebab netral",
      "alasan yang dijelaskan sebagai fakta"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "F",
    "note": "-았/었기 때문에 boleh. Perintah atau ajakan tidak otomatis salah secara gramatikal. Dalam dialog soal dasar, -(으)니까 sering lebih idiomatis untuk alasan yang langsung mengantar instruksi. Cari ragam dan tujuan dialog."
  },
  "26a": {
    "functions": [
      "Izin",
      "sesuatu diperbolehkan atau dapat diterima"
    ],
    "attachment": "V/A",
    "subject": "permission",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "들어가도 됐어요 melaporkan izin di masa lalu. 들어가도 돼요? meminta izin. Untuk memberi instruksi langsung gunakan 들어가세요."
  },
  "26b": {
    "functions": [
      "Kontras",
      "perbedaan antara dua keadaan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "Kontras bisa mengantarkan ajakan: 좁은데 같이 앉을까요? Jika konteksnya hanya pengantar permintaan, baca sebagai fungsi latar pada 23a."
  },
  "27a": {
    "functions": [
      "Mewatasi nomina dengan tindakan sekarang atau kebiasaan"
    ],
    "attachment": "V",
    "subject": "mod",
    "first": "relative",
    "second": "free",
    "ending": "B",
    "note": "-는 bukan pilihan default untuk aksi yang jelas sudah selesai. 읽는 책과 읽은 책 berbeda waktu relatif, bukan waktu seluruh kalimat."
  },
  "27b": {
    "functions": [
      "Pernah mencoba",
      "pernah mengalami tindakan"
    ],
    "attachment": "V",
    "subject": "linked",
    "first": "bare",
    "second": "past",
    "ending": "Q",
    "note": "Jika belum pernah, pakai 해 본 적이 없어요. Jika menyuruh mencoba, ubah akhir menjadi 해 보세요."
  },
  "28a": {
    "functions": [
      "Urutan setelah aksi pertama tuntas"
    ],
    "attachment": "V",
    "subject": "sequence",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Waktu biasanya cukup ditaruh di akhir. Bandingkan dengan -면서 yang berarti bersamaan dan -자마자 yang menekankan jeda sangat pendek."
  },
  "28b": {
    "functions": [
      "Tahu cara",
      "tidak tahu cara atau belum terampil"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "Bentuk -았/었- pada 알다 dapat merujuk pengetahuan dulu. -는 줄 알았어요 biasanya “saya kira sedang/biasa…”, bukan keterampilan."
  },
  "29a": {
    "functions": [
      "Kemampuan",
      "kemungkinan atau kesempatan"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "할 수 있었어요 menyatakan bisa di masa lampau tanpa menjamin tindakan terjadi pada semua konteks. Perintah untuk melakukan pakai akhiran lain."
  },
  "29b": {
    "functions": [
      "Larangan",
      "kondisi yang tidak dapat diterima"
    ],
    "attachment": "V/A",
    "subject": "rule",
    "first": "bare",
    "second": "free",
    "ending": "C",
    "note": "Secara bentuk ini pernyataan atau pertanyaan; fungsinya bisa melarang. Bandingkan 만지면 안 돼요 dengan larangan langsung 만지지 마세요."
  },
  "30a": {
    "functions": [
      "Dugaan tentang apa yang terjadi",
      "kesan atau perkiraan"
    ],
    "attachment": "V/A/N",
    "subject": "mod",
    "first": "relative",
    "second": "free",
    "ending": "Q",
    "note": "V-는 untuk sedang/rutin, V-(으)ㄴ untuk selesai, V-(으)ㄹ untuk prospektif. A kini pakai -(으)ㄴ dan N pakai -인."
  },
  "30b": {
    "functions": [
      "Menilai suatu tindakan mudah atau sulit dilakukan",
      "Menunjukkan hasil yang mudah terjadi dengan -기 쉽다"
    ],
    "attachment": "V",
    "subject": "noun",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "잃어버리기 쉬워요 dapat berarti “mudah hilang”. 읽기 어려웠어요 memberi penilaian lampau."
  },
  "31a": {
    "functions": [
      "Kesan tampak",
      "dugaan dari penampilan"
    ],
    "attachment": "A",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "피곤해 보였어요 merujuk pengamatan lampau. 피곤해 보여요 menilai kesan kini. Tindakan mencoba memakai V-아/어 보다."
  },
  "31b": {
    "functions": [
      "Menyatakan cara",
      "menyatakan hasil yang dituju"
    ],
    "attachment": "A",
    "subject": "freeS",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "짧게 잘랐어요 membahas hasil potong di masa lalu. 짧게 자르세요 meminta hasil tertentu. 큰 dan 크게 berbeda fungsi."
  },
  "32a": {
    "functions": [
      "Mengingatkan informasi",
      "meminta pengakuan atas fakta"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "했잖아요 boleh untuk masa lalu. 갈 거잖아요 memakai bentuk rencana. Nada dapat mengoreksi atau menegur."
  },
  "32b": {
    "functions": [
      "Melakukan tindakan sambil meninggalkan hasil",
      "menyiapkan lebih dahulu"
    ],
    "attachment": "V",
    "subject": "linked",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "열어 놓았어요 untuk tindakan lampau, 열어 놓을게요 untuk janji, 열어 놓으세요 untuk permintaan. 열려 있어요 hanya menyatakan keadaan."
  },
  "33a": {
    "functions": [
      "Menilai kecenderungan",
      "memberi perbandingan relatif"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "relative",
    "second": "free",
    "ending": "Q",
    "note": "A kini 비싼 편, V kini 자주 가는 편, V lampau sering 갔던 편 dalam konteks kebiasaan dulu. Waktu dapat muncul pula pada 이다."
  },
  "33b": {
    "functions": [
      "Memberi penjelasan baru",
      "menambahkan alasan dalam dialog"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "Q",
    "note": "Di akhir kalimat, -거든요 merupakan penjelasan. Pada bentuk penghubung -거든 tanpa 요, seperti 도착하거든 연락하세요, makna dan batasannya berbeda."
  },
  "34a": {
    "functions": [
      "Melaporkan pengamatan yang diingat",
      "menyajikan pengamatan untuk memancing respons"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "retrospective",
    "ending": "Q",
    "note": "-던데요 sudah membawa sudut pandang retrospektif. -았/었던데요 menandai peristiwa yang selesai. Bentuk ini bukan perintah."
  },
  "34b": {
    "functions": [
      "Melaporkan pernyataan orang lain"
    ],
    "attachment": "V/A/N",
    "subject": "quote",
    "first": "quote",
    "second": "free",
    "ending": "Q",
    "note": "Isi kutipan bisa lampau, kini, atau rencana. Waktu pelaporan pada 하다 independen. Untuk kutipan perintah/ajakan, gunakan -(으)라고/-자고."
  },
  "35a": {
    "functions": [
      "Mengajak lawan bicara melakukan sesuatu bersama"
    ],
    "attachment": "V",
    "subject": "inclusive",
    "first": "bare",
    "second": "request",
    "ending": "C",
    "note": "-읍시다/-ㅂ시다 sendiri merupakan akhiran ajakan. Ajakan rencana dapat didahului 내일, tanpa memasukkan -겠- ke akhiran."
  },
  "35b": {
    "functions": [
      "Menerangkan nomina dengan tindakan mendatang",
      "menerangkan nomina dengan keadaan yang diperkirakan"
    ],
    "attachment": "V/A",
    "subject": "mod",
    "first": "relative",
    "second": "free",
    "ending": "B",
    "note": "내일 쓸 공구를 준비했어요 memiliki tindakan rencana di pewatas dan kejadian lampau di predikat utama."
  },
  "36a": {
    "functions": [
      "Mewatasi nomina dengan tindakan selesai"
    ],
    "attachment": "V",
    "subject": "mod",
    "first": "complete",
    "second": "free",
    "ending": "B",
    "note": "검사한 상품을 보내세요 tetap dapat memuat instruksi. Tindakan “memeriksa” selesai relatif terhadap tindakan pengiriman."
  },
  "36b": {
    "functions": [
      "Tekad atau kesediaan",
      "dugaan",
      "pertanyaan permintaan sopan"
    ],
    "attachment": "V/A",
    "subject": "modalPerson",
    "first": "modal",
    "second": "modalEnd",
    "ending": "modalRequest",
    "note": "Tekad umumnya tindakan pembicara; dugaan bebas mengenai pihak lain. -았/었겠- menduga masa lalu. 도와주시겠어요? permintaan berbentuk tanya, bukan akhiran imperatif."
  },
  "37a": {
    "functions": [
      "Konsesi faktual",
      "syarat yang tidak mengubah hasil"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "A bisa memuat -았/었- dalam bentuk seperti 늦었어도 bila waktunya sudah lampau. Gunakan -아/어도 untuk keadaan nyata maupun kemungkinan; -더라도 kerap menekankan pengandaian."
  },
  "37b": {
    "functions": [
      "Mengutip ajakan",
      "mengutip ajakan negatif"
    ],
    "attachment": "V",
    "subject": "quote",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "Ajakan ada di ujaran yang dikutip. 했어요 melaporkan pada masa lampau; 같이 가자고 할 거예요 melaporkan rencana menyampaikan ajakan."
  },
  "38a": {
    "functions": [
      "Dua tindakan serentak",
      "dua sifat sekaligus",
      "pertentangan yang terlihat dari konteks"
    ],
    "attachment": "V/A",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Pada fungsi sambil, satu orang biasanya melakukan dua kegiatan. Pada fungsi kontras seperti 알면서 왜 물어요?, yang diuji ialah pertentangan antara tahu dan masih bertanya. Untuk dua pelaku berbeda yang kegiatannya tumpang tindih, pilih -는 동안."
  },
  "38b": {
    "functions": [
      "Menandai proses yang sedang berlangsung"
    ],
    "attachment": "V/N",
    "subject": "one",
    "first": "relative",
    "second": "free",
    "ending": "Q",
    "note": "수리하는 중이었어요 ialah proses pada titik lampau. 점검 중 tidak butuh -는 karena 점검 adalah nomina kegiatan."
  },
  "39a": {
    "functions": [
      "Mengutip perintah",
      "mengutip larangan"
    ],
    "attachment": "V",
    "subject": "quote",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "Perintah berada di isi kutipan. 가지 말라고 했어요 mengutip larangan, sementara 가지 말자고 했어요 mengutip ajakan negatif."
  },
  "39b": {
    "functions": [
      "Menyatakan B mendahului tindakan A",
      "menandai waktu relatif"
    ],
    "attachment": "V/N",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "퇴근하기 전에 정리했어요 / 정리할 거예요 / 정리하세요 semuanya sah. Predikat akhir memberi waktu atau modus kalimat."
  },
  "40a": {
    "functions": [
      "Mengganti aktivitas atau orang/benda",
      "menyatakan imbal balik"
    ],
    "attachment": "V/N",
    "subject": "typically",
    "first": "relative",
    "second": "free",
    "ending": "B",
    "note": "V-는 대신에 menunjukkan pengganti tindakan. N 대신에 berarti “sebagai ganti N”. Saat dua kegiatan berlangsung, pilih -(으)면서."
  },
  "40b": {
    "functions": [
      "Menyampaikan dugaan dari petunjuk"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "quote",
    "second": "free",
    "ending": "Q",
    "note": "퇴근했나 봐요 menduga aksi sudah selesai; 비가 오나 봐요 menduga sedang terjadi. Dugaan biasa tentang masa depan dapat memakai -(으)ㄹ 것 같다."
  },
  "41a": {
    "functions": [
      "Menawarkan pilihan",
      "menyatakan kegiatan alternatif"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "전화하거나 이메일을 보내세요 menyajikan dua perintah sebagai pilihan. Pengulangan -거나 boleh jika tiap alternatif diutarakan."
  },
  "41b": {
    "functions": [
      "Prasyarat",
      "kondisi yang harus dipenuhi demi hasil"
    ],
    "attachment": "V/A",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "R",
    "note": "신청해야 참가할 수 있어요 menekankan syarat. Kalau hanya menyampaikan kewajiban sendirian, pilih 신청해야 돼요."
  },
  "42a": {
    "functions": [
      "Kekhawatiran",
      "alasan mengambil langkah antisipasi"
    ],
    "attachment": "V/A",
    "subject": "either",
    "first": "worry",
    "second": "free",
    "ending": "R",
    "note": "늦을까 봐 뛰었어요: khawatirnya bisa baru/ada sebelumnya, tindakan utama lampau. Sudah terjadi dapat diduga dengan bentuk seperti 잊었을까 봐."
  },
  "42b": {
    "functions": [
      "Mengutip pertanyaan terbuka atau ya/tidak"
    ],
    "attachment": "V/A/N",
    "subject": "quote",
    "first": "quote",
    "second": "free",
    "ending": "Q",
    "note": "갔느냐고 물었어요 mengutip pertanyaan lampau. 언제 갈 거냐고 물었어요 mengutip rencana. Pertanyaan di dalam kutipan tidak mengharuskan klausa utama tanya."
  },
  "43a": {
    "functions": [
      "Dugaan sebagai latar",
      "kontras dengan keadaan atau saran"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "worry",
    "second": "free",
    "ending": "B",
    "note": "추울 텐데 옷을 챙기세요 sah. -았/었을 텐데 menebak sesuatu yang terjadi atau semestinya terjadi sebelum titik acuan."
  },
  "43b": {
    "functions": [
      "Dugaan tentatif",
      "perkiraan saat menanggapi orang lain"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "worry",
    "second": "free",
    "ending": "Q",
    "note": "도착했을걸요 boleh untuk dugaan lampau. 갈걸요 adalah dugaan, 갈 걸 그랬어요 adalah penyesalan dan penggunaan 걸 berbeda."
  },
  "44a": {
    "functions": [
      "Tekad pembicara untuk bertindak",
      "Penilaian tentang apa yang diperlukan"
    ],
    "attachment": "V/A",
    "subject": "need",
    "first": "bare",
    "second": "need",
    "ending": "X",
    "note": "해야겠어요 berbeda dari 해야 돼요 yang dapat menyampaikan kewajiban umum. Untuk menyesal atas kelalaian lampau, gunakan 했어야 했는데."
  },
  "44b": {
    "functions": [
      "Tujuan atau hasil yang ingin tercapai",
      "batas atau tingkat"
    ],
    "attachment": "V/A",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "볼 수 있도록 크게 쓰세요 sah, sekalipun pelaku melihat berbeda dari penulis. 밤새도록 memakai fungsi durasi/batas, bukan tujuan."
  },
  "45a": {
    "functions": [
      "Sedang mempertimbangkan rencana",
      "niat yang belum tetap"
    ],
    "attachment": "V",
    "subject": "speaker",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "갈까 했어요 menggambarkan pertimbangan masa lampau. Keputusan yang sudah dibuat memakai 가기로 했어요."
  },
  "45b": {
    "functions": [
      "Menolak tindakan pertama",
      "menawarkan pilihan pengganti"
    ],
    "attachment": "V",
    "subject": "typically",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "기다리지 말고 들어오세요 dan 걷지 말고 버스를 탑시다 sah. Pilih alternatif yang dapat dilakukan."
  },
  "46a": {
    "functions": [
      "Pengalaman pernah atau belum pernah"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "complete",
    "second": "free",
    "ending": "Q",
    "note": "간 적이 없었어요 menempatkan ketiadaan pengalaman pada waktu acuan lampau. Pergi untuk pengalaman baru dapat dipakai dalam pola lain, misalnya 가 봅시다."
  },
  "46b": {
    "functions": [
      "Menyuruh, membiarkan, atau menyebabkan",
      "mengubah keadaan"
    ],
    "attachment": "V/A",
    "subject": "causeS",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Dalam 직원에게 청소하게 했어요, atasan adalah penyebab, pegawai pelaku. Bentuk seperti 조용하게 하세요 bisa memberi instruksi agar kondisi tercapai."
  },
  "47a": {
    "functions": [
      "Dua kejadian tumpang tindih",
      "ukuran durasi"
    ],
    "attachment": "V/N",
    "subject": "either",
    "first": "relative",
    "second": "free",
    "ending": "B",
    "note": "제가 설명하는 동안 메모하세요 sah, subjeknya berbeda. Pada pola inti pilih 설명하는 동안, tanpa menambahkan -겠-."
  },
  "47b": {
    "functions": [
      "Keputusan",
      "kesepakatan",
      "ketetapan yang direncanakan"
    ],
    "attachment": "V",
    "subject": "linked",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "했어요 memuat waktu keputusan. 만나지 않기로 했어요 memutuskan untuk tidak bertemu; 만나기로 하지 않았어요 berarti keputusan untuk bertemu tidak dibuat."
  },
  "48a": {
    "functions": [
      "Berubah menjadi keadaan baru",
      "bentuk pasif untuk sejumlah verba"
    ],
    "attachment": "A/V",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "따뜻해졌어요 ialah perubahan lampau. 따뜻해질 거예요 perkiraan masa depan. Kesan dari tampilan memakai 따뜻해 보여요."
  },
  "48b": {
    "functions": [
      "Hasil yang dipandang baik berkat penyebab"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "relative",
    "second": "free",
    "ending": "R",
    "note": "도와준 덕분에 memakai peristiwa selesai; 계속 도와주는 덕분에 memakai dukungan berlangsung. Kalimat lazim menyampaikan manfaat, bukan menyuruh."
  },
  "49a": {
    "functions": [
      "Kenangan tindakan berulang atau belum tuntas",
      "keadaan yang diingat"
    ],
    "attachment": "V/A",
    "subject": "mod",
    "first": "retrospective",
    "second": "free",
    "ending": "B",
    "note": "읽던 책을 가져오세요 sah. 읽던 menyoroti proses atau kebiasaan; 읽었던 membawa jejak aksi lampau. 책 yang dibaca sampai selesai bisa disampaikan dengan 다 읽은 책."
  },
  "49b": {
    "functions": [
      "Sebab berupa aktivitas",
      "upaya atau dampak karena sibuk melakukan A"
    ],
    "attachment": "V",
    "subject": "same",
    "first": "bare",
    "second": "reported",
    "ending": "X",
    "note": "Untuk pola ujian, subjek A dan B sama, dan A tidak menerima -았/었- atau -겠-. B melaporkan akibat atau usaha. Perintah dan ajakan tidak dipakai dalam konstruksi standar ini."
  },
  "50a": {
    "functions": [
      "Alih tindakan di tengah proses",
      "kejadian muncul saat A berlangsung"
    ],
    "attachment": "V/A",
    "subject": "sequence",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "가다가 전화하세요 dapat meminta tindakan saat dalam perjalanan. Untuk tindakan pertama yang selesai lalu beralih, cek 갔다가."
  },
  "50b": {
    "functions": [
      "Menyingkat kutipan pernyataan, ajakan, perintah, atau pertanyaan"
    ],
    "attachment": "V/A/N",
    "subject": "quote",
    "first": "quote",
    "second": "free",
    "ending": "Q",
    "note": "Cek isi ujaran asli. 먹는대요 mengutip pernyataan bahwa seseorang makan. 먹으래요 menyampaikan suruhan makan. 먹재요 melaporkan ajakan makan. 먹느냬요 melaporkan pertanyaan apakah seseorang makan."
  },
  "51a": {
    "functions": [
      "A selesai lalu beralih",
      "melakukan A lalu membaliknya"
    ],
    "attachment": "V",
    "subject": "sequence",
    "first": "complete",
    "second": "free",
    "ending": "B",
    "note": "Di sini -았/었- bagian pola. 들렀다가 오세요 memuat kejadian singgah yang masih mendatang, tetapi selesai sebelum kegiatan berikutnya."
  },
  "51b": {
    "functions": [
      "Pernyataan, pertanyaan, perintah, atau ajakan dalam ragam akrab"
    ],
    "attachment": "V/A/N",
    "subject": "one",
    "first": "single",
    "second": "free",
    "ending": "B",
    "note": "먹어, 먹었어?, 먹자, 먹지 마 mempunyai modus berbeda. Pilih ragam dari hubungan sosial, bukan hanya usia."
  },
  "52a": {
    "functions": [
      "Menyesali tindakan yang terlewat",
      "Menyayangkan keadaan yang tidak sesuai harapan"
    ],
    "attachment": "V/A",
    "subject": "regret",
    "first": "regret",
    "second": "regretResult",
    "ending": "Q",
    "note": "Bentuk -았/었- merupakan bagian pola. 잊었어요 dapat menjelaskan apa yang membuat tindakan terlewat. Untuk kebutuhan saat ini, pilih 해야겠어요."
  },
  "52b": {
    "functions": [
      "Mengukur waktu yang berlalu sejak suatu peristiwa"
    ],
    "attachment": "V",
    "subject": "exp",
    "first": "complete",
    "second": "free",
    "ending": "Q",
    "note": "입사한 지 dua bulan berfokus durasi. Dengan partikel atau posisi berbeda, pertanyaan “sudah berapa lama” lazim memakai 얼마나 됐어요?."
  },
  "53a": {
    "functions": [
      "Temuan atau hasil langsung setelah pengalaman lampau"
    ],
    "attachment": "V",
    "subject": "observe",
    "first": "priorEvent",
    "second": "observedResult",
    "ending": "R",
    "note": "-았/었- adalah bagian pola ini. Untuk kegiatan yang belum dicoba, 확인해 보면 cocok untuk dugaan hasil. -더니 lebih lazim saat menghubungkan pengamatan tentang pihak lain atau keadaan luar dengan perkembangan berikut."
  },
  "53b": {
    "functions": [
      "Menunjukkan keadaan yang bertahan setelah perubahan selesai"
    ],
    "attachment": "V",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "문이 열려 있었어요 menentukan waktu keadaan di 있다. Perintah seperti 앉아 계세요 dapat menjaga keadaan dengan bentuk hormat yang sesuai."
  },
  "54a": {
    "functions": [
      "Instruksi",
      "pengaturan agar tindakan dilakukan",
      "komitmen untuk mengusahakan"
    ],
    "attachment": "V",
    "subject": "causeS",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "확인하도록 하세요 memuat perintah langsung. 확인하도록 했어요 dapat melaporkan instruksi lampau atau tindakan untuk memastikan."
  },
  "54b": {
    "functions": [
      "Tujuan suatu tindakan",
      "sasaran manfaat dengan nomina"
    ],
    "attachment": "V/N",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "사기 위해 pergi membeli, 사겠기 위해 tidak sesuai dengan konstruksi. N을/를 위해 bisa menunjuk penerima manfaat, misalnya 가족을 위해."
  },
  "55a": {
    "functions": [
      "Melakukan sesuai contoh, petunjuk, atau keadaan",
      "Bertindak segera setelah peristiwa pemicu",
      "Melakukan sesuatu setiap ada kesempatan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "daero",
    "second": "free",
    "ending": "B",
    "note": "Dalam buku HRD Korea, pembahasan utamanya adalah kesesuaian. Lihat rincian di bawah untuk jenis kata, waktu, dan batasan tiap fungsi."
  },
  "55b": {
    "functions": [
      "Niat pembicara sebagai dasar saran",
      "dugaan sebagai dasar instruksi"
    ],
    "attachment": "V/A/N",
    "subject": "intent",
    "first": "intentTime",
    "second": "free",
    "ending": "B",
    "note": "제가 할 테니까 기다리세요 memuat dua pelaku berbeda. 추울 테니까 옷을 챙깁시다 sah. 했을 테니까 muncul jika sumbernya dugaan lampau."
  },
  "56a": {
    "functions": [
      "Kejadian nyaris terjadi, tetapi tidak jadi"
    ],
    "attachment": "V",
    "subject": "one",
    "first": "bare",
    "second": "past",
    "ending": "Q",
    "note": "넘어질 뻔했어요 lazim untuk insiden lampau. Bukan pola instruksi. Untuk memperingatkan risiko mendatang, dapat memakai 넘어질 수 있으니 조심하세요."
  },
  "56b": {
    "functions": [
      "Tindakan kedua segera sesudah pemicu pertama"
    ],
    "attachment": "V",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Kedua subjek boleh sama atau berbeda. A memakai dasar V tanpa -았/었- atau -겠-; B membawa waktu. Untuk melaporkan satu kejadian lampau yang langsung diikuti kejadian berikutnya, -자마자 lebih alami daripada -는 대로 bermakna “begitu”."
  },
  "57a": {
    "functions": [
      "Sangkaan yang ternyata salah dengan 줄 알았다",
      "Fakta yang sebelumnya tidak diketahui dengan 줄 몰랐다"
    ],
    "attachment": "V/A/N",
    "subject": "belief",
    "first": "relative",
    "second": "free",
    "ending": "Q",
    "note": "일하는 줄 알았어요 berarti “saya kira ia sedang bekerja”. 일하는 줄 몰랐어요 berarti “saya tidak tahu ia sedang bekerja”. Perhatikan perbedaan antara sangkaan yang meleset dan fakta yang baru diketahui."
  },
  "57b": {
    "functions": [
      "Perubahan keadaan",
      "hasil perkembangan atau penugasan"
    ],
    "attachment": "V/A",
    "subject": "one",
    "first": "bare",
    "second": "free",
    "ending": "Q",
    "note": "맡게 됐어요 melaporkan perubahan, 맡게 될 거예요 meramalkan hasil. 맡도록 하세요 memberi instruksi, bukan hasil."
  },
  "58a": {
    "functions": [
      "Menambahkan unsur kedua dengan penekanan “juga”"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "N뿐만 아니라 menempel, V/A-(으)ㄹ 뿐만 아니라 berjarak. Bentuk seperti 참여했을 뿐만 아니라 dapat menambahkan fakta lampau."
  },
  "58b": {
    "functions": [
      "Harapan",
      "kondisi yang diinginkan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "wish",
    "second": "free",
    "ending": "Q",
    "note": "왔으면 좋겠어요 bisa menyatakan harapan mendatang. Bentuk lampau pada syarat ini tidak selalu berarti waktu lampau."
  },
  "59a": {
    "functions": [
      "Konsesi kuat",
      "hasil tetap berlaku meski kondisi berat terpenuhi"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "broad",
    "second": "free",
    "ending": "B",
    "note": "늦더라도 꼭 오세요 sah. Bentuk lampau seperti 늦었더라도 mungkin. Jika yang diinginkan sebab netral, periksa -기 때문에."
  },
  "59b": {
    "functions": [
      "Menduga penyebab berdasarkan tanda yang terlihat (fokus Bab 59)",
      "Menyisipkan pertanyaan ke dalam kalimat"
    ],
    "attachment": "V/A/N",
    "subject": "clue",
    "first": "clue",
    "second": "clueResult",
    "ending": "clue",
    "note": "Lihat apa yang muncul sesudah -는지. Jika B adalah gejala yang diamati, A bisa menjadi dugaan penyebab. Jika B berisi 알다, 모르다 atau 확인하다, A sering menjadi hal yang diketahui atau diperiksa."
  },
  "60a": {
    "functions": [
      "Sebab gangguan tak terduga",
      "akibat yang biasanya merugikan"
    ],
    "attachment": "V",
    "subject": "either",
    "first": "bare",
    "second": "realized",
    "ending": "X",
    "note": "Akibat lazimnya sudah terjadi dan dipandang nyata. Jangan memakai pola ini untuk semata-mata menduga akibat yang belum pasti. Jika akibatnya baru perkiraan, pertimbangkan -아서/어서."
  },
  "60b": {
    "functions": [
      "Syarat yang perlu dilakukan untuk mencapai tujuan"
    ],
    "attachment": "V",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "신청하려면 서류를 내세요 dan 서류를 내야 해요 sah. -기 위해 menjawab “untuk apa?”, -(으)려면 mengantar “apa yang diperlukan?”."
  },
  "x0": {
    "functions": [
      "Perubahan bertahap yang saling berkaitan"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "B",
    "note": "Mulai dari perubahan derajat A, lalu lihat dampak pada B. Tenses dinyatakan terutama pada B. Instruksi mungkin bila konteksnya meminta menyesuaikan diri seiring perubahan."
  },
  "x1": {
    "functions": [
      "Maksud atau tujuan dalam bahasa formal"
    ],
    "attachment": "V",
    "subject": "same",
    "first": "bare",
    "second": "free",
    "ending": "X",
    "note": "Pada pola tujuan formal yang diajarkan, subjek A dan B biasanya sama. Jangan memakai -았/었- atau -겠- sebelum -고자. Hindari menggabungkannya dengan perintah atau ajakan langsung; -기 위해(서) lebih fleksibel."
  },
  "x2": {
    "functions": [
      "Sebab yang disalahkan",
      "kesimpulan bahwa suatu faktor penyebab hasil buruk"
    ],
    "attachment": "V/A/N",
    "subject": "either",
    "first": "relative",
    "second": "free",
    "ending": "R",
    "note": "-는 untuk yang sedang berulang, -(으)ㄴ untuk aksi selesai atau sifat sekarang sesuai jenis kata. -기 때문에 lebih netral. B lazim melaporkan akibat atau penilaian."
  },
  "x3": {
    "functions": [
      "Gangguan atau keadaan kacau sebagai penyebab"
    ],
    "attachment": "V/N",
    "subject": "either",
    "first": "bare",
    "second": "free",
    "ending": "X",
    "note": "Perhatikan bahwa 떠드는 통에 memakai -는. Pada fungsi ini B lazim melaporkan akibat yang terjadi atau sedang dirasakan. Untuk menyuruh karena suatu gangguan, -(으)니까 lebih alami."
  },
  "x4": {
    "functions": [
      "Memberi netral",
      "menghormati penerima",
      "menghormati pemberi"
    ],
    "attachment": "V",
    "subject": "giver",
    "first": "single",
    "second": "free",
    "ending": "B",
    "note": "Jenis akhir dapat berubah sesuai kalimat. 선생님께 드리세요 adalah instruksi agar lawan bicara memberi kepada guru; 주세요 adalah permintaan untuk diberi."
  },
  "x5": {
    "functions": [
      "Perubahan setelah pengamatan",
      "akibat yang diketahui sesudah mengamati"
    ],
    "attachment": "V/A",
    "subject": "observe",
    "first": "retrospective",
    "second": "observedResult",
    "ending": "R",
    "note": "Biasanya klausa 1 tentang orang lain atau keadaan yang diamati. Peristiwa klausa 2 lazim dilaporkan, bukan perintah. Bandingkan dengan -았/었더니 untuk temuan setelah tindakan sendiri."
  }
};
