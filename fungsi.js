// Labels describe the specific reading selected, not every use of the spelling.
const wordClasses = {
 V:'Kata kerja',A:'Kata sifat',N:'Kata benda atau frasa nominal',
 VA:'Kata kerja atau kata sifat',VAN:'Kata kerja, kata sifat, atau nomina dengan bentuk khusus seperti 이다',
 Vplus:'Umumnya kata kerja. Beberapa kata sifat juga sesuai jika maknanya mendukung.',
 VI:'Verba intransitif yang menyisakan keadaan setelah tindakan selesai.',
 VN:'Kata kerja dengan -는 atau nomina dengan bentuk terpisah.'
};
const actors={
 one:'Satu predikat atau satu rangkaian tindakan. Tidak perlu mencocokkan dua subjek.',
 either:'Subjek boleh sama atau berbeda bila hubungan maknanya cocok.',
 same:'Dalam pola latihan ini, subjek kedua bagian sama. Sebutan kedua sering dihilangkan.',
 topic:'Topik dapat berbeda dari subjek. 은/는 juga bisa menonjolkan objek atau waktu.',
 exist:'Yang ada atau dimiliki biasanya bertanda 이/가. Pemilik dapat menjadi topik.',
 place:'Tempat bertanda 에. Orang atau benda yang berada di sana menjadi subjek.',
 free:'Pola ini tidak membatasi orang pertama, kedua, atau ketiga.',
 object:'Pelaku ditentukan oleh predikat. Yang bertanda 을/를 ialah objek atau tujuan.',
 listener:'Lawan bicara. Subjek ini biasanya tidak diucapkan.',
 us:'Kelompok yang mencakup pembicara dan pendengar.',
 honor:'Subjek yang dihormati. Bedakan penghormatan kepada pendengar melalui akhiran sopan.',
 partner:'Pendamping bertanda 하고. Pelaku utama bisa disebut terpisah.',
 me:'Saya atau kami sebagai pembicara. Subjek boleh tersirat.',
 plan:'Saya atau kami saat menyatakan rencana. Pendengar saat rencananya ditanyakan.',
 mod:'Subjek bagian yang menerangkan nomina atau menjadi isi kalimat dapat berbeda dari subjek utama.',
 other:'Pihak lain atau situasi di luar pembicara. Hindari dugaan tentang diri sendiri untuk fungsi ini.',
 observer:'Pembicara biasanya mengalami atau mengamati A. Lihat hasil sebenarnya di B.',
 sequence:'Ikuti pelaku yang menyelesaikan A. Untuk dua langkah sengaja, biasanya pelakunya sama.',
 quote:'Bedakan pembicara asli, subjek isi ujaran, dan orang yang melaporkan. Mereka dapat berbeda.',
 third:'Untuk dugaan ini, gunakan pihak ketiga atau keadaan. Hindari saya dan kamu sebagai subjek.',
 cause:'Pihak yang menyebabkan berbeda peran dari pelaku atau pihak yang terdampak.',
 shared:'Pihak yang membuat kesepakatan bersama. Salah satu bisa disebut dengan 하고 atau 와/과.',
 reaction:'A biasanya pengalaman saya. B memiliki subjek berbeda. A bisa pihak ketiga jika diamati dari awal sampai akhir.',
 belief:'Orang yang menyangka atau mengetahui dapat berbeda dari subjek isi sangkaan.',
 goal:'Pemilik tujuan biasanya pelaku langkah berikutnya. Jika B menyebut syarat berupa benda, subjek gramatikal bisa berbeda.',
 intent:'Pelaku berkehendak. Subjek sama atau kedua bagian mempertahankan topik yang sama.',
 giver:'Subjek adalah pemberi. 에게 atau 께 menandai penerima.',
 topicSame:'Subjek sama atau satu topik berkelanjutan. Biasanya pihak ketiga. Untuk sensasi pribadi, perhatikan sudut pandang orang yang mengalaminya.'
};
const temporal={
 nominal:['Nomina tidak berpenanda waktu.','Satu predikat. Waktu tampak pada kopula, misalnya 학생이었어요 atau 학생일 거예요.'],
 negative:['Nomina diikuti 이/가.','Satu predikat. 아니에요 sekarang, 아니었어요 lampau, 아닐 거예요 perkiraan.'],
 particle:['Frasa nominal, tanpa -았/었- atau -겠- pada partikel.','Predikat kalimat membawa waktu, termasuk lampau dan mendatang.'],
 exist:['Benda atau pemilik tidak dikonjugasikan.','있어요 sekarang, 있었어요 lampau, 있을 거예요 perkiraan. 없다 mengikuti pola serupa.'],
 single:['Tidak ada klausa awal wajib. Arahkan perhatian ke bentuk predikat.','Satu predikat. Waktu bisa lampau, kini atau mendatang melalui konjugasi yang sesuai.'],
 now:['Gunakan bentuk dasar tanpa -았/었- atau -겠- tambahan.','Tidak ada klausa kedua wajib. Tindakan diarahkan ke sekarang atau nanti, bukan laporan masa lalu.'],
 past:['-았/었- menandai peristiwa atau keadaan sebelumnya.','Satu predikat lampau. Jangan membacanya sebagai rencana mendatang.'],
 change:['Perubahan terjadi ketika dasar tak beraturan bertemu akhiran vokal.','Perubahan bunyi tidak menentukan waktu. Lihat akhiran lengkap untuk lampau, kini, atau mendatang.'],
 lexical:['Kata negatif mendahului verba atau sifat.','Satu predikat. Penanda waktu melekat pada predikat yang disangkal.'],
 bare:['Bentuk dasar tanpa -았/었- atau -겠- langsung sebelum pola.','Waktu utama ada di B. Lampau, kini atau mendatang mengikuti konteks.'],
 broad:['Bentuk dasar atau bentuk berpenanda waktu jika sesuai makna. Jangan menyamakan waktu mendatang dengan kewajiban memakai -겠-.','B dapat merujuk ke lampau, kini atau mendatang.'],
 because:['Bentuk dasar atau -았/었- untuk lampau. Hindari -겠- tepat sebelum pola.','B bisa lampau, kini atau mendatang. B menentukan waktu hasil atau pilihan.'],
 aux:['Untuk fungsi dasar, jangan sisipkan -았/었- atau -겠- pada dasar di depan penghubung.','Satu konstruksi. Waktu kini, lampau atau mendatang dinyatakan lewat unsur akhir dan konteks.'],
 future:['Gunakan -(으)ㄹ pada verba rencana.','Satu predikat berorientasi mendatang. Rencana lama perlu bentuk berbeda.'],
 guess:['Dugaan kini atau nanti memakai bentuk dasar. -았/었- sebelum bentuk dugaan dapat menunjuk masa lalu.','Satu predikat. Waktu yang diduga bisa berbeda dari waktu pembicara membuat dugaan.'],
 adj:['Sifat pada waktu acuan memakai -(으)ㄴ. Untuk sifat yang dikenang, periksa -던.','Waktu predikat utama bebas sesuai konteks, termasuk lampau dan mendatang.'],
 when:['-(으)ㄹ 때 untuk waktu acuan, -았/었을 때 saat menekankan pengalaman atau keadaan selesai.','B dapat terjadi dulu, kini atau nanti.'],
 ongoing:['Gunakan -는 tanpa -았/었- atau -겠- untuk proses atau kebiasaan relatif terhadap waktu acuan.','Predikat utama dapat lampau, kini atau mendatang.'],
 ongoingAux:['V-는 menandai proses pada saat acuan.','중이에요 sekarang, 중이었어요 lampau, 중일 거예요 perkiraan.'],
 found:['Tindakan yang memicu temuan memakai bentuk dasar tanpa -았/었- dan -겠-.','Temuan aktual kini atau lampau. Hindari ramalan masa depan.'],
 complete:['V-(으)ㄴ menunjukkan sudah terjadi pada titik acuan. Jangan sisipkan -았/었- atau -겠-.','B boleh lampau, kini atau mendatang. Selesai di A tidak selalu berarti sebelum hari ini.'],
 motion:['Tujuan positif dengan verba tindakan. Hindari -았/었-, -겠-, dan verba gerak dasar seperti 가다 sebagai tujuan itu sendiri.','Pakai verba perpindahan seperti 가다, 오다 atau 다니다. Waktunya bebas.'],
 nouncause:['N 때문에 menyebut sumber sebab. N(이)기 때문에 berarti karena berstatus N.','Predikat akibat dapat lampau, kini atau mendatang.'],
 experience:['Tindakan yang dicoba memakai -아/어 tanpa penanda waktu.','Pengalaman memakai 봤다. Bentuk mendatang biasanya berarti mencoba, bukan melaporkan pengalaman.'],
 skill:['-(으)ㄹ di sini bagian bentuk tetap. Jangan tambahkan -았/었- pada tindakan untuk menyatakan kemampuan dulu.','Lampau, kini atau mendatang mengikuti verba akhir seperti 알다 atau 있다.'],
 possibility:['Kemungkinan masa lalu dapat memakai -았/었을 수 있다. Untuk sekarang atau nanti gunakan -(으)ㄹ 수 있다.','Predikat utama menilai kemungkinan. Jangan menyamakan -(으)ㄹ dengan masa depan saja.'],
 relative:['V-는 untuk proses, V-(으)ㄴ untuk aksi selesai, A-(으)ㄴ untuk keadaan. Pilih sesuai bentuk khusus pada kartu.','Waktu keseluruhan bisa lampau, kini atau mendatang mengikuti predikat utama.'],
 memory:['Pengamatan terjadi sebelumnya. -았/었던데요 dapat menyoroti kejadian yang telah selesai saat diamati.','Bentuk akhir menyampaikan ingatan sekarang, bukan ramalan.'],
 quoted:['Isi ujaran dapat memuat waktu sendiri, misalnya 간다고, 갔다고 atau 갈 거라고. Sesuaikan bentuk dengan jenis ujaran.','Waktu pelaporan terpisah. Contohnya 해요, 했어요 atau 할 거예요. Bentuk singkat -대요 melaporkan sekarang.'],
 requestquote:['Isi perintah atau ajakan memakai dasar tindakan tanpa -았/었- atau -겠-.','Waktu melekat pada verba pelaporan. 했어요 dapat melaporkan instruksi lama. Bentuk singkat -래요 dan -재요 melaporkannya sekarang.'],
 projected:['-(으)ㄹ menunjuk hal yang diproyeksikan dari titik acuan. Hindari -겠- sebelum pewatas.','Predikat utama boleh lampau walaupun tindakan yang diterangkan belum terjadi.'],
 infer:['Entri -나 보다 mencatat V-나, 있나, 없나 serta -았/었나 dan -겠나 (못 참겠나 봐요). Untuk sifat dan nomina, bedakan pola terkait A-(으)ㄴ가 봐요 dan N인가 봐요.','Dugaan berlandaskan petunjuk saat diamati. Waktu pengamatan dan keadaan yang diduga bisa berbeda.'],
 worry:['Gunakan -(으)ㄹ atau -았/었을 untuk dugaan lampau. Jangan menumpuk -겠- di depannya.','B bergantung konteks. Bisa respons dulu, keadaan kini atau rencana berikutnya.'],
 need:['Gunakan bentuk dasar untuk menilai kebutuhan sekarang.','-겠- sudah menyatakan penilaian. Penyesalan atas yang terlewat dibahas pada Bab 52.'],
 completedAux:['V-(으)ㄴ tanpa -았/었- tambahan menyatakan pengalaman yang telah terjadi.','있다 atau 없다 menilai ada tidaknya pengalaman sampai titik acuan.'],
 memoryMod:['-던 mengingat proses atau kebiasaan lama. -았/었던 menonjolkan pengalaman sebelumnya.','B dapat terjadi dulu, sekarang atau nanti.'],
 finished:['-았/었다가 menegaskan A selesai sebelum beralih.','B menandai waktu utama. Untuk rencana, misalnya 들렀다가 갈게요.'],
 regret:['-았/었어야 menunjukkan hal yang seharusnya terjadi.','했는데 membuka kontras dengan kenyataan lampau atau dampak sekarang.'],
 elapsed:['V-(으)ㄴ 지 menandai peristiwa awal. 지 ditulis terpisah.','Durasi dihitung sampai titik acuan pada 되다, misalnya 됐어요 atau 다음 달이면 1년이 돼요.'],
 observed:['-았/었- bagian wajib dari -았/었더니. A sudah diamati atau dialami.','B adalah reaksi, temuan atau hasil kini atau lampau. Jangan gunakan masa depan.'],
 immediate:['V-는 대로 tanpa negasi, -았/었- atau -겠-. Untuk arti segera, hindari -(으)ㄴ 대로.','Biasanya B berupa rencana atau permintaan. Untuk narasi lampau sederhana, -자마자 adalah pilihan yang jelas.'],
 near:['-(으)ㄹ menyatakan potensi, tanpa -겠- tambahan.','Insiden yang nyaris terjadi lazim memakai 뻔했어요.'],
 belief:['Pilih -는, -(으)ㄴ atau -(으)ㄹ menurut waktu yang disangka. Nomina memakai 인 줄.','알았어요 atau 몰랐어요 merujuk pada pemahaman sebelumnya.'],
 addition:['-(으)ㄹ untuk menambahkan fakta. -았/었을 juga dapat menambahkan fakta lampau.','Waktu predikat kedua sesuai konteks, termasuk lampau atau mendatang.'],
 wish:['-(으)면 atau -았/었으면 menyatakan harapan. Bentuk kedua tidak otomatis bermakna lampau.','좋겠다 menyatakan harapan saat berbicara, sering tentang keadaan kini atau masa depan.'],
 clue:['V-는지 atau A-(으)ㄴ지 untuk dugaan kini. -았/었는지 untuk dugaan lampau.','Laporkan tanda yang diamati sekarang atau sebelumnya.'],
 embedded:['-는지 untuk tindakan kini, -았/었는지 untuk lampau, -(으)ㄹ지 untuk kemungkinan mendatang.','Predikat seperti 알다 atau 확인하다 memiliki waktu sendiri.'],
 realized:['Gunakan V-는 바람에 tanpa -았/었- atau -겠-.','Hasil nyata kini atau lampau. K-Center tidak memakai akibat mendatang di sini.'],
 observedPast:['-더니 mengingat keadaan yang diamati sebelumnya. Untuk pengalaman sendiri periksa -았/었더니.','B menyampaikan pengamatan kini atau lampau. K-Center menolak bentuk masa depan di B untuk ketiga fungsi -더니.']
};
const moods={
 dagaDuring:['Tidak ada izin atau larangan tersendiri yang terverifikasi untuk bacaan ini. Dalam contoh mimpi, B adalah kejadian yang dilaporkan.', 'Belum ada aturan ajakan tersendiri untuk bacaan ini. Jika B mengajak beralih kegiatan, periksa fungsi pertama.'],
 dagaCause:['Tidak. Klausa B menyatakan akibat tak disengaja. Untuk memberi peringatan, katakan 그렇게 뛰다가 넘어지겠어요. Untuk melarang langsung, katakan 그렇게 뛰지 마세요.','Tidak. Klausa B menyatakan akibat yang terjadi atau diperkirakan. Ajakan langsung memakai bentuk lain, misalnya 천천히 걸읍시다.'],
 report:['Contoh ini tidak menyuruh pendengar bertindak.','Contoh ini tidak mengajak pendengar melakukan sesuatu bersama.'],
 ban:['Tidak dalam fungsi ini. Untuk menyuruh langsung, buat kalimat tersendiri seperti 지금 출발하세요.','Tidak dalam fungsi ini. Ajakan terpisah bisa berbentuk 같이 출발합시다.'],
 honor:['Bisa ketika orang yang dihormati diminta bertindak, misalnya 이쪽으로 오세요.','Untuk mengajak dengan hormat, gunakan bentuk pertanyaan seperti 같이 가실까요?'],
 order:['Ya, contoh di atas mengarahkan tindakan pendengar.','Bukan ajakan bersama. Untuk mengajak gunakan 같이 갑시다 atau 같이 갈까요? sesuai situasi.'],
 invite:['Bukan perintah kepada pendengar saja.','Ya, contoh mengajak pendengar melakukan tindakan bersama.'],
 keep:['Meminta orang tetap menunggu, misalnya 잠깐 기다리고 계세요.','Untuk mengajak mulai menunggu, gunakan 여기서 같이 기다립시다. Ini memakai 기다리다, bukan contoh ajakan dengan -고 있다.'],
 prohibit:['Berfungsi melarang melalui pernyataan. Larangan langsung memakai -지 마세요.','Untuk mengajak bersama menghindari sesuatu, gunakan -지 맙시다.'],
 question:['Berupa pertanyaan, bukan perintah.','Bisa bernuansa ajakan bila menanyakan kemauan bersama, misalnya 같이 갈래요?'],
 offer:['Pertanyaan sopan, bukan perintah langsung.','Tawaran bantuan berbeda dari ajakan bersama seperti 같이 할까요?'],
 quotedInvite:['Tidak melaporkan suruhan.','Isi ujaran adalah ajakan. Kalimat luarnya laporan.'],
 quotedOrder:['Isi ujaran adalah perintah atau larangan. Kalimat luarnya laporan.','Untuk melaporkan ajakan gunakan -자고 했어요.']
};
Object.assign(wordClasses,{
 AN:'Kata sifat atau predikat nominal dengan 이다 atau 아니다. Contoh nominal memakai bentuk seperti 학생이다.',
 infer:'Untuk -나 보다, kata kerja serta 있다 dan 없다. Jangan otomatis menempelkan -나 pada semua kata sifat.',
 duration:'Kata kerja, termasuk bentuk seperti 있다, 없다 dan 계시다. Contoh, 한국에 있는 동안 (selama berada di Korea).',
 purposeFormal:'Kata kerja berkehendak, juga 이다 dan 아니다. Contoh, 좋은 부모이고자 노력합니다 (berusaha menjadi orang tua yang baik). Kata sifat biasa tidak langsung memakai -고자.',
 daga:'Terutama kata kerja. Untuk perubahan keadaan, kata sifat serta 이다 dan 아니다 juga dapat dipakai. Pada N이다가, 이 tetap ditulis meski N berakhir vokal.',
 dagaCause:'Kata kerja, kata sifat, atau nomina dengan 이다. Cari hubungan sebab dengan akibat buruk yang tidak diniatkan.'
});
Object.assign(actors,{
 transition:'Biasanya subjeknya sama. Pergantian situasi dapat melibatkan subjek berbeda jika predikatnya sama atau topiknya tetap gejala cuaca. 비가 오다가 눈이 내렸어요 berarti hujan berganti salju.',
 replaceAction:'Boleh sama atau berbeda. 엄마가 밥을 하는 대신에 내가 라면을 끓였다 berarti aku memasak ramyeon sebagai ganti ibu memasak nasi. Pelaku A ibu, pelaku B aku.'
});
Object.assign(temporal,{
 transition:['Pakai dasar tanpa -겠-. Cerita lampau biasa menandai waktu di akhir. Bandingkan 읽다가 (di tengah membaca) dengan 읽었다가 (setelah membaca).','Waktu mengikuti B. Dalam 읽다가 전화를 받았어요, penanda lampau ada pada 받았어요. Instruksi mengarahkan peralihan berikutnya.'],
 replaceAction:['Selalu V-는 대신에 untuk penggantian tindakan, tanpa -았/었- atau -겠-. A tidak dilakukan.','Waktu ada di B. 버스를 타는 대신에 걸었어요 berarti saya berjalan kaki alih-alih naik bus.'],
 exchange:['V-는 untuk tindakan, V-(으)ㄴ untuk tindakan selesai, A-(으)ㄴ untuk sifat. Hindari V-(으)ㄹ 대신에.','Waktunya bisa berbeda. 어제 쉰 대신에 내일 일할 거예요 berarti besok akan bekerja sebagai ganti libur kemarin.'],
 marked:['A dapat memuat -았/었- atau -겠- sesuai maksud. -겠- bisa menandai dugaan, bukan sekadar waktu mendatang.','Waktu B mengikuti konteks. Bedakan alasan atau kontras dari tindakan yang memicu penemuan.'],
 prospective:['Gunakan -(으)ㄹ untuk proyeksi dan N일 untuk predikat nominal. -았/었을 dapat menyatakan perkiraan tentang masa lalu. Jangan tambahkan -겠-.','Waktu B terpisah. 내일 쓸 공구를 어제 샀어요 berarti perkakas untuk besok sudah dibeli kemarin.'],
 regretPlain:['Gunakan V-(으)ㄹ걸 untuk menyesali pilihan sendiri. Untuk hal yang seharusnya tidak dilakukan, gunakan -지 말걸.','Pada fungsi penyesalan ini, jangan tambahkan 요. K-Center membedakan -을걸요 sebagai dugaan.'],
 repeated:['Pertahankan V-는 대로 tanpa negasi, -았/었- atau -겠-.','Setiap ada kesempatan, B berulang. Untuk satu kejadian lampau yang langsung disusul kejadian lain, utamakan -자마자.']
});
Object.assign(moods,{
 politeOrder:['Ya. 창문을 여세요 meminta pendengar membuka jendela.','-세요 sendiri tidak menandai ajakan. Dengan 같이 atau 함께 dan konteks yang tepat, 같이 가세요 dapat dipahami sebagai ajakan. 같이 갈까요? lebih jelas untuk menawarkan kegiatan bersama.'],
 resultOnly:['B dalam contoh melaporkan hasil. Rujukan pembanding tidak menetapkan larangan perintah untuk pola ini.','B dalam contoh bukan ajakan. Jangan menyalin larangan ajakan dari pola sebab lain.']
});

