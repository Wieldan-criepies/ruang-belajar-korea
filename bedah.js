const grammarLabels = {
  attachment: {
    N: 'Kata benda.', V: 'Kata kerja.', A: 'Kata sifat.',
    'N+A': 'Kata benda yang identitasnya disangkal, diikuti bentuk 아니다.',
    'N+V/A': 'Kata benda bertanda 이/가, lalu 있다 atau 없다.',
    'V/A': 'Kata kerja atau kata sifat.',
    'V/N': 'Kata kerja. Kata benda juga bisa dipakai dengan bentuk tersendiri.',
    'V/A/N': 'Kata kerja, kata sifat, atau kata benda. Cek bentuk khusus untuk kata benda.',
    'A/V': 'Utamanya kata sifat untuk fungsi perubahan. Sebagian verba memakai bentuk ini dengan fungsi lain.'
  },
  subject: {
    belief: 'Orang yang menyangka atau baru mengetahui sesuatu bisa berbeda dari subjek peristiwa yang dibicarakan.',
    modalPerson: 'Dalam pernyataan tekad, pelakunya saya atau kami. Pertanyaan kesediaan ditujukan kepada pendengar. Dugaan dapat menyangkut pihak lain.',
    linked: 'Tindakan dan bagian sesudahnya membentuk satu rangkaian predikat. Ikuti siapa yang berniat, mencoba, atau mengambil keputusan dalam kalimat.',
    plan: 'Untuk rencana, pembicara menyebut rencananya sendiri atau menanyakan rencana pendengar. Perkiraan juga bisa mengenai pihak lain atau cuaca.',
    permission: 'Subjek bisa orang yang membutuhkan izin atau benda yang kondisinya dinilai.',
    rule: 'Larangan bisa berlaku bagi pelaku mana pun yang tunduk pada aturan. Untuk syarat keadaan, subjeknya bisa berupa benda.',
    need: 'Tekad merujuk pada tindakan pembicara. Penilaian tentang kebutuhan dapat menyangkut orang lain atau keadaan benda.',
    regret: 'Yang dinilai bisa tindakan seseorang atau keadaan suatu benda. Klausa lanjutan menjelaskan kenyataan yang mengecewakan.',
    intent: 'Dalam pola niat di Bab 55, A dilakukan saya atau kami, dan permintaan B ditujukan kepada pendengar. Dalam pola dugaan, A bisa mengenai pihak ketiga atau cuaca.',
    clue: 'Subjek boleh sama atau berbeda. Bedakan pihak yang diduga mengalami sesuatu dan subjek gejala yang terlihat.',
    one: 'Pola ini bekerja pada satu predikat. Tidak ada aturan penyamaan subjek antarklausa.',
    topic: 'Topik dapat berbeda dari subjek gramatikal.',
    exist: 'Benda yang ada atau tidak ada ditandai 이/가. Pemilik dapat muncul sebagai topik.',
    obj: 'Nomina bertanda 을/를 adalah objek; pelakunya ditentukan dari kalimat.',
    freeS: 'Pola ini tidak menentukan siapa pelakunya.',
    hear: 'Pada permintaan atau instruksi, lawan bicara adalah pelaku yang diminta bertindak.',
    speaker: 'Dalam fungsi ini, umumnya pembicara menyampaikan niat, janji, atau keputusannya sendiri.',
    exp: 'Subjek mengikuti siapa yang mengalami, menginginkan, atau melakukan tindakan; cek batasan fungsi di catatan.',
    either: 'Subjek boleh sama atau berbeda selama hubungan maknanya masuk akal.',
    same: 'Untuk fungsi utama dalam soal, baca kedua tindakan sebagai tindakan pelaku yang sama.',
    typically: 'Biasanya pelaku sama ketika dua pilihan dipertukarkan oleh orang yang sama. Konteks dapat menyebut pelaku lain.',
    sequence: 'Sering sama pada langkah tindakan yang berurutan. Subjek berbeda bisa muncul jika pemicu dan peristiwa berikutnya memiliki pelaku tersendiri.',
    mod: 'Pelaku di dalam pewatas dapat berbeda dari subjek kalimat utama.',
    noun: 'Pelaku kegiatan ditentukan di dalam frasa; tidak wajib sama dengan subjek kalimat utama.',
    question: 'Subjek bergantung fungsi: pembicara saat menawarkan diri, kedua pihak saat mengajak, atau pihak yang ditanya/diduga.',
    quote: 'Pelaku atau subjek di dalam isi ujaran bisa berbeda dari orang yang melaporkannya.',
    embedded: 'Subjek pertanyaan tertanam boleh berbeda dari subjek kalimat utama. Yang bekerja dan yang memastikan tempat kerjanya bisa dua orang berbeda.',
    inclusive: 'Ajakan biasanya mencakup pembicara dan lawan bicara.',
    causeS: 'Orang yang mengarahkan atau menyebabkan bisa berbeda dari pelaku tindakan atau pihak yang mengalami hasil.',
    observe: 'Bedakan siapa yang mengalami peristiwa dan siapa yang mengamatinya; lihat catatan untuk fungsi ini.',
    giver: 'Periksa peran pemberi dan penerima. Keduanya tidak dapat ditukar.'
  },
  time: {
    forecast: 'Rencana memakai dasar tanpa -았/었-. Untuk menduga kejadian lampau, bentuk seperti 도착했을 거예요 (mungkin sudah tiba) atau 도착했을까요? (kira-kira sudah tiba?) juga bisa.',
    need: 'Penilaian dibuat sekarang mengenai kebutuhan saat ini atau nanti. Penyesalan tentang masa lalu memakai bentuk lain di Bab 52.',
    modalEnd: 'Akhiran seperti -어요 atau -습니다 menunjukkan ragam tutur. Pada dugaan lampau, letakkan -았/었- sebelum -겠-, seperti 힘들었겠어요 (pasti berat waktu itu).',
    intentTime: 'Untuk niat, gunakan verba tanpa -았/었- sebelum -(으)ㄹ 테니까. Dugaan dapat merujuk ke masa lalu, seperti 이미 도착했을 테니까 (karena ia mungkin sudah tiba).',
    clue: 'Untuk dugaan saat ini, gunakan 오는지 atau 좋은지. Dugaan mengenai masa lalu bisa memakai 왔는지. Pertanyaan tentang kemungkinan mendatang memakai 올지.',
    clueResult: 'Gejala dapat terlihat sekarang atau diamati sebelumnya. Pada pertanyaan tersisip, waktu mengikuti predikat seperti 알아요 atau 확인했어요.',
    none: 'Tidak berlaku. Bagian ini berupa nomina atau partikel, jadi waktu dibawa oleh predikat.',
    single: 'Tidak ada klausa pertama tersendiri. Cek waktu pada predikat yang memakai pola ini.',
    cop: 'Kini memakai bentuk yang ditampilkan. Lampau atau perkiraan memakai bentuk kopula yang berbeda.',
    free: 'Predikat dapat merujuk ke lampau, sekarang, atau mendatang sesuai bentuk akhiran dan maknanya.',
    bare: 'Gunakan dasar kata tanpa penanda lampau -았/었- dan tanpa -겠- tepat sebelum pola ini. Acuan waktunya bisa datang dari konteks.',
    broad: 'Lampau boleh bila maknanya sesuai. Masa depan dapat dibaca dari konteks atau konstruksi seperti -(으)ㄹ 거-, jika cocok dengan fungsi pola ini. Jangan menambahkan -겠- hanya karena ada kata “besok”.',
    cause: 'Untuk bentuk dasar yang diuji, gunakan dasar tanpa -았/었- atau -겠- tepat sebelum pola. Waktu biasanya terbaca dari konteks dan predikat akhir.',
    adj: 'Pewatas ini biasanya menyatakan sifat pada waktu acuan. Untuk sifat lampau yang dikenang, lihat -던 atau -았/었던.',
    relative: 'Waktunya relatif terhadap tindakan utama. Bentuk pewatas yang dipilih menandai berlangsung, selesai, atau rencana, sejauh fungsi ini mengizinkan.',
    complete: 'Tindakan dipahami sudah selesai pada titik acuan. Titik acuan bisa mendatang; bentuk ini tidak otomatis berarti sebelum sekarang.',
    when: 'Pakai -(으)ㄹ 때 untuk saat peristiwa dan -았/었을 때 bila menekankan kejadian yang sudah dialami. Waktu mendatang bisa memakai penanda seperti 내일.',
    past: 'Fungsi yang dibahas berfokus pada pengalaman, kejadian, atau perilaku di masa lampau.',
    future: 'Isinya lazim berkaitan dengan tindakan yang akan dilakukan, pilihan, atau perkiraan. Lampau murni membutuhkan bentuk berbeda.',
    request: 'Permintaan atau ajakan mengarahkan tindakan mulai sekarang atau nanti. Akhiran yang ditampilkan bukan laporan lampau.',
    inf: 'Perubahan bentuk ini tidak menentukan waktu; akhiran setelahnya yang menentukan.',
    retrospective: 'Berorientasi pada kejadian atau pengamatan sebelumnya. Pilih bentuk lampau sesuai fungsi; lihat contoh di kartu.',
    quote: 'Isi kutipan atau dugaan dapat memiliki waktu sendiri. Gunakan bentuk lampau, kini, atau rencana yang tepat sesuai isi.',
    embedded: 'Waktu ada di dalam pertanyaan: 일하는지 untuk kini/kebiasaan, 일했는지 untuk lampau, 일할지 untuk kemungkinan mendatang.',
    modal: '-겠- sendiri dapat menyatakan modalitas seperti tekad atau dugaan. Gabungan -았/었겠- bisa menduga peristiwa lampau.',
    worry: 'Bentuk -(으)ㄹ menunjuk dugaan, kekhawatiran, atau peristiwa yang diproyeksikan. Bentuk -았/었을 dapat dipakai untuk dugaan tentang masa lampau.',
    regret: 'Bentuk lampau adalah bagian dari konstruksi penyesalan. Saat membicarakan kewajiban sekarang, gunakan bentuk lain.',
    wish: 'Bentuk -(으)면 dan -았/었으면 dapat menyampaikan harapan. -았/었- di sini tidak otomatis berarti peristiwa sudah terjadi.',
    daero: 'Pisahkan fungsi “begitu” dari “sesuai”. Fungsi waktu memakai V-는 대로; fungsi kesesuaian juga menerima bentuk pewatas selesai.',
    reported: 'Klausa kedua menyatakan dampak nyata, usaha, atau kegiatan yang terhalang. Waktunya mengikuti konteks; bentuk lampau lazim saat melaporkan apa yang tidak sempat dilakukan.',
    realized: 'Biasanya memaparkan hasil nyata, sering lampau. Predikat kini dapat menggambarkan dampak yang masih berlangsung. Untuk hasil masa depan yang baru diduga, gunakan penghubung lain.',
    priorEvent: 'Pada pola -았/었더니, penanda -았/었- adalah bagian bentuk. Tindakan awal sudah dilakukan relatif terhadap hasil.',
    observedResult: 'Klausa akhir menyatakan hasil atau temuan. Waktu dibaca dari konteks dan predikat akhir; bentuk ini tidak digunakan sebagai instruksi langsung.',
    regretResult: 'Klausa lanjutan, jika ada, sering menjelaskan kegagalan atau keadaan sekarang. 했는데 dapat mengakhiri ujaran jika konsekuensinya dipahami.',
    honorific: 'Pada instruksi, tindakan diminta sekarang atau nanti. Jika bentuknya pertanyaan atau pernyataan hormat, waktu ditentukan oleh konjugasi, seperti 오셨어요 untuk lampau.'
  },
  ending: {
    modalRequest: 'Pernyataan tekad bukan perintah. Bentuk tanya seperti 도와주시겠어요? dapat menyampaikan permintaan sopan.',
    choice: 'Bentuk tanya bisa menjadi ajakan informal seperti 같이 먹을래요? (Mau makan bersama?). Bentuk pernyataannya mengungkapkan pilihan pembicara.',
    reasonEPS: 'Dalam soal EPS, hindari perintah dan ajakan langsung setelah -아서/어서 bermakna sebab. Pilih -(으)니까. Batasan ini tidak berlaku untuk makna urutan tindakan.',
    clue: 'Untuk dugaan sebab, laporkan gejala yang terlihat. Perintah atau ajakan untuk mencari tahu cocok dengan fungsi pertanyaan tersisip.',
    B: 'Bisa diikuti perintah atau ajakan yang sesuai konteks. Periksa apakah pelaku bisa melakukan tindakan yang diminta.',
    Q: 'Dalam fungsi ini, bentuk yang ditampilkan lazimnya pernyataan atau pertanyaan. Untuk memerintah atau mengajak, pilih akhiran yang sesuai.',
    C: 'Bisa menyampaikan permintaan, ajakan, atau larangan sesuai bentuk yang dijelaskan di catatan. Cek apakah bentuknya instruksi langsung atau hanya berfungsi sebagai instruksi dalam dialog.',
    X: 'Perintah dan ajakan langsung bukan pasangan lazim untuk fungsi ini.',
    R: 'Lazimnya dipakai untuk pernyataan atau penjelasan dalam fungsi ini. Gunakan catatan untuk membedakan batasan bentuk dari pilihan yang lebih alami.',
    F: 'Tidak dilarang secara mutlak. Untuk alasan yang mengantar instruksi langsung, -(으)니까 sering lebih alami dalam dialog.'
  }
};

