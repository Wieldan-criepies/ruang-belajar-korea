const patternBreakdowns = {
  "1a": {
    "structure": "Tempel 입니다 atau 입니까? langsung setelah nomina, apa pun batchim-nya.",
    "context": "Cari apakah pembicara sedang menyatakan identitas atau menanyakannya dalam situasi resmi.",
    "contrast": "학생입니다 menyatakan identitas, sedangkan 학생입니까? meminta konfirmasi. 학생이에요 juga pernyataan, dengan ragam sopan percakapan.",
    "prompt": "면접관이 지원자의 직업을 묻습니다. 기술자___?",
    "answer": "입니까",
    "distractor": "입니다",
    "reason": "Pewawancara sedang bertanya. Dalam pola formal, ganti 입니다 dengan 입니까."
  },
  "1b": {
    "structure": "Nomina berbatchim + 은, nomina berakhir vokal + 는. Kedua bentuk menempel pada kata sebelumnya.",
    "context": "Cari topik yang sudah diperkenalkan atau dua hal yang dibandingkan. 이/가 sering memperkenalkan informasi yang menjadi fokus jawaban.",
    "contrast": "동생은 학생이에요 memakai 동생 sebagai topik. 누가 학생이에요? → 동생이 학생이에요 menjawab “siapa?”.",
    "prompt": "저는 부산에 살아요. 동생___ 서울에 살아요.",
    "answer": "은",
    "distractor": "는",
    "reason": "동생 berakhir dengan batchim ㅇ. Dua orang juga sedang dibandingkan."
  },
  "2a": {
    "structure": "Nomina berbatchim + 이에요, nomina berakhir vokal + 예요. Bentuk pengecualian yang sering diuji ialah 아니에요.",
    "context": "Jika bagian kosong mengikuti nama benda dan kalimat mengidentifikasi benda itu, cek konsonan terakhir nomina.",
    "contrast": "책이에요, 지도예요. 아니에요 berasal dari 아니다 dan dieja demikian.",
    "prompt": "이건 사무실에서 쓰는 달력___ .",
    "answer": "이에요",
    "distractor": "예요",
    "reason": "달력 berakhir dengan batchim ㄱ."
  },
  "2b": {
    "structure": "Nomina yang disangkal memakai 이 sesudah batchim dan 가 sesudah vokal, lalu 아니에요.",
    "context": "Apakah yang dibantah identitasnya atau keberadaannya? Cek benda yang sedang ditunjuk.",
    "contrast": "제 것이 아니에요 berarti benda ini bukan milik saya. 제 것이 없어요 berarti benda milik saya tidak ada.",
    "prompt": "그것은 제 가방___ 아니에요.",
    "answer": "이",
    "distractor": "가",
    "reason": "가방 berakhir dengan ㅇ. Yang ditolak adalah identitas benda sebagai tas saya."
  },
  "3a": {
    "structure": "Nomina + 이/가 + 있어요 atau 없어요. Lokasi tempat benda berada dapat ditandai 에.",
    "context": "Jika pertanyaan memakai 뭐가 있어요?, pilih benda sebagai fokus dan cek konsonan terakhirnya.",
    "contrast": "공구가 없어요 = tidak ada alat. 공구를 안 써요 = tidak menggunakan alat itu.",
    "prompt": "상자 안에 장갑___ 있어요.",
    "answer": "이",
    "distractor": "를",
    "reason": "장갑 adalah benda yang ada dan berakhir dengan ㅂ. 을/를 membutuhkan fungsi objek."
  },
  "3b": {
    "structure": "Nomina tempat + 에. Gunakan bersama 있다/없다 untuk lokasi dan 가다/오다 untuk tujuan.",
    "context": "Lihat kata kerja, apakah menunjukkan berada di suatu tempat, menuju ke sana, atau melakukan aktivitas di sana?",
    "contrast": "교실에 있어요 berada di kelas, 교실에서 읽어요 membaca di kelas.",
    "prompt": "우편물을 보내러 우체국___ 갔어요.",
    "answer": "에",
    "distractor": "에서",
    "reason": "우체국 adalah tujuan dari 가다. 에서 cocok untuk tempat tindakan, misalnya 우체국에서 보냈어요."
  },
  "4a": {
    "structure": "Dasar predikat dengan ㅏ/ㅗ umumnya memakai -아요, vokal lain -어요. 하다 → 해요. Perhatikan kontraksi seperti 오다 → 와요 dan 마시다 → 마셔요.",
    "context": "Tentukan bentuk kamus dulu. Vokal yang terlihat setelah kontraksi bisa berbeda dari vokal dasar.",
    "contrast": "닫다 → 닫아요, 열다 → 열어요. Kedua kata berakhir konsonan, tetapi vokal penentunya berbeda.",
    "prompt": "아침마다 차를 ___ . (마시다)",
    "answer": "마셔요",
    "distractor": "마시아요",
    "reason": "ㅣ bertemu 어 menjadi 여 dalam 마시어요 → 마셔요."
  },
  "4b": {
    "structure": "Nomina berbatchim + 을, akhir vokal + 를. Dalam percakapan partikel bisa dihilangkan, tetapi soal rumpang menguji perannya.",
    "context": "Temukan apa yang dibaca, dibeli, atau dikerjakan oleh subjek.",
    "contrast": "일정을 확인해요 memakai objek. 일정이 바뀌어요 memakai subjek yang mengalami perubahan.",
    "prompt": "매일 작업 일지___ 써요.",
    "answer": "를",
    "distractor": "가",
    "reason": "일지 adalah objek yang ditulis dan berakhir vokal."
  },
  "5a": {
    "structure": "Nomina waktu yang menunjuk jadwal + 에, seperti 여덟 시에 dan 월요일에. 오늘, 어제, 내일 biasanya langsung tanpa 에.",
    "context": "Tanya kapan, bukan berapa lama. Durasi seperti 두 시간 biasanya tidak membutuhkan 에.",
    "contrast": "세 시에 공부해요 = pukul tiga. 세 시간 공부해요 = belajar tiga jam.",
    "prompt": "회의가 금요일___ 있어요.",
    "answer": "에",
    "distractor": "에서",
    "reason": "금요일 menyatakan kapan rapat berlangsung. 에서 umum untuk lokasi aktivitas."
  },
  "5b": {
    "structure": "Dasar predikat + -았/었- lalu akhiran. Gunakan pilihan vokal seperti -아요/어요. 하다 → 했어요, 오다 → 왔어요.",
    "context": "Cari penanda waktu seperti 어제 dan keadaan apakah kejadian sudah selesai.",
    "contrast": "읽었어요 menceritakan kegiatan lampau. 읽겠어요 bisa menunjukkan tekad atau dugaan, bergantung konteks.",
    "prompt": "어제 동생이 편지를 ___ .",
    "answer": "보냈어요",
    "distractor": "보내겠어요",
    "reason": "Kalimat melaporkan kejadian kemarin. -겠- tidak berfungsi sebagai penanda lampau biasa."
  },
  "6a": {
    "structure": "Akhir vokal + -ㅂ니다/-ㅂ니까?, konsonan selain ㄹ + -습니다/-습니까?. ㄹ gugur sebelum ㅂ, misalnya 만들다 → 만듭니다.",
    "context": "Cari ragam laporan, presentasi, atau wawancara. Untuk pertanyaan pakai -까?.",
    "contrast": "읽습니다 memakai 습, tetapi 압니다 berasal dari 알다 dengan ㄹ yang gugur.",
    "prompt": "이 공장에서는 가구를 ___ . (만들다)",
    "answer": "만듭니다",
    "distractor": "만들습니다",
    "reason": "ㄹ pada 만들- gugur sebelum ㅂ. Bentuknya 만듭니다."
  },
  "6b": {
    "structure": "Nomina tempat + 에서 untuk lokasi tindakan, juga dapat menandai asal gerak dalam konteks lain.",
    "context": "Pisahkan tempat melakukan pekerjaan dari tujuan gerak atau lokasi keberadaan.",
    "contrast": "공장에 도착해요 = tiba di pabrik. 공장에서 일해요 = kerja di pabrik.",
    "prompt": "기숙사 식당___ 점심을 먹어요.",
    "answer": "에서",
    "distractor": "에",
    "reason": "Kantin adalah tempat aktivitas makan berlangsung."
  },
  "7a": {
    "structure": "Pada sebagian kata dasarnya, ㅂ berubah saat bertemu akhiran vokal. 춥다 → 추워요, 가볍다 → 가벼워요, 돕다 → 도와요. 입다, 잡다, 좁다 tetap reguler.",
    "context": "Cek kata dasar dan huruf awal akhiran. Sebelum konsonan, bentuk dasar dapat tetap: 춥고.",
    "contrast": "가벼워요 dari 가볍다, tetapi 좁아요 dari 좁다. Keduanya punya ㅂ dan memakai konjugasi berbeda.",
    "prompt": "이 작업복은 아주 ___ . (가볍다)",
    "answer": "가벼워요",
    "distractor": "가볍어요",
    "reason": "가볍다 termasuk kata tidak beraturan ㅂ."
  },
  "7b": {
    "structure": "안 ditempatkan sebelum predikat. Pada verba kegiatan berupa nomina + 하다, bentuk seperti 운동 안 해요 lazim.",
    "context": "Tentukan apakah kalimat sekadar menyangkal tindakan atau ada kendala yang membuat pelaku tidak mampu melakukannya.",
    "contrast": "안 가요 = tidak pergi. 못 가요 = tidak bisa pergi. Pilihan tidak pergi dapat dinyatakan dengan 안 가기로 했어요.",
    "prompt": "오늘은 갈 수 있지만 저는 가고 싶지 않아요. 그래서 ___ 갈 거예요.",
    "answer": "안",
    "distractor": "못",
    "reason": "Konteks menyatakan pelaku bisa pergi dan memilih tidak pergi."
  },
  "8a": {
    "structure": "V/A berakhiran konsonan + -으시-, akhir vokal + -시-. ㄹ gugur, seperti 살다 → 사세요. Beberapa kata punya bentuk khusus seperti 계시다.",
    "context": "Periksa siapa subjeknya. -시- menghormati orang yang bertindak atau berada dalam keadaan yang disebut.",
    "contrast": "선생님이 오셨어요 menghormati guru sebagai subjek. 선생님께 드렸어요 menghormati penerima melalui 드리다.",
    "prompt": "할머니께서는 지금 집에 ___ . (있다, hormat)",
    "answer": "계세요",
    "distractor": "있어요",
    "reason": "Untuk menyebut keberadaan nenek dengan hormat, gunakan bentuk khusus 계시다."
  },
  "8b": {
    "structure": "Pemerincian memakai V/A-고 atau N이고. Urutan waktu memakai V-고, dengan pelaku yang sama dan waktu pada B. Untuk nomina, 저는 학생이고 형은 회사원이에요 berarti “Saya pelajar dan kakak laki-laki saya karyawan.”",
    "context": "Cari gabungan dua sifat atau beberapa tindakan. Jika ada kontras jelas, cek -지만.",
    "contrast": "조용하고 깨끗해요 menambahkan sifat. 작지만 깨끗해요 mengakui kontras.",
    "prompt": "이 방은 넓___ 밝아요. 두 가지 장점을 나열합니다.",
    "answer": "고",
    "distractor": "지만",
    "reason": "Kedua sifat dicantumkan sebagai kelebihan. -지만 menyajikan hubungan kontras."
  },
  "9a": {
    "structure": "Letakkan benda atau jumlah sebelum 주세요. Penanda objek sering dihilangkan dalam pemesanan.",
    "context": "Cek apakah yang diminta benda atau tindakan. Bila yang diminta tindakan, gunakan V-아/어 주세요.",
    "contrast": "메뉴판 주세요 = minta daftar menu. 메뉴판을 보여 주세요 = minta orang menunjukkan daftar menu.",
    "prompt": "직원에게 메뉴판을 달라고 할 때 “메뉴판 ___.”",
    "answer": "주세요",
    "distractor": "보이네요",
    "reason": "주세요 meminta barang. 보이네요 mengungkapkan bahwa sesuatu terlihat."
  },
  "9b": {
    "structure": "Tempel 하고 pada nomina. Dapat menggabungkan nomina atau menandai orang yang ikut melakukan kegiatan.",
    "context": "Perhatikan apakah dua nomina sama-sama merupakan objek atau salah satunya teman melakukan tindakan.",
    "contrast": "빵하고 우유를 샀어요 menggabungkan dua objek. 친구하고 갔어요 menunjukkan teman seperjalanan.",
    "prompt": "저 혼자 가지 않고 친구___ 시장에 갔어요.",
    "answer": "하고",
    "distractor": "를",
    "reason": "친구 adalah orang yang ikut pergi. Nomina ini bukan objek dari 가다."
  },
  "10a": {
    "structure": "Predikat + -네요 untuk reaksi atau temuan saat ini. Lampau tetap bisa masuk, seperti 잘했네요.",
    "context": "Cari petunjuk penemuan sekarang, misalnya baru pertama melihat atau baru mendapatkan informasi.",
    "contrast": "넓네요 menyatakan kesan baru. 넓잖아요 mengingatkan sesuatu yang dianggap sudah diketahui.",
    "prompt": "가: 이 방은 처음인데, 생각보다 ___! / 나: 네, 저도 그렇게 느꼈어요.",
    "answer": "넓네요",
    "distractor": "넓잖아요",
    "reason": "Pembicara memperoleh kesan baru. -잖아요 biasanya memakai informasi yang sudah dianggap diketahui."
  },
  "10b": {
    "structure": "Dasar V + -아/어 주세요. Bentuk seperti 열어 주세요 meminta orang lain melakukan tindakan untuk pembicara atau orang lain.",
    "context": "Cari verba yang harus dilakukan dan respons seperti 네, 그렇게 할게요.",
    "contrast": "문을 여세요 meminta tindakan. 문을 열어 주세요 secara eksplisit bernuansa meminta bantuan.",
    "prompt": "손에 짐이 많아요. 문 좀 ___ .",
    "answer": "열어 주세요",
    "distractor": "열고 있어요",
    "reason": "Konteks mengharapkan bantuan membuka pintu. 열고 있어요 adalah laporan kegiatan."
  },
  "11a": {
    "structure": "Dasar + -아야/어야 되다, juga -아야/어야 하다. Dalam soal, 돼요 ialah bentuk 되어요.",
    "context": "Cari kewajiban yang dinyatakan langsung. Jika 뒤 klausa menjelaskan hasil, periksa -아야/어야 tanpa 되다.",
    "contrast": "제출해야 돼요 = wajib menyerahkan. 제출해야 접수돼요 = baru bisa diproses jika diserahkan.",
    "prompt": "규칙상 작업 전에 안전 교육을 꼭 받아야 ___ .",
    "answer": "돼요",
    "distractor": "되요",
    "reason": "돼요 adalah kontraksi 되어요. 되요 bukan ejaan baku."
  },
  "11b": {
    "structure": "V vokal + -ㄹ게요, konsonan + -을게요, dasar ㄹ tanpa ㄹ tambahan. 듣다 → 들을게요.",
    "context": "Cari janji atau keputusan pembicara yang diarahkan ke lawan bicara. Subjek biasa orang pertama.",
    "contrast": "제가 확인할게요 = saya yang akan mengecek. 그가 확인할 거예요 = rencana atau dugaan tentang orang itu.",
    "prompt": "가: 누가 먼저 확인할까요? / 나: 제가 지금 ___ .",
    "answer": "확인할게요",
    "distractor": "확인했어요",
    "reason": "Pembicara menawarkan diri sekarang. 확인했어요 melaporkan pengecekan yang sudah selesai."
  },
  "12a": {
    "structure": "Nomina + 로 setelah vokal atau ㄹ. Pakai 으로 setelah konsonan lain.",
    "context": "Jika menjawab bagaimana atau dengan alat apa, (으)로 menandai sarana.",
    "contrast": "지하철로 가요 = naik kereta bawah tanah. 지하철을 타요 = kereta menjadi objek 타다.",
    "prompt": "연필___ 이름을 써 주세요.",
    "answer": "로",
    "distractor": "으로",
    "reason": "연필 berakhir ㄹ sehingga mengambil 로."
  },
  "12b": {
    "structure": "Dasar V/A + -아서/어서. Untuk pola alasan dasar, akhir kalimat biasanya berupa hasil atau penjelasan.",
    "context": "Saat alasan diikuti instruksi atau ajakan dalam soal EPS, gunakan -(으)니까. Untuk urutan tindakan yang berkaitan, -아서/어서 dapat diikuti instruksi seperti 사과를 잘라서 접시에 놓으세요.",
    "contrast": "비가 와서 늦었어요 menjelaskan hasil. 비가 오니까 우산을 가져가세요 memberi alasan untuk saran.",
    "prompt": "어제 눈이 많이 ___ 버스가 두 시간 늦었어요. (오다, jelaskan sebab)",
    "answer": "와서",
    "distractor": "오려고",
    "reason": "오다 menjadi 와서. Salju lebat menjelaskan keterlambatan. 오려고 akan menyatakan maksud atau tanda akan terjadi, padahal salju sudah turun."
  },
  "13a": {
    "structure": "V/A + -(으)ㄹ 거예요. Setelah vokal tambahkan -ㄹ, setelah ㄹ pertahankan satu ㄹ, setelah konsonan lain gunakan -을. Contohnya 갈 거예요, 만들 거예요 dan 먹을 거예요.",
    "context": "Tentukan apakah pembicara menyampaikan rencana atau memperkirakan keadaan pihak lain. Keduanya dapat memakai pola ini.",
    "contrast": "내일 갈 거예요 = rencana. 내일 비가 올 거예요 = perkiraan. -(으)ㄹ게요 memberi komitmen pembicara.",
    "prompt": "일기 예보를 보니 내일 비가 ___ .",
    "answer": "올 거예요",
    "distractor": "올게요",
    "reason": "Hujan diperkirakan turun. 올게요 lazim untuk komitmen tindakan orang pertama."
  },
  "13b": {
    "structure": "못 + verba menyatakan ketidakmampuan atau adanya kendala. Bentuk panjangnya V-지 못하다.",
    "context": "Cari alasan seperti kehabisan waktu, kehilangan tiket, atau tindakan di luar kemampuan pembicara.",
    "contrast": "오늘은 수영을 안 해요 berarti hari ini saya tidak berenang. 다리를 다쳐서 오늘은 수영을 못 해요 berarti hari ini saya tidak bisa berenang karena cedera kaki.",
    "prompt": "표가 매진되어서 공연을 ___ 봤어요.",
    "answer": "못",
    "distractor": "안",
    "reason": "Tiket habis menjadi kendala. 못 menyatakan pembicara gagal menonton karena keadaan."
  },
  "14a": {
    "structure": "Nomina arah + 로 setelah vokal atau ㄹ, dan 으로 setelah konsonan lain.",
    "context": "Cari jawaban atas 어느 쪽으로? dan petunjuk arah seperti 왼쪽 atau 앞으로.",
    "contrast": "문 쪽으로 걸어요 menandai arah gerak. 문 앞에서 기다려요 menandai tempat menunggu.",
    "prompt": "다음 사거리에서 오른쪽___ 도세요.",
    "answer": "으로",
    "distractor": "로",
    "reason": "오른쪽 berakhir ㄱ sehingga memakai 으로."
  },
  "14b": {
    "structure": "Dasar V vokal + -세요, konsonan + -으세요. ㄹ gugur sebelum ㅅ, misalnya 열다 → 여세요.",
    "context": "Dalam petunjuk, -(으)세요 merupakan instruksi sopan. Dalam kalimat tentang orang lain, bentuk yang sama dapat membawa penghormatan pada subjek.",
    "contrast": "조용히 하세요 memberi instruksi. 부모님이 집에 계세요 menyatakan keadaan dengan bentuk hormat.",
    "prompt": "창문을 조금 ___ . (열다, instruksi)",
    "answer": "여세요",
    "distractor": "열으세요",
    "reason": "ㄹ pada 열- gugur sebelum -세요."
  },
  "15a": {
    "structure": "V pakaian atau barang yang dikenakan + -고 있다. Pada 입다, 쓰다, 신다 bentuk ini dapat menunjukkan keadaan masih mengenakan.",
    "context": "Jika pertanyaan membahas pakaian orang, baca sebagai keadaan. Jika konteksnya tindakan memasang pakaian sekarang, bisa dibaca sebagai proses.",
    "contrast": "안경을 쓰고 있어요 lazim berarti sedang memakai kacamata. 문이 열려 있어요 memakai -아/어 있다 untuk keadaan hasil dengan subjek 문.",
    "prompt": "사진 속 사람은 검은 안경을 ___ . 이미 안경을 쓴 상태예요.",
    "answer": "쓰고 있어요",
    "distractor": "쓰려고 해요",
    "reason": "Orang itu sudah mengenakan kacamata. 쓰려고 해요 menunjukkan niat untuk mengenakannya."
  },
  "15b": {
    "structure": "Dasar adjektiva vokal + -ㄴ, konsonan + -은, ㄹ gugur. 있다/없다 biasanya memakai -는 dalam bentuk pewatas seperti 재미있는.",
    "context": "Cek jenis kata. Adjektiva kini umumnya A-(으)ㄴ, verba kini biasanya V-는.",
    "contrast": "좋은 책 = buku yang bagus. 읽는 책 = buku yang sedang/biasa dibaca.",
    "prompt": "오늘도 ___ 방을 찾고 있어요. (넓다)",
    "answer": "넓은",
    "distractor": "넓는",
    "reason": "넓다 adalah adjektiva berbatchim ㅂ yang membentuk 넓은."
  },
  "16a": {
    "structure": "V-고 싶다 untuk keinginan diri sendiri atau pertanyaan langsung tentang keinginan lawan bicara. -고 싶어 하다 lazim untuk melaporkan keinginan pihak ketiga dari luar.",
    "context": "Periksa apakah yang diungkapkan keinginan sendiri, keinginan orang lain, atau rencana yang sudah diputuskan.",
    "contrast": "저는 쉬고 싶어요 = ingin istirahat. 동료는 쉬고 싶어 해요 = rekan terlihat ingin istirahat.",
    "prompt": "저는 올해 한국어를 더 잘하고 ___ .",
    "answer": "싶어요",
    "distractor": "싶어 해요",
    "reason": "저는 menunjukkan pembicara sendiri. Bentuk langsungnya 싶어요."
  },
  "16b": {
    "structure": "Dasar V/A + -지만. Nomina + -(이)지만. Penanda lampau boleh muncul, misalnya 갔지만.",
    "context": "Cari dua informasi yang berlawanan atau hasil yang berbeda dari dugaan klausa pertama.",
    "contrast": "작지만 편해요 = kecil tetapi nyaman. 작고 편해요 = kecil dan nyaman.",
    "prompt": "가격은 ___ 품질이 좋아요. (비싸다, menunjukkan kontras)",
    "answer": "비싸지만",
    "distractor": "비싸서",
    "reason": "Harga mahal dipertentangkan dengan kualitas baik, bukan dinyatakan sebagai penyebabnya."
  },
  "17a": {
    "structure": "V/A + -(으)ㄹ 때. Untuk situasi lampau selesai, konteks bisa meminta -았/었을 때, misalnya 도착했을 때.",
    "context": "Tentukan apakah klausa menandai kapan atau menyuruh orang memilih prasyarat.",
    "contrast": "출근할 때 = ketika berangkat kerja. 출근하기 전에 = sebelum berangkat kerja.",
    "prompt": "이 사진은 어제 공장에 ___ 찍었어요. Saat itu kami sudah sampai.",
    "answer": "도착했을 때",
    "distractor": "도착하기 전에",
    "reason": "Foto diambil saat sudah tiba. -기 전에 membalik urutannya."
  },
  "17b": {
    "structure": "V + -(으)려고 하다 untuk niat. Bentuk lampau 하려고 했어요 menyatakan niat pada waktu lampau, belum tentu terlaksana.",
    "context": "Cari tujuan atau niat pelaku, kadang dengan petunjuk niat berubah.",
    "contrast": "가려고 했어요 = tadinya berniat pergi. 갔어요 = benar-benar pergi. 가기로 했어요 = sudah memutuskan.",
    "prompt": "어제 일찍 ___ 갑자기 일이 생겨 늦게 갔어요.",
    "answer": "가려고 했지만",
    "distractor": "갔기 때문에",
    "reason": "Pelaku tadinya berniat berangkat awal, tetapi tindakannya berubah. 갔기 때문에 menyatakan keberangkatan itu sudah terjadi."
  },
  "18a": {
    "structure": "V-는 것 mengubah tindakan menjadi frasa nominal. 것 dapat menerima partikel, seperti 것을 dan 것이.",
    "context": "Lihat kata setelahnya. Jika menyatakan suka pada aktivitas, tindakan yang disukai bisa menjadi objek.",
    "contrast": "책을 읽는 것을 좋아해요. 뭘 읽는지 알아요? menggunakan klausa tanya tak langsung.",
    "prompt": "저는 혼자 산책___ 좋아해요.",
    "answer": "하는 것을",
    "distractor": "하는지",
    "reason": "Aktivitas berjalan menjadi objek dari 좋아해요. -는지 membentuk pertanyaan tertanam."
  },
  "18b": {
    "structure": "V + -(으)ㄹ까요? untuk tawaran, ajakan, atau meminta pendapat. Siapa pelakunya ditentukan konteks. Untuk pertanyaan perkiraan, kata sifat juga bisa dipakai. 내일도 추울까요? berarti “Apakah besok juga akan dingin?”",
    "context": "제가 menunjukkan tawaran dari pembicara. 같이/우리 biasanya menunjuk ajakan bersama. Pertanyaan seperti 비가 올까요? meminta perkiraan.",
    "contrast": "제가 도와드릴까요? menawarkan bantuan. 도와주시겠어요? meminta lawan bicara membantu.",
    "prompt": "짐이 무거워 보여요. 제가 들어 ___?",
    "answer": "드릴까요",
    "distractor": "주시겠어요",
    "reason": "제가 mengarahkan pelaku ke pembicara yang menawarkan bantuan."
  },
  "19a": {
    "structure": "V + -아/어 보다. Akhiran waktu dan sopan biasanya muncul pada 보다, misalnya 사용해 봤어요.",
    "context": "Cari makna mencoba. Adjektiva yang diikuti -아/어 보이다 menyatakan kesan yang terlihat.",
    "contrast": "먹어 보세요 menyuruh mencoba makan. 맛있어 보여요 menyatakan tampak enak.",
    "prompt": "아직 이 음식을 못 먹어 봤다면 한 번 ___ .",
    "answer": "먹어 보세요",
    "distractor": "먹어 보여요",
    "reason": "Kalimat menyarankan mencoba mencicipi. 보이다 menyatakan kesan, bukan tindakan mencoba."
  },
  "19b": {
    "structure": "V-아서/어서 menyambungkan tindakan pertama yang menjadi bagian langsung dari tindakan berikutnya.",
    "context": "Cek apakah hasil tindakan pertama digunakan berikutnya, misalnya sesuatu dipotong lalu dimasukkan. Jika waktunya hanya berurutan, -고 나서 juga dapat cocok dengan fokus berbeda.",
    "contrast": "종이를 접어서 봉투에 넣어요 memakai kertas yang sudah dilipat. 다 접고 나서 쉬어요 menekankan selesai melipat sebelum istirahat.",
    "prompt": "사과를 ___ 접시에 올리세요. Potongan apel itulah yang diletakkan.",
    "answer": "잘라서",
    "distractor": "자르기 때문에",
    "reason": "잘라서 menghubungkan dua langkah dalam satu kegiatan. 자르기 때문에 menyatakan sebab."
  },
  "20a": {
    "structure": "V-고 있다 untuk tindakan dalam proses. Waktu terletak pada 있다, seperti 읽고 있었어요.",
    "context": "Cari penanda 지금 atau saat tertentu. Verba keadaan hasil seperti 앉다 sering memakai 앉아 있다.",
    "contrast": "문을 열고 있어요 = sedang membuka. 문이 열려 있어요 = pintunya dalam keadaan terbuka.",
    "prompt": "아직 보고서를 다 읽지 못했어요. 지금도 계속 보고서를 ___ .",
    "answer": "읽고 있어요",
    "distractor": "읽어 놓았어요",
    "reason": "지금도 계속 dan keterangan bahwa bacaan belum selesai menunjukkan proses. 읽어 놓았어요 berarti sudah selesai membaca sebagai persiapan."
  },
  "20b": {
    "structure": "V + -(으)ㄹ래요 untuk pilihan diri sendiri, atau -(으)ㄹ래요? untuk menanyakan pilihan lawan bicara. Umumnya percakapan.",
    "context": "Cari pilihan nyata antara beberapa opsi. Bedakan dari janji melakukan sesuatu untuk lawan bicara.",
    "contrast": "저는 차를 마실래요 = saya pilih teh. 제가 차를 가져올게요 = saya akan membawakan teh.",
    "prompt": "가: 커피하고 차 중에 뭘 드실래요? / 나: 저는 차를 ___ .",
    "answer": "마실래요",
    "distractor": "마시던데요",
    "reason": "Jawaban memilih minuman untuk diri sendiri. -던데요 melaporkan pengamatan yang diingat."
  },
  "21a": {
    "structure": "V/A + -(으)면. Nomina + -(이)면. -았/었으면 dapat muncul untuk syarat yang terkait kejadian selesai atau harapan.",
    "context": "Tentukan hubungan “kalau A, B”. Jika A sudah nyata dan dipakai sebagai sebab, pola alasan bisa lebih cocok.",
    "contrast": "시간이 있으면 도와주세요 = kalau ada waktu. 시간이 있으니까 도와줄게요 = karena ada waktu, saya akan membantu.",
    "prompt": "비가 ___ 우산을 가져가세요. Belum diketahui apakah besok hujan.",
    "answer": "오면",
    "distractor": "와서",
    "reason": "오면 cocok untuk syarat yang belum pasti. 와서 menyampaikan sebab atau urutan tindakan, bukan syarat di sini."
  },
  "21b": {
    "structure": "V-지 마세요 untuk larangan langsung. Pada konteks aturan, -(으)면 안 돼요 memberi penilaian “tidak boleh”.",
    "context": "Cek apakah larangan ditujukan langsung kepada pembaca atau orang yang diajak bicara.",
    "contrast": "만지지 마세요 ditujukan kepada orang. 만지면 안 돼요 menyatakan bahwa tindakan menyentuh tidak diperbolehkan.",
    "prompt": "기계가 뜨거우니까 손으로 ___ .",
    "answer": "만지지 마세요",
    "distractor": "만지지 않아요",
    "reason": "Rambu memberi larangan langsung. 만지지 않아요 hanya menyatakan tidak menyentuh."
  },
  "22a": {
    "structure": "V/A + -(으)니까, nomina + -(이)니까. Bentuk ini bisa mendasari permintaan, perintah, atau ajakan.",
    "context": "Cari hubungan sebab dengan saran. Untuk penggunaan seperti 가 보니까, bentuk yang sama juga dapat membuka hasil penemuan setelah tindakan.",
    "contrast": "위험하니까 멈추세요 memakai alasan untuk perintah. 확인해 보니까 문제가 있었어요 mengantar temuan.",
    "prompt": "바닥이 ___ 조심해서 걸으세요. (미끄럽다)",
    "answer": "미끄러우니까",
    "distractor": "미끄럽으니까",
    "reason": "Pada 미끄럽다, ㅂ berubah di depan akhiran ini sehingga bentuknya 미끄러우니까."
  },
  "22b": {
    "structure": "V-(으)ㄴ 후에. Dengan nomina waktu gunakan bentuk seperti 식사 후에. Setelah ㄹ, ㄹ gugur sebelum ㄴ.",
    "context": "Buat urutan A selesai, lalu B. Tenaga waktu lampau bisa terbaca dari predikat akhir.",
    "contrast": "점검한 후에 출발해요 = setelah pengecekan. 점검하기 전에 출발해요 = sebelum pengecekan.",
    "prompt": "손을 ___ 간식을 먹었습니다. Urutannya cuci tangan dahulu.",
    "answer": "씻은 후에",
    "distractor": "씻기 전에",
    "reason": "씻은 후에 menempatkan makan setelah cuci tangan."
  },
  "23a": {
    "structure": "V kini -는데, A kini -(으)ㄴ데, 있다/없다 -는데, nomina -인데. Bentuk lampau umumnya -았/었는데.",
    "context": "Cari informasi latar sebelum permintaan atau pertanyaan. Jadikan klausa pertama sebagai konteks, lalu baca responsnya.",
    "contrast": "길을 잃었는데 도와주실래요? memberi konteks. 길을 잃어서 늦었어요 menyatakan akibat yang jelas.",
    "prompt": "처음 방문한 사람: 이 근처가 ___ 은행이 어디예요? (낯설다)",
    "answer": "낯선데",
    "distractor": "낯설는데",
    "reason": "낯설다 adalah adjektiva. ㄹ gugur dan bentuknya 낯선데."
  },
  "23b": {
    "structure": "Akhiran -지요? atau -죠? meminta konfirmasi atau mengajak lawan bicara menyetujui hal yang dianggap mungkin diketahui. N-(이)지요?.",
    "context": "Tanya apakah ini pertanyaan baru atau konfirmasi atas dugaan. Penanda seperti 맞나요? atau 다시 확인 sering memberi petunjuk.",
    "contrast": "내일 쉬지요? mengecek hari libur. 내일 쉬어요? dapat meminta informasi langsung.",
    "prompt": "상대가 전에 알려 준 내용을 확인합니다. 회의가 두 시___?",
    "answer": "지요",
    "distractor": "거든요",
    "reason": "Nomina 두 시 diikuti 지요 untuk konfirmasi. 거든요 menjelaskan alasan atau latar."
  },
  "24a": {
    "structure": "V + -(으)려고 + tindakan utama. Bentuk ini menandai tujuan. Orang yang punya tujuan biasanya juga melakukan tindakan utama.",
    "context": "Cari apa yang dilakukan untuk mencapai tujuan. Tujuan tidak harus sudah tercapai.",
    "contrast": "돈을 보내려고 은행에 갔어요 = pergi agar bisa transfer. 돈을 보냈기 때문에 … = karena sudah transfer.",
    "prompt": "서류를 ___ 사무실로 갔어요. Tujuannya menyerahkan dokumen.",
    "answer": "내려고",
    "distractor": "냈으니까",
    "reason": "내려고 menyatakan maksud berangkat. 냈으니까 menyatakan penyerahan sudah terjadi."
  },
  "24b": {
    "structure": "V/A-(으)면 되다 menyatakan syarat yang cukup. 가방은 가벼우면 돼요 berarti “Yang penting tasnya ringan.” Untuk menanyakan prosedur, gunakan 어떻게 하면 돼요?",
    "context": "Cari respons yang menyederhanakan proses, seperti “cukup isi bagian ini saja”.",
    "contrast": "여기에 쓰면 돼요 = cukup tulis di sini. 써야 돼요 = wajib tulis, tanpa menyiratkan itu saja cukup.",
    "prompt": "이 칸만 ___ 접수가 끝나요. Cukup isi kotak ini saja.",
    "answer": "쓰면",
    "distractor": "썼으니까",
    "reason": "쓰면 menghubungkan tindakan yang cukup dengan hasil proses."
  },
  "25a": {
    "structure": "V + -(으)러 diikuti verba gerak seperti 가다, 오다, 다니다. Dasar akhir ㄹ memakai -러, misalnya 만들러.",
    "context": "Cari tujuan suatu perpindahan. Kalau kegiatan utama bukan gerak, pakai -(으)려고 atau -기 위해 sesuai konteks.",
    "contrast": "배우러 왔어요. 배우려고 매일 복습해요. Kata kerja kedua 복습하다 bukan verba gerak.",
    "prompt": "아직 답을 몰라요. 직원에게 ___ 사무실에 왔어요. (Tujuannya bertanya.)",
    "answer": "물어보러",
    "distractor": "물어봐서",
    "reason": "물어보러 menunjukkan tujuan datang. 물어봐서 menyatakan alasan atau urutan yang tidak sesuai konteks."
  },
  "25b": {
    "structure": "V/A-기 때문에. N 때문에 menunjukkan sumber penyebab, sedangkan N(이)기 때문에 berarti karena berstatus N. Contoh 학생이기 때문에 berarti karena ia pelajar.",
    "context": "Untuk soal dengan instruksi atau ajakan langsung berdasarkan sebab, pilih -(으)니까. K-Center menolak bentuk tersebut setelah -기 때문에. Untuk sebab yang berupa aktivitas menyita waktu, periksa -느라고.",
    "contrast": "비가 왔기 때문에 늦었어요 memakai sebab lampau. 비가 오는 바람에 늦었어요 menyoroti sebuah gangguan.",
    "prompt": "어제 도로가 ___ 회사 버스가 돌아갔습니다. Laporan sebab yang sudah terjadi.",
    "answer": "막혔기 때문에",
    "distractor": "막혔는 바람에",
    "reason": "Lampau dapat masuk sebelum -기 때문에. Jika memakai pola gangguan, bentuk dasarnya 막히는 바람에."
  },
  "26a": {
    "structure": "V/A-아도/어도 되다. 하다 → 해도 되다. Dengan kata kerja, tanyakan apakah tindakan diizinkan. Dengan kata sifat, tanyakan apakah suatu kondisi bisa diterima.",
    "context": "Cari bentuk bertanya izin, respons yang mengizinkan, atau aturan yang membolehkan tindakan.",
    "contrast": "들어가도 돼요? = boleh masuk? 들어가면 안 돼요 = dilarang masuk.",
    "prompt": "가: 이 자리에 ___? / 나: 네, 앉으셔도 됩니다.",
    "answer": "앉아도 돼요",
    "distractor": "앉아야 돼요",
    "reason": "Respons memberi izin. 앉아야 돼요 menanyakan atau menyatakan kewajiban untuk duduk."
  },
  "26b": {
    "structure": "V -는데, A -(으)ㄴ데, nomina -인데. Dalam fungsi kontras, konteks menunjukkan dua hal yang berlawanan.",
    "context": "Cek apakah klausa kedua sekadar permintaan setelah konteks atau menampilkan perbedaan nyata.",
    "contrast": "작은데 편해요 memberi kontras. 작은데 바꿔 주세요 lebih berfungsi memberi latar untuk permintaan.",
    "prompt": "제 고향은 지금 ___ 여기는 눈이 와요. (덥다)",
    "answer": "더운데",
    "distractor": "덥는데",
    "reason": "덥다 adalah adjektiva tidak beraturan ㅂ dan menjadi 더운데. Klausa kedua membandingkan cuaca."
  },
  "27a": {
    "structure": "V-는 mewatasi nomina untuk tindakan yang berlangsung atau menjadi kebiasaan. Dasar akhir ㄹ gugur, misalnya 만들다 → 만드는.",
    "context": "Tentukan waktu relatif terhadap nomina. V-(으)ㄴ biasanya tindakan selesai, V-(으)ㄹ tindakan yang akan datang.",
    "contrast": "만드는 빵 = roti yang sedang dibuat. 만든 빵 = roti yang sudah dibuat. 만들 빵 = roti yang akan dibuat.",
    "prompt": "지금 빵을 ___ 사람이 제 형이에요.",
    "answer": "만드는",
    "distractor": "만든",
    "reason": "지금 menunjukkan tindakan sedang berlangsung. 만든 akan menyoroti tindakan selesai."
  },
  "27b": {
    "structure": "V-아/어 봤어요 menyatakan pernah mencoba atau pernah melakukan. Negasinya bisa -아/어 본 적이 없어요.",
    "context": "Cari apakah pembicara membicarakan pengalaman sampai sekarang atau menawarkan orang lain untuk mencoba.",
    "contrast": "입어 봤어요 = sudah pernah mencoba. 입어 보세요 = silakan coba. 입어 보여요 tidak menyatakan pengalaman.",
    "prompt": "전에 한복을 ___? Saya ingin tahu pengalamanmu.",
    "answer": "입어 봤어요",
    "distractor": "입어 볼게요",
    "reason": "입어 봤어요? menanyakan pengalaman. 입어 볼게요 menyatakan komitmen pembicara untuk mencoba."
  },
  "28a": {
    "structure": "V-고 나서 menyatakan tindakan pertama selesai sebelum tindakan berikut. Akhiran waktu umumnya ada di klausa kedua.",
    "context": "Cari petunjuk bahwa langkah pertama benar-benar dituntaskan. Bandingkan dengan -(으)면서 jika bersamaan.",
    "contrast": "일을 끝내고 나서 전화해요 = telepon setelah selesai. 일하면서 전화해요 = menelepon sambil bekerja.",
    "prompt": "보고서를 다 ___ 팀장님께 보냈어요.",
    "answer": "쓰고 나서",
    "distractor": "쓰면서",
    "reason": "다 menandai penyelesaian. Laporan dikirim sesudah ditulis."
  },
  "28b": {
    "structure": "V-(으)ㄹ 줄 알다/모르다 menunjuk tahu cara atau tidak tahu cara. Dalam konteks lain, 줄 알았다 dapat mengungkapkan sangkaan.",
    "context": "Cari tema keahlian seperti menggunakan alat, berenang, dan menyetir. -는 줄 알았다 lebih khas dugaan tentang tindakan yang sedang terjadi.",
    "contrast": "운전할 줄 알아요 = tahu cara menyetir. 운전하는 줄 알았어요 = saya kira dia menyetir.",
    "prompt": "기계 사용법을 배워서 이제 혼자 작동시킬 줄 ___ .",
    "answer": "알아요",
    "distractor": "몰랐어요",
    "reason": "이제 dan hasil belajar menunjukkan tahu cara sekarang."
  },
  "29a": {
    "structure": "V-(으)ㄹ 수 있다/없다 menyatakan kemampuan atau kemungkinan. 수 ditulis terpisah.",
    "context": "Cek apakah kendala kemampuan, izin, jadwal, atau sarana. -(으)ㄹ 줄 알다 lebih fokus pada tahu cara.",
    "contrast": "수영할 줄 알아요, 하지만 수영장이 닫혀서 오늘은 수영할 수 없어요. Keahlian tetap ada walau tidak bisa sekarang.",
    "prompt": "정원이 다 차서 오늘은 이 강좌에 등록할 ___ .",
    "answer": "수 없어요",
    "distractor": "줄 알아요",
    "reason": "Kuota penuh menghalangi pendaftaran. 줄 알아요 berbicara tentang tahu cara mendaftar."
  },
  "29b": {
    "structure": "V/A-(으)면 안 되다. Pisahkan 안 dan 되다. Untuk kata sifat, 상자가 너무 작으면 안 돼요 berarti “Kotaknya tidak boleh terlalu kecil.” Bandingkan dengan 작아도 돼요 di Bab 26.",
    "context": "Jangan terkecoh oleh kata 돼요. Perhatikan apakah ada 안 dan apakah penghubungnya -아/어도 atau -(으)면.",
    "contrast": "찍어도 돼요 mengizinkan memotret. 찍으면 안 돼요 melarang memotret.",
    "prompt": "이곳은 촬영 금지입니다. 여기에서 사진을 ___ .",
    "answer": "찍으면 안 돼요",
    "distractor": "찍어도 돼요",
    "reason": "촬영 금지 menunjukkan larangan. 찍어도 돼요 berarti pemotretan dibolehkan."
  },
  "30a": {
    "structure": "V kini -는 것 같다, A kini -(으)ㄴ 것 같다, nomina -인 것 같다. Untuk tindakan selesai atau belum terjadi, gunakan -(으)ㄴ atau -(으)ㄹ sesuai konteks.",
    "context": "Tentukan jenis kata dan waktu dugaan. Cari apa yang dilihat, didengar, atau disimpulkan.",
    "contrast": "자는 것 같아요 = sepertinya sedang tidur. 잔 것 같아요 = sepertinya sudah tidur. 잘 것 같아요 = sepertinya akan tidur.",
    "prompt": "지금 아이 방에서 숨소리가 들려요. 아이가 ___ .",
    "answer": "자는 것 같아요",
    "distractor": "잘 것 같아요",
    "reason": "Petunjuk 지금 mendukung dugaan yang sedang berlangsung. 잘 것 같아요 mengarah ke perkiraan mendatang."
  },
  "30b": {
    "structure": "V-기 쉽다/어렵다. Benda atau tugas bisa menjadi topik yang dinilai mudah atau sulit dikerjakan.",
    "context": "Cari apakah soal menilai tingkat kesulitan tindakan atau menyatakan keinginan melakukan tindakan itu.",
    "contrast": "읽기 쉬워요 = mudah dibaca. 읽고 싶어요 = ingin membaca. 읽을 수 있어요 = bisa membaca.",
    "prompt": "글자가 너무 작아서 이 표는 ___ .",
    "answer": "읽기 어려워요",
    "distractor": "읽기로 했어요",
    "reason": "Ukuran huruf menjadi alasan kesulitan membaca. 읽기로 했어요 menyatakan keputusan."
  },
  "31a": {
    "structure": "A + -아/어 보이다, misalnya 작다 → 작아 보이다, 피곤하다 → 피곤해 보이다.",
    "context": "Gunakan untuk kesan berdasarkan penampilan, suara, atau tanda yang diamati. Tidak sama dengan V-아/어 보다 untuk mencoba.",
    "contrast": "피곤해 보여요 menyatakan tampak lelah. 쉬어 봐요 menyuruh mencoba beristirahat.",
    "prompt": "직접 입어 보지는 않았지만 이 작업복이 편해 ___ .",
    "answer": "보여요",
    "distractor": "봐요",
    "reason": "Pembicara menilai dari tampilan. 보여요 berasal dari 보이다, bukan pola mencoba."
  },
  "31b": {
    "structure": "A-게 membentuk keterangan cara atau hasil. 짧다 → 짧게, 깨끗하다 → 깨끗하게.",
    "context": "Cari kata kerja yang dijelaskan, misalnya 자르다 atau 정리하다. Bentuk A-(으)ㄴ menjelaskan nomina.",
    "contrast": "종이를 작게 잘라요 menjelaskan ukuran hasil potongan. 작은 종이를 잘라요 memilih kertas yang ukurannya kecil.",
    "prompt": "재단한 뒤 끈이 짧아야 합니다. 끈을 더 ___ 잘라 주세요.",
    "answer": "짧게",
    "distractor": "짧은",
    "reason": "Bentuk yang dibutuhkan menjelaskan hasil 자르다. 짧은 harus diikuti nomina."
  },
  "32a": {
    "structure": "V/A-잖아요, N-(이)잖아요. Waktu lampau dapat muncul, misalnya 했잖아요.",
    "context": "Pakai ketika pembicara mengingatkan fakta yang dianggap diketahui atau bisa sama-sama disadari. Dalam situasi tertentu terdengar menegur.",
    "contrast": "어제 공지했잖아요 = kan sudah diumumkan. 어제 공지했거든요 = sebabnya, kemarin sudah diumumkan.",
    "prompt": "가: 두 시에 시작한다고요? / 나: 네, 어제 같이 공지문을 ___ .",
    "answer": "봤잖아요",
    "distractor": "볼걸요",
    "reason": "두 orang sudah melihat pengumuman bersama. 볼걸요 menyatakan dugaan tentang tindakan mendatang atau belum pasti."
  },
  "32b": {
    "structure": "Gunakan verba transitif dengan -아/어 놓다 untuk menyatakan hasil tindakan yang sengaja dipertahankan. Untuk meminta orang melakukannya, gunakan -아/어 놓으세요.",
    "context": "Cari persiapan atau keadaan yang sengaja dibiarkan setelah tindakan. Pada -아/어 있다 yang disorot adalah keadaan subjek.",
    "contrast": "창문을 열어 놓았어요 = seseorang membuka dan membiarkannya terbuka. 창문이 열려 있어요 = jendelanya terbuka.",
    "prompt": "가: 환기를 계속해야 해요. 창문을 ___ . / 나: 네, 그렇게 할게요.",
    "answer": "열어 놓으세요",
    "distractor": "열려 있어요",
    "reason": "Permintaan mengarahkan tindakan dan hasilnya. 열려 있어요 mendeskripsikan keadaan dan umumnya memakai 창문이."
  },
  "33a": {
    "structure": "V kini -는 편이다, A kini -(으)ㄴ 편이다, 있다/없다 -는 편이다. Tulis 편 terpisah.",
    "context": "Cari perbandingan dengan kebiasaan umum atau penilaian moderat. Tidak harus ada pembanding eksplisit.",
    "contrast": "비싼 편이에요 menggolongkan relatif mahal. 비싸네요 menyatakan reaksi atas kesan baru.",
    "prompt": "다른 구내식당에 비해 이 식당은 조금 ___ .",
    "answer": "비싼 편이에요",
    "distractor": "비쌀 뻔했어요",
    "reason": "Frasa 비해 meminta penilaian relatif. 뻔하다 menyatakan sesuatu hampir terjadi."
  },
  "33b": {
    "structure": "V/A-거든요, N-(이)거든요. Bentuk lampau seperti 했거든요 boleh.",
    "context": "Biasanya terdengar dalam percakapan yang memberi alasan atau latar baru. Bedakan dari -거든 yang muncul sebagai penghubung syarat, seperti 도착하거든 연락해요.",
    "contrast": "오늘 일찍 가요. 약속이 있거든요 memberi sebab baru. 약속이 있잖아요 mengingatkan janji yang diasumsikan sudah diketahui.",
    "prompt": "가: 오늘 왜 더 일찍 왔어요? / 나: 첫 버스가 평소보다 빨리 ___ .",
    "answer": "왔거든요",
    "distractor": "올걸요",
    "reason": "Jawaban menjelaskan sebab kedatangan yang sudah terjadi. 올걸요 menyampaikan dugaan."
  },
  "34a": {
    "structure": "V/A-던데요 merujuk pada sesuatu yang berlaku ketika diamati. -았/었던데요 bisa merujuk pada peristiwa yang sudah selesai pada waktu yang diingat. Nomina memakai N-(이)던데요, misalnya 어제 보니 그곳은 공장이던데요. (Kemarin waktu saya lihat, ternyata tempat itu pabrik.)",
    "context": "Cari petunjuk pengalaman atau pengamatan lampau, bukan kesan yang baru muncul saat mengucapkan kalimat.",
    "contrast": "어제 가 보니 조용하던데요 = pengalaman kemarin. 지금 조용하네요 = kesan sekarang.",
    "prompt": "가: 어제 기숙사가 시끄러웠어요? / 나: 제가 있을 때는 ___ .",
    "answer": "조용하던데요",
    "distractor": "조용할게요",
    "reason": "Jawaban mengingat situasi saat pembicara di sana. -ㄹ게요 mengungkapkan komitmen pembicara."
  },
  "34b": {
    "structure": "Pernyataan verba kini -ㄴ다고 setelah vokal atau ㄹ yang gugur (온다고, 산다고), -는다고 setelah konsonan lain (먹는다고). A-다고 dan N-(이)라고. Lampau -았/었다고.",
    "context": "Identifikasi jenis ujaran asli. Bentuk kutipan pernyataan berbeda dari kutipan pertanyaan, perintah, atau ajakan.",
    "contrast": "쉬었다고 했어요 melaporkan “sudah istirahat”. 쉬자고 했어요 melaporkan ajakan untuk beristirahat.",
    "prompt": "동료가 “어제 쉬었어요”라고 말했습니다. 동료가 어제 ___ 했어요.",
    "answer": "쉬었다고",
    "distractor": "쉬자고",
    "reason": "Ujaran asli adalah pernyataan lampau. -자고 mengutip ajakan."
  },
  "35a": {
    "structure": "V + -ㅂ시다 sesudah vokal, -읍시다 sesudah konsonan. ㄹ gugur, misalnya 만들다 → 만듭시다.",
    "context": "Ajakan mencakup pembicara. Untuk instruksi yang dibebankan kepada lawan bicara saja, gunakan bentuk perintah yang sesuai.",
    "contrast": "정리합시다 = mari kita rapikan. 정리하세요 = silakan rapikan.",
    "prompt": "팀장이 같이 정리하자고 제안합니다. 다 같이 상자를 ___ . (옮기다)",
    "answer": "옮깁시다",
    "distractor": "옮기세요",
    "reason": "다 같이 dan konteks meminta ajakan bersama. 옮기세요 adalah instruksi untuk lawan bicara."
  },
  "35b": {
    "structure": "Tambahkan -ㄹ setelah vokal dan -을 setelah konsonan selain ㄹ. Jika sudah berakhir ㄹ, pertahankan satu ㄹ. Kata sifat juga bisa menunjukkan perkiraan. 이 일에 필요할 도구를 미리 준비했어요 berarti “Saya sudah menyiapkan alat yang kiranya akan diperlukan untuk pekerjaan ini.” 필요하다 → 필요할.",
    "context": "Cari apakah nomina akan digunakan, tindakan belum dilakukan, atau ada rencana.",
    "contrast": "쓸 공구 = alat yang akan dipakai. 쓴 공구 = alat yang sudah dipakai. 쓰는 공구 = alat yang biasa atau sedang dipakai.",
    "prompt": "아직 한 번도 쓰지 않았어요. 내일 ___ 장비를 미리 준비했어요.",
    "answer": "쓸",
    "distractor": "쓴",
    "reason": "내일 dan 미리 menunjuk pemakaian yang belum terjadi. 쓴 menunjukkan sudah dipakai."
  },
  "36a": {
    "structure": "V dasar vokal + -ㄴ, konsonan + -은, ㄹ gugur. 만들다 → 만든, 듣다 → 들은.",
    "context": "Cari tindakan yang sudah selesai dan mewatasi benda atau orang. Bentuk yang sama pada A bisa menyatakan sifat sekarang.",
    "contrast": "접수한 신청서 sudah diterima. 접수하는 신청서 menggambarkan tindakan berlangsung atau rutin.",
    "prompt": "이미 검수가 끝났습니다. 검수가 ___ 상품만 보내세요.",
    "answer": "끝난",
    "distractor": "끝날",
    "reason": "이미 menandai pemeriksaan selesai. 끝날 mengarah pada pemeriksaan yang belum selesai."
  },
  "36b": {
    "structure": "Tempel -겠- sebelum akhiran. Maknanya bisa tekad, kesediaan, dugaan, atau permintaan sopan, misalnya 도와주시겠어요?.",
    "context": "Periksa subjek dan konteks. Tekad biasanya dari pelaku yang menyatakan niat. Dugaan dapat mengenai orang lain atau keadaan. Setelah -았/었-, -겠- dapat menduga kejadian lampau.",
    "contrast": "제가 처리하겠습니다 = saya akan menangani. 많이 힘들었겠어요 = menduga bahwa sebelumnya berat. 도와주시겠어요? = meminta kesediaan.",
    "prompt": "가: 이 상자를 옮겨야 하는데 도와___? / 나: 네, 도와드릴게요.",
    "answer": "주시겠어요",
    "distractor": "드리겠어요",
    "reason": "Pembicara meminta bantuan dari lawan bicara. 드리겠어요 berarti posisi pemberi bantuan beralih ke pembicara."
  },
  "37a": {
    "structure": "V/A-아도/어도. Untuk nomina dengan 이다 gunakan 이어도/여도. Setelah 하다 gunakan 해도.",
    "context": "Klausa pertama adalah kondisi yang tidak mengubah hasil. Perhatikan apakah persoalan nyata atau pengandaian.",
    "contrast": "눌러도 안 켜졌어요 berarti tetap mati meski ditekan. 눌러 보니까 켜졌어요 melaporkan hasil percobaan.",
    "prompt": "전원 버튼을 여러 번 ___ 화면이 여전히 꺼져 있었어요.",
    "answer": "눌러도",
    "distractor": "누르자마자",
    "reason": "여전히 menandai hasil yang tidak berubah meski sudah ditekan. 누르자마자 menekankan waktu."
  },
  "37b": {
    "structure": "V-자고 하다 mengutip ajakan. Bentuk negatif ajakan berasal dari -지 말자 → -지 말자고 하다.",
    "context": "Lihat ujaran asli. Jika maksudnya “mari kita…”, gunakan -자고. Kalau menyuruh orang lain saja, pakai -(으)라고.",
    "contrast": "같이 먹자고 했어요 = mengajak makan. 먼저 먹으라고 했어요 = menyuruh makan dulu.",
    "prompt": "친구가 “같이 식당에 가자”라고 말했어요. 같이 식당에 ___ 했어요.",
    "answer": "가자고",
    "distractor": "가라고",
    "reason": "-자 pada ujaran asli menunjukkan ajakan, sehingga bentuk kutipannya 가자고."
  },
  "38a": {
    "structure": "V-(으)면서 menghubungkan tindakan serentak. A-(으)면서 menyandingkan sifat pada subjek yang sama. 이 가방은 가벼우면서 튼튼해요 berarti “Tas ini ringan sekaligus kuat.” 가볍다 → 가벼우면서.",
    "context": "Untuk tindakan serentak dengan -(으)면서, kedua pelaku sama. Jika dua orang melakukan tugas berbeda dalam rentang waktu yang bertumpang tindih, pilih -는 동안.",
    "contrast": "설명서를 읽으면서 메모해요 terjadi bersamaan. 읽다가 메모해요 mengalihkan fokus dari aktivitas pertama saat sedang berlangsung.",
    "prompt": "일과 통화를 동시에 하면 위험합니다. ___ 통화하지 마세요.",
    "answer": "작업하면서",
    "distractor": "작업하자마자",
    "reason": "Instruksi melarang dua tindakan bersamaan. -자마자 menghubungkan dua kejadian berurutan."
  },
  "38b": {
    "structure": "V-는 중이다 untuk proses yang sedang dikerjakan. Nomina aktivitas bisa langsung: 점검 중이에요.",
    "context": "Cari proses, misalnya 작업 중 atau kegiatan sekarang, bukan keadaan yang sudah dihasilkan.",
    "contrast": "수리하는 중이에요 = dalam proses memperbaiki. 수리해 놓았어요 = sudah diperbaiki dan siap/dibiarkan demikian.",
    "prompt": "지금 기사님이 기계를 ___ . 수리는 아직 끝나지 않았어요.",
    "answer": "고치는 중이에요",
    "distractor": "고쳐 놓았어요",
    "reason": "Proses belum selesai, sehingga -는 중이다 cocok."
  },
  "39a": {
    "structure": "V + -(으)라고 하다 untuk mengutip perintah. Perintah negatif -지 말라고 하다. Jangan tertukar dengan N-(이)라고 untuk pernyataan identitas.",
    "context": "Cari apakah ujaran asli berisi instruksi kepada orang lain. Periksa pula partikel subjek dan siapa pemberi instruksi.",
    "contrast": "닫으라고 했어요 = menyuruh menutup. 닫자고 했어요 = mengajak menutup bersama.",
    "prompt": "반장님이 “문을 닫으세요”라고 했어요. 반장님이 문을 ___ 했어요.",
    "answer": "닫으라고",
    "distractor": "닫는다고",
    "reason": "Ujaran asli berupa instruksi. 닫는다고 akan melaporkan pernyataan."
  },
  "39b": {
    "structure": "V-기 전에, atau N waktu + 전에, misalnya 퇴근 전에. Untuk pola biasa, jangan memasukkan -았/었- atau -겠- sebelum -기.",
    "context": "Cari kejadian B dilakukan sebelum A. Waktu narasi biasanya ditandai predikat utama.",
    "contrast": "퇴근하기 전에 정리했어요, bukan bentuk 퇴근했기 전에 untuk urutan ini. 퇴근한 후에 menggeser pekerjaan ke sesudah pulang.",
    "prompt": "어제 버스가 ___ 표를 샀어요. Tiket dibeli sebelum bus berangkat.",
    "answer": "출발하기 전에",
    "distractor": "출발했기 전에",
    "reason": "Akhiran lampau sudah ada pada 샀어요. 출발하기 전에 memberi titik acuan waktu."
  },
  "40a": {
    "structure": "Penggantian tindakan memakai V-는 대신에. Imbal balik juga menerima V-(으)ㄴ 대신에 untuk tindakan selesai dan A-(으)ㄴ 대신에 untuk sifat. N 대신(에) untuk mengganti nomina.",
    "context": "Cari dua pilihan, dua waktu, atau satu imbal balik. Perhatikan apakah tindakan pertama ditinggalkan atau justru menjadi bagian pertukaran.",
    "contrast": "걸어가는 대신에 버스를 탔어요 berarti bus menggantikan jalan kaki. 걸어가면서 전화했어요 berarti keduanya bersamaan.",
    "prompt": "오늘은 못 만나요. 오늘 ___ 토요일에 보기로 했어요.",
    "answer": "만나는 대신에",
    "distractor": "만나면서",
    "reason": "Sabtu menggantikan pertemuan hari ini. -면서 membutuhkan kejadian yang berlangsung bersamaan."
  },
  "40b": {
    "structure": "V kini sering memakai -나 보다, A kini umumnya -(으)ㄴ가 보다, N-인가 보다. Untuk lampau, -았/었나 보다 lazim dalam percakapan. Bentuk -는가 보다 juga ada, termasuk sesudah -었-.",
    "context": "Gunakan untuk menduga dari tanda atau informasi. Dalam pemakaian nyata beberapa bentuk seperti A-나 보다 juga muncul.",
    "contrast": "밖에 사람이 많나 봐요 menduga dari petunjuk. 밖에 사람이 많네요 bereaksi saat mengetahui langsung.",
    "prompt": "아무도 없고 불도 다 꺼졌어요. 모두 퇴근했___ 봐요.",
    "answer": "나",
    "distractor": "냐고",
    "reason": "퇴근했나 봐요 menyampaikan dugaan bahwa orangnya sudah pulang. -냐고 mengutip pertanyaan dan memerlukan predikat kutipan, misalnya 퇴근했냐고 물었어요."
  },
  "41a": {
    "structure": "V/A-거나 untuk alternatif. N-(이)거나 dengan kopula, sedangkan N(이)나 biasanya menghubungkan nomina langsung.",
    "context": "Cari petunjuk “atau”, yaitu dua pilihan yang tidak harus terjadi bersamaan.",
    "contrast": "읽거나 쉬어요 = membaca atau beristirahat. 읽고 쉬어요 = membaca lalu beristirahat.",
    "prompt": "쉬는 시간에는 음악을 듣___ 잠깐 자요. Dua pilihan kegiatan.",
    "answer": "거나",
    "distractor": "고 나서",
    "reason": "거나 memberi alternatif. -고 나서 mewajibkan urutan dari satu ke yang lain."
  },
  "41b": {
    "structure": "V/A-아야/어야 + hasil. 하다 → 해야. Di sini akhiran menunjukkan syarat yang diperlukan, bukan akhir kalimat kewajiban.",
    "context": "Cari hasil seperti -을 수 있다 pada klausa kedua. Hasil bergantung pada pemenuhan syarat pertama.",
    "contrast": "신청해야 참가할 수 있어요 = hanya jika mendaftar. 신청하면 참가할 수 있어요 = jika mendaftar, bisa ikut, tanpa penekanan sekuat -아야.",
    "prompt": "신청서를 반드시 ___ 참가할 수 있습니다.",
    "answer": "내야",
    "distractor": "내도",
    "reason": "반드시 menunjukkan syarat wajib. 내도 berarti “meskipun menyerahkan”."
  },
  "42a": {
    "structure": "V/A + -(으)ㄹ까 봐. Pola ini biasa menghubungkan kekhawatiran dengan antisipasi atau keputusan.",
    "context": "Cari tindakan berjaga-jaga. Sering kali dikhawatirkan justru sesuatu yang ingin dihindari.",
    "contrast": "늦을까 봐 일찍 나왔어요 = khawatir terlambat. 늦을까 해요 = mempertimbangkan untuk terlambat, yang sangat berbeda.",
    "prompt": "길을 ___ 지도를 미리 저장해 뒀어요.",
    "answer": "잃을까 봐",
    "distractor": "잃기로 해서",
    "reason": "Menyimpan peta adalah antisipasi jika tersesat. 잃기로 해서 menyatakan keputusan untuk tersesat."
  },
  "42b": {
    "structure": "Pertanyaan tak langsung dapat berupa V-느냐고, A-(으)냐고, N-(이)냐고. Dalam percakapan, -냐고 juga lazim pada verba. Lampau seperti 했느냐고 atau 했냐고.",
    "context": "Cari kata tanya pada ujaran asli atau bentuk pertanyaan ya/tidak. Pertanyaan tetap dikutip sebagai pertanyaan.",
    "contrast": "어디에 가느냐고 물었어요 = bertanya mau ke mana. 어디에 간다고 했어요 melaporkan pernyataan dan memerlukan konteks lain.",
    "prompt": "친구가 “지금 어디에 가요?”라고 물었어요. 지금 어디에 ___ 물었어요.",
    "answer": "가느냐고",
    "distractor": "가자고",
    "reason": "가느냐고 mengutip pertanyaan asli. 가자고 adalah ajakan."
  },
  "43a": {
    "structure": "V/A + -(으)ㄹ 텐데, dapat didahului -았/었- untuk dugaan lampau. Bentuk ini sering memberi latar bagi saran atau kontras.",
    "context": "Cari asumsi pembicara yang diikuti saran, kekhawatiran, atau sesuatu yang tidak terduga.",
    "contrast": "추울 텐데 따뜻하게 입으세요 menghubungkan dugaan dengan saran. 추우면 … memberi kondisi yang lebih netral.",
    "prompt": "밖은 추울 ___ 겉옷을 가져가세요. Nasihat didasarkan pada perkiraan cuaca.",
    "answer": "텐데",
    "distractor": "뻔해서",
    "reason": "텐데 cocok sebagai latar perkiraan. 추울 뻔해서 menyatakan dingin hampir terjadi."
  },
  "43b": {
    "structure": "V/A + -(으)ㄹ걸요 untuk dugaan tidak pasti. Tulis menempel. Bedakan dari V-ㄹ 걸 그랬어요 untuk penyesalan.",
    "context": "Cari respons atas dugaan lawan bicara, bukan keputusan pribadi. Konteks tentang sesuatu yang seharusnya dilakukan menunjukkan pola penyesalan yang berbeda.",
    "contrast": "아직 사무실에 있을걸요 = sepertinya masih di kantor. 전화할 걸 그랬어요 = seharusnya menelepon.",
    "prompt": "가: 지금 식당이 열려 있을까요? / 나: 오늘은 휴일이라 아마 ___ .",
    "answer": "닫혔을걸요",
    "distractor": "닫을게요",
    "reason": "Jawaban menebak keadaan toko. 닫을게요 merupakan komitmen pembicara untuk menutupnya."
  },
  "44a": {
    "structure": "V/A-아야겠어요/-어야겠어요. Dalam 이 상자는 좀 더 커야겠어요 (Kotak ini sepertinya perlu lebih besar), 크다 menjadi 커야겠어요. Pembicara menilai ukuran yang diperlukan.",
    "context": "Cari kesadaran atau keputusan yang baru ditarik dari keadaan. -아야 돼요 bisa sekadar menyebut kewajiban yang berlaku.",
    "contrast": "다시 확인해야겠어요 = saya rasa perlu mengecek lagi. 꼭 확인해야 돼요 = wajib mengecek.",
    "prompt": "가: 수량이 기록과 달라요. / 나: 그럼 제가 다시 ___ .",
    "answer": "확인해야겠어요",
    "distractor": "확인했어야 했는데요",
    "reason": "Pembicara memutuskan untuk mengecek setelah mendapat informasi. Bentuk kedua menyesalkan langkah yang semestinya sudah dilakukan."
  },
  "44b": {
    "structure": "V-도록 + tindakan utama untuk tujuan atau hasil yang diupayakan. Dalam konteks lain -도록 juga bisa menyatakan batas atau tingkat.",
    "context": "Cari hasil yang hendak dicapai, misalnya semua orang bisa membaca atau mendengar. Pelaku tujuan bisa berbeda dari pelaku tindakan utama.",
    "contrast": "모두 볼 수 있도록 화면을 키워요 = besarkan layar agar semua melihat. 화면을 키우도록 하세요 memberi instruksi.",
    "prompt": "뒤에 앉은 사람도 볼 수 ___ 화면을 더 크게 해 주세요.",
    "answer": "있도록",
    "distractor": "있느라고",
    "reason": "Ada tujuan agar orang di belakang bisa melihat. -느라고 mengaitkan aktivitas penyebab dengan dampaknya."
  },
  "45a": {
    "structure": "V + -(으)ㄹ까 하다 untuk rencana yang masih dipertimbangkan. Bentuk lampau -ㄹ까 했어요 menempatkan pertimbangan di masa lalu.",
    "context": "Cari petunjuk seperti 아직 안 정했어요 atau 생각 중이에요. Untuk keputusan yang sudah bulat, perhatikan -기로 하다.",
    "contrast": "갈까 해요 = sedang mempertimbangkan pergi. 가기로 했어요 = sudah memutuskan pergi.",
    "prompt": "아직 결정하지 않았지만 주말에 시장에 ___ .",
    "answer": "갈까 해요",
    "distractor": "가기로 했어요",
    "reason": "아직 결정하지 않았지만 menegaskan rencana belum pasti."
  },
  "45b": {
    "structure": "V-지 말고 + alternatif. Negasi mengarahkan agar tindakan pertama diganti dengan tindakan kedua.",
    "context": "Cari dua bentuk tindakan dan tentukan mana yang dilarang, mana yang disarankan.",
    "contrast": "앉지 말고 서세요 berarti jangan duduk, berdirilah. 앉지 마세요 hanya melarang duduk.",
    "prompt": "전화로 묻지 ___ 직접 담당자에게 문의하세요.",
    "answer": "말고",
    "distractor": "못하고",
    "reason": "Kalimat memberikan pengganti yang jelas. 못하고 menandakan tidak mampu atau tidak berhasil, bukan instruksi untuk mengganti tindakan."
  },
  "46a": {
    "structure": "V-(으)ㄴ 적이 있다/없다. 적 adalah nomina terikat dan ditulis terpisah. Bentuk seperti 가 본 적이 있어요 menekankan pengalaman mencoba.",
    "context": "Cari pernah atau belum pernah sebelum sekarang. Jika pertanyaan “sudah berapa lama sejak?”, gunakan -(으)ㄴ 지.",
    "contrast": "여기에서 일한 적 있어요 = pernah bekerja di sini. 여기에서 일한 지 두 달 됐어요 = sudah dua bulan sejak mulai.",
    "prompt": "아직 한 번도 선박에서 ___ .",
    "answer": "일한 적이 없어요",
    "distractor": "일한 지 없어요",
    "reason": "한 번도 membutuhkan penyangkalan pengalaman. -(으)ㄴ 지 menandai selang waktu dan biasa diikuti durasi."
  },
  "46b": {
    "structure": "V/A-게 하다 dapat membuat sesuatu menjadi suatu keadaan atau menyebabkan seseorang melakukan sesuatu.",
    "context": "Periksa pelaku utama dan siapa yang melakukan tindakan setelah diarahkan. Kehadiran pelaku berbeda merupakan petunjuk penting.",
    "contrast": "팀장이 직원에게 점검하게 했어요 menyatakan instruksi agar karyawan yang memeriksa. 직원이 점검하게 됐어요 menyatakan perubahan keadaan karyawan.",
    "prompt": "관리자가 직원에게 먼저 준비물을 ___ 했어요. Petugas yang memeriksa.",
    "answer": "확인하게",
    "distractor": "확인하면서",
    "reason": "-게 하다 menyatakan pengelola menyebabkan petugas melakukan pengecekan. -면서 berarti “sambil”."
  },
  "47a": {
    "structure": "V-는 동안(에) untuk rentang kegiatan, N + 동안 untuk durasi, misalnya 한 시간 동안. 에 sering opsional.",
    "context": "Cek dua peristiwa yang bertumpang tindih. Subjek boleh berbeda. Latar waktu lampau bisa muncul pada predikat akhir dalam pola V-는 동안.",
    "contrast": "아기가 자는 동안 청소했어요 = bersamaan. 아기가 잠들자마자 청소했어요 menyoroti awal segera setelah tertidur.",
    "prompt": "동료가 손님을 ___ 제가 서류를 준비했어요. Aksi berjalan bersamaan.",
    "answer": "안내하는 동안",
    "distractor": "안내하자마자",
    "reason": "동안 menunjuk rentang waktu. -자마자 menunjuk kejadian kedua segera sesudah kejadian pertama."
  },
  "47b": {
    "structure": "V-기로 하다 untuk keputusan. Negasi berada pada tindakan: 가지 않기로 했어요. Waktu keputusan ditandai pada 하다.",
    "context": "Cari pihak yang membuat keputusan dan tindakan yang bisa dipilih. Predikat keadaan murni biasanya tidak cocok sebagai isi keputusan tanpa perubahan bentuk.",
    "contrast": "키가 크기로 했어요 janggal sebagai keputusan soal tinggi badan. 운동하기로 했어요 dapat dipilih. 쉬기로 했어요 = sudah memutuskan istirahat.",
    "prompt": "오늘은 만나지 않고 토요일에 만나기로 합의했어요. 오늘은 ___ 했어요.",
    "answer": "만나지 않기로",
    "distractor": "만났기로",
    "reason": "-지 않기로 menyatakan keputusan untuk tidak bertemu. Bentuk lampau keputusan terletak pada 했어요."
  },
  "48a": {
    "structure": "A-아/어지다 menyatakan perubahan keadaan. 커지다 berasal dari 크다. Bentuk ini juga punya penggunaan pasif pada sejumlah verba.",
    "context": "Cari petunjuk perubahan seperti 점점 atau 이전보다. Saat menyatakan keinginan atas perubahan diri, 커지고 싶어요 dapat dipakai.",
    "contrast": "키가 커졌어요 = tinggi bertambah. 키가 커 보여요 = terlihat tinggi, belum tentu ada perubahan.",
    "prompt": "운동을 꾸준히 했더니 몸이 전보다 훨씬 ___ .",
    "answer": "건강해졌어요",
    "distractor": "건강해 보이기로 했어요",
    "reason": "전보다 menandai perubahan keadaan yang sungguh dialami."
  },
  "48b": {
    "structure": "V-는/(으)ㄴ 덕분에, A-(으)ㄴ 덕분에, N 덕분에. Perhatikan waktu pemicu, misalnya 도와준 덕분에 untuk bantuan yang sudah diberikan.",
    "context": "Pilih saat penyebab dihargai atau hasil dinilai menguntungkan. 탓에 lazim untuk menyalahkan penyebab hasil buruk.",
    "contrast": "동료 덕분에 끝냈어요 = berkat rekan. 동료 탓에 늦었어요 = terlambat gara-gara rekan.",
    "prompt": "팀원이 자료를 미리 보내 준 ___ 발표를 무사히 마쳤어요.",
    "answer": "덕분에",
    "distractor": "탓에",
    "reason": "무사히 menunjukkan hasil baik dan tindakan rekan dihargai. 탓에 bernada menyalahkan."
  },
  "49a": {
    "structure": "V/A-던 untuk pengalaman lampau yang diingat. V-았/었던 sering menyoroti pengalaman selesai atau jarak dari keadaan sekarang.",
    "context": "Pada verba, cari kebiasaan yang berulang atau tindakan yang sedang berlangsung pada titik masa lampau. Bedakan dari V-(으)ㄴ yang menunjukkan kejadian selesai.",
    "contrast": "읽던 책 = buku yang tadinya dibaca/belum selesai. 다 읽은 책 = buku yang sudah dibaca sampai selesai.",
    "prompt": "어제 반쯤 읽고 멈췄어요. 어제 ___ 책을 오늘 마저 읽을 거예요.",
    "answer": "읽던",
    "distractor": "다 읽은",
    "reason": "반쯤 dan 마저 menegaskan bacaan kemarin belum selesai."
  },
  "49b": {
    "structure": "V-느라고. Pada pola ujian biasanya tanpa -았/었- dan -겠-. ㄹ dasar gugur sebelum ㄴ, misalnya 만들다 → 만드느라고.",
    "context": "Untuk pola kegiatan manusia, cocokkan pelaku kedua bagian. 쓰느라고 memakai dasar 쓰-. Hasil seperti 못 했어요 melaporkan hal yang tidak sempat dilakukan.",
    "contrast": "제가 정리하느라고 전화를 못 받았어요. 동료가 정리했기 때문에 제가 늦었어요 memakai sebab netral ketika subjek berbeda.",
    "prompt": "저는 보고서를 ___ 전화를 못 받았어요. (만들다)",
    "answer": "만드느라고",
    "distractor": "만들었느라고",
    "reason": "ㄹ gugur dan tidak ada penanda lampau sebelum -느라고. Lampau ada pada 못 받았어요."
  },
  "50a": {
    "structure": "V-다가 umumnya menunjukkan satu aksi sedang berlangsung lalu terjadi perubahan atau aksi lain. Pada keadaan, 날씨가 흐리다가 맑아졌어요 berarti “Cuacanya sempat mendung lalu cerah.”",
    "context": "Bedakan peralihan dari sebab. Jika B adalah kegiatan berikutnya yang bisa dipilih, seperti berhenti berjalan untuk beristirahat, perintah atau ajakan dimungkinkan. Jika B adalah akibat yang tidak diniatkan, seperti terjatuh karena terus berlari, akhiri dengan laporan atau perkiraan. Untuk peralihan setelah A selesai, cek -았/었다가.",
    "contrast": "쓰다가 멈췄어요 = berhenti saat menulis. 썼다가 지웠어요 = menulis dulu, kemudian menghapus. 그렇게 뛰다가 넘어지겠어요 = kalau terus berlari begitu, kamu bisa jatuh. Kalimat terakhir berfungsi memperingatkan lewat perkiraan.",
    "prompt": "저는 보고서를 쓰는 도중에 잠시 일을 멈추고 전화를 받았어요. 보고서를 ___ 전화를 받았어요.",
    "answer": "쓰다가",
    "distractor": "다 쓴 후에",
    "reason": "도중에 berarti di tengah proses. Saya berhenti menulis untuk menjawab telepon. 다 쓴 후에 berarti setelah seluruh laporan selesai ditulis."
  },
  "50b": {
    "structure": "Pernyataan kini memakai V-ㄴ대요/는대요 (간대요, 먹는대요), A-대요 (작대요), N-(이)래요 (학생이래요). Lampau memakai -았/었대요. Untuk pertanyaan gunakan -느냬요/(으)냬요, juga -냬요 dalam percakapan. Suruhan memakai -(으)래요, ajakan memakai -재요.",
    "context": "Identifikasi bentuk ujaran asli sebelum memilih. Pertahankan waktu untuk pernyataan lampau, misalnya 못 잤대요.",
    "contrast": "쉰대요 = katanya dia libur. 쉬재요 = katanya mari istirahat. 쉬래요 = katanya disuruh istirahat.",
    "prompt": "친구가 “어제 잠을 못 잤어요”라고 했어요. 어제 잠을 ___ .",
    "answer": "못 잤대요",
    "distractor": "못 잤재요",
    "reason": "-대요 mengutip pernyataan. -재요 mengutip ajakan dan tidak dipakai untuk kutipan lampau ini."
  },
  "51a": {
    "structure": "V-았다가/었다가 menunjukkan aksi pertama sudah terlaksana, lalu beralih atau berbalik. 하다 → 했다가.",
    "context": "Cari tanda tindakan pertama selesai, seperti 다, lalu tindakan kebalikannya atau perubahan rencana.",
    "contrast": "열다가 멈췄어요 = berhenti ketika membuka. 열었다가 닫았어요 = dibuka lalu ditutup.",
    "prompt": "방이 너무 추워졌어요. 창문을 ___ 바로 닫았어요. Jendela sudah sempat terbuka.",
    "answer": "열었다가",
    "distractor": "열기 전에",
    "reason": "열었다가 menunjukkan tindakan membuka sudah terjadi lalu dibalik dengan menutup."
  },
  "51b": {
    "structure": "Ragam akrab memakai bentuk seperti 먹어, 했어, 가?, dan 가자. Ada beberapa akhiran kasual lain. Perubahan ragam tidak selalu sekadar menghapus 요.",
    "context": "Periksa hubungan sosial. Jangan menyimpulkan semua orang yang lebih muda otomatis cocok diajak bicara dengan 반말.",
    "contrast": "뭐 해? akrab. 뭐 해요? sopan percakapan. 무엇을 하십니까? formal dan menghormati subjek.",
    "prompt": "친한 친구에게 가볍게 물어봅니다. 지금 뭐 ___?",
    "answer": "해",
    "distractor": "하십니까",
    "reason": "Konteks meminta ragam akrab kepada teman dekat."
  },
  "52a": {
    "structure": "V/A-았어야/었어야 했는데. 하다 → 했어야 했는데. Kata sifat 크다 → 컸어야 했는데. 상자가 좀 더 컸어야 했는데 너무 작았어요 berarti “Seharusnya kotaknya lebih besar, tapi ternyata terlalu kecil.”",
    "context": "Cari akibat tindakan yang terlewat atau penyesalan. Rencana memperbaiki keadaan sekarang memakai -아야겠어요.",
    "contrast": "예약했어야 했는데 잊었어요 = seharusnya sudah pesan. 이제 예약해야겠어요 = sekarang saya rasa perlu pesan.",
    "prompt": "이미 자리가 다 찼어요. 어제 미리 ___ 깜빡했어요.",
    "answer": "예약했어야 했는데",
    "distractor": "예약해야겠는데",
    "reason": "Kalimat menyesalkan tindakan yang terlewat kemarin. -아야겠는데 mengarah pada pertimbangan sekarang."
  },
  "52b": {
    "structure": "V-(으)ㄴ 지 + durasi + 되다/넘다. Tulis 지 terpisah. ㄹ gugur jika bertemu ㄴ, misalnya 살다 → 산 지.",
    "context": "Cari “sejak” dan satuan waktu. Pertanyaan tertanam -는지/(으)ㄴ지 ditulis menempel.",
    "contrast": "한국에 온 지 1년 됐어요 = sudah setahun sejak datang. 언제 오는지 알아요? = tahu kapan dia datang?",
    "prompt": "입사한 ___ 벌써 두 달이 됐어요.",
    "answer": "지",
    "distractor": "적",
    "reason": "두 달이 됐어요 mengukur waktu sejak mulai bekerja. 적 dipakai untuk menyatakan pengalaman."
  },
  "53a": {
    "structure": "V-았/었더니 + temuan/hasil yang dialami setelah aksi. Dalam pemakaian umum subjek klausa pertama sering pembicara ketika menyampaikan pengalaman sendiri.",
    "context": "Cari pengamatan yang sudah terjadi. Reaksi lawan bicara dan fakta yang ditemukan memiliki subjek yang berbeda dari pelaku A. Akibat dapat dialami pelaku sendiri. Bandingkan dengan -아/어 보면 untuk perkiraan hasil jika dicoba.",
    "contrast": "열어 봤더니 비어 있었어요 menceritakan temuan. 열어 보면 알 수 있어요 menyatakan apa yang akan diketahui jika dicoba.",
    "prompt": "어제 상자를 ___ 안에 물건이 하나도 없었어요.",
    "answer": "열었더니",
    "distractor": "열면",
    "reason": "Ada tindakan lampau dan temuan sesudahnya. 열면 memberi syarat."
  },
  "53b": {
    "structure": "V-아/어 있다 menyatakan keadaan hasil, lazim dengan verba intransitif seperti 열리다, 켜지다, 앉다.",
    "context": "Periksa siapa atau apa yang berada dalam keadaan. Subjek sering benda yang berubah, tanpa objek tindakan.",
    "contrast": "문이 열려 있어요 = pintu terbuka. 제가 문을 열고 있어요 = saya sedang membuka pintu.",
    "prompt": "사람이 없는데 불이 계속 ___ .",
    "answer": "켜져 있어요",
    "distractor": "켜고 있어요",
    "reason": "불이 adalah subjek yang berada dalam keadaan menyala. 켜고 있어요 biasanya memerlukan orang yang menyalakannya."
  },
  "54a": {
    "structure": "V-도록 하다 untuk instruksi, upaya, atau memastikan tindakan. -도록 하세요 ialah instruksi sopan.",
    "context": "Cari struktur “pastikan melakukan”. Jika setelah -도록 ada tindakan lain, itu bisa menunjukkan tujuan.",
    "contrast": "확인하도록 하세요 = pastikan mengecek. 확인할 수 있도록 시간을 주세요 = beri waktu supaya bisa mengecek.",
    "prompt": "작업을 끝내면 사용한 도구를 반드시 제자리에 ___ 하세요.",
    "answer": "두도록",
    "distractor": "두느라고",
    "reason": "-도록 하세요 sesuai instruksi untuk memastikan alat dikembalikan. -느라고 tidak membentuk instruksi ini."
  },
  "54b": {
    "structure": "V-기 위해(서) untuk tujuan tindakan. N을/를 위해 untuk sasaran. Untuk tujuan berupa keadaan, bentuk seperti 건강해지기 위해 atau 건강을 위해 bisa dipilih sesuai maksud.",
    "context": "Biasanya tindakan utama dilakukan untuk suatu tujuan, dengan pelaku tujuan dan tindakan yang sama pada pola dasar. Bentuk -겠기 위해 tidak cocok untuk menyatakan rencana sederhana.",
    "contrast": "서류를 찾기 위해 갔어요 menyebut tujuan. 서류를 찾았기 때문에 … menyatakan sebab lampau.",
    "prompt": "내일 선물을 ___ 백화점에 갈 거예요.",
    "answer": "사기 위해",
    "distractor": "사겠기 위해",
    "reason": "Tujuan memakai dasar 사- + 기 위해. Rencana besok dinyatakan dengan 갈 거예요."
  },
  "55a": {
    "structure": "Untuk arti “sesuai”, gunakan V-는 대로 untuk acuan kini/berulang, V-(으)ㄴ 대로 untuk tindakan yang sudah terjadi, A-(으)ㄴ 대로 untuk keadaan, atau N대로. Pada arti waktu, gunakan V-는 대로.",
    "context": "Di Bab 55 HRD Korea, fungsi utama yang dipelajari adalah kesesuaian. Cari contoh, petunjuk, atau keadaan yang menjadi acuan. Jika B menunggu A sebagai pemicu waktu, barulah baca “begitu”.",
    "contrast": "설명한 대로 하세요 = lakukan seperti yang dijelaskan. 설명이 끝나는 대로 시작하세요 = mulai begitu penjelasan selesai. Penggunaan pertama membandingkan cara; penggunaan kedua mengatur kapan memulai.",
    "prompt": "어제 교육에서 배운 순서와 똑같이 작업해야 합니다. 어제 배운 ___ 작업하세요.",
    "answer": "대로",
    "distractor": "뒤에",
    "reason": "배운 대로 menyalin urutan yang diajarkan. 배운 뒤에 hanya berarti setelah belajar, tanpa menyatakan bahwa urutannya sama."
  },
  "55b": {
    "structure": "V/A + -(으)ㄹ 테니까 mengaitkan niat atau perkiraan pembicara dengan saran atau permintaan berikutnya. N-일 테니까.",
    "context": "Jika subjek pertama saya, sering menyatakan rencana sendiri. Jika subjek cuaca atau orang lain, sering menyatakan perkiraan.",
    "contrast": "제가 설명할 테니까 들어 주세요 = saya akan menjelaskan, jadi dengarkan. 설명했으니까 … memakai fakta yang sudah terjadi.",
    "prompt": "잠시 후 제가 순서를 ___ 잘 들어 주세요.",
    "answer": "설명할 테니까",
    "distractor": "설명했으니까",
    "reason": "잠시 후 memperlihatkan penjelasan belum berlangsung. Klausa kedua adalah instruksi."
  },
  "56a": {
    "structure": "V + -(으)ㄹ 뻔하다 untuk kejadian nyaris terjadi. Bentuk paling umum untuk insiden lampau adalah -(으)ㄹ 뻔했어요.",
    "context": "Cari petunjuk hampir, tetapi akhirnya tidak terjadi. Akibat yang benar-benar terjadi harus dibedakan.",
    "contrast": "넘어질 뻔했어요 = nyaris jatuh. 넘어졌어요 = jatuh betulan.",
    "prompt": "바닥에서 미끄러졌지만 손잡이를 잡아서 넘어지지 않았어요. ___ .",
    "answer": "넘어질 뻔했어요",
    "distractor": "넘어졌어요",
    "reason": "넘어지지 않았어요 memastikan jatuh tidak terjadi."
  },
  "56b": {
    "structure": "V-자마자 menyatakan A langsung diikuti B. Waktu biasanya ditunjukkan predikat B, seperti 문을 열자마자 나갔어요.",
    "context": "Cari petunjuk ada urutan dengan hampir tanpa jeda. Untuk dua aksi tumpang tindih, cek -는 동안 atau -면서.",
    "contrast": "도착하자마자 전화했어요 = langsung sesudah tiba. 도착하기 전에 전화했어요 = sebelum tiba.",
    "prompt": "도착한 직후에 보고했어요. 도착___ 보고했어요.",
    "answer": "하자마자",
    "distractor": "하기 전에",
    "reason": "직후 menandai tepat sesudah. 하기 전에 membalik urutan."
  },
  "57a": {
    "structure": "V kini -는 줄, A kini -(으)ㄴ 줄, N-인 줄. V-(으)ㄴ untuk aksi selesai dan V-(으)ㄹ untuk dugaan masa depan juga mungkin sesuai konteks.",
    "context": "Cari isi yang disangka atau belum diketahui. Bedakan dari V-(으)ㄹ 줄 알다 yang bicara kemampuan; bentuk lampau juga dapat ambigu bila konteks tidak lengkap.",
    "contrast": "아직 일하는 줄 알았어요 = saya kira masih bekerja. 기계를 쓸 줄 알아요 = saya tahu cara menggunakannya.",
    "prompt": "이미 퇴근했어요? 저는 아직 ___ 알았어요.",
    "answer": "일하는 줄",
    "distractor": "일할 줄",
    "reason": "아직 menyoroti sangkaan bahwa ia masih bekerja. 일할 줄 di sini dapat menggeser makna ke dugaan akan bekerja atau kemampuan."
  },
  "57b": {
    "structure": "V-게 되다 menyatakan perubahan, perkembangan, atau hasil keadaan. 되다 membawa penanda waktu, seperti 됐어요.",
    "context": "Cari perubahan karena penugasan, keadaan, atau perkembangan. Bentuk ini tidak menuntut keputusan pribadi.",
    "contrast": "일하게 됐어요 = akhirnya menjadi bekerja. 일하기로 했어요 = memutuskan bekerja. 일하게 했어요 = membuat orang lain bekerja.",
    "prompt": "회사에서 근무표를 바꿔서 다음 주부터 밤에 ___ .",
    "answer": "일하게 됐어요",
    "distractor": "일하게 했어요",
    "reason": "Perubahan jadwal membuat pembicara mendapat sif malam. 일하게 했어요 akan menunjukkan bahwa pembicara membuat orang lain bekerja."
  },
  "58a": {
    "structure": "N뿐만 아니라 ditulis menempel. V/A-(으)ㄹ 뿐만 아니라 menggunakan spasi. Klausa kedua sering memakai 도.",
    "context": "Cari dua fakta yang sama-sama ditambahkan. Perhatikan apakah kata sebelum 뿐 ialah nomina atau predikat.",
    "contrast": "한국어뿐만 아니라 영어도 = dua bahasa. 저렴할 뿐만 아니라 튼튼해요 = dua sifat.",
    "prompt": "이 작업화는 ___ 미끄럽지 않아요. (가볍다)",
    "answer": "가벼울 뿐만 아니라",
    "distractor": "가볍뿐만 아니라",
    "reason": "가볍다 perlu bentuk pewatas yang tepat, 가벼울, dengan perubahan ㅂ sebelum akhiran vokal."
  },
  "58b": {
    "structure": "V/A + -(으)면 좋겠다 untuk harapan. Bentuk -았/었으면 좋겠다 juga lazim, walau harapannya mengarah ke masa depan.",
    "context": "Cari kondisi ideal atau yang diinginkan, bukan ramalan kejadian. Waktu harapan dibaca dari konteks.",
    "contrast": "내일 비가 안 왔으면 좋겠어요 = semoga besok tidak hujan. 비가 안 올 것 같아요 = sepertinya tidak hujan.",
    "prompt": "소망을 말합니다. 다음 주에 가족을 만날 수 ___ .",
    "answer": "있으면 좋겠어요",
    "distractor": "있을 것 같아요",
    "reason": "Instruksi meminta harapan, sedangkan 있을 것 같아요 menyampaikan dugaan."
  },
  "59a": {
    "structure": "V/A-더라도 berarti hasil atau niat tetap berlaku meski sesuatu terjadi. Bentuk lampau seperti 늦었더라도 juga mungkin bergantung konteks.",
    "context": "Cari pengandaian yang diuji dengan tetap atau bagaimanapun. -아/어도 juga bisa menyatakan konsesi, jadi soal perlu petunjuk untuk membedakannya.",
    "contrast": "어렵더라도 계속하겠어요 = meski nanti sulit, akan terus. 어려우니까 쉬어요 = karena sulit, beristirahat.",
    "prompt": "시간이 더 ___ 끝까지 작업을 마치겠습니다. Bahkan kalau memakan waktu lebih lama.",
    "answer": "걸리더라도",
    "distractor": "걸리자마자",
    "reason": "Pembicara tetap akan menyelesaikan pekerjaan walaupun ada kendala. -자마자 menandai urutan langsung."
  },
  "59b": {
    "structure": "V serta 있다/없다 memakai -는지. Kata sifat lain memakai -(으)ㄴ지, seperti 작은지 dan 힘든지. Untuk nomina gunakan N인지. Semuanya menempel. Bentuk lampau memakai -았/었는지.",
    "context": "Orang menguap adalah fakta yang terlihat. Kurang tidur masih dugaan. Jika sebabnya sudah diketahui, 잠을 잘 못 자서 하품을 해요 menyatakan hubungan sebab secara langsung.",
    "contrast": "언제 입사했는지 알아요? berarti “Tahu kapan dia mulai bekerja?” Pertanyaannya tertanam sebelum 알아요. 입사한 지 1년 됐어요 berarti “Sudah setahun sejak masuk kerja.” 지 yang menunjukkan durasi ditulis terpisah.",
    "prompt": "이 가방이 너무 ___ 아이가 혼자 들지 못하네요. (무겁다, duga penyebabnya)",
    "answer": "무거운지",
    "distractor": "무겁는지",
    "reason": "Anak terlihat tidak mampu mengangkat tas sendirian. Berat tas masih dugaan. 무겁다 adalah kata sifat tak beraturan ㅂ, sehingga menjadi 무거운지."
  },
  "60a": {
    "structure": "V-는 바람에 menyatakan sebab yang biasanya tak diharapkan, dengan akibat negatif. Dalam bentuk yang diajarkan, gunakan dasar + -는 meski akibatnya lampau.",
    "context": "Ini lazim untuk gangguan nyata dengan dampak yang diperlakukan sebagai sudah terjadi atau pasti, sering negatif. Bentuk seperti 취소될 것 같아요 menyatakan dugaan yang belum pasti. Untuk dugaan semacam itu, -아서/어서 lebih alami. Subjek penyebab boleh berbeda dari pihak yang terdampak.",
    "contrast": "차가 고장 나는 바람에 늦었어요. 차가 고장 났기 때문에 늦었어요. Bedanya terletak pada pola bentuk dan nuansa akibat gangguan.",
    "prompt": "버스가 갑자기 ___ 저는 회의에 못 갔어요. (멈추다)",
    "answer": "멈추는 바람에",
    "distractor": "멈췄는 바람에",
    "reason": "Gunakan 멈추는 sebelum 바람에. -았/었- dapat dipakai pada alternatif 멈췄기 때문에, bukan 멈췄는 바람에 di pola dasar ini."
  },
  "60b": {
    "structure": "V + -(으)려면 memadatkan -(으)려고 하면. Ini menghubungkan tujuan dengan langkah atau syarat untuk mencapainya.",
    "context": "Cari klausa kedua yang menyebut prasyarat, cara, atau kebutuhan. Jika ada tindakan yang sudah diambil sebagai usaha, -(으)려고 atau -기 위해 lebih langsung.",
    "contrast": "등록하려면 서류가 필요해요 = kalau mau daftar, perlu dokumen. 등록하려고 서류를 준비해요 = menyiapkan dokumen untuk mendaftar.",
    "prompt": "보험금을 ___ 먼저 필요한 서류를 제출해야 합니다.",
    "answer": "받으려면",
    "distractor": "받자마자",
    "reason": "Menyerahkan dokumen adalah syarat sebelum memperoleh uang asuransi. -자마자 akan membuat penyerahan terjadi sesudah uang diterima."
  }
};

