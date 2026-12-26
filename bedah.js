function renderBreakdown(entry, index) {
  const choices = index % 2 ? [entry.distractor, entry.answer] : [entry.answer, entry.distractor];
  return `
    <details class="breakdown">
      <summary>Bedah struktur, batasan, dan soal</summary>
      <dl>
        <dt>Struktur dan aturan bentuk</dt><dd>${escapeText(entry.structure)}</dd>
        <dt>Batasan dan petunjuk konteks</dt><dd>${escapeText(entry.context)}</dd>
        <dt>Bandingkan sebelum memilih</dt><dd>${escapeText(entry.contrast)}</dd>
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
      ${renderBreakdown(entry, index)}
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