const grammarReferences = {
  '25b': [['NIKL · Perbandingan -느라고 dan -기 때문에', 'https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=305840']],
  '49b': [['NIKL · Batasan subjek, waktu, dan modus -느라고', 'https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=305840']],
  '55a': [['NIKL · Arti dan penggunaan 대로', 'https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=48415']],
  '60a': [['NIKL · -는 바람에 dan akibat yang masih dugaan', 'https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=308632']],
  'x1': [['Busan University of Foreign Studies · Batasan -고자', 'https://kocw-n.xcache.kinxcdn.com/data/document/2023/bufs/choyungyeong0227/7-1.pdf#page=2']]
};

// PDF fragments count from page 1 of each HRD download, not the printed volume.
function patternSources(id) {
  const dictionary = {
    x0: [['-ㄹ수록', 74357], ['-을수록', 74356]], x1: [['-고자', 78612]],
    x2: [['탓', 49276]], x3: [['통 · situasi', 81473]],
    x4: [['주다', 82136], ['드리다', 61168], ['-시-', 80330]], x5: [['-더니 · penghubung', 85795]]
  };
  if (dictionary[id]) return dictionary[id].map(([word, number]) =>
    [`NIKL · ${word}`, `https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=${number}`]);
  const chapter = Number(id.slice(0, -1));
  const starts = [1, 9, 21, 26, 31, 35, 53, 58];
  const part = starts.filter(start => chapter >= start).length - 1;
  const page = (chapter - starts[part]) * 10 + (id.endsWith('a') ? 3 : 6);
  const printed = (chapter <= 30 ? 49 : 15) + (chapter - (chapter <= 30 ? 1 : 31)) * 10 + (id.endsWith('a') ? 3 : 6);
  return [[`HRD Korea · Jilid ${chapter <= 30 ? 1 : 2}, Bab ${chapter}, hlm. ${printed}`, `https://www.hrdkorea.or.kr/download/epstopik/EPS-TOPIK-${part+2}.pdf#page=${page}`]];
}