// Only cite an explicit rule for the relevant sense, never for a whole chapter.
const moodEvidence = {
 '12b:0':'제약 정보 ②', '24a:0':'제약 정보 ③', '25b:0':'제약 정보 ②',
 '41b:0':'제약 정보 ②','41b:1':'제약 정보 ②',
 '49b:0':'제약 정보 ③','49b:1':'제약 정보 ③',
 '50a:2':'유사 문법 · perbandingan dengan -(으)니까',
 '53a:2':'제약 정보 ③','60a:0':'제약 정보 ③','60a:1':'제약 정보 ③',
 'x1:0':'제약 정보 ⑤','x2:0':'제약 정보 ③',
 'x5:0':'제약 정보 ④','x5:1':'제약 정보 ④','x5:2':'제약 정보 ④'
};
// The two columns are independent. A missing example never implies a ban.
const supportedPairs = {
 '22a:0':'유사 문법 ⑥ · kolom -으니까1, alasan',
 '23a:0':'확장 ① · latar sebelum perintah atau ajakan',
 '25a:0':'유사 문법 ① · kolom -으러 untuk tujuan perjalanan',
 '33b:1':'의미와 용법 · syarat -거든, bukan akhiran -거든요',
 '45b:0':'확장 ① · -지 말고 diikuti tindakan pengganti',
 '54b:0':'유사 문법 ① · kolom -기 위해, bukan -고자',
 '56b:0':'유사 문법 ① · kolom -자마자, bukan -자'
};
// Short search strings from the relevant entry. They show usage, not a general rule.
const attested = {
 '8b:1':['책을 읽고 문제를 푸세요','수업이 끝나고 우리 같이 인사동에 갑시다'],
 '16b:0':[null,'바쁘시겠지만 같이 좀 갑시다'],
 '17a:0':['도서관에 갈 때 학생증을 가져가세요',null],
 '17a:1':['시간이 많을 때 전화해 주세요',null],
 '19a:0':['한번 입어 보세요',null],
 '19b:0':['이 길을 건너서 왼쪽으로 가세요',null],
 '21a:0':['피곤하면 집에 가서 쉬세요','시간이 없으면 나중에 이야기합시다'],
 '22b:0':['손을 씻은 후에 식사를 하세요',null],
 '28a:0':[null,'먼저 영화를 보고 나서 쇼핑을 합시다'],
 '31b:0':['짧게 잘라 주세요',null],
 '31b:1':['바람이 들어오게 창문을 여세요','어머니께서 기뻐하시게 열심히 공부합시다'],
 '32b:0':['창문을 열어 놓으세요',null],
 '32b:1':['미리 준비해 놓고 계세요',null],
 '37a:0':['아무리 바빠도 식사는 꼭 챙겨 드세요',null],
 '38a:0':['수업을 들으면서 휴대전화를 사용하지 마세요',null],
 '39b:0':['말하기 전에 먼저 생각해 보세요','소설을 읽기 전에 작가에 대해 알아봅시다'],
 '40a:1':['저녁을 먹는 대신에 운동도 열심히 하세요',null],
 '41a:0':['약을 먹거나 병원에 가세요',null],
 '41a:1':['치마를 입거나 바지를 입거나 마음대로 하세요',null],
 '43a:0':['피곤할 텐데 얼른 집에 가서 쉬세요',null],
 '44b:0':['늦지 않도록 조심하세요',null],
 '46b:0':['매일 뉴스를 듣게 하세요',null],
 '46b:2':['잠을 잘 때에는 방을 어둡게 하세요',null],
 '47a:0':['기다리는 동안 신문을 읽으세요',null],
 '55a:0':['선생님이 만드는 대로 따라하세요','다닌 대로 똑같이 다녀 보자'],
 '55a:2':['고향 소식을 듣는 대로 저에게도 알려주세요',null],
 '55b:1':['비가 올 테니 우산을 가져가세요','백화점은 비쌀 테니 동대문 시장으로 가자'],
 '59a:0':['바쁘더라도 식사는 꼭 챙겨 드세요',null]
};
Object.assign(actors,{
 sequenceGo:'Untuk dua tindakan sengaja, pertahankan satu pelaku. Dalam contoh 수업이 끝나고 우리 같이 인사동에 갑시다, selesainya kelas hanya penanda waktu sebelum ajakan. Jangan menganggap dua orang bebas bertukar peran.',
 causeNoun:'폭설 adalah penyebab, bukan pelaku. Subjek keadaan di belakangnya ialah 길. Tidak ada dua pelaku yang harus dicocokkan.'
});
Object.assign(temporal,{
 proposePlan:['Tindakan yang diusulkan memakai V-기 tanpa penanda lampau.','하자 mengajak menyepakati rencana sekarang. 하기로 했어요 melaporkan keputusan terdahulu.'],
 finalDorok:['Gunakan dasar tindakan dengan -도록. Subjek yang diperintah biasanya tidak disebut.','Tidak ada klausa B. Tuturan berakhir di -도록. Bandingkan 지각하지 않도록 일찍 출발하세요 yang memiliki predikat akhir terpisah.']
});
Object.assign(moods,{
 transition:['여기에서 놀다가 가라 berarti “Bermainlah di sini dulu, lalu pergilah.” Perintahnya ada pada 가라.','Contoh latihan · 조금 더 놀다가 집에 가자. Mari bermain sebentar lagi lalu pulang. Ajakan ada pada 가자.'],
 tentativeEnd:['Tidak. -을까 봐요 di sini mengutarakan niat sendiri.','Tidak. 우리 sebagai subjek tidak otomatis menjadikannya ajakan. Bandingkan 같이 갈까요?'],
 finalDorok:['Ya. Instruksi tegas dari atasan atau guru. Dalam percakapan sopan, gunakan 조용히 공부하세요.','Keterangan ini hanya membahas instruksi. Untuk mengajak belajar, gunakan 같이 공부합시다.'],
 agreed:['Contoh di atas melaporkan kesepakatan yang sudah dibuat.','했어요 melaporkan hasil. Untuk mengajak membuat kesepakatan, lihat -기로 하자 di bawah.'],
 found:['B melaporkan fakta yang baru ditemukan. Perintah pada fungsi alasan tidak menjadi bukti untuk fungsi ini.','Untuk mengajak berdasarkan alasan, lihat fungsi pertama. Jangan mengubah temuan menjadi ajakan.'],
 causeNoun:['Contoh melaporkan hasil. Untuk memberi arahan berdasarkan alasan, gunakan 길이 미끄러우니까 조심하세요.','Contoh tidak mengajak. Untuk ajakan beralasan, gunakan 비가 오니까 안에서 만납시다.']
});
function moodGuide(id,i,v){
 const key=id+':'+i;
 const [,,,time,mood,,,,examples]=v;
 if(key==='50a:0') return 'Catatan tepat setelah tabel ⑥ menyebut perintah dan ajakan pada peralihan. Contoh resminya berupa perintah.';
 if(key==='50a:1') return '의미와 용법 · K-Center menjelaskan bahwa tidur terus berlangsung ketika mimpi muncul. Bagian ini tidak memberi aturan khusus untuk menyuruh atau mengajak.';
 if(key==='50a:2') return 'Kolom -다가2 dalam tabel ⑥ dan 유사 문법 ① di entri -다가2. Terjatuh adalah akibat yang tidak diniatkan. Kalimat peringatan dapat berbentuk perkiraan.';
 if(['7b','13b'].includes(id)) return 'Entri terkait membahas bentuk panjang. Jangan menerapkan pembatasan -지 않다 atau -지 못하다 langsung pada bentuk pendek 안 atau 못. Untuk melarang, pilih -지 마세요.';
 if(key==='49b:2') return '확장 ② · Ganti 출근하느라 dengan 출근하기 위해. Bangun pagi merupakan persiapan untuk berangkat. 제약 정보 ③ membatasi akhir B pada entri -느라고.';
 if(key==='55b:0') return '문장 구성 정보 ③ · Perintah atau permintaan lazim sesudah niat pembicara. “Lazim” tidak berarti satu-satunya bentuk.';
 if(key==='42a:1') return '제약 정보 ② · Catatan di bawah contoh orang pertama menolak pertanyaan, perintah dan ajakan untuk -을까 보다1.';
 if(id==='58b') return '제약 정보 ① · 좋겠다 tidak menerima akhiran perintah atau ajakan. 확장 ① tetap mengenali permintaan tidak langsung.';
 if(key==='44b:2') return '확장 ③ · Instruksi tanpa klausa berikutnya. K-Center memberi contoh di lingkungan sekolah atau militer.';
 if(key==='47b:2') return '의미와 용법 · K-Center memberi contoh usulan dengan -기로 하자. Perhatikan 하자 di akhir.';
 if(key==='25b:1') return '확장 ① memuat N 때문에. Batasan di 제약 정보 ② ditulis untuk -기 때문에. Contoh nominal ini tidak menjadi bukti terpisah tentang perintah atau ajakan.';
 if(key==='14b:0') return '유사 문법 · -세요 dapat terdengar sebagai ajakan jika didampingi 같이 atau 함께 dalam konteks yang sesuai.';
 if(key==='38a:0') return '문장 구성 정보 ① · Ada contoh larangan -지 마세요 saat dua aktivitas berlangsung bersamaan. Itu tidak menetapkan aturan ajakan.';
 if(key==='46b:1') return 'Untuk memberi izin, K-Center memberi contoh 8시까지 놀게 해요. Contoh 일찍 자게 하세요 diklasifikasikan di sana sebagai menyuruh, sehingga tidak dipakai untuk menetapkan izin.';
 if(key==='46b:1') return 'Untuk memberi izin, K-Center memberi contoh 8시까지 놀게 해요. Contoh 일찍 자게 하세요 diklasifikasikan di sana sebagai menyuruh, sehingga tidak dipakai untuk menetapkan izin.';
 if(key==='22a:1') return 'Entri -으니까2 membahas temuan. Tabel perbandingan di entri -으니까1 membahas alasan.';
 if(moodEvidence[key]) return 'K-Center · '+moodEvidence[key]+'. B tidak boleh berupa perintah atau ajakan langsung pada fungsi ini.';
 if(supportedPairs[key]) return 'K-Center · '+supportedPairs[key]+'.';
 if(isEmbedded(id,time)) return 'Lihat predikat utama untuk menentukan perintah atau ajakan. Bentuk yang sedang dipelajari hanya bagian kalimat.';
 if(examples) return 'Cari cuplikan Korea di entri terkait. Kalimat di bagian latihan merupakan ilustrasi, bukan kunci ujian resmi.';
 if(mood==='report') return 'Nilai akhir kalimat pada contoh ini saja. Kalimat berita atau pertanyaan tidak membuktikan adanya larangan.';
 return '';
}
function isEmbedded(id,time){
 return ['particle','adj','prospective','memoryMod','embedded'].includes(time)||['7a','18a','27a','36a'].includes(id);
}
const unknownMood='Belum terkonfirmasi';
function moodRows(id,i,v){
 const key=id+':'+i;
 const [,,,time,mood,,,,examples]=v;
 return [0,1].map(n=>{
  const explain=examples?null:moods[mood][n];
  if(moodEvidence[key] || ['tentativeEnd','busyGoal'].includes(mood) || id==='58b')
   return ['Dilarang pada fungsi ini',id==='58b'?'Akhiran langsung tidak digunakan. '+explain:explain];
  if(key==='20b:1'&&n) return ['Contoh K-Center','우리 집에서 같이 놀래? Bentuk tanya ini menawarkan kegiatan bersama.'];
  if(key==='18b:1'&&n) return ['Contoh K-Center','같이 점심을 먹을까요? Ajakan halus melalui pertanyaan.'];
  if(key==='10b:0'&&!n) return ['Contoh K-Center','좀 알려 주세요. Permintaan ditujukan kepada pendengar.'];
  if(key==='14b:0') return ['Disebut di K-Center',explain];
  if((!n&&['4a:2','51b:2','21b:0'].includes(key))||(n&&['4a:3','51b:3','35a:0','21b:1'].includes(key))) return ['Disebut di K-Center',explain];
  if(['wear','keep','state'].includes(mood)) return [unknownMood, 'Latihan terpisah · '+explain];
  if(mood==='honor') return ['Ditentukan predikat utama',explain];
  if(mood==='transition') return ['Catatan K-Center ⑥',explain];
  if(supportedPairs[key]) return ['Disebut di K-Center','Contoh latihan · '+examples[n]+'.'];
  if(isEmbedded(id,time)) return ['Ditentukan predikat utama',examples?examples[n]+'.':explain];
  if(examples){
   const hit=attested[key]?.[n];
   return hit?['Contoh K-Center',hit+'.']:[unknownMood,'Jangan jadikan bentuk akhir ini satu-satunya alasan memilih atau mencoret jawaban.'];
  }
  if(['dagaDuring','found','causeNoun','resultOnly'].includes(mood)) return [unknownMood,explain];
  if(mood==='finalDorok'||mood==='requestBased') return [n?unknownMood:'Disebut di K-Center',explain];
  if(mood==='quotedOrder'||mood==='quotedInvite') return ['Isi kutipan',explain];
  if(mood==='invite'&&n&&key==='47b:2') return ['Contoh K-Center',explain];
  return ['Fungsi contoh',explain];
 });
}
function transitionNote(){
 return `<details class="source-note" open><summary>Membaca tabel ⑥ K-Center</summary>
 <p><b>Kolom kanan · -다가2</b> membahas sebab dan akibat. Perintah dan ajakan dilarang. Dua kolom lainnya ialah -으니까1 dan -어서1.</p>
 <p><b>Catatan pertama bertanda * di bawah tabel</b>, sebelum ⑦, menyebut <span lang="ko">청유문과 명령문이 올 수 있는</span> (dapat diikuti ajakan dan perintah) dan berakhir dengan <span lang="ko">초급의 ‘-다가1’에 해당한다</span> (termasuk -다가1 tingkat dasar). Contohnya menyuruh orang beralih dari bermain ke pergi.</p>
 <p><b>Saat mengerjakan soal</b>, bedakan tindakan pilihan, kejadian yang menyertai A, dan akibat yang tidak diinginkan. Kata “ketika” saja belum menentukan jawabannya.</p>
 <p><a target="_blank" rel="noopener" href="https://klp.korean.go.kr/kcenter/search/dgrammar/view.do?mode=view&amp;id=754#:~:text=${encodeURIComponent('여기에서 놀다가 가라')}">Buka catatan ⑥ di entri -으니까1 ↗</a> · Cari <span lang="ko">놀다가 가라</span> jika halaman terbuka dari atas.</p></details>`;
}


