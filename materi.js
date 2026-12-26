const chapters = [
  {
    "number": 1,
    "title": "Perkenalan",
    "grammar": [
      {
        "form": "N입니다 / N입니까?",
        "meaning": "Identitas dan pertanyaan formal.",
        "korean": "저는 용접공입니다.",
        "translation": "Saya tukang las."
      },
      {
        "form": "N은/는",
        "meaning": "Menandai topik. Pakai 은 setelah konsonan dan 는 setelah vokal.",
        "korean": "제 고향은 수라바야예요.",
        "translation": "Kampung halaman saya Surabaya."
      }
    ],
    "cultureTitle": "Salam dan penghormatan",
    "culture": "Sapaan sopan disertai sedikit bungkuk lazim untuk orang yang lebih tua atau berstatus lebih tinggi. Kepada orang dekat, sapaan akrab dan lambaian ringan bisa dipakai. Saat berjabat tangan secara hormat, tangan kiri dapat menopang tangan atau lengan kanan.",
    "vocabulary": "인사 salam · 악수 jabat tangan"
  },
  {
    "number": 2,
    "title": "Barang sehari-hari",
    "grammar": [
      {
        "form": "N이에요/예요",
        "meaning": "Identitas dalam ragam sopan. 이에요 setelah konsonan, 예요 setelah vokal.",
        "korean": "이건 지도예요.",
        "translation": "Ini peta."
      },
      {
        "form": "N이/가 아니에요",
        "meaning": "Menyangkal identitas benda atau orang.",
        "korean": "제 우산이 아니에요.",
        "translation": "Ini bukan payung saya."
      }
    ],
    "cultureTitle": "Belanja kebutuhan dengan hemat",
    "culture": "Cek promo di minimarket atau supermarket seperti 1+1 dan 2+1. Perhatikan brosur harga, promo akhir pekan, dan kupon toko daring.",
    "vocabulary": "할인 diskon · 쿠폰 kupon · 생필품 kebutuhan sehari-hari"
  },
  {
    "number": 3,
    "title": "Lokasi dan tempat",
    "grammar": [
      {
        "form": "N이/가 있어요 / 없어요",
        "meaning": "Menyatakan ada, punya, tidak ada, atau tidak punya.",
        "korean": "책상 위에 열쇠가 있어요.",
        "translation": "Ada kunci di atas meja."
      },
      {
        "form": "N에 (tempat)",
        "meaning": "Menandai lokasi keberadaan atau tujuan.",
        "korean": "열쇠가 사무실에 있어요.",
        "translation": "Kuncinya ada di kantor."
      }
    ],
    "cultureTitle": "Kota-kota Korea",
    "culture": "Seoul, Incheon, dan Gyeonggi membentuk kawasan ibu kota. Incheon memiliki bandar udara dan pelabuhan utama. Sejong dikenal sebagai pusat administrasi, Busan sebagai kota pelabuhan, dan Ulsan sebagai kota industri.",
    "vocabulary": "수도권 kawasan ibu kota · 광역시 kota metropolitan"
  },
  {
    "number": 4,
    "title": "Tindakan dan benda",
    "grammar": [
      {
        "form": "-아요/어요",
        "meaning": "Akhiran percakapan sopan. Umumnya ㅏ/ㅗ memakai -아요, vokal lain -어요, dan 하다 menjadi 해요.",
        "korean": "저녁에 운동해요.",
        "translation": "Saya berolahraga pada malam hari."
      },
      {
        "form": "N을/를",
        "meaning": "Menandai objek. 을 setelah konsonan, 를 setelah vokal.",
        "korean": "잡지를 읽어요.",
        "translation": "Saya membaca majalah."
      }
    ],
    "cultureTitle": "Duduk di lantai",
    "culture": "Tradisi 좌식 meliputi makan atau beristirahat di lantai. Karena lantai dipakai dalam aktivitas sehari-hari, sepatu biasanya dilepas saat masuk rumah. Beberapa restoran juga menyediakan tempat duduk di lantai.",
    "vocabulary": "좌식 duduk di lantai · 마루 lantai kayu"
  },
  {
    "number": 5,
    "title": "Tanggal dan hari",
    "grammar": [
      {
        "form": "N에 (waktu)",
        "meaning": "Menandai kapan kegiatan terjadi. 오늘, 어제, 내일 biasanya tanpa 에.",
        "korean": "금요일에 친구를 만나요.",
        "translation": "Saya bertemu teman pada Jumat."
      },
      {
        "form": "-았/었-",
        "meaning": "Menyatakan masa lampau.",
        "korean": "어제 방을 청소했어요.",
        "translation": "Kemarin saya membersihkan kamar."
      }
    ],
    "cultureTitle": "Kalender Masehi dan lunar",
    "culture": "Jadwal kantor, sekolah, dan banyak hari nasional mengikuti kalender Masehi. Hari raya seperti Seollal dan Chuseok memakai kalender lunar, sehingga tanggal Masehinya bergeser tiap tahun.",
    "vocabulary": "양력 kalender Masehi · 음력 kalender lunar"
  },
  {
    "number": 6,
    "title": "Rutinitas harian",
    "grammar": [
      {
        "form": "-(스)ㅂ니다 / -(스)ㅂ니까?",
        "meaning": "Kalimat atau pertanyaan formal. Contoh konsonan 읽습니다, vokal 갑니다.",
        "korean": "저는 일곱 시에 일어납니다.",
        "translation": "Saya bangun pukul tujuh."
      },
      {
        "form": "N에서",
        "meaning": "Menandai tempat terjadinya aktivitas.",
        "korean": "도서관에서 공부해요.",
        "translation": "Saya belajar di perpustakaan."
      }
    ],
    "cultureTitle": "Rutinitas pekerja",
    "culture": "Bagian ini memakai jadwal harian sebagai gambaran rutinitas. Urutkan kegiatan seperti berangkat kerja, makan siang, pulang kerja, dan beristirahat dengan melihat jam pada diagram.",
    "vocabulary": "출근 berangkat kerja · 퇴근 pulang kerja"
  },
  {
    "number": 7,
    "title": "Musim dan cuaca",
    "grammar": [
      {
        "form": "ㅂ tidak beraturan",
        "meaning": "Pada kata tertentu, ㅂ berubah saat bertemu akhiran berawalan vokal. Misalnya 덥다 → 더워요, 돕다 → 도와요.",
        "korean": "요즘 날씨가 추워요.",
        "translation": "Belakangan cuacanya dingin."
      },
      {
        "form": "안",
        "meaning": "Negasi singkat sebelum predikat. Untuk banyak verba berbentuk nomina + 하다, 안 masuk sebelum 하다.",
        "korean": "오늘은 운동 안 해요.",
        "translation": "Hari ini saya tidak berolahraga."
      }
    ],
    "cultureTitle": "Empat musim",
    "culture": "Musim semi dikenal dengan bunga yang bermekaran, musim panas cenderung panas dan lembap, musim gugur lebih sejuk dengan daun berubah warna, dan musim dingin membawa suhu rendah serta kemungkinan salju.",
    "vocabulary": "사계절 empat musim · 장마 musim hujan panjang · 단풍 daun musim gugur"
  },
  {
    "number": 8,
    "title": "Keluarga dan teman",
    "grammar": [
      {
        "form": "-(으)시-",
        "meaning": "Menghormati subjek yang dibicarakan.",
        "korean": "부모님은 시골에 사세요.",
        "translation": "Orang tua saya tinggal di desa."
      },
      {
        "form": "-고",
        "meaning": "Menggabungkan tindakan atau sifat, seperti “dan” atau “lalu”.",
        "korean": "동생은 조용하고 친절해요.",
        "translation": "Adik saya pendiam dan ramah."
      }
    ],
    "cultureTitle": "Ragam sopan dan akrab",
    "culture": "Pakai 존댓말 saat baru kenal, walaupun lawan bicara lebih muda. 반말 lazim dipakai ketika hubungannya sudah akrab dan sesuai situasi.",
    "vocabulary": "존댓말 bahasa sopan · 반말 bahasa akrab"
  },
  {
    "number": 9,
    "title": "Memesan makanan",
    "grammar": [
      {
        "form": "N 주세요",
        "meaning": "Meminta barang dengan sopan.",
        "korean": "물 두 잔 주세요.",
        "translation": "Tolong beri saya dua gelas air."
      },
      {
        "form": "N하고",
        "meaning": "Menghubungkan nomina, atau menandai teman melakukan sesuatu.",
        "korean": "사과하고 배를 샀어요.",
        "translation": "Saya membeli apel dan pir."
      }
    ],
    "cultureTitle": "Susunan makan Korea",
    "culture": "Sajian sehari-hari sering terdiri dari nasi, sup, dan lauk yang dimakan bersama. Sebagian restoran memakai kios untuk memilih menu, jumlah, dan pembayaran.",
    "vocabulary": "밥 nasi · 국 sup · 반찬 lauk pendamping · 키오스크 kios mandiri"
  },
  {
    "number": 10,
    "title": "Berbelanja",
    "grammar": [
      {
        "form": "-네요",
        "meaning": "Menyampaikan reaksi terhadap sesuatu yang baru diketahui atau diamati.",
        "korean": "이 신발은 가볍네요.",
        "translation": "Wah, sepatu ini ringan."
      },
      {
        "form": "-아/어 주세요",
        "meaning": "Meminta seseorang melakukan tindakan.",
        "korean": "이 상자를 열어 주세요.",
        "translation": "Tolong buka kotak ini."
      }
    ],
    "cultureTitle": "Toko tanpa pegawai",
    "culture": "Pembeli mengambil barang dan membayar sendiri, biasanya dengan kartu atau ponsel. Ada toko yang menjual banyak jenis barang dan ada yang khusus, misalnya hanya es krim atau ramyeon.",
    "vocabulary": "무인 판매점 toko tanpa pegawai · 결제 pembayaran"
  },
  {
    "number": 11,
    "title": "Pekerjaan rumah",
    "grammar": [
      {
        "form": "-아야/어야 되다",
        "meaning": "Menyatakan kewajiban atau keharusan.",
        "korean": "오늘 빨래를 해야 돼요.",
        "translation": "Hari ini saya harus mencuci pakaian."
      },
      {
        "form": "-(으)ㄹ게요",
        "meaning": "Menyatakan komitmen pembicara kepada lawan bicara.",
        "korean": "제가 창문을 닫을게요.",
        "translation": "Saya yang akan menutup jendelanya."
      }
    ],
    "cultureTitle": "Pemilahan sampah",
    "culture": "Pisahkan sampah umum, sisa makanan, barang daur ulang, pakaian bekas, dan barang besar. Sampah umum biasanya memakai kantong resmi berbayar. Jadwal dan tempat pengumpulan mengikuti wilayah.",
    "vocabulary": "분리배출 pembuangan terpilah · 종량제 봉투 kantong sampah resmi"
  },
  {
    "number": 12,
    "title": "Transportasi umum",
    "grammar": [
      {
        "form": "N(으)로 (sarana)",
        "meaning": "Menandai alat atau cara. Pakai 로 setelah vokal atau ㄹ, dan 으로 setelah konsonan lain.",
        "korean": "지하철로 출근해요.",
        "translation": "Saya berangkat kerja naik kereta bawah tanah."
      },
      {
        "form": "-아서/어서 (alasan)",
        "meaning": "Menghubungkan sebab dan akibat.",
        "korean": "길이 막혀서 늦었어요.",
        "translation": "Saya terlambat karena jalan macet."
      }
    ],
    "cultureTitle": "Transportasi umum",
    "culture": "시내버스 melayani perjalanan dalam kota, sedangkan 고속버스 dan 시외버스 melayani perjalanan antarkota. Kereta bawah tanah melayani wilayah perkotaan dan kereta antarkota menghubungkan daerah yang lebih jauh.",
    "vocabulary": "시내버스 bus kota · 고속버스 bus ekspres · 지하철 kereta bawah tanah"
  },
  {
    "number": 13,
    "title": "Akhir pekan",
    "grammar": [
      {
        "form": "-(으)ㄹ 거예요",
        "meaning": "Menyampaikan rencana atau perkiraan.",
        "korean": "주말에는 책을 읽을 거예요.",
        "translation": "Akhir pekan ini saya akan membaca buku."
      },
      {
        "form": "못",
        "meaning": "Menyatakan tidak bisa atau tidak sempat karena kemampuan atau keadaan.",
        "korean": "버스를 놓쳐서 못 갔어요.",
        "translation": "Saya tidak bisa pergi karena ketinggalan bus."
      }
    ],
    "cultureTitle": "Kehidupan beragama",
    "culture": "Buku mengenalkan Protestan, Buddha, Katolik, serta masyarakat tanpa afiliasi agama. Contoh tempat ibadahnya antara lain 교회, 절, dan 성당. Natal dan hari lahir Buddha memakai kalender yang berbeda.",
    "vocabulary": "교회 gereja Protestan · 성당 gereja Katolik · 절 kuil Buddha"
  },
  {
    "number": 14,
    "title": "Petunjuk arah",
    "grammar": [
      {
        "form": "N(으)로 (arah)",
        "meaning": "Menandai arah gerak.",
        "korean": "사거리에서 왼쪽으로 가세요.",
        "translation": "Di perempatan, belok ke kiri."
      },
      {
        "form": "-(으)세요",
        "meaning": "Memberi instruksi atau permintaan sopan.",
        "korean": "여기서 잠깐 기다리세요.",
        "translation": "Silakan tunggu sebentar di sini."
      }
    ],
    "cultureTitle": "Alamat jalan",
    "culture": "Alamat 도로명 주소 menggunakan nama jalan dan nomor bangunan. Dalam format Korea, urutan umumnya dari wilayah besar ke rincian, misalnya kota, distrik, nama jalan, lalu nomor gedung.",
    "vocabulary": "도로명 nama jalan · 건물 번호 nomor bangunan"
  },
  {
    "number": 15,
    "title": "Pakaian",
    "grammar": [
      {
        "form": "-고 있다 (keadaan)",
        "meaning": "Pada verba seperti memakai atau membawa, menunjukkan keadaan yang masih berlangsung.",
        "korean": "파란 모자를 쓰고 있어요.",
        "translation": "Dia sedang mengenakan topi biru."
      },
      {
        "form": "A-(으)ㄴ + N",
        "meaning": "Menempatkan sifat sebelum nomina.",
        "korean": "작은 가방을 샀어요.",
        "translation": "Saya membeli tas kecil."
      }
    ],
    "cultureTitle": "Pakaian tradisional",
    "culture": "Hanbok lazim dipakai pada hari raya dan acara khusus, misalnya pernikahan. Jeogori adalah atasan, chima adalah rok, dan baji adalah celana. Ada pula 생활한복 dengan desain praktis untuk keseharian.",
    "vocabulary": "한복 hanbok · 저고리 atasan · 치마 rok · 바지 celana"
  },
  {
    "number": 16,
    "title": "Mencari rumah",
    "grammar": [
      {
        "form": "-고 싶다",
        "meaning": "Menyatakan keinginan melakukan sesuatu.",
        "korean": "역 근처에 살고 싶어요.",
        "translation": "Saya ingin tinggal dekat stasiun."
      },
      {
        "form": "-지만",
        "meaning": "Menghubungkan dua hal yang berlawanan.",
        "korean": "방은 좁지만 밝아요.",
        "translation": "Kamarnya sempit, tetapi terang."
      }
    ],
    "cultureTitle": "Jenis hunian",
    "culture": "Apartemen banyak dijumpai di kota. Buku juga membahas rumah tapak, 빌라 atau hunian multiunit, serta 원룸 dan 오피스텔 yang kerap dipilih orang yang tinggal sendiri.",
    "vocabulary": "아파트 apartemen · 원룸 studio · 오피스텔 unit hunian/komersial"
  },
  {
    "number": 17,
    "title": "Liburan",
    "grammar": [
      {
        "form": "-(으)ㄹ 때",
        "meaning": "Menandai kapan sesuatu terjadi.",
        "korean": "여행할 때 사진을 많이 찍어요.",
        "translation": "Saat bepergian, saya banyak memotret."
      },
      {
        "form": "-(으)려고 하다",
        "meaning": "Menyatakan niat atau rencana.",
        "korean": "휴가에 부산에 가려고 해요.",
        "translation": "Saya berniat pergi ke Busan saat liburan."
      }
    ],
    "cultureTitle": "Warisan budaya",
    "culture": "Istana Gyeongbokgung dan Changdeokgung mencerminkan warisan Dinasti Joseon. Bagian ini juga mengenalkan peninggalan Buddha di Gyeongju serta desa tradisional Hahoe di Andong.",
    "vocabulary": "문화유산 warisan budaya · 궁궐 istana · 전통 마을 desa tradisional"
  },
  {
    "number": 18,
    "title": "Hobi",
    "grammar": [
      {
        "form": "-는 것",
        "meaning": "Mengubah tindakan menjadi frasa benda.",
        "korean": "사진을 찍는 것을 좋아해요.",
        "translation": "Saya suka mengambil foto."
      },
      {
        "form": "-(으)ㄹ까요?",
        "meaning": "Mengajak, menawarkan diri, atau meminta pendapat sesuai konteks.",
        "korean": "같이 산책할까요?",
        "translation": "Mau jalan-jalan bersama?"
      }
    ],
    "cultureTitle": "Waktu luang",
    "culture": "Contoh kegiatan santai mencakup menonton televisi atau konten ponsel, berjalan kaki, dan kegiatan di luar rumah. Buku memakai hasil survei untuk menggambarkan perbedaan waktu luang pada hari kerja dan akhir pekan.",
    "vocabulary": "여가 waktu luang · 시청 menonton · 산책 jalan santai"
  },
  {
    "number": 19,
    "title": "Memasak",
    "grammar": [
      {
        "form": "-아/어 보다",
        "meaning": "Mencoba melakukan sesuatu.",
        "korean": "이 반찬을 만들어 보세요.",
        "translation": "Coba buat lauk ini."
      },
      {
        "form": "-아서/어서 (urutan)",
        "meaning": "Menghubungkan tindakan yang berurutan dan saling berkaitan.",
        "korean": "채소를 씻어서 잘라요.",
        "translation": "Cuci sayur, lalu potong."
      }
    ],
    "cultureTitle": "Makanan untuk hari istimewa",
    "culture": "미역국 sering disantap pada hari ulang tahun dan dikaitkan dengan ibu setelah melahirkan. 떡국 dikaitkan dengan Seollal dan simbol bertambah usia.",
    "vocabulary": "미역국 sup rumput laut · 떡국 sup irisan kue beras · 생일 ulang tahun"
  },
  {
    "number": 20,
    "title": "Internet dan ponsel",
    "grammar": [
      {
        "form": "-고 있다 (proses)",
        "meaning": "Menyatakan aksi yang sedang berlangsung.",
        "korean": "지금 동영상을 보고 있어요.",
        "translation": "Saya sedang menonton video."
      },
      {
        "form": "-(으)ㄹ래요",
        "meaning": "Menyatakan pilihan diri sendiri atau menanyakan keinginan lawan bicara.",
        "korean": "저는 집에서 쉴래요.",
        "translation": "Saya mau istirahat di rumah."
      }
    ],
    "cultureTitle": "Aplikasi pesan antar",
    "culture": "Aplikasi membantu melihat menu, peringkat restoran, pilihan pembayaran, dan perkiraan waktu datang. Beberapa layanan memberi kupon atau potongan harga.",
    "vocabulary": "배달 pengantaran · 평점 rating · 배달 시간 waktu pengantaran"
  },
  {
    "number": 21,
    "title": "Rumah sakit",
    "grammar": [
      {
        "form": "-(으)면",
        "meaning": "Menyatakan syarat atau kondisi “jika/kalau”.",
        "korean": "시간이 있으면 전화해요.",
        "translation": "Kalau ada waktu, telepon saya."
      },
      {
        "form": "-지 마세요",
        "meaning": "Meminta dengan sopan agar suatu aksi tidak dilakukan.",
        "korean": "복도에서 뛰지 마세요.",
        "translation": "Tolong jangan berlari di lorong."
      }
    ],
    "cultureTitle": "Tingkat fasilitas kesehatan",
    "culture": "Materi membedakan fasilitas primer, sekunder, dan tersier. Klinik setempat menangani banyak kebutuhan dasar. Rumah sakit tingkat lanjut melayani kasus yang membutuhkan pemeriksaan atau penanganan khusus. Buku memperkenalkan dokumen rujukan.",
    "vocabulary": "의원 klinik · 진료 pemeriksaan/perawatan · 진료 의뢰서 surat rujukan"
  },
  {
    "number": 22,
    "title": "Apotek",
    "grammar": [
      {
        "form": "-(으)니까",
        "meaning": "Menyatakan alasan. Bisa diikuti ajakan atau instruksi.",
        "korean": "비가 오니까 우산을 가져가세요.",
        "translation": "Karena hujan, bawalah payung."
      },
      {
        "form": "-(으)ㄴ 후에",
        "meaning": "Menyatakan “setelah” sebuah tindakan selesai.",
        "korean": "손을 씻은 후에 밥을 먹어요.",
        "translation": "Saya makan setelah mencuci tangan."
      }
    ],
    "cultureTitle": "Membeli obat",
    "culture": "Apotek menyiapkan obat dari resep dan menjelaskan petunjuk pemakaian. Buku membedakan obat resep dengan obat yang dapat dibeli tanpa resep dan mengenalkan pencarian apotek yang buka saat libur.",
    "vocabulary": "약국 apotek · 처방전 resep · 약 봉투 amplop obat"
  },
  {
    "number": 23,
    "title": "Kantor pos",
    "grammar": [
      {
        "form": "-는데/(으)ㄴ데 (latar)",
        "meaning": "Memberi konteks sebelum permintaan atau pembicaraan. Verba sekarang umumnya -는데, adjektiva umumnya -(으)ㄴ데.",
        "korean": "소포를 보내고 싶은데, 어디로 가면 돼요?",
        "translation": "Saya ingin mengirim paket. Harus ke mana?"
      },
      {
        "form": "-지요?",
        "meaning": "Meminta konfirmasi, seperti “kan?”.",
        "korean": "우체국은 저쪽에 있지요?",
        "translation": "Kantor pos ada di sebelah sana, kan?"
      }
    ],
    "cultureTitle": "Layanan kantor pos",
    "culture": "Kantor pos menerima surat, dokumen, dan paket. Untuk pengiriman internasional, materi mengenalkan EMS, fasilitas pelacakan, dan pembatasan isi kiriman.",
    "vocabulary": "우체국 kantor pos · 소포 paket · 배송 조회 pelacakan kiriman"
  },
  {
    "number": 24,
    "title": "Bank",
    "grammar": [
      {
        "form": "-(으)려고",
        "meaning": "Menjelaskan tujuan tindakan dengan maksud tertentu.",
        "korean": "돈을 찾으려고 은행에 갔어요.",
        "translation": "Saya pergi ke bank untuk menarik uang."
      },
      {
        "form": "-(으)면 되다",
        "meaning": "Menunjukkan tindakan yang cukup dilakukan.",
        "korean": "여기에 이름을 쓰면 돼요.",
        "translation": "Cukup tulis nama di sini."
      }
    ],
    "cultureTitle": "Layanan bank",
    "culture": "Rekening dipakai untuk menerima gaji, menyimpan uang, dan transfer. Buku mengenalkan cabang, ATM, serta perbankan lewat internet dan ponsel.",
    "vocabulary": "계좌 rekening · 송금 transfer · 현금인출기 ATM"
  },
  {
    "number": 25,
    "title": "Layanan pekerja asing",
    "grammar": [
      {
        "form": "-(으)러",
        "meaning": "Menyatakan tujuan bersama verba gerak seperti 가다 atau 오다.",
        "korean": "상담을 받으러 왔어요.",
        "translation": "Saya datang untuk mendapatkan konsultasi."
      },
      {
        "form": "-기 때문에",
        "meaning": "Menyampaikan alasan secara eksplisit.",
        "korean": "수업이 있기 때문에 일찍 나가요.",
        "translation": "Saya berangkat lebih awal karena ada kelas."
      }
    ],
    "cultureTitle": "Konsultasi pekerja asing",
    "culture": "Pusat konsultasi membantu pekerja asing dengan persoalan komunikasi, tempat kerja, masa tinggal, dan kepulangan. Buku menjelaskan adanya layanan konsultasi dalam beberapa bahasa.",
    "vocabulary": "외국인력 상담센터 pusat konsultasi pekerja asing · 통역 penerjemahan lisan"
  },
  {
    "number": 26,
    "title": "Budaya rumah dan makanan",
    "grammar": [
      {
        "form": "-아도/어도 되다",
        "meaning": "Meminta atau memberi izin, atau menyatakan kondisi yang masih bisa diterima.",
        "korean": "여기에 앉아도 돼요?",
        "translation": "Boleh saya duduk di sini?"
      },
      {
        "form": "-는데/(으)ㄴ데 (kontras)",
        "meaning": "Menghubungkan perbedaan sambil memberi konteks.",
        "korean": "밖은 추운데 방은 따뜻해요.",
        "translation": "Di luar dingin, tetapi kamar hangat."
      }
    ],
    "cultureTitle": "Etika makan",
    "culture": "Dalam situasi tradisional atau formal, beri tempat yang pantas kepada orang yang lebih tua dan tunggu mereka mulai makan. Perhatikan penggunaan sendok dan sumpit serta sikap saat berbagi lauk.",
    "vocabulary": "식사 예절 etika makan · 어른 orang yang lebih tua · 수저 sendok dan sumpit"
  },
  {
    "number": 27,
    "title": "Hari peringatan",
    "grammar": [
      {
        "form": "V-는 + N",
        "meaning": "Menerangkan nomina lewat tindakan yang berlangsung atau biasa dilakukan.",
        "korean": "제가 자주 가는 가게예요.",
        "translation": "Ini toko yang sering saya datangi."
      },
      {
        "form": "-아/어 봤다",
        "meaning": "Menyatakan pernah mencoba atau mengalami.",
        "korean": "한복을 입어 봤어요.",
        "translation": "Saya pernah mencoba mengenakan hanbok."
      }
    ],
    "cultureTitle": "Hari peringatan",
    "culture": "Kenali alasan peringatan 삼일절 (1 Maret), 광복절 (15 Agustus), 개천절 (3 Oktober), dan 한글날 (9 Oktober). Buku juga membahas hari penghargaan seperti 어버이날, Hari Orang Tua.",
    "vocabulary": "국경일 hari nasional · 기념일 hari peringatan · 어버이날 Hari Orang Tua"
  },
  {
    "number": 28,
    "title": "Hari raya tradisional",
    "grammar": [
      {
        "form": "-고 나서",
        "meaning": "Menekankan tindakan pertama sudah selesai sebelum lanjut.",
        "korean": "편지를 쓰고 나서 쉬었어요.",
        "translation": "Setelah selesai menulis surat, saya beristirahat."
      },
      {
        "form": "-(으)ㄹ 줄 알다 / 모르다",
        "meaning": "Menunjukkan tahu atau tidak tahu cara melakukan sesuatu.",
        "korean": "저는 만두를 만들 줄 알아요.",
        "translation": "Saya tahu cara membuat mandu."
      }
    ],
    "cultureTitle": "Hari raya tradisional",
    "culture": "Seollal jatuh pada awal tahun lunar dan erat dengan 세배 serta 떡국. Jeongwol Daeboreum merayakan bulan purnama pertama. Chuseok berkaitan dengan panen, berkumpul bersama keluarga, dan membuat songpyeon.",
    "vocabulary": "설날 tahun baru lunar · 정월대보름 bulan purnama pertama · 추석 hari raya panen"
  },
  {
    "number": 29,
    "title": "Tata krama",
    "grammar": [
      {
        "form": "-(으)ㄹ 수 있다 / 없다",
        "meaning": "Menyatakan kemampuan atau kemungkinan.",
        "korean": "이 카드로 결제할 수 있어요.",
        "translation": "Bisa membayar dengan kartu ini."
      },
      {
        "form": "-(으)면 안 되다",
        "meaning": "Menyatakan larangan atau bahwa sesuatu tak boleh dilakukan.",
        "korean": "여기에 주차하면 안 돼요.",
        "translation": "Dilarang parkir di sini."
      }
    ],
    "cultureTitle": "Etika di tempat umum",
    "culture": "Jaga volume suara di transportasi umum, hormati kursi prioritas, dan ikuti antrean. Buku memakai contoh perilaku yang mengganggu untuk melatih mengenali etika publik.",
    "vocabulary": "공공장소 tempat umum · 우선석 kursi prioritas · 새치기 menyerobot antrean"
  },
  {
    "number": 30,
    "title": "Budaya populer",
    "grammar": [
      {
        "form": "-는/(으)ㄴ 것 같다",
        "meaning": "Menyatakan dugaan. Untuk verba kini biasanya -는, untuk adjektiva kini biasanya -(으)ㄴ.",
        "korean": "아이가 자는 것 같아요.",
        "translation": "Sepertinya anak itu sedang tidur."
      },
      {
        "form": "-기 쉽다 / 어렵다",
        "meaning": "Menilai sebuah tindakan mudah atau sulit.",
        "korean": "이 단어는 외우기 어려워요.",
        "translation": "Kata ini sulit dihafal."
      }
    ],
    "cultureTitle": "Gelombang budaya Korea",
    "culture": "Hallyu menggambarkan meluasnya budaya populer Korea ke luar negeri. Buku memakai K-pop dan K-drama sebagai contoh utama.",
    "vocabulary": "한류 Hallyu · 대중문화 budaya populer · 안무 koreografi"
  },
  {
    "number": 31,
    "title": "Pakaian dan sikap kerja",
    "grammar": [
      {
        "form": "-아/어 보이다",
        "meaning": "Berarti “terlihat/sepertinya” berdasarkan kesan. Umumnya memakai adjektiva.",
        "korean": "새 작업복이 편해 보여요.",
        "translation": "Pakaian kerja baru itu kelihatan nyaman."
      },
      {
        "form": "-게",
        "meaning": "Mengubah sifat menjadi keterangan cara atau hasil.",
        "korean": "이름을 크게 쓰세요.",
        "translation": "Tulislah nama dengan ukuran besar."
      }
    ],
    "cultureTitle": "Bahasa di tempat kerja",
    "culture": "Panggil atasan menurut jabatan dan tambahkan 님, misalnya 팀장님 atau 반장님. Nama atau marga dapat membantu membedakan orang yang punya jabatan sama.",
    "vocabulary": "호칭 sapaan · 직책 jabatan · 팀장님 ketua tim"
  },
  {
    "number": 32,
    "title": "Fasilitas perusahaan",
    "grammar": [
      {
        "form": "-잖아요",
        "meaning": "Mengingatkan fakta yang dianggap diketahui bersama. Nada dapat terdengar menegur.",
        "korean": "오늘 식당이 쉬잖아요.",
        "translation": "Kantinnya tutup hari ini, kan."
      },
      {
        "form": "-아/어 놓다",
        "meaning": "Melakukan sesuatu lalu membiarkan hasilnya tersedia.",
        "korean": "필요한 서류를 꺼내 놓았어요.",
        "translation": "Saya sudah mengeluarkan dokumen yang diperlukan dan menyiapkannya."
      }
    ],
    "cultureTitle": "Fasilitas bersama",
    "culture": "Ruang istirahat, kantin, dan fasilitas lain dipakai bersama. Jaga kebersihan, kendalikan suara, dan bereskan tempat setelah dipakai agar pengguna berikutnya nyaman.",
    "vocabulary": "휴게실 ruang istirahat · 구내식당 kantin perusahaan · 공용 bersama"
  },
  {
    "number": 33,
    "title": "Hubungan rekan kerja",
    "grammar": [
      {
        "form": "-는/(으)ㄴ 편이다",
        "meaning": "Menyatakan kecenderungan, “cenderung/tergolong”.",
        "korean": "저는 일찍 출근하는 편이에요.",
        "translation": "Saya biasanya berangkat kerja lebih awal."
      },
      {
        "form": "-거든요",
        "meaning": "Menambahkan alasan atau latar penjelasan dalam percakapan.",
        "korean": "오늘 일찍 가요. 약속이 있거든요.",
        "translation": "Hari ini saya pulang awal karena ada janji."
      }
    ],
    "cultureTitle": "Makan bersama rekan kerja",
    "culture": "회식 adalah acara makan bersama untuk mempererat hubungan kerja, sering selepas jam kerja. Pelajari cara membicarakan kehadiran dan berinteraksi sopan di meja makan.",
    "vocabulary": "회식 jamuan rekan kerja · 친목 keakraban · 참석 kehadiran"
  },
  {
    "number": 34,
    "title": "Pencegahan pelecehan",
    "grammar": [
      {
        "form": "-던데요",
        "meaning": "Menyampaikan pengamatan atau pengalaman yang diingat.",
        "korean": "어제 회의실이 조용하던데요.",
        "translation": "Kemarin ruang rapatnya terasa sepi."
      },
      {
        "form": "-(느)ㄴ다고/다고 하다",
        "meaning": "Mengutip pernyataan. Verba kini bisa -ㄴ/는다고, adjektiva -다고, nomina -(이)라고.",
        "korean": "동료가 내일 쉰다고 했어요.",
        "translation": "Rekan saya bilang besok dia libur."
      }
    ],
    "cultureTitle": "Pelecehan seksual di tempat kerja",
    "culture": "Materi mengenalkan ucapan atau tindakan seksual yang tidak diinginkan, langkah pelaporan, dan pentingnya perlindungan bagi korban. Bacaan juga membedakan perlindungan korban dengan tindakan terhadap pelaku.",
    "vocabulary": "성희롱 pelecehan seksual · 피해자 korban · 신고 pelaporan"
  },
  {
    "number": 35,
    "title": "Pengelolaan ruang kerja",
    "grammar": [
      {
        "form": "-(으)ㅂ시다",
        "meaning": "Mengajak kelompok melakukan sesuatu secara sopan.",
        "korean": "같이 창고를 정리합시다.",
        "translation": "Mari bereskan gudang bersama."
      },
      {
        "form": "V/A-(으)ㄹ + N",
        "meaning": "Menerangkan benda atau orang dengan tindakan mendatang atau keadaan yang diperkirakan.",
        "korean": "내일 쓸 공구를 준비했어요.",
        "translation": "Saya menyiapkan alat yang akan dipakai besok."
      }
    ],
    "cultureTitle": "Struktur industri",
    "culture": "Korea berkembang dari ekonomi yang banyak bertumpu pada pertanian dan industri ringan menuju manufaktur dan jasa bernilai tambah. Buku menyoroti elektronik, otomotif, galangan kapal, teknologi informasi, serta konten budaya.",
    "vocabulary": "제조업 manufaktur · 서비스업 sektor jasa · 부가가치 nilai tambah"
  },
  {
    "number": 36,
    "title": "Pengiriman barang",
    "grammar": [
      {
        "form": "V-(으)ㄴ + N",
        "meaning": "Menjelaskan nomina melalui tindakan yang sudah selesai.",
        "korean": "어제 포장한 상자는 어디에 있어요?",
        "translation": "Di mana kotak yang dikemas kemarin?"
      },
      {
        "form": "-겠-",
        "meaning": "Menyatakan tekad pembicara atau perkiraan berdasarkan konteks.",
        "korean": "제가 먼저 확인하겠습니다.",
        "translation": "Saya akan memeriksanya terlebih dahulu."
      }
    ],
    "cultureTitle": "Perdagangan Korea",
    "culture": "Korea mengimpor banyak bahan baku dan energi untuk produksi. Contoh barang ekspor yang dibahas meliputi semikonduktor, mobil, dan baterai. Buku juga mengenalkan perjanjian perdagangan bebas.",
    "vocabulary": "수입 impor · 수출 ekspor · 자유무역협정 perjanjian perdagangan bebas"
  },
  {
    "number": 37,
    "title": "Pemesinan",
    "grammar": [
      {
        "form": "-아도/어도",
        "meaning": "Menyatakan bahwa hasil tetap berlaku meski kondisi berbeda.",
        "korean": "조금 늦어도 괜찮아요.",
        "translation": "Tidak apa-apa meski sedikit terlambat."
      },
      {
        "form": "-자고 하다",
        "meaning": "Melaporkan ajakan orang lain.",
        "korean": "동료가 함께 점심을 먹자고 했어요.",
        "translation": "Rekan saya mengajak makan siang bersama."
      }
    ],
    "cultureTitle": "Peralatan rumah tangga",
    "culture": "Televisi, kulkas, mesin cuci, dan pendingin udara adalah contoh 가전제품. Buku memakai Samsung dan LG untuk menggambarkan peran merek Korea di pasar internasional.",
    "vocabulary": "가전제품 peralatan elektronik rumah · 냉장고 kulkas · 세탁기 mesin cuci"
  },
  {
    "number": 38,
    "title": "Perakitan mesin",
    "grammar": [
      {
        "form": "-(으)면서",
        "meaning": "Menyatakan tindakan bersamaan, biasanya oleh pelaku yang sama. Bentuk ini juga dapat membandingkan perilaku atau keadaan yang bertentangan.",
        "korean": "설명서를 읽으면서 메모해요.",
        "translation": "Saya mencatat sambil membaca panduan."
      },
      {
        "form": "-는 중이다",
        "meaning": "Menunjukkan aksi sedang dikerjakan.",
        "korean": "지금 부품을 확인하는 중이에요.",
        "translation": "Saya sedang memeriksa komponen."
      }
    ],
    "cultureTitle": "Industri otomotif",
    "culture": "Otomotif merupakan sektor manufaktur dan ekspor penting. Buku mengenalkan produsen Korea seperti Hyundai dan Kia, serta perkembangan kendaraan baru dalam persaingan global.",
    "vocabulary": "자동차 산업 industri otomotif · 생산 produksi · 전기차 mobil listrik"
  },
  {
    "number": 39,
    "title": "Pengolahan logam",
    "grammar": [
      {
        "form": "-(으)라고 하다",
        "meaning": "Melaporkan perintah atau instruksi.",
        "korean": "반장님이 보고서를 쓰라고 했어요.",
        "translation": "Mandor menyuruh saya menulis laporan."
      },
      {
        "form": "-기 전에",
        "meaning": "Menandai aksi yang dilakukan sebelum aksi lain.",
        "korean": "작업을 시작하기 전에 설명을 들어요.",
        "translation": "Sebelum mulai bekerja, saya mendengarkan penjelasan."
      }
    ],
    "cultureTitle": "Keselamatan penggunaan gerinda",
    "culture": "Bacaan mengaitkan cakram yang berputar cepat dengan risiko cedera dan percikan. Fokus istilahnya ialah pemeriksaan kondisi alat, pelindung mesin, alat pelindung diri, dan pengamanan area kerja.",
    "vocabulary": "그라인더 gerinda · 보호구 alat pelindung · 방호덮개 penutup pelindung"
  },
  {
    "number": 40,
    "title": "Pencetakan plastik dan karet",
    "grammar": [
      {
        "form": "-는 대신에",
        "meaning": "Mengganti tindakan dengan pilihan lain. Juga dapat menyatakan imbal balik.",
        "korean": "버스를 타는 대신에 걸어갔어요.",
        "translation": "Saya berjalan kaki sebagai ganti naik bus."
      },
      {
        "form": "-나/(으)ㄴ가 보다",
        "meaning": "Menarik kesimpulan dari petunjuk yang ada.",
        "korean": "불이 꺼져 있어요. 문을 닫았나 봐요.",
        "translation": "Lampunya mati. Sepertinya tempatnya sudah tutup."
      }
    ],
    "cultureTitle": "Energi yang lebih ramah lingkungan",
    "culture": "Energi surya dan angin menjadi contoh energi terbarukan. Buku menjelaskan kaitannya dengan pengurangan emisi karbon dan tanggung jawab lingkungan perusahaan.",
    "vocabulary": "태양광 energi surya · 풍력 tenaga angin · 탄소 배출 emisi karbon"
  },
  {
    "number": 41,
    "title": "Produksi tekstil",
    "grammar": [
      {
        "form": "-거나",
        "meaning": "Menghubungkan alternatif tindakan atau keadaan.",
        "korean": "쉬는 날에는 책을 읽거나 운동해요.",
        "translation": "Saat libur saya membaca atau berolahraga."
      },
      {
        "form": "-아야/어야",
        "meaning": "Menunjukkan prasyarat agar hasil tercapai.",
        "korean": "예약해야 자리에 앉을 수 있어요.",
        "translation": "Harus memesan dulu agar bisa mendapat tempat duduk."
      }
    ],
    "cultureTitle": "Tekstil dan mode",
    "culture": "Bagian ini menghubungkan perkembangan industri serat dan kain dengan industri busana. Penyebaran K-pop dan K-drama ikut memberi perhatian pada K-fashion.",
    "vocabulary": "섬유 serat/tekstil · 원단 kain · 의류 pakaian"
  },
  {
    "number": 42,
    "title": "Pembuatan furnitur",
    "grammar": [
      {
        "form": "-(으)ㄹ까 봐",
        "meaning": "Menunjukkan kekhawatiran atas kemungkinan tertentu.",
        "korean": "길을 잃을까 봐 지도를 가져왔어요.",
        "translation": "Saya membawa peta karena khawatir tersesat."
      },
      {
        "form": "-느냐고/(으)냐고 하다",
        "meaning": "Melaporkan pertanyaan orang lain.",
        "korean": "친구가 언제 출발하느냐고 물었어요.",
        "translation": "Teman saya bertanya kapan saya berangkat."
      }
    ],
    "cultureTitle": "Furnitur tanam",
    "culture": "Lemari dan rak built-in dibuat mengikuti ukuran ruang, sehingga penggunaan tempat bisa lebih efisien. Pembongkaran atau penggantian umumnya lebih rumit daripada furnitur lepas.",
    "vocabulary": "붙박이 가구 furnitur tanam · 수납장 kabinet penyimpanan"
  },
  {
    "number": 43,
    "title": "Konstruksi bangunan",
    "grammar": [
      {
        "form": "-(으)ㄹ 텐데",
        "meaning": "Menjadikan dugaan atau keadaan yang diperkirakan sebagai latar.",
        "korean": "밖이 추울 텐데 따뜻하게 입으세요.",
        "translation": "Di luar mungkin dingin, jadi pakailah pakaian hangat."
      },
      {
        "form": "-(으)ㄹ걸요",
        "meaning": "Menyampaikan dugaan yang belum pasti, sering saat menanggapi orang lain.",
        "korean": "지금은 가게가 닫혔을걸요.",
        "translation": "Saya rasa tokonya sekarang sudah tutup."
      }
    ],
    "cultureTitle": "Alat berat konstruksi",
    "culture": "Bacaan mengelompokkan alat menurut fungsi, seperti alat pekerjaan tanah, alat angkut, dan alat pengaspalan. Kenali nama alat yang disebut dan tujuan umumnya.",
    "vocabulary": "중장비 alat berat · 굴착기 ekskavator · 불도저 buldoser"
  },
  {
    "number": 44,
    "title": "Pekerjaan sipil",
    "grammar": [
      {
        "form": "-아야겠/어야겠-",
        "meaning": "Menyatakan kesadaran atau keputusan bahwa sesuatu perlu dikerjakan.",
        "korean": "다시 확인해야겠어요.",
        "translation": "Sepertinya saya perlu memeriksanya lagi."
      },
      {
        "form": "-도록",
        "meaning": "Menyatakan tujuan atau hasil yang diusahakan.",
        "korean": "모두 들을 수 있도록 크게 말해 주세요.",
        "translation": "Tolong bicara keras agar semua bisa mendengar."
      }
    ],
    "cultureTitle": "Proyek sipil besar",
    "culture": "Pekerjaan sipil mencakup pembangunan jalan, rel, bandara, jembatan, dan bendungan. Buku mencontohkan Bandara Internasional Incheon dan Jembatan Incheon sebagai proyek infrastruktur besar.",
    "vocabulary": "토목 공사 pekerjaan sipil · 교량 jembatan · 간척 reklamasi"
  },
  {
    "number": 45,
    "title": "Budidaya tanaman",
    "grammar": [
      {
        "form": "-(으)ㄹ까 하다",
        "meaning": "Menyatakan niat yang masih dipertimbangkan.",
        "korean": "이번 주말에 시장에 갈까 해요.",
        "translation": "Saya sedang mempertimbangkan pergi ke pasar akhir pekan ini."
      },
      {
        "form": "-지 말고",
        "meaning": "Melarang satu tindakan lalu memberi alternatif.",
        "korean": "여기서 기다리지 말고 안으로 들어오세요.",
        "translation": "Jangan menunggu di sini, silakan masuk."
      }
    ],
    "cultureTitle": "Pertanian cerdas",
    "culture": "Smart farm memakai sensor dan jaringan untuk memantau kondisi tumbuh. Data membantu mengatur lingkungan tanaman dan pemakaian sumber daya.",
    "vocabulary": "스마트팜 pertanian cerdas · 센서 sensor · 생육 pertumbuhan tanaman"
  },
  {
    "number": 46,
    "title": "Peternakan",
    "grammar": [
      {
        "form": "-(으)ㄴ 적이 있다 / 없다",
        "meaning": "Menyatakan pernah atau belum pernah mengalami sesuatu.",
        "korean": "농장에서 일한 적이 있어요.",
        "translation": "Saya pernah bekerja di peternakan."
      },
      {
        "form": "-게 하다",
        "meaning": "Membuat, menyuruh, atau membiarkan orang melakukan sesuatu.",
        "korean": "선생님이 학생들에게 이름을 쓰게 했어요.",
        "translation": "Guru menyuruh murid menulis nama."
      }
    ],
    "cultureTitle": "Konsumsi daging",
    "culture": "Bacaan mengenalkan daging babi, ayam, dan sapi melalui hidangan populer, misalnya 삼겹살, 삼계탕, dan 치킨. 한우 merujuk pada sapi Korea.",
    "vocabulary": "돼지고기 daging babi · 닭고기 ayam · 소고기 daging sapi · 한우 sapi Korea"
  },
  {
    "number": 47,
    "title": "Perikanan dan budi daya",
    "grammar": [
      {
        "form": "-는 동안에",
        "meaning": "Menunjukkan kejadian selama tindakan lain berlangsung.",
        "korean": "친구를 기다리는 동안에 책을 읽었어요.",
        "translation": "Saya membaca buku selama menunggu teman."
      },
      {
        "form": "-기로 하다",
        "meaning": "Menyatakan keputusan atau kesepakatan.",
        "korean": "다음 주에 만나기로 했어요.",
        "translation": "Kami sepakat bertemu minggu depan."
      }
    ],
    "cultureTitle": "Budi daya perairan",
    "culture": "Laut di tiga sisi Korea menyediakan lokasi budi daya ikan, kerang, dan rumput laut. Budi daya membantu pasokan hasil laut dan berbeda dari penangkapan langsung.",
    "vocabulary": "양식업 budi daya perairan · 어업 perikanan · 해조류 rumput laut"
  },
  {
    "number": 48,
    "title": "Pembuatan kapal",
    "grammar": [
      {
        "form": "-아지다/어지다",
        "meaning": "Pada adjektiva, menunjukkan perubahan menjadi suatu keadaan.",
        "korean": "날씨가 따뜻해졌어요.",
        "translation": "Cuacanya jadi lebih hangat."
      },
      {
        "form": "-는/(으)ㄴ 덕분에",
        "meaning": "Menunjukkan hasil baik berkat sesuatu.",
        "korean": "친구가 도와준 덕분에 이사를 끝냈어요.",
        "translation": "Berkat bantuan teman, saya selesai pindahan."
      }
    ],
    "cultureTitle": "Industri galangan kapal",
    "culture": "Galangan Korea dikenal karena kapal besar dan kapal khusus, termasuk kapal kontainer dan pengangkut gas. Buku menekankan peran desain, teknologi produksi, dan daya saing ekspor.",
    "vocabulary": "조선업 galangan kapal · 선박 kapal · 건조 pembangunan kapal"
  },
  {
    "number": 49,
    "title": "Pertambangan",
    "grammar": [
      {
        "form": "-던",
        "meaning": "Menerangkan nomina lewat kebiasaan, kenangan, atau aksi lampau yang belum tuntas.",
        "korean": "예전에 다니던 회사가 여기 있어요.",
        "translation": "Perusahaan tempat saya dulu bekerja ada di sini."
      },
      {
        "form": "-느라고",
        "meaning": "Menunjukkan kesibukan yang menyebabkan hasil kurang baik, biasanya dengan subjek yang sama.",
        "korean": "짐을 옮기느라고 전화를 못 받았어요.",
        "translation": "Saya tidak bisa mengangkat telepon karena sibuk memindahkan barang."
      }
    ],
    "cultureTitle": "Penyambungan kabel",
    "culture": "Bacaan memperkenalkan sambungan penghantar dan fungsi isolasi. Untuk belajar bahasa, kenali istilah yang muncul pada instruksi kerja, terutama kabel, lapisan isolasi, dan alat pelindung.",
    "vocabulary": "전선 kabel listrik · 피복 lapisan isolasi · 접속 penyambungan"
  },
  {
    "number": 50,
    "title": "Kehutanan",
    "grammar": [
      {
        "form": "-다가",
        "meaning": "Berpindah keadaan atau tindakan saat tindakan pertama sedang berlangsung.",
        "korean": "길을 걷다가 친구를 만났어요.",
        "translation": "Saat berjalan, saya bertemu teman."
      },
      {
        "form": "Kutipan tidak langsung singkat",
        "meaning": "Bentuk percakapan seperti -대요 untuk pernyataan, -래요 untuk beberapa kutipan, -재요 untuk ajakan, -냬요 untuk pertanyaan.",
        "korean": "친구가 내일 온대요.",
        "translation": "Teman saya bilang dia datang besok."
      }
    ],
    "cultureTitle": "Sumber daya hutan",
    "culture": "Korea memakai penanaman pohon dan perlindungan kawasan untuk memulihkan hutan. Buku mengenalkan Hari Menanam Pohon dan peran lembaga kehutanan.",
    "vocabulary": "산림 hutan · 식목일 Hari Menanam Pohon · 산림 보호 perlindungan hutan"
  },
  {
    "number": 51,
    "title": "Layanan penginapan",
    "grammar": [
      {
        "form": "-았다가/었다가",
        "meaning": "Aksi pertama selesai, lalu beralih atau dibalik.",
        "korean": "창문을 열었다가 다시 닫았어요.",
        "translation": "Saya membuka jendela, lalu menutupnya kembali."
      },
      {
        "form": "반말",
        "meaning": "Ragam akrab. Bentuk -아/어요 sering menjadi -아/어 ketika hubungan dan situasi mengizinkan.",
        "korean": "지금 뭐 해?",
        "translation": "Sedang apa sekarang?"
      }
    ],
    "cultureTitle": "Tujuan wisata",
    "culture": "Bacaan mengelompokkan wisata sejarah seperti Gyeongju dan Andong, wisata alam seperti Jeju dan Seoraksan, serta wisata perkotaan seperti Seoul dan Busan.",
    "vocabulary": "관광지 tujuan wisata · 유적지 situs bersejarah · 자연 경관 pemandangan alam"
  },
  {
    "number": 52,
    "title": "Pengolahan makanan",
    "grammar": [
      {
        "form": "-았어야/었어야 했는데",
        "meaning": "Menyesalkan tindakan yang seharusnya sudah dilakukan.",
        "korean": "어제 예약했어야 했는데 깜빡했어요.",
        "translation": "Seharusnya saya sudah memesan kemarin, tetapi saya lupa."
      },
      {
        "form": "-(으)ㄴ 지",
        "meaning": "Menghitung waktu sejak suatu tindakan. Tulis 지 terpisah.",
        "korean": "한국어를 배운 지 세 달 됐어요.",
        "translation": "Sudah tiga bulan sejak saya mulai belajar bahasa Korea."
      }
    ],
    "cultureTitle": "Industri K-food",
    "culture": "Buku mencontohkan ekspor ramyeon, mandu, dan rumput laut kering. Produk Korea dikenal lewat media populer dan dapat disesuaikan dengan selera pasar luar negeri.",
    "vocabulary": "수출품 barang ekspor · 만두 pangsit · 김 rumput laut kering"
  },
  {
    "number": 53,
    "title": "Rambu keselamatan",
    "grammar": [
      {
        "form": "-았더니/었더니",
        "meaning": "Menyatakan temuan atau akibat setelah suatu tindakan yang sudah terjadi. Dalam pola pengalaman langsung, tindakan awal biasanya dilakukan pembicara.",
        "korean": "문을 열었더니 안이 조용했어요.",
        "translation": "Saat saya membuka pintu, ternyata di dalam sepi."
      },
      {
        "form": "-아/어 있다",
        "meaning": "Menyatakan keadaan hasil dari verba seperti 열리다 atau 앉다.",
        "korean": "문이 열려 있어요.",
        "translation": "Pintunya dalam keadaan terbuka."
      }
    ],
    "cultureTitle": "Rambu larangan",
    "culture": "Rambu 금지 menunjukkan tindakan yang dilarang. Contoh bacaan mencakup dilarang mengambil foto, berlari, makan dan minum, atau memakai ponsel.",
    "vocabulary": "금지 larangan · 촬영 금지 dilarang memotret · 출입 금지 dilarang masuk"
  },
  {
    "number": 54,
    "title": "Aturan keselamatan",
    "grammar": [
      {
        "form": "-도록 하다",
        "meaning": "Menginstruksikan atau mengusahakan agar suatu tindakan dilakukan.",
        "korean": "사용한 도구는 제자리에 두도록 하세요.",
        "translation": "Pastikan alat yang dipakai dikembalikan ke tempatnya."
      },
      {
        "form": "-기 위해",
        "meaning": "Menyatakan tujuan. Bentuk V-기 위해(서) mengantar tindakan tujuan, sedangkan N을/를 위해(서) menyebut sasaran atau pihak yang dituju.",
        "korean": "한국어 실력을 키우기 위해 매일 한국어 기사를 읽어요.",
        "translation": "Saya membaca berita berbahasa Korea setiap hari untuk meningkatkan kemampuan bahasa Korea saya."
      }
    ],
    "cultureTitle": "Rambu evakuasi",
    "culture": "Rambu 대피로 menunjukkan jalur keluar dan arah yang diikuti saat evakuasi. Buku juga menunjukkan jendela penyelamatan serta simbol arah dan cara membuka pintu.",
    "vocabulary": "대피로 jalur evakuasi · 비상구 pintu darurat · 비상 창문 jendela darurat"
  },
  {
    "number": 55,
    "title": "Perlengkapan pelindung",
    "grammar": [
      {
        "form": "-는/(으)ㄴ 대로",
        "meaning": "Melakukan sesuatu sesuai tindakan, contoh, petunjuk, atau keadaan yang menjadi acuan. Bentuk V-는 대로 juga mempunyai fungsi waktu.",
        "korean": "기사님이 알려 준 대로 필터를 교체했어요.",
        "translation": "Saya mengganti filter sesuai petunjuk teknisi."
      },
      {
        "form": "-(으)ㄹ 테니까",
        "meaning": "Menjadikan dugaan atau niat pembicara sebagai alasan untuk instruksi atau usulan.",
        "korean": "제가 설명할 테니까 잘 들어 주세요.",
        "translation": "Saya akan menjelaskan, jadi tolong dengarkan baik-baik."
      }
    ],
    "cultureTitle": "Rambu tindakan wajib",
    "culture": "Rambu 지시 mengharuskan suatu tindakan. Contoh dalam buku mencakup memakai sepatu atau kacamata pelindung, mencuci tangan, dan menggunakan pegangan tangga.",
    "vocabulary": "지시 표지 rambu instruksi · 안전화 sepatu keselamatan · 보안경 kacamata pelindung"
  },
  {
    "number": 56,
    "title": "Kecelakaan dan keadaan darurat",
    "grammar": [
      {
        "form": "-(으)ㄹ 뻔하다",
        "meaning": "Mengungkapkan kejadian yang nyaris terjadi.",
        "korean": "계단에서 넘어질 뻔했어요.",
        "translation": "Saya hampir jatuh di tangga."
      },
      {
        "form": "-자마자",
        "meaning": "Menyatakan bahwa tindakan berikut terjadi langsung sesudah tindakan pertama.",
        "korean": "집에 도착하자마자 잠이 들었어요.",
        "translation": "Begitu tiba di rumah, saya langsung tertidur."
      }
    ],
    "cultureTitle": "Rambu keadaan darurat",
    "culture": "Kenali simbol yang menandai pertolongan pertama, telepon darurat, AED, dan tandu. Perhatikan apakah simbol menunjukkan alat bantuan atau lokasi layanan.",
    "vocabulary": "응급 처치 pertolongan pertama · 비상 전화 telepon darurat · 들것 tandu"
  },
  {
    "number": 57,
    "title": "Sistem izin kerja",
    "grammar": [
      {
        "form": "-는/(으)ㄴ 줄 알았다 / 몰랐다",
        "meaning": "Menyatakan apa yang disangka atau tidak diketahui. Konteks menunjukkan apakah sangkaannya keliru.",
        "korean": "오늘이 금요일인 줄 알았어요.",
        "translation": "Saya kira hari ini Jumat."
      },
      {
        "form": "-게 되다",
        "meaning": "Menunjukkan perubahan atau hasil suatu keadaan.",
        "korean": "다음 달부터 야간에 일하게 됐어요.",
        "translation": "Mulai bulan depan saya akan bekerja sif malam."
      }
    ],
    "cultureTitle": "Sistem perizinan kerja EPS",
    "culture": "고용허가제 adalah sistem yang memungkinkan pemberi kerja yang memenuhi syarat merekrut pekerja asing melalui jalur resmi. Materi memperkenalkan peran lembaga pengirim, seleksi, dan kontrak.",
    "vocabulary": "고용허가제 sistem izin kerja · 고용주 pemberi kerja · 근로자 pekerja"
  },
  {
    "number": 58,
    "title": "Standar ketenagakerjaan",
    "grammar": [
      {
        "form": "뿐만 아니라",
        "meaning": "Menambahkan hal kedua, “bukan hanya … tetapi juga …”. Untuk verba atau adjektiva gunakan -(으)ㄹ 뿐만 아니라.",
        "korean": "저는 한국어뿐만 아니라 영어도 공부해요.",
        "translation": "Saya belajar bahasa Korea dan juga bahasa Inggris."
      },
      {
        "form": "-(으)면 좋겠다",
        "meaning": "Menyatakan harapan atau keinginan.",
        "korean": "다음 주에 쉴 수 있으면 좋겠어요.",
        "translation": "Saya harap minggu depan bisa beristirahat."
      }
    ],
    "cultureTitle": "Kontrak kerja standar",
    "culture": "Bacaan menunjukkan bagian yang perlu dikenali dalam kontrak standar, seperti masa kontrak, tempat dan jenis pekerjaan, jam kerja, istirahat, hari libur, serta upah.",
    "vocabulary": "표준근로계약서 kontrak kerja standar · 근로 시간 jam kerja · 임금 upah"
  },
  {
    "number": 59,
    "title": "Keimigrasian",
    "grammar": [
      {
        "form": "-더라도",
        "meaning": "Menyatakan hasil tetap berlaku sekalipun syarat tertentu terjadi.",
        "korean": "시간이 걸리더라도 끝까지 하겠어요.",
        "translation": "Sekalipun makan waktu, saya akan menyelesaikannya."
      },
      {
        "form": "-는지/(으)ㄴ지",
        "meaning": "Menyebut dugaan penyebab dari tanda yang terlihat. Bentuk yang sama juga dapat menyisipkan pertanyaan.",
        "korean": "밖에 비가 오는지 사람들이 우산을 쓰고 있어요.",
        "translation": "Mungkin di luar sedang hujan. Orang-orang terlihat memakai payung."
      }
    ],
    "cultureTitle": "Pendaftaran warga asing",
    "culture": "Materi melatih pembaca mengenali dokumen pendaftaran, reservasi kunjungan kantor imigrasi, kartu registrasi, dan istilah terkait masa tinggal.",
    "vocabulary": "외국인 등록 pendaftaran warga asing · 체류 기간 masa tinggal · 방문 예약 janji kunjungan"
  },
  {
    "number": 60,
    "title": "Asuransi pekerja",
    "grammar": [
      {
        "form": "-는 바람에",
        "meaning": "Menyatakan sebab yang biasanya tidak diharapkan dan dampak yang diperlakukan sebagai nyata, lazimnya merugikan.",
        "korean": "휴대폰을 잃어버리는 바람에 연락을 못 했어요.",
        "translation": "Karena kehilangan ponsel, saya gagal menghubungimu."
      },
      {
        "form": "-(으)려면",
        "meaning": "Menunjukkan syarat agar tujuan tercapai, “kalau mau …”.",
        "korean": "신청하려면 이 서류가 필요해요.",
        "translation": "Kalau mau mendaftar, dokumen ini diperlukan."
      }
    ],
    "cultureTitle": "Asuransi pekerja asing",
    "culture": "Buku mengelompokkan asuransi sosial umum dan perlindungan khusus pekerja asing. Contoh fungsi perlindungan yang perlu dibedakan ialah kecelakaan kerja, jaminan upah tertunggak, biaya pulang, dan cedera di luar pekerjaan.",
    "vocabulary": "산재보험 asuransi kecelakaan kerja · 임금체불보증보험 jaminan upah tertunggak · 귀국비용보험 asuransi biaya pulang"
  }
];