function renderRuleTable(rule, example) {
  const rows = [
    ['Jenis kata', grammarLabels.attachment[rule.attachment], example.attachment],
    ['Subjek', grammarLabels.subject[rule.subject], example.subject],
    ['Klausa 1 · bentuk yang dipelajari', grammarLabels.time[rule.first], example.first],
    ['Klausa 2 · predikat utama', grammarLabels.time[rule.second], example.second],
    ['Perintah atau ajakan', grammarLabels.ending[rule.ending], example.ending]
  ];
  return `
    <h4>${rule.functions.length} fungsi yang dibahas</h4>
    <ul>${rule.functions.map(item => `<li>${escapeText(item)}</li>`).join('')}</ul>
    <div class="grammar-example">
      <h4>Kalimat yang dibedah</h4>
      <p lang="ko">${escapeText(example.korean)}</p>
      <p>${escapeText(example.translation)}</p>
    </div>
    <dl class="grammar-rules">${rows.map(([label, ruleText, evidence]) => `
      <dt>${label}</dt>
      <dd>${ruleText}<span class="rule-evidence"><b>Pada contoh</b> · ${escapeText(evidence)}</span></dd>
    `).join('')}</dl>
    <p><b>Periksa di soal</b> · ${escapeText(rule.note)}</p>`;
}

