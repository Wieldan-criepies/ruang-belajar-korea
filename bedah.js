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

function renderRuleTable(rule, example, id, entry) {
  const rows = [
    ['Jenis kata', example.attachment],
    ['Subjek', example.subject],
    ['Klausa 1 · bentuk yang dipelajari', example.first],
    ['Klausa 2 · predikat utama', example.second],
    ['Perintah atau ajakan', example.ending]
  ];
  return `
    <h4>${readings[id].length} pembahasan fungsi dan konteks</h4>
    <p class="reading-tip">Buka tiap penggunaan untuk memeriksa aturan dan contohnya. A berarti bagian awal, B berarti bagian berikutnya. Kalimat sederhana bisa hanya memiliki satu predikat. Periksa perintah dan ajakan secara terpisah. “Belum terkonfirmasi” berarti bukti untuk fungsi itu belum cukup. Jangan mencoret pilihan hanya karena sumber tidak menyebutnya. Contoh latihan dan terjemahan disusun untuk belajar.</p>
    ${renderFunctions(id)}
    <div class="grammar-example">
      <h4>Bedah satu contoh</h4>
      <p lang="ko">${escapeText(example.korean)}</p>
      <p>${escapeText(example.translation)}</p>
    </div>
    ${ruleRows(rows,id,entry)}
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
    <details class="breakdown" data-id="${ruleId}">
      <summary>Bedah struktur, batasan, dan soal</summary>
      ${renderRuleTable(grammarRules[ruleId], grammarExamples[ruleId], ruleId, entry)}
      ${ruleId === '55a' ? renderDaero() : ''}
      <dl>
        <dt>Struktur dan aturan bentuk</dt><dd>${escapeText(entry.structure)}</dd>
        <dt>Batasan dan petunjuk konteks</dt><dd>${escapeText(entry.context)}</dd>
        <dt>Bandingkan pola dan cara memilihnya</dt><dd>${escapeText(entry.contrast)}</dd>
      </dl>
      ${references.length ? `<p class="grammar-references"><b>Rujukan pendukung</b> · Contoh dan kuis disusun untuk latihan.<br>${references.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${escapeText(label)}</a>`).join('<br>')}</p>` : ''}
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
  record(check.closest('.breakdown').dataset.id,answer===button,button.textContent.trim());
  answer.classList.add('correct');
  if (answer !== button) button.classList.add('wrong');
  for (const choice of choices) choice.disabled = true;
  feedback.textContent = `${answer === button ? 'Benar' : 'Belum tepat'}. Jawaban yang cocok: ${answer.textContent.trim()}.`;
  reason.hidden = false;
  reset.hidden = false;
});
