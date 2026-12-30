const grammarExamples = {
  "1a": {
    "korean": "제 동료는 기술자입니다.",
    "translation": "Rekan saya seorang teknisi.",
    "attachment": "기술자 + 입니다",
    "subject": "제 동료는 adalah topik/orang yang diidentifikasi.",
    "first": "Satu predikat nominal: 기술자입니다.",
    "second": "입니다 menyatakan identitas sekarang.",
    "ending": "Teknisi sebagai pertanyaan formal: 기술자입니까? (Apakah Anda teknisi?)"
  },
  "1b": {
    "korean": "저는 부산에 살고 동생은 서울에 살아요.",
    "translation": "Saya tinggal di Busan dan adik saya di Seoul.",
    "attachment": "저 berakhir vokal → 저는; 동생 berbatchim → 동생은.",
    "subject": "Dua topik berbeda sengaja dipertentangkan.",
    "first": "저는 부산에 살고 menyatakan tempat tinggal pertama.",
    "second": "동생은 서울에 살아요 menyatakan tempat tinggal kedua.",
    "ending": "Partikel juga bisa muncul dalam instruksi: 이 상자는 여기 두세요. (Untuk kotak ini, taruh di sini.)"
  },
  "2a": {
    "korean": "이쪽은 제 동료예요.",
    "translation": "Ini rekan saya.",
    "attachment": "동료 berakhir vokal → 동료예요. 책 berbatchim → 책이에요.",
    "subject": "이쪽은 menunjuk orang yang diperkenalkan.",
    "first": "Satu predikat nominal, 제 동료예요.",
    "second": "Waktu lampau memakai kopula berbeda: 어제는 휴일이었어요. (Kemarin hari libur.)",
    "ending": "이분이 동료예요? (Apakah ini rekan Anda?) memakai bentuk yang sama dengan intonasi tanya."
  },
  "2b": {
    "korean": "저건 제 신발이 아니에요.",
    "translation": "Itu bukan sepatu saya.",
    "attachment": "신발 berakhir ㄹ → 신발이.",
    "subject": "저건 topik; 제 신발이 adalah identitas yang ditolak.",
    "first": "Tidak ada klausa penghubung. 아니에요 menyangkal identitas.",
    "second": "Lampau: 그 사람은 담당자가 아니었어요. (Orang itu bukan petugas yang bertanggung jawab.)",
    "ending": "제 신발이 아니에요? dapat dibaca sebagai pertanyaan konfirmasi lewat intonasi."
  },
  "3a": {
    "korean": "제 사물함에 여분의 장갑이 있어요.",
    "translation": "Ada sarung tangan cadangan di loker saya.",
    "attachment": "장갑 + 이, lalu 있어요.",
    "subject": "장갑이 adalah benda yang ada; 제 사물함에 adalah lokasi.",
    "first": "Tidak ada klausa 1. Nomina 장갑 tidak membawa waktu.",
    "second": "있었어요 akan memindahkan keberadaan ke masa lampau.",
    "ending": "여분의 장갑이 있어요? (Ada sarung tangan cadangan?) berbentuk pertanyaan."
  },
  "3b": {
    "korean": "내일 아침에 공장에 오세요.",
    "translation": "Silakan datang ke pabrik besok pagi.",
    "attachment": "공장 + 에 menandai tujuan; 아침 + 에 menandai waktu.",
    "subject": "Pelaku yang diminta datang adalah lawan bicara, meski tidak ditulis.",
    "first": "공장에 adalah frasa tempat, bukan klausa.",
    "second": "오세요 adalah predikat. 내일 menunjukkan waktu yang dimaksud.",
    "ending": "오세요 merupakan instruksi sopan. Di sini 에 tetap melekat pada tujuan."
  },
  "4a": {
    "korean": "내일 저녁에 같이 운동해요.",
    "translation": "Besok malam, mari berolahraga bersama.",
    "attachment": "운동하다 → 운동해요.",
    "subject": "같이 mengandaikan pembicara dan lawan bicara.",
    "first": "Tidak ada klausa terpisah. 운동해요 adalah bentuk sopan.",
    "second": "내일 membuatnya bermakna rencana tanpa penanda masa depan tambahan.",
    "ending": "같이 운동해요 dapat berfungsi sebagai ajakan dalam dialog ini."
  },
  "4b": {
    "korean": "출입증을 보여 주세요.",
    "translation": "Tolong tunjukkan kartu aksesnya.",
    "attachment": "출입증 berbatchim → 출입증을.",
    "subject": "Lawan bicara menunjukkan; 출입증 adalah benda yang ditunjukkan.",
    "first": "출입증을 berupa objek, bukan klausa.",
    "second": "보여 주세요 menjadi predikat tegas di akhir.",
    "ending": "Objek 을 dapat tetap dipakai dalam permintaan, seperti pada contoh."
  },
  "5a": {
    "korean": "월요일에 서류를 가져오세요.",
    "translation": "Tolong bawa dokumennya hari Senin.",
    "attachment": "월요일 + 에 menandai waktu kegiatan.",
    "subject": "Orang yang datang membawa dokumen adalah lawan bicara.",
    "first": "월요일에 tidak membawa waktu gramatikal terpisah; ia menyebut titik waktu.",
    "second": "가져오세요 menyatakan instruksi untuk hari yang ditetapkan.",
    "ending": "Contoh merupakan perintah sopan, dengan partikel waktu tetap sama."
  },
  "5b": {
    "korean": "저는 어제 동료에게 편지를 보냈어요.",
    "translation": "Kemarin saya mengirim surat kepada rekan saya.",
    "attachment": "보내다 → 보냈어요; -었- berkontraksi pada dasar 보내-.",
    "subject": "저는 pelaku pengiriman; 동료에게 penerima.",
    "first": "Tidak ada klausa terpisah; lampau ditandai pada verba.",
    "second": "어제 dan 보냈어요 sama-sama menempatkan peristiwa di masa lalu.",
    "ending": "어제 편지를 보냈어요? menanyakan aksi lampau; bukan memerintahkan untuk mengirim."
  },
  "6a": {
    "korean": "이 공장에서는 금속 부품을 만듭니다.",
    "translation": "Pabrik ini memproduksi komponen logam.",
    "attachment": "만들- kehilangan ㄹ sebelum ㅂ → 만듭니다.",
    "subject": "Pelaku pembuatan tersirat sebagai perusahaan/pekerja.",
    "first": "Satu predikat formal, 만듭니다.",
    "second": "만들었습니다 dapat melaporkan satu kejadian lampau.",
    "ending": "금속 부품을 만듭니까? adalah pertanyaan formal."
  },
  "6b": {
    "korean": "회의는 2층에서 합시다.",
    "translation": "Mari adakan rapat di lantai dua.",
    "attachment": "2층 + 에서 memilih tempat aktivitas rapat.",
    "subject": "Peserta rapat mencakup pembicara dan lawan bicara.",
    "first": "2층에서 bukan klausa; itu frasa lokasi aktivitas.",
    "second": "합시다 menunjukkan ajakan untuk tindakan berikutnya.",
    "ending": "Partikel tetap sama walau predikat berupa ajakan."
  },
  "7a": {
    "korean": "밖이 추우니까 겉옷을 입으세요.",
    "translation": "Karena di luar dingin, kenakan jaket.",
    "attachment": "춥- + -(으)니까 → 추우니까, dengan perubahan ㅂ → 우.",
    "subject": "밖이 subjek keadaan dingin; lawan bicara diminta memakai jaket.",
    "first": "추우니까 menyebut kondisi saat ini sebagai alasan.",
    "second": "입으세요 berfungsi sebagai instruksi berikutnya.",
    "ending": "Konjugasi tidak beraturan ada pada alasan. Instruksinya berasal dari 입으세요."
  },
  "7b": {
    "korean": "저는 오늘 야근을 안 해요.",
    "translation": "Hari ini saya tidak lembur.",
    "attachment": "안 menegasikan bagian kerja pada 야근을 하다.",
    "subject": "저는 menunjukkan siapa yang tidak lembur.",
    "first": "안 tidak membentuk klausa, hanya menegasikan predikat.",
    "second": "Lampau: 어제는 야근을 안 했어요. (Kemarin saya tidak lembur.)",
    "ending": "Jangan lembur dinyatakan dengan 야근하지 마세요, bukan kalimat laporan ini."
  },
  "8a": {
    "korean": "팀장님은 어제 일찍 오셨어요.",
    "translation": "Kemarin ketua tim datang lebih awal.",
    "attachment": "오다 + -시- + lampau → 오셨어요.",
    "subject": "Yang dihormati adalah 팀장님 sebagai orang yang datang.",
    "first": "Tidak ada klausa terpisah; -시- muncul di dalam verba.",
    "second": "오셨어요 tetap honorifik walau lampau.",
    "ending": "이쪽으로 오세요. (Silakan datang kemari.) memakai bentuk hormat dalam permintaan."
  },
  "8b": {
    "korean": "서류를 확인하고 같이 제출합시다.",
    "translation": "Mari periksa dokumennya lalu kita serahkan bersama.",
    "attachment": "확인하다 → 확인하고.",
    "subject": "Pelaku kedua tindakan adalah kelompok yang diajak.",
    "first": "서류를 확인하고 menyebut tindakan pertama tanpa penanda waktu mandiri.",
    "second": "제출합시다 menyatakan ajakan untuk tindakan selanjutnya.",
    "ending": "Pada contoh ini ajakan berasal dari akhir kalimat. Periksa dulu apakah -고 memerinci atau mengurutkan tindakan."
  },
  "9a": {
    "korean": "따뜻한 물 한 잔 주세요.",
    "translation": "Tolong beri saya segelas air hangat.",
    "attachment": "따뜻한 물 한 잔 berupa frasa benda sebelum 주세요.",
    "subject": "Pemberi adalah lawan bicara; penerima umumnya pembicara.",
    "first": "Benda dan jumlah bukan klausa dengan waktu.",
    "second": "주세요 adalah predikat permintaan untuk tindakan mulai sekarang.",
    "ending": "Contoh secara langsung meminta barang."
  },
  "9b": {
    "korean": "동료하고 창고에 가세요.",
    "translation": "Silakan pergi ke gudang bersama rekan kerja.",
    "attachment": "동료 + 하고 menyatakan pendamping.",
    "subject": "Lawan bicara adalah pelaku; 동료 orang yang ikut bersama.",
    "first": "동료하고 bukan klausa terpisah.",
    "second": "가세요 adalah predikat instruksi.",
    "ending": "하고 dapat dipakai dalam perintah; perhatikan bedanya dengan 빵하고 우유 (roti dan susu)."
  },
  "10a": {
    "korean": "어제 일을 정말 빨리 끝냈네요!",
    "translation": "Wah, ternyata kamu menyelesaikan pekerjaan dengan cepat kemarin!",
    "attachment": "끝내다 + lampau + -네요 → 끝냈네요.",
    "subject": "Orang yang menyelesaikan bisa lawan bicara; pembicara yang bereaksi.",
    "first": "Satu klausa, tanpa penghubung waktu.",
    "second": "어제 dan 끝냈- menunjukkan peristiwa lampau, sementara reaksi muncul sekarang.",
    "ending": "Ini reaksi atas informasi, bukan instruksi untuk menyelesaikan pekerjaan."
  },
  "10b": {
    "korean": "이 서류를 먼저 확인해 주세요.",
    "translation": "Tolong periksa dokumen ini terlebih dahulu.",
    "attachment": "확인하다 → 확인해 주세요.",
    "subject": "Yang diminta memeriksa adalah lawan bicara.",
    "first": "확인해 adalah bentuk kerja sebelum verba bantu, bukan klausa waktu mandiri.",
    "second": "주세요 menempatkan tindakan sebagai permintaan.",
    "ending": "Untuk laporan lampau ubah ke 확인해 주셨어요 atau 확인해 줬어요 sesuai orangnya."
  },
  "11a": {
    "korean": "어제까지 안전 교육을 받아야 됐어요.",
    "translation": "Saya harus sudah mengikuti pelatihan keselamatan paling lambat kemarin.",
    "attachment": "받다 → 받아야 되다.",
    "subject": "Orang yang wajib mengikuti dipahami dari konteks.",
    "first": "받아야 menyebut kewajiban, tanpa -았/었- di bagian itu.",
    "second": "됐어요 menempatkan kewajiban di masa lampau.",
    "ending": "안전 교육을 받으세요 meminta langsung; 받아야 돼요 menyatakan kewajiban yang bisa dipahami sebagai instruksi."
  },
  "11b": {
    "korean": "제가 내일 아침에 다시 확인할게요.",
    "translation": "Saya akan memeriksanya lagi besok pagi.",
    "attachment": "확인하다 + -(으)ㄹ게요 → 확인할게요.",
    "subject": "제가 adalah pembicara yang berkomitmen.",
    "first": "Tidak ada klausa terpisah; 확인하- tidak diberi tanda lampau.",
    "second": "내일 아침에 memperjelas saat janji akan dilaksanakan.",
    "ending": "Bentuk ini janji pembicara. Lawan bicara bisa dimintai bantuan dengan 확인해 주시겠어요?."
  },
  "12a": {
    "korean": "이 항목은 연필로 표시하세요.",
    "translation": "Tandai bagian ini dengan pensil.",
    "attachment": "연필 + 로 karena akhir ㄹ.",
    "subject": "Lawan bicara adalah pelaku, 연필 alatnya.",
    "first": "연필로 bukan klausa atau penanda waktu.",
    "second": "표시하세요 menjelaskan apa yang harus dilakukan.",
    "ending": "(으)로 tetap digunakan saat predikat berbentuk perintah."
  },
  "12b": {
    "korean": "눈이 많이 와서 버스가 늦었어요.",
    "translation": "Bus terlambat karena salju turun lebat.",
    "attachment": "오다 → 와서, bentuk -아서/어서.",
    "subject": "눈이 subjek bagian sebab; 버스가 subjek bagian akibat.",
    "first": "눈이 많이 와서 tidak mendapat penanda lampau tambahan dalam contoh ini.",
    "second": "늦었어요 menandai hasil lampau.",
    "ending": "Untuk memberi instruksi dari alasan ini: 눈이 많이 오니까 천천히 운전하세요. (Karena salju lebat, pelan-pelanlah menyetir.)"
  },
  "13a": {
    "korean": "일기 예보를 보니 내일 비가 올 거예요.",
    "translation": "Dilihat dari prakiraan cuaca, besok akan hujan.",
    "attachment": "오다 → 올 거예요.",
    "subject": "비가 subjek peristiwa yang diperkirakan, bukan manusia yang berjanji.",
    "first": "일기 예보를 보니 adalah petunjuk; 올 tidak memakai -겠- tambahan.",
    "second": "내일 memperjelas waktu perkiraan, predikatnya 올 거예요.",
    "ending": "비가 올 거예요? menanyakan perkiraan. Saya berjanji akan datang memakai 제가 올게요."
  },
  "13b": {
    "korean": "길이 막혀서 약속 장소에 제시간에 못 갔어요.",
    "translation": "Karena macet, saya tidak bisa sampai di tempat pertemuan tepat waktu.",
    "attachment": "못 menegasikan kemampuan pergi pada 갔어요.",
    "subject": "Orang yang gagal datang tersirat; kemacetan adalah kendalanya.",
    "first": "길이 막혀서 memberi latar penyebab.",
    "second": "못 갔어요 menempatkan kegagalan di masa lampau.",
    "ending": "Instruksi larangan memakai 가지 마세요. 못 가요 melaporkan kendala."
  },
  "14a": {
    "korean": "다음 모퉁이에서 오른쪽으로 도세요.",
    "translation": "Di sudut berikutnya, beloklah ke kanan.",
    "attachment": "오른쪽 + 으로 karena batchim ㄱ.",
    "subject": "Pelaku belok adalah lawan bicara.",
    "first": "오른쪽으로 adalah arah, bukan klausa.",
    "second": "도세요 adalah predikat instruksi setelah informasi lokasi.",
    "ending": "Contoh meminta tindakan, dan partikel arah tidak berubah."
  },
  "14b": {
    "korean": "문을 조금 여세요.",
    "translation": "Silakan buka pintunya sedikit.",
    "attachment": "열다 → 여세요 dengan penghilangan ㄹ.",
    "subject": "Lawan bicara diminta membuka pintu.",
    "first": "Satu klausa instruksi. Bentuk dasar 열- tidak diberi lampau.",
    "second": "여세요 adalah akhir instruksi untuk tindakan berikutnya.",
    "ending": "Penggunaan hormat berbeda pada 어제 오셨어요? (Apakah Anda datang kemarin?)"
  },
  "15a": {
    "korean": "그 직원은 어제 파란 헬멧을 쓰고 있었어요.",
    "translation": "Pegawai itu kemarin mengenakan helm biru.",
    "attachment": "쓰다 + -고 있다 → 쓰고 있었어요.",
    "subject": "그 직원은 pemakai; 파란 헬멧을 benda yang dipakai.",
    "first": "쓰고 menyebut keadaan memakai, bukan klausa lampau mandiri.",
    "second": "있었어요 dan 어제 menempatkan keadaan di masa lampau.",
    "ending": "Untuk menyuruh tetap mengenakannya: 헬멧을 쓰고 계세요. (Tetap kenakan helm.)"
  },
  "15b": {
    "korean": "작은 상자를 먼저 가져오세요.",
    "translation": "Bawa kotak kecil itu terlebih dahulu.",
    "attachment": "작다 → 작은 sebelum 상자.",
    "subject": "상자 yang kecil adalah objek, bukan orang yang diminta bertindak.",
    "first": "작은 상자 membentuk frasa nomina; kecil adalah ciri benda.",
    "second": "가져오세요 adalah predikat instruksi.",
    "ending": "Perintah dapat mengikuti frasa nomina berpewatas, seperti dalam kalimat ini."
  },
  "16a": {
    "korean": "저는 작년에 부산에서 일하고 싶었어요.",
    "translation": "Tahun lalu saya ingin bekerja di Busan.",
    "attachment": "일하다 + -고 싶다.",
    "subject": "저는 orang yang menginginkan. Untuk pihak ketiga, 동료는 쉬고 싶어 해요 lazim dipakai.",
    "first": "일하고 menyebut aktivitas yang diinginkan, tanpa penanda lampau di dalamnya.",
    "second": "싶었어요 menempatkan keinginan pada tahun lalu.",
    "ending": "부산에서 일하고 싶어요? menanyakan keinginan lawan bicara."
  },
  "16b": {
    "korean": "길이 멀지만 같이 갑시다.",
    "translation": "Walaupun jauh, mari kita pergi bersama.",
    "attachment": "멀다 + -지만 → 멀지만.",
    "subject": "길이 subjek dari sifat “jauh”; kelompok yang diajak menjadi pelaku pergi.",
    "first": "길이 멀지만 menyebut keadaan yang menjadi kontras.",
    "second": "같이 갑시다 menyatakan ajakan meski ada kendala.",
    "ending": "Ajakan dimungkinkan setelah -지만, seperti pada contoh."
  },
  "17a": {
    "korean": "공장에 도착했을 때 담당자에게 전화했어요.",
    "translation": "Saat tiba di pabrik, saya menelepon petugas.",
    "attachment": "도착하다 → 도착했을 때 untuk kejadian yang sudah terlaksana.",
    "subject": "Pelaku tiba dan menelepon sama pada contoh, walau tidak ditulis.",
    "first": "도착했을 때 menempatkan titik acuan pada kedatangan yang sudah terjadi.",
    "second": "전화했어요 menyatakan aksi utama lampau.",
    "ending": "도착할 때 알려 주세요. (Beri tahu saat tiba.) diakhiri permintaan."
  },
  "17b": {
    "korean": "어제 일찍 가려고 했지만 회의가 길어졌어요.",
    "translation": "Kemarin saya berniat pergi lebih awal, tetapi rapatnya berlangsung lebih lama.",
    "attachment": "가다 → 가려고 하다.",
    "subject": "Pelaku 가다 adalah orang yang berniat pada 하다; 회의 adalah subjek dari perubahan di bagian kontras.",
    "first": "가려고 menyebut tujuan yang masih diniatkan.",
    "second": "했지만 menempatkan niat di masa lampau; 길어졌어요 melaporkan alasan situasinya berubah.",
    "ending": "Contoh melaporkan niat. Ajakan pergi langsung: 같이 일찍 갑시다."
  },
  "18a": {
    "korean": "저는 사진을 찍는 것을 좋아해요.",
    "translation": "Saya suka mengambil foto.",
    "attachment": "찍다 → 찍는 것 + 을.",
    "subject": "저는 subjek 좋아해요; saya juga pelaku mengambil foto di konteks ini.",
    "first": "사진을 찍는 것 adalah kegiatan yang dijadikan objek.",
    "second": "좋아해요 menunjukkan kesukaan sekarang atau kebiasaan.",
    "ending": "책을 읽는 것을 권해요. (Saya menyarankan membaca buku.) merupakan saran melalui predikat lain."
  },
  "18b": {
    "korean": "제가 가방을 들어 드릴까요?",
    "translation": "Mau saya bawakan tas Anda?",
    "attachment": "드리다 → 드릴까요?",
    "subject": "제가 menunjukkan pembicara yang menawarkan diri.",
    "first": "Tidak ada klausa syarat. 들어 드리다 menyebut bantuan yang ditawarkan.",
    "second": "-ㄹ까요? menempatkan tindakan sebagai tawaran ke depan.",
    "ending": "같이 갈까요? (Mau pergi bersama?) adalah ajakan berbentuk pertanyaan."
  },
  "19a": {
    "korean": "이 도구를 한 번 사용해 보세요.",
    "translation": "Cobalah gunakan alat ini sekali.",
    "attachment": "사용하다 → 사용해 보다.",
    "subject": "Lawan bicara adalah orang yang mencoba menggunakan.",
    "first": "사용해 menyatakan tindakan yang dicoba, tanpa waktu terpisah.",
    "second": "보세요 menandai permintaan untuk mencoba.",
    "ending": "사용해 보세요 cocok untuk instruksi; 사용해 봤어요 untuk pengalaman lampau."
  },
  "19b": {
    "korean": "채소를 씻어서 바구니에 담으세요.",
    "translation": "Cuci sayurnya lalu masukkan ke keranjang.",
    "attachment": "씻다 → 씻어서.",
    "subject": "Lawan bicara mencuci dan menaruh sayur yang sama.",
    "first": "채소를 씻어서 menyebut langkah persiapan tanpa lampau.",
    "second": "담으세요 adalah instruksi untuk langkah berikutnya.",
    "ending": "Bentuk perintah boleh pada fungsi urutan, seperti pada contoh."
  },
  "20a": {
    "korean": "전화가 왔을 때 저는 보고서를 읽고 있었어요.",
    "translation": "Saat telepon masuk, saya sedang membaca laporan.",
    "attachment": "읽다 → 읽고 있다 → 읽고 있었어요.",
    "subject": "저는 orang yang membaca; 전화가 adalah subjek dari klausa waktu.",
    "first": "전화가 왔을 때 menjelaskan waktu acuan; 읽고 belum menandai lampau sendiri.",
    "second": "있었어요 menempatkan proses membaca pada waktu lampau.",
    "ending": "Perintah meneruskan bacaan bisa berbunyi 계속 읽고 계세요. (Silakan terus membaca.)"
  },
  "20b": {
    "korean": "저는 우유 대신 차를 마실래요.",
    "translation": "Saya pilih minum teh sebagai ganti susu.",
    "attachment": "마시다 + -ㄹ래요.",
    "subject": "저는 menunjukkan orang yang memilih.",
    "first": "Tidak ada klausa terpisah; 마시- menyebut pilihan.",
    "second": "마실래요 merupakan pilihan yang akan dilakukan.",
    "ending": "뭘 드실래요? (Anda mau minum apa?) menanyakan pilihan lawan bicara."
  },
  "21a": {
    "korean": "작업이 끝났으면 도구를 정리하세요.",
    "translation": "Kalau pekerjaan sudah selesai, bereskan alatnya.",
    "attachment": "끝나다 + -았- + -(으)면 → 끝났으면.",
    "subject": "작업이 subjek A, lawan bicara pelaku B.",
    "first": "A memakai penanda selesai sebagai syarat.",
    "second": "B memberi tindakan setelah syarat terpenuhi.",
    "ending": "정리하세요 berfungsi sebagai perintah."
  },
  "21b": {
    "korean": "작동 중에는 기계를 만지지 마세요.",
    "translation": "Jangan menyentuh mesin saat beroperasi.",
    "attachment": "만지다 + -지 마세요.",
    "subject": "Larangan tertuju pada lawan bicara.",
    "first": "작동 중에는 frasa waktu, bukan predikat lampau.",
    "second": "마세요 membentuk larangan yang berlaku sekarang/nanti.",
    "ending": "Untuk ajakan bersama, 같이 들어가지 맙시다. (Mari kita sama-sama tidak masuk.)"
  },
  "22a": {
    "korean": "자료가 다 준비됐으니까 회의를 시작합시다.",
    "translation": "Karena materinya sudah siap, mari mulai rapat.",
    "attachment": "준비되다 + -었- + -(으)니까 → 준비됐으니까.",
    "subject": "자료가 subjek A; para peserta memulai rapat.",
    "first": "A memakai lampau untuk kondisi yang sudah tercapai.",
    "second": "B menyerukan rapat mulai sekarang.",
    "ending": "시작합시다 mengajak memulai. Ini -(으)니까 untuk alasan, bukan -(으)니까 untuk penemuan."
  },
  "22b": {
    "korean": "점검이 끝난 후에 기계를 켜세요.",
    "translation": "Nyalakan mesin setelah pemeriksaan selesai.",
    "attachment": "끝나다 → 끝난 후에.",
    "subject": "점검이 subjek A. Operator adalah pelaku B.",
    "first": "끝난 menandai pemeriksaan selesai relatif terhadap menyalakan.",
    "second": "켜세요 menetapkan aksi berikutnya.",
    "ending": "B dapat berupa perintah meski A belum selesai pada saat berbicara."
  },
  "23a": {
    "korean": "제가 처음 왔는데 접수처가 어디예요?",
    "translation": "Ini pertama kali saya datang. Loket pendaftarannya di mana?",
    "attachment": "오다 + lampau + -는데 → 왔는데.",
    "subject": "제가 subjek A; 접수처가 subjek pertanyaan B.",
    "first": "A bisa lampau, yakni saya sudah datang.",
    "second": "B menanyakan lokasi sekarang.",
    "ending": "Untuk instruksi: 길이 좁은데 천천히 가세요. (Jalannya sempit, jalanlah pelan-pelan.)"
  },
  "23b": {
    "korean": "내일 두 시에 만나지요?",
    "translation": "Besok kita bertemu pukul dua, kan?",
    "attachment": "만나다 + -지요?",
    "subject": "Pelaku dipahami sebagai kedua orang yang akan bertemu.",
    "first": "Tidak ada dua klausa. 내일 adalah keterangan waktu.",
    "second": "-지요? meminta konfirmasi tentang jadwal.",
    "ending": "어제 만났지요? mengonfirmasi pertemuan lampau; bentuk ini tanya, bukan ajakan langsung."
  },
  "24a": {
    "korean": "물건을 반품하려고 매장에 갔어요.",
    "translation": "Saya pergi ke toko untuk mengembalikan barang.",
    "attachment": "반품하다 + -려고.",
    "subject": "Orang yang pergi juga bermaksud mengembalikan barang.",
    "first": "반품하려고 menyatakan tujuan, tanpa -겠-.",
    "second": "갔어요 menempatkan perjalanan di masa lampau.",
    "ending": "Untuk instruksi tujuan: 반품하려면 영수증을 가져오세요. (Kalau ingin retur, bawalah struk.)"
  },
  "24b": {
    "korean": "서명은 이 칸에 하면 돼요.",
    "translation": "Cukup tanda tangani kolom ini.",
    "attachment": "하다 + -(으)면 되다 → 하면 돼요.",
    "subject": "Lawan bicara dipahami sebagai orang yang harus memenuhi syarat.",
    "first": "하면 menyatakan langkah minimum yang cukup.",
    "second": "돼요 menyatakan bahwa langkah itu cukup sekarang.",
    "ending": "하면 돼요 memberi panduan. 하세요 adalah instruksi langsung."
  },
  "25a": {
    "korean": "교육을 받으러 내일 본사에 가요.",
    "translation": "Besok saya pergi ke kantor pusat untuk mengikuti pelatihan.",
    "attachment": "받다 + -으러 lalu verba gerak 가다.",
    "subject": "Orang yang pergi juga akan mengikuti pelatihan.",
    "first": "받으러 menyatakan tujuan tanpa penanda waktu terpisah.",
    "second": "본사에 가요 dengan 내일 menyebut rencana mendatang.",
    "ending": "같이 교육을 받으러 갑시다. (Mari pergi mengikuti pelatihan.) adalah ajakan yang sah."
  },
  "25b": {
    "korean": "도로가 막혔기 때문에 버스가 돌아갔어요.",
    "translation": "Karena jalan macet, bus mengambil jalan memutar.",
    "attachment": "막히다 + -었- + -기 때문에.",
    "subject": "도로가 subjek A; 버스가 subjek B.",
    "first": "막혔기 때문에 menunjukkan sebab lampau.",
    "second": "돌아갔어요 menunjukkan hasil lampau.",
    "ending": "Dalam dialog instruksi, 도로가 막혔으니까 다른 길로 가세요. (Karena jalan macet, ambil jalan lain.) terdengar alami."
  },
  "26a": {
    "korean": "이쪽 문으로 나가도 돼요?",
    "translation": "Boleh keluar lewat pintu ini?",
    "attachment": "나가다 → 나가도 돼요? Bandingkan dengan kata sifat 작다 dalam 상자가 좀 작아도 돼요? (Bolehkah kotaknya agak kecil?)",
    "subject": "Orang yang hendak keluar adalah pembicara, tersirat pada pertanyaan.",
    "first": "나가도 menyebut tindakan yang ingin diizinkan.",
    "second": "돼요? menanyakan izin saat ini.",
    "ending": "Jawaban “네, 나가셔도 돼요” memberi izin, bukan mewajibkan keluar."
  },
  "26b": {
    "korean": "방은 좁은데 창문은 커요.",
    "translation": "Kamarnya sempit, tetapi jendelanya besar.",
    "attachment": "좁다 → 좁은데, bukan *좁는데.",
    "subject": "방 dan 창문 adalah dua hal yang dibandingkan.",
    "first": "좁은데 menyatakan kondisi pertama.",
    "second": "커요 menyampaikan keadaan kedua dalam kontras.",
    "ending": "Pada fungsi latar: 방이 좁은데 밖에서 기다려 주세요. (Kamarnya sempit, tolong tunggu di luar.)"
  },
  "27a": {
    "korean": "지금 사진을 찍는 사람이 제 친구예요.",
    "translation": "Orang yang sedang memotret itu teman saya.",
    "attachment": "찍다 + -는 sebelum 사람.",
    "subject": "Orang yang memotret adalah orang yang diidentifikasi.",
    "first": "찍는 menunjukkan tindakan berlangsung saat ini.",
    "second": "제 친구예요 menyatakan identitasnya.",
    "ending": "사진을 찍는 사람에게 물어보세요. (Tanyakan pada orang yang sedang memotret.) bisa berbentuk instruksi."
  },
  "27b": {
    "korean": "저는 부산에서 그 음식을 먹어 봤어요.",
    "translation": "Saya pernah mencoba makanan itu di Busan.",
    "attachment": "먹다 → 먹어 보다.",
    "subject": "저는 orang yang pernah mencoba.",
    "first": "먹어 menamai tindakan yang dicoba.",
    "second": "봤어요 menyatakan pengalaman lampau.",
    "ending": "한 번 먹어 보세요. (Cobalah sekali.) memakai bentuk permintaan, bukan pengalaman."
  },
  "28a": {
    "korean": "점검을 마치고 나서 같이 출발합시다.",
    "translation": "Setelah selesai memeriksa, mari berangkat bersama.",
    "attachment": "마치다 + -고 나서.",
    "subject": "Kelompok yang diajak menuntaskan pemeriksaan dan berangkat.",
    "first": "마치고 나서 menekankan selesai dulu, tanpa penanda lampau.",
    "second": "출발합시다 menjadi langkah berikutnya.",
    "ending": "Pada contoh latihan ini, ajakan berada di akhir kalimat. Periksa rujukan fungsi di atas sebelum menggeneralisasi."
  },
  "28b": {
    "korean": "저는 이 기계를 작동시킬 줄 알아요.",
    "translation": "Saya tahu cara mengoperasikan mesin ini.",
    "attachment": "작동시키다 → 작동시킬 줄.",
    "subject": "저는 orang yang menguasai keterampilan.",
    "first": "작동시킬 bukan penanda bahwa mesin akan dioperasikan besok; di sini bagian dari nama keterampilan.",
    "second": "알아요 menyatakan pengetahuan saat ini.",
    "ending": "작동시킬 줄 알아요? dapat menanyakan keterampilan. Untuk instruksi gunakan 작동시키세요."
  },
  "29a": {
    "korean": "정원이 다 차서 오늘은 등록할 수 없어요.",
    "translation": "Karena kuota penuh, hari ini saya tidak bisa mendaftar.",
    "attachment": "등록하다 + -ㄹ 수 없다.",
    "subject": "Pelaku mendaftar tersirat; penyebabnya kapasitas kelas.",
    "first": "정원이 다 차서 memberi alasan; 등록할 merupakan bentuk tetap pada pola kemampuan.",
    "second": "없어요 menyatakan tidak bisa pada hari ini.",
    "ending": "등록할 수 있어요? menanyakan kemungkinan, bukan perintah untuk mendaftar."
  },
  "29b": {
    "korean": "이곳에서는 사진을 찍으면 안 돼요.",
    "translation": "Di sini dilarang memotret.",
    "attachment": "찍다 + -으면 안 되다.",
    "subject": "Aturan berlaku bagi siapa pun yang berada di sini.",
    "first": "찍으면 menyebut tindakan yang dilarang.",
    "second": "안 돼요 menyatakan norma yang berlaku.",
    "ending": "Kalimat berfungsi melarang. Larangan langsung bisa memakai 사진을 찍지 마세요."
  },
  "30a": {
    "korean": "소리가 없는 걸 보니 아기가 자는 것 같아요.",
    "translation": "Dari suasana yang hening, sepertinya bayinya sedang tidur.",
    "attachment": "자다 → 자는 것 같다.",
    "subject": "아기가 subjek dalam dugaan; pembicara yang menyimpulkan.",
    "first": "자는 menandai tindakan kini di dalam dugaan.",
    "second": "같아요 memberi penilaian saat ini.",
    "ending": "Bentuknya pernyataan dugaan. 아기가 잘 것 같아요 menggeser dugaan ke waktu mendatang."
  },
  "30b": {
    "korean": "글씨가 작아서 이 표는 읽기 어려웠어요.",
    "translation": "Karena hurufnya kecil, tabel ini sulit dibaca.",
    "attachment": "읽다 + -기 쉽다/어렵다.",
    "subject": "Tabel merupakan topik, seseorang yang membaca tersirat.",
    "first": "글씨가 작아서 memberi alasan; 읽기 menamai tindakan yang dinilai.",
    "second": "어려웠어요 meletakkan kesulitan pada masa lalu.",
    "ending": "이 표는 읽기 어려워요? menanyakan kesulitan. 읽으세요 baru menjadi perintah membaca."
  },
  "31a": {
    "korean": "안전화가 좀 커 보이는데 걷기 불편하지 않아요?",
    "translation": "Sepatu keselamatannya kelihatan agak besar. Apa tidak mengganggu saat berjalan?",
    "attachment": "크다 → 커 보이다.",
    "subject": "안전화가 subjek kesan; lawan bicara orang yang mungkin tidak nyaman.",
    "first": "커 보이는데 memberi kesan visual sekarang.",
    "second": "걷기 불편하지 않아요? meminta konfirmasi.",
    "ending": "Ini pertanyaan setelah kesan. 신어 보세요 adalah permintaan untuk coba mengenakan, dengan pola -아/어 보다."
  },
  "31b": {
    "korean": "끈을 짧게 잘라 주세요.",
    "translation": "Tolong potong talinya hingga pendek.",
    "attachment": "짧다 → 짧게 sebagai keterangan hasil.",
    "subject": "Lawan bicara memotong; 끈을 objeknya.",
    "first": "짧게 bukan klausa waktu, tetapi hasil yang diminta.",
    "second": "잘라 주세요 adalah predikat tindakan.",
    "ending": "Perintah ini menargetkan hasil potongan, bukan memilih tali yang sudah pendek."
  },
  "32a": {
    "korean": "시간이 바뀌었다고 어제 말했잖아요.",
    "translation": "Kan kemarin saya sudah bilang waktunya berubah.",
    "attachment": "말하다 → 말했잖아요.",
    "subject": "Pembicara mengingatkan sesuatu kepada lawan bicara.",
    "first": "시간이 바뀌었다고 adalah isi kutipan, bukan alasan yang dibentuk oleh -잖아요.",
    "second": "말했잖아요 menunjuk pemberitahuan lampau.",
    "ending": "Ungkapan mengingatkan, bukan perintah. Untuk saran baru gunakan bentuk instruksi terpisah."
  },
  "32b": {
    "korean": "회의 전에 창문을 열어 놓으세요.",
    "translation": "Sebelum rapat, bukalah jendela dan biarkan terbuka.",
    "attachment": "열다 → 열어 놓다. Yang dipertahankan adalah keadaan terbuka.",
    "subject": "Lawan bicara diminta membuka jendela dan membiarkannya terbuka.",
    "first": "열어 menyebut tindakan awal. 회의 전에 menentukan batas waktunya.",
    "second": "놓으세요 meminta hasilnya dipertahankan.",
    "ending": "창문을 열어 놓읍시다. (Mari buka jendela dan biarkan terbuka.) Ajakan memakai 놓읍시다."
  },
  "33a": {
    "korean": "이 식당은 근처 식당들보다 비싼 편이에요.",
    "translation": "Restoran ini tergolong mahal dibandingkan restoran sekitar.",
    "attachment": "비싸다 → 비싼 편이다.",
    "subject": "이 식당은 yang dinilai.",
    "first": "비싼 mewatasi 편; memakai sifat kini.",
    "second": "이에요 menyampaikan penilaian saat ini.",
    "ending": "Ini penilaian relatif. Untuk bertanya: 다른 곳보다 비싼 편이에요?"
  },
  "33b": {
    "korean": "오늘은 일찍 갈게요. 저녁에 약속이 있거든요.",
    "translation": "Hari ini saya pulang lebih awal karena ada janji malam nanti.",
    "attachment": "있다 + -거든요.",
    "subject": "Pembicara yang akan pulang dan memiliki janji.",
    "first": "오늘은 일찍 갈게요 adalah keputusan yang dijelaskan.",
    "second": "약속이 있거든요 menyampaikan alasan yang belum disebut.",
    "ending": "Ini alasan dalam percakapan, bukan perintah. Untuk syarat instruksi: 도착하거든 연락하세요. (Kalau sudah tiba, hubungi saya.)"
  },
  "34a": {
    "korean": "어제 가 보니 회의실이 조용하던데요.",
    "translation": "Waktu saya datang kemarin, ruang rapatnya ternyata sepi.",
    "attachment": "조용하다 + -던데요.",
    "subject": "Pembicara mengamati; 회의실이 subjek keadaan yang dilihat.",
    "first": "어제 가 보니 menunjukkan bahwa informasinya dari pengalaman lampau.",
    "second": "조용하던데요 menuturkan pengamatan yang diingat.",
    "ending": "Bentuk ini menyampaikan pengamatan. 조용히 하세요 adalah instruksi agar tenang."
  },
  "34b": {
    "korean": "어제 동료가 다음 주부터 쉰다고 했어요.",
    "translation": "Kemarin rekan saya bilang ia akan mulai libur minggu depan.",
    "attachment": "쉬다 + -ㄴ다고 → 쉰다고.",
    "subject": "동료가 subjek ujaran; orang yang sedang melapor bisa berbeda.",
    "first": "다음 주부터 쉰다고 menyatakan jadwal mendatang dalam isi laporan.",
    "second": "어제 … 했어요 menempatkan tindakan melapor di masa lampau.",
    "ending": "쉬자고 했어요 melaporkan ajakan. 쉰다고 했어요 melaporkan pernyataan."
  },
  "35a": {
    "korean": "다 같이 상자를 옮깁시다.",
    "translation": "Mari kita pindahkan kotak-kotak ini bersama.",
    "attachment": "옮기다 → 옮깁시다.",
    "subject": "Kelompok yang diajak mencakup pembicara.",
    "first": "Tidak ada klausa 1. Dasar 옮기- tidak diberi penanda lampau.",
    "second": "옮깁시다 mengarahkan aksi selanjutnya.",
    "ending": "Akhiran ini merupakan ajakan. 옮기세요 meminta lawan bicara bertindak."
  },
  "35b": {
    "korean": "내일 쓸 장비를 어제 준비했어요.",
    "translation": "Kemarin saya menyiapkan peralatan yang akan dipakai besok.",
    "attachment": "쓰다 → 쓸 sebelum 장비.",
    "subject": "Orang yang memakai dapat berbeda dari orang yang menyiapkan.",
    "first": "내일 쓸 menunjukkan waktu pemakaian masih mendatang.",
    "second": "어제 준비했어요 menempatkan persiapan di masa lampau.",
    "ending": "내일 쓸 장비를 준비하세요. (Siapkan peralatan untuk besok.) dapat berakhir dengan instruksi."
  },
  "36a": {
    "korean": "어제 검수한 상품만 보내세요.",
    "translation": "Kirim hanya barang yang diperiksa kemarin.",
    "attachment": "검수하다 → 검수한 sebelum 상품.",
    "subject": "Petugas pemeriksa bisa berbeda dari orang yang diminta mengirim.",
    "first": "검수한 merupakan pemeriksaan yang sudah selesai sejak kemarin.",
    "second": "보내세요 meminta pengiriman sekarang atau nanti.",
    "ending": "Perintah berada di 보내세요; bentuk pewatas tetap 검수한."
  },
  "36b": {
    "korean": "제가 먼저 확인하겠습니다.",
    "translation": "Saya akan memeriksanya terlebih dahulu.",
    "attachment": "확인하다 + -겠- + -습니다.",
    "subject": "제가 adalah pembicara yang menyatakan tekad.",
    "first": "Tidak ada klausa terpisah di sini.",
    "second": "-겠습니다 menunjukkan kesediaan/tekad dalam ragam formal.",
    "ending": "확인해 주시겠어요? (Bersediakah Anda memeriksanya?) meminta lewat bentuk tanya."
  },
  "37a": {
    "korean": "조금 늦어도 꼭 오세요.",
    "translation": "Tetaplah datang meski sedikit terlambat.",
    "attachment": "늦다 → 늦어도.",
    "subject": "Lawan bicara yang mungkin terlambat juga diminta datang.",
    "first": "늦어도 memberi kondisi yang tidak mengubah permintaan.",
    "second": "꼭 오세요 menetapkan apa yang tetap diminta.",
    "ending": "Konsesi dapat diikuti perintah, seperti pada contoh."
  },
  "37b": {
    "korean": "동료가 같이 식당에 가자고 했어요.",
    "translation": "Rekan saya mengajak pergi ke kantin bersama.",
    "attachment": "가다 + -자고 하다.",
    "subject": "동료가 pengusul; yang diajak bisa termasuk pembicara.",
    "first": "같이 식당에 가자 adalah isi ajakan, tanpa penanda lampau.",
    "second": "했어요 menempatkan ujaran di masa lalu.",
    "ending": "Ajakan berasal dari ujaran yang dilaporkan, bukan dari predikat 했어요."
  },
  "38a": {
    "korean": "작업하면서 휴대전화를 보지 마세요.",
    "translation": "Jangan melihat ponsel sambil bekerja.",
    "attachment": "작업하다 + -(으)면서.",
    "subject": "Orang yang bekerja dan dilarang melihat ponsel sama.",
    "first": "작업하면서 menyatakan aktivitas yang sedang berjalan.",
    "second": "보지 마세요 menahan tindakan yang akan tumpang tindih.",
    "ending": "Klausa utama dapat berbentuk larangan."
  },
  "38b": {
    "korean": "제가 도착했을 때 동료는 수리 기사에게 전화하는 중이었어요.",
    "translation": "Saat saya tiba, rekan saya sedang menelepon teknisi.",
    "attachment": "전화하다 → 전화하는 중이다.",
    "subject": "Saya yang tiba, rekan saya yang sedang menelepon.",
    "first": "전화하는 memakai -는 karena kegiatan berlangsung saat saya tiba.",
    "second": "중이었어요 menempatkan proses itu di masa lampau.",
    "ending": "Ini laporan. Untuk meminta tindakan, gunakan 수리 기사에게 전화해 주세요. (Tolong telepon teknisi.)"
  },
  "39a": {
    "korean": "반장님이 작업을 시작하지 말라고 했어요.",
    "translation": "Mandor menyuruh agar pekerjaan jangan dimulai.",
    "attachment": "시작하지 마세요 → 시작하지 말라고 하다.",
    "subject": "반장님이 memberi instruksi; pekerja adalah penerima instruksi.",
    "first": "시작하지 말라고 adalah isi larangan, tanpa penanda lampau.",
    "second": "했어요 melaporkan kapan instruksi disampaikan.",
    "ending": "Larangan ada dalam kutipan. Akhiran utama ialah bentuk laporan."
  },
  "39b": {
    "korean": "버스가 출발하기 전에 표를 샀어요.",
    "translation": "Saya membeli tiket sebelum bus berangkat.",
    "attachment": "출발하다 → 출발하기 전에.",
    "subject": "버스가 subjek A, saya subjek tersirat B.",
    "first": "출발하기 전에 menyatakan batas waktu tanpa -았/었-.",
    "second": "샀어요 menandai pembelian lampau.",
    "ending": "출발하기 전에 확인하세요. (Periksalah sebelum berangkat.) boleh berisi perintah."
  },
  "40a": {
    "korean": "오늘 만나는 대신에 내일 전화하기로 했어요.",
    "translation": "Sebagai ganti bertemu hari ini, kami memutuskan akan menelepon besok.",
    "attachment": "만나다 → 만나는 대신에.",
    "subject": "Kedua pihak yang sepakat mengganti cara berkomunikasi dipahami dari konteks.",
    "first": "만나는 대신에 menyebut kegiatan yang diganti, tidak menyatakan bahwa pertemuan sudah terjadi.",
    "second": "전화하기로 했어요 menyatakan keputusan lampau. 내일 memberi waktu telepon.",
    "ending": "기다리는 대신에 먼저 전화하세요. (Daripada menunggu, teleponlah dulu.) bisa menjadi instruksi."
  },
  "40b": {
    "korean": "사무실 불이 꺼져 있어요. 다들 퇴근했나 봐요.",
    "translation": "Lampu kantor mati. Sepertinya semua orang sudah pulang.",
    "attachment": "퇴근하다 + -았/었- + -나 보다.",
    "subject": "다들 adalah orang yang diduga pulang; pembicara menarik kesimpulan.",
    "first": "퇴근했- menempatkan isi dugaan sebelum saat ini.",
    "second": "봐요 menyampaikan dugaan sekarang berdasarkan lampu yang mati.",
    "ending": "Akhir kalimat menyatakan dugaan. 지금 퇴근하세요 berarti perintah pulang dan memakai pola lain."
  },
  "41a": {
    "korean": "쉬는 시간에 음악을 듣거나 밖에서 산책하세요.",
    "translation": "Saat istirahat, dengarkan musik atau berjalan santai di luar.",
    "attachment": "듣다 + -거나; ㄷ tetap sebelum ㄱ.",
    "subject": "Kedua alternatif ditujukan ke pendengar yang sama.",
    "first": "음악을 듣거나 membuka alternatif pertama.",
    "second": "밖에서 산책하세요 adalah alternatif kedua dan membawa modus instruksi.",
    "ending": "Contoh menunjukkan bahwa pilihan dapat diakhiri perintah."
  },
  "41b": {
    "korean": "신청서를 내야 교육에 참가할 수 있어요.",
    "translation": "Kamu harus menyerahkan formulir agar bisa mengikuti pelatihan.",
    "attachment": "내다 → 내야.",
    "subject": "Pemohon yang menyerahkan juga yang memperoleh kesempatan ikut.",
    "first": "신청서를 내야 menunjukkan prasyarat.",
    "second": "참가할 수 있어요 menunjukkan hasil yang bergantung pada syarat.",
    "ending": "신청서를 내세요 merupakan perintah; 내야 참가할 수 있어요 menjelaskan prasyarat."
  },
  "42a": {
    "korean": "길을 잃을까 봐 지도를 미리 저장했어요.",
    "translation": "Saya menyimpan peta sebelumnya karena khawatir tersesat.",
    "attachment": "잃다 + -을까 봐.",
    "subject": "Saya khawatir dan saya yang menyimpan peta.",
    "first": "잃을까 봐 menyebut kejadian yang ditakutkan, belum dinyatakan nyata.",
    "second": "저장했어요 menyatakan langkah antisipasi yang sudah dilakukan.",
    "ending": "Contoh melaporkan antisipasi. Nasihat umum dapat diungkapkan dengan 길을 잃을 수 있으니 지도를 챙기세요."
  },
  "42b": {
    "korean": "친구가 버스가 언제 떠나느냐고 물었어요.",
    "translation": "Teman saya bertanya kapan bus berangkat.",
    "attachment": "떠나다 + -느냐고.",
    "subject": "버스 adalah subjek dari pertanyaan; 친구 orang yang bertanya.",
    "first": "언제 떠나느냐고 membawa pertanyaan tentang jadwal.",
    "second": "물었어요 menandai bahwa ia sudah bertanya.",
    "ending": "Ini laporan pertanyaan. Pertanyaan langsungnya 버스가 언제 떠나요?"
  },
  "43a": {
    "korean": "밖이 추울 텐데 겉옷을 챙기세요.",
    "translation": "Di luar mungkin dingin, jadi bawalah jaket.",
    "attachment": "춥다 → 추울 텐데, dengan ㅂ tidak beraturan.",
    "subject": "밖이 subjek A; pendengar pelaku B.",
    "first": "추울 텐데 menyampaikan asumsi pembicara.",
    "second": "챙기세요 menyampaikan saran yang bertumpu pada asumsi.",
    "ending": "Ini contoh saran berbentuk instruksi setelah 텐데."
  },
  "43b": {
    "korean": "오늘은 휴일이라 식당이 닫혔을걸요.",
    "translation": "Hari ini hari libur, saya rasa restorannya sudah tutup.",
    "attachment": "닫히다 + -었- + -을걸요.",
    "subject": "식당이 subjek keadaan yang diperkirakan.",
    "first": "오늘은 휴일이라 memberi alasan; 닫혔- menandai keadaan yang diduga sudah terjadi.",
    "second": "-을걸요 memberi jawaban perkiraan.",
    "ending": "Bentuk ini dugaan. 닫을게요 berarti saya akan menutupnya."
  },
  "44a": {
    "korean": "수량이 맞지 않으니 다시 확인해야겠어요.",
    "translation": "Karena jumlahnya tidak cocok, saya rasa perlu mengecek ulang.",
    "attachment": "확인하다 → 확인해야겠어요.",
    "subject": "Pembicara menyimpulkan bahwa ia perlu memeriksa lagi.",
    "first": "수량이 맞지 않으니 memberi dasar keputusan.",
    "second": "해야겠어요 menyatakan keputusan atau kesadaran mulai sekarang.",
    "ending": "다시 확인하세요 menyuruh orang lain; 확인해야겠어요 menyatakan pertimbangan pembicara."
  },
  "44b": {
    "korean": "모두가 잘 들을 수 있도록 크게 말해 주세요.",
    "translation": "Tolong bicara lebih keras supaya semua orang bisa mendengar.",
    "attachment": "있다 → 있도록 dalam 들을 수 있도록.",
    "subject": "모두가 pihak yang akan mendengar; lawan bicara yang diminta bicara.",
    "first": "들을 수 있도록 menyatakan hasil yang diupayakan.",
    "second": "크게 말해 주세요 adalah tindakan untuk mencapai hasil.",
    "ending": "Permintaan boleh mengikuti klausa tujuan ini."
  },
  "45a": {
    "korean": "아직 정하지 않았지만 토요일에 시장에 갈까 해요.",
    "translation": "Belum saya putuskan, tetapi saya sedang mempertimbangkan pergi ke pasar hari Sabtu.",
    "attachment": "가다 + -ㄹ까 하다.",
    "subject": "Pembicara yang sedang menimbang rencana.",
    "first": "아직 정하지 않았지만 memberi latar; 갈까 menyebut opsi yang dipikirkan.",
    "second": "해요 menandai pertimbangan saat ini.",
    "ending": "Kalimat menyatakan rencana sementara. 시장에 갈까요? dapat digunakan untuk mengajak."
  },
  "45b": {
    "korean": "여기서 기다리지 말고 안으로 들어오세요.",
    "translation": "Jangan menunggu di sini, masuklah ke dalam.",
    "attachment": "기다리다 + -지 말고.",
    "subject": "Lawan bicara yang harus menghindari A dan melakukan B.",
    "first": "기다리지 말고 menolak tindakan pertama.",
    "second": "들어오세요 memberi alternatif yang diminta.",
    "ending": "Ini perintah melalui tindakan pengganti; B juga bisa ajakan, misalnya 버스를 탑시다."
  },
  "46a": {
    "korean": "저는 이 공장에서 일한 적이 있어요.",
    "translation": "Saya pernah bekerja di pabrik ini.",
    "attachment": "일하다 → 일한 적이 있다.",
    "subject": "저는 orang yang memiliki pengalaman itu.",
    "first": "일한 적 menyebut pengalaman yang sudah terjadi.",
    "second": "있어요 menyatakan pengalaman tersebut ada sampai waktu sekarang.",
    "ending": "이 공장에서 일한 적이 있어요? menanyakan pengalaman, bukan instruksi bekerja."
  },
  "46b": {
    "korean": "팀장이 직원에게 문을 열게 했어요.",
    "translation": "Ketua tim menyuruh pegawai membuka pintu.",
    "attachment": "열다 + -게 하다.",
    "subject": "팀장이 pihak yang mengarahkan; 직원에게 pihak yang membuka.",
    "first": "열게 menyebut tindakan yang dilakukan pegawai.",
    "second": "했어요 menempatkan pengarahan pada masa lampau.",
    "ending": "직원에게 먼저 확인하게 하세요. (Minta pegawai itu mengecek dahulu.) dapat memberi instruksi kepada orang yang mengatur."
  },
  "47a": {
    "korean": "동료가 손님을 안내하는 동안 저는 서류를 준비했어요.",
    "translation": "Selama rekan saya memandu tamu, saya menyiapkan dokumen.",
    "attachment": "안내하다 → 안내하는 동안.",
    "subject": "동료가 pelaku A, 저는 pelaku B.",
    "first": "A berlangsung pada rentang yang sama dengan B, tanpa menambah -었- pada 안내하는.",
    "second": "준비했어요 menyatakan pekerjaan yang dilakukan saat rentang itu.",
    "ending": "제가 설명하는 동안 메모하세요. (Buat catatan selama saya menjelaskan.) sah sebagai instruksi."
  },
  "47b": {
    "korean": "오늘은 만나지 않기로 했어요.",
    "translation": "Kami sudah memutuskan untuk tidak bertemu hari ini.",
    "attachment": "만나다 + -지 않다 + -기로 하다.",
    "subject": "Orang yang memutuskan juga yang akan tidak bertemu.",
    "first": "만나지 않기로 menempatkan negasi pada isi keputusan.",
    "second": "했어요 menandai keputusan sudah dibuat.",
    "ending": "Ini laporan keputusan. 만나지 맙시다 adalah usulan untuk tidak bertemu."
  },
  "48a": {
    "korean": "운동을 꾸준히 했더니 몸이 건강해졌어요.",
    "translation": "Setelah rutin berolahraga, tubuh saya menjadi lebih sehat.",
    "attachment": "건강하다 → 건강해지다 → 건강해졌어요.",
    "subject": "몸이 mengalami perubahan.",
    "first": "운동을 꾸준히 했더니 menyebut pengalaman sebelum hasil.",
    "second": "건강해졌어요 menyatakan perubahan yang sudah terjadi.",
    "ending": "Bentuk ini memaparkan perubahan. 꾸준히 운동하세요 adalah instruksi untuk berolahraga."
  },
  "48b": {
    "korean": "동료가 도와준 덕분에 제가 작업을 끝냈어요.",
    "translation": "Berkat bantuan rekan, saya menyelesaikan pekerjaan.",
    "attachment": "도와주다 → 도와준 덕분에.",
    "subject": "동료가 memberi bantuan; 제가 menyelesaikan tugas.",
    "first": "도와준 menunjukkan bantuan yang diberikan sebelum hasil.",
    "second": "끝냈어요 menyatakan hasil baik yang terjadi.",
    "ending": "Bentuk ini memberi penghargaan pada penyebab, bukan perintah. 비교: 동료 탓에 늦었어요 menyalahkan sebab."
  },
  "49a": {
    "korean": "어제 읽던 책을 오늘 마저 읽었어요.",
    "translation": "Hari ini saya menuntaskan buku yang kemarin sedang saya baca.",
    "attachment": "읽다 → 읽던 + 책.",
    "subject": "Pembaca A dan B sama dalam konteks ini.",
    "first": "읽던 dan 어제 mengingat pembacaan yang belum tuntas.",
    "second": "마저 읽었어요 menunjukkan penyelesaian hari ini.",
    "ending": "어제 읽던 책을 가져오세요. (Bawalah buku yang kemarin sedang kamu baca.) dapat berupa instruksi."
  },
  "49b": {
    "korean": "저는 서류를 정리하느라고 전화를 못 받았어요.",
    "translation": "Saya tidak bisa menjawab telepon karena sibuk merapikan dokumen.",
    "attachment": "정리하다 + -느라고, tanpa -았/었-.",
    "subject": "Saya yang merapikan dan saya yang tidak sempat menjawab.",
    "first": "A menyatakan aktivitas yang menyita waktu, tanpa lampau mandiri.",
    "second": "못 받았어요 memuat akibat dan penanda lampau.",
    "ending": "Ini laporan akibat. Untuk alasan instruksi gunakan pola lain, misalnya 바쁘니까 잠시 기다리세요."
  },
  "50a": {
    "korean": "보고서를 쓰다가 전화를 받았어요.",
    "translation": "Ketika sedang menulis laporan, saya menerima telepon.",
    "attachment": "쓰다 + -다가.",
    "subject": "Saya pelaku kedua aktivitas pada contoh ini.",
    "first": "쓰다가 menunjukkan proses menulis masih berlangsung saat beralih.",
    "second": "받았어요 menempatkan aksi berikutnya di masa lalu.",
    "ending": "받았어요 melaporkan tindakan lampau. Untuk peralihan yang disengaja, bandingkan 걷다가 잠깐 쉬세요 (berjalanlah dulu lalu istirahat sebentar). Larangan perintah dan ajakan dalam kolom kanan tabel ⑥ berlaku untuk akibat tak disengaja."
  },
  "50b": {
    "korean": "민수 씨가 어제 잠을 못 잤대요.",
    "translation": "Katanya Minsu tidak bisa tidur kemarin.",
    "attachment": "못 잤다고 해요 → 못 잤대요.",
    "subject": "Minsu orang yang tidak tidur; pembicara menyampaikan laporannya.",
    "first": "못 잤- menyatakan bahwa isi laporan merujuk masa lampau.",
    "second": "-대요 menandai kutipan singkat atas pernyataan.",
    "ending": "쉬재요 mengutip ajakan untuk istirahat. 쉬래요 mengutip perintah untuk istirahat."
  },
  "51a": {
    "korean": "창문을 열었다가 바로 닫았어요.",
    "translation": "Saya membuka jendela lalu langsung menutupnya.",
    "attachment": "열다 → 열었다가.",
    "subject": "Orang yang membuka dan menutup sama pada contoh.",
    "first": "열었다가 menunjukkan aksi membuka sempat selesai.",
    "second": "닫았어요 menarasikan pembalikan di masa lalu.",
    "ending": "은행에 들렀다가 오세요. (Mampirlah dulu ke bank, lalu kemari.) bisa memuat perintah tentang dua aksi mendatang."
  },
  "51b": {
    "korean": "지금 뭐 해? 끝나면 같이 가자.",
    "translation": "Sedang apa sekarang? Setelah selesai, mari pergi bersama.",
    "attachment": "하다 → 해?, 가다 → 가자 dalam ragam akrab.",
    "subject": "해? untuk lawan bicara; 가자 mencakup pembicara juga.",
    "first": "끝나면 memberi syarat dalam kalimat kedua.",
    "second": "가자 mengajak untuk tindakan setelah selesai.",
    "ending": "Bentuk akrab bisa dipakai bertanya, mengajak, dan melarang seperti 늦지 마. (Jangan terlambat.)"
  },
  "52a": {
    "korean": "어제 예약했어야 했는데 깜빡했어요.",
    "translation": "Seharusnya saya memesan kemarin, tetapi saya lupa.",
    "attachment": "예약하다 → 예약했어야 했는데.",
    "subject": "Orang yang seharusnya memesan juga orang yang lupa.",
    "first": "예약했어야 했는데 memberi kewajiban lampau yang terlewat.",
    "second": "깜빡했어요 memberitahukan apa yang terjadi.",
    "ending": "Ini penyesalan. Untuk meminta pemesanan sekarang, gunakan 지금 예약하세요."
  },
  "52b": {
    "korean": "입사한 지 벌써 두 달이 됐어요.",
    "translation": "Sudah dua bulan sejak saya mulai bekerja di perusahaan ini.",
    "attachment": "입사하다 → 입사한 지, dengan spasi.",
    "subject": "Pelaku masuk kerja tersirat; 두 달이 menyatakan durasi yang berlalu.",
    "first": "입사한 menjadi titik awal yang sudah terjadi.",
    "second": "됐어요 menunjukkan durasi yang telah tercapai.",
    "ending": "입사한 지 얼마나 됐어요? menanyakan durasi. Itu berbeda dari 언제 입사했는지 아세요?."
  },
  "53a": {
    "korean": "상자를 열었더니 안이 비어 있었어요.",
    "translation": "Saat saya membuka kotaknya, ternyata isinya kosong.",
    "attachment": "열다 → 열었더니.",
    "subject": "Pembicara membuka kotak; 안이 subjek keadaan kosong.",
    "first": "열었더니 menyebut tindakan yang sudah dilakukan.",
    "second": "비어 있었어요 menyampaikan temuan di waktu lampau.",
    "ending": "Contoh melaporkan temuan. 안을 확인해 보세요 meminta orang lain memeriksa."
  },
  "53b": {
    "korean": "아침에 갔을 때 문이 열려 있었어요.",
    "translation": "Saat saya pergi ke sana pagi tadi, pintunya dalam keadaan terbuka.",
    "attachment": "열리다 → 열려 있다 → 열려 있었어요.",
    "subject": "문이 subjek yang berada dalam keadaan terbuka.",
    "first": "갔을 때 menentukan acuan waktu; 열려 menandai hasil.",
    "second": "있었어요 menempatkan keadaan di masa lampau.",
    "ending": "잠깐 앉아 계세요. (Silakan tetap duduk sebentar.) dapat meminta keadaan dipertahankan dengan bentuk hormat."
  },
  "54a": {
    "korean": "사용한 도구를 제자리에 두도록 하세요.",
    "translation": "Pastikan alat yang sudah digunakan ditaruh kembali pada tempatnya.",
    "attachment": "두다 + -도록 하세요.",
    "subject": "Lawan bicara diharapkan memastikan alat kembali ke tempatnya.",
    "first": "두도록 menetapkan tindakan yang diinginkan.",
    "second": "하세요 menjadi instruksi. 했어요 dapat melaporkan tindakan pengaturan di masa lalu.",
    "ending": "Contoh berbentuk perintah untuk memastikan tindakan."
  },
  "54b": {
    "korean": "서류를 제출하기 위해 시청에 갔어요.",
    "translation": "Saya pergi ke balai kota untuk menyerahkan dokumen.",
    "attachment": "제출하다 + -기 위해.",
    "subject": "Orang yang pergi juga bermaksud menyerahkan dokumen.",
    "first": "제출하기 위해 menyebut tujuan, tanpa -겠-.",
    "second": "갔어요 menempatkan perjalanan di masa lalu.",
    "ending": "안전을 위해 보호구를 착용하세요. (Demi keselamatan, pakailah alat pelindung.) boleh berupa instruksi."
  },
  "55a": {
    "korean": "제가 알려 준 대로 하세요. 결과가 나오는 대로 연락해 주세요.",
    "translation": "Lakukan sesuai petunjuk saya. Tolong hubungi saya begitu hasilnya keluar.",
    "attachment": "알려 준 대로 untuk acuan selesai; 나오는 대로 untuk pemicu waktu.",
    "subject": "제가 memberi petunjuk, pendengar menjalankannya; 결과가 subjek pemicu, pendengar yang akan menghubungi.",
    "first": "알려 준 menunjukkan petunjuk sudah diberikan. 나오- memakai -는 untuk pemicu “begitu”.",
    "second": "하세요 dan 연락해 주세요 mengarahkan aksi berikutnya.",
    "ending": "Kedua fungsi bisa diikuti instruksi, tetapi hubungan A dan B berbeda."
  },
  "55b": {
    "korean": "제가 순서를 설명할 테니까 잘 들어 주세요.",
    "translation": "Saya akan menjelaskan urutannya, jadi tolong dengarkan baik-baik.",
    "attachment": "설명하다 → 설명할 테니까.",
    "subject": "제가 pelaku A; pendengar pelaku B.",
    "first": "설명할 mengungkapkan niat yang akan dilaksanakan.",
    "second": "잘 들어 주세요 memberi permintaan berdasarkan niat itu.",
    "ending": "Contoh memperlihatkan bahwa permintaan dapat mengikuti -을 테니까."
  },
  "56a": {
    "korean": "계단에서 미끄러져 넘어질 뻔했어요.",
    "translation": "Saya terpeleset di tangga dan hampir jatuh.",
    "attachment": "넘어지다 → 넘어질 뻔하다.",
    "subject": "Orang yang terpeleset juga yang nyaris jatuh.",
    "first": "미끄러져 menjadi pemicu, 넘어질 menyebut hal yang hampir terjadi.",
    "second": "뻔했어요 menyampaikan bahwa jatuh tidak terjadi.",
    "ending": "Bentuk ini melaporkan nyaris, bukan menyuruh. Untuk peringatan gunakan 미끄러우니 조심하세요."
  },
  "56b": {
    "korean": "제가 문을 열자마자 고양이가 들어왔어요.",
    "translation": "Begitu saya membuka pintu, kucingnya masuk.",
    "attachment": "열다 + -자마자.",
    "subject": "제가 subjek A; 고양이가 subjek B.",
    "first": "열자마자 tidak memakai -았/었- sebelum -자마자.",
    "second": "들어왔어요 memuat penanda lampau.",
    "ending": "도착하자마자 알려 주세요. (Beri tahu begitu tiba.) juga sah sebagai instruksi."
  },
  "57a": {
    "korean": "저는 동료가 아직 일하는 줄 알았어요.",
    "translation": "Saya kira rekan saya masih bekerja.",
    "attachment": "일하다 → 일하는 줄 알다.",
    "subject": "저는 orang yang menduga, 동료가 orang yang diduga bekerja.",
    "first": "일하는 dan 아직 menunjukkan keadaan berlangsung dalam sangkaan.",
    "second": "알았어요 menandai sangkaan sebelumnya.",
    "ending": "Ini laporan sangkaan. 일할 줄 알아요 bermakna tahu cara bekerja dalam konteks keterampilan."
  },
  "57b": {
    "korean": "근무표가 바뀌어서 다음 주부터 밤에 일하게 됐어요.",
    "translation": "Karena jadwal berubah, mulai minggu depan saya akan bekerja malam.",
    "attachment": "일하다 + -게 되다.",
    "subject": "근무표가 berubah; pekerja tersirat yang mendapat sif malam.",
    "first": "바뀌어서 memberi sebab. 일하게 menyebut keadaan kerja baru.",
    "second": "됐어요 menyatakan perubahan sudah diputuskan, pelaksanaannya mulai minggu depan.",
    "ending": "Bentuk ini melaporkan perubahan. 밤에 일하세요 menyuruh langsung dan maknanya berbeda."
  },
  "58a": {
    "korean": "이 작업화는 가벼울 뿐만 아니라 미끄럽지도 않아요.",
    "translation": "Sepatu kerja ini ringan dan juga tidak licin.",
    "attachment": "가볍다 → 가벼울 뿐만 아니라 dengan perubahan ㅂ.",
    "subject": "이 작업화는 topik untuk kedua sifat.",
    "first": "가벼울 bukan penanda bahwa sepatu baru akan ringan; bentuk itu bagian dari pola.",
    "second": "미끄럽지도 않아요 menambahkan fakta lain sekarang.",
    "ending": "Kalimat ini menambahkan sifat. Untuk instruksi, bentuk seperti 서류뿐만 아니라 신분증도 가져오세요 juga bisa."
  },
  "58b": {
    "korean": "다음 주에 가족을 만날 수 있으면 좋겠어요.",
    "translation": "Saya harap minggu depan bisa bertemu keluarga.",
    "attachment": "있다 + -으면 좋겠다.",
    "subject": "Pembicara adalah orang yang berharap; pengalamannya sendiri dalam contoh.",
    "first": "만날 수 있으면 menyebut keadaan yang diinginkan.",
    "second": "좋겠어요 menyatakan harapan, bukan kepastian.",
    "ending": "Ini ungkapan harapan. Bentuk permintaan langsung perlu dibedakan, seperti 다음 주에 만나 주세요."
  },
  "59a": {
    "korean": "시간이 더 걸리더라도 끝까지 하세요.",
    "translation": "Walaupun memakan waktu lebih lama, kerjakan sampai selesai.",
    "attachment": "걸리다 + -더라도.",
    "subject": "시간이 subjek A; pendengar melakukan B.",
    "first": "걸리더라도 mengandaikan kendala tanpa menyatakan pasti terjadi.",
    "second": "하세요 menetapkan tindakan yang tetap harus dilakukan.",
    "ending": "Contoh menunjukkan konsesi yang diakhiri instruksi."
  },
  "59b": {
    "korean": "어젯밤에 잠을 잘 못 잤는지 민수 씨가 자꾸 하품을 해요.",
    "translation": "Minsu terus menguap. Mungkin semalam ia kurang tidur.",
    "attachment": "자다 → 잤다 → 잤는지. Bandingkan dengan kata sifat dalam 피곤한지 자꾸 하품을 해요. (Ia terus menguap, mungkin karena lelah.)",
    "subject": "Minsu yang diduga kurang tidur juga yang menguap. Pada contoh payung, subjeknya berbeda, yaitu 비가 dan 사람들이.",
    "first": "잤는지 menduga keadaan semalam. Untuk peristiwa sekarang, 비가 오는지 memakai -는지.",
    "second": "자꾸 하품을 해요 melaporkan gejala sekarang. Untuk pengamatan lampau, gunakan 자꾸 하품을 했어요.",
    "ending": "Saat B berupa perintah mengecek, maknanya berubah. 비가 오는지 확인해 주세요 berarti “Tolong periksa apakah sedang hujan.”"
  },
  "60a": {
    "korean": "버스가 갑자기 멈추는 바람에 저는 회의에 못 갔어요.",
    "translation": "Karena bus tiba-tiba berhenti, saya tidak bisa datang ke rapat.",
    "attachment": "멈추다 → 멈추는 바람에.",
    "subject": "버스가 subjek gangguan, 저는 pihak terdampak.",
    "first": "멈추는 바람에 memakai -는 meski peristiwa terjadi sebelumnya.",
    "second": "못 갔어요 menyatakan dampak nyata dan waktu lampau.",
    "ending": "Ini laporan dampak. Untuk instruksi, 버스가 멈췄으니까 다른 교통편을 알아보세요 dapat dipakai."
  },
  "60b": {
    "korean": "보험금을 받으려면 먼저 서류를 제출하세요.",
    "translation": "Kalau ingin menerima pembayaran asuransi, serahkan dokumennya dahulu.",
    "attachment": "받다 + -으려면.",
    "subject": "Orang yang ingin menerima klaim juga diminta mengirim dokumen.",
    "first": "받으려면 menyebut tujuan yang belum dicapai.",
    "second": "제출하세요 mengarahkan langkah yang menjadi prasyarat.",
    "ending": "Contoh memberi instruksi berdasarkan tujuan, bukan sekadar melaporkan alasan."
  },
  "x0": {
    "korean": "한국어로 더 많이 말할수록 말하기가 편해져요.",
    "translation": "Semakin banyak berbicara bahasa Korea, semakin mudah rasanya berbicara.",
    "attachment": "말하다 + -ㄹ수록.",
    "subject": "Orang yang makin sering berbicara adalah orang yang merasa makin nyaman.",
    "first": "말할수록 menandai peningkatan kegiatan pertama, tanpa tenses tambahan.",
    "second": "편해져요 menunjukkan perubahan yang berjalan seiring.",
    "ending": "Ini pengamatan atas kecenderungan. Dalam instruksi peningkatan, 사람이 많을수록 일찍 준비하세요 berarti siapkan lebih awal jika orangnya lebih banyak."
  },
  "x1": {
    "korean": "안전 교육 일정을 알리고자 이메일을 보냈습니다.",
    "translation": "Saya mengirim surel untuk memberitahukan jadwal pelatihan keselamatan.",
    "attachment": "알리다 + -고자.",
    "subject": "Pengirim surel juga pihak yang ingin memberi tahu.",
    "first": "알리고자 menunjukkan tujuan tanpa -았/었- atau -겠-.",
    "second": "보냈습니다 menempatkan tindakan utama di masa lampau.",
    "ending": "Untuk instruksi lebih alami gunakan 안전을 위해 점검하세요. (Periksalah demi keselamatan.)"
  },
  "x2": {
    "korean": "길이 미끄러운 탓에 버스가 늦었어요.",
    "translation": "Bus terlambat gara-gara jalan licin.",
    "attachment": "미끄럽다 → 미끄러운 탓에.",
    "subject": "길이 menyebabkan gangguan; 버스가 terdampak.",
    "first": "미끄러운 menyebut sifat, bukan penanda lampau.",
    "second": "늦었어요 menyatakan hasil buruk yang terjadi tadi.",
    "ending": "Ini melaporkan sebab merugikan. Untuk alasan netral, gunakan 길이 미끄러웠기 때문에."
  },
  "x3": {
    "korean": "사람들이 떠드는 통에 안내 방송을 못 들었어요.",
    "translation": "Saya tidak bisa mendengar pengumuman karena orang-orang ribut.",
    "attachment": "떠들다 → 떠드는 통에, dengan ㄹ gugur.",
    "subject": "사람들이 subjek ribut; pembicara yang tidak mendengar.",
    "first": "떠드는 통에 menyebut aktivitas yang mengganggu tanpa -었- tambahan.",
    "second": "못 들었어요 menandai akibat lampau.",
    "ending": "Kalimat melaporkan gangguan. 조용히 해 주세요 baru meminta orang untuk tenang."
  },
  "x4": {
    "korean": "제가 선생님께 편지를 드렸고 선생님이 제게 책을 주셨어요.",
    "translation": "Saya memberi surat kepada guru dan guru memberi saya buku.",
    "attachment": "드리다 → 드렸고; 주시다 → 주셨어요.",
    "subject": "A: pemberi saya, penerima guru. B: pemberi guru, penerima saya.",
    "first": "드렸고 menghormati penerima sambil menandai aksi lampau.",
    "second": "주셨어요 menghormati guru sebagai pemberi dan subjek.",
    "ending": "선생님께 편지를 드리세요. (Berikan surat kepada guru.) Pendengar yang diminta bertindak. Guru dihormati sebagai penerima."
  },
  "x5": {
    "korean": "아까는 비가 오더니 지금은 하늘이 맑아요.",
    "translation": "Tadi hujan, tetapi sekarang langit cerah.",
    "attachment": "오다 + -더니.",
    "subject": "비가 subjek A, 하늘이 subjek B.",
    "first": "아까 dan -더니 menunjukkan keadaan sebelumnya yang diamati.",
    "second": "지금은 맑아요 menyatakan keadaan baru.",
    "ending": "Hubungan ini melaporkan perubahan, bukan perintah."
  }
};