function renderDaero() {
  return `
    <div class="daero-functions">
      <h4>Memilih fungsi 대로</h4>
      <h5>1. Sesuai acuan · fokus Bab 55</h5>
      <p lang="ko">제가 보여 주는 대로 하세요. 어제 배운 대로 했어요. 설명서대로 설치할 거예요.</p>
      <p>V-는 대로 memakai acuan berlangsung atau rutin. V-(으)ㄴ 대로 memakai acuan yang sudah dilakukan. A-(으)ㄴ 대로 juga bisa berarti bertindak sesuai keadaan, misalnya <span lang="ko">방이 좁으면 좁은 대로 공간을 활용해요</span>. N대로 menempel. Pelaku boleh berbeda. B bisa lampau, mendatang, perintah, atau ajakan.</p>
      <h5>2. Begitu A terjadi · V-는 대로</h5>
      <p lang="ko">자료가 도착하는 대로 제가 검토할게요.</p>
      <p>Begitu dokumen sampai, saya akan memeriksanya. Subjek A adalah dokumen dan subjek B adalah saya. A memakai V-는 대로 tanpa -았/었- atau -겠-. Untuk narasi satu kejadian lampau, pilih -자마자 sebagai bentuk yang lebih alami, misalnya <span lang="ko">자료가 도착하자마자 검토했어요</span>. B bisa berbentuk instruksi, seperti <span lang="ko">도착하는 대로 알려 주세요</span>.</p>
      <h5>3. Setiap ada kesempatan · V-는 대로</h5>
      <p lang="ko">시간이 나는 대로 단어를 복습해요.</p>
      <p>Saya mengulang kosakata setiap ada waktu. Cari petunjuk kebiasaan seperti 요즘 atau 자주. Fokusnya kesempatan yang berulang, bukan satu kejadian yang ditunggu.</p>
      <p><b>Cara memilih</b> · Tanya apakah B menunggu pemicu, mengikuti contoh, atau berulang tiap ada kesempatan. Kalau B mengikuti contoh, <span lang="ko">배운 대로</span> sah. Kalau B harus segera setelah selesai menerima, pilih <span lang="ko">받는 대로</span> atau <span lang="ko">받자마자</span> sesuai konteks.</p>
    </div>`;
}

