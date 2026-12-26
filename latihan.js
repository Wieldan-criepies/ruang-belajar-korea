const practiceQuestions = [
  {
    "group": "Bentuk dan tujuan",
    "model": "보고서를 내일까지 마무리하겠습니다.",
    "rule": "Tekad atau kesediaan dari pembicara. Dalam pertanyaan seperti 도와주시겠어요?, bentuk ini juga dipakai untuk meminta kesediaan lawan bicara.",
    "prompt": "가: 이 보고서는 내일까지 마무리해야 합니다. 누가 맡을 수 있습니까? / 나: 제가 내일까지 ______.",
    "correct": 1,
    "options": [
      {
        "label": "마무리했겠어요",
        "reason": "Menduga bahwa pekerjaan sudah selesai, sehingga tidak menjawab tawaran untuk besok."
      },
      {
        "label": "마무리하겠습니다",
        "reason": "Pembicara menyatakan kesediaannya dalam ragam formal."
      },
      {
        "label": "마무리하더라고요",
        "reason": "Melaporkan pengamatan di masa lalu."
      },
      {
        "label": "마무리하자고 했어요",
        "reason": "Melaporkan sebuah ajakan. "
      }
    ]
  },
  {
    "group": "Bentuk dan tujuan",
    "model": "저 사람은 많이 피곤하겠어요.",
    "rule": "-겠- dapat menyampaikan dugaan berdasarkan keadaan. Perhatikan siapa yang mengalami keadaan dan petunjuk yang dimiliki pembicara.",
    "prompt": "가: 지훈 씨는 어젯밤에 세 시간밖에 못 잤대요. / 나: 지금 많이 ______.",
    "correct": 1,
    "options": [
      {
        "label": "피곤하기로 했어요",
        "reason": "Menyatakan keputusan, sedangkan rasa lelah bukan tindakan yang diputuskan."
      },
      {
        "label": "피곤하겠어요",
        "reason": "Dugaan tentang kondisi Jihun saat ini, berdasarkan informasi bahwa ia kurang tidur."
      },
      {
        "label": "피곤하라고 했어요",
        "reason": "Mengutip perintah, yang tidak cocok untuk keadaan lelah."
      },
      {
        "label": "피곤할게요",
        "reason": "Menyatakan komitmen pembicara dan tidak cocok untuk menduga kondisi Jihun."
      }
    ]
  },
  {
    "group": "Bentuk dan tujuan",
    "model": "늦지 않기로 했어요.",
    "rule": "Letakkan negasi sebelum -기로 하다. Waktu keputusan biasanya ditandai pada 하다. Kata kerja di depan -기로 menyebut isi keputusan.",
    "prompt": "두 사람이 상의한 끝에 회의 시간을 바꾸지 않기로 결정했습니다. Kalimat mana menyatakan keputusan itu?",
    "correct": 2,
    "options": [
      {
        "label": "회의 시간을 바꿨기로 했어요.",
        "reason": "Bentuk lampau masuk pada klausa isi keputusan. Gunakan 바꾸기로 untuk keputusan mengubah jam."
      },
      {
        "label": "회의 시간을 바꾸기로 하지 않았어요.",
        "reason": "Menyatakan tidak membuat keputusan untuk mengubahnya. Itu masih berbeda dari keputusan eksplisit untuk mempertahankan jam."
      },
      {
        "label": "회의 시간을 바꾸지 않기로 했어요.",
        "reason": "Isi keputusan adalah mempertahankan jam rapat. 했어요 menyatakan bahwa keputusan sudah dibuat."
      },
      {
        "label": "회의 시간을 바꾸지 말자고 했어요.",
        "reason": "Melaporkan usulan agar jam tidak diubah. Usulan belum tentu menjadi keputusan."
      }
    ]
  },
  {
    "group": "Bentuk dan tujuan",
    "model": "출발하기 전에 연락해 주세요.",
    "rule": "V-기 전에 menempatkan kejadian utama sebelum tindakan yang disebut. Waktu lampau dapat muncul pada predikat utama, seperti 출발하기 전에 연락했어요. Kata benda waktu juga bisa langsung diikuti 전에, misalnya 퇴근 전에.",
    "prompt": "Kami memeriksa daftar sebelum memasukkan barang ke truk. Pilih kalimat yang sesuai.",
    "correct": 0,
    "options": [
      {
        "label": "물건을 싣기 전에 목록을 확인했어요.",
        "reason": "Pemeriksaan lebih dulu. Bentuk lampau terletak pada 확인했어요."
      },
      {
        "label": "물건을 실은 후에 목록을 확인했어요.",
        "reason": "Pemeriksaan terjadi setelah barang dimuat."
      },
      {
        "label": "물건을 싣는 동안 목록을 확인했어요.",
        "reason": "Pemeriksaan terjadi selama pemuatan."
      },
      {
        "label": "물건을 실을수록 목록을 확인했어요.",
        "reason": "-(으)ㄹ수록 menyatakan perubahan seiring peningkatan, bukan dua kejadian yang berurutan."
      }
    ]
  },
  {
    "group": "Bentuk dan tujuan",
    "model": "분실을 막기 위해 이름표를 붙여요.",
    "rule": "V-기 위해(서) menjelaskan tujuan dari suatu tindakan. Untuk menyebut pihak atau hal yang diperjuangkan, gunakan N을/를 위해. Bentuk lampau atau rencana umumnya muncul pada predikat utama.",
    "prompt": "서류가 섞이지 않게 하려는 목적을 나타내세요. 서류가 섞이지 ______ 색깔별로 나눴어요.",
    "correct": 3,
    "options": [
      {
        "label": "않는 동안",
        "reason": "Menunjukkan rentang waktu, tanpa menyampaikan tujuan."
      },
      {
        "label": "않기 때문에",
        "reason": "Menunjukkan penyebab yang sudah dianggap berlaku, bukan hasil yang hendak dicapai."
      },
      {
        "label": "않기로 해서",
        "reason": "Menyatakan bahwa tindakan dilakukan karena suatu keputusan. Dokumen tidak bisa memutuskan agar dirinya tidak tercampur."
      },
      {
        "label": "않기 위해",
        "reason": "Membagi dokumen menurut warna dilakukan agar dokumen tidak tercampur."
      }
    ]
  },
  {
    "group": "Bentuk dan tujuan",
    "model": "의견을 듣고자 연락드렸습니다.",
    "rule": "V-고자 menyampaikan maksud dan sering muncul dalam bahasa resmi atau tertulis. Pelaku yang bermaksud biasanya juga melakukan tindakan utama. Gunakan dasar kata kerja tanpa penanda lampau atau -겠- sebelum -고자.",
    "prompt": "안전 교육 일정을 안내하려는 목적입니다. 안전 교육 일정을 ______ 이메일을 보냅니다.",
    "correct": 0,
    "options": [
      {
        "label": "안내하고자",
        "reason": "Tujuan pengirim adalah menyampaikan jadwal. Ragamnya cocok untuk email formal."
      },
      {
        "label": "안내했으려고",
        "reason": "Bentuk lampau tidak dipakai sebelum -(으)려고 untuk menyatakan tujuan ini."
      },
      {
        "label": "안내하느라고",
        "reason": "Menandakan kegiatan memberi informasi menyita waktu atau tenaga. Tidak menyatakan tujuan mengirim email di sini."
      },
      {
        "label": "안내하는 대로",
        "reason": "Bisa berarti segera setelah memberi tahu atau sesuai yang disampaikan, tetapi tidak menjelaskan tujuan email."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "도착하는 대로 연락 주세요.",
    "rule": "-는 대로 dapat berarti “begitu A terjadi”. Untuk arti “sesuai”, bentuk seperti 들은 대로 dan 명사+대로 juga bisa dipakai. Tentukan terlebih dulu hubungan waktunya atau apakah ada petunjuk yang diikuti.",
    "prompt": "소포를 받으면 기다리지 말고 바로 연락해 주세요. 소포를 ______ 연락해 주세요.",
    "correct": 1,
    "options": [
      {
        "label": "받을수록",
        "reason": "Mengandaikan ada peningkatan seiring paket diterima, tidak menyatakan tindakan segera."
      },
      {
        "label": "받는 대로",
        "reason": "Menyatakan agar penerima langsung menghubungi begitu paket diterima."
      },
      {
        "label": "받기 전에",
        "reason": "Mengubah urutan menjadi menghubungi sebelum paket diterima."
      },
      {
        "label": "받는 동안",
        "reason": "Berarti selama proses menerima, bukan setelah paket sampai."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "설명서대로 조립하세요.",
    "rule": "Untuk arti “sesuai”, tulis 대로 menempel pada kata benda, misalnya 설명서대로. Jika didahului bentuk pewatas kata kerja, tulis terpisah, misalnya 설명한 대로.",
    "prompt": "안내문에 적힌 순서와 똑같이 하라는 뜻입니다. ______ 진행하세요.",
    "correct": 2,
    "options": [
      {
        "label": "안내문에 적히는 대로",
        "reason": "Dapat merujuk pada apa yang sedang ditulis atau tindakan segera sesudahnya, sementara petunjuk di sini sudah tertulis."
      },
      {
        "label": "안내문에 적히기 전에",
        "reason": "Melakukan sebelum petunjuk tertulis."
      },
      {
        "label": "안내문에 적힌 대로",
        "reason": "Melakukan sesuai langkah yang tertulis."
      },
      {
        "label": "안내문에 적힌 탓에",
        "reason": "Menyatakan sebab yang dipandang negatif, bukan kesesuaian."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "기계가 멈추는 바람에 작업이 늦어졌어요.",
    "rule": "V-는 바람에 mengaitkan gangguan tak terduga dengan akibat yang biasanya merugikan. Yang menyebabkan gangguan boleh berbeda dari pihak yang mengalami akibat.",
    "prompt": "갑자기 엘리베이터가 고장 났어요. 엘리베이터가 ______ 저희가 약속에 늦었어요.",
    "correct": 3,
    "options": [
      {
        "label": "고장 났는 바람에",
        "reason": "Dalam pola dasar ini, bentuk yang dipakai adalah 고장 나는 바람에."
      },
      {
        "label": "고장 나고자",
        "reason": "Mengubah kerusakan menjadi sebuah tujuan, tidak cocok dengan konteks."
      },
      {
        "label": "고장 나기 위해",
        "reason": "Menyatakan tujuan agar lift rusak, tidak cocok dengan keterlambatan akibat gangguan."
      },
      {
        "label": "고장 나는 바람에",
        "reason": "Gangguan mendadak menyebabkan keterlambatan. Akhiran lampau sudah muncul pada 늦었어요."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "직원이 점검하는 동안 기다렸어요.",
    "rule": "V-는 동안(에) menandai kejadian yang berlangsung dalam rentang kegiatan lain. Subjek di kedua klausa bisa berbeda. Waktu keseluruhan biasa terbaca dari predikat utama.",
    "prompt": "기사가 20분 동안 장비를 점검했고, 그 시간에 손님은 밖에서 기다렸습니다. 기사가 장비를 ______ 손님은 밖에서 기다렸어요.",
    "correct": 0,
    "options": [
      {
        "label": "점검하는 동안",
        "reason": "Pemeriksaan dan menunggu berlangsung dalam rentang yang sama."
      },
      {
        "label": "점검하자마자",
        "reason": "Menempatkan aksi kedua langsung setelah pemeriksaan, padahal dilakukan selama pemeriksaan."
      },
      {
        "label": "점검하기 전에",
        "reason": "Menempatkan aksi kedua sebelum pemeriksaan."
      },
      {
        "label": "점검하느라고",
        "reason": "Mengaitkan kegiatan seseorang dengan dampak pada orang yang sama dalam pola ujian, sementara pelakunya berbeda."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "자료를 정리하느라고 전화를 못 받았어요.",
    "rule": "Pada bacaan ujian, V-느라고 biasanya memakai pelaku yang sama, tanpa -았/었- atau -겠- sebelum akhiran. Kesibukan di depan menjelaskan keterlambatan, kegagalan, atau usaha di belakang.",
    "prompt": "한 사람이 두 행동의 주체입니다. 저는 회의 자료를 ______ 친구의 전화를 못 받았어요.",
    "correct": 1,
    "options": [
      {
        "label": "준비했느라고",
        "reason": "Akhiran lampau tidak ditempatkan sebelum -느라고."
      },
      {
        "label": "준비하느라고",
        "reason": "Saya sibuk menyiapkan materi, akibatnya saya tidak bisa menjawab telepon."
      },
      {
        "label": "준비하고자",
        "reason": "Menyatakan tujuan. Gagal menjawab telepon bukan tindakan yang dilakukan untuk mempersiapkan materi."
      },
      {
        "label": "준비하라고",
        "reason": "Menandai instruksi dalam kutipan, tetapi di sini yang dibutuhkan adalah sebab."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "준비가 부족한 탓에 시간이 오래 걸렸어요.",
    "rule": "탓 mengaitkan hasil negatif dengan penyebab yang dinilai merugikan. Bentuknya bisa N 탓에, A-(으)ㄴ 탓에, atau V-는/-(으)ㄴ 탓에 sesuai waktu. -기 때문에 menyatakan sebab dengan nada lebih netral.",
    "prompt": "어제 알람을 켜지 않았어요. 그 잘못 때문에 아침에 늦었습니다. 알람을 ______ 지각했어요.",
    "correct": 2,
    "options": [
      {
        "label": "켜지 않았는 탓에",
        "reason": "Gunakan bentuk pewatas lampau 켜지 않은, bukan gabungan -았는 di sini."
      },
      {
        "label": "켜지 않기 위해",
        "reason": "Mengubah kelalaian menjadi tujuan dari keterlambatan."
      },
      {
        "label": "켜지 않은 탓에",
        "reason": "Bentuk -(으)ㄴ menunjukkan tindakan lampau yang tidak dilakukan dan 탓에 menyalahkan kelalaian itu."
      },
      {
        "label": "켜지 않자마자",
        "reason": "“Begitu …” membutuhkan pemicu waktu yang sesuai. Konteks meminta sebab keterlambatan yang dinilai sebagai kesalahan."
      }
    ]
  },
  {
    "group": "Waktu dan sebab",
    "model": "비가 왔기 때문에 일정이 바뀌었어요.",
    "rule": "-기 때문에 bisa memuat penanda lampau sebelum -기. Bandingkan 왔기 때문에, 오는 바람에, dan 온 탓에. Polanya berbeda walaupun ketiganya dapat diterjemahkan “karena”. Bentuk -는 통에 sering menyoroti keadaan yang mengganggu, misalnya 사람들이 떠드는 통에 안내를 못 들었어요 (karena orang-orang ribut, saya tidak mendengar pengumuman).",
    "prompt": "Laporan menyebut sebab netral yang sudah terjadi. 전날 밤 비가 많이 ______ 도로에 물이 고였습니다.",
    "correct": 3,
    "options": [
      {
        "label": "왔는 바람에",
        "reason": "Pola dasar V-는 바람에 memakai 오는 untuk 오다."
      },
      {
        "label": "왔는 탓에",
        "reason": "Untuk kejadian lampau yang selesai, bentuknya 온 탓에."
      },
      {
        "label": "왔는 통에",
        "reason": "Untuk -는 통에, gunakan dasar yang sesuai seperti 오는 통에 jika konteksnya gangguan."
      },
      {
        "label": "왔기 때문에",
        "reason": "Bentuk lampau 왔- sesuai dengan 전날 밤. -기 때문에 menyampaikan sebab secara netral."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "연습할수록 발음이 자연스러워져요.",
    "rule": "-(으)ㄹ수록 menyatakan perubahan yang sejalan dengan perubahan tindakan atau keadaan. Cari petunjuk derajat seperti 더 atau 점점, bukan sekadar kejadian bersamaan.",
    "prompt": "한국어로 더 많이 ______ 말하기가 점점 편해져요.",
    "correct": 0,
    "options": [
      {
        "label": "말할수록",
        "reason": "Semakin sering berbicara, semakin nyaman. Kedua bagian menunjukkan perubahan bertahap."
      },
      {
        "label": "말하면서",
        "reason": "“Sambil berbicara” menunjukkan dua tindakan bersamaan, tanpa hubungan “semakin”."
      },
      {
        "label": "말하기 전에",
        "reason": "“Sebelum berbicara” mengubah hubungan menjadi urutan waktu."
      },
      {
        "label": "말하자마자",
        "reason": "“Begitu berbicara” menunjukkan satu pemicu langsung, bukan perkembangan bertahap."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "작업복이 커 보이는데 바꿔 드릴까요?",
    "rule": "A-아/어 보이다 dipakai untuk menyatakan kesan yang tampak. -는데 bisa membuka konteks untuk tawaran atau pertanyaan berikutnya.",
    "prompt": "Saat melihat lengan baju teman, kamu ingin menyampaikan kesan bahwa bajunya tampak terlalu besar. 작업복이 좀 ______ 작은 걸로 바꿔 드릴까요?",
    "correct": 1,
    "options": [
      {
        "label": "크게 보면서",
        "reason": "“Sambil melihat” memakai 보다 sebagai tindakan melihat dan tidak membentuk kesan 커 보이다."
      },
      {
        "label": "커 보이는데",
        "reason": "Menyatakan kesan yang terlihat dan menghubungkannya dengan tawaran mengganti ukuran."
      },
      {
        "label": "커 보이다가",
        "reason": "Menunjukkan kesan awal kemudian berubah atau terputus, namun tidak ada perubahan semacam itu."
      },
      {
        "label": "큽니까",
        "reason": "큽니까? adalah pertanyaan formal yang sah dari 크다. Rumpang ini meminta kesan visual sebagai konteks sebelum tawaran, sehingga pertanyaan penuh tidak cocok di posisi ini."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "이름을 크게 써 주세요.",
    "rule": "A-게 dapat menjelaskan cara atau hasil suatu tindakan. 짧게 자르다 berarti memotong hingga pendek. 단정해 보이다 berarti terlihat rapi.",
    "prompt": "글씨가 너무 작습니다. 이름을 더 ______ 써 주세요.",
    "correct": 2,
    "options": [
      {
        "label": "크고",
        "reason": "Menghubungkan predikat “besar” dengan predikat lain, tanpa membentuk keterangan cara."
      },
      {
        "label": "커서",
        "reason": "Menunjukkan sebab atau rangkaian. Kalimat membutuhkan cara menulis."
      },
      {
        "label": "크게",
        "reason": "Menunjukkan bagaimana nama ditulis, dengan ukuran besar."
      },
      {
        "label": "큰",
        "reason": "Mewatasi kata benda, misalnya 큰 글씨, bukan langsung kata kerja 써 주세요."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "창문을 열어 놓으세요.",
    "rule": "열고 있어요 dapat menunjukkan tindakan membuka yang sedang berlangsung. 문이 열려 있어요 menggambarkan keadaan pintu. 문을 열어 놓으세요 meminta tindakan membuka dan membiarkannya terbuka.",
    "prompt": "가: 교실이 더워요. 창문을 잠깐 ______. / 나: 네, 그렇게 할게요.",
    "correct": 3,
    "options": [
      {
        "label": "열고 있어요",
        "reason": "Pernyataan tindakan yang sedang berlangsung, bukan permintaan."
      },
      {
        "label": "열려 있어요",
        "reason": "Deskripsi keadaan. Biasanya subjeknya 창문이, bukan objek 창문을."
      },
      {
        "label": "열어 놓았어요",
        "reason": "Pernyataan bahwa tindakan sudah dilakukan, sehingga jawaban janji kurang cocok."
      },
      {
        "label": "열어 놓으세요",
        "reason": "Instruksi membuka jendela dan membiarkannya terbuka, sesuai jawaban yang berkomitmen."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "이 식당은 비싼 편이네요.",
    "rule": "-(으)ㄴ 편이다 untuk adjektiva menyampaikan kecenderungan atau penilaian relatif. -네요 mencatat kesan saat ini. -잖아요 mengingatkan sesuatu yang dianggap sudah diketahui bersama.",
    "prompt": "가: 처음 와 봤는데, 다른 식당과 비교하면 가격이 ______. / 나: 네, 저도 그렇게 느꼈어요.",
    "correct": 0,
    "options": [
      {
        "label": "비싼 편이네요",
        "reason": "Menilai harga relatif mahal berdasarkan kesan baru. Cocok untuk orang yang baru datang."
      },
      {
        "label": "비싸잖아요",
        "reason": "Bernada mengingatkan hal yang biasanya dianggap diketahui. Konteks mengarah ke kesan baru."
      },
      {
        "label": "비쌀 뻔했어요",
        "reason": "Menyatakan keadaan nyaris terjadi, bukan penilaian harga saat ini."
      },
      {
        "label": "비싸라고 했어요",
        "reason": "Bentuk kutipan perintah tidak cocok untuk adjektiva 비싸다."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "차가 많이 막혔거든요.",
    "rule": "-거든요 memberi alasan atau informasi latar yang mungkin belum diketahui lawan bicara. Bandingkan -잖아요 untuk mengingatkan dan -던데요 untuk pengamatan yang diingat.",
    "prompt": "가: 왜 회의에 늦었어요? / 나: 오는 길에 사고가 나서 차가 많이 ______.",
    "correct": 1,
    "options": [
      {
        "label": "막혔잖아요",
        "reason": "막혔잖아요 bisa tepat jika lawan bicara sudah tahu soal kemacetan. Dalam dialog ini A baru meminta alasan, sehingga -거든요 lebih wajar."
      },
      {
        "label": "막혔거든요",
        "reason": "Menjelaskan alasan keterlambatan kepada orang yang baru menanyakannya."
      },
      {
        "label": "막힐걸요",
        "reason": "Menyampaikan dugaan tentang kemacetan, padahal ditanya alasan kejadian yang sudah lalu."
      },
      {
        "label": "막히네요",
        "reason": "Reaksi saat mengetahui kemacetan terjadi sekarang, sementara yang dijelaskan adalah perjalanan tadi."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "잠을 못 잤대요.",
    "rule": "-대요 menyingkat kutipan pernyataan. 비교: 자재요 berasal dari 자자고 해요 untuk ajakan tidur, sedangkan 자래요 berasal dari 자라고 해요 untuk perintah tidur. Bentuk past 못 잤대요 menyampaikan bahwa seseorang mengatakan ia tidak tidur.",
    "prompt": "민수 씨가 직접 “어제 잠을 못 잤어요”라고 말했습니다. Orang lain melaporkan pernyataan itu. 어제 잠을 ______.",
    "correct": 2,
    "options": [
      {
        "label": "못 잤네요",
        "reason": "Mengungkapkan reaksi atau kesimpulan, tanpa penanda bahwa informasi itu dikutip."
      },
      {
        "label": "못 잤재요",
        "reason": "Bentuk -재요 berasal dari ajakan -자고 해요 dan tidak cocok setelah bentuk lampau ini."
      },
      {
        "label": "못 잤대요",
        "reason": "Kutipan tidak langsung untuk pernyataan lampau: 못 잤다고 해요."
      },
      {
        "label": "못 잤으래요",
        "reason": "Bentuk kutipan perintah tidak cocok dengan laporan pernyataan lampau."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "버튼을 눌러도 화면이 켜지지 않았어요.",
    "rule": "-아/어도 menunjukkan hasil tetap berlaku meski kondisi tertentu terjadi. 누르다 menjadi 눌러. -더라도 cocok pula untuk konsesi, dengan nuansa pengandaian bergantung konteks.",
    "prompt": "버튼을 여러 번 눌렀지만 화면은 계속 꺼져 있었습니다. Afirmasi hasil yang tetap sama meskipun tombol ditekan. 버튼을 여러 번 ______ 화면이 켜지지 않았어요.",
    "correct": 3,
    "options": [
      {
        "label": "누르면",
        "reason": "Bentuk syarat biasa. Konteks menekankan upaya yang benar-benar dilakukan dan tidak menghasilkan perubahan."
      },
      {
        "label": "누르면서",
        "reason": "Menggambarkan dua aksi yang terjadi bersamaan, tanpa konsesi."
      },
      {
        "label": "누르니까",
        "reason": "누르니까 dapat gramatikal saat mengantar temuan setelah menekan tombol. Di sini yang diminta adalah konsesi: beberapa percobaan tidak mengubah hasil."
      },
      {
        "label": "눌러도",
        "reason": "Menggambarkan hasil yang tetap sama meski tombol sudah dicoba beberapa kali."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "작업하면서 휴대전화를 보지 마세요.",
    "rule": "-(으)면서 menunjukkan dua aksi bersamaan, biasanya oleh orang yang sama. -다가 umumnya mengarahkan pada perubahan di tengah aktivitas. Untuk mesin yang beroperasi, 작동 중일 때 menjelaskan keadaan mesin tanpa menyamakan pelakunya dengan operator.",
    "prompt": "직원 한 명이 일과 휴대전화 확인을 동시에 하지 않도록 안내합니다. ______ 휴대전화를 보지 마세요.",
    "correct": 0,
    "options": [
      {
        "label": "작업하면서",
        "reason": "Orang yang bekerja juga orang yang dilarang melihat ponsel. Kedua aktivitas dimaksud terjadi bersamaan."
      },
      {
        "label": "작업하더니",
        "reason": "Melaporkan kejadian yang diamati lalu perubahan. Tidak membentuk instruksi ini."
      },
      {
        "label": "작업하자마자",
        "reason": "Artinya “begitu selesai/mulai bekerja” sesuai konteks, dan tidak melarang dua aksi bersamaan."
      },
      {
        "label": "작업하려고",
        "reason": "Artinya “dengan maksud bekerja”, padahal sasaran larangannya adalah saat bekerja."
      }
    ]
  },
  {
    "group": "Kosakata kerja",
    "model": "사용한 식판은 퇴식구에 반납하세요.",
    "rule": "Kenali tindakan dan benda yang berpasangan. 배식대 tempat mengambil makanan, 퇴식구 tempat mengembalikan alat makan, 식수대 tempat mengambil air, dan 식권 kupon makan.",
    "prompt": "구내식당 안내. 식사를 마친 뒤 사용한 식판을 ______에 반납해 주세요.",
    "correct": 1,
    "options": [
      {
        "label": "배식대",
        "reason": "배식대 ialah meja untuk penyajian atau pembagian makanan. Petunjuk ini menyebut 반납, yaitu mengembalikan nampan."
      },
      {
        "label": "퇴식구",
        "reason": "Tempat pengembalian nampan dan alat makan setelah makan."
      },
      {
        "label": "식수대",
        "reason": "Tempat mengambil air minum."
      },
      {
        "label": "식권",
        "reason": "Kupon makan, bukan tempat pengembalian."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "오늘 만나는 대신에 토요일에 만나요.",
    "rule": "-는 대신에 menawarkan pengganti atau imbal balik. Dalam soal dialog, cek dua tindakan atau dua waktu yang dipertukarkan.",
    "prompt": "오늘은 약속을 취소했습니다. 두 사람이 토요일로 약속을 바꿨습니다. 오늘 ______ 토요일에 만나기로 했어요.",
    "correct": 2,
    "options": [
      {
        "label": "만나면서",
        "reason": "Menunjukkan dua tindakan bersamaan. Dua waktu di sini berbeda."
      },
      {
        "label": "만나야",
        "reason": "Menunjukkan syarat, seolah harus bertemu hari ini agar bisa menyepakati Sabtu."
      },
      {
        "label": "만나는 대신에",
        "reason": "Pertemuan pada Sabtu menggantikan pertemuan hari ini."
      },
      {
        "label": "만나자마자",
        "reason": "Menempatkan keputusan segera setelah pertemuan hari ini, padahal pertemuan itu batal."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "제가 지금 공구를 가져올게요.",
    "rule": "-(으)ㄹ게요 menyatakan komitmen pembicara yang ditujukan ke lawan bicara. -겠습니다 juga dapat menyatakan tekad, terutama dalam ragam formal. Jika dua bentuk sama-sama mungkin, gunakan petunjuk situasi dan ragam.",
    "prompt": "가: 줄자가 없네. / 나: 기다려요. 제가 지금 ______. Pilih komitmen langsung yang sesuai dengan gaya dialog.",
    "correct": 3,
    "options": [
      {
        "label": "가져오기로 했어요",
        "reason": "Melaporkan keputusan yang sudah dibuat, alih-alih janji spontan."
      },
      {
        "label": "가져와 있어요",
        "reason": "Tidak idiomatis untuk menyatakan janji akan membawakan barang."
      },
      {
        "label": "가져오고 있어요",
        "reason": "Menyatakan aksi membawa sedang berlangsung. Konteks menunjukkan pembicara baru menawarkan diri."
      },
      {
        "label": "가져올게요",
        "reason": "Janji langsung dari pembicara, selaras dengan ragam sopan sehari-hari dalam dialog."
      }
    ]
  },
  {
    "group": "Dialog dan konteks",
    "model": "선생님께 감사 편지를 드렸어요.",
    "rule": "드리다 merendahkan tindakan pembicara untuk menghormati penerima. 주셨어요 memakai penanda hormat untuk orang yang memberi. Cek siapa yang memberi dan siapa yang menerima sebelum memilih.",
    "prompt": "Saya menyerahkan surat kepada guru dengan bahasa hormat. 제가 선생님께 감사 편지를 ______.",
    "correct": 1,
    "options": [
      {
        "label": "주셨어요",
        "reason": "-(으)시- menghormati subjek pemberi, padahal pembicara sendiri adalah pemberinya."
      },
      {
        "label": "드렸어요",
        "reason": "Pembicara memberi kepada guru dan menggunakan bentuk hormat terhadap penerima."
      },
      {
        "label": "받았어요",
        "reason": "Artinya menerima. Arah pemberian jadi terbalik."
      },
      {
        "label": "보여 주셨어요",
        "reason": "Artinya memperlihatkan dengan menghormati pelaku. Konteksnya menyerahkan surat dan menghormati guru sebagai penerima."
      }
    ]
  }
];
