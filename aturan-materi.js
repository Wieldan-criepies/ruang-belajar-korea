const grammarRules = {
  "1a": {
    "functions": [
      "Menyatakan identitas secara formal",
      "Menanyakan identitas secara formal"
    ],
    "note": "학생이었습니다 menyatakan identitas lampau. Untuk perintah dengan kopula, gunakan pola lain seperti 학생이 되세요."
  },
  "1b": {
    "functions": [
      "Menentukan topik pembicaraan",
      "Mengontraskan dua hal",
      "Menekankan atau membatasi hal tertentu"
    ],
    "note": "은/는 tidak otomatis menandai pelaku. 저는 책이 있어요 memuat topik 저는 dan subjek gramatikal 책이."
  },
  "2a": {
    "functions": [
      "Menyebut identitas dalam percakapan sopan",
      "Menanyakan identitas lewat intonasi"
    ],
    "note": "학생이에요? tetap memakai bentuk yang sama. Untuk lampau, gunakan 학생이었어요."
  },
  "2b": {
    "functions": [
      "Menyangkal identitas atau klasifikasi"
    ],
    "note": "아니다 berkonjugasi sebagai 아니다 → 아니에요 → 아니었어요. Nomina yang disangkal lazim memakai 이/가."
  },
  "3a": {
    "functions": [
      "Menyatakan keberadaan atau ketiadaan",
      "Menyatakan kepemilikan"
    ],
    "note": "Keberadaan dapat berubah menurut waktu. 열쇠가 있었어요 = kuncinya dulu ada. Untuk instruksi “simpan kuncinya” pakai 두세요."
  },
  "3b": {
    "functions": [
      "Menandai lokasi keberadaan",
      "Menandai tujuan gerak"
    ],
    "note": "집에 오세요 dan 집에 갑시다 sah karena 에 hanya menandai tujuan. Lokasi tindakan aktif memakai 에서."
  },
  "4a": {
    "functions": [
      "Menyatakan fakta secara sopan",
      "Menanyakan fakta atau keadaan",
      "Menyuruh lewat intonasi dan konteks",
      "Mengajak melakukan kegiatan bersama"
    ],
    "note": "Sekadar mengganti intonasi bisa mengubah 가요 menjadi pertanyaan. 가요 juga bisa mengajak. Adjektiva keadaan tidak otomatis menjadi instruksi."
  },
  "4b": {
    "functions": [
      "Menandai sasaran langsung tindakan",
      "Menandai tujuan dengan verba gerak tertentu"
    ],
    "note": "책을 읽으세요 tetap bisa menjadi perintah. Batasannya ada pada predikat yang menerima objek, bukan pada partikel."
  },
  "5a": {
    "functions": [
      "Menentukan waktu kejadian"
    ],
    "note": "어제·오늘·내일 umumnya tanpa 에. 두 시간 lebih sering berarti durasi, bukan titik waktu. Untuk waktu relatif seperti 어제, 오늘 dan 내일, gunakan tanpa 에. Bandingkan 내일 만나요 dengan 세 시에 만나요."
  },
  "5b": {
    "functions": [
      "Menempatkan tindakan atau keadaan di masa lalu",
      "Menyatakan akibat lampau yang masih terlihat sekarang",
      "Menyatakan durasi yang masih berlanjut bila konteks mendukung"
    ],
    "note": "Pada perintah langsung, jangan tempelkan lampau ke tindakan yang diminta. 했어요? sah sebagai pertanyaan lampau."
  },
  "6a": {
    "functions": [
      "Menyampaikan fakta secara formal",
      "Mengajukan pertanyaan formal"
    ],
    "note": "Formal tidak sama dengan memerintah. 보고합니다 adalah laporan. 보고하십시오 adalah instruksi."
  },
  "6b": {
    "functions": [
      "Menandai tempat aktivitas",
      "Menandai titik berangkat"
    ],
    "note": "회사에서 나왔어요 bisa berarti keluar dari kantor. 회사에서 일해요 memakai tempat aktivitas. Verba menentukan bacaannya."
  },
  "7a": {
    "functions": [
      "Mengubah ㅂ tak beraturan sebelum akhiran berawal vokal"
    ],
    "note": "Batasannya ditentukan oleh kata dasar dan akhiran yang menyusul. 도와주세요 berfungsi sebagai permintaan karena adanya -아/어 주세요."
  },
  "7b": {
    "functions": [
      "Menyangkal tindakan atau keadaan",
      "Menyatakan pilihan untuk tidak bertindak"
    ],
    "note": "Untuk larangan, pilih -지 마세요. 안 했어요 menyatakan suatu aksi tidak dilakukan pada waktu lampau."
  },
  "8a": {
    "functions": [
      "Menghormati subjek kalimat",
      "Menghormati orang melalui bagian tubuh atau sesuatu yang melekat padanya"
    ],
    "note": "Guru bisa menjadi penerima yang dihormati dalam 선생님께 드려요 tanpa menjadi subjek. -시- menghormati subjek, bukan objek."
  },
  "8b": {
    "functions": [
      "Memerinci sifat, tindakan atau fakta",
      "Mengurutkan tindakan satu pelaku"
    ],
    "note": "Pilih -고 untuk daftar bila kedua fakta berdiri sendiri. Jika dua langkah dilakukan berurutan oleh satu pelaku, penanda waktu ada pada B."
  },
  "9a": {
    "functions": [
      "Meminta barang atau pesanan"
    ],
    "note": "주세요 sendiri merupakan permintaan atas barang. Untuk menyatakan sudah memberi, gunakan 줬어요 atau 드렸어요 sesuai pihak."
  },
  "9b": {
    "functions": [
      "Menghubungkan nomina sederajat",
      "Menunjukkan pendamping",
      "Menandai pihak pembanding"
    ],
    "note": "Dalam 문장 친구하고 가세요, yang menerima perintah adalah lawan bicara. 친구 adalah pendamping, bukan subjek tambahan. 하고 menghubungkan nomina. Untuk menyambung dua kalimat terpisah, gunakan 그리고."
  },
  "10a": {
    "functions": [
      "Mengungkapkan hal yang baru disadari",
      "Memberi reaksi terhadap dugaan dengan -겠네요"
    ],
    "note": "Untuk latihan -네요, pilih orang kedua, ketiga atau situasi yang baru disadari. Hindari pernyataan sengaja tentang tindakan diri sendiri."
  },
  "10b": {
    "functions": [
      "Meminta orang melakukan sesuatu untuk pihak lain",
      "Menawarkan bantuan dengan -아/어 줄까요?"
    ],
    "note": "Kata kerja sebelum 주다 menyebut bantuan yang diminta. 열어 줬어요 sah sebagai laporan, tetapi sudah bukan bentuk permintaan -아/어 주세요."
  },
  "11a": {
    "functions": [
      "Menyatakan kewajiban bertindak",
      "Menyatakan keadaan yang diperlukan",
      "Menilai kewajiban lampau yang terlewat"
    ],
    "note": "Waktu kewajiban muncul di 되다 seperti 해야 됐어요. Untuk hal yang dulu seharusnya dilakukan tetapi terlewat, cek 했어야 했는데."
  },
  "11b": {
    "functions": [
      "Menyatakan kesediaan atau janji kepada pendengar"
    ],
    "note": "Gunakan orang pertama dan tindakan yang bisa dikendalikan. Jangan pakai bentuk tanya. Untuk menanyakan kesediaan pendengar pilih 해 주시겠어요? Janji -(으)ㄹ게요 diucapkan oleh pelaku dan berupa pernyataan. Untuk menanyakan kesediaan pendengar, pilih 도와줄래요?"
  },
  "12a": {
    "functions": [
      "Menyebut alat atau sarana"
    ],
    "note": "버스로 갔어요 dan 버스로 가세요 sama-sama sah. Nomina sarana sendiri tidak punya penanda waktu."
  },
  "12b": {
    "functions": [
      "Menjelaskan sebab suatu hasil"
    ],
    "note": "Dalam soal EPS, pisahkan sebab dari urutan. 비가 와서 늦었어요 menjelaskan sebab. Untuk perintah atau ajakan berdasarkan alasan, gunakan -(으)니까. Bandingkan Bab 19 untuk urutan."
  },
  "13a": {
    "functions": [
      "Menyatakan atau menanyakan rencana",
      "Memperkirakan keadaan atau peristiwa"
    ],
    "note": "Pada versi lampau, -(으)ㄹ 거였어요 menggambarkan rencana yang dulu ada. -ㄹ게요 dipilih untuk komitmen pembicara kepada lawan bicara."
  },
  "13b": {
    "functions": [
      "Menyatakan kendala atau ketidakmampuan"
    ],
    "note": "못 갔어요 menaruh waktu di predikat. Larangan langsung biasanya 가지 마세요, bukan bentuk laporan 못 가요."
  },
  "14a": {
    "functions": [
      "Menunjukkan arah atau tujuan"
    ],
    "note": "오른쪽으로 가세요 menunjukkan arah. 오른쪽에 있어요 menunjukkan posisi."
  },
  "14b": {
    "functions": [
      "Mengarahkan tindakan pendengar dengan sopan",
      "Memberi keterangan tentang orang yang dihormati",
      "Bertanya dengan menghormati subjek"
    ],
    "note": "Dalam fungsi instruksi, -세요 meminta tindakan sekarang atau nanti. 바쁘세요? dan 오셨어요? menunjukkan penggunaan -시- pada pertanyaan atau pernyataan hormat dengan acuan waktu berbeda."
  },
  "15a": {
    "functions": [
      "Menyatakan hasil yang masih bertahan setelah mengenakan sesuatu"
    ],
    "note": "양복을 입고 있었어요 menunjukkan keadaan lampau. Perintah untuk mengenakan atau mempertahankan keadaan memakai bentuk seperti 입으세요 atau 입고 계세요 sesuai maksud."
  },
  "15b": {
    "functions": [
      "Menerangkan sifat nomina pada waktu acuan"
    ],
    "note": "작은 상자를 고르세요 sah. Jika yang dimaksud keadaan lampau, bentuk seperti 작았던 dapat dipakai dengan fungsi berbeda."
  },
  "16a": {
    "functions": [
      "Mengutarakan keinginan sendiri",
      "Menanyakan keinginan pendengar",
      "Melaporkan keinginan pihak lain dengan -고 싶어 하다"
    ],
    "note": "Keinginan orang ketiga lazim dilaporkan dengan -고 싶어 하다. 가고 싶었어요 adalah keinginan lampau, bukan peristiwa pergi."
  },
  "16b": {
    "functions": [
      "Menunjukkan pertentangan"
    ],
    "note": "피곤하지만 같이 갑시다 sah. Periksa apakah kontras ada atau dua ciri sekadar ditambahkan dengan -고."
  },
  "17a": {
    "functions": [
      "Menentukan saat terjadinya peristiwa",
      "Menandai rentang waktu"
    ],
    "note": "도착할 때 dan 도착했을 때 punya fokus berbeda. Tidak perlu menambahkan -겠- untuk menyatakan waktu mendatang."
  },
  "17b": {
    "functions": [
      "Menyatakan niat yang belum tentu terlaksana",
      "Menandai peristiwa yang tampak segera terjadi"
    ],
    "note": "가려고 했어요 menempatkan lampau pada 하다. Maknanya tidak menjamin bahwa orang itu benar-benar pergi."
  },
  "18a": {
    "functions": [
      "Menjadikan kegiatan sebagai subjek atau objek"
    ],
    "note": "Untuk tindakan selesai, bentuknya -(으)ㄴ 것, dan untuk rencana/dampak yang diproyeksikan -(으)ㄹ 것. Pilih berdasarkan waktu relatif."
  },
  "18b": {
    "functions": [
      "Menawarkan diri",
      "Mengajak bersama",
      "Menanyakan perkiraan"
    ],
    "note": "같이 갈까요? berfungsi sebagai ajakan. 제가 갈까요? tawaran. 비가 올까요? pertanyaan perkiraan. Ketiganya berakhir dalam bentuk tanya."
  },
  "19a": {
    "functions": [
      "Mencoba tindakan"
    ],
    "note": "먹어 보세요 sah sebagai permintaan mencoba. 먹어 봤어요 menyatakan pengalaman lampau. K-Center menilai pengulangan 보다 dengan -아/어 보다 kurang alami. Untuk mencoba menonton, utamakan 한번 보세요."
  },
  "19b": {
    "functions": [
      "Mengurutkan tindakan yang berkaitan erat"
    ],
    "note": "Satu pelaku melakukan dua langkah terkait. A tanpa -았/었- dan -겠-. Perintah serta ajakan boleh di B untuk fungsi urutan."
  },
  "20a": {
    "functions": [
      "Menunjukkan kegiatan sedang berlangsung"
    ],
    "note": "읽고 있었어요 menempatkan proses di masa lampau. Untuk menyuruh mempertahankan kegiatan, bentuk seperti 계속 읽고 계세요 dapat muncul. Bedakan 의자에 천천히 앉고 있어요 (proses mengambil posisi duduk) dengan 앉아 있어요 (sudah duduk). Untuk keadaan yang berlangsung, pilih bentuk kedua."
  },
  "20b": {
    "functions": [
      "Mengutarakan pilihan pribadi secara informal",
      "Menanyakan kesediaan lawan bicara"
    ],
    "note": "저는 갈래요? biasanya tidak dimaksudkan untuk menanyakan pilihan sendiri. Dalam pertanyaan pemilihan, pelakunya lazim lawan bicara."
  },
  "21a": {
    "functions": [
      "Menetapkan syarat atau pengandaian"
    ],
    "note": "끝났으면 연락하세요 memakai lampau untuk syarat yang mungkin sudah terpenuhi. Dalam syarat mendatang biasa, pakai 끝나면 tanpa -겠-."
  },
  "21b": {
    "functions": [
      "Melarang tindakan secara sopan",
      "Membandingkan larangan dengan ajakan negatif -지 맙시다"
    ],
    "note": "-지 말자 adalah ajakan untuk tidak melakukan sesuatu. -지 마세요 menujukan larangan pada lawan bicara."
  },
  "22a": {
    "functions": [
      "Memberi alasan untuk tindakan, perintah atau ajakan",
      "Menemukan fakta sesudah melakukan sesuatu"
    ],
    "note": "Pada fungsi alasan, lampau bisa seperti 끝났으니까. Pada fungsi temuan, fokus ada pada peristiwa di akhir seperti 가 보니까 문이 닫혀 있었어요."
  },
  "22b": {
    "functions": [
      "Menempatkan B sesudah selesainya A",
      "Menandai selang waktu setelah titik acuan"
    ],
    "note": "A tetap memakai bentuk pewatas selesai meski B akan terjadi besok. 밥을 먹은 후에 갑시다 sah."
  },
  "23a": {
    "functions": [
      "Memberi latar untuk pertanyaan atau tindakan berikutnya"
    ],
    "note": "어제 갔는데 … dapat memberi latar lampau. Nomina memakai -인데. Kejadian pertama tidak harus menjadi penyebab kedua."
  },
  "23b": {
    "functions": [
      "Meminta konfirmasi atas informasi yang diduga sudah diketahui"
    ],
    "note": "갔지요? mengonfirmasi lampau. 가겠지요? dapat mengonfirmasi perkiraan. Instruksi langsung memiliki akhiran tersendiri."
  },
  "24a": {
    "functions": [
      "Menjelaskan tujuan pelaku melakukan B"
    ],
    "note": "Pada -려고 yang menyatakan tujuan, pelaku sama. Hindari perintah dan ajakan di B. Bandingkan dengan -으러 + gerak atau -기 위해서."
  },
  "24b": {
    "functions": [
      "Menyatakan syarat yang sudah cukup"
    ],
    "note": "이것만 제출하면 돼요 menjawab prosedur. Perintah langsung cukup 제출하세요. 제출하면 됐어요 dapat merujuk aturan yang cukup di masa lalu."
  },
  "25a": {
    "functions": [
      "Menyebut tujuan perpindahan pelaku"
    ],
    "note": "Gunakan tujuan berupa tindakan positif. Orang yang melakukan tindakan itu juga yang bergerak. Jangan menyamakan -으러 dengan -으려고. Jika yang disangkal adalah perjalanan, taruh negasi di B. 밥을 먹으러 가지 않았어요 berarti tidak pergi untuk makan."
  },
  "25b": {
    "functions": [
      "Menjelaskan sebab atau alasan secara eksplisit",
      "Menyebut penyebab berupa nomina",
      "Menempatkan alasan di akhir dengan -기 때문이다"
    ],
    "note": "Pedoman latihan K-Center untuk -기 때문에 membolehkan subjek sama atau berbeda dan -았/었기 때문에. Hindari -겠기 때문에, perintah dan ajakan langsung. Jawaban konsultasi NIKL 305840 lebih longgar. Untuk latihan di sini, ikuti bagian 제약 정보 K-Center."
  },
  "26a": {
    "functions": [
      "Meminta atau memberikan izin tindakan",
      "Menerima suatu kondisi"
    ],
    "note": "들어가도 됐어요 melaporkan izin di masa lalu. 들어가도 돼요? meminta izin. Untuk memberi instruksi langsung gunakan 들어가세요."
  },
  "26b": {
    "functions": [
      "Mengontraskan dua keadaan"
    ],
    "note": "Kontras bisa mengantarkan ajakan: 좁은데 같이 앉을까요? Jika konteksnya hanya pengantar permintaan, baca sebagai fungsi latar pada 23a."
  },
  "27a": {
    "functions": [
      "Menerangkan tindakan yang berlangsung pada waktu acuan",
      "Menerangkan kebiasaan atau fakta umum"
    ],
    "note": "-는 bukan pilihan default untuk aksi yang jelas sudah selesai. 읽는 책과 읽은 책 berbeda waktu relatif, bukan waktu seluruh kalimat."
  },
  "27b": {
    "functions": [
      "Menyatakan pengalaman mencoba sesuatu"
    ],
    "note": "Jika belum pernah, pakai 해 본 적이 없어요. Jika menyuruh mencoba, ubah akhir menjadi 해 보세요. Untuk pengalaman, pilih kegiatan yang pernah dicoba. K-Center menghindari pengulangan 봐 봤어요 untuk verba 보다."
  },
  "28a": {
    "functions": [
      "Menegaskan tindakan A sudah tuntas sebelum B"
    ],
    "note": "Waktu biasanya cukup ditaruh di akhir. Bandingkan dengan -면서 yang berarti bersamaan dan -자마자 yang menekankan jeda sangat pendek."
  },
  "28b": {
    "functions": [
      "Mengetahui atau tidak mengetahui cara melakukan tindakan"
    ],
    "note": "Bentuk -았/었- pada 알다 dapat merujuk pengetahuan dulu. -는 줄 알았어요 biasanya “saya kira sedang/biasa…”, bukan keterampilan."
  },
  "29a": {
    "functions": [
      "Menyatakan kemampuan yang dimiliki",
      "Menyatakan kemungkinan berdasarkan keadaan"
    ],
    "note": "할 수 있었어요 menyatakan bisa di masa lampau tanpa menjamin tindakan terjadi pada semua konteks. Perintah untuk melakukan pakai akhiran lain."
  },
  "29b": {
    "functions": [
      "Melarang tindakan atau menolak kondisi",
      "Meminta izin lewat pertanyaan negatif"
    ],
    "note": "Secara bentuk ini pernyataan atau pertanyaan; fungsinya bisa melarang. Bandingkan 만지면 안 돼요 dengan larangan langsung 만지지 마세요."
  },
  "30a": {
    "functions": [
      "Menyampaikan dugaan tentang keadaan atau peristiwa",
      "Memperhalus penilaian pribadi",
      "Menduga kejadian mendatang dengan -(으)ㄹ 것 같다"
    ],
    "note": "V-는 untuk sedang/rutin, V-(으)ㄴ untuk selesai, V-(으)ㄹ untuk prospektif. A kini pakai -(으)ㄴ dan N pakai -인."
  },
  "30b": {
    "functions": [
      "Menilai tingkat kesulitan suatu tindakan",
      "Menyatakan risiko mudah mengalami sesuatu"
    ],
    "note": "잃어버리기 쉬워요 dapat berarti “mudah hilang”. 읽기 어려웠어요 memberi penilaian lampau."
  },
  "31a": {
    "functions": [
      "Menilai keadaan dari kesan yang terlihat"
    ],
    "note": "피곤해 보였어요 merujuk pengamatan lampau. 피곤해 보여요 menilai kesan kini. Tindakan mencoba memakai V-아/어 보다."
  },
  "31b": {
    "functions": [
      "Menentukan cara atau derajat tindakan",
      "Menyebut tujuan yang diupayakan"
    ],
    "note": "짧게 잘랐어요 membahas hasil potong di masa lalu. 짧게 자르세요 meminta hasil tertentu. 큰 dan 크게 berbeda fungsi."
  },
  "32a": {
    "functions": [
      "Mengingatkan fakta yang dianggap sudah diketahui",
      "Meminta persetujuan dengan intonasi naik"
    ],
    "note": "Untuk rencana gunakan 갈 거잖아요. Hindari -겠- dan -더- langsung sebelum -잖아요. Untuk bentuk yang diajarkan, pertahankan -잖아요. Jangan mengganti 요 dengan 습니다."
  },
  "32b": {
    "functions": [
      "Melakukan tindakan dan mempertahankan hasilnya",
      "Menyiapkan hasil untuk dipakai kemudian"
    ],
    "note": "열어 놓았어요 untuk tindakan lampau, 열어 놓을게요 untuk janji, 열어 놓으세요 untuk permintaan. 열려 있어요 hanya menyatakan keadaan. Hindari menumpuk 놓다 dengan -아/어 놓다. Gunakan 미리 준비해 놓았어요 untuk persiapan yang hasilnya dipertahankan."
  },
  "33a": {
    "functions": [
      "Menilai kecenderungan atau kebiasaan",
      "Menempatkan sifat pada skala perbandingan"
    ],
    "note": "A kini 비싼 편, V kini 자주 가는 편, V lampau sering 갔던 편 dalam konteks kebiasaan dulu. Waktu dapat muncul pula pada 이다."
  },
  "33b": {
    "functions": [
      "Memberi alasan atau latar yang mungkin belum diketahui pendengar",
      "Membandingkan dengan penghubung syarat -거든 tanpa 요"
    ],
    "note": "Di akhir kalimat, -거든요 merupakan penjelasan. Pada bentuk penghubung -거든 tanpa 요, seperti 도착하거든 연락하세요, makna dan batasannya berbeda."
  },
  "34a": {
    "functions": [
      "Menyampaikan pengamatan pribadi sambil menunggu tanggapan"
    ],
    "note": "-던데요 sudah membawa sudut pandang retrospektif. -았/었던데요 menandai peristiwa yang selesai. Bentuk ini bukan perintah."
  },
  "34b": {
    "functions": [
      "Melaporkan pernyataan secara tidak langsung"
    ],
    "note": "Isi kutipan bisa lampau, kini, atau rencana. Waktu pelaporan pada 하다 independen. Untuk kutipan perintah/ajakan, gunakan -(으)라고/-자고."
  },
  "35a": {
    "functions": [
      "Mengajak secara formal untuk melakukan sesuatu bersama"
    ],
    "note": "-읍시다/-ㅂ시다 sendiri merupakan akhiran ajakan. Ajakan rencana dapat didahului 내일, tanpa memasukkan -겠- ke akhiran."
  },
  "35b": {
    "functions": [
      "Menerangkan nomina dengan rencana atau perkiraan"
    ],
    "note": "내일 쓸 공구를 준비했어요 memiliki tindakan rencana di pewatas dan kejadian lampau di predikat utama."
  },
  "36a": {
    "functions": [
      "Menerangkan tindakan yang sudah terjadi",
      "Menerangkan keadaan hasil yang masih tampak"
    ],
    "note": "검사한 상품을 보내세요 tetap dapat memuat instruksi. Tindakan “memeriksa” selesai relatif terhadap tindakan pengiriman."
  },
  "36b": {
    "functions": [
      "Menyatakan tekad atau kesediaan",
      "Menduga keadaan termasuk pengalaman lampau",
      "Meminta kesediaan secara sopan dalam bentuk tanya",
      "Memperhalus tuturan dalam ungkapan tetap"
    ],
    "note": "Tekad umumnya tindakan pembicara; dugaan bebas mengenai pihak lain. -았/었겠- menduga masa lalu. 도와주시겠어요? permintaan berbentuk tanya, bukan akhiran imperatif."
  },
  "37a": {
    "functions": [
      "Menunjukkan hasil yang tetap berlaku meski A terjadi"
    ],
    "note": "A bisa memuat -았/었- dalam bentuk seperti 늦었어도 bila waktunya sudah lampau. Gunakan -아/어도 untuk keadaan nyata maupun kemungkinan; -더라도 kerap menekankan pengandaian."
  },
  "37b": {
    "functions": [
      "Melaporkan ajakan"
    ],
    "note": "Ajakan ada di ujaran yang dikutip. 했어요 melaporkan pada masa lampau; 같이 가자고 할 거예요 melaporkan rencana menyampaikan ajakan."
  },
  "38a": {
    "functions": [
      "Menggabungkan dua tindakan serentak",
      "Menyandingkan sifat pada subjek yang sama",
      "Menyoroti pertentangan perilaku"
    ],
    "note": "Untuk makna serentak, K-Center mensyaratkan satu subjek. Jika pelakunya berbeda, periksa -는 동안."
  },
  "38b": {
    "functions": [
      "Menunjukkan proses tepat pada saat acuan",
      "Menyebut status kegiatan dengan N 중이다"
    ],
    "note": "수리하는 중이었어요 ialah proses pada titik lampau. 점검 중 tidak butuh -는 karena 점검 adalah nomina kegiatan."
  },
  "39a": {
    "functions": [
      "Menyampaikan perintah yang diterima",
      "Menyampaikan larangan dengan -지 말라고 하다"
    ],
    "note": "Perintah berada di isi kutipan. 가지 말라고 했어요 mengutip larangan, sementara 가지 말자고 했어요 mengutip ajakan negatif."
  },
  "39b": {
    "functions": [
      "Menempatkan B sebelum tindakan A",
      "Menentukan waktu sebelum peristiwa atau selang yang lalu"
    ],
    "note": "퇴근하기 전에 정리했어요 / 정리할 거예요 / 정리하세요 semuanya sah. Predikat akhir memberi waktu atau modus kalimat."
  },
  "40a": {
    "functions": [
      "Mengganti tindakan A dengan B",
      "Menunjukkan kompensasi atau sisi penyeimbang",
      "Mengganti benda atau orang dengan N 대신에"
    ],
    "note": "Untuk penggantian, gunakan V-는 대신에. Pelaku boleh berbeda. Untuk imbal balik, A yang selesai juga dapat memakai V-(으)ㄴ 대신에. N 대신에 berarti “sebagai ganti N”. Saat dua kegiatan berlangsung, pilih -(으)면서."
  },
  "40b": {
    "functions": [
      "Menyimpulkan dari petunjuk yang tersedia"
    ],
    "note": "Untuk dugaan berdasarkan tanda, gunakan subjek selain pembicara. Bandingkan 가나 봐요 dan 바쁜가 봐요."
  },
  "41a": {
    "functions": [
      "Memilih satu dari beberapa alternatif",
      "Menyatakan hasil tetap sama apa pun pilihannya"
    ],
    "note": "Pilihan biasa dapat memakai -았/었- di A. Jangan menaruh -겠- sebelum -거나 untuk pilihan mendatang. Dalam pola berulang, cek apakah hasil tetap sama."
  },
  "41b": {
    "functions": [
      "Menandai syarat yang wajib dipenuhi",
      "Menunjukkan usaha yang tidak akan mengubah hasil"
    ],
    "note": "Kedua fungsi menghindari perintah dan ajakan. Pada syarat yang perlu, -았/었어야 mungkin untuk keadaan yang sudah terlewat. Untuk usaha sia-sia, pakai bentuk dasar."
  },
  "42a": {
    "functions": [
      "Mengkhawatirkan kemungkinan lalu mengambil langkah pencegahan",
      "Menyampaikan niat sementara di akhir kalimat dengan -을까 봐요"
    ],
    "note": "늦을까 봐 뛰었어요: khawatirnya bisa baru/ada sebelumnya, tindakan utama lampau. Sudah terjadi dapat diduga dengan bentuk seperti 잊었을까 봐. Larangan perintah dan ajakan di 제약 정보 ② berlaku pada niat sementara -을까 보다1. Pisahkan dari kekhawatiran -을까 보다2."
  },
  "42b": {
    "functions": [
      "Melaporkan pertanyaan"
    ],
    "note": "갔느냐고 물었어요 mengutip pertanyaan lampau. 언제 갈 거냐고 물었어요 mengutip rencana. Pertanyaan di dalam kutipan tidak mengharuskan klausa utama tanya."
  },
  "43a": {
    "functions": [
      "Menjadikan perkiraan sebagai latar untuk tanggapan"
    ],
    "note": "추울 텐데 옷을 챙기세요 sah. -았/었을 텐데 menebak sesuatu yang terjadi atau semestinya terjadi sebelum titik acuan."
  },
  "43b": {
    "functions": [
      "Menyampaikan perkiraan yang mengoreksi dugaan lawan bicara",
      "Membedakan penyesalan -을걸 dari dugaan -을걸요"
    ],
    "note": "Untuk dugaan menurut K-Center, gunakan orang ketiga atau keadaan. 도착했을걸요 menduga kejadian lampau. 갈 걸 그랬어요 menyatakan penyesalan."
  },
  "44a": {
    "functions": [
      "Memutuskan tindakan yang perlu dilakukan sendiri",
      "Menilai keadaan yang diperlukan"
    ],
    "note": "해야겠어요 berbeda dari 해야 돼요 yang dapat menyampaikan kewajiban umum. Untuk menyesal atas kelalaian lampau, gunakan 했어야 했는데."
  },
  "44b": {
    "functions": [
      "Menyatakan tujuan yang hendak dicapai",
      "Menunjukkan batas waktu atau tingkat",
      "Memberi instruksi tegas dengan -도록 di akhir kalimat"
    ],
    "note": "볼 수 있도록 크게 쓰세요 sah, sekalipun pelaku melihat berbeda dari penulis. 밤새도록 memakai fungsi durasi/batas, bukan tujuan. Lihat apakah ada predikat sesudah -도록. Instruksi tegas yang berhenti di -도록 dibahas di 확장 ③ dan tidak memiliki B."
  },
  "45a": {
    "functions": [
      "Menyampaikan rencana yang masih dipertimbangkan"
    ],
    "note": "갈까 했어요 menggambarkan pertimbangan masa lampau. Keputusan yang sudah dibuat memakai 가기로 했어요."
  },
  "45b": {
    "functions": [
      "Meminta mengganti tindakan A dengan B"
    ],
    "note": "기다리지 말고 들어오세요 dan 걷지 말고 버스를 탑시다 sah. Pilih alternatif yang dapat dilakukan."
  },
  "46a": {
    "functions": [
      "Menyatakan pernah atau belum pernah mengalami sesuatu"
    ],
    "note": "간 적이 없었어요 menempatkan ketiadaan pengalaman pada waktu acuan lampau. Pergi untuk pengalaman baru dapat dipakai dalam pola lain, misalnya 가 봅시다."
  },
  "46b": {
    "functions": [
      "Menyuruh seseorang melakukan sesuatu",
      "Memberi izin atau kesempatan",
      "Membuat suatu keadaan terwujud"
    ],
    "note": "Dalam 직원에게 청소하게 했어요, atasan adalah penyebab, pegawai pelaku. Bentuk seperti 조용하게 하세요 bisa memberi instruksi agar kondisi tercapai."
  },
  "47a": {
    "functions": [
      "Menyatakan rentang berlangsungnya kegiatan",
      "Menyebut durasi dengan N 동안"
    ],
    "note": "제가 설명하는 동안 메모하세요 sah, subjeknya berbeda. Pada pola inti pilih 설명하는 동안, tanpa menambahkan -겠-. 앉는 동안 menyoroti gerak duduk yang singkat. Untuk durasi setelah duduk, gunakan 앉아 있는 동안."
  },
  "47b": {
    "functions": [
      "Menyatakan keputusan pribadi",
      "Menetapkan kesepakatan bersama",
      "Mengusulkan kesepakatan dengan -기로 하자"
    ],
    "note": "했어요 memuat waktu keputusan. 만나지 않기로 했어요 memutuskan untuk tidak bertemu; 만나기로 하지 않았어요 berarti keputusan untuk bertemu tidak dibuat. Bandingkan 만나기로 했어요 (sudah sepakat) dengan 만나기로 하자 (mengajak membuat kesepakatan)."
  },
  "48a": {
    "functions": [
      "Menyatakan perubahan sifat",
      "Menunjukkan kejadian yang berlangsung di luar kendali atau bersifat pasif"
    ],
    "note": "따뜻해졌어요 ialah perubahan lampau. 따뜻해질 거예요 perkiraan masa depan. Kesan dari tampilan memakai 따뜻해 보여요."
  },
  "48b": {
    "functions": [
      "Mengaitkan hasil baik dengan bantuan atau keadaan yang menguntungkan"
    ],
    "note": "도와준 덕분에 memakai peristiwa selesai; 계속 도와주는 덕분에 memakai dukungan berlangsung. Kalimat lazim menyampaikan manfaat, bukan menyuruh."
  },
  "49a": {
    "functions": [
      "Mengenang kegiatan yang belum tuntas",
      "Mengenang kebiasaan atau keadaan lama"
    ],
    "note": "읽던 책을 가져오세요 sah. 읽던 menyoroti proses atau kebiasaan; 읽었던 membawa jejak aksi lampau. 책 yang dibaca sampai selesai bisa disampaikan dengan 다 읽은 책."
  },
  "49b": {
    "functions": [
      "Menjelaskan kegiatan yang menyita waktu sehingga kegiatan lain terhambat",
      "Mengakui usaha atau kelelahan akibat suatu kegiatan",
      "Menyebut tujuan yang mendorong tindakan B"
    ],
    "note": "Untuk aktivitas manusia di soal dasar, gunakan satu pelaku. Jangan menaruh -았/었- atau -겠- sebelum -느라고. B biasanya melaporkan akibat atau usaha. Dalam perluasan tujuan, B adalah langkah untuk mencapai A. K-Center melarang perintah dan ajakan di B."
  },
  "50a": {
    "functions": [
      "-다가1 · Menghentikan A atau beralih ke tindakan B",
      "-다가1 · Kejadian muncul ketika A masih berlangsung",
      "-다가2 · Menyatakan tindakan yang menimbulkan akibat tak disengaja"
    ],
    "note": "Dalam tabel ⑥ di entri -으니까1, kolom kanan membahas akibat (-다가2). Catatan berbintang di bawah tabel membahas peralihan (-다가1). Periksa apakah B bisa dipilih pelaku atau justru terjadi tanpa diniatkan. Terjemahan “ketika” saja belum membedakan keduanya."
  },
  "50b": {
    "functions": [
      "Mengutip berita dengan -대요 atau -(이)래요",
      "Mengutip pertanyaan dengan -냬요 dan variannya",
      "Mengutip perintah dengan -(으)래요",
      "Mengutip ajakan dengan -재요"
    ],
    "note": "Cek isi ujaran asli. 먹는대요 mengutip pernyataan bahwa seseorang makan. 먹으래요 menyampaikan suruhan makan. 먹재요 melaporkan ajakan makan. 먹느냬요 melaporkan pertanyaan apakah seseorang makan."
  },
  "51a": {
    "functions": [
      "Beralih setelah tindakan pertama selesai"
    ],
    "note": "Di sini -았/었- bagian pola. 들렀다가 오세요 memuat kejadian singgah yang masih mendatang, tetapi selesai sebelum kegiatan berikutnya."
  },
  "51b": {
    "functions": [
      "Menyatakan fakta dalam ragam akrab",
      "Bertanya kepada orang akrab",
      "Menyuruh dalam ragam akrab",
      "Mengajak dengan -자"
    ],
    "note": "먹어, 먹었어?, 먹자, 먹지 마 mempunyai modus berbeda. Pilih ragam dari hubungan sosial, bukan hanya usia."
  },
  "52a": {
    "functions": [
      "Menyesali tindakan yang terlewat",
      "Menyayangkan keadaan yang tidak sesuai kebutuhan"
    ],
    "note": "Bentuk -았/었- merupakan bagian pola. 잊었어요 dapat menjelaskan apa yang membuat tindakan terlewat. Untuk kebutuhan saat ini, pilih 해야겠어요."
  },
  "52b": {
    "functions": [
      "Mengukur waktu sejak peristiwa"
    ],
    "note": "입사한 지 dua bulan berfokus durasi. Dengan partikel atau posisi berbeda, pertanyaan “sudah berapa lama” lazim memakai 얼마나 됐어요?."
  },
  "53a": {
    "functions": [
      "Menyampaikan reaksi pihak lain sesudah A",
      "Menemukan fakta setelah melakukan A",
      "Menyampaikan hasil yang dialami sesudah A"
    ],
    "note": "Pisahkan reaksi, temuan, dan akibat. Dua fungsi pertama memakai subjek berbeda. Hasil yang dialami sendiri tidak harus melibatkan pelaku lain. B bukan ramalan masa depan."
  },
  "53b": {
    "functions": [
      "Menunjukkan keadaan hasil yang bertahan"
    ],
    "note": "문이 열려 있었어요 menentukan waktu keadaan di 있다. Perintah seperti 앉아 계세요 dapat menjaga keadaan dengan bentuk hormat yang sesuai."
  },
  "54a": {
    "functions": [
      "Mengarahkan agar tindakan benar-benar dilakukan",
      "Menyampaikan komitmen dalam bentuk -도록 하겠습니다",
      "Mengarahkan pihak lain dengan -도록 하다"
    ],
    "note": "확인하도록 하세요 memuat perintah langsung. 확인하도록 했어요 dapat melaporkan instruksi lampau atau tindakan untuk memastikan."
  },
  "54b": {
    "functions": [
      "Menunjukkan tujuan pelaku",
      "Menyatakan tujuan atau pihak penerima manfaat dengan N을/를 위해",
      "Menerangkan benda berdasarkan tujuan dengan -기 위한"
    ],
    "note": "사기 위해 pergi membeli, 사겠기 위해 tidak sesuai dengan konstruksi. N을/를 위해 bisa menunjuk penerima manfaat, misalnya 가족을 위해."
  },
  "55a": {
    "functions": [
      "Mengikuti acuan atau keadaan",
      "Mengikuti petunjuk berupa nomina dengan N대로",
      "Bertindak segera sesudah pemicu terjadi",
      "Mengulang kegiatan setiap ada kesempatan"
    ],
    "note": "K-Center membedakan kesesuaian dan pemicu waktu. Makna kesempatan berulang adalah perluasan fungsi waktu. N대로 merupakan partikel yang ditulis menempel."
  },
  "55b": {
    "functions": [
      "Menjadikan niat pembicara dasar permintaan kepada pendengar",
      "Menjadikan perkiraan alasan saran"
    ],
    "note": "Niat memakai orang pertama dan verba tindakan. Untuk dugaan pada pola K-Center, A tidak bersubjek pembicara. Kedua fungsi memakai -(으)ㄹ 테니(까)."
  },
  "56a": {
    "functions": [
      "Menyatakan kejadian yang hampir terjadi"
    ],
    "note": "넘어질 뻔했어요 lazim untuk insiden lampau. Bukan pola instruksi. Untuk memperingatkan risiko mendatang, dapat memakai 넘어질 수 있으니 조심하세요."
  },
  "56b": {
    "functions": [
      "Menyatakan kejadian yang langsung menyusul"
    ],
    "note": "Kedua subjek boleh sama atau berbeda. A memakai dasar V tanpa -았/었- atau -겠-; B membawa waktu. Untuk melaporkan satu kejadian lampau yang langsung diikuti kejadian berikutnya, -자마자 lebih alami daripada -는 대로 bermakna “begitu”."
  },
  "57a": {
    "functions": [
      "Menyatakan sangkaan yang ternyata meleset",
      "Mengungkapkan fakta yang sebelumnya tidak diketahui"
    ],
    "note": "일하는 줄 알았어요 berarti “saya kira ia sedang bekerja”. 일하는 줄 몰랐어요 berarti “saya tidak tahu ia sedang bekerja”. Perhatikan perbedaan antara sangkaan yang meleset dan fakta yang baru diketahui."
  },
  "57b": {
    "functions": [
      "Menyatakan perubahan akibat keadaan luar",
      "Menyampaikan kabar tentang diri dengan rendah hati"
    ],
    "note": "맡게 됐어요 melaporkan perubahan, 맡게 될 거예요 meramalkan hasil. 맡도록 하세요 memberi instruksi, bukan hasil."
  },
  "58a": {
    "functions": [
      "Menambahkan nomina dengan N뿐만 아니라",
      "Menambahkan tindakan atau sifat dengan -(으)ㄹ 뿐만 아니라"
    ],
    "note": "N뿐만 아니라 menempel, V/A-(으)ㄹ 뿐만 아니라 berjarak. Bentuk seperti 참여했을 뿐만 아니라 dapat menambahkan fakta lampau."
  },
  "58b": {
    "functions": [
      "Mengharapkan keadaan yang mungkin terwujud",
      "Mengandaikan keadaan yang berbeda dari kenyataan",
      "Meminta dengan halus melalui harapan"
    ],
    "note": "왔으면 좋겠어요 bisa menyatakan harapan mendatang. Bentuk lampau pada syarat ini tidak selalu berarti waktu lampau. K-Center melarang akhiran perintah dan ajakan pada 좋겠다. Kalimat harapan tetap dapat berfungsi sebagai permintaan halus."
  },
  "59a": {
    "functions": [
      "Menyatakan hasil tetap berlaku sekalipun A terjadi"
    ],
    "note": "늦더라도 꼭 오세요 sah. Bentuk lampau seperti 늦었더라도 mungkin. Jika yang diinginkan sebab netral, periksa -기 때문에."
  },
  "59b": {
    "functions": [
      "Menduga penyebab dari gejala yang terlihat",
      "Menyisipkan pertanyaan sebagai isi yang diperiksa"
    ],
    "note": "Lihat apa yang muncul sesudah -는지. Jika B adalah gejala yang diamati, A bisa menjadi dugaan penyebab. Jika B berisi 알다, 모르다 atau 확인하다, A sering menjadi hal yang diketahui atau diperiksa."
  },
  "60a": {
    "functions": [
      "Menjelaskan peristiwa pemicu hasil buruk",
      "Menekankan hasil baik yang tak terduga setelah gangguan"
    ],
    "note": "B lazimnya merugikan, tetapi hasil positif yang mengejutkan juga mungkin. Jangan menempelkan -았/었- atau -겠- sebelum -는 바람에. K-Center membatasi hasil pada kini atau lampau."
  },
  "60b": {
    "functions": [
      "Menyatakan syarat untuk mencapai tujuan"
    ],
    "note": "신청하려면 서류를 내세요 dan 서류를 내야 해요 sah. -기 위해 menjawab “untuk apa?”, -(으)려면 mengantar “apa yang diperlukan?”."
  },
  "x0": {
    "functions": [
      "Menunjukkan dua perubahan derajat yang berkaitan",
      "Mempertegas perubahan dengan -(으)면 -(으)ㄹ수록"
    ],
    "note": "Mulai dari perubahan derajat A, lalu lihat dampak pada B. Tenses dinyatakan terutama pada B. Instruksi mungkin bila konteksnya meminta menyesuaikan diri seiring perubahan."
  },
  "x1": {
    "functions": [
      "Menyatakan tujuan formal",
      "Menyatakan aspirasi formal dengan -고자 하다"
    ],
    "note": "Pada pola tujuan formal yang diajarkan, subjek A dan B biasanya sama. Jangan memakai -았/었- atau -겠- sebelum -고자. Hindari menggabungkannya dengan perintah atau ajakan langsung; -기 위해(서) lebih fleksibel."
  },
  "x2": {
    "functions": [
      "Menyalahkan penyebab hasil buruk"
    ],
    "note": "Hasil B merugikan. Hindari perintah dan ajakan serta -았/었- atau -겠- langsung sebelum pewatas. Gunakan 온 탓에 untuk hujan yang telah turun."
  },
  "x3": {
    "functions": [
      "Menjelaskan gangguan yang menyertai akibat buruk",
      "Menyebut gangguan yang telah terjadi dengan -(으)ㄴ 통에"
    ],
    "note": "Gunakan 떠드는 통에 untuk gangguan yang berlangsung dan 온 통에 untuk hujan yang sudah turun. Jangan memilih 왔는 통에. K-Center membandingkan pola ini dengan 바람에 dan 탓에 di bagian 유사 문법."
  },
  "x4": {
    "functions": [
      "Memberi secara netral",
      "Menghormati penerima dengan 드리다",
      "Menghormati pemberi dengan 주시다"
    ],
    "note": "Jenis akhir dapat berubah sesuai kalimat. 선생님께 드리세요 adalah instruksi agar lawan bicara memberi kepada guru; 주세요 adalah permintaan untuk diberi."
  },
  "x5": {
    "functions": [
      "Menyambung dua pengamatan berurutan",
      "Mengontraskan pengamatan dulu dan sekarang",
      "Mengaitkan pengamatan dengan hasil"
    ],
    "note": "Biasanya klausa 1 tentang orang lain atau keadaan yang diamati. Peristiwa klausa 2 lazim dilaporkan, bukan perintah. Bandingkan dengan -았/었더니 untuk temuan setelah tindakan sendiri."
  }
};
