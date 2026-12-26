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
    inclusive: 'Ajakan biasanya mencakup pembicara dan lawan bicara.',
    causeS: 'Orang yang mengarahkan atau menyebabkan bisa berbeda dari pelaku tindakan atau pihak yang mengalami hasil.',
    observe: 'Bedakan siapa yang mengalami peristiwa dan siapa yang mengamatinya; lihat catatan untuk fungsi ini.',
    giver: 'Periksa peran pemberi dan penerima. Keduanya tidak dapat ditukar.'
  },
  time: {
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
    modal: '-겠- sendiri dapat menyatakan modalitas seperti tekad atau dugaan. Gabungan -았/었겠- bisa menduga peristiwa lampau.',
    worry: 'Bentuk -(으)ㄹ menunjuk dugaan, kekhawatiran, atau peristiwa yang diproyeksikan. Bentuk -았/었을 dapat dipakai untuk dugaan tentang masa lampau.',
    regret: 'Bentuk lampau adalah bagian dari konstruksi penyesalan. Saat membicarakan kewajiban sekarang, gunakan bentuk lain.',
    wish: 'Bentuk -(으)면 dan -았/었으면 dapat menyampaikan harapan. -았/었- di sini tidak otomatis berarti peristiwa sudah terjadi.',
    daero: 'Pisahkan fungsi “begitu” dari “sesuai”. Fungsi waktu memakai V-는 대로; fungsi kesesuaian juga menerima bentuk pewatas selesai.'
  },
  ending: {
    B: 'Bisa diikuti perintah atau ajakan yang sesuai konteks. Periksa apakah pelaku bisa melakukan tindakan yang diminta.',
    Q: 'Dalam fungsi ini, bentuk yang ditampilkan lazimnya pernyataan atau pertanyaan. Untuk memerintah atau mengajak, pilih akhiran yang sesuai.',
    C: 'Bisa menyampaikan permintaan, ajakan, atau larangan sesuai bentuk yang dijelaskan di catatan. Cek apakah bentuknya instruksi langsung atau hanya berfungsi sebagai instruksi dalam dialog.',
    X: 'Perintah dan ajakan langsung bukan pasangan lazim untuk fungsi ini.',
    R: 'Perintah atau ajakan bukan pasangan utama dalam pola soal. Jika maksudnya memberi instruksi, cek alternatif di catatan.'
  }
};

function renderRuleTable(rule) {
  const rows = [
    ['Jenis kata', grammarLabels.attachment[rule.attachment]],
    ['Subjek', grammarLabels.subject[rule.subject]],
    ['Klausa 1 / dasar pola', grammarLabels.time[rule.first]],
    ['Klausa 2 / predikat akhir', grammarLabels.time[rule.second]],
    ['Perintah atau ajakan', grammarLabels.ending[rule.ending]]
  ];
  return `
    <h4>${rule.functions.length} fungsi yang dibahas</h4>
    <ul>${rule.functions.map(item => `<li>${escapeText(item)}</li>`).join('')}</ul>
    <dl class="grammar-rules">${rows.map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('')}</dl>
    <p><b>Periksa di soal</b> · ${escapeText(rule.note)}</p>`;
}

function renderDaero() {
  return `
    <div class="daero-functions">
      <h4>Memilih fungsi 대로</h4>
      <h5>1. Begitu A terjadi · V-는 대로</h5>
      <p lang="ko">자료가 도착하는 대로 제가 검토할게요.</p>
      <p>Begitu dokumen sampai, saya akan memeriksanya. Subjek A adalah dokumen, subjek B adalah saya. Jangan tambahkan -았/었- atau -겠- pada pemicu A. B bisa berisi kebiasaan, rencana, instruksi, atau ajakan. Narasi lampau satu kali sering lebih jelas dengan -자마자, misalnya <span lang="ko">자료가 도착하자마자 검토했어요</span>.</p>
      <h5>2. Sesuai apa yang dilakukan, dilihat, atau ditulis</h5>
      <p lang="ko">제가 보여 주는 대로 하세요. 어제 배운 대로 했어요. 설명서대로 설치할 거예요.</p>
      <p>Ikuti yang sedang diperagakan, yang telah dipelajari, atau petunjuk. V-는 대로 memakai acuan berlangsung atau rutin; V-(으)ㄴ 대로 memakai acuan yang sudah dilakukan. N대로 menempel pada nomina. Pelaku boleh berbeda. B bisa lampau, mendatang, perintah, atau ajakan.</p>
      <h5>3. Setiap ada kesempatan · V-는 대로</h5>
      <p lang="ko">시간이 나는 대로 단어를 복습해요.</p>
      <p>Saya mengulang kosakata setiap ada waktu. Cari petunjuk kebiasaan seperti 요즘 atau 자주. Fokusnya kesempatan yang berulang, bukan satu kejadian yang ditunggu.</p>
      <p><b>Cara memilih</b> · Tanya apakah B menunggu pemicu, mengikuti contoh, atau berulang tiap ada kesempatan. Kalau B mengikuti contoh, <span lang="ko">배운 대로</span> sah. Kalau B harus segera setelah selesai menerima, pilih <span lang="ko">받는 대로</span> atau <span lang="ko">받자마자</span> sesuai konteks.</p>
      <p><a href="https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=73009">Rujukan National Institute of Korean Language</a></p>
    </div>`;
}

function renderBreakdown(entry, index, ruleId) {
  const choices = index % 2 ? [entry.distractor, entry.answer] : [entry.answer, entry.distractor];
  return `
    <details class="breakdown">
      <summary>Bedah struktur, batasan, dan soal</summary>
      ${renderRuleTable(grammarRules[ruleId])}
      ${ruleId === '55a' ? renderDaero() : ''}
      <dl>
        <dt>Struktur dan aturan bentuk</dt><dd>${escapeText(entry.structure)}</dd>
        <dt>Batasan dan petunjuk konteks</dt><dd>${escapeText(entry.context)}</dd>
        <dt>Bandingkan pola dan cara memilihnya</dt><dd>${escapeText(entry.contrast)}</dd>
      </dl>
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