function renderFunctions(id){
 return '<div class="function-list">'+(id==='50a'?transitionNote():'')+readings[id].map((v,i)=>{
 const [refs,pos,subject,time,,name,ko,meaning,examples]=v;
 const [a,b]=temporal[time];
 const guide=moodGuide(id,i,v);
 const verdicts=moodRows(id,i,v);
 const [order,invite]=verdicts.map(row=>row[1]);
 const practice=examples && !supportedPairs[id+':'+i] && !isEmbedded(id,time)
  ? '<details class="practice-note"><summary>Bandingkan dua contoh latihan</summary><p>Ini latihan membaca bentuk akhir. Jika bukti belum terkonfirmasi, jangan hafalkan contoh sebagai aturan K-Center.</p>'+examples.map((x,n)=>'<p>'+(n?'Ajakan':'Perintah')+' · <span lang="ko">'+escapeText(x)+'.</span></p>').join('')+'</details>' : '';
 const sources=refs==='-'?'Rujukan pendukung di akhir kartu. Belum ada entri K-Center langsung yang terverifikasi untuk penggunaan ini.':
 (refs.startsWith('~')?'K-Center · bentuk terkait, cakupan terbatas':'K-Center · rujukan fungsi')+' '+refs.replace('~','').split(',').map(n=>`<a target="_blank" rel="noopener" href="https://klp.korean.go.kr/kcenter/search/dgrammar/view.do?mode=view&amp;id=${n}">${escapeText(headwords[n])} ↗</a>`).join(' · ');
 const fields=[['Jenis kata',wordClasses[pos]],['Subjek',actors[subject]],['Klausa 1 atau bentuk awal',a],['Klausa 2 atau predikat akhir',b],['Perintah',order],['Ajakan',invite]];
 return `<details class="reading" ${i===0?'open':''}><summary>${i+1}. ${escapeText(name)}</summary>
 <p class="reading-example" lang="ko">${escapeText(ko)}<small lang="id">${escapeText(meaning)}</small></p>
 ${guide?'<p class="grammar-references">'+escapeText(guide)+'</p>':''}
 <dl>${fields.map(([k,x],j)=>`<dt>${k}</dt><dd>${j<4?'':'<strong class="evidence-label">'+escapeText(verdicts[j-4][0])+'</strong>'}${escapeText(x)}</dd>`).join('')}</dl>
 ${practice}<p class="grammar-references">${sources}</p></details>`
 }).join('')+'</div>';
}
Object.assign(actors,{
 busy:'Dalam pola kegiatan manusia, pelaku A dan B sama. K-Center mencatat pengecualian untuk gejala alam tertentu. Jangan menerapkan pengecualian itu ke dua pelaku manusia.',
 promise:'Saya atau kami akan melakukan A. B biasanya meminta pendengar melakukan sesuatu.',
 discovery:'Orang yang melakukan A biasanya pembicara. B sering bersubjek lain yang ditemukan setelah A.',
 result:'Biasanya pembicara melakukan A. Dampak B dapat mengenai dirinya atau keadaan yang ia amati.'
});
Object.assign(temporal,{
 reasonEnd:['Fakta bisa kini atau lampau. Hindari -겠- dan -더- langsung sebelum akhiran ini.','Akhiran menutup satu ujaran. Untuk rencana, gunakan bentuk seperti 갈 거잖아요.'],
 conditional:['Syarat dasar atau lampau -았/었거든.','Lazim mengarahkan tindakan selanjutnya melalui perintah atau ajakan.'],
 according:['V-는 untuk acuan berlangsung, V-(으)ㄴ untuk yang selesai, A-(으)ㄴ untuk sifat. Hindari negasi, -았/었- dan -겠- langsung sebelum pola.','B dapat lampau, kini atau mendatang karena acuannya tidak harus berupa pemicu waktu.'],
 tentative:['Tanpa -았/었- dan -겠-.','Niat belum pasti untuk tindakan mendatang.'],
 dagaDuring:['V-다가 menunjukkan A masih berlangsung ketika B terjadi. Jangan tambahkan -겠- sebelum -다가.','B menyatakan kejadian yang muncul selama A. Pada 꿨어요, penanda lampau ada di B.'],
 risk:['A menyebut tindakan atau keadaan yang memicu akibat buruk. K-Center juga menerima -았/었다가 pada fungsi sebab. Jangan gunakan -겠- langsung sebelum -다가.','B melaporkan akibat atau memperkirakan akibat, misalnya 넘어지겠어요. B tidak menerima perintah atau ajakan.']
});
Object.assign(moods,{
 permission:['Pertanyaan izin, bukan perintah.','Bukan ajakan langsung. Untuk bertanya kesediaan bersama, gunakan 같이 갈까요?'],
 volunteer:['Tawaran pembicara untuk bertindak, bukan menyuruh pendengar.','Dengan 제가, yang bertindak hanya pembicara. Untuk mengajak, gunakan 우리 같이 갈까요?'],
 state:['Untuk keadaan yang dapat dipertahankan dengan sengaja, misalnya 앉아 계세요. Jangan memerintah benda seperti pintu.','Untuk keadaan yang bisa dipilih bersama, misalnya 여기 앉아 있읍시다.'],
 wear:['Meminta orang tetap mengenakan sesuatu, misalnya 안경을 쓰고 계세요.','Mengajak mempertahankan keadaan, misalnya 마스크를 계속 쓰고 있읍시다.']
});
Object.assign(temporal,{
 resultPast:['-았/었- dapat menandai hasil yang sudah terbentuk.','Periksa konteks. Dampaknya bisa masih berlaku saat berbicara, meski bukan ramalan masa depan.'],
 regretNeed:['-았/었어야 menandai tindakan yang semestinya sudah dilakukan.','되다 atau 하다 menyampaikan penilaian, sering dalam bentuk 됐어요 atau 했어요.'],
 endReason:['Alasan boleh lampau dengan -았/었기. Hindari -겠기.','때문이다 menjadi predikat penutup. Fakta yang dijelaskan bisa disebut lebih awal.'],
 hindsight:['V-(으)ㄹ tanpa -겠- tambahan.','Penutur menyesali tindakan yang sudah terlewat. Bentuk ini biasanya berakhir tanpa 요.'],
 purposeMod:['V-기 위한 tanpa -았/었- atau -겠-.','Tujuan menerangkan nomina. Waktu predikat utama sesuai konteks.'],
 pastCause:['Gunakan bentuk dasar atau -았/었-. Jangan tambahkan -겠-.','Hasil mengikuti konteks. Bila berupa perintah atau ajakan beralasan, gunakan -(으)니까.']
});
moods.indirect=['Permintaan tidak langsung lewat ungkapan harapan, bukan modus perintah.','Untuk mengajak secara langsung gunakan 같이 합시다.'];
Object.assign(temporal,{
 about:['V-(으)려고 tanpa -았/었- atau -겠-.','하다 menandai tanda yang tampak sekarang atau dulu, misalnya 비가 오려고 했어요.'],
 will:['-겠- sudah menjadi bagian bentuk ini. Jangan sisipkan -았/었- untuk tekad atau permintaan.','Satu predikat yang memproyeksikan tindakan sekarang atau nanti.'],
 busy:['Dasar kegiatan tanpa -았/었- atau -겠- sebelum -느라고.','Akibat atau usaha biasanya kini atau lampau. Penanda waktu ada di B. Jangan menyimpulkan semua akibat mendatang terlarang dari larangan -겠- pada A.'],
 occasion:['Gunakan V-는 대로 untuk setiap kemunculan kesempatan.','Kebiasaan dulu, sekarang atau rencana berulang mengikuti predikat akhir.'],
 choice:['-았/었- bisa muncul dalam pilihan lampau. Untuk pilihan masa depan, hindari -겠- di A.','Waktu alternatif dibaca dari akhir kalimat.'],
 list:['Pemerincian membolehkan -았/었- atau -겠- pada A.','Penanda waktu bisa juga di B. Sering cukup di akhir jika waktunya sama.'],
 reasonFinal:['Fakta bisa kini atau lampau. Hindari -겠- dan -더- langsung sebelum -거든요.','Penjelasan menutup satu ujaran, misalnya 약속이 있었거든요.'],
 benefit:['Gunakan V-는 untuk proses dan V-(으)ㄴ untuk tindakan selesai, bukan -았/었는. N 덕분에 juga bisa.','B menyatakan hasil yang menguntungkan. Waktu tergantung konteks.'],
 blame:['Gunakan V-는 untuk proses, V-(으)ㄴ untuk tindakan selesai, A-(으)ㄴ untuk sifat atau N 탓에. Hindari sisipan -았/었- dan -겠-.','B menyampaikan akibat buruk, lazim berupa hasil lampau atau dampak sekarang.'],
 intent:['Niat memakai V-(으)ㄹ tanpa -았/었- atau -겠-.','B biasanya perintah atau permintaan mengenai tindakan saat ini atau nanti.'],
 purpose:['Tujuan memakai dasar tindakan. Jangan sisipkan -았/었- atau -겠-.','Tindakan utama bisa lampau, kini atau akan datang. Waktu tujuan mengikuti tindakan tersebut.'],
 honorific:['Bentuk -세요 di sini memuat penghormatan subjek.','Untuk lampau gunakan misalnya 오셨어요. Untuk perkiraan mendatang gunakan 오실 거예요.'],
 necessary:['Syarat biasa memakai bentuk dasar. Untuk syarat lampau yang gagal terpenuhi bisa muncul -았/었어야. Hindari -겠- di A.','B menyatakan apa yang baru dapat terjadi bila syarat terpenuhi. Waktu mengikuti konteks.']
});
Object.assign(moods,{
 list:['Pemerincian sendiri tidak menyuruh. Instruksi dapat mengikuti daftar lewat alasan tambahan, misalnya 방이 넓고 밝으니 여기서 쉬세요.','Untuk usulan berdasarkan daftar sifat, gunakan 방이 넓고 밝으니 여기서 쉽시다.'],
 contrast:['Untuk menyuruh berdasarkan latar, lihat Bab 23. Contoh kontras ini membandingkan dua fakta.','Jika tujuannya mengajak, periksa pembacaan latar seperti 날씨가 좋은데 산책합시다.'],
 because:['Tidak untuk B yang berupa perintah langsung. Gunakan 비가 오니까 우산을 챙기세요.','Tidak untuk B yang berupa ajakan langsung. Gunakan 비가 오니까 안에서 만납시다.'],
 purpose:['Tidak untuk fungsi tujuan ini. Untuk instruksi gunakan bentuk lain, misalnya 건강을 위해 운동하세요.','Tidak untuk B yang berupa ajakan langsung. Untuk mengajak pergi dengan tujuan, gunakan 밥 먹으러 갑시다.']
});

temporal.busyGoal=['Gunakan V-느라고 atau bentuk pendek V-느라 tanpa -았/었- atau -겠-.','B menyatakan langkah untuk mencapai tujuan A. 일어났어요 menandai langkah yang sudah dilakukan.'];
moods.busyGoal=['Tidak. B menjelaskan tindakan yang dilakukan demi A. Untuk instruksi gunakan 출근하기 위해 일찍 일어나세요.','Tidak. Gunakan -기 위해 untuk ajakan langsung, misalnya 제시간에 도착하기 위해 일찍 출발합시다.'];
moods.requestBased=['Ya. 제가 정리할 테니까 먼저 가세요 berarti saya akan membereskan, silakan pergi dulu.','Sumber menyebut perintah atau permintaan sebagai bentuk yang lazim. Itu belum cukup untuk menyimpulkan semua ajakan dilarang. Untuk ajakan yang jelas, gunakan 같이 갑시다.'];
