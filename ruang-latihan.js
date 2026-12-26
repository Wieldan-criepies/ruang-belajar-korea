const practice = document.querySelector('#practice');
let practiceSet = practiceQuestions;
let practiceIndex = 0;
let practiceScore = 0;
let missedQuestions = [];

function renderPractice() {
  if (practiceIndex === practiceSet.length) {
    practice.innerHTML = `
      <h3 tabindex="-1">Skor percobaan pertama ${practiceScore} / ${practiceSet.length}</h3>
      <p>${missedQuestions.length ? 'Ulangi soal yang masih keliru untuk menguji pemahamanmu.' : 'Semua jawaban tepat pada putaran ini.'}</p>
      <div class="practice-actions">
        ${missedQuestions.length ? '<button class="done marked" data-retry>Ulangi soal yang salah</button>' : ''}
        <button class="done" data-restart>Mulai ulang semua soal</button>
      </div>`;
    return;
  }

  const question = practiceSet[practiceIndex];
  practice.innerHTML = `
    <span class="badge">SOAL ${practiceIndex + 1} / ${practiceSet.length} · ${escapeText(question.group)}</span>
    <h3 class="practice-prompt" tabindex="-1">${escapeText(question.prompt)}</h3>
    <div class="practice-options">
      ${question.options.map((option, index) => `
        <button class="answer" data-choice="${index}">${index + 1}. ${escapeText(option.label)}</button>
      `).join('')}
    </div>
    <div data-review></div>`;
}

function answerPractice(button) {
  const question = practiceSet[practiceIndex];
  const selected = Number(button.dataset.choice);
  const isCorrect = selected === question.correct;
  record(question.key || 'q'+practiceQuestions.indexOf(question),isCorrect,question.options[selected].label);
  if (isCorrect) practiceScore += 1;
  else missedQuestions.push(question);

  const options = practice.querySelectorAll('[data-choice]');
  options.forEach(option => { option.disabled = true; });
  options[question.correct].classList.add('correct');
  if (!isCorrect) button.classList.add('wrong');

  const review = practice.querySelector('[data-review]');
  review.innerHTML = `
    <div class="pattern practice-review">
      <h4 tabindex="-1">${isCorrect ? 'Benar' : 'Belum tepat'} · Jawaban ${question.correct + 1}</h4>
      <p><strong lang="ko">${escapeText(question.model)}</strong></p>
      <p>${escapeText(question.rule)}</p>
      <ol>${question.options.map((option, index) => `
        <li><b>${index === question.correct ? 'Tepat. ' : ''}</b>${escapeText(option.label)} · ${escapeText(option.reason)}</li>
      `).join('')}</ol>
    </div>
    <button class="done marked" data-next>${practiceIndex + 1 === practiceSet.length ? 'Lihat skor' : 'Soal berikutnya'}</button>`;
  review.querySelector('h4').focus({ preventScroll: true });
}

practice.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.hasAttribute('data-choice')) {
    answerPractice(button);
    return;
  }
  if (button.hasAttribute('data-next')) {
    practiceIndex += 1;
  } else {
    practiceSet = button.hasAttribute('data-retry') ? missedQuestions : practiceQuestions;
    practiceIndex = 0;
    practiceScore = 0;
    missedQuestions = [];
  }
  renderPractice();
  practice.querySelector('h3').focus();
});

renderPractice();