const extraBreakdowns = [
  {
    "structure": "V/A + -(으)ㄹ수록. Dasar vokal atau ㄹ memakai -ㄹ수록 dengan satu ㄹ, konsonan lain -을수록. Nomina dapat memakai -일수록.",
    "context": "Dua perubahan berjalan searah atau berlawanan dalam besaran. Cari 점점, 더, atau perbandingan yang bertahap.",
    "contrast": "배울수록 어려워져요 = semakin belajar, terasa semakin sulit. 배울 때 어려워요 = terasa sulit saat belajar, tanpa perbandingan bertahap.",
    "prompt": "경험이 ___ 작업이 점점 쉬워져요. Semakin banyak pengalaman.",
    "answer": "많을수록",
    "distractor": "많을 때",
    "reason": "점점 menunjukkan perubahan bertahap. 많을 때 hanya menunjuk waktu saat pengalaman banyak.",
    "form": "-(으)ㄹ수록"
  },
  {
    "structure": "Dasar V + -고자. Bentuk formal seperti 알리고자 합니다 dan 확인하고자 연락드렸습니다. Untuk menyatakan tujuan, jangan menaruh -았/었- atau -겠- di depan -고자.",
    "context": "Cari tindakan yang diniatkan. Pelaku yang memiliki maksud umumnya melakukan tindakan utama. Dalam soal standar, bentuk ini lazim dengan pernyataan formal, bukan instruksi kepada orang lain.",
    "contrast": "설명하고자 이메일을 보냈습니다 menyebut maksud saya mengirim surel. 설명하기 위해 이메일을 보냈어요 juga memberi tujuan dengan ragam yang lebih umum.",
    "prompt": "공식 안내. 변경 사항을 ___ 이 메일을 보냅니다.",
    "answer": "알리고자",
    "distractor": "알렸고자",
    "reason": "Tujuannya memberi tahu. Lampau tidak masuk ke bentuk V-고자.",
    "form": "-고자"
  },
  {
    "structure": "V-는 atau V-(으)ㄴ 탓에, A-(으)ㄴ 탓에, N 탓에. 있다/없다 memakai 있는/없는. Untuk menempatkan sebab di akhir, gunakan 탓이다.",
    "context": "Nuansanya menyalahkan sebab atau menilai hasilnya merugikan. Pilih bentuk pewatas sesuai waktu. Misalnya 온 탓에 untuk kejadian hujan lampau yang dipandang selesai.",
    "contrast": "교통 체증 탓에 늦었어요 memberi penilaian negatif. 교통 체증 때문에 늦었어요 memberi sebab yang lebih netral. 덕분에 lazim jika penyebabnya dihargai.",
    "prompt": "어젯밤에 잠을 못 잔 ___ 오늘 집중이 안 돼요.",
    "answer": "탓에",
    "distractor": "덕분에",
    "reason": "Kesulitan berkonsentrasi adalah akibat yang dirugikan, bukan sesuatu yang disyukuri.",
    "form": "-는/-(으)ㄴ 탓에 · N 탓에"
  },
  {
    "structure": "Gunakan V-는 통에 untuk aktivitas yang sedang mengganggu, V-(으)ㄴ 통에 untuk kejadian yang telah berlangsung. Pisahkan 통에 dari pewatasnya.",
    "context": "Menyoroti gangguan atau kekacauan yang membuat terjadi hasil buruk. Bentuk umum ini memakai -는, bahkan ketika predikat utama lampau.",
    "contrast": "사람들이 떠드는 통에 못 들었어요 menyoroti gangguan ribut. 떠들었기 때문에 못 들었어요 menyatakan sebab lampau secara lebih netral.",
    "prompt": "안내 방송을 들어야 했는데 사람들이 ___ 내용을 놓쳤어요.",
    "answer": "떠드는 통에",
    "distractor": "떠들었는 통에",
    "reason": "-는 통에 memakai 떠드는. Bentuk lampau -었- bisa muncul dalam 떠들었기 때문에.",
    "form": "-는/(으)ㄴ 통에"
  },
  {
    "structure": "주다 → 줬어요. 드리다 → 드렸어요 menghormati penerima dengan merendahkan tindakan pemberi. 주시다 → 주셨어요 menghormati pemberi.",
    "context": "Identifikasi pemberi dan penerima sebelum memilih akhiran. Partikel 께 lazim untuk penerima yang dihormati.",
    "contrast": "제가 선생님께 드렸어요 = saya memberi kepada guru. 선생님이 제게 주셨어요 = guru memberi kepada saya.",
    "prompt": "선생님께 제가 만든 카드를 ___ . Situasi formal, saya yang memberi.",
    "answer": "드렸어요",
    "distractor": "주셨어요",
    "reason": "Penerimanya guru dan subjeknya pembicara. -시- pada 주셨어요 justru menghormati subjek pemberi.",
    "form": "주다 · 드리다 · 주시다"
  },
  {
    "structure": "V/A-더니 menghubungkan keadaan atau tindakan yang diamati di masa lampau dengan perkembangan atau perubahan berikutnya.",
    "context": "Klausa pertama biasanya melaporkan apa yang disaksikan pembicara, sering tentang orang lain atau keadaan luar. -았/었더니 lazim ketika aksi yang sudah dilakukan pembicara menghasilkan temuan.",
    "contrast": "아침엔 흐리더니 지금은 맑아요 menceritakan perubahan cuaca. 창문을 열었더니 시원했어요 menceritakan temuan setelah tindakan sendiri.",
    "prompt": "아까 아이가 계속 울___ 지금은 조용히 잠들었어요.",
    "answer": "더니",
    "distractor": "자마자",
    "reason": "-더니 menghubungkan pengamatan tadi dengan keadaan sekarang. 울자마자 berarti “begitu mulai menangis”, tidak sesuai dengan 계속 dan peralihan waktu.",
    "form": "-더니"
  }
];