function renderBreakdown(entry, index, ruleId) {
  const choices = index % 2 ? [entry.distractor, entry.answer] : [entry.answer, entry.distractor];
  const references = [...patternSources(ruleId), ...(grammarReferences[ruleId] || [])];
  return `
    <details class="breakdown">
      <summary>Bedah struktur, batasan, dan soal</summary>
      ${renderRuleTable(grammarRules[ruleId], grammarExamples[ruleId])}
      ${ruleId === '55a' ? renderDaero() : ''}
      <dl>
        <dt>Struktur dan aturan bentuk</dt><dd>${escapeText(entry.structure)}</dd>
        <dt>Batasan dan petunjuk konteks</dt><dd>${escapeText(entry.context)}</dd>
        <dt>Bandingkan pola dan cara memilihnya</dt><dd>${escapeText(entry.contrast)}</dd>
      </dl>
      ${references.length ? `<p class="grammar-references"><b>Rujukan pola</b> · Contoh dan kuis disusun untuk latihan.<br>${references.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${escapeText(label)}</a>`).join('<br>')}</p>` : ''}
      <div class="pattern-check">
        <h4>Uji pilihanmu</h4>
        <p>${escapeText(entry.prompt)}</p>
        <div class="pattern-choices">${choices.map(choice => `
          <button type="button" class="answer" data-pattern-choice data-correct="${choice === entry.answer}"><span lang="ko">${escapeText(choice)}</span></button>
        `).join('')}</div>
        <p class="feedback pattern-feedback" role="status"></p>
        <p class="pattern-reason" hidden>${escapeText(entry.reason)}</p>
        <button type="button" class="done pattern-reset" data-pattern-reset hidden>Coba lagi</button>
      </div>
    </details>`;
}

function renderSupplement() {
  document.querySelector('#supplement').innerHTML = extraBreakdowns.map((entry, index) => `
    <div class="pattern">
      <h3 lang="ko">${escapeText(entry.form)}</h3>
      ${renderBreakdown(entry, index, 'x' + index)}
    </div>`).join('');
}

document.querySelector('main').addEventListener('click', event => {
  const button = event.target.closest('[data-pattern-choice], [data-pattern-reset]');
  if (!button) return;
  const check = button.closest('.pattern-check');
  const choices = check.querySelectorAll('[data-pattern-choice]');
  const feedback = check.querySelector('.pattern-feedback');
  const reason = check.querySelector('.pattern-reason');
  const reset = check.querySelector('[data-pattern-reset]');

  if (button.hasAttribute('data-pattern-reset')) {
    for (const choice of choices) {
      choice.disabled = false;
      choice.classList.remove('correct', 'wrong');
    }
    feedback.textContent = '';
    reason.hidden = true;
    reset.hidden = true;
    choices[0].focus();
    return;
  }

  const answer = [...choices].find(choice => choice.dataset.correct === 'true');
  answer.classList.add('correct');
  if (answer !== button) button.classList.add('wrong');
  for (const choice of choices) choice.disabled = true;
  feedback.textContent = `${answer === button ? 'Benar' : 'Belum tepat'}. Jawaban yang cocok: ${answer.textContent.trim()}.`;
  reason.hidden = false;
  reset.hidden = false;
});
