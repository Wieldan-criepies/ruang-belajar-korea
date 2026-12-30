const headwords = {
  "68": "이다",
  "52": "은1",
  "815": "이 아니다",
  "64": "이",
  "38": "에1",
  "40": "에3",
  "773": "-어1",
  "78": "요",
  "774": "-어2",
  "775": "-어3",
  "776": "-어4",
  "53": "을1",
  "39": "에2",
  "742": "-었-",
  "167": "-습니다",
  "166": "-습니까",
  "47": "에서1",
  "48": "에서2",
  "818": "-지 않다",
  "743": "-으시-",
  "748": "-고1 (1)",
  "749": "-고1 (2)",
  "779": "-으세요3",
  "73": "하고1",
  "72": "하고2",
  "158": "-네",
  "174": "-어 주다",
  "172": "-어야 되다",
  "198": "-을게",
  "51": "으로2",
  "752": "-어서1",
  "194": "-을2",
  "817": "-지 못하다",
  "50": "으로1",
  "777": "-으세요1",
  "778": "-으세요2",
  "792": "-고 있다2",
  "189": "-은3",
  "790": "-고 싶다",
  "223": "-고 싶어 하다",
  "760": "-지만",
  "201": "-을 때",
  "757": "-으려고",
  "160": "-는 것",
  "782": "-을까1",
  "783": "-을까2",
  "170": "-어 보다1",
  "753": "-어서2",
  "791": "-고 있다1",
  "784": "-을래1",
  "785": "-을래2",
  "758": "-으면",
  "816": "-지 말다",
  "754": "-으니까1",
  "755": "-으니까2",
  "805": "-은 후에",
  "750": "-는데1 (1)",
  "788": "-지2",
  "169": "-어도 되다",
  "756": "-으러",
  "155": "-기 때문에",
  "751": "-는데1 (2)",
  "159": "-는",
  "797": "-어 보다2",
  "220": "-고 나다",
  "244": "-는 줄",
  "810": "-을 수 있다1",
  "811": "-을 수 있다2",
  "285": "-으면 안 되다1",
  "3401": "-으면 안 되다2",
  "806": "-을 것 같다",
  "154": "-기",
  "747": "-게1 (1)",
  "746": "-게1 (2)",
  "294": "-잖아",
  "263": "-어 놓다",
  "216": "-거든2",
  "96": "-거든1",
  "254": "-던데2",
  "206": "-읍시다",
  "188": "-은2",
  "740": "-겠-1",
  "741": "-겠-2",
  "117": "-어도",
  "759": "-으면서",
  "157": "-기 전에",
  "239": "-는 대신에1",
  "4220": "-는 대신에2",
  "226": "-나 보다",
  "744": "-거나1",
  "745": "-거나2",
  "118": "-어야1",
  "119": "-어야2",
  "814": "-을까 보다2",
  "813": "-을까 보다1",
  "292": "-을 텐데",
  "289": "-을걸",
  "271": "-어야겠-1",
  "5858": "-어야겠-2",
  "112": "-도록1",
  "113": "-도록2",
  "803": "-은 적이 있다",
  "217": "-게 하다1",
  "9953": "-게 하다2",
  "164": "-는 동안에",
  "156": "-기로 하다",
  "6677": "-어지다2",
  "275": "-어지다1",
  "241": "-는 바람에",
  "245": "-는 탓에",
  "252": "-던",
  "101": "-느라고",
  "165": "-다가1",
  "105": "-다가2",
  "293": "-자",
  "804": "-은 지",
  "121": "-었더니1",
  "122": "-었더니2",
  "123": "-었더니3",
  "173": "-어 있다",
  "225": "-기 위해",
  "238": "-는 대로1",
  "59": "대로1",
  "2582": "-는 대로2",
  "291": "-을 테니1",
  "102500": "-을 테니2",
  "130": "-자마자",
  "147": "-게 되다",
  "286": "-으면 좋겠다",
  "110": "-더라도",
  "88577": "-고자",
  "107": "-더니1",
  "108": "-더니2",
  "109": "-더니3"
};
const readings = {
  "1a": [
    [
      "68",
      "N",
      "one",
      "nominal",
      "report",
      "Menyatakan identitas secara formal",
      "저는 기사입니다.",
      "Saya seorang teknisi.",
      null
    ],
    [
      "68",
      "N",
      "one",
      "nominal",
      "report",
      "Menanyakan identitas secara formal",
      "기사입니까?",
      "Apakah Anda teknisi?",
      null
    ]
  ],
  "1b": [
    [
      "52",
      "N",
      "topic",
      "particle",
      "both",
      "Menentukan topik pembicaraan",
      "저는 한국어를 배워요.",
      "Saya belajar bahasa Korea.",
      [
        "오늘은 쉬세요",
        "오늘은 쉽시다"
      ]
    ],
    [
      "52",
      "N",
      "topic",
      "particle",
      "both",
      "Mengontraskan dua hal",
      "저는 차를 마시고 동생은 물을 마셔요.",
      "Saya minum teh dan adik minum air.",
      [
        "커피는 여기서 드시고 물은 가져가세요",
        "커피는 여기서 마시고 물은 가져갑시다"
      ]
    ],
    [
      "52",
      "N",
      "topic",
      "particle",
      "both",
      "Menekankan atau membatasi hal tertentu",
      "오늘은 꼭 쉬세요.",
      "Khusus hari ini, beristirahatlah.",
      [
        "이번에는 꼭 오세요",
        "이번에는 꼭 갑시다"
      ]
    ]
  ],
  "2a": [
    [
      "68",
      "N",
      "one",
      "nominal",
      "report",
      "Menyebut identitas dalam percakapan sopan",
      "여기는 도서관이에요.",
      "Di sini perpustakaan.",
      null
    ],
    [
      "68",
      "N",
      "one",
      "nominal",
      "report",
      "Menanyakan identitas lewat intonasi",
      "이게 열쇠예요?",
      "Apakah ini kuncinya?",
      null
    ]
  ],
  "2b": [
    [
      "815",
      "N",
      "one",
      "negative",
      "report",
      "Menyangkal identitas atau klasifikasi",
      "저는 학생이 아니었어요.",
      "Dulu saya bukan pelajar.",
      null
    ]
  ],
  "3a": [
    [
      "~64",
      "N",
      "exist",
      "exist",
      "report",
      "Menyatakan keberadaan atau ketiadaan",
      "책상에 지도가 없어요.",
      "Tidak ada peta di meja.",
      null
    ],
    [
      "~64",
      "N",
      "exist",
      "exist",
      "report",
      "Menyatakan kepemilikan",
      "저는 자전거가 있어요.",
      "Saya punya sepeda.",
      null
    ]
  ],
  "3b": [
    [
      "38",
      "N",
      "place",
      "particle",
      "both",
      "Menandai lokasi keberadaan",
      "가방 안에 지갑이 있어요.",
      "Dompet ada di dalam tas.",
      [
        "여기에 계세요",
        "여기에 같이 있읍시다"
      ]
    ],
    [
      "40",
      "N",
      "free",
      "particle",
      "both",
      "Menandai tujuan gerak",
      "내일 학교에 갑시다.",
      "Besok mari pergi ke sekolah.",
      [
        "학교에 가세요",
        "학교에 갑시다"
      ]
    ]
  ],
  "4a": [
    [
      "773,78",
      "VAN",
      "one",
      "single",
      "report",
      "Menyatakan fakta secara sopan",
      "저는 매일 걸어요.",
      "Saya berjalan kaki setiap hari.",
      null
    ],
    [
      "774,78",
      "VAN",
      "one",
      "single",
      "report",
      "Menanyakan fakta atau keadaan",
      "지금 바빠요?",
      "Sedang sibuk?",
      null
    ],
    [
      "775,78",
      "V",
      "listener",
      "now",
      "order",
      "Menyuruh lewat intonasi dan konteks",
      "여기 앉아요.",
      "Silakan duduk di sini.",
      null
    ],
    [
      "776,78",
      "V",
      "us",
      "now",
      "invite",
      "Mengajak melakukan kegiatan bersama",
      "우리 같이 먹어요.",
      "Ayo kita makan bersama.",
      null
    ]
  ],
  "4b": [
    [
      "53",
      "N",
      "object",
      "particle",
      "both",
      "Menandai sasaran langsung tindakan",
      "문을 닫으세요.",
      "Tutuplah pintu.",
      [
        "문을 여세요",
        "문을 엽시다"
      ]
    ],
    [
      "53",
      "N",
      "free",
      "particle",
      "both",
      "Menandai tujuan dengan verba gerak tertentu",
      "주말마다 시장을 가요.",
      "Setiap akhir pekan saya pergi ke pasar. Untuk tujuan biasa, 시장에 가요 juga alami.",
      [
        "내일 학교를 가세요",
        "내일 학교를 갑시다"
      ]
    ]
  ],
  "5a": [
    [
      "39",
      "N",
      "free",
      "particle",
      "both",
      "Menentukan waktu kejadian",
      "세 시에 만납시다.",
      "Mari bertemu pukul tiga.",
      [
        "두 시에 오세요",
        "두 시에 만납시다"
      ]
    ]
  ],
  "5b": [
    [
      "742",
      "VAN",
      "one",
      "past",
      "report",
      "Menempatkan tindakan atau keadaan di masa lalu",
      "어제는 추웠어요.",
      "Kemarin dingin.",
      null
    ],
    [
      "742",
      "V",
      "one",
      "resultPast",
      "report",
      "Menyatakan akibat lampau yang masih terlihat sekarang",
      "아이가 아버지를 닮았어요.",
      "Anak itu mirip ayahnya sekarang meskipun bentuknya memakai -았-.",
      null
    ],
    [
      "742",
      "V",
      "one",
      "resultPast",
      "report",
      "Menyatakan durasi yang masih berlanjut bila konteks mendukung",
      "저는 여기서 벌써 십 년 살았어요.",
      "Saya sudah tinggal di sini sepuluh tahun.",
      null
    ]
  ],
  "6a": [
    [
      "167",
      "VAN",
      "one",
      "single",
      "report",
      "Menyampaikan fakta secara formal",
      "공장에서 일합니다.",
      "Saya bekerja di pabrik.",
      null
    ],
    [
      "166",
      "VAN",
      "one",
      "single",
      "report",
      "Mengajukan pertanyaan formal",
      "어디에서 일하십니까?",
      "Anda bekerja di mana?",
      null
    ]
  ],
  "6b": [
    [
      "47",
      "N",
      "free",
      "particle",
      "both",
      "Menandai tempat aktivitas",
      "식당에서 먹읍시다.",
      "Mari makan di kantin.",
      [
        "밖에서 기다리세요",
        "밖에서 기다립시다"
      ]
    ],
    [
      "48",
      "N",
      "free",
      "particle",
      "both",
      "Menandai titik berangkat",
      "부산에서 출발했어요.",
      "Saya berangkat dari Busan.",
      [
        "서울에서 출발하세요",
        "서울에서 출발합시다"
      ]
    ]
  ],
  "7a": [
    [
      "-",
      "VA",
      "one",
      "change",
      "both",
      "Mengubah ㅂ tak beraturan sebelum akhiran berawal vokal",
      "날씨가 더워서 창문을 열었어요.",
      "Saya membuka jendela karena panas. 덥다 menjadi 더워서, tetapi 입다 tetap 입어요.",
      [
        "어려우면 물어보세요",
        "어려우면 같이 풀어 봅시다"
      ]
    ]
  ],
  "7b": [
    [
      "~818",
      "VA",
      "one",
      "lexical",
      "report",
      "Menyangkal tindakan atau keadaan",
      "오늘은 안 추워요.",
      "Hari ini tidak dingin.",
      null
    ],
    [
      "~818",
      "V",
      "one",
      "lexical",
      "report",
      "Menyatakan pilihan untuk tidak bertindak",
      "오늘은 커피를 안 마실 거예요.",
      "Hari ini saya memilih tidak minum kopi.",
      null
    ]
  ],
  "8a": [
    [
      "743",
      "VAN",
      "honor",
      "single",
      "honor",
      "Menghormati subjek kalimat",
      "선생님께서 오셨어요.",
      "Guru sudah datang.",
      null
    ],
    [
      "743",
      "VAN",
      "honor",
      "single",
      "report",
      "Menghormati orang melalui bagian tubuh atau sesuatu yang melekat padanya",
      "할머니는 눈이 크세요.",
      "Mata nenek besar. Yang dihormati ialah nenek.",
      null
    ]
  ],
  "8b": [
    [
      "748",
      "VAN",
      "either",
      "list",
      "list",
      "Memerinci sifat, tindakan atau fakta",
      "저는 요리하고 동생은 설거지해요.",
      "Saya memasak dan adik mencuci piring. Urutan tidak diwajibkan.",
      null
    ],
    [
      "749",
      "V",
      "sequenceGo",
      "bare",
      "both",
      "Mengurutkan tindakan satu pelaku",
      "손을 씻고 밥을 먹읍시다.",
      "Mari cuci tangan lalu makan.",
      [
        "손을 씻고 오세요",
        "손을 씻고 먹읍시다"
      ]
    ]
  ],
  "9a": [
    [
      "~779",
      "N",
      "listener",
      "now",
      "order",
      "Meminta barang atau pesanan",
      "물 두 잔 주세요.",
      "Tolong beri dua gelas air.",
      null
    ]
  ],
  "9b": [
    [
      "73",
      "N",
      "free",
      "particle",
      "both",
      "Menghubungkan nomina sederajat",
      "사과하고 배를 사세요.",
      "Belilah apel dan pir.",
      [
        "사과하고 배를 사세요",
        "사과하고 배를 삽시다"
      ]
    ],
    [
      "72",
      "N",
      "partner",
      "particle",
      "both",
      "Menunjukkan pendamping",
      "친구하고 왔어요.",
      "Saya datang bersama teman.",
      [
        "친구하고 가세요",
        "친구하고 같이 갑시다"
      ]
    ],
    [
      "72",
      "N",
      "free",
      "particle",
      "report",
      "Menandai pihak pembanding",
      "동생은 저하고 닮았어요.",
      "Adik mirip saya.",
      null
    ]
  ],
  "10a": [
    [
      "158",
      "VAN",
      "other",
      "single",
      "report",
      "Mengungkapkan hal yang baru disadari",
      "벌써 도착했네요!",
      "Wah, ternyata sudah sampai!",
      null
    ],
    [
      "158",
      "VAN",
      "other",
      "guess",
      "report",
      "Memberi reaksi terhadap dugaan dengan -겠네요",
      "정말 맛있겠네요!",
      "Wah, sepertinya enak sekali!",
      null
    ]
  ],
  "10b": [
    [
      "174,779",
      "V",
      "listener",
      "now",
      "order",
      "Meminta orang melakukan sesuatu untuk pihak lain",
      "이름을 써 주세요.",
      "Tolong tuliskan namanya.",
      null
    ],
    [
      "174,779",
      "V",
      "me",
      "now",
      "volunteer",
      "Menawarkan bantuan dengan -아/어 줄까요?",
      "제가 문을 열어 줄까요?",
      "Mau saya bukakan pintu?",
      null
    ]
  ],
  "11a": [
    [
      "172",
      "VA",
      "free",
      "aux",
      "report",
      "Menyatakan kewajiban bertindak",
      "오늘까지 제출해야 돼요.",
      "Harus diserahkan paling lambat hari ini.",
      null
    ],
    [
      "172",
      "VAN",
      "free",
      "aux",
      "report",
      "Menyatakan keadaan yang diperlukan",
      "방이 좀 더 넓어야 돼요.",
      "Kamarnya perlu lebih luas.",
      null
    ],
    [
      "172",
      "V",
      "one",
      "regretNeed",
      "report",
      "Menilai kewajiban lampau yang terlewat",
      "어제 미리 전화했어야 됐어요.",
      "Seharusnya kemarin saya menelepon lebih dulu.",
      null
    ]
  ],
  "11b": [
    [
      "198",
      "V",
      "me",
      "now",
      "report",
      "Menyatakan kesediaan atau janji kepada pendengar",
      "제가 짐을 들게요.",
      "Biar saya yang membawa barangnya.",
      null
    ]
  ],
  "12a": [
    [
      "51",
      "N",
      "free",
      "particle",
      "both",
      "Menyebut alat atau sarana",
      "연필로 쓰세요.",
      "Tulislah dengan pensil.",
      [
        "버스로 가세요",
        "버스로 갑시다"
      ]
    ]
  ],
  "12b": [
    [
      "752",
      "VAN",
      "either",
      "bare",
      "ban",
      "Menjelaskan sebab suatu hasil",
      "비가 와서 길이 막혔어요.",
      "Jalan macet karena hujan.",
      null
    ]
  ],
  "13a": [
    [
      "~198",
      "V",
      "plan",
      "future",
      "report",
      "Menyatakan atau menanyakan rencana",
      "주말에 뭘 할 거예요?",
      "Apa rencanamu untuk akhir pekan?",
      null
    ],
    [
      "~194",
      "VAN",
      "free",
      "guess",
      "report",
      "Memperkirakan keadaan atau peristiwa",
      "지금쯤 도착했을 거예요.",
      "Sekarang mungkin ia sudah tiba.",
      null
    ]
  ],
  "13b": [
    [
      "~817",
      "V",
      "one",
      "lexical",
      "report",
      "Menyatakan kendala atau ketidakmampuan",
      "표가 없어서 못 들어갔어요.",
      "Saya tidak bisa masuk karena tidak punya tiket.",
      null
    ]
  ],
  "14a": [
    [
      "50",
      "N",
      "free",
      "particle",
      "both",
      "Menunjukkan arah atau tujuan",
      "왼쪽으로 도세요.",
      "Beloklah ke kiri.",
      [
        "오른쪽으로 가세요",
        "오른쪽으로 갑시다"
      ]
    ]
  ],
  "14b": [
    [
      "779",
      "V",
      "listener",
      "now",
      "politeOrder",
      "Mengarahkan tindakan pendengar dengan sopan",
      "창문을 여세요.",
      "Bukalah jendela.",
      null
    ],
    [
      "777",
      "VAN",
      "honor",
      "honorific",
      "report",
      "Memberi keterangan tentang orang yang dihormati",
      "할머니는 서울에 사세요.",
      "Nenek tinggal di Seoul.",
      null
    ],
    [
      "778",
      "VAN",
      "honor",
      "honorific",
      "report",
      "Bertanya dengan menghormati subjek",
      "어디에 사세요?",
      "Anda tinggal di mana?",
      null
    ]
  ],
  "15a": [
    [
      "792",
      "V",
      "one",
      "aux",
      "wear",
      "Menyatakan hasil yang masih bertahan setelah mengenakan sesuatu",
      "동생은 안경을 쓰고 있어요.",
      "Adik sedang memakai kacamata.",
      null
    ]
  ],
  "15b": [
    [
      "189",
      "A",
      "mod",
      "adj",
      "both",
      "Menerangkan sifat nomina pada waktu acuan",
      "작은 상자를 가져오세요.",
      "Bawalah kotak kecil.",
      [
        "작은 컵을 쓰세요",
        "작은 컵을 씁시다"
      ]
    ]
  ],
  "16a": [
    [
      "790",
      "V",
      "me",
      "aux",
      "report",
      "Mengutarakan keinginan sendiri",
      "저는 집에 가고 싶어요.",
      "Saya ingin pulang.",
      null
    ],
    [
      "790",
      "V",
      "listener",
      "aux",
      "report",
      "Menanyakan keinginan pendengar",
      "뭘 먹고 싶어요?",
      "Kamu ingin makan apa?",
      null
    ],
    [
      "223",
      "V",
      "other",
      "aux",
      "report",
      "Melaporkan keinginan pihak lain dengan -고 싶어 하다",
      "동생은 한국에 가고 싶어 해요.",
      "Adik ingin pergi ke Korea.",
      null
    ]
  ],
  "16b": [
    [
      "760",
      "VAN",
      "either",
      "marked",
      "both",
      "Menunjukkan pertentangan",
      "비가 오지만 같이 갑시다.",
      "Walaupun hujan, mari pergi bersama.",
      [
        "멀지만 꼭 오세요",
        "멀지만 같이 갑시다"
      ]
    ]
  ],
  "17a": [
    [
      "201",
      "VA",
      "either",
      "when",
      "both",
      "Menentukan saat terjadinya peristiwa",
      "도착했을 때 전화했어요.",
      "Saat sudah tiba, saya menelepon.",
      [
        "역에 도착할 때 전화하세요",
        "역에 도착할 때 서로 연락합시다"
      ]
    ],
    [
      "201",
      "VA",
      "either",
      "when",
      "both",
      "Menandai rentang waktu",
      "공부할 때 음악을 들어요.",
      "Saya mendengarkan musik saat belajar.",
      [
        "일할 때 조심하세요",
        "일할 때 조심합시다"
      ]
    ]
  ],
  "17b": [
    [
      "757",
      "V",
      "one",
      "aux",
      "report",
      "Menyatakan niat yang belum tentu terlaksana",
      "일찍 자려고 했어요.",
      "Tadinya saya berniat tidur lebih awal.",
      null
    ],
    [
      "757",
      "V",
      "free",
      "about",
      "report",
      "Menandai peristiwa yang tampak segera terjadi",
      "비가 오려고 해요.",
      "Sepertinya hujan akan segera turun.",
      null
    ]
  ],
  "18a": [
    [
      "160",
      "V",
      "mod",
      "ongoing",
      "both",
      "Menjadikan kegiatan sebagai subjek atau objek",
      "걷는 것이 좋아요.",
      "Berjalan kaki itu baik.",
      [
        "걷는 것을 습관으로 만드세요",
        "걷는 것을 습관으로 만듭시다"
      ]
    ]
  ],
  "18b": [
    [
      "782",
      "V",
      "me",
      "now",
      "volunteer",
      "Menawarkan diri",
      "제가 도와드릴까요?",
      "Boleh saya bantu?",
      null
    ],
    [
      "782",
      "V",
      "us",
      "now",
      "invite",
      "Mengajak bersama",
      "같이 갈까요?",
      "Mau pergi bersama?",
      null
    ],
    [
      "783",
      "VAN",
      "free",
      "guess",
      "report",
      "Menanyakan perkiraan",
      "벌써 끝났을까요?",
      "Kira-kira sudah selesai?",
      null
    ]
  ],
  "19a": [
    [
      "170",
      "V",
      "one",
      "aux",
      "both",
      "Mencoba tindakan",
      "이 신발을 신어 보세요.",
      "Cobalah sepatu ini.",
      [
        "이걸 먹어 보세요",
        "이걸 먹어 봅시다"
      ]
    ]
  ],
  "19b": [
    [
      "753",
      "V",
      "same",
      "bare",
      "both",
      "Mengurutkan tindakan yang berkaitan erat",
      "사과를 깎아서 나눠 먹읍시다.",
      "Mari kupas apel lalu makan bersama.",
      [
        "이 길을 건너서 왼쪽으로 가세요",
        "빵을 잘라서 나눠 먹읍시다"
      ]
    ]
  ],
  "20a": [
    [
      "791",
      "V",
      "one",
      "aux",
      "keep",
      "Menunjukkan kegiatan sedang berlangsung",
      "전화가 왔을 때 일하고 있었어요.",
      "Saya sedang bekerja ketika telepon masuk.",
      null
    ]
  ],
  "20b": [
    [
      "784",
      "V",
      "me",
      "now",
      "report",
      "Mengutarakan pilihan pribadi secara informal",
      "저는 물을 마실래요.",
      "Saya pilih minum air.",
      null
    ],
    [
      "785",
      "V",
      "listener",
      "now",
      "question",
      "Menanyakan kesediaan lawan bicara",
      "같이 걸을래요?",
      "Mau berjalan bersama?",
      null
    ]
  ],
  "21a": [
    [
      "758",
      "VAN",
      "either",
      "broad",
      "both",
      "Menetapkan syarat atau pengandaian",
      "비가 오면 안에서 기다리세요.",
      "Kalau hujan, tunggulah di dalam.",
      [
        "비가 오면 기다리세요",
        "비가 오면 기다립시다"
      ]
    ]
  ],
  "21b": [
    [
      "816",
      "V",
      "listener",
      "now",
      "order",
      "Melarang tindakan secara sopan",
      "여기서 뛰지 마세요.",
      "Jangan berlari di sini.",
      null
    ],
    [
      "816",
      "V",
      "us",
      "now",
      "invite",
      "Membandingkan larangan dengan ajakan negatif -지 맙시다",
      "여기서는 뛰지 맙시다.",
      "Mari kita tidak berlari di sini.",
      null
    ]
  ],
  "22a": [
    [
      "754",
      "VAN",
      "either",
      "marked",
      "both",
      "Memberi alasan untuk tindakan, perintah atau ajakan",
      "길이 미끄러우니까 천천히 걸읍시다.",
      "Karena jalannya licin, mari berjalan pelan.",
      [
        "늦었으니까 서두르세요",
        "늦었으니까 서두릅시다"
      ]
    ],
    [
      "755",
      "V",
      "discovery",
      "found",
      "found",
      "Menemukan fakta sesudah melakukan sesuatu",
      "문을 여니까 고양이가 있었어요.",
      "Begitu saya membuka pintu, ternyata ada kucing.",
      null
    ]
  ],
  "22b": [
    [
      "805",
      "V",
      "either",
      "complete",
      "both",
      "Menempatkan B sesudah selesainya A",
      "일이 끝난 후에 만납시다.",
      "Mari bertemu setelah pekerjaan selesai.",
      [
        "일이 끝난 후에 오세요",
        "일이 끝난 후에 만납시다"
      ]
    ],
    [
      "805",
      "N",
      "free",
      "particle",
      "both",
      "Menandai selang waktu setelah titik acuan",
      "한 시간 후에 오세요.",
      "Datanglah satu jam lagi.",
      [
        "한 시간 후에 오세요",
        "한 시간 후에 만납시다"
      ]
    ]
  ],
  "23a": [
    [
      "750",
      "VAN",
      "either",
      "broad",
      "both",
      "Memberi latar untuk pertanyaan atau tindakan berikutnya",
      "길을 잃었는데 좀 도와주세요.",
      "Saya tersesat, tolong bantu saya.",
      [
        "길이 좁은데 조심하세요",
        "날씨가 좋은데 산책합시다"
      ]
    ]
  ],
  "23b": [
    [
      "788",
      "VAN",
      "free",
      "single",
      "report",
      "Meminta konfirmasi atas informasi yang diduga sudah diketahui",
      "내일 쉬지요?",
      "Besok libur, kan?",
      null
    ]
  ],
  "24a": [
    [
      "757",
      "V",
      "same",
      "purpose",
      "purpose",
      "Menjelaskan tujuan pelaku melakukan B",
      "한국어를 배우려고 학원에 다녀요.",
      "Saya ikut kursus untuk belajar bahasa Korea.",
      null
    ]
  ],
  "24b": [
    [
      "~172,169",
      "VA",
      "free",
      "aux",
      "report",
      "Menyatakan syarat yang sudah cukup",
      "여기에 서명하면 돼요.",
      "Cukup tanda tangan di sini.",
      null
    ]
  ],
  "25a": [
    [
      "756",
      "V",
      "same",
      "motion",
      "both",
      "Menyebut tujuan perpindahan pelaku",
      "점심을 먹으러 갑시다.",
      "Mari pergi makan siang.",
      [
        "밥 먹으러 가세요",
        "밥 먹으러 갑시다"
      ]
    ]
  ],
  "25b": [
    [
      "155",
      "VAN",
      "either",
      "pastCause",
      "because",
      "Menjelaskan sebab atau alasan secara eksplisit",
      "비가 왔기 때문에 경기가 취소됐어요.",
      "Pertandingan dibatalkan karena hujan.",
      null
    ],
    [
      "155",
      "N",
      "causeNoun",
      "nouncause",
      "causeNoun",
      "Menyebut penyebab berupa nomina",
      "폭설 때문에 길이 막혔어요.",
      "Jalan macet karena salju lebat.",
      null
    ],
    [
      "155",
      "VAN",
      "either",
      "endReason",
      "report",
      "Menempatkan alasan di akhir dengan -기 때문이다",
      "제가 늦은 건 길이 막혔기 때문이에요.",
      "Saya terlambat karena jalan macet.",
      null
    ]
  ],
  "26a": [
    [
      "169",
      "V",
      "free",
      "aux",
      "report",
      "Meminta atau memberikan izin tindakan",
      "들어가도 돼요?",
      "Bolehkah saya masuk?",
      null
    ],
    [
      "169",
      "AN",
      "free",
      "aux",
      "report",
      "Menerima suatu kondisi",
      "방은 좀 작아도 돼요.",
      "Kamarnya agak kecil pun tidak apa-apa.",
      null
    ]
  ],
  "26b": [
    [
      "751",
      "VAN",
      "either",
      "broad",
      "contrast",
      "Mengontraskan dua keadaan",
      "어제는 추웠는데 오늘은 따뜻해요.",
      "Kemarin dingin, tetapi hari ini hangat.",
      null
    ]
  ],
  "27a": [
    [
      "159",
      "V",
      "mod",
      "ongoing",
      "both",
      "Menerangkan tindakan yang berlangsung pada waktu acuan",
      "지금 일하는 사람이 제 동생이에요.",
      "Orang yang sedang bekerja itu adik saya.",
      [
        "지금 오는 버스를 타세요",
        "지금 오는 버스를 탑시다"
      ]
    ],
    [
      "159",
      "V",
      "mod",
      "ongoing",
      "both",
      "Menerangkan kebiasaan atau fakta umum",
      "매일 타는 버스가 늦었어요.",
      "Bus yang biasa saya naiki setiap hari terlambat.",
      [
        "늘 먹는 음식을 드세요",
        "늘 먹는 음식을 먹읍시다"
      ]
    ]
  ],
  "27b": [
    [
      "797",
      "V",
      "one",
      "experience",
      "report",
      "Menyatakan pengalaman mencoba sesuatu",
      "한복을 입어 봤어요.",
      "Saya pernah mencoba memakai hanbok.",
      null
    ]
  ],
  "28a": [
    [
      "220",
      "V",
      "sequence",
      "bare",
      "both",
      "Menegaskan tindakan A sudah tuntas sebelum B",
      "청소를 끝내고 나서 쉽시다.",
      "Mari beristirahat setelah selesai bersih-bersih.",
      [
        "점검하고 나서 출발하세요",
        "점검하고 나서 출발합시다"
      ]
    ]
  ],
  "28b": [
    [
      "244",
      "V",
      "one",
      "skill",
      "report",
      "Mengetahui atau tidak mengetahui cara melakukan tindakan",
      "저는 운전할 줄 몰라요.",
      "Saya tidak tahu cara menyetir.",
      null
    ]
  ],
  "29a": [
    [
      "810",
      "V",
      "one",
      "skill",
      "report",
      "Menyatakan kemampuan yang dimiliki",
      "저는 수영할 수 있어요.",
      "Saya bisa berenang.",
      null
    ],
    [
      "811",
      "VAN",
      "free",
      "possibility",
      "report",
      "Menyatakan kemungkinan berdasarkan keadaan",
      "이미 출발했을 수도 있어요.",
      "Bisa jadi dia sudah berangkat.",
      null
    ]
  ],
  "29b": [
    [
      "285",
      "VAN",
      "free",
      "aux",
      "prohibit",
      "Melarang tindakan atau menolak kondisi",
      "글씨가 너무 작으면 안 돼요.",
      "Tulisannya tidak boleh terlalu kecil.",
      null
    ],
    [
      "3401",
      "V",
      "free",
      "now",
      "permission",
      "Meminta izin lewat pertanyaan negatif",
      "여기 앉으면 안 돼요?",
      "Apa saya tidak boleh duduk di sini? Nada menentukan apakah ini permohonan izin.",
      null
    ]
  ],
  "30a": [
    [
      "806",
      "VAN",
      "mod",
      "relative",
      "report",
      "Menyampaikan dugaan tentang keadaan atau peristiwa",
      "아기가 자는 것 같아요.",
      "Sepertinya bayi sedang tidur.",
      null
    ],
    [
      "~806",
      "VAN",
      "mod",
      "relative",
      "report",
      "Memperhalus penilaian pribadi",
      "이 방법이 더 좋은 것 같아요.",
      "Menurut saya cara ini lebih baik.",
      null
    ],
    [
      "806",
      "VAN",
      "mod",
      "projected",
      "report",
      "Menduga kejadian mendatang dengan -(으)ㄹ 것 같다",
      "내일 비가 올 것 같아요.",
      "Sepertinya besok akan hujan.",
      null
    ]
  ],
  "30b": [
    [
      "~154",
      "V",
      "mod",
      "aux",
      "report",
      "Menilai tingkat kesulitan suatu tindakan",
      "이 기계는 사용하기 쉬워요.",
      "Mesin ini mudah digunakan.",
      null
    ],
    [
      "~154",
      "V",
      "mod",
      "aux",
      "report",
      "Menyatakan risiko mudah mengalami sesuatu",
      "여기서는 길을 잃기 쉬워요.",
      "Di sini orang mudah tersesat.",
      null
    ]
  ],
  "31a": [
    [
      "-",
      "A",
      "free",
      "aux",
      "report",
      "Menilai keadaan dari kesan yang terlihat",
      "오늘은 피곤해 보여요.",
      "Hari ini kamu terlihat lelah.",
      null
    ]
  ],
  "31b": [
    [
      "747",
      "A",
      "free",
      "bare",
      "both",
      "Menentukan cara atau derajat tindakan",
      "이름을 크게 쓰세요.",
      "Tulislah nama dengan huruf besar.",
      [
        "크게 쓰세요",
        "크게 씁시다"
      ]
    ],
    [
      "746",
      "VA",
      "either",
      "bare",
      "both",
      "Menyebut tujuan yang diupayakan",
      "모두 들을 수 있게 크게 말해 주세요.",
      "Tolong bicara keras supaya semua bisa mendengar.",
      [
        "다 보이게 쓰세요",
        "다 보이게 씁시다"
      ]
    ]
  ],
  "32a": [
    [
      "294",
      "VAN",
      "free",
      "reasonEnd",
      "report",
      "Mengingatkan fakta yang dianggap sudah diketahui",
      "어제 같이 봤잖아요.",
      "Kan kemarin kita melihatnya bersama.",
      null
    ],
    [
      "294",
      "VAN",
      "listener",
      "reasonEnd",
      "report",
      "Meminta persetujuan dengan intonasi naik",
      "이쪽이 더 편하잖아요?",
      "Bukankah yang ini lebih nyaman?",
      null
    ]
  ],
  "32b": [
    [
      "263",
      "V",
      "one",
      "aux",
      "both",
      "Melakukan tindakan dan mempertahankan hasilnya",
      "창문을 열어 놓으세요.",
      "Bukalah jendela dan biarkan terbuka.",
      [
        "문을 열어 놓으세요",
        "문을 열어 놓읍시다"
      ]
    ],
    [
      "263",
      "V",
      "one",
      "aux",
      "both",
      "Menyiapkan hasil untuk dipakai kemudian",
      "내일 쓸 자료를 복사해 놓았어요.",
      "Saya sudah menggandakan bahan untuk besok.",
      [
        "미리 준비해 놓으세요",
        "미리 준비해 놓읍시다"
      ]
    ]
  ],
  "33a": [
    [
      "-",
      "VA",
      "one",
      "relative",
      "report",
      "Menilai kecenderungan atau kebiasaan",
      "저는 일찍 자는 편이에요.",
      "Saya cenderung tidur lebih awal.",
      null
    ],
    [
      "-",
      "VA",
      "one",
      "relative",
      "report",
      "Menempatkan sifat pada skala perbandingan",
      "이 방은 넓은 편이에요.",
      "Kamar ini tergolong luas.",
      null
    ]
  ],
  "33b": [
    [
      "216",
      "VAN",
      "free",
      "reasonFinal",
      "report",
      "Memberi alasan atau latar yang mungkin belum diketahui pendengar",
      "지금 가야 해요. 약속이 있거든요.",
      "Saya harus pergi sekarang karena ada janji.",
      null
    ],
    [
      "96",
      "VAN",
      "either",
      "conditional",
      "both",
      "Membandingkan dengan penghubung syarat -거든 tanpa 요",
      "도착하거든 전화하세요.",
      "Kalau sudah tiba, teleponlah.",
      [
        "도착하거든 연락하세요",
        "시간이 나거든 만납시다"
      ]
    ]
  ],
  "34a": [
    [
      "254",
      "VAN",
      "observer",
      "memory",
      "report",
      "Menyampaikan pengamatan pribadi sambil menunggu tanggapan",
      "제가 가 보니 문이 닫혀 있던데요.",
      "Waktu saya ke sana, ternyata pintunya tertutup.",
      null
    ]
  ],
  "34b": [
    [
      "-",
      "VAN",
      "quote",
      "quoted",
      "report",
      "Melaporkan pernyataan secara tidak langsung",
      "민수 씨가 내일 쉰다고 했어요.",
      "Minsu bilang besok ia libur.",
      null
    ]
  ],
  "35a": [
    [
      "206",
      "V",
      "us",
      "now",
      "invite",
      "Mengajak secara formal untuk melakukan sesuatu bersama",
      "다 같이 출발합시다.",
      "Mari berangkat bersama.",
      null
    ]
  ],
  "35b": [
    [
      "194",
      "VAN",
      "mod",
      "prospective",
      "both",
      "Menerangkan nomina dengan rencana atau perkiraan",
      "내일 쓸 공구를 준비하세요.",
      "Siapkan alat yang akan dipakai besok.",
      [
        "내일 쓸 도구를 챙기세요",
        "내일 쓸 도구를 챙깁시다"
      ]
    ]
  ],
  "36a": [
    [
      "188",
      "V",
      "mod",
      "complete",
      "both",
      "Menerangkan tindakan yang sudah terjadi",
      "어제 만든 빵을 먹었어요.",
      "Saya makan roti yang dibuat kemarin.",
      [
        "어제 산 책을 읽으세요",
        "어제 산 책을 읽읍시다"
      ]
    ],
    [
      "188",
      "V",
      "mod",
      "complete",
      "both",
      "Menerangkan keadaan hasil yang masih tampak",
      "안경을 쓴 사람이 제 형이에요.",
      "Orang yang memakai kacamata itu kakak laki-laki saya.",
      [
        "안경을 쓴 분께 물어보세요",
        "안경을 쓴 분께 물어봅시다"
      ]
    ]
  ],
  "36b": [
    [
      "740",
      "V",
      "me",
      "will",
      "report",
      "Menyatakan tekad atau kesediaan",
      "제가 먼저 하겠습니다.",
      "Saya akan mengerjakannya dulu.",
      null
    ],
    [
      "741",
      "VA",
      "other",
      "guess",
      "report",
      "Menduga keadaan termasuk pengalaman lampau",
      "어제 많이 힘들었겠어요.",
      "Kemarin pasti terasa berat sekali.",
      null
    ],
    [
      "~743",
      "V",
      "listener",
      "will",
      "offer",
      "Meminta kesediaan secara sopan dalam bentuk tanya",
      "문을 닫아 주시겠어요?",
      "Bersediakah Anda menutup pintu?",
      null
    ],
    [
      "740",
      "V",
      "me",
      "will",
      "report",
      "Memperhalus tuturan dalam ungkapan tetap",
      "잘 부탁드리겠습니다.",
      "Mohon bantuan dan kerja samanya.",
      null
    ]
  ],
  "37a": [
    [
      "117",
      "VAN",
      "either",
      "broad",
      "both",
      "Menunjukkan hasil yang tetap berlaku meski A terjadi",
      "비가 와도 꼭 오세요.",
      "Walaupun hujan, pastikan datang.",
      [
        "늦어도 오세요",
        "늦어도 갑시다"
      ]
    ]
  ],
  "37b": [
    [
      "-",
      "V",
      "quote",
      "requestquote",
      "quotedInvite",
      "Melaporkan ajakan",
      "친구가 같이 걷자고 했어요.",
      "Teman saya mengajak jalan bersama.",
      null
    ]
  ],
  "38a": [
    [
      "759",
      "V",
      "same",
      "bare",
      "both",
      "Menggabungkan dua tindakan serentak",
      "걸으면서 전화하지 마세요.",
      "Jangan menelepon sambil berjalan.",
      [
        "수업을 들으면서 휴대전화를 사용하지 마세요",
        "함께 걸으면서 이야기합시다"
      ]
    ],
    [
      "759",
      "AN",
      "same",
      "bare",
      "report",
      "Menyandingkan sifat pada subjek yang sama",
      "이 가방은 가벼우면서 튼튼해요.",
      "Tas ini ringan sekaligus kuat.",
      null
    ],
    [
      "~759",
      "V",
      "same",
      "bare",
      "report",
      "Menyoroti pertentangan perilaku",
      "알면서 왜 물어요?",
      "Kalau sudah tahu, kenapa masih bertanya?",
      null
    ]
  ],
  "38b": [
    [
      "~791",
      "V",
      "one",
      "ongoingAux",
      "report",
      "Menunjukkan proses tepat pada saat acuan",
      "지금 회의하는 중이에요.",
      "Sekarang saya sedang rapat.",
      null
    ],
    [
      "-",
      "N",
      "one",
      "nominal",
      "report",
      "Menyebut status kegiatan dengan N 중이다",
      "지금 수업 중이에요.",
      "Sekarang sedang ada kelas.",
      null
    ]
  ],
  "39a": [
    [
      "-",
      "V",
      "quote",
      "requestquote",
      "quotedOrder",
      "Menyampaikan perintah yang diterima",
      "팀장님이 문을 닫으라고 했어요.",
      "Ketua tim menyuruh menutup pintu.",
      null
    ],
    [
      "816",
      "V",
      "quote",
      "requestquote",
      "quotedOrder",
      "Menyampaikan larangan dengan -지 말라고 하다",
      "선생님이 뛰지 말라고 했어요.",
      "Guru melarang kami berlari.",
      null
    ]
  ],
  "39b": [
    [
      "157",
      "V",
      "either",
      "bare",
      "both",
      "Menempatkan B sebelum tindakan A",
      "버스가 출발하기 전에 표를 사세요.",
      "Belilah tiket sebelum bus berangkat.",
      [
        "출발하기 전에 확인하세요",
        "출발하기 전에 확인합시다"
      ]
    ],
    [
      "157",
      "N",
      "free",
      "particle",
      "both",
      "Menentukan waktu sebelum peristiwa atau selang yang lalu",
      "두 시간 전에 도착했어요.",
      "Saya tiba dua jam lalu.",
      [
        "식사 전에 손을 씻으세요",
        "식사 전에 손을 씻읍시다"
      ]
    ]
  ],
  "40a": [
    [
      "239",
      "V",
      "replaceAction",
      "replaceAction",
      "both",
      "Mengganti tindakan A dengan B",
      "버스를 타는 대신에 걸어갑시다.",
      "Mari berjalan kaki sebagai ganti naik bus.",
      [
        "택시를 타는 대신에 걸으세요",
        "택시를 타는 대신에 걸읍시다"
      ]
    ],
    [
      "4220",
      "VA",
      "either",
      "exchange",
      "both",
      "Menunjukkan kompensasi atau sisi penyeimbang",
      "이 방은 좁은 대신에 월세가 싸요.",
      "Kamar ini sempit, tetapi sebagai gantinya sewanya murah.",
      [
        "오늘 쉬는 대신에 내일 일하세요",
        "오늘 쉬는 대신에 내일 일합시다"
      ]
    ],
    [
      "239",
      "N",
      "free",
      "particle",
      "both",
      "Mengganti benda atau orang dengan N 대신에",
      "커피 대신에 차를 마셨어요.",
      "Saya minum teh sebagai pengganti kopi.",
      [
        "커피 대신에 차를 드세요",
        "커피 대신에 차를 마십시다"
      ]
    ]
  ],
  "40b": [
    [
      "226",
      "infer",
      "other",
      "infer",
      "report",
      "Menyimpulkan dari petunjuk yang tersedia",
      "불이 꺼진 걸 보니 다들 퇴근했나 봐요.",
      "Melihat lampunya mati, sepertinya semua sudah pulang.",
      null
    ]
  ],
  "41a": [
    [
      "744",
      "VAN",
      "either",
      "choice",
      "both",
      "Memilih satu dari beberapa alternatif",
      "버스를 타거나 걸어가세요.",
      "Naiklah bus atau berjalan kaki.",
      [
        "걷거나 뛰세요",
        "걷거나 뜁시다"
      ]
    ],
    [
      "745",
      "VAN",
      "either",
      "bare",
      "both",
      "Menyatakan hasil tetap sama apa pun pilihannya",
      "비가 오거나 눈이 오거나 경기는 계속돼요.",
      "Hujan atau salju, pertandingan tetap berjalan.",
      [
        "비가 오거나 눈이 오거나 꼭 오세요",
        "비가 오거나 눈이 오거나 꼭 만납시다"
      ]
    ]
  ],
  "41b": [
    [
      "118",
      "VAN",
      "either",
      "necessary",
      "ban",
      "Menandai syarat yang wajib dipenuhi",
      "표가 있어야 들어갈 수 있어요.",
      "Harus punya tiket agar bisa masuk.",
      null
    ],
    [
      "119",
      "VAN",
      "either",
      "bare",
      "ban",
      "Menunjukkan usaha yang tidak akan mengubah hasil",
      "지금 출발해 봐야 늦을 거예요.",
      "Sekalipun berangkat sekarang, tetap akan terlambat.",
      null
    ]
  ],
  "42a": [
    [
      "814",
      "VAN",
      "either",
      "worry",
      "report",
      "Mengkhawatirkan kemungkinan lalu mengambil langkah pencegahan",
      "늦을까 봐 택시를 탔어요.",
      "Saya naik taksi karena khawatir terlambat.",
      null
    ],
    [
      "813",
      "V",
      "me",
      "tentative",
      "tentativeEnd",
      "Menyampaikan niat sementara di akhir kalimat dengan -을까 봐요",
      "주말에는 집에서 쉴까 봐요.",
      "Saya sedang berpikir untuk beristirahat di rumah akhir pekan ini.",
      null
    ]
  ],
  "42b": [
    [
      "-",
      "VAN",
      "quote",
      "quoted",
      "report",
      "Melaporkan pertanyaan",
      "친구가 언제 떠나느냐고 물었어요.",
      "Teman bertanya kapan saya berangkat.",
      null
    ]
  ],
  "43a": [
    [
      "292",
      "VAN",
      "either",
      "worry",
      "both",
      "Menjadikan perkiraan sebagai latar untuk tanggapan",
      "밖이 추울 텐데 겉옷을 챙기세요.",
      "Di luar mungkin dingin, bawalah jaket.",
      [
        "추울 텐데 따뜻하게 입으세요",
        "추울 텐데 안에서 만납시다"
      ]
    ]
  ],
  "43b": [
    [
      "289",
      "VAN",
      "third",
      "guess",
      "report",
      "Menyampaikan perkiraan yang mengoreksi dugaan lawan bicara",
      "지금쯤 가게가 닫혔을걸요.",
      "Sekarang tokonya mungkin sudah tutup.",
      null
    ],
    [
      "289",
      "V",
      "me",
      "regretPlain",
      "report",
      "Membedakan penyesalan -을걸 dari dugaan -을걸요",
      "좀 더 일찍 출발할걸.",
      "Andai saja saya berangkat lebih awal.",
      null
    ]
  ],
  "44a": [
    [
      "271",
      "V",
      "me",
      "will",
      "report",
      "Memutuskan tindakan yang perlu dilakukan sendiri",
      "제가 다시 확인해야겠어요.",
      "Saya harus memeriksanya lagi.",
      null
    ],
    [
      "5858",
      "VA",
      "free",
      "need",
      "report",
      "Menilai keadaan yang diperlukan",
      "상자가 더 커야겠어요.",
      "Sepertinya kotaknya perlu lebih besar.",
      null
    ]
  ],
  "44b": [
    [
      "112",
      "Vplus",
      "either",
      "bare",
      "both",
      "Menyatakan tujuan yang hendak dicapai",
      "뒤에서도 보이도록 크게 쓰세요.",
      "Tulislah besar supaya terlihat juga dari belakang.",
      [
        "잘 들리도록 크게 말하세요",
        "잘 들리도록 크게 말합시다"
      ]
    ],
    [
      "113",
      "Vplus",
      "either",
      "bare",
      "both",
      "Menunjukkan batas waktu atau tingkat",
      "목이 아프도록 노래했어요.",
      "Saya bernyanyi sampai tenggorokan sakit.",
      [
        "배가 부르도록 드세요",
        "목이 쉬도록 응원합시다"
      ]
    ],
    [
      "112",
      "V",
      "listener",
      "finalDorok",
      "finalDorok",
      "Memberi instruksi tegas dengan -도록 di akhir kalimat",
      "조용히 자습하도록.",
      "Belajarlah sendiri dengan tenang. Ragam instruksi tegas di kelas.",
      null
    ]
  ],
  "45a": [
    [
      "~813",
      "V",
      "me",
      "aux",
      "report",
      "Menyampaikan rencana yang masih dipertimbangkan",
      "내일은 쉴까 해요.",
      "Saya sedang mempertimbangkan untuk beristirahat besok.",
      null
    ]
  ],
  "45b": [
    [
      "816",
      "V",
      "same",
      "bare",
      "both",
      "Meminta mengganti tindakan A dengan B",
      "걸어가지 말고 버스를 탑시다.",
      "Jangan jalan kaki, mari naik bus.",
      [
        "걷지 말고 버스를 타세요",
        "걷지 말고 버스를 탑시다"
      ]
    ]
  ],
  "46a": [
    [
      "803",
      "V",
      "one",
      "completedAux",
      "report",
      "Menyatakan pernah atau belum pernah mengalami sesuatu",
      "한국에서 일한 적이 없어요.",
      "Saya belum pernah bekerja di Korea.",
      null
    ]
  ],
  "46b": [
    [
      "217",
      "V",
      "cause",
      "aux",
      "both",
      "Menyuruh seseorang melakukan sesuatu",
      "팀장이 직원에게 보고서를 쓰게 했어요.",
      "Ketua tim menyuruh pegawai menulis laporan.",
      [
        "학생들이 직접 쓰게 하세요",
        "학생들이 직접 쓰게 합시다"
      ]
    ],
    [
      "217",
      "V",
      "cause",
      "aux",
      "both",
      "Memberi izin atau kesempatan",
      "부모님은 제가 혼자 여행하게 해 주셨어요.",
      "Orang tua mengizinkan saya bepergian sendiri.",
      [
        "아이들이 좀 쉬게 해 주세요",
        "아이들이 좀 쉬게 해 줍시다"
      ]
    ],
    [
      "9953",
      "A",
      "cause",
      "aux",
      "both",
      "Membuat suatu keadaan terwujud",
      "그 소식이 저를 행복하게 했어요.",
      "Kabar itu membuat saya bahagia.",
      [
        "방을 따뜻하게 하세요",
        "방을 따뜻하게 합시다"
      ]
    ]
  ],
  "47a": [
    [
      "164",
      "duration",
      "either",
      "ongoing",
      "both",
      "Menyatakan rentang berlangsungnya kegiatan",
      "제가 요리하는 동안 동생은 청소했어요.",
      "Selama saya memasak, adik bersih-bersih.",
      [
        "영화를 보는 동안에는 전화기를 꺼 주세요",
        "기다리는 동안 차를 마십시다"
      ]
    ],
    [
      "164",
      "N",
      "free",
      "particle",
      "both",
      "Menyebut durasi dengan N 동안",
      "두 시간 동안 기다렸어요.",
      "Saya menunggu selama dua jam.",
      [
        "십 분 동안 쉬세요",
        "십 분 동안 쉽시다"
      ]
    ]
  ],
  "47b": [
    [
      "156",
      "V",
      "one",
      "aux",
      "report",
      "Menyatakan keputusan pribadi",
      "매일 운동하기로 했어요.",
      "Saya memutuskan berolahraga setiap hari.",
      null
    ],
    [
      "156",
      "V",
      "shared",
      "aux",
      "agreed",
      "Menetapkan kesepakatan bersama",
      "우리는 금요일에 만나기로 했어요.",
      "Kami sepakat bertemu hari Jumat.",
      null
    ],
    [
      "156",
      "V",
      "us",
      "proposePlan",
      "invite",
      "Mengusulkan kesepakatan dengan -기로 하자",
      "내일부터는 일찍 일어나기로 하자.",
      "Mari kita sepakat untuk bangun pagi mulai besok.",
      null
    ]
  ],
  "48a": [
    [
      "6677",
      "A",
      "free",
      "aux",
      "report",
      "Menyatakan perubahan sifat",
      "날씨가 따뜻해졌어요.",
      "Cuaca menjadi hangat.",
      null
    ],
    [
      "275",
      "V",
      "free",
      "aux",
      "report",
      "Menunjukkan kejadian yang berlangsung di luar kendali atau bersifat pasif",
      "여기에 새 학교가 지어졌어요.",
      "Sebuah sekolah baru dibangun di sini.",
      null
    ]
  ],
  "48b": [
    [
      "~241,245",
      "VAN",
      "either",
      "benefit",
      "resultOnly",
      "Mengaitkan hasil baik dengan bantuan atau keadaan yang menguntungkan",
      "동료가 도와준 덕분에 제시간에 끝냈어요.",
      "Berkat bantuan rekan, saya selesai tepat waktu.",
      null
    ]
  ],
  "49a": [
    [
      "252",
      "V",
      "mod",
      "memoryMod",
      "both",
      "Mengenang kegiatan yang belum tuntas",
      "어제 읽던 책을 마저 읽었어요.",
      "Saya menuntaskan buku yang kemarin belum selesai saya baca.",
      [
        "읽던 책을 가져오세요",
        "읽던 책을 마저 읽읍시다"
      ]
    ],
    [
      "252",
      "VAN",
      "mod",
      "memoryMod",
      "both",
      "Mengenang kebiasaan atau keadaan lama",
      "여기는 제가 자주 오던 카페예요.",
      "Ini kafe yang dulu sering saya kunjungi.",
      [
        "자주 가던 곳으로 가세요",
        "자주 가던 곳으로 갑시다"
      ]
    ]
  ],
  "49b": [
    [
      "101",
      "V",
      "busy",
      "busy",
      "ban",
      "Menjelaskan kegiatan yang menyita waktu sehingga kegiatan lain terhambat",
      "숙제를 하느라고 전화를 못 받았어요.",
      "Karena sibuk mengerjakan PR, saya tidak sempat mengangkat telepon.",
      null
    ],
    [
      "101",
      "V",
      "busy",
      "busy",
      "ban",
      "Mengakui usaha atau kelelahan akibat suatu kegiatan",
      "먼 길 오시느라고 고생하셨어요.",
      "Anda sudah bersusah payah menempuh perjalanan jauh.",
      null
    ],
    [
      "101",
      "V",
      "busy",
      "busyGoal",
      "busyGoal",
      "Menyebut tujuan yang mendorong tindakan B",
      "회사에 출근하느라 아침 일찍 일어났어요.",
      "Saya bangun pagi-pagi untuk berangkat kerja.",
      null
    ]
  ],
  "50a": [
    [
      "165",
      "daga",
      "transition",
      "transition",
      "transition",
      "-다가1 · Menghentikan A atau beralih ke tindakan B",
      "책을 읽다가 전화를 받았어요.",
      "Saya berhenti membaca sebentar untuk menerima telepon.",
      null
    ],
    [
      "165",
      "V",
      "same",
      "dagaDuring",
      "dagaDuring",
      "-다가1 · Kejadian muncul ketika A masih berlangsung",
      "잠을 자다가 무서운 꿈을 꿨어요.",
      "Ketika sedang tidur, saya bermimpi buruk.",
      null
    ],
    [
      "105",
      "dagaCause",
      "same",
      "risk",
      "dagaCause",
      "-다가2 · Menyatakan tindakan yang menimbulkan akibat tak disengaja",
      "그렇게 뛰다가 넘어지겠어요.",
      "Kalau terus berlari begitu, kamu bisa jatuh.",
      null
    ]
  ],
  "50b": [
    [
      "-",
      "VAN",
      "quote",
      "quoted",
      "report",
      "Mengutip berita dengan -대요 atau -(이)래요",
      "친구가 내일 온대요.",
      "Katanya teman saya datang besok.",
      null
    ],
    [
      "-",
      "VAN",
      "quote",
      "quoted",
      "report",
      "Mengutip pertanyaan dengan -냬요 dan variannya",
      "동생이 지금 몇 시냬요.",
      "Adik bertanya sekarang pukul berapa. Bentuk lengkapnya 동생이 지금 몇 시냐고 물었어요.",
      null
    ],
    [
      "-",
      "V",
      "quote",
      "requestquote",
      "quotedOrder",
      "Mengutip perintah dengan -(으)래요",
      "선생님이 책을 읽으래요.",
      "Guru menyuruh membaca buku.",
      null
    ],
    [
      "-",
      "V",
      "quote",
      "requestquote",
      "quotedInvite",
      "Mengutip ajakan dengan -재요",
      "민수 씨가 같이 먹재요.",
      "Minsu mengajak makan bersama.",
      null
    ]
  ],
  "51a": [
    [
      "~165",
      "V",
      "same",
      "finished",
      "both",
      "Beralih setelah tindakan pertama selesai",
      "문을 열었다가 다시 닫았어요.",
      "Saya membuka pintu lalu menutupnya lagi.",
      [
        "은행에 갔다가 오세요",
        "은행에 갔다가 집에 갑시다"
      ]
    ]
  ],
  "51b": [
    [
      "773",
      "VAN",
      "one",
      "single",
      "report",
      "Menyatakan fakta dalam ragam akrab",
      "나 지금 집에 있어.",
      "Aku sekarang di rumah.",
      null
    ],
    [
      "774",
      "VAN",
      "listener",
      "single",
      "report",
      "Bertanya kepada orang akrab",
      "지금 뭐 해?",
      "Sedang apa?",
      null
    ],
    [
      "775",
      "V",
      "listener",
      "now",
      "order",
      "Menyuruh dalam ragam akrab",
      "여기 앉아.",
      "Duduk di sini.",
      null
    ],
    [
      "293",
      "V",
      "us",
      "now",
      "invite",
      "Mengajak dengan -자",
      "같이 가자.",
      "Ayo pergi bersama.",
      null
    ]
  ],
  "52a": [
    [
      "~172",
      "V",
      "one",
      "regret",
      "report",
      "Menyesali tindakan yang terlewat",
      "어제 전화했어야 했는데 잊어버렸어요.",
      "Seharusnya saya menelepon kemarin, tetapi lupa.",
      null
    ],
    [
      "~172",
      "A",
      "free",
      "regret",
      "report",
      "Menyayangkan keadaan yang tidak sesuai kebutuhan",
      "방이 좀 더 넓었어야 했는데 너무 좁았어요.",
      "Kamarnya seharusnya lebih luas, tetapi ternyata terlalu sempit.",
      null
    ]
  ],
  "52b": [
    [
      "804",
      "V",
      "one",
      "elapsed",
      "report",
      "Mengukur waktu sejak peristiwa",
      "입사한 지 두 달이 됐어요.",
      "Sudah dua bulan sejak saya mulai bekerja di perusahaan ini.",
      null
    ]
  ],
  "53a": [
    [
      "121",
      "V",
      "reaction",
      "observed",
      "report",
      "Menyampaikan reaksi pihak lain sesudah A",
      "제가 인사했더니 아이가 웃었어요.",
      "Ketika saya menyapa, anak itu tersenyum.",
      null
    ],
    [
      "122",
      "V",
      "reaction",
      "observed",
      "report",
      "Menemukan fakta setelah melakukan A",
      "창문을 열었더니 밖에 눈이 오고 있었어요.",
      "Ketika saya membuka jendela, ternyata salju sedang turun.",
      null
    ],
    [
      "123",
      "V",
      "result",
      "observed",
      "ban",
      "Menyampaikan hasil yang dialami sesudah A",
      "매일 걸었더니 몸이 가벼워졌어요.",
      "Setelah berjalan setiap hari, tubuh saya terasa lebih ringan.",
      null
    ]
  ],
  "53b": [
    [
      "173",
      "VI",
      "free",
      "aux",
      "state",
      "Menunjukkan keadaan hasil yang bertahan",
      "문이 열려 있었어요.",
      "Pintu dalam keadaan terbuka.",
      null
    ]
  ],
  "54a": [
    [
      "~112",
      "V",
      "listener",
      "aux",
      "order",
      "Mengarahkan agar tindakan benar-benar dilakukan",
      "내일까지 제출하도록 하세요.",
      "Pastikan menyerahkannya selambat-lambatnya besok.",
      null
    ],
    [
      "-",
      "V",
      "me",
      "aux",
      "report",
      "Menyampaikan komitmen dalam bentuk -도록 하겠습니다",
      "앞으로 주의하도록 하겠습니다.",
      "Ke depan saya akan lebih berhati-hati.",
      null
    ],
    [
      "~112",
      "V",
      "cause",
      "aux",
      "report",
      "Mengarahkan pihak lain dengan -도록 하다",
      "선생님은 학생들이 직접 발표하도록 했어요.",
      "Guru mengarahkan para murid untuk mempresentasikan sendiri.",
      null
    ]
  ],
  "54b": [
    [
      "225",
      "V",
      "same",
      "bare",
      "both",
      "Menunjukkan tujuan pelaku",
      "한국어를 배우기 위해 한국에 왔어요.",
      "Saya datang ke Korea untuk belajar bahasa Korea.",
      [
        "건강을 지키기 위해 운동하세요",
        "건강을 지키기 위해 운동합시다"
      ]
    ],
    [
      "225",
      "N",
      "free",
      "particle",
      "both",
      "Menyatakan tujuan atau pihak penerima manfaat dengan N을/를 위해",
      "가족을 위해 열심히 일해요.",
      "Saya bekerja keras demi keluarga.",
      [
        "건강을 위해 걸으세요",
        "건강을 위해 걸읍시다"
      ]
    ],
    [
      "225",
      "V",
      "same",
      "purposeMod",
      "report",
      "Menerangkan benda berdasarkan tujuan dengan -기 위한",
      "이 책은 한국어를 배우기 위한 교재예요.",
      "Buku ini adalah bahan untuk belajar bahasa Korea.",
      null
    ]
  ],
  "55a": [
    [
      "238",
      "VA",
      "either",
      "according",
      "both",
      "Mengikuti acuan atau keadaan",
      "제가 보여 주는 대로 해 보세요.",
      "Cobalah lakukan seperti yang saya tunjukkan.",
      [
        "배운 대로 하세요",
        "배운 대로 합시다"
      ]
    ],
    [
      "59",
      "N",
      "free",
      "particle",
      "both",
      "Mengikuti petunjuk berupa nomina dengan N대로",
      "설명서대로 조립하세요.",
      "Rakitlah sesuai buku petunjuk.",
      [
        "계획대로 하세요",
        "계획대로 합시다"
      ]
    ],
    [
      "2582",
      "V",
      "either",
      "immediate",
      "both",
      "Bertindak segera sesudah pemicu terjadi",
      "결과가 나오는 대로 알려 주세요.",
      "Tolong beri tahu begitu hasilnya keluar.",
      [
        "끝나는 대로 오세요",
        "끝나는 대로 만납시다"
      ]
    ],
    [
      "2582",
      "V",
      "either",
      "repeated",
      "both",
      "Mengulang kegiatan setiap ada kesempatan",
      "시간이 나는 대로 운동해요.",
      "Saya berolahraga setiap ada waktu.",
      [
        "시간이 나는 대로 복습하세요",
        "시간이 나는 대로 복습합시다"
      ]
    ]
  ],
  "55b": [
    [
      "291",
      "V",
      "promise",
      "intent",
      "requestBased",
      "Menjadikan niat pembicara dasar permintaan kepada pendengar",
      "제가 설명할 테니까 잘 들어 주세요.",
      "Saya akan menjelaskan, jadi dengarkan baik-baik.",
      null
    ],
    [
      "102500",
      "VAN",
      "other",
      "worry",
      "both",
      "Menjadikan perkiraan alasan saran",
      "길이 막힐 테니까 일찍 출발합시다.",
      "Karena jalan mungkin macet, mari berangkat lebih awal.",
      [
        "추울 테니까 겉옷을 챙기세요",
        "추울 테니까 안에서 만납시다"
      ]
    ]
  ],
  "56a": [
    [
      "-",
      "V",
      "one",
      "near",
      "report",
      "Menyatakan kejadian yang hampir terjadi",
      "계단에서 넘어질 뻔했어요.",
      "Saya hampir jatuh di tangga.",
      null
    ]
  ],
  "56b": [
    [
      "130",
      "V",
      "either",
      "bare",
      "both",
      "Menyatakan kejadian yang langsung menyusul",
      "문을 열자마자 고양이가 들어왔어요.",
      "Begitu saya membuka pintu, kucing masuk.",
      [
        "도착하자마자 전화하세요",
        "도착하자마자 전화합시다"
      ]
    ]
  ],
  "57a": [
    [
      "244",
      "VAN",
      "belief",
      "belief",
      "report",
      "Menyatakan sangkaan yang ternyata meleset",
      "오늘이 금요일인 줄 알았어요.",
      "Saya kira hari ini Jumat.",
      null
    ],
    [
      "244",
      "VAN",
      "belief",
      "belief",
      "report",
      "Mengungkapkan fakta yang sebelumnya tidak diketahui",
      "민수 씨가 온 줄 몰랐어요.",
      "Saya tidak tahu Minsu sudah datang.",
      null
    ]
  ],
  "57b": [
    [
      "147",
      "VA",
      "free",
      "aux",
      "report",
      "Menyatakan perubahan akibat keadaan luar",
      "다음 달부터 서울에서 일하게 됐어요.",
      "Mulai bulan depan saya mendapat penempatan kerja di Seoul.",
      null
    ],
    [
      "147",
      "V",
      "one",
      "aux",
      "report",
      "Menyampaikan kabar tentang diri dengan rendah hati",
      "이번에 발표를 맡게 되었습니다.",
      "Kali ini saya mendapat tugas memberikan presentasi.",
      null
    ]
  ],
  "58a": [
    [
      "-",
      "N",
      "free",
      "particle",
      "both",
      "Menambahkan nomina dengan N뿐만 아니라",
      "여권뿐만 아니라 사진도 가져오세요.",
      "Bawalah paspor dan juga foto.",
      [
        "물뿐만 아니라 간식도 챙기세요",
        "물뿐만 아니라 간식도 챙깁시다"
      ]
    ],
    [
      "-",
      "VA",
      "either",
      "addition",
      "both",
      "Menambahkan tindakan atau sifat dengan -(으)ㄹ 뿐만 아니라",
      "이 가방은 가벼울 뿐만 아니라 튼튼해요.",
      "Tas ini ringan sekaligus kuat.",
      [
        "읽을 뿐만 아니라 직접 써 보세요",
        "읽을 뿐만 아니라 직접 써 봅시다"
      ]
    ]
  ],
  "58b": [
    [
      "286",
      "VAN",
      "free",
      "wish",
      "report",
      "Mengharapkan keadaan yang mungkin terwujud",
      "내일 날씨가 좋으면 좋겠어요.",
      "Semoga cuaca besok bagus.",
      null
    ],
    [
      "286",
      "VAN",
      "free",
      "wish",
      "report",
      "Mengandaikan keadaan yang berbeda dari kenyataan",
      "시간이 좀 더 있었으면 좋겠어요.",
      "Andai saya punya lebih banyak waktu.",
      null
    ],
    [
      "286",
      "V",
      "listener",
      "wish",
      "indirect",
      "Meminta dengan halus melalui harapan",
      "조금만 조용히 해 주셨으면 좋겠어요.",
      "Saya harap Anda bisa sedikit lebih tenang.",
      null
    ]
  ],
  "59a": [
    [
      "110",
      "VAN",
      "either",
      "broad",
      "both",
      "Menyatakan hasil tetap berlaku sekalipun A terjadi",
      "늦더라도 꼭 오세요.",
      "Sekalipun terlambat, pastikan datang.",
      [
        "늦더라도 연락하세요",
        "늦더라도 끝까지 합시다"
      ]
    ]
  ],
  "59b": [
    [
      "-",
      "VAN",
      "either",
      "clue",
      "report",
      "Menduga penyebab dari gejala yang terlihat",
      "피곤한지 자꾸 하품을 해요.",
      "Ia terus menguap, mungkin karena lelah.",
      null
    ],
    [
      "-",
      "VAN",
      "mod",
      "embedded",
      "both",
      "Menyisipkan pertanyaan sebagai isi yang diperiksa",
      "기차가 언제 오는지 확인해 주세요.",
      "Tolong periksa kapan keretanya datang.",
      [
        "언제 오는지 확인하세요",
        "언제 오는지 확인합시다"
      ]
    ]
  ],
  "60a": [
    [
      "241",
      "V",
      "either",
      "realized",
      "ban",
      "Menjelaskan peristiwa pemicu hasil buruk",
      "버스가 늦게 오는 바람에 지각했어요.",
      "Saya terlambat karena bus datang terlambat.",
      null
    ],
    [
      "241",
      "V",
      "either",
      "realized",
      "ban",
      "Menekankan hasil baik yang tak terduga setelah gangguan",
      "버스를 놓치는 바람에 오히려 옛 친구를 만났어요.",
      "Gara-gara ketinggalan bus, saya malah bertemu teman lama. 오히려 menonjolkan kejutan itu.",
      null
    ]
  ],
  "60b": [
    [
      "-",
      "V",
      "goal",
      "bare",
      "both",
      "Menyatakan syarat untuk mencapai tujuan",
      "한국어를 잘하려면 매일 연습하세요.",
      "Kalau ingin mahir bahasa Korea, berlatihlah setiap hari.",
      [
        "합격하려면 복습하세요",
        "합격하려면 매일 복습합시다"
      ]
    ]
  ],
  "x0": [
    [
      "-",
      "VAN",
      "either",
      "bare",
      "both",
      "Menunjukkan dua perubahan derajat yang berkaitan",
      "읽을수록 재미있어요.",
      "Semakin saya baca, semakin menarik.",
      [
        "바쁠수록 조심하세요",
        "바쁠수록 조심합시다"
      ]
    ],
    [
      "~758",
      "VAN",
      "either",
      "bare",
      "report",
      "Mempertegas perubahan dengan -(으)면 -(으)ㄹ수록",
      "배우면 배울수록 재미있어요.",
      "Semakin banyak saya belajar, semakin terasa menyenangkan.",
      null
    ]
  ],
  "x1": [
    [
      "88577",
      "purposeFormal",
      "intent",
      "purpose",
      "purpose",
      "Menyatakan tujuan formal",
      "신청 방법을 여쭙고자 연락드렸습니다.",
      "Saya menghubungi Anda untuk menanyakan cara mendaftar.",
      null
    ],
    [
      "88577",
      "V",
      "intent",
      "aux",
      "report",
      "Menyatakan aspirasi formal dengan -고자 하다",
      "저는 통역사가 되고자 합니다.",
      "Saya bercita-cita menjadi penerjemah lisan.",
      null
    ]
  ],
  "x2": [
    [
      "245",
      "VAN",
      "either",
      "blame",
      "ban",
      "Menyalahkan penyebab hasil buruk",
      "길이 미끄러운 탓에 넘어졌어요.",
      "Saya jatuh karena jalannya licin.",
      null
    ]
  ],
  "x3": [
    [
      "~241,245",
      "V",
      "either",
      "ongoing",
      "resultOnly",
      "Menjelaskan gangguan yang menyertai akibat buruk",
      "옆집에서 공사하는 통에 잠을 못 잤어요.",
      "Saya tidak bisa tidur karena ada pekerjaan bangunan di sebelah.",
      null
    ],
    [
      "~241,245",
      "V",
      "either",
      "complete",
      "resultOnly",
      "Menyebut gangguan yang telah terjadi dengan -(으)ㄴ 통에",
      "갑자기 비가 온 통에 일정이 바뀌었어요.",
      "Jadwal berubah gara-gara tiba-tiba turun hujan.",
      null
    ]
  ],
  "x4": [
    [
      "~743",
      "V",
      "giver",
      "single",
      "both",
      "Memberi secara netral",
      "친구에게 책을 줬어요.",
      "Saya memberi buku kepada teman.",
      [
        "아이에게 물을 주세요",
        "아이에게 물을 줍시다"
      ]
    ],
    [
      "743",
      "V",
      "giver",
      "single",
      "both",
      "Menghormati penerima dengan 드리다",
      "선생님께 편지를 드렸어요.",
      "Saya memberikan surat kepada guru.",
      [
        "선생님께 드리세요",
        "선생님께 드립시다"
      ]
    ],
    [
      "743",
      "V",
      "honor",
      "single",
      "honor",
      "Menghormati pemberi dengan 주시다",
      "선생님께서 책을 주셨어요.",
      "Guru memberi saya buku.",
      null
    ]
  ],
  "x5": [
    [
      "107",
      "VAN",
      "topicSame",
      "observedPast",
      "ban",
      "Menyambung dua pengamatan berurutan",
      "아이가 문을 열더니 밖으로 나갔어요.",
      "Anak itu membuka pintu lalu keluar.",
      null
    ],
    [
      "108",
      "VAN",
      "topicSame",
      "observedPast",
      "ban",
      "Mengontraskan pengamatan dulu dan sekarang",
      "아까는 흐리더니 지금은 맑아요.",
      "Tadi mendung, sekarang cerah.",
      null
    ],
    [
      "109",
      "VAN",
      "topicSame",
      "observedPast",
      "ban",
      "Mengaitkan pengamatan dengan hasil",
      "동생이 열심히 공부하더니 시험에 합격했어요.",
      "Adik terlihat rajin belajar dan akhirnya lulus ujian.",
      null
    ]
  ]
};
